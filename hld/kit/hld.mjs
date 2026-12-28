import { table, note, tip, steps, nums, pairs, quiz, section } from './parts.mjs';
const J = t => `{{talk:${JSON.stringify(t)}}}`;
const pretty = n => { const r = n === 0 ? 0 : +n.toPrecision(2); return r >= 1e12 ? r / 1e12 + ' trillion' : r >= 1e9 ? r / 1e9 + ' billion' : r >= 1e6 ? r / 1e6 + ' million' : r.toLocaleString('en-US'); };
const show = e => e.replace(/\d[\d.e]*/g, m => { const n = +m; return n >= 1e6 ? pretty(n) : n.toLocaleString('en-US'); }).replace(/\*/g, ' × ').replace(/\//g, ' ÷ ').replace(/\+/g, ' + ');
/* rows: [what, '1000000/60', 'a second', 'what it decides']. The result is calculated here, never typed by hand. */
const sums = rows => table(['What', 'Sum', 'Result', 'What it tells you'], rows.map(([a, e, u, d]) => { const v = Function(`return (${e})`)(); return [a, show(e), `<b>${/^[\d.e]+$/.test(e) ? '' : '≈ '}${pretty(v)} ${u}</b>`, d]; }));
/* an animation inside a text section: player on the left, words or code on the right */
export const anim = (id, side) => `<div class="grid" style="margin-top:20px"><div class="player" data-scene="${id}"></div><div class="rt">${side}</div></div>`;
const list = p => `<ul class="pts one" style="margin-top:18px">${p.map(x => `<li>${x}</li>`).join('')}</ul>`;
export { list };
export function hld(d) {
  const items = d.items.map(it => ({ ...it, after: it.after && (typeof it.after[0] === 'string' ? [it.after] : it.after).map(a => section(...a)) }));
  return { slug: 'hld-' + d.slug, title: d.name + ': the system design interview, step by step', brand: d.brand, search: d.search,
    hero: { nav: 'Playground', scene: 'play', h1: d.h1, lead: d.lead }, key: d.key,
    parts: [
      { ch: 'Start here', intro: 'The whole interview on one screen.', extra: [section('bigpicture', 'The 45 minutes', 'Know where you are at every moment', `<div class="exp"><div class="say"><h3>What is being asked</h3><p>${d.asked}</p><h3>What they write down about you</h3><p>${d.judged}</p><h3>Where people fail</h3><p>${d.fail}</p><h3>How to read this page</h3><p>First ask, then count, then draw. After that, each topic opens with what the interviewer says and what you could answer. Then comes the idea, a diagram and an animation.</p></div>{{diagram:bigpicture|A plan for 45 minutes. The times are a guide, not a rule.}}</div>`), ...(d.poster ? [section('whole', 'Whole architecture', 'The whole architecture in one picture', d.poster, 'A first look now, and a summary when you have read the rest.')] : [])] },
      { ch: 'Part 1: ask and count', intro: 'Minutes 0 to 8. Make the question small, then find out how big the numbers are.', extra: [
        section('ask', 'What to ask', d.ask.title || 'Six questions, and what each answer decides', J(d.ask.talk) + table(['You ask', 'Usual answer', 'What it decides'], d.ask.rows) + (d.ask.tip ? tip(d.ask.tip) : ''), d.ask.lead),
        section('numbers', 'The numbers', d.numbers.title, `<p>${d.numbers.text}</p>` + sums(d.numbers.rows) + note(d.numbers.note || 'The starting figures are assumptions that you say out loud. Two digits are enough.'), d.numbers.lead)] },
      { ch: 'Part 2: draw', intro: 'Minutes 8 to 18. The calls, the tables and the boxes.', extra: [
        section('api', 'The API', d.api.title, (d.api.text ? `<p>${d.api.text}</p>` : '') + `{{code:samples/api.http}}` + (d.api.tip ? tip(d.api.tip) : ''), d.api.lead),
        section('data', 'The data', d.data.title, (d.data.text ? `<p>${d.data.text}</p>` : '') + `{{code:samples/${d.data.file || 'schema.sql'}}}` + (d.data.html || ''), d.data.lead),
        section('picture', 'The big drawing', d.picture.title, `<div class="exp"><div class="say">${steps(d.picture.steps)}</div>{{diagram:picture|${d.picture.cap}}}</div>` + (d.picture.html || ''), d.picture.lead),
        section('grow', 'Draw it live', d.grow.title || 'Start with three boxes, and let each problem add one', anim('grow', '<h3>What you say while you draw</h3>' + steps(d.grow.say)), d.grow.lead || 'In the interview nobody sees a finished drawing. They watch it grow.')] },
      { ch: 'Part 3: go deep', intro: d.deep || 'Minutes 18 to 35. Five problems. This is where the interview is won.', items },
      { ch: 'Part 4: it gets harder', intro: 'Minutes 35 to 42. The interviewer changes one thing and watches what you do.', extra: [
        section('fails', 'One box fails', d.fails.title, anim('fails', '<h3>What you say</h3>' + pairs(d.fails.say)) + (d.fails.tip ? tip(d.fails.tip) : ''), d.fails.lead || 'Choose what fails, and watch three things that people do.'),
        section('harder', 'Harder questions', 'How the interviewer makes it harder', quiz(d.harder), 'Say your answer first, then open it.')] },
      { ch: 'Part 5: close', intro: 'What you chose, what costs points, and the last minute.', extra: [
        section('decisions', 'Every decision on one page', 'What you chose, and the one sentence why', table(['Decision', 'You choose', 'Because'], d.decisions), 'Read this page again the evening before.'),
        section('mistakes', 'What costs points', 'What costs points, and what to do instead', pairs(d.mistakes)),
        section('close', 'The last minute', 'End on purpose, not because the time is up', J([['Q', 'Anything you would like to add?'], ['A', d.close]]) + tip('<b>Say it once aloud today.</b> Three things: what you built, what can still go wrong, and what you would do next.'))] }],
    footer: d.footer };
}
export { table, note, tip, steps, nums, pairs };
