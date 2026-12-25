package notify

import (
	"container/heap"
	"context"
	"sync"
	"time"
)

// queue has two parts: jobs that must wait for their
// time, and jobs that can be sent now.
type queue struct {
	mu      sync.Mutex
	waiting jobs          // the next one to become due on top
	ready   jobs          // urgent first, then the oldest
	news    chan struct{} // closed when a job arrives
	count   int
}

func newQueue() *queue {
	return &queue{
		news:    make(chan struct{}),
		waiting: jobs{less: byDue},
		ready:   jobs{less: byUrgency},
	}
}

type entry struct {
	Job
	number int // keeps the order among equals
}

func byDue(a, b entry) bool { return a.Due.Before(b.Due) }

func byUrgency(a, b entry) bool {
	if a.Urgent != b.Urgent {
		return a.Urgent
	}
	return a.number < b.number
}

func (q *queue) push(j Job) {
	q.mu.Lock()
	defer q.mu.Unlock()
	q.count++
	heap.Push(&q.waiting, entry{j, q.count})
	close(q.news) // wakes the workers
	q.news = make(chan struct{})
}

// pop waits until a job may be sent.
func (q *queue) pop(ctx context.Context) (Job, error) {
	for {
		q.mu.Lock()
		now := time.Now()
		for q.waiting.Len() > 0 && !q.waiting.list[0].Due.After(now) {
			heap.Push(&q.ready, heap.Pop(&q.waiting))
		}
		if q.ready.Len() > 0 {
			j := heap.Pop(&q.ready).(entry).Job
			q.mu.Unlock()
			return j, nil
		}
		sleep := time.Hour
		if q.waiting.Len() > 0 {
			sleep = q.waiting.list[0].Due.Sub(now)
		}
		news := q.news
		q.mu.Unlock()
		select {
		case <-news: // maybe something that is due earlier
		case <-time.After(sleep):
		case <-ctx.Done():
			return Job{}, ctx.Err()
		}
	}
}

// jobs is a heap with an order that can be chosen.
type jobs struct {
	list []entry
	less func(a, b entry) bool
}

func (h jobs) Len() int           { return len(h.list) }
func (h jobs) Less(i, j int) bool { return h.less(h.list[i], h.list[j]) }
func (h jobs) Swap(i, j int)      { h.list[i], h.list[j] = h.list[j], h.list[i] }
func (h *jobs) Push(x any)        { h.list = append(h.list, x.(entry)) }
func (h *jobs) Pop() any {
	last := h.list[len(h.list)-1]
	h.list = h.list[:len(h.list)-1]
	return last
}
