package booking

import (
	"context"
	"errors"
	"fmt"
	"slices"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

type fakePayer struct {
	mu      sync.Mutex
	charged map[string]int64
	fail    error
	during  func() // runs while the bank "thinks"
}

func (p *fakePayer) Charge(_ context.Context, key string, paise int64) error {
	if p.during != nil {
		p.during()
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.fail != nil {
		return p.fail
	}
	p.charged[key] = paise
	return nil
}

func hall(rows string, n int) (out [][]Seat) {
	for _, r := range rows {
		var row []Seat
		for i := 1; i <= n; i++ {
			row = append(row, Seat{ID: fmt.Sprintf("%c%d", r, i)})
		}
		out = append(out, row)
	}
	return
}

func newShow(rows [][]Seat) (*Show, *fakePayer, *time.Time) {
	p, now := &fakePayer{charged: map[string]int64{}}, time.Unix(0, 0)
	s := NewShow("S1", rows, Config{
		HoldFor: 5 * time.Minute, Payer: p, Now: func() time.Time { return now },
		Pricing: PerTier{Normal: 20000, Premium: 35000},
	})
	return s, p, &now
}

var bg = context.Background()

func TestAllOrNothing(t *testing.T) {
	s, _, _ := newShow(hall("A", 5))
	s.Hold("asha", "A3")
	_, err := s.Hold("ravi", "A1", "A2", "A3")
	var taken *TakenError
	if !errors.As(err, &taken) || taken.Seat != "A3" {
		t.Fatal(err)
	}
	if got := s.Free(); !slices.Equal(got, []string{"A1", "A2", "A4", "A5"}) {
		t.Fatal("A1 and A2 must stay free:", got)
	}
	for _, bad := range [][]string{{}, {"A1", "A1"}, {"Z9"}} {
		if _, err := s.Hold("x", bad...); err == nil {
			t.Fatal("should be refused:", bad)
		}
	}
}

func TestHoldRunsOut(t *testing.T) {
	s, _, now := newShow(hall("A", 2))
	h, _ := s.Hold("asha", "A1", "A2")
	*now = now.Add(5*time.Minute - 1)
	if _, err := s.Hold("ravi", "A1"); err == nil {
		t.Fatal("too early")
	}
	*now = now.Add(1)
	if _, err := s.Hold("ravi", "A1"); err != nil {
		t.Fatal(err)
	}
	if err := s.Confirm(bg, h.ID); err != ErrExpired {
		t.Fatal(err)
	}
	if err := s.Release(h.ID); err != ErrExpired || len(s.holds) != 1 {
		t.Fatal("the old hold should be gone", err, len(s.holds))
	}
}

func TestClockStopsWhilePaying(t *testing.T) {
	s, p, now := newShow(hall("A", 1))
	h, _ := s.Hold("asha", "A1")
	p.during = func() {
		*now = now.Add(time.Hour) // a very slow bank
		if _, err := s.Hold("ravi", "A1"); err == nil {
			t.Error("the seat was given away during the payment")
		}
		if err := s.Confirm(bg, h.ID); err != ErrPaying {
			t.Error("second click:", err)
		}
	}
	if err := s.Confirm(bg, h.ID); err != nil || p.charged[h.ID] != 20000 {
		t.Fatal(err, p.charged)
	}
	if len(s.Free()) != 0 {
		t.Fatal("must be booked")
	}
}

func TestFailedPayment(t *testing.T) {
	s, p, now := newShow(hall("A", 1))
	h, _ := s.Hold("asha", "A1")
	p.fail = errors.New("card refused")
	if err := s.Confirm(bg, h.ID); err != p.fail || len(s.Free()) != 0 {
		t.Fatal("the hold should go on", err)
	}
	*now = now.Add(5 * time.Minute)
	if len(s.Free()) != 1 {
		t.Fatal("and then run out")
	}
}

func TestTogether(t *testing.T) {
	s, _, _ := newShow(hall("AB", 8))
	want := func(n int, ids ...string) {
		t.Helper()
		if got, ok := s.Together(n); ok != (ids != nil) || !slices.Equal(got, ids) {
			t.Fatalf("n=%d got %v want %v", n, got, ids)
		}
	}
	want(2, "B4", "B5")
	s.Hold("x", "B4")
	want(2, "B5", "B6")
	want(3, "B5", "B6", "B7")
	want(5, "A2", "A3", "A4", "A5", "A6") // row B has only 4 in a row
	want(9)
	want(0)
}

func TestRush(t *testing.T) {
	s, p, _ := newShow(hall("ABCDE", 20))
	var booked sync.Map
	var seats atomic.Int64
	var wg sync.WaitGroup
	for u := range 400 {
		wg.Go(func() {
			ids := []string{fmt.Sprintf("%c%d", 'A'+u%5, u%19+1), fmt.Sprintf("%c%d", 'A'+u%5, u%19+2)}
			if u%2 == 0 {
				slices.Reverse(ids) // the other way round, on purpose
			}
			h, err := s.Hold(fmt.Sprint(u), ids...)
			if err != nil {
				return
			}
			if err := s.Confirm(bg, h.ID); err != nil {
				t.Error(err)
			}
			for _, id := range ids {
				if _, twice := booked.LoadOrStore(id, u); twice {
					t.Error("sold twice:", id)
				}
				seats.Add(1)
			}
		})
	}
	wg.Wait()
	if int(seats.Load())+len(s.Free()) != 100 || len(p.charged)*2 != int(seats.Load()) {
		t.Fatal(seats.Load(), len(s.Free()), len(p.charged))
	}
}
