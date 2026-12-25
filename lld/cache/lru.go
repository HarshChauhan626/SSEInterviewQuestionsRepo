// Package cache holds in-memory caches with a fixed size.
//
// lru.go is the version to write first in an interview. cache.go is the version
// after the follow-ups: any eviction policy, expiry and safe for many goroutines.
package cache

import "errors"

var ErrCapacity = errors.New("cache: capacity must be at least 1")

// node is one entry. It keeps its key, so that
// eviction knows what to delete from the map.
type node[K comparable, V any] struct {
	key        K
	value      V
	prev, next *node[K, V]
}

// LRU evicts the entry that was not used for the
// longest time. Not safe for concurrent use.
type LRU[K comparable, V any] struct {
	capacity int
	items    map[K]*node[K, V]
	// Two empty end nodes. Real entries sit between
	// them: head.next is newest, tail.prev is oldest.
	head, tail *node[K, V]
}

func NewLRU[K comparable, V any](capacity int) (*LRU[K, V], error) {
	if capacity < 1 {
		return nil, ErrCapacity
	}
	c := &LRU[K, V]{
		capacity: capacity,
		items:    make(map[K]*node[K, V], capacity),
		head:     &node[K, V]{},
		tail:     &node[K, V]{},
	}
	c.head.next, c.tail.prev = c.tail, c.head
	return c, nil
}

// Get returns the value and marks it as just used.
func (c *LRU[K, V]) Get(key K) (V, bool) {
	n, ok := c.items[key]
	if !ok {
		var zero V
		return zero, false
	}
	c.unlink(n)
	c.pushFront(n)
	return n.value, true
}

// Put adds or replaces a value. When the cache is
// full, the least recently used entry goes.
func (c *LRU[K, V]) Put(key K, value V) {
	if n, ok := c.items[key]; ok {
		n.value = value
		c.unlink(n)
		c.pushFront(n)
		return
	}
	if len(c.items) == c.capacity {
		oldest := c.tail.prev
		c.unlink(oldest)
		delete(c.items, oldest.key)
	}
	n := &node[K, V]{key: key, value: value}
	c.items[key] = n
	c.pushFront(n)
}

func (c *LRU[K, V]) Len() int { return len(c.items) }

// unlink takes a node out of the list.
func (c *LRU[K, V]) unlink(n *node[K, V]) {
	n.prev.next = n.next
	n.next.prev = n.prev
}

// pushFront puts a node right after head.
func (c *LRU[K, V]) pushFront(n *node[K, V]) {
	n.prev, n.next = c.head, c.head.next
	c.head.next.prev = n
	c.head.next = n
}
