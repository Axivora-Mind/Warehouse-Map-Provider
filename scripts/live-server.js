#!/usr/bin/env node
// Live server: serves the viewer + REST/SSE API, and simulates vehicles, workers and pick tasks.
//   node scripts/live-server.js [port]        (HOST=0.0.0.0 to allow other machines)
// External apps can GET data and POST data (see README):
//   GET  /api/layout            GET /api/live?warehouse=W1     GET /api/stream?warehouse=W1  (SSE)
//   GET  /api/bay/W1-R01-BY001  GET /api/search?q=tea&warehouse=W1   GET /api/stock/ITM-004
//   GET  /api/rules             picking + traffic rules (data/rules.json)
//   POST /api/picks/assign {id,entityId}   POST /api/picks/picked {id,entityId?,done?}  (your backend decides who picks; see the docs)
//   POST /api/picks {sku,qty,warehouse?}      POST /api/live {warehouse,vehicles:[...],workers:[...],remove:[ids]}
const fs = require('fs'), path = require('path'), http = require('http');
const root = path.join(__dirname, '..');
const rd = f => JSON.parse(fs.readFileSync(path.join(root, 'data', f), 'utf8'));
const whs = rd('warehouses.json'), types = rd('rack-types.json'), items = rd('items.json'), locs = rd('locations.json'), meta = rd('meta.json');
const CAP = meta.config.binCapacity;                                  // bin capacity per rack type
const rackType = {}; whs.forEach(w => w.racks.forEach(r => rackType[w.code + '-' + r.id] = r.type));
const itemName = new Map(items.map(i => [i.sku, i.name]));
const stock = new Map(locs.map(l => [l.code, { ...l }]));           // live stock, qty changes on picks
/* ---------- server settings: data/server.json + environment variables ---------- */
const DEF_CFG = { mode: 'demo', simulate: { orders: true, stockChanges: true, gateTraffic: true }, security: { rateLimitPerMinute: 1200, corsOrigin: '*', maxBodyBytes: 1000000, protectReads: false, hidePhones: false }, state: { file: '', saveEverySeconds: 10 }, externalTimeoutSeconds: 0, ui: { voice: true, voiceGender: 'female', voiceLang: 'en-US', driveCamera: 'perspective', driveTilt: 50 }, uiByWarehouse: {} };
const CFG = (() => {
  let c = {}; try { c = rd('server.json'); } catch (e) { /* optional file */ }
  const merge = (a, b) => { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(a[k] || {}, b[k]) : b[k]; return o; };
  const x = merge(DEF_CFG, c), E = process.env;
  if (E.MODE) x.mode = E.MODE; if (E.STATE_FILE !== undefined) x.state.file = E.STATE_FILE; if (E.RATE_LIMIT) x.security.rateLimitPerMinute = +E.RATE_LIMIT;
  if (E.CORS_ORIGIN) x.security.corsOrigin = E.CORS_ORIGIN; if (E.PROTECT_READS) x.security.protectReads = E.PROTECT_READS === '1'; if (E.HIDE_PHONES) x.security.hidePhones = E.HIDE_PHONES === '1'; if (E.EXTERNAL_TIMEOUT) x.externalTimeoutSeconds = +E.EXTERNAL_TIMEOUT; if (E.STATE_SAVE_SECONDS) x.state.saveEverySeconds = +E.STATE_SAVE_SECONDS;
  if (x.mode === 'external') x.simulate = { orders: false, stockChanges: false, gateTraffic: false };   // only your own data
  x.apiKey = E.API_KEY || ''; return x;
})();
const PKG = (() => { try { return JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')); } catch (e) { return {}; } })();
const levelOf = (q, c) => !q ? 'empty' : q <= 2 ? 'critical' : q / c >= .75 ? 'full' : q / c >= .35 ? 'half' : 'low';
const pad = (n, l = 3) => String(n).padStart(l, '0');
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

/* ---------- rules (data/rules.json) ---------- */
const RULES = rd('rules.json'), PK = RULES.picking, TR = RULES.traffic, BT = PK.batch || { use: false, maxItems: 1, maxDistanceM: 0 }, RT = PK.routes || { include: false, maxPoints: 0 };

/* ---------- lane graph (aisles) ---------- */
function proj(c, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((c[0] - a[0]) * dx + (c[1] - a[1]) * dy) / L));
  return [a[0] + t * dx, a[1] + t * dy];
}
const key = p => p[0].toFixed(2) + ',' + p[1].toFixed(2);
class Heap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(it) { const a = this.a; a.push(it); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; }
}
function dijkstra(g, src) {
  const dist = { [src]: 0 }, prev = {}, h = new Heap(); h.push([0, src]);
  while (h.size) { const [d, u] = h.pop(); if (d > dist[u]) continue; for (const v in g.nodes[u].adj) { const nd = d + g.nodes[u].adj[v]; if (dist[v] === undefined || nd < dist[v]) { dist[v] = nd; prev[v] = u; h.push([nd, v]); } } }
  return { dist, prev };
}
const pathFrom = (prev, from, root) => { const out = []; let k = from; while (k !== root) { k = prev[k]; if (k === undefined) return null; out.push(k); } return out; };     // from -> root (excluding from)
const pathTo = (prev, src, dst) => { const out = []; let k = dst; while (k !== src) { if (k === undefined) return null; out.unshift(k); k = prev[k]; } return out; };       // src -> dst (excluding src)

function buildGraph(w) {
  const segs = [];
  w.lanes.forEach(l => { for (let i = 0; i < l.points.length - 1; i++) segs.push({ a: l.points[i], b: l.points[i + 1], pts: [l.points[i], l.points[i + 1]], parking: l.kind === 'parking' }); });
  const horiz = s => s.a[1] === s.b[1];
  for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) {
    const h = horiz(segs[i]) ? segs[i] : horiz(segs[j]) ? segs[j] : null, v = horiz(segs[i]) ? segs[j] : segs[i];
    if (!h || horiz(v)) continue;
    const x = v.a[0], y = h.a[1];
    if (x >= Math.min(h.a[0], h.b[0]) && x <= Math.max(h.a[0], h.b[0]) && y >= Math.min(v.a[1], v.b[1]) && y <= Math.max(v.a[1], v.b[1])) { h.pts.push([x, y]); v.pts.push([x, y]); }
  }
  const nodes = {};
  const node = p => (nodes[key(p)] = nodes[key(p)] || { x: p[0], y: p[1], adj: {}, junction: false });
  segs.forEach(s => {
    const pts = s.pts.map(p => ({ p, t: Math.hypot(p[0] - s.a[0], p[1] - s.a[1]) })).sort((u, v) => u.t - v.t);
    s.sorted = [];
    pts.forEach(o => { const k = key(o.p); if (!s.sorted.length || s.sorted[s.sorted.length - 1].k !== k) s.sorted.push({ k, t: o.t }); node(o.p); });
    for (let i = 0; i < s.sorted.length - 1; i++) {
      const A = nodes[s.sorted[i].k], B = nodes[s.sorted[i + 1].k], d = Math.hypot(A.x - B.x, A.y - B.y);
      if (d > 1e-6) { A.adj[s.sorted[i + 1].k] = d; B.adj[s.sorted[i].k] = d; }
    }
  });
  Object.values(nodes).forEach(n => { n.junction = Object.keys(n.adj).length >= 3; });
  const g = { nodes, segs, keys: Object.keys(nodes) };
  g.park = g.keys.filter(k => !nodes[k].junction);                      // vehicles rest / patrol on non-junction nodes
  g.gateNode = {};
  w.docks.forEach(d => { let best = null; g.keys.forEach(k => { const n = nodes[k], dd = Math.hypot(n.x - d.center.x, n.y - d.center.y); if (!best || dd < best.d) best = { d: dd, k }; }); g.gateNode[d.id] = best.k; });
  return g;
}
/* aisle point nearest to (cx,cy); inserted into the graph as a node if it is not one yet */
function accessNode(g, cx, cy, parking) {      // parking = true: a point on a parking / rest room spur; otherwise on a real aisle
  let best = null;
  g.segs.forEach(s => { if (!!s.parking !== !!parking) return; const p = proj([cx, cy], s.a, s.b), d = Math.hypot(p[0] - cx, p[1] - cy); if (!best || d < best.d) best = { d, p, s }; });   // the pick point is on a real aisle, never on a parking spur
  const k = key(best.p);
  if (!g.nodes[k]) {
    const s = best.s, t = Math.hypot(best.p[0] - s.a[0], best.p[1] - s.a[1]);
    let i = 0; while (i < s.sorted.length - 2 && s.sorted[i + 1].t < t) i++;
    const A = s.sorted[i], B = s.sorted[i + 1], nA = g.nodes[A.k], nB = g.nodes[B.k];
    delete nA.adj[B.k]; delete nB.adj[A.k];
    const n = { x: best.p[0], y: best.p[1], adj: {}, junction: false }; g.nodes[k] = n;
    const dA = Math.hypot(n.x - nA.x, n.y - nA.y), dB = Math.hypot(n.x - nB.x, n.y - nB.y);
    n.adj[A.k] = dA; nA.adj[k] = dA; n.adj[B.k] = dB; nB.adj[k] = dB;
    s.sorted.splice(i + 1, 0, { k, t });
  }
  const sg = best.s, sl = Math.hypot(sg.b[0] - sg.a[0], sg.b[1] - sg.a[1]) || 1;
  return { key: k, x: g.nodes[k].x, y: g.nodes[k].y, dir: [(sg.b[0] - sg.a[0]) / sl, (sg.b[1] - sg.a[1]) / sl] };
}

