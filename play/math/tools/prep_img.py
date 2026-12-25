#!/usr/bin/env python3
"""Kanz math play — make the pictures sit on a white card.

    python3 play/math/tools/prep_img.py

Each picture in play/img/lib is a photograph on a white backdrop, but the
backdrop is not pure white (it measures about 253,251,246). On a #fff card a row
of ten of them shows ten faint grey squares, which reads as ten boxes instead of
ten things, and it gets worse when a phone forces dark mode on the page.

So each picture is copied into play/math/img with its own white point measured
and pushed to 255,255,255: every channel is scaled by 255 / background, clipped
at 255. The object and its soft contact shadow are untouched in shape; only the
paper around them becomes the same white as the card. Nothing is cropped, no
object is cut out, no picture is redrawn or replaced. The result is resized to
500x500 (the largest a picture renders is about 110 CSS px, so 500 px is over
twice the sharpest phone needs) and the lesson download stays small.

The source stays play/img/lib (read-only, shared with the Arabic play mode).
"""
import sys, os
from PIL import Image

SRC = os.path.join(os.path.dirname(__file__), '..', '..', 'img', 'lib')
DST = os.path.join(os.path.dirname(__file__), '..', 'img')
NAMES = ['apple', 'ball', 'butterfly', 'cake', 'car', 'cat', 'chick', 'fish',
         'grapes', 'ladybug', 'lemon', 'star',
         'moon', 'gerbera', 'strawberry', 'turtle', 'bee', 'gift']

def prep(name):
    im = Image.open(os.path.join(SRC, name + '.png')).convert('RGB')
    w, h = im.size
    px = im.load()
    # the backdrop's colour: the median of a 6px frame round the edge
    vals = []
    for x in range(w):
        for y in list(range(6)) + list(range(h - 6, h)):
            vals.append(px[x, y])
    for y in range(h):
        for x in list(range(6)) + list(range(w - 6, w)):
            vals.append(px[x, y])
    vals.sort(key=lambda c: c[0] + c[1] + c[2])
    bg = vals[len(vals) // 2]
    scale = [255.0 / max(1, c) for c in bg]
    out = Image.new('RGB', (w, h))
    op = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            c = (min(255, int(r * scale[0] + .5)),
                 min(255, int(g * scale[1] + .5)),
                 min(255, int(b * scale[2] + .5)))
            # and anything that is still paper-white becomes the card's own white,
            # so no faint rectangle can show round the object in any colour mode
            if min(c) >= 250:
                c = (255, 255, 255)
            op[x, y] = c
    # the biggest a picture ever renders is one object filling a card's picture
    # area: about 110 CSS px, so 220 device px on a 2x phone. 500 px is over two
    # times that and keeps the lesson's download to a few hundred KB.
    out = out.resize((500, 500), Image.LANCZOS)
    out.save(os.path.join(DST, name + '.png'), optimize=True)
    return bg, out.size

if __name__ == '__main__':
    os.makedirs(DST, exist_ok=True)
    for n in NAMES:
        bg, size = prep(n)
        print('%-10s %-16s %s' % (n, str(bg), size))
