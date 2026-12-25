package pubsub

import "sync"

// Fanout is the first version for an interview: each
// subscriber gets a channel. Short, and good enough for
// events inside one program. But a slow subscriber has
// only two choices: lose messages, or stop everyone.
type Fanout struct {
	mu   sync.Mutex
	subs map[chan string]bool
}

func NewFanout() *Fanout { return &Fanout{subs: map[chan string]bool{}} }

func (f *Fanout) Subscribe(size int) chan string {
	f.mu.Lock()
	defer f.mu.Unlock()
	c := make(chan string, size)
	f.subs[c] = true
	return c
}

func (f *Fanout) Unsubscribe(c chan string) {
	f.mu.Lock()
	defer f.mu.Unlock()
	if f.subs[c] {
		delete(f.subs, c)
		close(c)
	}
}

// Publish returns how many subscribers missed it.
func (f *Fanout) Publish(body string) (missed int) {
	f.mu.Lock()
	defer f.mu.Unlock()
	for c := range f.subs {
		select {
		case c <- body:
		default: // its buffer is full
			missed++
		}
	}
	return missed
}
