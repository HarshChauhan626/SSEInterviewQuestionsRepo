package pubsub

import (
	"context"
	"sync"
	"time"
)

type Handler func(context.Context, Message) error

// Group is one reader of a topic, for example the
// invoice service. It has one position per partition.
// Other groups have their own, so nobody disturbs them.
type Group struct {
	topic  *Topic
	handle Handler
	Tries  int           // how often to try a message
	Wait   time.Duration // before the second try, then doubled
	Dead   *Topic        // where hopeless messages go

	mu   sync.Mutex
	next []int64 // per partition: the next offset to read
}

// NewGroup starts at the oldest message.
func (t *Topic) NewGroup(handle Handler) *Group {
	return &Group{
		topic: t, handle: handle,
		Tries: 3, Wait: 100 * time.Millisecond,
		next: make([]int64, len(t.logs)),
	}
}

// Run reads until ctx ends: one goroutine per partition,
// so messages with the same key are never handled at the
// same time. Do not run the same group twice.
func (g *Group) Run(ctx context.Context) {
	var wg sync.WaitGroup
	for p := range g.topic.logs {
		wg.Go(func() { g.work(ctx, p) })
	}
	wg.Wait()
}

func (g *Group) work(ctx context.Context, p int) {
	for {
		m, err := g.topic.logs[p].read(ctx, g.Position(p))
		if err != nil {
			return
		}
		if !g.try(ctx, m) {
			return // stopped: not committed, so it comes again
		}
		g.Seek(p, m.Offset+1) // the commit, AFTER the work
	}
}

// try returns false only when ctx ended first.
func (g *Group) try(ctx context.Context, m Message) bool {
	wait := g.Wait
	for n := 1; ; n++ {
		if g.handle(ctx, m) == nil {
			return true
		}
		if ctx.Err() != nil {
			return false
		}
		if n >= g.Tries {
			if g.Dead != nil {
				g.Dead.Publish(m.Key, m.Body)
			}
			return true // put aside, the next one may work
		}
		select {
		case <-time.After(wait):
			wait *= 2
		case <-ctx.Done():
			return false
		}
	}
}

func (g *Group) Position(p int) int64 {
	g.mu.Lock()
	defer g.mu.Unlock()
	return g.next[p]
}

// Seek moves the position. Going back means reading old
// messages again.
func (g *Group) Seek(p int, offset int64) {
	g.mu.Lock()
	defer g.mu.Unlock()
	g.next[p] = offset
}

// Lag is how many messages are still waiting for this
// group. It is the number to watch.
func (g *Group) Lag() int64 {
	var sum int64
	for p, l := range g.topic.logs {
		sum += l.end() - g.Position(p)
	}
	return sum
}
