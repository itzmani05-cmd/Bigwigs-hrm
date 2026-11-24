"""Builds a branded PDF from one of the assembled Markdown documents.

    python build_pdf.py ../markdown/BIGWIGS_WORKOS_Employee_Guide.md

Pipeline: Markdown -> HTML (cover, contents, numbered chapters) -> Chromium PDF ->
find heading pages -> rebuild contents with page numbers -> stamp header/footer
and page numbers -> add PDF bookmarks.
"""
import html as htmllib
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import fitz  # PyMuPDF
import markdown

HERE = Path(__file__).resolve().parent
DOC_ROOT = HERE.parent
LOGO = DOC_ROOT / 'brand' / 'logo.png'
TMP = Path(os.environ.get('WORKOS_BUILD_TMP', str(HERE)))
TMP.mkdir(parents=True, exist_ok=True)
BLUE, ORANGE = '#226DB4', '#F28C28'

CSS = f"""
@page {{ size: A4; margin: 24mm 17mm 22mm 17mm; }}
@page cover {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ font-family: 'Segoe UI', Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.5; color: #1F2937; margin: 0; }}
a {{ color: {BLUE}; text-decoration: none; }}

/* ---------- cover ---------- */
.cover {{ page: cover; height: 297mm; width: 210mm; position: relative; background: #F4F6F9; page-break-after: always; overflow: hidden; }}
.cover .top {{ background: #fff; height: 62mm; padding: 16mm 20mm 0 20mm; }}
.cover .top img {{ height: 26mm; }}
.cover .panel {{ background: {BLUE}; color: #fff; padding: 22mm 20mm 20mm 20mm; position: relative; }}
.cover .panel:after {{ content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 5mm; background: {ORANGE}; }}
.cover .brand {{ font-size: 11pt; letter-spacing: 3px; font-weight: 700; color: #BFD8F1; text-transform: uppercase; margin-bottom: 9mm; }}
.cover h1.title {{ font-size: 34pt; line-height: 1.12; margin: 0 0 6mm 0; font-weight: 700; color: #fff; border: 0; padding: 0; break-before: auto; page-break-before: auto; }}
.cover .subtitle {{ font-size: 14pt; color: #E4EEF9; max-width: 150mm; }}
.cover .chip {{ display: inline-block; margin-top: 12mm; background: {ORANGE}; color: #fff; font-weight: 700; padding: 3mm 6mm; border-radius: 2mm; font-size: 11pt; letter-spacing: .5px; }}
.cover .meta {{ margin: 16mm 20mm 0 20mm; background: #fff; border: 1px solid #DCE4EE; border-radius: 3mm; }}
.cover .meta table {{ width: 100%; border-collapse: collapse; margin: 0; }}
.cover .meta td {{ border: 0; border-bottom: 1px solid #E8EDF4; padding: 3.2mm 5mm; font-size: 10pt; background: #fff; }}
.cover .meta tr:last-child td {{ border-bottom: 0; }}
.cover .meta td:first-child {{ width: 42mm; color: #5B6B7F; font-weight: 600; }}
.cover .foot {{ position: absolute; left: 20mm; right: 20mm; bottom: 12mm; font-size: 8.5pt; color: #6B7A8D; border-top: 1px solid #DCE4EE; padding-top: 3mm; }}

/* ---------- contents ---------- */
.toc {{ page-break-after: always; }}
.toc h1.toc-title {{ break-before: auto; page-break-before: auto; margin-top: 0; }}
.toc .row {{ display: flex; align-items: baseline; font-size: 9.6pt; padding: 0.7mm 0; }}
.toc .row .t {{ flex: 0 1 auto; }}
.toc .row .dots {{ flex: 1 1 auto; border-bottom: 1px dotted #9AA7B6; margin: 0 2mm; transform: translateY(-1px); }}
.toc .row .p {{ flex: 0 0 auto; color: #374151; font-variant-numeric: tabular-nums; }}
.toc .l1 {{ margin-top: 3.2mm; font-weight: 700; color: {BLUE}; font-size: 10.6pt; }}
.toc .l1 .p {{ color: {BLUE}; }}
.toc .l2 {{ padding-left: 7mm; }}
.toc a {{ color: inherit; }}

/* ---------- headings ---------- */
h1 {{ font-size: 23pt; line-height: 1.15; color: {BLUE}; margin: 0 0 7mm 0; padding-bottom: 3mm; border-bottom: 3px solid {ORANGE}; break-before: page; page-break-before: always; break-after: avoid; }}
h1 .num {{ display: block; font-size: 10.5pt; letter-spacing: 2px; text-transform: uppercase; color: {ORANGE}; margin-bottom: 1.5mm; font-weight: 700; }}
h2 {{ font-size: 15pt; color: {BLUE}; margin: 9mm 0 3mm 0; padding-bottom: 1.4mm; border-bottom: 1px solid #D5E1EF; break-after: avoid; }}
h2 .num {{ color: {ORANGE}; margin-right: 2.5mm; font-weight: 700; }}
h3 {{ font-size: 12.5pt; color: #1B4F86; margin: 7mm 0 2mm 0; break-after: avoid; }}
h3 .num {{ color: {ORANGE}; margin-right: 2mm; font-weight: 700; }}
h4 {{ font-size: 11pt; color: #1B4F86; margin: 5mm 0 2mm 0; break-after: avoid; }}
h5.sop {{ font-size: 8.4pt; letter-spacing: 1.3px; text-transform: uppercase; color: #fff; background: {BLUE}; display: block; width: max-content; padding: 0.9mm 3mm; border-radius: 1.2mm; margin: 4.2mm 0 1.8mm 0; break-after: avoid; break-inside: avoid; font-weight: 700; }}
h5.sop + p, h5.sop + ol, h5.sop + ul, h5.sop + table {{ margin-top: 0.5mm; }}
p {{ margin: 0 0 2.4mm 0; orphans: 3; widows: 3; }}
ul, ol {{ margin: 0 0 3mm 0; padding-left: 6.5mm; }}
li {{ margin-bottom: 1.2mm; break-inside: avoid; }}
li > p {{ margin: 0; }}
strong {{ color: #111827; }}
code {{ font-family: Consolas, 'Courier New', monospace; font-size: 8.6pt; background: #EAF1F9; color: #1B4F86; padding: 0.2mm 1.2mm; border-radius: 1mm; }}

/* ---------- tables ---------- */
table {{ width: 100%; border-collapse: collapse; margin: 2mm 0 4.5mm 0; font-size: 8.8pt; line-height: 1.35; }}
th {{ background: {BLUE}; color: #fff; text-align: left; padding: 1.8mm 2.4mm; font-weight: 600; border: 1px solid {BLUE}; }}
td {{ padding: 1.6mm 2.4mm; border: 1px solid #D9E2EC; vertical-align: top; }}
tbody tr:nth-child(even) td {{ background: #F5F8FB; }}
tr {{ break-inside: avoid; }}
thead {{ display: table-header-group; }}

/* ---------- figures and call-outs ---------- */
figure {{ margin: 2.5mm 0 4.5mm 0; break-inside: avoid; text-align: center; }}
figure img {{ max-width: 100%; max-height: 96mm; border: 1px solid #CBD6E2; border-radius: 1.6mm; }}
figcaption {{ font-size: 8.4pt; color: #5B6B7F; margin-top: 1.4mm; text-align: left; line-height: 1.35; }}
figcaption:before {{ content: 'Figure. '; color: {ORANGE}; font-weight: 700; }}
blockquote {{ margin: 3mm 0 4mm 0; padding: 2.6mm 4mm; background: #EAF2FA; border-left: 1.4mm solid {BLUE}; border-radius: 0 1.6mm 1.6mm 0; }}
blockquote p {{ margin: 0; }}
hr {{ border: 0; border-top: 1px solid #D9E2EC; margin: 5mm 0; }}
"""


