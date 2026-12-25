#!/usr/bin/env node
/* Kanz math play — the gate. Run from the repo root:
 *
 *     node play/math/audit.js
 *
 * It refuses to pass unless every one of these holds. Each check was proven by
 * breaking the data on purpose and watching it fail (see README.md).
 *
 *  1. play/math/math.js and play/math/data.js parse.
 *  2. every picture file a round names exists on disk, inside play/math/img.
 *  3. every lesson has at least 3 rounds; a lesson that cannot fill a round is
 *     reported and left out, never padded with a repeated card.
 *  4. every round has exactly three choices, all different, all 1..10, and
 *     exactly one of them is the number the prompt shows.
 *  5. no question is repeated inside one grade and language: the same number
 *     with the same three choices and the same picture can only appear once
 *     there, and the same picture cannot be asked for the same number twice in
 *     one lesson.
 *  6. every lesson id is unique and every round points at a picture the lesson
 *     file actually defines.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'play/math');
const problems = [];
const bad = m => problems.push(m);

/* ---- 1. the files parse ---- */
function loadJS(file, globalName) {
  const src = fs.readFileSync(path.join(DIR, file), 'utf8');
  let script;
  try {
    /* compiling is the syntax check; only data.js is run */
    script = new vm.Script(src, { filename: file });
  } catch (e) {
    bad(file + ' does not parse: ' + e.message);
    return null;
  }
  if (!globalName) return true;
  const sandbox = { window: {}, console };
  try {
    script.runInNewContext(sandbox);
  } catch (e) {
    bad(file + ' throws while loading: ' + e.message);
    return null;
  }
  return sandbox.window[globalName];
}
const data = loadJS('data.js', 'KANZ_MATH');
loadJS('math.js');
if (!data) {
  console.log('play/math: ' + problems.length + ' problems');
  problems.forEach(p => console.log(' - ' + p));
  process.exit(1);
}

/* ---- the rest ---- */
const ids = new Set();
const seenQuestion = new Map();
let rounds = 0, lessons = 0, pics = new Set();

for (const l of data.lessons || []) {
  lessons++;
  if (!l.id) bad('a lesson has no id');
  if (ids.has(l.id)) bad('duplicate lesson id: ' + l.id);
  ids.add(l.id);
  if (l.lang !== 'ar' && l.lang !== 'en') bad(l.id + ': lang must be ar or en');
  if (!Array.isArray(l.rounds) || l.rounds.length < 3) {
    bad(l.id + ': fewer than 3 rounds — leave the lesson out, do not ship it');
    continue;
  }
  const perLesson = new Set();
  const group = l.id.slice(0, 3) + '|' + (l.lang || 'ar');
  for (const r of l.rounds) {
    rounds++;
    const where = l.id + ' round ' + (l.rounds.indexOf(r) + 1);
    if (!Number.isInteger(r.n) || r.n < 0 || r.n > 10) bad(where + ': n must be a whole number 0..10');
    if (!data.objects || !data.objects[r.obj]) {
      bad(where + ': picture "' + r.obj + '" is not defined in objects');
      continue;
    }
    const file = data.objects[r.obj].file;
    if (!/^img\/[a-z0-9-]+\.png$/.test(file)) bad(where + ': picture path is not img/<name>.png: ' + file);
    const abs = path.join(DIR, file);
    if (!fs.existsSync(abs)) bad(where + ': picture file is missing on disk: ' + file);
    pics.add(file);
    if (!Array.isArray(r.opts) || r.opts.length !== 3) { bad(where + ': needs exactly 3 choices'); continue; }
    if (new Set(r.opts).size !== 3) bad(where + ': two choices are the same number: ' + r.opts.join(','));
    if (r.opts.some(o => !Number.isInteger(o) || o < 0 || o > 10)) bad(where + ': a choice is outside 0..10: ' + r.opts.join(','));
    const hits = r.opts.filter(o => o === r.n).length;
    if (hits !== 1) bad(where + ': ' + hits + ' choices equal the prompt number ' + r.n);
    /* a question may not repeat inside the same grade and language: a KG1 child
       never meets a KG2 lesson, and the Arabic and English version of one lesson
       are two subjects on the site */
    const key = group + '|' + r.n + '|' + r.opts.slice().sort((a, b) => a - b).join(',') + '|' + r.obj;
    if (seenQuestion.has(key)) bad(where + ' repeats ' + seenQuestion.get(key) + ': ' + key);
    else seenQuestion.set(key, where);
    const per = r.n + '|' + r.obj;
    if (perLesson.has(per)) bad(where + ': the same picture is asked for the same number twice in ' + l.id);
    perLesson.add(per);
  }
}

/* ---- the page must actually load the files the audit checked ---- */
const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
for (const f of ['data.js', 'math.js', 'math.css']) {
  if (html.indexOf(f) < 0) bad('index.html does not load ' + f);
}
if (html.indexOf('color-scheme') < 0) bad('index.html has no color-scheme meta: dark mode will flip the board');
const css = fs.readFileSync(path.join(DIR, 'math.css'), 'utf8');
if ((css.match(/color-scheme:\s*only light/g) || []).length < 2) bad('math.css must declare color-scheme: only light on :root and on html,body');
if (css.indexOf('background:#fff8ec !important') < 0) bad('math.css must pin the light background with !important');

console.log('play/math — ' + lessons + ' lessons, ' + rounds + ' rounds, ' + pics.size + ' pictures');
if (problems.length) {
  console.log(problems.length + ' problems');
  problems.forEach(p => console.log(' - ' + p));
  process.exit(1);
}
console.log('0 problems');
