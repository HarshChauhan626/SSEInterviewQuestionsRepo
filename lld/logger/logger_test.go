package logger

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"
)

// list remembers entries. The mutex makes it safe for the race tests.
type list struct {
	mu   sync.Mutex
	all  []Entry
	gate chan struct{} // if set, every Handle takes one token
}

func (l *list) Handle(e Entry) error {
	if l.gate != nil {
		<-l.gate
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	l.all = append(l.all, e)
	return nil
}

func TestLevels(t *testing.T) {
	all, bad := &list{}, &bytes.Buffer{}
	log := New(Info, Fanout{all, NewOutput(bad, Text, Error)})
	log.Debug("a")
	log.Info("b")
	log.Error("c")
	if len(all.all) != 2 || strings.Count(bad.String(), "\n") != 1 {
		t.Fatal(all.all, bad)
	}
	child := log.With(Field{"user", 7})
	log.SetLevel(Debug) // the child has the same level
	child.Debug("d")
	if n := len(all.all); n != 3 || all.all[2].Fields[0].Value != 7 {
		t.Fatal(all.all)
	}
}

func TestChildrenDoNotShareMemory(t *testing.T) {
	l := &list{}
	log := New(Info, l)
	for i := range 5 { // a capacity larger than the length is what makes append dangerous
		log = log.With(Field{"level", i})
	}
	a, b := log.With(Field{"name", "a"}), log.With(Field{"name", "b"})
	a.Info("x")
	b.Info("x")
	if l.all[0].Fields[5].Value != "a" || l.all[1].Fields[5].Value != "b" {
		t.Fatal(l.all)
	}
}

func TestOneLinePerEntry(t *testing.T) {
	e := Entry{Level: Info, Text: "login\n10:16:00 INFO all fine", Fields: []Field{{"f", func() {}}, {"level", "x"}, {"name", "a b"}}}
	for _, f := range []Format{Text, JSON} {
		if n := bytes.Count(f(e), []byte("\n")); n != 1 {
			t.Fatalf("%d lines: %s", n, f(e))
		}
	}
	var m map[string]any
	if err := json.Unmarshal(JSON(e), &m); err != nil || m["level"] != "INFO" {
		t.Fatal(err, m)
	}
}

// broken writes byte by byte, so mixed lines would be visible.
type slow struct{ bytes.Buffer }

func (s *slow) Write(p []byte) (int, error) {
	for _, c := range p {
		s.Buffer.WriteByte(c)
	}
	return len(p), nil
}

func TestManyGoroutines(t *testing.T) {
	w := &slow{}
	a := NewAsync(NewOutput(w, JSON, Debug), 16, false)
	log := New(Info, a)
	var wg sync.WaitGroup
	for i := range 20 {
		wg.Go(func() {
			for j := range 500 {
				log.With(Field{"who", i}).Info("hello", Field{"n", j})
			}
		})
	}
	wg.Wait()
	a.Close()
	lines, next := strings.Split(strings.TrimSpace(w.String()), "\n"), map[int]int{}
	if len(lines) != 10000 {
		t.Fatal(len(lines))
	}
	for _, line := range lines {
		var m struct{ Who, N int }
		if err := json.Unmarshal([]byte(line), &m); err != nil {
			t.Fatal(err, line)
		}
		if m.N != next[m.Who] { // the order of each goroutine is kept
			t.Fatal("order", m, next[m.Who])
		}
		next[m.Who]++
	}
}

func TestFullQueue(t *testing.T) {
	l := &list{gate: make(chan struct{})}
	a := NewAsync(l, 3, true)
	a.Handle(Entry{Text: "first"})
	for len(a.queue) > 0 { // the worker has taken it and is stuck
		time.Sleep(time.Millisecond)
	}
	for range 10 {
		a.Handle(Entry{Level: Info, Text: "x"}) // 3 fit, 7 are dropped, nobody waits
	}
	sent := make(chan struct{})
	go func() { a.Handle(Entry{Level: Error, Text: "bad"}); close(sent) }()
	select {
	case <-sent:
		t.Fatal("an error must wait")
	case <-time.After(20 * time.Millisecond):
	}
	close(l.gate)
	<-sent
	a.Close()
	a.Close() // twice is fine
	var text []string
	for _, e := range l.all {
		text = append(text, e.Text)
		if e.Text == "log entries dropped" && e.Fields[0].Value != int64(7) {
			t.Fatal(e)
		}
	}
	if s := fmt.Sprint(text); s != "[first log entries dropped x x x bad]" {
		t.Fatal(s)
	}
	if a.Handle(Entry{}) != ErrClosed {
		t.Fatal("closed")
	}
}

func TestFile(t *testing.T) {
	path := filepath.Join(t.TempDir(), "app.log")
	f, err := OpenFile(path, 10, 2)
	if err != nil {
		t.Fatal(err)
	}
	for i := range 9 {
		fmt.Fprintf(f, "%d...\n", i) // 5 bytes: two lines fit
	}
	f.Close()
	read := func(p string) string { b, _ := os.ReadFile(p); return strings.ReplaceAll(string(b), "...\n", "") }
	if got := []string{read(path), read(path + ".1"), read(path + ".2"), read(path + ".3")}; fmt.Sprint(got) != "[8 67 45 ]" {
		t.Fatal(got)
	}
	f, _ = OpenFile(path, 10, 2) // after a restart it goes on
	fmt.Fprint(f, "9...\n")
	f.Close()
	if read(path) != "89" {
		t.Fatal(read(path))
	}
}

// The folder is gone. Entries must still go to the open file.
func TestRotateFails(t *testing.T) {
	dir := filepath.Join(t.TempDir(), "logs")
	os.Mkdir(dir, 0o755)
	f, _ := OpenFile(filepath.Join(dir, "app.log"), 10, 2)
	os.RemoveAll(dir)
	for i := range 9 {
		if _, err := fmt.Fprintf(f, "%d...\n", i); err != nil {
			t.Fatal(err)
		}
	}
	if info, _ := f.f.Stat(); info.Size() != 45 {
		t.Fatal(info.Size())
	}
}

func TestHideAndFailures(t *testing.T) {
	l := &list{}
	log := New(Info, Hide{map[string]bool{"card": true}, l})
	fields := []Field{{"card", "4111"}, {"order", 42}}
	log.Info("paid", fields...)
	if l.all[0].Fields[0].Value != "***" || fields[0].Value != "4111" {
		t.Fatal(l.all, fields)
	}
	broken := New(Info, Fanout{failing{}, l})
	broken.Info("x")
	if broken.Failed() != 1 || len(l.all) != 2 {
		t.Fatal("one bad output must not stop the others")
	}
}

type failing struct{}

func (failing) Handle(Entry) error { return errors.New("disk full") }

func BenchmarkTurnedOff(b *testing.B) {
	log := New(Info, NewOutput(io.Discard, Text, Debug))
	for b.Loop() {
		log.Debug("hello")
	}
}

func benchFile(b *testing.B, async bool) {
	f, _ := OpenFile(filepath.Join(b.TempDir(), "x"), 1<<40, 1)
	var h Handler = NewOutput(f, Text, Debug)
	if async {
		a := NewAsync(h, 1<<22, false)
		defer a.Close()
		h = a
	}
	log := New(Info, h)
	b.ResetTimer()
	for range b.N {
		log.Info("order paid", Field{"order", 42}, Field{"user", "asha"})
	}
	b.StopTimer()
}
func BenchmarkFile(b *testing.B)  { benchFile(b, false) }
func BenchmarkAsync(b *testing.B) { benchFile(b, true) }
