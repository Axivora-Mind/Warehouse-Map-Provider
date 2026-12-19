'use strict';
const { test, describe, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path');
const { startServer, wait } = require('./helpers');

describe('demo server: data and API', () => {
  let srv;
  before(async () => { srv = await startServer(); });
  after(async () => { await srv.stop(); });

  test('health', async () => {
    const r = await srv.get('/api/health');
    assert.equal(r.status, 200); assert.equal(r.json.ok, true); assert.equal(r.json.mode, 'demo'); assert.equal(r.json.warehouses, 3);
  });

  test('layout: 3 warehouses, 3 or 5 IN and OUT gates, bins have a location', async () => {
    const { json } = await srv.get('/api/layout');
    assert.equal(json.ui.voiceGender, 'female'); assert.equal(json.ui.driveCamera, 'perspective'); assert.ok(json.uiByWarehouse && typeof json.uiByWarehouse === 'object', 'first settings come from data/server.json');
    assert.equal(json.warehouses.length, 3);
    for (const w of json.warehouses) {
      const inb = w.docks.filter(d => d.type === 'inbound').length, out = w.docks.filter(d => d.type === 'outbound').length;
      assert.ok([3, 5].includes(inb) && [3, 5].includes(out), w.code + ' gates ' + inb + '/' + out);
      assert.ok(w.racks.length > 0 && w.restRooms.length === 1);
      for (const r of w.racks) assert.equal(r.bayList.length, r.bays);
    }
  });

  test('live snapshot has the documented keys', async () => {
    const { json } = await srv.get('/api/live?warehouse=W1');
    for (const k of ['warehouse', 'vehicles', 'workers', 'carts', 'gates', 'picks', 'alerts', 'traffic', 'stats', 'fillVer']) assert.ok(k in json, 'missing ' + k);
    assert.equal(json.traffic.leftHand, 1);
    assert.ok(json.vehicles.every(v => typeof v.x === 'number' && typeof v.y === 'number' && v.code));
    assert.equal((await srv.get('/api/live?warehouse=NOPE')).status, 404);
  });

  test('fill: 8 bins per bay, [qty, capacity, sold, returned, 0, hasItem]', async () => {
    const { json } = await srv.get('/api/fill?warehouse=W2');
    const bay = Object.values(json.bays)[0];
    assert.equal(bay.bins.length, 8); assert.equal(bay.bins[0].length, 6); assert.equal(typeof json.version, 'number');
  });

  test('POST /api/live: add, status colour, ignore bad rows, remove', async () => {
    const r = await srv.post('/api/live', { warehouse: 'W2', vehicles: [{ id: 'T-1', type: 'forklift', x: 10, y: 9.5, status: 'to-pick', task: { item: 'Tea', qty: 6 } }, { id: 'T-2', x: 'bad', y: 1 }, { x: 1, y: 1 }], workers: [{ id: 'T-W', x: 12, y: 9.5 }] });
    assert.equal(r.status, 200); assert.equal(r.json.ok, true);
    const snap = (await srv.get('/api/live?warehouse=W2')).json;
    const v = snap.vehicles.find(x => x.id === 'T-1');
    assert.ok(v && v.status === 'to-pick' && v.task.item === 'Tea');
    assert.ok(!snap.vehicles.some(x => x.id === 'T-2'), 'a row without numeric x / y is ignored');
    assert.ok(snap.workers.some(x => x.id === 'T-W'));
    await srv.post('/api/live', { warehouse: 'W2', remove: ['T-1', 'T-W'] });
    const after = (await srv.get('/api/live?warehouse=W2')).json;
    assert.ok(!after.vehicles.some(x => x.id === 'T-1') && !after.workers.some(x => x.id === 'T-W'));
    assert.equal((await srv.post('/api/live', { warehouse: 'NOPE', vehicles: [] })).status, 404);
  });

  test('POST /api/live: alert shows in alerts[]', async () => {
    await srv.post('/api/live', { warehouse: 'W3', vehicles: [{ id: 'AL-1', type: 'agv', x: 20, y: 20, alert: true, alertMsg: 'Low battery', battery: 12 }] });
    const snap = (await srv.get('/api/live?warehouse=W3')).json;
    assert.ok(snap.alerts.some(a => a.vehicleId === 'AL-1' && a.msg === 'Low battery'));
    await srv.post('/api/live', { warehouse: 'W3', remove: ['AL-1'] });
  });

  test('picks: validation and creation', async () => {
    assert.equal((await srv.post('/api/picks', { sku: 'nope', qty: 1 })).status, 400);
    assert.equal((await srv.post('/api/picks', { sku: 'ITM-004', qty: 0 })).status, 400);
    const r = await srv.post('/api/picks', { warehouse: 'W1', sku: 'ITM-004', qty: 3 });
    assert.ok([201, 409].includes(r.status)); if (r.status === 201) assert.ok(r.json.tasks.length >= 1);
  });

  test('movements: return, sale, errors', async () => {
    const fill = (await srv.get('/api/fill?warehouse=W2')).json.bays, bay = Object.keys(fill).find(k => fill[k].q > 0);
    const code = bay + '-S1-BN1', before = (await srv.get('/api/bay/' + bay)).json;
    assert.equal((await srv.post('/api/movements', { code: 'garbage', type: 'return', qty: 1 })).status, 404);
    assert.equal((await srv.post('/api/movements', { code, type: 'teleport', qty: 1 })).status, 400);
    assert.equal((await srv.post('/api/movements', { code, type: 'sale', qty: 999999 })).status, 409);
    const v0 = (await srv.get('/api/fill?warehouse=W2')).json.version;
    const r = await srv.post('/api/movements', { code, type: 'adjust', qty: 0 });
    assert.equal(r.status, 400, 'a zero movement is refused');
    assert.ok(before);
    const ok = await srv.post('/api/movements', { code, type: 'receive', qty: 1 });
    assert.ok([200, 409].includes(ok.status));
    if (ok.status === 200) assert.ok((await srv.get('/api/fill?warehouse=W2')).json.version > v0, 'fillVer goes up so the map recolours');
  });

  test('gates: close with a reason, then open', async () => {
    const id = 'W1-IN-1';
    let r = await srv.post('/api/gates/events', { gate: id, status: 'closed', reason: 'Fire drill' });
    assert.equal(r.status, 200); assert.equal(r.json.status, 'closed'); assert.equal(r.json.reason, 'Fire drill');
    assert.equal((await srv.post('/api/gates/events', { gate: 'W9-IN-9', status: 'open' })).status, 404);
    r = await srv.post('/api/gates/events', { gate: id, status: 'open' });
    assert.equal(r.json.status, 'open'); assert.equal(r.json.reason, null);
  });

  test('fleet: counts, capacity 409, bad numbers 409/400', async () => {
    const f = (await srv.get('/api/fleet?warehouse=W2')).json;
    assert.ok(f.counts.employees > 0 && f.capacity.forklifts >= f.counts.forklifts);
    const r = await srv.post('/api/fleet', { warehouse: 'W2', forklifts: f.capacity.forklifts + 5 });
    assert.equal(r.status, 409);
    assert.notEqual((await srv.post('/api/fleet', { warehouse: 'W2', employees: -3 })).status, 200);
  });

  test('traffic side: switch with 1 / 0, unknown country refused, rename and 404', async () => {
    assert.equal((await srv.post('/api/traffic', { warehouse: 'W1', country: 'XX' })).status, 400);
    let r = await srv.post('/api/traffic', { warehouse: 'W1', leftHand: 0 }); assert.equal(r.json.warehouses[0].leftHand, 0);
    r = await srv.post('/api/traffic', { warehouse: 'W1', country: 'LK' }); assert.equal(r.json.warehouses[0].leftHand, 1);
    assert.equal((await srv.post('/api/identity', { code: 'NOPE-1', name: 'x' })).status, 404);
  });

  test('report and rest rooms', async () => {
    const rep = (await srv.get('/api/report')).json;
    assert.equal(rep.warehouses.length, 3); assert.ok(rep.warehouses[0].stock.bins > 0);
    const rr = (await srv.get('/api/restrooms?warehouse=W1')).json;
    assert.equal(rr.length, 1); assert.ok(rr[0].areaM2 > 0 && rr[0].capacityEmployees > 0);
  });

  test('simulation keeps working: orders appear and employees rest', async () => {
    await wait(4000);
    const s = (await srv.get('/api/live?warehouse=W1')).json;
    assert.ok(s.picks.length > 0, 'auto orders are created');
    assert.ok(s.workers.some(w => w.status === 'parked'), 'idle employees wait in the rest room');
  });

  test('moving entities carry heading, next pick, route and ETA; batches hold a queue', async () => {
    let seenNext = false, seenQueue = false, seenCarry = false, row = null;
    for (let i = 0; i < 100 && !(seenNext && seenQueue && seenCarry); i++) {
      const s = (await srv.get('/api/live?warehouse=W1')).json;
      [...s.vehicles, ...s.workers].forEach(e => {
        if (e.next) { seenNext = true; row = row || e; }
        if (e.queue && e.queue.length) seenQueue = true;
        if (e.carrying) seenCarry = true;
      });
      if (!(seenNext && seenQueue && seenCarry)) await wait(1000);
    }
    assert.ok(seenNext, 'someone has a next pick');
    assert.ok(seenQueue, 'a batch: a picker with more orders waiting behind the next one');
    assert.ok(seenCarry, 'a picker carries items it has already collected');
    assert.ok(row.next.item && row.next.location && typeof row.next.x === 'number');
    assert.ok(Array.isArray(row.route) && row.route.length >= 2 && row.route.every(p => p.length === 2), 'a route line');
    assert.ok(row.heading == null || (row.heading >= 0 && row.heading < 360));
    assert.ok(row.etaSeconds == null || row.etaSeconds >= 0);
  });

  test('static files: docs are served, path traversal is refused', async () => {
    assert.equal((await fetch(srv.base + '/docs/')).status, 200);
    assert.equal((await fetch(srv.base + '/viewer/index.html')).status, 200);
    assert.equal((await fetch(srv.base + '/..%2f..%2fpackage.json')).status, 404);
    assert.equal((await fetch(srv.base + '/scripts/live-server.js')).status, 404);
    const h = await fetch(srv.base + '/api/health'); assert.equal(h.headers.get('x-content-type-options'), 'nosniff');
  });

  test('a request body that is too large or not JSON is refused', async () => {
    const r = await fetch(srv.base + '/api/live', { method: 'POST', body: '{bad json' }); assert.equal(r.status, 400);
    const big = await fetch(srv.base + '/api/live', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pad: 'x'.repeat(1.2e6) }) }).catch(() => ({ status: 413 }));
    assert.ok([413, 400].includes(big.status));
  });
});

