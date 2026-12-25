package notify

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

var kinds = map[string]Kind{
	"login code": {Urgent: true, Texts: map[Channel]string{SMS: "Your code is ${code}"}},
	"shipped":    {Texts: map[Channel]string{Push: "Order ${order} is on its way", Email: "Hello ${name}, order ${order} is on its way"}},
	"offer":      {Texts: map[Channel]string{SMS: "20 percent off"}},
}

func asha() User {
	zone, _ := time.LoadLocation("Asia/Kolkata")
	return User{Address: map[Channel]string{SMS: "+91", Email: "asha@example.com", Push: "phone-1"}, Zone: zone, QuietFrom: 22, QuietTo: 8}
}

func TestPlan(t *testing.T) {
	data := map[string]string{"order": "42", "name": "Asha", "code": "1234"}
	at := func(h, m int) time.Time { return time.Date(2026, 3, 31, h, m, 0, 0, asha().Zone).UTC() }
	noPush, noEmailAddress := asha(), asha()
	noPush.Off = map[string][]Channel{"shipped": {Push}}
	delete(noEmailAddress.Address, Email)
	for _, c := range []struct {
		kind string
		user User
		now  time.Time
		want string
	}{
		{"shipped", asha(), at(12, 0), "push 31 12:00, email 31 12:00"},
		{"shipped", noPush, at(12, 0), "email 31 12:00"},
		{"shipped", noEmailAddress, at(12, 0), "push 31 12:00"},
		{"shipped", asha(), at(21, 59), "push 31 21:59, email 31 21:59"},
		{"shipped", noPush, at(22, 0), "email 1 08:00"}, // tomorrow is another month
		{"shipped", noPush, at(2, 30), "email 31 08:00"},
		{"shipped", noPush, at(8, 0), "email 31 08:00"},
		{"login code", asha(), at(3, 0), "sms 31 03:00"}, // urgent
	} {
		jobs, err := plan(Request{ID: "r", Kind: c.kind, Data: data}, kinds[c.kind], c.user, c.now)
		var got []string
		for _, j := range jobs {
			got = append(got, string(j.Channel)+" "+j.Due.In(c.user.Zone).Format("2 15:04"))
		}
		if s := strings.Join(got, ", "); err != nil || s != c.want {
			t.Errorf("%s at %v: %s, want %s (%v)", c.kind, c.now, s, c.want, err)
		}
	}
	if _, err := plan(Request{Kind: "shipped", Data: map[string]string{"order": "42"}}, kinds["shipped"], asha(), at(12, 0)); err == nil {
		t.Fatal("the name is missing")
	}
	day := User{Zone: time.UTC, QuietFrom: 13, QuietTo: 15} // not over midnight
	if d := day.awake(time.Date(2026, 1, 1, 14, 0, 0, 0, time.UTC)); d.Hour() != 15 || d.Day() != 1 {
		t.Fatal(d)
	}
}

type fake struct {
	mu   sync.Mutex
	got  []string
	each time.Duration
	err  func(Job) error
}

func (f *fake) Send(ctx context.Context, j Job) error {
	select {
	case <-time.After(f.each):
	case <-ctx.Done():
		return ctx.Err()
	}
	f.mu.Lock()
	defer f.mu.Unlock()
	f.got = append(f.got, j.ID)
	if f.err != nil {
		return f.err(j)
	}
	return nil
}

func service(senders map[Channel]Sender) *Service {
	return New(Config{
		Kinds: kinds, Senders: senders, Workers: 1, Tries: 4, Timeout: 5 * time.Second, Wait: time.Second,
		Users: func(id string) (User, bool) { u := asha(); u.QuietFrom, u.QuietTo = 0, 0; return u, id == "asha" },
	})
}

// run gives the service an hour on the clock of the test.
func run(t *testing.T, s *Service) {
	ctx, stop := context.WithTimeout(t.Context(), time.Hour)
	defer stop()
	s.Run(ctx)
}

func TestUrgentFirstAndOnlyOnce(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		sms := &fake{each: time.Second}
		s := service(map[Channel]Sender{SMS: sms})
		for i := range 3 {
			s.Notify(Request{ID: fmt.Sprint("offer", i), User: "asha", Kind: "offer"})
		}
		code := Request{ID: "code", User: "asha", Kind: "login code", Data: map[string]string{"code": "1"}}
		var wg sync.WaitGroup
		for range 20 {
			wg.Go(func() { s.Notify(code) })
		}
		wg.Wait()
		run(t, s)
		if g := strings.Join(sms.got, " "); g != "code/sms offer0/sms offer1/sms offer2/sms" {
			t.Fatal(g)
		}
		if s.Status("code/sms") != Sent {
			t.Fatal(s.Status("code/sms"))
		}
		if s.Notify(Request{Kind: "?"}) != ErrKind || s.Notify(Request{Kind: "offer", User: "?"}) != ErrUser {
			t.Fatal("unknown")
		}
	})
}

