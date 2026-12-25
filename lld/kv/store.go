package kv

import (
	"errors"
	"os"
	"sync"
	"time"
)

var (
	ErrConflict = errors.New("kv: someone else changed a key you read")
	ErrDone     = errors.New("kv: this transaction is finished")
)

type item struct {
	value   string
	expires time.Time // zero means never
	version uint64    // which commit wrote it
}

// Store is shared by many clients. Each client works
// in a transaction of its own.
type Store struct {
	now func() time.Time

	mu      sync.RWMutex // Get only reads, so this pays off
	items   map[string]item
	version uint64
	log     *os.File // nil: memory only
	logErr  error    // set after a failed write
}

func NewStore() *Store {
	return &Store{now: time.Now, items: map[string]item{}}
}

// Tx belongs to one client. What it writes is private
// until Commit.
type Tx struct {
	store  *Store
	parent *Tx // nil for the outermost one
	writes map[string]write
	reads  map[string]uint64 // key -> version seen
	done   bool
}

type write struct {
	item
	deleted bool
}

func (s *Store) Begin() *Tx {
	return &Tx{store: s, writes: map[string]write{}, reads: map[string]uint64{}}
}

// Begin opens a transaction inside this one. They share
// the list of reads: what the inner one saw may have
// influenced the outer one.
func (t *Tx) Begin() *Tx {
	return &Tx{store: t.store, parent: t, writes: map[string]write{}, reads: t.reads}
}

func (t *Tx) Get(key string) (string, bool) {
	for x := t; x != nil; x = x.parent {
		if w, ok := x.writes[key]; ok {
			return w.value, !w.deleted
		}
	}
	it := t.store.read(key)
	if _, seen := t.reads[key]; !seen {
		t.reads[key] = it.version
	}
	return it.value, it.version != 0
}

func (t *Tx) Set(key, value string) {
	t.writes[key] = write{item: item{value: value}}
}

// SetFor sets a value that disappears after ttl.
func (t *Tx) SetFor(key, value string, ttl time.Duration) {
	t.writes[key] = write{item: item{value: value, expires: t.store.now().Add(ttl)}}
}

func (t *Tx) Delete(key string) {
	t.writes[key] = write{deleted: true}
}

func (t *Tx) Rollback() { t.done = true }

// Commit gives the writes to the parent, or to the
// store if there is no parent.
func (t *Tx) Commit() error {
	if t.done {
		return ErrDone
	}
	t.done = true
	if t.parent != nil {
		for key, w := range t.writes {
			t.parent.writes[key] = w
		}
		return nil
	}
	return t.store.commit(t)
}

func (s *Store) commit(t *Tx) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	for key, seen := range t.reads {
		if s.live(key).version != seen {
			return ErrConflict
		}
	}
	if err := s.append(t.writes); err != nil {
		return err // not in the log, so not in memory
	}
	s.version++
	for key, w := range t.writes {
		if w.deleted {
			delete(s.items, key)
			continue
		}
		w.version = s.version
		s.items[key] = w.item
	}
	return nil
}

func (s *Store) read(key string) item {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.live(key)
}

// live treats an expired item as missing. A missing
// item has version 0.
func (s *Store) live(key string) item {
	it := s.items[key]
	if !it.expires.IsZero() && !s.now().Before(it.expires) {
		return item{}
	}
	return it
}

// Update runs f in a transaction and tries again when
// another client was faster.
func (s *Store) Update(f func(*Tx) error) error {
	for {
		t := s.Begin()
		if err := f(t); err != nil {
			return err // nothing was written
		}
		if err := t.Commit(); err != ErrConflict {
			return err
		}
	}
}

// Sweep removes expired items to free the memory.
func (s *Store) Sweep() {
	s.mu.Lock()
	defer s.mu.Unlock()
	for key := range s.items {
		if s.live(key).version == 0 {
			delete(s.items, key)
		}
	}
}