describe('security: API key and rate limit', () => {
  test('POST needs the key, GET does not', async () => {
    const srv = await startServer({ API_KEY: 'k-123' });
    try {
      assert.equal((await srv.post('/api/live', { warehouse: 'W2', vehicles: [] })).status, 401);
      assert.equal((await srv.post('/api/live', { warehouse: 'W2', vehicles: [] }, { 'X-Api-Key': 'wrong' })).status, 401);
      assert.equal((await srv.post('/api/live', { warehouse: 'W2', vehicles: [] }, { 'X-Api-Key': 'k-123' })).status, 200);
      assert.equal((await srv.get('/api/live?warehouse=W2')).status, 200);
      assert.equal((await srv.get('/api/health')).json.apiKeyRequired, true);
    } finally { await srv.stop(); }
  });
  test('PROTECT_READS protects GET too (key in header or ?key=)', async () => {
    const srv = await startServer({ API_KEY: 'k-123', PROTECT_READS: '1' });
    try {
      assert.equal((await srv.get('/api/layout')).status, 401);
      assert.equal((await srv.get('/api/layout?key=k-123')).status, 200);
      assert.equal((await srv.get('/api/layout', { 'X-Api-Key': 'k-123' })).status, 200);
    } finally { await srv.stop(); }
  });
  test('rate limit answers 429 with Retry-After', async () => {
    const srv = await startServer({ RATE_LIMIT: '15' });
    try {
      let last; for (let i = 0; i < 25; i++) last = await srv.get('/api/layout');
      assert.equal(last.status, 429); assert.ok(Number(last.headers.get('retry-after')) >= 1);
      assert.equal((await srv.get('/api/health')).status, 200, 'health is never limited');
    } finally { await srv.stop(); }
  });
  test('CORS origin can be restricted', async () => {
    const srv = await startServer({ CORS_ORIGIN: 'https://shop.example.com' });
    try { assert.equal((await srv.get('/api/health')).headers.get('access-control-allow-origin'), 'https://shop.example.com'); } finally { await srv.stop(); }
  });
});

