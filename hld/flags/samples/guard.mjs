// show
const STEPS = [1, 5, 25, 50, 100];     // percent

// after each step: compare those with and without
function next(step, withFlag, without) {
  if (withFlag.requests < 1000) return 'wait';
  const a = withFlag.errors / withFlag.requests;
  const b = without.errors / without.requests;
  if (a > b * 2 && a > 0.005) return 'back to 0';
  const i = STEPS.indexOf(step) + 1;
  return i < STEPS.length ? STEPS[i] : 'done';
}
// end
console.log(next(1, { requests: 500, errors: 0 }, { requests: 9e4, errors: 90 }), next(1, { requests: 5000, errors: 6 }, { requests: 9e4, errors: 90 }), next(5, { requests: 5000, errors: 60 }, { requests: 9e4, errors: 90 }), next(100, { requests: 5000, errors: 5 }, { requests: 9e4, errors: 90 }));
