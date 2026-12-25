package elevator

import (
	"context"
	"errors"
	"sync"
	"time"
)

var (
	ErrFloor = errors.New("elevator: no such floor")
	ErrCar   = errors.New("elevator: no such car")
	ErrNone  = errors.New("elevator: no car is working")
)

// Building owns the cars. All buttons come in here, and
// one lock guards everything.
type Building struct {
	top int // floors are 0 to top

	mu      sync.Mutex
	cars    []*Car
	working []bool
}

func NewBuilding(top, cars int) *Building {
	b := &Building{top: top}
	for range cars {
		b.cars = append(b.cars, NewCar(0))
		b.working = append(b.working, true)
	}
	return b
}

// Call is a button on a floor. It returns the car that
// will come.
func (b *Building) Call(floor int, dir Dir) (int, error) {
	if floor < 0 || floor > b.top || dir == Idle ||
		floor == 0 && dir == Down || floor == b.top && dir == Up {
		return 0, ErrFloor
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	return b.assign(Call{floor, dir})
}

// assign gives the call to the car that is there first.
func (b *Building) assign(call Call) (int, error) {
	best, wait := -1, 0
	for i, c := range b.cars {
		if !b.working[i] {
			continue
		}
		if c.calls[call] {
			return i, nil // somebody has pressed it already
		}
		if w := c.Wait(call); best < 0 || w < wait {
			best, wait = i, w
		}
	}
	if best < 0 {
		return 0, ErrNone
	}
	b.cars[best].calls[call] = true
	return best, nil
}

// Press is a button inside a car.
func (b *Building) Press(car, floor int) error {
	if floor < 0 || floor > b.top {
		return ErrFloor
	}
	b.mu.Lock()
	defer b.mu.Unlock()
	if car < 0 || car >= len(b.cars) || !b.working[car] {
		return ErrCar
	}
	b.cars[car].inside[floor] = true
	return nil
}

// Stop takes a car out of service. Its calls go to the
// others, so nobody waits for a car that never comes.
func (b *Building) Stop(car int) error {
	b.mu.Lock()
	defer b.mu.Unlock()
	if car < 0 || car >= len(b.cars) || !b.working[car] {
		return ErrCar
	}
	b.working[car] = false
	c := b.cars[car]
	calls := c.calls
	c.calls, c.inside = map[Call]bool{}, map[int]bool{}
	var err error
	for call := range calls {
		if _, e := b.assign(call); e != nil {
			err = e
			c.calls[call] = true // keep it for later
		}
	}
	return err
}

// Start brings a car back.
func (b *Building) Start(car int) error {
	b.mu.Lock()
	defer b.mu.Unlock()
	if car < 0 || car >= len(b.cars) || b.working[car] {
		return ErrCar
	}
	b.working[car] = true
	return nil
}

// Step moves every working car by one tick.
func (b *Building) Step() {
	b.mu.Lock()
	defer b.mu.Unlock()
	for i, c := range b.cars {
		if b.working[i] {
			c.Step()
		}
	}
}

// Run is the only place that knows real time.
func (b *Building) Run(ctx context.Context, tick time.Duration) {
	t := time.NewTicker(tick)
	defer t.Stop()
	for {
		select {
		case <-t.C:
			b.Step()
		case <-ctx.Done():
			return
		}
	}
}
