// Rebuilds assets/catalog.js, assets/search-index.json and md-files.json from
// the real data, so the counts on the site can never drift from the content.
// Run after changing docs/, questions-data/, dsa-questions-data/ or quiz-data/:
//   python3 extract_questions.py && python3 extract_dsa_questions.py && node scripts/build-catalog.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

// id, name, group, what it covers, question files, quiz id, guide links [label, href]
const TOPICS = [
  ['golang', 'Golang', 'Languages', 'Goroutines, channels, interfaces, a concurrency pipeline', ['golang', 'golangcodequestions'], 'go', [['Go notes', 'golang.md']]],
  ['nodejs', 'Node.js', 'Languages', 'Event loop, streams, async patterns, V8', ['nodejs'], 'nodejs', [['Node.js notes', 'nodejs.md']]],
  ['react', 'React and Next.js', 'Languages', 'Hooks, rendering, server components, Redux', ['react'], 'reactnextjs', [['React notes', 'react.md']]],
  ['dotnet', '.NET and C#', 'Languages', 'ASP.NET, async/await, LINQ, internals', ['dotnet'], 'dotnet', [['.NET notes', 'dotnet.md']]],
  ['kafka', 'Kafka', 'Data', 'Partitions, consumers, producers, delivery guarantees', ['kafka'], 'kafka', [['Kafka notes', 'kafka.md']]],
  ['databases', 'Databases', 'Data', 'Indexing, transactions, sharding, internals', ['databases'], 'databases', [['Database notes', 'databases.md']]],
  ['postgresql', 'PostgreSQL', 'Data', 'MVCC, query planning, partitioning', ['postgresql'], 'postgresql', [['PostgreSQL notes', 'postgresql.md']]],
  ['system-design', 'System design', 'System design', 'Interview frameworks, event-driven systems, vocabulary', ['systemdesigninterviewdesigncheatsheet', 'systemdesigneventdrivenetc', 'systemdesignterminology'], 'systemdesign', [['Step-by-step guides', 'index.html#design']]],
  ['distributed-systems', 'Distributed systems', 'System design', 'Consistency, CAP, consensus, replication', ['distributedsystems'], 'distributedsystems', [['Distributed systems notes', 'distributedsystems.md']]],
  ['architecture', 'Architecture patterns', 'System design', 'Clean, hexagonal, repository, strategy, observer', ['architecturalpatterns'], 'architecture', [['Architecture notes', 'architecturalpatterns.md']]],
  ['websockets', 'WebSockets', 'System design', 'Protocol, scaling, security, reliability', ['websocket'], 'websocket', [['WebSocket notes', 'websocket.md']]],
  ['kubernetes', 'Kubernetes', 'Cloud', 'Pods, deployments, networking, storage', ['kubernetes'], 'kubernetes', [['Kubernetes guide', 'kuberneteslearning.md']]],
  ['aws', 'AWS Solutions Architect', 'Cloud', 'Exam practice for SAA-C03: services, limits and scenarios', [], 'awssolutionarchitect', []],
  ['aws-developer', 'AWS Developer Associate', 'Cloud', 'Exam practice for DVA-C03: code, security, deployment, debugging', [], 'awsdeveloper', []],
  ['terraform', 'Terraform Associate', 'Cloud', 'Exam practice for version 004: workflow, modules, state, HCP', [], 'terraform', []],
  ['networking', 'Networking', 'Cloud', 'TCP/IP, HTTP, DNS, TLS, load balancing', ['networkingessentials'], 'networking', [['GraphQL and gRPC', 'apiprotocols.html']]],
  ['observability', 'Observability', 'Cloud', 'Logs, metrics, traces, alerting', ['observability'], 'observability', [['Observability guide', 'observabilitylearning.md']]],
  ['openstack', 'OpenStack', 'Cloud', 'Nova, Neutron, Keystone, Cinder, Octavia', [], null, [['OpenStack guide', 'openstack.md']]],
  ['agentic-ai', 'Agentic AI', 'AI and security', 'Agents, tool calling, LLM orchestration', ['agenticai'], 'agenticai', [['Agentic AI notes', 'agenticai.md']]],
  ['a2a-rag', 'A2A and RAG', 'AI and security', 'Agent-to-agent communication, retrieval', ['a2arag'], 'a2arag', [['A2A and RAG notes', 'a2arag.md']]],
  ['security', 'Security', 'AI and security', 'OAuth, JWT, RBAC, CSRF, secrets', ['securityrelatedtopics'], 'security', [['Security notes', 'securityrelatedtopics.md']]],
];

