using Dapper; using Microsoft.Data.SqlClient; using Microsoft.EntityFrameworkCore;
static class S { static async Task Go(SqlConnection con, ShopDb db, string name) {
// show
// Dangerous: the input becomes part of the command
var bad = await con.QueryAsync<User>(
    "SELECT * FROM Users WHERE Name = '" + name + "'");

// Dapper: the value travels separately
var good = await con.QueryAsync<User>(
    "SELECT * FROM Users WHERE Name = @name",
    new { name });

// EF Core: LINQ values become parameters
var linq = await db.Users
    .Where(u => u.Name == name).ToListAsync();

// EF Core raw SQL: {name} becomes a parameter too
var raw = await db.Users
    .FromSql($"SELECT * FROM Users WHERE Name = {name}")
    .ToListAsync();
// end
} }
