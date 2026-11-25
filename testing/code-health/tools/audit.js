// Finds useMutation without error handling, and useQuery results whose error is never read.
const root = process.argv[2] + '/src';
const ts = require(process.argv[2] + '/node_modules/typescript');
const fs = require('fs'), path = require('path');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (f.name !== 'node_modules') walk(p) } else if (/\.tsx?$/.test(f.name) && !/\.test\./.test(f.name)) files.push(p) } })(root);
const out = { mutation: [], query: [] };
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const rel = path.relative(root, file).split(path.sep).join('/');
  const line = n => sf.getLineAndCharacterOfPosition(n.getStart()).line + 1;
  (function visit(n) {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) {
      const name = n.expression.text;
      if (name === 'useMutation') {
        const t = n.getText();
        if (!/onError/.test(t)) {
          const decl = n.parent && ts.isVariableDeclaration(n.parent) ? n.parent.name.getText() : '';
          const handled = decl && /^\w+$/.test(decl) && (new RegExp(decl + '\\.(error|isError)').test(text) || new RegExp(decl + '\\.mutate(Async)?\\([\\s\\S]{0,300}onError').test(text) || new RegExp('try\\s*\\{[^}]*' + decl + '\\.mutateAsync').test(text));
          if (!handled) out.mutation.push(`${rel}:${line(n)} ${decl}`);
        }
      }
      if (name === 'useQuery' && n.parent && ts.isVariableDeclaration(n.parent)) {
        const b = n.parent.name;
        let reads;
        if (ts.isObjectBindingPattern(b)) reads = b.elements.some(e => /^(error|isError)$/.test((e.propertyName || e.name).getText()));
        else reads = new RegExp('\\b' + b.getText() + '\\.(error|isError)\\b').test(text);
        if (!reads) out.query.push(`${rel}:${line(n)} ${b.getText().replace(/\s+/g, ' ').slice(0, 50)}`);
      }
    }
    ts.forEachChild(n, visit);
  })(sf);
}
console.log('MUTATIONS without error handling:', out.mutation.length); console.log(out.mutation.join('\n'));
console.log('QUERIES whose error is never read:', out.query.length); console.log(out.query.join('\n'));
