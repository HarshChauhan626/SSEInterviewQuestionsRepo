// show
var line = "2026-12-30;ORD-1042;250";

int Copying()
{
    var parts = line.Split(';');     // array + 3 strings
    return int.Parse(parts[2]);
}

int Looking()
{
    ReadOnlySpan<char> s = line;     // no copy
    var last = s.LastIndexOf(';');
    return int.Parse(s[(last + 1)..]);
}

long Bytes(Func<int> f)
{
    f();
    var b = GC.GetAllocatedBytesForCurrentThread();
    for (var i = 0; i < 1000; i++) f();
    return (GC.GetAllocatedBytesForCurrentThread() - b) / 1000;
}

Console.WriteLine($"Split: {Bytes(Copying)} B a line");
Console.WriteLine($"Span:  {Bytes(Looking)} B a line");
// end
