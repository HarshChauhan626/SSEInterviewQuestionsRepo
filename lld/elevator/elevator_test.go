package elevator

import (
	"context"
	"fmt"
	"math/rand/v2"
	"strings"
	"sync"
	"testing"
	"testing/synctest"
	"time"
)

// stops steps a car until it is idle and lists the floors where it opened.
func stops(c *Car) string {
	var out []string
	for range 1000 {
		was := c.Open
		c.Step()
		if c.Open == openTicks && was == 0 {
			out = append(out, fmt.Sprint(c.Floor))
		}
		if c.Dir == Idle {
			break
		}
	}
	return strings.Join(out, " ")
}

func car(floor int, dir Dir, inside []int, calls ...Call) *Car {
	c := NewCar(floor)
	c.Dir = dir
	for _, f := range inside {
		c.inside[f] = true
	}
	for _, call := range calls {
		c.calls[call] = true
	}
	return c
}

func TestOneCar(t *testing.T) {
	for _, c := range []struct {
		name string
		car  *Car
		want string
	}{
		{"in the order of the way, not of the buttons", car(0, Idle, []int{7, 2, 5}), "2 5 7"},
		{"first up, then down", car(4, Up, []int{6, 2, 9, 1}), "6 9 2 1"},
		{"a down call is skipped on the way up", car(0, Up, []int{8}, Call{3, Down}), "8 3"},
		{"an up call is taken along", car(0, Up, []int{8}, Call{3, Up}), "3 8"},
		{"the highest down call is where it turns", car(0, Idle, nil, Call{5, Down}, Call{9, Down}, Call{7, Down}), "9 7 5"},
		{"both buttons on one floor", car(0, Up, []int{8}, Call{3, Up}, Call{3, Down}), "3 8 3"},
		{"already here", car(3, Idle, nil, Call{3, Down}), "3"},
		{"one stop for getting out and in", car(0, Up, []int{4}, Call{4, Down}), "4"},
		{"nothing to do", car(3, Idle, nil), ""},
	} {
		if got := stops(c.car); got != c.want {
			t.Errorf("%s: %s, want %s", c.name, got, c.want)
		}
	}
}

// From any state, every stop is served, and within two trips through the building.
func TestNobodyIsForgotten(t *testing.T) {
	r := rand.New(rand.NewPCG(1, 2))
	for range 20000 {
		c := car(r.IntN(10), Dir(r.IntN(3)-1), nil)
		for range r.IntN(6) {
			c.inside[r.IntN(10)] = true
		}
		for range r.IntN(6) {
			c.calls[Call{r.IntN(10), []Dir{Up, Down}[r.IntN(2)]}] = true
		}
		n := 0
		for ; len(c.inside)+len(c.calls) > 0; n++ {
			if c.Step(); n > 200 {
				t.Fatal("never finishes", c)
			}
			if c.Floor < 0 || c.Floor > 9 {
				t.Fatal("left the building", c)
			}
		}
	}
}

func TestDoors(t *testing.T) {
	c := car(0, Up, []int{1, 3})
	c.Reopen() // does nothing while it moves
	c.Step()   // floor 1
	c.Step()   // doors open
	if c.Floor != 1 || c.Open != openTicks {
		t.Fatal(c)
	}
	c.Step()
	c.Reopen()
	for range openTicks {
		if c.Step(); c.Floor != 1 {
			t.Fatal("must not move with open doors")
		}
	}
	if c.Step(); c.Floor != 2 {
		t.Fatal(c)
	}
}

func TestDispatch(t *testing.T) {
	b := NewBuilding(9, 2)
	b.cars[0] = car(6, Up, []int{9}) // near, but going away
	b.cars[1] = car(0, Idle, nil)    // far, but free
	if i, _ := b.Call(5, Down); i != 1 {
		t.Fatal("the near car comes back too late:", b.cars[0].Wait(Call{5, Down}), b.cars[1].Wait(Call{5, Down}))
	}
	if i, _ := b.Call(7, Up); i != 0 {
		t.Fatal("this one is on its way")
	}
	if i, _ := b.Call(5, Down); i != 1 || len(b.cars[1].calls) != 1 {
		t.Fatal("pressed twice")
	}
	if b.Stop(1); !b.cars[0].calls[Call{5, Down}] {
		t.Fatal("the call must move to the other car")
	}
	if b.Press(1, 3) != ErrCar || b.Press(0, 10) != ErrFloor {
		t.Fatal("wrong buttons")
	}
	if b.Stop(0) != ErrNone {
		t.Fatal("nobody is left")
	}
	if _, err := b.Call(3, Up); err != ErrNone {
		t.Fatal(err)
	}
	b.Start(0) // it still knows the calls that nobody could take
	if len(b.cars[0].calls) != 2 {
		t.Fatal(b.cars[0].calls)
	}
	for _, c := range []Call{{-1, Up}, {10, Down}, {0, Down}, {9, Up}, {3, Idle}} {
		if _, err := b.Call(c.Floor, c.Dir); err != ErrFloor {
			t.Fatal(c)
		}
	}
}

