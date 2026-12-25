package food

import (
	"math"
	"math/bits"
)

// OneByOne gives each kitchen the nearest rider who is
// still free, in the order in which the orders came.
func OneByOne(kitchens, riders []Point) []int {
	got, busy := make([]int, len(kitchens)), make([]bool, len(riders))
	for i, k := range kitchens {
		best := -1
		for j, r := range riders {
			if !busy[j] && (best < 0 || r.To(k) < riders[best].To(k)) {
				best = j
			}
		}
		got[i], busy[best] = best, true
	}
	return got
}

// Together finds the pairs with the shortest way in
// total. It tries all sets of riders, so it is only for
// small groups. There must be enough riders.
func Together(kitchens, riders []Point) []int {
	size := 1 << len(riders)
	cost, last := make([]float64, size), make([]int, size)
	for set := 1; set < size; set++ {
		k := bits.OnesCount(uint(set)) - 1 // this kitchen is served last
		cost[set] = math.Inf(1)
		if k >= len(kitchens) {
			continue
		}
		for j, r := range riders {
			if set&(1<<j) == 0 {
				continue
			}
			if c := cost[set^(1<<j)] + r.To(kitchens[k]); c < cost[set] {
				cost[set], last[set] = c, j
			}
		}
	}
	best := 0
	for set := range cost {
		if bits.OnesCount(uint(set)) == len(kitchens) && (best == 0 || cost[set] < cost[best]) {
			best = set
		}
	}
	got := make([]int, len(kitchens))
	for k := len(kitchens) - 1; k >= 0; k-- { // walk back
		got[k] = last[best]
		best ^= 1 << last[best]
	}
	return got
}
