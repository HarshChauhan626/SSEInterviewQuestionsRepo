package sched

import (
	"context"
	"errors"
	"fmt"
	"math/rand/v2"
	"strings"
	"sync"
	"testing"
	"testing/synctest"
	"time"
)

func zone(name string) *time.Location {
	z, err := time.LoadLocation(name)
	if err != nil {
		panic(err)
	}
	return z
}

func TestPlans(t *testing.T) {
	delhi, berlin := zone("Asia/Kolkata"), zone("Europe/Berlin")
	start := time.Date(2026, 1, 31, 10, 0, 0, 0, delhi)
	day := func(m time.Month, d, h, min int, z *time.Location) time.Time {
		return time.Date(2026, m, d, h, min, 0, 0, z)
	}
	for _, c := range []struct {
		name string
		plan Plan
		now  time.Time
		want time.Time
	}{
		{"once", At(start), start.Add(-time.Hour), start},
		{"once, over", At(start), start, time.Time{}},
		{"every, before the start", Every{start, time.Hour}, start.Add(-time.Minute), start},
		{"every, exactly on time", Every{start, time.Hour}, start, start.Add(time.Hour)},
		{"every, after a long pause", Every{start, time.Hour}, start.Add(100*time.Hour + time.Second), start.Add(101 * time.Hour)},
		{"daily, today", Daily{18, 30, delhi}, start, day(1, 31, 18, 30, delhi)},
		{"daily, next month", Daily{9, 0, delhi}, start, day(2, 1, 9, 0, delhi)},
		{"daily, a day with 23 hours", Daily{9, 0, berlin}, day(3, 28, 9, 0, berlin), day(3, 28, 9, 0, berlin).Add(23 * time.Hour)},
		{"daily, a day with 25 hours", Daily{9, 0, berlin}, day(10, 24, 9, 0, berlin), day(10, 24, 9, 0, berlin).Add(25 * time.Hour)},
	} {
		if got := c.plan.Next(c.now); !got.Equal(c.want) {
			t.Errorf("%s: %v, want %v", c.name, got, c.want)
		}
	}
}

// book writes down who ran and when, in seconds since the start.
type book struct {
	mu    sync.Mutex
	start time.Time
	lines []string
}

func (b *book) job(id string, plan Plan, takes time.Duration) Job {
	return Job{ID: id, Plan: plan, Run: func(ctx context.Context) error {
		b.mu.Lock()
		b.lines = append(b.lines, fmt.Sprintf("%s%d", id, int(time.Since(b.start).Seconds())))
		b.mu.Unlock()
		select {
		case <-time.After(takes):
			return nil
		case <-ctx.Done():
			return ctx.Err()
		}
	}}
}

func (b *book) String() string { return strings.Join(b.lines, " ") }

// run lets the scheduler work for a while on the clock of the test.
func run(t *testing.T, s *Scheduler, d time.Duration, during func()) {
	ctx, stop := context.WithTimeout(t.Context(), d)
	defer stop()
	done := make(chan struct{})
	go func() { s.Run(ctx); close(done) }()
	if during != nil {
		during()
	}
	<-done
}

func TestOrderAndWaking(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		s, b := New(4), &book{start: time.Now()}
		in := func(sec int) At { return At(b.start.Add(time.Duration(sec) * time.Second)) }
		s.Add(b.job("c", in(300), 0))
		s.Add(b.job("a", in(10), 0))
		run(t, s, time.Hour, func() {
			time.Sleep(20 * time.Second)
			s.Add(b.job("b", in(30), 0)) // the loop is sleeping until 300
		})
		if b.String() != "a10 b30 c300" {
			t.Fatal(b)
		}
		if s.Add(b.job("d", in(1), 0)) != ErrNever {
			t.Fatal("it is in the past")
		}
		if _, err := s.Stats("a"); err != ErrNoJob {
			t.Fatal("a will never run again")
		}
	})
}

