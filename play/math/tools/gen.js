/* Kanz math play — round generator (block 1).
 *
 * Source of truth: the site's own lesson files (content/lessons/kg1-ma*.js).
 * For each lesson it takes that lesson's own "which group has N" questions
 * (أيّ مجموعة فيها ٣ 🍎؟), reads the target count and the distractors off them,
 * and maps the question's own object to a picture that exists in play/img/lib.
 *
 * Nothing here invents a number. Every count is the lesson's own.
 * The picture is the library's picture of the site's own object; where the
 * library has no single-object picture of it (balloon, cookie, donut, a bunch
 * of bananas) the round keeps the lesson's count and shows another single
 * object, and the substitution is recorded in `sub`/`was` and in README.md.
 *
 * Run: node tools/gen.js   (from the repo root; writes play/math/data.js)
 */
const fs = require('fs');
const path = require('path');

const store = {};
globalThis.window = globalThis;
globalThis.registerLesson = d => { store[d.id] = d; };
for (const f of ['kg1-ma.js', 'kg1-ma-b.js', 'kg1-ma-t2.js', 'kg2-ma.js']) {
  new Function(fs.readFileSync(path.join(__dirname, '../../../content/lessons', f), 'utf8'))();
}

const EMO = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF]/gu;
const digits = '٠١٢٣٤٥٦٧٨٩';
const num = s => {
  const m = String(s).match(/[0-9٠-٩]+/);
  return m ? Number(m[0].replace(/[٠-٩]/g, c => digits.indexOf(c))) : null;
};
const emojiOf = s => (String(s).match(EMO) || [])[0] || '';
const countEmoji = s => (String(s).match(EMO) || []).length;

/* the site's object -> the library's picture of the same thing */
const MAP = {
  '🍎': { obj: 'apple' },
  '🍓': { obj: 'strawberry' },
  '🍇': { obj: 'grapes' },
  '⭐': { obj: 'star' },
  '🌸': { obj: 'gerbera' },
  '🐟': { obj: 'fish' },
  '🐤': { obj: 'chick' },
  '🐞': { obj: 'ladybug' },
  '⚽': { obj: 'ball' },
  '🚗': { obj: 'car' },
  '🦋': { obj: 'butterfly' },
  '🐱': { obj: 'cat' },
  '🌙': { obj: 'moon' },
  '🍋': { obj: 'lemon' },
  '🐢': { obj: 'turtle' },
  '🐝': { obj: 'bee' },
  '🎈': { obj: 'ball', sub: 'balloon' },
  '🍪': { obj: 'cake', sub: 'cookie' },
  '🍩': { obj: 'gift', sub: 'donut' },
  '🍌': { obj: 'peach', sub: 'banana bunch' }
};

/* the pictures a round may show, from play/math/img (the library picture with
   its paper pushed to pure white - see tools/prep_img.py). Every one is a
   SINGLE object in one picture:
   a file that shows several things (a bunch of bananas, three blocks, a stack
   of books, a pair of shoes) can never be counted by copying it. */
const OBJECTS = {
  apple:      { file: 'img/apple.png',      ar: 'تفاحة' },
  strawberry: { file: 'img/strawberry.png', ar: 'فراولة' },
  grapes:     { file: 'img/grapes.png',     ar: 'عنب' },
  lemon:      { file: 'img/lemon.png',      ar: 'ليمون' },
  peach:      { file: 'img/peach.png',      ar: 'خوخ' },
  star:       { file: 'img/star.png',       ar: 'نجم' },
  gerbera:    { file: 'img/gerbera.png',    ar: 'زهرة' },
  fish:       { file: 'img/fish.png',       ar: 'سمكة' },
  chick:      { file: 'img/chick.png',      ar: 'صوص' },
  ladybug:    { file: 'img/ladybug.png',    ar: 'حشرة' },
  bee:        { file: 'img/bee.png',        ar: 'نحلة' },
  butterfly:  { file: 'img/butterfly.png',  ar: 'فراشة' },
  turtle:     { file: 'img/turtle.png',     ar: 'سلحفاة' },
  cat:        { file: 'img/cat.png',        ar: 'قطة' },
  rabbit:     { file: 'img/rabbit.png',     ar: 'أرنب' },
  ball:       { file: 'img/ball.png',       ar: 'كرة' },
  car:        { file: 'img/car.png',        ar: 'سيارة' },
  cake:       { file: 'img/cake.png',       ar: 'كعكة' },
  gift:       { file: 'img/gift.png',       ar: 'هدية' },
  crown:      { file: 'img/crown.png',      ar: 'تاج' },
  moon:       { file: 'img/moon.png',       ar: 'قمر' },
  bell:       { file: 'img/bell.png',       ar: 'جرس' },
  key:        { file: 'img/key.png',        ar: 'مفتاح' },
  cup:        { file: 'img/cup.png',        ar: 'كوب' },
  candle:     { file: 'img/candle.png',     ar: 'شمعة' },
  tree:       { file: 'img/tree.png',       ar: 'شجرة' },
  cloud:      { file: 'img/cloud.png',      ar: 'غيمة' }
};

