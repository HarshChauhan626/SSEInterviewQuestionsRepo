// show
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

var key = RandomNumberGenerator.GetBytes(32);

string B64(byte[] b) => Convert.ToBase64String(b)
    .TrimEnd('=').Replace('+', '-').Replace('/', '_');
string Part(object o) =>
    B64(JsonSerializer.SerializeToUtf8Bytes(o));
string Sign(string text) =>
    B64(HMACSHA256.HashData(key, Encoding.UTF8.GetBytes(text)));

var body = Part(new { alg = "HS256", typ = "JWT" })
    + "." + Part(new { sub = "42", role = "user" });
var token = body + "." + Sign(body);

bool Valid(string t)
{
    var cut = t.LastIndexOf('.');
    return Sign(t[..cut]) == t[(cut + 1)..];
}

Console.WriteLine(Valid(token));               // True

// somebody writes "admin" into the token
var fake = body.Split('.')[0] + "."
    + Part(new { sub = "42", role = "admin" })
    + "." + Sign(body);
Console.WriteLine(Valid(fake));                // False
// end
