// Generates ALL data files from one compact layout spec (this file is the source of truth for the sample data).
//   node scripts/generate-data.js        then      npm run validate
// It lays out aisles and gates, packs racks into every region between aisles (keeping clear of aisles, gates, stations
// and walls), and creates shelves, bins, items and stock for every bay.
const fs = require('fs'), path = require('path');
const DATA = path.join(__dirname, '..', 'data');
const rd = n => JSON.parse(fs.readFileSync(path.join(DATA, n), 'utf8'));
const wr = (n, x) => fs.writeFileSync(path.join(DATA, n), JSON.stringify(x, null, 1));
const r2 = x => +x.toFixed(2), pad = (n, l = 3) => String(n).padStart(l, '0');
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

const meta = rd('meta.json'), rackTypes = rd('rack-types.json');
const CAP = meta.config.binCapacity;                       // units per bin, by rack type
const CELL = { pallet: [2, 1.5], bulk: [3, 3], shelf: [1.6, 1.1], cold: [2, 1.6] };   // bay size (m) by rack type
const SHELVES = 4, BINS = 2;
const M = 2.2, LABEL = 1.2, SEPY = 2.4;                    // clearance to aisles/walls, room for the rack label, gap between rows
const GATE_L = 8, GATE_D = 3.6, GATE_GAP = 1.6;   // gate marker size and its gap from the wall

/* ---------------- items (40 SKUs, grouped by the rack type they live in) ---------------- */
const ITEMS = {
  cold:   ['Milk', 'Yogurt', 'Cheese', 'Butter', 'Frozen peas', 'Ice cream', 'Fresh juice', 'Eggs'],
  bulk:   ['Rice sacks', 'Sugar sacks', 'Cement bags', 'Fertilizer', 'Tyres', 'Flour sacks', 'Cooking oil drums', 'Steel pipes'],
  pallet: ['Tea cartons', 'Coffee cartons', 'Soap cartons', 'Shampoo cartons', 'Paper reams', 'Packaging boxes', 'Bottled water', 'Canned food', 'Noodles', 'Biscuits', 'Detergent', 'Paint cans'],
  shelf:  ['Bolts', 'Nuts', 'Washers', 'Screws', 'Batteries', 'Light bulbs', 'Tape rolls', 'Pens', 'Work gloves', 'Medicine boxes', 'Sensors', 'Cable reels']
};
const items = []; Object.entries(ITEMS).forEach(([cat, names]) => names.forEach(n => items.push({ sku: 'ITM-' + pad(items.length + 1), name: n, category: cat })));
const byCat = {}; items.forEach(i => (byCat[i.category] = byCat[i.category] || []).push(i));

