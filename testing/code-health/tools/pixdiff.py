"""Compare two smoke screenshot runs.

    python testing/code-health/tools/pixdiff.py <before-run-dir> <after-run-dir> <out-dir>

Each run dir is the --out folder of testing/smoke/run.mjs. Writes diff.json (every file,
worst first) and, for each changed page, a side-by-side image: before | after | changed
pixels in red, cropped to the changed rows.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

# Ignore tiny anti-aliasing noise: a pixel counts when a channel moves by more than this.
THRESHOLD = 24
CROP_PADDING = 60
MAX_CROP_HEIGHT = 1800

Image.MAX_IMAGE_PIXELS = None


def load(path):
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def pad(pixels, height, width):
    out = np.full((height, width, 3), -255, dtype=np.int16)
    out[: pixels.shape[0], : pixels.shape[1]] = pixels
    return out


def side_by_side(a, b, mask, top, bottom, target):
    a_crop = np.clip(a[top:bottom], 0, 255).astype(np.uint8)
    b_crop = np.clip(b[top:bottom], 0, 255).astype(np.uint8)
    marked = (b_crop * 0.35 + 165).astype(np.uint8)
    marked[mask[top:bottom]] = (220, 0, 0)
    gap = np.full((a_crop.shape[0], 8, 3), (255, 0, 255), dtype=np.uint8)
    Image.fromarray(np.hstack([a_crop, gap, b_crop, gap, marked])).save(target)


def main(before_dir, after_dir, out_dir):
    before, after, out = Path(before_dir) / "shots", Path(after_dir) / "shots", Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    names = sorted({p.name for p in before.glob("*.png")} | {p.name for p in after.glob("*.png")})
    results = []
    for name in names:
        old, new = before / name, after / name
        if not old.exists() or not new.exists():
            results.append({"name": name, "status": "only-after" if new.exists() else "only-before"})
            continue
        a, b = load(old), load(new)
        height, width = max(a.shape[0], b.shape[0]), max(a.shape[1], b.shape[1])
        sizes = [list(a.shape[1::-1]), list(b.shape[1::-1])]
        a, b = pad(a, height, width), pad(b, height, width)
        mask = (np.abs(a - b) > THRESHOLD).any(axis=2)
        changed = int(mask.sum())
        if changed == 0:
            results.append({"name": name, "status": "same"})
            continue
        rows, cols = np.where(mask.any(axis=1))[0], np.where(mask.any(axis=0))[0]
        box = [int(cols[0]), int(rows[0]), int(cols[-1]) + 1, int(rows[-1]) + 1]
        top = max(0, box[1] - CROP_PADDING)
        bottom = min(height, box[3] + CROP_PADDING, top + MAX_CROP_HEIGHT)
        side_by_side(a, b, mask, top, bottom, out / name)
        results.append(
            {"name": name, "status": "changed", "pixels": changed, "share": changed / (height * width), "box": box, "sizes": sizes}
        )
    results.sort(key=lambda r: -r.get("share", 2 if r["status"].startswith("only") else 0))
    (out / "diff.json").write_text(json.dumps(results, indent=1))
    count = lambda status: sum(r["status"].startswith(status) for r in results)
    print(f"{len(results)} files: {count('same')} same, {count('changed')} changed, {count('only')} only in one run")


if __name__ == "__main__":
    main(*sys.argv[1:4])