def parse_front(text):
    m = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    meta = {}
    for line in m.group(1).split('\n'):
        k, v = line.split(':', 1)
        meta[k.strip()] = v.strip()
    return meta, text[m.end():]


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', re.sub(r'<[^>]+>', '', s).lower()).strip('-')


def md_to_body(md_text, md_dir):
    body = markdown.markdown(md_text, extensions=['tables', 'sane_lists'], output_format='html5')
    # SOP labels
    body = re.sub(r'<h5>(.*?)</h5>', r'<h5 class="sop">\1</h5>', body)
    # figures
    def fig(m):
        alt, src = htmllib.unescape(m.group(1)), m.group(2)
        path = (md_dir / src).resolve()
        if not path.exists():
            raise SystemExit(f'Missing image: {path}')
        return f'<figure><img src="{path.as_uri()}" alt="{htmllib.escape(alt)}"><figcaption>{htmllib.escape(alt)}</figcaption></figure>'
    body = re.sub(r'<p><img alt="([^"]*)" src="([^"]+)"\s*/?></p>', fig, body)
    return body


def number_headings(body, h1_mode):
    counters = [0, 0, 0]
    headings = []

    def sub(m):
        level, inner = int(m.group(1)), m.group(2)
        title = re.sub(r'<[^>]+>', '', inner)
        if level == 1:
            counters[0] += 1; counters[1] = counters[2] = 0
            label = f'Part {counters[0]}' if h1_mode == 'part' else f'Chapter {counters[0]}'
            num = f'{counters[0]}'
        elif level == 2:
            counters[1] += 1; counters[2] = 0
            label = num = f'{counters[0]}.{counters[1]}'
        elif level == 3:
            counters[2] += 1
            label = num = f'{counters[0]}.{counters[1]}.{counters[2]}'
        else:
            return m.group(0)
        hid = f'h-{slug(label)}-{slug(title)[:40]}'
        headings.append(dict(level=level, num=num, label=label, title=title, id=hid))
        if level == 1:
            return f'<h1 id="{hid}"><span class="num">{label}</span><span class="t">{inner}</span></h1>'
        return f'<h{level} id="{hid}"><span class="num">{label}</span><span class="t">{inner}</span></h{level}>'

    body = re.sub(r'<h([1-4])>(.*?)</h\1>', sub, body)
    return body, headings


