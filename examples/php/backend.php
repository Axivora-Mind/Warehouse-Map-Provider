<?php
// Option B with plain PHP: ONE file gives the map its three endpoints.
//   php -S 127.0.0.1:3300 backend.php         then open the map with  ?server=http://127.0.0.1:3300
// Replace layout / fill / snapshot with your database calls.
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, X-Api-Key');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

$data = __DIR__ . '/../../data/';
$load = fn(string $f) => json_decode(file_get_contents($data . $f), true);
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$code = $_GET['warehouse'] ?? 'W1';

function fillFor(string $code, callable $load): array {
    $bays = [];
    $rackType = [];
    foreach ($load('warehouses.json') as $w) {
        if ($w['code'] !== $code) { continue; }
        foreach ($w['racks'] as $r) { $rackType[$r['id']] = $r['type']; }
    }
    $cap = [];
    $rows = array_filter($load('locations.json'), fn($l) => $l['warehouse'] === $code);
    foreach ($rows as $l) { $cap[$rackType[$l['rack']]] = $l['capacity']; }
    foreach ($load('warehouses.json') as $w) {
        if ($w['code'] !== $code) { continue; }
        foreach ($w['racks'] as $r) {
            $c = $cap[$r['type']] ?? 50;
            for ($b = 1; $b <= $r['bays']; $b++) {
                $bays[sprintf('%s-%s-BY%03d', $code, $r['id'], $b)] = ['q' => 0, 'cap' => $c * 8, 'used' => 0, 'sold' => 0, 'ret' => 0, 'adj' => 0,
                    'bins' => array_fill(0, 8, [0, $c, 0, 0, 0, 0]), 'items' => []];
            }
        }
    }
    foreach ($rows as $l) {
        $k = sprintf('%s-%s-BY%03d', $code, $l['rack'], $l['bay']);
        $bays[$k]['bins'][($l['shelf'] - 1) * 2 + ($l['bin'] - 1)] = [$l['qty'], $l['capacity'], $l['sold'], $l['returned'], 0, 1];
        $bays[$k]['q'] += $l['qty']; $bays[$k]['sold'] += $l['sold']; $bays[$k]['ret'] += $l['returned']; $bays[$k]['adj'] += $l['adjusted'];
        if ($l['qty'] > 0) { $bays[$k]['used']++; }
    }
    return $bays;
}

function snapshot(string $code): array {
    $t = microtime(true);
    $vehicles = [];
    for ($i = 0; $i < 3; $i++) {
        $a = $t / 8 + $i * 2.1;
        $vehicles[] = ['id' => 'FL-' . ($i + 1), 'code' => 'FL-0' . ($i + 1), 'name' => 'Forklift 0' . ($i + 1), 'type' => 'forklift', 'status' => 'to-pick',
            'x' => round(30 + 10 * cos($a), 2), 'y' => round(20 + 10 * sin($a), 2), 'label' => (string)($i + 3)];
    }
    return ['ts' => (int)($t * 1000), 'warehouse' => $code, 'fillVer' => 1, 'traffic' => ['country' => 'LK', 'leftHand' => 1],
        'vehicles' => $vehicles, 'workers' => [], 'carts' => [], 'gates' => [], 'picks' => [], 'alerts' => [], 'stats' => ['employees' => 0]];
}

if ($path === '/api/layout') {
    header('Content-Type: application/json');
    echo json_encode(['warehouses' => $load('warehouses.json'), 'rackTypes' => $load('rack-types.json'), 'items' => $load('items.json')]);
} elseif ($path === '/api/fill') {
    header('Content-Type: application/json');
    echo json_encode(['version' => 1, 'bays' => fillFor($code, $load)]);
} elseif ($path === '/api/stream') {
    header('Content-Type: text/event-stream'); header('Cache-Control: no-cache'); header('X-Accel-Buffering: no');
    while (!connection_aborted()) { echo 'data: ' . json_encode(snapshot($code)) . "\n\n"; @ob_flush(); flush(); sleep(1); }
} else {
    http_response_code(404); echo 'not found';
}
