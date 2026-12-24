// Built by convert_terminology.js from docs/systemdesignterminology.md.
window.TERMS = [
 {
  "id": 1,
  "name": "Distributed Systems",
  "terms": [
   {
    "name": "Distributed System",
    "desc": "A system where components run on multiple networked machines, communicating and coordinating their actions by passing messages to appear as a single coherent system. This architecture prevents single points of failure, allows horizontal scaling, and handles large workloads. However, it introduces significant challenges like network partitions, latency, clock skew, and the complexity of maintaining consensus across nodes."
   },
   {
    "name": "Node",
    "desc": "An individual machine, virtual machine, or software process that runs on a physical server and participates in a distributed network. Each node operates with its own CPU, memory, and storage, processing requests and communicating via networking protocols. Nodes coordinate with one another to execute tasks, maintain state, or replicate data under specific roles such as leaders or followers."
   },
   {
    "name": "Cluster",
    "desc": "A group of interconnected nodes working together as a single, unified computing resource to handle high volumes of traffic or data. Clusters provide redundancy and high availability; if one node in the cluster fails, other nodes take over its load without causing downtime. Clustering requires complex management tools for load balancing, cluster membership, and failover orchestration."
   },
   {
    "name": "Consensus",
    "desc": "The process by which distributed nodes agree on a single data value or state of the system, even when some nodes are faulty or offline. Achieving consensus is critical for maintaining consistency in actions like leader election, transaction commits, and distributed lock management. Algorithms like Paxos and Raft are used to guarantee consensus under different assumptions about network reliability."
   },
   {
    "name": "Leader Election",
    "desc": "The mechanism by which nodes in a cluster dynamically designate one node as the central coordinator (leader) to manage state updates and replicate logs. If the active leader fails or becomes unreachable, the remaining nodes start a new election round to appoint a new leader. This process ensures the cluster continues to function correctly without human intervention."
   },
   {
    "name": "Raft",
    "desc": "A consensus algorithm designed to be easier to understand and implement than classical Paxos, decomposing consensus into leader election, log replication, and safety. Raft operates by electing a single leader node that takes sole responsibility for managing the replicated log and coordinating state machines. It guarantees that as long as a majority of nodes are running, the system will remain operational."
   },
   {
    "name": "Paxos",
    "desc": "A family of foundational consensus protocols designed to solve the problem of agreement among a group of unreliable or noisy nodes. Paxos ensures that only a single value is chosen among proposed values, guaranteeing safety even in the presence of network partitions and message losses. Despite its mathematical elegance, Paxos is notoriously difficult to implement and understand in practical engineering."
   },
   {
    "name": "Quorum",
    "desc": "The minimum number of active nodes in a distributed system that must participate in and agree on an operation (like read or write) for it to be considered valid. Utilizing quorums prevents conflicting updates in the event of network partitions by requiring a strict majority of nodes (e.g., `(N/2) + 1`). This mathematical threshold ensures overlap between the read set and the write set."
   },
   {
    "name": "Split Brain",
    "desc": "A failure state in a cluster where a network partition splits the nodes into two or more isolated segments, and each segment mistakenly believes the other has failed. If both segments elect a leader and begin accepting writes independently, the system's data will diverge, leading to severe corruption. Mitigations include requiring a strict quorum majority to elect leaders."
   },
   {
    "name": "Gossip Protocol",
    "desc": "A peer-to-peer communication method inspired by the spread of social rumors, where nodes periodically transmit state updates to a set of randomly selected peers. Through successive rounds of local sharing, information eventually propagates across the entire network in logarithmic time. This protocol is highly decentralized, resilient to node failures, and ideal for cluster membership tracking."
   },
   {
    "name": "Heartbeat",
    "desc": "A periodic message or signal sent from one node to another (usually from followers to a leader, or between peers) to announce that it is still active. If a node fails to receive a heartbeat within a predefined timeout window, it assumes the sender has crashed or is unreachable. This mechanism triggers fallback procedures like initiating a new leader election."
   },
   {
    "name": "Failure Detection",
    "desc": "The subsystem in a distributed network responsible for determining whether a remote node has crashed, hung, or become disconnected. Because network delays are indistinguishable from crashed nodes, failure detectors must balance speed (detecting crashes quickly) with accuracy (avoiding false alarms). They typically rely on heartbeat intervals and adaptive timeouts."
   },
   {
    "name": "Clock Skew",
    "desc": "The difference in time readings between physical clocks on different physical servers in a distributed system. Due to hardware variations, temperature fluctuations, and network jitters, clocks naturally drift away from each other and from true time. Clock skew makes ordering events by physical timestamps highly unreliable, necessitating logical or vector clocks."
   },
   {
    "name": "Vector Clock",
    "desc": "A logical clock mechanism used to track causal relationships between events in a distributed system without relying on physical time. A vector clock is represented as an array of logical counters, with each entry corresponding to a specific node in the system. By comparing vector clock states, developers can determine if one event causally preceded another or if they occurred concurrently."
   },
   {
    "name": "Lamport Clock",
    "desc": "A simple logical clock algorithm that establishes a partial ordering of events in a distributed system by incrementing a local counter. When a node performs a local event, it increments its counter, and when it sends a message, it includes its current clock value. The receiver updates its own clock to be greater than the received value, ensuring causality is preserved."
   },
   {
    "name": "Distributed Lock",
    "desc": "A synchronization primitive used to coordinate access to a shared resource among multiple processes or threads running on different machines. It guarantees mutual exclusion, ensuring that only one worker can execute a critical section at any given time. Systems like Redis (Redlock) or ZooKeeper are commonly used to implement distributed locking."
   },
   {
    "name": "Lease",
    "desc": "A time-bound contract granting a client exclusive access to a resource for a specified duration, after which it automatically expires. Leases solve the problem of a lock holder crashing and holding the lock indefinitely, which would block the entire system. The client must periodically renew the lease to maintain access, otherwise it falls back to others."
   },
   {
    "name": "Fencing Token",
    "desc": "A monotonically increasing number associated with a lock that is passed along with every write request to a shared storage system. When a client acquires a lock, it receives a new fencing token, and the storage system rejects any incoming writes with older tokens. This prevents stale clients (delayed by GC pauses or network lags) from corrupting state."
   },
   {
    "name": "Distributed Transaction",
    "desc": "A set of database operations that span multiple physical nodes or separate services but must execute atomically as a single unit of work. It adheres to the ACID properties, meaning that either all database nodes commit their changes, or they all roll back. Implementing these transactions is highly complex and negatively impacts system performance."
   },
   {
    "name": "Two-Phase Commit (2PC)",
    "desc": "A classic distributed protocol that ensures atomicity by splitting a transaction into a voting phase and a commit phase. A central coordinator asks all participating databases if they are ready to commit; if all vote yes, the coordinator instructs them to execute the write. If any node votes no or fails to respond, the transaction is aborted globally."
   },
   {
    "name": "Three-Phase Commit (3PC)",
    "desc": "An improvement over the Two-Phase Commit protocol that removes the blocking behavior of 2PC when the coordinator fails. It introduces an intermediate \"pre-commit\" phase and uses timeout transitions to allow participants to safely progress even if the coordinator crashes. Despite solving 2PC's blocking issue, it is rarely used due to network partition vulnerability."
   },
   {
    "name": "CAP Theorem",
    "desc": "A fundamental theorem stating that a distributed data store can simultaneously provide at most two of three guarantees: Consistency, Availability, and Partition Tolerance. Since network partitions are inevitable in real-world hardware, systems must choose between consistency (returning errors or waiting) and availability (returning stale data)."
   },
   {
    "name": "PACELC",
    "desc": "An extension of the CAP theorem stating that even when a system is running normally without network partitions (P), there is still a trade-off. The system must choose between latency (L) and consistency (C) when responding to reads and writes. It provides a more comprehensive framework for classifying modern distributed databases."
   },
   {
    "name": "Availability",
    "desc": "A metric indicating the percentage of time a distributed system is operational and able to successfully process incoming requests. High availability is achieved through redundancy, load balancing, automatic failover mechanisms, and eliminating single points of failure. It is typically expressed in \"nines,\" such as 99.99% availability (about 52 minutes of downtime yearly)."
   },
   {
    "name": "Consistency",
    "desc": "In distributed systems, this refers to the guarantee that all nodes see the same data at the same time. When a write operation completes, any subsequent read operation across the entire cluster must return that updated value or a newer one. Achieving strong consistency requires synchronous coordination, which increases request latency."
   },
   {
    "name": "Partition Tolerance",
    "desc": "The capacity of a distributed system to continue operating and serving requests even when communication links between nodes fail. A partition-tolerant system gracefully handles message drops, delays, or splits without crashing or losing data integrity. This is a non-negotiable requirement for systems running on multi-datacenter clouds."
   },
   {
    "name": "Strong Consistency",
    "desc": "A consistency model where any read operation is guaranteed to return the absolute latest written value, regardless of which replica is queried. This model requires immediate replication and synchronization across all nodes before a write is confirmed to the client. While it simplifies application logic, it severely limits write performance and availability."
   },
   {
    "name": "Weak Consistency",
    "desc": "A relaxed consistency model where the system does not guarantee that subsequent reads will return the most recently written data. Replicas are updated asynchronously in the background, and clients may read stale data for an indefinite period. This model is chosen to maximize write throughput and minimize response latency."
   },
   {
    "name": "Eventual Consistency",
    "desc": "A popular weak consistency model where, if no new updates are made to a data item, all replicas will eventually converge to the same value. Eventual consistency is highly scalable and is used in systems like DNS, Amazon DynamoDB, and Apache Cassandra. It allows fast local writes while syncing updates asynchronously."
   },
   {
    "name": "Causal Consistency",
    "desc": "A consistency model that guarantees operations that are causally related are seen in the same order by every node in the system. For instance, if a user replies to a post, the reply should never be visible before the original post is displayed. Operations that are concurrent and unrelated have no ordering guarantees."
   },
   {
    "name": "Linearizability",
    "desc": "A strong safety property ensuring that all operations appear to execute atomically at a specific point in time between their invocation and completion. It provides the illusion that there is only a single copy of the data, and all reads and writes are perfectly ordered. Achieving linearizability requires expensive consensus protocols."
   },
   {
    "name": "Sequential Consistency",
    "desc": "A consistency model where all nodes see all operations in the same sequence, but that sequence might not match their exact real-time ordering. It ensures that the execution sequence of each individual process is preserved in the global order. It is slightly weaker than linearizability but easier to implement in hardware."
   },
   {
    "name": "Read Repair",
    "desc": "A background synchronization mechanism where stale data detected during a client read operation is corrected on the fly. When a client reads from multiple replicas and detects a mismatch, the database updates the lagging replicas with the newest version. This reduces the performance overhead of proactive consistency checks."
   },
   {
    "name": "Anti Entropy",
    "desc": "A continuous, background synchronization process that compares replica states to find and resolve discrepancies. Replicas exchange data summaries, such as Merkle trees, to quickly identify differing records without scanning the entire dataset. It ensures that even cold data (rarely read) eventually becomes consistent."
   }
  ],
  "img": "images/systemdesignterminology/DistributedSystems.webp"
 },
 {
  "id": 2,
  "name": "Scalability",
  "terms": [
   {
    "name": "Horizontal Scaling",
    "desc": "The practice of scaling a system by adding more machines or nodes to the existing pool, distributing the load across them. It is highly scalable and cost-effective using commodity hardware, avoiding the limits of a single machine. However, it introduces complex networking, data partitioning, and consistency issues."
   },
   {
    "name": "Vertical Scaling",
    "desc": "The process of adding more power (such as CPU, RAM, or storage) to an existing single server. It is simple to implement since it requires no architectural changes to code or databases. The primary drawback is the hard physical ceiling of hardware limits and the risk of a single point of failure."
   },
   {
    "name": "Auto Scaling",
    "desc": "A cloud computing feature that dynamically adjusts the number of active server instances in response to real-time traffic demand. It monitors key metrics like CPU utilization or request queue length to spin up or terminate instances. This ensures application availability while minimizing operational costs during low-traffic periods."
   },
   {
    "name": "Elasticity",
    "desc": "The ability of a system to automatically commission and decommission resources in real time to match fluctuating workloads. Unlike simple scalability, elasticity focuses on the speed and efficiency with which resource allocation adjusts to demand. It prevents both resource starvation during traffic spikes and waste during idle hours."
   },
   {
    "name": "Throughput",
    "desc": "The rate at which a system processes requests, transactions, or data transfer over a specific time window. Typically measured in QPS (queries per second), RPS, or bits per second, it represents the system's processing capacity. Maximizing throughput often requires optimizing locks, bottlenecks, and parallel processing capabilities."
   },
   {
    "name": "Latency",
    "desc": "The duration of time it takes for a single request to travel from the client, get processed by the server, and return the response. It is a critical user experience metric, distinct from throughput (a system can have high throughput but poor latency). Reducing latency involves caching, network optimization, and database indexing."
   },
   {
    "name": "P99 Latency",
    "desc": "A performance metric representing the latency threshold under which 99% of all processed requests fall. It isolates the worst 1% of response times, helping engineers detect performance degradation that affects tail users. Optimizing P99 latency usually involves resolving garbage collection pauses or resource contention."
   },
   {
    "name": "P95 Latency",
    "desc": "The response time threshold within which 95% of a system's requests are successfully completed. It provides a more representative view of normal system performance than P99 while filtering out extreme outliers. It is widely used in Service Level Objectives (SLOs) to define acceptable user experiences."
   },
   {
    "name": "Tail Latency",
    "desc": "The high-percentile latencies (such as P99, P99.9, or P99.99) that characterize the slowest requests in a system. Tail latency is critical in large-scale architectures because a single web page may make hundreds of internal service calls, amplifying tail delays. Mitigating tail latency requires request hedging or speculative retries."
   },
   {
    "name": "Bottleneck",
    "desc": "The component or resource in a system that has the lowest capacity and limits the overall performance and throughput. Bottlenecks can occur in CPU, RAM, disk I/O, network bandwidth, or database lock contention. Identifying bottlenecks involves profiling the application and monitoring resource utilization under load."
   },
   {
    "name": "Resource Saturation",
    "desc": "A state where a system resource (such as CPU, memory, disk queue, or network bandwidth) is fully utilized at 100% capacity. Once a resource is saturated, incoming tasks must wait in queues, causing latency to spike exponentially. Monitoring saturation helps teams scale services proactively before systems crash."
   },
   {
    "name": "Capacity Planning",
    "desc": "The systematic process of forecasting future resource requirements (like servers, storage, and bandwidth) based on projected user growth. It involves measuring current load patterns, estimating upcoming demands, and budgeting hardware acquisitions. Proper capacity planning prevents sudden outages and controls infrastructure costs."
   },
   {
    "name": "Performance Testing",
    "desc": "A quality assurance practice focused on determining how a system performs in terms of speed, responsiveness, and stability under a particular workload. It acts as an umbrella term for testing methodologies like load, stress, and spike testing. It validates whether the system meets performance requirements before production deployment."
   },
   {
    "name": "Load Testing",
    "desc": "The practice of subjecting a system to its expected real-world traffic volume to measure performance and behavior. It helps verify if the application can handle normal production loads without degrading latency or throwing errors. It is crucial for validating system stability during peak business hours."
   },
   {
    "name": "Stress Testing",
    "desc": "An extreme testing methodology where the system is pushed far beyond its designed capacity limits until it breaks. The goal is to observe how the system fails (does it degrade gracefully or crash spectacularly?) and to find the absolute breaking point. It reveals hidden memory leaks, race conditions, and resource leaks."
   },
   {
    "name": "Spike Testing",
    "desc": "A performance test where load is suddenly and drastically increased to see how the system handles instant traffic bursts. It simulates scenarios like a flash sale, breaking news, or a viral social media post. It tests the speed and effectiveness of auto-scaling, caching, and rate-limiting."
   },
   {
    "name": "Soak Testing",
    "desc": "A long-duration performance test where the system runs under a sustained, normal load for hours, days, or even weeks. It is primarily designed to detect slow memory leaks, database connection leaks, and resource exhaustion that only appear over time. It ensures long-term operational stability and reliability."
   },
   {
    "name": "Benchmarking",
    "desc": "The process of running standardized tests to compare the performance of a system or component against a known baseline or competitor. It provides quantitative metrics (like execution time, CPU cycles, or memory usage) under controlled conditions. Benchmarking helps in selecting technologies or measuring code optimization impact."
   }
  ],
  "img": "images/systemdesignterminology/ScalabilityConcepts.webp"
 },
 {
  "id": 3,
  "name": "Load Balancing",
  "terms": [
   {
    "name": "Load Balancer",
    "desc": "A critical hardware or software component that sits between clients and backend servers, distributing incoming network traffic. It prevents any single server from becoming a bottleneck, improves availability by routing around failed nodes, and optimizes resource utilization. Load balancers can operate at different OSI layers, such as Layer 4 or Layer 7."
   },
   {
    "name": "Reverse Proxy",
    "desc": "A gateway server that intercepts client requests, forwards them to backend servers, and returns the response as if it originated from the proxy itself. It acts as an intermediary, shielding internal network architecture, handling SSL/TLS termination, and providing caching and compression. Unlike a forward proxy, it protects servers rather than clients."
   },
   {
    "name": "Layer 4 Load Balancer",
    "desc": "A load balancer that operates at the transport level (TCP/UDP), routing traffic based on IP addresses and port numbers without inspecting the application-layer payload. It is extremely fast and computationally efficient because it does not decrypt or read HTTP headers. However, it cannot perform content-aware routing or cookie-based persistence."
   },
   {
    "name": "Layer 7 Load Balancer",
    "desc": "An application-level load balancer that makes routing decisions based on the content of the request, such as HTTP headers, cookies, URLs, or query parameters. This allows smart routing (e.g., sending image requests to an image server) and SSL termination. It requires more CPU and memory than Layer 4 due to payload parsing."
   },
   {
    "name": "Round Robin",
    "desc": "A simple load balancing algorithm that distributes client requests sequentially and evenly across a pool of backend servers. Once it reaches the last server in the list, it loops back to the first. It is easy to implement but assumes all servers have equal hardware specifications and all requests consume equal resources."
   },
   {
    "name": "Weighted Round Robin",
    "desc": "An extension of the round robin algorithm where each backend server is assigned a weight based on its processing capacity. Servers with higher specifications receive a proportionally larger share of requests. This ensures that more powerful servers are utilized fully while preventing weaker ones from being overwhelmed."
   },
   {
    "name": "Least Connections",
    "desc": "A dynamic load balancing algorithm that routes incoming requests to the backend server with the fewest active client connections. It is highly effective for workloads where requests vary significantly in processing time and resource consumption. This prevents a single server from getting bogged down by multiple long-running requests."
   },
   {
    "name": "Consistent Hashing",
    "desc": "A hashing algorithm that maps both incoming keys and backend servers to a virtual ring space. When a node is added or removed from the cluster, it only requires remapping a small fraction of keys (roughly `K/N`), minimizing cache invalidation. It is the foundation of distributed caches, databases, and load balancers."
   },
   {
    "name": "Sticky Sessions",
    "desc": "A load balancing feature that directs all subsequent requests from a specific client to the same backend server for the duration of the session. It is typically implemented using client cookies or IP hashing. While it simplifies session management in non-distributed apps, it hinders scaling and load distribution."
   },
   {
    "name": "Health Checks",
    "desc": "Periodic monitoring probes sent by a load balancer to verify the status and responsiveness of backend servers. If a server fails to respond correctly within a set threshold, the load balancer marks it as unhealthy and stops routing traffic to it. Once the server recovers, it is automatically reintegrated into the pool."
   },
   {
    "name": "Active-Passive",
    "desc": "A redundancy configuration where one primary node handles all traffic while a secondary node remains on standby, replicating the primary's state. If the primary node fails, the system automatically detects the outage and redirects all traffic to the passive standby node. It prevents total system downtime but leaves standby resources idle."
   },
   {
    "name": "Active-Active",
    "desc": "A high-availability setup where two or more nodes simultaneously process incoming traffic and share the workload. It provides both horizontal load distribution and automatic redundancy, as the remaining active nodes absorb the load if one fails. This configuration requires complex state synchronization to avoid conflicts."
   }
  ],
  "img": "images/systemdesignterminology/LoadBalancing.webp"
 },
 {
  "id": 4,
  "name": "Reliability & Resilience",
  "terms": [
   {
    "name": "Fault Tolerance",
    "desc": "The structural property of a system that allows it to continue operating correctly even in the event of hardware or software component failures. It relies on redundancy, isolation, and graceful recovery paths to ensure that individual failures do not cascade into system-wide outages. It is a key requirement for mission-critical systems."
   },
   {
    "name": "Reliability",
    "desc": "The mathematical probability that a system will perform its required function correctly under specified conditions for a defined duration of time. Unlike availability, which measures uptime, reliability focuses on the correctness and consistency of outputs. Highly reliable systems minimize defects, data corruption, and silent errors."
   },
   {
    "name": "High Availability",
    "desc": "A system design standard aimed at ensuring a high level of operational uptime, often measured in percentages (e.g., 99.999% uptime). It is achieved by eliminating single points of failure, deploying redundant hardware, and automated monitoring and failover. High availability guarantees the service is accessible when users need it."
   },
   {
    "name": "Redundancy",
    "desc": "The intentional duplication of critical components, functions, or data paths in a system to provide backup support in case of failure. Redundancy can be active (multiple nodes sharing load) or passive (standby nodes waiting for failover). It is the primary mechanism for achieving high availability and fault tolerance."
   },
   {
    "name": "Failover",
    "desc": "The automated operational process of switching traffic from a failed primary system or database node to a standby secondary node. Failover must be fast and reliable to minimize service disruption, and it often involves updating DNS records or load balancer targets. Care must be taken to prevent split-brain scenarios during transition."
   },
   {
    "name": "Graceful Degradation",
    "desc": "A design philosophy where a system continues to operate with reduced functionality during partial failures rather than crashing completely. For example, if a recommendation service fails, an e-commerce site might show static popular items instead of throwing a 500 error. It prioritizes core user flows under stress."
   },
   {
    "name": "Circuit Breaker",
    "desc": "A resilience pattern that prevents an application from repeatedly calling a failing downstream service. It transitions through three states: Closed (normal operations), Open (calls fail fast immediately to save resources), and Half-Open (sends test requests to check recovery). It protects the system from cascading resource exhaustion."
   },
   {
    "name": "Retry Pattern",
    "desc": "An error-handling strategy where an application automatically re-attempts a failed operation, such as a network request or database write. It assumes the failure is transient and will resolve shortly. To prevent overloading downstream services, retries should be capped and combined with delay intervals."
   },
   {
    "name": "Exponential Backoff",
    "desc": "A retry delay strategy where the wait time between successive attempts increases exponentially (e.g., 1s, 2s, 4s, 8s). This prevents an application from hammering an already struggling dependency or database. It gives the downstream service breathing room to recover from temporary overloads."
   },
   {
    "name": "Jitter",
    "desc": "The practice of adding random noise or variation to retry delay intervals in exponential backoff algorithms. If multiple client requests fail simultaneously, jitter prevents them from retrying at the exact same synchronized times. This breaks up \"thundering herd\" patterns and smooths out traffic spikes."
   },
   {
    "name": "Timeout",
    "desc": "The maximum duration of time a system is willing to wait for an external request or operation to complete before aborting it. Setting aggressive, realistic timeouts prevents threads or connections from hanging indefinitely on stalled dependencies. It ensures resources are freed up to handle other requests."
   },
   {
    "name": "Bulkhead",
    "desc": "An architectural pattern named after the physical compartments in ships that isolate leaks to prevent sinking. In software, it partitions resources (like thread pools, databases, or processes) so that a failure in one area does not exhaust resources in another. It prevents localized failures from taking down the entire system."
   },
   {
    "name": "Backpressure",
    "desc": "A flow-control mechanism where a downstream service signals to upstream producers that it is overwhelmed and cannot handle more data. This forces the producer to slow down message generation, buffer requests, or drop non-essential traffic. It prevents memory exhaustion and crashes in high-throughput systems."
   },
   {
    "name": "Load Shedding",
    "desc": "A defensive strategy where an overloaded server deliberately drops or rejects incoming requests (e.g., returning HTTP 503 Service Unavailable) to protect itself. By shedding excess load, the server remains responsive and stable for the requests it does accept, rather than degrading or crashing for all users."
   },
   {
    "name": "Rate Limiting",
    "desc": "A security and traffic control mechanism that restricts the number of requests a client can make within a specified time window. It is implemented to prevent API abuse, mitigate DDoS attacks, and protect backend resource availability. Common algorithms include Token Bucket and Leaky Bucket."
   },
   {
    "name": "Throttling",
    "desc": "The temporary reduction in performance or throughput imposed on a user, API client, or process when resource consumption limits are exceeded. Unlike rate limiting, which rejects requests, throttling may queue and slow down request processing. It helps maintain system stability under sudden spikes."
   },
   {
    "name": "Dead Letter Queue",
    "desc": "A specialized message queue where invalid, corrupt, or unprocessable messages (poison pills) are sent for isolated storage. When a consumer fails to process a message after multiple retries, it routes it to the DLQ to prevent blocking the main queue. It allows developers to debug issues later."
   },
   {
    "name": "Poison Pill Message",
    "desc": "A message in a queue that cannot be successfully processed by consumers, regardless of how many times it is retried. If not handled, it will repeatedly crash consumers or block the queue indefinitely, stalling processing. System designs must identify and move poison pills to a dead letter queue."
   }
  ],
  "img": "images/systemdesignterminology/ReliabilityAndResilience.webp"
 },
 {
  "id": 5,
  "name": "Database Fundamentals",
  "terms": [
   {
    "name": "ACID",
    "desc": "A set of properties that guarantee database transactions are processed reliably: Atomicity, Consistency, Isolation, and Durability. It is the gold standard for relational databases, ensuring data integrity in financial or transactional systems. Adhering to ACID requires locks, write-ahead logs, and rigorous concurrency control."
   },
   {
    "name": "BASE",
    "desc": "An alternative database design philosophy optimized for high scalability and availability: Basically Available, Soft state, and Eventual consistency. It is commonly adopted by NoSQL databases that trade strict consistency for performance. BASE assumes state can drift temporarily but will eventually reconcile."
   },
   {
    "name": "Transaction",
    "desc": "A logical unit of database work containing one or more SQL statements or operations that must be executed as an all-or-nothing unit. If all statements succeed, the transaction is committed; if any fail, the database rolls back all changes. It ensures data remains in a valid state despite crashes."
   },
   {
    "name": "Commit",
    "desc": "The database command that permanently saves all changes made during a transaction to non-volatile storage, making them visible to other connections. Once committed, the transaction's changes cannot be rolled back, satisfying the durability guarantee. Commits typically trigger a flush of the write-ahead log to disk."
   },
   {
    "name": "Rollback",
    "desc": "The database operation that aborts the current transaction and undoes all modifications made since the transaction began. It restores the database to the exact state it was in before the transaction started. It is crucial for handling application errors, timeouts, or deadlock detection."
   },
   {
    "name": "Isolation",
    "desc": "The transaction property defining the degree to which concurrently executing transactions are shielded from each other's intermediate state. It prevents database anomalies like dirty reads, non-repeatable reads, and phantom reads. Higher isolation levels (like Serializable) guarantee correctness but limit concurrency."
   },
   {
    "name": "Durability",
    "desc": "The guarantee that once a transaction is successfully committed, its changes will persist and survive any subsequent system crash or power outage. This is typically achieved by writing transaction logs to non-volatile storage (like disk SSDs) before confirming success. It is the 'D' in the ACID transaction model."
   },
   {
    "name": "Atomicity",
    "desc": "The transaction property ensuring that all operations within a transaction are treated as a single, indivisible unit of work. Either all operations execute successfully, or the entire transaction is aborted and rolled back with zero side effects. It prevents partial database updates that corrupt business logic."
   },
   {
    "name": "Concurrency Control",
    "desc": "The set of mechanisms used by a database management system to coordinate concurrent operations while preserving consistency. It prevents conflicts and data anomalies when multiple users read and write to the same records simultaneously. Techniques include locking, timestamp ordering, and MVCC."
   },
   {
    "name": "Locking",
    "desc": "A concurrency control mechanism where a database resource (row, table, or index) is locked to prevent other transactions from modifying it. Locks can be shared (read locks) or exclusive (write locks). While locking guarantees consistency, it can lead to deadlocks and latency issues."
   },
   {
    "name": "Optimistic Locking",
    "desc": "A concurrency control strategy that assumes conflicts are rare and allows transactions to read and write without acquiring locks. At commit time, the system checks if the data was modified by another transaction (often using a version column). If a conflict is detected, the transaction aborts and retries."
   },
   {
    "name": "Pessimistic Locking",
    "desc": "A concurrency control strategy that assumes conflicts are highly likely and locks resources immediately when they are accessed. Other transactions attempting to access the locked resource are blocked until the lock holder commits or rolls back. It prevents conflicts but reduces system throughput."
   },
   {
    "name": "MVCC",
    "desc": "Multi-Version Concurrency Control; a database design where each write creates a new version of the data instead of overwriting the old record. This allows read transactions to access a consistent snapshot of the data without blocking write transactions, maximizing concurrency."
   },
   {
    "name": "Snapshot Isolation",
    "desc": "A concurrency control isolation level where each transaction reads data from a consistent snapshot of the database captured when the transaction started. The transaction only commits if its writes do not conflict with any concurrent updates made since its snapshot. It prevents dirty and non-repeatable reads."
   },
   {
    "name": "Serializable Isolation",
    "desc": "The highest and most stringent isolation level defined by the SQL standard. It guarantees that the concurrent execution of transactions produces the exact same state as if they were executed one after another in a serial sequence. It eliminates all concurrency anomalies but has the lowest throughput."
   },
   {
    "name": "Dirty Read",
    "desc": "A database anomaly occurring when a transaction reads data that has been modified by another concurrent transaction but is not yet committed. If that write transaction is subsequently aborted and rolled back, the reading transaction will have operated on invalid, non-existent data."
   },
   {
    "name": "Non Repeatable Read",
    "desc": "A database anomaly where a transaction reads the same row twice within its execution and gets different values. This happens because another concurrent transaction successfully modified and committed changes to that row in the interim. It is prevented by Repeatable Read or higher isolation."
   },
   {
    "name": "Phantom Read",
    "desc": "A database anomaly where a transaction executes a query returning a set of rows, but when re-running the query, it gets a different set of rows. This occurs because another concurrent transaction inserted or deleted matching rows and committed. It is prevented by Serializable isolation."
   }
  ],
  "img": "images/systemdesignterminology/DatabaseFundamentals.webp"
 },
 {
  "id": 6,
  "name": "Database Scaling",
  "terms": [
   {
    "name": "Replication",
    "desc": "The practice of copying data across multiple database servers to improve read performance, provide high availability, and protect against data loss. Replication can be synchronous (waiting for all nodes) or asynchronous (delayed updates). It is critical for scaling out read-heavy applications."
   },
   {
    "name": "Primary Replica",
    "desc": "The primary node in a database cluster that is responsible for handling all write operations and updates. It serializes updates and propagates them to secondary nodes (followers) for replication. In many setups, the primary can also handle read traffic."
   },
   {
    "name": "Leader Follower",
    "desc": "A replication architecture where one node (leader) accepts writes and coordinates log updates, while other nodes (followers) replicate those changes. Follower nodes serve read requests to offload the leader, and one of them is promoted to leader if the primary crashes."
   },
   {
    "name": "Multi Leader",
    "desc": "A database replication model where multiple nodes accept write operations and act as masters. Updates made to different leaders are synchronized asynchronously, requiring conflict resolution strategies (like last-write-wins or custom merge rules) when concurrent modifications conflict."
   },
   {
    "name": "Multi Primary",
    "desc": "An architectural configuration where all database nodes in a cluster can accept read and write requests simultaneously. It offers high write availability and load distribution but introduces extreme complexity in resolving write conflicts and maintaining cluster consistency."
   },
   {
    "name": "Read Replica",
    "desc": "A read-only database instance that replicates data from the primary database node, used exclusively to handle query traffic. By offloading read queries (like reports or search) from the primary node, it preserves the primary's resources for write transactions."
   },
   {
    "name": "Sharding",
    "desc": "A database partitioning technique that horizontally splits data across multiple independent database engines. The data is partitioned using a shard key (such as user ID), ensuring specific records live on specific physical database nodes. Sharding allows infinite scaling of storage and write throughput."
   },
   {
    "name": "Partitioning",
    "desc": "The general process of dividing a database's tables or datasets into smaller, more manageable subsets. Partitioning can be horizontal (splitting rows) or vertical (splitting columns). It improves query performance and index maintenance by narrowing the search scope on disk."
   },
   {
    "name": "Vertical Partitioning",
    "desc": "Splitting a database table by columns, grouping frequently accessed columns together in one table and rarely used columns in another. It reduces the physical disk space scanned per query and optimizes I/O, especially in analytical databases (OLAP)."
   },
   {
    "name": "Horizontal Partitioning",
    "desc": "Splitting a database table by rows, storing different groups of rows in separate physical tables or nodes. For example, old transaction logs might be archived into monthly partitions. It improves scan speeds and indexing performance for large tables."
   },
   {
    "name": "Hot Partition",
    "desc": "A performance bottleneck occurring when a specific database shard or partition receives a disproportionately high volume of read or write requests. It is usually caused by a poor choice of shard key (e.g., sorting by timestamp). It degrades overall system performance."
   },
   {
    "name": "Rebalancing",
    "desc": "The process of redistributing data shards or partitions across nodes in a database cluster when nodes are added, removed, or become overloaded. Rebalancing must be done carefully in the background to avoid excessive network overhead and application disruption."
   },
   {
    "name": "Federation",
    "desc": "A database scaling pattern where a single monolithic database is split into separate databases based on functional business domains (e.g., Users DB, Orders DB). It reduces the size of each database, but breaks referential integrity and makes cross-domain queries complex."
   },
   {
    "name": "Denormalization",
    "desc": "The intentional design practice of adding redundant data or pre-aggregating values in a database schema to speed up reads. It trades off write performance and storage efficiency to eliminate costly tables joins during query execution. It requires careful sync mechanisms."
   },
   {
    "name": "Materialized View",
    "desc": "A precomputed database object containing the results of a query that is physically stored on disk and refreshed periodically. Unlike standard views, which run dynamically on every query, materialized views provide sub-millisecond read times for complex aggregations."
   }
  ],
  "img": "images/systemdesignterminology/DatabaseScalingAndManagement.webp"
 },
 {
  "id": 7,
  "name": "Storage Systems",
  "terms": [
   {
    "name": "SSD",
    "desc": "Solid State Drive; a non-volatile storage device that uses flash memory to store data, offering extremely fast random read and write speeds. Since SSDs have no moving mechanical parts, they have near-zero seek latency, making them ideal for high-throughput transactional databases."
   },
   {
    "name": "HDD",
    "desc": "Hard Disk Drive; a traditional magnetic storage device that uses spinning platters and read/write heads to store data. While HDDs offer high storage capacity at a low cost per gigabyte, they suffer from mechanical latency and slow random access speeds, making them best for backups."
   },
   {
    "name": "WAL",
    "desc": "Write-Ahead Log; an append-only transaction log where all database modifications are written to disk before they are applied to the actual data pages. WAL guarantees durability and atomicity by allowing the database to reconstruct committed state in the event of a crash."
   },
   {
    "name": "LSM Tree",
    "desc": "Log-Structured Merge-Tree; a write-optimized data structure that batches writes in memory (MemTable) and flushes them to sequential files on disk (SSTables). It avoids expensive random disk writes, making it the core storage engine for databases like Cassandra and RocksDB."
   },
   {
    "name": "SSTable",
    "desc": "Sorted String Table; an immutable storage file format that contains sorted key-value pairs. SSTables are the building blocks of LSM Tree storage engines; since they are sorted, they allow efficient binary search lookups and sequential merging during compaction phases."
   },
   {
    "name": "B-Tree",
    "desc": "A self-balancing search tree data structure designed for disk storage, maintaining sorted data and allowing logarithmic search, insertion, and deletion times. B-Trees are highly optimized for disk access because each node can have hundreds of children, minimizing disk reads."
   },
   {
    "name": "B+ Tree",
    "desc": "A variation of the B-Tree where all actual data records are stored exclusively in the leaf nodes, while internal nodes only store routing keys. Leaf nodes are linked sequentially, which dramatically improves range scan performance and index traversal efficiency."
   },
   {
    "name": "Compaction",
    "desc": "A background clean-up process in LSM Tree databases that merges multiple SSTables, discards deleted records (marked by tombstones), and removes duplicate updates. Compaction is essential for reclaiming disk space and maintaining fast read search speeds."
   },
   {
    "name": "Bloom Filter",
    "desc": "A space-efficient probabilistic data structure used to test whether an element is a member of a set. It can return false positives (indicating an item is in the set when it isn't) but never false negatives, allowing databases to skip reading SSTables if a key is missing."
   },
   {
    "name": "Segment",
    "desc": "A fixed-size, immutable write-ahead log file or data chunk in storage systems. When the current active segment is filled, it is closed and a new segment is opened. Immutable segments simplify concurrency, cache replication, and backup operations."
   },
   {
    "name": "MemTable",
    "desc": "An in-memory data structure (typically a sorted tree or skip list) where writes are buffered before being flushed to disk. It acts as the write buffer in LSM-based databases, providing instant write response times before sequential SSTable serialization."
   },
   {
    "name": "Immutable Data Structure",
    "desc": "A storage structure that, once written to disk, can never be modified or updated in place. Any update or deletion creates a new version of the record or appends a change to a log. This eliminates concurrency write locks and simplifies recovery."
   },
   {
    "name": "Checkpoint",
    "desc": "An operational marker in a transaction log indicating that all modified data pages in memory up to that point have been successfully flushed to disk. Checkpoints limit the amount of transaction log that must be processed during database crash recovery."
   },
   {
    "name": "Snapshot",
    "desc": "A point-in-time, read-only copy of a database or storage volume captured instantly using copy-on-write techniques. Snapshots are used for consistent backups, system cloning, and restoring data to a specific historical state without taking services offline."
   }
  ],
  "img": "images/systemdesignterminology/StorageSystems.webp"
 },
 {
  "id": 8,
  "name": "SQL Concepts",
  "terms": [
   {
    "name": "Primary Key",
    "desc": "A column or combination of columns that uniquely identifies each row in a relational database table. The database automatically creates a unique index on this key and ensures no values are null. It enforces entity integrity and acts as the target for foreign keys."
   },
   {
    "name": "Foreign Key",
    "desc": "A column that establishes and enforces a link between the data in two tables, referencing the primary key of the target table. It guarantees referential integrity, ensuring that children records cannot reference non-existent parent records, preventing orphaned data."
   },
   {
    "name": "Composite Key",
    "desc": "A primary or candidate key that consists of two or more columns combined to uniquely identify a row in a table. It is used when a single column cannot guarantee uniqueness, such as in join tables or composite entities. It increases query complexity."
   },
   {
    "name": "Unique Index",
    "desc": "A database constraint and index that prevents duplicate values from being entered into specific columns. Unlike primary keys, a table can have multiple unique indexes, and they may allow null values. They speed up search queries while enforcing data uniqueness."
   },
   {
    "name": "Clustered Index",
    "desc": "An index that determines the physical, sorted order of data rows on the database storage blocks. Because physical data can only be sorted in one way, a table can have only one clustered index (typically on the primary key), which provides extremely fast range scans."
   },
   {
    "name": "Secondary Index",
    "desc": "A non-clustered index built on table columns other than the primary key to optimize specific search queries. It contains the indexed column value and a pointer back to the actual data row on disk, requiring a double lookup unless it is a covering index."
   },
   {
    "name": "Covering Index",
    "desc": "A secondary index that contains all the columns requested by a SQL query in its index structure. By satisfying the query entirely from the index tree, the database avoids reading the physical table blocks from disk, significantly reducing disk I/O."
   },
   {
    "name": "Query Plan",
    "desc": "The step-by-step execution path generated by the database engine's query optimizer to run a SQL statement. It outlines how tables will be scanned, indexes will be used, and joins will be processed. Analyzing query plans is the primary way to optimize slow SQL."
   },
   {
    "name": "Explain Plan",
    "desc": "A diagnostic command (e.g., `EXPLAIN SELECT...`) that displays the query execution plan generated by the database optimizer. It helps developers identify bottlenecks, such as full table scans, missing indexes, or suboptimal join algorithms."
   },
   {
    "name": "Join",
    "desc": "An operation that combines fields from two or more tables in a database by matching values in shared columns. Joins can be Inner, Left, Right, or Full Outer. Optimizing joins is critical because nested join queries can cause severe CPU and disk I/O overhead."
   },
   {
    "name": "Nested Loop Join",
    "desc": "A join algorithm where the database engine loops through each row of the outer table and queries the inner table for matching rows. It is highly efficient for small datasets, especially when the inner table has a well-defined index on the join key."
   },
   {
    "name": "Hash Join",
    "desc": "A join algorithm where the database builds an in-memory hash table from the smaller table, and then scans the larger table, hashing the join keys to find matches. It is highly efficient for joining large datasets when indexes are missing."
   },
   {
    "name": "Partition Pruning",
    "desc": "A database query optimization technique where the engine skips reading partitions that do not match the query's filter conditions. For example, a query filtering for 2026 data will skip all partitions for prior years, reducing disk read I/O."
   }
  ],
  "img": "images/systemdesignterminology/SQLConcepts.webp"
 },
 {
  "id": 9,
  "name": "NoSQL Concepts",
  "terms": [
   {
    "name": "Key Value Store",
    "desc": "A simple, high-performance NoSQL database that stores data as an associative array of key-value pairs (e.g., Redis). Keys are mapped to arbitrary data blobs, and retrieval is optimized for instant O(1) lookups by key. They lack schema, relations, or complex queries."
   },
   {
    "name": "Document Database",
    "desc": "A NoSQL database that stores data as semi-structured document objects (typically JSON, BSON, or XML) rather than flat rows (e.g., MongoDB). It supports dynamic, flexible schemas, nested arrays, and sub-documents, aligning perfectly with object-oriented code."
   },
   {
    "name": "Wide Column Database",
    "desc": "A NoSQL database that stores data in rows with dynamic column sets, grouped into column families (e.g., Apache Cassandra). It partitions data horizontally using a partition key, enabling high scalability, fast writes, and massive storage capacity."
   },
   {
    "name": "Graph Database",
    "desc": "A specialized database that stores data as nodes (entities) and edges (relationships) with properties (e.g., Neo4j). It is optimized for highly connected datasets, allowing fast traversals and complex graph queries like social networks or fraud detection."
   },
   {
    "name": "Partition Key",
    "desc": "The attribute in a NoSQL database used to determine which physical node in the cluster stores a particular record. The database hashes this key to route read and write requests to the correct host, ensuring uniform data distribution across the cluster."
   },
   {
    "name": "Sort Key",
    "desc": "A secondary attribute in NoSQL databases (like DynamoDB) used to order items that share the same partition key. It enables efficient query ranges within a single partition, such as fetching all log records for a user ordered by timestamp."
   },
   {
    "name": "Global Secondary Index",
    "desc": "An index in a NoSQL database that uses a partition key and an optional sort key different from the base table's keys. It allows querying the data using alternative attributes, but is updated asynchronously, introducing eventual consistency."
   },
   {
    "name": "Local Secondary Index",
    "desc": "An index in NoSQL databases that shares the same partition key as the base table but uses a different sort key. It is updated synchronously with the base item, guaranteeing strong consistency for queries within a single partition."
   },
   {
    "name": "TTL",
    "desc": "Time To Live; a database feature that automatically deletes a record or cache entry after a specified expiration timestamp. It is commonly used for managing user sessions, temporary tokens, and expiring caches without manual clean-up scripts."
   },
   {
    "name": "Tombstone",
    "desc": "A temporary marker or deletion record placed in a distributed database to indicate that an item has been deleted. In eventually consistent systems, tombstones are replicated to other nodes to propagate the deletion before being removed during compaction."
   }
  ],
  "img": "images/systemdesignterminology/NoSQLConcepts.webp"
 },
 {
  "id": 10,
  "name": "Caching",
  "terms": [
   {
    "name": "Cache",
    "desc": "A high-speed, temporary storage layer that stores copies of frequently requested data to reduce latency and database load. It resides between the application and the persistent database, leveraging fast memory (like RAM) to serve requests in sub-milliseconds."
   },
   {
    "name": "Cache Hit",
    "desc": "An event where requested data is successfully found and retrieved from the cache layer without querying the slower backend database. A high cache hit ratio (e.g., >90%) indicates an effective caching strategy that optimizes application performance."
   },
   {
    "name": "Cache Miss",
    "desc": "An event where requested data is not found in the cache, forcing the application to query the slower persistent database. The retrieved data is typically written to the cache on the way back so subsequent requests result in cache hits."
   },
   {
    "name": "Cache Aside",
    "desc": "A caching pattern where the application code directly manages the cache. The application reads from the cache first; on a shift/miss, it queries the database, writes the result to the cache, and returns it. It is simple but can lead to stale data."
   },
   {
    "name": "Read Through",
    "desc": "A caching pattern where the cache sits in front of the database and automatically handles misses. The application queries the cache directly; on a miss, the cache fetches the data from the database, stores it, and returns it to the client."
   },
   {
    "name": "Write Through",
    "desc": "A caching strategy where the application writes updates to the cache and the persistent database simultaneously. It ensures the cache is never stale and reads are fast, but introduces higher write latency because both storage layers must confirm the write."
   },
   {
    "name": "Write Around",
    "desc": "A caching strategy where the application writes updates directly to the database, bypassing the cache. The cache is only populated on subsequent cache misses. It prevents the cache from being cluttered with data that is rarely read."
   },
   {
    "name": "Write Back",
    "desc": "A high-performance caching strategy where the application writes updates directly to the cache, which confirms the write immediately. The cache then writes the updates to the database asynchronously in the background. It risks data loss on cache failure."
   },
   {
    "name": "Cache Stampede",
    "desc": "A performance failure occurring when a hot cache key expires, and multiple concurrent requests miss the cache simultaneously, flooding the backend database. Also called thundering herd, it is mitigated by locking or early key pre-computation."
   },
   {
    "name": "Cache Avalanche",
    "desc": "A scenario where a large number of cached items expire at the same time, or the cache server crashes, causing a massive surge of requests to hit the database. It is mitigated by adding random jitter to cache TTLs and clustering cache nodes."
   },
   {
    "name": "Cache Penetration",
    "desc": "A vulnerability where requests are continuously made for data that does not exist in either the cache or the database. Because every request results in a database lookup, it can degrade database performance. It is solved by caching empty results or Bloom filters."
   },
   {
    "name": "Hot Key",
    "desc": "A single cache key that receives a disproportionately high volume of read or write requests, causing resource saturation on the specific cache node hosting it. It is mitigated by replicating hot keys across multiple cache nodes or local in-memory caches."
   },
   {
    "name": "Cold Key",
    "desc": "A cache key that is rarely accessed by users, taking up valuable memory in the cache cluster. Caches use eviction policies (like LRU) to discard cold keys when memory runs low, ensuring that only active, high-value data remains cached."
   },
   {
    "name": "Eviction Policy",
    "desc": "The algorithm used by a cache engine to determine which items to delete when the cache memory limits are reached. Selecting the right eviction policy prevents memory exhaustion while maximizing the cache hit ratio for active workloads."
   },
   {
    "name": "LRU",
    "desc": "Least Recently Used; an eviction policy that discards the cached item that has not been accessed for the longest time. It operates on the assumption that recently accessed items are highly likely to be accessed again soon. It is the default policy for Redis."
   },
   {
    "name": "LFU",
    "desc": "Least Frequently Used; an eviction policy that counts how many times each cached item is accessed and deletes the items with the lowest access count. It is ideal for systems where access frequency remains stable over long periods."
   }
  ],
  "img": "images/systemdesignterminology/CachingConcepts.webp"
 },
 {
  "id": 11,
  "name": "Messaging & Queues",
  "terms": [
   {
    "name": "Queue",
    "desc": "A messaging component that stores messages in a First-In-First-Out (FIFO) order, allowing decoupled processes to communicate asynchronously. Producers add messages to the queue, and consumers retrieve them one by one. It acts as a buffer to smooth out traffic spikes and ensure message delivery."
   },
   {
    "name": "Topic",
    "desc": "A logical message channel in publish/subscribe systems where messages are published by producers and categorized. Consumers subscribe to specific topics to receive messages. Unlike point-to-point queues, a single message published to a topic can be sent to multiple subscribers."
   },
   {
    "name": "Broker",
    "desc": "A middleware server (such as RabbitMQ or Kafka) that acts as the coordinator between message producers and consumers. It is responsible for receiving messages, storing them securely, routing them to the correct destinations, and managing consumer states."
   },
   {
    "name": "Producer",
    "desc": "An application or service that generates messages, events, or jobs and publishes them to a message broker, queue, or topic. Producers run independently of consumers, enabling asynchronous decoupled processing where the sender doesn't wait for a response."
   },
   {
    "name": "Consumer",
    "desc": "A service or process that subscribes to a message broker and pulls or receives messages for processing. Consumers execute business logic in the background, scaling independently to handle message backlogs without slowing down user-facing web applications."
   },
   {
    "name": "Pub/Sub",
    "desc": "Publish/Subscribe; a messaging pattern where message senders (publishers) categorize messages into channels (topics) without knowing who the receivers (subscribers) are. Each subscriber receives a copy of the message, enabling loose coupling and event-driven architectures."
   },
   {
    "name": "Offset",
    "desc": "A sequential, unique ID assigned to each message within a specific partition of a log-based message broker like Apache Kafka. Consumers track their progress by committing their current offset, allowing them to resume processing correctly after restarts."
   },
   {
    "name": "Partition",
    "desc": "A subdivided segment of a topic that enables parallelism and scalability in brokers like Kafka. By splitting a topic into multiple partitions distributed across different servers, multiple consumers can read data concurrently without blocking each other."
   },
   {
    "name": "Consumer Group",
    "desc": "A collection of consumers that work together to process messages from a set of topic partitions. The broker divides the partitions among the active members of the group, ensuring that each message is processed by only one consumer in the group."
   },
   {
    "name": "Acknowledgement",
    "desc": "A confirmation signal sent from a message consumer back to the broker indicating that a message has been successfully processed. Once received, the broker safely deletes the message from the queue or advances the consumer's offset, preventing redelivery."
   },
   {
    "name": "NACK",
    "desc": "Negative Acknowledgement; a signal sent by a consumer to a broker indicating that a message could not be processed successfully. This triggers the broker to requeue the message, route it to another consumer, or place it in a dead letter queue."
   },
   {
    "name": "Rebalance",
    "desc": "The process where a message broker redistributes partition assignments among consumers in a consumer group. This occurs when a consumer joins, leaves, or crashes, ensuring that all partitions continue to be read by active group members."
   },
   {
    "name": "Event Replay",
    "desc": "The practice of re-processing a historical log of events from a message broker to reconstruct application states. Log-based message brokers (like Kafka) persist messages on disk, allowing consumers to rewind their offsets and re-read past events."
   },
   {
    "name": "Message Retention",
    "desc": "The policy defining how long a message broker stores messages before automatically deleting them. Retention can be based on time (e.g., keep for 7 days) or size (e.g., keep up to 100GB). It allows offline consumers to catch up on history."
   },
   {
    "name": "Ordering Guarantee",
    "desc": "A promise made by a message broker that messages will be processed in the exact order they were sent. In distributed systems, ordering is typically guaranteed only within a single partition or queue, rather than globally across the entire topic."
   },
   {
    "name": "At Most Once",
    "desc": "A message delivery guarantee where messages are sent at most once, and may be lost in transit but are never duplicated. It is highly performant because it requires no acknowledgements, making it suitable for metrics or telemetry data where drops are acceptable."
   },
   {
    "name": "At Least Once",
    "desc": "A delivery guarantee where messages are never lost but may be delivered or processed more than once. It requires consumers to acknowledge receipt and forces developers to write idempotent consumers that can handle duplicate messages without side effects."
   },
   {
    "name": "Exactly Once",
    "desc": "The strongest delivery guarantee where each message is delivered and processed exactly once, with zero loss and zero duplicates. It is highly complex, requiring transactional coordination between the producer, broker, and consumer to maintain consistency."
   },
   {
    "name": "Fan Out",
    "desc": "A message distribution pattern where a single incoming message is automatically duplicated and routed to multiple queues or destinations. It allows multiple independent microservices to react to the same business event in parallel (e.g., billing and shipping)."
   }
  ],
  "img": "images/systemdesignterminology/EventQueueConcepts.webp"
 },
 {
  "id": 12,
  "name": "Event Driven Architecture",
  "terms": [
   {
    "name": "Event",
    "desc": "An immutable record representing a change in state or a significant occurrence within an application. Events are generated by producers and published to a broker for consumption. Because they are historical records, they are written in the past tense (e.g., `OrderCreated`)."
   },
   {
    "name": "Domain Event",
    "desc": "An event that captures a business-critical occurrence within a specific domain model (e.g., `UserUpgradedToPremium`). Domain events are used to trigger side effects within the same boundary or notify other systems, ensuring domain logic remains clean."
   },
   {
    "name": "Integration Event",
    "desc": "An event designed to propagate state changes across different microservices or external systems. They cross service boundaries and are typically published to a global message bus, requiring stable schemas to maintain API contracts."
   },
   {
    "name": "Event Bus",
    "desc": "An architectural component or transport channel that routes events from publishers to subscribers. It abstracts the underlying transport mechanism (like memory, queues, or web sockets), allowing publishers to broadcast events without knowing who consumes them."
   },
   {
    "name": "Event Broker",
    "desc": "A specialized server or infrastructure component (such as Kafka or EventBridge) that manages event ingestion, storage, routing, and delivery. It ensures high throughput, persistence, and reliability for distributed event-driven systems."
   },
   {
    "name": "Event Sourcing",
    "desc": "An architectural pattern where state is stored as an ordered sequence of append-only events rather than the current values directly. The application reconstructs current state by replaying all historical events from the beginning of time."
   },
   {
    "name": "CQRS",
    "desc": "Command Query Responsibility Segregation; a pattern that splits the application architecture into a write model (Commands) and a read model (Queries). It allows each model to be optimized, scaled, and schema-structured independently, often synced via events."
   },
   {
    "name": "Event Replay",
    "desc": "The process of re-executing stored events from an event log to recreate past states or populate a new read database. It is highly useful for recovering from crashes, debugging past system behaviors, or migrating to new database schemas."
   },
   {
    "name": "Event Store",
    "desc": "A specialized database optimized for storing append-only event logs, ensuring high write performance and sequence guarantees. It acts as the single source of truth in event-sourced systems, supporting event retrieval by entity ID and sequence version."
   },
   {
    "name": "Snapshotting",
    "desc": "An optimization technique in event sourcing where the system periodically saves the current aggregated state of an entity. When rebuilding state, the system loads the latest snapshot and replays only the events that occurred after the snapshot, saving CPU."
   },
   {
    "name": "Choreography",
    "desc": "An event integration pattern where microservices react to events independently without a central orchestrator. Each service listens for events, performs its logic, and publishes new events, leading to a decentralized, loosely coupled system."
   },
   {
    "name": "Orchestration",
    "desc": "An integration pattern where a central controller (orchestrator) directs the flow of operations, explicitly calling each service and waiting for responses. While it provides clear visibility of the workflow state, it introduces tight coupling."
   },
   {
    "name": "Outbox Pattern",
    "desc": "A design pattern that solves the problem of atomically updating a database and publishing events. The application writes the state change and the event record to the same database in a single transaction, and a separate process polls and publishes the events."
   },
   {
    "name": "Inbox Pattern",
    "desc": "A receiver-side design pattern that guarantees idempotent message processing. The consumer writes incoming message IDs to a local database table before processing them; if a duplicate message arrives, the database check rejects it, preventing double executions."
   },
   {
    "name": "Saga Pattern",
    "desc": "A design pattern that manages distributed transactions through a sequence of local transactions across microservices. Each step updates a local database and triggers the next step; if one step fails, compensating transactions are executed in reverse to undo changes."
   },
   {
    "name": "Compensating Transaction",
    "desc": "A rollback or undo operation executed during a Saga transaction to restore system state after a failure. For example, if a hotel booking fails after a flight has been paid for, the compensating transaction refunds the flight fee."
   }
  ],
  "img": "images/systemdesignterminology/EventDrivenConcepts.webp"
 },
 {
  "id": 13,
  "name": "Microservices",
  "terms": [
   {
    "name": "Monolith",
    "desc": "A traditional software architecture where all components, business logic, UI, and database access are packaged and deployed as a single executable unit. While simple to develop and deploy initially, monoliths become difficult to scale and maintain as teams grow."
   },
   {
    "name": "Microservice",
    "desc": "An architectural style where an application is composed of small, independent services that run as separate processes and communicate via APIs (REST, gRPC). Each service is responsible for a single business capability and can be scaled and deployed independently."
   },
   {
    "name": "Service Boundary",
    "desc": "The logical partition defining the scope, responsibilities, and data ownership of a single microservice. Establishing clear boundaries prevents services from sharing databases or exposing internal logic, maintaining loose coupling across teams."
   },
   {
    "name": "Bounded Context",
    "desc": "A core concept in Domain-Driven Design (DDD) that defines the boundary within which a specific domain model applies. Inside this boundary, terms and models have a single, unambiguous meaning, preventing model confusion across different business units."
   },
   {
    "name": "Domain Driven Design",
    "desc": "An approach to software development that centers design around a deep model of the business domain. It introduces patterns like aggregates, entities, value objects, and bounded contexts, aligning software architecture with actual business processes."
   },
   {
    "name": "Anti Corruption Layer",
    "desc": "A translation layer implemented between two microservices to prevent one service's domain model or API design from corrupting the other. It translates incoming and outgoing requests, enabling integration with legacy systems without compromising clean code."
   },
   {
    "name": "Shared Database Anti Pattern",
    "desc": "A suboptimal database configuration where multiple microservices read and write to the same database tables. It creates tight coupling, database lock contention, and deployment dependencies, violating the independence of microservices."
   },
   {
    "name": "Database Per Service",
    "desc": "A fundamental microservice design pattern where each service has exclusive ownership of its database. No other service can access the database directly; instead, they must go through the service's public API. It ensures data isolation and independent scaling."
   },
   {
    "name": "API Composition",
    "desc": "A query pattern in microservices where a gateway or aggregator calls multiple downstream services in parallel and merges their responses into a single payload. It is simple to implement but can suffer from network latency and cascading service failures."
   },
   {
    "name": "Aggregator Service",
    "desc": "A specialized microservice that orchestrates calls to multiple downstream services to fulfill a complex client request. It consolidates, formats, and filters the retrieved data, exposing a clean API to frontend clients while shielding internal complexity."
   },
   {
    "name": "Service Discovery",
    "desc": "The mechanism by which microservice instances find and connect to each other dynamically in a cloud environment. As service instances spin up or down, they register their IP addresses with a service registry, allowing clients to route calls correctly."
   },
   {
    "name": "Service Registry",
    "desc": "A central database or lookup directory (such as Consul or Eureka) that stores the network locations (IP, port) of all active microservice instances. It is queried by load balancers and services to perform service discovery."
   },
   {
    "name": "Sidecar Pattern",
    "desc": "An architectural pattern where a helper container is deployed alongside the main application container within the same pod. The sidecar container handles cross-cutting infrastructure concerns like logging, service-mesh proxying, or security configuration."
   },
   {
    "name": "Ambassador Pattern",
    "desc": "A specialized sidecar proxy that manages outbound network communication (such as retries, timeouts, logging, and routing rules) on behalf of a microservice. It decouples network plumbing from the application's core business logic."
   },
   {
    "name": "Strangler Pattern",
    "desc": "A migration pattern used to deprecate a legacy monolithic system by incrementally replacing old features with new microservices. A routing proxy sits in front, directing migrated routes to the new services and old routes to the monolith."
   }
  ],
  "img": "images/systemdesignterminology/MicorservicesConcepts.webp"
 },
 {
  "id": 14,
  "name": "API Design",
  "terms": [
   {
    "name": "REST",
    "desc": "Representational State Transfer; an API architectural style based on HTTP methods (GET, POST, PUT, DELETE) and stateless client-server communication. It utilizes URLs to represent resources and formats payloads typically in JSON or XML, making it the web standard."
   },
   {
    "name": "GraphQL",
    "desc": "A query language and runtime for APIs developed by Meta that allows clients to request exactly the fields they need, preventing over-fetching or under-fetching. It consolidates multiple database requests into a single API query with a strongly typed schema."
   },
   {
    "name": "gRPC",
    "desc": "A high-performance Remote Procedure Call framework developed by Google that uses HTTP/2 for transport and Protocol Buffers for serialization. It supports bi-directional streaming, has very low CPU overhead, and is widely used for internal microservice communication."
   },
   {
    "name": "SOAP",
    "desc": "Simple Object Access Protocol; a strict, XML-based messaging protocol for web services, commonly used in enterprise legacy systems. It enforces strong type checking via WSDL schemas and supports built-in security standards (WS-Security) but has high overhead."
   },
   {
    "name": "WebSocket",
    "desc": "A communication protocol providing full-duplex, persistent connection channels over a single TCP connection. It begins with an HTTP handshake and upgrades to a binary protocol, making it ideal for real-time applications like chat or live dashboards."
   },
   {
    "name": "SSE",
    "desc": "Server-Sent Events; a unidirectional real-time communication protocol where the server pushes updates to the client over a persistent HTTP connection. It is simple to implement using standard browser APIs (EventSource) and is optimized for text-only server streams."
   },
   {
    "name": "Long Polling",
    "desc": "A legacy real-time simulation technique where the client sends a request to the server, and the server holds the connection open until new data is available. Once the client receives the data, it immediately opens a new request, repeating the cycle."
   },
   {
    "name": "API Gateway",
    "desc": "A reverse proxy sitting in front of a microservice cluster, acting as the single entry point for all clients. It handles request routing, load balancing, authentication, SSL termination, rate limiting, and request logging, shielding internal architecture."
   },
   {
    "name": "BFF",
    "desc": "Backend For Frontend; a design pattern where separate backend services are built for different client applications (e.g., mobile app, web app). It allows developers to customize the API payload, performance, and structure to match the specific UI needs."
   },
   {
    "name": "API Versioning",
    "desc": "The practice of managing changes to an API to prevent breaking existing client integrations. Versioning can be done via URL paths (e.g., `/v1/`), custom headers, or query parameters. It allows smooth deprecation of older endpoints."
   },
   {
    "name": "Idempotency Key",
    "desc": "A unique identifier sent in an API request header to ensure that retry attempts do not execute the operation twice (e.g., preventing double credit card charges). The server caches the response of the first key and returns it on duplicate requests."
   },
   {
    "name": "Pagination",
    "desc": "The process of dividing a large list of search results or database rows into discrete pages to improve API response time and reduce memory usage. It prevents server resource exhaustion when querying tables with millions of records."
   },
   {
    "name": "Cursor Pagination",
    "desc": "A pagination technique that uses a unique pointer (cursor) referencing a specific record to fetch the next set of items. It is highly performant and consistent under concurrent database inserts or deletes, making it ideal for infinite scroll UIs."
   },
   {
    "name": "Offset Pagination",
    "desc": "A simple pagination technique using numeric parameters (`limit` and `offset`) to skip a set number of rows. While easy to implement, it degrades in performance on large offsets because the database must read all skipped rows from disk."
   }
  ],
  "img": "images/systemdesignterminology/APIDesignConcepts.webp"
 },
 {
  "id": 15,
  "name": "Security",
  "terms": [
   {
    "name": "Authentication",
    "desc": "The security process of verifying the identity of a user, service, or system (\"who are you?\"). It typically involves validating credentials like usernames and passwords, multi-factor authentication (MFA) codes, API keys, or security certificates."
   },
   {
    "name": "Authorization",
    "desc": "The security mechanism that determines what permissions an authenticated identity has (\"what are you allowed to do?\"). It defines access controls to specific API resources, files, or database tables, and is evaluated after authentication succeeds."
   },
   {
    "name": "OAuth2",
    "desc": "An industry-standard open authorization framework enabling third-party applications to access user resources securely without exposing password credentials. It uses access tokens issued by an authorization server with explicit permission scopes."
   },
   {
    "name": "OpenID Connect",
    "desc": "A simple identity layer built on top of the OAuth 2.0 protocol, providing authentication and user profile details. It introduces the ID Token (a signed JWT) alongside the access token, enabling Single Sign-On (SSO) integrations."
   },
   {
    "name": "JWT",
    "desc": "JSON Web Token; a compact, URL-safe standard for transmitting claims securely between two parties. It consists of a header, payload, and signature, and can be verified cryptographically by the receiver without querying the issuer database."
   },
   {
    "name": "Access Token",
    "desc": "A short-lived credential used by an application to access secure resources on behalf of a user. It contains metadata about permissions and expiration times, and must be passed in the HTTP Authorization header (e.g., Bearer token) on API calls."
   },
   {
    "name": "Refresh Token",
    "desc": "A long-lived, secure credential used to request new access tokens without requiring the user to re-type their credentials. Refresh tokens are kept in secure storage (like HttpOnly cookies) and can be revoked by the server if compromised."
   },
   {
    "name": "Session",
    "desc": "A server-side state mechanism that tracks a user's logged-in status by storing session data in memory or a database (e.g., Redis). The client receives a unique session ID in a secure cookie and sends it on every request to maintain state."
   },
   {
    "name": "CSRF",
    "desc": "Cross-Site Request Forgery; an exploit where a malicious website tricks a user's browser into executing an unauthorized action on a trusted site where the user is currently authenticated. It is prevented by utilizing anti-CSRF tokens and SameSite cookie flags."
   },
   {
    "name": "XSS",
    "desc": "Cross-Site Scripting; a vulnerability where an attacker injects malicious client-side scripts into web pages viewed by other users. The script can steal session cookies or JWTs. It is prevented by sanitizing user inputs and implementing Content Security Policy (CSP)."
   },
   {
    "name": "SQL Injection",
    "desc": "A vulnerability where an attacker inserts malicious SQL commands into input fields, manipulating database queries to read, modify, or delete sensitive data. It is prevented by using prepared statements, parameterized queries, and input sanitization."
   },
   {
    "name": "RBAC",
    "desc": "Role-Based Access Control; an authorization model where permissions are grouped into roles (e.g., `admin`, `editor`), which are then assigned to users. It simplifies user permission management in enterprise applications but can be rigid for dynamic rules."
   },
   {
    "name": "ABAC",
    "desc": "Attribute-Based Access Control; an authorization model that evaluates permissions dynamically using attributes of the user, the resource, and the current context (e.g., time of day). It offers fine-grained security rules but is complex to implement."
   },
   {
    "name": "mTLS",
    "desc": "Mutual Transport Layer Security; a security protocol where both the client and the server cryptographically authenticate each other's digital certificates before establishing a connection. It is the default authentication standard for service mesh microservices."
   },
   {
    "name": "Encryption At Rest",
    "desc": "The process of encrypting data while it is stored on physical media, such as databases, SSDs, or backups. It protects data from exposure if the physical hard drives are stolen, and relies on secure key management services (KMS)."
   },
   {
    "name": "Encryption In Transit",
    "desc": "The security practice of encrypting data while it travels across networks between clients and servers (e.g., using TLS/HTTPS). It prevents attackers from sniffing packets, intercepting API payloads, or performing man-in-the-middle attacks."
   }
  ],
  "img": "images/systemdesignterminology/SecurityConcepts.webp"
 },
 {
  "id": 16,
  "name": "Observability",
  "terms": [
   {
    "name": "Monitoring",
    "desc": "The operational practice of collecting, aggregating, and tracking quantitative system metrics (such as CPU, memory, and disk usage) over time. It helps operations teams understand system health and triggers alerts when predefined thresholds are exceeded."
   },
   {
    "name": "Logging",
    "desc": "The systematic recording of discrete events, errors, or diagnostic messages generated by an application during execution. Logs provide a step-by-step audit trail, helping developers debug code failures and trace user behavior during post-mortem investigations."
   },
   {
    "name": "Tracing",
    "desc": "The practice of tracking the lifecycle of a single application request as it flows through various functions, threads, and databases. It provides visual block diagrams of execution times, helping teams pinpoint where latencies or failures occur."
   },
   {
    "name": "Metrics",
    "desc": "Numerical data measurements collected at regular intervals to analyze trends and system performance (e.g., error rate, request duration, memory usage). Metrics are highly structured and lightweight, making them ideal for long-term graphing."
   },
   {
    "name": "Observability",
    "desc": "The structural property of a system that allows developers to infer its internal state based solely on its external outputs (logs, metrics, and traces). It focuses on understanding \"why\" a system is behaving abnormally, especially in distributed microservices."
   },
   {
    "name": "Correlation ID",
    "desc": "A unique, randomly generated string attached to an incoming API request at the gateway and passed along to all downstream microservices. It is printed in all log entries, allowing developers to trace the entire distributed execution flow in one search."
   },
   {
    "name": "Distributed Tracing",
    "desc": "A performance monitoring technique that tracks requests as they travel across multiple microservices, databases, and message queues. It links spans across service boundaries using trace contexts, showing end-to-end execution paths."
   },
   {
    "name": "Trace ID",
    "desc": "A unique identifier assigned to a single transaction or distributed request. All sub-operations (spans) executed across microservices share this same Trace ID, allowing logs and traces from different servers to be correlated instantly."
   },
   {
    "name": "Span",
    "desc": "The basic structural unit of a distributed trace, representing a single, timed unit of work (e.g., an HTTP call, database query, or function execution). A span contains a start time, duration, tags, and references to parent spans."
   },
   {
    "name": "Structured Logging",
    "desc": "The logging design where messages are formatted as machine-readable objects (typically JSON) with consistent key-value pairs. It allows logging systems to index, filter, and search logs efficiently, replacing plain text strings."
   },
   {
    "name": "OpenTelemetry",
    "desc": "A vendor-neutral, open-source observability framework providing a collection of APIs, SDKs, and agents to generate and export traces, metrics, and logs. It standardizes telemetry data collection across modern cloud applications."
   },
   {
    "name": "SLI",
    "desc": "Service Level Indicator; a quantitative metric that measures the compliance of a service with a target performance level (e.g., percentage of successful API calls). It represents the actual performance experienced by users."
   },
   {
    "name": "SLO",
    "desc": "Service Level Objective; a target reliability goal for a service level indicator (e.g., API success rate must be >=99.9% over a rolling 30-day period). It acts as the internal target to balance system stability and release velocity."
   },
   {
    "name": "SLA",
    "desc": "Service Level Agreement; a legal contract between a service provider and its customers defining the expected service reliability. It is built on top of SLOs and includes financial penalties (such as refunds or credits) if the target is missed."
   },
   {
    "name": "Alert Fatigue",
    "desc": "Desensitization and exhaustion experienced by operations teams when bombarded with excessive, non-actionable, or low-priority alerts. It leads to critical alerts being missed, and is solved by alerting on symptoms rather than causes."
   }
  ],
  "img": "images/systemdesignterminology/ObservabilityConcepts.webp"
 },
 {
  "id": 17,
  "name": "Kubernetes",
  "terms": [
   {
    "name": "Container",
    "desc": "A lightweight, isolated runtime environment that packages an application's executable code, dependencies, libraries, and configurations. Containers share the host operating system kernel, making them start in milliseconds and use minimal memory."
   },
   {
    "name": "Docker",
    "desc": "An open-source platform that popularized containerization by providing tools to build, package, ship, and run applications inside containers. It standardizes local development environments and serves as the container runtime for many orchestrators."
   },
   {
    "name": "Image",
    "desc": "A read-only, immutable template consisting of stacked filesystems used to instantiate containers. Images are stored in container registries (like Docker Hub) and contain everything needed for an application to run, ensuring environment consistency."
   },
   {
    "name": "Pod",
    "desc": "The smallest and most basic deployable unit in Kubernetes. A pod encapsulates one or more containers (such as an app container and a sidecar logging agent) that share storage volumes, a network namespace, and IP addresses."
   },
   {
    "name": "Node",
    "desc": "A worker machine (either physical or virtual) in a Kubernetes cluster that hosts and runs pods. Each node is managed by the cluster control plane and contains services like kubelet, kube-proxy, and a container runtime to execute containers."
   },
   {
    "name": "Cluster",
    "desc": "A set of worker nodes and a centralized control plane managed by Kubernetes to orchestrate containerized applications. The control plane coordinates deployments, schedules pods, monitors node health, and manages networking."
   },
   {
    "name": "Deployment",
    "desc": "A Kubernetes resource controller that declares the desired state for a set of pods (such as running 3 replicas of an app image). It automates rolling updates, scales pod numbers up or down, and rolls back failed deployments."
   },
   {
    "name": "ReplicaSet",
    "desc": "A low-level Kubernetes controller that guarantees a specified number of identical pod replicas are running at any given time. It is typically managed automatically by Deployments rather than created manually by developers."
   },
   {
    "name": "StatefulSet",
    "desc": "A Kubernetes workload controller designed for managing stateful applications (like databases or Kafka). Unlike deployments, it provides stable network identifiers, ordered deployment and scaling, and persistent storage bindings per pod."
   },
   {
    "name": "DaemonSet",
    "desc": "A Kubernetes controller ensuring that a copy of a specific pod runs on all (or selected) worker nodes in the cluster. It is commonly used for cluster-wide infrastructure services like logging collectors, monitoring agents, or network proxies."
   },
   {
    "name": "Service",
    "desc": "A Kubernetes abstraction exposing a set of running pods as a stable network endpoint with a single IP and DNS name. It acts as an internal load balancer, automatically routing traffic to the correct pods despite their dynamic IP changes."
   },
   {
    "name": "Ingress",
    "desc": "A Kubernetes resource that manages external HTTP/HTTPS access to services in the cluster. It acts as an entry gate, providing URL routing, SSL termination, and host-name-based virtual hosting, backed by an Ingress controller."
   },
   {
    "name": "Namespace",
    "desc": "A virtual partition or sub-cluster within a Kubernetes cluster used to isolate resources and organize applications. It allows different teams, projects, or environments (dev, staging, prod) to share the same physical cluster securely."
   },
   {
    "name": "ConfigMap",
    "desc": "A Kubernetes object used to store non-confidential configuration data as key-value pairs. It decouples configuration settings from container images, allowing environment variables and config files to be injected into pods at runtime."
   },
   {
    "name": "Secret",
    "desc": "A Kubernetes object designed to hold sensitive configuration details, such as passwords, OAuth tokens, and SSH keys. Secrets are stored securely in base64 encoding and can be mounted into pods as files or environment variables."
   },
   {
    "name": "HPA",
    "desc": "Horizontal Pod Autoscaler; a Kubernetes controller that dynamically adjusts the number of replicas in a deployment or replicaset based on observed metrics like CPU utilization or custom application queue length."
   },
   {
    "name": "VPA",
    "desc": "Vertical Pod Autoscaler; a Kubernetes component that automatically scales the CPU and memory resource requests and limits of pods. It helps optimize resource utilization on nodes by resizing under-provisioned or over-provisioned pods."
   },
   {
    "name": "Rolling Update",
    "desc": "The default deployment strategy in Kubernetes that gradually replaces old pod instances with new ones. By launching new pods and waiting for them to pass health checks before terminating old ones, it ensures zero-downtime updates."
   },
   {
    "name": "Blue Green Deployment",
    "desc": "A release strategy where two identical production environments (Blue and Green) run concurrently. The load balancer points to Blue; once Green is updated and tested, the load balancer switches all traffic to Green, enabling instant rollback."
   },
   {
    "name": "Canary Deployment",
    "desc": "A deployment strategy where a new version of an application is rolled out to a small subset of users (e.g., 5% of traffic) alongside the stable version. It allows testing in production and minimizes blast radius if bugs are found."
   }
  ],
  "img": "images/systemdesignterminology/KubernetesConcepts.webp"
 },
 {
  "id": 18,
  "name": "CDN & Networking",
  "terms": [
   {
    "name": "CDN",
    "desc": "Content Delivery Network; a globally distributed network of proxy servers that cache static and dynamic content (such as images, JS, CSS, and videos) close to end users. It reduces latency, offloads origin servers, and mitigates DDoS attacks."
   },
   {
    "name": "Edge Node",
    "desc": "A physical server located in a CDN's Point of Presence (POP) close to the user's geographic location. Edge nodes intercept user requests, serving cached content instantly or forwarding request payloads back to the origin server."
   },
   {
    "name": "POP",
    "desc": "Point of Presence; a physical datacenter or access point where CDN providers deploy edge nodes and network switches. Having POPs globally ensures that users connect to servers in their same region, reducing physical packet travel distance."
   },
   {
    "name": "DNS",
    "desc": "Domain Name System; the hierarchical naming system that translates human-readable domain names (e.g., `example.com`) into computer-readable IP addresses. It acts as the phone book of the internet, directing client requests to servers."
   },
   {
    "name": "Anycast",
    "desc": "A network routing methodology where multiple physical servers share the exact same IP address. Routers automatically send client packets to the topologically closest server, providing load distribution, low latency, and redundancy."
   },
   {
    "name": "Unicast",
    "desc": "The standard network routing method where each IP address maps to a single, unique physical host. Packets are routed from the source to that specific destination server, with no automatic routing to alternative geographical mirrors."
   },
   {
    "name": "TCP",
    "desc": "Transmission Control Protocol; a core connection-oriented transport protocol that guarantees reliable, ordered, and error-checked delivery of packets. It utilizes a three-way handshake to establish connections and controls flow to prevent congestion."
   },
   {
    "name": "UDP",
    "desc": "User Datagram Protocol; a simple, connectionless transport protocol that sends packets without establishing a connection or guaranteeing delivery. It has very low latency, making it ideal for real-time video streaming, gaming, and DNS lookups."
   },
   {
    "name": "HTTP",
    "desc": "Hypertext Transfer Protocol; the application-layer protocol used for transmitting web pages, media, and API payloads over the internet. It is stateless and operates on a request-response model, traditionally utilizing TCP."
   },
   {
    "name": "HTTPS",
    "desc": "HTTP Secure; HTTP communication encrypted using Transport Layer Security (TLS). It secures the connection between client and server, protecting API payloads, sessions, and credentials from interception and tampering."
   },
   {
    "name": "HTTP/2",
    "desc": "A major revision of the HTTP protocol that introduces binary framing, header compression (HPACK), and request multiplexing over a single TCP connection. It eliminates head-of-line blocking at the application level, improving page load speeds."
   },
   {
    "name": "HTTP/3",
    "desc": "The latest HTTP version that uses the QUIC transport protocol (built on UDP) instead of TCP. It eliminates TCP handshake overhead and head-of-line blocking at the transport layer, providing faster connection migration during network switches."
   },
   {
    "name": "TLS",
    "desc": "Transport Layer Security; a cryptographic protocol designed to provide secure communication over a computer network. It encrypts data, verifies server identity, and maintains data integrity, preventing eavesdropping and tampering."
   },
   {
    "name": "Keep Alive",
    "desc": "An HTTP and TCP setting that allows a single connection to remain open for subsequent requests, rather than closing and re-opening a connection for every resource. It reduces handshake overhead and improves latency."
   },
   {
    "name": "Connection Pooling",
    "desc": "A performance optimization technique where a cache of database or network connections is maintained by the application. Instead of closing connections after use, they are returned to the pool, eliminating connection handshake latency."
   }
  ],
  "img": "images/systemdesignterminology/CDNNetworkingConcepts.webp"
 },
 {
  "id": 19,
  "name": "Search Systems",
  "terms": [
   {
    "name": "Inverted Index",
    "desc": "A core search engine data structure that maps words or terms to their exact locations in a set of documents. Instead of scanning entire documents for a keyword, the search engine queries the inverted index to retrieve matching documents instantly."
   },
   {
    "name": "Full Text Search",
    "desc": "The capability of a database or search engine to search for documents based on matching individual words or phrases within unstructured text. It supports word variations, proximity matching, and spelling corrections (e.g., Elasticsearch)."
   },
   {
    "name": "Relevance Ranking",
    "desc": "The scoring algorithm used by search engines to order results based on how well they match the query intent (e.g., using TF-IDF or BM25). It evaluates factors like keyword frequency, document length, and field weights."
   },
   {
    "name": "Tokenization",
    "desc": "The text-processing step where a raw string is split into individual words or meaningful chunks (tokens). It is the first step in indexing and querying, stripping out punctuation and formatting for consistent search matching."
   },
   {
    "name": "Stemming",
    "desc": "A text normalization technique that reduces words to their grammatical root form (e.g., \"running\", \"ran\" → \"run\"). It ensures that searches match documents containing variations of the keyword, improving search recall."
   },
   {
    "name": "Faceted Search",
    "desc": "A search user interface feature that categorizes results by dimensions or attributes (e.g., filtering products by brand, price, or rating). It aggregates data on the fly, showing count estimates for each category filter."
   },
   {
    "name": "Fuzzy Search",
    "desc": "A search technique that finds documents containing terms approximate to the query keyword, tolerating typos and spelling mistakes. It utilizes edit distance algorithms (like Levenshtein distance) to calculate term similarity."
   }
  ],
  "img": "images/systemdesignterminology/SearchSystemConcepts.webp"
 },
 {
  "id": 20,
  "name": "Architecture Patterns",
  "terms": [
   {
    "name": "MVC",
    "desc": "Model-View-Controller; a classic software design pattern that divides an application into three interconnected components: data logic (Model), user interface (View), and input controller (Controller), separating concerns and improving code reuse."
   },
   {
    "name": "Layered Architecture",
    "desc": "A traditional architectural pattern where components are organized into horizontal layers (Presentation, Business Logic, Persistence, Database). Each layer has a specific responsibility and can only depend on layers directly below it."
   },
   {
    "name": "Hexagonal Architecture",
    "desc": "Also known as Ports and Adapters; a design pattern that isolates the core business logic from external systems (databases, APIs, UIs). External systems connect via interfaces (ports) and implementations (adapters), simplifying testing."
   },
   {
    "name": "Clean Architecture",
    "desc": "An architectural design popularized by Robert C. Martin that puts business rules at the center of concentric circles. Dependencies point inward, ensuring that core domain logic has zero knowledge of databases, UI, or frameworks."
   },
   {
    "name": "Event Driven Architecture",
    "desc": "A software architecture pattern where decoupled microservices communicate by publishing and consuming events asynchronously. It improves system responsiveness, horizontal scaling, and flexibility, but introduces eventual consistency."
   },
   {
    "name": "CQRS",
    "desc": "Command Query Responsibility Segregation; a design pattern that splits read operations (queries) and write operations (commands) into separate models. It allows each model to be scaled and optimized independently to match different workloads."
   },
   {
    "name": "Event Sourcing",
    "desc": "An architectural pattern where the state of an application is modeled as an append-only log of historical events. To get the current state of an entity, the system replays the events sequentially, ensuring a complete, audit-safe history."
   },
   {
    "name": "Saga",
    "desc": "An architecture pattern used to manage distributed transactions across microservices. It coordinates a series of local transactions; if one fails, compensating transactions are executed in reverse to roll back previous states without global locks."
   },
   {
    "name": "Strangler",
    "desc": "A migration pattern used to replace a legacy system incrementally. By routing new features to new microservices and keeping old ones directed to the monolith, developers can decommission the legacy system gradually."
   },
   {
    "name": "Bulkhead",
    "desc": "A resilience design pattern that partition application resources (like threads or memory pools) into isolated sections. If one section fails due to overload, the others continue to function, preventing cascading failures."
   },
   {
    "name": "Circuit Breaker",
    "desc": "A stability pattern that intercepts calls to failing downstream services. When failures exceed a threshold, the breaker trips, returning fast errors immediately to protect the caller's resources and give the downstream service time to recover."
   },
   {
    "name": "Sidecar",
    "desc": "An architectural design where a helper process or container is deployed alongside a main application. The sidecar shares life cycles and resource contexts, handling cross-cutting concerns like logging, proxying, and security."
   },
   {
    "name": "Ambassador",
    "desc": "A specialized helper sidecar that handles outbound network communication (retries, timeouts, service routing) on behalf of a microservice. It abstracts communication logic from the core application source code."
   },
   {
    "name": "Adapter Pattern",
    "desc": "A design pattern that converts the interface of a class or service into another interface that clients expect. It enables incompatible classes and services to integrate and work together without changing their source code."
   },
   {
    "name": "Repository Pattern",
    "desc": "A design pattern that abstracts data access logic behind an interface, presenting a collection-like interface to the domain layer. It decouples the core domain models from database queries and persistence details."
   }
  ],
  "img": "images/systemdesignterminology/ArchitecturePatternConcepts.webp"
 },
 {
  "id": 21,
  "name": "Numbers Every Engineer Should Know",
  "terms": [
   {
    "name": "QPS",
    "desc": "Queries Per Second; the measure of search or database query volume processed by a server per second. It is a critical performance metric for evaluating database capacity, indexing efficiency, and query execution times under concurrent loads."
   },
   {
    "name": "RPS",
    "desc": "Requests Per Second; the total number of HTTP or API requests handled by a web server per second. It helps determine the capacity of API gateways and load balancers, and serves as the baseline for performance scaling and rate-limiting."
   },
   {
    "name": "TPS",
    "desc": "Transactions Per Second; the rate at which a database successfully completes ACID write transactions per second. It is heavily limited by disk seek times, locking contention, and replication latency, making it lower than QPS."
   },
   {
    "name": "Throughput",
    "desc": "The general measure of the rate of processing or data transmission across any component in a system. It can refer to network megabits per second, queue messages processed per minute, or files read per hour, indicating raw capacity."
   },
   {
    "name": "Bandwidth",
    "desc": "The maximum capacity of a communication link to transmit data over a network connection in a given amount of time (typically measured in gigabits per second). It determines the ceiling for data replication and file transfer speeds."
   },
   {
    "name": "Network Latency",
    "desc": "The round-trip time (RTT) for a packet of data to travel from a client to a server and back. It is limited by the speed of light in fiber cables, routing hops, and physical distance, critical for multi-datacenter designs."
   },
   {
    "name": "Disk IOPS",
    "desc": "Input/Output Operations Per Second; a metric measuring the read and write performance of storage devices (SSDs, HDDs). High IOPS are critical for database engines that perform frequent, small random reads and writes."
   },
   {
    "name": "Memory Footprint",
    "desc": "The amount of physical RAM consumed by a running software application or service. Minimizing the memory footprint improves resource utilization, reduces cloud infrastructure costs, and prevents Out-Of-Memory (OOM) crashes."
   },
   {
    "name": "Cache Hit Ratio",
    "desc": "The percentage of total data requests successfully served by the cache layer rather than querying the database. A high hit ratio (e.g., >90%) indicates that the cache is storing active data, reducing database pressure."
   },
   {
    "name": "Error Rate",
    "desc": "The percentage of total processed requests that result in errors (HTTP 5xx, timeouts, exceptions). It is a key reliability metric monitored in dashboard alerts to detect application regressions and outages."
   },
   {
    "name": "Availability Percentage",
    "desc": "The proportion of time a system is fully operational and responsive over a year, often described in \"nines\" (e.g., 99.9% availability allows 8.76 hours of downtime annually, while 99.99% allows only 52.6 minutes)."
   },
   {
    "name": "MTTR",
    "desc": "Mean Time To Recovery; the average time required to troubleshoot, fix, and restore service after a system failure or outage. Reducing MTTR involves automated alerting, clear runbooks, and robust rollbacks."
   },
   {
    "name": "MTBF",
    "desc": "Mean Time Between Failures; the average operational time elapsed between successive system failures under normal operating conditions. It is a metric used to evaluate the long-term reliability and stability of components."
   },
   {
    "name": "RTO",
    "desc": "Recovery Time Objective; the target duration of time within which a business process or IT system must be restored after a disaster. It defines the maximum acceptable downtime before causing severe business damage."
   },
   {
    "name": "RPO",
    "desc": "Recovery Point Objective; the maximum acceptable age of data that can be lost from a backup storage system due to an outage. It determines the frequency of database backups and data replication schedules."
   }
  ],
  "img": "images/systemdesignterminology/MetricsConcepts.webp"
 }
];
