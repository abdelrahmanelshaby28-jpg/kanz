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
  /* ---- English KG math: the same kinds as the Arabic side ---- */
  { id: 'kg1-me-4', rounds: 5, kinds: ['shape'] },
  { id: 'kg2-me-5', rounds: 5, kinds: ['shape'] },
  { id: 'kg1-me-6', rounds: 5, kinds: ['pattern'] },
  { id: 'kg2-me-6', rounds: 5, kinds: ['pattern'] },
  { id: 'kg1-me-7', rounds: 5, kinds: ['sum'] },
  { id: 'kg1-me-14', rounds: 5, kinds: ['sum'] },
  { id: 'kg2-me-8', rounds: 5, kinds: ['sum'] },
  { id: 'kg2-me-9', rounds: 5, kinds: ['sum'] },
  { id: 'kg1-me-10', rounds: 5, kinds: ['fill'] },
  /* kg1-me-15 is the same making-ten lesson printed again in term 2 */

  { id: 'kg1-me-11', rounds: 5, kinds: ['seq'] },
  { id: 'kg1-me-13', rounds: 5, kinds: ['hop'] },
  { id: 'kg2-me-3', rounds: 5, kinds: ['count'] },
  { id: 'kg2-me-4', rounds: 5, kinds: ['count'] },
  { id: 'kg2-me-12', rounds: 5, kinds: ['count'] },
  { id: 'kg2-me-7', rounds: 5, kinds: ['part'] },
  { id: 'kg2-me-10', rounds: 5, kinds: ['word'] },

  /* data: counting a group and recording the number - the count round, reused */
  { id: 'kg2-ma-20', rounds: 5, kinds: ['count'] },

  /* word problems, drawn: the two groups as pictures instead of a story */
  { id: 'kg2-ma-18', rounds: 5, kinds: ['word'] },

  /* making ten out of a ten-frame: some places filled, count the empty ones */
  { id: 'kg1-ma-11', rounds: 5, kinds: ['fill'] },
  /* kg1-ma-15 is the same lesson printed a second time in term 2 - the same
     five making-ten questions - so it shares kg1-ma-11's rounds below */

  /* the tens-and-units kind: "العدد ١١ يساوي عشرة و ... ؟" drawn as a full ten
     and its units, so the ten is never counted */
  { id: 'kg2-ma-10', rounds: 5, kinds: ['tens'] },
  { id: 'kg2-ma-11', rounds: 5, kinds: ['tens'] },
  { id: 'kg2-ma-12', rounds: 5, kinds: ['tens'] },
  { id: 'kg2-ma-13', rounds: 5, kinds: ['tens'] },
  { id: 'kg2-ma-14', rounds: 5, kinds: ['tens'] },
  /* whole and part: the lesson's own "part one 4 and part two 5, what is the
     whole?" drawn as one frame split in two */
  { id: 'kg2-ma-15', rounds: 5, kinds: ['part'] },
  /* KG1 addition: "ضمّ مجموعتين" - the lesson's own sums, drawn */
  { id: 'kg1-ma-8', rounds: 5, kinds: ['sum'] },
  /* KG2 shapes: the lesson's own drawings */
  { id: 'kg2-ma-7', rounds: 5, kinds: ['shape'] },
  /* kg2-ma-6 (counting and comparing to 10) is added below from kg2-ma-1's own
     rounds: the owner's decision is that the two lessons share one set */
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

/* The pattern kind draws its own symbols.
 *
 * The lesson prints its sequence as emoji, and an emoji is drawn by whatever
 * font the device happens to have: on a phone it is a coloured picture, in a
 * browser without an emoji font it is an empty box, and between two phones the
 * same emoji can be a different picture. A five-year-old has to see one shape
 * in one colour, the same on every device, so each distinct emoji is mapped
 * once to a drawn symbol: a shape and a colour from a fixed palette. The
 * sequence itself is untouched - only the picture of each element changes.
 */
