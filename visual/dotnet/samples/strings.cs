// show
using System.Text;

long Bytes(Action work)
{
    var start = GC.GetAllocatedBytesForCurrentThread();
    work();
    return GC.GetAllocatedBytesForCurrentThread() - start;
}

void Plus()
{
    var csv = "";
    for (var i = 0; i < 1000; i++) csv += "tea;";
}
void Builder()
{
    var sb = new StringBuilder();
    for (var i = 0; i < 1000; i++) sb.Append("tea;");
    var csv = sb.ToString();
}

Plus(); Builder();
Console.WriteLine($"+=            {Bytes(Plus):N0} B");
Console.WriteLine($"StringBuilder {Bytes(Builder):N0} B");
// end
