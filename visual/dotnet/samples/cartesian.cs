using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db) {
// show
// One query: every item meets every payment
var one = await db.Orders
    .Include(o => o.Items)       // 10 each
    .Include(o => o.Payments)    // 5 each
    .OrderBy(o => o.Id).Take(20)
    .ToListAsync();
// 20 x 10 x 5 = 1,000 rows

// Three queries, put together by EF Core
var split = await db.Orders
    .Include(o => o.Items)
    .Include(o => o.Payments)
    .AsSplitQuery()
    .OrderBy(o => o.Id).Take(20)
    .ToListAsync();
// 20 + 200 + 100 = 320 rows
// end
} }
