package food

import (
	"errors"
	"fmt"
	"math/rand/v2"
	"slices"
	"strings"
	"sync"
	"testing"
	"testing/synctest"
	"time"
)

func shop() *Shop {
	return NewShop(map[string]int64{"dosa": 12000, "chai": 3000}, 4000, 5*time.Minute)
}

func TestPrice(t *testing.T) {
	s := shop()
	o, err := s.Place("1", "asha", map[string]int{"dosa": 2, "chai": 1}, 31000)
	if err != nil || o.Food() != 27000 || o.State != Placed {
		t.Fatal(o, err)
	}
	s.SetPrice("dosa", 15000)
	if o, _ := s.Place("1", "asha", map[string]int{"dosa": 9}, 1); o.Total() != 31000 {
		t.Fatal("the same ID is the same order, with the old price", o)
	}
	for _, c := range []struct {
		want map[string]int
		seen int64
		err  error
	}{
		{map[string]int{"dosa": 1}, 16000, ErrPrice}, // the screen shows the old price
		{map[string]int{"dosa": 1}, 19000, nil},
		{map[string]int{"pizza": 1}, 4000, ErrDish},
		{map[string]int{"dosa": -1}, -11000, ErrCount},
		{nil, 4000, ErrCount},
	} {
		if _, err := s.Place(fmt.Sprint(c), "ravi", c.want, c.seen); err != c.err {
			t.Error(c, err)
		}
	}
	o.Lines[0].Price = 1 // a copy: the shop does not notice
	if o, _ := s.Do("1", Accept, Kitchen); o.Total() != 31000 {
		t.Fatal(o)
	}
}

// Every state with every action by every role: only what is in the table may work.
func TestStates(t *testing.T) {
	allowed := 0
	for _, from := range []State{Placed, Accepted, Ready, PickedUp, Delivered, Cancelled} {
		for _, do := range []Action{Accept, Cook, PickUp, Deliver, Cancel} {
			for _, by := range []Role{Customer, Kitchen, Rider, Clock} {
				o := &Order{State: from}
				_, err := o.change(do, by, time.Now())
				if err == nil {
					allowed++
				}
				if (err == nil) != (len(o.History) == 1) || err != nil && o.State != from {
					t.Error(from, do, by, o)
				}
				if err == nil && (from == Delivered || from == Cancelled) {
					t.Error("the end must be the end", from, do, by)
				}
			}
		}
	}
	if allowed != 9 {
		t.Fatal(allowed)
	}
}

func TestLifeAndRefunds(t *testing.T) {
	place := func() *Shop {
		s := shop()
		s.Place("1", "asha", map[string]int{"dosa": 1}, 16000)
		return s
	}
	s := place()
	for _, m := range []move{{do: Accept, by: Kitchen}, {do: Cook, by: Kitchen}, {do: PickUp, by: Rider}, {do: Deliver, by: Rider}} {
		if _, err := s.Do("1", m.do, m.by); err != nil {
			t.Fatal(err)
		}
	}
	o, err := s.Do("1", Cancel, Customer)
	if err != ErrNotNow || len(o.History) != 5 || o.Refund != 0 {
		t.Fatal(o, err)
	}
	var says []string
	for _, e := range s.Since(1) {
		says = append(says, string(e.State))
	}
	if strings.Join(says, ", ") != "accepted, ready, picked up, delivered" || s.Since(5) != nil {
		t.Fatal(says)
	}
	s = place()
	if o, _ := s.Do("1", Cancel, Customer); o.Refund != 16000 {
		t.Fatal(o.Refund)
	}
	s = place()
	s.Do("1", Accept, Kitchen)
	if o, _ := s.Do("1", Cancel, Customer); o.Refund != 4000 {
		t.Fatal(o.Refund)
	}
	s = place()
	s.Do("1", Accept, Kitchen)
	if o, _ := s.Do("1", Cancel, Kitchen); o.Refund != 16000 {
		t.Fatal(o.Refund)
	}
}

func TestNobodyAnswers(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		s := shop()
		s.Place("a", "asha", map[string]int{"chai": 1}, 7000)
		s.Place("b", "asha", map[string]int{"chai": 1}, 7000)
		time.Sleep(5*time.Minute - 1)
		if _, err := s.Do("a", Accept, Kitchen); err != nil {
			t.Fatal("one moment before the end", err)
		}
		time.Sleep(1)
		if o, err := s.Do("b", Accept, Kitchen); err != ErrNotNow || o.State != Cancelled || o.Refund != 7000 {
			t.Fatal("too late, even without Sweep", o, err)
		}
		n := len(s.Since(0))
		s.Sweep()
		s.Sweep()
		if len(s.Since(0)) != n {
			t.Fatal("cancelled twice")
		}
	})
}

