// Package notify sends messages to people by email, SMS and push.
//
// plan.go decides who gets what, without sending anything. queue.go keeps the
// jobs that wait. service.go sends them and tries again. fallback.go uses a
// second provider when the first one is down.
package notify

import (
	"fmt"
	"os"
	"slices"
	"time"
)

type Channel string

const (
	Email Channel = "email"
	SMS   Channel = "sms"
	Push  Channel = "push"
)

// Request is what other services send: what happened,
// and to whom. It does not say how to tell them.
type Request struct {
	ID   string // chosen by the caller
	User string
	Kind string // "login code", "order shipped"
	Data map[string]string
}

// Kind belongs to the team that owns the texts.
type Kind struct {
	Urgent bool // ignores quiet hours, overtakes others
	Texts  map[Channel]string
}

type User struct {
	Address map[Channel]string
	Off     map[string][]Channel // kind -> not wanted
	Zone    *time.Location
	// Quiet hours, for example 22 to 8.
	QuietFrom, QuietTo int
}

// Job is one message on one channel.
type Job struct {
	ID      string
	Channel Channel
	To      string
	Text    string
	Urgent  bool
	Due     time.Time // not before
	Tries   int
}

// plan turns a request into jobs. It reads no clock and
// no database, so every rule is easy to test.
func plan(r Request, k Kind, u User, now time.Time) ([]Job, error) {
	due := now
	if !k.Urgent {
		due = u.awake(now)
	}
	var jobs []Job
	for _, c := range []Channel{Push, SMS, Email} {
		text, to := k.Texts[c], u.Address[c]
		if text == "" || to == "" || slices.Contains(u.Off[r.Kind], c) {
			continue
		}
		text, err := fill(text, r.Data)
		if err != nil {
			return nil, err // no half-filled messages
		}
		jobs = append(jobs, Job{
			ID: r.ID + "/" + string(c), Channel: c,
			To: to, Text: text, Urgent: k.Urgent, Due: due,
		})
	}
	return jobs, nil
}

// awake returns now, or the end of the quiet hours. The
// hours are those of the user, not of the server.
func (u User) awake(now time.Time) time.Time {
	if u.QuietFrom == u.QuietTo {
		return now
	}
	t := now.In(u.Zone)
	h := t.Hour()
	quiet := h >= u.QuietFrom && h < u.QuietTo
	if u.QuietFrom > u.QuietTo { // over midnight
		quiet = h >= u.QuietFrom || h < u.QuietTo
	}
	if !quiet {
		return now
	}
	day := t.Day()
	if h >= u.QuietTo {
		day++ // ends tomorrow
	}
	return time.Date(t.Year(), t.Month(), day, u.QuietTo, 0, 0, 0, u.Zone)
}

// fill replaces ${name}. A missing value is an error:
// better no message than "Hello ,".
func fill(text string, data map[string]string) (string, error) {
	var err error
	out := os.Expand(text, func(name string) string {
		v, ok := data[name]
		if !ok {
			err = fmt.Errorf("notify: no value for %q", name)
		}
		return v
	})
	return out, err
}
