using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db) {
// show
var order = await db.Orders.FindAsync(42);
// state: Unchanged, with a snapshot

order!.Total = 300;
db.Orders.Add(new Order { Total = 90 });

await db.SaveChangesAsync();
// UPDATE Orders SET Total = 300 WHERE Id = 42
// INSERT INTO Orders ...
// both in one transaction

// Only reading? Skip the snapshot
var list = await db.Orders
    .AsNoTracking()
    .Where(o => o.Total > 100)
    .ToListAsync();
// end
} }
