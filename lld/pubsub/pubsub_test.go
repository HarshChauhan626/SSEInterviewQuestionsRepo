package pubsub

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"sync"
	"testing"
	"testing/synctest"
	"time"
)

func TestFanout(t *testing.T) {
	f := NewFanout()
	fast, slow := f.Subscribe(10), f.Subscribe(1)
	missed := 0
	for i := range 5 {
		missed += f.Publish(fmt.Sprint(i))
	}
	if len(fast) != 5 || len(slow) != 1 || missed != 4 {
		t.Fatal(len(fast), len(slow), missed)
	}
	f.Unsubscribe(slow)
	f.Unsubscribe(slow)
	if f.Publish("x") != 0 {
		t.Fatal("nobody is slow now")
	}
}

// Every group sees every message, and the order of each key is kept.
func TestGroupsAndOrder(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		topic := NewBroker().Topic("orders", 4)
		ctx, stop := context.WithCancel(t.Context())
		var wg sync.WaitGroup
		var mu sync.Mutex
		var groups []*Group
		seen := [3]map[string][]string{}
		for i := range seen {
			seen[i] = map[string][]string{}
			g := topic.NewGroup(func(_ context.Context, m Message) error {
				time.Sleep(time.Duration(i) * time.Second) // group 2 is slow
				mu.Lock()
				defer mu.Unlock()
				seen[i][m.Key] = append(seen[i][m.Key], m.Body)
				return nil
			})
			groups = append(groups, g)
			wg.Go(func() { g.Run(ctx) })
		}
		for k := range 10 { // ten publishers at once, one per key
			wg.Go(func() {
				for n := range 50 {
					topic.Publish(fmt.Sprint("key", k), fmt.Sprint(n))
				}
			})
		}
		time.Sleep(time.Hour) // only on the clock of the test
		for i, g := range groups {
			if g.Lag() != 0 {
				t.Error("lag", i, g.Lag())
			}
		}
		stop()
		wg.Wait()
		for i := range seen {
			for k := range 10 {
				got := seen[i][fmt.Sprint("key", k)]
				if len(got) != 50 {
					t.Fatal(i, k, len(got))
				}
				for n, body := range got {
					if body != fmt.Sprint(n) {
						t.Fatal("order", i, k, got)
					}
				}
			}
		}
	})
}

func TestRetryAndDeadLetters(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		b := NewBroker()
		topic, dead := b.Topic("t", 1), b.Topic("t.dead", 1)
		start, handled := time.Now(), []string{}
		tries := map[string]int{}
		g := topic.NewGroup(func(_ context.Context, m Message) error {
			tries[m.Body]++
			if m.Body == "bad" || m.Body == "shaky" && tries["shaky"] < 3 {
				return errors.New("no")
			}
			handled = append(handled, fmt.Sprint(m.Body, time.Since(start)))
			return nil
		})
		g.Dead = dead
		for _, body := range []string{"a", "shaky", "bad", "b"} {
			topic.Publish("", body)
		}
		ctx, stop := context.WithTimeout(t.Context(), time.Minute)
		defer stop()
		g.Run(ctx)
		if s := strings.Join(handled, " "); s != "a0s shaky300ms b600ms" {
			t.Fatal(s)
		}
		if m, _ := dead.logs[0].read(t.Context(), 0); m.Body != "bad" || tries["bad"] != 3 || g.Lag() != 0 {
			t.Fatal(m, tries, g.Lag())
		}
	})
}

// A crash between the work and the commit: the message comes twice, but is not lost.
func TestStopAndGoOn(t *testing.T) {
	topic := NewBroker().Topic("t", 1)
	for i := range 5 {
		topic.Publish("", fmt.Sprint(i))
	}
	ctx, stop := context.WithCancel(t.Context())
	var got []string
	g := topic.NewGroup(func(c context.Context, m Message) error {
		got = append(got, m.Body)
		if m.Body == "2" && len(got) == 3 {
			stop()
			return c.Err()
		}
		return nil
	})
	g.Run(ctx)
	if g.Position(0) != 2 || g.Lag() != 3 {
		t.Fatal(g.Position(0))
	}
	ctx, stop = context.WithTimeout(t.Context(), 50*time.Millisecond)
	defer stop()
	g.Run(ctx)
	if s := fmt.Sprint(got); s != "[0 1 2 2 3 4]" {
		t.Fatal(s)
	}
	g.Seek(0, 3) // read again
	ctx, stop = context.WithTimeout(t.Context(), 50*time.Millisecond)
	defer stop()
	g.Run(ctx)
	if len(got) != 8 {
		t.Fatal(got)
	}
}

func TestTrim(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		topic := NewBroker().Topic("t", 1)
		for i := range 5 {
			topic.Publish("", fmt.Sprint(i))
			time.Sleep(time.Hour)
		}
		topic.Trim(150 * time.Minute) // messages 3 and 4 are younger
		m, err := topic.logs[0].read(t.Context(), 0)
		if err != nil || m.Body != "3" || m.Offset != 3 {
			t.Fatal(m, err)
		}
		if m := topic.Publish("", "5"); m.Offset != 5 {
			t.Fatal("offsets must go on", m)
		}
	})
}

func BenchmarkPublish(b *testing.B) {
	topic := NewBroker().Topic("t", 4)
	for b.Loop() {
		topic.Publish("key", "body")
	}
}
