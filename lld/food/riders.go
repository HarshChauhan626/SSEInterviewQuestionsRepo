package food

import (
	"errors"
	"math"
	"sync"
	"time"
)

var (
	ErrNobody = errors.New("food: no free rider")
	ErrGone   = errors.New("food: this offer is over")
)

type Point struct{ X, Y float64 } // kilometres

func (p Point) To(q Point) float64 { return math.Hypot(p.X-q.X, p.Y-q.Y) }

type offer struct {
	rider string
	until time.Time
	taken bool // the rider has said yes
}

type rider struct {
	at    Point
	order string // "" means free
}

// Riders gives each order to one rider, and each rider
// one order.
type Riders struct {
	Think time.Duration // time to answer an offer

	mu     sync.Mutex
	riders map[string]*rider
	offers map[string]*offer          // by order
	no     map[string]map[string]bool // order -> riders who did not want it
}

func NewRiders(think time.Duration) *Riders {
	return &Riders{
		Think:  think,
		riders: map[string]*rider{},
		offers: map[string]*offer{},
		no:     map[string]map[string]bool{},
	}
}

// Move reports where a rider is. The first time, he
// starts his shift.
func (r *Riders) Move(id string, at Point) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if x := r.riders[id]; x != nil {
		x.at = at
		return
	}
	r.riders[id] = &rider{at: at}
}

// Offer asks the nearest free rider. Call it again when
// time is over or he said no: then the next one is asked.
func (r *Riders) Offer(order string, kitchen Point) (string, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	if o := r.offers[order]; o != nil {
		if o.taken || time.Now().Before(o.until) {
			return o.rider, nil // still waiting for him
		}
		r.drop(order, o)
	}
	best, dist := "", math.Inf(1)
	for id, x := range r.riders {
		d := x.at.To(kitchen)
		if x.order != "" || r.no[order][id] || d > dist {
			continue
		}
		if d < dist || id < best { // the same distance: by name
			best, dist = id, d
		}
	}
	if best == "" {
		delete(r.no, order) // next time, ask everybody again
		return "", ErrNobody
	}
	// Asked means reserved. No other order gets him now.
	r.riders[best].order = order
	r.offers[order] = &offer{rider: best, until: time.Now().Add(r.Think)}
	return best, nil
}

// drop frees the rider and remembers that he did not
// want this order.
func (r *Riders) drop(order string, o *offer) {
	r.riders[o.rider].order = ""
	delete(r.offers, order)
	if r.no[order] == nil {
		r.no[order] = map[string]bool{}
	}
	r.no[order][o.rider] = true
}

// Answer is yes or no from the rider.
func (r *Riders) Answer(order, id string, yes bool) error {
	r.mu.Lock()
	defer r.mu.Unlock()
	o := r.offers[order]
	if o == nil || o.rider != id {
		return ErrGone
	}
	if o.taken {
		return nil // he pressed twice
	}
	if !time.Now().Before(o.until) {
		r.drop(order, o)
		return ErrGone
	}
	if !yes {
		r.drop(order, o)
		return nil
	}
	o.taken = true
	delete(r.no, order)
	return nil
}

// Done frees the rider after the delivery, or when the
// order was cancelled.
func (r *Riders) Done(order string) error {
	r.mu.Lock()
	defer r.mu.Unlock()
	o := r.offers[order]
	if o == nil {
		return ErrGone
	}
	r.riders[o.rider].order = ""
	delete(r.offers, order)
	delete(r.no, order)
	return nil
}
