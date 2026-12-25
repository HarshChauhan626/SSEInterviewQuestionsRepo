package booking

// Together suggests n free seats next to each other,
// as close to the middle as possible. It looks at the
// last row first. It holds nothing.
func (s *Show) Together(n int) ([]string, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	now := s.cfg.Now()
	for r := len(s.rows) - 1; r >= 0; r-- {
		row := s.rows[r]
		best, bestOff, run := -1, 0, 0
		for i, seat := range row {
			run++
			if !s.places[seat.ID].free(now) {
				run = 0
			}
			if run < n || n < 1 {
				continue
			}
			start := i - n + 1
			// distance of the group's middle, times two
			off := abs((start + i) - (len(row) - 1))
			if best < 0 || off < bestOff {
				best, bestOff = start, off
			}
		}
		if best >= 0 {
			var ids []string
			for _, seat := range row[best : best+n] {
				ids = append(ids, seat.ID)
			}
			return ids, true
		}
	}
	return nil, false
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
