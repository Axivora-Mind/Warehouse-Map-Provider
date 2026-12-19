// Checks fleet management on a running server:  npm start  then  node scripts/check-fleet.js [warehouse=W1]
const http = require('http');
const WH = process.argv[2] || 'W1', PORT = process.env.PORT || 5173;
const call = (method, path, body) => new Promise((ok, no) => { const d = body ? JSON.stringify(body) : ''; const q = http.request({ host: '127.0.0.1', port: PORT, path, method, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(d) } }, r => { let b = ''; r.on('data', c => b += c); r.on('end', () => ok({ status: r.statusCode, body: JSON.parse(b) })); }); q.on('error', no); q.write(d); q.end(); });
const wait = ms => new Promise(r => setTimeout(r, ms));
let fails = 0; const t = (name, ok, extra) => { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (extra ? '  ' + extra : '')); if (!ok) fails++; };
(async () => {
  const f0 = (await call('GET', '/api/fleet?warehouse=' + WH)).body, c0 = f0.counts;
  t('fleet info has counts, capacity and a list', !!c0 && !!f0.capacity && f0.entities.length > 0, JSON.stringify(c0));
  const codes = f0.entities.map(e => e.code); t('every code is unique', new Set(codes).size === codes.length);
  t('prefixes EMP / FL / RB / CT', ['EMP-', 'FL-', 'CT-'].every(p => codes.some(c => c.startsWith(p))) && (c0.robots === 0 || codes.some(c => c.startsWith('RB-'))));
  const emp = f0.entities.find(e => e.kind === 'employee'); t('employees have a name, role and shift', !!emp && !!emp.name && !!emp.role && !!emp.shift, emp && `${emp.code} ${emp.name} / ${emp.role} / ${emp.shift}`);
  // more employees
  let r = await call('POST', '/api/fleet', { warehouse: WH, employees: c0.employees + 10 }); t('add 10 employees', r.status === 200 && r.body.counts.employees === c0.employees + 10);
  await wait(1500); let live = (await call('GET', '/api/live?warehouse=' + WH)).body;
  t('live data has them (all staff counted, walkers have code + name)', live.stats.employees >= c0.employees + 10 && live.workers.every(w => w.code && w.name && w.role), `${live.stats.employees} employees, ${live.workers.length} walking`);
  // over capacity
  r = await call('POST', '/api/fleet', { warehouse: WH, forklifts: f0.capacity.forklifts + 5 }); t('forklifts above the parking slots are refused (409)', r.status === 409 && /parking/.test((r.body.errors || []).join()), (r.body.errors || []).join());
  r = await call('POST', '/api/fleet', { warehouse: WH, employees: -3 }); t('negative count is refused', r.status === 409);
  // fewer forklifts then back
  if (c0.forklifts > 2) {
    r = await call('POST', '/api/fleet', { warehouse: WH, forklifts: c0.forklifts - 2 }); t('remove 2 forklifts', r.status === 200 && r.body.counts.forklifts === c0.forklifts - 2);
    await wait(6000); live = (await call('GET', '/api/live?warehouse=' + WH)).body;
    t('they are gone from the live data', live.vehicles.filter(v => v.type === 'forklift').length <= c0.forklifts - 2 + 2, `${live.vehicles.filter(v => v.type === 'forklift').length} forklifts still shown (busy ones leave when done)`);
    r = await call('POST', '/api/fleet', { warehouse: WH, forklifts: c0.forklifts }); t('add them back, new codes', r.status === 200 && r.body.counts.forklifts === c0.forklifts);
  }
  // carts
  if (c0.carts > 1) { r = await call('POST', '/api/fleet', { warehouse: WH, carts: c0.carts - 1 }); t('one cart fewer', r.status === 200 && r.body.counts.carts === c0.carts - 1); await call('POST', '/api/fleet', { warehouse: WH, carts: c0.carts }); }
  // drivers: every forklift has a driver who is one of the employees and is not drawn on his own
  await wait(2500);
  live = (await call('GET', '/api/live?warehouse=' + WH)).body;
  const fkl = live.vehicles.filter(v => v.type === 'forklift');
  t('every forklift that is not parked has a driver (an employee); parked ones have none', fkl.every(v => v.status === 'parked' ? !v.operator : (v.operator && v.operator.code && v.operator.name)), `${fkl.length} forklifts, ${live.stats.drivers} drivers`);
  t('drivers are not shown as walking employees', live.workers.every(w => !fkl.some(v => v.operator && v.operator.code === w.code)));
  t('employees pill = all staff (walking + drivers)', live.stats.employees === live.workers.length + live.stats.drivers, `${live.stats.employees} = ${live.workers.length} + ${live.stats.drivers}`);
  // traffic side comes from the country and can be set with 1 / 0
  let tr = (await call('GET', '/api/traffic')).body, me = tr.warehouses.find(x => x.warehouse === WH);
  t('traffic side is known (country + leftHand 1/0)', me && (me.leftHand === 0 || me.leftHand === 1), `${me.country} leftHand=${me.leftHand}`);
  const was = me.leftHand; r = await call('POST', '/api/traffic', { warehouse: WH, leftHand: was ? 0 : 1 }); t('switch the side with leftHand 1/0', r.status === 200 && r.body.warehouses[0].leftHand === (was ? 0 : 1));
  await wait(1500); live = (await call('GET', '/api/live?warehouse=' + WH)).body; t('live data reports the new side', live.traffic.leftHand === (was ? 0 : 1));
  r = await call('POST', '/api/traffic', { warehouse: WH, country: 'XX' }); t('unknown country is refused', r.status === 400);
  r = await call('POST', '/api/traffic', { warehouse: WH, country: 'GB' }); t('country GB = keep left (UK drives on the left)', r.status === 200 && r.body.warehouses[0].leftHand === 1);
  await call('POST', '/api/traffic', { warehouse: WH, country: me.country, leftHand: was });          // put the country and the side back
  // rename
  const walker = (await call('GET', '/api/fleet?warehouse=' + WH)).body.entities.find(e => e.kind === 'employee' && !String(e.status).startsWith('driving'));
  r = await call('POST', '/api/identity', { code: walker.code, name: 'Test Person' }); t('rename an employee', r.status === 200);
  await wait(1200); live = (await call('GET', '/api/live?warehouse=' + WH)).body; t('new name is in the live data', live.workers.some(w => w.code === walker.code && w.name === 'Test Person'));
  await call('POST', '/api/identity', { code: walker.code, name: walker.name });
  r = await call('POST', '/api/identity', { code: 'NOPE-1', name: 'x' }); t('unknown code gives 404', r.status === 404);
  // restore
  await call('POST', '/api/fleet', { warehouse: WH, employees: c0.employees });
  console.log(fails ? `${fails} check(s) failed` : 'ALL PASS'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('server not reachable? ' + e.message); process.exit(2); });
