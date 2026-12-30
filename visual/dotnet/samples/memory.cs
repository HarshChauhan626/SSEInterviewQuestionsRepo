// show
var a = new PointStruct { X = 1 };
var b = a;            // copies the whole value
b.X = 9;
Console.WriteLine(a.X);          // 1

var c = new PointClass { X = 1 };
var d = c;            // copies only the reference
d.X = 9;
Console.WriteLine(c.X);          // 9

struct PointStruct { public int X; }
class PointClass { public int X; }
// end