const SYM_SHAPES = ['circle', 'square', 'star', 'triangle', 'diamond', 'ring'];
const SYM_COLORS = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#8e24aa', '#fb8c00'];
function symSVG(i) {
  /* shape and colour step together, so two elements of one pattern never look
     alike and never differ in one dimension only */
  const shape = SYM_SHAPES[i % SYM_SHAPES.length], c = SYM_COLORS[i % SYM_COLORS.length];
  const body = shape === 'circle' ? `<circle cx="22" cy="22" r="17" fill="${c}"/>`
    : shape === 'square' ? `<rect x="6" y="6" width="32" height="32" rx="4" fill="${c}"/>`
    : shape === 'star' ? `<polygon points="22,3 27.6,15.6 41,17.1 31,26.4 33.6,40 22,33.2 10.4,40 13,26.4 3,17.1 16.4,15.6" fill="${c}"/>`
    : shape === 'triangle' ? `<polygon points="22,4 40,38 4,38" fill="${c}"/>`
    : shape === 'diamond' ? `<polygon points="22,3 41,22 22,41 3,22" fill="${c}"/>`
    : `<circle cx="22" cy="22" r="15" fill="none" stroke="${c}" stroke-width="7"/>`;
  return `<svg viewBox="0 0 44 44" aria-hidden="true">${body}</svg>`;
}
const SYMS = [], SYM_OF = new Map();
const symOf = e => {
  if (!SYM_OF.has(e)) { SYM_OF.set(e, 'p' + SYMS.length); SYMS.push(symSVG(SYMS.length)); }
  return SYM_OF.get(e);
};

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
    rounds: picked.map(c => ({ kind: 'pattern', seq: c.seq.map(symOf), opts: c.opts.map(symOf), ans: symOf(c.next) }))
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
  const own = (!plan.allowAll && titleNums.length === 2) ? new Set(titleNums) : null;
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

/* The tens-and-units kind: the lesson asks "العدد ١١ يساوي عشرة و ... ؟" - a
   full ten and some units. Here the ten is a drawn frame of ten dots and the
   units are drawn beside it, so the child counts the units and answers with
   their number. The ten never has to be counted, which is the whole point. */
function buildTens(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    const m = t.match(/العدد\s*([٠-٩]+)\s*يساوي\s*عشرة\s*و/);
    if (!m) continue;
    const n = Number(m[1].replace(/[٠-٩]/g, c => digits.indexOf(c)));
    if (!(n > 10 && n < 20)) continue;
    const unit = n - 10;
    const nums = (q.o || []).map(toNum).filter(x => Number.isInteger(x) && x >= 0 && x <= 9);
    const ds = nums.filter(x => x !== unit);
    if (ds.length < 2) continue;
    const uniq = [...new Set(ds)].sort((a, b) => (Math.abs(a - unit) - Math.abs(b - unit)) || (a - b));
    if (uniq.length < 2) continue;
    cands.push({ n: n, unit: unit, opts: [unit, uniq[0], uniq[1]] });
  }
  const picked = [], usedN = new Set(), usedUnit = new Set();
  for (const c of cands) {
    if (usedN.has(c.n) || usedUnit.has(c.unit)) continue;
    picked.push(c); usedN.add(c.n); usedUnit.add(c.unit);
    if (picked.length >= plan.rounds) break;
  }
  for (const c of cands) {
    if (picked.length >= plan.rounds) break;
    if (usedN.has(c.n)) continue;
    picked.push(c); usedN.add(c.n);
  }
  if (picked.length < 1) throw new Error(plan.id + ': no tens-and-units question in this lesson');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => ({ kind: 'tens', n: c.n, unit: c.unit, opts: c.opts }))
  };
}

/* The making-ten kind: the lesson asks "معك ٣، كم تحتاج ليكمل ١٠؟" - the child
   looks at a ten-frame holding that many dots and counts the places still
   empty. The empty places ARE the answer, so nothing on screen says it. */
