// Package food is the order part of a food delivery app.
//
// order.go is one order and the rules for changing it. shop.go takes orders and
// keeps them. riders.go finds somebody who brings the food. match.go compares two
// ways to do that.
package food

import (
	"errors"
	"slices"
	"time"
)

type State string

const (
	Placed    State = "placed"
	Accepted  State = "accepted"
	Ready     State = "ready"
	PickedUp  State = "picked up"
	Delivered State = "delivered"
	Cancelled State = "cancelled"
)

type Action string

const (
	Accept  Action = "accept"
	Cook    Action = "cook"
	PickUp  Action = "pick up"
	Deliver Action = "deliver"
	Cancel  Action = "cancel"
)

type Role string

const (
	Customer Role = "customer"
	Kitchen  Role = "kitchen"
	Rider    Role = "rider"
	Clock    Role = "clock" // nobody answered in time
)

var ErrNotNow = errors.New("food: not possible in this state")

type move struct {
	from State
	do   Action
	by   Role
}

// moves is the whole life of an order. What is not in
// this table cannot happen.
var moves = map[move]State{
	{Placed, Accept, Kitchen}:  Accepted,
	{Accepted, Cook, Kitchen}:  Ready,
	{Ready, PickUp, Rider}:     PickedUp,
	{PickedUp, Deliver, Rider}: Delivered,

	{Placed, Cancel, Customer}:   Cancelled,
	{Placed, Cancel, Kitchen}:    Cancelled,
	{Placed, Cancel, Clock}:      Cancelled,
	{Accepted, Cancel, Customer}: Cancelled, // costs money
	{Accepted, Cancel, Kitchen}:  Cancelled,
}

// Line is a copy from the menu. If the price changes
// tomorrow, this order stays as it was.
type Line struct {
	Dish  string
	Price int64 // paise, for one
	Count int
}

type Event struct {
	Order string
	At    time.Time
	Do    Action
	By    Role
	State State // after it
}

type Order struct {
	ID       string // chosen by the app of the customer
	Customer string
	Lines    []Line
	Delivery int64 // fee in paise
	State    State
	AnswerBy time.Time // the kitchen must accept before
	Refund   int64
	History  []Event
}

func (o *Order) Food() (sum int64) {
	for _, l := range o.Lines {
		sum += l.Price * int64(l.Count)
	}
	return sum
}

func (o *Order) Total() int64 { return o.Food() + o.Delivery }

// change is the only place that writes State.
func (o *Order) change(do Action, by Role, now time.Time) (Event, error) {
	to, ok := moves[move{o.State, do, by}]
	if !ok {
		return Event{}, ErrNotNow
	}
	if to == Cancelled {
		o.Refund = o.refund(by)
	}
	o.State = to
	e := Event{o.ID, now, do, by, to}
	o.History = append(o.History, e)
	return e, nil
}

// refund: who changes his mind late pays for the food.
func (o *Order) refund(by Role) int64 {
	if by == Customer && o.State == Accepted {
		return o.Delivery // the kitchen has started
	}
	return o.Total()
}

// copy is safe to give away: nobody can change the order
// through it.
func (o *Order) copy() Order {
	c := *o
	c.Lines, c.History = slices.Clone(o.Lines), slices.Clone(o.History)
	return c
}
