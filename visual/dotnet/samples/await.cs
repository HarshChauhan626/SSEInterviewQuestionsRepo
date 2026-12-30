// show
async Task<string> GetOrder()
{
    Say("1 before await");
    var row = await LoadRow();
    Say("3 after await");
    return row.ToUpper();
}

async Task<string> LoadRow()
{
    await Task.Delay(100);       // the database works
    return "tea";
}

var order = GetOrder();          // runs up to the await
Say("2 caller goes on");
Console.WriteLine(await order);
// end
void Say(string s) => Console.WriteLine($"{s} (thread {Environment.CurrentManagedThreadId})");