def toc_html(headings, pages, max_level):
    rows = []
    for h in headings:
        if h['level'] > max_level:
            continue
        page = pages.get(h['id'], '')
        text = (f"{h['label']}  " if h['level'] == 1 else f"{h['label']}  ") + htmllib.escape(h['title'])
        cls = 'l1' if h['level'] == 1 else 'l2'
        rows.append(f'<div class="row {cls}"><a class="t" href="#{h["id"]}">{text}</a><span class="dots"></span><span class="p">{page}</span></div>')
    return '<div class="toc"><h1 class="toc-title"><span class="num">Table of contents</span><span class="t">Contents</span></h1>' + ''.join(rows) + '</div>'


def cover_html(meta):
    return f"""
<div class="cover">
  <div class="top"><img src="{LOGO.as_uri()}" alt="BIGWIGS WORKOS"></div>
  <div class="panel">
    <div class="brand">BIGWIGS WORKOS &nbsp;|&nbsp; Documentation</div>
    <h1 class="title">{htmllib.escape(meta['title'])}</h1>
    <div class="subtitle">{htmllib.escape(meta['subtitle'])}</div>
    <div class="chip">{htmllib.escape(meta['audience'])}</div>
  </div>
  <div class="meta"><table>
    <tr><td>Document</td><td>{htmllib.escape(meta['title'])}</td></tr>
    <tr><td>Version</td><td>{htmllib.escape(meta['version'])}</td></tr>
    <tr><td>Date</td><td>{htmllib.escape(meta['date'])}</td></tr>
    <tr><td>Applies to</td><td>BIGWIGS WORKOS web application (checked on {htmllib.escape(meta['date'])})</td></tr>
    <tr><td>Audience</td><td>{htmllib.escape(meta['audience'])}</td></tr>
    <tr><td>Source</td><td>Editable Markdown file with the same name as this PDF</td></tr>
  </table></div>
  <div class="foot">Screenshots were taken from a test installation that uses invented sample data. No real employee data, passwords or secrets appear in this document.</div>
</div>"""


