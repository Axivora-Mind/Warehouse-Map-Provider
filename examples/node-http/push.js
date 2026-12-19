// Option A with Node 18+ (fetch is built in): push positions to the package server once a second.
//   node push.js http://127.0.0.1:5173            (set API_KEY=... when the server needs a key)
const API = process.argv[2] || 'http://127.0.0.1:5173', headers = { 'Content-Type': 'application/json' };
if (process.env.API_KEY) headers['X-Api-Key'] = process.env.API_KEY;
let step = 0;
setInterval(async () => {
  const vehicles = [{ id: 'FL-77', type: 'forklift', x: 40 + (step++ % 20), y: 18.5, status: 'to-pick', label: 12 }];   // your code: read real positions
  try { const r = await fetch(API + '/api/live', { method: 'POST', headers, body: JSON.stringify({ warehouse: 'W1', vehicles }) }); if (!r.ok) console.log('push failed', r.status); }
  catch (e) { console.log('push failed:', e.message); }
}, 1000);
