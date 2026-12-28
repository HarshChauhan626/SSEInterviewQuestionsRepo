import { poster, C } from '../kit/poster.mjs';
const p = poster(1280, 1238, 'The whole booking system: people, edge, services, data and other companies, with the way of a search, the way of a booking and the way of the messages. Below: the saga with its ways back, the tables, the numbers, the decisions and what happens when something fails');
const { go, make, count, ok, mute, ink } = C;
p.text(24, 46, 'Hotel and ticket booking: the whole architecture', { size: 27, weight: 700 });
[[go, '1–4  search'], [make, 'A–F  book'], [count, 'x–z  tell the others']].forEach(([c, t], i) => { const x = [752, 892, 1034][i]; p.rect(x, 33, 22, 8, { fill: c, stroke: c, r: 4 }); p.text(x + 32, 43, t, { size: 15.5 }); });
p.zone(16, 76, 166, 610, 'People'); p.zone(214, 76, 178, 610, 'Edge'); p.zone(424, 76, 262, 610, 'Services'); p.zone(718, 76, 246, 610, 'Data'); p.zone(996, 76, 268, 610, 'Others');
p.path('M168 176H226', mute); p.path('M168 206H197V308H226', go, '1', [197, 256]); p.path('M168 350H226', make, 'A', [197, 350]);
p.path('M378 306H405V186H438', go, '2', [405, 226]); p.path('M378 346H405V420H438', make, 'B', [405, 390]);
p.path('M672 176H732', go, '3', [702, 176]); p.path('M672 292H732', go, '4', [702, 292]);
p.path('M672 442H732', make, 'C', [702, 442]);
p.path('M672 270H702V240H972V180H1010', go, null);
p.path('M672 400H702V360H988V322H1010', make, 'D', [852, 360]);
p.path('M702 360H988V206H1010', make, 'E', [988, 262]);
p.path('M555 550V486', mute);
p.path('M841 502V562', count, 'x', [841, 532], 1); p.path('M950 582H980V452H1010', count, 'y', [980, 512]); p.path('M950 582H1010', count, 'z', [980, 582]);
p.card(30, 148, 138, 84, 'smartphone', 'Phone', ['app']); p.card(30, 292, 138, 84, 'monitor', 'Browser', ['web page']); p.card(30, 430, 138, 84, 'network', 'Partners', ['with an API key']); p.card(30, 566, 138, 84, 'users', 'Support', ['by telephone']);
p.card(228, 148, 150, 90, 'image', 'CDN', ['photos, pages,', 'plans of halls']); p.card(228, 280, 150, 90, 'split', 'Balancer', ['spreads the', 'requests']); p.card(228, 430, 150, 110, 'shield-check', 'Gateway', ['login, limits,', 'open holds per', 'person']);
p.card(440, 148, 230, 74, 'search', 'Search', ['words, place, dates'], { color: go, n: 3 }); p.card(440, 250, 230, 90, 'coins', 'Prices', ['ask all at once, 800 ms.', 'Checked before booking'], { n: 2 }); p.card(440, 376, 230, 110, 'workflow', 'Booking', ['the conductor of the', 'saga. Saves each step,', 'knows each way back'], { color: make, n: 3 }); p.card(440, 552, 230, 90, 'timer', 'Jobs', ['end old holds, go on', 'with open bookings']);
p.card(734, 148, 214, 74, 'search', 'Search index', ['some seconds old'], { color: go }); p.card(734, 256, 214, 78, 'zap', 'Redis', ['prices, some minutes']); p.card(734, 392, 214, 110, 'database', 'Main database', ['nights, bookings, saga,', 'outbox. One home for', 'each hotel, with a copy'], { color: make }); p.card(734, 564, 214, 90, 'list-ordered', 'Log', ['F: “booked” is written', 'with the outbox'], { color: count });
p.card(1012, 148, 236, 90, 'building', 'Suppliers', ['prices, and the yes or no', 'for their own rooms']); p.card(1012, 270, 236, 90, 'credit-card', 'Payment', ['reserve, free, take,', 'send back']); p.card(1012, 412, 236, 78, 'mail', 'Mail, SMS, ticket', ['a signed QR code']); p.card(1012, 542, 236, 78, 'chart-line', 'Index, statistics', ['learn from the log']);
// saga
p.panel(16, 706, 1248, 196, 'The saga: one booking, step by step');
[['Hold nights', 'give them back', make], ['Reserve money', 'free it', make], ['Ask the hotel', 'cancel there', make], ['Take money', 'no way back', go], ['Write “booked”', 'must succeed', ok]].forEach(([a, b, c], i) => { const x = 34 + i * 246; p.rect(x, 754, 206, 46, { stroke: c }); p.text(x + 103, 783, a, { size: 16.5, weight: 700, anchor: 'middle' }); if (i < 4) p.path(`M${x + 208} 777H${x + 243}`, ink); const back = i < 3; p.rect(x, 834, 206, 44, { stroke: back ? count : C.line, dash: 1 }); p.text(x + 103, 861, b, { size: 15, anchor: 'middle', color: back ? count : mute }); if (back) { p.path(`M${x + 103} 832V803`, count); if (i) p.path(`M${x - 2} 856H${x - 37}`, count); } });
p.text(1246, 736, 'a “no” goes back, silence is asked again, a crash goes on from the saved step', { size: 14.5, color: mute, anchor: 'end' });
// tables, numbers
p.panel(16, 920, 640, 178, 'Tables');
[['room_nights', ['room_id, night', 'total', 'held, sold']], ['bookings', ['id, try_key', 'room, dates', 'state', 'pay_before, paise']], ['saga', ['booking_id', 'step', 'going']], ['outbox', ['id, topic', 'body', 'sent']]].forEach(([t, f], i) => { const x = [34, 194, 372, 512][i], w = [148, 166, 128, 126][i]; p.rect(x, 962, w, 122); p.text(x + 12, 985, t, { size: 15, weight: 700, mono: 1, color: C.make }); f.forEach((q, k) => p.text(x + 12, 1008 + k * 20, q, { size: 13.5, mono: 1 })); });
p.panel(674, 920, 590, 178, 'Numbers');
[['12,000', 'searches a second at the peak'], ['120', 'bookings a second at the peak'], ['1.8 billion', 'rows for nights, for a million hotels'], ['10 minutes', 'to press “pay”']].forEach(([a, b], i) => { p.text(810, 978 + i * 31, a, { size: 17, weight: 700, color: go, anchor: 'end' }); p.text(826, 978 + i * 31, b, { size: 15 }); });
// decisions and failures
p.panel(16, 1116, 620, 106, 'Promises');
[['Search', 'always answers, may be a little old'], ['Booking', 'rather no answer than a wrong one']].forEach(([a, b], i) => { const y = 1178 + i * 28; p.icon(34, y - 16, 'circle-check', 20, ok); p.text(64, y, a, { size: 15.5, weight: 700 }); p.text(618, y, b, { size: 15, color: mute, anchor: 'end' }); });
p.panel(654, 1116, 610, 106, 'When something fails');
[['Payment silent', 'stay at “paying”, ask again'], ['Supplier gone', 'old price “from”, others go on']].forEach(([a, b], i) => { const y = 1178 + i * 28; p.icon(672, y - 16, 'triangle-alert', 20, count); p.text(702, y, a, { size: 15.5, weight: 700 }); p.text(1246, y, b, { size: 15, color: mute, anchor: 'end' }); });
export default p.html('images/hld-booking.png', 'Everything on this page in one drawing. On a phone, move it sideways.');