func TestRun(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		b := NewBuilding(20, 3)
		ctx, stop := context.WithTimeout(t.Context(), time.Hour)
		defer stop()
		var wg sync.WaitGroup
		wg.Go(func() { b.Run(ctx, time.Second) })
		for i := range 50 {
			wg.Go(func() {
				time.Sleep(time.Duration(i) * time.Second)
				b.Call(1+i%19, Up)
				b.Press(i%3, i%21)
			})
		}
		wg.Wait()
		for i, c := range b.cars {
			if c.Dir != Idle || len(c.calls)+len(c.inside) > 0 {
				t.Error("not finished", i, c)
			}
		}
	})
}

// --- comparison: 3 cars, 20 floors, the same people for every way to choose ---

type person struct{ at, from, to int }

func people(seed uint64) (out []person) {
	r := rand.New(rand.NewPCG(seed, 1))
	for t := range 3600 {
		if r.Float64() < .08 {
			p := person{t, r.IntN(21), r.IntN(21)}
			if r.Float64() < .4 {
				p.from = 0
			}
			if p.from != p.to {
				out = append(out, p)
			}
		}
	}
	return out
}

// simulate returns the average and the longest wait in ticks.
func simulate(ps []person, choose func(b *Building, n int, call Call) int) (avg float64, worst int) {
	b := NewBuilding(20, 3)
	all, waiting, left, sum, n := len(ps), []person{}, len(ps), 0, 0
	for t := 0; left > 0; t++ {
		for len(ps) > 0 && ps[0].at == t {
			waiting = append(waiting, ps[0])
			ps = ps[1:]
		}
		for _, p := range waiting { // everybody who still waits looks at the button
			call := Call{p.from, Up}
			if p.to < p.from {
				call.Dir = Down
			}
			known := false
			for _, c := range b.cars {
				known = known || c.calls[call] || c.Open > 0 && c.Floor == p.from
			}
			if !known {
				b.cars[choose(b, n, call)].calls[call] = true
				n++
			}
		}
		b.Step()
		for _, c := range b.cars {
			if c.Open != openTicks {
				continue
			}
			keep := waiting[:0:0]
			for _, p := range waiting {
				if p.from == c.Floor && (p.to > p.from) == (c.Dir == Up) {
					c.inside[p.to] = true
					sum += t - p.at
					worst = max(worst, t-p.at)
					left--
				} else {
					keep = append(keep, p)
				}
			}
			waiting = keep
		}
	}
	return float64(sum) / float64(all), worst
}

func TestCompare(t *testing.T) {
	ways := []struct {
		name string
		f    func(b *Building, n int, call Call) int
	}{
		{"in turn", func(b *Building, n int, _ Call) int { return n % 3 }},
		{"nearest", func(b *Building, _ int, call Call) int {
			best := 0
			for i, c := range b.cars {
				if abs(c.Floor-call.Floor) < abs(b.cars[best].Floor-call.Floor) {
					best = i
				}
			}
			return best
		}},
		{"first there", func(b *Building, _ int, call Call) int {
			best := 0
			for i, c := range b.cars {
				if c.Wait(call) < b.cars[best].Wait(call) {
					best = i
				}
			}
			return best
		}},
	}
	var got [3]float64
	for i, w := range ways {
		worst, count := 0, 0
		for seed := range uint64(50) {
			ps := people(seed)
			count += len(ps)
			a, m := simulate(ps, w.f)
			got[i] += a / 50
			worst = max(worst, m)
		}
		t.Logf("%-12s average wait %.1f ticks, longest %d (%d people)", w.name, got[i], worst, count)
	}
	if got[2] >= got[0] || got[2] >= got[1] {
		t.Fatal(got)
	}
}

func abs(n int) int { return max(n, -n) }

func BenchmarkWait(b *testing.B) {
	c := car(5, Up, []int{9, 12, 3}, Call{7, Down}, Call{15, Down})
	for b.Loop() {
		c.Wait(Call{2, Up})
	}
}
