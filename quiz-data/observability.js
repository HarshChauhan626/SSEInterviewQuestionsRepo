window.QUIZ_DATA = [
  {cat:"Basics", q:"What is the difference between monitoring and observability?",
   opts:["Monitoring is for servers, observability is only for websites", "Monitoring answers known questions, observability also new ones", "Monitoring looks at the past, observability at the future", "Monitoring needs an agent, observability works with no data"],
   ans:1, exp:"With good data you can ask things you did not think of before, such as \"why is it slow only for users of this version?\""},

  {cat:"Basics", q:"A user says that checkout is slow. Which signal shows in which service the time is lost?",
   opts:["A metric", "A trace", "A log line", "An alert"],
   ans:1, exp:"A trace shows all steps of one request with their times. Metrics tell you that something is slow, and logs tell what happened in detail."},

  {cat:"Basics", q:"How do you get from a slow trace to the matching log lines?",
   opts:["The trace ID is written into each log line", "The logs and traces are stored on the same disk", "The logs are sorted by the length of the text", "The user sends a screenshot with the time"],
   ans:0, exp:"Add the trace ID to structured logs automatically. Then one click leads from a span to its logs."},

  {cat:"Basics", q:"What does instrumentation mean?",
   opts:["Adding code that sends metrics, logs or traces", "Writing down who is on call this week", "Testing a program step by step with a debugger", "Buying a tool that shows many dashboards"],
   ans:0, exp:"Automatic instrumentation covers common libraries for HTTP and databases. You add your own for things that matter to the business."},

  {cat:"Metrics", q:"Which metric type fits the number of requests since the start?",
   opts:["A gauge", "A histogram", "A counter", "A summary"],
   ans:2, exp:"A counter only goes up, or back to zero at a restart. You look at its rate, not at its value."},

  {cat:"Metrics", q:"Which metric type fits the current memory use?",
   opts:["A counter", "A timer", "A gauge", "A histogram"],
   ans:2, exp:"A gauge can go up and down, like a temperature or the length of a queue."},

  {cat:"Metrics", q:"Why is a histogram better for response times than an average?",
   opts:["It is always exact to one millisecond", "It needs less space than a single number", "It hides slow requests that do not matter", "It shows how many requests were very slow"],
   ans:3, exp:"Most requests may be fast while some users wait for seconds. The average hides them, percentiles from a histogram do not."},

  {cat:"Metrics", q:"Can you take the P99 of ten servers and compute their average?",
   opts:["No, only the P50 can be averaged", "Yes, as long as the values are close", "Yes, if all servers get equal traffic", "No, percentiles cannot be averaged"],
   ans:3, exp:"The result has no meaning. Add up the histogram buckets of all servers first, then compute the percentile."},

  {cat:"Metrics", q:"Somebody adds the user ID as a label to a metric. What happens?",
   opts:["The number of time series explodes", "The user can see the metric", "The metric is no longer exact", "The metric is stored only once for all of the users"],
   ans:0, exp:"Each combination of labels is its own time series. A million users mean a million series. Put such details into logs or traces."},

  {cat:"Metrics", q:"How does Prometheus get its data by default?",
   opts:["It fetches the metrics from each target", "It reads the metrics out of log files", "An administrator uploads them each hour", "Each target sends its metrics when it wants"],
   ans:0, exp:"This is the pull model. A target that cannot be reached is noticed at once, because <code>up</code> becomes 0."},

  {cat:"Metrics", q:"Why use <code>rate()</code> on a counter in PromQL?",
   opts:["The raw value is stored with a wrong time zone", "The raw value only grows and jumps back at a restart", "The raw value can be seen by administrators only", "The raw value is always between zero and one"],
   ans:1, exp:"<code>rate()</code> gives the growth per second over a window and handles restarts."},

  {cat:"Metrics", q:"When is the Prometheus Pushgateway the right choice?",
   opts:["For all services that run behind a load balancer", "For servers that send more than a thousand metrics", "For short jobs that end before they can be fetched", "For logs that are too large for normal storage"],
   ans:2, exp:"A batch job may live only for seconds. For normal services, stay with fetching, or you lose the check whether they are alive."},

  {cat:"Logs", q:"Why are structured logs better than plain sentences?",
   opts:["They are encrypted automatically", "They can be read without any tool", "They are shorter in each single case", "Fields can be searched and counted"],
   ans:3, exp:"With JSON fields such as <code>user_id</code> and <code>status</code>, you can filter and group without fragile text patterns."},

  {cat:"Logs", q:"Which log level fits \"payment failed, will try again in 5 seconds\"?",
   opts:["Trace", "Fatal", "Warning", "Debug"],
   ans:2, exp:"Something is not normal, but the system handles it. Use error when an operation has finally failed and somebody may need to act."},

  {cat:"Logs", q:"Your logs cost too much. What do you do first?",
   opts:["Delete all logs that are older than an hour", "Write the logs in a smaller font", "Turn off all logs in production", "Drop or sample lines that nobody uses"],
   ans:3, exp:"Look for the loudest lines, such as health checks. Keep errors, sample successes, and store old logs in a cheaper place."},

  {cat:"Logs", q:"Where should a container write its logs?",
   opts:["To the console of the developer", "To standard output", "To the database of the app", "To a file inside the container"],
   ans:1, exp:"The platform collects the output and sends it on. Files inside a container are lost with it and can fill its disk."},

  {cat:"Logs", q:"How does Grafana Loki keep its index small?",
   opts:["It keeps logs for only one single day", "It stores all logs in one large file", "It indexes only the first word of a line", "It indexes only labels, not the text"],
   ans:3, exp:"The text is compressed and searched when needed. Use few labels with few values, such as app and namespace."},

  {cat:"Traces", q:"What connects spans of different services to one trace?",
   opts:["The trace context that is passed along in headers", "The time at which the spans were written", "The IP address of the user who sent the request", "The name of the database that all of them use"],
   ans:0, exp:"W3C Trace Context uses the header <code>traceparent</code>. A service that does not pass it on cuts the trace in two."},

  {cat:"Traces", q:"What does the parent ID of a span tell you?",
   opts:["Which team owns the service", "Which span started this one", "Which span was the slowest", "Which user started the trace"],
   ans:1, exp:"With the parents, the tool can draw the tree of calls. The first span has no parent and is called the root span."},

  {cat:"Traces", q:"What is head sampling?",
   opts:["Keeping only traces of important users", "Keeping only the first span of each trace", "Deciding at the start whether a trace is kept", "Deciding at the end whether a whole trace is kept"],
   ans:2, exp:"It is simple and cheap, but it does not know yet whether the request will fail. So rare errors may be missed."},

  {cat:"Traces", q:"You want to keep all traces with errors, but only a few others. What do you need?",
   opts:["Tail sampling", "A second trace ID", "Head sampling", "A higher log level"],
   ans:0, exp:"The decision is made when the trace is complete. A collector must hold all spans for a while, which costs memory."},

  {cat:"Traces", q:"A trace breaks at a Kafka topic. What is missing?",
   opts:["A second consumer in the same group", "The trace context in the message headers", "A larger partition for the traces", "A log line for each message in the topic"],
   ans:1, exp:"HTTP libraries pass the context on by themselves, but for messages it must be put into the headers and read by the consumer."},

  {cat:"OpenTelemetry", q:"What is OpenTelemetry?",
   opts:["A database in which metrics, logs and traces are stored", "A dashboard tool that shows graphs of servers", "A standard and libraries for sending telemetry data", "A company that hosts monitoring for others"],
   ans:2, exp:"It covers APIs, SDKs and the protocol OTLP. You can change the backend without changing the code."},

  {cat:"OpenTelemetry", q:"What does the OpenTelemetry Collector do?",
   opts:["It draws the data on a dashboard", "It writes the code that sends the data of an app", "It stores the data for several years", "It receives, changes and forwards the data"],
   ans:3, exp:"It can add labels, remove secrets, sample traces and send data to several backends. Apps only need to know the collector."},

  {cat:"OpenTelemetry", q:"What is a resource attribute such as <code>service.name</code> for?",
   opts:["Saying who may read the data", "Saying how long a request took", "Saying where the data comes from", "Saying which error has happened"],
   ans:2, exp:"It applies to all data of a process. Without a good service name, tools cannot tell your services apart."},

  {cat:"OpenTelemetry", q:"Why use the semantic conventions of OpenTelemetry?",
   opts:["All services have to use the same programming language", "All services use the same names for the same things", "All services get the same color in a graph", "All services send the same number of spans"],
   ans:1, exp:"When each team names the status code in its own way, common dashboards and searches are not possible."},

  {cat:"SLO", q:"What is an SLI?",
   opts:["The contract, with a fine when the goal is missed", "The measured value, such as the share of good requests", "The time that a team needs to repair a failure", "The goal, such as 99.9 percent of good requests"],
   ans:1, exp:"Indicator, objective, agreement: SLI is what you measure, SLO is what you aim for, SLA is what you promise to customers."},

  {cat:"SLO", q:"An SLO is 99.9 percent for 30 days. How much full downtime is allowed?",
   opts:["About 43 minutes", "About 7 hours", "About 3 days", "About 4 minutes"],
   ans:0, exp:"30 days have 43,200 minutes, and 0.1 percent of that is 43.2 minutes. With 99.99 percent it is only about 4."},

  {cat:"SLO", q:"The error budget is used up. What is the usual agreement?",
   opts:["The team turns off the monitoring for a while", "The goal is lowered until it fits again", "Reliability work goes before new features", "All users are told to come back next month"],
   ans:2, exp:"The budget turns an argument into a rule: while there is budget, ship; when it is gone, make things stable first."},

  {cat:"SLO", q:"Why is 100 percent a bad goal?",
   opts:["It stops all change, and users would not notice the difference", "It is reached so easily that nobody works for it any more", "It is not allowed by the contracts of cloud providers", "It can be measured only with very expensive tools"],
   ans:0, exp:"The network and the phone of the user fail more often than that. Each further nine costs far more than the one before."},

  {cat:"SLO", q:"What does a burn rate of 10 mean?",
   opts:["The budget lasts for ten more days", "The budget was used by ten different services", "The budget is ten times too large", "The budget is used ten times too fast"],
   ans:3, exp:"With a burn rate of 1, the budget lasts exactly for the period. At 10, a 30-day budget is gone after three days."},

  {cat:"Alerting", q:"What should an alert that wakes somebody up be based on?",
   opts:["The CPU load of a single server", "Each value that is not normal", "The number of lines in the log", "Problems that users can feel"],
   ans:3, exp:"High CPU may be harmless. Many failed or slow requests are not. Causes belong on a dashboard, symptoms wake people."},

  {cat:"Alerting", q:"An alert fires each night and nobody does anything. What is right?",
   opts:["Change it or delete it", "Send it to more people", "Make its sound louder", "Answer it a bit later"],
   ans:0, exp:"Alerts without action teach people to ignore alerts, and then the real one is missed. This is alert fatigue."},

  {cat:"Alerting", q:"What belongs in each alert?",
   opts:["The names of all people in the team", "A graph of each metric that the service has ever sent", "The full log of the last hour", "What is wrong, and a link to what to do"],
   ans:3, exp:"The person on call may be half asleep. A runbook with first steps saves the minutes that matter."},

  {cat:"Alerting", q:"Why does an alert rule often have a waiting time, such as \"for 5 minutes\"?",
   opts:["To make sure that the user has noticed it too", "To let several people prepare for the call", "To ignore short peaks that end by themselves", "To give the database time to store the value"],
   ans:2, exp:"The price is a later alert. For fast and severe problems, use a second rule with a shorter time."},

  {cat:"Alerting", q:"A database fails and 40 services send alerts. What helps the person on call?",
   opts:["Sending all of them one after the other by phone", "Grouping them and muting those that follow from it", "Making one person responsible for each of the alerts", "Turning off the alerts of the 40 services for ever"],
   ans:1, exp:"Alertmanager can group alerts and suppress some while another one is firing. Then one message shows the cause."},

  {cat:"Practice", q:"CPU is at 40 percent, but the service is slow. Where do you look next?",
   opts:["At the color settings of the dashboard", "At the number of lines in the source code", "At a larger server, since CPU is always the cause", "At waiting: locks, pools, queues, other services"],
   ans:3, exp:"Many requests spend their time waiting. Saturation, such as a full connection pool, does not show up as CPU load."},

  {cat:"Practice", q:"What does a flame graph show?",
   opts:["Where a program spends its CPU time", "When a server became too warm", "How a request moves between services", "Which users are waiting the longest"],
   ans:0, exp:"The wider a bar, the more time is spent in that function and those it calls. Traces show time between services, profiles show time inside one."},

  {cat:"Practice", q:"What is the first goal during an outage?",
   opts:["Understanding the cause completely", "Writing the report for the managers", "Making it work again for the users", "Finding the person who caused it"],
   ans:2, exp:"Roll back, switch over or turn off a feature first. Search for the root cause when users can work again."},

  {cat:"Practice", q:"What is important in a blameless postmortem?",
   opts:["Who has made the mistake, and at what time of the day", "How the system let the mistake happen", "Which tool can be blamed for it", "How the company can keep it secret"],
   ans:1, exp:"People act on what they know at that moment. If they fear punishment, you will not learn what really happened."},

  {cat:"Practice", q:"What does synthetic monitoring do?",
   opts:["Robots act like users and test the site all the time", "Test data is written into the production database", "Real users are recorded while they use the site", "Metrics are guessed when no real ones are there"],
   ans:0, exp:"It notices failures at night, when nobody visits. Real user monitoring shows how the site feels for actual people and devices."},

  {cat:"Practice", q:"Why should you watch the monitoring system itself?",
   opts:["When it works, it does not need any storage", "When it works, it is the slowest part of a request", "When it fails, all of your services stop as well", "When it fails, silence looks like good news"],
   ans:3, exp:"A \"dead man's switch\" is an alert that always fires. When it stops arriving somewhere else, the monitoring is broken."},

  {cat:"Practice", q:"You release a new version. How do you quickly see whether it caused errors?",
   opts:["Wait until the end of the month and count complaints", "Mark releases in the graphs and compare versions", "Ask the developers whether they feel sure about it", "Look only at the total number of users that day"],
   ans:1, exp:"With the version as a label, you can compare old and new directly. A canary release makes this comparison safe."},

  {cat:"Kafka and databases", q:"Which metric shows best that a Kafka consumer cannot keep up?",
   opts:["Consumer lag that keeps growing", "The free disk space of a broker", "The number of topics in the cluster", "The size of the largest message"],
   ans:0, exp:"Lag is the distance between the newest message and the last one handled. A steady lag can be fine, a growing one is not."},

  {cat:"Kafka and databases", q:"Which two values say most about a connection pool?",
   opts:["The size of all tables, and the number of rows in them", "The name of the pool, and the date it was made", "The number of users, and their countries", "Connections in use, and time spent waiting for one"],
   ans:3, exp:"When all connections are in use and requests wait, the app is slow although the database may be fine."},

  {cat:"Kafka and databases", q:"How do you find the queries that cost a PostgreSQL server the most?",
   opts:["With <code>pg_isready</code>", "With <code>pg_dump</code>", "With <code>pg_stat_statements</code>", "With <code>pg_restore</code>"],
   ans:2, exp:"It adds up calls and time for each kind of query. A fast query that runs a million times can cost more than one slow report."},
];
