using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db) {
// show
// 1 query for the orders ...
var orders = await db.Orders.Take(5).ToListAsync();
foreach (var o in orders)
{
    // ... and 1 for each order (lazy loading)
    Console.WriteLine(o.Customer.Name);
}

// One query with a JOIN
var joined = await db.Orders
    .Include(o => o.Customer)
    .Take(5).ToListAsync();

// Even better: only the columns you need
var small = await db.Orders
    .OrderBy(o => o.Id).Take(5)
    .Select(o => new { o.Id, o.Customer.Name })
    .ToListAsync();
// end
} }
