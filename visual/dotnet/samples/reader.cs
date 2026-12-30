using System.Data; using Microsoft.Data.SqlClient;
static class S { static async Task<List<Order>> Go(string connectionString, int customerId, CancellationToken ct) {
// show
await using var con = new SqlConnection(connectionString);
await con.OpenAsync(ct);              // from the pool

await using var cmd = new SqlCommand(
    """
    SELECT Id, Total FROM Orders
    WHERE CustomerId = @customer
    """, con);
cmd.Parameters.Add("@customer", SqlDbType.Int)
    .Value = customerId;

var orders = new List<Order>();
await using var r = await cmd.ExecuteReaderAsync(ct);
while (await r.ReadAsync(ct))         // row by row
{
    orders.Add(new Order(
        r.GetInt32(0),
        r.GetDecimal(1)));
}
return orders;
// end
} } record Order(int Id, decimal Total);
