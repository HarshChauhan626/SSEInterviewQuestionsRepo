window.QUIZ_DATA = [
  {cat:"SOLID", q:"A class saves orders, sends mails and prints invoices. Which principle does it break?",
   opts:["Dependency inversion", "Interface segregation", "Single responsibility", "Liskov substitution"],
   ans:2, exp:"It has several reasons to change. Split it, so that a change to the mail text cannot break saving orders."},

  {cat:"SOLID", q:"What does the open/closed principle ask for?",
   opts:["Keeping the source code open for everybody", "Closing each connection to a database after it has been used", "Adding new behavior without changing tested code", "Making all fields of a class open for reading"],
   ans:2, exp:"You add a new class behind an interface instead of adding another branch to an old function. Do this where change is likely, not everywhere."},

  {cat:"SOLID", q:"<code>Square</code> extends <code>Rectangle</code>, and setting the width also changes the height. What is broken?",
   opts:["Open/closed", "Liskov substitution", "Interface segregation", "Single responsibility"],
   ans:1, exp:"Code that works with a Rectangle expects width and height to be independent. A subtype must keep the promises of its base type."},

  {cat:"SOLID", q:"A printer class must implement <code>fax()</code> but can only throw an error there. What helps?",
   opts:["Splitting the large interface into small ones", "Making the printer class a singleton", "Moving the method into an abstract base class", "Writing the error into a log and going on"],
   ans:0, exp:"Interface segregation: nobody should depend on methods that they do not use. Small interfaces also make tests easier."},

  {cat:"SOLID", q:"What does dependency inversion mean?",
   opts:["Business code depends on interfaces, details implement them", "The database decides how the business classes look", "Low-level code is written before the high-level code", "Each class creates the objects that it needs by itself"],
   ans:0, exp:"The important rules do not know the database or the mail service. Both sides depend on an interface that belongs to the business code."},

  {cat:"Creational", q:"When does a factory help most?",
   opts:["When there is only one class and it never changes", "When all objects should share the same state", "When an object must be copied very often", "When the type to create is known only at runtime"],
   ans:3, exp:"The caller asks for \"a notifier for SMS\" and does not know the class. New types are added in one place."},

  {cat:"Creational", q:"What is the main problem with a singleton?",
   opts:["It uses much more memory than all of the normal objects", "It cannot have any methods with parameters", "It is created again for each new request", "It is hidden global state that makes tests hard"],
   ans:3, exp:"Any code can reach and change it, and tests influence each other. Often it is better to create one object at the start and pass it in."},

  {cat:"Creational", q:"A constructor has ten parameters, and most are optional. Which pattern makes it readable?",
   opts:["Singleton", "Builder", "Prototype", "Observer"],
   ans:1, exp:"A builder sets values by name, step by step, and checks them at the end. In Go, functional options do the same job."},

  {cat:"Creational", q:"What is dependency injection in one sentence?",
   opts:["An object creates what it needs by itself", "An object gets what it needs from outside", "An object needs nothing from other objects", "An object finds what it needs in a global list"],
   ans:1, exp:"Pass dependencies in, for example through the constructor. A framework can help, but is not needed."},

  {cat:"Structural", q:"A library has a different interface than your code expects. Which pattern fits?",
   opts:["Composite", "Facade", "Decorator", "Adapter"],
   ans:3, exp:"An adapter translates calls from one interface to another, without changing either side. Decorators keep the interface and add behavior."},

  {cat:"Structural", q:"You want to add logging and caching around a service without changing it. Which pattern?",
   opts:["Adapter", "Builder", "Decorator", "Strategy"],
   ans:2, exp:"A decorator has the same interface, does its extra work and calls the wrapped object. HTTP middleware works like this."},

  {cat:"Structural", q:"What does a facade give to its callers?",
   opts:["A simple entrance to a complex part of the system", "A copy of an object that may be changed freely", "A way to undo the last call that they have made", "A second version of each method, with more options"],
   ans:0, exp:"For example <code>checkout()</code> hides calls to stock, payment and mail. The parts behind it can still be used directly when needed."},

  {cat:"Structural", q:"What is the difference between a proxy and a decorator?",
   opts:["A proxy controls access, a decorator adds behavior", "A proxy changes the interface, a decorator keeps it", "A proxy adds behavior, a decorator controls access", "A proxy works at compile time, a decorator at runtime"],
   ans:0, exp:"Both wrap an object with the same interface. The purpose differs: loading late, checking rights or calling a remote object is the work of a proxy."},

  {cat:"Structural", q:"Files and folders should be handled in the same way. Which pattern fits?",
   opts:["Bridge", "Adapter", "Composite", "Flyweight"],
   ans:2, exp:"In a tree, a leaf and a group share an interface. <code>size()</code> of a folder adds the sizes of its children, whatever they are."},

  {cat:"Behavioral", q:"A long <code>switch</code> picks how a price is calculated. Which pattern replaces it?",
   opts:["Memento", "Iterator", "Observer", "Strategy"],
   ans:3, exp:"Each way of calculating becomes its own object with the same interface. New rules are added without touching the others."},

  {cat:"Behavioral", q:"Several parts should react when an order is paid, but the order should not know them. Which pattern?",
   opts:["Visitor", "Observer", "Template method", "Command"],
   ans:1, exp:"The parts subscribe to the event. The order only announces it. Watch out for hidden chains of events that are hard to follow."},

  {cat:"Behavioral", q:"An order behaves differently when it is new, paid or shipped. Which pattern avoids many checks?",
   opts:["Mediator", "Strategy", "State", "Builder"],
   ans:2, exp:"Each state is an object that knows what is allowed and which state follows. Strategy looks alike, but there the caller chooses."},

  {cat:"Behavioral", q:"What does the command pattern make possible?",
   opts:["Building an object in several steps", "Sharing one object between many users", "Walking through a list without its index", "Saving, queueing and undoing actions"],
   ans:3, exp:"An action becomes an object with its data. So it can wait in a queue, be written to a log, or be reversed."},

  {cat:"Behavioral", q:"A request passes several checks, and each may stop it. Which pattern is this?",
   opts:["Chain of responsibility", "Composite", "Abstract factory", "Observer"],
   ans:0, exp:"Login check, rate limit and validation each decide whether to go on. Middleware in web frameworks is the common example."},

  {cat:"Behavioral", q:"What does a template method fix, and what does it leave open?",
   opts:["The input is fixed, the output can have any type", "The class name is fixed, its fields can differ", "The single steps are fixed, their order can differ", "The order of steps is fixed, single steps can differ"],
   ans:3, exp:"The base class runs the steps, and subclasses fill in some of them. With strategy, you get the same freedom without inheritance."},

  {cat:"Layers", q:"In clean architecture, in which direction may code depend?",
   opts:["In any direction, if there is a test for it", "In both directions, but only through events", "Only inwards, towards the business rules", "Only outwards, towards the database and the web"],
   ans:2, exp:"The inner rules know nothing about frameworks, databases or screens. So these can be changed or replaced in tests."},

  {cat:"Layers", q:"What is a port in hexagonal architecture?",
   opts:["A number on which a server listens", "An interface that the core defines", "A class that talks to the database", "A folder that holds all of the tests"],
   ans:1, exp:"The core says what it needs, such as \"save an order\". An adapter does it with a certain technology, for example PostgreSQL."},

  {cat:"Layers", q:"What is an adapter in hexagonal architecture?",
   opts:["Code that connects a port with a real technology", "Code that is shared between two teams", "Code that starts all of the tests before a new release", "Code that holds the rules of the business"],
   ans:0, exp:"An HTTP controller and a PostgreSQL repository are both adapters. One calls the core, the other is called by it."},

  {cat:"Layers", q:"What does the repository pattern hide?",
   opts:["How the business rules are checked", "How and where objects are stored", "How the source code is kept in Git", "How the user interface is drawn"],
   ans:1, exp:"The code asks for \"the order with ID 5\" and does not see SQL. In tests, a list in memory can take its place."},

  {cat:"Layers", q:"What does a unit of work do?",
   opts:["It saves all changes of one task together", "It measures how long each task has taken", "It gives each developer one task at a time", "It splits one large task into small services"],
   ans:0, exp:"It collects the changed objects and writes them in one transaction, so that all or none are stored."},

  {cat:"Layers", q:"What is a sign of an anemic domain model?",
   opts:["Classes hold rules, but have no way to be stored", "Classes hold only data, and all rules are in services", "There are more tests than classes in the project", "There are fewer classes than tables in the database"],
   ans:1, exp:"Getters and setters everywhere, and rules spread over many services. It can be fine for simple apps, but complex rules belong close to their data."},

  {cat:"Domain design", q:"What is a bounded context?",
   opts:["A time in which a transaction must be finished", "A limit for how large a class is allowed to be", "An area in which each word has one clear meaning", "A database that only one user may access"],
   ans:2, exp:"\"Customer\" means one thing in sales and another in support. Each area has its own model, and there is a translation at the border."},

  {cat:"Domain design", q:"What is the job of an aggregate root?",
   opts:["It is the first page that a user sees", "It is the parent class of all entities in the code", "It adds up the numbers for a report", "It guards the rules for a group of objects"],
   ans:3, exp:"Outside code changes the order only through the order object, never a line directly. So the total is always right. One transaction changes one aggregate."},

  {cat:"Domain design", q:"What is the difference between an entity and a value object?",
   opts:["An entity belongs to the interface, a value object to the core", "An entity has an identity, a value object only its values", "An entity can never change, a value object always can", "An entity is stored in a table, a value object in a file"],
   ans:1, exp:"Two people with the same name are different people. Two amounts of ₹500 are the same. Value objects should not be changed, only replaced."},

  {cat:"Domain design", q:"What is a domain event?",
   opts:["A fact that has happened in the business", "A meeting in which the team designs a model", "An error that the domain could not handle", "A request that asks another service for data"],
   ans:0, exp:"It is named in the past, such as \"OrderPaid\". Others can react to it, but nobody can refuse it."},

  {cat:"Services", q:"A small team starts a new product. Which architecture is usually the safer start?",
   opts:["A service for each table", "A service mesh", "A modular monolith", "Serverless functions only"],
   ans:2, exp:"One deployment and one database keep things simple. Clear modules make it possible to take a service out later, when there is a reason."},

  {cat:"Services", q:"What is a distributed monolith?",
   opts:["A monolith whose code is stored in several places", "Services that each have their own database and team", "A monolith that runs on several servers for more speed", "Services that can only be changed and deployed together"],
   ans:3, exp:"It has the costs of a network without the freedom of separate services. Shared databases and long chains of calls are typical signs."},

  {cat:"Services", q:"Two services need to read the same data. What keeps them independent?",
   opts:["One database administrator writes all of the queries", "One owns the data, the other uses its API or events", "Both keep a full copy and write to each other's copy", "Both read and write the same tables directly"],
   ans:1, exp:"With shared tables, no team can change the schema alone. The second service may keep its own copy, filled from events."},

  {cat:"Services", q:"What do you gain when services talk through events instead of direct calls?",
   opts:["The sender works even when a receiver is down", "The sender knows at once whether all receivers are done", "The flow of a request is easier to see in the code", "The data is the same everywhere at each moment"],
   ans:0, exp:"Loose coupling in time is the gain. The price is that data is briefly different, and the flow is harder to follow."},

  {cat:"Services", q:"What problem does the outbox pattern solve?",
   opts:["A service has too many open connections", "Data is saved, but its event gets lost", "A table has grown too large to search", "An event arrives in the wrong format"],
   ans:1, exp:"Database and broker have no common transaction. Write the event into a table together with the data, and send it from there."},

  {cat:"Services", q:"When is CQRS worth its cost?",
   opts:["When the app has only a few simple forms", "When the data must be the same everywhere at once", "When reads and writes need very different models", "When the team is new to the business area"],
   ans:2, exp:"For example, complex rules on the write side and fast lists on the read side. For simple apps, two models are only extra work."},

  {cat:"Services", q:"What is the hardest part of event sourcing after some years?",
   opts:["Events can be stored in relational databases only", "The current state can be read only by an administrator", "Old events must still be readable by new code", "Each event has to be deleted after a fixed time"],
   ans:2, exp:"Events are never changed, so their format must evolve: with versions, or with code that lifts old events to the new form."},

  {cat:"Services", q:"What belongs in an API gateway?",
   opts:["Login checks, limits and routing", "Business rules for prices and discounts", "The screens of the mobile app", "The database schema of each service"],
   ans:0, exp:"Keep it to common technical work. With business rules inside, the gateway becomes a second monolith that each team has to change."},

  {cat:"Services", q:"When does a backend for frontend make sense?",
   opts:["When all services use the same database", "When there is only one client with few screens", "When the frontend is made of static pages", "When mobile and web need very different data"],
   ans:3, exp:"Each client gets an API that fits its screens. The cost is one more service for each kind of client."},

  {cat:"Resilience", q:"A circuit breaker is open. What happens to a call?",
   opts:["It waits until the service has recovered", "It is stored and sent on the next day", "It is sent to the service three more times", "It fails at once, without reaching the service"],
   ans:3, exp:"This gives the broken service time to recover, and the caller an answer in no time. After a while, a few test calls decide whether to close it again."},

  {cat:"Resilience", q:"What does the half-open state of a circuit breaker do?",
   opts:["It lets a few calls through as a test", "It lets only calls from inside through", "It lets half of all users into the system", "It lets calls through, but only at night"],
   ans:0, exp:"When the test calls succeed, the breaker closes. When they fail, it opens again and waits."},

  {cat:"Resilience", q:"What does the bulkhead pattern do with threads or connections?",
   opts:["All requests wait in a single line", "Each dependency gets its own limited share", "All dependencies share one large pool", "Each request gets a new thread or connection of its own"],
   ans:1, exp:"When one dependency is slow, only its share is used up. The other parts of the app still have connections."},

  {cat:"Resilience", q:"The recommendations are down. What is a good fallback for a shop page?",
   opts:["Showing an error for the whole page", "Showing the raw error to the user", "Waiting until they are back again", "Showing the best sellers instead"],
   ans:3, exp:"The page still does its main job. Decide for each dependency whether the page can live without it."},

  {cat:"Decisions", q:"What does an architecture decision record contain?",
   opts:["The full source code of the chosen solution", "The names of all people who work in the company", "The decision, its reasons and what was turned down", "The tasks of the team for the next two weeks"],
   ans:2, exp:"A short text for each decision, kept with the code. Later, people see why something was done and when it should be thought over."},

  {cat:"Decisions", q:"What does coupling mean between two modules?",
   opts:["How fast one module is able to call the other one", "How much a change in one forces a change in the other", "How many tests are run before both are released", "How many lines of code the two of them have together"],
   ans:1, exp:"Low coupling and high cohesion are the goal: things that change together live together, and the rest knows little about it."},

  {cat:"Decisions", q:"A pattern makes the code longer, and only one case exists. What do you do?",
   opts:["Add two patterns, to compare them", "Ask the framework to generate it", "Write the simple code first", "Add the pattern, to be prepared"],
   ans:2, exp:"A pattern is an answer to a problem. Without the problem it only adds names and files. Add it when a second case appears."},
];
