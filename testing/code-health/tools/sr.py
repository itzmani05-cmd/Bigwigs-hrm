"""Exact search/replace that keeps each file's line endings.

usage: python sr.py spec.txt
spec format:
@@FILE path
@@OLD
...
@@NEW
...
@@END            (repeat OLD/NEW/END per edit; '@@OLD n' replaces n occurrences, '@@OLD *' all)
"""
import sys

spec = open(sys.argv[1], encoding='utf-8').read().replace('\r\n', '\n').split('\n')
path = None
files = {}
i = 0
errors = []
while i < len(spec):
    line = spec[i]
    if line.startswith('@@FILE '):
        path = line[7:].strip()
        if path not in files:
            raw = open(path, encoding='utf-8', newline='').read()
            files[path] = [raw.replace('\r\n', '\n'), '\r\n' in raw]
    elif line.startswith('@@OLD'):
        count = line[5:].strip() or '1'
        old, new = [], []
        i += 1
        while spec[i] != '@@NEW':
            old.append(spec[i])
            i += 1
        i += 1
        while spec[i] != '@@END':
            new.append(spec[i])
            i += 1
        old, new = '\n'.join(old), '\n'.join(new)
        text = files[path][0]
        found = text.count(old)
        if found == 0 or (count != '*' and found != int(count)):
            errors.append(f'{path}: expected {count}, found {found}: {old[:100]!r}')
        else:
            files[path][0] = text.replace(old, new)
    i += 1
if errors:
    print('\n'.join(errors))
    sys.exit(1)
for p, (text, crlf) in files.items():
    open(p, 'w', encoding='utf-8', newline='').write(text.replace('\n', '\r\n') if crlf else text)
print(f'edited {len(files)} file(s)')