/* ---------------- warehouse specs ---------------- */
// regions: [x1, y1, x2, y2, rackType]  (rectangles between aisles; racks are packed inside)
const SPEC = [
  { code: 'W1', country: 'LK', name: 'Production hall 2', floor: 'Floor 4', w: 124, h: 84,
    outline: [[0,4],[3,4],[3,0],[8,0],[8,4],[116,4],[116,0],[121,0],[121,4],[124,4],[124,80],[121,80],[121,84],[116,84],[116,80],[8,80],[8,84],[3,84],[3,80],[0,80]],
    zones: [],
    gates: [['inbound','left',0,32],['inbound','left',0,58],['inbound','top',4,21],['inbound','top',4,66],['inbound','bottom',80,21],
            ['outbound','right',124,32],['outbound','right',124,42],['outbound','right',124,58],['outbound','bottom',80,66,'closed','Dock leveller under repair'],['outbound','bottom',80,110]],
    lanes: [[[3,32],[121,32]], [[21,42],[121,42]], [[3,58],[121,58]], [[21,20],[110,20]], [[21,67.5],[110,67.5]],
            [[21,7],[21,42],[21,77]], [[43,20],[43,74.3]], [[66,7],[66,77]], [[88,20],[88,74.3]], [[110,20],[110,77]]],
    blocks: [[39.6,67.5,46.4,77.7],[84.6,67.5,96.5,77.7]],           // keep racks off the aisle extensions that lead to the parking spurs
    parking: [{ kind: 'forklift', from: [21,14], dir: [-1,0], len: 17, max: 8 }, { kind: 'forklift', from: [43,74.3], dir: [-1,0], len: 18, max: 8 }, { kind: 'forklift', from: [43,74.3], dir: [1,0], len: 20, max: 8 }, { kind: 'robot', from: [88,74.3], dir: [1,0], len: 16, max: 6 }],
    rest: { sizes: [[12,8],[10,7],[8,6]] }, pack: { stations: 2 },
    carts: { stands: 6, perStand: 4 },
    spots: [[43,32,'charging'],[88,58,'charging'],[66,42,'station'],[21,67.5,'charging'],[110,20,'charging']],
    regions: [
      [3.6,4,21,32,'pallet'], [21,4,66,20,'pallet'], [66,4,110,20,'pallet'], [110,4,120.4,32,'shelf'],
      [21,20,43,32,'pallet'], [43,20,66,32,'pallet'], [66,20,88,32,'bulk'], [88,20,110,32,'bulk'],
      [21,32,43,42,'shelf'], [43,32,66,42,'shelf'], [66,32,88,42,'shelf'], [88,32,110,42,'shelf'],
      [3.6,32,21,58,'bulk'], [110,32,120.4,42,'shelf'], [110,42,120.4,58,'shelf'],
      [21,42,43,58,'pallet'], [43,42,66,58,'pallet'], [66,42,88,58,'bulk'], [88,42,110,58,'bulk'],
      [3.6,58,21,80,'pallet'], [21,58,43,67.5,'shelf'], [43,58,66,67.5,'pallet'], [66,58,88,67.5,'shelf'], [88,58,110,67.5,'pallet'], [110,58,120.4,80,'shelf'],
      [21,67.5,66,80,'shelf'], [66,67.5,110,80,'shelf']
    ] },
  { code: 'W2', country: 'LK', name: 'Small storeroom', floor: 'Floor 1', w: 52, h: 38,
    outline: [[0,0],[52,0],[52,38],[0,38]], zones: [],
    gates: [['inbound','left',0,9.5],['inbound','left',0,23.5],['inbound','bottom',38,29.5],
            ['outbound','right',52,11],['outbound','right',52,30],['outbound','bottom',38,45.5]],
    lanes: [[[3,9.5],[29.5,9.5]], [[3,23.5],[29.5,23.5]], [[29.5,9.5],[29.5,35]], [[29.5,11],[51,11]], [[29.5,30],[51,30]], [[45.5,11],[45.5,35]]],
    parking: [{ kind: 'forklift', from: [29.5,16.5], dir: [-1,0], len: 24, max: 6 }],
    rest: { sizes: [[8,6],[7,5]] }, pack: { stations: 1 }, blocks: [[32,31.2,41,38]],
    carts: { stands: 2, perStand: 4 },
    spots: [[29.5,23.5,'charging'],[47,30,'station']],
    regions: [[3.6,0,29.5,9.5,'shelf'], [3.6,9.5,29.5,23.5,'shelf'], [3.6,23.5,29.5,38,'pallet'],
              [29.5,0,50,11,'shelf'], [29.5,11,45.5,30,'pallet'], [29.5,30,45.5,38,'shelf']] },
  { code: 'W3', country: 'GB', name: 'Cold & bulk depot (L-shape)', floor: 'Floor 2', w: 96, h: 66,
    outline: [[0,0],[96,0],[96,34],[60,34],[60,66],[0,66]],
    zones: [[3.4, 3.6, 30.8, 25.4, 'Cold zone', '#f4f6f9']],
    gates: [['inbound','left',0,31],['inbound','left',0,56],['inbound','top',0,36],['inbound','top',0,63,'closed','Fire-safety inspection'],['inbound','bottom',66,36],
            ['outbound','right',96,5],['outbound','right',96,29],['outbound','bottom',34,86]],
    lanes: [[[3,31],[93,31]], [[36,3],[36,31],[36,63]], [[63,3],[63,31]], [[3,56],[36,56]], [[63,5.2],[93,5.2]], [[80,5.2],[80,31]]],
    parking: [{ kind: 'forklift', from: [36,45], dir: [-1,0], len: 30, max: 9 }, { kind: 'robot', from: [63,21], dir: [1,0], len: 17, max: 3 }, { kind: 'robot', from: [63,12], dir: [1,0], len: 17, max: 3 }],
    rest: { sizes: [[10,7],[8,6]] }, pack: { stations: 1 },
    carts: { stands: 3, perStand: 4 },
    spots: [[36,31,'charging'],[63,31,'charging'],[80,31,'station']],
    regions: [[3.6,3.6,36,31,'cold'], [36,3.6,63,31,'pallet'], [63,5,80,31,'shelf'], [80,5,96,31,'bulk'],
              [3.6,31,36,56,'pallet'], [3.6,56,36,66,'shelf'], [36,31,60,66,'bulk']] }
];

/* ---------------- geometry helpers ---------------- */
const inPoly = (p, pg) => { let c = false; for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) { const [a, b] = pg[i], [e, g] = pg[j]; if ((b > p[1]) !== (g > p[1]) && p[0] < (e - a) * (p[1] - b) / (g - b) + a) c = !c; } return c; };
const onEdge = (p, pg) => pg.some((a, i) => { const b = pg[(i + 1) % pg.length]; return Math.abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0])) < 1e-9 && p[0] >= Math.min(a[0],b[0])-1e-9 && p[0] <= Math.max(a[0],b[0])+1e-9 && p[1] >= Math.min(a[1],b[1])-1e-9 && p[1] <= Math.max(a[1],b[1])+1e-9; });
const polyArea = p => Math.abs(p.reduce((a, c, i) => { const n = p[(i + 1) % p.length]; return a + c[0] * n[1] - n[0] * c[1]; }, 0)) / 2;
const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

function makeGates(spec) {
  const n = { inbound: 0, outbound: 0 };
  return spec.gates.map(([type, side, wall, c, status, reason]) => {
    n[type]++;
    let x, y, w, h;
    if (side === 'left')   { x = wall + GATE_GAP;            y = c - GATE_L / 2; w = GATE_D; h = GATE_L; }
    if (side === 'right')  { x = wall - GATE_D - GATE_GAP;   y = c - GATE_L / 2; w = GATE_D; h = GATE_L; }
    if (side === 'top')    { x = c - GATE_L / 2; y = wall + GATE_GAP;            w = GATE_L; h = GATE_D; }
    if (side === 'bottom') { x = c - GATE_L / 2; y = wall - GATE_D - GATE_GAP;   w = GATE_L; h = GATE_D; }
    return { id: `${spec.code}-${type === 'inbound' ? 'IN' : 'OUT'}-${n[type]}`, label: (type === 'inbound' ? 'IN ' : 'OUT ') + n[type], type, side, wall, status: status || 'open', ...(status === 'closed' ? { closedReason: reason || 'Closed' } : {}),
             x: r2(x), y: r2(y), w, h, center: { x: r2(x + w / 2), y: r2(y + h / 2) } };
  });
}
function snap(docks, pts) {      // snap each aisle end to the gate it points at
  const out = pts.map(p => p.slice());
  [0, pts.length - 1].forEach(i => {
    const p = out[i], q = out[i === 0 ? 1 : i - 1], horiz = p[1] === q[1];
    const g = docks.find(d => horiz
      ? (d.side === 'left' || d.side === 'right') && p[1] >= d.y - .01 && p[1] <= d.y + d.h + .01 && ((p[0] < q[0]) === (d.side === 'left')) && Math.abs(p[0] - (d.side === 'left' ? d.x + d.w : d.x)) < 6
      : (d.side === 'top' || d.side === 'bottom') && p[0] >= d.x - .01 && p[0] <= d.x + d.w + .01 && ((p[1] < q[1]) === (d.side === 'top')) && Math.abs(p[1] - (d.side === 'top' ? d.y + d.h : d.y)) < 6);
    if (!g) return;
    if (horiz) p[0] = r2(g.side === 'left' ? g.x + g.w : g.x); else p[1] = r2(g.side === 'top' ? g.y + g.h : g.y);
  });
  return out;
}