// The customer cancels at the same moment as the kitchen accepts.
func TestRace(t *testing.T) {
	for range 200 {
		s := shop()
		s.Place("1", "asha", map[string]int{"chai": 1}, 7000)
		var wg sync.WaitGroup
		wg.Go(func() { s.Do("1", Accept, Kitchen) })
		wg.Go(func() { s.Do("1", Cancel, Customer) })
		wg.Wait()
		o, _ := s.Do("1", "look", Customer)
		if o.State != Cancelled || o.Refund != 7000 && o.Refund != 4000 {
			t.Fatal(o)
		}
	}
}

func TestOffers(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		r := NewRiders(30 * time.Second)
		r.Move("kabir", Point{1, 0})
		r.Move("meera", Point{2, 0})
		r.Move("ravi", Point{3, 0})
		ask := func(order, want string) {
			t.Helper()
			if got, err := r.Offer(order, Point{}); got != want {
				t.Fatalf("%s: %q, want %q (%v)", order, got, want, err)
			}
		}
		ask("1", "kabir")
		ask("1", "kabir") // asking again changes nothing
		ask("2", "meera") // kabir is reserved
		if r.Answer("1", "kabir", false) != nil {
			t.Fatal("no is fine")
		}
		ask("1", "ravi") // kabir said no, meera is reserved
		time.Sleep(30 * time.Second)
		if r.Answer("2", "meera", true) != ErrGone {
			t.Fatal("too late")
		}
		ask("2", "kabir")
		if r.Answer("2", "kabir", true) != nil || r.Answer("2", "kabir", true) != nil || r.Answer("2", "ravi", true) != ErrGone {
			t.Fatal("yes, twice, and a stranger")
		}
		ask("1", "meera") // ravi was too slow
		r.Answer("1", "meera", false)
		if _, err := r.Offer("1", Point{}); err != ErrNobody {
			t.Fatal(err)
		}
		ask("1", "meera") // a new round, everybody is asked again
		r.Done("2")
		ask("3", "kabir")
	})
}

func TestManyOffers(t *testing.T) {
	r := NewRiders(time.Hour)
	for i := range 50 {
		r.Move(fmt.Sprint(i), Point{rand.Float64(), rand.Float64()})
	}
	var wg sync.WaitGroup
	var mu sync.Mutex
	got, nobody := map[string]string{}, 0
	for i := range 200 {
		wg.Go(func() {
			order := fmt.Sprint("o", i)
			id, err := r.Offer(order, Point{})
			mu.Lock()
			defer mu.Unlock()
			if errors.Is(err, ErrNobody) {
				nobody++
				return
			}
			if old := got[id]; old != "" {
				t.Error(id, "has", old, "and", order)
			}
			got[id] = order
		})
	}
	wg.Wait()
	if len(got) != 50 || nobody != 150 {
		t.Fatal(len(got), nobody)
	}
}

func way(ks, rs []Point, got []int) (sum float64) {
	for i, j := range got {
		sum += rs[j].To(ks[i])
	}
	return sum
}

func TestMatch(t *testing.T) {
	ks, rs := []Point{{4, 0}, {0, 0}}, []Point{{3, 0}, {9, 0}}
	if a, b := OneByOne(ks, rs), Together(ks, rs); way(ks, rs, a) != 10 || way(ks, rs, b) != 8 {
		t.Fatal(a, b)
	}
	r := rand.New(rand.NewPCG(7, 7))
	points := func(n int) (p []Point) {
		for range n {
			p = append(p, Point{r.Float64() * 5, r.Float64() * 5})
		}
		return p
	}
	var one, all float64
	const rounds, orders = 2000, 6
	for range rounds {
		ks, rs := points(orders), points(8)
		a, b := OneByOne(ks, rs), Together(ks, rs)
		if s := slices.Clone(b); len(slices.Compact(slices.Sorted(slices.Values(s)))) != orders {
			t.Fatal("a rider twice", b)
		}
		x, y := way(ks, rs, a), way(ks, rs, b)
		if y > x+1e-9 {
			t.Fatal("worse than one by one")
		}
		one, all = one+x, all+y
	}
	t.Logf("km to the kitchen: one by one %.2f, together %.2f", one/rounds/orders, all/rounds/orders)
}
