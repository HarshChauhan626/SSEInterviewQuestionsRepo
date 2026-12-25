package cache

import (
	"math/rand"
	"slices"
	"sync"
	"testing"
	"time"
)

func TestLRUEvictsTheOldest(t *testing.T) {
	c, _ := NewLRU[string, int](2)
	c.Put("a", 1)
	c.Put("b", 2)
	c.Get("a")    // a is now newer than b
	c.Put("c", 3) // so b has to go

	if _, ok := c.Get("b"); ok {
		t.Fatal("b should be gone")
	}
	if v, ok := c.Get("a"); !ok || v != 1 {
		t.Fatalf("a = %v, %v", v, ok)
	}
}

func TestLRUUpdateDoesNotEvict(t *testing.T) {
	c, _ := NewLRU[string, int](2)
	c.Put("a", 1)
	c.Put("b", 2)
	c.Put("a", 9)
	if v, _ := c.Get("a"); v != 9 || c.Len() != 2 {
		t.Fatalf("a = %d, len = %d", v, c.Len())
	}
	c.Put("c", 3)
	if _, ok := c.Get("b"); ok {
		t.Fatal("the update should have made a newer than b")
	}
}

func TestCapacity(t *testing.T) {
	if _, err := NewLRU[int, int](0); err != ErrCapacity {
		t.Fatal(err)
	}
	c, _ := NewLRU[int, int](1)
	c.Put(1, 1)
	c.Put(2, 2)
	if _, ok := c.Get(1); ok || c.Len() != 1 {
		t.Fatal("capacity 1 must keep only the last key")
	}
}

func TestLFU(t *testing.T) {
	c, _ := New[string, int](Config{Capacity: 2}, NewLFUPolicy[string]())
	c.Put("a", 1)
	c.Put("b", 2)
	c.Get("a")
	c.Get("a")
	c.Put("c", 3) // b has 1 use, a has 3
	if _, ok := c.Get("b"); ok {
		t.Fatal("b should be gone")
	}
	if _, ok := c.Get("a"); !ok {
		t.Fatal("a should stay")
	}
}

func TestExpiry(t *testing.T) {
	now := time.Unix(0, 0)
	cfg := Config{Capacity: 2, TTL: time.Minute, Now: func() time.Time { return now }}
	c, _ := New[string, int](cfg, NewLRUPolicy[string]())
	c.Put("a", 1)
	now = now.Add(59 * time.Second)
	if _, ok := c.Get("a"); !ok {
		t.Fatal("too early")
	}
	now = now.Add(time.Second)
	if _, ok := c.Get("a"); ok || c.Len() != 0 {
		t.Fatal("should have expired and been removed")
	}
	c.Put("b", 1)
	now = now.Add(time.Hour)
	c.Sweep()
	if c.Len() != 0 {
		t.Fatal("sweep left something")
	}
}

// A slow, obviously correct model. Every fast version must agree with it.
type model struct {
	lfu  bool
	cap  int
	keys []int // oldest use first
	uses map[int]int
}

func (m *model) has(k int) bool { return slices.Contains(m.keys, k) }
func (m *model) touch(k int) {
	m.keys = append(slices.DeleteFunc(m.keys, func(x int) bool { return x == k }), k)
	m.uses[k]++
}
func (m *model) drop(k int) {
	m.keys = slices.DeleteFunc(m.keys, func(x int) bool { return x == k })
	delete(m.uses, k)
}
func (m *model) put(k int) {
	if !m.has(k) && len(m.keys) == m.cap {
		v := m.keys[0]
		if m.lfu {
			for _, x := range m.keys {
				if m.uses[x] < m.uses[v] {
					v = x
				}
			}
		}
		m.drop(v)
	}
	m.touch(k)
}

func TestAgainstModel(t *testing.T) {
	for _, lfu := range []bool{false, true} {
		for capacity := 1; capacity <= 6; capacity++ {
			r := rand.New(rand.NewSource(int64(capacity)))
			m := &model{lfu: lfu, cap: capacity, uses: map[int]int{}}
			var p Policy[int] = NewLRUPolicy[int]()
			if lfu {
				p = NewLFUPolicy[int]()
			}
			c, _ := New[int, int](Config{Capacity: capacity}, p)
			plain, _ := NewLRU[int, int](capacity)
			for step := range 50000 {
				k := r.Intn(10)
				switch r.Intn(5) {
				case 0, 1:
					m.put(k)
					c.Put(k, k)
					plain.Put(k, k)
				case 2, 3:
					want := m.has(k)
					if want {
						m.touch(k)
					}
					if _, ok := c.Get(k); ok != want {
						t.Fatalf("lfu=%v cap=%d step=%d key=%d got %v want %v", lfu, capacity, step, k, ok, want)
					}
					if _, ok := plain.Get(k); !lfu && ok != want {
						t.Fatalf("plain cap=%d step=%d key=%d", capacity, step, k)
					}
				case 4:
					if lfu {
						m.drop(k)
						c.Delete(k)
					}
				}
			}
		}
	}
}

func TestManyGoroutines(t *testing.T) {
	c, _ := New[int, int](Config{Capacity: 50}, NewLFUPolicy[int]())
	s, _ := NewSharded[int, int](8, Config{Capacity: 64}, func() Policy[int] { return NewLRUPolicy[int]() })
	var wg sync.WaitGroup
	for g := range 16 {
		wg.Go(func() {
			for i := range 2000 {
				k := (g*31 + i) % 100
				c.Put(k, i)
				c.Get(k + 1)
				s.Put(k, i)
				if v, ok := s.Get(k); ok && v < 0 {
					t.Error("impossible value")
				}
			}
		})
	}
	wg.Wait()
	if c.Len() > 50 {
		t.Fatalf("grew to %d", c.Len())
	}
}

// Why not a slice? The cost of "move to the front" with 10,000 keys.
func BenchmarkMoveSlice(b *testing.B) {
	keys := make([]int, 10000)
	for i := range keys {
		keys[i] = i
	}
	r := rand.New(rand.NewSource(1))
	for b.Loop() {
		k := r.Intn(len(keys))
		i := slices.Index(keys, k)
		copy(keys[1:i+1], keys[:i])
		keys[0] = k
	}
}

func BenchmarkMoveList(b *testing.B) {
	c, _ := NewLRU[int, int](10000)
	for i := range 10000 {
		c.Put(i, i)
	}
	r := rand.New(rand.NewSource(1))
	for b.Loop() {
		c.Get(r.Intn(10000))
	}
}
