// show
WeakReference Open(bool unsubscribe)
{
    var page = new Page();
    Shop.PriceChanged += page.Refresh;
    if (unsubscribe) Shop.PriceChanged -= page.Refresh;
    return new WeakReference(page);
}

var leaked = Open(unsubscribe: false);
var clean = Open(unsubscribe: true);

GC.Collect();
Console.WriteLine($"leaked is alive: {leaked.IsAlive}");
Console.WriteLine($"clean is alive:  {clean.IsAlive}");

static class Shop
{
    public static event Action? PriceChanged;
}

class Page
{
    readonly byte[] big = new byte[1_000_000];
    public void Refresh() { }
}
// end