function buildFill(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = q.q || '';
    const m = t.match(/(?:معك|معنا)\s*([٠-٩0-9]+)/)
      || (/make 10|to make ten/i.test(t) ? t.match(/(?:We have|You have|have)\s*([0-9]+)/i) : null)
      || t.match(/^\s*([٠-٩0-9]+)\s*\+\s*[؟?]\s*=\s*(?:١٠|10)/)
      || t.match(/^\s*([٠-٩0-9]+)\s*و\s*\.\.\.\s*=\s*١٠/);
    if (!m) continue;
    const k = toNum(m[1]);
    if (!(k >= 1 && k <= 9)) continue;
    const want = 10 - k;
    const opts = [...new Set((q.o || []).map(toNum).filter(x => Number.isInteger(x) && x >= 0 && x <= 10))];
    if (opts.indexOf(want) < 0) continue;
    const others = opts.filter(x => x !== want).sort((a, b) => (Math.abs(a - want) - Math.abs(b - want)) || (a - b));
    if (others.length < 2) continue;
    cands.push({ k: k, ans: want, opts: [want, others[0], others[1]] });
  }
  const picked = [], usedK = new Set();
  for (const c of cands) {
    if (usedK.has(c.k)) continue;
    picked.push(c); usedK.add(c.k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 making-ten rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map(c => ({ kind: 'fill', k: c.k, ans: c.ans, opts: c.opts }))
  };
}

/* The sum kind: the lesson prints "١ + ٦" or "٩ - ٣"; the answer is computed
   from those two numbers, and the round is kept only when that answer is one of
   the lesson's own options. Nothing is taken on trust from the option order. */
const SUM_OBJ = ['apple', 'star', 'ball'];
const PART_OBJ = ['apple', 'ball', 'star'];

/* The whole-and-part kind: the lesson asks "الجزء الأول ٤ والجزء الثاني ٥، فما
   الكل؟" - two parts, and the child finds the whole. Both numbers are the
   lesson's own, the whole is their sum, and the round is kept only when that
   sum is one of the lesson's own options. The two parts are drawn inside one
   frame at one cell size: the child counts the whole, never compares two piles
   by how much space they take. */
function buildPart(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = String(q.q || '');
    const m = t.match(/الجزء الأول\s*([0-9٠-٩]+)\s*والجزء الثاني\s*([0-9٠-٩]+)/)
      || t.match(/One part is\s*([0-9]+)\s*and the other part is\s*([0-9]+)/i);
    if (!m) continue;
    const a = toNum(m[1]), b = toNum(m[2]), w = a + b;
    if (!(a >= 1 && b >= 1 && w >= 2 && w <= 20)) continue;
    const opts = [...new Set((q.o || []).map(toNum).filter(Number.isFinite))];
    if (opts.indexOf(w) < 0) continue;
    const others = opts.filter(x => x !== w).slice(0, 2);
    if (others.length < 2) continue;
    cands.push({ a, b, w, opts: [w, ...others] });
  }
  /* a whole made of two parts is worth showing once: no repeat of the same pair,
     and the parts of one round differ so the child cannot just double a number */
  const picked = [], used = new Set();
  for (const c of cands) {
    const k = c.a + '+' + c.b;
    if (used.has(k) || c.a === c.b) continue;
    picked.push(c); used.add(k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 whole-and-part rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map((c, i) => ({
      kind: 'part', a: c.a, b: c.b, n: c.w, obj: PART_OBJ[i % PART_OBJ.length], opts: c.opts
    }))
  };
}
function buildSum(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  /* a lesson titled "العددان ١١ و ١٢" is about those two numbers only: a round
     counting one apple is not that lesson's question, so it is dropped */
  const titleNums = (String(d.title || '').match(/[٠-٩]+/g) || [])
    .map(x => Number(x.replace(/[٠-٩]/g, c => digits.indexOf(c))));
  const own = (!plan.allowAll && titleNums.length === 2) ? new Set(titleNums) : null;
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
    rounds: picked.map((c, i) => ({
      kind: 'sum', a: c.a, op: c.op, b: c.b, n: c.n, opts: c.opts,
      /* the sum drawn: the child counts the pictures instead of reading a
         numeral, and on a subtraction the removed ones are struck through.
         Three library pictures take turns, one per round. */
      obj: SUM_OBJ[i % SUM_OBJ.length]
    }))
  };
}

