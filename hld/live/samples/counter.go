package main

import (
	"fmt"
	"sync"
	"time"
)

// show
// one of these runs on every server that gets beats
type Counter struct {
	mu   sync.Mutex
	seen map[string]time.Time // session, last beat
}

func (c *Counter) Beat(session string, now time.Time) {
	c.mu.Lock()
	c.seen[session] = now
	c.mu.Unlock()
}

// every 10 seconds: one number instead of all beats
func (c *Counter) Watching(now time.Time) int {
	c.mu.Lock()
	defer c.mu.Unlock()
	for s, t := range c.seen {
		if now.Sub(t) > 60*time.Second { // two beats missed
			delete(c.seen, s)
		}
	}
	return len(c.seen)
}

// end
func main() {
	c := &Counter{seen: map[string]time.Time{}}
	t0 := time.Unix(0, 0)
	var wg sync.WaitGroup
	for i := range 1000 {
		wg.Add(1)
		go func() { defer wg.Done(); c.Beat(fmt.Sprint(i), t0); c.Beat(fmt.Sprint(i), t0) }()
	}
	wg.Wait()
	a := c.Watching(t0.Add(30 * time.Second))
	for i := range 400 {
		c.Beat(fmt.Sprint(i), t0.Add(50*time.Second))
	}
	fmt.Println(a, c.Watching(t0.Add(70*time.Second)))
}
