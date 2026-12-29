import assert from 'node:assert';
// show
// how likely is it that I like, comment, or hide this post?
function score(post, me, now) {
  const hours = (now - post.time) / 3600;
  const good = 1 * post.pLike + 4 * post.pComment - 20 * post.pHide;
  return good * (1 + (me.close[post.author] ?? 0)) / (1 + hours / 8);
}

function rank(posts, me, now, limit = 20) {
  const rest = posts.map((p) => ({ ...p, s: score(p, me, now) }))
    .sort((a, b) => b.s - a.s);
  const out = [];
  while (out.length < limit && rest.length) {
    const last = out.at(-1)?.author;   // not twice the same person
    let i = rest.findIndex((p) => p.author !== last);
    if (i < 0) i = 0;
    out.push(...rest.splice(i, 1));
  }
  return out;
}
// end
const P = (id, author, h, pLike, pComment = 0, pHide = 0) => ({ id, author, time: 1e6 - h * 3600, pLike, pComment, pHide });
const r = rank([P(1, 'cat', 1, .5), P(2, 'cat', 1, .49), P(3, 'sis', 6, .4, .1), P(4, 'ad', 1, .6, 0, .05)], { close: { sis: 1 } }, 1e6).map((p) => p.id); assert.deepEqual(r, [3, 1, 4, 2]); console.log('order', r.join(' '));
