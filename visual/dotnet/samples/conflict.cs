using System.ComponentModel.DataAnnotations; using Microsoft.EntityFrameworkCore;
static class S { static async Task<string> Go(ShopDb db, int id) {
// show
// class Product { [Timestamp] public byte[] Version }

var tea = await db.Products.FindAsync(id);
tea!.Stock -= 1;

try
{
    await db.SaveChangesAsync();
    // UPDATE Products SET Stock = 4
    // WHERE Id = 7 AND Version = 0x...01
}
catch (DbUpdateConcurrencyException e)
{
    // 0 rows changed: somebody was faster
    await e.Entries.Single().ReloadAsync();
    return "Please check the new stock";
}
// end
return "ok"; } }
