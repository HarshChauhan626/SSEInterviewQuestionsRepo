package cache

import "container/list"

// Policy decides who has to leave. It only knows
// keys. The cache keeps the values.
type Policy[K comparable] interface {
	Touch(key K)      // the key was read or written
	Evict() (K, bool) // pick a victim and forget it
	Remove(key K)     // the key expired or was deleted
}

// LRUPolicy evicts the key that was not touched for
// the longest time.
type LRUPolicy[K comparable] struct {
	order *list.List // front = newest
	where map[K]*list.Element
}

func NewLRUPolicy[K comparable]() *LRUPolicy[K] {
	return &LRUPolicy[K]{order: list.New(), where: map[K]*list.Element{}}
}

func (p *LRUPolicy[K]) Touch(key K) {
	if e, ok := p.where[key]; ok {
		p.order.MoveToFront(e)
		return
	}
	p.where[key] = p.order.PushFront(key)
}

func (p *LRUPolicy[K]) Evict() (K, bool) {
	e := p.order.Back()
	if e == nil {
		var zero K
		return zero, false
	}
	key := e.Value.(K)
	p.Remove(key)
	return key, true
}

func (p *LRUPolicy[K]) Remove(key K) {
	if e, ok := p.where[key]; ok {
		p.order.Remove(e)
		delete(p.where, key)
	}
}

// LFUPolicy evicts the key with the fewest uses.
// Among equals, the one not used for longest goes.
type LFUPolicy[K comparable] struct {
	uses    map[K]int           // key -> how often
	where   map[K]*list.Element // key -> its place
	buckets map[int]*list.List  // count -> keys
	min     int                 // smallest count
}

func NewLFUPolicy[K comparable]() *LFUPolicy[K] {
	return &LFUPolicy[K]{
		uses:    map[K]int{},
		where:   map[K]*list.Element{},
		buckets: map[int]*list.List{},
	}
}

func (p *LFUPolicy[K]) Touch(key K) {
	n := p.uses[key] // 0 for a new key
	if n > 0 {
		p.leave(key, n)
		if n == p.min && p.buckets[n] == nil {
			p.min = n + 1
		}
	} else {
		p.min = 1 // a new key has the fewest uses
	}
	p.join(key, n+1)
}

func (p *LFUPolicy[K]) Evict() (K, bool) {
	b := p.buckets[p.min]
	if b == nil {
		var zero K
		return zero, false
	}
	key := b.Back().Value.(K)
	p.Remove(key)
	return key, true
}

// Remove may leave min pointing at an empty bucket.
// That is fine: the cache only evicts when it is full,
// and to get full again it must add a key, which sets
// min to 1.
func (p *LFUPolicy[K]) Remove(key K) {
	if n := p.uses[key]; n > 0 {
		p.leave(key, n)
		delete(p.uses, key)
		delete(p.where, key)
	}
}

func (p *LFUPolicy[K]) join(key K, n int) {
	if p.buckets[n] == nil {
		p.buckets[n] = list.New()
	}
	p.uses[key] = n
	p.where[key] = p.buckets[n].PushFront(key)
}

func (p *LFUPolicy[K]) leave(key K, n int) {
	b := p.buckets[n]
	b.Remove(p.where[key])
	if b.Len() == 0 {
		delete(p.buckets, n)
	}
}
