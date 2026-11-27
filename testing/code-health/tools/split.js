// Splits a TS/TSX file, moving code verbatim and working out imports.
//   node split.js <projectDir> <spec>
// Spec (paths relative to <projectDir>/src):
//   @@SOURCE features/x/pages/Big.tsx
//   @@MOVE features/x/utils/helpers.ts DeclA,DeclB      move top-level declarations
//   @@NEW features/x/components/Part.tsx                new file, hand-written frame
//   ...text; a line "@@LINES 10-40" inserts those source lines (re-indented to the placeholder column)...
//   @@END
//   @@REPLACE 10-40                                     replace source lines with the text below
//   ...text...
//   @@END
// Line numbers always refer to the source file as it was before the run.
const project = process.argv[2];
const ts = require(project + '/node_modules/typescript');
const fs = require('fs');
const path = require('path').posix;
const src = project + '/src';
const ALIAS = fs.existsSync(src + '/features');

const spec = fs.readFileSync(process.argv[3], 'utf8').replace(/\r\n/g, '\n').split('\n');
let sourceRel;
const moves = [], news = [], replaces = [];
for (let i = 0; i < spec.length; i++) {
  const line = spec[i];
  const block = () => { const body = []; for (i++; spec[i] !== '@@END'; i++) { if (spec[i] === undefined) throw new Error('missing @@END'); body.push(spec[i]); } return body; };
  if (line.startsWith('@@SOURCE ')) sourceRel = line.slice(9).trim();
  else if (line.startsWith('@@MOVE ')) { const [, file, names] = line.split(/\s+/); moves.push({ file, names: names.split(',') }); }
  else if (line.startsWith('@@NEW ')) { const file = line.slice(6).trim(); news.push({ file, body: block() }); }
  else if (line.startsWith('@@REPLACE ')) { const [a, b] = line.slice(10).trim().split('-').map(Number); replaces.push({ a, b: b || a, body: block() }); }
}
const raw = fs.readFileSync(`${src}/${sourceRel}`, 'utf8');
const crlf = raw.includes('\r\n');
const text = raw.replace(/\r\n/g, '\n');
const sourceLines = text.split('\n');
const parse = (name, content) => ts.createSourceFile(name, content, ts.ScriptTarget.Latest, true, name.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const sf = parse(sourceRel, text);

const specFor = (fromRel, toRel) => {
  const target = toRel.replace(/\.tsx?$/, '').replace(/\/index$/, '');
  if (path.dirname(fromRel) === path.dirname(toRel) && !/\/index\.tsx?$/.test(toRel)) return './' + path.basename(target);
  if (ALIAS) return '@/' + target;
  const rel = path.relative(path.dirname(fromRel), target);
  return rel.startsWith('.') ? rel : './' + rel;
};
// A relative specifier as written in the source, made valid from another file.
const relocate = (specifier, fromRel) => {
  if (!specifier.startsWith('.')) return specifier;
  const abs = path.normalize(path.join(path.dirname(sourceRel), specifier));
  if (path.dirname(abs) === path.dirname(fromRel)) return './' + path.basename(abs);
  if (ALIAS) return '@/' + abs;
  const rel = path.relative(path.dirname(fromRel), abs);
  return rel.startsWith('.') ? rel : './' + rel;
};

// name -> how to import it
const registry = new Map();
for (const node of sf.statements) {
  if (!ts.isImportDeclaration(node) || !node.importClause) continue;
  const module = node.moduleSpecifier.text;
  const clause = node.importClause;
  const typeOnly = clause.isTypeOnly || clause.phaseModifier === ts.SyntaxKind.TypeKeyword;
  if (clause.name) registry.set(clause.name.text, { module, kind: 'default', type: typeOnly });
  const bindings = clause.namedBindings;
  if (bindings && ts.isNamespaceImport(bindings)) registry.set(bindings.name.text, { module, kind: 'namespace', type: typeOnly });
  if (bindings && ts.isNamedImports(bindings)) for (const el of bindings.elements)
    registry.set(el.name.text, { module, kind: 'named', imported: el.propertyName?.text, type: typeOnly || el.isTypeOnly });
}

// Used by hand-written frames even when the source never imported them.
for (const [name, module, type] of [['ReactNode', 'react', true], ['useState', 'react', false], ['useRef', 'react', false], ['useMemo', 'react', false], ['useEffect', 'react', false], ['Dispatch', 'react', true], ['SetStateAction', 'react', true]]) if (!registry.has(name)) registry.set(name, { module, kind: 'named', type });

const declNames = (node) => {
  if (ts.isVariableStatement(node)) return node.declarationList.declarations.flatMap((d) => ts.isIdentifier(d.name) ? [d.name.text] : d.name.elements.map((e) => e.name.getText(sf)));
  if (node.name && !ts.isImportDeclaration(node)) return [node.name.getText(sf)];
  return [];
};
const hasMod = (node, kind) => (ts.canHaveModifiers(node) ? ts.getModifiers(node) ?? [] : []).some((m) => m.kind === kind);

const moved = new Map(); // name -> file
const movedRanges = [];
const movedChunks = new Map();
const reexports = [];
for (const move of moves) {
  const wanted = new Set(move.names);
  for (const node of sf.statements) {
    const names = declNames(node);
    if (!names.some((n) => wanted.has(n))) continue;
    names.forEach((n) => { wanted.delete(n); moved.set(n, move.file); });
    const isType = ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node);
    const exported = hasMod(node, ts.SyntaxKind.ExportKeyword);
    names.forEach((n) => registry.set(n, { file: move.file, kind: 'named', type: isType }));
    if (exported) reexports.push(...names.map((n) => ({ name: n, file: move.file, type: isType })));
    const start = node.getFullStart(), end = node.end;
    movedRanges.push([start, end]);
    let chunk = text.slice(start, end).replace(/^\n+/, '');
    if (!exported) {
      const offset = node.getStart(sf) - start - (text.slice(start, end).length - chunk.length);
      chunk = chunk.slice(0, offset) + 'export ' + chunk.slice(offset);
    }
    if (!movedChunks.has(move.file)) movedChunks.set(move.file, []);
    movedChunks.get(move.file).push(chunk);
  }
  if (wanted.size) throw new Error('declarations not found: ' + [...wanted]);
}

