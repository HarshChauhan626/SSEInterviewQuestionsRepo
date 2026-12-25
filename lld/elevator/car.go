// Package elevator controls the lifts of a building.
//
// car.go is one lift: where it goes next, when it stops, what the doors do.
// building.go has several lifts and decides which one answers a call.
package elevator

import "maps"

type Dir int

const (
	Down Dir = -1
	Idle Dir = 0
	Up   Dir = 1
)

// Call is a button on a floor. People press up or down,
// they do not say where they want to go.
type Call struct {
	Floor int
	Dir   Dir
}

// Car is one lift. It has no lock and no clock: Step
// moves it on by one tick.
type Car struct {
	Floor int
	Dir   Dir
	Open  int // ticks until the doors are closed

	inside map[int]bool  // buttons pressed in the car
	calls  map[Call]bool // calls on floors, given to this car
}

const openTicks = 3

func NewCar(floor int) *Car {
	return &Car{Floor: floor, inside: map[int]bool{}, calls: map[Call]bool{}}
}

// Step does one thing: wait at the doors, open them, or
// move by one floor.
func (c *Car) Step() {
	if c.Open > 0 {
		c.Open--
		return
	}
	c.Dir = c.choose()
	if c.wanted(c.Dir) {
		c.stop()
		return
	}
	c.Floor += int(c.Dir)
}

// choose keeps the direction as long as there is work
// ahead. Only then does the car turn.
func (c *Car) choose() Dir {
	switch {
	case len(c.inside)+len(c.calls) == 0:
		return Idle
	case c.Dir == Idle:
		return c.nearest()
	case c.wanted(c.Dir) || c.ahead(c.Dir):
		return c.Dir
	}
	return -c.Dir
}

// wanted: does somebody want to get out here, or get in
// for this direction?
func (c *Car) wanted(d Dir) bool {
	return c.inside[c.Floor] || c.calls[Call{c.Floor, d}]
}

// ahead: is there any work further in this direction?
func (c *Car) ahead(d Dir) bool {
	for f := range c.inside {
		if (f-c.Floor)*int(d) > 0 {
			return true
		}
	}
	for call := range c.calls {
		if (call.Floor-c.Floor)*int(d) > 0 {
			return true
		}
	}
	return false
}

// stop opens the doors and marks the work as done.
func (c *Car) stop() {
	delete(c.inside, c.Floor)
	here := Call{c.Floor, c.Dir}
	if !c.calls[here] && !c.ahead(c.Dir) {
		here.Dir = -c.Dir // the last stop: take those who go back
		if c.calls[here] {
			c.Dir = here.Dir
		}
	}
	delete(c.calls, here)
	c.Open = openTicks
}

// Reopen is the button with the two arrows, or a foot in
// the door.
func (c *Car) Reopen() {
	if c.Open > 0 {
		c.Open = openTicks
	}
}

// nearest is the direction of the closest stop. It is
// only used when the car stands still.
func (c *Car) nearest() Dir {
	best, dir := 1<<30, Up
	look := func(floor int, here Dir) {
		dist, d := floor-c.Floor, Up
		if dist < 0 {
			dist, d = -dist, Down
		}
		if dist == 0 {
			d = here
		}
		if dist < best || dist == best && d == Up {
			best, dir = dist, d
		}
	}
	for f := range c.inside {
		look(f, Up)
	}
	for call := range c.calls {
		look(call.Floor, call.Dir)
	}
	return dir
}

// Wait answers: in how many ticks would this car open its
// doors for the call? It asks a copy of the car.
func (c *Car) Wait(call Call) int {
	copy := *c
	copy.inside, copy.calls = maps.Clone(c.inside), maps.Clone(c.calls)
	copy.calls[call] = true
	n := 0
	for ; copy.calls[call]; n++ {
		copy.Step()
	}
	return n
}
