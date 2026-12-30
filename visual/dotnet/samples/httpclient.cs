// show
var b = WebApplication.CreateBuilder(args);

// Wrong: new HttpClient() for every request

b.Services.AddHttpClient<Weather>(c =>
{
    c.BaseAddress = new("https://api.example.com");
    c.Timeout = TimeSpan.FromSeconds(5);
});

class Weather(HttpClient http)     // from the factory
{
    public Task<string> Today(CancellationToken ct) =>
        http.GetStringAsync("/today", ct);
}
// end
