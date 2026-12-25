package kv

import (
	"bufio"
	"encoding/json"
	"io"
	"os"
	"time"
)

// record is one line of the log: one whole commit.
type record struct {
	Set    map[string]saved `json:"set,omitempty"`
	Delete []string         `json:"del,omitempty"`
}

type saved struct {
	Value   string    `json:"v"`
	Expires time.Time `json:"x,omitzero"`
}

// append writes the commit to the disk BEFORE it is
// applied to the memory.
func (s *Store) append(writes map[string]write) error {
	if s.log == nil || len(writes) == 0 {
		return nil
	}
	if s.logErr != nil {
		return s.logErr // see fail
	}
	r := record{Set: map[string]saved{}}
	for key, w := range writes {
		if w.deleted {
			r.Delete = append(r.Delete, key)
		} else {
			r.Set[key] = saved{w.value, w.expires}
		}
	}
	line, err := json.Marshal(r)
	if err != nil {
		return err
	}
	if _, err := s.log.Write(append(line, '\n')); err != nil {
		return s.fail(err)
	}
	return s.fail(s.log.Sync()) // now it is on the disk
}

// fail stops all later commits after an error. Half a
// line may be in the file, and a commit behind it would
// be lost at the next start. Open repairs the file.
func (s *Store) fail(err error) error {
	s.logErr = err
	return err
}

// Open reads the log from the start and rebuilds the
// memory. A half-written last line is cut off: that
// commit was never confirmed to anyone.
func Open(path string) (*Store, error) {
	f, err := os.OpenFile(path, os.O_RDWR|os.O_CREATE, 0o600)
	if err != nil {
		return nil, err
	}
	s, good := NewStore(), int64(0)
	in := bufio.NewReader(f)
	for {
		line, err := in.ReadBytes('\n')
		if err != nil && err != io.EOF {
			return nil, err
		}
		var r record
		if err == io.EOF || json.Unmarshal(line, &r) != nil {
			break
		}
		good += int64(len(line))
		s.replay(r)
	}
	if err := f.Truncate(good); err != nil {
		return nil, err
	}
	if _, err := f.Seek(good, io.SeekStart); err != nil {
		return nil, err
	}
	s.log = f
	return s, nil
}

func (s *Store) replay(r record) {
	s.version++
	for _, key := range r.Delete {
		delete(s.items, key)
	}
	for key, v := range r.Set {
		s.items[key] = item{v.Value, v.Expires, s.version}
	}
}

func (s *Store) Close() error { return s.log.Close() }
