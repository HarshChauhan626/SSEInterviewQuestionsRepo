package ratelimit

import (
	"math"
	"net/http"
	"strconv"
)

// Middleware answers 429 when the budget is used up.
func (l *Limiter) Middleware(
	key func(*http.Request) string, next http.Handler,
) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ok, wait := l.Allow(key(r))
		if !ok {
			s := int(math.Ceil(wait.Seconds()))
			w.Header().Set("Retry-After", strconv.Itoa(s))
			http.Error(w, "too many requests", http.StatusTooManyRequests)
			return
		}
		next.ServeHTTP(w, r)
	})
}
