package kv

import (
	"errors"
	"fmt"
	"maps"
	"math/rand"
	"os"
	"path/filepath"
	"strconv"
	"sync"
	"testing"
	"time"
)

func TestNested(t *testing.T) {
	d := NewDB()
	d.Set("a", "10")
	d.Begin()
	d.Set("a", "20")
	d.Begin()
	d.Delete("a")
	if _, ok := d.Get("a"); ok {
		t.Fatal("deleted in the inner transaction")
	}
	d.Rollback()
	if v, _ := d.Get("a"); v != "20" {
		t.Fatal(v)
	}
	d.Commit()
	if v, _ := d.Get("a"); v != "20" || d.Count("20") != 1 || d.Count("10") != 0 {
		t.Fatal(v, d.Count("20"), d.Count("10"))
	}
	if d.Commit() != ErrNoTx || d.Rollback() != ErrNoTx {
		t.Fatal("nothing is open")
	}
}

// A slow model that copies everything at each Begin. The fast version must agree.
func TestAgainstCopies(t *testing.T) {
	r := rand.New(rand.NewSource(1))
	d, stack := NewDB(), []map[string]string{{}}
	for step := range 200000 {
		top := stack[len(stack)-1]
		k, v := string(rune('a'+r.Intn(6))), strconv.Itoa(r.Intn(4))
		switch r.Intn(9) {
		case 0, 1, 2:
			d.Set(k, v)
			top[k] = v
		case 3:
			d.Delete(k)
			delete(top, k)
		case 4, 5:
			if len(stack) < 8 {
				d.Begin()
				stack = append(stack, maps.Clone(top))
			}
		case 6:
			if err := d.Commit(); (err == nil) != (len(stack) > 1) {
				t.Fatal(err)
			}
			if len(stack) > 1 {
				stack = append(stack[:len(stack)-2], top)
			}
		case 7:
			d.Rollback()
			if len(stack) > 1 {
				stack = stack[:len(stack)-1]
			}
		}
		top = stack[len(stack)-1]
		got, ok := d.Get(k)
		want, has := top[k]
		n := 0
		for _, x := range top {
			if x == v {
				n++
			}
		}
		if got != want && ok || ok != has || d.Count(v) != n {
			t.Fatalf("step %d: %s=%q,%v want %q,%v; count(%s)=%d want %d", step, k, got, ok, want, has, v, d.Count(v), n)
		}
	}
}

func TestConflict(t *testing.T) {
	s := NewStore()
	s.Update(func(t *Tx) error { t.Set("stock", "1"); return nil })
	a, b := s.Begin(), s.Begin()
	a.Get("stock")
	b.Get("stock")
	a.Set("stock", "0")
	b.Set("stock", "0")
	if err := a.Commit(); err != nil {
		t.Fatal(err)
	}
	if err := b.Commit(); err != ErrConflict {
		t.Fatal("the second one must not win:", err)
	}
	if a.Commit() != ErrDone {
		t.Fatal("already finished")
	}
}

func TestPrivateUntilCommit(t *testing.T) {
	s := NewStore()
	a, b := s.Begin(), s.Begin()
	a.Set("x", "1")
	if _, ok := b.Get("x"); ok {
		t.Fatal("b must not see it")
	}
	in := a.Begin()
	in.Set("y", "2")
	if v, _ := in.Get("x"); v != "1" {
		t.Fatal("the inner one sees the outer one")
	}
	in.Rollback()
	if _, ok := a.Get("y"); ok {
		t.Fatal("rolled back")
	}
	if a.Commit() != nil || s.read("x").value != "1" {
		t.Fatal("commit")
	}
}

func TestManyClients(t *testing.T) {
	s := NewStore()
	s.Update(func(t *Tx) error { t.Set("a", "1000"); t.Set("b", "1000"); return nil })
	var wg sync.WaitGroup
	for i := range 50 {
		wg.Go(func() {
			for range 20 {
				s.Update(func(t *Tx) error { // move 1 from one to the other
					from, to := "a", "b"
					if i%3 == 0 {
						from, to = to, from
					}
					x, _ := t.Get(from)
					y, _ := t.Get(to)
					nx, _ := strconv.Atoi(x)
					ny, _ := strconv.Atoi(y)
					t.Set(from, strconv.Itoa(nx-1))
					t.Set(to, strconv.Itoa(ny+1))
					return nil
				})
			}
		})
	}
	wg.Wait()
	// 17 clients move b to a, 33 move a to b: 16 * 20 = 320 in total
	if a, b := s.read("a").value, s.read("b").value; a != "680" || b != "1320" {
		t.Fatal("an update was lost:", a, b)
	}
}