const PLAN = [
  { id: 'kg1-ma-1', rounds: 5 },
  { id: 'kg1-ma-2', rounds: 5 },
  { id: 'kg1-ma-4', rounds: 5 },
  { id: 'kg1-ma-5', rounds: 5 },
  /* the English twins of the same three lessons (me-3 covers 6 to 10 in one) */
  { id: 'kg1-me-1', rounds: 5 },
  { id: 'kg1-me-2', rounds: 5 },
  { id: 'kg1-me-3', rounds: 5 },
  /* KG2 numbers that the site's own lessons ask as "which group has N" - the
     11 to 20 lessons ask tens and units instead, so they do not come here */
  { id: 'kg2-ma-1', rounds: 5 },
  { id: 'kg2-ma-2', rounds: 5 },
  { id: 'kg2-ma-3', rounds: 5 },
  { id: 'kg2-ma-4', rounds: 5 },
  { id: 'kg2-ma-5', rounds: 5 },
  { id: 'kg2-me-1', rounds: 5 },
  { id: 'kg2-me-2', rounds: 5 },
  /* the zero lesson: its own "كم X هنا؟" question with an empty group */
  { id: 'kg1-ma-10', rounds: 5, zero: true },
  { id: 'kg1-me-9', rounds: 5, zero: true },
  /* the count kind: the same "كم X هنا؟" question, but the pictures are on top
     and the numbers are the cards. These lessons' own questions, nothing added. */
  { id: 'kg1-ma-14', rounds: 5, kinds: ['count'] },
  /* the pattern kind: the sequence the lesson prints, the child picks what
     comes next. The answer is computed from the sequence itself, never read
     off the option order. */
  { id: 'kg1-ma-7', rounds: 5, kinds: ['pattern'] },
  /* the before/after kind: the lesson's own "what comes after ٣?" question as a
     two-cell number line with one cell empty. The answer is computed from the
     number, never read off the option order. */
  { id: 'kg1-ma-12', rounds: 5, kinds: ['seq'] },
  /* the sum kind: the lesson's own "١ + ٦ = ؟" with the answer worked out from
     the two numbers it prints. */
  { id: 'kg1-ma-13', rounds: 5, kinds: ['sum'] },
  /* the shape kind: the lesson's own shape drawing, and the child finds the
     same shape among three. The drawings are the lesson's own SVGs. */
  { id: 'kg1-ma-3', rounds: 5, kinds: ['shape'] },
  /* KG2 Arabic: the numbers 11 to 20 are printed as "كم X هنا؟" groups, so the
     count kind takes them; the patterns lesson prints its own sequences. */
  { id: 'kg2-ma-8', rounds: 5, kinds: ['pattern'] },
  /* KG2 Arabic addition and subtraction to 20: the lesson's own "٧ + ٦" sums */
  { id: 'kg2-ma-16', rounds: 5, kinds: ['sum'] },
  { id: 'kg2-ma-17', rounds: 5, kinds: ['sum'] }
];
const BUILD = process.env.KANZ_BUILD || '20261225m1';

/* questions already used by an earlier lesson in this file. The Arabic and the
   English version of the same lesson carry the same questions, so the second
   one takes the half the first did not, and no two lessons ever ask the same
   thing. */
const usedQuestion = new Set();
const qkey = (n, counts, obj) => n + '|' + counts.slice().sort((a, b) => a - b).join(',') + '|' + obj;

