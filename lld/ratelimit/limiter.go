package ratelimit

import (
	"context"
	"sync"
	"time"
)

// Limiter keeps one Rule per key: a user, an API key
// or an IP address. Safe for many goroutines.
type Limiter struct {
	newRule func() Rule
	now     func() time.Time

	mu    sync.Mutex // guards the map and seen
	users map[string]*user
}

type user struct {
	seen time.Time // last request, for Sweep

	mu   sync.Mutex // guards rule
	rule Rule
}

func New(newRule func() Rule) *Limiter {
	return &Limiter{
		newRule: newRule,
		now:     time.Now,
		users:   map[string]*user{},
	}
}

func (l *Limiter) Allow(key string) (bool, time.Duration) {
	u := l.find(key)
	u.mu.Lock() // only this user waits here
	defer u.mu.Unlock()
	return u.rule.Allow(l.now())
}

// find is short: a map lookup, nothing slow.
func (l *Limiter) find(key string) *user {
	l.mu.Lock()
	defer l.mu.Unlock()
	u, ok := l.users[key]
	if !ok {
		u = &user{rule: l.newRule()}
		l.users[key] = u
	}
	u.seen = l.now()
	return u
}

// Sweep forgets users that were quiet for idle. Choose
// idle so long that their budget is full again.
func (l *Limiter) Sweep(idle time.Duration) {
	l.mu.Lock()
	defer l.mu.Unlock()
	for key, u := range l.users {
		if l.now().Sub(u.seen) >= idle {
			delete(l.users, key)
		}
	}
}

// Run sweeps from time to time until ctx is done.
func (l *Limiter) Run(ctx context.Context, every, idle time.Duration) {
	t := time.NewTicker(every)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			l.Sweep(idle)
		}
	}
}
