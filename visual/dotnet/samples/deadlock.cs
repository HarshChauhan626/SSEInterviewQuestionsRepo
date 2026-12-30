// show
// Desktop apps and old ASP.NET (not Core)
void Button_Click()
{
    // blocks the only UI thread ...
    var text = LoadAsync().Result;
}

async Task<string> LoadAsync()
{
    await Task.Delay(100);
    // ... which is needed to continue here
    return "done";
}

// Fix 1: async all the way up
async void Button_ClickAsync()
{
    var text = await LoadAsync();
}

// Fix 2, in libraries: any thread may continue
async Task<string> LoadLibraryAsync()
{
    await Task.Delay(100).ConfigureAwait(false);
    return "done";
}
// end
// proof with a context that has one single thread
bool Try(Func<Task<string>> f)
{
    var ok = false;
    var t = new Thread(() =>
    {
        SynchronizationContext.SetSynchronizationContext(new OneThread());
        ok = f().Wait(1000);
    });
    t.Start(); t.Join();
    return ok;
}
Console.WriteLine($"with context finished: {Try(LoadAsync)}");
Console.WriteLine($"ConfigureAwait(false) finished: {Try(LoadLibraryAsync)}");
_ = (Action)Button_Click; _ = (Action)Button_ClickAsync;
class OneThread : SynchronizationContext { public override void Post(SendOrPostCallback d, object? s) { /* queued for the blocked thread */ } }
