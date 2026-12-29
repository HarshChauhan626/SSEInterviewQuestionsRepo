import assert from 'node:assert';
// show
// what one computer knows. There is no central database.
const download = {
  infoHash: '9c1fe07a',             // the name of the content
  pieceLength: 1_048_576,
  hashes: ['9c1f', 'e07a', '51b2'], // one for each piece
  have: [true, false, false],       // checked and stored
  peers: new Map([
    ['49.36.1.7:6881', {
      has: [true, true, false],     // told by "bitfield", "have"
      gaveMe: 3_400_000,            // bytes, last 20 seconds
      choked: false,                // may this one ask me?
    }],
  ]),
};

// what a tracker knows: for each infoHash, who was here lately
const tracker = new Map([
  ['9c1fe07a', new Map([['49.36.1.7:6881', Date.now()]])],
]);
// end
assert.equal(download.hashes.length, download.have.length); assert(tracker.has(download.infoHash)); console.log('ok');
