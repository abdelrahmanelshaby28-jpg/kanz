#!/usr/bin/env python3
"""Check one picture-play directory against the rules the parent set.

    python3 tools/audit_pic.py play/en
    python3 tools/audit_pic.py play/dis

Rules checked, in this order (a file that does not parse is a blank screen and
every later check still passes on it, so parsing comes first):

  1. node --check on play.js, logic.js, data.js, wordlib.js in that directory.
  2. the data file parses into as many lessons as it has L.push( calls - the
     guard that caught a regex silently skipping lessons.
  3. every question has exactly three choices and exactly one right answer.
  4. no two choices inside a question carry the same word.
  5. a letter question's answer starts with the prompt letter and no other
     choice does; the answer word is longer than one letter.
  6. every picture file a choice names exists on disk.
  7. no question repeats anywhere: same prompt and same three words.
  8. every word the data file uses exists in the word library (checked by
     loading it: a missing word throws at load, so this is a hard failure).

Prints a line per question and exits 1 on any problem. Proven by breaking it:
an injected duplicate, a wrong letter, a missing picture and a syntax error each
make it fail.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REL = sys.argv[1] if len(sys.argv) > 1 else 'play/en'
DIR = os.path.join(ROOT, REL)
JS = ('play.js', 'logic.js', 'data.js')
# a directory may use the shared library one level up instead of its own copy
LIBJS = os.path.join(DIR, 'wordlib.js')
if not os.path.exists(LIBJS):
    LIBJS = os.path.normpath(os.path.join(DIR, '..', 'wordlib.js'))

bad = 0


def fail(msg):
    global bad
    bad += 1
    print('FAIL: ' + msg)


if not os.path.isdir(DIR):
    sys.exit('LOUD FAIL: no such directory: ' + DIR)

for f in JS + (os.path.basename(LIBJS),):
    p = os.path.join(DIR, f) if f != os.path.basename(LIBJS) else LIBJS
    if not os.path.exists(p):
        fail('%s is missing' % f)
        continue
    r = subprocess.run(['node', '--check', p], capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit('LOUD FAIL: %s/%s does not parse\n%s' % (REL, f, r.stderr))

DUMP = r'''
const fs = require('fs'), path = require('path');
const dir = process.argv[1], lib = process.argv[2];
(0, eval)(fs.readFileSync(lib, 'utf8'));
(0, eval)(fs.readFileSync(path.join(dir, 'data.js'), 'utf8'));
process.stdout.write(JSON.stringify({
  lessons: globalThis.KANZ_PLAY_LESSONS || [],
  lib: globalThis.KANZ_WORDLIB || {}
}));
'''
r = subprocess.run(['node', '-e', DUMP, DIR, LIBJS], capture_output=True, text=True)
if r.returncode != 0:
    sys.exit('LOUD FAIL: the play data does not load\n' + r.stderr)
data = json.loads(r.stdout)
lessons, lib = data['lessons'], data['lib']

src = open(os.path.join(DIR, 'data.js'), encoding='utf-8').read()
pushed = src.count('L.push(')
if not lessons:
    sys.exit('LOUD FAIL: no lessons in ' + REL + '/data.js')
if len(lessons) != pushed:
    sys.exit('LOUD FAIL: %d lessons pushed but %d parsed - fix this audit before trusting it'
             % (pushed, len(lessons)))
if not lib:
    sys.exit('LOUD FAIL: the word library is empty')

seen = {}
total_q = 0
for lesson in lessons:
    lid = lesson.get('id', '?')
    qs = lesson.get('questions') or []
    print('%s  %-28s %d questions' % (lid, lesson.get('title', '')[:28], len(qs)))
    if not qs:
        fail('%s has no questions' % lid)
    for n, q in enumerate(qs):
        total_q += 1
        kind = q.get('kind')
        ch = q.get('choices') or []
        if any(not isinstance(c, dict) for c in ch):
            fail('%s q%d: an empty slot in the choices' % (lid, n))
            ch = [c for c in ch if isinstance(c, dict)]
        words = [(c.get('label') or c.get('word') or '') for c in ch]
        oks = [w for c, w in zip(ch, words) if c.get('ok')]
        if kind == 'letter':
            prompt = 'letter ' + (q.get('letter') or '?')
        elif kind == 'colour':
            prompt = 'colour ' + (q.get('colour') or '?')
        elif kind == 'word':
            prompt = 'word ' + (q.get('word') or '?')
        elif kind == 'pick':
            prompt = 'pick ' + (q.get('promptWord') or q.get('promptImg') or '?')
        elif kind == 'initial':
            prompt = 'initial ' + (q.get('word') or '?')
        else:
            prompt = 'kind ' + str(kind)
            fail('%s q%d: unknown kind %r' % (lid, n, kind))
        problems = []
        if len(ch) != 3:
            problems.append('%d choices' % len(ch))
        if len(oks) != 1:
            problems.append('%d right answers' % len(oks))
        if len(set(words)) != len(words):
            problems.append('same word twice in one question')
        if any(not w for w in words):
            problems.append('a choice with no word')
        if kind == 'letter' and oks:
            letter = (q.get('letter') or '')
            ans = oks[0]
            if not letter:
                problems.append('no prompt letter')
            elif ans[:1].upper() != letter[:1].upper():
                problems.append('answer %s does not start with %s' % (ans, letter))
            if len(ans) < 2:
                problems.append('answer %s is one letter' % ans)
            others = [w for w in words if w != ans and letter and w[:1].upper() == letter[:1].upper()]
            if others:
                problems.append('other choices start with the letter too: ' + ' '.join(others))
        if kind == 'colour' and oks:
            if oks[0] != q.get('colour'):
                problems.append('the right answer is not the prompt colour')
        if kind == 'word' and oks:
            if oks[0] != q.get('word'):
                problems.append('the right answer is not the prompt word')
        if kind == 'pick' and oks:
            if oks[0] == (q.get('promptWord') or ''):
                problems.append('the answer repeats the picture in the prompt')
        if kind == 'initial' and oks:
            word = (q.get('word') or '')
            if oks[0] != word[:1].upper():
                problems.append('the right letter is not the first letter of %r' % word)
            for w in words:
                if len(w) != 1:
                    problems.append('a letter choice is not one letter: %r' % w)
            others = [w for w in words if w != oks[0] and w == word[:1].upper()]
            if others:
                problems.append('two choices are the right letter')
        for c in ch:
            img = c.get('img')
            if not img:
                if not c.get('colour') and not c.get('letter'):
                    problems.append('a choice with no picture, no colour and no letter')
                continue
            p = os.path.normpath(os.path.join(DIR, img))
            if not os.path.exists(p):
                problems.append('missing picture ' + img)
        key = (kind, prompt, tuple(sorted(words)))
        if key in seen:
            problems.append('repeats %s' % seen[key])
        else:
            seen[key] = '%s q%d' % (lid, n)
        print('   q%-2d %-16s %-34s %s' % (n, prompt, ' '.join(words),
              'OK' if not problems else 'FAIL: ' + '; '.join(problems)))
        if problems:
            bad += len(problems)

LIBDIR = os.path.dirname(LIBJS)
for w, e in lib.items():
    f = e.get('file') or ''
    if not os.path.exists(os.path.normpath(os.path.join(LIBDIR, f))):
        fail('library word %r points at a missing file %r' % (w, f))

print('\n%d lessons, %d questions, %d library words' % (len(lessons), total_q, len(lib)))
print('problems:', bad)
sys.exit(1 if bad else 0)
