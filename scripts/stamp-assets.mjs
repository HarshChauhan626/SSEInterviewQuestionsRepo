// Adds ?v=<hash of the file> to every stylesheet and script link, so that browsers load a changed file at once
// instead of mixing a new page with an old saved style. Run it last, after any change in assets/:
//   node scripts/stamp-assets.mjs            (--check only reports pages that are out of date)
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), check = process.argv.includes('--check'), seen = {}, old = [];
const version = (f) => seen[f] ||= createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
for (const page of fs.readdirSync(root).filter((f) => f.endsWith('.html'))) {
  const file = path.join(root, page), before = fs.readFileSync(file, 'utf8');
  const after = before.replace(/((?:href|src)=")(assets\/[^"?]+\.(?:css|js))(?:\?v=\w+)?"/g, (all, a, f) => `${a}${f}?v=${version(f)}"`);
  if (after === before) continue;
  old.push(page); if (!check) fs.writeFileSync(file, after);
}
if (check && old.length) { console.error('Run node scripts/stamp-assets.mjs. Out of date: ' + old.join(', ')); process.exit(1); }
console.log(check ? 'Asset versions are up to date.' : `${old.length} pages updated.`);
