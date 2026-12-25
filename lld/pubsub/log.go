// Package pubsub is a message broker in memory, built the way Kafka is built.
//
// log.go keeps the messages of one partition. broker.go has the topics and sends
// each message to a partition. group.go reads for a group of consumers, with
// commits, retries and a dead letter topic.
package pubsub

import (
	"context"
	"sync"
	"time"
)

type Message struct {
	Partition int
	Offset    int64 // position in the partition
	Key       string
	Body      string
	At        time.Time
}

// Log is a list of messages. New ones go to the end, and
// reading does not remove anything.
type Log struct {
	mu       sync.Mutex
	messages []Message
	first    int64         // offset of messages[0]
	news     chan struct{} // closed when a message arrives
}

func newLog() *Log { return &Log{news: make(chan struct{})} }

func (l *Log) add(m Message) Message {
	l.mu.Lock()
	defer l.mu.Unlock()
	m.Offset = l.first + int64(len(l.messages))
	l.messages = append(l.messages, m)
	close(l.news) // wakes everyone who waits
	l.news = make(chan struct{})
	return m
}

// read returns the message at offset. If it is not there
// yet, read waits. If it was already deleted, read goes
// on with the oldest one that is left.
func (l *Log) read(ctx context.Context, offset int64) (Message, error) {
	for {
		l.mu.Lock()
		i := max(offset-l.first, 0)
		if i < int64(len(l.messages)) {
			m := l.messages[i]
			l.mu.Unlock()
			return m, nil
		}
		news := l.news // take it under the lock
		l.mu.Unlock()
		select {
		case <-news:
		case <-ctx.Done():
			return Message{}, ctx.Err()
		}
	}
}

// trim deletes messages that are older than t, whether
// they were read or not.
func (l *Log) trim(t time.Time) {
	l.mu.Lock()
	defer l.mu.Unlock()
	n := 0
	for n < len(l.messages) && l.messages[n].At.Before(t) {
		n++
	}
	l.first += int64(n)
	// A copy, so that the memory of the old ones is freed.
	l.messages = append([]Message(nil), l.messages[n:]...)
}

func (l *Log) end() int64 {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.first + int64(len(l.messages))
}