const expand = (body) => body.flatMap((line) => {
  const m = line.match(/^(\s*)@@LINES (\d+)-(\d+)\s*$/);
  if (!m) return [line];
  const part = sourceLines.slice(Number(m[2]) - 1, Number(m[3]));
  const indents = part.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const cut = Math.min(...indents);
  return part.map((l) => (l.trim() ? m[1] + l.slice(cut) : ''));
});

// What every output file declares itself (for registry entries of hand-written files).
const outputs = new Map();
for (const [file, chunks] of movedChunks) outputs.set(file, chunks.join('\n\n') + '\n');
for (const n of news) {
  const content = expand(n.body).join('\n').replace(/\n*$/, '\n');
  outputs.set(n.file, (outputs.has(n.file) ? outputs.get(n.file) + '\n' : '') + content);
}
for (const [file, content] of outputs) {
  const out = parse(file, content);
  for (const node of out.statements) {
    if (hasMod(node, ts.SyntaxKind.ExportKeyword)) {
      const isType = ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node);
      const names = ts.isVariableStatement(node) ? node.declarationList.declarations.map((d) => d.name.getText(out)) : node.name ? [node.name.getText(out)] : [];
      names.forEach((n) => registry.set(n, { file, kind: hasMod(node, ts.SyntaxKind.DefaultKeyword) ? 'default' : 'named', type: isType }));
    }
    if (ts.isExportAssignment(node) && ts.isIdentifier(node.expression)) registry.set(node.expression.text, { file, kind: 'default', type: false });
  }
}

// The rewritten source.
{
  const lineStart = (n) => sourceLines.slice(0, n - 1).reduce((s, l) => s + l.length + 1, 0);
  const edits = movedRanges.map(([a, b]) => [a, b, '']);
  for (const r of replaces) edits.push([lineStart(r.a), lineStart(r.b) + sourceLines[r.b - 1].length, r.body.join('\n')]);
  edits.sort((x, y) => y[0] - x[0]);
  for (let i = 1; i < edits.length; i++) if (edits[i][1] > edits[i - 1][0]) throw new Error('overlapping edits');
  let out = text;
  for (const [a, b, value] of edits) out = out.slice(0, a) + value + out.slice(b);
  for (const [name, file] of moved) if (!registry.has(name)) registry.set(name, { file, kind: 'named' });
  if (reexports.length) {
    const byFile = {};
    for (const r of reexports) (byFile[r.file] ??= []).push((r.type ? 'type ' : '') + r.name);
    out = out.replace(/\n*$/, '\n') + '\n' + Object.entries(byFile).map(([f, n]) => `export { ${n.join(', ')} } from '${specFor(sourceRel, f)}'`).join('\n') + '\n';
  }
  outputs.set(sourceRel, out);
}

