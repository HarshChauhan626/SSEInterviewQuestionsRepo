// show
var b = WebApplication.CreateBuilder(args);
b.Services.AddScoped<Cart>();            // per request
b.Services.AddSingleton<Prices>();       // for ever

// The check is on by default in Development
b.Host.UseDefaultServiceProvider(o =>
{
    o.ValidateScopes = true;
    o.ValidateOnBuild = true;
});

try { b.Build(); }
catch (Exception e) { Console.WriteLine(e.Message); }

class Cart { }

class Prices(Cart cart) { }              // the bug

class PricesFixed(IServiceScopeFactory scopes)
{
    public void Refresh()
    {
        using var scope = scopes.CreateScope();
        var cart = scope.ServiceProvider
            .GetRequiredService<Cart>(); // a fresh one
    }
}
// end
