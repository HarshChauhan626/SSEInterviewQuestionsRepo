using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db) {
// show
// IQueryable: the filter becomes SQL
var good = await db.Orders
    .Where(o => o.Total > 500)
    .Take(20)
    .ToListAsync();
// SELECT TOP(20) ... WHERE Total > 500

// IEnumerable: all rows come first
IEnumerable<Order> all = db.Orders;
var bad = all
    .Where(o => o.Total > 500)
    .Take(20)
    .ToList();
// SELECT ... FROM Orders, no WHERE

// EF Core cannot translate your own method
var broken = await db.Orders
    .Where(o => IsBig(o))      // throws
    .ToListAsync();
// end
} static bool IsBig(Order o) => o.Total > 500; }
