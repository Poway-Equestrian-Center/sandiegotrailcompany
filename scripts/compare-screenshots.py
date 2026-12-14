#!/usr/bin/env python3
"""Compare two screenshot folders (baseline vs candidate), page by page.

For each PNG present in both: reports size difference and the share of pixels that differ noticeably,
and writes a side-by-side image (baseline | candidate | diff highlighted in red) to <out>/<viewport>/.
Needs Python 3 with Pillow (pip install pillow).
Usage: python3 scripts/compare-screenshots.py <baselineDir> <candidateDir> <outDir> [name-filter]
"""
import json
import os
import sys

from PIL import Image, ImageChops

base, cand, out = sys.argv[1:4]
flt = sys.argv[4] if len(sys.argv) > 4 else ''
results = []
for vp in sorted(os.listdir(cand)):
    for f in sorted(os.listdir(os.path.join(cand, vp))):
        if not f.endswith('.png') or flt not in f:
            continue
        bp, cp = os.path.join(base, vp, f), os.path.join(cand, vp, f)
        if not os.path.exists(bp):
            results.append({'page': f, 'viewport': vp, 'status': 'no baseline'})
            continue
        a, b = Image.open(bp).convert('RGB'), Image.open(cp).convert('RGB')
        w, h = max(a.width, b.width), max(a.height, b.height)
        A = Image.new('RGB', (w, h), (255, 0, 255)); A.paste(a, (0, 0))
        B = Image.new('RGB', (w, h), (255, 0, 255)); B.paste(b, (0, 0))
        diff = ImageChops.difference(A, B).convert('L').point(lambda v: 255 if v > 40 else 0)
        changed = diff.histogram()[255] / (w * h)
        # first differing row, to say where a difference starts
        bbox = diff.getbbox()
        red = Image.new('RGB', (w, h), (255, 0, 0))
        overlay = Image.composite(red, B.point(lambda v: v // 3 + 170), diff)
        side = Image.new('RGB', (w * 3 + 40, h), (255, 255, 255))
        side.paste(A, (0, 0)); side.paste(B, (w + 20, 0)); side.paste(overlay, (2 * w + 40, 0))
        os.makedirs(os.path.join(out, vp), exist_ok=True)
        scale = min(1, 4000 / side.height)
        if scale < 1:
            side = side.resize((int(side.width * scale), int(side.height * scale)))
        side.save(os.path.join(out, vp, f.replace('.png', '.jpg')), quality=80)
        results.append({
            'page': f, 'viewport': vp, 'baseline_h': a.height, 'candidate_h': b.height,
            'changed_pct': round(changed * 100, 2), 'diff_bbox': bbox,
        })
for r in results:
    print(json.dumps(r))
json.dump(results, open(os.path.join(out, 'summary.json'), 'w'), indent=1)