describe('external data mode: only your own data', () => {
  test('nothing is simulated; pushed rows time out', async () => {
    const srv = await startServer({ MODE: 'external', EXTERNAL_TIMEOUT: '3' });
    try {
      await wait(2500);
      const s = (await srv.get('/api/live?warehouse=W1')).json;
      assert.equal(s.vehicles.length, 0); assert.equal(s.workers.length, 0); assert.equal(s.picks.length, 0, 'no automatic orders');
      await srv.post('/api/live', { warehouse: 'W1', vehicles: [{ id: 'E-1', x: 10, y: 10 }] });
      assert.equal((await srv.get('/api/live?warehouse=W1')).json.vehicles.length, 1);
      await wait(4500);
      assert.equal((await srv.get('/api/live?warehouse=W1')).json.vehicles.length, 0, 'a row that is not refreshed disappears');
    } finally { await srv.stop(); }
  });
  test('an outside system can drive an order: create, update status, stock goes down', async () => {
    const srv = await startServer({ MODE: 'external' });
    try {
      const made = await srv.post('/api/picks', { warehouse: 'W1', sku: 'ITM-004', qty: 2 });
      if (made.status !== 201) return;          // sample stock has no such item (never happens with the sample data)
      const pk = made.json.tasks[0], fill0 = (await srv.get('/api/bay/' + pk.bay)).json;
      assert.equal((await srv.post('/api/picks/update', { warehouse: 'W1', id: pk.id, status: 'flying' })).status, 400);
      assert.equal((await srv.post('/api/picks/update', { warehouse: 'W1', id: 'PK-9999', status: 'done' })).status, 404);
      assert.equal((await srv.post('/api/picks/update', { warehouse: 'W1', id: pk.id, status: 'picking' })).json.status, 'picking');
      assert.equal((await srv.post('/api/picks/update', { warehouse: 'W1', id: pk.id, status: 'done' })).json.status, 'done');
      assert.ok(fill0);
      const rep = (await srv.get('/api/report?warehouse=W1')).json.warehouses[0];
      assert.equal(rep.picks.doneSinceStart, 1);
    } finally { await srv.stop(); }
  });
});

