// show
var b = WebApplication.CreateBuilder(args);
b.Services.AddSingleton<One>();      // one for the app
b.Services.AddScoped<PerRequest>();  // one per request
b.Services.AddTransient<Always>();   // a new one each time
var app = b.Build();

app.MapGet("/", (
    One a1, One a2,
    PerRequest b1, PerRequest b2,
    Always c1, Always c2) =>
    $"{a1.Id}{a2.Id} {b1.Id}{b2.Id} {c1.Id}{c2.Id}");
app.Run("http://127.0.0.1:5072");

class Numbered { static int n; public int Id = ++n; }
class One : Numbered { }
class PerRequest : Numbered { }
class Always : Numbered { }
// end
