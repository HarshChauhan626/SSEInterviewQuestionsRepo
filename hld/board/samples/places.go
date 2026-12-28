package main

import (
	"fmt"
	"slices"
	"time"
)

// show
// one list per machine: how many teams have n points?
func histogram(scores []int) []int {
	h := make([]int, 2001)
	for _, s := range scores {
		h[s]++
	}
	return h
}

// lists of all machines, added up → place for n points
func places(lists ...[]int) []int {
	place := make([]int, 2001)
	above := 0
	for n := 2000; n >= 0; n-- {
		place[n] = above + 1
		for _, h := range lists {
			above += h[n]
		}
	}
	return place
}

// end
func main() {
	fmt.Println(places([]int{5: 2, 2000: 0}, []int{5: 1, 7: 1, 2000: 0})[5], places(histogram([]int{9, 9, 4}))[4])
	s := make([]int, 5_000_000)
	for i := range s {
		s[i] = (i * 7919) % 1201
	}
	t := time.Now()
	a, b := histogram(s[:2_500_000]), histogram(s[2_500_000:])
	p := places(a, b)
	d1 := time.Since(t)
	t = time.Now()
	c := slices.Clone(s)
	slices.Sort(c)
	fmt.Printf("histogram and places of 5 million: %.1f ms (place of 600 points: %d), sorting them: %d ms", float64(d1.Microseconds())/1000, p[600], time.Since(t).Milliseconds())
}
