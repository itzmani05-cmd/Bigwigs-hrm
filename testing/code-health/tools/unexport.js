// Removes `export` from declarations that no other file imports, in the given files only.
//   node unexport.js <projectDir> file...   (files relative to <projectDir>/src)
const project = process.argv[2];
const ts = require(project + '/node_modules/typescript');
const fs = require('fs');
const path = require('path').posix;
const src = project + '/src';
const all = [];
(function walk(rel) { for (const e of fs.readdirSync(path.join(src, rel), { withFileTypes: true })) { const next = rel ? `${rel}/${e.name}` : e.name; if (e.isDirectory()) { if (e.name !== 'node_modules') walk(next); } else if (/\.tsx?$/.test(next)) all.push(next); } })('');
const exists = new Set(all);
const resolve = (from, spec) => {
  let base;
  if (spec.startsWith('@/')) base = spec.slice(2); else if (spec.startsWith('.')) base = path.normalize(path.join(path.dirname(from), spec)); else return null;
  base = base.replace(/\.js$/, '');
  return [base, base + '.ts', base + '.tsx', base + '/index.ts', base + '/index.tsx'].find((c) => exists.has(c)) ?? null;
};
const imported = new Set(); // "file#name"
const wildcard = new Set();
for (const file of all) {
  const sf = ts.createSourceFile(file, fs.readFileSync(`${src}/${file}`, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  (function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      const target = resolve(file, node.moduleSpecifier.text);
      if (target) {
        const bindings = ts.isImportDeclaration(node) ? node.importClause?.namedBindings : node.exportClause;
        if (bindings && (ts.isNamedImports(bindings) || ts.isNamedExports(bindings))) for (const el of bindings.elements) imported.add(`${target}#${(el.propertyName ?? el.name).text}`);
        else if (bindings || (ts.isExportDeclaration(node) && !node.exportClause)) wildcard.add(target);
      }
    } else if (ts.isCallExpression(node) && node.arguments[0] && ts.isStringLiteral(node.arguments[0]) && /^(import|vi\.)/.test(node.expression.getText(sf))) {
      const target = resolve(file, node.arguments[0].text);
      if (target) wildcard.add(target);
    }
    ts.forEachChild(node, visit);
  })(sf);
}
for (const file of process.argv.slice(3)) {
  if (!exists.has(file) || wildcard.has(file) || /\.(test|spec)\./.test(file)) continue;
  const full = `${src}/${file}`;
  const text = fs.readFileSync(full, 'utf8');
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const cuts = [];
  for (const node of sf.statements) {
    if (!ts.canHaveModifiers(node)) continue;
    const mods = ts.getModifiers(node) ?? [];
    const exp = mods.find((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!exp || mods.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) continue;
    const names = ts.isVariableStatement(node) ? node.declarationList.declarations.map((d) => d.name.getText(sf)) : node.name ? [node.name.getText(sf)] : [];
    if (!names.length || names.some((n) => imported.has(`${file}#${n}`))) continue;
    // Only strip when the file itself uses it; otherwise it is dead code and should be reviewed.
    if (names.some((n) => (text.match(new RegExp(`\\b${n}\\b`, 'g')) ?? []).length < 2)) { console.log(`UNUSED ${file}: ${names}`); continue; }
    cuts.push([exp.getStart(sf), exp.end + 1]);
  }
  if (!cuts.length) continue;
  let out = text;
  for (const [a, b] of cuts.reverse()) out = out.slice(0, a) + out.slice(b);
  fs.writeFileSync(full, out);
  console.log(`${file}: un-exported ${cuts.length}`);
}
