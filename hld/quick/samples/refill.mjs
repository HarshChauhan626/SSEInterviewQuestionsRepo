// show
// how many should come with tomorrow's truck?
function toOrder({ perDay, wobble, truckDays,
                   onShelf, onTheWay, keepsDays }) {
  const until = perDay * (truckDays + 1);   // sold by then
  const reserve = 2 * wobble * Math.sqrt(truckDays + 1);
  const target = Math.min(until + reserve,
                          perDay * keepsDays);  // fresh!
  return Math.max(0,
    Math.ceil(target - onShelf - onTheWay));
}
// end
const milk = { perDay: 60, wobble: 12, truckDays: 1, onShelf: 40, onTheWay: 0, keepsDays: 2 };
console.log('milk', toOrder(milk), 'rice', toOrder({ perDay: 5, wobble: 2, truckDays: 1, onShelf: 30, onTheWay: 0, keepsDays: 300 }), 'reserve', (2 * 12 * Math.sqrt(2)).toFixed(0));
