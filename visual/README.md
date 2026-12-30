# Sources of guides that are not system design questions

`dotnet/`: `content.mjs` (text), `scenes*.js` (animations and diagrams), `samples/` (the C# code that the page shows), `check/stubs.cs` (just enough of SqlClient, Dapper and EF Core to compile the database samples without NuGet).

```
node hld/kit/build.mjs visual/dotnet             # writes visual/dotnet/dist/index.html
python3 hld/scripts/qa.py visual/dotnet/dist/index.html
python3 hld/to_site.py dotnet                    # writes visual-dotnet.html and assets/visual/dotnet.js
node scripts/build-catalog.mjs && node scripts/stamp-assets.mjs && node scripts/check-site.mjs
```

The other samples run with .NET 10: `dotnet run visual/dotnet/samples/await.cs`.
