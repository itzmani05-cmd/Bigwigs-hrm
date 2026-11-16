// MEASURED endpoint coverage: joins the routes actually hit by the e2e suites (results/e2e-routes.log, written by the
// harness when E2E_ROUTE_LOG is set) with the routes extracted from the controllers (endpoints.json).
const fs = require('fs');
const path = require('path');
const eps = require('./endpoints.json');
const norm = (m, r) => `${m} ${r.replace(/\/+$/, '').replace(/:[A-Za-z]+/g, ':p') || '/'}`;
const hits = {};
for (const line of fs.readFileSync(path.join(__dirname, '../results/e2e-routes.log'), 'utf8').split('\n').filter(Boolean)) {
  const [m, r, st] = line.split(' ');
  const k = norm(m, r);
  (hits[k] = hits[k] || []).push(+st);
}
const PUBLIC = new Set(['GET /api/v1', 'POST /api/v1/auth/register', 'POST /api/v1/auth/login', 'POST /api/v1/auth/forgot-password', 'POST /api/v1/auth/reset-password']);
const stat = { total: eps.length, anyRequest: 0, beyond401: 0, success2xx: 0, never: [] };
const mods = {};
const unmatched = new Set(Object.keys(hits));
for (const e of eps) {
  const k = norm(e.method, e.route === '/api/v1/' ? '/api/v1' : e.route);
  unmatched.delete(k);
  const s = hits[k] || [];
  const m = (mods[e.module] = mods[e.module] || { endpoints: 0, anyRequest: 0, beyond401: 0, success2xx: 0 });
  m.endpoints++;
  e.measured = { requests: s.length, beyond401: s.some((x) => x !== 401), success2xx: s.some((x) => x >= 200 && x < 300) };
  if (s.length) { stat.anyRequest++; m.anyRequest++; }
  if (e.measured.beyond401) { stat.beyond401++; m.beyond401++; }
  if (e.measured.success2xx) { stat.success2xx++; m.success2xx++; }
  if (!e.measured.beyond401) stat.never.push(`${e.method} ${e.route}`);
}
fs.writeFileSync(path.join(__dirname, 'endpoints.json'), JSON.stringify(eps, null, 1));
console.log(JSON.stringify({ ...stat, never: stat.never.length }, null, 1));
console.log('recorded routes not matched to an extracted endpoint:', [...unmatched]);
console.table(mods);
fs.writeFileSync(path.join(__dirname, '../results/coverage-measured.json'), JSON.stringify({ stat, mods }, null, 1));
