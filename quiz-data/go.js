window.QUIZ_DATA = [

    // ── GOROUTINES ──
    {
        cat: "Goroutines", q: "What is the initial stack size of a goroutine in modern Go (1.4+)?",
        opts: ["1 MB", "8 KB", "2 KB", "64 KB"], ans: 2,
        exp: "Since Go 1.4, goroutines start with a 2 KB stack that grows dynamically (up to 1 GB by default). Earlier versions used 8 KB. This tiny initial size allows spawning millions of goroutines cheaply."
    },

    {
        cat: "Goroutines", q: "What happens when a goroutine's stack exceeds its current allocation?",
        opts: ["The goroutine moves to a new operating system thread", "The program stops with an out-of-memory panic", "The goroutine is killed by the runtime", "Its stack is copied to a larger block"], ans: 3,
        exp: "Go uses a 'stack copying' (contiguous stack) strategy. When a goroutine's stack fills up, the runtime allocates a new, larger contiguous block, copies the old stack, and updates all pointers. This replaced the old 'segmented stack' approach."
    },

    {
        cat: "Goroutines", q: "Which statement correctly starts a goroutine?",
        opts: ["goroutine func() {}()", "go func() {}()", "spawn func() {}()", "async func() {}()"], ans: 1,
        exp: "The `go` keyword before a function call starts a new goroutine. The function runs concurrently with the calling goroutine. `go func() {}()` is the idiomatic way to start an anonymous goroutine."
    },

    {
        cat: "Goroutines", q: "What is a goroutine leak?",
        opts: ["A goroutine that panics without any message in the log", "A goroutine that allocates memory without freeing it", "A goroutine that uses the CPU without ever pausing", "A goroutine that is blocked and never ends"], ans: 3,
        exp: "A goroutine leak occurs when a goroutine is started but never terminates—typically blocked on a channel receive/send or waiting on a lock forever. Leaked goroutines hold their stack memory and any heap objects they reference."
    },

    {
        cat: "Goroutines", q: "Which function can a goroutine call to yield the processor voluntarily?",
        opts: ["runtime.Pause()", "runtime.Gosched()", "runtime.Sleep()", "runtime.Yield()"], ans: 1,
        exp: "`runtime.Gosched()` yields the processor, allowing other goroutines to run. It doesn't suspend the goroutine indefinitely—it just reschedules it, like a cooperative yield hint to the scheduler."
    },

    {
        cat: "Goroutines", q: "How many goroutines can a Go program run simultaneously by default?",
        opts: ["As many as GOMAXPROCS says", "Unlimited, constrained only by memory", "Only one, as Go switches between them", "One for each open connection"], ans: 0,
        exp: "A Go program can have millions of goroutines concurrently (limited by memory). At any instant, at most GOMAXPROCS goroutines run in parallel on OS threads. Concurrency ≠ parallelism—many goroutines exist but only GOMAXPROCS run simultaneously."
    },

    {
        cat: "Goroutines", q: "What does `runtime.GOMAXPROCS(n)` control?",
        opts: ["How many goroutines may exist at the same time", "How many threads the garbage collector may use", "How many OS threads run Go code at once", "Maximum goroutines allowed"], ans: 2,
        exp: "`GOMAXPROCS` sets the maximum number of OS threads that can execute Go code in parallel. It defaults to the number of logical CPUs. Setting it to 1 makes goroutine scheduling cooperative (though not truly single-threaded)."
    },

    {
        cat: "Goroutines", q: "What is a 'preemption point' in Go's goroutine scheduler?",
        opts: ["A point where the scheduler can switch goroutines", "A function that stops all goroutines", "A point where the garbage collector frees all unused memory", "A signal that ends a goroutine from outside"], ans: 0,
        exp: "Since Go 1.14, Go uses asynchronous preemption. Preemption points are locations (function calls, safe points injected via signals) where the scheduler can pause and reschedule a goroutine, preventing goroutines from monopolizing threads."
    },

    {
        cat: "Goroutines", q: "What happens if the main goroutine returns?",
        opts: ["The runtime waits until all goroutines have finished", "All other goroutines finish their work first", "The program panics when goroutines are still running", "The program ends at once, with all goroutines"], ans: 3,
        exp: "When the main goroutine (the function `main()`) returns, the Go runtime terminates the entire program immediately, regardless of any other goroutines that may be running or blocked."
    },

    {
        cat: "Goroutines", q: "Which tool detects goroutine leaks in tests?",
        opts: ["go trace", "go vet -leaks", "uber-go/goleak", "go tool cover"], ans: 2,
        exp: "`goleak` (github.com/uber-go/goleak) is the standard library for detecting goroutine leaks in tests. It records goroutines at test start and end, failing the test if unexpected goroutines remain."
    },

    // ── CHANNELS ──
    {
        cat: "Channels", q: "What is the zero value of a channel variable?",
        opts: ["nil", "An empty buffered channel", "A closed channel", "An unbuffered channel"], ans: 0,
        exp: "The zero value of a channel is `nil`. Sending to or receiving from a nil channel blocks forever. Closing a nil channel panics."
    },

    {
        cat: "Channels", q: "What happens when you send to a closed channel?",
        opts: ["The channel reopens automatically", "The send blocks indefinitely", "The value is discarded silently", "A panic occurs at runtime"], ans: 3,
        exp: "Sending to a closed channel causes a panic: `send on closed channel`. This is a runtime panic, not a compile error. Always ensure the sender closes the channel, never the receiver."
    },

    {
        cat: "Channels", q: "What does receiving from a closed, empty channel return?",
        opts: ["An error that says \"closed\"", "Panics", "The zero value and false", "It blocks until it is opened again"], ans: 2,
        exp: "Receiving from a closed, empty channel immediately returns the zero value of the element type and `false` for the ok flag: `v, ok := <-ch`. If items remain, they're drained first before returning zero/false."
    },

    {
        cat: "Channels", q: "What is the capacity of an unbuffered channel?",
        opts: ["Unlimited", "0", "Depends on message size", "1"], ans: 1,
        exp: "An unbuffered channel has capacity 0. A send on an unbuffered channel blocks until a receiver is ready, and vice versa. It provides synchronization between sender and receiver."
    },

    {
        cat: "Channels", q: "Which select behavior occurs when multiple cases are ready simultaneously?",
        opts: ["The first case always wins", "One case is chosen at random", "All ready cases execute in parallel", "The case with lowest channel capacity wins"], ans: 1,
        exp: "When multiple cases in a `select` statement are ready simultaneously, Go chooses one at random. This prevents starvation and avoids systematic bias toward any particular channel."
    },

    {
        cat: "Channels", q: "What is a 'done channel' pattern used for?",
        opts: ["Telling goroutines to stop by closing a channel", "Counting how many goroutines have finished their work", "Synchronizing database writes", "Keeping results until the main goroutine reads them"], ans: 0,
        exp: "The done channel pattern uses a channel (typically `chan struct{}`) that's closed to broadcast a stop/cancellation signal to multiple goroutines. Closing broadcasts to all receivers simultaneously, unlike sending which only wakes one."
    },

    {
        cat: "Channels", q: "What does `make(chan int, 5)` create?",
        opts: ["An unbuffered channel with 5 senders", "A buffered channel with capacity 5", "5 separate integer channels", "A channel that can hold 5 goroutines"], ans: 1,
        exp: "`make(chan int, 5)` creates a buffered channel with a buffer capacity of 5. Sends don't block until the buffer is full; receives don't block while there are buffered values."
    },

    {
        cat: "Channels", q: "Which statement correctly ranges over a channel?",
        opts: ["for v, ok := range ch {}", "for range ch {}", "for ch -> v {}", "for v := range ch {}"], ans: 3,
        exp: "`for v := range ch {}` iterates over values received from `ch`, blocking until a new value arrives or the channel is closed. When the channel is closed and drained, the loop exits automatically."
    },

    {
        cat: "Channels", q: "What is a 'fan-out' pattern?",
        opts: ["One goroutine writing to multiple channels", "Multiple goroutines reading from one channel", "Closing all channels simultaneously", "Merging multiple channels into one"], ans: 1,
        exp: "Fan-out distributes work from one input channel to multiple worker goroutines. Each worker reads from the same shared input channel, allowing parallel processing of work items."
    },

    {
        cat: "Channels", q: "Why use `chan struct{}` instead of `chan bool` for signals?",
        opts: ["struct{} is faster to serialize", "bool channels are not allowed in Go", "struct{} consumes zero bytes of memory", "chan bool cannot be closed"], ans: 2,
        exp: "`struct{}` is an empty struct that takes zero bytes of memory. For pure signaling (where the value itself doesn't matter), `chan struct{}` is idiomatic Go—it communicates intent clearly and wastes no memory."
    },

    // ── SYNC PRIMITIVES ──
    {
        cat: "Sync Primitives", q: "What does `sync.WaitGroup.Add(n)` do?",
        opts: ["Sets the maximum concurrency to n", "Adds n goroutines to a pool", "Blocks until n goroutines complete", "Increments the WaitGroup counter by n"], ans: 3,
        exp: "`wg.Add(n)` increments the WaitGroup's internal counter by n. `wg.Done()` decrements it by 1. `wg.Wait()` blocks until the counter reaches zero. `Add` must be called before starting goroutines."
    },

    {
        cat: "Sync Primitives", q: "What is the zero value of `sync.Mutex`?",
        opts: ["A locked mutex that must be opened", "A nil value that must first be created", "An unlocked, usable mutex", "An error-state mutex"], ans: 2,
        exp: "The zero value of `sync.Mutex` is an unlocked mutex, ready to use. You never need to initialize a Mutex explicitly—`var mu sync.Mutex` is valid and ready."
    },

    {
        cat: "Sync Primitives", q: "What happens if you call `sync.Mutex.Unlock()` on an already-unlocked mutex?",
        opts: ["A fatal runtime error", "The next Lock call waits for ever", "A deadlock occurs", "Nothing, as the call is ignored"], ans: 0,
        exp: "Unlocking an already-unlocked mutex causes a runtime panic: `sync: unlock of unlocked mutex`. Always ensure Unlock is paired with a prior Lock. `defer mu.Unlock()` after `mu.Lock()` is the idiomatic safe pattern."
    },

    {
        cat: "Sync Primitives", q: "What is `sync.RWMutex` optimized for?",
        opts: ["Many readers and few writers", "Single-threaded access patterns", "Many writers and only a few readers", "One goroutine that reads and writes alone"], ans: 0,
        exp: "`sync.RWMutex` allows multiple concurrent readers (`RLock`/`RUnlock`) but only one writer at a time (`Lock`/`Unlock`). It's optimized for scenarios where reads vastly outnumber writes, improving throughput significantly."
    },

    {
        cat: "Sync Primitives", q: "What does `sync.Once.Do(f)` guarantee?",
        opts: ["f runs again until it returns no error", "f runs once, even with many callers", "f runs in the background, after all other goroutines", "f runs once for each goroutine that calls it"], ans: 1,
        exp: "`sync.Once` guarantees that a function `f` is executed exactly once, regardless of how many goroutines call `Do(f)` concurrently. Subsequent calls are no-ops until the Once is reset (which isn't possible—use a new Once)."
    },

    {
        cat: "Sync Primitives", q: "Which sync type is appropriate for a concurrent map with frequent reads?",
        opts: ["sync.RWMutex wrapping a map", "A plain map that is copied before each write", "A plain map, as reads need no lock at all", "sync.Map or a map with RWMutex"], ans: 3,
        exp: "`sync.Map` is optimized for cases where keys are written once and read many times, or when goroutines each access disjoint keys. For general concurrent maps, `sync.RWMutex` + regular map often performs better due to sync.Map's overhead."
    },

    {
        cat: "Sync Primitives", q: "What does `sync.Cond.Wait()` atomically do?",
        opts: ["It keeps the mutex locked while it sleeps", "It wakes up all other waiting goroutines", "It unlocks the mutex and sleeps", "Waits without releasing any locks"], ans: 2,
        exp: "`cond.Wait()` atomically releases the associated mutex and suspends the goroutine. When another goroutine calls `Signal` or `Broadcast`, the goroutine wakes up and re-acquires the mutex before returning."
    },

    {
        cat: "Sync Primitives", q: "What is the risk of using `sync.Mutex` by value (not pointer)?",
        opts: ["The copy is a separate lock, so nothing is protected", "The program does not compile when a mutex is copied", "The copy shares its state, so both are locked for ever", "It causes a memory leak"], ans: 0,
        exp: "Copying a `sync.Mutex` after first use copies the lock state, creating two independent mutexes that no longer protect the same resource. Always pass mutexes by pointer or embed them in a struct accessed by pointer."
    },

    {
        cat: "Sync Primitives", q: "What does `atomic.AddInt64(&x, 1)` provide that `x++` doesn't?",
        opts: ["The value is checked for an overflow each time", "The value is kept separately for each goroutine", "Thread-local storage", "Other goroutines never see half of the update"], ans: 3,
        exp: "`atomic.AddInt64` performs an atomic read-modify-write using CPU atomic instructions (like LOCK XADD on x86), preventing race conditions. `x++` is not atomic—it compiles to multiple instructions and is unsafe for concurrent access."
    },

    {
        cat: "Sync Primitives", q: "Which package provides atomic operations on pointers and primitives in Go?",
        opts: ["runtime", "unsafe", "sync/atomic", "sync"], ans: 2,
        exp: "The `sync/atomic` package provides atomic operations for integer types and pointers. Since Go 1.19, `atomic.Int64`, `atomic.Pointer[T]`, and other typed atomics were added for safer, more ergonomic use."
    },

    {
        cat: "Sync Primitives", q: "What is a semaphore pattern implemented with channels?",
        opts: ["An unbuffered channel that is closed after each task", "A buffered channel: send to enter, receive to leave", "A buffered channel of booleans", "A nil channel that blocks until a slot becomes free"], ans: 1,
        exp: "A buffered channel of capacity N works as a semaphore: `sem <- struct{}{}` acquires (blocks if N slots taken), `<-sem` releases. This limits concurrent access to N goroutines—a common Go pattern for rate limiting concurrency."
    },

    // ── CONTEXT ──
    {
        cat: "Context", q: "What is the primary purpose of `context.Context`?",
        opts: ["Passing deadlines, cancellation and request data", "Returning errors from functions that run in goroutines", "Managing goroutine lifecycles directly", "Keeping the global state of an application in one place"], ans: 0,
        exp: "`context.Context` carries deadlines, cancellation signals, and request-scoped key-value pairs across API and goroutine boundaries. It's the standard mechanism for propagating cancellation and timeouts in Go services."
    },

    {
        cat: "Context", q: "What is returned by `context.WithCancel(parent)`?",
        opts: ["A new context and a cancel function", "A channel that signals cancellation", "Just a cancelled context", "A new context with a timeout"], ans: 0,
        exp: "`context.WithCancel` returns a derived context and a `CancelFunc`. Calling the cancel function cancels the context and all its children. The cancel function should always be called to release resources (defer is idiomatic)."
    },

    {
        cat: "Context", q: "How does a goroutine check if its context has been cancelled?",
        opts: ["ctx.IsCancelled()", "ctx.Err() != nil", "ctx.Cancel()", "<-ctx.Done()"], ans: 3,
        exp: "`ctx.Done()` returns a channel that's closed when the context is cancelled or expired. Goroutines select on `<-ctx.Done()` to detect cancellation. `ctx.Err()` returns the reason (Canceled or DeadlineExceeded) after Done is closed."
    },

    {
        cat: "Context", q: "What does `context.Background()` return?",
        opts: ["A context with a 30-second timeout", "An empty, non-cancellable root context", "A nil context", "A context with all values pre-populated"], ans: 1,
        exp: "`context.Background()` returns a non-nil, empty context. It's never cancelled, has no deadline, and carries no values. It's the root from which all other contexts are derived, typically used in main(), init(), and top-level handlers."
    },

    {
        cat: "Context", q: "What is wrong with storing a `context.Context` in a struct field?",
        opts: ["It keeps the struct from being garbage collected", "Contexts are not thread-safe", "It should be passed to each call as a parameter", "It cannot be read by several goroutines at once"], ans: 2,
        exp: "The Go team explicitly recommends against storing contexts in structs. Contexts are request-scoped and should be passed as the first parameter to functions that need them, enabling per-call cancellation and deadline control."
    },

    {
        cat: "Context", q: "What does `context.WithTimeout(parent, 5*time.Second)` do differently from `WithDeadline`?",
        opts: ["One is for HTTP requests, the other for databases", "WithDeadline is deprecated", "One cancels the parent, the other only the child", "One takes a duration, the other a point in time"], ans: 3,
        exp: "`WithTimeout(parent, d)` is sugar for `WithDeadline(parent, time.Now().Add(d))`. WithTimeout takes a relative duration; WithDeadline takes an absolute `time.Time`. Both return a derived context that cancels after the time expires."
    },

    {
        cat: "Context", q: "What key type should you use for context values to avoid collisions?",
        opts: ["An unexported type of your own", "A string with the package name", "context.Key", "An integer that starts at 1000"], ans: 0,
        exp: "Using an unexported type (e.g., `type contextKey int`) as the key type prevents collisions with keys from other packages. Since the type is unexported, only your package can create or read values with that key."
    },

    {
        cat: "Context", q: "Which context function should be used when no cancellation is needed but a parent must be provided?",
        opts: ["context.WithCancel(nil)", "context.Background()", "context.WithoutParent()", "context.Empty()"], ans: 1,
        exp: "`context.Background()` is used as the root context when no cancellation/deadline is needed. `context.TODO()` signals that the developer intends to add a proper context later—it's a placeholder for unfinished code."
    },

    {
        cat: "Context", q: "If a parent context is cancelled, what happens to child contexts?",
        opts: ["Children are unaffected", "Children are garbage collected immediately", "Children are cancelled automatically", "Children must be cancelled manually"], ans: 2,
        exp: "Context cancellation propagates downward. When a parent context is cancelled (or its deadline expires), all derived child contexts are automatically cancelled too. This allows cancelling an entire tree of operations with one call."
    },

    {
        cat: "Context", q: "What is the correct way to pass context to an HTTP request in Go?",
        opts: ["context.Attach(req, ctx)", "http.Request.Context = ctx", "http.SetContext(req, ctx)", "req = req.WithContext(ctx)"], ans: 3,
        exp: "`req.WithContext(ctx)` returns a shallow copy of the request with the provided context attached. The original request is unchanged. This is the standard pattern for propagating cancellation/deadlines through outgoing HTTP calls."
    },

    // ── ERROR HANDLING ──
    {
        cat: "Error Handling", q: "What interface must a type implement to be used as an error?",
        opts: ["type Err interface { Message() string }", "type error interface { Error() string }", "type error interface { String() string; Code() int }", "type Error interface { String() string }"], ans: 1,
        exp: "The built-in `error` interface has a single method: `Error() string`. Any type implementing this method satisfies the error interface and can be returned as an error value."
    },

    {
        cat: "Error Handling", q: "What does `fmt.Errorf(\"wrap: %w\", err)` do?",
        opts: ["Formats the error as a string only", "It writes err to the log and returns nil instead", "It wraps err, so errors.Is can still find it", "It turns err into plain text and drops the original"], ans: 2,
        exp: "The `%w` verb in `fmt.Errorf` wraps an error, embedding it in a new error with a message prefix. The wrapped error can be retrieved with `errors.Unwrap(e)` and checked with `errors.Is(e, target)` or `errors.As(e, &target)`."
    },

    {
        cat: "Error Handling", q: "What is the difference between `errors.Is` and `errors.As`?",
        opts: ["As looks for a certain error, Is for a certain type", "Is looks for a certain error, As for a certain type", "Is compares the messages, As compares the codes", "They are identical"], ans: 1,
        exp: "`errors.Is(err, target)` checks if any error in the chain equals target (by value or via Is method). `errors.As(err, &target)` finds the first error in the chain assignable to the target type and sets it. Use Is for sentinel errors, As for typed errors."
    },

    {
        cat: "Error Handling", q: "What is a sentinel error?",
        opts: ["A fixed error value, such as io.EOF", "An error that stops the program with a panic", "An error that carries a stack trace with it", "An error that wraps another error"], ans: 0,
        exp: "Sentinel errors are package-level error variables (e.g., `var ErrNotFound = errors.New(\"not found\")`) compared with `==` or `errors.Is`. Examples: `io.EOF`, `sql.ErrNoRows`. They communicate specific conditions to callers."
    },

    {
        cat: "Error Handling", q: "What does `errors.New(\"msg\")` return?",
        opts: ["A pointer to a new error value", "The same value for each equal message", "A string with the name of the function added", "A formatted error with a stack trace"], ans: 0,
        exp: "`errors.New` returns a pointer to an unexported `errorString` struct. The pointer identity ensures two `errors.New` calls with the same string are not equal—each call creates a distinct error value."
    },

    {
        cat: "Error Handling", q: "What is wrong with `if err != nil { return err }` when calling multiple functions?",
        opts: ["The error is lost and the caller gets nil", "The function returns before defer has run", "It doesn't compile", "The caller does not learn where it failed"], ans: 3,
        exp: "Returning raw errors without wrapping loses the call stack context. The best practice is to wrap with `fmt.Errorf(\"doThing: %w\", err)` to build an error chain that describes what was happening when the error occurred."
    },

    {
        cat: "Error Handling", q: "How do you create a custom error type with additional fields?",
        opts: ["Extend the error interface with new methods", "Use fmt.Errorf with %T", "Define a struct with an Error() string method", "Use errors.New with a struct argument"], ans: 2,
        exp: "Define a struct with relevant fields and implement `Error() string`. Example: `type ValidationError struct { Field string; Msg string }; func (e *ValidationError) Error() string { return e.Field + \": \" + e.Msg }`."
    },

    {
        cat: "Error Handling", q: "What is the purpose of the `errors.Join` function (added in Go 1.20)?",
        opts: ["It returns the first error and ignores all of the others", "It joins the messages into a string and drops the errors", "Joins error types into a union type", "It combines several errors that can still be checked"], ans: 3,
        exp: "`errors.Join(errs...)` (Go 1.20+) returns an error wrapping multiple errors. `errors.Is` and `errors.As` traverse all joined errors. Useful for collecting multiple validation errors or reporting all failures simultaneously."
    },

    {
        cat: "Error Handling", q: "Which pattern ensures errors are not silently ignored at call sites?",
        opts: ["A global variable for the last error", "A recover() in the main function", "Using panic instead of error returns", "A linter such as errcheck"], ans: 3,
        exp: "Tools like `errcheck` and `staticcheck` (or `golangci-lint`) statically analyze code to find ignored error return values. The Go community strongly values explicit error handling—ignoring errors with `_` should be deliberate and documented."
    },

    {
        cat: "Error Handling", q: "What does `defer` guarantee even when a function returns an error?",
        opts: ["That it runs only when no error was returned", "That it runs before the return value is computed", "That it runs on each way out of the function", "That it runs in a goroutine of its own"], ans: 2,
        exp: "Deferred functions execute when the surrounding function returns, regardless of whether it returns an error or panics (panics also run defers). This makes defer ideal for cleanup: `defer f.Close()`, `defer mu.Unlock()`."
    },

    // ── INTERFACES ──
    {
        cat: "Interfaces", q: "What are the two components of an interface value in Go?",
        opts: ["A type and a pointer to the data", "A list of methods and a list of fields", "Pointer and length", "The name of the interface and its size"], ans: 0,
        exp: "An interface value consists of a (type, value) pair internally: a pointer to type information (itab for concrete types) and a pointer to the underlying data. A nil interface has both as nil; a non-nil interface with a nil concrete value has only the data pointer nil."
    },

    {
        cat: "Interfaces", q: "What is the difference between a nil interface and an interface holding a nil pointer?",
        opts: ["Both are equal to nil, but only the first one causes a panic", "They are identical", "A nil interface has no type; the other has one, so it is not nil", "A nil interface has a type, but the other one has lost it"], ans: 2,
        exp: "A nil interface `(type=nil, value=nil)` compares equal to nil. An interface holding a typed nil pointer `(type=*T, value=nil)` is NOT nil—the type component is set. This is a famous Go gotcha: returning `(*MyError)(nil)` from an error-returning function is not nil."
    },

    {
        cat: "Interfaces", q: "What is implicit interface satisfaction in Go?",
        opts: ["A type fits if it has all the methods", "A type must name the interface with a keyword", "A type must be registered in an init function", "Interfaces are satisfied by declaring `implements InterfaceName`"], ans: 0,
        exp: "Go uses structural (duck) typing. A type satisfies an interface if it implements all the interface's methods—no `implements` keyword needed. This enables decoupled design and retroactive satisfaction."
    },

    {
        cat: "Interfaces", q: "What does the empty interface `interface{}` (or `any`) accept?",
        opts: ["Only comparable types", "Any value of any type", "Only structs", "Only pointer types"], ans: 1,
        exp: "`interface{}` (aliased as `any` since Go 1.18) can hold a value of any type since every type implements the empty interface. It's used for generic containers and interoperability, but requires type assertions to use the underlying value."
    },

    {
        cat: "Interfaces", q: "What is a type assertion `v, ok := i.(T)` used for?",
        opts: ["Casting between numeric types", "Getting the concrete value, with ok for success", "Checking whether two interface values are equal", "Converting any number to a type with more bits"], ans: 1,
        exp: "A type assertion extracts the concrete type from an interface. The two-value form `v, ok := i.(T)` safely checks without panicking—ok is false if i doesn't hold a T. The single-value form `v := i.(T)` panics if the assertion fails."
    },

    {
        cat: "Interfaces", q: "What is a type switch used for?",
        opts: ["Choosing code by the dynamic type of a value", "Changing the type of a variable while running", "Choosing code by the text of an error message", "Pattern matching on struct fields"], ans: 0,
        exp: "A type switch `switch v := i.(type) { case T1: ... case T2: ... }` tests the dynamic type of an interface value across multiple types. In each case, v is the concrete value of that type—more elegant than chained type assertions."
    },

    {
        cat: "Interfaces", q: "Should interfaces be defined in the package that uses them or the package that implements them?",
        opts: ["In a shared `interfaces` package", "In the implementation package", "In the main package", "In the user/consumer package"], ans: 3,
        exp: "Go convention: define interfaces in the package that uses them, not where implementations live. This enables dependency inversion—consumers define what they need, implementations satisfy it without knowing about the interface. 'Accept interfaces, return concrete types.'"
    },

    {
        cat: "Interfaces", q: "What does `io.Reader` define?",
        opts: ["ReadAt(p []byte, offset int64, whence int) error", "ReadAll() ([]byte, error)", "Read(p []byte) (n int, err error)", "ReadByte() (byte, error)"], ans: 2,
        exp: "`io.Reader` has a single method: `Read(p []byte) (n int, err error)`. It reads up to len(p) bytes into p, returning bytes read and any error. `io.EOF` signals end of data. It's Go's fundamental abstraction for readable byte streams."
    },

    {
        cat: "Interfaces", q: "What is interface pollution?",
        opts: ["Defining interfaces before anybody needs them", "Using the empty interface for all parameters", "Defining interfaces in the wrong package", "Defining interfaces with more methods than one can test"], ans: 0,
        exp: "Interface pollution is creating interfaces before they're needed—especially single-implementation interfaces. Go's philosophy: write concrete types first; extract an interface when you have 2+ implementations or need to mock for testing."
    },

    {
        cat: "Interfaces", q: "What is the Stringer interface?",
        opts: ["type Stringer interface { ToString() string }", "fmt.Formatter", "type Stringer interface { Format() string }", "type Stringer interface { String() string }"], ans: 3,
        exp: "`fmt.Stringer` is `interface { String() string }`. Types implementing it control their formatted output in fmt functions. When fmt encounters a Stringer, it calls String() automatically for %v, %s, and default formatting."
    },

    // ── GENERICS ──
    {
        cat: "Generics", q: "What Go version introduced generics?",
        opts: ["Go 1.17", "Go 1.16", "Go 1.18", "Go 1.20"], ans: 2,
        exp: "Generics were introduced in Go 1.18 (March 2022) via type parameters. This was one of the most significant language changes in Go's history, enabling type-safe reusable data structures and algorithms."
    },

    {
        cat: "Generics", q: "What is a type constraint in Go generics?",
        opts: ["A runtime assertion on types", "An interface that limits the allowed types", "A check that is done while the program runs", "A limit for how many bytes a type may have"], ans: 1,
        exp: "Type constraints are interfaces that define which types are permitted for a type parameter. They can include method requirements and type set elements (e.g., `~int | ~float64`). `any` (empty interface) allows all types."
    },

    {
        cat: "Generics", q: "What does the `~` operator mean in a type constraint?",
        opts: ["Approximate equality", "All types with this underlying type", "All types that are almost equal to it", "All types except for the one named here"], ans: 1,
        exp: "The `~T` syntax in a constraint means 'any type whose underlying type is T'. For example, `~int` matches not just `int` but also named types like `type MyInt int`. Without `~`, only the exact type matches."
    },

    {
        cat: "Generics", q: "What is the `comparable` constraint?",
        opts: ["Types that can be sorted with < and >", "Types that are made of numbers only", "Types that have an Equal method of their own", "Types that work with == and !="], ans: 3,
        exp: "`comparable` is a built-in constraint that permits types that are comparable with `==` and `!=`—basically types that can be used as map keys. It includes booleans, numbers, strings, pointers, channels, arrays, and structs of comparable fields."
    },

    {
        cat: "Generics", q: "Can you use type parameters on methods in Go?",
        opts: ["Yes on concrete types, since Go 1.27", "Yes, but only on methods of an interface", "No, but a method can return a generic type", "No, only functions and types can have them"], ans: 0,
        exp: "Since Go 1.27 (August 2026), a method on a concrete type can declare its own type parameters. Methods of an interface still cannot. In older versions, only functions and types could have them, so a generic Map had to be a function."
    },

    {
        cat: "Generics", q: "What is a type inference in Go generics?",
        opts: ["The compiler finds the type arguments by itself", "Automatic interface implementation", "The program finds out the types while it is running", "The compiler writes the missing methods by itself"], ans: 0,
        exp: "Type inference allows calling generic functions without explicitly providing type arguments when the compiler can deduce them from the function arguments. E.g., `Min(3, 4)` instead of `Min[int](3, 4)` when Min accepts `[T constraints.Ordered]`."
    },

    {
        cat: "Generics", q: "What package provides ordered number constraints?",
        opts: ["reflect, with reflect.Ordered", "cmp, with cmp.Ordered", "math, with math.Ordered", "sort, with sort.Ordered"], ans: 1,
        exp: "Since Go 1.21, cmp.Ordered in the standard library covers all types that work with <, such as integers, floats and strings. Before that, people used golang.org/x/exp/constraints."
    },

    {
        cat: "Generics", q: "What is a generic stack implementation's type signature?",
        opts: ["generic type Stack[T] { items []T }", "type Stack(T) struct { items []T }", "type Stack[T any] struct { items []T }", "type Stack struct { items []interface{} }"], ans: 2,
        exp: "`type Stack[T any] struct { items []T }` defines a generic stack. `T` is the type parameter constrained by `any`. Methods are defined as `func (s *Stack[T]) Push(v T)`. Instantiate with `Stack[int]{}` or `Stack[string]{}`."
    },

    {
        cat: "Generics", q: "What limitation exists when using generics with interface type sets?",
        opts: ["They can only be used inside of the same package", "They cannot be used together with slices or maps", "They can only be constraints, not normal types", "Cannot use generics with interfaces at all"], ans: 2,
        exp: "Interface types that use type set elements (`~T`, `T1 | T2`) can only be used as type constraints, not as regular variable types. You can't write `var x interface{ ~int }`. They're purely a compile-time construct for generic bounds."
    },

    {
        cat: "Generics", q: "How do you instantiate a generic function `func Map[T, U any](s []T, f func(T) U) []U`?",
        opts: ["Map{int, string}(slice, fn)", "Map.(int, string)(slice, fn)", "Map<int, string>(slice, fn) as in Java", "Map[int, string](slice, fn)"], ans: 3,
        exp: "Generic functions are instantiated with type arguments in square brackets: `Map[int, string](slice, fn)`. When the compiler can infer types from arguments, you can omit them: `Map(intSlice, func(i int) string { ... })`."
    },

    // ── MEMORY & GC ──
    {
        cat: "Memory & GC", q: "What type of garbage collector does Go use?",
        opts: ["Mark-and-sweep with stop-the-world phases", "Tri-color concurrent mark-and-sweep", "Generational garbage collection", "Reference counting"], ans: 1,
        exp: "Go uses a tri-color concurrent mark-and-sweep GC. It runs mostly concurrently with the program, using short stop-the-world (STW) pauses only for specific phases. It prioritizes low latency over maximum throughput."
    },

    {
        cat: "Memory & GC", q: "What does 'escape analysis' determine?",
        opts: ["Whether a goroutine will be able to end by itself", "Whether a variable lives on the stack or the heap", "Whether an interface is satisfied", "Whether a function is small enough for inlining"], ans: 1,
        exp: "Escape analysis is a compiler optimization that determines if a variable's lifetime is bounded by the function scope (stack allocation) or if it 'escapes' to be referenced beyond the function (heap allocation). Stack allocation is faster with no GC pressure."
    },

    {
        cat: "Memory & GC", q: "How can you see escape analysis decisions?",
        opts: ["go vet -vettool=escape", "go run -escape=true", "GODEBUG=escape=1", "go build -gcflags=-m"], ans: 3,
        exp: "`go build -gcflags='-m'` (or `-gcflags='-m -m'` for more detail) prints escape analysis decisions. It shows which variables escape to the heap, which functions are inlined, etc. Useful for optimizing performance-critical code."
    },

    {
        cat: "Memory & GC", q: "What is `sync.Pool` used for?",
        opts: ["Limiting how many goroutines may run at once", "Synchronizing multiple WaitGroups", "Using objects again, to give the GC less work", "Keeping database connections open for later"], ans: 2,
        exp: "`sync.Pool` caches allocated objects for reuse between GC cycles. It reduces allocation pressure in high-throughput code. Objects in the pool may be collected by GC at any time—don't use for state that must survive GC. Classic use: byte buffers."
    },

    {
        cat: "Memory & GC", q: "What does `runtime.GC()` do?",
        opts: ["Frees a specific object", "Disables the garbage collector", "Tunes GC parameters", "Forces an immediate GC cycle"], ans: 3,
        exp: "`runtime.GC()` triggers an immediate, synchronous garbage collection cycle. It's useful in tests or benchmarks to produce a clean baseline, but shouldn't be called in production code—the runtime's automatic GC is better tuned."
    },

    {
        cat: "Memory & GC", q: "What does the `GOGC` environment variable control?",
        opts: ["How much the heap may grow before the next GC", "Whether GC is enabled", "How many goroutines take part in the garbage collection", "How long a pause of the garbage collector may last"], ans: 0,
        exp: "`GOGC` sets the GC target percentage (default 100). A value of 100 means GC runs when the heap grows to 2x the live heap after the last collection. Lower values = more frequent GC (less memory, more CPU). `GOGC=off` disables GC."
    },

    {
        cat: "Memory & GC", q: "What is a false sharing problem in Go?",
        opts: ["Nil pointer dereferences in shared memory", "Goroutines slow each other down on one cache line", "Goroutines hold two locks in a different order", "Goroutines read a variable before it has been written"], ans: 1,
        exp: "False sharing occurs when goroutines on different CPUs access different variables that happen to be on the same cache line. Writes by one CPU invalidate the cache line for all CPUs, causing expensive cache misses. Fix: pad structs to cache line size (64 bytes)."
    },

    {
        cat: "Memory & GC", q: "What does `unsafe.Sizeof` return?",
        opts: ["The number of elements in a slice or a map", "The size of all data that the value points to", "The size of the type itself, with padding", "Memory allocated on heap for a value"], ans: 2,
        exp: "`unsafe.Sizeof(x)` returns the size in bytes that the type of x occupies in memory, including struct padding but not the data pointed to by pointers. It's a compile-time constant. Useful for memory layout analysis and unsafe pointer arithmetic."
    },

    {
        cat: "Memory & GC", q: "When does a value escape to the heap?",
        opts: ["When it is still needed after the function returns", "When it is declared at the start of a function", "When it is changed inside of a loop", "When it is passed to another function by value"], ans: 0,
        exp: "Variables escape to the heap when: their address is stored in a longer-lived location (e.g., returned pointer, assigned to interface), they're too large for the stack, or the compiler can't prove their lifetime is bounded (e.g., closed-over in a goroutine)."
    },

    {
        cat: "Memory & GC", q: "What is the purpose of `runtime.SetFinalizer(obj, fn)`?",
        opts: ["Freeing the object at once, without the GC", "Forces obj to be freed immediately", "Keeping the object from being collected", "Running fn before the object is collected"], ans: 3,
        exp: "`runtime.SetFinalizer` registers a function to run when the GC determines an object is unreachable. Useful for releasing non-memory resources (OS handles). However, finalizers run non-deterministically and can delay GC—prefer explicit Close() patterns."
    },

    // ── SLICES & MAPS ──
    {
        cat: "Slices & Maps", q: "What are the three components of a slice header?",
        opts: ["Data, type, and GC info", "Pointer, length and capacity", "Pointer, type and element size", "Length, capacity and checksum"], ans: 1,
        exp: "A slice header contains: (1) a pointer to the underlying array, (2) length (number of elements accessible), and (3) capacity (total elements in the array from the pointer). This 24-byte header is what's copied when passing slices to functions."
    },

    {
        cat: "Slices & Maps", q: "What does `append` do when the slice capacity is exceeded?",
        opts: ["It copies the elements to a larger array", "Panics with index out of range", "It overwrites the elements from the start", "It returns an error that must be checked"], ans: 0,
        exp: "When `append` exceeds capacity, it allocates a new underlying array (typically 2x capacity for small slices, less for large ones), copies all existing elements, appends the new element(s), and returns a new slice header pointing to the new array."
    },

    {
        cat: "Slices & Maps", q: "What is the result of `a := []int{1,2,3}; b := a[1:2]; b[0] = 99`?",
        opts: ["Only b is modified", "A panic occurs", "Only a is modified", "Both a and b see the change (shared underlying array)"], ans: 3,
        exp: "Slice expressions share the underlying array. b[0] refers to the same memory as a[1]. After `b[0] = 99`, a becomes [1, 99, 3]. This sharing is a common source of bugs—be careful when modifying sub-slices."
    },

    {
        cat: "Slices & Maps", q: "How do you safely copy a slice to avoid sharing the underlying array?",
        opts: ["dst := src[0:len(src)]", "append([]T{}, src...)", "reflect.Copy(dst, src)", "dst = src[:]"], ans: 1,
        exp: "`append([]T{}, src...)` creates a new slice with its own underlying array containing all of src's elements. Alternatively, `dst := make([]T, len(src)); copy(dst, src)`. Both prevent the two slices from sharing memory."
    },

    {
        cat: "Slices & Maps", q: "What happens when you access a missing key in a map?",
        opts: ["You get the zero value", "The program panics at once", "The key is added to the map", "An error is returned"], ans: 0,
        exp: "Accessing a missing key returns the zero value for the value type (0 for int, \"\" for string, nil for pointers, etc.). Use the two-value form `v, ok := m[k]` to distinguish between a missing key and a key that maps to the zero value."
    },

    {
        cat: "Slices & Maps", q: "Why is iterating a map with `range` non-deterministic?",
        opts: ["Keys are sorted by their memory address", "The range statement has a bug", "Go mixes the order on purpose", "Maps are read by several goroutines"], ans: 2,
        exp: "Go intentionally randomizes map iteration order (via a random seed set at program start per map iteration). This prevents developers from accidentally relying on unspecified ordering. To iterate in order, collect keys, sort them, then iterate."
    },

    {
        cat: "Slices & Maps", q: "What is the correct way to delete a key from a map?",
        opts: ["unset(map[key])", "map.Remove(key)", "delete(map, key)", "map[key] = nil"], ans: 2,
        exp: "The built-in `delete(m, k)` removes key k from map m. It's a no-op if k doesn't exist—no panic. After deletion, accessing m[k] returns the zero value."
    },

    {
        cat: "Slices & Maps", q: "What is the risk of concurrent map reads and writes?",
        opts: ["The compiler refuses to build the program", "The map locks itself and gets slower", "Silent data corruption with no error", "The program can stop with a fatal error"], ans: 3,
        exp: "Concurrent unsynchronized map reads/writes are a data race. Since Go 1.6, the runtime detects concurrent map writes and throws a fatal error: `concurrent map read and map write`. Use `sync.RWMutex` or `sync.Map` for concurrent access."
    },

    {
        cat: "Slices & Maps", q: "What does `make(map[string]int, 100)` do?",
        opts: ["It reserves space for about 100 entries", "It creates a map with 100 empty entries", "It limits the map to at most 100 entries", "It creates 100 maps that share one memory"], ans: 0,
        exp: "The second argument to `make` for maps is a capacity hint. It pre-allocates internal hash table buckets to accommodate ~n entries, reducing allocations and rehashing. The map can still grow beyond n—it's a hint, not a limit."
    },

    {
        cat: "Slices & Maps", q: "What does `len(nil)` return for a nil slice or nil map?",
        opts: ["A panic", "0", "An error", "undefined"], ans: 1,
        exp: "`len(nil)` returns 0 for nil slices, nil maps, nil channels, and nil pointers. A nil slice and an empty slice (`[]T{}`) are both valid and `len` returns 0 for both. A nil map can be read from (returns zero values) but writing to it panics."
    },

    // ── STRUCTS & EMBEDDING ──
    {
        cat: "Structs & Embedding", q: "What is struct embedding in Go?",
        opts: ["A struct that is declared inside of a function", "Including one struct type as a named field in another", "A base class from which the struct inherits its fields", "A field without a name, whose methods move up"], ans: 3,
        exp: "Embedding includes a type without a field name. The embedded type's methods and fields are promoted to the outer struct, accessible as if they were defined on the outer type. It's Go's composition mechanism, not inheritance."
    },

    {
        cat: "Structs & Embedding", q: "What is the difference between embedding a type and declaring a named field of that type?",
        opts: ["With embedding, the outer type gets a copy of each value", "With embedding, the fields can no longer be changed", "With embedding, you can call its methods directly", "No difference—they are the same"], ans: 2,
        exp: "With embedding (`type Outer struct { Inner }`), Inner's methods are promoted: `outer.Method()` works. With a named field (`type Outer struct { inner Inner }`), you must write `outer.inner.Method()`. Embedding enables composition with method promotion."
    },

    {
        cat: "Structs & Embedding", q: "What happens when an outer struct and embedded struct both define a method with the same name?",
        opts: ["Both methods run, the embedded one first", "The method of the embedded struct is used", "The method of the outer struct is used", "Compile error"], ans: 2,
        exp: "The outer struct's method shadows the embedded type's method of the same name. To call the embedded method explicitly, use `outer.EmbeddedType.Method()`. This shadowing enables method 'overriding' in Go's composition model."
    },

    {
        cat: "Structs & Embedding", q: "What is a receiver in Go?",
        opts: ["A listener for network connections", "The value on which a method is called", "The variable that takes the result of a call", "The channel from which a function reads"], ans: 1,
        exp: "A method receiver is the type a method is defined on, specified between `func` and the method name: `func (t *Type) Method()`. The receiver `t` is like `this` in other languages. Methods with receivers are defined on types, not in functions."
    },

    {
        cat: "Structs & Embedding", q: "When should you use a pointer receiver vs a value receiver?",
        opts: ["For methods that change the value, or large structs", "Only for methods that are called by several goroutines", "For all methods, because a copy is never allowed", "Use pointer receivers only for concurrency"], ans: 0,
        exp: "Use pointer receivers when: (1) the method needs to modify the receiver, (2) the struct is large (avoid copying), or (3) consistency with other methods on the type. Value receivers are fine for small, immutable structs or when you want to guarantee no mutation."
    },

    {
        cat: "Structs & Embedding", q: "What is struct field alignment/padding?",
        opts: ["Unused bytes, so that fields are aligned for the CPU", "Bytes at the end that contain a checksum", "Unused fields, so that the struct can grow later", "Aligning structs to cache lines automatically"], ans: 0,
        exp: "CPUs access memory most efficiently when values are aligned to their size. Go adds padding bytes between struct fields to ensure alignment. Field order matters: a struct with `bool, int64, bool` is larger than `bool, bool, int64` due to padding."
    },

    {
        cat: "Structs & Embedding", q: "What does the `json:\"name,omitempty\"` struct tag do?",
        opts: ["It hides the field from both reading and writing", "Validates that the JSON value is not empty", "It names the field and requires a value for it", "It names the field and skips it when empty"], ans: 3,
        exp: "Struct tags provide metadata for encoding packages. `json:\"name,omitempty\"` tells `encoding/json` to use 'name' as the JSON key and to omit the field entirely if it has the zero value (0, \"\", nil, false, empty slice/map)."
    },

    {
        cat: "Structs & Embedding", q: "What is the `sync.Mutex` anti-pattern when embedding?",
        opts: ["Other packages can then call Lock and Unlock too", "sync.Mutex cannot be embedded", "The compiler can then not find the struct's methods", "The struct can then no longer be used in a map"], ans: 0,
        exp: "Embedding `sync.Mutex` in an exported struct exposes `Lock()` and `Unlock()` as public methods, allowing callers to accidentally misuse them. It's safer to use a named field `mu sync.Mutex` to keep it private and access it only within the package."
    },

    {
        cat: "Structs & Embedding", q: "What does `_ = (*T)(nil)` in code validate?",
        opts: ["That the type can be converted into a string", "That a pointer is not nil, each time the program runs", "Nothing—it's dead code", "That the type fits an interface, at compile time"], ans: 3,
        exp: "`var _ InterfaceName = (*ConcreteType)(nil)` is an idiomatic compile-time check that `*ConcreteType` implements `InterfaceName`. The blank identifier discards the value. If the interface isn't satisfied, it's a compile error—useful for catching interface drift."
    },

    // ── WORKER POOLS ──
    {
        cat: "Worker Pools", q: "What is the purpose of a worker pool pattern?",
        opts: ["To create a fixed number of goroutines that share a database connection", "Limiting how many jobs run at the same time", "Sharing one database connection between jobs", "Giving each of the jobs its own OS thread"], ans: 1,
        exp: "A worker pool bounds concurrency to a fixed N goroutines. Workers read from a shared input channel, process tasks, optionally write results to an output channel. This prevents spawning unbounded goroutines and controls resource usage (CPU, memory, file descriptors)."
    },

    {
        cat: "Worker Pools", q: "In a worker pool, how are workers typically started?",
        opts: ["A loop starts one goroutine for each single job in the list", "A call to workers.Start() from the standard library", "A loop starts N goroutines that read from one channel", "Using os.Fork()"], ans: 2,
        exp: "The idiomatic worker pool: create a buffered jobs channel, start N goroutines each doing `for job := range jobs { process(job) }`, send work to jobs, then close(jobs) when done. Closing the channel causes all workers to exit their range loops."
    },

    {
        cat: "Worker Pools", q: "How do you collect results from a worker pool?",
        opts: ["Workers print them, and main reads the output", "Workers send them to a results channel", "Workers return them from the go statement", "Using sync.Map to collect results"], ans: 1,
        exp: "Workers send to a shared results channel: `results <- result`. A separate goroutine or the main function reads from results. The channel is closed after all workers finish—typically coordinated with a WaitGroup that closes the channel when the counter reaches zero."
    },

    {
        cat: "Worker Pools", q: "What is the risk of not closing the jobs channel in a worker pool?",
        opts: ["The results channel will deadlock", "Workers panic when the last job is done", "Workers wait for ever for more jobs", "Workers get the zero value again and again"], ans: 2,
        exp: "Workers ranging over the jobs channel block when the channel is empty and drained—they only exit when the channel is closed. If you never close jobs, workers block forever: a goroutine leak. Always close(jobs) after all work is submitted."
    },

    {
        cat: "Worker Pools", q: "How do you gracefully shut down a worker pool with context cancellation?",
        opts: ["Close the jobs channel immediately", "Workers go on until the main function has returned", "Workers are stopped from outside with runtime.Goexit()", "Workers also listen to ctx.Done() and then return"], ans: 3,
        exp: "Workers use select: `select { case job, ok := <-jobs: if !ok { return }; process(job) case <-ctx.Done(): return }`. When context is cancelled, workers exit. Close(jobs) + context gives two independent shutdown mechanisms."
    },

    {
        cat: "Worker Pools", q: "What is errgroup (golang.org/x/sync/errgroup) useful for in worker patterns?",
        opts: ["Running tasks one by one until one of them fails", "Running tasks together and getting the first error", "Replacing sync.WaitGroup", "Collecting all errors of a program in one log file"], ans: 1,
        exp: "`errgroup.Group` runs multiple goroutines and waits for all to complete, returning the first non-nil error. With `errgroup.WithContext`, it cancels a shared context on first error. It's a higher-level alternative to WaitGroup+channel for concurrent tasks."
    },

    {
        cat: "Worker Pools", q: "What is a bounded semaphore pattern for limiting concurrency?",
        opts: ["A channel with N places: send before, receive after", "Using GOMAXPROCS=N", "A mutex that may be locked N times in a row", "A WaitGroup that is started with the counter N"], ans: 0,
        exp: "`sem := make(chan struct{}, N)`. Before spawning work: `sem <- struct{}{}` (blocks if N already running). After finishing: `<-sem`. This allows exactly N concurrent operations without maintaining a pool of worker goroutines."
    },

    {
        cat: "Worker Pools", q: "How do you handle panics in worker goroutines to prevent the whole program from crashing?",
        opts: ["With one recover() in the main function for all workers", "With a call to runtime.SetPanicHandler at the start", "With recover() in a deferred function of each worker", "Wrap jobs in a Mutex"], ans: 2,
        exp: "Panics in goroutines crash the program unless recovered within the same goroutine. Each worker should: `defer func() { if r := recover(); r != nil { results <- fmt.Errorf(\"panic: %v\", r) } }()`. This catches panics and converts them to errors."
    },

    {
        cat: "Worker Pools", q: "What is a pipeline pattern in Go?",
        opts: ["Goroutines that are linked in a circle", "A buffered channel used as a FIFO queue", "Stages that are connected by channels", "Functions that all change the same slice"], ans: 2,
        exp: "A pipeline chains goroutines via channels: `gen -> stage1 -> stage2 -> sink`. Each stage receives from an upstream channel, processes, and sends to a downstream channel. Cancellation and backpressure flow through the channel mechanism."
    },

    {
        cat: "Worker Pools", q: "What is fan-in (merge) in the context of Go concurrency patterns?",
        opts: ["Several channels are joined into one", "Reducing goroutine count", "One value is sent to several channels", "One channel is split over many workers"], ans: 0,
        exp: "Fan-in merges multiple channels into one. A goroutine per input channel forwards values to a single output channel. This aggregates results from multiple parallel sources (e.g., from a fan-out of workers) into a single stream."
    },

    // ── CONCURRENCY PATTERNS ──
    {
        cat: "Concurrency Patterns", q: "What is the 'or-done' channel pattern?",
        opts: ["Reading from whichever of two channels is faster", "Closing several channels with a single call", "A channel that returns errors as booleans", "Reading from a channel until it ends or is cancelled"], ans: 3,
        exp: "The or-done pattern wraps channel reads: `select { case v, ok := <-ch: if !ok { return }; doWork(v) case <-done: return }`. It prevents goroutines from blocking on a channel when a done/cancel signal fires."
    },

    {
        cat: "Concurrency Patterns", q: "What is the 'tee' channel pattern?",
        opts: ["Splitting reads across two goroutines", "One input channel is copied to two outputs", "One input channel is shared by two readers", "Two input channels are merged into one output"], ans: 1,
        exp: "Tee takes one input channel and returns two output channels that each receive every value from the input. It's like Unix's `tee` command: `out1, out2 := tee(in)`. Useful when two independent consumers need the same data stream."
    },

    {
        cat: "Concurrency Patterns", q: "What problem does the 'confinement' pattern solve?",
        opts: ["Only a few goroutines may exist, so less memory is needed", "Only one goroutine owns the data, so no lock is needed", "Only one package can see the data, so no test is needed", "Preventing context cancellation from leaking"], ans: 1,
        exp: "Confinement ensures a piece of data is only accessed by one goroutine at a time by design, not by locking. Ad-hoc confinement: by convention. Lexical confinement: by scoping (e.g., only goroutine A can reach variable x). Eliminates races without synchronization overhead."
    },

    {
        cat: "Concurrency Patterns", q: "What is the 'generator' pattern in Go?",
        opts: ["Using yield to produce values lazily", "A function that starts as many goroutines as asked", "A function that returns a channel and fills it", "A function that creates random numbers on demand"], ans: 2,
        exp: "A generator returns a channel and starts a goroutine that sends values into it: `func gen(n int) <-chan int { ch := make(chan int); go func() { for ...; ch<-v; close(ch) }(); return ch }`. Callers consume values lazily."
    },

    {
        cat: "Concurrency Patterns", q: "What is backpressure in concurrent systems?",
        opts: ["A slow producer makes the consumer wait", "Too many goroutines make the CPU slow", "A slow consumer makes the producer wait", "Network congestion in distributed systems"], ans: 2,
        exp: "Backpressure prevents a fast producer from overwhelming a slow consumer. In Go, a buffered channel naturally provides backpressure: when the buffer fills, sends block, slowing the producer. Unbounded goroutine spawning without backpressure causes resource exhaustion."
    },

    {
        cat: "Concurrency Patterns", q: "What is the 'heartbeat' goroutine pattern?",
        opts: ["A regular check of how much memory is used", "A pattern for retrying failed operations", "A regular pause that lets other goroutines run", "A regular signal that shows a goroutine is alive"], ans: 3,
        exp: "A heartbeat goroutine periodically sends on a heartbeat channel (or ticks) to prove it's alive and making progress. Consumers can time-out if no heartbeat arrives within a deadline—useful for detecting hung goroutines in tests."
    },

    {
        cat: "Concurrency Patterns", q: "What is the primary use of `time.After` in goroutine patterns?",
        opts: ["Measuring how long a call has taken", "A timeout inside of a select", "Scheduling goroutines at specific times", "Starting a goroutine at a fixed time of day"], ans: 1,
        exp: "`time.After(d)` returns a `<-chan time.Time` that receives the current time after duration d. In select: `case <-time.After(5*time.Second): return errTimeout`. Warning: it leaks a timer goroutine if the case isn't hit—use `time.NewTimer` for proper cleanup."
    },

    {
        cat: "Concurrency Patterns", q: "What is the 'bridge channel' pattern?",
        opts: ["A channel of channels is read like one channel", "A channel is shared between two worker pools", "A channel connects two programs over the network", "Bridging between different goroutine pools"], ans: 0,
        exp: "A bridge channel destructures a `<-chan <-chan T` (channel of channels) into a single `<-chan T`. It reads from each inner channel until it's closed or exhausted, then moves to the next, presenting all values in sequence as one stream."
    },

    {
        cat: "Concurrency Patterns", q: "What was the problem with <code>time.After</code> in a loop?",
        opts: ["Before Go 1.23, each timer stayed until it had fired", "Each timer blocks the loop until it has fired", "Each timer fires two times when the loop is fast", "time.After panics under high concurrency"], ans: 0,
        exp: "Each time.After(d) creates a new timer. Before Go 1.23, a timer stayed in memory until it had fired, so a busy loop with a long timeout collected many of them. Since Go 1.23, unused timers are freed by the garbage collector. A single time.NewTimer with Reset still creates less garbage."
    },

    {
        cat: "Concurrency Patterns", q: "What is the 'replicated requests' pattern?",
        opts: ["Distributing a request across multiple goroutines", "Asking one server again and again until it answers", "Splitting one request over several goroutines", "Asking several servers and taking the first answer"], ans: 3,
        exp: "Replicated requests sends the same request to N handlers/servers simultaneously and uses the first response received. The other requests are cancelled via context. This reduces tail latency at the cost of extra load—useful when p99 latency matters."
    },

    // ── SCHEDULER & RUNTIME ──
    {
        cat: "Scheduler & Runtime", q: "What does the Go scheduler's GMP model stand for?",
        opts: ["Goroutine, memory, pointer", "Goroutine, machine, processor", "Global, mutex, process", "Goroutine, Mutex, Parallelism"], ans: 1,
        exp: "GMP: G = Goroutine (unit of work), M = Machine (OS thread), P = Processor (logical, holds a run queue). Each P can be assigned to one M. Goroutines from P's local run queue are scheduled onto M. There are GOMAXPROCS Ps."
    },

    {
        cat: "Scheduler & Runtime", q: "What happens when an M blocks on a syscall?",
        opts: ["The P waits with it, so its other goroutines stop as well", "The goroutine is stopped and later started again", "The P moves on to another M, so other goroutines run", "GOMAXPROCS increases automatically"], ans: 2,
        exp: "When an M blocks on a syscall, its P is 'handoff'—detached and reassigned to another idle M (or a new M is created). This prevents blocking syscalls from stalling other goroutines. When the syscall returns, the original M tries to reacquire a P."
    },

    {
        cat: "Scheduler & Runtime", q: "What is the 'work stealing' mechanism in Go's scheduler?",
        opts: ["A busy P takes over the thread of the GC", "An idle P takes memory from another P", "The OS stealing CPU time from goroutines", "An idle P takes goroutines from another P"], ans: 3,
        exp: "When a P's local run queue is empty, it randomly steals half the goroutines from another P's run queue. This load-balances goroutines across processors without a centralized scheduler, improving throughput on multi-core systems."
    },

    {
        cat: "Scheduler & Runtime", q: "What is a 'spinning' M in Go's scheduler?",
        opts: ["A thread that looks for work instead of sleeping", "An M executing a spin lock", "A thread that waits for the network without any CPU", "A thread that runs a loop which never ends"], ans: 0,
        exp: "A spinning M is an OS thread looking for work (goroutines to run) without blocking. Go keeps at most one spinning M per P to reduce wake-up latency when new goroutines become runnable. Spinning costs CPU but reduces scheduling delay."
    },

    {
        cat: "Scheduler & Runtime", q: "What does `runtime.LockOSThread()` do?",
        opts: ["It ties the goroutine to its current thread", "It gives the goroutine a higher priority", "It stops the runtime from creating new threads", "Locks the current goroutine's stack"], ans: 0,
        exp: "`runtime.LockOSThread()` locks the calling goroutine to its current OS thread. Used when calling C code that uses thread-local storage, or OS APIs that must be called from the same thread (e.g., some graphics APIs). `UnlockOSThread()` reverses it."
    },

    {
        cat: "Scheduler & Runtime", q: "What is `GOMAXPROCS` set to by default in modern Go?",
        opts: ["1", "The number of logical CPU cores", "4", "The number of physical CPU cores"], ans: 1,
        exp: "Since Go 1.5, `GOMAXPROCS` defaults to the number of logical CPU cores (as reported by `runtime.NumCPU()`). This allows true parallelism. Setting it to 1 makes goroutines run in an interleaved, cooperative fashion."
    },

    {
        cat: "Scheduler & Runtime", q: "What does `go tool trace` analyze?",
        opts: ["The lines of code that no test has reached", "Memory allocation patterns", "Scheduling, GC and blocking over time", "The packets that are sent over the network"], ans: 2,
        exp: "`go tool trace` analyzes trace files created by `runtime/trace`. It visualizes goroutine lifetimes, scheduler events, GC phases, and blocking on channels/syscalls over time. Provides much more detail than pprof for understanding concurrent behavior."
    },

    {
        cat: "Scheduler & Runtime", q: "What does `runtime.NumGoroutine()` return?",
        opts: ["How many goroutines were started so far", "How many goroutines may run in parallel", "The number of OS threads", "How many goroutines exist right now"], ans: 3,
        exp: "`runtime.NumGoroutine()` returns the number of goroutines currently existing (runnable, blocked, or in a syscall). Useful for detecting goroutine leaks in tests by comparing counts before and after operations."
    },

    {
        cat: "Scheduler & Runtime", q: "What is the 'netpoller' in Go's runtime?",
        opts: ["A cache for the addresses that DNS has returned", "A channel-based network abstraction", "Goroutines wait for the network without blocking threads", "Goroutines share one thread that reads all of the packets"], ans: 2,
        exp: "The netpoller integrates Go with OS async I/O facilities (epoll on Linux, kqueue on macOS, IOCP on Windows). When a goroutine blocks on network I/O, it parks without blocking an OS thread. The netpoller wakes the goroutine when I/O is ready."
    },

    {
        cat: "Scheduler & Runtime", q: "What event triggers Go's asynchronous preemption (Go 1.14+)?",
        opts: ["A call to a function, and nothing else", "Memory allocation events", "A signal that the runtime sends to a thread", "A timer that the goroutine has to check itself"], ans: 2,
        exp: "Since Go 1.14, a background `sysmon` goroutine sends SIGURG signals to OS threads running goroutines that have been running too long. A signal handler injects a preemption request at the next safe point, enabling preemption even in tight loops without function calls."
    },

    // ── TESTING ──
    {
        cat: "Testing", q: "What function marks a test as failed without stopping it immediately?",
        opts: ["t.Skip()", "t.Fatal()", "t.Fail()", "t.Error()"], ans: 3,
        exp: "`t.Error()` and `t.Errorf()` mark the test as failed and log a message but continue execution. `t.Fatal()` and `t.Fatalf()` mark as failed and stop the test immediately. Use Fatal when subsequent code depends on the failed assertion."
    },

    {
        cat: "Testing", q: "What does `testing.T.Parallel()` do?",
        opts: ["The test may run together with other parallel tests", "Runs subtests in parallel automatically", "The test runs its own steps on several processors", "The test runs many times, to find rare errors"], ans: 0,
        exp: "`t.Parallel()` allows the test to run concurrently with other tests marked Parallel. The test pauses at `Parallel()`, waits for non-parallel tests in its parent to finish, then runs concurrently. Speeds up test suites significantly."
    },

    {
        cat: "Testing", q: "How do you run only tests matching a specific pattern?",
        opts: ["go test -match Pattern", "go test -run=Pattern", "go test -filter=Pattern", "go test Pattern"], ans: 1,
        exp: "`go test -run=Pattern` runs only tests, benchmarks, and examples whose names match the regular expression Pattern. For subtests: `-run=TestFoo/subtest`. The pattern is a regex, so `-run=.` runs all tests."
    },

    {
        cat: "Testing", q: "What is table-driven testing?",
        opts: ["Cases in a spreadsheet, checked by hand", "Cases in a slice, run by one loop", "Cases in a database, loaded before each run", "Using HTML tables to document tests"], ans: 1,
        exp: "Table-driven tests define multiple test cases as a slice/map of structs (input + expected output), then range over them running `t.Run(tc.name, func(t *testing.T) { ... })` for each. This is the dominant Go testing pattern—DRY, readable, and subtestable."
    },

    {
        cat: "Testing", q: "What does the `-race` flag do when running tests?",
        opts: ["It finds data races while the tests run", "It runs all tests at the same time, to save time", "It compares the speed of two versions of the code", "Enables benchmark racing mode"], ans: 0,
        exp: "`go test -race` enables the built-in race detector, which instruments memory accesses and reports data races at runtime. It has ~5-10x runtime overhead but is essential for catching race conditions in concurrent code."
    },

    {
        cat: "Testing", q: "How do you write a benchmark in Go?",
        opts: ["func TestBench(b *testing.B) { ... }", "func bench() testing.Result { ... }", "func Benchmark_Xxx(b *testing.B) { ... }", "func BenchmarkX(b *testing.B) with a loop"], ans: 3,
        exp: "Benchmarks have signature `func BenchmarkXxx(b *testing.B)` and loop `b.N` times. The framework adjusts N to get a stable measurement. Run with `go test -bench=. -benchmem` to include allocation stats."
    },

    {
        cat: "Testing", q: "What does `t.Cleanup(fn)` do?",
        opts: ["Removes temporary directories", "It runs fn when the test and its subtests are done", "It sets all global variables back to their old values", "It deletes all files that the test has created"], ans: 1,
        exp: "`t.Cleanup(fn)` registers a cleanup function to run when the test function and all its subtests end, regardless of outcome. Unlike defer (which runs at function return), Cleanup runs after subtests finish too. Useful in helper functions."
    },

    {
        cat: "Testing", q: "What is `testify` commonly used for?",
        opts: ["Generating test data", "Random inputs that try to break a function", "Shorter checks with assert, and mocks", "Measuring how fast an HTTP server is"], ans: 2,
        exp: "`github.com/stretchr/testify` provides `assert` (non-fatal) and `require` (fatal) packages with expressive assertion helpers (`assert.Equal`, `assert.NoError`, etc.) and `mock` for interface mocking. It's the most popular Go testing library."
    },

    {
        cat: "Testing", q: "What does `go test -coverprofile=coverage.out` produce?",
        opts: ["A binary coverage file", "A list of all tests with their running time", "A profile that shows where memory is used", "A profile that shows which lines were tested"], ans: 3,
        exp: "`-coverprofile=coverage.out` writes a coverage profile to the file. `go tool cover -html=coverage.out` opens an HTML view showing which lines are covered. `-cover` alone prints a percentage. Coverage helps identify untested code paths."
    },

    {
        cat: "Testing", q: "What is fuzz testing in Go (added in 1.18)?",
        opts: ["Trying the same input on many goroutines", "Trying the program on a bad network", "Trying many changed inputs to find a crash", "Testing with random but controlled data"], ans: 2,
        exp: "Fuzz testing (Go 1.18+) automatically generates and mutates inputs to find crashes, panics, and failing assertions. Write `func FuzzXxx(f *testing.F)` with seed corpus entries (`f.Add(...)`). Run with `go test -fuzz=FuzzXxx`. Corpus failures are saved to testdata/."
    },

    // ── HTTP & NET ──
    {
        cat: "HTTP & net", q: "What does `http.ListenAndServe` block on?",
        opts: ["Until the context is cancelled", "Until the server fails or is closed", "Until the first request was answered", "Until all routes have been registered"], ans: 1,
        exp: "`http.ListenAndServe(addr, handler)` listens on the TCP address and serves incoming connections forever, only returning on error. It blocks the calling goroutine. Production servers handle shutdown gracefully with `http.Server` and its `Shutdown()` method."
    },

    {
        cat: "HTTP & net", q: "How do you implement graceful shutdown of an HTTP server?",
        opts: ["Close the listener socket directly", "With os.Exit, which closes all connections by itself", "With a signal that is sent to each of the goroutines", "With server.Shutdown, which lets open requests finish"], ans: 3,
        exp: "`server.Shutdown(ctx)` gracefully shuts down the server: stops accepting new connections, then waits for active handlers to complete (or ctx to expire). Pair with signal handling (SIGTERM) and a timeout context for production readiness."
    },

    {
        cat: "HTTP & net", q: "What does `http.DefaultServeMux` do?",
        opts: ["It holds the routes added with http.HandleFunc", "It sends requests on to other servers in turn", "A reverse proxy mux", "It turns plain HTTP into HTTPS by default"], ans: 0,
        exp: "`http.DefaultServeMux` is a package-level `*ServeMux` used when you call `http.Handle`, `http.HandleFunc`, or `http.ListenAndServe(addr, nil)`. For production, prefer an explicit `mux := http.NewServeMux()` to avoid polluting the default mux (which third-party packages may also register on)."
    },

    {
        cat: "HTTP & net", q: "What is the purpose of `http.RoundTripper`?",
        opts: ["Changing how a request is sent, such as with retries", "Spreading requests over several servers in turn", "A round-robin DNS resolver", "Measuring the time to a server and back"], ans: 0,
        exp: "`http.RoundTripper` is an interface with one method: `RoundTrip(*Request) (*Response, error)`. You implement it to intercept or modify HTTP requests/responses. Common uses: adding auth headers, logging, retry logic, circuit breakers, tracing."
    },

    {
        cat: "HTTP & net", q: "Why should you always close `http.Response.Body`?",
        opts: ["So the server knows that the answer was read", "So the connection can be used again", "So the garbage collector can start its work", "Response.Body auto-closes after 60 seconds"], ans: 1,
        exp: "`resp.Body` wraps the underlying TCP connection. Not closing it prevents the connection from being returned to the transport's connection pool, causing connection leaks. Always: `defer resp.Body.Close()` after checking the error from `http.Get/Do`."
    },

    {
        cat: "HTTP & net", q: "What is `http.Transport` responsible for?",
        opts: ["Connections, TLS and keeping connections open", "Writing HTTP responses", "Reading and writing the headers of a request", "Choosing which handler gets a request"], ans: 0,
        exp: "`http.Transport` implements `RoundTripper` and manages connection pooling, TLS, keep-alives, and HTTP/2. `http.DefaultTransport` is the default used by `http.DefaultClient`. Customize it to control timeouts, max idle connections, and TLS configuration."
    },

    {
        cat: "HTTP & net", q: "What does setting `http.Client.Timeout` affect?",
        opts: ["Only the time until the first byte arrives", "Only the time until a connection is open", "The whole request, with reading the body", "Only the response read timeout"], ans: 2,
        exp: "`http.Client.Timeout` sets the end-to-end timeout for the entire HTTP exchange: dial + TLS + send request + wait for response headers + read response body. After timeout, the request is cancelled. Use `http.Transport` timeouts for more granular control."
    },

    {
        cat: "HTTP & net", q: "What Go package enables writing HTTP middleware?",
        opts: ["gorilla/middleware", "encoding/http", "net/middleware", "net/http"], ans: 3,
        exp: "Middleware in Go is a function that takes an `http.Handler` and returns an `http.Handler`: `func Logging(next http.Handler) http.Handler { return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { log(...); next.ServeHTTP(w, r) }) }`. No special package needed."
    },

    {
        cat: "HTTP & net", q: "What is `context.WithTimeout` typically used for in HTTP handlers?",
        opts: ["Measuring how long the handler has taken", "Setting a timeout for the HTTP response", "Giving the user more time to fill in a form", "Giving calls to other systems a time limit"], ans: 3,
        exp: "In handlers, derive a child context with a deadline for downstream calls: `ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second); defer cancel()`. Pass ctx to DB queries, gRPC calls, etc. If downstream is slow, the context expires and calls return an error."
    },

    {
        cat: "HTTP & net", q: "What does `net.Conn` represent?",
        opts: ["A database connection from a pool", "A request with its headers and its body", "A network connection, whatever its type", "A TLS certificate"], ans: 2,
        exp: "`net.Conn` is an interface representing a generic network connection with `Read(b []byte)`, `Write(b []byte)`, `Close()`, deadline-setting methods, and address info. `net.TCPConn`, `net.UDPConn`, and TLS connections all implement `net.Conn`."
    },

    // ── REFLECTION ──
    {
        cat: "Reflection", q: "What package provides reflection in Go?",
        opts: ["reflect", "unsafe", "runtime", "encoding"], ans: 0,
        exp: "The `reflect` package provides Go's reflection capabilities: inspecting types at runtime, reading/writing fields, calling methods dynamically, and creating types/values programmatically. It's used by encoding/json, ORM libraries, and dependency injection frameworks."
    },

    {
        cat: "Reflection", q: "What is the difference between `reflect.TypeOf` and `reflect.ValueOf`?",
        opts: ["One is for structs, the other is for interfaces", "One gives the type, the other gives the value", "TypeOf returns a string; ValueOf returns an int", "One gives the value, the other gives the type"], ans: 1,
        exp: "`reflect.TypeOf(x)` returns a `reflect.Type` describing x's type (name, kind, methods, fields). `reflect.ValueOf(x)` returns a `reflect.Value` holding x's actual value, allowing you to read or (if addressable) modify it."
    },

    {
        cat: "Reflection", q: "What does `reflect.Value.Elem()` do?",
        opts: ["It returns the first element of a slice or an array", "It returns the field of a struct with a given name", "Iterates over a map", "It follows a pointer or an interface to its value"], ans: 3,
        exp: "`v.Elem()` dereferences a pointer: if v holds a *T, Elem() returns the T value it points to. For interfaces, Elem() returns the concrete value stored in the interface. Panics if v's Kind is not Ptr or Interface."
    },

    {
        cat: "Reflection", q: "What is a reflect.Kind?",
        opts: ["The full name of a type with its package", "The interface a type implements", "The number of bytes that a type needs", "The basic category, such as Struct or Slice"], ans: 3,
        exp: "`reflect.Kind` is an enum categorizing a type's basic structure: `reflect.Struct`, `reflect.Ptr`, `reflect.Slice`, `reflect.Map`, `reflect.Int`, `reflect.Interface`, etc. Unlike Type (which is specific), Kind is the category. `type Celsius float64` has Kind Float64."
    },

    {
        cat: "Reflection", q: "Can you modify a struct field via reflection?",
        opts: ["Only for public packages", "No, as reflection can only read values", "Yes, through a pointer and if it is exported", "Yes, always, since reflection ignores all rules"], ans: 2,
        exp: "To set a field via reflection: pass a pointer to reflect.ValueOf, call Elem() to dereference, get the field with FieldByName, and call Set(). The field must be exported (uppercase). Setting unexported fields panics. This is how json.Unmarshal works."
    },

    {
        cat: "Reflection", q: "What is the performance implication of heavy reflection use?",
        opts: ["It is as fast as normal code once compiled", "It is slow only the first time it is used", "It is much slower than normal code", "Reflection is slower only for generics"], ans: 2,
        exp: "Reflection involves interface boxing, runtime type lookups, bounds checking, and indirect method dispatch—typically 5-50x slower than direct Go code. It also defeats compiler optimizations. Use reflection for framework/library code; avoid it in hot paths."
    },

    {
        cat: "Reflection", q: "What does `reflect.DeepEqual` do?",
        opts: ["Checks pointer equality", "It compares two values with all that is inside them", "It compares only the addresses of the two values", "It compares only the fields that are exported"], ans: 1,
        exp: "`reflect.DeepEqual(x, y)` recursively compares two values: same type, same struct fields (including unexported), same map contents, same slice elements. Useful in tests but slower than `==`. Note: nil slice and empty slice are NOT DeepEqual."
    },

    {
        cat: "Reflection", q: "What is a common use of struct tags that requires reflection?",
        opts: ["Turning structs into JSON and back", "Marking fields as concurrent-safe", "Telling the GC which fields to keep", "Setting the order of fields in memory"], ans: 0,
        exp: "Struct tags are string literals in backticks after a field declaration. Reflection reads them via `field.Tag.Get(\"json\")` etc. The `encoding/json` package uses `json:\"name,omitempty\"` tags to control marshaling. ORMs use `db:\"column_name\"` for SQL mapping."
    },

    {
        cat: "Reflection", q: "What does `reflect.MakeSlice`, `reflect.MakeMap`, and `reflect.MakeChan` enable?",
        opts: ["Creating values whose type is known only at runtime", "Creating values that the garbage collector ignores", "Creating new names for types that exist already", "Allocating memory without GC"], ans: 0,
        exp: "These functions create composite types whose element type is determined at runtime. For example, a generic deserialization function can create a `[]T` where T is determined by a `reflect.Type` parameter passed at runtime."
    },

    // ── BUILD & TOOLING ──
    {
        cat: "Build & Tooling", q: "What does `go build -ldflags \"-X main.version=1.0\"` do?",
        opts: ["It writes the version into the file go.mod", "It sets a string variable during the build", "It checks whether a version of a library fits", "Compresses the binary"], ans: 1,
        exp: "`-X importpath.name=value` sets the value of a string variable in the program at link time. This is the standard way to embed version strings, build timestamps, and git commit hashes into Go binaries without a separate config file."
    },

    {
        cat: "Build & Tooling", q: "What is a build constraint (build tag)?",
        opts: ["A runtime check for supported platforms", "A rule that stops packages from importing each other", "A line that says which Go version runs the program", "A line that says when a file is part of the build"], ans: 3,
        exp: "Build constraints (via `//go:build` comment or filename suffixes like `_linux.go`) control which files are compiled. Example: `//go:build linux && amd64` includes the file only on Linux AMD64. `-tags` flag passes custom tags."
    },

    {
        cat: "Build & Tooling", q: "What does `go generate` do?",
        opts: ["It runs the commands named in special comments", "It creates the documentation as a website", "It writes the missing tests for all functions", "Generates Go code from templates"], ans: 0,
        exp: "`go generate` scans source files for `//go:generate command args` comments and runs the specified commands. Common uses: running `stringer` for enum strings, `mockgen` for mocks, `protoc` for protobuf, or `sqlc` for SQL code generation."
    },

    {
        cat: "Build & Tooling", q: "What is `go vet` used for?",
        opts: ["Managing dependencies", "Finding packages that have a newer version", "Finding suspicious code, such as wrong formats", "Formatting the code in the standard way"], ans: 2,
        exp: "`go vet` runs a suite of static analyses on Go source code to catch common mistakes: mismatched format verbs, struct tags errors, incorrect use of sync primitives, shadowed errors, etc. It's run automatically by `go test` and CI pipelines."
    },

    {
        cat: "Build & Tooling", q: "What does `//go:embed` do?",
        opts: ["It tells the compiler to inline a function", "It puts files into the finished program", "It puts C code between the lines of Go", "Marks a function for inlining"], ans: 1,
        exp: "`//go:embed` (Go 1.16+) embeds files or directories into the binary. `//go:embed templates/*` with `var f embed.FS` embeds all template files. Access via `f.ReadFile(\"templates/index.html\")`. No external file needed at runtime."
    },

    {
        cat: "Build & Tooling", q: "What is `pprof` used for?",
        opts: ["Seeing where CPU time and memory go", "Protocol buffer profiling", "Seeing how large the network packets are", "Seeing which lines the tests have reached"], ans: 0,
        exp: "`pprof` profiles Go programs: CPU profiles (where time is spent), heap profiles (memory allocations), goroutine profiles (all goroutine stacks), and mutex/block profiles (contention). Enable with `net/http/pprof` for HTTP endpoint or `runtime/pprof` for files."
    },

    {
        cat: "Build & Tooling", q: "What is `golangci-lint`?",
        opts: ["A tool that formats the code when it is saved", "A tool that runs many linters together", "A dependency security scanner", "A tool that is part of each Go installation"], ans: 1,
        exp: "`golangci-lint` runs dozens of Go linters simultaneously (staticcheck, errcheck, govet, ineffassign, etc.) much faster than running them individually, sharing parse results. Configured via `.golangci.yml`. The de facto standard linter aggregator in Go projects."
    },

    {
        cat: "Build & Tooling", q: "What does `go tool compile -S` produce?",
        opts: ["A static analysis report", "The list of all names in a binary", "The assembly code of a file", "The source code in standard format"], ans: 2,
        exp: "`go tool compile -S file.go` (or `go build -gcflags='-S'`) outputs the assembly generated for the Go source. Useful for understanding what the compiler produces, checking inlining, and understanding low-level performance characteristics."
    },

    {
        cat: "Build & Tooling", q: "What does `GOOS=linux GOARCH=arm64 go build` do?",
        opts: ["It starts the program in a Linux container", "Sets the maximum OS and architecture", "It checks whether the computer runs Linux on ARM", "It builds a program for Linux on ARM"], ans: 3,
        exp: "Go supports easy cross-compilation via environment variables. `GOOS` sets the target OS (linux, darwin, windows), `GOARCH` sets the architecture (amd64, arm64, 386). No external toolchain needed for pure Go code—CGO requires a cross-compiler."
    },

    // ── MODULES ──
    {
        cat: "Modules", q: "What file is the root of a Go module?",
        opts: ["go.mod", "GOPATH/src", "package.json", "go.sum"], ans: 0,
        exp: "`go.mod` defines a module's name (`module` directive), minimum Go version (`go` directive), and direct dependencies with versions (`require` blocks). It's the root of the module's dependency graph and must exist at the root of the module directory."
    },

    {
        cat: "Modules", q: "What does `go.sum` contain?",
        opts: ["A list of all files in the module", "The newest version of each of the modules", "The names of the people who wrote the modules", "Checksums of the modules"], ans: 3,
        exp: "`go.sum` contains cryptographic hashes (SHA-256) of the content of specific module versions. It ensures that future downloads of the same version produce identical content, preventing supply chain attacks. Never manually edit go.sum."
    },

    {
        cat: "Modules", q: "What does `go mod tidy` do?",
        opts: ["It adds missing modules and removes unused ones", "It sorts the lines of go.mod by their name", "Upgrades all dependencies", "It updates all modules to their newest version"], ans: 0,
        exp: "`go mod tidy` adds any missing module requirements needed to build the current module's packages and removes requirements for unused packages. It also updates go.sum. Run before committing code to keep go.mod clean."
    },

    {
        cat: "Modules", q: "What is semantic versioning (semver) in Go modules?",
        opts: ["Versions that only the standard library may use", "Versions in which a new major number means a break", "A way to version struct fields", "Versions that are counted by the day of the release"], ans: 1,
        exp: "Go modules use semver. For v2+, the major version must be included in the module path (e.g., `github.com/pkg/v2`) because different major versions are considered different modules. v0 and v1 are interchangeable in paths."
    },

    {
        cat: "Modules", q: "What is a 'replace' directive in go.mod used for?",
        opts: ["Aliasing import paths", "Changing a function while the program runs", "Using a local copy or a fork of a module", "Giving a package another name in the code"], ans: 2,
        exp: "`replace github.com/foo/bar => ./local/bar` redirects imports of a module to a local directory or different version. Used for developing two modules simultaneously, testing patches before upstreaming, or working around bugs in dependencies."
    },

    {
        cat: "Modules", q: "What is GOPATH mode vs modules mode?",
        opts: ["Programs that find the PATH, or programs that do not", "Code that is downloaded, or code that is written by you", "Memory allocation strategies", "Code in one fixed folder, or a go.mod in any folder"], ans: 3,
        exp: "Before modules (Go 1.11), all code had to be in `$GOPATH/src` and dependencies were unversioned. Modules mode (enabled by go.mod) allows code anywhere and provides versioned, reproducible dependency management. GOPATH mode is effectively deprecated."
    },

    {
        cat: "Modules", q: "What does `go mod vendor` do?",
        opts: ["Creates a monorepo layout", "It copies all dependencies into the project", "It deletes the cache with all dependencies", "It uploads all dependencies to a server"], ans: 1,
        exp: "`go mod vendor` copies all module dependencies into a `vendor/` directory. Builds with `-mod=vendor` use this local copy instead of the module cache. Useful for hermetic builds, air-gapped environments, or Go version compatibility."
    },

    {
        cat: "Modules", q: "What is the module proxy (GOPROXY)?",
        opts: ["A tool that shows HTTP requests during tests", "A local development proxy for HTTP", "A server that stores and delivers modules", "A server that spreads requests over Go programs"], ans: 2,
        exp: "`GOPROXY` specifies one or more module proxies. The default is `https://proxy.golang.org,direct`—first tries the public Google proxy (which caches modules), then falls back to direct VCS. Enterprises set private proxies via Artifactory, Athens, etc."
    },

    {
        cat: "Modules", q: "What is a 'retract' directive in go.mod?",
        opts: ["Removing a function from the public API", "Removing a file from the module", "Taking back the last change to go.mod", "Telling others not to use certain versions"], ans: 3,
        exp: "`retract` (Go 1.16+) in go.mod marks versions that authors want users to avoid (bugs, security issues, accidental publishes). `go list` and tooling warn when using retracted versions. Add a comment explaining why: `retract v1.0.0 // accidental publish`."
    },

    // ── PANIC & RECOVER ──
    {
        cat: "Panic & Recover", q: "What is a panic in Go?",
        opts: ["It returns an error that the caller has to check", "A signal to the OS", "It runs deferred functions, then ends the program", "It ends the program at once, without any deferred function"], ans: 2,
        exp: "A panic begins unwinding the goroutine's stack, executing deferred functions as it goes. If not recovered, it prints a stack trace and terminates the program. Panics are for unrecoverable programmer errors, not normal error handling."
    },

    {
        cat: "Panic & Recover", q: "Where must `recover()` be called to catch a panic?",
        opts: ["Anywhere in the call stack", "In a second goroutine that watches the first", "In any function that is called after the panic", "In a deferred function of the same goroutine"], ans: 3,
        exp: "`recover()` only has effect when called directly within a deferred function. It stops the panicking sequence and returns the value passed to panic(). Calling it outside a deferred function (or in a deferred function called by a deferred function) returns nil."
    },

    {
        cat: "Panic & Recover", q: "What value does `recover()` return if no panic is occurring?",
        opts: ["An empty string", "0", "nil", "false"], ans: 2,
        exp: "`recover()` returns nil when there is no panic in progress. It only returns a non-nil value when called from a deferred function during a panic. Always check `if r := recover(); r != nil` before acting on the recovered value."
    },

    {
        cat: "Panic & Recover", q: "Can you recover from a panic in a different goroutine?",
        opts: ["No, each goroutine must do it itself", "Yes, using runtime.SetPanicHandler", "Yes, if both goroutines share a channel", "Yes, if it is done in the main function"], ans: 0,
        exp: "Panics are goroutine-local. A panic in goroutine G1 cannot be recovered in G2. If G1 panics without recovery, it terminates the entire program regardless of other goroutines. Each goroutine must have its own recovery mechanism."
    },

    {
        cat: "Panic & Recover", q: "What is the idiomatic way to convert a panic back to an error?",
        opts: ["A deferred function that sets the named error result", "Using runtime.Stack to capture the panic", "A second goroutine that waits for the panic to happen", "A call to panic.ToError() in the calling function"], ans: 0,
        exp: "Use named return values with a deferred recover: `func safe() (err error) { defer func() { if r := recover(); r != nil { err = fmt.Errorf(\"panic: %v\", r) } }(); /* risky code */ }`. This pattern is used in parsers, template engines, and frameworks."
    },

    {
        cat: "Panic & Recover", q: "Which built-in operations can cause a panic?",
        opts: ["Array accesses only", "A nil pointer, a bad index, or a closed channel", "Only a call to panic() that you wrote yourself", "Only a lack of memory on the whole computer"], ans: 1,
        exp: "Go panics can be triggered by: explicit `panic(v)`, nil pointer dereference, out-of-bounds index, failed type assertion (`v := i.(T)`), integer division by zero, send on closed channel, and stack overflow. Not all runtime errors are panics—some are fatal (concurrent map writes)."
    },

    {
        cat: "Panic & Recover", q: "What is the convention for when to use panic vs returning an error?",
        opts: ["Errors for bugs, panic for things that can happen", "Panic for bugs, errors for things that can happen", "Use panic only in init functions", "Panic in all cases, as it is faster than an error"], ans: 1,
        exp: "The Go convention: return errors for expected failures (file not found, network error, invalid input). Panic for programmer bugs (index out of range, nil pointer in logic that should never be nil). Libraries should avoid panicking for user errors—return errors instead."
    },

    {
        cat: "Panic & Recover", q: "What happens to deferred functions when a goroutine panics?",
        opts: ["They run, but only the last one of them", "They are skipped until recover() is called", "Only the most recently deferred function runs", "They run, the last one first"], ans: 3,
        exp: "During a panic, deferred functions execute in LIFO (last in, first out) order as the stack unwinds through each stack frame. This is why `defer mu.Unlock()` and `defer f.Close()` correctly run even during panics—cleanup is guaranteed."
    },

    {
        cat: "Panic & Recover", q: "What is `runtime.Stack(buf, all)` used for in panic handling?",
        opts: ["Writing the stack trace into the log", "Setting a limit for the size of the stack", "Profiling stack allocations", "Finding out how large the stack may become"], ans: 0,
        exp: "`runtime.Stack(buf []byte, all bool)` fills buf with the formatted stack trace of the current goroutine (all=false) or all goroutines (all=true). In a recover handler: `buf := make([]byte, 4096); n := runtime.Stack(buf, false); log.Printf(\"panic: %s\", buf[:n])`."
    },

    // ── GO INTERNALS ──
    {
        cat: "Go Internals", q: "What is an 'itab' in Go's interface implementation?",
        opts: ["A table with the keys of a map and their hashes", "An iterator for hash tables", "A table with a type's methods for an interface", "A table with the goroutines that are waiting to run"], ans: 2,
        exp: "An itab (interface table) is a struct caching: a pointer to the concrete type info, a pointer to the interface type info, and an array of function pointers for the interface's methods as implemented by the concrete type. Interface calls dispatch through the itab."
    },

    {
        cat: "Go Internals", q: "What is the internal representation of a Go map?",
        opts: ["A sorted array of key-value pairs", "A hash table, as Swiss Tables since Go 1.24", "A balanced tree in which the keys are sorted", "A linked list that is searched from the start"], ans: 1,
        exp: "Since Go 1.24, maps are based on Swiss Tables: groups of 8 slots with a control byte for each slot, so that many keys are checked at once. Before that, maps used buckets with 8 pairs and overflow buckets. In both cases the order of the keys is not defined."
    },

    {
        cat: "Go Internals", q: "What is a 'defer frame' overhead?",
        opts: ["The time to garbage collect deferred functions", "A longer time for compiling each function", "An extra goroutine for each deferred call", "A small record for each deferred call"], ans: 3,
        exp: "Before Go 1.14, each defer allocated a defer record on the heap, adding ~50ns overhead. Go 1.14 introduced 'open-coded defers': for simple cases, defer calls are inlined by the compiler with no allocation. Only complex cases (loops, etc.) still use heap allocation."
    },

    {
        cat: "Go Internals", q: "What is a 'fat pointer' in Go?",
        opts: ["A pointer that is stored inside of a map", "A pointer that points to a very large struct in memory", "A pointer that carries extra words, such as a length", "A pointer with GC metadata"], ans: 2,
        exp: "A normal pointer is one word. An interface value has two words: the type and a pointer to the data. A slice has three: pointer, length and capacity. The extra words are needed for calling methods and for checking bounds."
    },

    {
        cat: "Go Internals", q: "What is the purpose of the `//go:noescape` compiler directive?",
        opts: ["It says that the arguments stay off the heap", "It says that the function never causes a panic", "Prevents the function from returning errors", "It says that the GC must not run in the function"], ans: 0,
        exp: "`//go:noescape` tells the escape analyzer that none of the function's pointer parameters escape to the heap. It's used for low-level functions (often implemented in assembly) where the analyzer can't inspect the body. Improves escape analysis for callers."
    },

    {
        cat: "Go Internals", q: "What does `//go:nosplit` prevent?",
        opts: ["The copying of the function into its caller", "The check that lets the stack grow", "Heap allocation", "The check for an index out of range"], ans: 1,
        exp: "`//go:nosplit` instructs the compiler not to insert stack growth checks. Used for functions that must execute in a very constrained environment (e.g., during GC, in signal handlers). The function must guarantee its stack usage fits in the current stack segment."
    },

    {
        cat: "Go Internals", q: "What is the Go calling convention for function arguments?",
        opts: ["In a map that uses their names as keys", "On the heap, so that the GC can see them", "Depends on the number of arguments", "In registers where possible, since Go 1.17"], ans: 3,
        exp: "Before Go 1.17, all arguments and return values were passed on the stack. Go 1.17+ introduced a register-based calling ABI on amd64 (and later arm64), passing the first ~9 integer/pointer arguments in registers, significantly reducing function call overhead."
    },

    {
        cat: "Go Internals", q: "What is a 'write barrier' in Go's GC?",
        opts: ["Code that tells the GC about changed pointers", "An atomic operation on pointers", "A limit for how much a program may write to disk", "A lock that stops all writes while the GC runs"], ans: 0,
        exp: "During concurrent GC marking, the mutator (program) can modify pointer graphs. Write barriers are compiler-inserted hooks that execute before pointer stores, notifying the GC of new references. This ensures the tri-color invariant is maintained and no live objects are missed."
    },

    {
        cat: "Go Internals", q: "What is `unsafe.Pointer` used for?",
        opts: ["Bypassing the GC", "Creating memory that is freed automatically", "Starting goroutines without the scheduler", "Converting between any types of pointers"], ans: 3,
        exp: "`unsafe.Pointer` is Go's escape hatch from type safety. Any pointer can be converted to `unsafe.Pointer` and then to any other pointer type. It's used for C interop (cgo), atomic pointer operations, and rare performance optimizations. Usage is narrowly defined by rules in the unsafe package docs."
    },

    {
        cat: "Go Internals", q: "What is the 'finalizer' race condition and how is it avoided?",
        opts: ["It may run twice when two goroutines share the object", "Finalizers competing with GC", "It may run while a method still uses the object", "It may run before the deferred functions of main"], ans: 2,
        exp: "The GC can determine an object is unreachable and schedule its finalizer before the last use is syntactically complete if the compiler optimizes away the 'live' use. `runtime.KeepAlive(obj)` at the end of a function ensures obj is considered live up to that point."
    },

    {
        cat: "Go Internals", q: "What does the `strings.Builder` type optimize compared to `+` string concatenation?",
        opts: ["Unicode normalization", "It avoids a new string for each part", "It avoids wrong characters in other languages", "It avoids reading the same string twice"], ans: 1,
        exp: "String concatenation with `+` in a loop creates O(n) intermediate strings with O(n²) total copies. `strings.Builder` maintains an internal `[]byte` buffer, appending to it and converting to string only at the end with `String()`—O(n) total allocations."
    },

    {
        cat: "Go Internals", q: "What does <code>debug.SetMemoryLimit</code> (Go 1.19+) do?",
        opts: ["Prevents heap allocations above the limit", "The GC works harder when memory gets close to it", "The number of goroutines is limited to fit into it", "The program is stopped as soon as it is reached"], ans: 1,
        exp: "It sets a soft limit for the memory of the Go runtime, also through the variable GOMEMLIMIT. When memory gets close to the limit, the garbage collector runs more often. This helps in containers with a fixed memory limit."
    },

    {
        cat: "Go Internals", q: "What is a 'span' in Go's memory allocator?",
        opts: ["A group of memory pages for objects of one size", "A group of goroutines that run on the same thread", "A network packet span", "A part of a string that shares its memory"], ans: 0,
        exp: "Go's allocator (based on tcmalloc) divides the heap into spans—contiguous page runs. Each span serves objects of one size class (e.g., 32-byte objects). This reduces fragmentation and makes allocation O(1) by finding the right span for a request size."
    },

    {
        cat: "Go Internals", q: "What is the difference between `make` and `new` in Go?",
        opts: ["make gives a pointer; new sets up slices, maps, channels", "They are identical", "new gives a pointer; make sets up slices, maps, channels", "new is for structs only; make is for all of the basic types"], ans: 2,
        exp: "`new(T)` allocates zeroed memory for type T and returns *T. `make(T, ...)` is for slices, maps, and channels—it allocates and initializes the internal data structures (not just zero-fills) and returns a T (not *T). You can't use make for structs."
    },

    {
        cat: "Go Internals", q: "What is inlining in Go compilation?",
        opts: ["Putting assembly code between lines of Go", "Copying struct values", "Putting a function's body in place of the call", "Putting several source files into one file"], ans: 2,
        exp: "Inlining substitutes a function call with the function's body at compile time, eliminating call overhead (stack frame setup, argument passing) and enabling further optimizations like constant folding. Go inlines small functions automatically; `//go:noinline` prevents it."
    },

    {
        cat: "Go Internals", q: "What is the 'heap profiler' sampling rate controlled by?",
        opts: ["runtime.MemProfileRate", "runtime/debug.SetGCPercent", "The GOMAXPROCS variable", "go test -memprofile"], ans: 0,
        exp: "`runtime.MemProfileRate` controls heap profiler sampling: profile one allocation per MemProfileRate bytes allocated. Default is 512KB—not every allocation is recorded. Set to 1 to profile every allocation (high overhead). Accessible via pprof's heap profile."
    },

    {
        cat: "Go Internals", q: "What does `GODEBUG=gctrace=1` output?",
        opts: ["One line for each object that is created", "One line for each run of the garbage collector", "One line for each goroutine that has ended", "One file with all events of the scheduler"], ans: 1,
        exp: "`GODEBUG=gctrace=1` prints one line per GC cycle to stderr: wall clock time, heap before/after GC, pause durations for STW phases, and GC CPU utilization. Useful for diagnosing GC pressure without a full profiler."
    },

    {
        cat: "Go Internals", q: "What is the purpose of `sync.Mutex`'s 'starvation mode' (Go 1.9+)?",
        opts: ["Goroutines that hold the lock too long are stopped", "Goroutines that ask for the lock last get it first", "Preventing deadlocks", "Goroutines that have waited long get the lock first"], ans: 3,
        exp: "Before Go 1.9, a mutex could be repeatedly re-acquired by new goroutines, starving waiting goroutines. Starvation mode (Go 1.9+): if a goroutine waits > 1ms, the mutex enters starvation mode, passing ownership directly to the longest waiting goroutine. Prevents starvation."
    }
];
