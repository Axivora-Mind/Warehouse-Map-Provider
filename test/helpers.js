'use strict';
const { spawn } = require('child_process'), net = require('net'), path = require('path');
const root = path.join(__dirname, '..');

function freePort() { return new Promise((ok, no) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)); }); s.on('error', no); }); }

/* starts scripts/live-server.js on a free port; resolves when it prints its banner */
async function startServer(env = {}) {
  const port = await freePort();
  const child = spawn(process.execPath, [path.join(root, 'scripts', 'live-server.js'), String(port)], { cwd: root, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  let out = '';
  await new Promise((ok, no) => {
    const t = setTimeout(() => no(new Error('server did not start: ' + out)), 15000);
    child.stdout.on('data', d => { out += d; if (/Warehouse map server/.test(out)) { clearTimeout(t); ok(); } });
    child.stderr.on('data', d => { out += d; });
    child.on('exit', c => { clearTimeout(t); no(new Error('server exited ' + c + ': ' + out)); });
  });
  const base = 'http://127.0.0.1:' + port;
  const call = async (method, url, body, headers = {}) => {
    const r = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    let json = null; try { json = await r.json(); } catch (e) { /* not json */ }
    return { status: r.status, json, headers: r.headers };
  };
  return { base, port, call, get: (u, h) => call('GET', u, undefined, h), post: (u, b, h) => call('POST', u, b, h), stop: () => new Promise(ok => { child.once('exit', ok); child.kill(); }) };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
module.exports = { startServer, wait, root };