/* pack racks of one type into a region; picks the rack size that gives the most bays */
function pack(region, type, outline, blocked) {
  const [x1, y1, x2, y2] = region, [cw, ch] = CELL[type], strip = type === 'pallet' ? 2.6 : 0, sepX = strip ? .8 : 1.4;
  const availW = x2 - x1 - 2 * M, availH = y2 - y1 - 2 * M - LABEL;
  let best = null;
  for (let cols = 1; cols <= 14; cols++) for (let rows = 1; rows <= 10; rows++) {
    const w = cols * cw, h = rows * ch; if (w > 24 || h > 16) continue;
    const nx = Math.floor((availW + sepX) / (strip + w + sepX)), ny = Math.floor((availH + SEPY) / (h + SEPY));
    if (nx < 1 || ny < 1) continue;
    const totW = nx * (strip + w) + (nx - 1) * sepX, totH = ny * h + (ny - 1) * SEPY;
    const ox = x1 + M + (availW - totW) / 2, oy = y1 + M + LABEL + (availH - totH) / 2, list = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = r2(ox + i * (strip + w + sepX) + strip), y = r2(oy + j * (h + SEPY));
      const box = [x - strip, y - LABEL, x + w, y + h];
      const corners = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      if (blocked.some(b => hit(box, b))) continue;
      if (!corners.every(c => inPoly(c, outline) || onEdge(c, outline))) continue;
      list.push({ type, x, y, cols, rows, cw, ch });
    }
    const bays = list.reduce((a, r) => a + r.cols * r.rows, 0);
    if (!best || bays > best.bays || (bays === best.bays && list.length < best.list.length)) best = { bays, list };
  }
  return best ? best.list : [];
}

/* parking: a spur leaves an aisle; slots sit on both sides of the spur (skipping any place that is too close to an aisle, gate or wall) */
const boxDist = (a, b) => Math.hypot(Math.max(a[0] - b[2], b[0] - a[2], 0), Math.max(a[1] - b[3], b[1] - a[3], 0));
function buildParking(spec, docks, lanes) {
  const parking = [], spurs = [];
  (spec.parking || []).forEach((pk, pi) => {
    const [fx, fy] = pk.from, [dx, dy] = pk.dir, nx = -dy, ny = dx, slots = [], id = `${spec.code}-PK${pi + 1}`;
    const aisleBoxes = lanes.map(l => l.points.slice(1).map((q, k) => { const p = l.points[k]; return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]; })).flat();
    for (let s = 4.3; s <= pk.len - 1.3 && slots.length < pk.max; s += 2.6) for (const sd of [1, -1]) {
      if (slots.length >= pk.max) break;
      const cx = fx + dx * s + nx * sd * 2.8, cy = fy + dy * s + ny * sd * 2.8, w = dx !== 0 ? 2.4 : 3.2, h = dx !== 0 ? 3.2 : 2.4, box = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
      const corners = [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]];
      if (!corners.every(c => inPoly(c, spec.outline) || onEdge(c, spec.outline))) continue;
      if (docks.some(d => hit(box, [d.x - 2.4, d.y - 2.4, d.x + d.w + 2.4, d.y + d.h + 2.4]))) continue;
      if (aisleBoxes.some(b => boxDist(box, b) < 2.2)) continue;                              // keeps clear of every aisle (vehicle lane + half a vehicle)
      slots.push({ id: `${id}-S${pad(slots.length + 1, 2)}`, x: r2(cx), y: r2(cy), w, h, side: sd > 0 ? 'right' : 'left', node: { x: r2(fx + dx * s), y: r2(fy + dy * s) } });
    }
    if (!slots.length) { console.warn('no parking slots for', id); return; }
    const reach = Math.max(...slots.map(sl => Math.hypot(sl.node.x - fx, sl.node.y - fy))) + 1.5, ex = r2(fx + dx * reach), ey = r2(fy + dy * reach);
    spurs.push({ id: `${spec.code}-K${pad(pi + 1, 2)}`, name: `Parking spur ${pi + 1}`, kind: 'parking', widthM: 3.2, points: [[fx, fy], [ex, ey]], lengthM: r2(reach) });
    const xs = slots.flatMap(sl => [sl.x - sl.w / 2, sl.x + sl.w / 2]).concat([ex]), ys = slots.flatMap(sl => [sl.y - sl.h / 2, sl.y + sl.h / 2]).concat([ey]);      // the box starts at the first slot, not at the aisle junction
    const PAD = .8, TOP = 2.2, area = { x: r2(Math.min(...xs) - PAD), y: r2(Math.min(...ys) - TOP), w: 0, h: 0 }; area.w = r2(Math.max(...xs) + PAD - area.x); area.h = r2(Math.max(...ys) + PAD - area.y);
    parking.push({ id, kind: pk.kind, name: pk.kind === 'forklift' ? 'Forklift parking' : 'Robot parking', spur: spurs[spurs.length - 1].id, area, slots });
  });
  return { parking, spurs };
}

