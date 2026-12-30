// show
using System.Diagnostics;

async Task<int> Call(string name, int ms)
{
    await Task.Delay(ms);        // another service
    return ms;
}

var t = Stopwatch.StartNew();
await Call("user", 300);
await Call("orders", 200);
await Call("points", 100);
Console.WriteLine($"one by one: {t.ElapsedMilliseconds} ms");

t.Restart();
var user = Call("user", 300);    // starts now
var orders = Call("orders", 200);
var points = Call("points", 100);
await Task.WhenAll(user, orders, points);
Console.WriteLine($"together:   {t.ElapsedMilliseconds} ms");
// end