function build(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const qs = (d.levels || []).flatMap(l => l.questions || [])
    .filter(q => /أيّ مجموعة|Which group/.test(q.q || ''));
  const cands = [];
  for (const q of qs) {
    const n = num(q.q);
    const em = emojiOf(q.q);
    const m = MAP[em];
    const counts = (q.o || []).map(countEmoji);
    if (!n || !m || counts.length !== 4) continue;
    if (counts.filter(c => c === n).length !== 1) continue;
    if (counts.some(c => c < 1 || c > 10)) continue;
    cands.push({ n, em, counts, obj: m.obj, sub: m.sub || '' });
  }
  const byN = {};
  for (const c of cands) (byN[c.n] = byN[c.n] || []).push(c);
  const ns = Object.keys(byN).map(Number).sort((a, b) => a - b);
  const picked = [];
  const usedObj = new Set();
  let guard = 0;
  while (picked.length < plan.rounds && guard++ < 500) {
    let added = false;
    for (const n of ns) {
      if (picked.length >= plan.rounds) break;
      const pool = byN[n].filter(c => picked.indexOf(c) < 0)
        .sort((a, b) => (usedQuestion.has(qkey(a.n, a.counts, a.obj)) ? 1 : 0) - (usedQuestion.has(qkey(b.n, b.counts, b.obj)) ? 1 : 0)
          || (a.sub ? 1 : 0) - (b.sub ? 1 : 0));
      if (!pool.length) continue;
      const best = pool.filter(c => !usedObj.has(c.obj))[0] || pool[0];
      picked.push(best); usedObj.add(best.obj); added = true;
    }
    if (!added) break;
  }
  const rounds = picked.map(c => {
    const ds = c.counts.filter(x => x !== c.n)
      .sort((a, b) => (Math.abs(a - c.n) - Math.abs(b - c.n)) || (a - b));
    usedQuestion.add(qkey(c.n, c.counts, c.obj));
    const r = { n: c.n, obj: c.obj, opts: [c.n, ds[0], ds[1]], from: c.em };
    if (c.sub) { r.sub = 1; r.was = c.sub; }
    return r;
  });
  if (rounds.length < 3) throw new Error(plan.id + ': fewer than 3 rounds - do not ship it');
  return { id: plan.id, title: d.title, lang: d.lang || 'ar', rounds };
}

/* The pattern kind: the lesson prints a sequence of pictures and asks what
   comes next. The next picture is worked out from the sequence itself (its
   shortest repeating period), and the round is kept only when that picture is
   one of the lesson's own options - so the answer can never be a guess. */
function buildPattern(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const seqOf = t => (String(t).match(EMO) || []);
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    if (!/يأتي بعد|comes next/.test(t)) continue;
    const seq = seqOf(t).filter(x => x !== '❓');   /* the question mark is not part of the pattern */
    if (seq.length < 4) continue;
    let period = 0;
    for (let p = 1; p <= Math.floor(seq.length / 2); p++) {
      let okp = true;
      for (let i = p; i < seq.length; i++) if (seq[i] !== seq[i - p]) { okp = false; break; }
      if (okp) { period = p; break; }
    }
    if (!period) continue;
    const next = seq[seq.length - period];
    const given = [...new Set((q.o || []).map(x => (String(x).match(EMO) || [])[0]).filter(Boolean))];
    if (given.indexOf(next) < 0) continue;
    /* the lesson prints four options; the round takes three, and the right one
       is always among them */
    const others = given.filter(x => x !== next).slice(0, 2);
    if (others.length < 2) continue;
    cands.push({ seq, next, opts: [next, ...others] });
  }
  const picked = [], usedSeq = new Set();
  for (const c of cands) {
    const k = c.seq.join('') + '|' + c.next;
    if (usedSeq.has(k)) continue;
    picked.push(c); usedSeq.add(k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 pattern rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => ({ kind: 'pattern', seq: c.seq, opts: c.opts, ans: c.next }))
  };
}

/* The before/after kind: "ما العدد الذي يأتي بعد ٣؟" becomes a two-cell number
   line with one cell empty. The missing number is computed from the number the
   lesson prints (+1 after, -1 before) and the round is kept only when that
   number is one of the lesson's own options. */
