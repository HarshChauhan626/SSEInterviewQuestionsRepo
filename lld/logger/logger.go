// Package logger is a small logging library.
//
// logger.go is what a program calls. output.go turns an entry into a line and
// writes it. async.go moves the writing to the background. file.go starts a new
// file when the old one is full.
package logger

import (
	"slices"
	"sync/atomic"
	"time"
)

type Level int32

const (
	Debug Level = iota
	Info
	Warn
	Error
)

func (l Level) String() string {
	return [...]string{"DEBUG", "INFO", "WARN", "ERROR"}[l]
}

type Field struct {
	Key   string
	Value any
}

// Entry is one message. It is data, not text yet.
type Entry struct {
	At     time.Time
	Level  Level
	Text   string
	Fields []Field
}

// Handler does something with an entry: write it, pass
// it on, change it, or put it into a queue.
type Handler interface {
	Handle(Entry) error
}

// Logger is safe for many goroutines.
type Logger struct {
	shared *shared
	fields []Field // added to every entry
}

// shared is the same for a logger and its children.
type shared struct {
	level  atomic.Int32
	failed atomic.Int64
	next   Handler
	now    func() time.Time
}

func New(level Level, next Handler) *Logger {
	s := &shared{next: next, now: time.Now}
	s.level.Store(int32(level))
	return &Logger{shared: s}
}

// With returns a child that adds fields to each entry.
func (l *Logger) With(fields ...Field) *Logger {
	// Concat copies. With append, two children could
	// write into the same memory.
	return &Logger{l.shared, slices.Concat(l.fields, fields)}
}

func (l *Logger) Log(level Level, text string, fields ...Field) {
	if level < Level(l.shared.level.Load()) {
		return // the cheap way out comes first
	}
	err := l.shared.next.Handle(Entry{
		At:     l.shared.now(),
		Level:  level,
		Text:   text,
		Fields: slices.Concat(l.fields, fields),
	})
	if err != nil {
		l.shared.failed.Add(1) // never stop the program
	}
}

func (l *Logger) Debug(text string, f ...Field) { l.Log(Debug, text, f...) }
func (l *Logger) Info(text string, f ...Field)  { l.Log(Info, text, f...) }
func (l *Logger) Warn(text string, f ...Field)  { l.Log(Warn, text, f...) }
func (l *Logger) Error(text string, f ...Field) { l.Log(Error, text, f...) }

// SetLevel works while the program is running.
func (l *Logger) SetLevel(level Level) { l.shared.level.Store(int32(level)) }

// Failed is how many entries could not be handled.
func (l *Logger) Failed() int64 { return l.shared.failed.Load() }