def page_html(meta, cover, toc, body):
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{htmllib.escape(meta['title'])}</title><style>{CSS}</style></head><body>{cover}{toc}{body}</body></html>"""


def render(html_text, pdf_path):
    with tempfile.NamedTemporaryFile('w', suffix='.html', delete=False, encoding='utf-8', dir=str(TMP)) as f:
        f.write(html_text)
        tmp = f.name
    try:
        subprocess.run(['node', str(HERE / 'render.mjs'), tmp, str(pdf_path)], check=True)
    finally:
        os.unlink(tmp)


def find_pages(pdf_path, headings):
    doc = fitz.open(pdf_path)
    pages, cursor = {}, 0
    # skip cover and contents: start where the first body heading can appear
    for h in headings:
        key = re.sub(r'\s+', ' ', h['title'])[:28]
        threshold = {1: 20, 2: 13.5, 3: 11.8}.get(h['level'], 10)
        found = None
        for pno in range(cursor, doc.page_count):
            for block in doc[pno].get_text('dict')['blocks']:
                for line in block.get('lines', []):
                    for span in line['spans']:
                        if span['size'] >= threshold and key in re.sub(r'\s+', ' ', span['text']):
                            found = pno
                            break
                    if found is not None: break
                if found is not None: break
            if found is not None: break
        if found is None:
            print('  ! heading not located:', h['label'], h['title'])
            continue
        pages[h['id']] = found + 1
        cursor = found
    doc.close()
    return pages


def stamp(pdf_in, pdf_out, meta, headings, pages, max_level):
    doc = fitz.open(pdf_in)
    n = doc.page_count
    blue = tuple(int(BLUE[i:i + 2], 16) / 255 for i in (1, 3, 5))
    orange = tuple(int(ORANGE[i:i + 2], 16) / 255 for i in (1, 3, 5))
    grey = (0.42, 0.46, 0.53)
    for i, page in enumerate(doc):
        if i == 0:
            continue
        w, h = page.rect.width, page.rect.height
        m = 17 / 25.4 * 72
        page.insert_image(fitz.Rect(m, 20, m + 46, 20 + 21.5), filename=str(LOGO))
        title = meta['title']
        tw = fitz.get_text_length(title, 'helv', 8.5)
        page.insert_text((w - m - tw, 36), title, fontname='helv', fontsize=8.5, color=grey)
        page.draw_line((m, 47), (w - m, 47), color=orange, width=1.4)
        page.draw_line((m, h - 50), (w - m, h - 50), color=(0.82, 0.86, 0.91), width=0.6)
        left = f"BIGWIGS WORKOS  |  Version {meta['version']}  |  {meta['date']}"
        page.insert_text((m, h - 36), left, fontname='helv', fontsize=8, color=grey)
        right = f'Page {i + 1} of {n}'
        rw = fitz.get_text_length(right, 'hebo', 8.5)
        page.insert_text((w - m - rw, h - 36), right, fontname='hebo', fontsize=8.5, color=blue)
    toc = [[h['level'], f"{h['label']}  {h['title']}" if h['level'] > 1 else f"{h['label']}: {h['title']}", pages[h['id']]]
           for h in headings if h['level'] <= max_level and h['id'] in pages]
    # bookmark levels must not jump by more than one
    fixed, last = [], 0
    for lvl, title, pg in toc:
        lvl = min(lvl, last + 1)
        fixed.append([lvl, title, pg]); last = lvl
    doc.set_toc(fixed)
    doc.set_metadata({'title': meta['title'] + ' - BIGWIGS WORKOS', 'author': 'BIGWIGS WORKOS', 'subject': meta['subtitle'],
                      'keywords': 'BIGWIGS WORKOS, user guide, SOP'})
    doc.save(pdf_out, garbage=4, deflate=True)
    doc.close()


def main(md_file):
    md_path = Path(md_file).resolve()
    meta, md_text = parse_front(md_path.read_text(encoding='utf-8'))
    body = md_to_body(md_text, md_path.parent)
    body, headings = number_headings(body, 'part' if meta.get('h1') == 'part' else 'chapter')
    max_level = 2
    cover = cover_html(meta)
    out_pdf = DOC_ROOT / 'pdf' / (md_path.stem + '.pdf')
    out_pdf.parent.mkdir(exist_ok=True)
    tmp_pdf = TMP / ('_tmp_' + md_path.stem + '.pdf')

    # pass 1: contents without page numbers (page numbers are filled with a placeholder width)
    pages = {h['id']: '000' for h in headings}
    render(page_html(meta, cover, toc_html(headings, pages, max_level), body), tmp_pdf)
    real = find_pages(tmp_pdf, headings)
    # pass 2: contents with real page numbers (same layout)
    pages = {k: str(v) for k, v in real.items()}
    render(page_html(meta, cover, toc_html(headings, pages, max_level), body), tmp_pdf)
    real2 = find_pages(tmp_pdf, headings)
    if real2 != real:
        print('  note: page numbers moved on second pass; running a third pass')
        pages = {k: str(v) for k, v in real2.items()}
        render(page_html(meta, cover, toc_html(headings, pages, max_level), body), tmp_pdf)
        real2 = find_pages(tmp_pdf, headings)
    stamp(tmp_pdf, out_pdf, meta, headings, real2, max_level)
    tmp_pdf.unlink()
    d = fitz.open(out_pdf)
    print(f'{out_pdf.name}: {d.page_count} pages, {len(headings)} headings, {len(real2)} located')


if __name__ == '__main__':
    main(sys.argv[1])