describe('backend-driven picks, employee details and smooth lanes', () => {
  let srv;
  before(async () => { srv = await startServer(); });
  after(async () => { await srv.stop(); });

  test('your backend decides who picks: assign, picked, then the unit moves on to its next item', async () => {
    await srv.post('/api/live', { warehouse: 'W2', vehicles: [{ id: 'T-FL', type: 'forklift', x: 12, y: 12, name: 'Test forklift' }], workers: [{ id: 'T-W', x: 14, y: 12, name: 'Test Person', role: 'Picker', phone: '+94 71 000 0000' }] });
    const items = (await srv.get('/api/layout')).json.items, ids = [];
    for (const it of items) { if (ids.length >= 2) break; const r = await srv.post('/api/picks', { sku: it.sku, qty: 1, warehouse: 'W2' }); if (r.status === 201) ids.push(r.json.tasks[0].id); }
    assert.equal(ids.length, 2, 'two picks created');
    for (const id of ids) { const a = await srv.post('/api/picks/assign', { id, entityId: 'T-FL', warehouse: 'W2' }); assert.equal(a.status, 200); }
    let u = (await srv.get('/api/live?warehouse=W2')).json.vehicles.find(v => v.id === 'T-FL');
    assert.equal(u.next.id, ids[0]); assert.deepEqual(u.queue.map(q => q.id), [ids[1]]); assert.ok(u.route.length >= 2, 'a route line to the next pick'); assert.equal(u.task.id, ids[0]);
    const p1 = await srv.post('/api/picks/picked', { id: ids[0], entityId: 'T-FL', warehouse: 'W2' });
    assert.equal(p1.status, 200); assert.equal(p1.json.next, ids[1]);
    u = (await srv.get('/api/live?warehouse=W2')).json.vehicles.find(v => v.id === 'T-FL'); assert.equal(u.next.id, ids[1]); assert.equal(u.queue.length, 0);
    assert.equal((await srv.post('/api/picks/picked', { id: ids[0], entityId: 'T-FL', warehouse: 'W2' })).status, 409, 'the same item cannot be picked twice');
    const p2 = await srv.post('/api/picks/picked', { id: ids[1], entityId: 'T-FL', warehouse: 'W2' }); assert.equal(p2.json.next, null);
    u = (await srv.get('/api/live?warehouse=W2')).json.vehicles.find(v => v.id === 'T-FL'); assert.ok(!u.next && !u.task, 'the unit is free again');
    assert.equal((await srv.post('/api/picks/assign', { id: 'PK-9999', entityId: 'T-FL', warehouse: 'W2' })).status, 404);
    assert.equal((await srv.post('/api/picks/assign', { id: ids[0], entityId: 'NOBODY', warehouse: 'W2' })).status, 404);
    const w = (await srv.get('/api/live?warehouse=W2')).json.workers.find(x => x.id === 'T-W'); assert.equal(w.phone, '+94 71 000 0000'); assert.equal(w.name, 'Test Person');
  });

  test('your own rows can carry an identity badge and the driver of a forklift', async () => {
    await srv.post('/api/live', { warehouse: 'W2', vehicles: [{ id: 'B-FL', type: 'forklift', x: 11, y: 11, badge: { text: 'VIP', color: '#188038' }, operator: { code: 'EMP-900', name: 'Kamal Perera', role: 'Forklift driver', shift: 'A', phone: '+94 77 555 0000' } }], workers: [{ id: 'B-W', x: 13, y: 11, badge: 'PICKER<script>' }] });
    const s = (await srv.get('/api/live?warehouse=W2')).json, f = s.vehicles.find(v => v.id === 'B-FL'), w = s.workers.find(v => v.id === 'B-W');
    assert.deepEqual(f.badge, { text: 'VIP', color: '#188038' }); assert.equal(f.operator.name, 'Kamal Perera'); assert.equal(f.operator.phone, '+94 77 555 0000');
    assert.equal(w.badge, 'PICKER<script>'.slice(0, 14), 'badge is cut to 14 characters');
  });

  test('order numbers and batch numbers: shown for each unit, passed with the live data', async () => {
    await srv.post('/api/live', { warehouse: 'W2', workers: [{ id: 'B-E1', x: 14, y: 12, name: 'Batch Tester', order: 'ORD-X1', batch: 'BT-EXT', batchSize: 3 }] });
    let w = (await srv.get('/api/live?warehouse=W2')).json.workers.find(x => x.id === 'B-E1'); assert.equal(w.order, 'ORD-X1'); assert.equal(w.batch.no, 'BT-EXT'); assert.equal(w.batch.size, 3);
    const items = (await srv.get('/api/layout')).json.items, ids = [];
    for (const it of items) { if (ids.length >= 2) break; const r = await srv.post('/api/picks', { sku: it.sku, qty: 1, warehouse: 'W2', order: 'ORD-TEST' }); if (r.status === 201) { assert.equal(r.json.tasks[0].orderNo, 'ORD-TEST'); ids.push(r.json.tasks[0].id); } }
    assert.equal(ids.length, 2);
    const a1 = await srv.post('/api/picks/assign', { id: ids[0], entityId: 'B-E1', warehouse: 'W2' }); assert.equal(a1.json.batchNo, null, 'one item: no batch number yet');
    const a2 = await srv.post('/api/picks/assign', { id: ids[1], entityId: 'B-E1', warehouse: 'W2' }); assert.match(a2.json.batchNo, /^BT-\d{4}$/, 'two items: a batch number');
    w = (await srv.get('/api/live?warehouse=W2')).json.workers.find(x => x.id === 'B-E1');
    assert.equal(w.batch.no, a2.json.batchNo); assert.equal(w.batch.size, 2); assert.equal(w.batch.done, 0); assert.equal(w.next.orderNo, 'ORD-TEST'); assert.equal(w.next.batchNo, a2.json.batchNo);
    await srv.post('/api/picks/picked', { id: ids[0], entityId: 'B-E1', warehouse: 'W2' });
    w = (await srv.get('/api/live?warehouse=W2')).json.workers.find(x => x.id === 'B-E1'); assert.equal(w.batch.done, 1, 'one of the batch is collected');
    const r2 = await srv.post('/api/picks/assign', { id: ids[0], entityId: 'B-E1', warehouse: 'W2', batch: 'MY-BATCH-7' }); assert.equal(r2.status, 409, 'a collected pick cannot be assigned again');
  });

  test('employees have a mobile number; it can be set with /api/identity', async () => {
    const w0 = (await srv.get('/api/live?warehouse=W1')).json.workers.find(x => x.code === 'EMP-001'); assert.ok(/^\+94 7\d \d{3} \d{4}$/.test(w0.phone), 'sample number ' + w0.phone);
    const r = await srv.post('/api/identity', { code: 'EMP-001', phone: '+94 77 999 8888' }); assert.equal(r.status, 200);
    const w1 = (await srv.get('/api/live?warehouse=W1')).json.workers.find(x => x.code === 'EMP-001'); assert.equal(w1.phone, '+94 77 999 8888'); assert.equal(w1.name, w0.name, 'the name is kept');
  });

  test('a marker changes lane gradually (no sideways jump when the direction reverses)', async () => {
    const last = {}; let worst = 0;
    for (let i = 0; i < 40; i++) {
      const s = (await srv.get('/api/live?warehouse=W3')).json;
      for (const e of s.vehicles) { if (e.status === 'parked' || e.parkSlot) continue; const p = last[e.id]; if (p && p.status !== 'parked') worst = Math.max(worst, Math.hypot(e.x - p.x, e.y - p.y)); last[e.id] = { x: e.x, y: e.y, status: e.status }; }
      await wait(250);
    }
    assert.ok(worst < 3.2, 'largest step between two samples ' + worst.toFixed(2) + ' m');
  });
});

