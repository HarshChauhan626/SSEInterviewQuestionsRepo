package split

import (
	"cmp"
	"slices"
)

type Payment struct {
	From, To string
	Amount   int64
}

type person struct {
	name string
	open int64 // what is still open, always positive
}

// Simplify returns payments that bring every balance
// to zero. With n people it needs at most n-1.
func Simplify(balance map[string]int64) []Payment {
	var gets, owes []person
	for name, b := range balance {
		if b > 0 {
			gets = append(gets, person{name, b})
		} else if b < 0 {
			owes = append(owes, person{name, -b})
		}
	}
	var out []Payment
	for len(gets) > 0 { // both lists end together
		biggestFirst(gets)
		biggestFirst(owes)
		g, o := &gets[0], &owes[0]
		pay := min(g.open, o.open)
		out = append(out, Payment{o.name, g.name, pay})
		g.open -= pay
		o.open -= pay
		if g.open == 0 {
			gets = gets[1:]
		}
		if o.open == 0 {
			owes = owes[1:]
		}
	}
	return out
}

func biggestFirst(p []person) {
	slices.SortFunc(p, func(a, b person) int {
		return cmp.Or(cmp.Compare(b.open, a.open), cmp.Compare(a.name, b.name))
	})
}

// Fewest returns the smallest possible number of
// payments. It tries all subsets, so it is only for
// small groups, up to about 20 people.
//
// The idea: people whose balances add up to zero can
// settle among themselves. A set of k people needs k-1
// payments, so every extra set saves one.
func Fewest(balance map[string]int64) int {
	var b []int64
	for _, v := range balance {
		if v != 0 {
			b = append(b, v)
		}
	}
	n := len(b)
	sum := make([]int64, 1<<n) // sum of each subset
	sets := make([]int, 1<<n)  // most zero sets inside
	for mask := 1; mask < 1<<n; mask++ {
		for i := range n {
			if mask&(1<<i) != 0 {
				rest := mask &^ (1 << i)
				sum[mask] = sum[rest] + b[i]
				sets[mask] = max(sets[mask], sets[rest])
			}
		}
		if sum[mask] == 0 {
			sets[mask]++
		}
	}
	return n - sets[1<<n-1]
}
