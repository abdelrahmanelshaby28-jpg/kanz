#!/usr/bin/env python3
"""Normalise a generated picture onto the shared 1000 px canvas.

Same three steps for every file, so the cards read as one set:
the object's longest side is 80% of the canvas, its bottom edge sits on one
baseline at 88% of the height, and it is centred horizontally.
"""
import sys, os
import numpy as np
from PIL import Image

SIZE = 1000
FILL = 0.80
BASELINE = 0.88


def norm(src, dst):
    im = Image.open(src).convert('RGB')
    a = np.asarray(im)
    mask = (a.min(axis=2) < 225)          # object only, the soft shadow stays out
    ys, xs = np.where(mask)
    if len(ys) == 0:
        raise SystemExit('nothing found in ' + src)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    w, h = x1 - x0, y1 - y0
    scale = (FILL * SIZE) / max(w, h)
    im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    w2, h2 = round(w * scale), round(h * scale)
    ox = (im.width - w2) // 2
    oy = (im.height - h2) // 2
    obj = im.crop((ox, oy, ox + w2, oy + h2))
    canvas = Image.new('RGB', (SIZE, SIZE), (255, 255, 255))
    left = (SIZE - w2) // 2
    top = round(BASELINE * SIZE) - h2
    canvas.paste(obj, (left, top))
    canvas.save(dst, 'PNG', optimize=True)
    return w2 / SIZE, h2 / SIZE


if __name__ == '__main__':
    pairs = [l.split() for l in sys.stdin.read().strip().splitlines() if l.strip()]
    for src, dst in pairs:
        fx, fy = norm(src, dst)
        print('%-46s -> %-40s %.3f x %.3f' % (os.path.basename(src), os.path.basename(dst), fx, fy))