/* ---------- simulation state ---------- */
const FLEET = rd('fleet.json');          // data/fleet.json: forklifts, robots, employees and alerts per warehouse
const COUNTS = {}; whs.forEach(w => { const f = FLEET[w.code] || {}; COUNTS[w.code] = CFG.mode === 'external' ? { f: 0, r: 0, w: 0, a: 0 } : { f: f.forklifts || 0, r: f.robots || 0, w: f.employees || 0, a: f.alerts || 0 }; });
const ALERT_MSG = ['Low battery', 'Obstacle on route', 'Overheating motor', 'Load imbalance'];
const S = {};
const kindOf = v => v.type === 'agv' ? 'robot' : v.type === 'worker' ? 'worker' : 'forklift';
function reachOf(st, code) {          // distance (m) from the bay to the nearest aisle: only bays facing an aisle can be picked
  const m = code.match(/^(W\d+)-(R\d+)-BY(\d+)/), k = m[2] + '-' + m[3]; st.reach = st.reach || {};
  if (st.reach[k] === undefined) {
    const r = st.w.racks.find(x => x.id === m[2]), b = r.bayList[+m[3] - 1]; let best = 1e9;
    st.g.segs.forEach(sg => { if (sg.parking) return; const x1 = Math.min(sg.a[0], sg.b[0]), y1 = Math.min(sg.a[1], sg.b[1]), x2 = Math.max(sg.a[0], sg.b[0]), y2 = Math.max(sg.a[1], sg.b[1]);
      best = Math.min(best, Math.hypot(Math.max(b.x - x2, x1 - (b.x + b.w), 0), Math.max(b.y - y2, y1 - (b.y + b.h), 0))); });
    st.reach[k] = best;
  }
  return st.reach[k];
}
const COUNTRIES = rd('countries.json');
const ID = rd('identities.json'), idNames = { ...(ID.overrides || {}) };           // code -> { name }, edited live with POST /api/identity
const identityFor = (kind, n) => {                      // kind: employee | forklift | robot | cart
  const P = ID.prefixes[kind], i = n - 1, F = ID.firstNames.length, L = ID.lastNames.length;
  const code = P + '-' + pad(n, kind === 'employee' ? 3 : 2);
  if (kind === 'employee') return { number: n, code, name: ID.firstNames[i % F] + ' ' + ID.lastNames[(i * 3 + Math.floor(i / F)) % L], role: ID.roles[i % ID.roles.length], shift: ID.shifts[Math.floor(i / 2) % ID.shifts.length], phone: '+94 7' + [0, 1, 2, 5, 6, 7, 8][i % 7] + ' ' + String(100 + (i * 37) % 900) + ' ' + String(1000 + (i * 7919) % 9000) };   // sample numbers, not real
  if (kind === 'forklift') return { number: n, code, name: 'Forklift ' + pad(n, 2), model: ID.forkliftModels[i % ID.forkliftModels.length] };
  if (kind === 'robot') return { number: n, code, name: 'Robot ' + pad(n, 2), model: ID.robotModels[i % ID.robotModels.length] };
  return { number: n, code, name: 'Cart ' + pad(n, 2) };
};
const nameOf = e => (idNames[e.code] && idNames[e.code].name) || e.name;
const phoneOf = e => (idNames[e.code] && idNames[e.code].phone) || e.phone || null;
const speedOf = r => r[0] + Math.random() * (r[1] - r[0]);
whs.forEach(w => {
  const g = buildGraph(w), c = COUNTS[w.code] || { f: 4, r: 0, w: 2, a: 0 };
  const placed = [];
  const spawn = () => {            // a random point on an aisle, at least 5 m from everything already placed
    let best = null;
    for (let n = 0; n < 80; n++) {
      const s = pick(g.segs), i = rnd(0, s.sorted.length - 2), A = g.nodes[s.sorted[i].k], B = g.nodes[s.sorted[i + 1].k], t = .1 + Math.random() * .8;
      if (Math.hypot(A.x - B.x, A.y - B.y) < 1e-6) continue;
      const c = { at: s.sorted[i].k, next: s.sorted[i + 1].k, x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t };
      const d = placed.length ? Math.min(...placed.map(p => Math.hypot(p.x - c.x, p.y - c.y))) : 99;
      if (!best || d > best.d) best = { d, c }; if (d >= 5) break;
    }
    placed.push(best.c); return best.c;
  };
  const mkEnt = (id, kind, speed, extra) => { const sp = spawn(); return Object.assign({ id, kind, speed, at: sp.at, x: sp.x, y: sp.y, route: [sp.next], state: 'idle', ext: false, load: rnd(20, 240), hx: 1, hy: 0, waiting: false, waitMs: 0, forceJunction: 0, forceAll: 0, nextMove: Date.now() + rnd(0, 1500) }, extra); };
  const vehicles = [], workers = [], no = { employee: 0, forklift: 0, robot: 0 };
  const addForklift = () => { const n = ++no.forklift, e = mkEnt('F' + pad(n, 2), 'v', speedOf(TR.forkliftSpeedMps), { type: 'forklift', ...identityFor('forklift', n) }); (S[w.code] ? S[w.code].vehicles : vehicles).push(e); return e; };
  const addRobot = () => { const n = ++no.robot, e = mkEnt('AGV-' + pad(n, 2), 'v', speedOf(TR.robotSpeedMps), { type: 'agv', battery: rnd(35, 100), fleetState: 'In fleet', mode: 'Automatic', ...identityFor('robot', n) }); (S[w.code] ? S[w.code].vehicles : vehicles).push(e); return e; };
  const addEmployee = () => { const n = ++no.employee, e = mkEnt('W' + pad(n, 2), 'w', 1.5 + Math.random() * .4, { type: 'worker', ...identityFor('employee', n) }); (S[w.code] ? S[w.code].workers : workers).push(e); return e; };
  for (let i = 0; i < c.f; i++) addForklift();
  for (let i = 0; i < c.r; i++) addRobot();
  for (let i = 0; i < c.w; i++) addEmployee();
  // parking slots (graph nodes on the parking spurs); vehicles start parked
  const slots = {};
  (w.parking || []).forEach(pk => pk.slots.forEach(sl => { const a = accessNode(g, sl.node.x, sl.node.y, true); slots[sl.id] = { id: sl.id, kind: pk.kind, key: a.key, nx: a.x, ny: a.y, x: sl.x, y: sl.y, vehicle: null }; }));
  (w.restRooms || []).forEach(rm => rm.seats.forEach(sl => { const a = accessNode(g, sl.node.x, sl.node.y, true); slots[sl.id] = { id: sl.id, kind: 'worker', key: a.key, nx: a.x, ny: a.y, x: sl.x, y: sl.y, vehicle: null, users: [] }; }));      // rest room seats: several employees can share one
  vehicles.forEach(v => {
    const free = Object.values(slots).find(sl => sl.kind === kindOf(v) && !sl.vehicle); if (!free) return;
    free.vehicle = v.id; v.parkSlot = free.id; v.at = free.key; v.x = free.x; v.y = free.y; v.route = [];
  });
  workers.forEach(e => { const sl = Object.values(slots).filter(x => x.kind === 'worker').sort((a, b) => a.users.length - b.users.length)[0]; if (sl && sl.users.length < 4) { sl.users.push(e.id); e.parkSlot = sl.id; e.at = sl.key; e.route = []; const ix = sl.users.length - 1; e.x = sl.x + (ix % 2) * .5 - .25; e.y = sl.y + Math.floor(ix / 2) * .5 - .25; } });
  const alerts = [];
  vehicles.slice(0, c.a).forEach((v, i) => alerts.push({ id: 'AL-' + w.code + '-' + (i + 1), vehicleId: v.id, msg: ALERT_MSG[i % ALERT_MSG.length] }));
  // cart stands (small stores): every cart has a home slot; carts are not vehicles
  const stands = {}, carts = {};
  (w.cartStands || []).forEach(sd => {
    const a = accessNode(g, sd.x + sd.w / 2, sd.y + sd.h / 2); stands[sd.id] = { id: sd.id, name: sd.name, key: a.key, x: a.x, y: a.y, carts: [], slots: [] };
    sd.slots.forEach(sl => { const cn = Object.keys(carts).length + 1, cid = sl.id.replace(/-C(\d+)$/, '-K$1'); carts[cid] = { id: cid, ...identityFor('cart', cn), stand: sd.id, hx: sl.x, hy: sl.y, x: sl.x, y: sl.y, state: 'stand', user: null, active: true }; stands[sd.id].slots.push({ id: sl.id, x: sl.x, y: sl.y, cart: cid, reserved: null }); stands[sd.id].carts.push(cid); });
  });
  // packing station: key = where employees stand (end of its road), vkey = where forklifts and robots hand over (on the aisle; they never enter the short road)
  S[w.code] = { hasRest: (w.restRooms || []).length > 0, packSt: Object.fromEntries((w.packStations || []).map(ps => { const a = ps.node ? accessNode(g, ps.node.x, ps.node.y, true) : accessNode(g, ps.x + ps.w / 2, ps.y + ps.h / 2), sp = ps.spur && w.lanes.find(l => l.id === ps.spur), v = sp ? accessNode(g, sp.points[0][0], sp.points[0][1]) : a; return [ps.id, { id: ps.id, key: a.key, vkey: v.key, x: a.x, y: a.y }]; })), w, g, country: w.country || 'LK', leftHand: (COUNTRIES[w.country] || { leftHand: 1 }).leftHand, slots, stands, carts, vehicles, workers, alerts, picks: [], add: { employee: addEmployee, forklift: addForklift, robot: addRobot }, spawn, picks_: 0, binCodes: locs.filter(l => l.warehouse === w.code).map(l => l.code), seq: 0, fillVer: 1,
    bayLock: {}, locks: {}, queue: {}, traffic: { waiting: 0, forced: 0 },
    gates: w.docks.map(d => ({ id: d.id, label: d.label, type: d.type, trucks: rnd(2, 9), pallets: rnd(12, 90), queue: rnd(0, 2), status: d.status || 'open', reason: d.status === 'closed' ? (d.closedReason || 'Closed') : null, lastTs: Date.now() - rnd(1, 30) * 60000 })) };
});
Object.values(S).forEach(st => { st.reachBins = st.binCodes.filter(c => reachOf(st, c) <= PK.reachableWithinM); st.reachShelf = st.reachBins.filter(c => rackType[st.w.code + '-' + c.split('-')[1]] === 'shelf'); });
let pickSeq = 0, orderSeq = 1000, batchSeq = 0;

function bayCenter(w, rackId, bayNo) { const r = w.racks.find(x => x.id === rackId), b = r.bayList[bayNo - 1]; return [b.x + b.w / 2, b.y + b.h / 2]; }
function createPick(code, qty, st, orderNo) {
  const bin = stock.get(code); if (!bin || bin.qty <= 0) return null;
  const q = Math.min(qty, bin.qty), c = bayCenter(st.w, bin.rack, bin.bay), acc = accessNode(st.g, c[0], c[1]);
  const p = { id: 'PK-' + pad(++pickSeq, 4), orderNo: orderNo || 'ORD-' + (++orderSeq), batchNo: null, warehouse: bin.warehouse, sku: bin.sku, item: bin.item, qty: q, code, rack: bin.rack,
    bay: code.split('-').slice(0, 3).join('-'), status: 'pending', vehicleId: null, createdAt: Date.now(), doneAt: null,
    access: [+acc.x.toFixed(2), +acc.y.toFixed(2)], accessKey: acc.key, dir: acc.dir, gate: null, bayC: [+c[0].toFixed(2), +c[1].toFixed(2)],
    rackType: rackType[bin.warehouse + '-' + bin.rack], reach: +reachOf(st, code).toFixed(1) };
  st.picks.unshift(p); if (st.picks.length > 40) st.picks.pop();
  return p;
}

