package parking

import "time"

// Hourly charges per started hour. The first minutes
// can be free. Money is in paise, never in floats.
type Hourly struct {
	Rate     map[Size]int64
	FreeTime time.Duration
}

func (p Hourly) Fee(size Size, stay time.Duration) int64 {
	if stay <= p.FreeTime {
		return 0
	}
	hours := int64((stay + time.Hour - 1) / time.Hour)
	return hours * p.Rate[size]
}

// DailyCap wraps another price rule and never charges
// more than Max for each 24 hours.
type DailyCap struct {
	Next Pricing
	Max  map[Size]int64
}

func (p DailyCap) Fee(size Size, stay time.Duration) int64 {
	const day = 24 * time.Hour
	days := int64(stay / day)
	rest := p.Next.Fee(size, stay%day)
	return days*p.Max[size] + min(rest, p.Max[size])
}
