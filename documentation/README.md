# BIGWIGS WORKOS documentation package

| Deliverable | PDF | Editable Markdown |
|---|---|---|
| Admin User Guide | `pdf/BIGWIGS_WORKOS_Admin_Guide.pdf` | `markdown/BIGWIGS_WORKOS_Admin_Guide.md` |
| HR User Guide | `pdf/BIGWIGS_WORKOS_HR_Guide.pdf` | `markdown/BIGWIGS_WORKOS_HR_Guide.md` |
| Project Manager User Guide | `pdf/BIGWIGS_WORKOS_Project_Manager_Guide.pdf` | `markdown/BIGWIGS_WORKOS_Project_Manager_Guide.md` |
| Employee User Guide | `pdf/BIGWIGS_WORKOS_Employee_Guide.pdf` | `markdown/BIGWIGS_WORKOS_Employee_Guide.md` |
| Complete SOP (all roles) | `pdf/BIGWIGS_WORKOS_Complete_SOP.pdf` | `markdown/BIGWIGS_WORKOS_Complete_SOP.md` |

## Folders

- `markdown/` - the five finished Markdown documents (edit these, then rebuild the PDF).
- `markdown/parts/` - the shared building blocks the five documents are assembled from.
- `images/` - screenshots taken from the running application (annotated with orange numbers).
- `brand/` - logo files used on the cover and page headers.
- `tools/` - build and screenshot scripts.

## Rebuilding a PDF

Requires Python 3 with `markdown` and `pymupdf`, and Node.js with the Playwright package that is already installed in `client/node_modules`.

```bash
cd documentation/tools
python assemble.py            # optional: rebuild the .md files from markdown/parts
python build_pdf.py ../markdown/BIGWIGS_WORKOS_Employee_Guide.md
```

`build_pdf.py` reads the Markdown file (front matter at the top gives title, version and date), renders it with
Chromium, fills in the table of contents with real page numbers, stamps the header, footer and page numbers and
adds PDF bookmarks. Change `VERSION` and `DATE` in `assemble.py` for a new release.

## Screenshots

The `shots-*.mjs` scripts log in to a **local** copy of the application as the demo users and take the pictures.
They run against a local database that was filled with the repository's fictional demo data
(`npm run seed:demo-data`, `npm run seed:payroll-demo`). They never touch the live database configured in `server/.env`.
