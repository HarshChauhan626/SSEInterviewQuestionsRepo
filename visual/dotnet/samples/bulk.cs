using System.Data; using Microsoft.Data.SqlClient; using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(ShopDb db, SqlConnection con, DataTable table) {
// show
// 1: load, change, save. One UPDATE for each row
var old = await db.Orders
    .Where(o => o.Total < 10).ToListAsync();
foreach (var o in old) o.Archived = true;
await db.SaveChangesAsync();

// 2: one statement, no objects
await db.Orders
    .Where(o => o.Total < 10)
    .ExecuteUpdateAsync(s =>
        s.SetProperty(o => o.Archived, true));

// 3: many new rows for SQL Server
using var copy = new SqlBulkCopy(con)
{
    DestinationTableName = "Orders",
    BatchSize = 5000
};
await copy.WriteToServerAsync(table);
// end
} }
