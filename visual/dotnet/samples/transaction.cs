using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db, Order order) {
// show
// One SaveChanges is already one transaction.
// Two of them need your own:
var strategy = db.Database.CreateExecutionStrategy();

await strategy.ExecuteAsync(async () =>
{
    await using var tx =
        await db.Database.BeginTransactionAsync();

    db.Orders.Add(order);
    await db.SaveChangesAsync();        // gets the Id

    await db.Products
        .Where(p => p.Id == 7 && p.Stock > 0)
        .ExecuteUpdateAsync(s => s.SetProperty(
            p => p.Stock, p => p.Stock - 1));

    await tx.CommitAsync();
});   // no commit: everything is undone
// end
} }