/* ---------- picking: assignment ---------- */
const hasAlert = (st, v) => st.alerts.some(a => a.vehicleId === v.id);
function eligible(st, v, type) {
  if (v.ext || v.retire || v.state !== 'idle' || v.type !== type) return false;
  if (v.drives) return false;                                                                  // an employee who drives a forklift is the forklift
  if (v.type === 'forklift' && PK.forkliftNeedsDriver && !v.operatorId && !st.workers.some(w => eligible(st, w, 'worker'))) return false;     // no driver on board and nobody free in the rest room: no work
  if (v.parkSlot) { const sl = st.slots[v.parkSlot]; if (st.vehicles.some(o => o !== v && !o.parkSlot && Math.hypot(o.x - sl.nx, o.y - sl.ny) < 3.5)) return false; }     // leave the slot only when the spur point in front of it is free
  if (PK.skipVehiclesWithAlert && hasAlert(st, v)) return false;
  if (type === 'agv' && !((v.battery == null ? 100 : v.battery) >= PK.robotMinBattery && v.fleetState !== 'Charging' && v.fleetState !== 'Maintenance')) return false;
  return true;
}
function offer(st, v, D, root) {            // cheapest way for vehicle v to reach `root`: {cost, route}
  const g = st.g;
  if (v.route.length) {                     // already between two nodes: continue to the next node, or turn back to the last one
    const n = g.nodes[v.route[0]], a = g.nodes[v.at];
    const viaNext = D.dist[v.route[0]] === undefined ? Infinity : Math.hypot(v.x - n.x, v.y - n.y) + D.dist[v.route[0]];
    const viaBack = D.dist[v.at] === undefined ? Infinity : Math.hypot(v.x - a.x, v.y - a.y) + D.dist[v.at];
    if (viaNext === Infinity && viaBack === Infinity) return null;
    if (viaNext <= viaBack) return { cost: viaNext, route: [v.route[0], ...(pathFrom(D.prev, v.route[0], root) || [])] };
    return { cost: viaBack, route: [v.at, ...(pathFrom(D.prev, v.at, root) || [])] };
  }
  if (D.dist[v.at] === undefined) return null;
  return { cost: D.dist[v.at], route: pathFrom(D.prev, v.at, root) || [] };
}
/* batch picking: after the first order, the same picker takes up to BT.maxItems orders that are close by and that it is allowed to pick */
function canTake(v, p) {
  const shelf = PK.workers && PK.workers.rackTypes.includes(p.rackType);
  if (v.kind === 'w') return shelf && p.qty <= (v.cartId ? PK.workers.maxQtyWithCart : PK.workers.maxQty);
  if (v.type === 'agv') return p.qty <= (PK.robots ? PK.robots.maxQty : 0);
  return !(shelf && PK.workers.cart.use && p.qty <= PK.workers.maxQtyWithCart) && !(PK.robots && PK.robots.use && p.qty <= PK.robots.maxQty);   // a forklift takes what an employee or a robot would not
}
function batchMore(st, v, first) {
  v.queue = v.queue || [];
  if (!BT.use || BT.maxItems <= 1 || v.ext) return;
  let from = first;
  while (v.queue.length + 1 < BT.maxItems) {
    const D = dijkstra(st.g, from.accessKey); let best = null;
    st.picks.forEach(q => {
      if (q.status !== 'pending' || q === first || (PK.oneVehiclePerBay && st.bayLock[q.bay] && st.bayLock[q.bay] !== q.id) || !canTake(v, q)) return;
      const d = D.dist[q.accessKey]; if (d === undefined || d > BT.maxDistanceM) return;
      if (!best || d < best.d) best = { q, d };
    });
    if (!best) break;
    best.q.status = 'assigned'; best.q.vehicleId = v.id; st.bayLock[best.q.bay] = best.q.id; v.queue.push(best.q); from = best.q;
  }
  if (v.queue.length) { const no = 'BT-' + pad(++batchSeq, 4); first.batchNo = no; v.queue.forEach(q => { q.batchNo = no; }); }      // more than one item: they form a batch with its own number
}
function assign(st) {
  [...st.picks].reverse().filter(p => p.status === 'pending').forEach(p => {          // oldest first
    if (p.status !== 'pending') return;                                                // it may have joined a batch a moment ago
    if (PK.oneVehiclePerBay && st.bayLock[p.bay] && st.bayLock[p.bay] !== p.id) return;
    const D = dijkstra(st.g, p.accessKey);
    const best = type => { let b = null; (type === 'worker' ? st.workers : st.vehicles).forEach(v => { if (!eligible(st, v, type)) return; const o = offer(st, v, D, p.accessKey); if (o && (!b || o.cost < b.o.cost)) b = { v, o }; }); return b; };
    const shelf = PK.workers && PK.workers.rackTypes.includes(p.rackType);
    let cartPlan = null;                                                                // a shelf pick up to maxQtyWithCart: an employee with a hand cart
    if (shelf && PK.workers.cart.use && p.qty <= PK.workers.maxQtyWithCart) {
      let bw = null;                                                                  // the stand and employee with the shortest walk: employee -> stand -> bay
      Object.values(st.stands).forEach(sd => {
        if (!sd.carts.some(id => st.carts[id].state === 'stand' && st.carts[id].active) || D.dist[sd.key] === undefined) return;
        const Ds = dijkstra(st.g, sd.key);
        st.workers.forEach(v => { if (!eligible(st, v, 'worker')) return; const o = offer(st, v, Ds, sd.key); if (o && (!bw || o.cost + D.dist[sd.key] < bw.cost)) bw = { v, o, stand: sd, cost: o.cost + D.dist[sd.key] }; });
      });
      if (bw) cartPlan = { stand: bw.stand, v: bw.v, o: bw.o };
    }
    if (cartPlan) {
      unpark(st, cartPlan.v);
      const { stand, v, o } = cartPlan, cart = st.carts[stand.carts.find(id => st.carts[id].state === 'stand' && st.carts[id].active)];
      cart.state = 'reserved'; cart.user = v.id; v.cartId = cart.id;
      v.state = 'to-cart'; v.task = p; v.route = o.route; v.waiting = false;
      if (v.route.length) { const n0 = st.g.nodes[v.route[0]], dx = n0.x - v.x, dy = n0.y - v.y, L = Math.hypot(dx, dy) || 1; v.hx = dx / L; v.hy = dy / L; }
      p.status = 'assigned'; p.vehicleId = v.id; st.bayLock[p.bay] = p.id; batchMore(st, v, p); return;
    }
    const small = shelf && p.qty <= PK.workers.maxQty;
    let pick_ = small ? best('worker') : null;                                          // small shelf pick: an employee on foot ...
    if (!pick_ && PK.robots && PK.robots.use && p.qty <= PK.robots.maxQty && PK.pickers.includes('agv')) pick_ = best('agv');     // ... a light order: a robot ...
    if (!pick_) pick_ = best(PK.preferType);                                           // ... else a forklift ...
    if (!pick_ && PK.pickers.includes('agv')) pick_ = best('agv');                     // ... OR a robot when no forklift is idle
    if (!pick_) return;
    const { v, o } = pick_;
    if (v.type === 'forklift' && !v.operatorId) {                                                       // the forklift is empty: an employee comes from the rest room and takes it
      const Dv = dijkstra(st.g, v.at); let bd = null;
      st.workers.forEach(w => { if (!eligible(st, w, 'worker')) return; const oo = offer(st, w, Dv, v.at); if (oo && (!bd || oo.cost < bd.o.cost)) bd = { w, o: oo }; });
      if (!bd) return;
      const d = bd.w; unpark(st, d);
      d.state = 'to-vehicle'; d.pendingDrive = v.id; d.route = bd.o.route; d.waiting = false; d.task = null;
      if (d.route.length) { const n0 = st.g.nodes[d.route[0]], dx = n0.x - d.x, dy = n0.y - d.y, L = Math.hypot(dx, dy) || 1; d.hx = dx / L; d.hy = dy / L; }
      v.operatorId = d.id; v.state = 'await-driver'; v.task = p; v.waiting = false;                    // stays in its parking slot until the driver is on board
      p.status = 'assigned'; p.vehicleId = v.id; st.bayLock[p.bay] = p.id; batchMore(st, v, p); return;
    }
    unpark(st, v);                                                                                       // drive / walk out of the slot or seat onto the spur
    v.state = 'to-pick'; v.task = p; v.route = o.route; v.waiting = false; v.waitMs = 0;
    if (v.route.length) { const n0 = st.g.nodes[v.route[0]], dx = n0.x - v.x, dy = n0.y - v.y, L = Math.hypot(dx, dy) || 1; v.hx = dx / L; v.hy = dy / L; }     // a vehicle leaving its slot starts on the correct road, facing the way out
    p.status = 'assigned'; p.vehicleId = v.id; st.bayLock[p.bay] = p.id; batchMore(st, v, p);
  });
}

/* ---------- traffic control ---------- */
const lockActive = (st, k, lock, now) => {
  const h = st.vehicles.find(v => v.id === lock.id); if (!h || now - lock.t > TR.junctionLockMaxMs) return false;
  const n = st.g.nodes[k]; return Math.hypot(h.x - n.x, h.y - n.y) <= TR.junctionRadiusM + 2 || h.route[0] === k;
};
function blocked(st, e, now) {              // returns 'gap' | 'junction' | null  (why e has to wait this tick)
  if (e.kind === 'w' || now < e.forceAll || !e.route.length) return null;            // employees walk through (no queueing)
  const n = st.g.nodes[e.route[0]], dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy) || 1, hx = dx / d, hy = dy / d;
  e.hx = hx; e.hy = hy;
  for (const o of st.vehicles) {            // 1. keep a safe gap to the vehicle in front (same lane, same direction or parked)
    if (o === e) continue;
    const rx = o.x - e.x, ry = o.y - e.y, ahead = rx * hx + ry * hy, lat = Math.abs(-rx * hy + ry * hx);
    if (ahead > 0 && ahead < TR.safeGapM && lat < 1.2 && (o.hx * hx + o.hy * hy) > -0.3) {
      if (!o.route.length && o.state === 'idle' && !o.ext) o.nextMove = 0;          // a parked, idle vehicle in the way is told to move on
      if (st.queue[e.route[0]]) st.queue[e.route[0]] = st.queue[e.route[0]].filter(id => id !== e.id);   // not ready to enter: do not hold up the junction queue
      return 'gap';
    }
  }
  const k = e.route[0];                     // 2. one vehicle at a time inside a junction
  if (n.junction && d <= TR.junctionRadiusM && now >= e.forceJunction) {
    // first come, first served: join the junction queue, enter only when the junction is free AND it is my turn
    const q = (st.queue[k] = (st.queue[k] || []).filter(id => { const v = st.vehicles.find(x => x.id === id); return v && v.route[0] === k && Math.hypot(v.x - n.x, v.y - n.y) <= TR.junctionRadiusM + 3; }));
    if (!q.includes(e.id)) q.push(e.id);
    const lock = st.locks[k];
    if (lock && lock.id !== e.id && lockActive(st, k, lock, now)) return 'junction';
    if (q[0] !== e.id && !(lock && lock.id === e.id)) return 'junction';          // the vehicle that already holds the junction may go on (otherwise it waits for a vehicle that waits for it)
    st.locks[k] = { id: e.id, t: now }; const qi = q.indexOf(e.id); if (qi >= 0) q.splice(qi, 1);
  }
  return null;
}

