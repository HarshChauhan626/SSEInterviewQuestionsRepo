// show
async Task<string> Report(CancellationToken ct)
{
    for (var month = 1; month <= 12; month++)
    {
        await Task.Delay(100, ct);    // a query
        Console.WriteLine($"month {month}");
    }
    return "ready";
}

using var cts = new CancellationTokenSource();
cts.CancelAfter(350);                 // the user leaves

try
{
    await Report(cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("stopped");
}
// end
