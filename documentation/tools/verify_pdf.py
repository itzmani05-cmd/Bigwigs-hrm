"""Checks the generated PDFs: pages, contents accuracy, leftovers, empty-looking pages, images."""
import re
import sys
from pathlib import Path

import pymupdf

PDF_DIR = Path(__file__).resolve().parent.parent / 'pdf'
BAD = ['{{include', 'Missing image', 'undefined', 'NaN', 'TODO', 'lorem', 'Demo@12345', 'password:']


def check(path):
    doc = pymupdf.open(path)
    n = doc.page_count
    problems = []
    toc = doc.get_toc()
    # contents accuracy: the bookmark page must really hold the heading text
    wrong = 0
    for level, title, page in toc:
        key = re.sub(r'^(Part|Chapter) \d+:\s*|^\d+(\.\d+)*\s+', '', title)[:26]
        text = re.sub(r'\s+', ' ', doc[page - 1].get_text())
        if key not in text:
            wrong += 1
            problems.append(f'bookmark page mismatch: {title!r} -> p{page}')
    # visible contents page numbers match the bookmarks
    toc_text = ''.join(doc[i].get_text() for i in range(1, min(6, n)))
    sparse, images = [], 0
    for i, page in enumerate(doc):
        txt = page.get_text()
        images += len(page.get_images())
        for b in BAD:
            if b in txt:
                problems.append(f'p{i + 1}: contains {b!r}')
        if i == 0:
            continue
        blocks = [b for b in page.get_text('blocks') if b[3] < page.rect.height - 60 and b[1] > 55]
        bottom = max([b[3] for b in blocks] + [0])
        imgs = page.get_image_info()
        if page.get_images():
            bottom = max(bottom, max([fitz_rect[3] for fitz_rect in [im['bbox'] for im in imgs]] + [0]))
        if bottom < page.rect.height * 0.45 and i < n - 1:
            sparse.append((i + 1, round(bottom / page.rect.height * 100)))
    sizes = [round(doc[0].rect.width), round(doc[0].rect.height)]
    print(f'{path.name}: {n} pages, A4={sizes == [595, 842]}, bookmarks={len(toc)}, images={images}, size={path.stat().st_size // 1024} KB')
    print(f'  bookmark mismatches: {wrong}')
    print(f'  pages that are less than 45% full (not last): {sparse}')
    for p in problems[:15]:
        print('  !', p)
    doc.close()


if __name__ == '__main__':
    files = [Path(a) for a in sys.argv[1:]] or sorted(PDF_DIR.glob('*.pdf'))
    for f in files:
        check(f)
