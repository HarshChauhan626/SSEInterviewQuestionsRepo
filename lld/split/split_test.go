package split

import (
	"fmt"
	"maps"
	"math/rand"
	"sync"
	"testing"
)

func TestShares(t *testing.T) {
	for _, c := range []struct {
		rule   Rule
		amount int64
		want   map[string]int64
	}{
		{Equal{"asha", "ravi", "meera"}, 10000, map[string]int64{"asha": 3334, "meera": 3333, "ravi": 3333}},
		{Equal{"asha", "ravi"}, 1, map[string]int64{"asha": 1, "ravi": 0}},
		{Percent{"asha": 50, "ravi": 30, "meera": 20}, 99999, map[string]int64{"asha": 49999, "ravi": 30000, "meera": 20000}},
		{Exact{"asha": 700, "ravi": 300}, 1000, map[string]int64{"asha": 700, "ravi": 300}},
		{Exact{"asha": 700, "ravi": 200}, 1000, nil},
		{Exact{"asha": 1300, "ravi": -300}, 1000, nil},
		{Percent{"asha": 50, "ravi": 40}, 1000, nil},
		{Equal{}, 1000, nil},
	} {
		got, err := c.rule.Shares(c.amount)
		if (err != nil) != (c.want == nil) || c.want != nil && !maps.Equal(got, c.want) {
			t.Errorf("%T %v: got %v %v", c.rule, c.amount, got, err)
		}
	}
}

// However odd the numbers are, not one paisa may appear or disappear.
func TestSharesAlwaysAddUp(t *testing.T) {
	r := rand.New(rand.NewSource(1))
	for range 20000 {
		w := map[string]int64{}
		for i := range 1 + r.Intn(9) {
			w[fmt.Sprint(i)] = 1 + r.Int63n(100)
		}
		amount := 1 + r.Int63n(1e7)
		s, err := byWeight(amount, w)
		var sum int64
		for _, v := range s {
			sum += v
		}
		if err != nil || sum != amount {
			t.Fatal(amount, w, s, err)
		}
	}
}

func trip(t *testing.T) *Group {
	g := NewGroup("asha", "ravi", "meera", "kabir")
	all := Equal{"asha", "ravi", "meera", "kabir"}
	for _, e := range []struct {
		Expense
		Rule
	}{
		{Expense{ID: "1", Note: "hotel", PaidBy: "asha", Amount: 800000}, all},
		{Expense{ID: "2", Note: "dinner", PaidBy: "ravi", Amount: 240000}, all},
		{Expense{ID: "3", Note: "taxi", PaidBy: "meera", Amount: 60000}, Equal{"meera", "kabir"}},
	} {
		if _, err := g.Add(e.Expense, e.Rule); err != nil {
			t.Fatal(err)
		}
	}
	return g
}

func TestGroup(t *testing.T) {
	g := trip(t)
	want := map[string]int64{"asha": 540000, "ravi": -20000, "meera": -230000, "kabir": -290000}
	if got := g.Balances(); !maps.Equal(got, want) {
		t.Fatal(got)
	}
	pay := Simplify(g.Balances())
	t.Log(pay)
	if len(pay) != 3 {
		t.Fatal(pay)
	}
	for i, p := range pay {
		if err := g.Settle(fmt.Sprint("s", i), p.From, p.To, p.Amount); err != nil {
			t.Fatal(err)
		}
	}
	for name, b := range g.Balances() {
		if b != 0 {
			t.Fatal(name, b)
		}
	}
}

func TestRemoveAndRetry(t *testing.T) {
	g := trip(t)
	before := g.Balances()
	e := Expense{ID: "4", PaidBy: "kabir", Amount: 100}
	rule := Equal{"asha", "ravi", "meera"}
	var wg sync.WaitGroup
	for range 20 { // the phone sends it again and again
		wg.Go(func() { g.Add(e, rule) })
	}
	wg.Wait()
	if b := g.Balances()["kabir"] - before["kabir"]; b != 100 {
		t.Fatal("counted more than once:", b)
	}
	if err := g.Remove("4"); err != nil || !maps.Equal(g.Balances(), before) {
		t.Fatal(err, g.Balances())
	}
	if g.Remove("4") != ErrNoItem {
		t.Fatal("removed twice")
	}
	g.Add(e, rule) // a very late retry
	if !maps.Equal(g.Balances(), before) || len(g.History()) != 3 {
		t.Fatal("the removed expense came back")
	}
	if _, err := g.Add(Expense{ID: "5", PaidBy: "asha", Amount: 5}, Equal{"stranger"}); err != ErrMember {
		t.Fatal(err)
	}
	if _, err := g.Add(Expense{ID: "6", PaidBy: "asha"}, rule); err != ErrAmount {
		t.Fatal(err)
	}
}

func TestSimplify(t *testing.T) {
	r := rand.New(rand.NewSource(2))
	greedy, best, worse := 0, 0, 0
	for range 3000 {
		n := 2 + r.Intn(7)
		b := map[string]int64{}
		var sum int64
		for i := range n - 1 {
			v := int64(r.Intn(21) - 10)
			b[fmt.Sprint(i)], sum = v, sum+v
		}
		b["last"] = -sum
		pay := Simplify(b)
		open := 0
		for _, v := range b {
			if v != 0 {
				open++
			}
		}
		if len(pay) > max(0, open-1) {
			t.Fatal("too many", b, pay)
		}
		rest := maps.Clone(b)
		for _, p := range pay {
			rest[p.From] += p.Amount
			rest[p.To] -= p.Amount
		}
		for _, v := range rest {
			if v != 0 {
				t.Fatal("not even", b, pay)
			}
		}
		f := Fewest(b)
		if f > len(pay) {
			t.Fatal("Fewest is not the fewest", b, f, pay)
		}
		greedy, best = greedy+len(pay), best+f
		if f < len(pay) {
			worse++
		}
	}
	t.Logf("greedy %d payments, best %d, not optimal in %d of 3000", greedy, best, worse)
}

// The example on the page: greedy needs 4 payments, 3 are enough.
func TestGreedyIsNotAlwaysBest(t *testing.T) {
	b := map[string]int64{"asha": 50000, "ravi": 40000, "meera": -40000, "kabir": -30000, "zoya": -20000}
	if g, f := len(Simplify(b)), Fewest(b); g != 4 || f != 3 {
		t.Fatal(g, f)
	}
}
