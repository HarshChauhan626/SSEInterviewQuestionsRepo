// Package kv is an in-memory key-value store with nested transactions.
//
// db.go is the version to write first in an interview: one client, all in memory.
// store.go is the version after the follow-ups: many clients at once, expiry and
// conflicts. log.go makes it survive a restart.
package kv

import "errors"

var ErrNoTx = errors.New("kv: no transaction is open")

// change is one entry of an open transaction.
type change struct {
	value   string
	deleted bool // hides the value below
}

// layer holds what one transaction has changed.
type layer struct {
	changes map[string]change
	counts  map[string]int // value -> plus or minus
}

// DB is for one client. Every Begin puts a new layer
// on top. The data below stays as it was.
type DB struct {
	data   map[string]string
	counts map[string]int // value -> how many keys
	layers []layer        // the last one is on top
}

func NewDB() *DB {
	return &DB{data: map[string]string{}, counts: map[string]int{}}
}

// Get looks from the top layer down to the data.
func (d *DB) Get(key string) (string, bool) {
	for i := len(d.layers) - 1; i >= 0; i-- {
		if c, ok := d.layers[i].changes[key]; ok {
			return c.value, !c.deleted
		}
	}
	v, ok := d.data[key]
	return v, ok
}

func (d *DB) Set(key, value string) {
	d.write(key, change{value: value})
}

func (d *DB) Delete(key string) {
	d.write(key, change{deleted: true})
}

// Count returns how many keys have this value.
func (d *DB) Count(value string) int {
	n := d.counts[value]
	for _, l := range d.layers {
		n += l.counts[value]
	}
	return n
}

// write changes only the top: the open transaction,
// or the data if there is none.
func (d *DB) write(key string, c change) {
	counts := d.counts
	if n := len(d.layers); n > 0 {
		counts = d.layers[n-1].counts
	}
	if old, ok := d.Get(key); ok {
		counts[old]--
	}
	if !c.deleted {
		counts[c.value]++
	}
	d.put(key, c)
}

func (d *DB) put(key string, c change) {
	if n := len(d.layers); n > 0 {
		d.layers[n-1].changes[key] = c
	} else if c.deleted {
		delete(d.data, key)
	} else {
		d.data[key] = c.value
	}
}

func (d *DB) Begin() {
	d.layers = append(d.layers, layer{
		changes: map[string]change{},
		counts:  map[string]int{},
	})
}

// Rollback throws the top layer away.
func (d *DB) Rollback() error {
	_, err := d.pop()
	return err
}

// Commit moves the top layer into the one below.
func (d *DB) Commit() error {
	top, err := d.pop()
	if err != nil {
		return err
	}
	for key, c := range top.changes {
		d.put(key, c)
	}
	counts := d.counts
	if n := len(d.layers); n > 0 {
		counts = d.layers[n-1].counts
	}
	for value, n := range top.counts {
		counts[value] += n
	}
	return nil
}

func (d *DB) pop() (layer, error) {
	n := len(d.layers)
	if n == 0 {
		return layer{}, ErrNoTx
	}
	top := d.layers[n-1]
	d.layers = d.layers[:n-1]
	return top, nil
}
