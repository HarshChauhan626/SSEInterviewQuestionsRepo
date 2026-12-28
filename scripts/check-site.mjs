// Fails if a page links to a file, asset, topic or image that does not exist, or if the old brand is back.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const problems = [];
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
const code = [...pages, ...fs.readdirSync(path.join(root, 'assets')).filter((f) => /\.(js|css)$/.test(f)).map((f) => 'assets/' + f)];
const w = {}; vm.runInNewContext(read('assets/catalog.js'), { window: w });
const C = w.CATALOG, topics = new Set(C.topics.map((t) => t.id)), quizzes = new Set(C.topics.map((t) => t.quiz)), dsa = new Set(C.dsa.map((d) => d.id));

const check = (from, href) => {
  if (/^(https?:|mailto:|data:|#|\?|javascript:)|\$\{|^\/?$/.test(href)) return;
  const [file, query = ''] = href.split('#')[0].split('?'), q = new URLSearchParams(query);
  if (file && !fs.existsSync(path.join(root, file))) problems.push(`${from}: ${href} does not exist`);
  if (q.has('file') && !fs.existsSync(path.join(root, 'docs', q.get('file')))) problems.push(`${from}: guide ${q.get('file')} does not exist`);
  if (q.has('t') && !(file.startsWith('dsa') ? dsa : topics).has(q.get('t'))) problems.push(`${from}: topic ${q.get('t')} does not exist`);
  if (file === 'quiz.html' && q.has('id') && !quizzes.has(q.get('id'))) problems.push(`${from}: quiz ${q.get('id')} does not exist`);
};
for (const f of code) {
  const s = read(f);
  if (f.endsWith('.css')) for (const [, u] of s.matchAll(/url\(([^"')]+)\)/g)) check(f, 'assets/' + u);
  else for (const [, , u] of s.matchAll(/\b(href|src)="([^"]*)"/g)) check(f, u);
  if (/dev ?notes|skill ?hive/i.test(s)) problems.push(`${f}: old brand name`);
  if (f.endsWith('.html')) for (const a of s.matchAll(/href="#([\w-]+)"/g)) if (!s.includes(`id="${a[1]}"`)) problems.push(`${f}: #${a[1]} has no target`);
  if (f.endsWith('.html')) for (const [, page, id] of s.matchAll(/href="([\w-]+\.html)#([\w-]+)"/g)) if (fs.existsSync(path.join(root, page)) && !read(page).includes(`id="${id}"`)) problems.push(`${f}: ${page}#${id} has no target`);
}
const guides = [...C.visual, ...C.lld, ...C.hld];
for (const v of guides) check('catalog', v.href);
for (const f of pages.filter((p) => /^(visual|lld|hld)-/.test(p))) if (!guides.some((v) => v.href === f)) problems.push(`${f}: not listed in the catalog`);
for (const t of C.topics) for (const [, href] of t.guides) check('catalog', href);
for (const f of ['assets/data/systems.js', 'assets/data/terms.js']) for (const [u] of read(f).matchAll(/images\/[^"]+/g)) check(f, u);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${pages.length} pages checked, no broken links.`);
