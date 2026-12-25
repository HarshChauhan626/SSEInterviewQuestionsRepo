package pubsub

import (
	"hash/fnv"
	"sync"
	"time"
)

type Broker struct {
	mu     sync.Mutex
	topics map[string]*Topic
}

func NewBroker() *Broker { return &Broker{topics: map[string]*Topic{}} }

// Topic returns the topic and creates it the first time.
// The number of partitions stays as it was then.
func (b *Broker) Topic(name string, partitions int) *Topic {
	b.mu.Lock()
	defer b.mu.Unlock()
	t, ok := b.topics[name]
	if !ok {
		t = &Topic{Name: name}
		for range max(partitions, 1) {
			t.logs = append(t.logs, newLog())
		}
		b.topics[name] = t
	}
	return t
}

// Topic is split into partitions. Order is guaranteed
// inside a partition, not between them.
type Topic struct {
	Name string
	logs []*Log // never changes, so no lock
}

// Publish adds a message. The same key always goes to
// the same partition.
func (t *Topic) Publish(key, body string) Message {
	h := fnv.New32a()
	h.Write([]byte(key))
	p := int(h.Sum32() % uint32(len(t.logs)))
	return t.logs[p].add(Message{Partition: p, Key: key, Body: body, At: time.Now()})
}

// Trim deletes what is older than age.
func (t *Topic) Trim(age time.Duration) {
	for _, l := range t.logs {
		l.trim(time.Now().Add(-age))
	}
}
