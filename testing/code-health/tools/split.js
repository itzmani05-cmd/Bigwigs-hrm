// Splits a TS/TSX file, moving code verbatim and working out imports.
//   node split.js <projectDir> <spec>
// Spec (paths relative to <projectDir>/src):
//   @@SOURCE features/x/pages/Big.tsx
//   @@MOVE features/x/utils/helpers.ts DeclA,DeclB      move top-level declarations
//   @@NEW features/x/components/Part.tsx                new file, hand-written frame
//   ...text; a line "@@LINES 10-40" inserts those source lines (re-indented to the placeholder column)...
//   @@END
//   @@METHODS payroll/x.export.ts exportCsv=exportRunCsv,find=findRun
//       move class methods into functions that take the dependencies they use as
//       first parameters. Public methods stay as one-line delegates; private ones go.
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
const moves = [], news = [], replaces = [], methodMoves = [];
for (let i = 0; i < spec.length; i++) {
  const line = spec[i];
  const block = () => { const body = []; for (i++; spec[i] !== '@@END'; i++) { if (spec[i] === undefined) throw new Error('missing @@END'); body.push(spec[i]); } return body; };
  if (line.startsWith('@@SOURCE ')) sourceRel = line.slice(9).trim();
  else if (line.startsWith('@@MOVE ')) { const [, file, names] = line.split(/\s+/); moves.push({ file, names: names.split(',') }); }
  else if (line.startsWith('@@METHODS ')) { const [, file, names] = line.split(/\s+/); for (const pair of names.split(',')) { const [method, fn] = pair.split('='); methodMoves.push({ file, method, fn: fn || method }); } }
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

// Class methods -> standalone functions taking their dependencies.
const methodEdits = [];
if (methodMoves.length) {
  const cls = sf.statements.find(ts.isClassDeclaration);
  const fields = new Map(); // name -> type text, in declaration order
  const methods = new Map();
  for (const member of cls.members) {
    if (ts.isConstructorDeclaration(member)) for (const p of member.parameters) { if (ts.getModifiers(p)?.length) fields.set(p.name.getText(sf), p.type.getText(sf)); }
    else if (ts.isPropertyDeclaration(member)) {
      const type = member.type?.getText(sf) ?? (member.initializer && ts.isNewExpression(member.initializer) ? member.initializer.expression.getText(sf) : null);
      fields.set(member.name.getText(sf), type);
    } else if (ts.isMethodDeclaration(member)) methods.set(member.name.getText(sf), member);
  }
  const target = new Map(methodMoves.map((m) => [m.method, m]));
  for (const m of methodMoves) if (!methods.has(m.method)) throw new Error('no method ' + m.method);
  const thisUses = (node) => {
    const found = [];
    (function walk(n) {
      if (n.kind === ts.SyntaxKind.ThisKeyword) {
        const p = n.parent;
        if (!(ts.isPropertyAccessExpression(p) && p.expression === n)) throw new Error('bare `this` at offset ' + n.getStart(sf));
        found.push(p);
      }
      ts.forEachChild(n, walk);
    })(node);
    return found;
  };
  const depsOf = (name, seen = new Set()) => {
    const out = new Set();
    if (seen.has(name)) return out;
    seen.add(name);
    for (const access of thisUses(methods.get(name).body)) {
      const used = access.name.text;
      if (fields.has(used)) out.add(used);
      else if (target.has(used)) depsOf(used, seen).forEach((d) => out.add(d));
      else throw new Error(`${name} calls this.${used}, which stays in the class`);
    }
    return new Set([...fields.keys()].filter((f) => out.has(f)));
  };
  const rewriteCall = (access, prefix) => {
    const { fn, method } = target.get(access.name.text);
    const call = access.parent;
    if (!(ts.isCallExpression(call) && call.expression === access)) throw new Error('method used without calling it: ' + method);
    const args = [...depsOf(method)].map((d) => prefix + d).join(', ');
    return [
      [access.getStart(sf), access.end, fn],
      [call.arguments.pos, call.arguments.pos, args + (args && call.arguments.length ? ', ' : '')],
    ];
  };
  const apply = (from, to, edits) => {
    let out = text.slice(from, to);
    for (const [a, b, value] of edits.sort((x, y) => y[0] - x[0] || y[1] - x[1])) out = out.slice(0, a - from) + value + out.slice(b - from);
    return out;
  };
  const outdent = (value) => value.split('\n  ').join('\n');
  for (const { file, method, fn } of methodMoves) {
    const node = methods.get(method);
    const deps = [...depsOf(method)];
    const edits = [];
    const called = new Set();
    for (const access of thisUses(node.body)) {
      if (fields.has(access.name.text)) edits.push([access.getStart(sf), access.end, access.name.text]);
      else { edits.push(...rewriteCall(access, '')); called.add(target.get(access.name.text).fn); }
    }
    (function walk(n) {
      if ((ts.isVariableDeclaration(n) || ts.isParameter(n) || ts.isBindingElement(n)) && ts.isIdentifier(n.name) && (deps.includes(n.name.text) || called.has(n.name.text) || n.name.text === fn)) throw new Error(`${method}: local "${n.name.text}" would shadow a dependency or function`);
      ts.forEachChild(n, walk);
    })(node);
    const modifiers = ts.getModifiers(node) ?? [];
    const isAsync = modifiers.some((m) => m.kind === ts.SyntaxKind.AsyncKeyword);
    const isPrivate = modifiers.some((m) => m.kind === ts.SyntaxKind.PrivateKeyword);
    const comments = text.slice(node.getFullStart(), node.getStart(sf)).trim();
    const typeParams = node.typeParameters ? `<${node.typeParameters.map((p) => p.getText(sf)).join(', ')}>` : '';
    const params = [...deps.map((d) => `${d}: ${fields.get(d)}`), ...node.parameters.map((p) => p.getText(sf))];
    const returns = node.type ? `: ${node.type.getText(sf)}` : '';
    // Class members are indented two spaces; functions are not. Public methods keep
    // their doc comment on the delegate, so only private ones bring it along.
    const body = outdent(apply(node.body.getStart(sf), node.body.end, edits));
    const doc = isPrivate && comments ? outdent(comments) + '\n' : '';
    const chunk = `${doc}export ${isAsync ? 'async ' : ''}function ${fn}${typeParams}(${params.join(', ')})${returns} ${body}`;
    if (!movedChunks.has(file)) movedChunks.set(file, []);
    movedChunks.get(file).push(chunk);
    if (isPrivate) methodEdits.push([node.getFullStart(), node.end, '']);
    else {
      const asyncModifier = modifiers.find((m) => m.kind === ts.SyntaxKind.AsyncKeyword);
      if (asyncModifier) methodEdits.push([asyncModifier.getStart(sf), node.name.getStart(sf), '']);
      const passed = node.parameters.map((p) => {
        if (!ts.isIdentifier(p.name)) throw new Error(method + ': destructured parameter');
        return (p.dotDotDotToken ? '...' : '') + p.name.text;
      });
      methodEdits.push([node.body.getStart(sf), node.body.end, `{
    return ${fn}(${[...deps.map((d) => 'this.' + d), ...passed].join(', ')})
  }`]);
    }
  }
  // Calls from the methods that stay to private methods that moved.
  for (const member of cls.members) {
    if (!ts.isMethodDeclaration(member) || target.has(member.name.getText(sf))) continue;
    (function walk(n) {
      if (ts.isPropertyAccessExpression(n) && n.expression.kind === ts.SyntaxKind.ThisKeyword && target.has(n.name.text)) {
        const moved = methods.get(n.name.text);
        if (ts.getModifiers(moved)?.some((m) => m.kind === ts.SyntaxKind.PrivateKeyword)) methodEdits.push(...rewriteCall(n, 'this.'));
      }
      ts.forEachChild(n, walk);
    })(member);
  }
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
  edits.push(...methodEdits);
  edits.sort((x, y) => y[0] - x[0] || y[1] - x[1]);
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