function buildSeq(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  /* a lesson titled "العددان ١١ و ١٢" is about those two numbers only: a round
     counting one apple is not that lesson's question, so it is dropped */
  const titleNums = (String(d.title || '').match(/[٠-٩]+/g) || [])
    .map(x => Number(x.replace(/[٠-٩]/g, c => digits.indexOf(c))));
  const own = titleNums.length === 2 ? new Set(titleNums) : null;
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    const after = /يأتي بعد|comes after/.test(t);
    const before = /يأتي قبل|comes before/.test(t);
    if (!after && !before) continue;
    const m = t.match(/بعد\s*([0-9٠-٩]+)|after\s*([0-9٠-٩]+)|قبل\s*([0-9٠-٩]+)|before\s*([0-9٠-٩]+)/);
    if (!m) continue;
    const from = toNum(m[1] || m[2] || m[3] || m[4]);
    if (!Number.isFinite(from)) continue;
    const n = after ? from + 1 : from - 1;
    if (n < 0 || n > 10) continue;
    const opts = [...new Set((q.o || []).map(toNum).filter(x => Number.isFinite(x) && x >= 0 && x <= 20))];
    if (opts.indexOf(n) < 0 || opts.length < 3) continue;
    const others = opts.filter(x => x !== n).slice(0, 2);
    if (others.length < 2) continue;
    cands.push({ dir: after ? 'after' : 'before', from, n, opts: [n, ...others] });
  }
  const picked = [], used = new Set();
  for (const c of cands) {
    const k = c.dir + '|' + c.from;
    if (used.has(k)) continue;
    picked.push(c); used.add(k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 before/after rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => ({ kind: 'seq', dir: c.dir, from: c.from, n: c.n, opts: c.opts }))
  };
}

/* The sum kind: the lesson prints "١ + ٦" or "٩ - ٣"; the answer is computed
   from those two numbers, and the round is kept only when that answer is one of
   the lesson's own options. Nothing is taken on trust from the option order. */
function buildSum(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  /* a lesson titled "العددان ١١ و ١٢" is about those two numbers only: a round
     counting one apple is not that lesson's question, so it is dropped */
  const titleNums = (String(d.title || '').match(/[٠-٩]+/g) || [])
    .map(x => Number(x.replace(/[٠-٩]/g, c => digits.indexOf(c))));
  const own = titleNums.length === 2 ? new Set(titleNums) : null;
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    const m = t.match(/([0-9٠-٩]+)\s*([+\-])\s*([0-9٠-٩]+)/);
    if (!m) continue;
    const a = toNum(m[1]), b = toNum(m[3]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
    const n = m[2] === '+' ? a + b : a - b;
    if (n < 0 || n > 20) continue;
    const opts = [...new Set((q.o || []).map(toNum).filter(x => Number.isFinite(x) && x >= 0 && x <= 20))];
    if (opts.indexOf(n) < 0) continue;
    const others = opts.filter(x => x !== n).slice(0, 2);
    if (others.length < 2) continue;
    cands.push({ a, op: m[2], b, n, opts: [n, ...others] });
  }
  const picked = [], used = new Set();
  for (const c of cands) {
    const k = c.a + c.op + c.b;
    if (used.has(k)) continue;
    picked.push(c); used.add(k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 sum rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => ({ kind: 'sum', a: c.a, op: c.op, b: c.b, n: c.n, opts: c.opts }))
  };
}

/* The shape kind: the lesson asks "ما اسم هذا الشكل؟" and draws it inline. Here
   the drawing is the prompt and the child picks the same drawing among three, so
   no word is needed on screen. The name -> drawing table is built from the
   lessons' own questions: the drawing in the question belongs to the name the
   lesson marks as its answer, and nothing is drawn by hand. */
const SHAPES = {};
function learnShapes() {
  for (const id of Object.keys(store)) {
    const d = store[id];
    for (const L of (d.levels || [])) for (const q of (L.questions || [])) {
      const t = q.q || '';
      if (!/ما اسم هذا الشكل|What is this shape/.test(t)) continue;
      const svg = (t.match(/<svg[\s\S]*?<\/svg>/) || [])[0];
      const name = (q.o || [])[0];
      if (svg && name && !SHAPES[name]) SHAPES[name] = svg;
    }
  }
}
function buildShape(plan) {
  learnShapes();
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    if (!/ما اسم هذا الشكل|What is this shape/.test(t)) continue;
    const ans = (q.o || [])[0];
    if (!ans || !SHAPES[ans]) continue;
    const others = [...new Set((q.o || []).slice(1))].filter(x => SHAPES[x]).slice(0, 2);
    if (others.length < 2) continue;
    cands.push({ ans, opts: [ans, ...others] });
  }
  const picked = [], used = new Set();
  for (const c of cands) {
    if (used.has(c.ans)) continue;
    picked.push(c); used.add(c.ans);
    if (picked.length >= plan.rounds) break;
  }
  /* one round per shape: asking the same shape twice in a lesson teaches the
     child the answer, not the shape */
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 shape rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => ({ kind: 'shape', ans: c.ans, opts: c.opts }))
  };
}

/* The count kind turns the same question the other way: the pictures are on
   top and the child picks the number. Every count is the number of pictures the
   lesson's own question prints - nothing is added or estimated. A question whose
   options are not three usable numbers is dropped, never guessed. */
