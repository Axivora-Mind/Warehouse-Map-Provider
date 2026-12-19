using System.Net.Http.Json;

/// <summary>Option A: sends live positions to the package server once a second (POST /api/live).</summary>
public class WarehousePusher(IHttpClientFactory http, IConfiguration cfg, ILogger<WarehousePusher> log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        var client = http.CreateClient("warehouse");
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(1));
        var step = 0;
        while (await timer.WaitForNextTickAsync(ct))
        {
            try
            {
                var vehicles = new[] { new { id = "FL-77", type = "forklift", x = 40.0 + step++ % 20, y = 18.5, status = "to-pick", label = 12 } };   // your code: read real positions
                var res = await client.PostAsJsonAsync("/api/live", new { warehouse = cfg["Warehouse:Code"] ?? "W1", vehicles }, ct);
                res.EnsureSuccessStatusCode();
            }
            catch (Exception e) when (e is not OperationCanceledException) { log.LogWarning(e, "push failed"); }
        }
    }
}
