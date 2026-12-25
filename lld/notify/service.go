package notify

import (
	"context"
	"errors"
	"math/rand/v2"
	"sync"
	"time"
)

var (
	ErrKind = errors.New("notify: unknown kind")
	ErrUser = errors.New("notify: unknown user")

	// ErrNever means: trying again is useless, for example
	// because the number does not exist.
	ErrNever = errors.New("notify: cannot be delivered")
)

// Sender is one provider. The job ID lets the provider
// see that a second try is the same message.
type Sender interface {
	Send(context.Context, Job) error
}

type Status string

const (
	Queued Status = "queued"
	Sent   Status = "sent"
	Failed Status = "failed"
)

type Config struct {
	Kinds   map[string]Kind
	Users   func(id string) (User, bool)
	Senders map[Channel]Sender
	Workers int           // per channel
	Tries   int           // per job
	Timeout time.Duration // per try
	Wait    time.Duration // before the second try
}

type Service struct {
	Config
	queues map[Channel]*queue // one per channel

	mu     sync.Mutex
	seen   map[string]bool   // request IDs
	status map[string]Status // by job ID
}

func New(c Config) *Service {
	s := &Service{
		Config: c,
		queues: map[Channel]*queue{},
		seen:   map[string]bool{},
		status: map[string]Status{},
	}
	for channel := range c.Senders {
		s.queues[channel] = newQueue()
	}
	return s
}

// Notify plans the messages and returns at once. The
// same request ID twice sends nothing the second time.
func (s *Service) Notify(r Request) error {
	kind, ok := s.Kinds[r.Kind]
	if !ok {
		return ErrKind
	}
	user, ok := s.Users(r.User)
	if !ok {
		return ErrUser
	}
	jobs, err := plan(r, kind, user, time.Now())
	if err != nil {
		return err
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.seen[r.ID] {
		return nil
	}
	s.seen[r.ID] = true
	for _, j := range jobs {
		if q, ok := s.queues[j.Channel]; ok {
			s.status[j.ID] = Queued
			q.push(j)
		}
	}
	return nil
}

// Run sends until ctx ends. Each channel has workers of
// its own, so slow SMS cannot hold up the emails.
func (s *Service) Run(ctx context.Context) {
	var wg sync.WaitGroup
	for channel, q := range s.queues {
		for range s.Workers {
			wg.Go(func() {
				for {
					j, err := q.pop(ctx)
					if err != nil {
						return
					}
					s.deliver(ctx, q, s.Senders[channel], j)
				}
			})
		}
	}
	wg.Wait()
}

// deliver tries once. For another try, the job goes back
// into the queue, and the worker is free for others.
func (s *Service) deliver(ctx context.Context, q *queue, to Sender, j Job) {
	once, cancel := context.WithTimeout(ctx, s.Timeout)
	defer cancel()
	err := to.Send(once, j)
	j.Tries++
	switch {
	case err == nil:
		s.set(j.ID, Sent)
	case errors.Is(err, ErrNever) || j.Tries >= s.Tries:
		s.set(j.ID, Failed)
	default:
		j.Due = time.Now().Add(pause(s.Wait, j.Tries))
		q.push(j)
	}
}

// pause doubles with each try. The random part keeps
// thousands of jobs from coming back at the same moment.
func pause(wait time.Duration, tries int) time.Duration {
	full := wait << (tries - 1)
	return full/2 + rand.N(full/2+1)
}

func (s *Service) set(id string, st Status) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.status[id] = st
}

func (s *Service) Status(id string) Status {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.status[id]
}