/* The number-line hop: the lesson says "Start at 0 and hop 3 steps. Where do we
   land?" Here the line is drawn, the hops are drawn as coloured arcs, and the
   landing place carries the question mark. The child counts the hops and picks
   the number they land on - no words on screen. */
function buildHop(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = String(q.q || '');
    const m = t.match(/Start at (\d+) and hop (\d+)/i);
    if (!m) continue;
    const from = Number(m[1]), steps = Number(m[2]);
    const n = from + steps;
    if (!(from >= 0 && from <= 9) || !(steps >= 1 && steps <= 6) || n > 10) continue;
    const opts = [...new Set((q.o || []).map(toNum).filter(x => Number.isInteger(x) && x >= 0 && x <= 10))];
    if (opts.indexOf(n) < 0) continue;
    const others = opts.filter(x => x !== n).sort((a, b) => (Math.abs(a - n) - Math.abs(b - n)) || (a - b));
    if (others.length < 2) continue;
    cands.push({ from, steps, n, opts: [n, others[0], others[1]] });
  }
  const picked = [], used = new Set();
  for (const c of cands) {
    const k = c.from + '|' + c.steps;
    if (used.has(k)) continue;
    picked.push(c); used.add(k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 number-line hops - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'en',
    rounds: picked.map(c => ({ kind: 'hop', from: c.from, steps: c.steps, n: c.n, opts: c.opts }))
  };
}

/* The word-problem kind: the lesson tells a small story with two numbers -
   "عمر معه ١ كورة، وأهداه صديقه ٦" - and the play round draws the story
   instead of reading it: the two groups as pictures, and on a "بقي" problem
   the ones taken away struck through. Only problems small enough to count by
   eye are kept (the total, or what is left of it, must be 10 or less). */
