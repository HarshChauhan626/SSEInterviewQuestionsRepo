// Package ratelimit decides whether a request may pass.
//
// rules.go has the four classic algorithms, each for one user.
// limiter.go keeps one rule per user and makes it safe for many goroutines.
package ratelimit

import "time"

// Rule is the budget of ONE user. It returns whether
// the request may pass and, if not, how long to wait.
// The time comes from outside, which makes it testable.
type Rule interface {
	Allow(now time.Time) (ok bool, wait time.Duration)
}

// TokenBucket allows short bursts up to its size, and
// a steady rate over time.
type TokenBucket struct {
	size   float64 // most tokens it can hold
	perSec float64 // tokens added per second
	tokens float64
	last   time.Time // when tokens was last correct
}

func NewTokenBucket(size, perSec float64) *TokenBucket {
	return &TokenBucket{size: size, perSec: perSec, tokens: size}
}

func (b *TokenBucket) Allow(now time.Time) (bool, time.Duration) {
	b.refill(now)
	if b.tokens >= 1 {
		b.tokens--
		return true, 0
	}
	missing := 1 - b.tokens
	return false, seconds(missing / b.perSec)
}

// refill adds what has dripped in since last time.
func (b *TokenBucket) refill(now time.Time) {
	if b.last.IsZero() {
		b.last = now
	}
	if passed := now.Sub(b.last).Seconds(); passed > 0 {
		b.tokens = min(b.size, b.tokens+passed*b.perSec)
		b.last = now
	}
}

// FixedWindow counts requests per clock window.
type FixedWindow struct {
	limit  int
	window time.Duration
	start  time.Time
	count  int
}

func NewFixedWindow(limit int, window time.Duration) *FixedWindow {
	return &FixedWindow{limit: limit, window: window}
}

func (f *FixedWindow) Allow(now time.Time) (bool, time.Duration) {
	if s := now.Truncate(f.window); s.After(f.start) {
		f.start, f.count = s, 0
	}
	if f.count < f.limit {
		f.count++
		return true, 0
	}
	return false, f.start.Add(f.window).Sub(now)
}

// SlidingLog remembers the time of every request.
// Exact, but it stores up to limit times per user.
type SlidingLog struct {
	limit  int
	window time.Duration
	times  []time.Time // oldest first
}

func NewSlidingLog(limit int, window time.Duration) *SlidingLog {
	return &SlidingLog{limit: limit, window: window}
}

func (l *SlidingLog) Allow(now time.Time) (bool, time.Duration) {
	old := 0
	for old < len(l.times) && now.Sub(l.times[old]) >= l.window {
		old++
	}
	l.times = l.times[old:]
	if len(l.times) < l.limit {
		l.times = append(l.times, now)
		return true, 0
	}
	return false, l.times[0].Add(l.window).Sub(now)
}

// SlidingCounter estimates the sliding window from two
// numbers: this window and the one before.
type SlidingCounter struct {
	limit     int
	window    time.Duration
	start     time.Time
	prev, cur int
}

func NewSlidingCounter(limit int, window time.Duration) *SlidingCounter {
	return &SlidingCounter{limit: limit, window: window}
}

func (c *SlidingCounter) Allow(now time.Time) (bool, time.Duration) {
	if s := now.Truncate(c.window); s.After(c.start) {
		if s.Sub(c.start) == c.window {
			c.prev = c.cur
		} else {
			c.prev = 0 // more than one window ago
		}
		c.start, c.cur = s, 0
	}
	// How much of the previous window still counts?
	left := 1 - float64(now.Sub(c.start))/float64(c.window)
	used := float64(c.prev)*left + float64(c.cur)
	if used+1 <= float64(c.limit) {
		c.cur++
		return true, 0
	}
	return false, c.start.Add(c.window).Sub(now)
}

func seconds(s float64) time.Duration {
	return time.Duration(s * float64(time.Second))
}
