// Package split keeps track of who paid what in a group, and works out who has to
// pay whom at the end.
//
// rules.go cuts one bill into shares. group.go keeps the balances. settle.go finds
// the payments that make everybody even.
package split

import (
	"cmp"
	"errors"
	"slices"
)

var ErrShares = errors.New("split: the shares do not add up")

// Rule cuts an amount into shares, in paise. The
// shares must add up to the amount, exactly.
type Rule interface {
	Shares(amount int64) (map[string]int64, error)
}

// Equal: everybody pays the same.
type Equal []string

func (e Equal) Shares(amount int64) (map[string]int64, error) {
	weights := map[string]int64{}
	for _, person := range e {
		weights[person] = 1
	}
	return byWeight(amount, weights)
}

// Percent: whole percent for each person.
type Percent map[string]int64

func (p Percent) Shares(amount int64) (map[string]int64, error) {
	var sum int64
	for _, percent := range p {
		sum += percent
	}
	if sum != 100 {
		return nil, ErrShares
	}
	return byWeight(amount, p)
}

// Exact: the amounts are given.
type Exact map[string]int64

func (e Exact) Shares(amount int64) (map[string]int64, error) {
	var sum int64
	for _, share := range e {
		if share < 0 {
			return nil, ErrShares
		}
		sum += share
	}
	if sum != amount {
		return nil, ErrShares
	}
	return e, nil
}

// byWeight cuts amount in proportion to the weights.
// Rounding down leaves a few paise. They go to those
// who lost the most by rounding.
func byWeight(amount int64, weights map[string]int64) (map[string]int64, error) {
	type part struct {
		person string
		lost   int64
	}
	var total int64
	for _, w := range weights {
		if w < 0 {
			return nil, ErrShares
		}
		total += w
	}
	if total == 0 {
		return nil, ErrShares
	}
	shares, left := map[string]int64{}, amount
	var parts []part
	for person, w := range weights {
		shares[person] = amount * w / total
		left -= shares[person]
		parts = append(parts, part{person, amount * w % total})
	}
	slices.SortFunc(parts, func(a, b part) int {
		return cmp.Or(cmp.Compare(b.lost, a.lost), cmp.Compare(a.person, b.person))
	})
	for i := range left {
		shares[parts[i].person]++
	}
	return shares, nil
}
