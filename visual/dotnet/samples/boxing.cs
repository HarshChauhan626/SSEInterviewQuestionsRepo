// show
using System.Collections;

long Bytes(Action work)
{
    var before = GC.GetAllocatedBytesForCurrentThread();
    work();
    return GC.GetAllocatedBytesForCurrentThread() - before;
}

void Boxed()
{
    var list = new ArrayList(1000);     // of object
    for (var i = 0; i < 1000; i++) list.Add(i);
}
void Generic()
{
    var list = new List<int>(1000);     // of int
    for (var i = 0; i < 1000; i++) list.Add(i);
}

Boxed(); Generic();
Console.WriteLine($"ArrayList: {Bytes(Boxed):N0} B");
Console.WriteLine($"List<int>: {Bytes(Generic):N0} B");
// end