/* rest room: a room for the employees who have no work. A short spur road leads from an aisle to its door; the seats are inside.
   It is placed before the racks so that the racks pack around it. */
function restInfo(r, spec) {
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2, col = cx < spec.w / 3 ? 'west' : cx > spec.w * 2 / 3 ? 'east' : 'middle', row = cy < spec.h / 3 ? 'north' : cy > spec.h * 2 / 3 ? 'south' : 'middle';
  return { sizeM: { w: r.w, h: r.h }, areaM2: r2(r.w * r.h), center: { x: r2(cx), y: r2(cy) }, bounds: { x1: r.x, y1: r.y, x2: r2(r.x + r.w), y2: r2(r.y + r.h) }, seatCount: r.seats.length, capacityEmployees: r.seats.length * 4, seatsNote: 'up to 4 employees share one seat spot',
    location: (row === 'middle' && col === 'middle' ? 'centre' : (row === 'middle' ? '' : row) + (row !== 'middle' && col !== 'middle' ? '-' : '') + (col === 'middle' ? '' : col)) + ' part of the warehouse', doorSide: r.door.x >= r.x + r.w - 1e-6 ? 'east' : r.door.x <= r.x + 1e-6 ? 'west' : r.door.y >= r.y + r.h - 1e-6 ? 'south' : 'north' };
}
function buildRestRoom(spec, docks, lanes, parking, blocked) {
  const cfg = spec.rest; if (!cfg) return { rooms: [], spurs: [] };
  const aisleSegs = lanes.filter(l => l.kind !== 'parking').flatMap(l => l.points.slice(1).map((q, k) => [l.points[k], q]));
  const aisleBoxes = lanes.map(l => l.points.slice(1).map((q, k) => { const p = l.points[k]; return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]; })).flat();
  const L = 3, out = docks.filter(d => d.type === 'outbound'), cx0 = out.reduce((a, d) => a + d.center.x, 0) / (out.length || 1), cy0 = out.reduce((a, d) => a + d.center.y, 0) / (out.length || 1);
  let bestRoom = null;
  for (const [si, [W, D]] of cfg.sizes.entries()) {
    for (const sg of aisleSegs) {
      const own = [Math.min(sg[0][0], sg[1][0]), Math.min(sg[0][1], sg[1][1]), Math.max(sg[0][0], sg[1][0]), Math.max(sg[0][1], sg[1][1])], isOwn = b => b[0] === own[0] && b[1] === own[1] && b[2] === own[2] && b[3] === own[3];
      const horiz = sg[0][1] === sg[1][1], len = Math.hypot(sg[1][0] - sg[0][0], sg[1][1] - sg[0][1]);
      for (let t = 5; t <= len - 5; t += 2.5) for (const side of [1, -1]) {
        const fx = horiz ? Math.min(sg[0][0], sg[1][0]) + t : sg[0][0], fy = horiz ? sg[0][1] : Math.min(sg[0][1], sg[1][1]) + t;
        const dx = horiz ? 0 : side, dy = horiz ? side : 0;                                                    // the spur leaves the aisle sideways
        const door = [fx + dx * L, fy + dy * L];
        const room = dx !== 0 ? [door[0] + (dx > 0 ? 0 : -D), door[1] - W / 2, door[0] + (dx > 0 ? D : 0), door[1] + W / 2] : [door[0] - W / 2, door[1] + (dy > 0 ? 0 : -D), door[0] + W / 2, door[1] + (dy > 0 ? D : 0)];
        const box = [room[0] - .6, room[1] - .6, room[2] + .6, room[3] + .6];
        const spurBox = [Math.min(fx, door[0]) - 1.5, Math.min(fy, door[1]) - 1.5, Math.max(fx, door[0]) + 1.5, Math.max(fy, door[1]) + 1.5];
        if (![[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]].every(c => inPoly(c, spec.outline) || onEdge(c, spec.outline))) continue;
        if (docks.some(d => hit(box, [d.x - 2, d.y - 2, d.x + d.w + 2, d.y + d.h + 2]))) continue;
        if (parking.some(p => hit(box, [p.area.x - 1, p.area.y - 1, p.area.x + p.area.w + 1, p.area.y + p.area.h + 1]))) continue;
        if (spec.spots.some(([x, y]) => hit(box, [x - 2.4, y - 2.4, x + 2.4, y + 2.4]))) continue;
        if (aisleBoxes.some(b => !isOwn(b) && (boxDist(box, b) < 2.4 || boxDist([fx, fy, fx, fy], b) < 2.0))) continue;     // clear of every aisle except the one the spur leaves, and the spur does not start beside a junction
        if (aisleBoxes.some(b => isOwn(b) && boxDist(box, b) < L - .1 && boxDist(box, b) > 0 && false)) continue;
        if (blocked.some(b => hit(box, b))) continue;
        const PITCH = 1.7, cols = Math.floor((room[2] - room[0] - 1.4) / PITCH) + 1, rows = Math.floor((room[3] - room[1] - 1.4) / PITCH) + 1, seats = [];
        const ox = room[0] + ((room[2] - room[0]) - (cols - 1) * PITCH) / 2, oy = room[1] + ((room[3] - room[1]) - (rows - 1) * PITCH) / 2;
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) seats.push({ id: `${spec.code}-RR1-S${pad(seats.length + 1, 2)}`, x: r2(ox + i * PITCH), y: r2(oy + j * PITCH), w: 1.3, h: 1.3, node: { x: r2(door[0]), y: r2(door[1]) } });
        if (seats.length < 4) continue;
        const spur = { id: `${spec.code}-K90`, name: 'Rest room road', kind: 'parking', widthM: 3.2, points: [[fx, fy], [r2(door[0]), r2(door[1])]], lengthM: L };
        const dist = Math.hypot((room[0] + room[2]) / 2 - cx0, (room[1] + room[3]) / 2 - cy0) + si * 8;
        if (bestRoom && bestRoom.dist <= dist) continue;
        bestRoom = { dist, spurs: [spur], rooms: [{ id: `${spec.code}-RR1`, name: 'Rest room', spur: spur.id, x: r2(room[0]), y: r2(room[1]), w: r2(room[2] - room[0]), h: r2(room[3] - room[1]), door: { x: r2(door[0]), y: r2(door[1]) }, seats }].map(r => ({ ...r, ...restInfo(r, spec) })) };
      }
    }
  }
  if (bestRoom) return bestRoom;
  console.warn('no space for a rest room in', spec.code); return { rooms: [], spurs: [] };
}

