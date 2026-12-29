import assert from 'node:assert';
// show
import { createHash } from 'node:crypto';
const BLOCK = 16_384;
const sha = (...b) => createHash('sha256')
  .update(Buffer.concat(b)).digest();

// a tree of fingerprints: pairs, then pairs of pairs
function root(file) {
  let row = [];
  for (let i = 0; i < file.length; i += BLOCK)
    row.push(sha(file.subarray(i, i + BLOCK)));
  const full = 2 ** Math.ceil(Math.log2(row.length));
  while (row.length < full) row.push(Buffer.alloc(32));
  const tree = [row];
  while (row.length > 1) {
    row = Array.from({ length: row.length / 2 },
      (_, i) => sha(row[2 * i], row[2 * i + 1]));
    tree.push(row);
  }
  return tree;                       // the last row is the root
}

// is this block number i of the file with this root?
function genuine(block, i, path, wanted) {
  let h = sha(block);
  for (const other of path) {
    h = i % 2 ? sha(other, h) : sha(h, other);
    i = i >> 1;
  }
  return h.equals(wanted);
}
// end
const file = Buffer.alloc(BLOCK * 6 + 100, 7); file[BLOCK * 3] = 9; const tree = root(file), R = tree.at(-1)[0]; const path = (i) => tree.slice(0, -1).map((r, l) => r[(i >> l) ^ 1]);
for (let i = 0; i < 7; i++) assert(genuine(file.subarray(i * BLOCK, (i + 1) * BLOCK), i, path(i), R)); const bad = Buffer.from(file.subarray(3 * BLOCK, 4 * BLOCK)); bad[5] ^= 1; assert(!genuine(bad, 3, path(3), R)); assert(!genuine(file.subarray(0, BLOCK), 3, path(3), R)); console.log('7 good blocks, 1 changed bit found, wrong place found; proof of', path(3).length, 'fingerprints');
