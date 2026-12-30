// show
var order = new byte[1000];
Console.WriteLine(GC.GetGeneration(order));   // 0

GC.Collect(0);
Console.WriteLine(GC.GetGeneration(order));   // 1

GC.Collect(1);
Console.WriteLine(GC.GetGeneration(order));   // 2

// 85,000 bytes and more: large object heap
var photo = new byte[85_000];
Console.WriteLine(GC.GetGeneration(photo));   // 2

GC.KeepAlive(order);
// end