const analyse = (file, content) => {
  const out = parse(file, content);
  const declared = new Set(), used = new Set();
  (function visit(node) {
    if (ts.isImportDeclaration(node) || (ts.isExportDeclaration(node) && node.moduleSpecifier)) return;
    const named = node.name;
    if (named && (ts.isVariableDeclaration(node) || ts.isFunctionDeclaration(node) || ts.isParameter(node) || ts.isBindingElement(node) || ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node) || ts.isClassDeclaration(node) || ts.isTypeParameterDeclaration(node) || ts.isFunctionExpression(node) || ts.isEnumDeclaration(node)) && ts.isIdentifier(named)) {
      if (!ts.isImportDeclaration(node)) declared.add(named.text);
    }
    if (ts.isIdentifier(node)) {
      const p = node.parent;
      const isMember = (ts.isPropertyAccessExpression(p) && p.name === node) || (ts.isQualifiedName(p) && p.right === node) ||
        ((ts.isPropertyAssignment(p) || ts.isPropertySignature(p) || ts.isMethodDeclaration(p) || ts.isJsxAttribute(p) || ts.isPropertyDeclaration(p) || ts.isMethodSignature(p) || ts.isEnumMember(p)) && p.name === node) ||
        (ts.isBindingElement(p) && p.propertyName === node);
      const isDeclName = (ts.isVariableDeclaration(p) || ts.isFunctionDeclaration(p) || ts.isParameter(p) || ts.isBindingElement(p) || ts.isInterfaceDeclaration(p) || ts.isTypeAliasDeclaration(p) || ts.isClassDeclaration(p)) && p.name === node;
      if (!isMember && !isDeclName) used.add(node.text);
    }
    ts.forEachChild(node, visit);
  })(out);
  return { out, declared, used };
};

for (const [file, content] of outputs) {
  const { out, declared, used } = analyse(file, content);
  const imports = out.statements.filter(ts.isImportDeclaration);
  const present = new Set();
  const edits = [];
  // Drop specifiers nothing uses any more.
  for (const node of imports) {
    const clause = node.importClause;
    if (!clause) continue;
    const def = clause.name && used.has(clause.name.text) ? clause.name.text : null;
    if (def) present.add(def);
    let named = null, ns = null;
    if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      named = clause.namedBindings.elements.filter((e) => used.has(e.name.text));
      named.forEach((e) => present.add(e.name.text));
    } else if (clause.namedBindings) { if (used.has(clause.namedBindings.name.text)) { ns = clause.namedBindings.name.text; present.add(ns); } }
    const before = (clause.name ? 1 : 0) + (clause.namedBindings ? (ts.isNamedImports(clause.namedBindings) ? clause.namedBindings.elements.length : 1) : 0);
    const after = (def ? 1 : 0) + (named ? named.length : ns ? 1 : 0);
    if (before === after) continue;
    if (after === 0) { edits.push([node.getFullStart(), node.end, '']); continue; }
    const isType = clause.isTypeOnly || clause.phaseModifier === ts.SyntaxKind.TypeKeyword;
    const parts = [];
    if (def) parts.push(def);
    if (named?.length) parts.push(`{ ${named.map((e) => e.getText(out)).join(', ')} }`);
    if (ns) parts.push(`* as ${ns}`);
    edits.push([node.getStart(out), node.end, `import ${isType ? 'type ' : ''}${parts.join(', ')} from '${node.moduleSpecifier.text}'`]);
  }
  // Add what is missing.
  const needed = {};
  for (const name of used) {
    if (declared.has(name) || present.has(name)) continue;
    const entry = registry.get(name);
    if (!entry || entry.file === file) continue;
    const module = entry.file ? specFor(file, entry.file) : file === sourceRel ? entry.module : relocate(entry.module, file);
    const slot = (needed[module] ??= { def: null, named: [], ns: null });
    if (entry.kind === 'default') slot.def = name;
    else if (entry.kind === 'namespace') slot.ns = name;
    else slot.named.push((entry.type ? 'type ' : '') + (entry.imported ? `${entry.imported} as ${name}` : name));
  }
  const added = Object.entries(needed).map(([module, s]) => {
    if (s.ns) return `import * as ${s.ns} from '${module}'`;
    const allTypes = !s.def && s.named.every((n) => n.startsWith('type '));
    const named = allTypes ? s.named.map((n) => n.slice(5)) : s.named;
    const parts = [];
    if (s.def) parts.push(s.def);
    if (named.length) parts.push(`{ ${named.sort().join(', ')} }`);
    return `import ${allTypes ? 'type ' : ''}${parts.join(', ')} from '${module}'`;
  }).sort((a, b) => a.split(" from ")[1].localeCompare(b.split(" from ")[1]));
  let result = content;
  for (const [a, b, value] of edits.sort((x, y) => y[0] - x[0])) result = result.slice(0, a) + value + result.slice(b);
  if (added.length) {
    const again = parse(file, result);
    const last = again.statements.filter(ts.isImportDeclaration).at(-1);
    const at = last ? last.end : 0;
    result = last ? result.slice(0, at) + '\n' + added.join('\n') + result.slice(at) : added.join('\n') + '\n\n' + result.replace(/^\n+/, '');
  }
  result = result.replace(/^\n+/, '').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n');
  const target = `${src}/${file}`;
  if (file !== sourceRel && fs.existsSync(target)) throw new Error('refusing to overwrite ' + file);
  outputs.set(file, result);
}
for (const [file, content] of outputs) {
  const target = `${src}/${file}`;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, crlf ? content.replace(/\n/g, '\r\n') : content);
  console.log(`${content.split('\n').length - 1}\t${file}`);
}