/* ---------- simulation tick ---------- */
function startDelivery(st, e, now) {            // item collected: to a packing station if the warehouse has one, otherwise straight to a gate
  const p = e.task, D = dijkstra(st.g, p.accessKey);
  const sk = ps => e.kind === 'w' ? ps.key : ps.vkey;
  let bs = null; if (PK.packing && PK.packing.use) Object.values(st.packSt).forEach(ps => { if (D.dist[sk(ps)] !== undefined && (!bs || D.dist[sk(ps)] < D.dist[sk(bs)])) bs = ps; });
  if (bs) { e.route = pathTo(D.prev, p.accessKey, sk(bs)) || []; e.state = 'delivering'; e.dest = 'station'; p.status = 'delivering'; p.station = bs.id; (e.carry || []).forEach(c => { c.station = bs.id; }); return; }
  toGate(st, e, now, p.accessKey, D);
}
function toGate(st, e, now, fromKey, D) {        // to the nearest OPEN outbound gate
  const p = e.task, g = st.g; D = D || dijkstra(g, fromKey); let best = null;
  st.w.docks.filter(d => d.type === 'outbound' && (st.gates.find(x => x.id === d.id) || {}).status !== 'closed').forEach(d => { const k = g.gateNode[d.id]; if (D.dist[k] !== undefined && (!best || D.dist[k] < best.dist)) best = { id: d.id, k, dist: D.dist[k] }; });
  if (!best) { e.state = 'holding'; e.holdFrom = fromKey; e.route = []; p.status = p.station ? 'dispatching' : 'delivering'; return; }        // every outbound gate is closed: wait with the item
  e.route = pathTo(D.prev, fromKey, best.k) || []; e.state = 'delivering'; e.dest = 'gate'; p.status = p.station ? 'dispatching' : 'delivering'; p.gate = best.id;
  (e.carry || []).forEach(c => { c.gate = best.id; c.status = c.station ? 'dispatching' : 'delivering'; });
}
function releaseCart(st, e) {                     // the employee walks the cart to the nearest stand slot that is free and leaves it there
  if (!e.cartId) return;
  const cart = st.carts[e.cartId], D = dijkstra(st.g, e.at); let best = null;
  Object.values(st.stands).forEach(sd => { const d = D.dist[sd.key]; if (d === undefined) return; const sl = sd.slots.find(x => !x.cart && !x.reserved); if (sl && (!best || d < best.d)) best = { d, sd, sl }; });
  if (!best) { const sd = st.stands[cart.stand], sl = sd.slots.find(x => x.cart === null) || sd.slots[0]; best = { sd, sl }; }
  best.sl.reserved = cart.id; cart.dropStand = best.sd.id; cart.dropSlot = best.sl.id;
  e.route = pathTo(D.prev, e.at, best.sd.key) || []; e.state = 'returning-cart';
}
function handOff(st, e, now) {                    // the item is at the packing station; the picker is free, a packer takes over
  const list = e.carry && e.carry.length ? e.carry : [e.task]; list.forEach(p => { p.status = 'packing'; p.packer = null; p.station = e.task.station; });
  e.carry = []; e.task = null; e.dest = null; e.state = 'idle'; e.nextMove = now + rnd(200, 900); releaseCart(st, e);
}
function assignPackers(st) {                      // an idle employee (from the rest room) goes to a station where an order waits to be packed
  if (!Object.keys(st.packSt).length) return;
  [...st.picks].reverse().filter(p => p.status === 'packing' && !p.packer).forEach(p => {
    const ps = st.packSt[p.station]; if (!ps) return;
    const D = dijkstra(st.g, ps.key); let b = null;
    st.workers.forEach(v => { if (!eligible(st, v, 'worker')) return; const o = offer(st, v, D, ps.key); if (o && (!b || o.cost < b.o.cost)) b = { v, o }; });
    if (!b) return;
    const { v, o } = b; unpark(st, v);
    v.state = 'to-pack'; v.task = p; v.route = o.route; v.waiting = false; p.packer = v.id;
    if (v.route.length) { const n0 = st.g.nodes[v.route[0]], dx = n0.x - v.x, dy = n0.y - v.y, L = Math.hypot(dx, dy) || 1; v.hx = dx / L; v.hy = dy / L; }
  });
}
function finishDrop(st, e, now) {
  const list = e.carry && e.carry.length ? e.carry : [e.task];
  const open = st.gates.filter(x => x.type === 'outbound' && x.status !== 'closed');
  const og = open.find(x => x.id === list[0].gate) || pick(open);
  list.forEach(p => {
    const bin = stock.get(p.code); if (bin) bin.sold += p.qty;
    if (og) { og.pallets += 1 + Math.floor(p.qty / 5); og.lastTs = now; if (Math.random() < .4) og.trucks++; p.gate = og.id; }
    p.status = 'done'; p.doneAt = now; st.doneTotal = (st.doneTotal || 0) + 1; st.cycleMsTotal = (st.cycleMsTotal || 0) + (now - p.createdAt);
  });
  st.fillVer++; e.carry = []; e.load = rnd(20, 240); e.task = null; e.dest = null; e.state = 'idle'; e.nextMove = now + rnd(200, 900);
  releaseCart(st, e);
}
function unpark(st, v) {                                  // leave the parking slot / rest room seat and stand on its road point
  if (v.parkSlot) { const sl = st.slots[v.parkSlot]; if (sl.users) sl.users = sl.users.filter(id => id !== v.id); else sl.vehicle = null; v.parkSlot = null; v.x = sl.nx; v.y = sl.ny; v.at = sl.key; }
  if (v.parkTarget) { const sl = st.slots[v.parkTarget]; if (sl.users) sl.users = sl.users.filter(id => id !== v.id); else sl.vehicle = null; v.parkTarget = null; }
}
function tryPark(st, e, now) {
  const free = Object.values(st.slots).filter(sl => sl.kind === kindOf(e) && (sl.users ? sl.users.length < 4 : !sl.vehicle)); if (!free.length) return false;
  const D = dijkstra(st.g, e.at); let best = null;
  free.forEach(sl => { const d = D.dist[sl.key]; if (d !== undefined) { const sc = d + (sl.users ? sl.users.length * 4 : 0); if (!best || sc < best.d) best = { d: sc, sl }; } });
  if (!best) return false;
  if (best.sl.users) best.sl.users.push(e.id); else best.sl.vehicle = e.id; e.parkTarget = best.sl.id; e.route = pathTo(D.prev, e.at, best.sl.key) || []; e.nextMove = now + 400;
  if (e.route.length) { const n0 = st.g.nodes[e.route[0]], dx = n0.x - e.x, dy = n0.y - e.y, L = Math.hypot(dx, dy) || 1; e.hx = dx / L; e.hy = dy / L; }
  return true;
}
function cancelWait(st, f) {                       // the driver cannot come after all: the order goes back to the queue
  const p = f.task; if (p) { p.status = 'pending'; p.vehicleId = null; delete st.bayLock[p.bay]; }
  (f.queue || []).forEach(q => { q.status = 'pending'; q.vehicleId = null; delete st.bayLock[q.bay]; }); f.queue = [];
  f.task = null; f.operatorId = null; if (f.state === 'await-driver') f.state = 'idle';
}
function board(st, e, now) {                       // the employee reached the forklift in its parking slot: gets on and drives to the item
  const f = st.vehicles.find(v => v.id === e.pendingDrive); e.pendingDrive = null; e.state = 'idle'; e.nextMove = now + 300;
  if (!f || f.state !== 'await-driver' || f.retire || !f.task) { if (f && f.operatorId === e.id) cancelWait(st, f); return; }
  const p = f.task, D = dijkstra(st.g, p.accessKey);
  unpark(st, f);
  const o = offer(st, f, D, p.accessKey); if (!o) { cancelWait(st, f); return; }
  e.drives = f.id; e.baseRole = e.baseRole || e.role; e.role = 'Forklift driver'; e.route = []; e.waiting = false; e.at = f.at; e.x = f.x; e.y = f.y;
  f.state = 'to-pick'; f.route = o.route; f.waiting = false; f.waitMs = 0;
  if (f.route.length) { const n0 = st.g.nodes[f.route[0]], dx = n0.x - f.x, dy = n0.y - f.y, L = Math.hypot(dx, dy) || 1; f.hx = dx / L; f.hy = dy / L; }
}
function disembark(st, f, now) {                   // the forklift is back in its slot: the driver gets off and walks to the rest room
  const d = st.workers.find(w => w.id === f.operatorId); f.operatorId = null; if (!d) return;
  const sl = st.slots[f.parkSlot];
  d.drives = null; d.role = d.baseRole || d.role; d.x = sl.nx; d.y = sl.ny; d.at = sl.key; d.route = []; d.state = 'idle'; d.waiting = false; d.nextMove = now + rnd(400, 1200); d.hx = d.hy = 0;
}
function stepVehicle(st, e, dt, now) {
  const g = st.g;
  if (e.parkSlot) { e.waiting = false; return; }                                       // parked: wait for a pick
  if (e.state === 'holding') { toGate(st, e, now, e.holdFrom || e.task.accessKey); if (e.state !== 'delivering') return; }
  if (e.state === 'packing') {                                                         // packing the order at the station
    if (now < e.dwell) { e.waiting = false; return; }
    toGate(st, e, now, st.packSt[e.task.station].key); if (e.state !== 'delivering') return;
  }
  if (e.state === 'picking') {
    if (now < e.dwell) { e.waiting = false; return; }
    const p = e.task, bin = stock.get(p.code);                                           // item collected
    bin.qty = Math.max(0, bin.qty - p.qty); st.fillVer++; delete st.bayLock[p.bay];
    (e.carry = e.carry || []).push(p); p.status = 'delivering';                          // collected: it travels with the picker
    if (e.queue && e.queue.length) {                                                       // batch: on to the next item
      const nx = e.queue.shift(), Dn = dijkstra(g, nx.accessKey);
      e.task = nx; e.route = pathFrom(Dn.prev, e.at, nx.accessKey) || []; e.state = 'to-pick'; e.waiting = false;
      if (e.route.length) { const n0 = g.nodes[e.route[0]], dx = n0.x - e.x, dy = n0.y - e.y, L = Math.hypot(dx, dy) || 1; e.hx = dx / L; e.hy = dy / L; }
      return;
    }
    startDelivery(st, e, now); if (e.state !== 'delivering') return;
  }
  if (e.state === 'dropping') { if (now >= e.dwell) { if (e.dest === 'station') handOff(st, e, now); else finishDrop(st, e, now); } return; }
  if (e.route.length) {
    const why = blocked(st, e, now);
    if (why) {
      e.waitMs += dt * 1000; e.waiting = e.waitMs > 1000;          // 'waiting' = standing still for over a second
      if (why === 'junction' && e.waitMs > TR.maxWaitMs) { e.forceJunction = now + TR.forceMs; e.waitMs = 0; st.traffic.forced++; }          // stale junction lock: go
      else if (e.waitMs > TR.maxWaitMs * 3) { e.forceAll = now + TR.forceMs; e.waitMs = 0; st.traffic.forced++; }                             // last resort for a circular wait
      return;
    }
    e.waiting = false; e.waitMs = 0;
    let rem = e.speed * dt;
    while (rem > 0 && e.route.length) {
      const n = g.nodes[e.route[0]], dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy);
      if (d > 1e-9) { e.hx = dx / d; e.hy = dy / d; }
      if (d <= rem) { e.x = n.x; e.y = n.y; e.at = e.route.shift(); rem -= d; } else { e.x += dx / d * rem; e.y += dy / d * rem; rem = 0; }
    }
  }
  if (!e.route.length) {                                                                // arrived
    if (e.state === 'to-cart') {                                                         // reached the stand: take the cart, push it to the bay
      const cart = st.carts[e.cartId], sd = st.stands[cart.stand], D = dijkstra(g, e.task.accessKey);
      cart.state = 'in-use'; const sl0 = sd.slots.find(x => x.cart === cart.id); if (sl0) sl0.cart = null; sd.carts = sd.slots.filter(x => x.cart).map(x => x.cart); e.route = pathFrom(D.prev, sd.key, e.task.accessKey) || []; e.state = 'to-pick';
      if (e.route.length) { const n0 = g.nodes[e.route[0]], dx = n0.x - e.x, dy = n0.y - e.y, L = Math.hypot(dx, dy) || 1; e.hx = dx / L; e.hy = dy / L; }
    }
    else if (e.state === 'returning-cart') {                                             // cart back in its stand
      const cart = st.carts[e.cartId], dsd = st.stands[cart.dropStand || cart.stand], dsl = dsd.slots.find(x => x.id === cart.dropSlot) || dsd.slots.find(x => !x.cart) || dsd.slots[0]; dsl.cart = cart.id; dsl.reserved = null; dsd.carts = dsd.slots.filter(x => x.cart).map(x => x.cart); cart.stand = dsd.id; cart.dropStand = null; cart.dropSlot = null; cart.hx = dsl.x; cart.hy = dsl.y; cart.state = 'stand'; cart.user = null; cart.x = cart.hx; cart.y = cart.hy; if (cart.retire) { cart.active = false; cart.retire = false; } e.cartId = null; e.state = 'idle'; e.nextMove = now + rnd(300, 1200);
    }
    else if (e.state === 'to-vehicle') board(st, e, now);
    else if (e.state === 'to-pick') { e.state = 'picking'; e.dwell = now + PK.dwellMs; e.task.status = 'picking'; }
    else if (e.state === 'to-pack') { e.state = 'packing'; e.dwell = now + PK.packing.packMs; e.task.status = 'packing'; }
    else if (e.state === 'delivering') { e.state = 'dropping'; e.dwell = now + (e.dest === 'station' ? PK.packing.dropMs : PK.dropMs); }
    else if (e.state === 'idle' && e.parkTarget) { const sl = st.slots[e.parkTarget], ix = sl.users ? Math.max(0, sl.users.indexOf(e.id)) : 0; e.x = sl.x + (sl.users ? (ix % 2) * .5 - .25 : 0); e.y = sl.y + (sl.users ? Math.floor(ix / 2) * .5 - .25 : 0); e.at = sl.key; e.parkSlot = sl.id; e.parkTarget = null; e.waiting = false; if (e.type === 'forklift' && e.operatorId) disembark(st, e, now); }   // pull into the slot; the driver gets off
    else if (e.state === 'idle' && now >= e.nextMove) {
      if (!tryPark(st, e, now)) {
        if (e.kind === 'w' && st.hasRest) e.nextMove = now + 1500;                       // no work: employees wait in the rest room (or at its door), they do not wander
        else { const dest = pick(g.park); const D = dijkstra(g, e.at); e.route = pathTo(D.prev, e.at, dest) || []; e.nextMove = now + rnd(300, 1200); }
      }
    }
  }
}
function stepWorker(st, e, dt, now) {
  const g = st.g; let rem = e.speed * dt;
  while (rem > 0 && e.route.length) {
    const n = g.nodes[e.route[0]], dx = n.x - e.x, dy = n.y - e.y, d = Math.hypot(dx, dy);
    if (d <= rem) { e.x = n.x; e.y = n.y; e.at = e.route.shift(); rem -= d; } else { e.x += dx / d * rem; e.y += dy / d * rem; rem = 0; }
  }
  if (!e.route.length && now >= e.nextMove) { const D = dijkstra(g, e.at); e.route = pathTo(D.prev, e.at, pick(g.park)) || []; e.nextMove = now + rnd(2000, 8000); }
}

