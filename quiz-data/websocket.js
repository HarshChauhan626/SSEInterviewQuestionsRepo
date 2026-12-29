window.QUIZ_DATA = [
  {cat:"Protocol", q:"How does a WebSocket connection start?",
   opts:["As a DNS query with a special type", "As a UDP packet that contains a key", "As an HTTP request that asks for an upgrade", "As an e-mail with a link to the server"],
   ans:2, exp:"In HTTP/1.1, the client sends <code>Upgrade: websocket</code>. The server answers with status 101, and from then on both sides send frames."},

  {cat:"Protocol", q:"Which status code confirms the switch to WebSocket in HTTP/1.1?",
   opts:["200", "204", "101", "301"],
   ans:2, exp:"101 means \"Switching Protocols\". Any other answer means that the connection stays normal HTTP."},

  {cat:"Protocol", q:"What does full-duplex mean?",
   opts:["Both sides can send at the same time", "Both sides must take turns when sending", "Each message is sent twice, to be safe", "Each message is confirmed by the other side"],
   ans:0, exp:"A phone call is full-duplex, a walkie-talkie is not. The server can send without being asked."},

  {cat:"Protocol", q:"What is the difference between <code>ws://</code> and <code>wss://</code>?",
   opts:["The second one allows larger messages", "The second one is a newer version", "The second one works without a server", "The second one is encrypted with TLS"],
   ans:3, exp:"Always use wss in production. It also gets through proxies better, as they cannot see and disturb the content."},

  {cat:"Protocol", q:"What is the <code>Sec-WebSocket-Key</code> header for?",
   opts:["Showing that the server really speaks WebSocket", "Choosing the server that has the least load", "Logging the user in at the server", "Encrypting all messages of the connection"],
   ans:0, exp:"The server computes an answer from the key. This prevents mix-ups with caches or servers that do not know the protocol. It is no protection against attackers."},

  {cat:"Protocol", q:"Which frames check whether the other side is still there?",
   opts:["Open and close", "Text and binary", "Start and stop", "Ping and pong"],
   ans:3, exp:"The other side must answer a ping with a pong. Browsers answer by themselves, but JavaScript cannot send pings, so many apps use their own heartbeat."},

  {cat:"Protocol", q:"What are subprotocols such as <code>graphql-transport-ws</code> for?",
   opts:["Agreeing on which port is used", "Agreeing on what the messages mean", "Agreeing on who pays for the traffic", "Agreeing on how messages are encrypted"],
   ans:1, exp:"WebSocket itself only moves messages. A subprotocol, chosen in the handshake, says how they look."},

  {cat:"Protocol", q:"Which close code means that the connection was closed normally?",
   opts:["1006", "1000", "1011", "1009"],
   ans:1, exp:"1006 is not sent by anybody: the browser shows it when the connection broke without a goodbye. 1009 means a message was too big, and 1011 is a server error."},

  {cat:"Choice", q:"Only the server sends updates, such as live scores. What is often simpler than WebSocket?",
   opts:["A new page load each second", "A file that users download", "Server-Sent Events", "Two WebSockets for each user"],
   ans:2, exp:"SSE runs over normal HTTP, reconnects by itself and works with usual proxies. It sends text in one direction only."},

  {cat:"Choice", q:"Which app needs WebSocket the most?",
   opts:["A form for changing the password", "A page with the opening hours of a shop", "A drawing board used by several people", "A report that is made once a month"],
   ans:2, exp:"Many small messages in both directions, with little delay: that is the case for WebSocket."},

  {cat:"Choice", q:"What is the main cost of short polling?",
   opts:["Many requests that bring nothing new", "Many servers that must know each other", "Many connections that stay open for hours", "Many messages that arrive in the wrong order"],
   ans:0, exp:"The client asks again and again, and most answers are empty. For rare updates and few users it can still be the easiest way."},

  {cat:"Choice", q:"Which newer browser API runs over HTTP/3 and offers several streams?",
   opts:["WebAuthn", "WebTransport", "WebAssembly", "WebStorage"],
   ans:1, exp:"With several streams, a lost packet holds up only one of them. Check the browser support before you depend on it."},

  {cat:"Scaling", q:"Two users of a chat are connected to different servers. How does a message get across?",
   opts:["Through a broker, such as Redis pub/sub or Kafka", "Through the browser of the user who sends it", "Through a database that both users open directly", "Through the load balancer, which stores the text"],
   ans:0, exp:"Each server listens on the broker and passes messages on to its own connections."},

  {cat:"Scaling", q:"What mostly limits the number of open connections on one server?",
   opts:["The speed of the graphics card", "Memory and file descriptors", "The number of ports, 65,535 in total", "The length of the domain name"],
   ans:1, exp:"The port limit applies to one client address, not to the server's listening port. Each connection costs memory and a file descriptor."},

  {cat:"Scaling", q:"Why is a plain round robin load balancer a problem for long connections?",
   opts:["Each message goes to a different server than the last one", "It cannot forward any connection that is encrypted", "It closes the connection after each message", "New servers stay empty, as old connections do not move"],
   ans:3, exp:"After scaling out, old servers keep their users. Use least connections, and let clients reconnect from time to time."},

  {cat:"Scaling", q:"Do WebSocket connections need sticky sessions?",
   opts:["Yes, as the protocol sends a cookie each time", "Yes, or each message goes to another server", "No, because the browser holds all of the state", "The open connection stays on its server anyway"],
   ans:3, exp:"One connection is one TCP connection. Stickiness matters for libraries that begin with several polling requests, such as Socket.IO."},

  {cat:"Scaling", q:"A server must be replaced. How do you treat its 50,000 connections?",
   opts:["Copy the connections to the new server in a file", "Wait until all users have closed their browser", "Ask clients to reconnect slowly, spread over time", "Close all of them at once and start the new server"],
   ans:2, exp:"If all come back in the same second, they can bring down the new servers. Send a close message in portions, and let clients wait a random time."},

  {cat:"Scaling", q:"A group has 100,000 members online. What is the costly part of one message?",
   opts:["Saving it in the database once", "Reading it from the sender", "Checking its spelling", "Sending it out to each connection"],
   ans:3, exp:"This is fan-out. Send it once to each server, encode it once there, and write it to the local connections."},

  {cat:"Scaling", q:"How do you find the server to which a user is connected?",
   opts:["A shared table maps each user to a server", "The oldest server always has the connection", "The server's name is a part of the user's name", "The user's browser asks each server in turn"],
   ans:0, exp:"Keep it for example in Redis, with a time limit that heartbeats renew. Then entries of a crashed server disappear."},

  {cat:"Reliability", q:"Does WebSocket make sure that a message was handled?",
   opts:["Yes, if the connection is encrypted", "Yes, as TCP confirms each message", "No, the app must confirm it itself", "No, but the browser sends it again"],
   ans:2, exp:"TCP confirms that bytes reached the other machine, not that the app has worked with them. Use IDs and your own confirmations."},

  {cat:"Reliability", q:"A phone was offline for a minute. How does it get what it missed?",
   opts:["It gets them from another phone nearby", "It sends the last number it has seen", "It waits until they are sent once more", "It asks for all messages since the start"],
   ans:1, exp:"Messages have growing numbers, and the server keeps recent ones. The client asks for all after its last number."},

  {cat:"Reliability", q:"How should a client wait between attempts to reconnect?",
   opts:["Not at all, it should try without a pause", "Always exactly one second", "Shorter each time, until it works", "Longer each time, with a random part"],
   ans:3, exp:"This is exponential backoff with jitter. It gives the server time and keeps clients from arriving in waves."},

  {cat:"Reliability", q:"A connection looks open, but the other side is gone. What is this called?",
   opts:["A reverse connection", "A half-open connection", "A shared connection", "A double connection"],
   ans:1, exp:"This happens when a phone loses its network. Without data, TCP may not notice for a long time. Heartbeats with a time limit find it."},

  {cat:"Reliability", q:"A proxy closes connections after 60 seconds of silence. What do you do?",
   opts:["Send a small heartbeat more often than that", "Ask users to move the mouse now and then", "Open a new connection for each message", "Send each message two times in a row"],
   ans:0, exp:"For example every 25 to 30 seconds. You can also raise the limit of your own proxy, but others on the way have their own limits."},

  {cat:"Reliability", q:"A client reads more slowly than the server writes. What happens without a limit?",
   opts:["The server slows down for that client only", "The network drops the oldest messages by itself", "The buffer grows until memory runs out", "The client gets the messages in random order"],
   ans:2, exp:"Set a limit for each connection. When it is reached, drop old updates or close the connection."},

  {cat:"Reliability", q:"Which updates may be dropped for a slow client?",
   opts:["Payment results, as they are also mailed", "Chat messages, as there will be more", "Error messages, as nobody reads them", "Prices, as only the newest one matters"],
   ans:3, exp:"For values that replace each other, send only the newest. Messages that each count must be stored and sent later."},

  {cat:"Reliability", q:"Are messages on one WebSocket connection delivered in order?",
   opts:["Yes, as long as the connection is the same", "No, each message can take its own way", "Only if each message has a number", "Only if the messages are small"],
   ans:0, exp:"TCP keeps the order. After reconnecting, or with several servers behind it, you need numbers to be sure."},

  {cat:"Security", q:"Browsers cannot set an <code>Authorization</code> header on a WebSocket. How do you log in?",
   opts:["The password in the URL", "A cookie, or a short-lived ticket", "A second WebSocket for the password", "No login, as the page is known"],
   ans:1, exp:"URLs end up in logs, so do not put long-lived tokens there. A ticket that works once and for a few seconds is fine, or send the token as the first message."},

  {cat:"Security", q:"What must the server check during the handshake against foreign websites?",
   opts:["The <code>Host</code> of the client's phone", "The <code>Accept</code> header", "The <code>Origin</code> header", "The <code>Date</code> header"],
   ans:2, exp:"CORS does not protect WebSocket. Without the check, another site can open a connection with the user's cookies. This is cross-site WebSocket hijacking."},

  {cat:"Security", q:"The token runs out while the connection is open. What should happen?",
   opts:["The server asks for a new one, or closes", "The browser logs the user out of all sites", "Nothing, as the check at the start was enough", "The connection gets slower until it stops"],
   ans:0, exp:"Otherwise a blocked user stays connected for hours. Check rights again regularly, and when they change."},

  {cat:"Security", q:"A user may join room 5, but asks for room 6. Where is this checked?",
   opts:["In the browser, before the message is sent", "On the server, for each join and message", "In the handshake only, for all rooms at once", "In the load balancer, by the name of the room"],
   ans:1, exp:"An open connection is no permission for everything. Treat each message like a request from outside."},

  {cat:"Security", q:"How do you protect the server from a client that sends too much?",
   opts:["A longer time between two heartbeats", "A larger buffer for each of the clients", "A faster network card in the server", "A limit for size and number of messages"],
   ans:3, exp:"Close the connection when the limit is broken again and again. A normal HTTP rate limiter does not see single WebSocket messages."},

  {cat:"Practice", q:"NGINX stands before the app, and the handshake fails. What is often missing?",
   opts:["The compression of static files", "The <code>Upgrade</code> and <code>Connection</code> headers", "The cache for the start page", "The <code>Content-Length</code> header"],
   ans:1, exp:"Proxies do not pass these headers on by default. Also use HTTP/1.1 towards the app and raise the read timeout."},

  {cat:"Practice", q:"When do you use binary messages instead of text?",
   opts:["When messages must be easy to read", "When the browser is very old", "When the user writes with emojis", "When messages are many or large"],
   ans:3, exp:"Formats such as Protobuf are smaller and faster to read. JSON is easier for finding errors, so many apps start with it."},

  {cat:"Practice", q:"What does the extension <code>permessage-deflate</code> cost?",
   opts:["The order in which messages arrive", "An extra connection for each message", "A new certificate for each server", "CPU and memory for each connection"],
   ans:3, exp:"It saves traffic for text, but with many connections the memory for compression can be larger than for all the rest."},

  {cat:"Practice", q:"Which number is most useful for watching a WebSocket service?",
   opts:["The number of colors in the interface", "The number of pages in the documentation", "Open connections, and how fast they change", "The average age of the user accounts"],
   ans:2, exp:"A sudden drop shows an outage, a sudden rise shows a wave of reconnects. Also watch buffers and message delay."},

  {cat:"Practice", q:"A test must show how the service behaves with 100,000 users. What is important?",
   opts:["Keeping connections open, as real users do", "Sending no messages, to save traffic", "Using a single client on a slow laptop", "Opening and closing each one at once"],
   ans:0, exp:"Tools such as k6 or Artillery can hold connections. Use several machines, as one client address has only about 65,000 ports."},

  {cat:"Practice", q:"Showing who is online: what makes it expensive?",
   opts:["Each status needs its own connection", "Each change goes to all who see that user", "Each phone must know the time exactly", "Each user has to be saved in a new table"],
   ans:1, exp:"Send changes only to those who look at the list right now, group them, and wait a little before showing \"offline\"."},

  {cat:"Practice", q:"How should a \"typing\" signal be sent?",
   opts:["Now and then, without saving it", "Only after the message was sent", "With each letter, and saved for ever", "Once a day, for all of the chats"],
   ans:0, exp:"It is worth nothing after some seconds. Send it at most every few seconds and let it run out by itself."},

  {cat:"Practice", q:"How can a Go server handle many mostly idle connections with less memory?",
   opts:["One process for each of the connections", "A larger stack for each of the goroutines", "Fewer goroutines and small, shared buffers", "A new map for each incoming message"],
   ans:2, exp:"The common pattern has two goroutines and two buffers for each connection. Pools of buffers, or event-based libraries, reduce that."},
];
