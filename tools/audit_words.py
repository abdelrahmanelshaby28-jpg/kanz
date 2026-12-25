#!/usr/bin/env python3
"""Check every play round against the rule the parent set on 24 Dec:
   1. exactly one right answer per question,
   2. the answer's word is the plain name of its object (checked by eye, listed here),
   3. in a letter question the prompt letter is the FIRST letter of the answer and no other
      choice starts with it (the prompt letter is the question's own letter, else the lesson's),
   4. nothing is repeated inside a question.
Prints a line per question and fails loudly on a violation."""
import re, sys

def base(ch):
    """hamza and ta-marbuta forms compare as their base letter"""
    return {'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ى':'ي','ة':'ه'}.get(ch, ch)
import subprocess as _sp, os as _os
# A file that does not parse is a blank screen, and every regex below still passes on it.
# So nothing else runs until every play script parses. This caught a real one: two library
# entries landed inside a function and the page rendered nothing while the audit said 0 problems.
for _f in ('play.js', 'logic.js', 'data.js', 'wordlib.js'):
    _r = _sp.run(['node', '--check', _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '..', 'play', _f)],
                 capture_output=True, text=True)
    if _r.returncode != 0:
        sys.exit('LOUD FAIL: play/%s does not parse\n%s' % (_f, _r.stderr))

src = open('play/data.js').read()
lib = open('play/wordlib.js').read()
lib_words = set(re.findall(r"^\s*'([^']+)':\s*\{", lib, re.M))
if not lib_words:
    sys.exit('LOUD FAIL: no words parsed from wordlib.js')
lessons = re.findall(r"id: '([a-z0-9][a-z0-9-]+)',\s*\n\s*letter: '(.*?)',.*?questions: \[(.*?)\n    \]", src, re.S)

# No two questions anywhere may be the same QUESTION. The key is (prompt letter + right answer),
# NOT the whole choice set: "جرس" asked twice with different wrong choices is still the same request
# to the child, and the wider key let exactly that through in kg1-ar-23. Proven by injecting a
# same-letter same-answer pair with different wrongs (it must fail).
_seen_q = {}
_dup = 0        # hard failure: the SAME lesson asks the same thing twice
_xdup = 0       # reported, not fatal: the same question appears again in ANOTHER lesson
for _lid, _body in re.findall(r"id: '([a-z0-9][a-z0-9-]+)',.*?questions: \[(.*?)\n    \]\n  \}\);", src, re.S):
    _mine = set()
    for _l, _a, _w1, _w2 in re.findall(r"letter: '(.*?)'.*?W\('([^']+)', true\), W\('([^']+)'\), W\('([^']+)'\)", _body, re.S):
        _k = (_l, _a)
        if _k in _mine:
            print('DUPLICATE QUESTION: %s asks letter %s with the same answer %s twice' % (_lid, _l, _a))
            _dup += 1
            continue
        _mine.add(_k)
        if _k in _seen_q:
            _xdup += 1
        else:
            _seen_q[_k] = _lid
if _xdup:
    print('NOTE: %d questions repeat a question from another lesson (same letter, same answer). '
          'Not fatal - the vocabulary is finite - but the count belongs in every report.' % _xdup)

pushed = src.count('L.push(')
if not lessons:
    sys.exit('LOUD FAIL: no lessons parsed from data.js')
if len(lessons) != pushed:
    sys.exit('LOUD FAIL: %d lessons pushed in data.js but only %d parsed by this audit - the regex is '
             'skipping lessons, fix it before trusting a pass' % (pushed, len(lessons)))
bad = 0
for lid, letter, block in lessons:
    qs = re.findall(r"\{ kind: '(\w+)'(.*?)choices: \[(.*?)\]\s*\}", block, re.S)
    print('%s  letter %s  %d questions' % (lid, letter, len(qs)))
    for n, (kind, head, ch) in enumerate(qs):
        ql = re.search(r"letter: '(.)'", head)
        qletter = ql.group(1) if ql else letter
        choices = re.findall(r"W\('([^']+)'(, true)?\)", ch)
        words = [c[0] for c in choices]
        oks = [c[0] for c in choices if c[1]]
        problems = []
        if len(oks) != 1:
            problems.append('answers=%d' % len(oks))
        if len(set(words)) != len(words):
            problems.append('repeat inside the question')
        # what the child reads before the answer must be exactly the word with its
        # first letter taken off, and the word must be longer than that one letter
        if oks:
            shown = oks[0][1:] if len(oks[0]) > 1 else ''
            if len(oks[0]) < 2:
                problems.append('answer %s is one letter, nothing left to read' % oks[0])
            elif not shown:
                problems.append('answer %s has nothing after its first letter' % oks[0])
        if kind == 'letter':
            if not qletter:
                problems.append('no prompt letter')
            elif base(oks[0][0]) != base(qletter):
                problems.append('answer %s does not start with %s' % (oks[0], qletter))
            others = [w for w in words if w != oks[0] and qletter and base(w[0]) == base(qletter)]
            if others:
                problems.append('other choices also start with the letter: %s' % ' '.join(others))
        print('   q%d %-6s %-2s %-22s %s' % (n, kind, qletter or '-', ' '.join(words),
              'OK' if not problems else 'FAIL: ' + '; '.join(problems)))
        bad += len(problems)
    for w in set(re.findall(r"W\('([^']+)'", src)):
        if w not in lib_words:
            print('   MISSING FROM THE LIBRARY: %s' % w)
            bad += 1
bad += _dup
print('\nproblems:', bad)
sys.exit(1 if bad else 0)
