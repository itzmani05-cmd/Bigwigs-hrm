// Removes named top-level declarations (with their leading comments).
// usage: node rmdecl.js <clientOrServerDir> file:name,name file:name ...
const root = process.argv[2];
const ts = require(root + '/node_modules/typescript');
const fs = require('fs');
for (const arg of process.argv.slice(3)) {
  const [rel, names] = arg.split(':');
  const file = root + '/' + rel;
  const text = fs.readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const wanted = new Set(names.split(','));
  const ranges = [];
  for (const node of sf.statements) {
    let name;
    if (ts.isVariableStatement(node)) name = node.declarationList.declarations[0].name.getText(sf);
    else if (node.name) name = node.name.getText(sf);
    if (name && wanted.has(name)) {
      // getFullStart includes the blank lines and comments above the declaration.
      ranges.push([node.getFullStart(), node.end]);
      wanted.delete(name);
    }
  }
  if (wanted.size) throw new Error(`${rel}: not found: ${[...wanted]}`);
  let out = text;
  for (const [from, to] of ranges.sort((a, b) => b[0] - a[0])) out = out.slice(0, from) + out.slice(to);
  fs.writeFileSync(file, out.replace(/^(\r?\n)+/, ''));
  console.log(`${rel}: removed ${ranges.length}`);
}
