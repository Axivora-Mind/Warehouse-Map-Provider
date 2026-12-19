// Diagnostic: polls the running server and checks the picking + traffic rules.
//   npm start      (in another terminal)      node scripts/check-live.js [warehouse=W1] [seconds]   (default seconds: W1 240, W2 90, W3 120: the big hall needs about two minutes for its first complete order)
const fs = require('fs'), path = require('path'), http = require('http');
const WH = process.argv[2] || 'W1', SECS = +process.argv[3] || ({ W1: 240, W2: 90, W3: 120 }[process.argv[2] || 'W1'] || 90), PORT = process.env.PORT || 5173;
const data = p => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', p), 'utf8'));
const w = data('warehouses.json').find(x => x.code === WH), rules = data('rules.json');
const get = u => new Promise((ok, no) => http.get({ host: '127.0.0.1', port: PORT, path: u }, r => { let b = ''; r.on('data', c => b += c); r.on('end', () => ok(JSON.parse(b))); }).on('error', no));
const post = (u, o) => new Promise((ok, no) => { const d = JSON.stringify(o); const q = http.request({ host: '127.0.0.1', port: PORT, path: u, method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(d) } }, r => { let b = ''; r.on('data', c => b += c); r.on('end', () => ok(JSON.parse(b))); }); q.on('error', no); q.write(d); q.end(); });
const segs = []; w.lanes.forEach(l => { for (let i = 0; i < l.points.length - 1; i++) segs.push([l.points[i], l.points[i + 1]]); });
const dSeg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const toAisle = p => Math.min(...segs.map(s => dSeg(p, s[0], s[1])));
const inRack = (p, m) => w.racks.some(r => p[0] > r.bounds.x1 - m && p[0] < r.bounds.x2 + m && p[1] > r.bounds.y1 - m && p[1] < r.bounds.y2 + m);
const slotsAll = (w.parking || []).flatMap(p => p.slots);
const stands = w.cartStands || [], nCarts = stands.reduce((a, s) => a + s.slots.length, 0);
const rooms = w.restRooms || [], inRoom = p => rooms.some(r => p[0] >= r.x - .2 && p[0] <= r.x + r.w + .2 && p[1] >= r.y - .2 && p[1] <= r.y + r.h + .2);
const prevW = {};
const wasParked = {};
const rep = { noDriver: 0, parkedWithDriver: 0, boardings: 0, driverFromRoom: 0, driverWalkedBack: 0, resting: 0, restingOutside: 0, wandering: 0, packSeen: 0, packDone: 0, cartInRack: 0, cartLost: 0, cartInUse: 0, cartWrongSpot: 0, cartsOnRoads: 0, workerOffAisle: 0, workerInRack: 0, workerTasks: 0, vehicleTasksShown: 0, maxToBay: 0, farPicks: 0, insideRack: 0, tooCloseToRack: 0, parkedSamples: 0, parkedOffSlot: 0, closedGateTraffic: 0, samples: 0, offAisle: 0, maxOff: 0, minGap: 99, overlaps: 0, wrongPlace: 0, maxPlaceErr: 0, waitSamples: 0, picks: {}, forced: 0 };
(async () => {
  console.log(`checking ${WH} for ${SECS}s ...`);
  for (const sku of ['ITM-020', 'ITM-025', 'ITM-030', 'ITM-012']) await post('/api/picks', { sku, qty: 6, warehouse: WH });   // some extra picks on top of the automatic ones
  const end = Date.now() + SECS * 1000, prevPos = {};
  while (Date.now() < end) {
    const s = await get('/api/live?warehouse=' + WH); rep.samples++;
    const V = s.vehicles.filter(v => v.id && !String(v.id).startsWith('X'));
    V.forEach(v => {
      if (v.type === 'forklift') { if (v.status === 'parked' && v.operator) rep.parkedWithDriver++; if (v.status !== 'parked' && !v.operator) rep.noDriver++; if (wasParked[v.id] && v.status !== 'parked') rep.boardings++; wasParked[v.id] = v.status === 'parked'; }
      if (v.status === 'parked') { rep.parkedSamples++; if (!slotsAll.some(sl => Math.abs(v.x - sl.x) <= sl.w / 2 + .01 && Math.abs(v.y - sl.y) <= sl.h / 2 + .01)) rep.parkedOffSlot++; return; }
      if (inRack([v.x, v.y], 0)) rep.insideRack++; else if (inRack([v.x, v.y], 1.2)) rep.tooCloseToRack++;
      const d = toAisle([v.x, v.y]); rep.maxOff = Math.max(rep.maxOff, d); if (d > rules.traffic.laneOffsetM + .25) rep.offAisle++; });
    for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) {
      if (V[i].status === 'parked' || V[j].status === 'parked') continue;           // parked vehicles sit in their own slots
      const d = Math.hypot(V[i].x - V[j].x, V[i].y - V[j].y); rep.minGap = Math.min(rep.minGap, d);
      if (d < 0.9) rep.overlaps++;
    }
    (s.workers || []).forEach(v => { if (v.status === 'parked') { rep.resting++; if (!inRoom([v.x, v.y])) rep.restingOutside++; } else if (!v.task && !v.cart && v.status === 'idle' && rooms.length) { const pr = prevW[v.id]; if (pr && Math.hypot(pr.x - v.x, pr.y - v.y) < .05 && ++pr.still >= 6) rep.wandering++; prevW[v.id] = { x: v.x, y: v.y, still: pr && Math.hypot(pr.x - v.x, pr.y - v.y) < .05 ? pr.still : 0 }; } });
    (s.workers || []).forEach(v => { if (inRack([v.x, v.y], 0)) rep.workerInRack++; if (v.status !== 'parked' && toAisle([v.x, v.y]) > rules.traffic.laneOffsetM + .25) rep.workerOffAisle++; if (v.task) rep.workerTasks++; });
    V.forEach(v => { if (v.task) rep.vehicleTasksShown++; });
    const C = s.carts || []; if (C.length !== nCarts) rep.cartLost++;
    C.forEach(c => {
      if (inRack([c.x, c.y], 0)) rep.cartInRack++;
      if (c.status === 'in-use') { rep.cartInUse++; const u = (s.workers || []).find(x => x.id === c.user); if (!u || Math.hypot(u.x - c.x, u.y - c.y) > 1.6) rep.cartWrongSpot++; if (toAisle([c.x, c.y]) <= rules.traffic.laneOffsetM + 1.2) rep.cartsOnRoads++; }
      else { const sd = stands.find(x => x.id === c.stand); if (!sd || c.x < sd.x - .01 || c.x > sd.x + sd.w + .01 || c.y < sd.y - .01 || c.y > sd.y + sd.h + .01) rep.cartWrongSpot++; }
    });
    rep.waitSamples += V.filter(v => v.status === 'waiting').length;
    s.picks.forEach(p => {
      if (p.status === 'packing' || p.status === 'dispatching') rep.packSeen++;
      const r = rep.picks[p.id] = rep.picks[p.id] || { seq: [] }; if (r.seq[r.seq.length - 1] !== p.status) r.seq.push(p.status);
      const v = V.find(x => x.id === p.vehicleId);
      if (p.status === 'picking' && v) {
        const bd = Math.hypot(v.x - p.bayC[0], v.y - p.bayC[1]); rep.maxToBay = Math.max(rep.maxToBay, bd); if (p.reach > 3.2) rep.farPicks++; const e = Math.hypot(v.x - p.access[0], v.y - p.access[1]); rep.maxPlaceErr = Math.max(rep.maxPlaceErr, e); if (e > rules.traffic.laneOffsetM + .5) rep.wrongPlace++; }
    });
    rep.forced = s.stats.trafficForced;
    s.gates.filter(g => g.status === 'closed').forEach(g => { const prev = prevPos[g.id]; if (prev && (prev.t !== g.trucks || prev.p !== g.pallets)) rep.closedGateTraffic++; prevPos[g.id] = { t: g.trucks, p: g.pallets }; });
    await new Promise(r => setTimeout(r, 400));
  }
  const done = Object.values(rep.picks).filter(p => p.seq.includes('done')), full = done.filter(p => ['assigned', 'picking', 'delivering', 'done'].every(x => p.seq.includes(x)));
  console.log(JSON.stringify({ samples: rep.samples, vehiclesOffAisleSamples: rep.offAisle, maxDistanceFromAisleM: +rep.maxOff.toFixed(2),
    closestTwoVehiclesM: +rep.minGap.toFixed(2), overlapSamples: rep.overlaps, waitingVehicleSamples: rep.waitSamples, deadlockReleases: rep.forced,
    picksSeen: Object.keys(rep.picks).length, picksDone: done.length, picksWithFullCycle: full.length,
    forkliftsWorkingWithoutDriver: rep.noDriver, parkedForkliftsWithDriver: rep.parkedWithDriver, forkliftStartsFromParking: rep.boardings, pickPositionErrorMaxM: +rep.maxPlaceErr.toFixed(2), pickedFarFromBay: rep.wrongPlace, vehiclesInsideRack: rep.insideRack, vehiclesTooCloseToRack: rep.tooCloseToRack, parkedSamples: rep.parkedSamples, parkedOutsideSlot: rep.parkedOffSlot, closedGateCounterChanges: rep.closedGateTraffic, restingSamples: rep.resting, restingOutsideRoom: rep.restingOutside, idleEmployeesOutsideRoom: rep.wandering, packingSamples: rep.packSeen, carts: nCarts, cartsMissing: rep.cartLost, cartsInsideRack: rep.cartInRack, cartInUseSamples: rep.cartInUse, cartsAwayFromEmployeeOrStand: rep.cartWrongSpot, cartsOnRoadsWhenInUse: rep.cartsOnRoads, employeeOffRoad: rep.workerOffAisle, employeeInsideRack: rep.workerInRack, employeeTaskSamples: rep.workerTasks, vehicleTaskSamples: rep.vehicleTasksShown, maxVehicleToBayM: +rep.maxToBay.toFixed(1), picksFromBaysFarFromAisle: rep.farPicks }, null, 1));
  const ok = rep.offAisle === 0 && rep.wrongPlace === 0 && rep.overlaps <= 3 && rep.insideRack === 0 && rep.tooCloseToRack === 0 && rep.parkedOffSlot === 0 && rep.closedGateTraffic === 0 && rep.restingOutside === 0 && rep.cartLost === 0 && rep.cartInRack === 0 && rep.cartWrongSpot === 0 && rep.workerOffAisle === 0 && rep.workerInRack === 0 && rep.noDriver === 0 && rep.parkedWithDriver === 0 && rep.boardings > 0 && full.length > 0;   // picksFromBaysFarFromAisle is informational: picks you request by hand may use a far bay when no bay that faces an aisle has the item
  console.log(ok ? 'PASS' : 'CHECK THE NUMBERS ABOVE'); process.exit(ok ? 0 : 1);
})().catch(e => { console.error('server not reachable? ' + e.message); process.exit(2); });
