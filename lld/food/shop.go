package food

import (
	"errors"
	"sync"
	"time"
)

var (
	ErrDish  = errors.New("food: not on the menu")
	ErrCount = errors.New("food: nothing ordered")
	ErrPrice = errors.New("food: the price has changed")
	ErrOrder = errors.New("food: no such order")
)

// Shop is one restaurant with its orders.
type Shop struct {
	Delivery int64         // fee in paise
	Answer   time.Duration // time to accept an order

	mu     sync.Mutex
	menu   map[string]int64 // dish -> price
	orders map[string]*Order
	events []Event // everything that happened, in order
}

func NewShop(menu map[string]int64, delivery int64, answer time.Duration) *Shop {
	return &Shop{Delivery: delivery, Answer: answer, menu: menu, orders: map[string]*Order{}}
}

func (s *Shop) SetPrice(dish string, price int64) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.menu[dish] = price
}

// Place takes an order. seen is the total on the screen
// of the customer. He must not pay a different one.
func (s *Shop) Place(id, customer string, want map[string]int, seen int64) (Order, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if o := s.orders[id]; o != nil {
		return o.copy(), nil // the app has asked twice
	}
	o := &Order{ID: id, Customer: customer, Delivery: s.Delivery}
	for dish, count := range want {
		price, ok := s.menu[dish]
		if !ok {
			return Order{}, ErrDish
		}
		if count <= 0 {
			return Order{}, ErrCount
		}
		o.Lines = append(o.Lines, Line{dish, price, count})
	}
	if len(o.Lines) == 0 {
		return Order{}, ErrCount
	}
	if o.Total() != seen {
		return Order{}, ErrPrice
	}
	now := time.Now()
	o.State = Placed
	o.AnswerBy = now.Add(s.Answer)
	s.orders[id] = o
	o.History = []Event{{id, now, "place", Customer, Placed}}
	s.events = append(s.events, o.History...)
	return o.copy(), nil
}

// Do changes an order, if the table allows it.
func (s *Shop) Do(id string, do Action, by Role) (Order, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	o := s.orders[id]
	if o == nil {
		return Order{}, ErrOrder
	}
	s.expire(o, time.Now())
	e, err := o.change(do, by, time.Now())
	if err != nil {
		return o.copy(), err
	}
	s.events = append(s.events, e)
	return o.copy(), nil
}

// expire cancels an order that nobody accepted in time.
func (s *Shop) expire(o *Order, now time.Time) {
	if o.State == Placed && !now.Before(o.AnswerBy) {
		if e, err := o.change(Cancel, Clock, now); err == nil {
			s.events = append(s.events, e)
		}
	}
}

// Sweep looks for orders without an answer. Call it
// every few seconds, so that the customer hears of it.
func (s *Shop) Sweep() {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, o := range s.orders {
		s.expire(o, time.Now())
	}
}

// Since returns the events from number n on. Messages,
// statistics and the search for a rider read here, each
// at its own speed.
func (s *Shop) Since(n int) []Event {
	s.mu.Lock()
	defer s.mu.Unlock()
	if n >= len(s.events) {
		return nil
	}
	return append([]Event(nil), s.events[n:]...)
}
