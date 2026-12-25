package logger

import (
	"errors"
	"sync"
	"sync/atomic"
	"time"
)

var ErrClosed = errors.New("logger: closed")

// Async puts entries into a queue. One goroutine takes
// them out, in order, and gives them to next.
type Async struct {
	next    Handler
	drop    bool // queue full: drop, or wait
	queue   chan Entry
	dropped atomic.Int64
	done    chan struct{}

	mu     sync.RWMutex // guards closed
	closed bool
}

func NewAsync(next Handler, size int, drop bool) *Async {
	a := &Async{
		next:  next,
		drop:  drop,
		queue: make(chan Entry, size),
		done:  make(chan struct{}),
	}
	go a.run()
	return a
}

func (a *Async) Handle(e Entry) error {
	a.mu.RLock()
	defer a.mu.RUnlock()
	if a.closed {
		return ErrClosed
	}
	select {
	case a.queue <- e:
		return nil
	default: // the queue is full
	}
	if a.drop && e.Level < Error {
		a.dropped.Add(1)
		return nil
	}
	a.queue <- e // errors are worth waiting for
	return nil
}

func (a *Async) run() {
	defer close(a.done)
	for e := range a.queue {
		a.report()
		a.next.Handle(e)
	}
	a.report()
}

// report writes how many entries are missing. A gap
// that nobody knows about is worse than the gap.
func (a *Async) report() {
	if n := a.dropped.Swap(0); n > 0 {
		a.next.Handle(Entry{
			At:     time.Now(),
			Level:  Warn,
			Text:   "log entries dropped",
			Fields: []Field{{"count", n}},
		})
	}
}

// Close writes what is still in the queue. Call it as
// the last thing in main.
func (a *Async) Close() {
	a.mu.Lock()
	if !a.closed {
		a.closed = true
		close(a.queue) // nobody is sending: we have the lock
	}
	a.mu.Unlock()
	<-a.done
}
