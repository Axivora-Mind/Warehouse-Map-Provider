// Option B with C#: your own backend gives the map its three endpoints (/api/layout, /api/fill, /api/stream).
//   dotnet run --urls http://127.0.0.1:3100        (inside this folder)
//   map:  WarehouseMap.mount(el, { baseUrl: 'http://127.0.0.1:3100' })
// Option A: set  Warehouse__PushTo=http://127.0.0.1:5173  to push live data to the package server instead.
// Replace Load / BuildFill / BuildSnapshot with your database or WMS calls.
using System.Text.Json;
using System.Text.Json.Nodes;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));
if (builder.Configuration["Warehouse:PushTo"] is { Length: > 0 } pushTo)
{
    builder.Services.AddHttpClient("warehouse", c => c.BaseAddress = new Uri(pushTo));
    builder.Services.AddHostedService<WarehousePusher>();
}
var app = builder.Build();
app.UseCors();

var web = new JsonSerializerOptions(JsonSerializerDefaults.Web);
var dataDir = builder.Configuration["Warehouse:DataDir"] ?? Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), "..", "..", "data"));
JsonNode Load(string file) => JsonNode.Parse(File.ReadAllText(Path.Combine(dataDir, file)))!;

var warehouses = Load("warehouses.json").AsArray();
var rackTypes = Load("rack-types.json");
var items = Load("items.json");
var locations = Load("locations.json").AsArray();

var rackTypeOf = new Dictionary<string, string>();
foreach (var w in warehouses) foreach (var r in w!["racks"]!.AsArray()) rackTypeOf[$"{w["code"]}-{r!["id"]}"] = (string)r["type"]!;
var binCapacity = new Dictionary<string, int>();
foreach (var l in locations) binCapacity[rackTypeOf[$"{l!["warehouse"]}-{l["rack"]}"]] = (int)l["capacity"]!;

// { "W1-R01-BY001": { q, cap, used, sold, ret, adj, bins: [[qty, cap, sold, ret, 0, hasItem] x 8], items } }
Dictionary<string, object> BuildFill(string code)
{
    var bays = new Dictionary<string, (int[][] bins, int[] sum, Dictionary<string, int> items, int cap)>();
    foreach (var w in warehouses.Where(w => (string)w!["code"]! == code))
        foreach (var r in w!["racks"]!.AsArray())
        {
            var cap = binCapacity.GetValueOrDefault((string)r!["type"]!, 50);
            for (var b = 1; b <= (int)r["bays"]!; b++)
                bays[$"{code}-{r["id"]}-BY{b:000}"] = (Enumerable.Range(0, 8).Select(_ => new[] { 0, cap, 0, 0, 0, 0 }).ToArray(), new int[5], new(), cap);
        }
    foreach (var l in locations.Where(l => (string)l!["warehouse"]! == code))
    {
        var bay = bays[$"{code}-{l!["rack"]}-BY{(int)l["bay"]!:000}"];
        bay.bins[((int)l["shelf"]! - 1) * 2 + (int)l["bin"]! - 1] = new[] { (int)l["qty"]!, (int)l["capacity"]!, (int)l["sold"]!, (int)l["returned"]!, 0, 1 };
        bay.sum[0] += (int)l["qty"]!; bay.sum[1] += (int)l["sold"]!; bay.sum[2] += (int)l["returned"]!; bay.sum[3] += (int)l["adjusted"]!;
        if ((int)l["qty"]! > 0) { bay.sum[4]++; var sku = (string)l["sku"]!; bay.items[sku] = bay.items.GetValueOrDefault(sku) + (int)l["qty"]!; }
    }
    return bays.ToDictionary(k => k.Key, k => (object)new
    {
        q = k.Value.sum[0], cap = k.Value.cap * 8, used = k.Value.sum[4], sold = k.Value.sum[1], ret = k.Value.sum[2], adj = k.Value.sum[3],
        bins = k.Value.bins, items = k.Value.items.OrderByDescending(i => i.Value).Take(4).Select(i => new object[] { i.Key, i.Value }).ToArray()
    });
}

object BuildSnapshot(string code)
{
    var w = warehouses.First(w => (string)w!["code"]! == code)!;
    double cx = (double)w["size"]!["w"]! / 2, cy = (double)w["size"]!["h"]! / 2, rad = Math.Min((double)w["size"]!["w"]!, (double)w["size"]!["h"]!) / 4;
    var t = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() / 1000.0;
    var vehicles = Enumerable.Range(0, 3).Select(i => new
    {
        id = $"FL-{i + 1}", code = $"FL-{i + 1:00}", name = $"Forklift {i + 1:00}", type = "forklift", status = "to-pick", label = (i + 3).ToString(),
        x = Math.Round(cx + rad * Math.Cos(t / 8 + i * 2.1), 2), y = Math.Round(cy + rad * Math.Sin(t / 8 + i * 2.1), 2)
    }).ToArray();
    return new
    {
        ts = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(), warehouse = code, fillVer = 1, traffic = new { country = "LK", leftHand = 1 },
        vehicles, workers = Array.Empty<object>(), carts = Array.Empty<object>(), gates = Array.Empty<object>(),
        picks = Array.Empty<object>(), alerts = Array.Empty<object>(), stats = new { employees = 0 }
    };
}

app.MapGet("/api/layout", () => Results.Json(new { warehouses, rackTypes, items }, web));
app.MapGet("/api/fill", (string warehouse) => Results.Json(new { version = 1, bays = BuildFill(warehouse) }, web));
app.MapGet("/api/stream", async (HttpContext ctx, string warehouse, CancellationToken ct) =>
{
    ctx.Response.Headers.ContentType = "text/event-stream";
    ctx.Response.Headers.CacheControl = "no-cache";
    while (!ct.IsCancellationRequested)
    {
        await ctx.Response.WriteAsync($"data: {JsonSerializer.Serialize(BuildSnapshot(warehouse), web)}\n\n", ct);
        await ctx.Response.Body.FlushAsync(ct);
        await Task.Delay(1000, ct);
    }
});

app.Run();