function syncOperators(st) {                        // a forklift has a driver only while it works: the driver is an employee who came from the rest room and is shown as the forklift
  st.vehicles.forEach(f => { if (f.type === 'forklift' && f.operatorId) { const e = st.workers.find(w => w.id === f.operatorId); if (!e || (e.drives !== f.id && e.pendingDrive !== f.id)) f.operatorId = null; } });
  st.workers.forEach(e => { if (e.drives) { const f = st.vehicles.find(v => v.id === e.drives); if (!f || f.operatorId !== e.id) { e.drives = null; e.role = e.baseRole || e.role; } } });
  st.workers.forEach(e => { if (e.pendingDrive) { const f = st.vehicles.find(v => v.id === e.pendingDrive); if (!f || f.operatorId !== e.id) { e.pendingDrive = null; if (e.state === 'to-vehicle') { e.state = 'idle'; e.route = []; e.nextMove = Date.now() + 300; } } } });
  st.workers.forEach(e => { if (e.drives) { const f = st.vehicles.find(v => v.id === e.drives); if (f) { e.x = f.x; e.y = f.y; e.at = f.at; } } });
}
function removeRetired(st) {                      // fleet size was reduced: those marked 'retire' leave as soon as they are idle
  for (let i = st.workers.length - 1; i >= 0; i--) {
    const e = st.workers[i], f = e.drives && st.vehicles.find(v => v.id === e.drives);
    if (e.retire && e.state === 'idle' && !e.task && !e.cartId && (e.drives ? !f || (f.state === 'idle' && !f.task) : !e.route.length)) { unpark(st, e); st.workers.splice(i, 1); }
  }
  for (let i = st.vehicles.length - 1; i >= 0; i--) {
    const e = st.vehicles[i]; if (!(e.retire && e.state === 'idle' && !e.task)) continue;
    if (e.parkSlot) st.slots[e.parkSlot].vehicle = null; if (e.parkTarget) st.slots[e.parkTarget].vehicle = null;
    st.alerts = st.alerts.filter(a => a.vehicleId !== e.id); st.vehicles.splice(i, 1);
  }
}
function tick(dt) {
  const now = Date.now();
  for (const code in S) {
    const st = S[code];
    assign(st); assignPackers(st);
    // auto-generate picks
    if (CFG.simulate.orders && now - (st.lastAuto || 0) > PK.autoPicks.everyMs && st.picks.filter(p => p.status !== 'done').length < Math.min(PK.autoPicks.maxPending, (FLEET[st.w.code] || {}).maxOpenOrders || 99, Math.max(1, Math.ceil((st.vehicles.filter(v => !v.ext && !hasAlert(st, v)).length + st.workers.length * PK.workers.share) / PK.autoPicks.pickersPerOpenPick)))) {
      st.lastAuto = now;
      const small = Math.random() < PK.workers.share && st.reachShelf.length, c = pick(small ? st.reachShelf : st.reachBins), b = stock.get(c);       // some small shelf picks for the employees on foot
      const p0 = b && b.qty > 0 ? createPick(c, small ? rnd(1, PK.workers.maxQty) : rnd(1, 10), st) : null;
      if (p0 && (PK.autoPicks.cluster || 1) > 1 && Math.random() < (PK.autoPicks.clusterChance == null ? .5 : PK.autoPicks.clusterChance)) {       // a wave: more orders for bays close to the first one (they can be picked as one batch)
        const pool = small ? st.reachShelf : st.reachBins, near = [];
        for (let i = 0; i < 60 && near.length < PK.autoPicks.cluster - 1; i++) {
          const cc = pick(pool), bb = stock.get(cc); if (!bb || bb.qty <= 0 || cc === c) continue;
          const bc = bayCenter(st.w, bb.rack, bb.bay); if (Math.hypot(bc[0] - p0.bayC[0], bc[1] - p0.bayC[1]) <= BT.maxDistanceM * .7 && !near.includes(cc)) near.push(cc);
        }
        near.forEach(cc => createPick(cc, small ? rnd(1, PK.workers.maxQty) : rnd(1, 10), st, p0 && p0.orderNo));
      }
    }
    // stock movements: customer returns and count adjustments
    if (CFG.simulate.stockChanges && now - (st.lastMove || 0) > 7000) {
      st.lastMove = now; const b = stock.get(pick(st.binCodes));
      if (b) { if (Math.random() < .6) { const n = rnd(1, 4); b.qty = Math.min(b.capacity, b.qty + n); b.returned += n; } else { const n = rnd(-3, 3); const nq = Math.max(0, Math.min(b.capacity, b.qty + n)); b.adjusted += nq - b.qty; b.qty = nq; } st.fillVer++; }
    }
    // gate traffic (inbound trucks arrive, queues change)
    if (CFG.simulate.gateTraffic && now - (st.lastGate || 0) > 3500) {
      st.lastGate = now; const g2 = pick(st.gates.filter(x => x.status !== 'closed')) || {};
      if (g2.id) {
        if (g2.type === 'inbound') { g2.trucks++; g2.pallets += rnd(4, 24); }
        g2.queue = Math.max(0, Math.min(6, g2.queue + rnd(-1, 1))); g2.status = g2.queue >= 3 ? 'busy' : 'open'; g2.lastTs = now;
      }
    }
    // vehicles: robots first drain the battery; vehicles with a task move first so they win junctions
    const order = [...st.vehicles].sort((a, b) => (b.task ? 1 : 0) - (a.task ? 1 : 0));
    order.forEach(e => {
      if (!e.ext && e.type === 'agv' && e.battery != null) { e.battery -= dt * .06; if (e.battery < 10) e.battery = 100; e.fleetState = e.battery < 25 ? 'Charging' : 'In fleet'; }
      if (!e.ext) stepVehicle(st, e, dt, now);
    });
    st.workers.forEach(e => { if (!e.ext && !e.drives) stepVehicle(st, e, dt, now); });                // employees walk on the same go / come roads
    st.vehicles.concat(st.workers).forEach(e => { if (!e.ext) smoothOffset(st, e, dt); });
    syncOperators(st); removeRetired(st);
    if (CFG.externalTimeoutSeconds > 0) {                                                  // pushed rows that were not refreshed in time disappear
      const lim = CFG.externalTimeoutSeconds * 1000, fresh = v => !v.ext || now - (v.extTs || now) <= lim;
      st.vehicles = st.vehicles.filter(fresh); st.workers = st.workers.filter(fresh);
      st.alerts = st.alerts.filter(a => st.vehicles.some(v => v.id === a.vehicleId) || st.workers.some(v => v.id === a.vehicleId));
    }
    st.traffic.waiting = st.vehicles.filter(v => v.waiting).length;
  }
}

/* ---------- fleet management: counts and identities can be read and changed while the server runs ---------- */
const parkCap = (st, k) => (st.w.parking || []).filter(p => p.kind === k).reduce((a, p) => a + p.slots.length, 0);
function fleetInfo(st) {
  const live = a => a.filter(e => !e.retire), carts = Object.values(st.carts);
  return { warehouse: st.w.code,
    counts: { employees: live(st.workers).length, drivers: st.workers.filter(e => e.drives).length, walkers: live(st.workers).filter(e => !e.drives).length, forklifts_without_driver: live(st.vehicles).filter(v => v.type === 'forklift' && !v.parkSlot && v.state !== 'idle' && !v.operatorId).length, forklifts: live(st.vehicles).filter(v => v.type === 'forklift').length, robots: live(st.vehicles).filter(v => v.type === 'agv').length, carts: carts.filter(c => c.active && !c.retire).length },
    capacity: { employees: 500, forklifts: parkCap(st, 'forklift'), robots: parkCap(st, 'robot'), carts: carts.length } };
}
function parkNew(st, e) {
  const free = Object.values(st.slots).find(sl => sl.kind === kindOf(e) && (sl.users ? sl.users.length < 4 : !sl.vehicle));
  if (free) { if (free.users) free.users.push(e.id); else free.vehicle = e.id; e.parkSlot = free.id; e.at = free.key; e.x = free.x; e.y = free.y; e.route = []; }
}
function adjust(st, list, pred, target, addFn) {
  const cur = list.filter(e => pred(e) && !e.retire);
  if (target > cur.length) {
    let need = target - cur.length;
    list.filter(e => pred(e) && e.retire).forEach(e => { if (need > 0) { e.retire = false; need--; } });      // still leaving: ask them to stay
    for (; need > 0; need--) { const e = addFn(); parkNew(st, e); }
  } else if (target < cur.length) {
    const busy = e => (e.drives ? 2 : e.state === 'idle' && !e.task ? 0 : 1);
    cur.slice().sort((a, b) => busy(a) - busy(b) || b.number - a.number).slice(0, cur.length - target).forEach(e => { e.retire = true; });   // idle ones leave first, busy ones when they are done
  }
}
function setFleet(st, want) {
  const info = fleetInfo(st), errors = [], n = {};
  [['employees', 'employees'], ['forklifts', 'forklifts'], ['robots', 'robots'], ['carts', 'carts']].forEach(([k]) => {
    if (want[k] === undefined) return;
    const v = Math.round(+want[k]);
    if (!Number.isFinite(v) || v < 0) { errors.push(k + ' must be a number, 0 or more'); return; }
    if (v > info.capacity[k]) { errors.push(k + ': ' + v + ' is more than the capacity ' + info.capacity[k] + (k === 'forklifts' || k === 'robots' ? ' (parking slots)' : k === 'carts' ? ' (cart stand slots)' : '')); return; }
    n[k] = v;
  });
  if (errors.length) return { ok: false, errors, ...info };
  if (n.employees !== undefined) adjust(st, st.workers, () => true, n.employees, st.add.employee);
  if (n.forklifts !== undefined) adjust(st, st.vehicles, e => e.type === 'forklift', n.forklifts, st.add.forklift);
  if (n.robots !== undefined) adjust(st, st.vehicles, e => e.type === 'agv', n.robots, st.add.robot);
  if (n.carts !== undefined) {
    const all = Object.values(st.carts).sort((a, b) => a.number - b.number), active = all.filter(c => c.active && !c.retire);
    if (n.carts > active.length) {
      let need = n.carts - active.length;
      all.filter(c => c.retire).forEach(c => { if (need > 0) { c.retire = false; need--; } });
      all.filter(c => !c.active).forEach(c => { if (need > 0) { c.active = true; need--; } });
    } else {
      let drop = active.length - n.carts;
      active.slice().reverse().forEach(c => { if (drop > 0) { if (c.state === 'stand') c.active = false; else c.retire = true; drop--; } });
    }
  }
  return { ok: true, ...fleetInfo(st) };
}
const entityList = st => [
  ...st.workers.map(e => ({ kind: 'employee', id: e.id, code: e.code, number: e.number, name: nameOf(e), role: e.role, shift: e.shift, status: e.retire ? 'leaving' : e.drives ? 'driving ' + ((st.vehicles.find(v => v.id === e.drives) || {}).code || '') : e.state })),
  ...st.vehicles.map(e => ({ kind: e.type === 'agv' ? 'robot' : 'forklift', id: e.id, code: e.code, number: e.number, name: nameOf(e), model: e.model, status: e.retire ? 'leaving' : e.parkSlot ? 'parked' : e.state })),
  ...Object.values(st.carts).map(c => ({ kind: 'cart', id: c.id, code: c.code, number: c.number, name: nameOf(c), stand: c.stand, status: !c.active ? 'removed' : c.state }))
];

/* lane offset: where the marker stands across the road. It used to change at once when the direction reversed (for example after an item was collected),
   which looked like a jump to the other lane; now it moves there gradually, like a turn. */