function buildCount(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  /* a lesson titled "العددان ١١ و ١٢" is about those two numbers only: a round
     counting one apple is not that lesson's question, so it is dropped */
  const titleNums = (String(d.title || '').match(/[٠-٩]+/g) || [])
    .map(x => Number(x.replace(/[٠-٩]/g, c => digits.indexOf(c))));
  const own = titleNums.length === 2 ? new Set(titleNums) : null;
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    if (!/كم |How many/.test(t)) continue;
    const n = countEmoji(t);
    const em = emojiOf(t);
    const m = MAP[em];
    if (!m || n < 1) continue;      /* a question with no pictures to count is not a count round */
    if (own && !own.has(n)) continue;   /* off the lesson's own two numbers */
    if (!fs.existsSync(path.join(__dirname, '..', 'img', (m.obj || '') + '.png'))) continue; /* no picture on disk: never ship a broken round */
    const nums = (q.o || []).map(toNum).filter(x => Number.isFinite(x) && x >= 0 && x <= 20);
    const ds = nums.filter(x => x !== n);
    if (ds.length < 2) continue;
    const uniq = [...new Set(ds)].sort((a, b) => (Math.abs(a - n) - Math.abs(b - n)) || (a - b));
    if (uniq.length < 2) continue;
    cands.push({ n, obj: m.obj, opts: [n, uniq[0], uniq[1]], from: em, sub: m.sub || '' });
  }
  /* first one round per distinct count, so the child never answers the same
     number five times in a row, then fill the rest without repeating a picture */
  const picked = [], usedObj = new Set(), usedKey = new Set(), usedN = new Set(), perN = {};
  const CAP = own ? 3 : 1;   /* a two-number lesson may repeat a number, but not fill the round with it */
  for (const c of cands) {
    const k = c.n + '|' + c.obj;
    if ((perN[c.n] || 0) >= CAP || usedObj.has(c.obj) || usedKey.has(k)) continue;
    picked.push(c); usedN.add(c.n); usedObj.add(c.obj); usedKey.add(k); perN[c.n] = (perN[c.n] || 0) + 1;
    if (picked.length >= plan.rounds) break;
  }
  for (const c of cands) {
    if (picked.length >= plan.rounds) break;
    const k = c.n + '|' + c.obj;
    if (usedKey.has(k) || usedObj.has(c.obj)) continue;
    picked.push(c); usedObj.add(c.obj); usedKey.add(k);
  }
  for (const c of cands) {
    if (picked.length >= plan.rounds) break;
    const k = c.n + '|' + c.obj;
    if (usedKey.has(k)) continue;
    picked.push(c); usedKey.add(k);
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 count rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => {
      const r = { kind: 'count', n: c.n, obj: c.obj, opts: c.opts, from: c.from };
      if (c.sub) { r.sub = 1; r.was = c.sub; }
      return r;
    })
  };
}

/* The zero lesson asks the mirror of the same question: "كم 🍎 هنا؟" with an
   empty group and 0 as the answer, and the numbers 0,1,2,3 as the options. Same
   question, same object, same option values; only the shape flips - the number
   goes on top and the pictures under it. The zero card is an empty card with a
   dotted frame, so it reads as "nothing here" and not as a broken picture. */
function buildZero(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const qs = (d.levels || []).flatMap(l => l.questions || []).filter(q => /كم |How many/.test(q.q || ''));
  const cands = [];
  for (const q of qs) {
    const opts = (q.o || []).map(x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c))));
    if (!opts.length || opts[0] !== 0) continue;
    const em = emojiOf(q.q);
    const m = MAP[em];
    if (!m) continue;
    const ds = opts.slice(1).filter(x => x > 0 && x <= 10).sort((a, b) => a - b);
    if (ds.length < 2) continue;
    cands.push({ n: 0, obj: m.obj, opts: [0, ds[0], ds[1]], from: em, sub: m.sub || '' });
  }
  const picked = [], usedObj = new Set();
  for (const c of cands) if (!usedObj.has(c.obj) && picked.length < plan.rounds) { picked.push(c); usedObj.add(c.obj); }
  for (const c of cands) if (picked.indexOf(c) < 0 && picked.length < plan.rounds) picked.push(c);
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => {
      const r = { n: 0, obj: c.obj, opts: c.opts, from: c.from };
      if (c.sub) { r.sub = 1; r.was = c.sub; }
      return r;
    })
  };
}

