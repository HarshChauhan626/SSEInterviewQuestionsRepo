// show
var prices = new List<int> { 10, 60, 30, 80 };

var big = prices
    .Where(p => { Console.Write($"w{p} "); return p > 50; })
    .Select(p => { Console.Write($"s{p} "); return p * 2; });

Console.WriteLine("nothing has run yet");
prices.Add(90);

foreach (var p in big) Console.Write($"[{p}] ");
Console.WriteLine();

Console.WriteLine(big.Count());   // runs all again

var once = big.ToList();          // run and keep
// end
Console.WriteLine();
