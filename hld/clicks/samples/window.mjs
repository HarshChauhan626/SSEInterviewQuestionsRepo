// show
// counts clicks by the minute in which they happened
class Minutes {
  constructor(waitSeconds) {
    this.wait = waitSeconds;  // for late ones
    this.open = new Map();    // minute → count
    this.newest = 0;          // newest time we have seen
    this.late = [];
  }
  click(at) {                 // seconds
    this.newest = Math.max(this.newest, at);
    const minute = Math.floor(at / 60);
    if ((minute + 1) * 60 + this.wait <= this.newest) {
      this.late.push(at);     // too late: correct tonight
      return;
    }
    this.open.set(minute, (this.open.get(minute) ?? 0) + 1);
  }
  finished() {                // what is complete?
    const out = [];
    for (const [m, n] of this.open)
      if ((m + 1) * 60 + this.wait <= this.newest) {
        out.push([m, n]);
        this.open.delete(m);
      }
    return out;
  }
}
// end
const w = new Minutes(30); [5, 20, 68, 57, 82, 44, 95].forEach(t => w.click(t)); const a = JSON.stringify(w.finished()); w.click(35); w.click(155);
console.log(a, 'late', w.late, JSON.stringify(w.finished()));
