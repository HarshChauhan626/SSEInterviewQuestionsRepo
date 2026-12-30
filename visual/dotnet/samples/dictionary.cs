// show
var stock = new Dictionary<Sku, int>();
var tea = new Sku("TEA", 250);
stock[tea] = 40;

// another object with the same values
Console.WriteLine(stock[new Sku("TEA", 250)]);   // 40

var bad = new Dictionary<BadSku, int>();
bad[new BadSku("TEA")] = 40;
Console.WriteLine(
    bad.ContainsKey(new BadSku("TEA")));         // False

// a record brings Equals and GetHashCode
record Sku(string Code, int Grams);

// a class without them compares the reference
class BadSku(string code) { public string Code = code; }
// end