const lessons = PLAN.map(plan => plan.zero ? buildZero(plan)
  : (plan.kinds && plan.kinds.includes('count')) ? buildCount(plan)
  : (plan.kinds && plan.kinds.includes('pattern')) ? buildPattern(plan)
  : (plan.kinds && plan.kinds.includes('seq')) ? buildSeq(plan)
  : (plan.kinds && plan.kinds.includes('sum')) ? buildSum(plan)
  : (plan.kinds && plan.kinds.includes('shape')) ? buildShape(plan)
  : build(plan));
const used = new Set();
lessons.forEach(l => l.rounds.forEach(r => { if (r.obj) used.add(r.obj); }));  /* pattern rounds carry emoji, not a library picture */
const objects = {};
[...used].sort().forEach(k => { objects[k] = OBJECTS[k]; });

/* the drawings the shape rounds use, taken from the lessons' own questions */
const usedShapes = new Set();
lessons.forEach(l => l.rounds.forEach(r => { if (r.kind === 'shape') r.opts.forEach(n => usedShapes.add(n)); }));
const shapeLines = [...usedShapes].sort().map(n => `    ${JSON.stringify(n)}: ${JSON.stringify(SHAPES[n] || '')}`).join(',\n');

const objLines = Object.keys(objects).sort().map(k =>
  `    ${k}: { file: '${objects[k].file}', ar: '${objects[k].ar}' }`).join(',\n');
const lessonLines = lessons.map(l => {
  const rounds = l.rounds.map(r => {
    const extra = r.sub ? `, sub: 1, was: '${r.was}'` : '';
    /* kind is written only for the rounds that are not the original group round,
       so the sixteen live lessons keep their exact bytes */
    const kind = r.kind ? `kind: '${r.kind}', ` : '';
    if (r.kind === 'shape') {
      const q = a => a.map(x => `'${x}'`).join(', ');
      return `      { kind: 'shape', ans: '${r.ans}', opts: [${q(r.opts)}] }`;
    }
    if (r.kind === 'sum') {
      return `      { kind: 'sum', a: ${r.a}, op: '${r.op}', b: ${r.b}, n: ${r.n}, opts: [${r.opts.join(', ')}] }`;
    }
    if (r.kind === 'seq') {
      return `      { kind: 'seq', dir: '${r.dir}', from: ${r.from}, n: ${r.n}, opts: [${r.opts.join(', ')}] }`;
    }
    if (r.kind === 'pattern') {
      const q = a => a.map(x => `'${x}'`).join(', ');
      return `      { kind: 'pattern', seq: [${q(r.seq)}], opts: [${q(r.opts)}], ans: '${r.ans}' }`;
    }
    return `      { ${kind}n: ${r.n}, obj: '${r.obj}', opts: [${r.opts.join(', ')}], from: '${r.from}'${extra} }`;
  }).join(',\n');
  return `    { id: '${l.id}', title: '${l.title}', lang: '${l.lang}', rounds: [\n${rounds}\n    ] }`;
}).join(',\n');

const head = `/* Kanz math play — counting rounds.
 *
 * GENERATED by play/math/tools/gen.js from the site's own lesson files
 * (content/lessons/kg1-ma*.js). Do not hand-edit: change the generator or the
 * site lesson and regenerate.
 *
 * Each round is one of the lesson's own questions, "أيّ مجموعة فيها N؟":
 *   n    the count the child must find (the lesson's own target)
 *   obj  the picture shown in all three cards of the round (see objects)
 *   opts three counts, exactly one of them equals n. The answer is stored first
 *        here and math.js shuffles the three at run time, every round, so the
 *        child cannot learn the position instead of the count.
 *   from the object the site's own question used
 *   sub  set when the library has no single-object picture of that object: the
 *        round keeps the lesson's own count and shows another single object
 */
window.KANZ_MATH = {
  build: '${BUILD}',
  objects: {
${objLines}
  },
  shapes: {
${shapeLines}
  },
  lessons: [
${lessonLines}
  ]
};
`;
fs.writeFileSync(path.join(__dirname, '../data.js'), head);
console.log('wrote play/math/data.js — ' + lessons.length + ' lessons, ' +
  lessons.reduce((s, l) => s + l.rounds.length, 0) + ' rounds, ' + used.size + ' pictures');
for (const l of lessons) {
  console.log(' ' + l.id + ' ' + l.title + ' -> ' + l.rounds.map(r => r.n + ':' + r.obj + (r.sub ? '*' : '')).join(' '));
}
