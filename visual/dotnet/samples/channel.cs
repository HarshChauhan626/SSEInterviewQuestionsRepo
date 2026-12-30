// show
using System.Threading.Channels;

var mails = Channel.CreateBounded<int>(3);

async Task Produce()
{
    for (var i = 1; i <= 8; i++)
    {
        await mails.Writer.WriteAsync(i);  // waits if full
        Console.WriteLine($"queued {i}");
    }
    mails.Writer.Complete();
}

async Task Consume()
{
    await foreach (var m in mails.Reader.ReadAllAsync())
    {
        await Task.Delay(50);              // send it
        Console.WriteLine($"  sent {m}");
    }
}

await Task.WhenAll(Produce(), Consume());
// end