func TestNoDriftNoOverlap(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		s, b := New(4), &book{start: time.Now()}
		s.Add(b.job("x", Every{b.start, 10 * time.Second}, 3*time.Second))  // still on 10, 20, 30
		s.Add(b.job("y", Every{b.start, 10 * time.Second}, 25*time.Second)) // too slow for its plan
		run(t, s, 65*time.Second, nil)
		var x, y []string
		for _, l := range b.lines {
			if l[0] == 'x' {
				x = append(x, l)
			} else {
				y = append(y, l)
			}
		}
		if fmt.Sprint(x) != "[x10 x20 x30 x40 x50 x60]" || fmt.Sprint(y) != "[y10 y40]" {
			t.Fatal(x, y)
		}
		if st, _ := s.Stats("y"); st.Skipped != 4 {
			t.Fatal(st)
		}
	})
}

func TestMissedTimes(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		s, b := New(1), &book{start: time.Now()}
		s.Add(b.job("x", Every{b.start, time.Minute}, 0))
		time.Sleep(time.Hour + time.Second) // the program was not running
		run(t, s, 2*time.Minute, nil)
		if b.String() != "x3601 x3660 x3720" { // once at once, then on time
			t.Fatal(b)
		}
	})
}

func TestSlots(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		s, b := New(2), &book{start: time.Now()}
		for i := range 6 {
			s.Add(b.job(string(rune('a'+i)), At(b.start.Add(time.Second)), 10*time.Second))
		}
		run(t, s, time.Hour, nil)
		count := map[string]int{}
		for _, l := range b.lines {
			count[l[1:]]++
		}
		if fmt.Sprint(count) != "map[1:2 11:2 21:2]" {
			t.Fatal(count)
		}
	})
}

func TestRemoveLimitPanic(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		s, b := New(4), &book{start: time.Now()}
		sec := func(n int) Every { return Every{b.start, time.Duration(n) * time.Second} }
		s.Add(b.job("a", sec(10), time.Hour)) // removed while it runs
		s.Add(b.job("b", sec(30), 0))         // removed while it waits
		slow := b.job("c", sec(10), time.Hour)
		slow.Limit = 4 * time.Second
		s.Add(slow)
		s.Add(Job{ID: "p", Plan: sec(10), Run: func(context.Context) error { panic("oh") }})
		if s.Add(b.job("a", sec(1), 0)) != ErrKnown {
			t.Fatal("same ID")
		}
		run(t, s, 35*time.Second, func() {
			time.Sleep(15 * time.Second)
			if s.Remove("a") != nil || s.Remove("b") != nil || s.Remove("b") != ErrNoJob {
				t.Error("remove")
			}
		})
		if strings.Contains(b.String(), "b") || strings.Count(b.String(), "a") != 1 {
			t.Fatal(b)
		}
		c, _ := s.Stats("c")
		p, _ := s.Stats("p")
		if c.Failed != 3 || !errors.Is(c.LastError, context.DeadlineExceeded) || p.Failed != 3 {
			t.Fatal(c, p)
		}
	})
}

// Many random jobs are added and removed. The heap must always give the smallest time.
func TestHeap(t *testing.T) {
	s, start := New(1), time.Now().Add(time.Hour)
	for i := range 2000 {
		s.Add(Job{ID: fmt.Sprint(i), Plan: At(start.Add(time.Duration(rand.IntN(1e6)) * time.Millisecond))})
	}
	for i := range 1000 {
		if err := s.Remove(fmt.Sprint(rand.IntN(2) + 2*i)); err != nil {
			t.Fatal(err)
		}
	}
	last := time.Time{}
	for len(s.queue) > 0 {
		it := s.queue[0]
		if it.index != 0 || it.next.Before(last) {
			t.Fatal("order")
		}
		last = it.next
		s.Remove(it.ID)
	}
	if len(s.jobs) != 0 {
		t.Fatal(len(s.jobs))
	}
}
