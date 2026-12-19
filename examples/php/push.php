<?php
// Push live positions to the package server once a second:  php push.php
$api = getenv('WAREHOUSE_API') ?: 'http://127.0.0.1:5173';
$key = getenv('API_KEY') ?: '';

function readFromYourSystem(int $step): array {
    // your code: ask the database / PLC / RTLS. x and y are metres from the top-left corner.
    return [['id' => 'FL-77', 'type' => 'forklift', 'x' => 40 + $step % 20, 'y' => 18.5, 'status' => 'to-pick', 'label' => 12]];
}

for ($step = 0; ; $step++) {
    $ch = curl_init($api . '/api/live');
    $headers = ['Content-Type: application/json'];
    if ($key !== '') { $headers[] = 'X-Api-Key: ' . $key; }
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_HTTPHEADER => $headers, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 3,
        CURLOPT_POSTFIELDS => json_encode(['warehouse' => 'W1', 'vehicles' => readFromYourSystem($step)]),
    ]);
    $out = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($out === false || $code !== 200) { fwrite(STDERR, "push failed ($code)\n"); }
    curl_close($ch);
    sleep(1);
}
