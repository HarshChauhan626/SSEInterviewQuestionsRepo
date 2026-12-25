package logger

import (
	"errors"
	"fmt"
	"os"
)

// File is an io.Writer with a limit. When app.log is
// full, it becomes app.log.1, the old .1 becomes .2, and
// so on. The oldest one is deleted.
//
// It has no lock of its own: the lock of Output is held
// during Write.
type File struct {
	path string
	max  int64 // bytes
	keep int   // old files

	f    *os.File
	size int64
}

func OpenFile(path string, max int64, keep int) (*File, error) {
	l := &File{path: path, max: max, keep: keep}
	return l, l.open()
}

func (l *File) Write(line []byte) (int, error) {
	if l.size > 0 && l.size+int64(len(line)) > l.max {
		l.rotate()
	}
	n, err := l.f.Write(line)
	l.size += int64(n)
	return n, err
}

// rotate returns no error on purpose. If it fails, we go
// on writing to the old file: too long is better than
// lost. The next try comes after max more bytes.
func (l *File) rotate() {
	for i := l.keep - 1; i > 0; i-- { // the oldest first
		os.Rename(l.old(i), l.old(i+1))
	}
	if l.keep > 0 {
		os.Rename(l.path, l.old(1))
	} else {
		os.Remove(l.path)
	}
	full := l.f
	if l.open() == nil {
		full.Close()
	}
	l.size = 0
}

func (l *File) old(i int) string { return fmt.Sprintf("%s.%d", l.path, i) }

func (l *File) open() error {
	f, err := os.OpenFile(l.path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return err
	}
	info, err := f.Stat()
	if err != nil {
		return errors.Join(err, f.Close())
	}
	l.f, l.size = f, info.Size()
	return nil
}

func (l *File) Close() error { return l.f.Close() }
