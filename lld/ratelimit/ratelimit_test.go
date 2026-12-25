package ratelimit

import (
	"math/rand"
	"net/http"
	"net/http/httptest"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

var t0 = time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)

func at(sec float64) time.Time { return t0.Add(time.Duration(sec * float64(time.Second))) }

func count(r Rule, n int, sec float64) (passed int) {
	for range n {
		if ok, _ := r.Allow(at(sec)); ok {
			passed++
		}
	}
	return
}

func TestTokenBucket(t *testing.T) {
	b := NewTokenBucket(5, 1) // 5 at once, then 1 per second
	if got := count(b, 8, 0); got != 5 {
		t.Fatalf("burst: %d", got)
	}
	if ok, wait := b.Allow(at(0.25)); ok || wait != 750*time.Millisecond {
		t.Fatalf("wait = %v", wait)
	}
	if got := count(b, 8, 3); got != 3 {
		t.Fatalf("after 3 s: %d", got)
	}
	if got := count(b, 99, 1000); got != 5 {
		t.Fatalf("must never hold more than 5: %d", got)
	}
}

func TestTokenBucketClockGoesBack(t *testing.T) {
	b := NewTokenBucket(1, 1)
	count(b, 1, 10)
	if ok, _ := b.Allow(at(5)); ok {
		t.Fatal("an older time must not add tokens")
	}
}

// The known weakness: twice the limit around the edge of a window.
func TestFixedWindowEdge(t *testing.T) {
	f := NewFixedWindow(5, 10*time.Second)
	if got := count(f, 5, 9.5) + count(f, 5, 10.5); got != 10 {
		t.Fatalf("expected the edge problem, got %d", got)
	}
	l := NewSlidingLog(5, 10*time.Second)
	if got := count(l, 5, 9.5) + count(l, 5, 10.5); got != 5 {
		t.Fatalf("the log must hold the limit, got %d", got)
	}
	c := NewSlidingCounter(5, 10*time.Second)
	if got := count(c, 5, 9.5) + count(c, 5, 10.5); got != 5 {
		t.Fatalf("the counter must hold the limit here, got %d", got)
	}
}

func TestSlidingCounterNumbers(t *testing.T) {
	c := NewSlidingCounter(10, 10*time.Second)
	count(c, 8, 2)                         // 8 in the first window
	if got := count(c, 20, 15); got != 6 { // 8 * 0.5 = 4 still count, so 6 are free
		t.Fatalf("got %d", got)
	}
	if got := count(c, 20, 95); got != 10 { // long pause: all free
		t.Fatalf("got %d", got)
	}
}

// Whatever happens, the log never lets more than limit through in any window.
func TestSlidingLogIsExact(t *testing.T) {
	l, r := NewSlidingLog(4, 10*time.Second), rand.New(rand.NewSource(1))
	var passed []float64
	for now := 0.0; now < 2000; now += r.Float64() * 3 {
		if ok, wait := l.Allow(at(now)); ok {
			passed = append(passed, now)
		} else if ok, _ := NewSlidingLogFrom(l).Allow(at(now + wait.Seconds() + 1e-6)); !ok {
			t.Fatal("should pass after waiting as told")
		}
	}
	for i := 4; i < len(passed); i++ {
		if passed[i]-passed[i-4] < 10-1e-6 {
			t.Fatalf("5 requests within %v s", passed[i]-passed[i-4])
		}
	}
}

func NewSlidingLogFrom(l *SlidingLog) *SlidingLog {
	return &SlidingLog{limit: l.limit, window: l.window, times: append([]time.Time(nil), l.times...)}
}

func TestLimiterManyGoroutines(t *testing.T) {
	l := New(func() Rule { return NewTokenBucket(100, 1) })
	l.now = func() time.Time { return t0 } // time stands still
	var passed atomic.Int64
	var wg sync.WaitGroup
	for range 50 {
		wg.Go(func() {
			for range 20 {
				if ok, _ := l.Allow("asha"); ok {
					passed.Add(1)
				}
			}
		})
	}
	wg.Wait()
	if passed.Load() != 100 {
		t.Fatalf("1000 tries, 100 tokens, but %d passed", passed.Load())
	}
	if ok, _ := l.Allow("someone else"); !ok {
		t.Fatal("users must not share a budget")
	}
}

func TestSweep(t *testing.T) {
	now := t0
	l := New(func() Rule { return NewTokenBucket(5, 1) })
	l.now = func() time.Time { return now }
	l.Allow("old")
	now = now.Add(time.Minute)
	l.Allow("new")
	l.Sweep(30 * time.Second)
	if _, ok := l.users["old"]; ok || len(l.users) != 1 {
		t.Fatalf("%d users left", len(l.users))
	}
}

func TestMiddleware(t *testing.T) {
	l := New(func() Rule { return NewTokenBucket(1, 0.1) })
	l.now = func() time.Time { return t0 }
	h := l.Middleware(func(r *http.Request) string { return r.RemoteAddr }, http.NotFoundHandler())
	var last *httptest.ResponseRecorder
	for range 2 {
		last = httptest.NewRecorder()
		h.ServeHTTP(last, httptest.NewRequest("GET", "/", nil))
	}
	if last.Code != 429 || last.Header().Get("Retry-After") != "10" {
		t.Fatal(last.Code, last.Header())
	}
}
