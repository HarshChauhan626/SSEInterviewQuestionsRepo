// show
using System.Diagnostics;
using System.Runtime;

static int Sum(int[] a)
{
    var s = 0;
    foreach (var x in a) s += x;
    return s;
}

var data = Enumerable.Range(0, 1000).ToArray();

double Micro(int calls)
{
    var t = Stopwatch.GetTimestamp();
    for (var i = 0; i < calls; i++) Sum(data);
    return Stopwatch.GetElapsedTime(t)
        .TotalMicroseconds / calls;
}

var first = Micro(1);      // compiled right now
for (var i = 0; i < 40; i++) Sum(data);
Thread.Sleep(500);         // time for the second pass
Micro(100); Thread.Sleep(300);
var later = Micro(1000);   // optimised machine code
Console.WriteLine($"first {first:F0} us");
Console.WriteLine($"later {later:F2} us");
Console.WriteLine(JitInfo.GetCompiledMethodCount());
// end
