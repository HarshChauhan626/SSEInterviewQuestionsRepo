package main

import (
	"fmt"
	"time"
)

// show
type Team struct {
	Players [11]int
	Captain int
}

// not "add 6 to everyone who has player 18",
// but "calculate again from the points of the players"
func score(t Team, points []int) int {
	sum := points[t.Captain] // the captain counts double
	for _, p := range t.Players {
		sum += points[p]
	}
	return sum
}

// end
func main() {
	points := make([]int, 22)
	for i := range points {
		points[i] = i * 7 % 50
	}
	teams := make([]Team, 5_000_000)
	for i := range teams {
		for k := range 11 {
			teams[i].Players[k] = (i*7 + k*2) % 22
		}
		teams[i].Captain = teams[i].Players[i%11]
	}
	t := time.Now()
	total := 0
	for i := range teams {
		total += score(teams[i], points)
	}
	fmt.Printf("5 million teams on one core: %d ms, sum %d, one %d", time.Since(t).Milliseconds(), total, score(Team{[11]int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, 1}, points))
}
