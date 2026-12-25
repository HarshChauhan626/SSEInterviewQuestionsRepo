package cache

import (
	"context"
	"hash/maphash"
	"sync"
	"time"
)

type Config struct {
	Capacity int
	TTL      time.Duration    // 0 means: never expires
	Now      func() time.Time // for tests, default time.Now
}

type entry[V any] struct {
	value   V
	expires time.Time // zero means never
}

// Cache is safe for many goroutines. The policy is
// only called while the lock is held, so a policy
// does not need a lock of its own.
type Cache[K comparable, V any] struct {
	mu     sync.Mutex
	cfg    Config
	items  map[K]entry[V]
	policy Policy[K]
}

func New[K comparable, V any](cfg Config, policy Policy[K]) (*Cache[K, V], error) {
	if cfg.Capacity < 1 {
		return nil, ErrCapacity
	}
	if cfg.Now == nil {
		cfg.Now = time.Now
	}
	return &Cache[K, V]{cfg: cfg, items: make(map[K]entry[V], cfg.Capacity), policy: policy}, nil
}

func (c *Cache[K, V]) Get(key K) (V, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	e, ok := c.items[key]
	if ok && c.expired(e) {
		c.remove(key)
		ok = false
	}
	if !ok {
		var zero V
		return zero, false
	}
	c.policy.Touch(key)
	return e.value, true
}

func (c *Cache[K, V]) Put(key K, value V) {
	c.mu.Lock()
	defer c.mu.Unlock()
	_, exists := c.items[key]
	if !exists && len(c.items) == c.cfg.Capacity {
		if victim, ok := c.policy.Evict(); ok {
			delete(c.items, victim)
		}
	}
	e := entry[V]{value: value}
	if c.cfg.TTL > 0 {
		e.expires = c.cfg.Now().Add(c.cfg.TTL)
	}
	c.items[key] = e
	c.policy.Touch(key)
}

func (c *Cache[K, V]) Delete(key K) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.remove(key)
}

func (c *Cache[K, V]) Len() int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return len(c.items)
}

// Sweep removes everything that has expired.
func (c *Cache[K, V]) Sweep() {
	c.mu.Lock()
	defer c.mu.Unlock()
	for key, e := range c.items {
		if c.expired(e) {
			c.remove(key)
		}
	}
}

// Run sweeps from time to time until ctx is done.
func (c *Cache[K, V]) Run(ctx context.Context, every time.Duration) {
	t := time.NewTicker(every)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			c.Sweep()
		}
	}
}

func (c *Cache[K, V]) expired(e entry[V]) bool {
	if e.expires.IsZero() {
		return false
	}
	return !c.cfg.Now().Before(e.expires)
}

func (c *Cache[K, V]) remove(key K) {
	delete(c.items, key)
	c.policy.Remove(key)
}

// Sharded spreads the keys over several caches, each
// with its own lock.
type Sharded[K comparable, V any] struct {
	seed   maphash.Seed
	shards []*Cache[K, V]
}

func NewSharded[K comparable, V any](
	n int, cfg Config, policy func() Policy[K],
) (*Sharded[K, V], error) {
	if n < 1 || cfg.Capacity < n {
		return nil, ErrCapacity
	}
	s := &Sharded[K, V]{seed: maphash.MakeSeed()}
	cfg.Capacity = (cfg.Capacity + n - 1) / n
	for range n {
		c, err := New[K, V](cfg, policy())
		if err != nil {
			return nil, err
		}
		s.shards = append(s.shards, c)
	}
	return s, nil
}

func (s *Sharded[K, V]) shard(key K) *Cache[K, V] {
	h := maphash.Comparable(s.seed, key)
	return s.shards[h%uint64(len(s.shards))]
}

func (s *Sharded[K, V]) Get(key K) (V, bool) {
	return s.shard(key).Get(key)
}

func (s *Sharded[K, V]) Put(key K, value V) {
	s.shard(key).Put(key, value)
}
