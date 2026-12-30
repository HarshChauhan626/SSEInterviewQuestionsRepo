// show
var plain = 0;
var safe = 0;
var locked = 0;
var gate = new Lock();              // since .NET 9

Parallel.For(0, 1_000_000, _ =>
{
    plain++;                        // read, add, write
    Interlocked.Increment(ref safe);
    lock (gate) locked++;
});

Console.WriteLine($"plain  {plain:N0}");
Console.WriteLine($"safe   {safe:N0}");
Console.WriteLine($"locked {locked:N0}");
// end
