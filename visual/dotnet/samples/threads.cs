// show
using System.Diagnostics;

// Two workers only, to see the effect
ThreadPool.SetMinThreads(2, 2);
ThreadPool.SetMaxThreads(2, 2);

// Keeps the thread, like a synchronous query
void Blocking() => Thread.Sleep(300);

// Gives the thread back during the wait
async Task Awaiting() => await Task.Delay(300);

async Task<long> Time(Func<Task> one)
{
    var t = Stopwatch.StartNew();
    await Task.WhenAll(Enumerable.Range(0, 6)
        .Select(_ => Task.Run(one)));
    return t.ElapsedMilliseconds;
}

Console.WriteLine($"await:    {await Time(Awaiting)} ms");
Task Block() { Blocking(); return Task.CompletedTask; }
Console.WriteLine($"blocking: {await Time(Block)} ms");
// end
