// Puts the large architecture pictures into pages that are not built from hld/: rate limiter, notifications, Kafka.
// Run from the root of the repo after a change in hld/posters/: node hld/scripts/put_posters.mjs
import fs from 'node:fs';
const P = { 'lld-rate-limiter.html': 'limiter', 'lld-notifications.html': 'notify', 'visual-kafka.html': 'kafka' };
for (const [page, m] of Object.entries(P)) {
  const svg = (await import(`../posters/${m}.mjs`)).default, t = fs.readFileSync(page, 'utf8'), re = /<!-- picture -->[^]*?<!-- \/picture -->/;
  if (!re.test(t)) throw Error(page + ': no place for the picture');
  fs.writeFileSync(page, t.replace(re, () => `<!-- picture -->${svg}<!-- /picture -->`)); console.log(page);
}
