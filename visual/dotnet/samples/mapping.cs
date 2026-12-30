using Dapper; using Microsoft.Data.SqlClient; using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(SqlConnection con, ShopDb db, int id) {
// show
// Dapper: you write SQL, it fills the objects
var rows = await con.QueryAsync<OrderRow>(
    """
    SELECT Id, Total FROM Orders
    WHERE CustomerId = @id
    """, new { id });

// EF Core: you write C#, it writes the SQL
var orders = await db.Orders
    .Where(o => o.CustomerId == id)
    .Select(o => new OrderRow(o.Id, o.Total))
    .ToListAsync();

// EF Core also saves changes
var order = await db.Orders.FindAsync(id);
order!.Total = 300;
await db.SaveChangesAsync();
// end
} } record OrderRow(int Id, decimal Total);