function laneTarget(st, e) {
  if (e.ext || e.parkSlot) return [0, 0];
  if (e.state === 'picking' && e.task && e.task.dir) { const d = e.task.dir; return st.leftHand ? [d[1] * TR.laneOffsetM, -d[0] * TR.laneOffsetM] : [-d[1] * TR.laneOffsetM, d[0] * TR.laneOffsetM]; }
  return st.leftHand ? [(e.hy || 0) * TR.laneOffsetM, -(e.hx || 0) * TR.laneOffsetM] : [-(e.hy || 0) * TR.laneOffsetM, (e.hx || 0) * TR.laneOffsetM];
}
function smoothOffset(st, e, dt) {
  const t = laneTarget(st, e);
  if (e.parkSlot || e.ox == null) { e.ox = t[0]; e.oy = t[1]; return; }
  const dx = t[0] - e.ox, dy = t[1] - e.oy, d = Math.hypot(dx, dy), step = 1.3 * dt;                 // 1.3 m per second sideways
  if (d <= step) { e.ox = t[0]; e.oy = t[1]; } else { e.ox += dx / d * step; e.oy += dy / d * step; }
}
/* HIDE_PHONES=1: employee mobile numbers never leave the server (they are personal data) */
function snapshot(code) {
  const s = snapshotRaw(code); if (!s || !CFG.security.hidePhones) return s;
  const strip = r => { if (r.phone !== undefined) delete r.phone; if (r.operator && r.operator.phone !== undefined) { r.operator = { ...r.operator }; delete r.operator.phone; } return r; };
  s.vehicles = s.vehicles.map(r => strip({ ...r })); s.workers = s.workers.map(r => strip({ ...r })); return s;
}
function snapshotRaw(code) {
  const st = S[code]; if (!st) return null;
  const off = e => (e.ext || e.parkSlot) ? [0, 0] : (e.ox == null ? laneTarget(st, e) : [e.ox, e.oy]);
  const offOld = e => {
    if (e.ext || e.parkSlot) return [0, 0];
    if (e.state === 'picking' && e.task && e.task.dir) { const d = e.task.dir; return st.leftHand ? [d[1] * TR.laneOffsetM, -d[0] * TR.laneOffsetM] : [-d[1] * TR.laneOffsetM, d[0] * TR.laneOffsetM]; }   // picking: stand on the GO road (dashed) of that aisle
    return st.leftHand ? [(e.hy || 0) * TR.laneOffsetM, -(e.hx || 0) * TR.laneOffsetM] : [-(e.hy || 0) * TR.laneOffsetM, (e.hx || 0) * TR.laneOffsetM];      // keep left (1) or keep right (0) of the direction of travel
  };
  const STEP = { 'to-cart': 'Fetching a cart', 'returning-cart': 'Taking the cart to a free stand', 'to-pick': 'Going to pick', picking: 'Picking now', delivering: null, dropping: null, holding: 'Waiting for an open gate', 'to-pack': 'Going to pack', packing: 'Packing now' };
  const taskOf = e => { const t = e.task || e.extTask; return t ? { id: t.id, sku: t.sku, item: t.item, qty: t.qty, location: t.bay || t.code, status: t.status, carrying: ['delivering', 'dropping', 'holding', 'packing'].includes(e.state),
    step: STEP[e.state] || (e.dest === 'station' ? 'Taking it to packing' : 'Carrying to the gate') } : null; };
  const brief = p => ({ id: p.id, sku: p.sku, item: p.item, qty: p.qty, location: p.bay, x: p.bayC[0], y: p.bayC[1], status: p.status, ...(p.orderNo ? { orderNo: p.orderNo } : {}), ...(p.batchNo ? { batchNo: p.batchNo } : {}) });
  const batchOf = (no, e) => { if (!no) return null; const all = st.picks.filter(p => p.batchNo === no); return { no, size: Math.max(all.length, 1), done: all.filter(p => p.collected).length }; };
  const navExt = e => {                                      // a unit driven by YOUR backend: the queue it was given with POST /api/picks/assign
    const q = (e.extQueue || []).filter(p => p.status !== 'done' && !p.collected); if (!q.length) return e.extBatch ? { batch: { no: e.extBatch, size: e.extBatchSize || 1, done: 0 } } : {};
    const o = { next: brief(q[0]), queue: q.slice(1).map(brief) }; if (e.extHeading != null) o.heading = e.extHeading;
    const bno = q[0].batchNo || e.extBatch || null; if (bno) o.batch = batchOf(bno, e);
    if (RT.include) {
      const g = st.g, pts = [[+e.x.toFixed(2), +e.y.toFixed(2)], q[0].access.slice()]; let last = q[0].accessKey;
      q.slice(1).forEach(n => { const D = dijkstra(g, n.accessKey), path = pathFrom(D.prev, last, n.accessKey) || []; path.forEach(k => { const nd = g.nodes[k]; if (nd && pts.length < RT.maxPoints) pts.push([nd.x, nd.y]); }); last = n.accessKey; });
      let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      o.route = pts; o.distanceM = Math.round(len * 10) / 10;
    }
    return o;
  };
  const navOf = e => {                                      // heading, next item, the rest of the batch, the line to follow and the time it takes
    if (e.ext) return navExt(e);
    if (e.parkSlot) return {};
    const o = {}, hd = (e.hx || e.hy) ? Math.round((Math.atan2(e.hx, -e.hy) * 180 / Math.PI + 360) % 360) : null; if (hd != null) o.heading = hd;
    const todo = (e.task && ['to-pick', 'to-cart', 'picking'].includes(e.state) ? [e.task] : []).concat(e.queue || []);   // items that are not collected yet
    if (todo.length) { o.next = brief(todo[0]); o.queue = todo.slice(1).map(brief); }
    const bno = (todo[0] && todo[0].batchNo) || ((e.carry || [])[0] && e.carry[0].batchNo) || null; if (bno) o.batch = batchOf(bno, e);
    if (e.carry && e.carry.length) o.carrying = e.carry.length;
    if (RT.include && ((e.route && e.route.length) || todo.length)) {
      const g = st.g, pts = [[+e.x.toFixed(2), +e.y.toFixed(2)]]; let len = 0, last = e.at, prev = pts[0];
      const add = k => { const n = g.nodes[k]; if (!n || pts.length >= RT.maxPoints) return false; pts.push([n.x, n.y]); return true; };
      (e.route || []).forEach(k => { if (add(k)) { last = k; } });
      for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      o.distanceM = Math.round(len * 10) / 10; if (e.speed) o.etaSeconds = Math.round(len / e.speed);
      (e.queue || []).forEach(q => { const D = dijkstra(g, q.accessKey), path = pathFrom(D.prev, last, q.accessKey) || []; path.forEach(add); last = q.accessKey; });
      o.route = pts;
    }
    return o;
  };
  const ev = e => ({ ...(e.badge ? { badge: e.badge } : {}), ...(e.ext && e.extOrder ? { order: e.extOrder } : {}), id: e.id, x: +(e.x + off(e)[0]).toFixed(2), y: +(e.y + off(e)[1]).toFixed(2), code: e.code, name: nameOf(e), number: e.number, ...(e.role ? { role: e.role, shift: e.shift, phone: phoneOf(e) } : {}), ...(e.type === 'forklift' ? { model: e.model } : {}), label: (e.ext && e.load != null && e.load !== '' && e.load !== 0) ? String(e.load) : (e.task || e.extTask) ? String((e.task || e.extTask).qty) : (e.type === 'agv' && e.battery != null ? Math.round(e.battery) + '%' : ''), task: taskOf(e), note: e.state === 'to-vehicle' ? 'Going to take forklift ' + ((st.vehicles.find(v => v.id === e.pendingDrive) || {}).code || '') : e.state === 'returning-cart' ? 'Taking the cart to ' + (st.stands[(st.carts[e.cartId] || {}).dropStand] || { name: 'a free stand' }).id : null, cart: e.cartId || null, cartCode: e.cartId && st.carts[e.cartId] ? st.carts[e.cartId].code : null, type: e.type, status: e.parkSlot ? 'parked' : e.waiting ? 'waiting' : e.state,
    ...(e.type === 'agv' ? { battery: e.battery != null ? Math.round(e.battery) : undefined, fleetState: e.fleetState, mode: e.mode, model: e.model } : {}),
    alert: st.alerts.some(a => a.vehicleId === e.id), ...navOf(e) });
  const open = st.picks.filter(p => p.status !== 'done');
  const cartList = Object.values(st.carts).filter(c => c.active || c.state !== 'stand').map(c => {
    const u = c.user && st.workers.find(w => w.id === c.user);
    if (u && c.state === 'in-use') { const o = off(u); c.x = u.x + o[0] - (u.hx || 0) * PK.workers.cart.followDistanceM; c.y = u.y + o[1] - (u.hy || 0) * PK.workers.cart.followDistanceM; c.dirx = u.hx || 0; c.diry = u.hy || 0; }
    else if (u && c.state === 'reserved') { /* waits in the stand until the employee arrives */ }
    return { id: c.id, code: c.code, number: c.number, name: nameOf(c), stand: c.stand, userName: u ? nameOf(u) : null, userCode: u ? u.code : null, hx: c.dirx || 0, hy: c.diry || 0, x: +c.x.toFixed(2), y: +c.y.toFixed(2), status: c.state === 'stand' || c.state === 'reserved' ? 'stand' : 'in-use', user: c.user, task: u ? taskOf(u) : null };
  });
  return { ts: Date.now(), warehouse: code, fillVer: st.fillVer, traffic: { country: st.country, leftHand: st.leftHand }, gates: st.gates, carts: cartList,
    workers: st.workers.filter(w => !w.drives).map(ev), vehicles: st.vehicles.map(e => { const o = ev(e), d = e.operatorId && st.workers.find(w => w.id === e.operatorId && w.drives === e.id); return e.type === 'forklift' ? { ...o, operator: (e.ext && e.operator) ? e.operator : d ? { code: d.code, name: nameOf(d), role: d.baseRole || d.role, shift: d.shift, phone: phoneOf(d) } : null } : o; }),
    alerts: st.alerts.map(a => { const v = st.vehicles.find(x => x.id === a.vehicleId); return { ...a, x: v ? +v.x.toFixed(2) : null, y: v ? +v.y.toFixed(2) : null }; }),
    picks: st.picks.slice(0, 15).map(p => { const pv = st.vehicles.concat(st.workers).find(x => x.id === p.vehicleId); return { ...p, accessKey: undefined, picker: pv ? { code: pv.code, name: nameOf(pv) } : null }; }),
    stats: { employees: st.workers.filter(w => !w.retire).length, drivers: st.workers.filter(w => w.drives).length, workers: st.workers.filter(w => !w.drives).length, vehicles: st.vehicles.length, alerts: st.alerts.length, picksOpen: open.length, picksDone: st.picks.length - open.length, parked: st.vehicles.filter(v => v.parkSlot).length, trafficWaiting: st.traffic.waiting, trafficForced: st.traffic.forced } };
}

/* ---------- HTTP ---------- */
const clients = new Set();
const mime = { '.ico': 'image/x-icon', '.png': 'image/png', '.webmanifest': 'application/manifest+json; charset=utf-8', '.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.map': 'application/json; charset=utf-8' };
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': CFG.security.corsOrigin, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', Vary: 'Origin' }); res.end(JSON.stringify(obj)); };
const body = req => new Promise((ok, no) => { let b = ''; req.on('data', c => { b += c; if (b.length > CFG.security.maxBodyBytes) { req.destroy(); no(new Error('request body too large')); } }); req.on('end', () => { try { ok(b ? JSON.parse(b) : {}); } catch (e) { no(new Error('invalid JSON')); } }); });
const binRow = c => { const l = stock.get(c); return l ? { code: l.code, warehouse: l.warehouse, rack: l.rack, bay: l.bay, shelf: l.shelf, bin: l.bin, sku: l.sku, item: l.item, qty: l.qty, capacity: l.capacity, level: levelOf(l.qty, l.capacity), sold: l.sold, returned: l.returned, adjusted: l.adjusted } : null; };
const emptyRow = (code, s, b) => { const m = code.match(/^([A-Z0-9]+)-(R\d+)-/); const cap = CAP[rackType[m[1] + '-' + m[2]]] || 0; return { code, shelf: s, bin: b, sku: null, item: null, qty: 0, capacity: cap, level: 'empty', sold: 0, returned: 0, adjusted: 0 }; };
// per-bay stock summary for map colours + tooltips
function fillMap(w) {
  const st = S[w], out = {};
  st.w.racks.forEach(r => { const cap = CAP[r.type]; for (let i = 1; i <= r.bays; i++) {
    const base = `${w}-${r.id}-BY${pad(i)}`, bins = []; let q = 0, used = 0, sold = 0, ret = 0, adj = 0; const per = {};
    for (let s = 1; s <= 4; s++) for (let b = 1; b <= 2; b++) { const l = stock.get(`${base}-S${s}-BN${b}`);
      if (l) { bins.push([l.qty, cap, l.sold, l.returned, l.sku]); q += l.qty; sold += l.sold; ret += l.returned; adj += l.adjusted; if (l.qty > 0) { used++; per[l.sku] = (per[l.sku] || 0) + l.qty; } }
      else bins.push([0, cap, 0, 0, null]); }
    out[base] = { q, cap: cap * 8, used, sold, ret, adj, bins: bins.map(x => [x[0], x[1], x[2], x[3], 0, x[4] ? 1 : 0]), items: Object.entries(per).sort((a, b) => b[1] - a[1]).slice(0, 4) };
  } });
  return out;
}

/* ---------- security helpers, report ---------- */
const hits = new Map(); setInterval(() => { const t = Date.now(); hits.forEach((h, k) => { if (t - h.t > 60000) hits.delete(k); }); }, 60000).unref();
const crypto = require('crypto');
function keyOk(req, url) {
  const given = String(req.headers['x-api-key'] || (req.method === 'GET' ? url.searchParams.get('key') : '') || ''), a = Buffer.from(given), b = Buffer.from(CFG.apiKey);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function report(codes) {
  return { generatedAt: new Date().toISOString(), mode: CFG.mode, warehouses: codes.filter(c => S[c]).map(c => {
    const st = S[c], byStatus = {}, lv = { full: 0, half: 0, low: 0, critical: 0, empty: 0 }; let bins = 0;
    st.picks.forEach(p => { byStatus[p.status] = (byStatus[p.status] || 0) + 1; });
    stock.forEach(l => { if (l.warehouse === c) { bins++; lv[levelOf(l.qty, l.capacity)]++; } });
    const done = st.doneTotal || 0;
    return { warehouse: c, name: st.w.name, picks: { recent: st.picks.length, byStatus, doneSinceStart: done, averageCycleSeconds: done ? Math.round(st.cycleMsTotal / done / 100) / 10 : null },
      stock: { bins, byLevel: lv }, gates: st.gates.map(g => ({ id: g.id, type: g.type, status: g.status, trucks: g.trucks, pallets: g.pallets, queue: g.queue })), fleet: fleetInfo(st).counts };
  }) };
}

/* ---------- saved state (optional): stock, gate counters and names survive a restart ---------- */
const STATE_FILE = CFG.state.file ? path.resolve(root, CFG.state.file) : '';
const orig = new Map(locs.map(l => [l.code, [l.qty, l.sold, l.returned, l.adjusted, l.sku]]));
let lastSaved = '';
function buildState() {
  const changed = {}, extra = {};
  stock.forEach((l, k) => { const o = orig.get(k), cur = [l.qty, l.sold, l.returned, l.adjusted, l.sku]; if (!o) extra[k] = l; else if (cur.some((v, i) => v !== o[i])) changed[k] = cur; });
  const gates = {}; Object.values(S).forEach(st => st.gates.forEach(g => { gates[g.id] = { trucks: g.trucks, pallets: g.pallets, queue: g.queue, status: g.status, reason: g.reason }; }));
  return { version: 1, changed, extra, gates, names: idNames };
}
function saveState() {
  if (!STATE_FILE) return;
  try { const txt = JSON.stringify(buildState()); if (txt === lastSaved) return; fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true }); fs.writeFileSync(STATE_FILE + '.tmp', txt); fs.renameSync(STATE_FILE + '.tmp', STATE_FILE); lastSaved = txt; }
  catch (e) { console.error('could not save state:', e.message); }
}
function loadState() {
  if (!STATE_FILE || !fs.existsSync(STATE_FILE)) return;
  try {
    const st = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    Object.entries(st.changed || {}).forEach(([k, v]) => { const l = stock.get(k); if (l) { l.qty = v[0]; l.sold = v[1]; l.returned = v[2]; l.adjusted = v[3]; if (v[4] !== l.sku) { l.sku = v[4]; l.item = itemName.get(v[4]) || l.item; } } });
    Object.entries(st.extra || {}).forEach(([k, l]) => { stock.set(k, l); if (S[l.warehouse] && !S[l.warehouse].binCodes.includes(k)) S[l.warehouse].binCodes.push(k); });
    Object.values(S).forEach(w => w.gates.forEach(g => { const x = (st.gates || {})[g.id]; if (x) Object.assign(g, x); }));
    Object.assign(idNames, st.names || {}); Object.values(S).forEach(w => { w.fillVer++; });
    lastSaved = JSON.stringify(buildState()); console.log('state loaded from ' + STATE_FILE);
  } catch (e) { console.error('could not read state file (ignored):', e.message); }
}
loadState();
if (STATE_FILE) { setInterval(saveState, Math.max(1, CFG.state.saveEverySeconds) * 1000).unref(); ['SIGINT', 'SIGTERM'].forEach(sig => process.on(sig, () => { saveState(); process.exit(0); })); }

