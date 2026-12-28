import { poster, C } from '../kit/poster.mjs';
const p = poster(1280, 1124, 'The whole URL shortener: people, edge, services, data and statistics, with the way of a click, the way of a new link and the way of the statistics, and below them how a code is made, the tables, the numbers and what happens when something fails');
const { go, make, count, ok, mute, ink } = C;
p.text(24, 46, 'URL shortener: the whole architecture', { size: 27, weight: 700 });
[[go, '1–5  follow a link'], [make, 'A–D  make a link'], [count, 'x–z  count the clicks']].forEach(([c, t], i) => { const x = 668 + i * 200; p.rect(x, 33, 22, 8, { fill: c, stroke: c, r: 4 }); p.text(x + 32, 43, t, { size: 15.5 }); });
p.zone(16, 76, 166, 496, 'People'); p.zone(214, 76, 178, 496, 'Edge'); p.zone(424, 76, 262, 496, 'Services'); p.zone(718, 76, 246, 496, 'Data'); p.zone(996, 76, 268, 496, 'Statistics');
// the ways, drawn below the cards
p.path('M168 306H226', go, '1', [197, 306]);
p.path('M378 286H405V200H438', go, '2', [405, 236]);
p.path('M672 184H732', go, '3', [702, 184]);
p.path('M672 216H702V300H732', go, '4', [702, 262]);
p.path('M480 144V126H99V144', go, '5', [303, 126]);
p.path('M378 326H405V376H438', make, 'A', [405, 356]);
p.path('M555 418V462', make, 'B', [555, 440]);
p.path('M672 366H702V424H732', make, 'C', [702, 396]);
p.path('M841 384V346', mute, null, null, 1); p.text(852, 371, 'copies itself', { size: 13.5, color: mute });
p.path('M620 144V126H1130V144', count, 'x', [980, 126], 1);
p.path('M1130 232V256', count, 'y', [1156, 246]); p.path('M1130 344V368', count, 'z', [1156, 358]); p.path('M1130 456V480', count);
p.card(30, 148, 138, 70, 'smartphone', 'Phone', ['a tap']); p.card(30, 266, 138, 84, 'monitor', 'Browser', ['asks each time']); p.card(30, 398, 138, 84, 'server', 'Apps', ['with an API key']);
p.card(228, 148, 150, 90, 'globe', 'DNS, CDN', ['may keep a 302', 'for seconds']); p.card(228, 262, 150, 90, 'split', 'Balancer', ['spreads the', 'requests']); p.card(228, 398, 150, 110, 'shield-check', 'Limits', ['new links and', 'wrong codes,', 'per address']);
p.card(440, 148, 230, 90, 'server', 'Redirect', ['own memory, 5 seconds.', 'One asks, others wait'], { color: go, n: 3 });
p.card(440, 330, 230, 88, 'hash', 'Make links', ['a block of 1,000 numbers', 'in memory'], { color: make, n: 3 });
p.card(440, 464, 230, 88, 'shield-check', 'Link check', ['known bad pages, now', 'and again later']);
p.card(734, 148, 214, 90, 'zap', 'Redis', ['code → address, a day.', 'A “no” for a minute']); p.card(734, 262, 214, 84, 'database', 'Copies', ['answer rare links'], { n: 2 }); p.card(734, 386, 214, 110, 'database', 'Main database', ['D: the row is stored,', 'then the person gets', 'the code'], { color: make });
p.text(841, 534, 'the main one is always right', { size: 14, color: mute, anchor: 'middle' });
p.card(1012, 148, 236, 84, 'list-ordered', 'Click log', ['one line for each click'], { color: count }); p.card(1012, 260, 236, 84, 'sigma', 'Counter', ['adds up for each minute']); p.card(1012, 372, 236, 84, 'database', 'Clicks per minute', ['each bundle only once']); p.card(1012, 484, 236, 70, 'chart-line', 'Charts', ['for the owner']);
// how a code is made
p.panel(16, 592, 400, 212, 'How a code is made');
[['1000', 'number', C.make], ['mix', 'secret key', C.vio], ['÷ 62', '7 times', C.go]].forEach(([a, b, c], i) => { const x = 34 + i * 128; p.rect(x, 640, 98, 44, { stroke: c }); p.text(x + 49, 668, a, { size: 17, weight: 700, anchor: 'middle', mono: 1 }); p.text(x + 49, 704, b, { size: 14.5, color: mute, anchor: 'middle' }); if (i < 2) p.path(`M${x + 100} 662H${x + 125}`, mute); });
p.rect(34, 726, 354, 56, { fill: C.go, stroke: C.go }); p.text(211, 763, 'JEfbFep', { size: 26, weight: 700, color: C.bg, anchor: 'middle', mono: 1 });
// tables
p.panel(434, 592, 446, 212, 'Tables');
[['links', ['code  (key)', 'url, url_hash', 'owner_id, own_name', 'state, ends_at', 'created_at'], 0, 152], ['clicks_per_minute', ['code, minute, batch', 'n'], 1, 76], ['number_blocks', ['next_no'], 1, 0]].forEach(([t, f, i]) => { const x = 452 + i * 208, h = [152, 74, 66][['links', 'clicks_per_minute', 'number_blocks'].indexOf(t)], y0 = t === 'number_blocks' ? 722 : 636; p.rect(x, y0, 194, h); p.text(x + 12, y0 + 23, t, { size: 15.5, weight: 700, mono: 1, color: C.make }); f.forEach((q, k) => p.text(x + 12, y0 + 47 + k * 20, q, { size: 14.5, mono: 1, color: ink })); });
// numbers
p.panel(898, 592, 366, 212, 'Numbers');
[['4', 'new links a second'], ['3,900', 'clicks a second at the peak'], ['300 GB', 'of links after five years'], ['6 TB', 'of raw clicks after five years'], ['3.5 trillion', 'codes with 7 characters']].forEach(([a, b], i) => { p.text(1016, 652 + i * 31, a, { size: 17, weight: 700, color: C.go, anchor: 'end' }); p.text(1030, 652 + i * 31, b, { size: 15 }); });
// decisions
p.panel(16, 822, 620, 190, 'Decisions');
[['302, not 301', 'we can change, block, count'], ['Blocks of numbers', 'no waiting, gaps are fine'], ['Mixed with a key', 'neighbours look like strangers'], ['One code per person and page', 'own clicks, own target']].forEach(([a, b], i) => { const y = 886 + i * 32; p.icon(34, y - 17, 'circle-check', 20, ok); p.text(64, y, a, { size: 15.5, weight: 700 }); p.text(618, y, b, { size: 15, color: mute, anchor: 'end' }); });
p.panel(654, 822, 610, 190, 'When something fails');
[['Redis', 'slower: the copies answer'], ['Main database', 'old links work, new ones wait'], ['Click log', 'people are sent on, some clicks are lost'], ['A redirect server', 'the balancer uses the others']].forEach(([a, b], i) => { const y = 886 + i * 32; p.icon(672, y - 17, 'triangle-alert', 20, count); p.text(702, y, a, { size: 15.5, weight: 700 }); p.text(1246, y, b, { size: 15, color: mute, anchor: 'end' }); });
// tools
p.rect(16, 1030, 1248, 76, { fill: C.zone });
[['Balancer', 'HAProxy, AWS ALB'], ['Services', 'Go, Node.js, Java'], ['Links', 'PostgreSQL, DynamoDB'], ['Cache', 'Redis'], ['Click log', 'Kafka'], ['Statistics', 'ClickHouse, BigQuery'], ['Watching', 'Prometheus, Grafana']].forEach(([a, b], i) => { const x = [34, 200, 366, 552, 656, 770, 964][i]; p.text(x, 1062, a, { size: 15.5, weight: 700 }); p.text(x, 1086, b, { size: 14.5, color: mute }); });
export default p.html('images/hld-url-shortener.png', 'Everything on this page in one drawing. On a phone, move it sideways.');
