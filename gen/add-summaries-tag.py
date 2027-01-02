#!/usr/bin/env python3
"""يحط سكربت «ملخصات الطلبة» في صفحات /l/ المولّدة.

المسار نسبي (../../assets/) عشان يشتغل على GitHub Pages (تحت /kanz/) وعلى Cloudflare (الجذر) بنفس الكود.

بيتنده بعد توليد صفحات /l/ (idempotent — لو الوسم موجود مايعملش حاجة).
    python3 gen/add-summaries-tag.py            # يعدّل l/*/index.html
    python3 gen/add-summaries-tag.py --check    # يعرض العدد بس
"""
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'l')
GRADE_RE = re.compile(r'href="(?:/kanz)?/g/([a-z0-9]+)/"')
SUBJ_RE = re.compile(r'href="(?:/kanz)?/g/[a-z0-9]+/([a-z0-9_]+)/"')
TAG = '<script src="../../assets/summaries.js" data-lesson="{lid}" data-grade="{g}" data-subject="{s}" defer></script>\n'

def main():
    check = '--check' in sys.argv
    n = 0
    for lid in sorted(os.listdir(ROOT)):
        p = os.path.join(ROOT, lid, 'index.html')
        if not os.path.isfile(p):
            continue
        s = open(p, encoding='utf-8').read()
        if 'assets/summaries.js' in s:
            continue
        g = GRADE_RE.search(s)
        sub = SUBJ_RE.search(s)
        if not g or not sub:
            continue
        if check:
            n += 1
            continue
        s = s.replace('</body>', TAG.format(lid=lid, g=g.group(1), s=sub.group(1)) + '</body>', 1)
        open(p, 'w', encoding='utf-8').write(s)
        n += 1
    print(('would tag' if check else 'tagged'), n, 'lesson pages')

if __name__ == '__main__':
    main()
