package sched

import (
	"container/heap"
	"context"
	"errors"
	"sync"
	"time"
)

var (
	ErrKnown = errors.New("sched: a job with this ID exists")
	ErrNever = errors.New("sched: this plan has no next time")
	ErrNoJob = errors.New("sched: no such job")
)

type Job struct {
	ID    string
	Plan  Plan
	Run   func(context.Context) error
	Limit time.Duration // longest run, 0 means no limit
}

// Stats is what you want to see at three in the morning.
type Stats struct {
	Runs, Failed int
	Skipped      int // it was still running from last time
	LastError    error
}

type item struct {
	Job
	next  time.Time
	index int                // place in the heap, -1: not in it
	stop  context.CancelFunc // not nil: running
	stats Stats
}

type Scheduler struct {
	slots chan struct{} // how many jobs may run at once
	news  chan struct{} // the first time may have changed

	mu    sync.Mutex
	jobs  map[string]*item
	queue byTime
}

func New(workers int) *Scheduler {
	return &Scheduler{
		slots: make(chan struct{}, workers),
		news:  make(chan struct{}, 1),
		jobs:  map[string]*item{},
	}
}

func (s *Scheduler) Add(j Job) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.jobs[j.ID] != nil {
		return ErrKnown
	}
	next := j.Plan.Next(time.Now())
	if next.IsZero() {
		return ErrNever
	}
	it := &item{Job: j, next: next}
	s.jobs[j.ID] = it
	heap.Push(&s.queue, it)
	s.wake()
	return nil
}

// wake leaves a note for the loop. One note is enough,
// so a full box is fine.
func (s *Scheduler) wake() {
	select {
	case s.news <- struct{}{}:
	default:
	}
}

// Remove forgets the job. If it is running, its context
// ends.
func (s *Scheduler) Remove(id string) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	it := s.jobs[id]
	if it == nil {
		return ErrNoJob
	}
	delete(s.jobs, id)
	if it.index >= 0 {
		heap.Remove(&s.queue, it.index)
	}
	if it.stop != nil {
		it.stop()
	}
	return nil
}

// Run is one loop: start what is due, sleep until the
// next time. It returns when ctx ends and all running
// jobs have come back.
func (s *Scheduler) Run(ctx context.Context) {
	var wg sync.WaitGroup
	defer wg.Wait()
	for {
		sleep := s.startDue(ctx, &wg)
		select {
		case <-time.After(sleep):
		case <-s.news: // look again, there may be an earlier one
		case <-ctx.Done():
			return
		}
	}
}

// startDue starts every job whose time has come and
// returns how long it is until the next one.
func (s *Scheduler) startDue(ctx context.Context, wg *sync.WaitGroup) time.Duration {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := time.Now()
	for len(s.queue) > 0 {
		it := s.queue[0]
		if it.next.After(now) {
			return it.next.Sub(now)
		}
		// Ask from now on, not from it.next. After a long
		// sleep the job runs once and not a hundred times.
		it.next = it.Plan.Next(now)
		if it.next.IsZero() {
			heap.Pop(&s.queue)
		} else {
			heap.Fix(&s.queue, 0)
		}
		if it.stop != nil {
			it.stats.Skipped++
			continue
		}
		run, stop := context.WithCancel(ctx)
		it.stop = stop
		wg.Go(func() { s.work(run, it) })
	}
	return time.Hour
}

// work waits for a free slot, runs the job, and writes
// down how it went.
func (s *Scheduler) work(ctx context.Context, it *item) {
	err := s.once(ctx, it)
	s.mu.Lock()
	defer s.mu.Unlock()
	it.stop()
	it.stop = nil
	it.stats.Runs++
	if err != nil {
		it.stats.Failed++
		it.stats.LastError = err
	}
	if it.next.IsZero() && s.jobs[it.ID] == it {
		delete(s.jobs, it.ID) // it will never run again
	}
}

func (s *Scheduler) once(ctx context.Context, it *item) (err error) {
	select {
	case s.slots <- struct{}{}:
		defer func() { <-s.slots }()
	case <-ctx.Done():
		return ctx.Err()
	}
	if it.Limit > 0 {
		var cancel context.CancelFunc
		ctx, cancel = context.WithTimeout(ctx, it.Limit)
		defer cancel()
	}
	defer func() { // one bad job must not stop the others
		if p := recover(); p != nil {
			err = errors.New("sched: the job panicked")
		}
	}()
	return it.Job.Run(ctx)
}

func (s *Scheduler) Stats(id string) (Stats, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if it := s.jobs[id]; it != nil {
		return it.stats, nil
	}
	return Stats{}, ErrNoJob
}

// byTime is a heap: the job that is due first is on top.
// Each item knows its place, so it can be removed.
type byTime []*item

func (q byTime) Len() int           { return len(q) }
func (q byTime) Less(i, j int) bool { return q[i].next.Before(q[j].next) }
func (q byTime) Swap(i, j int) {
	q[i], q[j] = q[j], q[i]
	q[i].index, q[j].index = i, j
}
func (q *byTime) Push(x any) {
	it := x.(*item)
	it.index = len(*q)
	*q = append(*q, it)
}
func (q *byTime) Pop() any {
	it := (*q)[len(*q)-1]
	*q = (*q)[:len(*q)-1]
	it.index = -1
	return it
}
