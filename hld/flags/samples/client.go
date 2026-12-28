package main

import (
	"errors"
	"fmt"
	"sync"
	"sync/atomic"
)

// show
type Config struct {
	Version int64
	On      map[string]bool
}

type Client struct {
	now atomic.Pointer[Config] // readers never wait
	one sync.Mutex             // one change at a time
}

func (c *Client) IsOn(flag string, fallback bool) bool {
	cfg := c.now.Load()
	if cfg == nil {
		return fallback // nothing loaded yet
	}
	on, known := cfg.On[flag]
	if !known {
		return fallback
	}
	return on
}

func (c *Client) Use(next *Config, save func(*Config) error) error {
	c.one.Lock()
	defer c.one.Unlock()
	if old := c.now.Load(); old != nil && next.Version <= old.Version {
		return nil // an old message, came late
	}
	c.now.Store(next)
	return save(next) // for the next start
}

// end
func main() {
	c := &Client{}
	saved := int64(0)
	save := func(x *Config) error { saved = x.Version; return nil }
	a := c.IsOn("x", true)
	c.Use(&Config{42, map[string]bool{"x": false}}, save)
	c.Use(&Config{41, map[string]bool{"x": true}}, save)
	var wg sync.WaitGroup
	for i := range 50 {
		wg.Add(2)
		go func() { defer wg.Done(); c.IsOn("x", true) }()
		go func() { defer wg.Done(); c.Use(&Config{int64(i), nil}, save) }()
	}
	wg.Wait()
	if c.now.Load().Version != 49 {
		panic(errors.New("newest version must win"))
	}
	fmt.Println(a, saved, c.IsOn("unknown", true), "ok")
}
