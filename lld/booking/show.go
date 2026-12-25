// Package booking sells seats for a show: hold them for some minutes, pay, and
// they are yours. No seat is ever sold twice.
//
// show.go is the core. together.go finds seats next to each other.
package booking

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"time"
)

var (
	ErrNoSeat  = errors.New("booking: no such seat")
	ErrSeats   = errors.New("booking: choose 1 to 10 different seats")
	ErrExpired = errors.New("booking: the hold is over, choose again")
	ErrPaying  = errors.New("booking: payment is already running")
)

// TakenError tells the page which seat was the problem.
type TakenError struct{ Seat string }

func (e *TakenError) Error() string {
	return "booking: seat " + e.Seat + " is taken"
}

type Tier int

const (
	Normal Tier = iota
	Premium
)

// Seat is a chair in the hall. It has no state: the
// same chair is free tonight and sold tomorrow.
type Seat struct {
	ID   string // "C7"
	Tier Tier
}

// Hold is what the customer gets while deciding.
type Hold struct {
	ID    string
	User  string
	Seats []string
	Price int64 // paise, fixed from now on
	Until time.Time
}

type Pricing interface {
	Price(seats []Seat) int64
}

// Payer charges the same key at most once.
type Payer interface {
	Charge(ctx context.Context, key string, paise int64) error
}

// place is one seat in ONE show.
type place struct {
	seat   Seat
	booked bool
	hold   *hold // nil: nobody is holding it
}

type hold struct {
	Hold
	paying bool // the clock stops while we ask the bank
}

func (h *hold) over(now time.Time) bool {
	return !h.paying && !now.Before(h.Until)
}

func (p *place) free(now time.Time) bool {
	return !p.booked && (p.hold == nil || p.hold.over(now))
}

type Config struct {
	HoldFor time.Duration
	Pricing Pricing
	Payer   Payer
	Now     func() time.Time // for tests, default time.Now
}

// Show is one film in one hall at one time. Each show
// has its own lock, so two shows never wait for each
// other.
type Show struct {
	ID   string
	cfg  Config
	rows [][]Seat // never changes

	mu     sync.Mutex // guards everything below
	places map[string]*place
	holds  map[string]*hold
	nextID int
}

func NewShow(id string, rows [][]Seat, cfg Config) *Show {
	if cfg.Now == nil {
		cfg.Now = time.Now
	}
	s := &Show{ID: id, cfg: cfg, rows: rows, places: map[string]*place{}, holds: map[string]*hold{}}
	for _, row := range rows {
		for _, seat := range row {
			s.places[seat.ID] = &place{seat: seat}
		}
	}
	return s
}

// Hold reserves all the seats or none of them.
func (s *Show) Hold(user string, ids ...string) (Hold, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := s.cfg.Now()
	seats, err := s.check(now, ids)
	if err != nil {
		return Hold{}, err // nothing was changed
	}
	s.nextID++
	h := &hold{Hold: Hold{
		ID:   fmt.Sprintf("%s-%d", s.ID, s.nextID),
		User: user, Seats: ids,
		Price: s.cfg.Pricing.Price(seats),
		Until: now.Add(s.cfg.HoldFor),
	}}
	for _, id := range ids {
		if old := s.places[id].hold; old != nil {
			delete(s.holds, old.ID) // its time was over
		}
		s.places[id].hold = h
	}
	s.holds[h.ID] = h
	return h.Hold, nil
}

// check looks at every seat before anything changes.
func (s *Show) check(now time.Time, ids []string) ([]Seat, error) {
	if len(ids) < 1 || len(ids) > 10 {
		return nil, ErrSeats
	}
	seen := map[string]bool{}
	var seats []Seat
	for _, id := range ids {
		p, ok := s.places[id]
		switch {
		case !ok:
			return nil, ErrNoSeat
		case seen[id]:
			return nil, ErrSeats
		case !p.free(now):
			return nil, &TakenError{Seat: id}
		}
		seen[id] = true
		seats = append(seats, p.seat)
	}
	return seats, nil
}

// Confirm takes the money and books the seats. The
// lock is not held while the bank thinks.
func (s *Show) Confirm(ctx context.Context, holdID string) error {
	h, err := s.startPaying(holdID)
	if err != nil {
		return err
	}
	payErr := s.cfg.Payer.Charge(ctx, h.ID, h.Price)

	s.mu.Lock()
	defer s.mu.Unlock()
	h.paying = false // the clock runs again
	if payErr != nil {
		return payErr
	}
	for _, id := range h.Seats {
		s.places[id].booked = true
		s.places[id].hold = nil
	}
	delete(s.holds, h.ID)
	return nil
}

func (s *Show) startPaying(holdID string) (*hold, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	h, ok := s.holds[holdID]
	if !ok || h.over(s.cfg.Now()) {
		return nil, ErrExpired
	}
	if h.paying {
		return nil, ErrPaying
	}
	h.paying = true
	return h, nil
}

// Release gives the seats back before the time is up.
func (s *Show) Release(holdID string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	h, ok := s.holds[holdID]
	if !ok {
		return ErrExpired
	}
	if h.paying {
		return ErrPaying
	}
	for _, id := range h.Seats {
		if s.places[id].hold == h {
			s.places[id].hold = nil
		}
	}
	delete(s.holds, holdID)
	return nil
}

// Free lists the seats that can be chosen right now.
func (s *Show) Free() []string {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := s.cfg.Now()
	var out []string
	for _, row := range s.rows {
		for _, seat := range row {
			if s.places[seat.ID].free(now) {
				out = append(out, seat.ID)
			}
		}
	}
	return out
}

// PerTier is the simplest price rule: a price for
// each kind of seat.
type PerTier map[Tier]int64

func (p PerTier) Price(seats []Seat) (sum int64) {
	for _, s := range seats {
		sum += p[s.Tier]
	}
	return sum
}
