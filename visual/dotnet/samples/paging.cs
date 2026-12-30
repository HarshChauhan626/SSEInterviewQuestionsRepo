using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db, int page, int lastId) {
// show
// Offset: the database counts past all old rows
var slow = await db.Orders
    .OrderBy(o => o.Id)
    .Skip(page * 20)
    .Take(20)
    .ToListAsync();

// Keyset: the index jumps to the right place
var fast = await db.Orders
    .OrderBy(o => o.Id)
    .Where(o => o.Id > lastId)
    .Take(20)
    .ToListAsync();
// end
} }