/* headers for every page: no sniffing, no framing by other sites, no referrer, and a Content-Security-Policy (the pages load only their own scripts; Google Fonts is the only outside host) */
const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'no-referrer', 'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'"
};
const PRIVATE_FILES = new Set(['data/server.json']);        // settings of the server are not downloadable (the map gets what it needs from /api/layout)
const MAX_STREAMS = +process.env.MAX_STREAMS || 200, MAX_ROWS = 2000, MAX_UNITS = 5000;
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'), p = url.pathname, wh = url.searchParams.get('warehouse') || whs[0].code;
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': CFG.security.corsOrigin, 'X-Content-Type-Options': 'nosniff', Vary: 'Origin', 'Access-Control-Allow-Headers': 'Content-Type, X-Api-Key', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' }); return res.end(); }
  try {
    if (p === '/favicon.ico' || p === '/favicon.svg' || p === '/apple-touch-icon.png') { const [fn, ty] = p === '/favicon.svg' ? ['favicon.svg', 'image/svg+xml'] : p === '/favicon.ico' ? ['favicon.ico', 'image/x-icon'] : ['apple-touch-icon.png', 'image/png']; res.writeHead(200, { ...SEC_HEADERS, 'Content-Type': ty, 'Cache-Control': 'public, max-age=86400' }); return res.end(fs.readFileSync(path.join(root, 'src', fn))); }
    if (p === '/api/health') return send(res, 200, { ok: true, name: PKG.name, version: PKG.version, mode: CFG.mode, uptimeSeconds: Math.round(process.uptime()), warehouses: whs.length, apiKeyRequired: !!CFG.apiKey, persistence: !!STATE_FILE, rateLimitPerMinute: CFG.security.rateLimitPerMinute });
    if (p.startsWith('/api/')) {
      const lim = CFG.security.rateLimitPerMinute, ip = req.socket.remoteAddress || '?';
      if (lim > 0 && p !== '/api/stream') {                                                 // simple per-address limit
        const t = Date.now(); let h = hits.get(ip); if (!h || t - h.t > 60000) { h = { t, n: 0 }; hits.set(ip, h); }
        if (++h.n > lim) { res.writeHead(429, { 'Content-Type': 'application/json', 'Retry-After': String(Math.max(1, Math.ceil((h.t + 60000 - t) / 1000))), 'Access-Control-Allow-Origin': CFG.security.corsOrigin }); return res.end(JSON.stringify({ error: 'too many requests' })); }
      }
      if (CFG.apiKey && (req.method === 'POST' || CFG.security.protectReads) && !keyOk(req, url)) return send(res, 401, { error: 'missing or wrong X-Api-Key' });
    }
    if (p === '/api/report') return send(res, 200, report(p === '/api/report' && url.searchParams.get('warehouse') ? [url.searchParams.get('warehouse')] : Object.keys(S)));
    /* Your backend decides who picks what:  POST /api/picks/assign {id, entityId}  ->  the unit gets the item in its queue (next pick, route line, tooltip)
       POST /api/picks/picked {id, entityId?}  ->  the item is taken out of the bin; the unit moves on to the NEXT item of its queue (or becomes free) */
    if ((p === '/api/picks/assign' || p === '/api/picks/picked') && req.method === 'POST') {
      const b = await body(req), st = S[b.warehouse || wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' });
      const pk = st.picks.find(x => x.id === b.id); if (!pk) return send(res, 404, { error: 'unknown pick id' });
      const eid = String(b.entityId != null ? b.entityId : pk.vehicleId || ''), en = st.vehicles.concat(st.workers).find(x => x.id === eid || x.code === eid);
      if (p === '/api/picks/assign') {
        if (!en) return send(res, 404, { error: 'entityId is not a known employee, forklift or robot (send it first with POST /api/live)' });
        if (!en.ext) return send(res, 409, { error: 'this unit is run by the built-in simulator; only units sent with POST /api/live can be assigned' });
        if (pk.collected || pk.status === 'done') return send(res, 409, { error: 'this pick is already collected' });
        if (pk.vehicleId && pk.vehicleId !== en.id) { const old = st.vehicles.concat(st.workers).find(x => x.id === pk.vehicleId); if (old && old.extQueue) old.extQueue = old.extQueue.filter(x => x.id !== pk.id); }
        en.extQueue = en.extQueue || []; if (!en.extQueue.some(x => x.id === pk.id)) en.extQueue.push(pk);
        if (b.batch) pk.batchNo = String(b.batch).replace(/[<>]/g, '').slice(0, 24);
        pk.status = 'assigned'; pk.vehicleId = en.id; st.bayLock[pk.bay] = pk.id;
        if (!b.batch && en.extQueue.length > 1) { const no = (en.extQueue.find(x => x.batchNo) || {}).batchNo || 'BT-' + pad(++batchSeq, 4); en.extQueue.forEach(x => { if (!x.batchNo) x.batchNo = no; }); }
        const t = en.extQueue[0]; en.extTask = { id: t.id, sku: t.sku, item: t.item, qty: t.qty, bay: t.bay, status: 'to-pick' };
        return send(res, 200, { id: pk.id, entityId: en.id, orderNo: pk.orderNo, batchNo: pk.batchNo, next: en.extQueue[0].id, queue: en.extQueue.map(x => x.id) });
      }
      if (pk.collected) return send(res, 409, { error: 'this pick was already marked as picked' });
      pk.collected = true; pk.status = 'delivering'; const bin = stock.get(pk.code); if (bin) bin.qty = Math.max(0, bin.qty - pk.qty); st.fillVer++; delete st.bayLock[pk.bay];
      let next = null;
      if (en && en.extQueue) { en.extQueue = en.extQueue.filter(x => x.id !== pk.id); const n = en.extQueue.find(x => !x.collected); next = n ? n.id : null;
        en.extTask = n ? { id: n.id, sku: n.sku, item: n.item, qty: n.qty, bay: n.bay, status: 'to-pick' } : null; if (!n) en.state = 'idle'; }
      if (b.done) { pk.status = 'done'; pk.doneAt = Date.now(); st.doneTotal = (st.doneTotal || 0) + 1; st.cycleMsTotal = (st.cycleMsTotal || 0) + (pk.doneAt - pk.createdAt); }
      return send(res, 200, { id: pk.id, status: pk.status, entityId: en ? en.id : null, next, queue: en && en.extQueue ? en.extQueue.map(x => x.id) : [] });
    }
    if (p === '/api/picks/update' && req.method === 'POST') {
      const b = await body(req), st = S[b.warehouse || wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' });
      const pk = st.picks.find(x => x.id === b.id); if (!pk) return send(res, 404, { error: 'unknown pick id' });
      if (!['pending', 'assigned', 'picking', 'delivering', 'packing', 'dispatching', 'done'].includes(b.status)) return send(res, 400, { error: 'status must be pending, assigned, picking, delivering, packing, dispatching or done' });
      if (['delivering', 'packing', 'dispatching', 'done'].includes(b.status) && !pk.collected) { pk.collected = true; const bin = stock.get(pk.code); if (bin) bin.qty = Math.max(0, bin.qty - pk.qty); st.fillVer++; delete st.bayLock[pk.bay]; }   // the item has left the bin
      pk.status = b.status; if (b.vehicleId !== undefined) pk.vehicleId = b.vehicleId; if (b.status === 'done') { pk.doneAt = Date.now(); st.doneTotal = (st.doneTotal || 0) + 1; st.cycleMsTotal = (st.cycleMsTotal || 0) + (pk.doneAt - pk.createdAt); st.fillVer++; }
      return send(res, 200, { id: pk.id, status: pk.status });
    }
    if (p === '/api/restrooms') { const all = rd('rest-rooms.json'); return send(res, 200, wh && S[wh] ? all.filter(r => r.warehouse === wh) : all); }
    if (p === '/api/rules') return send(res, 200, RULES);
    if (p === '/api/layout') return send(res, 200, { warehouses: whs, rackTypes: types, items, laneOffsetM: TR.laneOffsetM, ui: CFG.ui, uiByWarehouse: CFG.uiByWarehouse });
    if (p === '/api/live' && req.method === 'GET') { const s = snapshot(wh); return s ? send(res, 200, s) : send(res, 404, { error: 'unknown warehouse' }); }
    if (p === '/api/stream') {
      if (!S[wh]) return send(res, 404, { error: 'unknown warehouse' });
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive', 'Access-Control-Allow-Origin': CFG.security.corsOrigin, 'X-Content-Type-Options': 'nosniff', Vary: 'Origin' });
      if (clients.size >= MAX_STREAMS) return send(res, 503, { error: 'too many live streams' });
      const c = { res, wh }; clients.add(c); res.write('retry: 2000\n\n'); res.write('data: ' + JSON.stringify(snapshot(wh)) + '\n\n');
      req.on('close', () => clients.delete(c)); return;
    }
    if (p === '/api/fill') { if (!S[wh]) return send(res, 404, { error: 'unknown warehouse' }); return send(res, 200, { version: S[wh].fillVer, bays: fillMap(wh) }); }
    if (p === '/api/movements' && req.method === 'POST') {
      const b = await body(req), l = stock.get(b.code), n = Math.round(+b.qty);
      if (!l && !/^W\d+-R\d+-BY\d+-S[1-4]-BN[12]$/.test(b.code || '')) return send(res, 404, { error: 'unknown bin code' });
      if (!Number.isFinite(n) || n === 0 || !['return', 'adjust', 'sale', 'receive'].includes(b.type)) return send(res, 400, { error: 'type (return|adjust|sale|receive) and non-zero qty required' });
      let bin = l; const sku = b.sku;
      if (!bin) { if (!/^ITM-\d+$/.test(sku || '') || !itemName.has(sku)) return send(res, 400, { error: 'empty bin: sku required' }); const e = emptyRow(b.code, 0, 0); const m2 = b.code.match(/^(W\d+)-(R\d+)-BY(\d+)-S(\d)-BN(\d)$/);
        bin = { code: b.code, warehouse: m2[1], rack: m2[2], bay: +m2[3], shelf: +m2[4], bin: +m2[5], sku, item: itemName.get(sku), qty: 0, capacity: e.capacity, sold: 0, returned: 0, adjusted: 0 }; stock.set(b.code, bin); }
      const a = Math.abs(n);
      if (b.type === 'sale') { if (bin.qty < a) return send(res, 409, { error: 'not enough stock' }); bin.qty -= a; bin.sold += a; }
      else if (b.type === 'return') { if (bin.qty + a > bin.capacity) return send(res, 409, { error: 'over capacity' }); bin.qty += a; bin.returned += a; }
      else if (b.type === 'receive') { if (bin.qty + a > bin.capacity) return send(res, 409, { error: 'over capacity' }); bin.qty += a; }
      else { const nq = bin.qty + n; if (nq < 0 || nq > bin.capacity) return send(res, 409, { error: 'adjust out of range' }); bin.qty = nq; bin.adjusted += n; }
      if (S[bin.warehouse]) { S[bin.warehouse].fillVer++; if (!S[bin.warehouse].binCodes.includes(bin.code)) S[bin.warehouse].binCodes.push(bin.code); }
      return send(res, 200, binRow(bin.code));
    }
    if (p === '/api/traffic' && req.method === 'GET') return send(res, 200, { warehouses: Object.values(S).map(st => ({ warehouse: st.w.code, country: st.country, countryName: (COUNTRIES[st.country] || {}).name, leftHand: st.leftHand })), countries: Object.fromEntries(Object.entries(COUNTRIES).filter(([k]) => k[0] !== '_')) });
    if (p === '/api/traffic' && req.method === 'POST') {
      const b = await body(req), list = !b.warehouse || b.warehouse === 'all' ? Object.values(S) : [S[b.warehouse]];
      if (list.some(x => !x)) return send(res, 404, { error: 'unknown warehouse' });
      let lh = null, country = null;
      if (b.country !== undefined) { country = String(b.country).toUpperCase(); if (!COUNTRIES[country] || country[0] === '_') return send(res, 400, { error: 'unknown country code (see GET /api/traffic)' }); lh = COUNTRIES[country].leftHand; }
      if (b.side !== undefined) { if (!['left', 'right'].includes(b.side)) return send(res, 400, { error: "side must be 'left' or 'right'" }); lh = b.side === 'left' ? 1 : 0; }
      if (b.leftHand !== undefined) { if (![0, 1, '0', '1', true, false].includes(b.leftHand)) return send(res, 400, { error: 'leftHand must be 1 or 0' }); lh = +b.leftHand; }
      if (lh === null) return send(res, 400, { error: 'send country, side or leftHand' });
      list.forEach(st => { st.leftHand = lh; if (country) st.country = country; });
      return send(res, 200, { warehouses: list.map(st => ({ warehouse: st.w.code, country: st.country, leftHand: st.leftHand })) });
    }
    if (p === '/api/fleet' && req.method === 'GET') { const st = S[wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' }); return send(res, 200, { ...fleetInfo(st), entities: entityList(st) }); }
    if (p === '/api/fleet' && req.method === 'POST') {
      const b = await body(req), st = S[b.warehouse || wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' });
      const r = setFleet(st, b); return send(res, r.ok ? 200 : 409, r);
    }
    if (p === '/api/identity' && req.method === 'POST') {
      const b = await body(req), name = String(b.name || '').replace(/[<>]/g, '').trim().slice(0, 40), phone = b.phone == null ? null : String(b.phone).replace(/[<>]/g, '').trim().slice(0, 30), key = String(b.code || b.id || '');
      if ((!name && phone == null) || !key) return send(res, 400, { error: 'code (or id) and a name or a phone are required' });
      for (const st of (b.warehouse ? [S[b.warehouse]] : Object.values(S))) {
        if (!st) continue;
        const hit = entityList(st).find(e => e.code === key || e.id === key);
        if (hit) { idNames[hit.code] = { ...(idNames[hit.code] || {}), ...(name ? { name } : {}), ...(phone != null ? { phone } : {}) }; return send(res, 200, { code: hit.code, kind: hit.kind, name: idNames[hit.code].name || hit.name, phone: idNames[hit.code].phone || null }); }
      }
      return send(res, 404, { error: 'no employee, forklift, robot or cart with that code or id' });
    }
    if (p === '/api/gates' && req.method === 'GET') {
      const st = S[wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' });
      const sum = t => st.gates.filter(g => g.type === t).reduce((a, g) => ({ gates: a.gates + 1, trucks: a.trucks + g.trucks, pallets: a.pallets + g.pallets, queue: a.queue + g.queue }), { gates: 0, trucks: 0, pallets: 0, queue: 0 });
      return send(res, 200, { warehouse: wh, gates: st.gates, totals: { inbound: sum('inbound'), outbound: sum('outbound') } });
    }
    if (p === '/api/gates/events' && req.method === 'POST') {
      const b = await body(req), st = S[b.warehouse || (String(b.gate || '').split('-')[0]) || wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' });
      const g2 = st.gates.find(x => x.id === b.gate); if (!g2) return send(res, 404, { error: 'unknown gate id (e.g. W1-IN-1)' });
      ['trucks', 'pallets'].forEach(k => { if (Number.isFinite(+b[k]) && +b[k] !== 0) g2[k] = Math.max(0, g2[k] + Math.round(+b[k])); });
      if (Number.isFinite(+b.queue)) g2.queue = Math.max(0, Math.round(+b.queue));
      if (['open', 'busy', 'closed'].includes(b.status)) { g2.status = b.status; g2.reason = b.status === 'closed' ? String(b.reason || g2.reason || 'Closed').slice(0, 120) : null; }
      else if (b.reason !== undefined && g2.status === 'closed') g2.reason = String(b.reason).slice(0, 120);
      g2.lastTs = Date.now(); return send(res, 200, g2);
    }
    let m;
    if ((m = p.match(/^\/api\/bay\/([A-Z0-9]+-R\d+-BY\d+)$/))) {
      const rows = []; for (let s = 4; s >= 1; s--) for (let b = 1; b <= 2; b++) { const code = `${m[1]}-S${s}-BN${b}`; rows.push(binRow(code) || emptyRow(code, s, b)); }
      return send(res, 200, { bay: m[1], rows });
    }
    if ((m = p.match(/^\/api\/stock\/(ITM-\d+)$/))) {
      const out = []; stock.forEach(l => { if (l.sku === m[1] && l.qty > 0 && (!url.searchParams.get('warehouse') || l.warehouse === wh)) out.push(binRow(l.code)); });
      return send(res, 200, { sku: m[1], item: itemName.get(m[1]) || null, totalQty: out.reduce((a, l) => a + l.qty, 0), locations: out });
    }
    if (p === '/api/search') {
      const q = (url.searchParams.get('q') || '').trim().toLowerCase(); if (!q) return send(res, 200, { total: 0, locations: [] });
      const out = []; stock.forEach(l => { if (l.qty > 0 && l.warehouse === wh && (l.sku.toLowerCase().includes(q) || l.item.toLowerCase().includes(q))) out.push(binRow(l.code)); });
      return send(res, 200, { total: out.length, locations: out.slice(0, 500) });
    }
    if (p === '/api/picks' && req.method === 'POST') {
      const b = await body(req), qty = +b.qty;
      if (!/^ITM-\d+$/.test(b.sku || '') || !(qty > 0)) return send(res, 400, { error: 'sku (ITM-###) and qty > 0 required' });
      const w = b.warehouse || wh; if (!S[w]) return send(res, 404, { error: 'unknown warehouse' });
      let need = qty; const tasks = [];
      const bins = []; stock.forEach(l => { if (l.warehouse === w && l.sku === b.sku && l.qty > 0) bins.push(l.code); });
      bins.sort((x, y) => (reachOf(S[w], x) - reachOf(S[w], y)) || (x < y ? -1 : 1));          // bays that face an aisle first
      const orderNo = b.order ? String(b.order).replace(/[<>]/g, '').slice(0, 24) : 'ORD-' + (++orderSeq);
      for (const c of bins) { if (need <= 0) break; const t = createPick(c, need, S[w], orderNo); if (t) { tasks.push(t); need -= t.qty; } }
      return send(res, tasks.length ? 201 : 409, { tasks, shortfall: Math.max(0, need) });
    }
    if (p === '/api/live' && req.method === 'POST') {
      const b = await body(req), st = S[b.warehouse || wh]; if (!st) return send(res, 404, { error: 'unknown warehouse' });
      if (((b.vehicles || []).length || 0) + ((b.workers || []).length || 0) > MAX_ROWS) return send(res, 413, { error: 'too many rows in one request (max ' + MAX_ROWS + ')' });
      const up = (list, arr, kind) => (Array.isArray(list) ? list : []).forEach(x => {
        if (!x || typeof x !== 'object' || (st.vehicles.length + st.workers.length >= MAX_UNITS && !arr.some(z => z.id === String(x.id)))) return;
        if (x.id == null || typeof x.x !== 'number' || typeof x.y !== 'number') return;
        let e = arr.find(z => z.id === String(x.id));
        if (!e) { e = { id: String(x.id), kind, speed: 0, at: null, route: [], state: 'idle', load: 0, hx: 0, hy: 0, type: x.type || (kind === 'w' ? 'worker' : 'forklift') }; arr.push(e); }
        Object.assign(e, { ext: true, extTs: Date.now(), x: x.x, y: x.y, load: x.label != null ? x.label : e.load, type: x.type || e.type });
        if (x.task !== undefined) e.extTask = x.task;
        if (x.name) e.name = String(x.name).replace(/[<>]/g, '').slice(0, 40); if (x.role) e.role = String(x.role).slice(0, 30); if (x.shift) e.shift = String(x.shift).slice(0, 20);
        if (x.phone != null) e.phone = String(x.phone).replace(/[<>]/g, '').slice(0, 30);
        if (x.batch !== undefined) { e.extBatch = x.batch ? String(x.batch).replace(/[<>]/g, '').slice(0, 24) : null; e.extBatchSize = +x.batchSize > 0 ? Math.round(+x.batchSize) : 0; }
        if (x.order !== undefined) e.extOrder = x.order ? String(x.order).replace(/[<>]/g, '').slice(0, 24) : null;
        if (x.badge !== undefined) e.badge = x.badge && typeof x.badge === 'object' ? { text: String(x.badge.text || '').slice(0, 14), color: /^#[0-9a-f]{3,8}$/i.test(x.badge.color || '') ? x.badge.color : undefined } : (x.badge ? String(x.badge).slice(0, 14) : null);
        if (x.operator !== undefined) e.operator = x.operator && typeof x.operator === 'object' ? { code: String(x.operator.code || '').slice(0, 20), name: String(x.operator.name || '').slice(0, 40), role: x.operator.role ? String(x.operator.role).slice(0, 30) : undefined, shift: x.operator.shift ? String(x.operator.shift).slice(0, 20) : undefined, phone: x.operator.phone ? String(x.operator.phone).slice(0, 30) : undefined } : null;
        if (typeof x.heading === 'number') e.extHeading = Math.round(((x.heading % 360) + 360) % 360);
        e.state = x.status ? String(x.status).slice(0, 24) : (e.extTask ? 'working' : 'idle');          // shown as the marker state: parked / idle = grey, waiting = orange, anything else = dark
        if (x.battery != null) e.battery = Math.round(+x.battery); if (x.state) e.fleetState = String(x.state); if (x.mode) e.mode = String(x.mode); if (x.model) e.model = String(x.model);
        if (x.alert) { if (!st.alerts.some(a => a.vehicleId === e.id)) st.alerts.push({ id: 'AL-' + e.id, vehicleId: e.id, msg: x.alertMsg || 'External alert' }); }
        else if (x.alert === false) st.alerts = st.alerts.filter(a => a.vehicleId !== e.id);
      });
      up(b.vehicles, st.vehicles, 'v'); up(b.workers, st.workers, 'w');
      (b.remove || []).forEach(id => { st.vehicles = st.vehicles.filter(v => v.id !== String(id)); st.workers = st.workers.filter(v => v.id !== String(id)); st.alerts = st.alerts.filter(a => a.vehicleId !== String(id)); });
      return send(res, 200, { ok: true, stats: snapshot(st.w.code).stats });
    }
    // static files
    let u; try { u = decodeURIComponent(p); } catch (e) { res.writeHead(400); return res.end('Bad request'); }
    if (u === '/') u = '/viewer/index.html'; if (u === '/docs' || u === '/docs/') u = '/docs/index.html'; if (u === '/designer' || u === '/designer/') u = '/designer/index.html';
    const f = path.resolve(root, '.' + u), rel = path.relative(root, f).split(path.sep).join('/');
    /* only inside the package folder (a sibling folder with the same prefix is NOT inside), only the public folders, no dot files, no ".." in the decoded path, no private files */
    if (u.indexOf('\0') >= 0 || u.split(/[\\/]/).indexOf('..') >= 0 || rel.startsWith('..') || path.isAbsolute(rel) || !/^(viewer|src|data|dist|schema|docs|designer)\//.test(rel) || rel.split('/').some(x => x.startsWith('.')) || PRIVATE_FILES.has(rel)) { res.writeHead(404, SEC_HEADERS); return res.end('Not found'); }
    fs.readFile(f, (e, d) => { if (e) { res.writeHead(404, SEC_HEADERS); return res.end('Not found'); } res.writeHead(200, { ...SEC_HEADERS, 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' }); res.end(d); });
  } catch (e) { const big = /too large/.test(e.message), bad = /JSON/.test(e.message); if (!big && !bad) console.error('request error:', req.method, p, e.message); send(res, big ? 413 : 400, { error: big ? 'request body too large' : bad ? 'invalid JSON' : 'bad request' }); }
});

let last = Date.now();
setInterval(() => { const n = Date.now(), dt = Math.min(1, (n - last) / 1000); last = n; tick(dt); }, 250);
setInterval(() => { clients.forEach(c => { try { c.res.write('data: ' + JSON.stringify(snapshot(c.wh)) + '\n\n'); } catch (e) { clients.delete(c); } }); }, 1000);

const port = +process.argv[2] || +process.env.PORT || 5173, host = process.env.HOST || '127.0.0.1';
if (!['127.0.0.1', 'localhost', '::1'].includes(host) && !CFG.apiKey && process.env.ALLOW_NO_KEY !== '1') {
  console.error('Refusing to listen on ' + host + ' without an API key: anybody on the network could change your data.\nSet API_KEY=... (and CORS_ORIGIN=your site), or ALLOW_NO_KEY=1 if this is a closed test network.'); process.exit(1);
}
server.listen(port, host, () => console.log(`Warehouse map server: http://${host}:${port}/   (admin console: /viewer/console.html)` + (CFG.mode === 'external' ? '   [external data mode: nothing is simulated]' : '') + (CFG.apiKey ? '   [API key required for POST]' : '') + (STATE_FILE ? '   [state saved to ' + STATE_FILE + ']' : '')));
