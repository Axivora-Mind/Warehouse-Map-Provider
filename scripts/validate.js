// Validates all data files. Usage: node scripts/validate.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const rd = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const meta = rd('data/meta.json'), types = rd('data/rack-types.json'), items = rd('data/items.json');
const whs = rd('data/warehouses.json'), locs = rd('data/locations.json'), stock = rd('data/stock-summary.json');
const req = rd('requirements.json'), fleet = rd('data/fleet.json'), countries = rd('data/countries.json');
const errors = [];
const err = m => errors.push(m);
const pad = (n, l = 3) => String(n).padStart(l, '0');
const dup = (arr, what) => { const s = new Set(); arr.forEach(x => { if (s.has(x)) err(`duplicate ${what}: ${x}`); s.add(x); }); };

const typeSet = new Set(types.map(t => t.type));
const skuSet = new Set(items.map(i => i.sku));
dup(items.map(i => i.sku), 'sku');
dup(whs.map(w => w.code), 'warehouse code');
dup(locs.map(l => l.code), 'location code');

const { shelvesPerBay: S, binsPerShelf: B } = meta.config;
const inPoly = (p, pg) => { let c = false; for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) { const [a, b] = pg[i], [e, g] = pg[j]; if ((b > p[1]) !== (g > p[1]) && p[0] < (e - a) * (p[1] - b) / (g - b) + a) c = !c; } return c; };
const onEdge = (p, pg) => pg.some((a, i) => { const b = pg[(i + 1) % pg.length]; const cr = (p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0]); return Math.abs(cr) < 1e-9 && p[0] >= Math.min(a[0], b[0]) && p[0] <= Math.max(a[0], b[0]) && p[1] >= Math.min(a[1], b[1]) && p[1] <= Math.max(a[1], b[1]); });
const near = (a, b) => Math.abs(a - b) < 0.011;