// Animated guides: page, name, what it covers, topics it belongs to
const VISUAL = [
  ['visual-kafka.html', 'Kafka', 'The log, producers, consumer groups, scaling', ['kafka']],
  ['visual-go-concurrency.html', 'Go concurrency', 'Scheduler, channels, mutexes, a job queue', ['golang']],
  ['visual-nodejs.html', 'Node.js', 'Event loop, microtasks, streams, workers', ['nodejs']],
  ['visual-dotnet.html', '.NET and C#', 'Memory, async, ASP.NET Core, EF Core, SQL, performance', ['dotnet']],
  ['visual-postgresql.html', 'PostgreSQL', 'Indexes, MVCC, locks, plans, SQL drills', ['postgresql']],
  ['visual-kubernetes.html', 'Kubernetes', 'Pods, rollouts, probes, autoscaling', ['kubernetes']],
  ['visual-eks.html', 'Amazon EKS', 'Networking, load balancers, mesh, GitOps', ['aws']],
  ['visual-patterns-1.html', 'Patterns inside the code', 'SOLID, dependency injection, strategy, observer', ['architecture']],
  ['visual-patterns-2.html', 'Patterns for whole systems', 'Outbox, saga, CQRS, gateways', ['architecture', 'system-design', 'distributed-systems']],
  ['visual-datadog.html', 'Datadog', 'Agent, RUM, traces, logs, monitors', ['observability']],
  ['visual-grafana.html', 'Grafana stack', 'Faro, Alloy, Loki, Tempo, Mimir', ['observability']],
  ['visual-ai.html', 'How AI works', 'Tokens, attention, training, RAG, agents', ['agentic-ai', 'a2a-rag']],
  ['visual-puzzles.html', 'Logic puzzles', 'Eggs, bridges, coins, probability: classic interview puzzles', []],
];

// Low-level design problems: page, name, what it covers. Their Go code is in lld/
const LLD = [
  ['lld-lru-cache.html', 'LRU cache', 'Then LFU, locks, expiry and shards'],
  ['lld-rate-limiter.html', 'Rate limiter', 'Four algorithms, races, Redis'],
  ['lld-parking-lot.html', 'Parking lot', 'Types, nearest spot, many gates, payment'],
  ['lld-movie-booking.html', 'Movie ticket booking', 'Like BookMyShow: holds, payment, locks, SQL'],
  ['lld-expense-splitting.html', 'Expense splitting', 'Like Splitwise: rules, rounding, few payments'],
  ['lld-key-value-store.html', 'Key-value store', 'Nested transactions, conflicts, a log'],
  ['lld-logger.html', 'Logging library', 'Levels, handlers, a full queue, file size'],
  ['lld-pub-sub.html', 'Pub/sub broker', 'A small Kafka: offsets, groups, order, retries'],
  ['lld-notifications.html', 'Notification service', 'Priorities, quiet hours, retries, second provider'],
  ['lld-elevator.html', 'Elevator system', 'Direction, stops, doors, several cars'],
  ['lld-job-scheduler.html', 'Job scheduler', 'Like cron: a heap, missed runs, leases'],
  ['lld-food-delivery.html', 'Food delivery orders', 'Like Swiggy: states, refunds, riders, events'],
];

