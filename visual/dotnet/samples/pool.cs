using Microsoft.Data.SqlClient;
class Repo(string cs) {
// show
// Leak: nobody gives the connection back
public async Task<int> CountLeaking()
{
    var con = new SqlConnection(cs);
    await con.OpenAsync();
    var cmd = new SqlCommand(
        "SELECT COUNT(*) FROM Orders", con);
    return (int)(await cmd.ExecuteScalarAsync())!;
}

// Right: goes back, even after an exception
public async Task<int> Count()
{
    await using var con = new SqlConnection(cs);
    await con.OpenAsync();
    await using var cmd = new SqlCommand(
        "SELECT COUNT(*) FROM Orders", con);
    return (int)(await cmd.ExecuteScalarAsync())!;
}

// "Server=db;Database=Shop;Max Pool Size=100;..."
// end
}
