window.QUIZ_DATA = [
  {cat:"Time and order", q:"Why can you not order events by the clocks of different servers?",
   opts:["The clocks are never exactly equal", "The clocks have no time zone", "The clocks stop when a server is busy", "The clocks are only exact to a minute"],
   ans:0, exp:"Clocks drift, and NTP corrects them only up to some milliseconds. Two events can get times in the wrong order. Use logical clocks, or one node that gives out numbers."},

  {cat:"Time and order", q:"Two events have vector clocks where neither is smaller. What does this mean?",
   opts:["One of them was lost and has to be sent again", "They happened on the same node, one directly after the other", "One of them has a clock that needs to be corrected", "They happened at the same time, or without knowing of each other"],
   ans:3, exp:"When neither clock is less than the other, the events are concurrent. The system must then keep both versions or merge them."},

  {cat:"Time and order", q:"What can a Lamport clock not tell you?",
   opts:["Which node has handled an event", "Whether two events are concurrent", "Which number the next event will get", "Whether an event came after its cause"],
   ans:1, exp:"If A caused B, then A has the smaller number. But a smaller number does not prove a cause. Vector clocks can show that two events are independent."},

  {cat:"Time and order", q:"For which task should you use a monotonic clock?",
   opts:["Comparing the times of two servers", "Showing the user the current date", "Measuring how long something took", "Writing the time into a log entry"],
   ans:2, exp:"The normal clock can jump when it is corrected. A monotonic clock only goes forward, so differences are right, but its value means nothing on another machine."},

  {cat:"Consensus", q:"A Raft cluster has 5 nodes. How many may fail while it still works?",
   opts:["2", "1", "4", "3"],
   ans:0, exp:"A majority of 5 is 3, so 2 may fail. With 2n+1 nodes you survive n failures."},

  {cat:"Consensus", q:"Why does a cluster of 4 nodes tolerate no more failures than one of 3?",
   opts:["The fourth node is always chosen as the leader of the cluster", "Four nodes can only work in two pairs of two", "The fourth node may only read and never vote", "A majority of 4 is 3, so again only one may fail"],
   ans:3, exp:"3 nodes need 2 votes, 4 nodes need 3 votes. Both survive one failure. This is why such clusters have an odd number of nodes."},

  {cat:"Consensus", q:"When is an entry in Raft committed?",
   opts:["When the client has read it", "When all nodes have stored it", "When a majority has stored it", "When the leader has stored it"],
   ans:2, exp:"The leader sends the entry to its followers. Once a majority has it, it cannot be lost any more, and the leader applies it and answers the client."},

  {cat:"Consensus", q:"What starts a new election in Raft?",
   opts:["A new node joins and wants to be the leader", "A follower hears nothing from the leader for some time", "The leader has been in office for a fixed time", "A client sends a request that the leader cannot answer"],
   ans:1, exp:"Each follower waits for a random time. When no heartbeat arrives, it starts an election. The random times make it unlikely that two start together."},

  {cat:"Consensus", q:"What is a term in Raft?",
   opts:["A limit for the size of the log", "A time after which the data is deleted", "A name for each node in the cluster", "A number that grows with each election"],
   ans:3, exp:"Terms work like a logical clock. A node that sees a higher term knows that it is out of date, and an old leader steps down."},

  {cat:"Consensus", q:"Which nodes can become the leader in Raft?",
   opts:["Those whose log is as new as that of a majority", "Those with the smallest number in their name", "Those that have the fastest connection to the clients", "Those that were a leader at least once before"],
   ans:0, exp:"A node votes only for a candidate whose log is at least as up to date as its own. So a new leader always has all committed entries."},

  {cat:"Replication", q:"N is 3. Which values make sure that a read sees the newest write?",
   opts:["W = 1 and R = 2", "W = 2 and R = 1", "W = 2 and R = 2", "W = 1 and R = 1"],
   ans:2, exp:"The rule is W + R > N. With 2 + 2 > 3, the nodes that are read and the nodes that were written always share at least one node."},

  {cat:"Replication", q:"What does a leader risk with asynchronous replication?",
   opts:["Losing confirmed writes when it fails", "Sending the same write twice to a client", "Reading older data than its replicas", "Waiting for ever for a slow replica"],
   ans:0, exp:"The client got an answer before the replicas had the data. If the leader fails at this moment, the new leader does not know the write."},

  {cat:"Replication", q:"A user changes the profile picture, reloads, and sees the old one. What helps?",
   opts:["Making the time between two reloads shorter", "Reading the user's own data from the leader for a while", "Reading each time from a different replica", "Writing the picture to the slowest replica first"],
   ans:1, exp:"This is a missing read-your-writes guarantee. Read from the leader after a write, or wait until the replica has reached the version of the write."},

  {cat:"Replication", q:"What does read repair do?",
   opts:["A write that failed is repeated at night", "A disk that is broken is replaced online", "A read that fails is sent to another node", "A read that finds an old copy updates it"],
   ans:3, exp:"The coordinator compares the answers of several replicas and sends the newest value to those that are behind. Data that is rarely read needs a background process too."},

  {cat:"Replication", q:"What is hinted handoff?",
   opts:["A client suggests to which node it wants to connect", "A node gives half of its data to a new node", "Another node keeps a write for a node that is down", "A leader tells the followers who will be the next one"],
   ans:2, exp:"When the down node returns, it gets the saved writes. So writes go on during a short failure."},

  {cat:"Replication", q:"Two replicas compare large data sets with little traffic. What do they use?",
   opts:["Vector clocks", "Merkle trees", "Lookup tables", "Bloom filters"],
   ans:1, exp:"A Merkle tree holds hashes of ranges. When two hashes at the top are equal, all data below is equal. Only the parts that differ are compared further."},

  {cat:"Replication", q:"What is the danger of \"last write wins\"?",
   opts:["A write can be stored on too many nodes", "A write takes twice as long as before", "A write can be read before it is stored", "A write can be lost without any notice"],
   ans:3, exp:"Of two concurrent writes, only the one with the later time stays, and clocks are not exact. The other user's change disappears silently."},

  {cat:"Replication", q:"What is special about a CRDT?",
   opts:["Copies are compressed, so that they need less traffic", "Copies can be changed only while a central lock is held", "Copies are deleted when nobody has read them for a longer while", "Copies can be changed alone and always merge to the same state"],
   ans:3, exp:"Conflict-free replicated data types, such as counters and sets, merge in any order with the same result. They fit offline use and shared editing."},

  {cat:"Partitioning", q:"Why is <code>hash(key) % N</code> a problem when N changes?",
   opts:["Almost all keys move to another node", "Almost all keys get the same hash value", "Only the new node can be used for writing", "Only half of the nodes can be read"],
   ans:0, exp:"With another N, nearly each key gets a new node. Consistent hashing or a fixed number of partitions moves only a small part."},

  {cat:"Partitioning", q:"One celebrity's key gets most of the traffic. Which idea helps?",
   opts:["Splitting the key into several parts and adding them up", "Sorting the keys by name before they are stored", "Adding more nodes and leaving the keys as they are", "Using a better hash function for all of the keys"],
   ans:0, exp:"A better hash or more nodes do not help, as one key stays on one node. Add a number to the key, write to several parts, and join them when reading."},

  {cat:"Partitioning", q:"What does a local secondary index mean for a query on that index?",
   opts:["The query must ask one partition only", "The query must run on the leader", "The query must ask all partitions", "The query must lock the whole table"],
   ans:2, exp:"Each partition indexes only its own rows. So writes are simple, but a search by the index goes to all partitions and joins the results."},

  {cat:"Partitioning", q:"How do Kafka and many databases avoid moving single keys when they grow?",
   opts:["They stop the whole cluster and sort all of the keys again", "They have many fixed partitions and move whole ones", "They store new keys on new nodes only", "They keep each of the keys on all nodes"],
   ans:1, exp:"The number of partitions is chosen larger than the number of nodes. A new node takes over some full partitions, and keys keep their partition."},

  {cat:"Transactions", q:"What is the weak point of two-phase commit?",
   opts:["It works only when all nodes use the same database", "If the coordinator fails, others wait with their locks", "If one takes part, the others cannot read any data", "It can commit on some nodes and abort on others in normal work"],
   ans:1, exp:"After voting yes, a node may not decide alone. Until the coordinator is back, the locks stay. This is why it is called a blocking protocol."},

  {cat:"Transactions", q:"In a saga, what is a compensating action?",
   opts:["A step that pays the user money for a long wait", "A step that runs again until it has succeeded", "A step that undoes an earlier step in business terms", "A step that restores a backup of the database"],
   ans:2, exp:"You cannot roll back a payment that has been made, but you can refund it. Each step of a saga needs such an opposite step."},

  {cat:"Transactions", q:"What can another request see while a saga is running?",
   opts:["Nothing, as all rows are locked until the end", "Only the state before the saga has started", "Results of steps that may be undone later", "Only the state after the saga has finished"],
   ans:2, exp:"A saga has no isolation. Use states such as \"pending\", and design screens and other services for this."},

  {cat:"Transactions", q:"Orchestration or choreography: what describes orchestration?",
   opts:["Each service reacts to the events of the other services", "One service tells the others what to do next", "All services vote on each of the steps", "All services share one database transaction"],
   ans:1, exp:"An orchestrator knows the flow, so it is easy to follow and to watch. With choreography there is no center, which is loose but harder to understand."},

  {cat:"Delivery", q:"The producer gets no answer after sending a message. What is the safe reaction?",
   opts:["Send it again, with the same ID", "Send it again, with a new ID", "Wait until the answer arrives", "Drop it, as it has surely arrived"],
   ans:0, exp:"The message may or may not have arrived. Sending it again can create a duplicate, so the receiver must recognize the ID."},

  {cat:"Delivery", q:"How do systems reach an \"exactly once\" effect in practice?",
   opts:["A copy of each message on all of the brokers", "A lock that all consumers of a topic have to hold", "At-most-once delivery, and a very stable network", "At-least-once delivery, and handling that ignores repeats"],
   ans:3, exp:"Over an unreliable network, delivery itself cannot be exactly once. Store the ID of handled messages in the same transaction as the result."},

  {cat:"Delivery", q:"When does a consumer lose a message?",
   opts:["When it confirms a message after the work is done", "When it handles the message two times", "When it reads messages in large batches", "When it confirms before the work is done"],
   ans:3, exp:"If it crashes after confirming, the message will not come again. Confirm after the work and make the work safe to repeat."},

  {cat:"Failures", q:"Why can a node not know for sure that another one has failed?",
   opts:["A dead node still sends heartbeats for a while", "A failed node changes its address", "A slow node and a dead node look the same", "A node is not allowed to ask others directly"],
   ans:2, exp:"There is only a missing answer. The timeout is a guess: too short gives false alarms, too long means a slow reaction."},

  {cat:"Failures", q:"A worker holds a lock for 30 seconds, then pauses for a minute. What makes this safe?",
   opts:["A faster connection to the lock server", "A fencing token that the storage checks", "A second lock that protects the first one", "A longer time for each of the locks"],
   ans:1, exp:"After the pause the worker believes it still has the lock. A number that grows with each lock lets the storage refuse the late write."},

  {cat:"Failures", q:"Why add random jitter to retries?",
   opts:["So clients do not all come back at the same moment", "So each client can guess when the server is free", "So the total number of retries becomes smaller", "So the order of the requests is kept as it was"],
   ans:0, exp:"Without jitter, all clients that failed together retry together, again and again. Random waiting spreads the load."},

  {cat:"Failures", q:"Each of three layers retries a call 3 times. How many calls can reach the last service?",
   opts:["27", "9", "12", "6"],
   ans:0, exp:"3 × 3 × 3 = 27. Retry at one layer only, and use a retry budget, or the retries turn a small problem into an outage."},

  {cat:"Failures", q:"What does it mean to pass on a deadline between services?",
   opts:["Each service gets the same fixed time for its own part of the work", "Each service waits until the slowest of them has finished", "Each service writes down when it has started its work", "Each service knows how much time is left and can stop early"],
   ans:3, exp:"If the user has already given up, further work is wasted. With the remaining time in the request, services stop in time."},

  {cat:"Failures", q:"What is a gray failure?",
   opts:["A node sends wrong data on purpose", "A node looks healthy to checks but works badly", "A node has been switched off for planned maintenance", "A node fails at the same time as all others"],
   ans:1, exp:"For example, the health check answers, but the disk is slow or part of the network loses packets. Look at real requests, not only at simple checks."},

  {cat:"Failures", q:"A service has a queue that grows without limit. What is better?",
   opts:["A second queue that takes what does not fit", "A longer timeout for all of the clients", "A larger server with much more memory for this queue", "A limited queue that refuses new work when full"],
   ans:3, exp:"In an endless queue, work waits so long that nobody wants the result any more. Refusing early keeps the service useful for part of the requests."},

  {cat:"Failures", q:"A Byzantine fault-tolerant system must survive one lying node. How many nodes does it need?",
   opts:["4", "2", "5", "3"],
   ans:0, exp:"The rule is 3f + 1 nodes for f lying nodes, so 4 for one. For nodes that only crash, 2f + 1 is enough."},

  {cat:"Consistency", q:"Which operation needs linearizability?",
   opts:["Showing the profile picture of a friend", "Counting the visitors of a page", "Giving a user name to only one person", "Showing the number of likes of a post"],
   ans:2, exp:"Two people must not get the same name, so all must agree on the newest state. For likes or pictures, a slightly old value does no harm."},

  {cat:"Consistency", q:"What does CAP say about a system without a network split?",
   opts:["It must choose consistency all the time", "Nothing: it can be consistent and available", "It can have only one of the three", "It must choose availability and give up consistency"],
   ans:1, exp:"The choice exists only during a split. In normal work, the question is latency against consistency, which PACELC adds."},

  {cat:"Consistency", q:"What is the difference between linearizable and serializable?",
   opts:["One is for a single server, the other for a cluster", "One is a weaker form of the other one", "One is about the newest value, the other about transactions", "One is about transactions, the other about the newest value"],
   ans:2, exp:"Linearizability is about single objects in real time. Serializability says that transactions behave as if they ran one by one, in some order."},

  {cat:"Consistency", q:"What does a bounded staleness guarantee promise?",
   opts:["A read returns any value that has ever been written", "A read always returns the newest value of all replicas", "A read is at most a certain time or number of versions behind", "A read waits until all of the writes have finished"],
   ans:2, exp:"It lies between strong and eventual consistency. It fits when slightly old data is fine, but very old data is not."},

  {cat:"Coordination", q:"What is a lease?",
   opts:["A lock that ends by itself after a time", "A lock that only the leader can give back", "A lock that is stored in a local file", "A lock that several nodes can hold together"],
   ans:0, exp:"If the owner dies, the lease runs out and others can go on. The owner must renew it in time and stop its work when it cannot."},

  {cat:"Coordination", q:"Why is ZooKeeper or etcd not a good place for user data?",
   opts:["They store data only in memory and never on disk", "They lose the data as soon as one of the nodes fails", "All writes go through one leader, and data should stay small", "They cannot tell a client when some value has changed"],
   ans:2, exp:"They are made for small, important data, such as leaders, settings and locks. Each write needs a majority."},

  {cat:"Coordination", q:"A cluster uses gossip. How fast does news reach all N nodes?",
   opts:["In exactly one round", "In about N squared rounds", "In about N rounds", "In about log N rounds"],
   ans:3, exp:"Each round, the number of nodes that know the news roughly doubles. So 1,000 nodes need only around ten rounds or a few more."},

  {cat:"Coordination", q:"How do you stop an old leader that wakes up and still writes?",
   opts:["Ask the old leader to delete its data when it wakes up", "Give each leader a higher number, and refuse lower ones", "Give each leader more time before it is replaced", "Block all writes for one hour after each election"],
   ans:1, exp:"The number is called epoch, term or fencing token. Storage and followers accept only the highest one that they have seen."},

  {cat:"Coordination", q:"What is a quorum read good for in a cluster with a leader?",
   opts:["Making the followers forget old entries", "Making the read faster than one from memory", "Making a backup while the cluster is running", "Making sure that the leader is still the leader"],
   ans:3, exp:"An old leader that was cut off may still answer with old data. Before it answers, it asks a majority whether it is still in charge."},
];