// System design questions: page, name, what it covers
const HLD = [
  ['hld-crm.html', 'Customer management (CRM)', 'Like Salesforce or Zoho: many companies, own fields, tickets'],
  ['hld-flash-sale.html', 'Flash sale', 'Like Flipkart: a waiting room, the last phone, holds'],
  ['hld-live-streaming.html', 'Live match streaming', 'Like Hotstar: pieces, CDN, viewer count, sudden crowds'],
  ['hld-quick-commerce.html', 'Ten-minute delivery', 'Like Blinkit: small stores, baskets, wrong stock'],
  ['hld-delivery-tracking.html', 'Delivery and taxi', 'Like Zomato or Uber: positions, restaurants, trips'],
  ['hld-feature-flags.html', 'Feature flags', 'Live settings: percentages, bad values, being down'],
  ['hld-wallet-upi.html', 'Wallet, UPI and cards', 'Like PhonePe: a ledger, no answer, cards, fraud'],
  ['hld-ad-clicks.html', 'Ad click counter', 'Late clicks, a famous advert, exact bills'],
  ['hld-leaderboard.html', 'Live leaderboard', 'Fantasy cricket: one six, three million scores'],
  ['hld-cart-coupons.html', 'Cart and coupons', 'Changing prices, limits, returns to the paisa'],
  ['hld-url-shortener.html', 'URL shortener', 'Like bit.ly: short codes, 301 or 302, counting clicks'],
  ['hld-booking.html', 'Hotel and ticket booking', 'Like Agoda or BookMyShow: nights, suppliers, a saga'],
  ['hld-social-feed.html', 'Social media feed', 'Like Instagram: spreading posts, stars, the best first'],
  ['hld-video-streaming.html', 'Video streaming', 'Like YouTube or Netflix: pieces, qualities, CDN, keys'],
  ['hld-ai-agents.html', 'AI agent platform', 'A loop that survives crashes, asks people, resists tricks'],
  ['hld-bittorrent.html', 'BitTorrent', 'A large file for a million computers, without a boss'],
];

// The DSA sets in the order we suggest studying them.
const DSA = [
  ['dsaeasytomedium', 'Array basics and beyond'], ['strings', 'Strings'], ['twopointer', 'Two pointers'], ['slidingwindow', 'Sliding window'],
  ['prefixsum', 'Prefix sum'], ['binarysearch', 'Binary search'], ['linkedlist', 'Linked list'], ['queue', 'Queue and stack'],
  ['monotonicstack', 'Monotonic stack'], ['recursion', 'Recursion'], ['backtracking', 'Backtracking'], ['trees', 'Trees'], ['trie', 'Trie'],
  ['heap', 'Heap'], ['intervals', 'Intervals'], ['greedy', 'Greedy'], ['graph', 'Graphs'], ['disjoinset', 'Disjoint set'],
  ['dp', 'Dynamic programming'], ['bitmanipulation', 'Bit manipulation'], ['puzzles', 'Logic puzzles'],
];

function quiz(id) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'quiz-data', id + '.js'), 'utf8'), ctx);
  const list = ctx.window.QUIZ_DATA;
  list.forEach((x, i) => {
    const o = x.opts || x.o, a = x.ans ?? x.a;
    if (!x.q || !Array.isArray(o) || o.length < 2 || !(a >= 0 && a < o.length)) throw new Error(`quiz-data/${id}.js: question ${i + 1} is malformed`);
    if (o.some((t) => /of the above|\b(both|only) [abcd] (and|or)\b.*$/i.test(t) && !/a and b see/.test(t))) throw new Error(`quiz-data/${id}.js: question ${i + 1} has an option like "Both B and C". The options are mixed, so name them instead`);
  });
  return list.length;
}

