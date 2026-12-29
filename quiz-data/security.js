window.QUIZ_DATA = [
  {cat:"Login", q:"How should passwords be stored?",
   opts:["With a slow hash and a salt, such as Argon2id", "Encrypted with a key that the server knows", "With a fast hash, such as SHA-256, and no salt", "As plain text in a table that only admins can read"],
   ans:0, exp:"A slow hash makes guessing expensive, and a salt makes equal passwords look different. Encrypted passwords can all be read once the key is stolen."},

  {cat:"Login", q:"What does a salt protect against?",
   opts:["Servers that send passwords without encryption", "Tables of hashes that were computed in advance", "Attackers who guess one password at the login form", "Users who choose the same password twice"],
   ans:1, exp:"Each password gets its own random value, so an attacker must attack every hash alone. The salt itself is not secret."},

  {cat:"Login", q:"Which second factor resists phishing best?",
   opts:["A code by text message", "A passkey or a hardware key", "A code from an authenticator app", "A question about a pet's name"],
   ans:1, exp:"The browser signs only for the real domain, so a fake site gets nothing useful. Codes can be typed into a fake page."},

  {cat:"Login", q:"A login form says \"This e-mail does not exist\". Why is this a problem?",
   opts:["It breaks the rules for accessible forms", "It makes the login slower for real users", "It tells attackers which accounts exist", "It shows that the database is not encrypted"],
   ans:2, exp:"Use the same message for a wrong mail and a wrong password, and take about the same time for both."},

  {cat:"Login", q:"How do you slow down attackers who try leaked passwords from other sites?",
   opts:["A rule that passwords must be changed each week", "A larger login form with more fields to fill in", "Longer sessions, so that users log in less often", "Limits, a second factor and checks against known leaks"],
   ans:3, exp:"This attack is called credential stuffing. It uses correct passwords from other sites, so strength rules alone do not help."},

  {cat:"Sessions", q:"Where is a session token safest in a browser?",
   opts:["In the address of the page, as a parameter", "In localStorage, where all scripts can find it", "In a global variable that is saved on each change", "In a cookie with HttpOnly, Secure and SameSite"],
   ans:3, exp:"HttpOnly keeps scripts away from it, Secure forces HTTPS, and SameSite reduces CSRF. Everything in localStorage can be read by injected scripts."},

  {cat:"Sessions", q:"Why must the session ID change after a login?",
   opts:["So the server needs less memory for all of its sessions", "So the old page is removed from the history", "So an ID known to an attacker becomes useless", "So the browser notices that the user is new"],
   ans:2, exp:"Otherwise an attacker could give the victim a known ID and use it after the login. This is called session fixation."},

  {cat:"JWT", q:"What can everybody do with a normal signed JWT?",
   opts:["Read what is inside", "Create a new valid one", "Make it valid for longer", "Change what is inside"],
   ans:0, exp:"The content is only encoded, not encrypted. The signature prevents changes. Never put secrets into it."},

  {cat:"JWT", q:"A user is blocked, but the JWT is still valid for an hour. What is the usual answer?",
   opts:["Nothing, as a JWT always checks the database itself", "Short lifetimes, with refresh tokens that can be revoked", "A longer signature, which cannot be used after a block", "A second JWT that cancels the first one in the browser"],
   ans:1, exp:"A server that only checks the signature does not know about the block. Keep access tokens short, or keep a list of revoked ones."},

  {cat:"JWT", q:"A library accepts the algorithm named in the token. What can go wrong?",
   opts:["The server needs more time for each request", "The clock of the server has to be corrected", "An attacker can choose <code>none</code> or a weaker one", "The token becomes too large for a header"],
   ans:2, exp:"The server must fix which algorithms it accepts. Otherwise a forged token may pass, for example by using a public key as an HMAC secret."},

  {cat:"JWT", q:"Which check on a JWT is often forgotten?",
   opts:["Whether it was created on this server", "Whether it contains the user's password", "Whether it was issued for this service", "Whether it is shorter than 100 characters"],
   ans:2, exp:"Check the audience and the issuer as well as signature and expiry. Otherwise a token for one service works at another."},

  {cat:"OAuth", q:"What is the difference between OAuth 2.0 and OpenID Connect?",
   opts:["OAuth gives access, OpenID Connect also says who the user is", "OAuth uses tokens, OpenID Connect uses only passwords", "OpenID Connect gives access, OAuth also says who the user is", "OAuth is for phones, OpenID Connect is for browsers only"],
   ans:0, exp:"OpenID Connect adds an ID token on top of OAuth. Do not use an access token as proof of who somebody is."},

  {cat:"OAuth", q:"Two backend services talk without any user. Which OAuth flow fits?",
   opts:["Client credentials", "Implicit", "Device code", "Authorization code with PKCE"],
   ans:0, exp:"The service logs in with its own identity. The code flow with PKCE is for apps with a user. The implicit flow should no longer be used."},

  {cat:"OAuth", q:"What is the <code>state</code> parameter in OAuth for?",
   opts:["Encrypting the user's password on the way", "Making sure that the answer belongs to this login", "Keeping the access token alive for a longer time", "Telling the provider in which country the user is"],
   ans:1, exp:"The app sends a random value and compares it when the user comes back. This stops CSRF on the login."},

  {cat:"OAuth", q:"Why must redirect addresses be compared exactly?",
   opts:["A loose match creates a second user account", "A loose match stops users with an old browser", "A loose match makes the login page load slowly", "A loose match can send the code to an attacker"],
   ans:3, exp:"Patterns with wildcards or open redirects let an attacker receive the authorization code or the token."},

  {cat:"OAuth", q:"What are scopes good for?",
   opts:["Encrypting the token on its way", "Limiting how many users may log in at the same time", "Naming the servers of the provider", "Limiting what a token may be used for"],
   ans:3, exp:"An app that only reads the calendar should not be able to send mails. Ask for as little as possible."},

  {cat:"Access", q:"A user changes <code>/orders/41</code> to <code>/orders/42</code> and sees another person's order. What is missing?",
   opts:["An encrypted connection to the server", "A check whether the user is logged in to the shop at all", "A check whether the order belongs to this user", "A longer number that is harder to remember"],
   ans:2, exp:"This is broken access control, also called IDOR. Check the owner on the server for each object. Hard-to-guess IDs help only a little."},

  {cat:"Access", q:"How do RBAC and ABAC differ?",
   opts:["One uses roles, the other also looks at attributes", "One is for reading, the other is only for writing", "One uses attributes, the other also looks at roles", "One is for users, the other is only for services"],
   ans:0, exp:"RBAC: \"editors may edit\". ABAC: \"authors may edit their own drafts during the week\". Roles are simpler, attributes more exact."},

  {cat:"Access", q:"A button is hidden for normal users. Is the function protected?",
   opts:["No, the server must check the rights as well", "Yes, since users cannot click what they cannot see", "Yes, if the button is also removed from the HTML", "No, unless the page is served over HTTPS"],
   ans:0, exp:"Anybody can send the request without the page. The interface is for comfort, the server decides."},

  {cat:"Access", q:"What does \"deny by default\" mean?",
   opts:["Each user starts with all possible rights", "Each request must be approved by a person", "What is not allowed on purpose is refused", "What is refused once is refused for ever"],
   ans:2, exp:"If somebody forgets a rule for a new endpoint, it stays closed instead of open."},

  {cat:"Web attacks", q:"Which code is safe against SQL injection?",
   opts:["A query that is sent over an encrypted connection", "A query with parameters for the values", "A query in which quotes are removed from the input", "A query that is built only in the backend"],
   ans:1, exp:"With parameters, the database never treats input as SQL. Names of tables or columns cannot be parameters: choose them from a fixed list."},

  {cat:"Web attacks", q:"A comment contains <code>&lt;script&gt;</code> and runs for each reader. What is this called?",
   opts:["Clickjacking", "CSRF", "Reflected XSS", "Stored XSS"],
   ans:3, exp:"The script is saved on the server and sent to all readers. Encode output for its place, and add a Content Security Policy as a second line."},

  {cat:"Web attacks", q:"Why does CSRF work at all?",
   opts:["The server does not use any encryption", "The browser adds cookies to requests by itself", "The attacker can read all of the cookies of the user", "The user has chosen a weak password"],
   ans:1, exp:"A foreign page can trigger a request, and the cookie goes along. SameSite cookies and CSRF tokens stop it. APIs that need a header with a token are not affected."},

  {cat:"Web attacks", q:"A server loads any URL that a user enters. What is the risk?",
   opts:["The page is shown in the wrong language", "The server becomes slow for other users only", "The user sees an old version of the page", "The user reaches internal systems through the server"],
   ans:3, exp:"This is SSRF. A famous target is the metadata service of a cloud machine, which hands out credentials. Allow only known hosts and block internal addresses."},

  {cat:"Web attacks", q:"What does a strict Content Security Policy give you?",
   opts:["A second barrier when an XSS bug exists", "A replacement for encoding the output", "A protection against stolen passwords", "A faster page, as fewer files are loaded"],
   ans:0, exp:"It says which scripts may run. The bug itself must still be fixed."},

  {cat:"Web attacks", q:"A file upload keeps the name that the user sends. What can happen?",
   opts:["A name with spaces makes the file impossible to read", "A long name makes the file too large for the disk", "A name like <code>../../app/config</code> overwrites other files", "A name in another language stops the web server"],
   ans:2, exp:"This is path traversal. Choose your own names, check the type and size, and store uploads outside of the web folder."},

  {cat:"Web attacks", q:"CORS allows all origins together with credentials. Why is that bad?",
   opts:["Any user could change the DNS records", "Any website could read the user's data", "The server would answer only GET requests", "The browser would delete all of the cookies"],
   ans:1, exp:"Browsers refuse the combination of <code>*</code> and credentials, but servers that simply repeat the origin of the caller open the same hole."},

  {cat:"Crypto", q:"What is the difference between encryption and hashing?",
   opts:["Encryption is for files, hashing is for messages only", "Encryption makes data shorter, hashing makes it longer", "Hashing can be reversed with a key, encryption cannot", "Encryption can be reversed with a key, hashing cannot"],
   ans:3, exp:"Use encryption when you need the data back, and hashing to compare or check it."},

  {cat:"Crypto", q:"When do you use asymmetric encryption?",
   opts:["When two sides have no shared secret yet", "When a password must be saved in a table", "When data must be made smaller for sending", "When a very large file must be encrypted fast"],
   ans:0, exp:"It is slow, so it is used to agree on a key or to sign. After that, a fast symmetric method such as AES encrypts the data."},

  {cat:"Crypto", q:"What does a digital signature prove?",
   opts:["That nobody else has read the data on the way", "Who created the data, and that it was not changed", "That the data is newer than the last version", "That the data was stored on a safe server"],
   ans:1, exp:"It is made with the private key and checked with the public key. It does not hide the content."},

  {cat:"Crypto", q:"What does forward secrecy protect?",
   opts:["New traffic, when the user has lost the password", "New certificates, when the old one has run out", "Old backups, when the disk of a server has failed", "Old recorded traffic, when the server key is stolen later"],
   ans:3, exp:"Each connection uses its own temporary key. TLS 1.3 always works this way with certificates."},

  {cat:"Crypto", q:"Why should you not write your own encryption?",
   opts:["It always needs more memory than a library", "It is not allowed by the rules of most programming languages", "Small mistakes break it, and tests do not show them", "It can only be used by a single server"],
   ans:2, exp:"Use a known library and its simple functions. A result that looks random is no proof that it is safe."},

  {cat:"Crypto", q:"What is AES-GCM better at than AES-CBC alone?",
   opts:["It also notices when the data was changed", "It makes the encrypted data much shorter than before", "It works without any key at all", "It can be read by people with no tool"],
   ans:0, exp:"GCM is authenticated encryption. One rule is vital: never use the same nonce twice with the same key."},

  {cat:"Secrets", q:"A key was pushed to a public Git repository. What comes first?",
   opts:["Writing to all of the users", "Making the repository private", "Replacing the key", "Deleting the commit"],
   ans:2, exp:"Bots find such keys within minutes. Removing the commit does not help, as copies exist. Make the key useless, then clean up."},

  {cat:"Secrets", q:"Where should an app get its database password in production?",
   opts:["From a secrets manager, at runtime", "From a file inside the container image", "From a page in the team's wiki", "From a constant in the source code"],
   ans:0, exp:"So access can be limited, logged and changed without a new release. Even better are short-lived credentials that are created for each app."},

  {cat:"Secrets", q:"Why are short-lived credentials safer than fixed keys?",
   opts:["A stolen one shows the thief's name", "A stolen one is soon useless", "A stolen one cannot be read", "A stolen one works only at night"],
   ans:1, exp:"Cloud roles and workload identities give out credentials for minutes or hours, so nobody has to store and rotate a fixed key."},

  {cat:"Transport", q:"What does HTTPS not hide from somebody who watches the network?",
   opts:["Which cookies you send", "What you type into a form", "Which page of the site you read", "Which server you connect to"],
   ans:3, exp:"The address and usually the host name can be seen. Path, headers, cookies and content are encrypted."},

  {cat:"Transport", q:"A certificate check fails in a test, and somebody turns it off in the code. What is the danger?",
   opts:["The connection becomes slower in production", "The browser shows the page without images", "Anybody in the middle can pretend to be the server", "The certificate of the server is deleted"],
   ans:2, exp:"Without the check, encryption protects nothing, since you may be talking to the attacker. Add the test certificate to the trusted ones instead."},

  {cat:"Transport", q:"What is mutual TLS often used for?",
   opts:["Pages that must be readable by search engines", "Users who log in with a name and a password", "Files that are too large for a normal upload", "Services that prove their identity to each other"],
   ans:3, exp:"Each side has a certificate. A service mesh can create and renew them without changes to the code."},

  {cat:"Supply chain", q:"How do you protect an app from a harmful version of a package?",
   opts:["Always install the newest version at once", "Lock versions and check them before updating", "Use as many different packages as possible in the app", "Copy the package from a chat message"],
   ans:1, exp:"A lock file with hashes makes sure that you get the same code each time. Scan dependencies and wait a little before very new releases."},

  {cat:"Supply chain", q:"What is an SBOM?",
   opts:["A contract with the makers of a library", "A backup of the source code of a program", "A list of all parts that a program contains", "A log of all logins to a server that runs in production"],
   ans:2, exp:"A software bill of materials. When a hole is found in a library, you can quickly see which programs contain it."},

  {cat:"Supply chain", q:"Why should a build pipeline not have admin rights in the cloud?",
   opts:["The build would fail as soon as two people push", "The pipeline would need much more time for each build", "The cloud would charge more money for each build", "Whoever controls a build step would control everything"],
   ans:3, exp:"Pipelines run code from many sources. Give each job only the rights for its own work, for a short time."},

  {cat:"Practice", q:"What is threat modeling?",
   opts:["Training a model that finds attacks in the logs", "Attacking the live system to see what breaks", "Writing a report after an attack has happened", "Asking early what can go wrong and what to do about it"],
   ans:3, exp:"Draw the data flow, ask what could be faked, changed, read or blocked, and decide what to fix. It is cheapest before the code exists."},

  {cat:"Practice", q:"What should never be written to a log?",
   opts:["Passwords, tokens and card numbers", "The time at which a request came in", "The status code of a response", "The ID of a request for tracing"],
   ans:0, exp:"Many people and systems can read logs, and they are kept for a long time. Mask such values before they are written."},

  {cat:"Practice", q:"What does \"defense in depth\" mean?",
   opts:["Many small teams that each protect a part of the building", "Several layers, so one mistake does not open everything", "One very strong wall, so nothing behind it needs a check", "Deep knowledge of a single method of encryption"],
   ans:1, exp:"For example input checks, parameters, limited database rights and monitoring together. An attacker must get past all of them."},

  {cat:"Practice", q:"A webhook arrives. How do you know that it is really from the payment company?",
   opts:["By checking that the amount is correct", "By checking that it came during the day", "By checking its signature with a shared secret", "By checking that it uses the JSON format"],
   ans:2, exp:"Compute the HMAC over the raw body and compare in constant time. Also check the time in the message, so that old ones cannot be sent again."},
];
