// Package sched runs jobs at certain times.
//
// plan.go answers one question: when is the next time? sched.go waits for it and
// starts the job. claim.sql and finish.sql are for several machines.
package sched

import "time"

// Plan gives the first time after t. The zero time means
// never again.
type Plan interface {
	Next(t time.Time) time.Time
}

// At is one single time.
type At time.Time

func (a At) Next(t time.Time) time.Time {
	if time.Time(a).After(t) {
		return time.Time(a)
	}
	return time.Time{}
}

// Every counts from Start, not from the last run. So a
// slow job does not move all later times.
type Every struct {
	Start time.Time
	Gap   time.Duration
}

func (e Every) Next(t time.Time) time.Time {
	if t.Before(e.Start) {
		return e.Start
	}
	n := t.Sub(e.Start)/e.Gap + 1
	return e.Start.Add(n * e.Gap)
}

// Daily is a time on the clock of one place. A day can
// have 23 or 25 hours there.
type Daily struct {
	Hour, Minute int
	Zone         *time.Location
}

func (d Daily) Next(t time.Time) time.Time {
	t = t.In(d.Zone)
	for day := t.Day(); ; day++ {
		next := time.Date(t.Year(), t.Month(), day, d.Hour, d.Minute, 0, 0, d.Zone)
		if next.After(t) {
			return next
		}
	}
}
