// Package parking is a parking lot with floors, vehicle types, a spot rule and
// a price rule that can both be swapped, and payment. Safe for many gates.
package parking

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

var (
	ErrFull     = errors.New("parking: no spot fits this vehicle")
	ErrInside   = errors.New("parking: this vehicle is already inside")
	ErrNoTicket = errors.New("parking: unknown ticket")
	ErrBusy     = errors.New("parking: ticket is being paid or is closed")
)

type Size int

const (
	Small  Size = iota // motorcycle
	Medium             // car
	Large              // truck
)

// Vehicle is data, not a class per type: a bike and a
// car behave the same here, only their size differs.
type Vehicle struct {
	Plate string
	Size  Size
}

type Spot struct {
	Floor, Number int
	Size          Size
}

type State int

const (
	Active State = iota // parked
	Paying              // payment is running
	Closed              // paid, the spot is free
)

type Ticket struct {
	ID      string
	Vehicle Vehicle
	Spot    Spot
	Entered time.Time
	State   State
}

// Allocator decides which spot a vehicle gets.
type Allocator interface {
	Take(size Size) (Spot, bool)
	Release(spot Spot)
	Free() map[Size]int
}

// Pricing decides what a stay costs, in paise.
type Pricing interface {
	Fee(size Size, stay time.Duration) int64
}

// Payer takes the money. key stops double charging:
// the same key is charged at most once.
type Payer interface {
	Charge(ctx context.Context, key string, paise int64) error
}

type Lot struct {
	pricing Pricing
	payer   Payer
	now     func() time.Time

	mu      sync.Mutex // guards everything below
	alloc   Allocator
	tickets map[string]*Ticket // by ticket id
	inside  map[string]bool    // by plate
	nextID  int
}

func NewLot(a Allocator, p Pricing, pay Payer) *Lot {
	return &Lot{
		pricing: p, payer: pay, now: time.Now, alloc: a,
		tickets: map[string]*Ticket{},
		inside:  map[string]bool{},
	}
}

// Enter gives the vehicle a spot and a ticket.
func (l *Lot) Enter(v Vehicle) (Ticket, error) {
	l.mu.Lock()
	defer l.mu.Unlock()
	if l.inside[v.Plate] {
		return Ticket{}, ErrInside
	}
	spot, ok := l.alloc.Take(v.Size)
	if !ok {
		return Ticket{}, ErrFull
	}
	l.nextID++
	t := &Ticket{
		ID:      fmt.Sprintf("T%d", l.nextID),
		Vehicle: v, Spot: spot, Entered: l.now(),
	}
	l.tickets[t.ID] = t
	l.inside[v.Plate] = true
	return *t, nil
}

// Exit takes the fee, then frees the spot. The lock is
// not held while the payment runs.
func (l *Lot) Exit(ctx context.Context, id string) (int64, error) {
	t, fee, err := l.startPaying(id)
	if err != nil {
		return 0, err
	}
	payErr := l.payer.Charge(ctx, id, fee)

	l.mu.Lock()
	defer l.mu.Unlock()
	if payErr != nil {
		t.State = Active // may try again
		return 0, payErr
	}
	t.State = Closed
	l.alloc.Release(t.Spot)
	delete(l.inside, t.Vehicle.Plate)
	return fee, nil
}

// startPaying lets only one caller through per ticket.
func (l *Lot) startPaying(id string) (*Ticket, int64, error) {
	l.mu.Lock()
	defer l.mu.Unlock()
	t, ok := l.tickets[id]
	if !ok {
		return nil, 0, ErrNoTicket
	}
	if t.State != Active {
		return nil, 0, ErrBusy
	}
	t.State = Paying
	stay := l.now().Sub(t.Entered)
	return t, l.pricing.Fee(t.Vehicle.Size, stay), nil
}

// Free is what the board at the entrance shows.
func (l *Lot) Free() map[Size]int {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.alloc.Free()
}