func TestTryAgain(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		tries := map[string]int{}
		sms := &fake{err: func(j Job) error {
			tries[j.ID]++
			switch j.ID {
			case "shaky/sms":
				if tries[j.ID] < 3 {
					return errors.New("busy")
				}
			case "never/sms":
				return fmt.Errorf("no such number: %w", ErrNever)
			case "down/sms":
				return errors.New("busy")
			}
			return nil
		}}
		s := service(map[Channel]Sender{SMS: sms})
		for _, id := range []string{"shaky", "never", "down", "good"} {
			s.Notify(Request{ID: id, User: "asha", Kind: "offer"})
		}
		run(t, s)
		if fmt.Sprint(tries) != "map[down/sms:4 good/sms:1 never/sms:1 shaky/sms:3]" {
			t.Fatal(tries)
		}
		if sms.got[3] != "good/sms" { // it did not wait for the others
			t.Fatal(sms.got)
		}
		if s.Status("shaky/sms") != Sent || s.Status("never/sms") != Failed || s.Status("down/sms") != Failed {
			t.Fatal(s.status)
		}
	})
}

func TestSlowChannelAndQuietHours(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		sms, email := &fake{each: 4 * time.Second}, &fake{each: 10 * time.Millisecond}
		s := service(map[Channel]Sender{SMS: sms, Email: email})
		for i := range 100 {
			s.Notify(Request{ID: fmt.Sprint(i), User: "asha", Kind: "offer"})
			s.Notify(Request{ID: fmt.Sprint("s", i), User: "asha", Kind: "shipped", Data: map[string]string{"order": "1", "name": "A"}})
		}
		ctx, stop := context.WithTimeout(t.Context(), 10*time.Second)
		defer stop()
		s.Run(ctx)
		if len(email.got) != 100 || len(sms.got) != 2 {
			t.Fatal(len(email.got), len(sms.got))
		}
	})
	synctest.Test(t, func(t *testing.T) {
		q := newQueue()
		start := time.Now()
		q.push(Job{ID: "late", Due: start.Add(time.Hour)})
		go func() {
			time.Sleep(time.Minute)
			q.push(Job{ID: "early", Due: start.Add(2 * time.Minute)})
		}()
		a, _ := q.pop(t.Context())
		if a.ID != "early" || time.Since(start) != 2*time.Minute {
			t.Fatal(a, time.Since(start))
		}
		b, _ := q.pop(t.Context())
		if b.ID != "late" || time.Since(start) != time.Hour {
			t.Fatal(b, time.Since(start))
		}
	})
}

func TestFallback(t *testing.T) {
	synctest.Test(t, func(t *testing.T) {
		hangs, good := &fake{each: time.Hour}, &fake{}
		f := &Fallback{Senders: []Sender{hangs, good}, Each: 2 * time.Second, Rest: time.Minute}
		start := time.Now()
		for range 10 {
			if err := f.Send(t.Context(), Job{}); err != nil {
				t.Fatal(err)
			}
		}
		if time.Since(start) != 2*time.Second || len(good.got) != 10 { // only the first one waited
			t.Fatal(time.Since(start), good.got)
		}
		hangs.each = 0 // it works again, and the rest is over
		time.Sleep(time.Minute)
		f.Send(t.Context(), Job{})
		if len(hangs.got) != 1 {
			t.Fatal("should be used again")
		}
		wrong := &fake{err: func(Job) error { return ErrNever }}
		f = &Fallback{Senders: []Sender{wrong, good}, Each: time.Second, Rest: time.Minute}
		if f.Send(t.Context(), Job{}) != ErrNever || len(good.got) != 10 {
			t.Fatal("a wrong number must not be tried elsewhere")
		}
	})
}

func TestPause(t *testing.T) {
	for n := 1; n <= 5; n++ {
		full := time.Second << (n - 1)
		for range 1000 {
			if p := pause(time.Second, n); p < full/2 || p > full {
				t.Fatal(n, p)
			}
		}
	}
}
