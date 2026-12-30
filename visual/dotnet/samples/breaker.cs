using Microsoft.Extensions.Http.Resilience; using Polly;
static class S { static void Go(WebApplicationBuilder b) {
// show
b.Services
    .AddHttpClient<PaymentClient>()
    .AddStandardResilienceHandler();
// limiter, 30 s in total, 3 retries,
// circuit breaker, 10 s for each try

b.Services
    .AddHttpClient<StockClient>()
    .AddStandardResilienceHandler(o =>
    {
        o.Retry.MaxRetryAttempts = 2;
        // never repeat a POST blindly
        o.Retry.DisableForUnsafeHttpMethods();
        o.CircuitBreaker.BreakDuration =
            TimeSpan.FromSeconds(10);
    });
// end
} } class PaymentClient(HttpClient h) { } class StockClient(HttpClient h) { }