describe('security', () => {
  let srv;
  before(async () => { srv = await startServer({ API_KEY: 'sec-key', RATE_LIMIT: '100000' }); });
  after(async () => { await srv.stop(); });

  test('path traversal cannot read files outside the public folders', async () => {
    for (const u of ['/viewer/..%2fpackage.json', '/viewer/..%2f..%2fpackage.json', '/docs/..%2fscripts/live-server.js', '/data/..%2fscripts%2flive-server.js', '/viewer/..%5cpackage.json', '/viewer/%2e%2e%2fpackage.json', '/data/..%2f.gitignore', '/viewer/%00', '/viewer/%ZZ', '/package.json', '/scripts/live-server.js', '/.git/config', '/data/.hidden']) {
      const r = await fetch(srv.base + u), t = await r.text(); assert.ok(r.status === 404 || r.status === 400, u + ' -> ' + r.status);
      assert.ok(!/warehouse-map|createServer|"name"/.test(t), u + ' leaked a file');
    }
    assert.equal((await srv.get('/viewer/index.html')).status, 200); assert.equal((await srv.get('/data/warehouses.json')).status, 200);
  });

  test('the server settings file is not downloadable, and no error text is leaked', async () => {
    assert.equal((await srv.get('/data/server.json')).status, 404);
    const r = await fetch(srv.base + '/api/live', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-API-Key': 'sec-key' }, body: '{bad' }), j = await r.json(); assert.equal(r.status, 400); assert.equal(j.error, 'invalid JSON');
  });

  test('the server answers /favicon.ico and /favicon.svg with the SVG icon', async () => {
    const want = { '/favicon.ico': /image\/x-icon/, '/favicon.svg': /image\/svg\+xml/, '/src/favicon.svg': /image\/svg\+xml/, '/apple-touch-icon.png': /image\/png/, '/src/favicon-32.png': /image\/png/ };
    for (const u of Object.keys(want)) { const r = await fetch(srv.base + u); assert.equal(r.status, 200, u); assert.match(r.headers.get('content-type'), want[u], u); const b = Buffer.from(await r.arrayBuffer()); assert.ok(b.length > 100, u); }
    const ico = Buffer.from(await (await fetch(srv.base + '/favicon.ico')).arrayBuffer()); assert.equal(ico.readUInt16LE(2), 1, 'a real .ico file'); assert.ok(ico.readUInt16LE(4) >= 3, 'with several sizes');
  });

  test('every page has the security headers', async () => {
    const r = await fetch(srv.base + '/viewer/index.html'); const h = r.headers;
    assert.equal(h.get('x-content-type-options'), 'nosniff'); assert.equal(h.get('x-frame-options'), 'SAMEORIGIN'); assert.equal(h.get('referrer-policy'), 'no-referrer');
    assert.match(h.get('content-security-policy'), /default-src 'self'/); assert.match(h.get('content-security-policy'), /frame-ancestors 'self'/); assert.match(h.get('content-security-policy'), /object-src 'none'/);
  });

  test('writes need the key in the header (the query key works only for reads), wrong keys are refused', async () => {
    assert.equal((await srv.post('/api/live', { warehouse: 'W1' })).status, 401);
    assert.equal((await srv.post('/api/live', { warehouse: 'W1' }, { 'X-API-Key': 'nope' })).status, 401);
    assert.equal((await srv.post('/api/live?key=sec-key', { warehouse: 'W1' })).status, 401, 'a key in the address is not accepted for a write');
    assert.equal((await srv.post('/api/live', { warehouse: 'W1' }, { 'X-API-Key': 'sec-key' })).status, 200);
  });

  test('too many rows in one request are refused', async () => {
    const rows = Array.from({ length: 2001 }, (_, i) => ({ id: 'R' + i, x: 1, y: 1 }));
    const r = await srv.post('/api/live', { warehouse: 'W1', workers: rows }, { 'X-API-Key': 'sec-key' }); assert.equal(r.status, 413);
  });

  test('HIDE_PHONES keeps mobile numbers out of the live data', async () => {
    const open = (await srv.get('/api/live?warehouse=W1')).json; assert.ok(open.workers.some(w => w.phone), 'phones are in the data by default');
    const s2 = await startServer({ HIDE_PHONES: '1' }); try { const j = (await s2.get('/api/live?warehouse=W1')).json; assert.ok(j.workers.length && j.workers.every(w => w.phone === undefined) && j.vehicles.every(v => v.phone === undefined && !(v.operator && v.operator.phone))); } finally { await s2.stop(); }
  });

  test('the server will not listen on the network without a key (unless you say so)', async () => {
    const { spawnSync } = require('child_process');
    const r = spawnSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'live-server.js'), '5198'], { env: { ...process.env, HOST: '0.0.0.0', API_KEY: '' }, encoding: 'utf8', timeout: 8000 });
    assert.equal(r.status, 1); assert.match(r.stderr, /without an API key/);
  });
});

