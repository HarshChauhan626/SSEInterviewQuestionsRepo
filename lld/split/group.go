package split

import (
	"errors"
	"maps"
	"sync"
	"time"
)

var (
	ErrAmount = errors.New("split: the amount must be positive")
	ErrMember = errors.New("split: not a member of this group")
	ErrNoItem = errors.New("split: no such expense")
)

// Expense is never changed after it was added.
type Expense struct {
	ID     string // chosen by the client
	Note   string
	PaidBy string
	Amount int64 // paise
	Shares map[string]int64
	At     time.Time
}

// Group keeps the list of expenses. The balances are
// calculated from it and kept up to date.
//
// A positive balance: the others owe this person.
// The balances of a group always add up to zero.
type Group struct {
	mu       sync.Mutex
	expenses map[string]Expense
	order    []string        // IDs, oldest first
	removed  map[string]bool // taken back, but not forgotten
	balance  map[string]int64
}

func NewGroup(members ...string) *Group {
	g := &Group{
		expenses: map[string]Expense{},
		removed:  map[string]bool{},
		balance:  map[string]int64{},
	}
	for _, m := range members {
		g.balance[m] = 0
	}
	return g
}

// Add splits the amount and updates the balances. The
// same ID twice counts once, so a retry is safe.
func (g *Group) Add(e Expense, rule Rule) (Expense, error) {
	if e.Amount <= 0 {
		return Expense{}, ErrAmount
	}
	shares, err := rule.Shares(e.Amount)
	if err != nil {
		return Expense{}, err
	}
	e.Shares = maps.Clone(shares)

	g.mu.Lock()
	defer g.mu.Unlock()
	if old, ok := g.expenses[e.ID]; ok {
		return old, nil
	}
	if !g.known(e) {
		return Expense{}, ErrMember
	}
	g.apply(e, +1)
	g.expenses[e.ID] = e
	g.order = append(g.order, e.ID)
	return e, nil
}

// Remove takes an expense back by applying it the
// other way round. The ID stays known. So a late retry
// of Add does not bring the expense back.
func (g *Group) Remove(id string) error {
	g.mu.Lock()
	defer g.mu.Unlock()
	e, ok := g.expenses[id]
	if !ok || g.removed[id] {
		return ErrNoItem
	}
	g.apply(e, -1)
	g.removed[id] = true
	return nil
}

// Settle records that from gave money to to. It is an
// expense that from paid and only to has a share in.
func (g *Group) Settle(id, from, to string, amount int64) error {
	e := Expense{ID: id, Note: "payment", PaidBy: from, Amount: amount}
	_, err := g.Add(e, Exact{to: amount})
	return err
}

func (g *Group) apply(e Expense, sign int64) {
	g.balance[e.PaidBy] += sign * e.Amount
	for person, share := range e.Shares {
		g.balance[person] -= sign * share
	}
}

func (g *Group) known(e Expense) bool {
	_, ok := g.balance[e.PaidBy]
	for person := range e.Shares {
		_, member := g.balance[person]
		ok = ok && member
	}
	return ok
}

// Balances returns a copy.
func (g *Group) Balances() map[string]int64 {
	g.mu.Lock()
	defer g.mu.Unlock()
	return maps.Clone(g.balance)
}

// History lists what counts, oldest first.
func (g *Group) History() []Expense {
	g.mu.Lock()
	defer g.mu.Unlock()
	var out []Expense
	for _, id := range g.order {
		if !g.removed[id] {
			out = append(out, g.expenses[id])
		}
	}
	return out
}