function buildWord(plan) {
  const d = store[plan.id];
  if (!d) throw new Error('no such lesson in the site content: ' + plan.id);
  const toNum = x => Number(String(x).replace(/[٠-٩]/g, c => digits.indexOf(c)).replace(/[^0-9]/g, ''));
  const qs = (d.levels || []).flatMap(l => l.questions || []);
  const cands = [];
  for (const q of qs) {
    const t = String(q.q || '');
    const nums = (t.match(/[٠-٩]+/g) || []).map(toNum);
    const enNums = (t.match(/[0-9]+/g) || []).map(Number);
    const useNums = nums.length === 2 ? nums : (enNums.length === 2 ? enNums : null);
    if (!useNums) continue;
    const taking = /أكلت|بقي|أخذ|اشترى|eats|ate|lost|gives away|left/i.test(t);
    const giving = /أهداه|أعطاك|أعطاه|صار معه|صار معك|معك|معه|gets|has|buys|finds/i.test(t);
    if (!taking && !giving) continue;
    const a = useNums[0], b = useNums[1];
    const op = taking ? '-' : '+';
    const n = op === '+' ? a + b : a - b;
    if (n < 0 || n > 10) continue;
    /* the pictures have to stay countable: at most ten on screen at once */
    if (op === '+' ? n > 10 : a > 10) continue;
    const opts = [...new Set((q.o || []).map(toNum).filter(x => Number.isFinite(x) && x >= 0 && x <= 20))];
    if (opts.indexOf(n) < 0) continue;
    const others = opts.filter(x => x !== n).sort((x, y) => (Math.abs(x - n) - Math.abs(y - n)) || (x - y)).slice(0, 2);
    if (others.length < 2) continue;
    cands.push({ a, op, b, n, opts: [n, ...others] });
  }
  const picked = [], used = new Set();
  for (const c of cands) {
    const k = c.a + c.op + c.b;
    if (used.has(k)) continue;
    picked.push(c); used.add(k);
    if (picked.length >= plan.rounds) break;
  }
  if (picked.length < 3) throw new Error(plan.id + ': fewer than 3 word-problem rounds - do not ship it');
  return {
    id: plan.id, title: d.title, lang: d.lang || 'ar',
    rounds: picked.map((c, i) => ({
      kind: 'sum', a: c.a, op: c.op, b: c.b, n: c.n, opts: c.opts,
      obj: SUM_OBJ[i % SUM_OBJ.length]
    }))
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
  const own = (!plan.allowAll && titleNums.length === 2) ? new Set(titleNums) : null;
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

/* A tens lesson prints only two "عشرة و ...؟" questions, which is not a lesson
   on its own. So the tens rounds come first and the lesson's own counting
   questions fill the rest - same lesson, same numbers, two ways of asking. */
function buildTensLesson(plan) {
  const tens = buildTens(plan).rounds;
  const seenN = new Set(tens.map(r => r.n));
  const all = buildCount(Object.assign({}, plan, { allowAll: true })).rounds;
  if (process.env.KANZ_DEBUG) console.error(plan.id, 'tens:', tens.map(r => r.n).join(','), 'count:', all.map(r => r.kind + ':' + r.n).join(','));
  const perN = {};
  const count = all.filter(r => {
    /* these lessons are about 11 to 20: a round counting one apple, or 21 of
       something, is not this lesson's question */
    if (r.n < 11 || r.n > 20) return false;
    if (seenN.has(r.n) || (perN[r.n] || 0) >= 2) return false;
    perN[r.n] = (perN[r.n] || 0) + 1;
    return true;
  });
  const rounds = tens.concat(count).slice(0, plan.rounds);
  if (rounds.length < 3) throw new Error(plan.id + ': fewer than 3 rounds - do not ship it');
  return { id: plan.id, title: store[plan.id].title, lang: store[plan.id].lang || 'ar', rounds };
}

const lessons = PLAN.map(plan => plan.zero ? buildZero(plan)
  : (plan.kinds && plan.kinds.includes('count')) ? buildCount(plan)
  : (plan.kinds && plan.kinds.includes('pattern')) ? buildPattern(plan)
  : (plan.kinds && plan.kinds.includes('tens')) ? buildTensLesson(plan)
  : (plan.kinds && plan.kinds.includes('fill')) ? buildFill(plan)
  : (plan.kinds && plan.kinds.includes('seq')) ? buildSeq(plan)
  : (plan.kinds && plan.kinds.includes('part')) ? buildPart(plan)
  : (plan.kinds && plan.kinds.includes('hop')) ? buildHop(plan)
  : (plan.kinds && plan.kinds.includes('word')) ? buildWord(plan)
  : (plan.kinds && plan.kinds.includes('sum')) ? buildSum(plan)
  : (plan.kinds && plan.kinds.includes('shape')) ? buildShape(plan)
  : build(plan));
/* The lessons that share another lesson's rounds on purpose.
 * kg2-ma-6 asks the same questions kg2-ma-1 asks - the same skill, printed
 * twice - and the owner's decision was to share one set of rounds rather than
 * build a second copy of the same five questions. The gate knows about the
 * pair, so this is the one place a repeated round is allowed.
 */
const SHARED_ROUNDS = { 'kg2-ma-6': 'kg2-ma-1', 'kg1-ma-15': 'kg1-ma-11', 'kg1-me-15': 'kg1-me-10' };
for (const [id, srcId] of Object.entries(SHARED_ROUNDS)) {
  const src = lessons.filter(l => l.id === srcId)[0];
  const meta = store[id];
  if (!src) throw new Error('share: no lesson ' + srcId);
  if (!meta) throw new Error('share: no such lesson in the site content: ' + id);
  const clone = {
    id, title: meta.title, lang: meta.lang || 'ar',
    rounds: src.rounds.map(r => Object.assign({}, r, { opts: (r.opts || []).slice() }))
  };
  const at = lessons.findIndex(l => l.id === srcId);
  lessons.splice(at + 1, 0, clone);
}

/* One question, one round, across the whole play mode: a sum or a story that an
   earlier lesson already asks is dropped from the later lesson, so the child
   never meets the same problem twice. */
/* a counting round above twenty cannot be drawn and counted by eye, and the
   gate refuses it: those rounds are dropped here rather than shipped broken */
for (const l of lessons) {
  l.rounds = l.rounds.filter(r => r.kind !== 'count' || (Number.isInteger(r.n) && r.n >= 0 && r.n <= 20));
  if (l.rounds.length < 3) throw new Error(l.id + ': fewer than 3 rounds after dropping counts above twenty');
}

{
  const seenSum = new Set();
  for (const l of lessons) {
    l.rounds = l.rounds.filter(r => {
      if (r.kind !== 'sum') return true;
      /* the same sum in the Arabic lesson and the English one is not a repeat:
         the child meets it in a different lesson, in a different language */
      const k = (l.lang || 'ar') + '|' + r.a + r.op + r.b;
      if (seenSum.has(k)) return false;
      seenSum.add(k);
      return true;
    });
    if (l.rounds.length < 3) throw new Error(l.id + ': fewer than 3 rounds after removing repeated sums');
  }
}

const used = new Set();
lessons.forEach(l => l.rounds.forEach(r => { if (r.obj) used.add(r.obj); }));  /* pattern rounds carry emoji, not a library picture */
const objects = {};
[...used].sort().forEach(k => { objects[k] = OBJECTS[k]; });

/* the drawings the shape rounds use, taken from the lessons' own questions */
const usedShapes = new Set();
lessons.forEach(l => l.rounds.forEach(r => { if (r.kind === 'shape') r.opts.forEach(n => usedShapes.add(n)); }));
const shapeLines = [...usedShapes].sort().map(n => `    ${JSON.stringify(n)}: ${JSON.stringify(SHAPES[n] || '')}`).join(',\n');

const symLines = SYMS.map((svg, i) => `    p${i}: ${JSON.stringify(svg)}`).join(',\n');
const objLines = Object.keys(objects).sort().map(k =>
  `    ${k}: { file: '${objects[k].file}', ar: '${objects[k].ar}' }`).join(',\n');
const lessonLines = lessons.map(l => {
  const rounds = l.rounds.map(r => {
    const extra = r.sub ? `, sub: 1, was: '${r.was}'` : '';
    /* kind is written only for the rounds that are not the original group round,
       so the sixteen live lessons keep their exact bytes */
    const kind = r.kind ? `kind: '${r.kind}', ` : '';
    if (r.kind === 'tens') {
      return `      { kind: 'tens', n: ${r.n}, unit: ${r.unit}, opts: [${r.opts.join(', ')}] }`;
    }
    if (r.kind === 'hop') {
      return `      { kind: 'hop', from: ${r.from}, steps: ${r.steps}, n: ${r.n}, opts: [${r.opts.join(', ')}] }`;
    }
    if (r.kind === 'fill') {
      return `      { kind: 'fill', k: ${r.k}, ans: ${r.ans}, opts: [${r.opts.join(', ')}] }`;
    }
    if (r.kind === 'shape') {
      const q = a => a.map(x => `'${x}'`).join(', ');
      return `      { kind: 'shape', ans: '${r.ans}', opts: [${q(r.opts)}] }`;
    }
    if (r.kind === 'part') {
      return `      { kind: 'part', a: ${r.a}, b: ${r.b}, n: ${r.n}, obj: '${r.obj}', opts: [${r.opts.join(', ')}] }`;
    }
    if (r.kind === 'sum') {
      return `      { kind: 'sum', a: ${r.a}, op: '${r.op}', b: ${r.b}, n: ${r.n}, obj: '${r.obj}', opts: [${r.opts.join(', ')}] }`;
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
  syms: {
${symLines}
  },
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
