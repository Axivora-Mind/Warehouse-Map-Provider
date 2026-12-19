// Option B with plain Node.js (no packages): your own backend gives the map its three endpoints.
//   node server.js 3200          then open the map with  ?server=http://127.0.0.1:3200
// Replace load(), buildFill() and buildSnapshot() with your database / WMS calls.
const http = require('http'), fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, '..', '..', 'data');
const load = f => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
const warehouses = load('warehouses.json'), rackTypes = load('rack-types.json'), items = load('items.json'), locations = load('locations.json');
const rackType = {}; warehouses.forEach(w => w.racks.forEach(r => { rackType[w.code + '-' + r.id] = r.type; }));
const binCap = {}; locations.forEach(l => { binCap[rackType[l.warehouse + '-' + l.rack]] = l.capacity; });

function buildFill(code) {                                   // { 'W1-R01-BY001': { q, cap, used, sold, ret, adj, bins: [[qty, cap, sold, ret, 0, hasItem] x 8], items } }
  const bays = {};
  warehouses.filter(w => w.code === code).forEach(w => w.racks.forEach(r => {
    const cap = binCap[r.type] || 50;
    for (let b = 1; b <= r.bays; b++) bays[`${code}-${r.id}-BY${String(b).padStart(3, '0')}`] = { q: 0, cap: cap * 8, used: 0, sold: 0, ret: 0, adj: 0, bins: Array.from({ length: 8 }, () => [0, cap, 0, 0, 0, 0]), per: {} };
  }));
  locations.filter(l => l.warehouse === code).forEach(l => {
    const bay = bays[`${code}-${l.rack}-BY${String(l.bay).padStart(3, '0')}`];
    bay.bins[(l.shelf - 1) * 2 + (l.bin - 1)] = [l.qty, l.capacity, l.sold, l.returned, 0, 1];
    bay.q += l.qty; bay.sold += l.sold; bay.ret += l.returned; bay.adj += l.adjusted;
    if (l.qty > 0) { bay.used++; bay.per[l.sku] = (bay.per[l.sku] || 0) + l.qty; }
  });
  Object.values(bays).forEach(b => { b.items = Object.entries(b.per).sort((x, y) => y[1] - x[1]).slice(0, 4); delete b.per; });
  return bays;
}
function buildSnapshot(code) {                               // three forklifts driving a circle; "route", "next" and "heading" are optional
  const w = warehouses.find(x => x.code === code), t = Date.now() / 1000, cx = w.size.w / 2, cy = w.size.h / 2, rad = Math.min(w.size.w, w.size.h) / 4;
  const vehicles = [0, 1, 2].map(i => {
    const a = t / 8 + i * 2.1, x = cx + rad * Math.cos(a), y = cy + rad * Math.sin(a), na = a + 1 / 8;
    return { id: 'FL-' + (i + 1), code: 'FL-0' + (i + 1), name: 'Forklift 0' + (i + 1), type: 'forklift', status: 'to-pick', label: String(i + 3),
      x: +x.toFixed(2), y: +y.toFixed(2), heading: Math.round((Math.atan2(-Math.sin(a), -Math.cos(a)) * 180 / Math.PI + 360) % 360),   // the direction of travel: 0 = up, 90 = right (atan2(dx, -dy))
      route: [[+x.toFixed(2), +y.toFixed(2)], [+(cx + rad * Math.cos(na)).toFixed(2), +(cy + rad * Math.sin(na)).toFixed(2)]] };
  });
  return { ts: Date.now(), warehouse: code, fillVer: 1, traffic: { country: 'LK', leftHand: 1 }, vehicles, workers: [], carts: [], gates: [], picks: [], alerts: [], stats: { employees: 0 } };
}

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, X-Api-Key' };
const json = (res, o) => { res.writeHead(200, { ...cors, 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x'), code = u.searchParams.get('warehouse') || warehouses[0].code;
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (u.pathname === '/api/layout') return json(res, { warehouses, rackTypes, items });
  if (u.pathname === '/api/fill') return json(res, { version: 1, bays: buildFill(code) });
  if (u.pathname === '/api/stream') {
    res.writeHead(200, { ...cors, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    const send = () => res.write('data: ' + JSON.stringify(buildSnapshot(code)) + '\n\n');
    send(); const timer = setInterval(send, 1000); req.on('close', () => clearInterval(timer)); return;
  }
  res.writeHead(404, cors); res.end('not found');
}).listen(+process.argv[2] || 3200, () => console.log('backend on http://127.0.0.1:' + (+process.argv[2] || 3200)));
