// show
// minutes on the road, from a map service
const road = { kitchenAsha: 8, kitchenRavi: 6,
               between: 4 };

function together(readyAsha, readyRavi, limit = 5) {
  const go = Math.max(readyAsha, readyRavi);
  const alone = { asha: readyAsha + road.kitchenAsha,
                  ravi: readyRavi + road.kitchenRavi };
  const routes = [
    { first: 'asha', asha: go + road.kitchenAsha,
      ravi: go + road.kitchenAsha + road.between },
    { first: 'ravi', ravi: go + road.kitchenRavi,
      asha: go + road.kitchenRavi + road.between }];
  return routes
    .filter(r => r.asha - alone.asha <= limit
              && r.ravi - alone.ravi <= limit)
    .sort((a, b) => a.asha + a.ravi - b.asha - b.ravi)[0]
    ?? null;                    // better two riders
}
// end
import assert from 'node:assert';
assert.deepEqual(together(0, 2), { first: 'ravi', ravi: 8, asha: 12 });
assert.equal(together(0, 6), null);
assert.equal(together(0, 0).first, 'ravi');
console.log('two orders: 3 cases ok');
