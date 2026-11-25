// Size metrics. usage: node metrics.js <projectDir with node_modules/typescript> <srcDir> [--json out]
const project = process.argv[2];
const ts = require(project + '/node_modules/typescript');
const fs = require('fs'), path = require('path');
const root = process.argv[3];
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (f.name !== 'node_modules') walk(p) } else if (/\.tsx?$/.test(f.name) && !/\.(test|spec)\./.test(f.name)) files.push(p) } })(root);
const big = [], fns = [], props = [];
let anys = 0;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n').length - (text.endsWith('\n') ? 1 : 0);
  const rel = path.relative(root, file).split(path.sep).join('/');
  if (lines > 500) big.push([lines, rel]);
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const line = pos => sf.getLineAndCharacterOfPosition(pos).line + 1;
  (function visit(n) {
    if (n.kind === ts.SyntaxKind.AnyKeyword) anys++;
    if (ts.isFunctionDeclaration(n) || ts.isArrowFunction(n) || ts.isFunctionExpression(n) || ts.isMethodDeclaration(n)) {
      const size = line(n.end) - line(n.getStart()) + 1;
      if (size > 80) {
        const name = n.name ? n.name.getText() : ts.isVariableDeclaration(n.parent) ? n.parent.name.getText() : '(anonymous)';
        fns.push([size, `${rel}:${line(n.getStart())}`, name]);
      }
      const first = n.parameters[0];
      if (first && ts.isObjectBindingPattern(first.name) && first.name.elements.length > 10 && rel.endsWith('.tsx')) props.push([first.name.elements.length, rel, ts.isVariableDeclaration(n.parent) ? n.parent.name.getText() : '']);
    }
    ts.forEachChild(n, visit);
  })(sf);
}
big.sort((a, b) => b[0] - a[0]); fns.sort((a, b) => b[0] - a[0]);
const out = { files: files.length, over500: big, functionsOver80: fns, componentsOver10Props: props, anyKeywords: anys, over200: files.filter(f => fs.readFileSync(f, 'utf8').split('\n').length > 200).length };
const j = process.argv.indexOf('--json');
if (j > 0) fs.writeFileSync(process.argv[j + 1], JSON.stringify(out, null, 1));
console.log(`files ${out.files} | >500 lines: ${big.length} | functions >80: ${fns.length} | >10 props: ${props.length} | any: ${anys}`);
if (!process.argv.includes('--summary')) {
  console.log(big.map(b => b.join(' ')).join('\n'));
  console.log('--- top functions'); console.log(fns.slice(0, 45).map(f => f.join(' ')).join('\n'));
  console.log(props.map(p => p.join(' ')).join('\n'));
}
