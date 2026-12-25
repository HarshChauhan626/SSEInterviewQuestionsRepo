package parking

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

type fakePayer struct {
	mu      sync.Mutex
	charged map[string]int64
	fail    error
}

func (p *fakePayer) Charge(_ context.Context, key string, paise int64) error {
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.fail != nil {
		return p.fail
	}
	if _, done := p.charged[key]; !done {
		p.charged[key] = paise
	}
	return nil
}

var rates = Hourly{Rate: map[Size]int64{Small: 2000, Medium: 5000, Large: 10000}, FreeTime: 10 * time.Minute}

func newLot(spots ...Spot) (*Lot, *fakePayer, *time.Time) {
	p, now := &fakePayer{charged: map[string]int64{}}, time.Unix(0, 0)
	l := NewLot(NewNearest(spots), rates, p)
	l.now = func() time.Time { return now }
	return l, p, &now
}

func TestNearestAndFit(t *testing.T) {
	l, _, _ := newLot(Spot{2, 1, Medium}, Spot{1, 7, Medium}, Spot{1, 3, Medium}, Spot{1, 9, Large}, Spot{1, 1, Small})
	for i, want := range []Spot{{1, 3, Medium}, {1, 7, Medium}, {2, 1, Medium}, {1, 9, Large}} {
		got, err := l.Enter(Vehicle{fmt.Sprint("car", i), Medium})
		if err != nil || got.Spot != want {
			t.Fatalf("car %d: got %v, %v, want %v", i, got.Spot, err, want)
		}
	}
	if _, err := l.Enter(Vehicle{"late", Medium}); err != ErrFull {
		t.Fatal(err) // the small spot is free but too small
	}
	if _, err := l.Enter(Vehicle{"car0", Medium}); err != ErrInside {
		t.Fatal(err)
	}
}

func TestExit(t *testing.T) {
	l, p, now := newLot(Spot{1, 1, Medium})
	tk, _ := l.Enter(Vehicle{"DL1", Medium})
	*now = now.Add(2*time.Hour + time.Minute) // third hour has started

	p.fail = errors.New("bank is down")
	if _, err := l.Exit(context.Background(), tk.ID); err == nil || l.Free()[Medium] != 0 {
		t.Fatal("a failed payment must keep the spot taken")
	}
	p.fail = nil
	if fee, err := l.Exit(context.Background(), tk.ID); err != nil || fee != 15000 {
		t.Fatal(fee, err)
	}
	if _, err := l.Exit(context.Background(), tk.ID); err != ErrBusy {
		t.Fatal(err)
	}
	if _, err := l.Exit(context.Background(), "T99"); err != ErrNoTicket {
		t.Fatal(err)
	}
	if l.Free()[Medium] != 1 {
		t.Fatal("spot was not freed")
	}
	if _, err := l.Enter(Vehicle{"DL1", Medium}); err != nil {
		t.Fatal(err)
	}
}

func TestPricing(t *testing.T) {
	p := DailyCap{Next: rates, Max: map[Size]int64{Medium: 30000}}
	for _, c := range []struct {
		stay time.Duration
		want int64
	}{
		{10 * time.Minute, 0},
		{11 * time.Minute, 5000},
		{time.Hour, 5000},
		{time.Hour + 1, 10000},
		{9 * time.Hour, 30000},
		{24 * time.Hour, 30000},
		{26 * time.Hour, 40000},
	} {
		if got := p.Fee(Medium, c.stay); got != c.want {
			t.Errorf("%v: got %d, want %d", c.stay, got, c.want)
		}
	}
}

func TestManyGates(t *testing.T) {
	var spots []Spot
	for i := range 100 {
		spots = append(spots, Spot{i/50 + 1, i % 50, Medium})
	}
	l, p, now := newLot(spots...)
	var taken sync.Map
	var full atomic.Int64
	var wg sync.WaitGroup
	tickets := make(chan string, 100)
	for i := range 300 {
		wg.Go(func() {
			tk, err := l.Enter(Vehicle{fmt.Sprint(i), Medium})
			if err != nil {
				full.Add(1)
				return
			}
			if _, twice := taken.LoadOrStore(tk.Spot, i); twice {
				t.Errorf("spot %v given twice", tk.Spot)
			}
			tickets <- tk.ID
		})
	}
	wg.Wait()
	if full.Load() != 200 {
		t.Fatalf("%d were refused", full.Load())
	}
	close(tickets)
	*now = now.Add(time.Hour)
	var ok atomic.Int64
	for id := range tickets {
		for range 2 { // the driver presses Pay twice
			wg.Go(func() {
				if _, err := l.Exit(context.Background(), id); err == nil {
					ok.Add(1)
				}
			})
		}
	}
	wg.Wait()
	if ok.Load() != 100 || len(p.charged) != 100 || l.Free()[Medium] != 100 {
		t.Fatal(ok.Load(), len(p.charged), l.Free())
	}
}

// How long does a gate hold the lock? One entry and one exit, 1,000 spots.
func BenchmarkEnterExit(b *testing.B) {
	var spots []Spot
	for i := range 1000 {
		spots = append(spots, Spot{i/100 + 1, i % 100, Medium})
	}
	l := NewLot(NewNearest(spots), rates, &fakePayer{charged: map[string]int64{}})
	for b.Loop() {
		tk, _ := l.Enter(Vehicle{"DL1", Medium})
		l.Exit(context.Background(), tk.ID)
	}
}
