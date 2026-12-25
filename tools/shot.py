#!/usr/bin/env python3
"""Screenshot the play mode at phone size, one file per screen state.

  python3 shot.py out/ [lesson] [states...]

States: start q0 q1 q2 q3 q4 ok0 ok1 bad0 bad1 done
  qN        question N (0-based), untouched
  okN       question N after the right tap (star filled, tile green, next shown)
  badN      question N after a wrong tap (tile wobble state, mascot encouraging)
"""
import os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))

PAGE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'play', 'index.html'))


def audit():
    """Hard stop before any screenshot: a round with two right answers, a repeated
    word, an answer that does not carry the lesson's letter, or a distractor that
    does, never reaches a screen and never reaches the parent."""
    r = subprocess.run([sys.executable, os.path.join(HERE, 'audit_words.py')],
                       capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit('LOUD FAIL: word audit failed, no screenshots taken\n' + r.stdout + r.stderr)


def dark_check(lesson, state, outdir):
    """The board must look the same with the phone in dark mode. Chrome's auto-dark
    flipped the white cards inside black boxes once; this makes that a hard stop."""
    from PIL import Image, ImageChops
    light = os.path.join(outdir, '%s-%s.png' % (lesson, state))
    dark = os.path.join(outdir, 'dark-%s-%s.png' % (lesson, state))
    cmd = ['google-chrome', '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
           '--window-size=390,844', '--force-device-scale-factor=2', '--virtual-time-budget=2500',
           # --force-dark-mode alone is the only flag that really reports prefers-color-scheme:
           # dark. Adding preferredColorScheme made the page report neither scheme, which made this
           # check pass on nothing at all.
           '--force-dark-mode',
           '--screenshot=' + dark, url_for(lesson, state)]
    subprocess.run(cmd, check=True, capture_output=True)
    # headless Chrome does not auto-dark this page (it sets its own backgrounds), so the pixel
    # comparison alone can pass on nothing: also require the declaration that stops the phone's
    # dark mode from flipping the board in the first place.
    css = open(os.path.join(HERE, '..', 'play', 'play.css')).read()
    html = open(os.path.join(HERE, '..', 'play', 'index.html')).read()
    if 'color-scheme: light' not in css:
        sys.exit('LOUD FAIL: play.css does not declare color-scheme: light')
    if 'name="color-scheme" content="light"' not in html:
        sys.exit('LOUD FAIL: index.html has no <meta name="color-scheme" content="light">')
    a = Image.open(light).convert('RGB')
    b = Image.open(dark).convert('RGB')
    if a.size != b.size:
        sys.exit('LOUD FAIL: dark-mode screenshot has a different size for %s %s' % (lesson, state))
    d = ImageChops.difference(a, b)
    # A real dark-mode flip repaints the whole board; the pulsing ring behind the
    # play button moves a few hundred pixels between two captures and is not a
    # flip. Compare the share of clearly different pixels, not the bbox.
    import numpy as np
    arr = np.asarray(d)
    bad = int((arr.max(axis=2) > 8).sum())
    frac = bad / float(a.size[0] * a.size[1])
    if frac > 0.002:
        sys.exit('LOUD FAIL: dark mode changes the board for %s %s (%.2f%% of pixels differ, inside %r) - '
                 'the page must declare color-scheme light and set its own backgrounds'
                 % (lesson, state, frac * 100, d.getbbox()))
    print('dark-mode check ok for %s %s (%.3f%% of pixels differ)' % (lesson, state, frac * 100))


def url_for(lesson, state):
    base = 'file://' + PAGE + '?anim=off&lesson=' + lesson
    if state == 'start':
        return base + '&screen=start'
    if state == 'done':
        return base + '&screen=done'
    for pre in ('ok', 'bad', 'q'):
        if state.startswith(pre) and state[len(pre):].isdigit():
            n = int(state[len(pre):])
            fb = {'ok': '&fb=ok', 'bad': '&fb=bad'}.get(pre, '')
            return base + '&screen=q&q=%d' % n + fb
    return base + '&screen=' + state


def shot(lesson, state, outdir, w=390, h=844, scale=2):
    out = os.path.join(outdir, '%s-%s.png' % (lesson, state))
    cmd = ['google-chrome', '--headless=new', '--disable-gpu', '--no-sandbox',
           '--hide-scrollbars', '--window-size=%d,%d' % (w, h),
           '--force-device-scale-factor=%d' % scale,
           '--virtual-time-budget=2500',
           '--screenshot=' + out, url_for(lesson, state)]
    subprocess.run(cmd, check=True, capture_output=True)
    print(out, os.path.getsize(out))


if __name__ == '__main__':
    audit()
    outdir = sys.argv[1] if len(sys.argv) > 1 else '/tmp/shots'
    lesson = sys.argv[2] if len(sys.argv) > 2 else 'kg1-ar-17'
    states = sys.argv[3:] or ['start', 'q0', 'ok0', 'bad0', 'done']
    os.makedirs(outdir, exist_ok=True)
    for s in states:
        shot(lesson, s, outdir)
    dark_check(lesson, states[0], outdir)
