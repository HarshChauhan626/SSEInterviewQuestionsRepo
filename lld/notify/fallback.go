package notify

import (
	"context"
	"errors"
	"sync"
	"time"
)

// Fallback is a Sender made of several others. It uses
// the first one that works. A provider that failed gets
// a rest, so that not every message has to wait for it.
type Fallback struct {
	Senders []Sender
	Each    time.Duration // time limit per provider
	Rest    time.Duration

	mu    sync.Mutex
	until map[int]time.Time // provider -> resting until
}

func (f *Fallback) Send(ctx context.Context, j Job) error {
	err := errors.New("notify: all providers are resting")
	for i, s := range f.Senders {
		if f.resting(i) {
			continue
		}
		each, cancel := context.WithTimeout(ctx, f.Each)
		err = s.Send(each, j)
		cancel()
		if err == nil || errors.Is(err, ErrNever) {
			return err // a wrong number is wrong everywhere
		}
		if ctx.Err() != nil {
			return err // our own time is over, not his fault
		}
		f.rest(i)
	}
	return err
}

func (f *Fallback) resting(i int) bool {
	f.mu.Lock()
	defer f.mu.Unlock()
	return time.Now().Before(f.until[i])
}

func (f *Fallback) rest(i int) {
	f.mu.Lock()
	defer f.mu.Unlock()
	if f.until == nil {
		f.until = map[int]time.Time{}
	}
	f.until[i] = time.Now().Add(f.Rest)
}
