// AWS Certified Developer - Associate (DVA-C03): own practice questions, not real exam questions
window.QUIZ_DATA = [
  {cat:"Development", q:"A Lambda function reads from an SQS queue in batches of 10. One bad message makes the whole batch come back. How do you retry only the failed message?",
   opts:["Set the batch window to zero seconds", "Return its ID with partial batch responses", "Raise the reserved concurrency of the function", "Delete the whole batch in the function code"],
   ans:1, exp:"Turn on <code>ReportBatchItemFailures</code> and return the failed message IDs in <code>batchItemFailures</code>. Lambda then deletes the others from the queue."},

  {cat:"Development", q:"Which retry strategy should a client use when an AWS API answers with a throttling error?",
   opts:["Exponential backoff with jitter", "No retry, since throttling is permanent", "A fixed pause of 60 seconds each time", "A retry at once, without any pause"],
   ans:0, exp:"Waiting longer after each failure gives the service time to recover. Random jitter stops many clients from coming back at the same moment. The AWS SDKs do this for you."},

  {cat:"Development", q:"A function must process an order only once, although SQS may deliver the message twice. What do you do?",
   opts:["Put more memory into the Lambda function", "Switch the queue from short to long polling", "Store the order ID with a conditional write first", "Use a longer visibility timeout for the queue"],
   ans:2, exp:"Standard queues deliver at least once. Make the handler idempotent: write the ID with <code>attribute_not_exists</code>, and skip the work when that write fails."},

  {cat:"Development", q:"Where should you create an SDK client or a database connection in a Lambda function?",
   opts:["In a second function that is called first", "Outside of the handler, in the init code", "In an environment variable of the function", "Inside of the handler, for each new event"],
   ans:1, exp:"Code outside the handler runs once for each execution environment. Later calls in the same environment reuse the connection, which saves time."},

  {cat:"Development", q:"A Lambda function returns an object to API Gateway with proxy integration, and the client gets a 502 error. What is the likely cause?",
   opts:["The response does not have the expected format", "The stage has no cache that is switched on", "The client did not send any API key", "The function has no reserved concurrency at all"],
   ans:0, exp:"With proxy integration, the function must return <code>statusCode</code>, and a <code>body</code> that is a string. A malformed answer gives 502 Bad Gateway."},

  {cat:"Development", q:"Which DynamoDB operation reads all orders of one customer most efficiently, when <code>customerId</code> is the partition key?",
   opts:["<code>DescribeTable</code>", "<code>Scan</code> with a filter", "<code>Query</code>", "<code>BatchGetItem</code>"],
   ans:2, exp:"<code>Query</code> reads only the items with that partition key. <code>Scan</code> reads the whole table and filters afterwards, so you pay for all of it."},

  {cat:"Development", q:"A <code>Query</code> with a <code>FilterExpression</code> returns 5 items after reading 1,000. For how many items do you pay read capacity?",
   opts:["For the 995 items that were removed", "For the 5 items that were returned", "For one item, as it was one request", "For the 1,000 items that were read"],
   ans:3, exp:"The filter is applied after the read. It makes the answer smaller, but not the capacity used. A better key or index does."},

  {cat:"Development", q:"A DynamoDB <code>Query</code> returns only a part of the results. How do you get the rest?",
   opts:["Use a strongly consistent read in the query", "Send <code>LastEvaluatedKey</code> as <code>ExclusiveStartKey</code>", "Raise the read capacity of the table before the query", "Send the same query again until it is complete"],
   ans:1, exp:"One call returns at most 1 MB. If <code>LastEvaluatedKey</code> is in the answer, there is more to read, and it tells you where to go on."},

  {cat:"Development", q:"Two users change the same DynamoDB item, and one change is lost. How do you prevent this without locks?",
   opts:["Turn on point-in-time recovery for the table", "Use a global secondary index for writes", "Check a version number in a condition", "Read the item twice before each write"],
   ans:2, exp:"This is optimistic locking. The update has the condition that the version is still the one you read. If not, it fails and you read again."},

  {cat:"Development", q:"You must take money from one account item and add it to another in DynamoDB, both or none. Which operation do you use?",
   opts:["<code>PutItem</code> with a filter", "<code>BatchWriteItem</code>", "Two calls of <code>UpdateItem</code>", "<code>TransactWriteItems</code>"],
   ans:3, exp:"Transactions are all or nothing, for up to 100 actions. <code>BatchWriteItem</code> can succeed for some items and fail for others."},

  {cat:"Development", q:"<code>BatchWriteItem</code> returns some <code>UnprocessedItems</code>. What should the code do?",
   opts:["Ignore them, since they are saved later", "Send the complete batch again at once", "Treat the call as failed and roll back", "Send those items again, with backoff"],
   ans:3, exp:"DynamoDB could not take these items, mostly due to throttling. The others are saved, so only the unprocessed ones are sent again."},

  {cat:"Development", q:"What is the difference between a local and a global secondary index in DynamoDB?",
   opts:["A local one keeps the same partition key", "A global one is copied to all AWS Regions", "A local one can be added at any time", "A global one allows strongly consistent reads"],
   ans:0, exp:"A local index has another sort key and must be created with the table. A global index can have a new partition key, but offers only eventually consistent reads."},

  {cat:"Development", q:"How many read capacity units do 10 strongly consistent reads per second of 6 KB items need?",
   opts:["15", "20", "60", "10"],
   ans:1, exp:"One unit is one strongly consistent read per second of up to 4 KB. 6 KB is rounded up to 2 units, times 10 reads."},

  {cat:"Development", q:"How many write capacity units do 5 normal writes per second of 1.5 KB items need?",
   opts:["5", "10", "8", "15"],
   ans:1, exp:"One unit is one write per second of up to 1 KB. 1.5 KB is rounded up to 2 units, times 5 writes."},

  {cat:"Development", q:"Sessions in a DynamoDB table should disappear by themselves after a day. What is the simplest way?",
   opts:["A TTL attribute with the time of expiry", "A stream that deletes items after 24 hours", "A backup plan that has a short retention", "A Lambda function that scans the table daily"],
   ans:0, exp:"TTL deletes expired items without using write capacity. It can take a few days until an expired item is gone, so filter them out when reading."},

  {cat:"Development", q:"Which event tells a Lambda function what an item in a DynamoDB table looked like before and after a change?",
   opts:["A log of the slowest table queries", "A CloudTrail event for the table", "A metric for consumed write capacity", "A stream with new and old images"],
   ans:3, exp:"Set the stream view type to <code>NEW_AND_OLD_IMAGES</code>. The function then gets both versions of each changed item, in order for each key."},

  {cat:"Development", q:"You need the first 100 bytes of a large object in S3. What do you use?",
   opts:["A <code>HeadObject</code> call for the metadata", "A <code>CopyObject</code> call to a smaller object", "A <code>GetObject</code> call with a <code>Range</code> header", "A <code>ListObjectsV2</code> call with a prefix"],
   ans:2, exp:"A range request returns only the bytes you ask for. It also allows you to download parts of a large object in parallel."},

  {cat:"Development", q:"A mobile app should upload files directly to S3, without AWS credentials in the app. What does the backend hand out?",
   opts:["The access key of a new IAM user", "The bucket name and a public policy", "A presigned URL for the upload", "A CloudFront cookie for the bucket"],
   ans:2, exp:"A presigned URL carries a signature and an expiry. Whoever holds it can do just this one operation, with the rights of the one who signed it."},

  {cat:"Development", q:"An upload of a 3 GB file to S3 often fails near the end. What is the best fix?",
   opts:["Multipart upload, repeating only failed parts", "A longer timeout for one single <code>PutObject</code> call", "A lifecycle rule that keeps the failed uploads", "A bucket with versioning in the same Region"],
   ans:0, exp:"Parts are uploaded alone and in parallel, and only a failed part is sent again. AWS recommends it from 100 MB on. Add a lifecycle rule that removes incomplete uploads."},

  {cat:"Development", q:"Which service fits when many services should react to the same event, each with its own filter on the content?",
   opts:["Amazon SQS FIFO", "AWS AppConfig", "AWS Batch", "Amazon EventBridge"],
   ans:3, exp:"An event bus sends each event to all rules whose pattern matches, and each rule has its own targets. The sender does not know the receivers."},

  {cat:"Development", q:"An order event must reach three services, and each must keep it until it is handled. Which design fits?",
   opts:["An SNS topic that calls all of the services directly", "An SNS topic with an SQS queue for each service", "One Lambda function that writes to three log groups", "One SQS queue that all of the three services read"],
   ans:1, exp:"This is the fan-out pattern. SNS copies the message to each queue, and each service works at its own speed. With one shared queue, only one service would get it."},

  {cat:"Development", q:"Messages of one customer must be handled in order, but different customers in parallel. How do you set this up in SQS?",
   opts:["A standard queue with one single consumer only", "A FIFO queue with one group for all messages", "A FIFO queue with the customer as message group", "A standard queue with a delay for each message"],
   ans:2, exp:"Order is kept inside a message group. Different groups are handled at the same time, so the customer ID is a good group ID."},

  {cat:"Development", q:"A worker needs 3 minutes for a message, but the visibility timeout is 30 seconds. What happens?",
   opts:["The message is moved to another queue at once", "The message is deleted before the work is done", "The worker is stopped by SQS after 30 seconds", "The message appears again and is handled twice"],
   ans:3, exp:"After the timeout, other consumers can see the message again. Set the timeout longer than the work, or extend it with <code>ChangeMessageVisibility</code>."},

  {cat:"Development", q:"How do you reduce empty answers and costs when polling an SQS queue?",
   opts:["Long polling, with up to 20 seconds of wait", "A FIFO queue with content deduplication", "Short polling, with a request each second", "A dead-letter queue with a long retention"],
   ans:0, exp:"With <code>WaitTimeSeconds</code> above 0, the call waits until a message arrives. Short polling answers at once, often with nothing."},

  {cat:"Development", q:"Which state in Step Functions handles each entry of a list with the same steps?",
   opts:["<code>Map</code>", "<code>Wait</code>", "<code>Choice</code>", "<code>Parallel</code>"],
   ans:0, exp:"<code>Map</code> runs its steps once for each item. <code>Parallel</code> runs different branches on the same input."},

  {cat:"Development", q:"A payment step in Step Functions sometimes fails due to a network error. Where do you define the retries?",
   opts:["In a second state machine for errors", "In an alarm on failed executions", "In a loop within the Lambda code", "In a <code>Retry</code> field of the state"],
   ans:3, exp:"<code>Retry</code> sets the errors, the interval, the backoff rate and the number of attempts. <code>Catch</code> says where to go when all attempts have failed."},

  {cat:"Development", q:"When do you choose an Express workflow in Step Functions?",
   opts:["For very many short runs, under 5 minutes", "For runs that must happen exactly once", "For runs that need a year of history", "For runs that wait days for an approval"],
   ans:0, exp:"Express workflows are cheap at a high volume and run for at most 5 minutes. Standard workflows can run for up to a year and keep a full history."},

  {cat:"Development", q:"What is the largest payload for an asynchronous Lambda call today?",
   opts:["256 KB", "1 MB", "50 MB", "6 MB"],
   ans:1, exp:"The limit was raised from 256 KB to 1 MB in October 2025. A synchronous call may have up to 6 MB. For more, store the data in S3 and send the key."},

  {cat:"Development", q:"How do you give a Lambda function more CPU?",
   opts:["Choose a larger instance type", "Add a Lambda layer with more cores", "Raise the ephemeral storage", "Raise its memory setting"],
   ans:3, exp:"CPU grows with memory. At 1,769 MB, a function has the power of one full vCPU. More memory can even be cheaper when the function gets faster."},

  {cat:"Development", q:"A function must unzip a 3 GB file. What do you change?",
   opts:["The size of the environment variables, up to 10 GB", "The timeout, up to 10 hours for large files", "The ephemeral storage in <code>/tmp</code>, up to 10 GB", "The number of layers, up to 10 for each function"],
   ans:2, exp:"<code>/tmp</code> has 512 MB by default and can be set to up to 10,240 MB. For files shared between functions, mount EFS."},

  {cat:"Development", q:"A function works alone but gets a timeout as soon as it is attached to a private subnet and calls a public API. Why?",
   opts:["The function has no public IP in its settings", "The subnet has no route through a NAT gateway", "The function needs a load balancer in the subnet", "The security group blocks all incoming calls"],
   ans:1, exp:"A function in a VPC has no internet access by itself, not even in a public subnet. It needs a private subnet with a route to a NAT gateway."},

  {cat:"Development", q:"Many Lambda functions open too many connections to an RDS database. What is the best fix?",
   opts:["An S3 bucket as a buffer", "Amazon RDS Proxy", "A second availability zone", "A larger Lambda timeout"],
   ans:1, exp:"RDS Proxy keeps a pool of connections and shares it between the functions. It also makes failovers shorter for the app."},

  {cat:"Development", q:"Which cache strategy loads data only when it is asked for and not found?",
   opts:["Lazy loading", "Refresh by timer", "Write-behind", "Write-through"],
   ans:0, exp:"On a miss, the app reads the database and fills the cache. Data can get old, so set a TTL. Write-through updates the cache with each write."},

  {cat:"Development", q:"Your app reads the same DynamoDB items very often and needs microseconds. What do you add with the fewest code changes?",
   opts:["A read replica of the table", "A global table in two Regions", "DynamoDB Accelerator (DAX)", "ElastiCache with own cache code"],
   ans:2, exp:"DAX speaks the DynamoDB API, so you mostly exchange the client. It serves eventually consistent reads from memory."},

  {cat:"Development", q:"Which request header decides which mapping template API Gateway uses for the integration request?",
   opts:["<code>X-Api-Key</code>", "<code>Authorization</code>", "<code>Content-Type</code>", "<code>User-Agent</code>"],
   ans:2, exp:"A non-proxy integration chooses the request template by the <code>Content-Type</code> header. If none matches, the passthrough setting decides."},

  {cat:"Development", q:"A browser app on another domain calls your REST API and fails with a CORS error. With Lambda proxy integration, who must send the CORS headers?",
   opts:["The Lambda function, in its response", "The browser, in its first request", "API Gateway, always by itself", "Route 53, in the DNS record"],
   ans:0, exp:"With proxy integration, API Gateway passes the answer on as it is. The function has to return <code>Access-Control-Allow-Origin</code>, and the <code>OPTIONS</code> method must be answered too."},

  {cat:"Development", q:"How can you use one API Gateway deployment setup with different Lambda aliases for test and production?",
   opts:["With request models", "With binary media types", "With stage variables", "With usage plans"],
   ans:2, exp:"A stage variable such as <code>${stageVariables.alias}</code> can be part of the integration address. Each stage sets its own value."},

  {cat:"Development", q:"Partners should get at most 1,000 calls per day on your REST API. What do you use?",
   opts:["A Cognito group for each day", "A resource policy with a limit", "A Lambda layer with a counter", "Usage plans with API keys"],
   ans:3, exp:"A usage plan sets a quota and a rate for the API keys in it. API keys identify a client, but they are not a login."},

  {cat:"Development", q:"When is an HTTP API in API Gateway a better choice than a REST API?",
   opts:["When you need templates to change requests", "When you need caching in API Gateway itself", "When low cost and low latency matter most", "When you need usage plans and API keys"],
   ans:2, exp:"HTTP APIs are cheaper and faster, and support JWT authorizers. REST APIs have more features, such as caching, usage plans and request validation."},

  {cat:"Development", q:"Clients need live updates from the server over one open connection. Which API Gateway type fits?",
   opts:["Private REST API", "HTTP API with caching", "REST API with a mock", "WebSocket API"],
   ans:3, exp:"A WebSocket API keeps the connection open. The backend sends messages to a connection ID, which you normally store in DynamoDB."},

  {cat:"Development", q:"Several apps use one GraphQL API with live updates and several data sources. Which service fits?",
   opts:["AWS AppSync", "AWS Glue", "AWS App Mesh", "Amazon MQ"],
   ans:0, exp:"AppSync is a managed GraphQL service. Resolvers connect fields to DynamoDB, Lambda, RDS or HTTP, and subscriptions send live updates."},

  {cat:"Development", q:"Records of the same device must be read in order from Kinesis Data Streams. What do you do?",
   opts:["Use a longer retention for the stream", "Use the device ID as the partition key", "Use a random partition key for each record", "Use one stream for each of the devices"],
   ans:1, exp:"All records with the same partition key go to the same shard, and order is kept inside a shard."},

  {cat:"Development", q:"A producer gets <code>ProvisionedThroughputExceededException</code> from a Kinesis stream, but the total traffic is low. Why?",
   opts:["The retention of the stream is too short", "One partition key gets most of the records", "The records are smaller than 1 KB each", "The consumers read the records too slowly"],
   ans:1, exp:"A shard takes 1 MB or 1,000 records per second. A key that is used too often makes one shard hot. Use a key with more different values."},

  {cat:"Development", q:"Log data should arrive in S3 in batches, as Parquet files, without your own consumer. What do you use?",
   opts:["Amazon SQS FIFO", "AWS Step Functions", "Amazon Data Firehose", "Amazon EventBridge Pipes"],
   ans:2, exp:"Firehose collects records, can change them with Lambda or convert them to Parquet, and delivers them to S3, Redshift or OpenSearch."},

  {cat:"Development", q:"You must read from SQS, filter, enrich the message and start a Step Functions run, with as little code as possible. What fits?",
   opts:["CloudWatch Logs Insights", "EventBridge Pipes", "An EC2 worker", "A Kinesis consumer"],
   ans:1, exp:"A pipe connects one source with one target. Filtering and enrichment are built in, so you need no glue function."},

  {cat:"Development", q:"A function should run each day at 9:00 in the time zone of India. What is the simplest solution?",
   opts:["An SQS queue with a delay of 24 hours", "A cron job on a small EC2 instance", "A Lambda function that sleeps until 9:00", "EventBridge Scheduler with a time zone"],
   ans:3, exp:"EventBridge Scheduler supports cron expressions with a time zone, and retries. SQS delays end at 15 minutes."},

  {cat:"Development", q:"An asynchronous Lambda call fails even after the retries. How do you keep the event and the error details?",
   opts:["An on-failure destination", "A second environment variable", "A provisioned concurrency", "A larger memory setting"],
   ans:0, exp:"A destination gets the event together with details about the error and the request. A dead-letter queue gets only the event itself."},

  {cat:"Development", q:"How often does Lambda run a failed asynchronous event by default?",
   opts:["Only one single time", "Five times in total", "Three times in total", "Until it has succeeded"],
   ans:2, exp:"After the first try, Lambda tries two more times. You can set the retries to 0, 1 or 2, and also the maximum age of the event."},

  {cat:"Development", q:"Which information does the <code>context</code> object of a Lambda handler give you?",
   opts:["The code of the previous version", "The time that is left before the timeout", "The body of the request that has arrived", "The IP address of the calling client"],
   ans:1, exp:"<code>context</code> has the request ID, the memory limit, the function name and the remaining time. The data of the call is in <code>event</code>."},

  {cat:"Development", q:"Which part of an ECR image name should you avoid in production task definitions?",
   opts:["The repository name", "The name of the Region", "The account ID", "The tag <code>latest</code>"],
   ans:3, exp:"<code>latest</code> moves, so two tasks can run different code. Use a unique tag, such as the commit, or the digest. Immutable tags prevent overwriting."},

  {cat:"Development", q:"How do you keep an ECR repository from growing without limit?",
   opts:["With a pull-through cache", "With a lifecycle policy", "With a bucket policy", "With a scan on push"],
   ans:1, exp:"A lifecycle policy removes images by age or number, for example untagged images after 14 days."},

  {cat:"Development", q:"How does a developer keep a Dockerfile image small?",
   opts:["With a multi-stage build", "With one layer for each file", "With the build tools in the image", "With the newest base image for all"],
   ans:0, exp:"The first stage builds the program, and the last one gets only the result. Small images start faster and have fewer security holes."},

  {cat:"Development", q:"In an ECS task definition, where do you set the CPU, the memory and the image?",
   opts:["In the task definition itself", "In the service auto scaling policy", "In the lifecycle policy of ECR", "In the settings of the load balancer"],
   ans:0, exp:"The task definition describes the containers. The service says how many copies of it should run, and where."},

  {cat:"Development", q:"A container in ECS on Fargate needs settings that differ per environment, and a password. What is the best way?",
   opts:["Both as plain variables in the task definition", "Settings in the image and the password in a tag", "Both in the image, with one image for each environment", "Variables for settings, <code>secrets</code> for the password"],
   ans:3, exp:"The <code>secrets</code> field loads values from Secrets Manager or Parameter Store when the task starts. The password is then not visible in the task definition."},

  {cat:"Development", q:"What does a decoupled design with a queue between two services give you?",
   opts:["The first always gets the result at once", "The second can be down for a while without data loss", "Both services must always be deployed at the very same time", "Both share one database transaction"],
   ans:1, exp:"The queue keeps messages until the consumer is back. It also smooths peaks, since the consumer works at its own speed."},

  {cat:"Development", q:"You publish to EventBridge with <code>PutEvents</code>, and the call returns HTTP 200. Can you be sure that all events were accepted?",
   opts:["Yes, status 200 means that all are stored", "No, you have to read them back from the bus", "Yes, if there are fewer than 10 events", "No, check <code>FailedEntryCount</code> in the answer"],
   ans:3, exp:"Single entries can fail in a successful call. Look at <code>FailedEntryCount</code> and send the failed entries again."},

  {cat:"Development", q:"What does the AWS SDK do with an API that returns results in pages?",
   opts:["It returns the first page and then an error", "It asks the user for the next page number", "It always returns all of the pages at once", "Paginators fetch the next pages for you"],
   ans:3, exp:"Without a paginator, you must pass the token from the last answer yourself. Forgetting this is a classic mistake with lists over 1,000 objects in S3."},

  {cat:"Development", q:"How does a developer tool such as Kiro work with specs?",
   opts:["It writes code first and deletes the requirements", "It deploys code to production without any review", "It writes requirements and a plan before the code", "It replaces the unit tests of a project"],
   ans:2, exp:"In spec-driven development, requirements, design and tasks are agreed first. The code is then created from them, and a person reviews it."},

  {cat:"Development", q:"Your code sends text to a foundation model through one API and may change the model later. Which call helps?",
   opts:["The <code>PutMetricData</code> API of CloudWatch", "The <code>Converse</code> API of Amazon Bedrock", "The <code>GetObject</code> API of Amazon S3", "The <code>StartExecution</code> API of Step Functions"],
   ans:1, exp:"<code>Converse</code> has the same request format for all models that support messages. With <code>InvokeModel</code>, the body depends on the model."},

  {cat:"Development", q:"A chat feature with Bedrock feels slow, as users wait for the full answer. What do you change in the code?",
   opts:["Use the streaming version of the call", "Use a FIFO queue for the answers", "Use a larger timeout in the browser", "Use a second model at the same time"],
   ans:0, exp:"<code>ConverseStream</code> and <code>InvokeModelWithResponseStream</code> return the text piece by piece. The total time is the same, but the user sees the first words quickly."},

  {cat:"Security", q:"A Lambda function needs to read one S3 bucket. How do you give it access?",
   opts:["With the root account of the AWS account", "With a public bucket and a secret name", "With an execution role that allows this bucket", "With the access keys of an IAM user in the code"],
   ans:2, exp:"Lambda gets temporary credentials from its execution role. Allow only the actions and the bucket that it needs."},

  {cat:"Security", q:"What allows S3 to call a Lambda function when a file arrives?",
   opts:["The execution role of the function itself", "A resource-based policy on the function", "A security group on the bucket", "An access key that is stored in the bucket"],
   ans:1, exp:"The execution role says what the function may do. The resource-based policy says who may call the function."},

  {cat:"Security", q:"Which Cognito part gives users a login and returns JWTs?",
   opts:["A user pool", "A hosted zone", "A user group", "An identity pool"],
   ans:0, exp:"The user pool is the directory and does the sign-in. The identity pool exchanges a login for temporary AWS credentials."},

  {cat:"Security", q:"Signed-in users of a mobile app should upload to their own folder in S3 directly. Which Cognito part gives them AWS credentials?",
   opts:["A Lambda trigger", "A user pool alone", "An app client secret", "An identity pool"],
   ans:3, exp:"The identity pool takes the token from the user pool and returns temporary credentials. A policy variable with the identity ID limits each user to one folder."},

  {cat:"Security", q:"Which token from a Cognito user pool should an API check for permissions?",
   opts:["The CSRF token", "The device token", "The access token", "The refresh token"],
   ans:2, exp:"The access token carries scopes and groups. The ID token describes the user. The refresh token only gets new tokens and belongs nowhere else."},

  {cat:"Security", q:"How do you check a JWT in your own code?",
   opts:["Check the signature, issuer, audience and expiry", "Check that it has three parts with dots", "Decode it and trust the name of the user in it", "Compare it with a copy of it in the database"],
   ans:0, exp:"Anybody can decode or build a JWT. Only the signature, checked with the public keys (JWKS) of the issuer, proves where it came from."},

  {cat:"Security", q:"An API needs a check with a header of a partner's own system. Which API Gateway authorizer fits?",
   opts:["A Cognito authorizer", "A Lambda authorizer", "A usage plan", "An IAM authorizer"],
   ans:1, exp:"Your function gets the token or the request, checks it, and returns a policy. The result can be cached for some time."},

  {cat:"Security", q:"Code in account A needs to read a table in account B. What is the usual way?",
   opts:["Make the table public for a short time", "Copy the access keys from account B", "Assume a role in account B with STS", "Create the same IAM user in both accounts"],
   ans:2, exp:"The role in B trusts account A and allows the read. <code>AssumeRole</code> returns temporary credentials for it."},

  {cat:"Security", q:"What must be true so that <code>sts:AssumeRole</code> works between two accounts?",
   opts:["Both of the accounts are in the same Region of AWS", "The caller is the root user of its own account", "The role has the same name in both accounts", "Both sides allow it: trust policy and caller policy"],
   ans:3, exp:"The trust policy of the role names who may assume it. The caller also needs the permission <code>sts:AssumeRole</code> for this role."},

  {cat:"Security", q:"A policy allows <code>s3:*</code>, and another one on the same user denies <code>s3:DeleteObject</code>. Can the user delete?",
   opts:["Yes, since the allow is broader", "Yes, if the allow was added later", "No, unless the user is asked twice", "No, an explicit deny always wins"],
   ans:3, exp:"IAM starts with an implicit deny. An allow can lift that, but no allow lifts an explicit deny."},

  {cat:"Security", q:"A policy has <code>\"Action\": \"dynamodb:*\"</code> and <code>\"Resource\": \"*\"</code>. What does least privilege ask for?",
   opts:["The same policy, but with a longer name", "A second policy that repeats the first one", "Only the needed actions on the needed table", "All actions, but only during office hours"],
   ans:2, exp:"Start with what the code really calls. IAM Access Analyzer can create a policy from the activity in CloudTrail."},

  {cat:"Security", q:"Where should a database password that changes every 30 days be stored?",
   opts:["In a private Git repository", "In the metadata of an S3 object", "In an environment variable as text", "In Secrets Manager with rotation"],
   ans:3, exp:"Secrets Manager can rotate secrets with a Lambda function, and has built-in support for RDS. The app reads the current value when needed."},

  {cat:"Security", q:"A Lambda function reads a secret for each call, which is slow and costs money. What do you do?",
   opts:["Put the secret into the source code of the function", "Cache it, for example with the Lambda extension", "Write the secret into the log for later calls", "Ask the user for the secret with each request"],
   ans:1, exp:"The Parameters and Secrets extension keeps the value in memory for some time. Choose a TTL that is short enough for your rotation."},

  {cat:"Security", q:"When is Parameter Store enough instead of Secrets Manager?",
   opts:["For settings and secrets without rotation", "For secrets that are larger than one megabyte", "For secrets that rotate each day by themselves", "For secrets that must be shared with the public"],
   ans:0, exp:"Standard parameters are free, and <code>SecureString</code> encrypts them with KMS. Built-in rotation is only in Secrets Manager."},

  {cat:"Security", q:"How does envelope encryption work?",
   opts:["A KMS key encrypts the data, a password encrypts the KMS key", "The data is sent to KMS in small parts and comes back encrypted", "The data is encrypted twice with the same KMS key", "A data key encrypts the data, a KMS key encrypts the data key"],
   ans:3, exp:"Large data stays with you, and only the small data key goes to KMS. You store the encrypted data key next to the data."},

  {cat:"Security", q:"Why can you not encrypt a 10 MB file with the KMS <code>Encrypt</code> call directly?",
   opts:["It works only from inside a VPC", "It works only with text files", "It takes at most 4 KB of data", "It takes at least one hour"],
   ans:2, exp:"Use <code>GenerateDataKey</code> for larger data, or the AWS Encryption SDK, which does envelope encryption for you."},

  {cat:"Security", q:"Which KMS call returns a plain data key and an encrypted copy of it?",
   opts:["<code>GenerateDataKey</code>", "<code>CreateKey</code>", "<code>ReEncrypt</code>", "<code>GetPublicKey</code>"],
   ans:0, exp:"Encrypt with the plain key, then remove it from memory. Keep the encrypted copy, and call <code>Decrypt</code> later to get the plain key back."},

  {cat:"Security", q:"An app uploads to a bucket with SSE-KMS and gets <code>AccessDenied</code>, although <code>s3:PutObject</code> is allowed. What is missing?",
   opts:["A bucket policy that allows everyone", "A public IP address for the client", "The right to use the KMS key", "The right to list all of the buckets"],
   ans:2, exp:"Writing needs <code>kms:GenerateDataKey</code>, and reading needs <code>kms:Decrypt</code>. The key policy must allow it too."},

  {cat:"Security", q:"What is the difference between SSE-S3 and SSE-KMS?",
   opts:["With SSE-S3 each object must have a password", "With SSE-KMS the data is not encrypted at rest", "With SSE-S3 the client encrypts the data first", "With SSE-KMS you control and audit the key"],
   ans:3, exp:"Both encrypt on the server side. SSE-KMS adds key policies and entries in CloudTrail, but also KMS costs and limits."},

  {cat:"Security", q:"S3 must never see the plain data. What do you use?",
   opts:["SSE with KMS keys", "Client-side encryption", "A private bucket policy", "SSE with S3 keys"],
   ans:1, exp:"The app encrypts before the upload and decrypts after the download. With server-side encryption, S3 does the work and sees the data for a moment."},

  {cat:"Security", q:"How do you force HTTPS for an S3 bucket?",
   opts:["Allow only requests from one single VPC endpoint", "Deny requests where <code>aws:SecureTransport</code> is false", "Turn on versioning and the access log of the bucket", "Choose a bucket name that starts with https"],
   ans:1, exp:"A bucket policy with this condition denies all requests over plain HTTP."},

  {cat:"Security", q:"Many KMS calls for S3 objects lead to throttling and costs. What helps without changing the encryption type?",
   opts:["S3 Bucket Keys", "S3 Object Lock", "S3 Select", "S3 Inventory"],
   ans:0, exp:"S3 gets a key for the bucket from KMS and derives the object keys from it. This cuts the number of calls to KMS by a lot."},

  {cat:"Security", q:"How do you find access keys that someone has committed to a Git repository?",
   opts:["With a CloudWatch dashboard", "With a secret scan in the pipeline", "With a branch for each developer", "With a larger build machine"],
   ans:1, exp:"Tools scan the code and its history. A key that was pushed is lost: disable it at once, and do not only delete the line."},

  {cat:"Security", q:"Your logs contain e-mail addresses of customers. What is the best first step?",
   opts:["Send the logs to a second Region", "Give the log group a longer name", "Log them, but only at night", "Mask or drop them before logging"],
   ans:3, exp:"What is not logged cannot leak. In addition, CloudWatch Logs data protection policies can find and mask sensitive data."},

  {cat:"Security", q:"What does a CloudFront signed cookie give you that a signed URL does not?",
   opts:["Access to many files with one signature", "Access directly to the S3 bucket", "Access without any time limit at all", "Access for all users of the internet"],
   ans:0, exp:"Signed URLs fit a single file. Cookies fit many files, such as all parts of a video, without changing the links."},

  {cat:"Security", q:"Which rights does a presigned S3 URL have?",
   opts:["Those of the person who opens the link", "Those of all users in the same group", "Those of the identity that has created it", "Those of the owner of the AWS account"],
   ans:2, exp:"If the creator loses the right, the URL stops working. The URL also ends when the temporary credentials that signed it end."},

  {cat:"Security", q:"A presigned URL made with a Lambda role was set to 7 days, but it stops after some hours. Why?",
   opts:["The temporary credentials of the role have ended", "The clock of the user's browser is not correct", "The bucket allows only one download of each URL", "Lambda deletes its URLs when the function ends"],
   ans:0, exp:"A presigned URL lives at most as long as the credentials that signed it. Seven days are possible only with long-term credentials."},

  {cat:"Security", q:"How do you call a REST API that uses IAM authorization?",
   opts:["Send the user name and the password", "Sign the request with Signature Version 4", "Add the account ID to the address", "Send the secret access key in a header"],
   ans:1, exp:"The signature is computed from the request and the secret key, but the key itself is never sent. The SDKs and many HTTP tools can do it."},

  {cat:"Security", q:"Your Lambda function must talk to DynamoDB without traffic over the internet from a private subnet. What do you add?",
   opts:["A public subnet for it", "A Route 53 health check", "An internet gateway", "A gateway VPC endpoint"],
   ans:3, exp:"Gateway endpoints exist for S3 and DynamoDB and have no extra cost. Other services use interface endpoints (PrivateLink)."},

  {cat:"Security", q:"Requests to Amazon Bedrock must not leave the AWS network. What do you use?",
   opts:["A CloudFront distribution", "A NAT gateway with a filter", "An interface VPC endpoint", "An Elastic IP address"],
   ans:2, exp:"Bedrock supports PrivateLink. An endpoint policy can also limit which models and actions may be used through it."},

  {cat:"Security", q:"How do you limit an app to one certain model in Amazon Bedrock?",
   opts:["Write in the prompt that others are forbidden", "Allow <code>bedrock:InvokeModel</code> only for its ARN", "Give the app a smaller number of tokens", "Delete all the other models from the Region"],
   ans:1, exp:"Access to models is controlled with IAM, like any other API. A prompt is not a security control."},

  {cat:"Security", q:"A chatbot must not answer with credit card numbers or on forbidden topics. What do you put in front of the model?",
   opts:["AWS Shield Advanced", "A Cognito identity pool", "An S3 bucket policy", "Amazon Bedrock Guardrails"],
   ans:3, exp:"Guardrails check the input and the output. They can block topics, filter content, and mask personal data."},

  {cat:"Security", q:"Which attack hides instructions in a document that an AI agent reads?",
   opts:["Stored cross-site scripting", "DNS spoofing", "Indirect prompt injection", "SQL injection"],
   ans:2, exp:"The agent takes the text as an order. Treat outside content as data, filter it, and limit what the agent can do."},

  {cat:"Security", q:"An AI agent can call tools that delete data. What is a good protection?",
   opts:["A role with full rights for all of the tools", "A prompt that asks the agent to be careful", "A person has to approve the risky calls", "A larger model, which makes no mistakes"],
   ans:2, exp:"Give each tool the least rights, and put a human in the loop for actions that cannot be undone."},

  {cat:"Security", q:"How does the Runtime of Amazon Bedrock AgentCore separate the sessions of users by default?",
   opts:["Each session runs in its own microVM", "All sessions share one container", "All sessions run in one Lambda function", "Each session gets its own AWS account"],
   ans:0, exp:"The microVM has its own CPU, memory and file system, and is destroyed after the session. Linking a session to the right user stays the job of your backend."},

  {cat:"Security", q:"What should an agent use to call a third-party API for a user?",
   opts:["The password of the user in the prompt", "The root credentials of the AWS account", "One shared admin key for all of the users", "A token for this user, limited in scope"],
   ans:3, exp:"With a delegated OAuth token, the agent can do only what this user may do. AgentCore Identity can store and refresh such tokens."},

  {cat:"Security", q:"Why should you not log complete prompts and answers of an AI feature without thought?",
   opts:["They cannot be read by CloudWatch", "They can contain personal data", "They are always written in binary", "They make the model learn more slowly"],
   ans:1, exp:"Users type anything into a chat. Mask the data, limit who can read the logs, and set a short retention."},

  {cat:"Security", q:"Which AWS service blocks SQL injection and too many requests in front of API Gateway or CloudFront?",
   opts:["AWS WAF", "Amazon Macie", "AWS Config", "AWS Artifact"],
   ans:0, exp:"WAF rules look at the HTTP request. Managed rule groups cover common attacks, and rate-based rules limit the requests of an IP address."},

  {cat:"Security", q:"Where does the certificate for a custom domain on CloudFront have to be?",
   opts:["In ACM, in the Region of the bucket", "In the S3 bucket, next to the files", "In ACM, in the Region us-east-1", "In Secrets Manager, in each Region"],
   ans:2, exp:"CloudFront is a global service and reads ACM certificates only from us-east-1."},

  {cat:"Security", q:"What does ACM do with a public certificate that was validated by DNS and is in use?",
   opts:["It sends you the private key", "It renews it automatically", "It asks you to pay each year", "It deletes it after 90 days"],
   ans:1, exp:"As long as the CNAME record stays in place, the renewal needs no work from you."},

  {cat:"Security", q:"Internal services need TLS certificates from your own private authority. Which service fits?",
   opts:["AWS Direct Connect", "Amazon Inspector", "AWS Private CA", "AWS Shield"],
   ans:2, exp:"It runs a private certificate authority for you. ACM can issue and renew certificates from it."},

  {cat:"Security", q:"How do you encrypt environment variables of a Lambda function with your own control over the key?",
   opts:["Store the variables in the function name", "Choose a longer name for the variable", "Turn on the logs of the function", "Choose a customer managed KMS key"],
   ans:3, exp:"Lambda always encrypts them at rest. With your own key, you decide who can read them, and you see its use in CloudTrail."},

  {cat:"Security", q:"A developer has only read rights in the console, but may pass any role to a Lambda function. Why is this dangerous?",
   opts:["With <code>iam:PassRole</code> a strong role can be used", "With a role, the function runs more slowly", "With read rights, all of the logs are deleted", "With the console, no MFA is possible at all"],
   ans:0, exp:"Someone who can create a function and pass an admin role can run code as admin. Limit <code>iam:PassRole</code> to certain roles."},

  {cat:"Security", q:"What does the condition key <code>aws:PrincipalOrgID</code> in a bucket policy do?",
   opts:["It allows only files of a certain size", "It allows only the newest version of an object", "It allows only requests that use HTTPS", "It allows only identities of your organization"],
   ans:3, exp:"One line covers all accounts of the organization, also new ones, so you do not have to list account IDs."},

  {cat:"Security", q:"Which is the safest way for GitHub Actions to deploy to AWS?",
   opts:["The root user with a strong password", "A role that is assumed through OIDC", "A public API without any login", "An IAM user with keys in the workflow"],
   ans:1, exp:"GitHub gives the job a short token, and STS exchanges it for temporary credentials. The trust policy limits it to your repository."},

  {cat:"Security", q:"A form field is written into an SQL string. How do you prevent SQL injection?",
   opts:["With parameterized queries", "With an encrypted database", "With a longer table name", "With a check in the browser only"],
   ans:0, exp:"The database gets the query and the values separately, so a value can never become part of the command."},

  {cat:"Security", q:"A multi-tenant app keeps all tenants in one DynamoDB table. How can IAM limit each tenant to its own items?",
   opts:["With a filter expression in the browser", "With a condition on <code>dynamodb:LeadingKeys</code>", "With a longer sort key for each tenant", "With a separate password for each item"],
   ans:1, exp:"The condition compares the partition key with a value from the session, such as the tenant ID."},

  {cat:"Security", q:"What does field-level encryption in CloudFront protect?",
   opts:["The password with which you open the AWS console each day", "The log files of the distribution at rest", "The complete website, instead of using TLS", "Single form fields up to the service that needs them"],
   ans:3, exp:"The edge encrypts, for example, a card number with your public key. Only the service with the private key can read it, and all others in between cannot."},

  {cat:"Security", q:"Which Cognito feature runs your own code when a user signs up, for example to block some domains?",
   opts:["A resource server", "A refresh token", "A Lambda trigger", "A custom domain"],
   ans:2, exp:"The pre sign-up trigger can accept or reject a user. Others change the token or move users from an old system."},

  {cat:"Security", q:"Your function should verify that a message really comes from your SNS topic over HTTPS. What do you check?",
   opts:["The time zone of the server", "The color of the web page", "The signature of the message", "The length of the message"],
   ans:2, exp:"SNS signs each message. Check the signature with the certificate, and check that the certificate's address belongs to AWS."},

  {cat:"Security", q:"Where do temporary credentials on an EC2 instance come from, and what is the safe version?",
   opts:["The metadata service, IMDSv2 with a session token", "The user data script, with the keys in plain text", "The home folder, with a file from the developer", "The security group, with a rule for port 80"],
   ans:0, exp:"IMDSv2 needs a token from a PUT request first. This stops many attacks in which a server is tricked into reading the metadata."},

  {cat:"Security", q:"What should an app do when it gets an <code>ExpiredToken</code> error with an assumed role?",
   opts:["Ask the user to create a new AWS account", "Switch to the access keys of the root user", "Get new temporary credentials from STS", "Send the same request until it is accepted"],
   ans:2, exp:"The SDK credential providers refresh credentials by themselves. The error appears mostly when credentials were copied by hand and kept."},

  {cat:"Testing and deployment", q:"Which line makes a CloudFormation template a SAM template?",
   opts:["<code>AWSTemplateFormatVersion: serverless</code>", "<code>Transform: AWS::Serverless-2016-10-31</code>", "<code>Type: AWS::Lambda::Function</code>", "<code>Runtime: serverless-2016-10-31</code>"],
   ans:1, exp:"The transform turns short SAM resources such as <code>AWS::Serverless::Function</code> into normal CloudFormation resources."},

  {cat:"Testing and deployment", q:"Which command runs a Lambda function on your own machine with a test event?",
   opts:["<code>sam validate</code>", "<code>aws lambda publish-version</code>", "<code>sam deploy</code>", "<code>sam local invoke</code>"],
   ans:3, exp:"It starts the function in a container that is like the Lambda runtime. <code>sam local start-api</code> also gives you a local HTTP endpoint."},

  {cat:"Testing and deployment", q:"You change code often and want it in your test account within seconds. Which SAM command fits?",
   opts:["<code>sam sync --watch</code>", "<code>sam delete</code>", "<code>sam package</code>", "<code>sam logs --tail</code>"],
   ans:0, exp:"It watches the files and updates code directly, without a full CloudFormation deployment. Use it for development only, not for production."},

  {cat:"Testing and deployment", q:"What is a Lambda alias?",
   opts:["A copy of the function's code", "A second name for the runtime", "A name that points to a version", "A list of all environment variables"],
   ans:2, exp:"Clients call the alias, such as <code>prod</code>. For a release, you only move the alias to a new version, and a rollback moves it back."},

  {cat:"Testing and deployment", q:"What is true for a published Lambda version?",
   opts:["Its code and settings cannot be changed", "It is deleted after the next deployment", "Its code can be edited in the console", "It always contains the newest code"],
   ans:0, exp:"Only <code>$LATEST</code> can be changed. A version is a fixed snapshot with its own ARN."},

  {cat:"Testing and deployment", q:"How do you send 10 percent of the calls to a new Lambda version?",
   opts:["With two layers", "With a batch window", "With a weighted alias", "With reserved concurrency"],
   ans:2, exp:"An alias can point to two versions with weights. CodeDeploy uses this for canary and linear deployments."},

  {cat:"Testing and deployment", q:"What does <code>Canary10Percent5Minutes</code> in a SAM deployment mean?",
   opts:["10 percent first, and all the rest after 5 minutes", "10 percent more every 5 minutes, up to 100 percent", "All of the traffic at once, with a test of 5 minutes", "10 percent of users see an error for 5 minutes"],
   ans:0, exp:"Canary moves the traffic in two steps. Linear moves it in equal steps, such as 10 percent each minute."},

  {cat:"Testing and deployment", q:"A Lambda deployment with CodeDeploy should roll back by itself when errors rise. What do you add?",
   opts:["A larger timeout for the function", "A CloudWatch alarm for the deployment", "A manual approval after the release", "A second CloudFormation stack"],
   ans:1, exp:"If the alarm goes off during the traffic shift, CodeDeploy moves the alias back to the old version."},

  {cat:"Testing and deployment", q:"Which hook runs a test function before a new Lambda version gets traffic?",
   opts:["<code>BeforeAllowTraffic</code>", "<code>ValidateService</code>", "<code>AfterInstall</code>", "<code>ApplicationStop</code>"],
   ans:0, exp:"For Lambda there are <code>BeforeAllowTraffic</code> and <code>AfterAllowTraffic</code>. The other hooks belong to deployments on EC2 or on-premises servers."},

  {cat:"Testing and deployment", q:"Which file tells CodeBuild what to do?",
   opts:["<code>appspec.yml</code>", "<code>Dockerrun.aws.json</code>", "<code>template.yaml</code>", "<code>buildspec.yml</code>"],
   ans:3, exp:"<code>buildspec.yml</code> has the phases of the build and the artifacts. <code>appspec.yml</code> belongs to CodeDeploy."},

  {cat:"Testing and deployment", q:"Which phases does a <code>buildspec.yml</code> have, in the right order?",
   opts:["source, install, deploy, approve", "install, pre_build, build, post_build", "plan, apply, build, post_build", "build, install, test, pre_build"],
   ans:1, exp:"You may leave out phases that you do not need. <code>post_build</code> also runs when the build phase has failed."},

  {cat:"Testing and deployment", q:"A build downloads the same packages each time and takes long. What do you do?",
   opts:["Turn off all of the unit tests", "Run the build in a second Region", "Turn on a cache in CodeBuild", "Store the packages in the logs"],
   ans:2, exp:"CodeBuild can keep folders such as the package cache in S3 or locally between builds."},

  {cat:"Testing and deployment", q:"Your company wants to control which npm and PyPI packages are used. Which service stores and proxies them?",
   opts:["AWS CodeArtifact", "AWS AppConfig", "Amazon S3 Glacier", "Amazon ECR"],
   ans:0, exp:"CodeArtifact is a package repository. It can fetch packages from public sources and keep them for you."},

  {cat:"Testing and deployment", q:"A release in CodePipeline needs a yes from a manager. What do you add?",
   opts:["A webhook to the source", "A CloudTrail trail", "A second build project", "A manual approval action"],
   ans:3, exp:"The pipeline waits, and SNS can tell the manager. After 7 days without an answer, the action fails."},

  {cat:"Testing and deployment", q:"How do the stages of a CodePipeline hand files to each other?",
   opts:["As artifacts in an S3 bucket", "As messages in an SQS queue", "As rows in a DynamoDB table", "As tags on the pipeline"],
   ans:0, exp:"Each action can have input and output artifacts. If a stage cannot read them, check the bucket and the KMS key."},

  {cat:"Testing and deployment", q:"In CloudFormation, how do you see what an update will change before it runs?",
   opts:["Read the stack outputs", "Create a change set", "Delete the stack first", "Turn on drift detection"],
   ans:1, exp:"A change set lists what is added, changed or replaced. Look for \"Replacement: True\", as this can mean data loss."},

  {cat:"Testing and deployment", q:"A stack should be deleted, but its database must stay. What do you set?",
   opts:["<code>UpdatePolicy: Keep</code>", "<code>Condition: NoDelete</code>", "<code>DependsOn: Database</code>", "<code>DeletionPolicy: Retain</code>"],
   ans:3, exp:"With <code>Retain</code>, the resource stays when the stack is deleted. <code>Snapshot</code> takes a backup first, for resources that support it."},

  {cat:"Testing and deployment", q:"How does one CloudFormation stack use a value from another stack?",
   opts:["Use <code>Ref</code> with the name of the other stack", "Export it, then use <code>Fn::ImportValue</code>", "Read it from the console with a script", "Copy it by hand into each of the templates"],
   ans:1, exp:"An exported output can be imported in the same account and Region. It cannot be changed or removed while another stack uses it."},

  {cat:"Testing and deployment", q:"Which function in CloudFormation puts parameter values into a string?",
   opts:["<code>Fn::Split</code>", "<code>Fn::Select</code>", "<code>Fn::GetAZs</code>", "<code>Fn::Sub</code>"],
   ans:3, exp:"<code>!Sub \"arn:aws:s3:::${BucketName}/*\"</code> replaces the names in <code>${}</code>. <code>Fn::Join</code> can do it too, but is harder to read."},

  {cat:"Testing and deployment", q:"A CloudFormation template must use different instance sizes for test and production. What do you use?",
   opts:["A drift check for each stage", "A stack policy for each size", "A parameter with a mapping", "Two outputs with one name"],
   ans:2, exp:"<code>Mappings</code> hold fixed values per key, and <code>Fn::FindInMap</code> reads them. <code>Conditions</code> decide whether a resource is created at all."},

  {cat:"Testing and deployment", q:"What happens by default when creating a CloudFormation stack fails in the middle?",
   opts:["The complete AWS account is locked", "The stack goes on with the next resource", "The created resources are kept for ever", "All that was created is rolled back"],
   ans:3, exp:"For debugging, you can switch the rollback off or keep the resources that worked."},

  {cat:"Testing and deployment", q:"How do you deploy a small Lambda function in one CloudFormation file, without a zip file?",
   opts:["With a script in <code>Parameters</code>", "With a layer in <code>Outputs</code>", "With an image in <code>Metadata</code>", "With inline code in <code>ZipFile</code>"],
   ans:3, exp:"<code>ZipFile</code> works for short Node.js and Python functions. For all others, use an S3 object or a container image."},

  {cat:"Testing and deployment", q:"How do you define AWS resources in Go or TypeScript instead of YAML?",
   opts:["With the AWS CDK", "With AWS X-Ray", "With AWS Budgets", "With AWS Config"],
   ans:0, exp:"The CDK creates a CloudFormation template from your code. <code>cdk diff</code> shows the changes, and <code>cdk deploy</code> runs them."},

  {cat:"Testing and deployment", q:"Why does the CDK need <code>cdk bootstrap</code> once per account and Region?",
   opts:["It creates the first version of your app", "It deletes old stacks in the account", "It creates a bucket and roles for deployments", "It installs the AWS CLI on the computer you use"],
   ans:2, exp:"The bootstrap stack holds the assets, such as zip files and images, and the roles that the deployment uses."},

  {cat:"Testing and deployment", q:"Which Beanstalk deployment policy keeps the full capacity and uses new instances, but no second environment?",
   opts:["Rolling", "Blue/green", "Immutable", "All at once"],
   ans:2, exp:"Immutable starts a new group of instances next to the old one. If a health check fails, it is simply removed."},

  {cat:"Testing and deployment", q:"Which deployment method lets you go back in seconds, as the old environment is still there?",
   opts:["Rolling", "Blue/green", "All at once", "In place"],
   ans:1, exp:"Traffic is switched from the old to the new environment, and can be switched back. It costs more, since both run for a while."},

  {cat:"Testing and deployment", q:"An ECS service has 4 tasks, <code>minimumHealthyPercent</code> is 100 and <code>maximumPercent</code> is 200. What happens in a rolling update?",
   opts:["Two old tasks stop before new ones start", "All old tasks stop at the same moment", "New tasks start before old ones stop", "No new tasks start until you approve"],
   ans:2, exp:"At least 4 healthy tasks must run all the time, and up to 8 are allowed. So the new ones start first."},

  {cat:"Testing and deployment", q:"A new ECS version keeps crashing. What stops the rollout and returns to the old version?",
   opts:["The container definition", "The deployment circuit breaker", "The capacity provider", "The task execution role of ECS"],
   ans:1, exp:"If tasks do not become healthy, the circuit breaker marks the deployment as failed. With rollback on, ECS returns to the last good version."},

  {cat:"Testing and deployment", q:"Which Kubernetes probe decides whether a Pod on EKS gets traffic?",
   opts:["The startup probe", "The readiness probe", "The liveness probe", "The shutdown probe"],
   ans:1, exp:"If the readiness probe fails, the Pod is removed from the Service. A failed liveness probe restarts the container."},

  {cat:"Testing and deployment", q:"An app on EKS needs 60 seconds to start and is killed again and again. What helps?",
   opts:["A shorter liveness probe", "A second Service", "A larger node group", "A startup probe"],
   ans:3, exp:"Until the startup probe succeeds, the liveness probe does not run, so a slow start is not taken for a crash."},

  {cat:"Testing and deployment", q:"What should a container health check test?",
   opts:["That the app can really answer requests", "That the log file is not empty", "That the container has a name and a tag", "That the image was built this week"],
   ans:0, exp:"Keep the check fast and simple. If it depends on other systems, an outage there can restart all of your containers."},

  {cat:"Testing and deployment", q:"How do you test code that calls AWS services in a unit test?",
   opts:["Replace the client with a mock", "Call the production account", "Leave this code without tests", "Use the root user for the test"],
   ans:0, exp:"Unit tests should be fast and work offline. Test the real connection in a few integration tests in a test account."},

  {cat:"Testing and deployment", q:"Your front end is ready before the backend. How can API Gateway help?",
   opts:["With a WAF rule", "With a mock integration", "With a private endpoint", "With a usage plan"],
   ans:1, exp:"A mock integration returns fixed answers without any backend. It is also handy for <code>OPTIONS</code> requests."},

  {cat:"Testing and deployment", q:"How do you test a Lambda function with events that the whole team can use?",
   opts:["With provisioned concurrency", "With events in a private notebook", "With a longer function timeout", "With shareable test events"],
   ans:3, exp:"Shareable events are stored in the EventBridge schema registry, and others with access can use them in the console. <code>sam remote test-event</code> manages them too."},

  {cat:"Testing and deployment", q:"You want to turn on a feature for 5 percent of the users without a new deployment. Which service fits?",
   opts:["AWS AppConfig", "AWS Backup", "AWS CodeBuild", "Amazon Inspector"],
   ans:0, exp:"AppConfig stores settings and feature flags, rolls them out step by step, and can roll back when an alarm goes off."},

  {cat:"Testing and deployment", q:"What does AppConfig do with a configuration before it is rolled out?",
   opts:["It sends it to all users by e-mail", "It deletes all of the older versions", "It checks it with a schema or a function", "It translates it into another language"],
   ans:2, exp:"Validators stop broken settings, such as text where a number belongs. A wrong setting can be as harmful as wrong code."},

  {cat:"Testing and deployment", q:"What is an advantage of a container image for Lambda over a zip file?",
   opts:["It can be up to 10 GB in size", "It needs no execution role", "It has no cold start at all", "It can run for up to one day"],
   ans:0, exp:"A zip deployment is limited to 250 MB unzipped, including layers. All other Lambda limits are the same for both."},

  {cat:"Testing and deployment", q:"How many layers can one Lambda function use?",
   opts:["10", "50", "1", "5"],
   ans:3, exp:"All layers and the code together may have up to 250 MB unzipped. Layers do not work with container images, where you put the libraries into the image."},

  {cat:"Testing and deployment", q:"How do you manage different settings for dev, test and prod with one SAM template?",
   opts:["With changes in the console after a deployment", "With parameters and a <code>samconfig.toml</code>", "With comments that you switch on and off", "With three copies of the same template"],
   ans:1, exp:"One template keeps all environments alike. <code>samconfig.toml</code> has a section for each environment, chosen with <code>--config-env</code>."},

  {cat:"Testing and deployment", q:"A pipeline should use an API stage for tests before production. What is the usual flow?",
   opts:["Run the tests by hand once in each quarter", "Deploy to a test stage, run tests, then promote", "Test only the parts that have no users", "Deploy to production, then run the tests there"],
   ans:1, exp:"Integration tests run against a real stage. Only when they pass does the same artifact go to production."},

  {cat:"Testing and deployment", q:"You changed a REST API in API Gateway, but clients still see the old behavior. What did you forget?",
   opts:["To restart the Lambda function", "To change the name of the API", "To delete all of the API keys", "To deploy the API to a stage"],
   ans:3, exp:"Changes are only a draft until you create a deployment. HTTP APIs can be set to deploy automatically."},

  {cat:"Testing and deployment", q:"How do you test a new version of a REST API with a small part of the real traffic?",
   opts:["With a canary release on the stage", "With a longer cache time on the stage", "With a second AWS account for all users", "With a mock integration for all users"],
   ans:0, exp:"The canary gets a percentage of the requests and has its own logs and metrics. After that, promote it or remove it."},

  {cat:"Testing and deployment", q:"An AI tool has written unit tests for your code. What do you do before you merge them?",
   opts:["Merge them, as they are green", "Delete your own tests, as they are older", "Check that they test the right behavior", "Raise the coverage goal to 100 percent"],
   ans:2, exp:"Generated tests can confirm a bug, or check nothing that matters. Read them like code from a colleague."},

  {cat:"Testing and deployment", q:"A deployment to EC2 with CodeDeploy fails, and the instance shows no activity at all. What do you check first?",
   opts:["Whether the bucket has versioning", "Whether the CodeDeploy agent is running", "Whether the app has enough users", "Whether the instance has a public IP"],
   ans:1, exp:"The agent asks the service for work. It must run, reach the service, and the instance profile must allow reading the files from S3."},

  {cat:"Troubleshooting and optimization", q:"A Lambda function writes no logs to CloudWatch at all. What is the most likely cause?",
   opts:["Its memory is set to more than 1 GB", "Its timeout is longer than one minute", "Its code has too many log lines", "Its role lacks rights for CloudWatch Logs"],
   ans:3, exp:"The role needs <code>logs:CreateLogGroup</code>, <code>logs:CreateLogStream</code> and <code>logs:PutLogEvents</code>. The managed policy <code>AWSLambdaBasicExecutionRole</code> has them."},

  {cat:"Troubleshooting and optimization", q:"Which Lambda metric shows that calls were rejected due to the concurrency limit?",
   opts:["<code>Errors</code>", "<code>Duration</code>", "<code>Throttles</code>", "<code>IteratorAge</code>"],
   ans:2, exp:"Synchronous callers get status 429. For asynchronous calls, Lambda tries again for up to 6 hours."},

  {cat:"Troubleshooting and optimization", q:"<code>IteratorAge</code> of a Lambda function that reads from Kinesis grows. What does it mean?",
   opts:["The function has not been updated for long", "The records are too small for the function", "The function cannot keep up with the stream", "The stream contains no new records at all"],
   ans:2, exp:"The oldest record waits longer and longer. Make the function faster, use larger batches, add shards, or raise the parallelization factor."},

  {cat:"Troubleshooting and optimization", q:"One broken record in a Kinesis shard blocks a Lambda function for hours. What do you set?",
   opts:["A longer retention and more memory for the stream", "A retry limit, bisecting and a failure destination", "A larger batch size without any retry limit", "A second stream with the same broken records"],
   ans:1, exp:"By default, Lambda repeats the batch until the record expires. Limit the retries, split the batch on errors, and send the details to a destination."},

  {cat:"Troubleshooting and optimization", q:"Which two services show where the time goes in a request through several services?",
   opts:["Cost Explorer and the billing dashboard", "CodeBuild reports and AWS Artifact", "X-Ray traces and the CloudWatch trace map", "IAM Access Analyzer and Amazon Macie"],
   ans:2, exp:"A trace has a segment for each service. The map shows which connection is slow or returns errors."},

  {cat:"Troubleshooting and optimization", q:"How do you turn on tracing for a Lambda function?",
   opts:["Install the X-Ray daemon in a layer", "Add the word trace to the log lines", "Create an EC2 instance for the traces", "Turn on active tracing for the function"],
   ans:3, exp:"Lambda runs the daemon for you. The role needs the right to write to X-Ray, and your code can add subsegments."},

  {cat:"Troubleshooting and optimization", q:"What is the difference between annotations and metadata in X-Ray?",
   opts:["Annotations are indexed, so you can search for them", "Annotations can hold any kind of object, of any size", "Metadata is indexed, so you can search for it", "Metadata is visible only to the root user"],
   ans:0, exp:"Use annotations for values such as a customer ID, for filtering. Metadata is for extra data that you only want to look at."},

  {cat:"Troubleshooting and optimization", q:"Containers on ECS should send traces. Which library setup does AWS recommend for new apps?",
   opts:["A self-made format in the log file", "The X-Ray SDK from the year 2017", "OpenTelemetry, for example with ADOT", "A screenshot of each slow request"],
   ans:2, exp:"The X-Ray SDKs and the daemon are in maintenance mode since 2026. OpenTelemetry is the open standard, and X-Ray accepts its traces."},

  {cat:"Troubleshooting and optimization", q:"How do you create a metric from a Lambda function without an extra API call?",
   opts:["Write the number into the function name", "Send an e-mail for each of the values", "Store the values in a Lambda layer", "Write logs in embedded metric format"],
   ans:3, exp:"CloudWatch reads the metrics from the structured log line. <code>PutMetricData</code> works too, but adds time and cost to each call."},

  {cat:"Troubleshooting and optimization", q:"You want to know how often the word \"timeout\" appears in the logs, as a graph. What do you use?",
   opts:["A subscription to an SNS topic", "A metric filter on the log group", "A lifecycle rule on the log group", "A resource policy on the log group"],
   ans:1, exp:"A metric filter counts matches as they arrive, and you can set an alarm on the metric. It does not count old log entries."},

  {cat:"Troubleshooting and optimization", q:"Which tool finds the 20 slowest requests in the logs of last night?",
   opts:["CloudWatch Logs Insights", "CloudWatch Synthetics", "AWS Trusted Advisor", "AWS Compute Optimizer"],
   ans:0, exp:"A query such as <code>fields @duration | sort @duration desc | limit 20</code> searches the logs directly."},

  {cat:"Troubleshooting and optimization", q:"Why should an app write logs as JSON?",
   opts:["So that nobody else can read the logs", "So that tools can search single fields", "So that the app needs no error handling", "So that the logs need no storage at all"],
   ans:1, exp:"With structured logs, you can filter by fields such as <code>orderId</code> or <code>level</code>. Add a correlation ID to follow a request across services."},

  {cat:"Troubleshooting and optimization", q:"API Gateway returns 504. What has happened?",
   opts:["The backend did not answer in time", "The client has sent a wrong API key", "The backend sent a malformed answer", "The client has sent too many requests"],
   ans:0, exp:"504 is a timeout of the integration, by default after 29 seconds. 502 means a bad answer, 403 no access, and 429 too many requests."},

  {cat:"Troubleshooting and optimization", q:"A report behind API Gateway takes 5 minutes. What is the best design?",
   opts:["Return a job ID at once and work in the background", "Call the same address again until it is finished", "Add an API Gateway cache with a long lifetime", "Raise the timeout of the browser to 5 minutes"],
   ans:0, exp:"Start the job asynchronously, for example with SQS or Step Functions. The client asks for the status later or gets a message."},

  {cat:"Troubleshooting and optimization", q:"Which API Gateway metric shows the time without the overhead of API Gateway itself?",
   opts:["<code>CacheHitCount</code>", "<code>IntegrationLatency</code>", "<code>4XXError</code>", "<code>Latency</code>"],
   ans:1, exp:"<code>Latency</code> is the full time in API Gateway. If both are nearly equal, the backend is the slow part."},

  {cat:"Troubleshooting and optimization", q:"Which status code does a client get from an AWS API when it is throttled?",
   opts:["404 with a missing resource", "200 with an empty answer in the body", "429 or 400 with a throttling error", "301 with a new address"],
   ans:2, exp:"Services differ: DynamoDB, for example, uses 400 with an exception name. So check the error code, not only the status."},

  {cat:"Troubleshooting and optimization", q:"A DynamoDB table in on-demand mode is throttled, although the account limit is far away. What is the likely reason?",
   opts:["An unused index", "A missing backup", "A hot partition key", "A wrong time zone"],
   ans:2, exp:"One partition gives up to 3,000 read units and 1,000 write units per second. Spread the traffic over more key values."},

  {cat:"Troubleshooting and optimization", q:"How do you find out which keys of a DynamoDB table get the most traffic?",
   opts:["CloudWatch Contributor Insights", "AWS Certificate Manager", "AWS Cost and Usage Report", "Amazon Route 53 Resolver"],
   ans:0, exp:"It shows the most used and the most throttled keys of a table or index."},

  {cat:"Troubleshooting and optimization", q:"A function calls three independent APIs one after another. How do you make it faster?",
   opts:["Call each of them two times", "Call them in another order", "Call them from three layers", "Call them at the same time"],
   ans:3, exp:"Independent waiting can overlap, for example with goroutines or <code>Promise.all</code>. The total time is then that of the slowest call."},

  {cat:"Troubleshooting and optimization", q:"How do you find the best memory setting for a Lambda function?",
   opts:["Always choose the largest setting for safety", "Always choose the smallest setting to save money", "Use the same setting as for the old server", "Measure several settings and compare cost and time"],
   ans:3, exp:"The tool AWS Lambda Power Tuning runs the function with several settings. AWS Compute Optimizer also gives advice."},

  {cat:"Troubleshooting and optimization", q:"A Java function has long cold starts. What helps without paying for capacity that waits?",
   opts:["Lambda SnapStart", "A longer timeout", "A larger zip file", "Provisioned concurrency"],
   ans:0, exp:"SnapStart saves a snapshot after the init phase and starts from it. For Java there is no extra charge. Provisioned concurrency is paid for all the time."},

  {cat:"Troubleshooting and optimization", q:"What removes cold starts for a predictable peak at 9:00?",
   opts:["A larger ephemeral storage", "Reserved concurrency of one", "Provisioned concurrency on a schedule", "A dead-letter queue for calls in the peak"],
   ans:2, exp:"Application Auto Scaling can raise provisioned concurrency before the peak and lower it after. It works on a version or an alias, not on <code>$LATEST</code>."},

  {cat:"Troubleshooting and optimization", q:"One function uses up the concurrency of the whole account. How do you protect the others?",
   opts:["Give it a reserved concurrency", "Give it a second environment variable", "Give it a provisioned concurrency", "Give it a longer function name"],
   ans:0, exp:"Reserved concurrency is also an upper limit. The rest of the account limit stays free for the other functions."},

  {cat:"Troubleshooting and optimization", q:"What happens when you set the reserved concurrency of a function to 0?",
   opts:["The function runs without any limit", "The function is not run any more", "The function is deleted at once", "The function runs once per day"],
   ans:1, exp:"This is a quick emergency stop, for example when a function calls itself in a loop."},

  {cat:"Troubleshooting and optimization", q:"A Lambda function writes to the same S3 bucket that triggers it. What is the danger?",
   opts:["A missing role for the function", "A smaller size for each new file", "A slower start of the function", "An endless loop with high costs"],
   ans:3, exp:"Each new object starts the function again. Use another bucket or prefix. Lambda can detect some of these loops and stop them."},

  {cat:"Troubleshooting and optimization", q:"A single <code>Scan</code> of a DynamoDB table slows down the live app. What is a better plan?",
   opts:["A scan with a strongly consistent read", "A scan with ten times as many threads", "A scan that starts during the peak hours", "An export to S3, or a query on an index"],
   ans:3, exp:"An export to S3 uses no read capacity of the table. If you must scan, use small pages and limit the speed."},

  {cat:"Troubleshooting and optimization", q:"Which header tells you whether an object came from the CloudFront cache?",
   opts:["<code>Accept</code>", "<code>Set-Cookie</code>", "<code>X-Cache</code>", "<code>Host</code>"],
   ans:2, exp:"It says \"Hit from cloudfront\" or \"Miss from cloudfront\". A low hit rate often comes from too many headers, cookies or query strings in the cache key."},

  {cat:"Troubleshooting and optimization", q:"You deploy a new <code>app.js</code>, but users get the old one from CloudFront. What is the best long-term solution?",
   opts:["A new distribution for each release", "File names with a version or hash", "An invalidation of all files each hour", "A cache time of zero for all files"],
   ans:1, exp:"With <code>app.4f2a.js</code>, a new version is a new file, so long cache times are safe. An invalidation helps once, for the HTML file."},

  {cat:"Troubleshooting and optimization", q:"How do you raise the cache hit rate of a CloudFront distribution for images?",
   opts:["Leave cookies and unused headers out of the cache key", "Set the cache time of the images to one second", "Send all headers of the browser to the origin", "Add the user ID to the address of each of the images"],
   ans:0, exp:"Each different key is a separate copy in the cache. Only values that really change the answer belong in the key."},

  {cat:"Troubleshooting and optimization", q:"ElastiCache shows many evictions. What does it mean?",
   opts:["The memory is full and entries are pushed out", "The entries have reached the end of their TTL", "The cache was restarted by an administrator", "The clients have no right to read the entries"],
   ans:0, exp:"Useful entries are lost, and the hit rate falls. Use a larger node, more shards, or shorter lifetimes."},

  {cat:"Troubleshooting and optimization", q:"A cache entry expires, and thousands of requests hit the database. How do you soften this?",
   opts:["Turn the cache off when the traffic is high", "Let one request refresh it, and vary the TTLs", "Remove the TTL and never refresh the entry", "Let each request write the entry to the cache"],
   ans:1, exp:"This is a cache stampede. A short lock or a refresh before the end helps, and random TTLs stop many entries from ending together."},

  {cat:"Troubleshooting and optimization", q:"Your app needs to know why a CloudFormation update failed. Where do you look first?",
   opts:["At the metrics of the S3 bucket", "At the last line of the billing report", "At the DNS records of the domain", "At the first failed event of the stack"],
   ans:3, exp:"Later errors are often only results of the first one. The reason stands in the status text of that event."},

  {cat:"Troubleshooting and optimization", q:"A CloudFormation stack is in <code>UPDATE_ROLLBACK_FAILED</code>. What do you do?",
   opts:["Wait, as it repairs itself after a day", "Rename the stack in the template", "Fix the cause and continue the rollback", "Delete the AWS account and start again"],
   ans:2, exp:"Often somebody has changed or deleted a resource by hand. After the fix, use <code>ContinueUpdateRollback</code>, and skip resources if needed."},

  {cat:"Troubleshooting and optimization", q:"Which service tells you who deleted a DynamoDB table?",
   opts:["Amazon Inspector", "Amazon CloudWatch metrics", "AWS CloudTrail", "AWS X-Ray"],
   ans:2, exp:"CloudTrail records API calls with the identity, the time and the IP address. The event history covers the last 90 days."},

  {cat:"Troubleshooting and optimization", q:"An ECS task on Fargate stops right after the start with <code>CannotPullContainerError</code>. What do you check?",
   opts:["The health check of the load balancer", "The execution role and the way to ECR", "The task role and the way to DynamoDB", "The number of tasks in the service"],
   ans:1, exp:"Fargate needs the right to pull the image, and a network path: a public IP, a NAT gateway, or VPC endpoints."},

  {cat:"Troubleshooting and optimization", q:"A container is stopped with exit code 137. What does it often mean?",
   opts:["It ended normally after its work", "It had no right to write its logs", "It used more memory than allowed", "It could not find its start file"],
   ans:2, exp:"137 is 128 plus 9, so it was killed with SIGKILL, often for lack of memory. Look at the stop reason and the memory metric."},

  {cat:"Troubleshooting and optimization", q:"What does a good alarm on a web API watch?",
   opts:["The number of lines in the source code", "The error rate and the slow requests (p99)", "The average time of all requests only", "The free disk space of the developer"],
   ans:1, exp:"An average hides slow requests. Percentiles show what the slowest users see."},

  {cat:"Troubleshooting and optimization", q:"Requests fail only sometimes, right after a load balancer removes old targets. What helps?",
   opts:["Finish open requests before stopping", "Use more health checks per second", "Turn off the logs of the targets", "Stop the targets without a delay"],
   ans:0, exp:"The deregistration delay gives open requests time. The app should also catch SIGTERM, stop taking new work and finish the rest."},

  {cat:"Troubleshooting and optimization", q:"Your SQS queue grows. Which metric is best for scaling the workers?",
   opts:["The size of the messages", "The age of the queue", "The number of queues", "The backlog per worker"],
   ans:3, exp:"Divide the visible messages by the number of workers. If one worker can handle 100 in the desired time, that is your target value."},

  {cat:"Troubleshooting and optimization", q:"How do you see at once when messages land in a dead-letter queue?",
   opts:["A daily look at the AWS bill", "A longer retention of the main queue", "An alarm on the number of visible messages", "A FIFO queue instead of a standard one"],
   ans:2, exp:"A dead-letter queue should normally be empty, so an alarm at 1 or more is right. After the fix, send them back with a redrive."},

  {cat:"Troubleshooting and optimization", q:"A Bedrock call returns <code>ThrottlingException</code> at peak times. What do you do in the code?",
   opts:["Put the access key into the prompt", "Retry with backoff, and limit parallel calls", "Send longer prompts with fewer line breaks", "Call the model again at once in an endless loop"],
   ans:1, exp:"Models have quotas for requests and tokens per minute. Cross-Region inference and a higher quota help with steady load."},

  {cat:"Troubleshooting and optimization", q:"Which value should you watch to keep the costs of an AI feature under control?",
   opts:["Input and output tokens per request", "The number of files in the project", "The length of the function name", "The temperature of the model"],
   ans:0, exp:"You pay per token. Shorter context, prompt caching, a smaller model and a limit for the answer reduce the cost."},

  {cat:"Troubleshooting and optimization", q:"An AI tool explains an error in your logs and suggests a fix. What is the right next step?",
   opts:["Apply the fix in production at once", "Delete the logs that show the error", "Give the tool administrator rights", "Check the reason and test the fix first"],
   ans:3, exp:"The advice can be wrong or too broad. Reproduce the error, understand the reason, and test the change in a safe place."},

  {cat:"Troubleshooting and optimization", q:"A Lambda function in Go fails only in production with \"access denied\" for a table. How do you find the missing right fastest?",
   opts:["Create the table again with another name", "Read the action and the ARN in the error text", "Give the function administrator rights for good", "Raise the memory until the error is gone"],
   ans:1, exp:"The message names the role, the action and the resource. Add exactly this to the role, and compare the table name with the environment."},
];