/* ---------------- build ---------------- */
const out = { warehouses: [], locations: [] };
const stock = {};
for (const spec of SPEC) {
  const docks = makeGates(spec);
  const blocked = docks.map(d => [d.x - 1.5, d.y - 1.5, d.x + d.w + 1.5, d.y + d.h + 1.5]);
  const spots = spec.spots.map(([x, y, kind], i) => { blocked.push([x - 3.4, y - 3.4, x + 3.4, y + 3.4]); return { id: `${spec.code}-P${pad(i + 1, 2)}`, x, y, icon: kind === 'charging' ? '⚡' : '▣', kind }; });
  const lanes = spec.lanes.map((pts, i) => {
    const p = snap(docks, pts);
    return { id: `${spec.code}-A${pad(i + 1, 2)}`, name: `Aisle ${i + 1}`, kind: 'aisle', widthM: 3.2, points: p, lengthM: r2(p.slice(1).reduce((a, q, k) => a + Math.hypot(q[0] - p[k][0], q[1] - p[k][1]), 0)) };
  });
  (spec.blocks || []).forEach(b => blocked.push(b));
  const pk = buildParking(spec, docks, lanes); lanes.push(...pk.spurs);
  pk.parking.forEach(p => blocked.push([p.area.x - 1.6, p.area.y - 1.6, p.area.x + p.area.w + 1.6, p.area.y + p.area.h + 1.6]));
  const rr = buildRestRoom(spec, docks, lanes, pk.parking, blocked); lanes.push(...rr.spurs);
  rr.rooms.forEach(r => blocked.push([r.x - 2.4, r.y - 2.4, r.x + r.w + 2.4, r.y + r.h + 2.4]));
  const zones = spec.zones.map((z, i) => ({ id: `${spec.code}-Z${pad(i + 1, 2)}`, x: z[0], y: z[1], w: z[2], h: z[3], name: z[4], color: z[5] }));
  const racks = [];
  spec.regions.forEach(rg => pack(rg, rg[4], spec.outline, blocked).forEach(p => {
    const id = 'R' + pad(racks.length + 1, 2), bays = p.cols * p.rows, size = { w: r2(p.cols * p.cw), h: r2(p.rows * p.ch) };
    const x2 = r2(p.x + size.w), y2 = r2(p.y + size.h);
    const z = zones.find(z => p.x >= z.x && x2 <= z.x + z.w && p.y >= z.y && y2 <= z.y + z.h);
    racks.push({ id, type: p.type, position: { x: p.x, y: p.y }, grid: { cols: p.cols, rows: p.rows }, bay: { w: p.cw, h: p.ch }, size, bays, shelves: bays * SHELVES, bins: bays * SHELVES * BINS,
      bounds: { x1: p.x, y1: p.y, x2, y2, cx: r2(p.x + size.w / 2), cy: r2(p.y + size.h / 2) },
      corners: [[p.x, p.y], [x2, p.y], [x2, y2], [p.x, y2]], orientation: size.w >= size.h ? 'horizontal' : 'vertical', zone: z ? z.name : 'Main storage',
      locationRange: { first: `${spec.code}-${id}-BY001-S1-BN1`, last: `${spec.code}-${id}-BY${pad(bays)}-S4-BN2` },
      bayList: Array.from({ length: bays }, (_, i) => ({ bay: i + 1, col: i % p.cols + 1, row: Math.floor(i / p.cols) + 1, x: r2(p.x + (i % p.cols) * p.cw), y: r2(p.y + Math.floor(i / p.cols) * p.ch), w: p.cw, h: p.ch })) });
  }));
  // cart stands: small stores beside shelving racks where employees keep hand carts, one cart after the other
  const CW = 1.6, CH = 1.0, CP = 1.2, cartStands = [];
  {
    const cfg = spec.carts || { stands: 0, perStand: 4 }, n = cfg.perStand, sh = n * CP + .4, sw = CW + .4;
    const aisleBoxes = lanes.map(l => l.points.slice(1).map((q, k) => { const p = l.points[k]; return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]; })).flat();
    const why = (m, box) => { if (process.env.DBG) console.log(spec.code, 'cart rejected:', m, box.map(v => +v.toFixed(1))); return false; };
    const free = box => {
      const c = [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]];
      if (!c.every(p => inPoly(p, spec.outline) || onEdge(p, spec.outline))) return why('outline', box);
      if (racks.some(r => hit(box, [r.bounds.x1 - .6, r.bounds.y1 - .6 - LABEL, r.bounds.x2 + .6, r.bounds.y2 + .6]))) return why('rack', box);
      if (docks.some(d => hit(box, [d.x - 1.5, d.y - 1.5, d.x + d.w + 1.5, d.y + d.h + 1.5]))) return why('gate', box);
      if (pk.parking.some(p => hit(box, [p.area.x - 1, p.area.y - 1, p.area.x + p.area.w + 1, p.area.y + p.area.h + 1]))) return why('parking', box);
      if (rr.rooms.some(r => hit(box, [r.x - .6, r.y - .6, r.x + r.w + .6, r.y + r.h + .6]))) return why('rest room', box);
      if (spec.spots.some(([x, y]) => hit(box, [x - 2.4, y - 2.4, x + 2.4, y + 2.4]))) return why('station', box);
      if (cartStands.some(s => hit(box, [s.x - 1, s.y - 1, s.x + s.w + 1, s.y + s.h + 1]))) return why('stand', box);
      if (aisleBoxes.some(b => boxDist(box, b) < 1.7)) return why('aisle', box);               // clear of the vehicle road (lane 0.6 m + half a vehicle 0.8 m)
      return true;
    };
    rr.rooms.forEach(room => {                                                                                   // the first cart stand is next to the rest room
      const hw = n * CP + .4, hh = CW + .4, g2 = .8, rx2 = room.x + room.w, ry2 = room.y + room.h;
      const tries = [[room.x - g2 - sw, room.y, 'v'], [rx2 + g2, room.y, 'v'], [room.x, room.y - g2 - hh, 'h'], [room.x, ry2 + g2, 'h'], [rx2 - hw, room.y - g2 - hh, 'h'], [rx2 - hw, ry2 + g2, 'h'], [room.x - g2 - sw, ry2 - sh, 'v'], [rx2 + g2, ry2 - sh, 'v']];
      for (const [x, y, o] of tries) {
        const W = o === 'v' ? sw : hw, H = o === 'v' ? sh : hh;
        if (!free([x, y, x + W, y + H])) continue;
        const id = `${spec.code}-CS${cartStands.length + 1}`;
        cartStands.push({ id, name: 'Cart stand', restRoom: room.id, orientation: o === 'v' ? 'vertical' : 'horizontal', x: r2(x), y: r2(y), w: r2(W), h: r2(H), count: n,
          slots: Array.from({ length: n }, (_, i) => o === 'v' ? { id: `${id}-C${i + 1}`, x: r2(x + W / 2), y: r2(y + .2 + i * CP + CH / 2), w: CW, h: CH } : { id: `${id}-C${i + 1}`, x: r2(x + .2 + i * CP + CH / 2), y: r2(y + H / 2), w: CH, h: CW }) });
        break;
      }
    });
    racks.filter(r => r.type === 'shelf').concat(racks.filter(r => r.type !== 'shelf')).forEach(r => {        // beside shelving first, then any other rack
      if (cartStands.length >= cfg.stands) return;
      if (cartStands.some(s => Math.hypot(s.x - r.bounds.x1, s.y - r.bounds.y1) < 10)) return;                 // spread the stands out
      const hw = n * CP + .4, hh = CW + .4;                                                                       // a horizontal stand: carts side by side
      const tries = [[r.bounds.x1 - .8 - sw, r.bounds.y1 - .2, 'v'], [r.bounds.x1 - .8 - sw, r.bounds.y2 + .2 - sh, 'v'], [r.bounds.x2 + .8, r.bounds.y1 - .2, 'v'], [r.bounds.x2 + .8, r.bounds.y2 + .2 - sh, 'v'],
        [r.bounds.x1, r.bounds.y2 + .8, 'h'], [r.bounds.x2 - hw, r.bounds.y2 + .8, 'h'], [r.bounds.x1, r.bounds.y1 - .8 - LABEL - hh, 'h'], [r.bounds.x2 - hw, r.bounds.y1 - .8 - LABEL - hh, 'h']];
      for (const [x, y, o] of tries) {
        const W = o === 'v' ? sw : hw, H = o === 'v' ? sh : hh;
        if (!free([x, y, x + W, y + H])) continue;
        const id = `${spec.code}-CS${cartStands.length + 1}`;
        cartStands.push({ id, name: 'Cart stand', rack: r.id, orientation: o === 'v' ? 'vertical' : 'horizontal', x: r2(x), y: r2(y), w: r2(W), h: r2(H), count: n,
          slots: Array.from({ length: n }, (_, i) => o === 'v'
            ? { id: `${id}-C${i + 1}`, x: r2(x + W / 2), y: r2(y + .2 + i * CP + CH / 2), w: CW, h: CH }
            : { id: `${id}-C${i + 1}`, x: r2(x + .2 + i * CP + CH / 2), y: r2(y + H / 2), w: CH, h: CW }) });
        break;
      }
    });
  }
  // packing stations: small tables near the outbound gates where picked items are packed before they go out
  const packStations = [];
  {
    const aisleBoxes2 = lanes.map(l => l.points.slice(1).map((q, k) => { const p = l.points[k]; return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]; })).flat();
    let PW = 5.2, PH = 3.0; const want = (spec.pack && spec.pack.stations) || 0;
    const ok = (box, spur) => [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]].every(c => inPoly(c, spec.outline) || onEdge(c, spec.outline))
      && !racks.some(r => hit(box, [r.bounds.x1 - .8, r.bounds.y1 - .8 - LABEL * .5, r.bounds.x2 + .8, r.bounds.y2 + .8]))
      && !docks.some(d => hit(box, [d.x - 1.5, d.y - 1.5, d.x + d.w + 1.5, d.y + d.h + 1.5]))
      && !pk.parking.some(p => hit(box, [p.area.x - 1, p.area.y - 1, p.area.x + p.area.w + 1, p.area.y + p.area.h + 1]))
      && !rr.rooms.some(r => hit(box, [r.x - 1, r.y - 1, r.x + r.w + 1, r.y + r.h + 1]))
      && !cartStands.some(s => hit(box, [s.x - 1, s.y - 1, s.x + s.w + 1, s.y + s.h + 1]))
      && !spec.spots.some(([x, y]) => hit(box, [x - 2.4, y - 2.4, x + 2.4, y + 2.4]))
      && !packStations.some(s => hit(box, [s.x - 1.5, s.y - 1.5, s.x + s.w + 1.5, s.y + s.h + 1.5]))
      && (spur || !aisleBoxes2.some(b => boxDist(box, b) < 1.7) && aisleBoxes2.some(b => boxDist(box, b) < 12));
    const aisleSegs2 = lanes.filter(l => l.kind === 'aisle').flatMap(l => l.points.slice(1).map((q, k) => [l.points[k], q])), PL = 3;
    docks.filter(d => d.type === 'outbound').forEach(d => {
      if (packStations.length >= want) return;
      let best = null;
      for (const [PW0, PH0] of [[5.2, 3.0], [4.2, 2.6]]) { if (best) break; PW = PW0; PH = PH0;
      for (const sg of aisleSegs2) {
        const own = [Math.min(sg[0][0], sg[1][0]), Math.min(sg[0][1], sg[1][1]), Math.max(sg[0][0], sg[1][0]), Math.max(sg[0][1], sg[1][1])], isOwn = bb => bb[0] === own[0] && bb[1] === own[1] && bb[2] === own[2] && bb[3] === own[3];
        const horiz = sg[0][1] === sg[1][1], len = Math.hypot(sg[1][0] - sg[0][0], sg[1][1] - sg[0][1]);
        for (let t = 4; t <= len - 4; t += 2) for (const side of [1, -1]) {
          const fx = horiz ? Math.min(sg[0][0], sg[1][0]) + t : sg[0][0], fy = horiz ? sg[0][1] : Math.min(sg[0][1], sg[1][1]) + t, dx = horiz ? 0 : side, dy = horiz ? side : 0, door = [fx + dx * PL, fy + dy * PL];
          const box = dx !== 0 ? [door[0] + (dx > 0 ? 0 : -PW), door[1] - PH / 2, door[0] + (dx > 0 ? PW : 0), door[1] + PH / 2] : [door[0] - PW / 2, door[1] + (dy > 0 ? 0 : -PH), door[0] + PW / 2, door[1] + (dy > 0 ? PH : 0)];
          const spurBox = [Math.min(fx, door[0]) - 1.2, Math.min(fy, door[1]) - 1.2, Math.max(fx, door[0]) + 1.2, Math.max(fy, door[1]) + 1.2];
          if (!ok(box, true)) continue;
          if (aisleBoxes2.some(bb => !isOwn(bb) && (boxDist(box, bb) < 1.8 || boxDist([fx, fy, fx, fy], bb) < 2.0))) continue;
          if (aisleBoxes2.some(bb => !isOwn(bb) && hit(spurBox, bb))) continue;
          if (cartStands.some(s => hit(spurBox, [s.x - .5, s.y - .5, s.x + s.w + .5, s.y + s.h + .5]))) continue;
          const dd = Math.hypot((box[0] + box[2]) / 2 - d.center.x, (box[1] + box[3]) / 2 - d.center.y);
          if (!best || dd < best.dd) best = { dd, box, fx, fy, door };
        }
      }
      }
      if (!best) return;
      const n = packStations.length + 1, spur = { id: `${spec.code}-K9${n}`, name: 'Packing station road', kind: 'parking', widthM: 3.2, points: [[r2(best.fx), r2(best.fy)], [r2(best.door[0]), r2(best.door[1])]], lengthM: PL };
      lanes.push(spur); aisleBoxes2.push([Math.min(spur.points[0][0], spur.points[1][0]), Math.min(spur.points[0][1], spur.points[1][1]), Math.max(spur.points[0][0], spur.points[1][0]), Math.max(spur.points[0][1], spur.points[1][1])]);
      packStations.push({ id: `${spec.code}-PS${n}`, name: 'Packing station', gate: d.id, spur: spur.id, x: r2(best.box[0]), y: r2(best.box[1]), w: PW, h: PH, node: { x: r2(best.door[0]), y: r2(best.door[1]) } });
    });
  }
  { // direction of the aisles: the go road (dashed) leads AWAY from the rest room (where the people who go to pick start), the come road (solid) leads back to it
    const pts = rr.rooms.length ? [[rr.rooms[0].door.x, rr.rooms[0].door.y]] : packStations.map(p => [p.x + p.w / 2, p.y + p.h / 2]);
    const dep = pts.length ? [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length] : [0, 0];
    lanes.filter(l => l.kind === 'aisle').forEach(l => { const f = l.points[0], t = l.points[l.points.length - 1]; if (Math.hypot(f[0] - dep[0], f[1] - dep[1]) > Math.hypot(t[0] - dep[0], t[1] - dep[1]) + 1e-6) l.points.reverse(); l.direction = 'a-to-b leads away from the rest room (go road, dashed); b-to-a leads back to it (come road, solid)'; });
  }
  // stock for every bin
  let filledTotal = 0;
  racks.forEach(r => {
    let filled = 0;
    for (let b = 0; b < r.bays; b++) for (let s = 1; s <= SHELVES; s++) for (let n = 1; n <= BINS; n++) {
      const code = `${spec.code}-${r.id}-BY${pad(b + 1)}-S${s}-BN${n}`, h = hash(code);
      const bp = hash(`${spec.code}-${r.id}-BY${pad(b + 1)}`) % 100;      // fill profile of the whole bay
      const prof = bp < 8 ? 'sparse' : bp < 28 ? 'low' : bp < 58 ? 'half' : 'full';
      const emptyChance = { sparse: 60, low: 25, half: 10, full: 3 }[prof];
      if (h % 100 < emptyChance) continue;                         // empty bin
      const cap = CAP[r.type], list = byCat[r.type], it = list[(h >>> 3) % list.length], f = (hash('q' + code) >>> 8) % 1000 / 1000;
      let q;
      if (prof === 'sparse') q = 1 + (h >>> 4) % 2;
      else if (prof === 'low') q = Math.max(3, Math.round(cap * (.08 + f * .24)));
      else if (prof === 'half') q = Math.round(cap * (.38 + f * .34));
      else q = Math.round(cap * (.78 + f * .22));
      const hh = hash('m' + code), sold = 20 + (hh >>> 6) % 380, ret = Math.round(sold * ((hh >>> 3) % 12) / 100), adj = ((hh >>> 9) % 11) - 5;
      out.locations.push({ code, warehouse: spec.code, rack: r.id, bay: b + 1, shelf: s, bin: n, sku: it.sku, item: it.name, qty: Math.min(cap, q), capacity: cap, sold, returned: ret, adjusted: adj });
      const st = stock[it.sku] = stock[it.sku] || { sku: it.sku, item: it.name, totalQty: 0, bins: 0, byWarehouse: {} };
      st.totalQty += Math.min(cap, q); st.bins++; st.byWarehouse[spec.code] = (st.byWarehouse[spec.code] || 0) + Math.min(cap, q);
      filled++;
    }
    r.filledBins = filled; r.emptyBins = r.bins - filled; filledTotal += filled;
  });
  const xs = spec.outline.map(p => p[0]), ys = spec.outline.map(p => p[1]), area = polyArea(spec.outline);
  const bins = racks.reduce((a, r) => a + r.bins, 0), rackArea = r2(racks.reduce((a, r) => a + r.size.w * r.size.h, 0));
  out.warehouses.push({ code: spec.code, country: spec.country, name: spec.name, floor: spec.floor, size: { w: spec.w, h: spec.h }, areaM2: area,
    shape: spec.code === 'W3' ? 'L-shape' : spec.outline.length > 4 ? 'notched-rectangle' : 'rectangle',
    totals: { racks: racks.length, bays: racks.reduce((a, r) => a + r.bays, 0), bins, filledBins: filledTotal, emptyBins: bins - filledTotal,
              rackAreaM2: rackArea, rackCoveragePct: r2(rackArea / area * 100),
              gatesInbound: docks.filter(d => d.type === 'inbound').length, gatesOutbound: docks.filter(d => d.type === 'outbound').length,
              restRooms: rr.rooms.length, restSeats: rr.rooms.reduce((a, r) => a + r.seats.length, 0), packStations: packStations.length, cartStands: cartStands.length, carts: cartStands.reduce((a, s) => a + s.count, 0), parkingSlotsForklift: pk.parking.filter(p => p.kind === 'forklift').reduce((a, p) => a + p.slots.length, 0), parkingSlotsRobot: pk.parking.filter(p => p.kind === 'robot').reduce((a, p) => a + p.slots.length, 0) },
    bounds: { x1: Math.min(...xs), y1: Math.min(...ys), x2: Math.max(...xs), y2: Math.max(...ys) },
    map: { coordinateOrigin: 'top-left', viewBox: `0 0 ${spec.w} ${spec.h}`, layers: ['outline', 'zones', 'lanes', 'docks', 'spots', 'racks', 'bays'] },
    outline: spec.outline, zones, lanes, docks, spots, parking: pk.parking, restRooms: rr.rooms, packStations, cartStands, racks });
}

