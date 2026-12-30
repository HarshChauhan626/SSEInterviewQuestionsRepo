// Just enough of the public APIs to compile the database samples without NuGet. Nothing here runs.
using System.Data; using System.Data.Common; using System.Linq.Expressions; using System.ComponentModel.DataAnnotations;
#pragma warning disable
namespace Microsoft.Data.SqlClient {
  public class SqlConnection(string s = "") : DbConnection { public override string ConnectionString { get; set; } public override string Database => ""; public override string DataSource => ""; public override string ServerVersion => ""; public override ConnectionState State => 0; public override void ChangeDatabase(string d) { } public override void Close() { } public override void Open() { } protected override DbTransaction BeginDbTransaction(System.Data.IsolationLevel l) => null!; protected override DbCommand CreateDbCommand() => null!; }
  public class SqlParameter { public object Value { get; set; } } public class SqlParameterCollection { public SqlParameter Add(string n, SqlDbType t) => new(); }
  public class SqlDataReader : IAsyncDisposable { public Task<bool> ReadAsync(CancellationToken c = default) => null!; public int GetInt32(int i) => 0; public decimal GetDecimal(int i) => 0; public ValueTask DisposeAsync() => default; }
  public class SqlCommand(string s, SqlConnection c) : IAsyncDisposable { public SqlParameterCollection Parameters { get; } = new(); public Task<SqlDataReader> ExecuteReaderAsync(CancellationToken c = default) => null!; public Task<object?> ExecuteScalarAsync(CancellationToken c = default) => null!; public ValueTask DisposeAsync() => default; }
  public class SqlBulkCopy(SqlConnection c) : IDisposable { public string DestinationTableName { get; set; } public int BatchSize { get; set; } public Task WriteToServerAsync(DataTable t) => null!; public void Dispose() { } } }
namespace Dapper { public static class SqlMapper { public static Task<IEnumerable<T>> QueryAsync<T>(this IDbConnection c, string sql, object? p = null) => null!; } }
namespace Microsoft.EntityFrameworkCore {
  public class DbSet<T> : IQueryable<T> { public Type ElementType => null!; public Expression Expression => null!; public IQueryProvider Provider => null!; public IEnumerator<T> GetEnumerator() => null!; System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() => null!; public ValueTask<T?> FindAsync(params object[] k) => default; public void Add(T t) { } }
  public class Tx : IAsyncDisposable { public Task CommitAsync() => null!; public ValueTask DisposeAsync() => default; } public class Strategy { public Task ExecuteAsync(Func<Task> f) => null!; }
  public class Facade { public Strategy CreateExecutionStrategy() => null!; public Task<Tx> BeginTransactionAsync() => null!; }
  public class DbContext { public Facade Database => null!; public Task<int> SaveChangesAsync(CancellationToken c = default) => null!; }
  public class Entry { public Task ReloadAsync() => null!; } public class DbUpdateConcurrencyException : Exception { public IReadOnlyList<Entry> Entries => null!; }
  public class Setters<T> { public Setters<T> SetProperty<P>(Expression<Func<T, P>> p, P v) => this; public Setters<T> SetProperty<P>(Expression<Func<T, P>> p, Expression<Func<T, P>> v) => this; }
  public static class X { public static Task<List<T>> ToListAsync<T>(this IQueryable<T> q, CancellationToken c = default) => null!; public static IQueryable<T> AsNoTracking<T>(this IQueryable<T> q) => q; public static IQueryable<T> AsSplitQuery<T>(this IQueryable<T> q) => q; public static IQueryable<T> Include<T, P>(this IQueryable<T> q, Expression<Func<T, P>> p) => q; public static Task<int> ExecuteUpdateAsync<T>(this IQueryable<T> q, Action<Setters<T>> s) => null!; public static IQueryable<T> FromSql<T>(this DbSet<T> q, FormattableString s) => q; } }
namespace Polly { public static class P { } }
namespace Microsoft.Extensions.Http.Resilience { public class R { public int MaxRetryAttempts { get; set; } public void DisableForUnsafeHttpMethods() { } } public class CB { public TimeSpan BreakDuration { get; set; } } public class O { public R Retry { get; } = new(); public CB CircuitBreaker { get; } = new(); } }
namespace Microsoft.Extensions.DependencyInjection { public static class H { public static void AddStandardResilienceHandler(this IHttpClientBuilder b, Action<Microsoft.Extensions.Http.Resilience.O>? o = null) { } } }
#if DB
public class User { public int Id { get; set; } public string Name { get; set; } } public class Customer { public string Name { get; set; } }
public class Order { public int Id { get; set; } public int CustomerId { get; set; } public decimal Total { get; set; } public bool Archived { get; set; } public Customer Customer { get; set; } public List<int> Items { get; set; } public List<int> Payments { get; set; } }
public class Product { public int Id { get; set; } public int Stock { get; set; } [Timestamp] public byte[] Version { get; set; } }
public class ShopDb : Microsoft.EntityFrameworkCore.DbContext { public Microsoft.EntityFrameworkCore.DbSet<User> Users => null!; public Microsoft.EntityFrameworkCore.DbSet<Order> Orders => null!; public Microsoft.EntityFrameworkCore.DbSet<Product> Products => null!; }
#endif