const index = [];
const count = (dir, file, ref) => {
  const qs = json(`${dir}/${file}.json`).questions;
  qs.forEach((q) => index.push([ref, `${dir === 'questions-data' ? '' : 'dsa/'}${file}:${q.id}`, q.question]));
  return qs.length;
};
const topics = TOPICS.map(([id, name, group, about, files, quizId, guides]) => ({
  id, name, group, about, files, quiz: quizId,
  qa: files.reduce((n, f) => n + count('questions-data', f, id), 0),
  mcq: quizId ? quiz(quizId) : 0,
  guides: guides.map(([label, to]) => [label, to.endsWith('.md') ? 'markdownreader.html?file=' + to : to]),
}));
const scenes = (href) => (fs.readFileSync(path.join(root, href), 'utf8').match(/data-scene=/g) || []).length;
const hld = HLD.map(([href, name, about]) => ({ href, name, about, topics: ['system-design'], n: scenes(href) }));
const lld = LLD.map(([href, name, about]) => ({ href, name, about, topics: ['architecture'], n: scenes(href) }));
const visual = VISUAL.map(([href, name, about, on]) => {
  for (const id of on) if (!TOPICS.some((t) => t[0] === id)) throw new Error(`${href}: no topic ${id}`);
  return { href, name, about, topics: on, n: scenes(href) };
});
// The agentic AI course. Its chapters are listed in course/agentic-ai/course.json
const course = json('course/agentic-ai/course.json').parts.flatMap((p) => p.chapters).filter((c) => c.file).map((c) => {
  const md = fs.readFileSync(path.join(root, 'course/agentic-ai', String(c.n).padStart(2, '0') + '.md'), 'utf8');
  return { href: c.file, name: `${c.n}. ${c.name}`, about: c.about, topics: ['agentic-ai'], note: /\*\*Reading time:\*\* about (\d+)/.exec(md)[1] + ' minutes to read' };
});
const dsa = DSA.map(([file, name]) => ({ id: file, name, n: count('dsa-questions-data', file, 'dsa') }));
const sum = (list, key) => list.reduce((n, x) => n + x[key], 0);
const totals = { qa: sum(topics, 'qa'), mcq: sum(topics, 'mcq'), dsa: sum(dsa, 'n'), go: json('golang-project/go-challenges.json').length };
const say = json('assets/data/say-it-better.json');
for (const unit of ['word', 'phrase']) totals[unit + 's'] = sum(say.groups.filter((g) => g.unit === unit).map((g) => ({ n: g.phrases.length })), 'n'); totals.lines = say.lines.length;
totals.all = totals.qa + totals.mcq + totals.dsa;

const used = new Set(topics.flatMap((t) => t.files));
for (const f of fs.readdirSync(path.join(root, 'questions-data'))) if (f !== 'index.json' && !used.has(f.replace('.json', ''))) throw new Error(f + ' belongs to no topic');

const title = (f) => (/^#\s+(.+)$/m.exec(fs.readFileSync(path.join(root, 'docs', f), 'utf8')) || [, f])[1].replace(/[*_`]/g, '').replace(/^[^\p{L}\p{N}.]+/u, '').trim();
const skip = new Set(['Readme.md', 'a2rag.md', 'neededdiagram.md', 'dsaeasytomedium_pseudocode.md']);
const dsaNames = Object.fromEntries(DSA.map(([f, n]) => [f + '.md', n]));
const names = { 'kuberneteslearning.md': 'Kubernetes guide', 'observabilitylearning.md': 'Observability guide', 'openstack.md': 'OpenStack guide', 'observabilityqna.md': 'Observability notes', 'networkingessentials.md': 'Networking notes', 'kubernetes.md': 'Kubernetes notes', 'golangcodequestions.md': 'Go concurrency pipeline', 'systemdesigneventdrivenetc.md': 'Event-driven systems notes', 'systemdesigninterviewdesigncheatsheet.md': 'System design cheat sheet', 'systemdesignterminology.md': 'System design terms' };
topics.forEach((t) => t.guides.forEach(([label, href]) => { const m = /file=(.+)$/.exec(href); if (m) names[m[1]] ??= label; }));
const docs = fs.readdirSync(path.join(root, 'docs')).filter((f) => f.endsWith('.md') && !skip.has(f)).sort();
const guides = docs.map((f) => ({ file: f, name: dsaNames[f] || names[f] || title(f), group: dsaNames[f] ? 'DSA' : /learning|openstack/.test(f) ? 'Guides' : 'Notes' }));

fs.writeFileSync(path.join(root, 'assets/catalog.js'), `// Generated by scripts/build-catalog.mjs. Do not edit by hand.\nwindow.CATALOG = ${JSON.stringify({ totals, topics, dsa, guides, course, visual, lld, hld }, null, 1)};\n`);
fs.writeFileSync(path.join(root, 'assets/search-index.json'), JSON.stringify(index));
fs.writeFileSync(path.join(root, 'md-files.json'), JSON.stringify({ files: docs }, null, 2) + '\n');
console.log(totals, topics.length + ' topics', guides.length + ' guides', index.length + ' searchable questions');
