/* node kit/build.mjs <project folder>
   Reads content.mjs, scenes*.js and samples/, writes dist/index.html plus the sources in dist/src/ (as .txt, so they can be published next to the page). */
import fs from 'fs'; import path from 'path'; import { pathToFileURL, fileURLToPath } from 'url';
const kit = path.dirname(fileURLToPath(import.meta.url)), dir = path.resolve(process.argv[2] || '.'), rd = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const C = (await import(pathToFileURL(path.join(dir, 'content.mjs')))).default, warn = [], fail = [];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), attr = s => esc(s).replace(/"/g, '&quot;');

/* ---- code samples ---- */
const LANG = {
  go: ['Go', '//', 'break case chan const continue default defer else for func go if import interface map package range return select struct switch type var', 'int int64 float64 string bool error byte any nil true false make len cap append close'],
  py: ['Python', '#', 'def class return if elif else for while in not and or is import from as with try except finally raise yield lambda async await pass break continue global nonlocal del assert', 'None True False self int float str list dict set tuple len range print sum max min zip enumerate'],
  js: ['JavaScript', '//', 'const let var function return if else for while of in new class extends import export from default async await try catch finally throw typeof switch case break continue yield', 'null undefined true false this Promise Map Set Array Object console Math JSON'],
  cs: ['C#', '//', 'public private protected internal class record struct interface static readonly const void return if else for foreach while in new try catch finally throw using namespace switch case break continue async await var out ref is not and lock event get set required sealed override virtual abstract', 'int long double decimal string bool byte object null true false this Task List Dictionary'],
  java: ['Java', '//', 'public private protected class interface extends implements static final void return if else for while new try catch finally throw throws import package switch case break continue synchronized volatile record var', 'int long double boolean String null true false this super'],
  rs: ['Rust', '//', 'fn let mut pub struct enum impl trait for in while loop if else match return use mod move async await where as ref dyn', 'i32 i64 u8 u32 u64 usize f32 f64 bool str String Vec Option Result Some None Ok Err Self self true false'],
  c: ['C', '//', 'if else for while do return struct typedef enum static const switch case break continue sizeof volatile', 'int char long double float void size_t NULL'],
  sql: ['SQL', '--', 'SELECT FROM WHERE JOIN LEFT INNER ON GROUP BY ORDER HAVING LIMIT INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX PRIMARY KEY BEGIN COMMIT ROLLBACK AND OR NOT AS IN WITH EXPLAIN UNIQUE FOR', 'INT BIGINT TEXT VARCHAR NULL TRUE FALSE COUNT SUM NOW'],
  sh: ['Shell', '#', 'if then else fi for do done while case esac function export', 'echo cd curl docker kubectl git'],
  yaml: ['YAML', '#', '', 'true false null'], json: ['JSON', '\u0000', '', 'true false null'], txt: ['Plain text', '#', 'if else for each while return do until repeat function', '']
};
Object.assign(LANG, { mjs: LANG.js, ts: ['TypeScript', ...LANG.js.slice(1)], yml: LANG.yaml, cpp: ['C++', ...LANG.c.slice(1)], redis: ['Redis', '#', 'GET SET SETEX DEL INCR EXPIRE HGET HSET LPUSH RPOP XADD XREAD PUBLISH SUBSCRIBE NX EX', ''], http: ['HTTP', '#', 'GET POST PUT DELETE PATCH HTTP', ''] });
const hl = (l, [, cm, kw, ty]) => {
  const K = kw.split(' '), T = ty.split(' '), c = cm.replace(/[/#\-]/g, '\\$&'), re = new RegExp(`(${c}.*$)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`[^\`]*\`)|(\\b\\d[\\d_.]*\\b)|([A-Za-z_]\\w*)(?=(\\()?)|([\\s\\S])`, 'g'); let o = '';
  for (const m of l.matchAll(re)) o += m[1] ? `<i class="c">${esc(m[1])}</i>` : m[2] ? `<i class="s">${esc(m[2])}</i>` : m[3] ? `<i class="n">${m[3]}</i>` : m[4] ? (K.includes(m[4]) ? `<i class="k">${m[4]}</i>` : T.includes(m[4]) ? `<i class="y">${m[4]}</i>` : m[5] ? `<i class="f">${m[4]}</i>` : m[4]) : esc(m[0]);
  return o || ' ';
};
const ROOT = path.join(kit, '../../lld');
const cut = t => { const ls = t.split('\n'), at = w => ls.findIndex(l => new RegExp(`^\\s*(//|#|--)\\s*${w}\\s*$`).test(l)), a = at('show'), b = at('end'); return ls.slice(a + 1, b > a ? b : undefined).join('\n').trimEnd(); };
const pick = spec => spec.startsWith('samples/') ? cut(fs.readFileSync(path.join(dir, spec), 'utf8')) : spec.split(';').map(part => {
  const [f, names] = part.split(':'), ls = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\t/g, '  ').trimEnd().split('\n'); if (!names) return ls.join('\n');
  return names.split(',').map(n => {
    const [t, m] = n.split('.'), re = m ? new RegExp(`^func \\(\\w+ \\*?${t}(\\[.*?\\])?\\) ${m}\\(`) : new RegExp(`^(func|type|var) ${t}\\b`); let a = ls.findIndex(l => re.test(l)); if (a < 0) { fail.push(`no ${n} in ${f}`); return ''; }
    let b = a; if (!/[}\w)]$/.test(ls[a]) || /[{(]$/.test(ls[a])) while (b < ls.length - 1 && !/^\}/.test(ls[b])) b++; if (/^\) .*\{$/.test(ls[b])) while (!/^\}/.test(ls[b])) b++; while (a > 0 && /^\/\//.test(ls[a - 1])) a--; return ls.slice(a, b + 1).join('\n');
  }).join('\n\n'); }).join('\n\n');
const block = (spec, long) => { const L = LANG[(spec.match(/\.(\w+)(:|$)/) || [])[1]] || LANG.txt, ls = pick(spec).split('\n'), wide = ls.filter(l => l.length > 54); if (!long && wide.length) warn.push(`${spec}: ${wide.length} wide: ${wide[0]}`); if (!long && ls.length > 34) warn.push(`${spec}: ${ls.length} lines`);
  return `<div class="code"><div class="cb"><span>${L[0]}${long ? ' · ' + spec.split('/').pop() : ''}</span><button type="button" class="cp">Copy</button></div><pre tabindex="0" aria-label="${L[0]} code">${ls.map(l => `<span class="ln">${hl(l, L)}\n</span>`).join('')}</pre></div>`; };
LANG.lua = ['Lua, runs inside Redis', '--', 'local if then else end return function', 'tonumber tostring'];
const talk = t => t?.length ? `<div class="talk">${t.map(([w, x]) => `<p class="${w === 'Q' ? 'iv' : 'me'}"><b>${w === 'Q' ? 'Interviewer' : 'You'}</b><span>${x}</span></p>`).join('')}</div>` : '';
const code = file => {
  if (file.includes('/')) return block(file);
  const p = path.join(dir, 'samples', file); if (!fs.existsSync(p)) { fail.push(`sample not found: samples/${file}`); return ''; }
  const L = LANG[path.extname(file).slice(1)] || LANG.txt; let ls = fs.readFileSync(p, 'utf8').replace(/\r/g, '').replace(/\t/g, '  ').split('\n');
  const mark = w => ls.findIndex(l => new RegExp(`^\\s*(//|#|--)\\s*${w}\\s*$`).test(l)), a = mark('show'), b = mark('end'); if (a >= 0) ls = ls.slice(a + 1, b > a ? b : undefined); while (ls.length && !ls.at(-1).trim()) ls.pop();
  const ind = Math.min(...ls.filter(l => l.trim()).map(l => l.match(/^ */)[0].length)); ls = ls.map(l => l.slice(ind).trimEnd());
  const wide = ls.filter(l => l.length > 54); if (wide.length) warn.push(`samples/${file}: ${wide.length} line(s) over 54 characters scroll sideways on a phone`); if (ls.length > 34) warn.push(`samples/${file}: ${ls.length} lines is long next to an animation`);
  return `<div class="code"><div class="cb"><span>${L[0]}</span><button type="button" class="cp">Copy</button></div><pre tabindex="0" aria-label="${L[0]} code">${ls.map(l => `<span class="ln">${hl(l, L)}\n</span>`).join('')}</pre></div>`;
};

/* ---- page ---- */
const scenes = fs.readdirSync(dir).filter(f => /^scenes.*\.js$/.test(f)).sort(), sceneSrc = scenes.map(f => rd(dir, f)).join('\n'), ids = new Set();
const has = id => new RegExp(`SC(?:\\.${id}|\\[['"]${id}['"]\\])\\s*=`).test(sceneSrc), use = id => { if (ids.has(id)) fail.push(`duplicate id: ${id}`); ids.add(id); if (!/^[a-z][a-z0-9-]*$/.test(id)) fail.push(`id must be lowercase letters, digits, hyphens: ${id}`); };
const pts = p => p?.length ? `<ul class="pts">${p.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
const dia = (id, cap) => { if (!new RegExp(`DG(?:\\.${id}|\\[['"]${id}['"]\\])\\s*=`).test(sceneSrc)) { fail.push(`diagram missing: DG["${id}"]`); return ''; } return `<figure class="fig"><div class="dia" data-dia="${id}"></div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`; };
const words = w => w?.length ? `<dl class="words">${w.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : '';
/* explain: { like, how, why, cap, words } gives the plain-language part with a diagram DG[id] */
const explain = (e, id) => e ? `<div class="exp"><div class="say"><h3>Think of it like this</h3><p>${e.like}</p><h3>What really happens</h3><p>${e.how}</p><h3>Why it matters</h3><p>${e.why}</p></div>${dia(e.diagram || id, e.cap)}</div>${e.words ? `<h3 class="sub">Words to know</h3>${words(e.words)}` : ''}<h3 class="sub">Watch it step by step</h3>` : '';
const topic = it => {
  use(it.id); const sc = it.scene || it.id; if (!has(sc)) fail.push(`topic "${it.id}" has no scene SC["${sc}"]`);
  const right = it.code ? code(it.code) : it.side || '', both = it.code && it.side;
  return `<section class="topic" id="${it.id}"><div class="hd"><h2>${it.t}</h2><p class="lead">${it.lead}</p></div>
${talk(it.talk)}${explain(it.explain, it.id)}<div class="grid"><div class="player" data-scene="${sc}"></div><div class="rt">${right || pts(it.pts).replace('pts', 'pts one')}</div></div>
${it.explain && right && it.pts?.length ? '<h3 class="sub">Good to know</h3>' : ''}${right ? `<div class="more${both ? ' wide' : ''}">${pts(it.pts)}${both ? `<div class="sd">${it.side}</div>` : ''}</div>` : ''}</section>`;
};
const plain = a => { use(a.id); for (const m of a.html.matchAll(/data-scene="([^"]+)"/g)) { if (!has(m[1])) fail.push(`section "${a.id}" has no scene SC["${m[1]}"]`); count++; } a.html = a.html.replace(/\{\{code:([^}|]+)(\|long)?\}\}/g, (_, f, l) => block(f, l)).replace(/\{\{talk:(\[.*?\])\}\}/gs, (_, j) => talk(JSON.parse(j))).replace(/\{\{diagram:([a-z0-9-]+)(?:\|([^}]*))?\}\}/g, (_, i, c) => dia(i, c)); return `<section class="topic plain" id="${a.id}">${a.html}</section>`; };
let count = 1; const dt = a => a.html.includes('data-scene="' + a.id + '"') ? ' data-t="1"' : '';
let nav = `<ul><li><a href="#playground" data-t="1">${C.hero.nav || 'Overview'}</a></li></ul>`, main = ''; ids.add('playground');
for (const g of C.parts) {
  main += `<header class="chap"><h2 class="ct">${g.ch}</h2><p>${g.intro}</p></header>`; nav += `<h3>${g.ch}</h3><ul>`;
  for (const it of g.items || []) { main += topic(it); count++; nav += `<li><a href="#${it.id}" data-t="1">${it.nav}</a></li>`; for (const a of [].concat(it.after || [])) { main += plain(a); nav += `<li><a href="#${a.id}"${dt(a)}>${a.nav}</a></li>`; } }
  for (const a of g.extra || []) { main += plain(a); nav += `<li><a href="#${a.id}"${dt(a)}>${a.nav}</a></li>`; } nav += '</ul>';
}
if (!has(C.hero.scene)) fail.push(`hero scene missing: SC["${C.hero.scene}"]`);
const COL = { active: 'run', ready: 'ready', waiting: 'block', done: 'done', broken: 'err', other: 'vio' };
const hero = `<section class="hero topic" id="playground"><div class="hg"><div><h1>${C.hero.h1}</h1><p class="lead">${C.hero.lead}</p>
<ul class="key">${(C.key || []).map(([k, t]) => { if (!COL[k]) fail.push(`key colour "${k}" must be one of ${Object.keys(COL)}`); return `<li><i style="background:var(--${COL[k]})"></i><span>${t}</span></li>`; }).join('')}</ul>
<p class="how">${C.hero.note || 'These colours mean the same thing in every animation. The arrow keys work too, once you have clicked a player.'}</p></div>
<div class="player" data-scene="${C.hero.scene}"></div></div></section>`;
for (const m of (main + nav).matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) fail.push(`link to a section that does not exist: #${m[1]}`);
const bare = C.parts.flatMap(g => g.items || []).filter(i => !i.explain).map(i => i.id); if (bare.length) warn.push(`${bare.length} topic(s) without the plain-language part (explain): ${bare.slice(0, 6).join(', ')}${bare.length > 6 ? ' …' : ''}`);
if ((C.search || '').length > 600) fail.push('search text must be under 600 characters');
const cfg = `const GUIDE = ${JSON.stringify({ key: 'guide-' + C.slug })};`, js = [cfg, rd(kit, 'icons.js'), rd(kit, 'engine.js'), 'const SC = {}, DG = {};', rd(kit, 'hldlib.js'), sceneSrc, rd(kit, 'boot.js')].join('\n');
const fill = { TITLE: esc(C.title), SEARCH: attr(C.search || ''), BRAND: esc(C.brand || C.title), NAV: nav, HERO: hero, MAIN: main, FOOTER: `<p>${C.footer || ''}</p>`, JS: js };
if (fail.length) { console.error('Not built:\n- ' + [...new Set(fail)].join('\n- ')); process.exit(1); }
const out = path.join(dir, 'dist'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'src'), { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), rd(kit, 'shell.html').replace('</style>\n</head>', '</style>\n</head>').replace(/%([A-Z]+)%/g, (_, k) => fill[k]));
const keep = ['content.mjs', ...scenes, ...(fs.existsSync(path.join(dir, 'samples')) ? fs.readdirSync(path.join(dir, 'samples')).map(f => 'samples/' + f) : [])].filter(f => fs.statSync(path.join(dir, f)).isFile());
for (const f of keep) fs.writeFileSync(path.join(out, 'src', f.replace(/\//g, '__') + '.txt'), rd(dir, f));
warn.forEach(w => console.warn('note: ' + w)); console.log(`built ${path.relative('.', out) || out}/index.html, ${(fs.statSync(path.join(out, 'index.html')).size / 1024).toFixed(0)} KB, ${count} animations, ${keep.length} source files`);
