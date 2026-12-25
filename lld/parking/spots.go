package parking

import (
	"cmp"
	"container/heap"
)

// Nearest gives the free spot closest to the entrance:
// lowest floor first, then lowest number. A vehicle may
// use a larger spot when its own size is full.
type Nearest struct {
	free map[Size]*spotHeap
}

func NewNearest(spots []Spot) *Nearest {
	n := &Nearest{free: map[Size]*spotHeap{}}
	for s := Small; s <= Large; s++ {
		n.free[s] = &spotHeap{}
	}
	for _, s := range spots {
		heap.Push(n.free[s.Size], s)
	}
	return n
}

func (n *Nearest) Take(size Size) (Spot, bool) {
	for s := size; s <= Large; s++ {
		if n.free[s].Len() > 0 {
			return heap.Pop(n.free[s]).(Spot), true
		}
	}
	return Spot{}, false
}

func (n *Nearest) Release(s Spot) {
	heap.Push(n.free[s.Size], s)
}

func (n *Nearest) Free() map[Size]int {
	out := map[Size]int{}
	for size, h := range n.free {
		out[size] = h.Len()
	}
	return out
}

// spotHeap keeps the nearest free spot on top.
type spotHeap []Spot

func (h spotHeap) Len() int { return len(h) }
func (h spotHeap) Less(i, j int) bool {
	return cmp.Or(
		cmp.Compare(h[i].Floor, h[j].Floor),
		cmp.Compare(h[i].Number, h[j].Number),
	) < 0
}
func (h spotHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *spotHeap) Push(x any)   { *h = append(*h, x.(Spot)) }
func (h *spotHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}