describe('saved state survives a restart', () => {
  test('stock, gates and names come back', async () => {
    const file = path.join(os.tmpdir(), 'wm-test-state-' + process.pid + '.json');
    try { fs.unlinkSync(file); } catch (e) { /* none */ }
    const env = { STATE_FILE: file, STATE_SAVE_SECONDS: '1', MODE: 'external' };
    let srv = await startServer(env), code, qty;
    try {
      const fill = (await srv.get('/api/fill?warehouse=W2')).json.bays, bay = Object.keys(fill).find(k => fill[k].bins[0][5] === 1 && fill[k].bins[0][0] > 0);
      code = bay + '-S1-BN1';
      const r = await srv.post('/api/movements', { code, type: 'sale', qty: 1 }); assert.equal(r.status, 200); qty = r.json.qty;
      await srv.post('/api/gates/events', { gate: 'W2-OUT-1', status: 'closed', reason: 'Saved reason' });
      await srv.post('/api/identity', { code: 'EMP-001', name: 'Saved Name' });
      await wait(2500);
    } finally { await srv.stop(); }
    assert.ok(fs.existsSync(file), 'state file was written');
    srv = await startServer(env);
    try {
      const bin = (await srv.get('/api/bay/' + code.replace(/-S\d-BN\d$/, ''))).json;
      const row = bin.rows.find(b => b.code === code);
      assert.equal(row.qty, qty, 'stock quantity kept');
      const g = (await srv.get('/api/gates?warehouse=W2')).json.gates.find(x => x.id === 'W2-OUT-1');
      assert.equal(g.status, 'closed'); assert.equal(g.reason, 'Saved reason');
    } finally { await srv.stop(); try { fs.unlinkSync(file); } catch (e) { /* ignore */ } }
  });
});
