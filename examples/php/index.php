<?php
// A normal PHP page that shows the map. Copy src/icons.js and src/warehouse-map.js next to this file (or use the package server's URL).
$api  = getenv('WAREHOUSE_API') ?: 'http://127.0.0.1:5173';   // the package server (or your own backend, see layout.php)
$code = htmlspecialchars($_GET['warehouse'] ?? 'W1', ENT_QUOTES);
?>
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Warehouse</title><style>html,body,#map{height:100%;margin:0}</style></head>
<body>
  <div id="map"></div>
  <script src="<?= htmlspecialchars($api, ENT_QUOTES) ?>/src/icons.js"></script>
  <script src="<?= htmlspecialchars($api, ENT_QUOTES) ?>/src/warehouse-map.js"></script>
  <script>
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: <?= json_encode($api) ?>,
      warehouse: <?= json_encode($code) ?>,
      theme: 'auto',
      routeLine: true,        // click a forklift / employee / robot: its route line and next pick
      drive: 'forklift'       // drive mode only for forklifts
    });
  </script>
</body>
</html>
