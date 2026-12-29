window.QUIZ_DATA = [
  {cat:"Pods", q:"A Pod has two containers. How can they talk to each other most simply?",
   opts:["Through the IP address of the node", "Over localhost, as they share one network", "Through a Service that points back to the same Pod", "Through an Ingress with two rules"],
   ans:1, exp:"Containers in one Pod share a network namespace, so they have the same IP address and can use localhost. They must listen on different ports."},

  {cat:"Pods", q:"What is an init container for?",
   opts:["Work that restarts the app when it hangs", "Work that runs after the app has stopped", "Work that runs next to the app all the time", "Work that must finish before the app starts"],
   ans:3, exp:"Init containers run one after another and must succeed before the app containers start. Typical uses are database migrations, or waiting for another service."},

  {cat:"Pods", q:"A Pod is in the state <code>CrashLoopBackOff</code>. What does it mean?",
   opts:["The container starts, fails, and is restarted with growing pauses", "The image cannot be downloaded, so the container never starts", "No node has enough free memory to run the Pod", "The Pod was removed from its node to free some space"],
   ans:0, exp:"The kubelet restarts the failed container and waits longer each time. Look at <code>kubectl logs --previous</code> and <code>kubectl describe pod</code> to find the reason."},

  {cat:"Pods", q:"A Pod stays in <code>Pending</code>. What is the most likely reason?",
   opts:["The program in the container has a bug", "The liveness probe has failed too often", "The scheduler finds no node that fits", "The Service has no matching labels"],
   ans:2, exp:"Pending usually means that the Pod has no node yet: not enough CPU or memory, taints, affinity rules, or a volume that cannot be attached. The events in <code>kubectl describe pod</code> say which."},

  {cat:"Pods", q:"What does the exit reason <code>OOMKilled</code> tell you?",
   opts:["The container used more memory than allowed", "The container was stopped by a new rollout", "The container used more CPU than allowed", "The container could not write to its disk"],
   ans:0, exp:"The kernel ends a process when the container goes over its memory limit. Raise the limit or fix the memory use. CPU is different: a container over its CPU limit is only slowed down."},

  {cat:"Pods", q:"What happens to a bare Pod, one without a controller, when its node dies?",
   opts:["It starts again after a few minutes elsewhere", "It is gone, and nobody creates it again", "It waits until a new node has the same name", "It moves to another node with its data"],
   ans:1, exp:"A Pod is never moved. A controller such as a ReplicaSet creates a new Pod to replace a lost one. A bare Pod has no controller, so nothing replaces it."},

  {cat:"Probes", q:"What happens when a readiness probe fails?",
   opts:["The rollout goes back to the version before", "The container is stopped and started again", "The Pod is deleted and created on a new node", "The Pod gets no traffic from its Services"],
   ans:3, exp:"A Pod that is not ready is taken out of the Service endpoints, but keeps running. Only a failed liveness probe restarts the container."},

  {cat:"Probes", q:"What happens when a liveness probe fails several times?",
   opts:["The Deployment removes one replica", "The Service stops sending traffic, but the container keeps running", "The kubelet restarts the container", "The Pod moves to another node"],
   ans:2, exp:"Liveness answers the question: is it stuck? When the probe fails more often than the threshold, the kubelet kills the container and starts it again."},

  {cat:"Probes", q:"Why should a liveness probe not check the database?",
   opts:["A probe is not allowed to leave the network of its node", "A database cannot answer the HTTP call of a probe", "A database problem would restart all Pods for nothing", "A probe runs only once, when the container starts"],
   ans:2, exp:"Restarting the app does not repair the database. It adds load and makes the outage worse. Check other systems in the readiness probe, if at all."},

  {cat:"Probes", q:"An app needs two minutes to start. Which probe protects it from early restarts?",
   opts:["A startup probe", "A second liveness probe", "A readiness probe", "A probe on the node"],
   ans:0, exp:"Until the startup probe succeeds, liveness and readiness probes do not run. So a slow start is allowed, and a hang after the start is still found quickly."},

  {cat:"Resources", q:"What does the scheduler use to choose a node for a Pod?",
   opts:["The size of the image", "The requests of the Pod", "The current load of the Pod", "The limits of the Pod"],
   ans:1, exp:"The scheduler adds up the requests on each node and looks for one with enough room. Limits matter later, when the container is running."},

  {cat:"Resources", q:"A container goes over its CPU limit. What happens?",
   opts:["It takes the CPU of other Pods", "It is moved to a larger node", "It is stopped and started again", "It is slowed down"],
   ans:3, exp:"CPU can be shared in small pieces of time, so the kernel just gives the container less of it. This is called throttling, and it shows up as slow responses."},

  {cat:"Resources", q:"Requests and limits are equal for CPU and memory in all containers. Which QoS class does the Pod get?",
   opts:["Guaranteed", "BestEffort", "Reserved", "Burstable"],
   ans:0, exp:"Guaranteed Pods are the last to be removed when a node runs out of memory. Pods without any requests or limits are BestEffort and go first."},

  {cat:"Resources", q:"What does a LimitRange do that a ResourceQuota does not?",
   opts:["It limits how many nodes the cluster may have", "It limits the total use of all containers in a whole namespace", "It limits how much traffic a Service may receive", "It sets defaults and bounds for single containers"],
   ans:3, exp:"A ResourceQuota caps the sum for a namespace. A LimitRange works on each container or Pod, for example by adding a default request."},

  {cat:"Deployments", q:"During a rolling update, what does <code>maxUnavailable: 0</code> make sure of?",
   opts:["All old Pods are stopped before the first new Pod starts", "No extra Pods are created while the update is running", "The number of ready Pods never drops below the wanted number", "The update stops as soon as one user gets an error"],
   ans:2, exp:"With 0 unavailable, a new Pod must be ready before an old one is stopped. That needs <code>maxSurge</code> of at least 1, so there is room for an extra Pod."},

  {cat:"Deployments", q:"A new version is broken. What does <code>kubectl rollout undo</code> do?",
   opts:["It downloads the old YAML file from the Git repository", "It scales the ReplicaSet of the version before up again", "It restores the database to the state before the update", "It restarts all Pods with the same version once more"],
   ans:1, exp:"A Deployment keeps old ReplicaSets. Undo brings back the older Pod template. It does not touch data, so database changes must work with both versions."},

  {cat:"Deployments", q:"A rollout does not go on, and old Pods are still running. What usually stops it?",
   opts:["The old Pods do not pass their liveness probe any more", "The Service has more than one port", "The new Pods do not pass their readiness probe", "The Deployment has too few labels"],
   ans:2, exp:"A rolling update waits until new Pods are ready. This is a safety net: a broken version stops the rollout while old Pods still serve users."},

  {cat:"Deployments", q:"When do you choose a StatefulSet instead of a Deployment?",
   opts:["When all of the Pods have to start as fast as possible", "When the app has more than one container", "When each Pod must run on a different node", "When each Pod needs a fixed name and its own disk"],
   ans:3, exp:"A StatefulSet gives stable names such as <code>db-0</code> and one volume claim for each Pod, and it starts them in order. Databases and brokers need this."},

  {cat:"Deployments", q:"Which object runs a task once until it has succeeded?",
   opts:["A ReplicaSet", "A Service", "A DaemonSet", "A Job"],
   ans:3, exp:"A Job creates Pods until the wanted number has finished successfully. A CronJob creates such Jobs on a schedule."},

  {cat:"Deployments", q:"A CronJob should never run twice at the same time. What do you set?",
   opts:["<code>parallelism: 1</code>", "<code>concurrencyPolicy: Forbid</code>", "<code>suspend: true</code>", "<code>restartPolicy: Never</code>"],
   ans:1, exp:"With Forbid, a new run is skipped while the last one is still going. The job should still be safe to run twice, as schedules can start a Job more than once in rare cases."},

  {cat:"Networking", q:"What is the default type of a Service?",
   opts:["NodePort", "ExternalName", "ClusterIP", "LoadBalancer"],
   ans:2, exp:"ClusterIP gives an address that works only inside the cluster. NodePort and LoadBalancer build on it and open the way from outside."},

  {cat:"Networking", q:"A Service has no endpoints. What do you check first?",
   opts:["Whether its selector matches the labels of ready Pods", "Whether its port is lower than the port of the container", "Whether its namespace has enough memory and CPU left", "Whether its name is the same as the name of the Deployment"],
   ans:0, exp:"A Service finds Pods by labels, not by name. Endpoints are empty when labels do not match or when no matching Pod is ready."},

  {cat:"Networking", q:"What does a headless Service (<code>clusterIP: None</code>) return in DNS?",
   opts:["The names of the nodes", "The addresses of the single Pods", "One virtual address for all Pods", "The address of the load balancer"],
   ans:1, exp:"There is no virtual IP and no load balancing. The client sees each Pod, which is what clustered databases and gRPC clients with their own balancing want."},

  {cat:"Networking", q:"Without any NetworkPolicy, which Pods can reach each other?",
   opts:["All Pods in the cluster", "Only Pods with the same label", "Only Pods on the same node", "Only Pods in the same namespace"],
   ans:0, exp:"The default is open. As soon as a policy selects a Pod, only the traffic that some policy allows gets through. The network plugin must support policies."},

  {cat:"Networking", q:"You created an Ingress, but nothing happens. What is missing most often?",
   opts:["A second Service for the Ingress", "An Ingress controller in the cluster", "A public IP address for each Pod", "A NetworkPolicy that opens the port of the Pods"],
   ans:1, exp:"An Ingress is only a set of rules. A controller, such as one based on NGINX, Envoy or a cloud load balancer, reads the rules and handles the traffic."},

  {cat:"Networking", q:"What is the full DNS name of the Service <code>pay</code> in the namespace <code>shop</code>?",
   opts:["<code>svc.pay.shop.cluster.local</code>", "<code>pay.shop.svc.cluster.local</code>", "<code>shop.pay.svc.cluster.local</code>", "<code>pay.svc.shop.cluster.local</code>"],
   ans:1, exp:"The order is service, namespace, svc, cluster domain. From the same namespace <code>pay</code> is enough, and from another one <code>pay.shop</code>."},

  {cat:"Storage", q:"What is a PersistentVolumeClaim?",
   opts:["A disk that an administrator has created", "A limit for the storage of a namespace", "A request for storage that a Pod can use", "A backup of the data in a volume"],
   ans:2, exp:"The claim says how much storage and which access is needed. Kubernetes binds it to a matching PersistentVolume, or creates one through the StorageClass."},

  {cat:"Storage", q:"What does a StorageClass make possible?",
   opts:["Moving a volume between two cloud providers", "Encrypting the memory of a container", "Sharing one volume between several clusters", "Creating volumes automatically when they are claimed"],
   ans:3, exp:"The StorageClass names a provisioner and its settings, such as the disk type. A claim that uses it gets a new volume without an administrator."},

  {cat:"Storage", q:"What happens to an <code>emptyDir</code> volume when its Pod is deleted?",
   opts:["Its data is deleted too", "Its data moves to the next Pod", "Its data stays on the node for a day", "Its data is copied to a claim"],
   ans:0, exp:"An emptyDir lives as long as the Pod. It survives a restart of a container in that Pod, but not the end of the Pod."},

  {cat:"Storage", q:"The access mode of a claim is <code>ReadWriteOnce</code>. What does it allow?",
   opts:["Reading and writing from one node", "Writing one time, then only reading", "Reading and writing by one container only", "Reading by many nodes, writing by one"],
   ans:0, exp:"The mode counts nodes, not Pods: several Pods on the same node can use the volume. <code>ReadWriteOncePod</code> limits it to one Pod."},

  {cat:"Configuration", q:"Are the values in a Secret encrypted by default?",
   opts:["Yes, with a key that each node has", "Yes, with the password of the cluster admin", "No, but they are hidden from all users", "No, they are only encoded as base64"],
   ans:3, exp:"Base64 is not protection. Turn on encryption at rest for etcd, limit access with RBAC, or keep secrets in an external manager."},

  {cat:"Configuration", q:"A ConfigMap is used as environment variables. You change it. When does the app see the change?",
   opts:["At once, in the running container", "After about one minute, without a restart", "After the Pod is started again", "Only after the cluster is upgraded"],
   ans:2, exp:"Environment variables are set when a container starts. A ConfigMap that is mounted as a volume is updated in the running Pod after a short delay, but not with <code>subPath</code>."},

  {cat:"Configuration", q:"What do labels do that annotations do not?",
   opts:["They can hold very long texts", "They can be changed at any time", "They can be read by people", "They can be used to select objects"],
   ans:3, exp:"Selectors of Services and controllers work with labels. Annotations hold extra information for tools, such as a build number or a setting for a controller."},

  {cat:"Scheduling", q:"What does a taint on a node do?",
   opts:["It keeps Pods away that do not tolerate it", "It removes the node from the cluster", "It pulls certain Pods towards the node", "It marks the node as faster than the other nodes"],
   ans:0, exp:"A taint repels Pods, and a toleration lets a Pod ignore it. To attract Pods, use node affinity or a node selector."},

  {cat:"Scheduling", q:"Three replicas should not end up on the same node. What do you use?",
   opts:["Pod anti-affinity or topology spread constraints", "An init container that checks the name of the node", "A NodePort Service with a session affinity", "A higher CPU limit for each of the replicas"],
   ans:0, exp:"Both tell the scheduler to spread Pods over nodes or zones. Otherwise the loss of one node could take all replicas at once."},

  {cat:"Scheduling", q:"What does a PodDisruptionBudget protect against?",
   opts:["Too many Pods being lost when a node crashes", "Too many Pods being stopped on purpose at once", "Too much money being spent on idle nodes", "Too many Pods being created by an autoscaler"],
   ans:1, exp:"It limits voluntary disruptions, such as draining a node for an upgrade. It cannot stop a crash of hardware."},

  {cat:"Scheduling", q:"What does <code>kubectl drain</code> do with a node?",
   opts:["It restarts all containers on the node", "It deletes the node and its disks at once", "It moves the work away by evicting the Pods", "It copies the logs of the node to the cluster"],
   ans:2, exp:"Drain first marks the node as unschedulable, then evicts its Pods, respecting disruption budgets. Controllers create new Pods elsewhere."},

  {cat:"Autoscaling", q:"The HorizontalPodAutoscaler does not scale on CPU. What is often missing?",
   opts:["A second Deployment", "CPU limits on the nodes", "A larger image", "CPU requests on the containers"],
   ans:3, exp:"The target is a percentage of the request, so without a request there is nothing to compare with. The metrics server must be running as well."},

  {cat:"Autoscaling", q:"Pods are Pending because all nodes are full. What adds nodes?",
   opts:["The vertical Pod autoscaler", "The horizontal Pod autoscaler", "A cluster autoscaler", "The kube-scheduler"],
   ans:2, exp:"The Pod autoscaler only changes the number of Pods. The cluster autoscaler, or a tool like Karpenter, asks the cloud for new nodes when Pods do not fit."},

  {cat:"Autoscaling", q:"A worker should scale with the length of a queue, down to zero. What fits?",
   opts:["A DaemonSet on each of the nodes", "KEDA, which scales on events", "A CronJob that runs each minute", "The vertical Pod autoscaler"],
   ans:1, exp:"KEDA reads sources such as Kafka lag or SQS length and can go to zero Pods when there is no work."},

  {cat:"Control plane", q:"Which component is the only one that talks to etcd directly?",
   opts:["The scheduler", "The kubelet", "The controller manager", "The API server"],
   ans:3, exp:"All other parts read and write through the API server, which checks login, rights and the form of each object."},

  {cat:"Control plane", q:"What does the kubelet do?",
   opts:["It stores the state of the whole cluster", "It decides on which node a Pod will run", "It runs the Pods that belong to its node", "It gives each Service its virtual address"],
   ans:2, exp:"The kubelet watches the API server for Pods on its node, starts them through the container runtime, runs the probes and reports the state."},

  {cat:"Control plane", q:"The control plane is down for ten minutes. What happens to running Pods?",
   opts:["They keep running, but lose their network at once", "They keep running, but nothing can be changed", "They move to another cluster by themselves", "They are all stopped after some seconds"],
   ans:1, exp:"Nodes go on with what they know. But no new Pods are scheduled, failed nodes are not handled, and kubectl does not work."},

  {cat:"Control plane", q:"What does \"desired state\" mean in Kubernetes?",
   opts:["You write the steps, and the cluster runs them in order", "You describe the goal, and controllers work towards it", "You save the state, and the cluster restores it at night", "You choose a node, and the cluster keeps the Pod there"],
   ans:1, exp:"Controllers compare what is wanted with what exists, again and again, and correct the difference. This loop is why lost Pods come back."},

  {cat:"Security", q:"What is the difference between a Role and a ClusterRole?",
   opts:["A Role works in one namespace, a ClusterRole in all", "A Role is for people, a ClusterRole is for programs", "A Role is for reading, a ClusterRole is for writing", "A Role allows actions, a ClusterRole forbids them"],
   ans:0, exp:"Both list allowed actions; RBAC has no rules that forbid. A RoleBinding or ClusterRoleBinding gives them to users or service accounts."},

  {cat:"Security", q:"Why set <code>runAsNonRoot: true</code>?",
   opts:["A container then needs no image from a registry", "A container then starts in less time than before", "A break-out from the container then does less harm", "A Pod then gets its own private network"],
   ans:2, exp:"A process that runs as root in a container has more ways to attack the node. Also drop Linux capabilities and use a read-only root file system."},

  {cat:"Security", q:"An app does not call the Kubernetes API. What should you turn off?",
   opts:["Reading the labels of the Pod itself", "Resolving the names of other Services", "Writing the logs of the app to the output", "Mounting the token of the service account"],
   ans:3, exp:"Set <code>automountServiceAccountToken: false</code>. A stolen token could otherwise be used against the API server."},

  {cat:"Operations", q:"When a Pod is deleted, what does the container get first?",
   opts:["A SIGTERM signal, and time to finish", "A SIGKILL signal, without any time", "A copy of its last logs", "A call to its readiness probe"],
   ans:0, exp:"After SIGTERM the container has the grace period, 30 seconds by default, to finish its requests. Then SIGKILL follows. Handle SIGTERM in your code."},

  {cat:"Operations", q:"Which command shows the events that explain why a Pod does not start?",
   opts:["<code>kubectl get pod</code>", "<code>kubectl describe pod</code>", "<code>kubectl logs</code>", "<code>kubectl exec</code>"],
   ans:1, exp:"Events show problems with scheduling, images, volumes and probes. Logs help only after the container has started."},

  {cat:"Operations", q:"What does Helm add to plain YAML files?",
   opts:["A faster scheduler for larger clusters", "Templates with values, and versioned releases", "A second control plane as a backup", "A graphical editor for all of the objects in a cluster"],
   ans:1, exp:"A chart holds templates, and values fill them for each environment. Helm records each release, so you can upgrade and roll back."},

  {cat:"Operations", q:"What is the idea of GitOps?",
   opts:["The cluster writes its logs into a Git repository", "The images of the containers are stored in Git", "The cluster follows what is written in Git", "The developers deploy by hand after each merge"],
   ans:2, exp:"A tool in the cluster, such as Argo CD or Flux, compares Git with the cluster and corrects differences. Git gives review, history and an easy way back."},

  {cat:"Operations", q:"What is an Operator?",
   opts:["A person who is on call for the cluster at night", "A plugin that adds commands to kubectl", "A node that is reserved for system Pods", "A controller with knowledge about one application"],
   ans:3, exp:"An Operator adds custom resources, such as a database cluster, and a controller that installs, upgrades and backs it up."},
];