/* ---------------- write ---------------- */
meta.totals = { warehouses: out.warehouses.length, racks: out.warehouses.reduce((a, w) => a + w.racks.length, 0),
  bins: out.warehouses.reduce((a, w) => a + w.totals.bins, 0), filledBins: out.locations.length, items: items.length,
  gates: out.warehouses.reduce((a, w) => a + w.docks.length, 0) };
meta.generated = new Date().toISOString().slice(0, 10);
meta.config.laneOffsetM = 0.6;
meta.config.layoutRules = `racks keep ${M} m clear of aisles, gates, stations and walls; aisles end at a gate or another aisle`;
wr('meta.json', meta); wr('items.json', items); wr('warehouses.json', out.warehouses); wr('locations.json', out.locations);
wr('rest-rooms.json', out.warehouses.flatMap(w => (w.restRooms || []).map(r => ({ warehouse: w.code, warehouseName: w.name, id: r.id, name: r.name, location: r.location, position: { x: r.x, y: r.y }, sizeM: r.sizeM, areaM2: r.areaM2, center: r.center, bounds: r.bounds, door: r.door, doorSide: r.doorSide, road: r.spur, seatSpots: r.seatCount, capacityEmployees: r.capacityEmployees, packingStations: (w.packStations || []).map(p => ({ id: p.id, gate: p.gate, x: p.x, y: p.y, w: p.w, h: p.h })), note: 'x, y are metres from the top-left corner of the warehouse' }))));
wr('stock-summary.json', Object.values(stock).sort((a, b) => a.sku.localeCompare(b.sku)));
console.log(JSON.stringify(meta.totals));
out.warehouses.forEach(w => console.log(w.code, `racks ${w.totals.racks}  bays ${w.totals.bays}  bins ${w.totals.bins}  rack coverage ${w.totals.rackCoveragePct}%`));
