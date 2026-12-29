window.QUIZ_DATA = [
  {cat:"Language", q:"What is the difference between a <code>class</code> and a <code>struct</code> in C#?",
   opts:["A class can have methods, a struct only fields", "A struct can inherit from others, a class cannot", "A struct is a reference type, a class a value type", "A class is a reference type, a struct a value type"],
   ans:3, exp:"Assigning a struct copies all of its data. Assigning a class copies only the reference, so both variables point to the same object."},

  {cat:"Language", q:"What does boxing mean?",
   opts:["A string is stored in a fixed number of bytes in memory", "A value type is wrapped in an object on the heap", "A class is hidden inside of another class", "A list is copied into an array of its size"],
   ans:1, exp:"For example <code>object o = 5;</code>. It costs memory and time. Generic collections such as <code>List&lt;int&gt;</code> avoid it."},

  {cat:"Language", q:"What is special about a <code>record</code>?",
   opts:["Two records with equal values are equal", "A record cannot have any methods", "A record is always stored in a database", "Two records can never be compared"],
   ans:0, exp:"Records compare by value and make copies easy with <code>with</code>. They fit data that should not change."},

  {cat:"Language", q:"What does <code>string</code> being immutable mean for <code>+=</code> in a long loop?",
   opts:["Each step creates a new string", "The loop only works for short texts", "Each step changes the old string", "The loop ends with a compile error"],
   ans:0, exp:"Use a <code>StringBuilder</code> for many steps. For a few parts, interpolation is fine."},

  {cat:"Language", q:"What is the difference between <code>IEnumerable&lt;T&gt;</code> and <code>IQueryable&lt;T&gt;</code>?",
   opts:["The first can turn the query of a list into SQL", "The second works only with arrays", "The second can turn the query into SQL", "The first is loaded in the background"],
   ans:2, exp:"With IQueryable, a filter runs in the database. As soon as you work with IEnumerable, all rows are loaded and filtered in memory."},

  {cat:"Language", q:"When does a LINQ query such as <code>list.Where(...)</code> run?",
   opts:["When the line with it is executed", "When you go through its results", "When the program is compiled", "When the list is created"],
   ans:1, exp:"This is deferred execution. <code>ToList()</code> or <code>Count()</code> runs it at once. Going through it twice also runs it twice."},

  {cat:"Language", q:"What does <code>using var file = ...</code> make sure of?",
   opts:["The garbage collector runs immediately after", "The variable can be used in all methods", "<code>Dispose</code> is called at the end of the scope", "The file is loaded before the method starts"],
   ans:2, exp:"It frees files, connections and sockets, also when an exception is thrown. The garbage collector does not know when you are done."},

  {cat:"Language", q:"What does <code>yield return</code> do?",
   opts:["It returns from the method and ends it", "It gives the processor to another thread", "It returns the whole list in one step", "It gives out values one by one, on demand"],
   ans:3, exp:"The method stops at each value until the caller asks for the next. So large sequences need little memory."},

  {cat:"Language", q:"What do nullable reference types (<code>string?</code>) give you?",
   opts:["Compiler warnings about possible null values", "A faster check for null while running", "A default value for each empty variable", "An exception as soon as a null value is assigned"],
   ans:0, exp:"They work at compile time only. At runtime a <code>string</code> can still be null, for example from JSON."},

  {cat:"Language", q:"What is the difference between <code>ref</code> and <code>out</code> parameters?",
   opts:["<code>out</code> must be set inside the method", "<code>ref</code> works only with classes", "<code>out</code> works only with numbers", "<code>ref</code> must be set inside the method"],
   ans:0, exp:"With ref, the variable needs a value before the call. With out, the method promises to set it, as in <code>TryParse</code>."},

  {cat:"Async", q:"What does <code>await</code> do with the thread?",
   opts:["It blocks it until the result of the task is there", "It moves it to another processor core", "It creates a new one for the waiting", "It gives it back until the result is there"],
   ans:3, exp:"This is why a server can handle many requests with few threads. For CPU work, await alone does not help."},

  {cat:"Async", q:"Why is <code>.Result</code> or <code>.Wait()</code> on a task dangerous?",
   opts:["It throws away the result of the task", "It works only in those programs that have one thread", "It blocks a thread and can cause a deadlock", "It starts the same task for a second time"],
   ans:2, exp:"In ASP.NET Core there is usually no deadlock, but blocked threads can use up the pool. Use await all the way up."},

  {cat:"Async", q:"Why avoid <code>async void</code>?",
   opts:["It returns its result too early", "Nobody can wait for it or catch its errors", "It always runs on the main thread", "The compiler does not accept such a method"],
   ans:1, exp:"An exception in it can end the process. The only good use is for event handlers. Return <code>Task</code> instead."},

  {cat:"Async", q:"Three independent calls each take one second. How do you finish in about one second?",
   opts:["<code>Task.WaitAny(a, b, c)</code>", "<code>lock</code> around all three calls", "<code>await a; await b; await c;</code> with each started after the last", "<code>await Task.WhenAll(a, b, c)</code>"],
   ans:3, exp:"Start all tasks first, then wait for them together. With one DbContext this is not allowed, as it is not thread-safe."},

  {cat:"Async", q:"What is a <code>CancellationToken</code> for?",
   opts:["Undoing all of the changes that a task has already made", "Telling running work that it is no longer needed", "Limiting how many tasks may exist", "Ending a thread immediately from outside"],
   ans:1, exp:"The work has to check the token itself, or pass it on. ASP.NET Core gives you one that fires when the client goes away."},

  {cat:"Async", q:"When does <code>ValueTask</code> make sense?",
   opts:["When the method returns nothing", "When the task takes several minutes", "When the result is often there at once", "When several callers wait for it"],
   ans:2, exp:"It saves an allocation in very hot code. Await it only once. In all other cases, stay with Task."},

  {cat:"Async", q:"What may you not do inside a <code>lock</code> block?",
   opts:["Use <code>await</code>", "Read a field", "Throw an exception", "Call a method"],
   ans:0, exp:"The code after await may run on another thread. Use <code>SemaphoreSlim</code> with <code>WaitAsync</code> instead."},

  {cat:"ASP.NET Core", q:"In which order do middlewares run?",
   opts:["In a random order for each request", "In the order of their names, from A to Z", "All of them at the same time, on different threads", "In the order they are added, and back again"],
   ans:3, exp:"Each one can act before and after the next. So the exception handler comes first, and authentication comes before authorization."},

  {cat:"ASP.NET Core", q:"What is the lifetime of a scoped service?",
   opts:["One new instance each time it is asked for", "One instance for each request", "One instance for each user account", "One instance for the whole app"],
   ans:1, exp:"Singleton: one for the app. Transient: a new one each time. DbContext is normally scoped."},

  {cat:"ASP.NET Core", q:"A singleton takes a scoped service in its constructor. What is the problem?",
   opts:["The app uses two different databases", "The scoped service lives as long as the app", "The singleton is created again for each new request", "The scoped service is created twice"],
   ans:1, exp:"This is a captive dependency: for example, one DbContext is shared by all requests. Create a scope with <code>IServiceScopeFactory</code> instead."},

  {cat:"ASP.NET Core", q:"Why use <code>IHttpClientFactory</code> instead of a new <code>HttpClient</code> each time?",
   opts:["It makes each request run on its own new thread", "It stores all answers in a cache on the disk", "It reuses connections and avoids running out of sockets", "It allows requests to servers without encryption"],
   ans:2, exp:"Closed connections stay reserved for a while. The factory shares handlers and renews them, so DNS changes are noticed too."},

  {cat:"ASP.NET Core", q:"What does <code>[ApiController]</code> do for a wrong request body?",
   opts:["It answers with status 400 by itself", "It fills in the missing values", "It calls the action with null", "It writes the body into the log"],
   ans:0, exp:"When model validation fails, the action does not run, and the client gets problem details."},

  {cat:"ASP.NET Core", q:"Where do you run work that goes on for the whole life of the app?",
   opts:["In a static field of a class", "In a middleware for each request", "In the constructor of a controller", "In a <code>BackgroundService</code>"],
   ans:3, exp:"It starts and stops with the host and gets a token for stopping. Create a scope inside when you need scoped services."},

  {cat:"ASP.NET Core", q:"Which setting wins by default: <code>appsettings.json</code> or an environment variable?",
   opts:["Neither, the app does not start", "The one in appsettings.json", "The environment variable", "The one that is longer"],
   ans:2, exp:"Later sources overwrite earlier ones. For nested keys, use two underscores, as in <code>Db__Host</code>."},

  {cat:"ASP.NET Core", q:"What is <code>IOptions&lt;T&gt;</code> for?",
   opts:["Making parameters of a method optional", "Offering choices in a drop-down list", "Reading settings as a typed object", "Choosing between two databases"],
   ans:2, exp:"The settings of one topic become a class that can be checked at the start. <code>IOptionsMonitor</code> also sees changes while running."},

  {cat:"ASP.NET Core", q:"What are minimal APIs?",
   opts:["APIs that allow only GET requests", "Endpoints without controller classes", "APIs with at most ten endpoints", "Endpoints that work without a server"],
   ans:1, exp:"For example <code>app.MapGet(\"/hello\", () =&gt; \"Hi\")</code>. Injection, validation and authorization work here too."},

  {cat:"EF Core", q:"What does <code>AsNoTracking()</code> do?",
   opts:["It reads objects without watching for changes", "It reads rows without waiting for the locks of others", "It stops the query after a certain time", "It hides the query from the log files"],
   ans:0, exp:"It is faster and needs less memory. Use it for lists that are only shown."},

  {cat:"EF Core", q:"A list of orders causes one query for each customer. What fixes it?",
   opts:["Adding <code>AsNoTracking</code> to the query", "Calling <code>SaveChanges</code> after each order", "Opening a second DbContext for customers", "Loading them together with <code>Include</code>"],
   ans:3, exp:"This is the N+1 problem. Even better for lists: select only the fields that you need into a small object."},

  {cat:"EF Core", q:"When does EF Core write changes to the database?",
   opts:["When the query is executed", "When <code>SaveChanges</code> is called", "When a property is changed", "When the object is deleted from memory"],
   ans:1, exp:"It collects changes and writes them in one transaction, unless you started your own."},

  {cat:"EF Core", q:"Two users save the same row. How does EF Core notice the conflict?",
   opts:["With a concurrency token, such as a row version", "With a list of the users who are logged in", "With a lock that is held while the form is open", "With a second copy of the whole table"],
   ans:0, exp:"The update contains the old version in its WHERE. When no row is changed, EF throws <code>DbUpdateConcurrencyException</code>."},

  {cat:"EF Core", q:"What are migrations?",
   opts:["Copies of the data for another server", "Moves of an app to a new .NET version", "Rules in code for how classes inherit from each other", "Steps in code that change the database schema"],
   ans:3, exp:"They are kept in source control. In production, many teams run a reviewed SQL script instead of migrating at the start of the app."},

  {cat:"EF Core", q:"Is a DbContext safe to use from several threads?",
   opts:["Yes, it locks itself when needed", "No, except on Windows servers", "No, use one for each unit of work", "Yes, but only for read queries"],
   ans:2, exp:"Two parallel queries on one context throw an exception. Use a factory to create several contexts."},

  {cat:"Runtime", q:"What are the generations of the garbage collector for?",
   opts:["Most objects die young, so new ones are checked more often", "Each version of .NET needs its own area of memory", "Large objects are kept apart from small texts", "Older objects are more important, so they are saved on disk"],
   ans:0, exp:"Generation 0 is cleaned often and fast, generation 2 rarely. An object that survives moves up."},

  {cat:"Runtime", q:"Where do objects of 85,000 bytes and more go?",
   opts:["To the large object heap", "To the stack of the thread", "To generation 0, like all others", "To a file on the disk"],
   ans:0, exp:"This heap is normally not compacted and is cleaned only with generation 2. Reuse large arrays with <code>ArrayPool</code>."},

  {cat:"Runtime", q:"What is a common cause of memory leaks in .NET?",
   opts:["Too many comments in the code", "Local variables in a short method", "Event handlers that are never removed", "Strings that are longer than one line"],
   ans:2, exp:"The object with the event keeps the listener alive. Static lists and caches without a limit do the same."},

  {cat:"Runtime", q:"What does <code>Span&lt;T&gt;</code> allow?",
   opts:["Working on a list from several threads at once", "Working with dates over a long period", "Working on a part of memory without copying it", "Working with files that are larger than the disk"],
   ans:2, exp:"For example, reading a number out of a text without creating a new string. It lives on the stack only, so it cannot be a field of a class."},

  {cat:"Runtime", q:"What does the JIT compiler do?",
   opts:["It checks the code for security holes", "It turns C# into IL before the program is released", "It removes objects that nobody uses", "It turns IL into machine code while running"],
   ans:3, exp:"With tiered compilation, methods are first compiled quickly and often used ones again with more optimization."},

  {cat:"Runtime", q:"What do you give up with Native AOT?",
   opts:["Catching exceptions in the code", "Creating and loading code at runtime", "Using classes and interfaces", "Running on Linux and in containers"],
   ans:1, exp:"The app is compiled to machine code before it runs: fast start and less memory. Libraries that depend on reflection may not work."},

  {cat:"Testing", q:"Which attribute runs one xUnit test with several inputs?",
   opts:["<code>[Setup]</code>", "<code>[Test]</code>", "<code>[Fact]</code>", "<code>[Theory]</code>"],
   ans:3, exp:"Together with <code>[InlineData]</code> for the values. Fact marks a test without parameters."},

  {cat:"Testing", q:"What does <code>WebApplicationFactory</code> help with?",
   opts:["Building the image for a container", "Testing the whole API in memory", "Creating a new project from a template", "Measuring how fast a page is drawn"],
   ans:1, exp:"The app starts in the test process with routing and middleware. You can replace single services, such as the payment client."},

  {cat:"Testing", q:"Why is the EF Core in-memory provider a weak stand-in for a real database?",
   opts:["It deletes the data in the production database", "It is much slower than a real database", "It ignores constraints, SQL and transactions", "It works only on the developer's own computer"],
   ans:2, exp:"A test can pass although the real database would refuse the data. Use a real one in a container, for example with Testcontainers."},

  {cat:"Collections", q:"Several threads write to a dictionary. What do you use?",
   opts:["<code>ConcurrentDictionary</code>", "<code>ReadOnlyDictionary</code>", "<code>Dictionary</code> with a larger size", "<code>SortedDictionary</code>"],
   ans:0, exp:"A normal Dictionary can break when it is written from several threads. The function in <code>GetOrAdd</code> may run more than once."},

  {cat:"Collections", q:"You check thousands of times whether an ID is in a collection. What is fastest?",
   opts:["<code>LinkedList&lt;T&gt;</code>", "<code>HashSet&lt;T&gt;</code>", "<code>List&lt;T&gt;</code>", "<code>Queue&lt;T&gt;</code>"],
   ans:1, exp:"A hash set finds an entry in about the same time, however large it is. A list has to go through its entries."},

  {cat:"Collections", q:"What is <code>System.Threading.Channels</code> good for?",
   opts:["Sharing files between two programs", "Playing sound in several channels", "Sorting a list on several cores", "Passing work from producers to consumers"],
   ans:3, exp:"A bounded channel makes the producer wait when it is full, so memory stays limited. It works with async code."},
];
