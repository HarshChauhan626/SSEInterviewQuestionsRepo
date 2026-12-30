// show
using System.Collections.Concurrent;

var calls = 0;
async Task<string> Load()                 // the slow query
{
    Interlocked.Increment(ref calls);
    await Task.Delay(100);
    return "menu";
}

// 1: everybody who misses asks the database
var cache = new ConcurrentDictionary<string, string>();
async Task<string> Naive(string k) =>
    cache.TryGetValue(k, out var v)
        ? v : cache[k] = await Load();

// 2: everybody waits for the same task
var once = new ConcurrentDictionary<string, Lazy<Task<string>>>();
Task<string> Shared(string k) =>
    once.GetOrAdd(k, _ => new(Load)).Value;

await Task.WhenAll(Enumerable.Range(0, 50)
    .Select(_ => Naive("menu")));
Console.WriteLine($"naive:  {calls} queries");

calls = 0;
await Task.WhenAll(Enumerable.Range(0, 50)
    .Select(_ => Shared("menu")));
Console.WriteLine($"shared: {calls} query");
// end