func TestExpiry(t *testing.T) {
	now := time.Unix(0, 0)
	s := NewStore()
	s.now = func() time.Time { return now }
	s.Update(func(t *Tx) error { t.SetFor("otp", "1234", time.Minute); return nil })
	tx := s.Begin()
	tx.Get("otp")
	now = now.Add(time.Minute)
	if s.read("otp").version != 0 {
		t.Fatal("should be over")
	}
	if tx.Commit() != ErrConflict {
		t.Fatal("what the transaction read is no longer true")
	}
	s.Sweep()
	if len(s.items) != 0 {
		t.Fatal("still in memory")
	}
}

func TestLog(t *testing.T) {
	path := filepath.Join(t.TempDir(), "log")
	s, err := Open(path)
	if err != nil {
		t.Fatal(err)
	}
	set := func(k, v string) {
		if err := s.Update(func(t *Tx) error { t.Set(k, v); return nil }); err != nil {
			t.Fatal(err)
		}
	}
	set("a", "1")
	set("b", "2")
	s.Update(func(t *Tx) error { t.Delete("a"); t.Set("c", "3\nthree"); return nil })
	failed := errors.New("no")
	if s.Update(func(t *Tx) error { t.Set("d", "4"); return failed }) != failed {
		t.Fatal("should pass the error on")
	}
	s.Close()
	whole, _ := os.ReadFile(path)
	// Cut the file at every possible place, as a crash could.
	states := map[string]bool{}
	for cut := 0; cut <= len(whole); cut++ {
		os.WriteFile(path, whole[:cut], 0o600)
		if s, err = Open(path); err != nil {
			t.Fatal(cut, err)
		}
		states[fmt.Sprint(s.read("a").value, "|", s.read("b").value, "|", s.read("c").value, "|", s.read("d").value)] = true
		set("z", "26") // must still be able to write
		s.Close()
		if s, err = Open(path); err != nil || s.read("z").value != "26" {
			t.Fatal(cut, err)
		}
		s.Close()
	}
	want := map[string]bool{"| | |": true, "1 | | |": true, "1 | 2 | |": true, " | 2 | 3\nthree |": true}
	if len(states) != len(want) {
		t.Fatalf("a half commit became visible: %v", states)
	}
}

// Reading through many layers against one layer.
// After a failed write nothing more is accepted, even if the disk works again.
// Otherwise a good commit could stand behind half a line and vanish at the next start.
func TestBrokenLog(t *testing.T) {
	path := filepath.Join(t.TempDir(), "log")
	s, err := Open(path)
	if err != nil {
		t.Fatal(err)
	}
	set := func(key string) error {
		return s.Update(func(t *Tx) error { t.Set(key, "1"); return nil })
	}
	if err := set("a"); err != nil {
		t.Fatal(err)
	}
	good := s.log
	if s.log, err = os.Open(path); err != nil { // read only, so writing fails
		t.Fatal(err)
	}
	if set("b") == nil {
		t.Fatal("the write must fail")
	}
	s.log = good
	if set("c") == nil {
		t.Fatal("no commits after a failed one")
	}
	if _, ok := s.Begin().Get("b"); ok {
		t.Fatal("b is not in the log, so it must not be in memory")
	}
	again, err := Open(path)
	if err != nil {
		t.Fatal(err)
	}
	if v, _ := again.Begin().Get("a"); v != "1" {
		t.Fatal("a is lost")
	}
}

func BenchmarkGet(b *testing.B) {
	for _, depth := range []int{0, 10, 100} {
		d := NewDB()
		d.Set("k", "v")
		for range depth {
			d.Begin()
		}
		b.Run(fmt.Sprint(depth, " layers"), func(b *testing.B) {
			for b.Loop() {
				d.Get("k")
			}
		})
	}
}
