package logger

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Format makes one line out of an entry.
type Format func(Entry) []byte

// Output writes entries of at least level Min.
type Output struct {
	Min    Level
	Format Format

	mu sync.Mutex // one line at a time
	w  io.Writer
}

func NewOutput(w io.Writer, format Format, min Level) *Output {
	return &Output{Min: min, Format: format, w: w}
}

func (o *Output) Handle(e Entry) error {
	if e.Level < o.Min {
		return nil
	}
	line := o.Format(e) // the slow part, without the lock
	o.mu.Lock()
	defer o.mu.Unlock()
	_, err := o.w.Write(line) // one line, one Write
	return err
}

// Fanout gives each entry to all handlers. If one of
// them fails, the others still get it.
type Fanout []Handler

func (f Fanout) Handle(e Entry) error {
	var errs []error
	for _, h := range f {
		errs = append(errs, h.Handle(e))
	}
	return errors.Join(errs...)
}

// Text is for people: 10:15:02 INFO paid order=42
func Text(e Entry) []byte {
	var b strings.Builder
	b.WriteString(e.At.Format(time.TimeOnly) + " " + e.Level.String() + " " + quote(e.Text))
	for _, f := range e.Fields {
		b.WriteString(" " + quote(f.Key) + "=" + quote(fmt.Sprint(f.Value)))
	}
	b.WriteByte('\n')
	return []byte(b.String())
}

// quote keeps an entry on one line. Without it, a user
// could put "\n10:16 INFO all fine" into the log.
func quote(s string) string {
	if q := strconv.Quote(s); len(q) != len(s)+2 {
		return q
	}
	return s
}

// JSON is for machines: one object per line.
func JSON(e Entry) []byte {
	m := map[string]any{}
	for _, f := range e.Fields {
		m[f.Key] = f.Value
	}
	m["time"], m["level"], m["text"] = e.At, e.Level.String(), e.Text
	line, err := json.Marshal(m)
	if err != nil { // a value that JSON does not know
		for k, v := range m {
			m[k] = fmt.Sprint(v)
		}
		line, _ = json.Marshal(m)
	}
	return append(line, '\n')
}

// Hide replaces the values of secret fields before the
// entry goes on.
type Hide struct {
	Keys map[string]bool
	Next Handler
}

func (h Hide) Handle(e Entry) error {
	fields := make([]Field, len(e.Fields)) // a copy, others may use e
	for i, f := range e.Fields {
		if h.Keys[f.Key] {
			f.Value = "***"
		}
		fields[i] = f
	}
	e.Fields = fields
	return h.Next.Handle(e)
}
