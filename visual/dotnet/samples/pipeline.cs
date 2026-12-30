// show
var app = WebApplication.CreateBuilder(args).Build();

app.Use(async (ctx, next) =>            // 1: timing
{
    Console.WriteLine("> timing");
    await next();
    Console.WriteLine($"< timing {ctx.Response.StatusCode}");
});

app.Use(async (ctx, next) =>            // 2: login
{
    Console.WriteLine("  > login");
    if (!ctx.Request.Headers.ContainsKey("X-User"))
    {
        ctx.Response.StatusCode = 401;  // no next()
        return;
    }
    await next();
    Console.WriteLine("  < login");
});

app.MapGet("/orders", () => "3 orders"); // 3: endpoint
// end
app.Logger.LogInformation("start");
app.Urls.Add("http://127.0.0.1:5071"); await app.StartAsync();
using var http = new HttpClient(new HttpClientHandler { UseProxy = false });
Console.WriteLine((int)(await http.GetAsync("http://127.0.0.1:5071/orders")).StatusCode);
http.DefaultRequestHeaders.Add("X-User", "meera");
Console.WriteLine(await http.GetStringAsync("http://127.0.0.1:5071/orders"));
