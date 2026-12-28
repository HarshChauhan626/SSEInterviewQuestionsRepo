package main

import (
	"fmt"
	"hash/fnv"
	"slices"
)

// show
// famous ads are spread over several keys
func key(ad, click string, hot map[string]int) string {
	n := hot[ad]
	if n < 2 {
		return ad
	}
	return fmt.Sprintf("%s#%d", ad, hash(click)%uint32(n))
}

// end
func hash(s string) uint32 {
	h := fnv.New32a()
	h.Write([]byte(s))
	x := h.Sum32() // mix, FNV alone is weak for short, similar texts
	x ^= x >> 16
	x *= 0x85ebca6b
	x ^= x >> 13
	return x
}
func main() {
	run := func(hot map[string]int) []int {
		p := make([]int, 8)
		for i := range 100000 {
			ad := fmt.Sprintf("ad_%d", 100+i%500)
			if i%10 < 4 {
				ad = "ad_7"
			}
			p[hash(key(ad, fmt.Sprint("c", i), hot))%8]++
		}
		return p
	}
	a, b := run(nil), run(map[string]int{"ad_7": 32})
	fmt.Println("one key: max", slices.Max(a), "min", slices.Min(a), "| spread: max", slices.Max(b), "min", slices.Min(b), "| fair 12500")
}