const rackIndex = new Map();
for (const w of whs) {
  const tag = w.code;
  if (!w.size || w.size.w <= 0 || w.size.h <= 0) err(`${tag}: bad size`);
  dup(w.racks.map(r => r.id), `${tag} rack id`);
  let bays = 0, bins = 0, rackArea = 0;
  for (const r of w.racks) {
    const t = `${tag}-${r.id}`; rackIndex.set(t, r);
    if (!typeSet.has(r.type)) err(`${t}: unknown rack type ${r.type}`);
    if (!near(r.size.w, r.grid.cols * r.bay.w) || !near(r.size.h, r.grid.rows * r.bay.h)) err(`${t}: size != grid x bay`);
    if (r.bays !== r.grid.cols * r.grid.rows) err(`${t}: bays count wrong`);
    if (r.bins !== r.bays * S * B) err(`${t}: bins count wrong`);
    if (r.bayList.length !== r.bays) err(`${t}: bayList length`);
    if (r.filledBins + r.emptyBins !== r.bins) err(`${t}: filled+empty != bins`);
    r.corners.forEach(c => { if (!inPoly(c, w.outline) && !onEdge(c, w.outline)) err(`${t}: corner ${c} outside outline`); });
    bays += r.bays; bins += r.bins; rackArea += r.size.w * r.size.h;
  }
  for (let i = 0; i < w.racks.length; i++) for (let j = i + 1; j < w.racks.length; j++) {
    const a = w.racks[i].bounds, b = w.racks[j].bounds;
    if (a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2) err(`${tag}: ${w.racks[i].id} overlaps ${w.racks[j].id}`);
  }
  { // gates: 3 or 5 inbound and outbound, inside the outline
    const gi = w.docks.filter(d => d.type === 'inbound'), go = w.docks.filter(d => d.type === 'outbound');
    if (![3, 5].includes(gi.length) || ![3, 5].includes(go.length)) err(`${tag}: need 3 or 5 inbound and 3 or 5 outbound gates (has ${gi.length}/${go.length})`);
    dup(w.docks.map(d => d.id), `${tag} gate id`);
    w.docks.forEach(d => [[d.x, d.y], [d.x + d.w, d.y], [d.x + d.w, d.y + d.h], [d.x, d.y + d.h]].forEach(c => { if (!inPoly(c, w.outline) && !onEdge(c, w.outline)) err(`${tag}: gate ${d.id} outside outline`); }));
    if (w.totals.gatesInbound !== gi.length || w.totals.gatesOutbound !== go.length) err(`${tag}: totals.gates`);
  }
  { // aisles: must not cross racks; every gate and every aisle end must be connected
    const segs = []; w.lanes.forEach(l => { for (let i = 0; i < l.points.length - 1; i++) segs.push({ lane: l.id, a: l.points[i], b: l.points[i + 1] }); });
    const hitRect = (s, x1, y1, x2, y2) => Math.max(Math.min(s.a[0], s.b[0]), x1) <= Math.min(Math.max(s.a[0], s.b[0]), x2) + 1e-9 && Math.max(Math.min(s.a[1], s.b[1]), y1) <= Math.min(Math.max(s.a[1], s.b[1]), y2) + 1e-9;
    w.racks.forEach(r => segs.forEach(s => { const m = 2.0; if (hitRect(s, r.bounds.x1 - m, r.bounds.y1 - m, r.bounds.x2 + m, r.bounds.y2 + m)) err(`${tag}: aisle ${s.lane} is within ${m} m of rack ${r.id} (vehicles need room)`); }));
    const onSeg = (p, s) => Math.abs((p[0]-s.a[0])*(s.b[1]-s.a[1])-(p[1]-s.a[1])*(s.b[0]-s.a[0])) < 1e-6 && p[0] >= Math.min(s.a[0], s.b[0]) - 1e-6 && p[0] <= Math.max(s.a[0], s.b[0]) + 1e-6 && p[1] >= Math.min(s.a[1], s.b[1]) - 1e-6 && p[1] <= Math.max(s.a[1], s.b[1]) + 1e-6;
    {   // every road must be reachable from every other road
      const par = segs.map((_, i) => i), find = i => par[i] === i ? i : (par[i] = find(par[i]));
      const bb = s => [Math.min(s.a[0], s.b[0]) - 1e-6, Math.min(s.a[1], s.b[1]) - 1e-6, Math.max(s.a[0], s.b[0]) + 1e-6, Math.max(s.a[1], s.b[1]) + 1e-6];
      for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) { const a = bb(segs[i]), b = bb(segs[j]); if (a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3]) par[find(i)] = find(j); }
      const roots = new Set(segs.map((_, i) => find(i)));
      if (roots.size > 1) err(`${tag}: the roads are split into ${roots.size} separate networks (some roads do not touch each other)`);
    }
    w.docks.forEach(d => { if (!['open', 'closed'].includes(d.status)) err(`${tag}: gate ${d.id} status must be open or closed`); if (d.status === 'closed' && !d.closedReason) err(`${tag}: closed gate ${d.id} needs a closedReason`); });
    if (!countries[w.country] || w.country[0] === '_') err(`${tag}: unknown country ${w.country}`);
    { const fl = fleet[w.code] || {}; if ((fl.employees || 0) < (fl.forklifts || 0)) err(`${tag}: ${fl.forklifts} forklifts need ${fl.forklifts} drivers but there are only ${fl.employees} employees`); cap = k => (w.parking || []).filter(p => p.kind === k).reduce((a, p) => a + p.slots.length, 0);
      if ((fl.forklifts || 0) > cap('forklift')) err(`${tag}: ${fl.forklifts} forklifts but only ${cap('forklift')} forklift parking slots`);
      if ((fl.robots || 0) > cap('robot')) err(`${tag}: ${fl.robots} robots but only ${cap('robot')} robot parking slots`); }
    // parking: spur starts on an aisle, slots are inside the outline and do not touch racks or each other
    (w.parking || []).forEach(pk => {
      const sp = w.lanes.find(l => l.id === pk.spur); if (!sp || sp.kind !== 'parking') { err(`${tag}: parking ${pk.id} has no spur lane`); return; }
      if (!segs.some(s => s.lane !== sp.id && onSeg(sp.points[0], s))) err(`${tag}: parking spur ${sp.id} does not start on an aisle`);
      pk.slots.forEach((sl, i) => {
        const box = [sl.x - sl.w / 2, sl.y - sl.h / 2, sl.x + sl.w / 2, sl.y + sl.h / 2];
        if (![[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]].every(c => inPoly(c, w.outline) || onEdge(c, w.outline))) err(`${tag}: slot ${sl.id} outside outline`);
        w.racks.forEach(r => { if (box[0] < r.bounds.x2 + .5 && r.bounds.x1 - .5 < box[2] && box[1] < r.bounds.y2 + .5 && r.bounds.y1 - .5 < box[3]) err(`${tag}: slot ${sl.id} touches rack ${r.id}`); });
        pk.slots.slice(i + 1).forEach(o => { if (Math.abs(sl.x - o.x) < (sl.w + o.w) / 2 - 1e-6 && Math.abs(sl.y - o.y) < (sl.h + o.h) / 2 - 1e-6) err(`${tag}: slots ${sl.id} and ${o.id} overlap`); });
      });
    });
    (w.restRooms || []).forEach(rm => {
      const sp = w.lanes.find(l => l.id === rm.spur), box = [rm.x, rm.y, rm.x + rm.w, rm.y + rm.h];
      if (!sp) err(`${tag}: rest room ${rm.id} has no road`); else if (!segs.some(s => s.lane !== sp.id && onSeg(sp.points[0], s))) err(`${tag}: road of rest room ${rm.id} does not start on an aisle`);
      if (![[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]].every(c => inPoly(c, w.outline) || onEdge(c, w.outline))) err(`${tag}: rest room ${rm.id} outside outline`);
      w.racks.forEach(r => { if (box[0] < r.bounds.x2 && r.bounds.x1 < box[2] && box[1] < r.bounds.y2 && r.bounds.y1 < box[3]) err(`${tag}: rest room ${rm.id} overlaps rack ${r.id}`); });
      rm.seats.forEach(sl => { if (sl.x - sl.w / 2 < box[0] - 1e-6 || sl.x + sl.w / 2 > box[2] + 1e-6 || sl.y - sl.h / 2 < box[1] - 1e-6 || sl.y + sl.h / 2 > box[3] + 1e-6) err(`${tag}: seat ${sl.id} outside the rest room`); });
      if (rm.seats.length < 4) err(`${tag}: rest room ${rm.id} has fewer than 4 seats`);
      segs.forEach(s => { if (s.lane !== rm.spur && hitRect(s, box[0] - .6, box[1] - .6, box[2] + .6, box[3] + .6)) err(`${tag}: road ${s.lane} runs through or beside rest room ${rm.id}`); });
      if (!rm.sizeM || !rm.areaM2 || !rm.location || !rm.capacityEmployees) err(`${tag}: rest room ${rm.id} is missing its size / location details`);
    });
    (w.packStations || []).forEach(ps => {
      const box = [ps.x, ps.y, ps.x + ps.w, ps.y + ps.h];
      w.racks.forEach(r => { if (box[0] < r.bounds.x2 && r.bounds.x1 < box[2] && box[1] < r.bounds.y2 && r.bounds.y1 < box[3]) err(`${tag}: packing station ${ps.id} overlaps rack ${r.id}`); });
      segs.forEach(s => { if (s.lane !== ps.spur && hitRect(s, box[0] - 1.5, box[1] - 1.5, box[2] + 1.5, box[3] + 1.5)) err(`${tag}: packing station ${ps.id} is on or too close to road ${s.lane}`); });
      const psp = w.lanes.find(l => l.id === ps.spur); if (!psp) err(`${tag}: packing station ${ps.id} has no road`); else if (!segs.some(s => s.lane !== psp.id && onSeg(psp.points[0], s))) err(`${tag}: road of packing station ${ps.id} does not start on an aisle`);
    });
    (w.cartStands || []).forEach(sd => {
      const box = [sd.x, sd.y, sd.x + sd.w, sd.y + sd.h];
      if (![[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]].every(c => inPoly(c, w.outline) || onEdge(c, w.outline))) err(`${tag}: cart stand ${sd.id} outside outline`);
      w.racks.forEach(r => { if (box[0] < r.bounds.x2 && r.bounds.x1 < box[2] && box[1] < r.bounds.y2 && r.bounds.y1 < box[3]) err(`${tag}: cart stand ${sd.id} overlaps rack ${r.id}`); });
      segs.forEach(s => { if (hitRect(s, box[0] - 1.6, box[1] - 1.6, box[2] + 1.6, box[3] + 1.6)) err(`${tag}: cart stand ${sd.id} is on or too close to aisle ${s.lane}`); });
      sd.slots.forEach(sl => { if (sl.x - sl.w / 2 < sd.x - 1e-6 || sl.x + sl.w / 2 > sd.x + sd.w + 1e-6 || sl.y - sl.h / 2 < sd.y - 1e-6 || sl.y + sl.h / 2 > sd.y + sd.h + 1e-6) err(`${tag}: cart ${sl.id} outside its stand`); });
    });
    w.docks.forEach(d => { if (!segs.some(s => hitRect(s, d.x - .01, d.y - .01, d.x + d.w + .01, d.y + d.h + .01))) err(`${tag}: gate ${d.id} is not connected to an aisle`); });
    w.lanes.filter(l => l.kind !== 'parking').forEach(l => [l.points[0], l.points[l.points.length - 1]].forEach(p => {
      const atGate = w.docks.some(d => p[0] >= d.x - .01 && p[0] <= d.x + d.w + .01 && p[1] >= d.y - .01 && p[1] <= d.y + d.h + .01);
      const onOther = segs.some(s => s.lane !== l.id && onSeg(p, s));
      if (!atGate && !onOther) err(`${tag}: aisle ${l.id} has a loose end at ${p}`);
    }));
  }
  if (w.totals.racks !== w.racks.length) err(`${tag}: totals.racks`);
  if (w.totals.bays !== bays) err(`${tag}: totals.bays`);
  if (w.totals.bins !== bins) err(`${tag}: totals.bins`);
  if (!near(w.totals.rackAreaM2, rackArea)) err(`${tag}: totals.rackAreaM2`);
}
// locations
const perRack = {};
for (const l of locs) {
  const exp = `${l.warehouse}-${l.rack}-BY${pad(l.bay)}-S${l.shelf}-BN${l.bin}`;
  if (l.code !== exp) err(`location code mismatch: ${l.code}`);
  const r = rackIndex.get(`${l.warehouse}-${l.rack}`);
  if (!r) { err(`location ${l.code}: rack not found`); continue; }
  if (l.bay < 1 || l.bay > r.bays || l.shelf < 1 || l.shelf > S || l.bin < 1 || l.bin > B) err(`location ${l.code}: out of range`);
  if (!skuSet.has(l.sku)) err(`location ${l.code}: unknown sku ${l.sku}`);
  if (!(l.qty > 0)) err(`location ${l.code}: qty`);
  if (l.capacity !== meta.config.binCapacity[r.type] || l.qty > l.capacity) err(`location ${l.code}: capacity/qty`);
  if (!(l.sold >= 0) || !(l.returned >= 0) || !Number.isInteger(l.adjusted)) err(`location ${l.code}: movement fields`);
  perRack[`${l.warehouse}-${l.rack}`] = (perRack[`${l.warehouse}-${l.rack}`] || 0) + 1;
}
for (const [k, r] of rackIndex) if ((perRack[k] || 0) !== r.filledBins) err(`${k}: filledBins ${r.filledBins} != locations ${perRack[k] || 0}`);
// stock summary
const sums = {};
locs.forEach(l => { sums[l.sku] = (sums[l.sku] || 0) + l.qty; });
stock.forEach(s => { if (sums[s.sku] !== s.totalQty) err(`stock ${s.sku}: totalQty ${s.totalQty} != ${sums[s.sku]}`); });
if (meta.totals.bins !== whs.reduce((a, w) => a + w.totals.bins, 0)) err('meta.totals.bins');
if (meta.totals.filledBins !== locs.length) err('meta.totals.filledBins');
// requirements coverage
const text = {};
for (const r of req.requirements) for (const c of r.coveredBy) {
  const [file, key] = c.split('#'); const p = path.join(root, file);
  if (!fs.existsSync(p)) { err(`${r.id}: missing ${file}`); continue; }
  if (key) { text[file] = text[file] || fs.readFileSync(p, 'utf8'); if (!text[file].includes(`"${key}"`)) err(`${r.id}: key "${key}" not in ${file}`); }
}
if (errors.length) { console.error(`FAILED (${errors.length}):\n` + errors.slice(0, 40).join('\n')); process.exit(1); }
console.log(`OK  warehouses=${whs.length} racks=${rackIndex.size} locations=${locs.length} items=${items.length} requirements=${req.requirements.length}`);
