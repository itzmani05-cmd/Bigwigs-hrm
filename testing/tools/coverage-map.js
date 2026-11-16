// Heuristic endpoint coverage (static): is the route exercised by an e2e spec,
// does its controller have a controller spec, how many service specs does its module have?
// "e2e" here means: the route string appears in server/test/*.e2e-spec.ts. It does NOT prove the endpoint's
// behaviour is asserted in depth; see 09-coverage-report.md for the caveat.
const fs = require('fs');
const path = require('path');
const eps = require('./endpoints.json');
const srv = path.resolve(__dirname, '../../server');

const e2eText = fs
  .readdirSync(srv + '/test')
  .filter((f) => f.endsWith('.e2e-spec.ts'))
  .map((f) => fs.readFileSync(srv + '/test/' + f, 'utf8'))
  .join('\n')
  .replace(/\$\{[^}]*\}/g, ':p');

const specs = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.spec\.ts$/.test(f)) specs.push(p);
  }
})(srv + '/src');

const specsBy = {};
specs.forEach((p) => {
  const m = path.relative(srv + '/src', p).split(path.sep)[0];
  (specsBy[m] = specsBy[m] || []).push(path.basename(p));
});
const ctrlSpec = new Set(
  specs.filter((p) => /controller\.spec/.test(p)).map((p) => path.basename(p).replace('.spec.ts', '.ts')),
);

const escapeRe = (s) => s.replace(/[.*+?^$(){}|[\]\\]/g, (c) => '\\' + c);
for (const e of eps) {
  const pattern = e.route
    .split('/')
    .map((seg) => (seg.startsWith(':') ? '[^/\\s\'"`?]+' : escapeRe(seg)))
    .join('/')
    .replace(/\/$/, '');
  const rx = new RegExp(pattern + '(?:[\'"`?/]|$)', 'm');
  e.e2e = rx.test(e2eText);
  e.ctrlSpec = ctrlSpec.has(path.basename(e.file));
  e.moduleSpecs = (specsBy[e.module] || []).length;
}
fs.writeFileSync(__dirname + '/endpoints.json', JSON.stringify(eps, null, 1));
const mods = {};
eps.forEach((e) => {
  const m = (mods[e.module] = mods[e.module] || { endpoints: 0, e2e: 0, ctrlSpec: 0, moduleSpecs: e.moduleSpecs });
  m.endpoints++;
  if (e.e2e) m.e2e++;
  if (e.ctrlSpec) m.ctrlSpec++;
});
console.table(mods);
console.log('endpoints whose route appears in an e2e spec:', eps.filter((e) => e.e2e).length, '/', eps.length);
