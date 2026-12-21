/* Kanz — الصف الأول الابتدائي — الرياضيات (Term 1) — English stream
   Built from the Ministry of Education books:
     Math_Ar_prim1_t1.pdf (96 pages)  /  Math_EN_P1_T1.pdf (98 pages)
   40 printed lessons in the book's order, with the book's own chapter and lesson titles.
   100 questions per lesson: 10 levels x 10, four distinct options, an explanation on each. */
(function () {
const LANG = "en";
/* Kanz — الصف الأول الابتدائي — الرياضيات (Term 1)
   Built from the Ministry of Education books:
     Math_Ar_prim1_t1.pdf (96 pages, Arabic stream)
     Math_EN_P1_T1.pdf  (98 pages, English stream)
   40 printed lessons per stream, the book's order and the book's own titles.
   100 questions per lesson: 10 levels x 10, four distinct options, an explanation on each. */

const ARD = "٠١٢٣٤٥٦٧٨٩";
const A = n => String(n).replace(/\d/g, d => ARD[d]);

const ARW = ["صفر","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة","عشرة",
 "أحد عشر","اثنا عشر","ثلاثة عشر","أربعة عشر","خمسة عشر","ستة عشر","سبعة عشر","ثمانية عشر","تسعة عشر","عشرون"];
const ART = ["","","عشرون","ثلاثون","أربعون","خمسون","ستون","سبعون","ثمانون","تسعون"];
const ARU = ["","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة"];
const ENW = ["zero","one","two","three","four","five","six","seven","eight","nine","ten",
 "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];
const ENT = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const ENU = ["","one","two","three","four","five","six","seven","eight","nine"];

function arName(n) {
  if (n <= 20) return ARW[n];
  if (n < 100) { const t = Math.floor(n / 10), u = n % 10; return u ? ARU[u] + " و" + ART[t] : ART[t]; }
  return A(n);
}
function enName(n) {
  if (n <= 20) return ENW[n];
  if (n < 100) { const t = Math.floor(n / 10), u = n % 10; return u ? ENT[t] + "-" + ENU[u] : ENT[t]; }
  return String(n);
}

/* objects the book counts, with the Arabic forms needed after a number */
const O = {
  apple:   { e: "🍎", ar: ["تفاحة", "تفاحتان", "تفاحات"], en: ["apple", "apples"] },
  orange:  { e: "🍊", ar: ["برتقالة", "برتقالتان", "برتقالات"], en: ["orange", "oranges"] },
  banana:  { e: "🍌", ar: ["موزة", "موزتان", "موزات"], en: ["banana", "bananas"] },
  flower:  { e: "🌸", ar: ["زهرة", "زهرتان", "زهرات"], en: ["flower", "flowers"] },
  fish:    { e: "🐟", ar: ["سمكة", "سمكتان", "سمكات"], en: ["fish", "fish"] },
  bird:    { e: "🐦", ar: ["طائر", "طائران", "طيور"], en: ["bird", "birds"] },
  cat:     { e: "🐱", ar: ["قطة", "قطتان", "قطط"], en: ["cat", "cats"] },
  dog:     { e: "🐶", ar: ["كلب", "كلبان", "كلاب"], en: ["dog", "dogs"] },
  rabbit:  { e: "🐰", ar: ["أرنب", "أرنبان", "أرانب"], en: ["rabbit", "rabbits"] },
  car:     { e: "🚗", ar: ["سيارة", "سيارتان", "سيارات"], en: ["car", "cars"] },
  bike:    { e: "🚲", ar: ["دراجة", "دراجتان", "دراجات"], en: ["bicycle", "bicycles"] },
  pencil:  { e: "✏️", ar: ["قلم", "قلمان", "أقلام"], en: ["pencil", "pencils"] },
  book:    { e: "📚", ar: ["كتاب", "كتابان", "كتب"], en: ["book", "books"] },
  ball:    { e: "⚽", ar: ["كرة", "كرتان", "كرات"], en: ["ball", "balls"] },
  star:    { e: "⭐", ar: ["نجمة", "نجمتان", "نجوم"], en: ["star", "stars"] },
  balloon: { e: "🎈", ar: ["بالون", "بالونان", "بالونات"], en: ["balloon", "balloons"] },
  cookie:  { e: "🍪", ar: ["قطعة بسكويت", "قطعتا بسكويت", "قطع بسكويت"], en: ["cookie", "cookies"] },
  candy:   { e: "🍬", ar: ["حلوى", "حلويان", "حلويات"], en: ["candy", "candies"] },
  cup:     { e: "🥤", ar: ["كوب", "كوبان", "أكواب"], en: ["cup", "cups"] },
  frog:    { e: "🐸", ar: ["ضفدع", "ضفدعان", "ضفادع"], en: ["frog", "frogs"] },
  butterfly:{ e: "🦋", ar: ["فراشة", "فراشتان", "فراشات"], en: ["butterfly", "butterflies"] },
  duck:    { e: "🦆", ar: ["بطة", "بطتان", "بطات"], en: ["duck", "ducks"] },
  chick:   { e: "🐤", ar: ["كتكوت", "كتكوتان", "كتاكيت"], en: ["chick", "chicks"] },
  strawb:  { e: "🍓", ar: ["فراولة", "فراولتان", "فراولات"], en: ["strawberry", "strawberries"] },
  tomato:  { e: "🍅", ar: ["ثمرة طماطم", "ثمرتا طماطم", "ثمرات طماطم"], en: ["tomato", "tomatoes"] },
  carrot:  { e: "🥕", ar: ["جزرة", "جزرتان", "جزر"], en: ["carrot", "carrots"] },
  egg:     { e: "🥚", ar: ["بيضة", "بيضتان", "بيضات"], en: ["egg", "eggs"] },
  boat:    { e: "⛵", ar: ["قارب", "قاربان", "قوارب"], en: ["boat", "boats"] },
  hat:     { e: "👒", ar: ["قبعة", "قبعتان", "قبعات"], en: ["hat", "hats"] },
  tree:    { e: "🌳", ar: ["شجرة", "شجرتان", "أشجار"], en: ["tree", "trees"] },
  bee:     { e: "🐝", ar: ["نحلة", "نحلتان", "نحلات"], en: ["bee", "bees"] },
  kite:    { e: "🪁", ar: ["طائرة ورقية", "طائرتان ورقيتان", "طائرات ورقية"], en: ["kite", "kites"] },
  cake:    { e: "🍰", ar: ["قطعة كيك", "قطعتا كيك", "قطع كيك"], en: ["piece of cake", "pieces of cake"] },
  melon:   { e: "🍉", ar: ["بطيخة", "بطيختان", "بطيخات"], en: ["watermelon", "watermelons"] },
  grapes:  { e: "🍇", ar: ["عنقود عنب", "عنقودا عنب", "عناقيد عنب"], en: ["bunch of grapes", "bunches of grapes"] },
  lion:    { e: "🦁", ar: ["أسد", "أسدان", "أسود"], en: ["lion", "lions"] },
  giraffe: { e: "🦒", ar: ["زرافة", "زرافتان", "زرافات"], en: ["giraffe", "giraffes"] },
  camel:   { e: "🐫", ar: ["جمل", "جملان", "جمال"], en: ["camel", "camels"] },
  onion:   { e: "🧅", ar: ["بصلة", "بصلتان", "بصلات"], en: ["onion", "onions"] },
  eggplant:{ e: "🍆", ar: ["باذنجانة", "باذنجانتان", "باذنجانات"], en: ["eggplant", "eggplants"] }
};

/* "N <noun>" with the agreement each language needs */
function nn(lang, n, k) {
  const o = O[k];
  if (lang === "ar") {
    if (n === 1) return o.ar[0] + (o.ar[0].endsWith("ة") ? " واحدة" : " واحد");
    if (n === 2) return o.ar[1];
    if (n <= 10) return A(n) + " " + o.ar[2];
    return A(n) + " " + o.ar[0];
  }
  return n + " " + (n === 1 ? o.en[0] : o.en[1]);
}
const dp = (lang, k) => { if (lang !== "ar") return O[k].en[1]; const w = O[k].ar[2].split(" "); w[w.length - 1] = "ال" + w[w.length - 1]; return w.join(" "); };
const noun = (lang, k, plural) => lang === "ar" ? (plural ? O[k].ar[2] : O[k].ar[0]) : (plural ? O[k].en[1] : O[k].en[0]);
const pic = (k, n) => O[k].e.repeat(n);

let seed = 20261221;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const opt = (right, pool) => { const out = [right]; shuf(pool).forEach(x => { if (out.length < 4 && x != null && x !== "" && !out.includes(x)) out.push(x); }); return out; };
let CURLANG = "ar";
const toScript = (lang, x) => lang === "ar" ? String(x).replace(/\d/g, d => ARD[d]) : String(x);
const numopt = (right, lo, hi) => { const r = toScript(CURLANG, right); const pool = []; for (let i = lo; i <= hi; i++) { const v = toScript(CURLANG, i); if (v !== r) pool.push(v); } return opt(r, pool); };
const C = (q, o, e, h) => ({ q, o, e, h: h || 1 });
const T = (q, t, e, h) => ({ q, t, e, h: h || 1 });
const isAr = lang => lang === "ar";
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const N = (lang, n) => lang === "ar" ? A(n) : String(n);
const W = (lang, n) => lang === "ar" ? arName(n) : enName(n);

/* ============================ question families ============================ */
const FAM = {};
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };

/* 1 — count the pictures */
FAM.count = (lang, cfg) => {
  const out = [];
  cfg.objs.forEach((k, oi) => {
    range(cfg.lo, cfg.hi).forEach(n => {
      [0, 1, 2].forEach(v => {
      const stem = lang === "ar"
        ? ["كم " + O[k].ar[0] + " في الصورة؟", "عدّ " + dp(lang, k) + " ثم اكتب العدد.", "انظر إلى الصورة. ما عدد " + dp(lang, k) + "؟"][v]
        : ["How many " + noun(lang, k, true) + " are there?", "Count the " + noun(lang, k, true) + ". Write the number.", "Look at the picture. What is the number of " + noun(lang, k, true) + "?"][v];
      const e = lang === "ar"
        ? "نعدّ " + dp(lang, k) + " واحدًا واحدًا، فيكون العدد " + N(lang, n) + "."
        : "Count them one by one: there " + (n === 1 ? "is 1 " + noun(lang, k, false) : "are " + n + " " + noun(lang, k, true)) + ".";
      out.push(C(stem + " " + pic(k, n), numopt(N(lang, n), 0, cfg.maxOpt || Math.max(10, cfg.hi + 2)), e, n <= 5 ? 1 : 2));
      });
    });
  });
  return out;
};

/* 2 — which group shows a given number */
FAM.whichGroup = (lang, cfg) => {
  const out = [];
  cfg.objs.slice(0, 6).forEach(k => {
    range(cfg.lo, cfg.hi).forEach(n => {
      const stem = lang === "ar" ? "أي مجموعة من " + dp(lang, k) + " عددها " + N(lang, n) + "؟" : "Which group of " + noun(lang, k, true) + " has " + n + "?";
      const wrong = [n + 1, Math.max(1, n - 1), n + 2].filter(x => x !== n).map(x => pic(k, x));
      out.push(C(stem, opt(pic(k, n), wrong), lang === "ar"
        ? "نعدّ في كل مجموعة: المجموعة التي فيها " + N(lang, n) + " هي الصحيحة."
        : "Count each group: the group with " + n + " is the right one.", 1));
    });
  });
  return out;
};

/* 3 — number and number word */
FAM.numWord = (lang, cfg) => {
  const out = [];
  range(cfg.lo, cfg.hi).forEach(n => {
    const others = shuf(range(cfg.lo, cfg.hi).filter(x => x !== n)).slice(0, 3).map(x => W(lang, x));
    out.push(C(lang === "ar" ? "كيف نقرأ العدد " + N(lang, n) + "؟" : "How do we read the number " + n + "?", opt(W(lang, n), others),
      lang === "ar" ? "العدد " + N(lang, n) + " نقرأه «" + W(lang, n) + "»." : n + " is written \"" + W(lang, n) + "\".", 1));
    out.push(C(lang === "ar" ? "ما العدد الذي نكتبه هكذا: «" + W(lang, n) + "»؟" : "Which number is \"" + W(lang, n) + "\"?",
      numopt(N(lang, n), cfg.lo, cfg.hi), lang === "ar" ? "«" + W(lang, n) + "» هو العدد " + N(lang, n) + "." : "\"" + W(lang, n) + "\" is " + n + ".", 1));
    const bad = cfg.lo + ((n - cfg.lo + 1) % (cfg.hi - cfg.lo + 1));
    out.push(T(lang === "ar" ? "صحيح أم خطأ: العدد " + N(lang, n) + " نقرأه «" + W(lang, n) + "»." : "True or false: the number " + n + " is read \"" + W(lang, n) + "\".",
      true, lang === "ar" ? "نعم، " + N(lang, n) + " هو «" + W(lang, n) + "»." : "Yes, " + n + " is \"" + W(lang, n) + "\".", 2));
    out.push(T(lang === "ar" ? "صحيح أم خطأ: العدد " + N(lang, n) + " نقرأه «" + W(lang, bad) + "»." : "True or false: the number " + n + " is read \"" + W(lang, bad) + "\".",
      false, lang === "ar" ? "لا، " + N(lang, n) + " هو «" + W(lang, n) + "» لا «" + W(lang, bad) + "»." : "No, " + n + " is \"" + W(lang, n) + "\", not \"" + W(lang, bad) + "\".", 2));
  });
  return out;
};

/* 4 — what comes before / after / between */
FAM.order = (lang, cfg) => {
  const out = [];
  range(cfg.lo, cfg.hi).forEach(n => {
    if (n < cfg.hi) out.push(C(lang === "ar" ? "ما العدد الذي يأتي بعد " + N(lang, n) + "؟" : "What number comes after " + n + "?",
      numopt(N(lang, n + 1), cfg.lo, cfg.hi + 1), lang === "ar" ? "نعدّ بالترتيب: بعد " + N(lang, n) + " يأتي " + N(lang, n + 1) + "." : "Counting in order, " + (n + 1) + " comes after " + n + ".", 1));
    if (n > cfg.lo) out.push(C(lang === "ar" ? "ما العدد الذي يأتي قبل " + N(lang, n) + "؟" : "What number comes before " + n + "?",
      numopt(N(lang, n - 1), Math.max(0, cfg.lo - 1), cfg.hi), lang === "ar" ? "قبل " + N(lang, n) + " يأتي " + N(lang, n - 1) + "." : (n - 1) + " comes before " + n + ".", 1));
    if (n > cfg.lo && n < cfg.hi) out.push(C(lang === "ar" ? "أكمل: " + N(lang, n - 1) + "، ؟، " + N(lang, n + 1) : "Fill in: " + (n - 1) + ", ?, " + (n + 1),
      numopt(N(lang, n), cfg.lo, cfg.hi), lang === "ar" ? "العدد الناقص بين " + N(lang, n - 1) + " و" + N(lang, n + 1) + " هو " + N(lang, n) + "." : "The number between " + (n - 1) + " and " + (n + 1) + " is " + n + ".", 2));
    if (n < cfg.hi) out.push(T(lang === "ar" ? "صحيح أم خطأ: بعد " + N(lang, n) + " يأتي " + N(lang, n + 1) + "." : "True or false: " + (n + 1) + " comes after " + n + ".",
      true, lang === "ar" ? "نعم، نعدّ: " + N(lang, n) + " ثم " + N(lang, n + 1) + "." : "Yes, we count " + n + " then " + (n + 1) + ".", 2));
    if (n > cfg.lo) out.push(T(lang === "ar" ? "صحيح أم خطأ: بعد " + N(lang, n) + " يأتي " + N(lang, n - 1) + "." : "True or false: " + (n - 1) + " comes after " + n + ".",
      false, lang === "ar" ? "لا، بعد " + N(lang, n) + " يأتي " + N(lang, n + 1) + "، و" + N(lang, n - 1) + " قبله." : "No, " + (n + 1) + " comes after " + n + ", and " + (n - 1) + " comes before it.", 2));
  });
  return out;
};

/* 5 — what makes the target number */
FAM.makeNum = (lang, cfg) => {
  const t = cfg.n, out = [];
  const pairs = [];
  for (let a = 1; a < t; a++) pairs.push([a, t - a]);
  pairs.forEach(([a, b]) => {
    out.push(C(lang === "ar" ? "أي عددين يكونان " + N(lang, t) + "؟ " + N(lang, a) + " و؟" : "Which two numbers make " + t + "? " + a + " and ?",
      numopt(N(lang, b), 0, t), lang === "ar" ? N(lang, a) + " و" + N(lang, b) + " يكونان " + N(lang, t) + "." : a + " and " + b + " make " + t + ".", 1));
    out.push(C(lang === "ar" ? "أكمل: " + N(lang, a) + " + ؟ = " + N(lang, t) : a + " + ? = " + t + ". What is the missing number?",
      numopt(N(lang, b), 0, t), lang === "ar" ? "لأن " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, t) + "." : "Because " + a + " + " + b + " = " + t + ".", 2));
    out.push(C(lang === "ar" ? "أكمل: " + N(lang, t) + " = " + N(lang, b) + " + ؟" : t + " = " + b + " + ?. What is the missing number?",
      numopt(N(lang, a), 0, t), lang === "ar" ? N(lang, b) + " و" + N(lang, a) + " يكونان " + N(lang, t) + "." : b + " and " + a + " make " + t + ".", 2));
  });
  pairs.forEach(([a, b]) => {
    const ok = rnd() > 0.5;
    const bb = ok ? b : ((b % t) + 1);
    out.push(T(lang === "ar" ? "صحيح أم خطأ: " + N(lang, a) + " و" + N(lang, bb) + " يكونان " + N(lang, t) + "." : "True or false: " + a + " and " + bb + " make " + t + ".",
      ok ? true : false, lang === "ar" ? N(lang, a) + " و" + N(lang, b) + " هما اللذان يكونان " + N(lang, t) + "." : a + " and " + b + " are the pair that makes " + t + ".", 3));
  });
  return out;
};

/* 6 — comparing numbers */
FAM.compare = (lang, cfg) => {
  const out = [];
  const ns = range(cfg.lo, cfg.hi);
  ns.forEach(a => ns.forEach(b => {
    if (a === b) return;
    const big = Math.max(a, b), small = Math.min(a, b);
    const below = range(cfg.lo, cfg.hi).filter(x => x < big).map(x => N(lang, x));
    const above = range(cfg.lo, cfg.hi).filter(x => x > small).map(x => N(lang, x));
    out.push(C(lang === "ar" ? "أي العددين أكبر: " + N(lang, a) + " أم " + N(lang, b) + "؟" : "Which number is bigger, " + a + " or " + b + "?",
      opt(N(lang, big), below),
      lang === "ar" ? "الأعداد تزداد كلما تحركنا إلى اليمين، و" + N(lang, big) + " أكبر من " + N(lang, small) + "." : "Numbers get bigger as you go right, and " + big + " is bigger than " + small + ".", 2));
    out.push(C(lang === "ar" ? "أي العددين أصغر: " + N(lang, a) + " أم " + N(lang, b) + "؟" : "Which number is smaller, " + a + " or " + b + "?",
      opt(N(lang, small), above),
      lang === "ar" ? N(lang, small) + " أصغر من " + N(lang, big) + "." : small + " is smaller than " + big + ".", 2));
  }));
  return out;
};

/* 7 — the number zero */
FAM.zero = (lang, cfg) => {
  const out = [];
  cfg.objs.slice(0, 8).forEach(k => {
    out.push(C(lang === "ar" ? "كم عدد " + noun(lang, k, true) + " في الصورة؟" : "How many " + noun(lang, k, true) + " are there?", numopt("0", 0, 5),
      lang === "ar" ? "لا يوجد شيء في الصورة، ونكتب صفرًا." : "There is nothing there, so we write 0.", 1));
  });
  out.push(C(lang === "ar" ? "ما العدد الذي يعني «لا شيء»؟" : "Which number means \"nothing is there\"?", opt(N(lang, 0), [N(lang, 1), N(lang, 2), N(lang, 10)]),
    lang === "ar" ? "الصفر يعني ألا يوجد شيء." : "Zero means nothing is there.", 1));
  out.push(C(lang === "ar" ? "أي مجموعة عددها صفر؟" : "Which group has zero?", opt(pic(cfg.objs[0], 0) + " ", [pic(cfg.objs[0], 1), pic(cfg.objs[0], 2), pic(cfg.objs[0], 3)]),
    lang === "ar" ? "المجموعة الفارغة عددها صفر." : "The empty group has zero.", 1));
  range(1, 9).forEach(n => {
    out.push(C(lang === "ar" ? "لديك " + nn(lang, n, cfg.objs[1]) + ". أكلت الكل. كم تبقى؟" : "You have " + n + " " + noun(lang, cfg.objs[1], true) + ". You eat them all. How many are left?",
      numopt(N(lang, 0), 0, 9), lang === "ar" ? "إذا أكلنا الكل لا يتبقى شيء، أي صفر." : "If you eat them all, nothing is left, so 0.", 2));
  });
  return out;
};

/* 8 — addition sentences */
FAM.add = (lang, cfg) => {
  const out = [];
  const sums = [];
  for (let a = cfg.lo; a <= cfg.hi; a++) for (let b = cfg.lo; b <= cfg.hi; b++) if (a + b <= (cfg.cap || 10)) sums.push([a, b]);
  shuf(sums).forEach(([a, b], i) => {
    const s = a + b;
    if (i % 4 === 0) {
      out.push(C(lang === "ar" ? "أي جملة جمع تمثل: " + pic(cfg.objs[0], a) + " و" + pic(cfg.objs[1], b) + "؟" : "Which addition sentence matches: " + pic(cfg.objs[0], a) + " and " + pic(cfg.objs[1], b) + "?",
        opt(N(lang, a) + " + " + N(lang, b) + " = " + N(lang, s), [N(lang, a) + " + " + N(lang, b) + " = " + N(lang, s + 1), N(lang, b) + " + " + N(lang, s) + " = " + N(lang, a), N(lang, s) + " - " + N(lang, a) + " = " + N(lang, b)]),
        lang === "ar" ? "نجمع " + N(lang, a) + " و" + N(lang, b) + " فيكون " + N(lang, s) + "." : "Put " + a + " and " + b + " together and you get " + s + ".", 2));
    } else {
      out.push(C(lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " = ؟" : a + " + " + b + " = ?", numopt(N(lang, s), 0, 10),
        lang === "ar" ? "نبدأ من " + N(lang, a) + " ونعدّ " + N(lang, b) + " خطوات، فنصل إلى " + N(lang, s) + "." : "Start at " + a + " and count on " + b + ": you land on " + s + ".", s <= 5 ? 1 : 2));
    }
  });
  return out;
};

/* 9 — addition word problems */
FAM.addStory = (lang, cfg) => {
  const out = [];
  const combos = [];
  for (let a = 1; a <= (cfg.cap || 8); a++) for (let b = 1; b <= (cfg.cap || 8); b++) if (a + b <= (cfg.cap2 || 10)) combos.push([a, b]);
  cfg.objs.forEach((k, ki) => {
    shuf(combos).slice(0, 6).forEach(([a, b], i) => {
      const s = a + b, k2 = cfg.objs[(ki + 1) % cfg.objs.length];
      const ar = [
        "توجد " + nn(lang, a, k) + " و" + nn(lang, b, k2) + ". كم العدد الإجمالي؟",
        "لديك " + nn(lang, a, k) + ". ثم جاء " + nn(lang, b, k) + ". كم صار العدد؟",
        "في السلة " + nn(lang, a, k) + "، ثم وضعنا فيها " + nn(lang, b, k) + ". كم صار في السلة؟"
      ][i % 3];
      const en = [
        "There are " + a + " " + noun(lang, k, true) + " and " + b + " " + noun(lang, k2, true) + ". How many in total?",
        "You have " + a + " " + noun(lang, k, true) + ". Then " + b + " more come. How many do you have now?",
        "There are " + a + " " + noun(lang, k, true) + " in the basket. Then " + b + " more go in. How many are in the basket now?"
      ][i % 3];
      out.push(C(lang === "ar" ? ar : en, numopt(N(lang, s), 0, 10),
        lang === "ar" ? "نستخدم الجمع: " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, s) + "." : "Use addition: " + a + " + " + b + " = " + s + ".", s <= 5 ? 2 : 3));
    });
  });
  return out;
};

/* 10 — adding zero */
FAM.addZero = (lang, cfg) => {
  const out = [];
  range(0, 10).forEach(n => {
    out.push(C(lang === "ar" ? N(lang, n) + " + ٠ = ؟" : n + " + 0 = ?", numopt(N(lang, n), 0, 10),
      lang === "ar" ? "إضافة الصفر لا تغيّر العدد، فيبقى " + N(lang, n) + "." : "Adding zero does not change the number, so it stays " + n + ".", 1));
    out.push(C(lang === "ar" ? "٠ + " + N(lang, n) + " = ؟" : "0 + " + n + " = ?", numopt(N(lang, n), 0, 10),
      lang === "ar" ? "الصفر زائد " + N(lang, n) + " يساوي " + N(lang, n) + "." : "Zero plus " + n + " is " + n + ".", 1));
  });
  cfg.objs.slice(0, 6).forEach((k, i) => {
    const n = 2 + i;
    out.push(C(lang === "ar" ? "في السلة " + nn(lang, n, k) + "، ولم نضع شيئًا آخر. كم صار في السلة؟" : "There are " + n + " " + noun(lang, k, true) + " in the basket, and you put nothing more in. How many are in the basket?",
      numopt(N(lang, n), 0, 10), lang === "ar" ? N(lang, n) + " + ٠ = " + N(lang, n) + "." : n + " + 0 = " + n + ".", 2));
  });
  return out;
};

/* 11 — which story matches an addition sentence */
FAM.storyAdd = (lang, cfg) => {
  const out = [];
  const combos = [];
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b <= 10) combos.push([a, b]);
  cfg.objs.forEach(k => {
    shuf(combos).slice(0, 5).forEach(([a, b]) => {
      const s = a + b, k2 = cfg.objs[(cfg.objs.indexOf(k) + 2) % cfg.objs.length];
      const right = lang === "ar" ? "توجد " + nn(lang, a, k) + " و" + nn(lang, b, k2) + ". كم العدد الإجمالي؟" : "There are " + a + " " + noun(lang, k, true) + " and " + b + " " + noun(lang, k2, true) + ". How many in total?";
      const w1 = lang === "ar" ? "توجد " + nn(lang, a + 1, k) + " و" + nn(lang, b, k2) + ". كم العدد الإجمالي؟" : "There are " + (a + 1) + " " + noun(lang, k, true) + " and " + b + " " + noun(lang, k2, true) + ". How many in total?";
      const w2 = lang === "ar" ? "توجد " + nn(lang, s, k) + "، أخذنا " + nn(lang, b, k) + ". كم تبقى؟" : "There are " + s + " " + noun(lang, k, true) + ". You eat " + b + ". How many are left?";
      out.push(C(lang === "ar" ? "أي قصة تناسب هذه الجملة: " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, s) + "؟" : "Which story matches " + a + " + " + b + " = " + s + "?",
        opt(right, [w1, w2, lang === "ar" ? "توجد " + nn(lang, s, k) + " و" + nn(lang, b, k2) + ". كم العدد الإجمالي؟" : "There are " + s + " " + noun(lang, k, true) + " and " + b + " " + noun(lang, k2, true) + ". How many in total?"]),
        lang === "ar" ? "القصة التي فيها " + N(lang, a) + " و" + N(lang, b) + " معًا هي التي تناسب الجمع." : "The story with " + a + " and " + b + " together is the one that matches the addition.", 3));
    });
  });
  return out;
};

/* 12 — subtraction sentences */
FAM.sub = (lang, cfg) => {
  const out = [];
  const combos = [];
  for (let a = 2; a <= (cfg.cap || 10); a++) for (let b = 1; b < a; b++) combos.push([a, b]);
  shuf(combos).forEach(([a, b], i) => {
    const s = a - b;
    if (i % 4 === 0) {
      out.push(C(lang === "ar" ? "أي جملة طرح تمثل: " + pic(cfg.objs[0], a) + " ثم نأخذ " + pic(cfg.objs[0], b) + "؟" : "Which subtraction sentence matches: " + pic(cfg.objs[0], a) + " then " + pic(cfg.objs[0], b) + " are taken away?",
        opt(N(lang, a) + " - " + N(lang, b) + " = " + N(lang, s), [N(lang, a) + " - " + N(lang, b) + " = " + N(lang, s + 1), N(lang, a) + " + " + N(lang, b) + " = " + N(lang, a + b), N(lang, b) + " - " + N(lang, a) + " = " + N(lang, s)]),
        lang === "ar" ? "نأخذ " + N(lang, b) + " من " + N(lang, a) + " فيبقى " + N(lang, s) + "." : "Take " + b + " away from " + a + " and " + s + " are left.", 2));
    } else {
      out.push(C(lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " = ؟" : a + " - " + b + " = ?", numopt(N(lang, s), 0, 10),
        lang === "ar" ? "من " + N(lang, a) + " نأخذ " + N(lang, b) + " فيبقى " + N(lang, s) + "." : "From " + a + ", take away " + b + ": " + s + " are left.", 2));
    }
  });
  return out;
};

/* 13 — subtraction word problems */
FAM.subStory = (lang, cfg) => {
  const out = [];
  const combos = [];
  for (let a = 2; a <= (cfg.cap || 10); a++) for (let b = 1; b < a; b++) combos.push([a, b]);
  cfg.objs.forEach((k, ki) => {
    shuf(combos).slice(0, 6).forEach(([a, b], i) => {
      const s = a - b;
      const ar = [
        "معك " + nn(lang, a, k) + ". أعطيت منها " + N(lang, b) + ". كم تبقى معك؟",
        "يوجد " + nn(lang, a, k) + ". أخذنا منها " + N(lang, b) + ". كم تبقى؟",
        "لديك " + nn(lang, a, k) + ". استعملت منها " + N(lang, b) + ". كم تبقى لديك؟"
      ][i % 3];
      const en = [
        "You have " + a + " " + noun(lang, k, true) + ". You give " + b + " away. How many do you have left?",
        "There are " + a + " " + noun(lang, k, true) + ". " + b + " are taken away. How many are left?",
        "You have " + a + " " + noun(lang, k, true) + ". You use " + b + " of them. How many are left?"
      ][i % 3];
      out.push(C(lang === "ar" ? ar : en, numopt(N(lang, s), 0, 10),
        lang === "ar" ? "نستخدم الطرح: " + N(lang, a) + " - " + N(lang, b) + " = " + N(lang, s) + "." : "Use subtraction: " + a + " - " + b + " = " + s + ".", 2));
    });
  });
  return out;
};

/* 14 — subtracting zero, and a number from itself */
FAM.subZero = (lang, cfg) => {
  const out = [];
  range(0, 10).forEach(n => {
    out.push(C(lang === "ar" ? N(lang, n) + " - ٠ = ؟" : n + " - 0 = ?", numopt(N(lang, n), 0, 10),
      lang === "ar" ? "طرح الصفر لا يغيّر العدد، فيبقى " + N(lang, n) + "." : "Subtracting zero does not change the number, so it stays " + n + ".", 1));
    if (n > 0) out.push(C(lang === "ar" ? N(lang, n) + " - " + N(lang, n) + " = ؟" : n + " - " + n + " = ?", numopt("0", 0, 10),
      lang === "ar" ? "إذا طرحنا العدد من نفسه يكون الناتج صفرًا." : "A number minus itself is 0.", 2));
  });
  cfg.objs.slice(0, 6).forEach((k, i) => {
    const n = 2 + i;
    out.push(C(lang === "ar" ? "في السلة " + nn(lang, n, k) + "، ولم نأخذ شيئًا. كم تبقى؟" : "There are " + n + " " + noun(lang, k, true) + " in the basket, and you take none. How many are left?",
      numopt(N(lang, n), 0, 10), lang === "ar" ? N(lang, n) + " - ٠ = " + N(lang, n) + "." : n + " - 0 = " + n + ".", 2));
    out.push(C(lang === "ar" ? "كان معك " + nn(lang, n, k) + " وأعطيت الكل. كم تبقى؟" : "You had " + n + " " + noun(lang, k, true) + " and gave them all away. How many are left?",
      numopt("0", 0, 10), lang === "ar" ? N(lang, n) + " - " + N(lang, n) + " = ٠." : n + " - " + n + " = 0.", 3));
  });
  return out;
};

/* 15 — the difference between two numbers */
FAM.difference = (lang, cfg) => {
  const out = [];
  range(1, 10).forEach(a => range(1, 10).forEach(b => {
    if (a === b || a < b) return;
    out.push(C(lang === "ar" ? "ما الفرق بين " + N(lang, a) + " و" + N(lang, b) + "؟" : "What is the difference between " + a + " and " + b + "?",
      numopt(N(lang, a - b), 0, 10), lang === "ar" ? "نطرح الأصغر من الأكبر: " + N(lang, a) + " - " + N(lang, b) + " = " + N(lang, a - b) + "." : "Subtract the smaller from the bigger: " + a + " - " + b + " = " + (a - b) + ".", 2));
  }));
  const ks = cfg.objs;
  for (let i = 0; i + 1 < ks.length; i += 2) {
    const a = 3 + (i % 5), b = 1 + (i % 3);
    if (a === b) continue;
    const big = Math.max(a, b), small = Math.min(a, b);
    out.push(C(lang === "ar" ? "عدد " + dp(lang, ks[i]) + " هو " + N(lang, a) + "، وعدد " + dp(lang, ks[i + 1]) + " هو " + N(lang, b) + ". ما الفرق بين العددين؟"
      : "There are " + a + " " + noun(lang, ks[i], true) + " and " + b + " " + noun(lang, ks[i + 1], true) + ". What is the difference between the two numbers?",
      numopt(N(lang, big - small), 0, 10), lang === "ar" ? N(lang, big) + " - " + N(lang, small) + " = " + N(lang, big - small) + "." : big + " - " + small + " = " + (big - small) + ".", 3));
  }
  return out;
};

/* 16 — which story matches a subtraction sentence */
FAM.storySub = (lang, cfg) => {
  const out = [];
  const combos = [];
  for (let a = 2; a <= 9; a++) for (let b = 1; b < a; b++) combos.push([a, b]);
  cfg.objs.forEach(k => {
    shuf(combos).slice(0, 5).forEach(([a, b]) => {
      const s = a - b, k2 = cfg.objs[(cfg.objs.indexOf(k) + 2) % cfg.objs.length];
      const right = lang === "ar" ? "معك " + nn(lang, a, k) + ". أعطيت " + N(lang, b) + ". كم تبقى؟" : "You have " + a + " " + noun(lang, k, true) + ". You give " + b + " away. How many are left?";
      const w1 = lang === "ar" ? "معك " + nn(lang, a, k) + ". ثم جاء " + N(lang, b) + ". كم صار العدد؟" : "You have " + a + " " + noun(lang, k, true) + ". Then " + b + " more come. How many now?";
      const w2 = lang === "ar" ? "معك " + nn(lang, s, k) + ". أعطيت " + N(lang, b) + ". كم تبقى؟" : "You have " + s + " " + noun(lang, k, true) + ". You give " + b + " away. How many are left?";
      out.push(C(lang === "ar" ? "أي قصة تناسب هذه الجملة: " + N(lang, a) + " - " + N(lang, b) + " = " + N(lang, s) + "؟" : "Which story matches " + a + " - " + b + " = " + s + "?",
        opt(right, [w1, w2, lang === "ar" ? "لديك " + nn(lang, a, k2) + "، وأعطيت " + N(lang, b) + ". كم تبقى؟" : "You have " + a + " " + noun(lang, k2, true) + ", and you give " + b + " away. How many are left?"]),
        lang === "ar" ? "القصة التي نأخذ فيها " + N(lang, b) + " من " + N(lang, a) + " هي التي تناسب الطرح." : "The story that takes " + b + " away from " + a + " matches the subtraction.", 3));
    });
  });
  return out;
};

/* ---------- chapter 5: comparing lengths ---------- */
const THINGS = [
  { ar: ["القلم الأحمر", "القلم الأخضر"], en: ["the red pencil", "the green pencil"] },
  { ar: ["الشريط الأحمر", "الشريط الأخضر"], en: ["the red ribbon", "the green ribbon"] },
  { ar: ["فرشاة الأسنان الزرقاء", "فرشاة الأسنان الخضراء"], en: ["the blue toothbrush", "the green toothbrush"] },
  { ar: ["المظلة الحمراء", "المظلة الصفراء"], en: ["the red umbrella", "the yellow umbrella"] },
  { ar: ["قلم الرصاص", "قلم ألوان الشمع"], en: ["the pencil", "the crayon"] },
  { ar: ["المسطرة", "المقص"], en: ["the ruler", "the scissors"] },
  { ar: ["القطار الأصفر", "القطار الأخضر"], en: ["the yellow train", "the green train"] },
  { ar: ["الحبل الأزرق", "الحبل الأحمر"], en: ["the blue rope", "the red rope"] },
  { ar: ["الطاولة", "الكرسي"], en: ["the desk", "the chair"] },
  { ar: ["الملعقة", "الشوكة"], en: ["the spoon", "the fork"] }
];
FAM.longer = (lang, cfg) => {
  const out = [];
  THINGS.forEach((t, i) => {
    const a = 3 + (i % 6), b = a + 1 + (i % 3);
    const A1 = lang === "ar" ? t.ar[0] : t.en[0], B1 = lang === "ar" ? t.ar[1] : t.en[1];
    out.push(C(lang === "ar" ? "نضع " + A1 + " و" + B1 + " بمحاذاة أحد الطرفين. " + A1 + " أطول من " + B1 + ". أيهما أقصر؟"
      : "Line up one end of " + A1 + " and " + B1 + ". " + cap(A1) + " is longer than " + B1 + ". Which one is shorter?",
      opt(B1, [A1, lang === "ar" ? "كلاهما" : "both", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
      lang === "ar" ? "بما أن " + A1 + " أطول، فإن " + B1 + " أقصر." : "Since " + A1 + " is longer, " + B1 + " is shorter.", 1));
    out.push(C(lang === "ar" ? "طول " + A1 + " يساوي " + N(lang, a) + " مكعبات، وطول " + B1 + " يساوي " + N(lang, b) + " مكعبات. أيهما أطول؟"
      : cap(A1) + " is " + a + " blocks long and " + B1 + " is " + b + " blocks long. Which one is longer?",
      opt(B1, [A1, lang === "ar" ? "كلاهما" : "both", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
      lang === "ar" ? "نقارن العددين: " + N(lang, b) + " أكبر من " + N(lang, a) + "، و" + B1 + " أطول." : "Compare the numbers: " + b + " is more than " + a + ", so " + B1 + " is longer.", 2));
    out.push(C(lang === "ar" ? "طول " + A1 + " يساوي " + N(lang, a) + " مكعبات، وطول " + B1 + " يساوي " + N(lang, a) + " مكعبات. ماذا نلاحظ؟"
      : cap(A1) + " is " + a + " blocks long and " + B1 + " is " + a + " blocks long. What do we notice?",
      opt(lang === "ar" ? "الطولان متساويان" : "they are the same length", [lang === "ar" ? A1 + " أطول" : A1 + " is longer", lang === "ar" ? B1 + " أطول" : B1 + " is longer", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
      lang === "ar" ? "العددان متساويان، فالطولان متساويان." : "The numbers are equal, so the lengths are equal.", 2));
  });
  return out;
};
FAM.measure = (lang, cfg) => {
  const out = [];
  THINGS.forEach((t, i) => {
    const a = 4 + (i % 5), b = a + 1 + (i % 2);
    const A1 = lang === "ar" ? t.ar[0] : t.en[0], B1 = lang === "ar" ? t.ar[1] : t.en[1];
    out.push(C(lang === "ar" ? "لا يمكننا وضع " + A1 + " و" + B1 + " بمحاذاة أحد الطرفين. كيف نقارن بينهما؟"
      : "We cannot line up the ends of " + A1 + " and " + B1 + ". How can we compare them?",
      opt(lang === "ar" ? "نقيس كليهما بشيء واحد، مثل المكعبات" : "measure both with the same thing, such as blocks",
        [lang === "ar" ? "نقيس كل واحد بشيء مختلف" : "measure each with a different thing", lang === "ar" ? "ننظر إليهما فقط" : "just look at them", lang === "ar" ? "لا يمكن المقارنة أبدًا" : "we can never compare them"]),
      lang === "ar" ? "نقيس الطولين بالوحدة نفسها ثم نقارن العددين." : "Measure both lengths with the same unit, then compare the numbers.", 2));
    out.push(C(lang === "ar" ? "طول " + A1 + " يساوي " + N(lang, a) + " مكعبات، وطول " + B1 + " يساوي " + N(lang, b) + " مكعبات. كم مكعبًا يزيد طول " + B1 + "؟"
      : "We measured " + A1 + " as " + a + " blocks and " + B1 + " as " + b + " blocks. How many blocks longer is " + B1 + "?",
      numopt(N(lang, b - a), 0, 9), lang === "ar" ? N(lang, b) + " - " + N(lang, a) + " = " + N(lang, b - a) + "." : b + " - " + a + " = " + (b - a) + ".", 3));
    out.push(C(lang === "ar" ? "قِسنا طول " + A1 + " فكان " + N(lang, a) + " مكعبات. أي عدد يخبرنا بطول " + A1 + "؟" : "We measured " + A1 + " with blocks. It is " + a + " blocks long. Which number tells its length?",
      numopt(N(lang, a), 0, 10), lang === "ar" ? "العدد " + N(lang, a) + " هو عدد المكعبات التي تقيس " + A1 + "." : "The number " + a + " is how many blocks long " + A1 + " is.", 1));
  });
  return out;
};
FAM.blocks = (lang, cfg) => {
  const out = [];
  THINGS.forEach((t, i) => {
    const a = 2 + (i % 6), b = 2 + ((i + 3) % 6);
    const A1 = lang === "ar" ? t.ar[0] : t.en[0], B1 = lang === "ar" ? t.ar[1] : t.en[1];
    if (a === b) {
      out.push(C(lang === "ar" ? "طول " + A1 + " " + N(lang, a) + " مكعبات، وطول " + B1 + " " + N(lang, a) + " مكعبات. أيهما أطول؟" : cap(A1) + " is " + a + " blocks long and " + B1 + " is " + a + " blocks long. Which one is longer?",
        opt(lang === "ar" ? "الطولان متساويان" : "they are the same length", [A1, B1, lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
        lang === "ar" ? "العددان متساويان، فلا أحد أطول من الآخر." : "The numbers are the same, so neither is longer.", 2));
    } else {
      const big = a > b ? A1 : B1, bn = Math.max(a, b), sm = Math.min(a, b);
      out.push(C(lang === "ar" ? "طول " + A1 + " " + N(lang, a) + " مكعبات، وطول " + B1 + " " + N(lang, b) + " مكعبات. أيهما أطول؟" : cap(A1) + " is " + a + " blocks long and " + B1 + " is " + b + " blocks long. Which one is longer?",
        opt(big, [big === A1 ? B1 : A1, lang === "ar" ? "كلاهما" : "both", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
        lang === "ar" ? N(lang, bn) + " أكبر من " + N(lang, sm) + "، و" + big + " أطول." : bn + " is more than " + sm + ", so " + big + " is longer.", 2));
      out.push(C(lang === "ar" ? "طول " + A1 + " " + N(lang, a) + " مكعبات، وطول " + B1 + " " + N(lang, b) + " مكعبات. كم مكعبًا يزيد الأطول؟" : cap(A1) + " is " + a + " blocks long and " + B1 + " is " + b + " blocks long. How many blocks longer is the longer one?",
        numopt(N(lang, bn - sm), 0, 9), lang === "ar" ? N(lang, bn) + " - " + N(lang, sm) + " = " + N(lang, bn - sm) + "." : bn + " - " + sm + " = " + (bn - sm) + ".", 3));
    }
  });
  return out;
};


/* more length practice: three things, and the shortest one */
FAM.lengthExtra = (lang, cfg) => {
  const out = [];
  THINGS.forEach((t, i) => {
    const A1 = lang === "ar" ? t.ar[0] : t.en[0], B1 = lang === "ar" ? t.ar[1] : t.en[1];
    const a = 2 + (i % 7), b = a + 2 + (i % 3);
    out.push(C(lang === "ar" ? "طول " + A1 + " يساوي " + N(lang, a) + " مكعبات، وطول " + B1 + " يساوي " + N(lang, b) + " مكعبات. أيهما أقصر؟" : A1 + " is " + a + " blocks long and " + B1 + " is " + b + " blocks long. Which one is shorter?",
      opt(A1, [B1, lang === "ar" ? "كلاهما" : "both", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
      lang === "ar" ? N(lang, a) + " أصغر من " + N(lang, b) + "، و" + A1 + " أقصر." : a + " is less than " + b + ", so " + A1 + " is shorter.", 2));
    const c = Math.max(a, b) + 3;
    out.push(C(lang === "ar" ? "قِسنا ثلاثة أشياء: طول " + A1 + " " + N(lang, a) + " مكعبات، وطول " + B1 + " " + N(lang, b) + " مكعبات، وطول القلم " + N(lang, c) + " مكعبات. أيها أطول؟"
      : "We measured three things: " + A1 + " is " + a + " blocks, " + B1 + " is " + b + " blocks, and the pencil is " + c + " blocks. Which one is the longest?",
      opt(lang === "ar" ? "القلم" : "the pencil", [A1, B1, lang === "ar" ? "كلهم متساوون" : "they are all equal"]),
      lang === "ar" ? "أكبر عدد هو " + N(lang, c) + "، فالقلم أطول." : "The biggest number is " + c + ", so the pencil is the longest.", 3));
    out.push(C(lang === "ar" ? "وضعنا " + A1 + " و" + B1 + " بمحاذاة أحد الطرفين، فامتد " + B1 + " أبعد. أي شيء أقصر؟" : "We lined up one end of " + A1 + " and " + B1 + ", and " + B1 + " reached further. Which one is shorter?",
      opt(A1, [B1, lang === "ar" ? "كلاهما" : "both", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
      lang === "ar" ? "الذي يمتد أقل هو الأقصر، أي " + A1 + "." : "The one that reaches less is shorter: " + A1 + ".", 2));
  });
  return out;
};

/* ---------- chapter 6: representing data ---------- */
const SHAPES = [{ ar: "الدوائر", en: "circles" }, { ar: "المثلثات", en: "triangles" }, { ar: "المربعات", en: "squares" }, { ar: "النجوم", en: "stars" }];
const GROUPS = [{ ar: "التفاح", en: "apples" }, { ar: "البرتقال", en: "oranges" }, { ar: "العنب", en: "grapes" }, { ar: "الفراولة", en: "strawberries" }];
FAM.dataCount = (lang, cfg) => {
  const out = [];
  const rows = (set) => set.map((s, i) => (lang === "ar" ? s.ar : s.en) + " " + N(lang, cfg.tab[i])).join(lang === "ar" ? "، " : ", ");
  cfg.tab = cfg.tab || [5, 3, 4, 2];
  const tab = cfg.tab;
  SHAPES.forEach((s, i) => {
    out.push(C(lang === "ar" ? "عدّدنا الأشكال ورتّبناها في جدول: " + rows(SHAPES) + ". كم عدد " + s.ar + "؟"
      : "We counted the shapes and put them in a table: " + rows(SHAPES) + ". How many " + s.en + " are there?",
      numopt(N(lang, tab[i]), 0, 10), lang === "ar" ? "نقرأ العدد المقابل لـ" + s.ar + " في الجدول: " + N(lang, tab[i]) + "." : "Read the number next to " + s.en + " in the table: " + tab[i] + ".", 1));
  });
  const shuffled = shuf([5, 4, 3, 2, 6, 7, 8, 1]);
  SHAPES.forEach((s, i) => {
    const v = shuffled[i];
    out.push(C(lang === "ar" ? "في جدول التمثيل بالصور، " + s.ar + " عددها " + N(lang, v) + ". كم مرة نلوّن لنمثل " + s.ar + "؟" : "In a picture graph, there are " + v + " " + s.en + ". How many squares do we colour for them?",
      numopt(N(lang, v), 0, 10), lang === "ar" ? "نلوّن مربعًا واحدًا لكل شكل، أي " + N(lang, v) + " مربعات." : "We colour one square for each one: " + v + " squares.", 2));
  });
  [3, 4, 5, 6].forEach((v, i) => {
    out.push(C(lang === "ar" ? "نلوّن من الأسفل إلى الأعلى. إذا لوّنا " + N(lang, v) + " مربعات، فكم شكلًا عددناه؟" : "We colour from the bottom up. If we coloured " + v + " squares, how many items did we count?",
      numopt(N(lang, v), 0, 10), lang === "ar" ? "كل مربع يمثل شكلًا واحدًا، فالعدد " + N(lang, v) + "." : "Each square stands for one item, so the number is " + v + ".", 1));
  });
  return out;
};
FAM.dataMost = (lang, cfg) => {
  const out = [];
  const sets = [
    [5, 3, 4, 2], [6, 2, 6, 1], [3, 7, 4, 7], [8, 5, 2, 3], [4, 4, 6, 2], [2, 6, 5, 1], [7, 3, 7, 5], [1, 4, 3, 6], [5, 5, 2, 8], [3, 2, 4, 4]
  ];
  sets.forEach(tab => {
    const rows = SHAPES.map((s, i) => (lang === "ar" ? s.ar : s.en) + " " + N(lang, tab[i])).join(lang === "ar" ? "، " : ", ");
    const mx = Math.max(...tab), mn = Math.min(...tab);
    const most = SHAPES.filter((s, i) => tab[i] === mx).map(s => lang === "ar" ? s.ar : s.en);
    const least = SHAPES.filter((s, i) => tab[i] === mn).map(s => lang === "ar" ? s.ar : s.en);
    const same = [];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (tab[i] === tab[j]) same.push([SHAPES[i], SHAPES[j]]);
    out.push(C(lang === "ar" ? "الجدول: " + rows + ". أي الأشكال أكثر عددًا؟" : "The table: " + rows + ". Which shape has the most?",
      opt(most[0], SHAPES.map(s => lang === "ar" ? s.ar : s.en).filter(x => x !== most[0])),
      lang === "ar" ? "أكثر عدد في الجدول هو " + N(lang, mx) + "، وهو عدد " + most[0] + "." : "The largest number is " + mx + ", and it belongs to " + most[0] + ".", 2));
    out.push(C(lang === "ar" ? "الجدول: " + rows + ". أي الأشكال أقل عددًا؟" : "The table: " + rows + ". Which shape has the least?",
      opt(least[0], SHAPES.map(s => lang === "ar" ? s.ar : s.en).filter(x => x !== least[0])),
      lang === "ar" ? "أقل عدد في الجدول هو " + N(lang, mn) + "، وهو عدد " + least[0] + "." : "The smallest number is " + mn + ", and it belongs to " + least[0] + ".", 2));
    if (same.length) {
      const [s1, s2] = same[0];
      const n1 = lang === "ar" ? s1.ar : s1.en, n2 = lang === "ar" ? s2.ar : s2.en;
      out.push(C(lang === "ar" ? "الجدول: " + rows + ". أي شكلين لهما العدد نفسه؟" : "The table: " + rows + ". Which two shapes have the same number?",
        opt(n1 + (lang === "ar" ? " و" : " and ") + n2, [n1 + (lang === "ar" ? " و" : " and ") + (lang === "ar" ? SHAPES[2].ar : SHAPES[2].en), n2 + (lang === "ar" ? " و" : " and ") + (lang === "ar" ? SHAPES[3].ar : SHAPES[3].en), n1 + (lang === "ar" ? " و" : " and ") + (lang === "ar" ? SHAPES[3].ar : SHAPES[3].en)]),
        lang === "ar" ? n1 + " و" + n2 + " لهما العدد نفسه: " + N(lang, tab[SHAPES.indexOf(s1)]) + "." : n1 + " and " + n2 + " both have " + tab[SHAPES.indexOf(s1)] + ".", 3));
    }
  });
  return out;
};
FAM.dataCompare = (lang, cfg) => {
  const out = [];
  const pairs = [[6, 3], [7, 2], [5, 4], [8, 3], [9, 4], [6, 6], [7, 5], [10, 4], [5, 2], [8, 6]];
  GROUPS.forEach((g, gi) => {
    pairs.forEach(([a, b], i) => {
      const g1 = lang === "ar" ? g.ar : g.en;
      const g2 = lang === "ar" ? GROUPS[(gi + 1) % 4].ar : GROUPS[(gi + 1) % 4].en;
      const diff = Math.abs(a - b);
      out.push(C(lang === "ar" ? "مجموعة ١ لديها " + N(lang, a) + " من " + g1 + "، ومجموعة ٢ لديها " + N(lang, b) + " من " + g1 + ". أي المجموعتين أكثر؟"
        : "Group 1 has " + a + " " + g1 + " and Group 2 has " + b + " " + g1 + ". Which group has more?",
        opt(a === b ? (lang === "ar" ? "المجموعتان متساويتان" : "they are equal") : (a > b ? (lang === "ar" ? "مجموعة ١" : "Group 1") : (lang === "ar" ? "مجموعة ٢" : "Group 2")),
          [lang === "ar" ? "مجموعة ١" : "Group 1", lang === "ar" ? "مجموعة ٢" : "Group 2", lang === "ar" ? "المجموعتان متساويتان" : "they are equal"]),
        a === b ? (lang === "ar" ? "العددان متساويان." : "The two numbers are equal.") : (lang === "ar" ? N(lang, Math.max(a, b)) + " أكبر من " + N(lang, Math.min(a, b)) + "." : Math.max(a, b) + " is more than " + Math.min(a, b) + "."), 2));
      out.push(C(lang === "ar" ? "مجموعة ١ لديها " + N(lang, a) + " من " + g1 + "، ومجموعة ٢ لديها " + N(lang, b) + " من " + g2 + ". كم يزيد عدد مجموعة ١ على مجموعة ٢؟"
        : "Group 1 has " + a + " " + g1 + " and Group 2 has " + b + " " + g2 + ". How many more does Group 1 have than Group 2?",
        numopt(N(lang, a - b >= 0 ? a - b : 0), 0, 10), lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " = " + N(lang, Math.abs(a - b)) + "، فالفرق " + N(lang, Math.abs(a - b)) + "." : a + " - " + b + " = " + Math.abs(a - b) + ", so the difference is " + Math.abs(a - b) + ".", 3));
    });
  });
  return out;
};

/* ---------- chapter 7: numbers greater than 10 ---------- */
FAM.teens = (lang, cfg) => {
  const out = [];
  range(11, 20).forEach(n => {
    out.push(C(lang === "ar" ? "عشرة و" + N(lang, n - 10) + " يكونان أي عدد؟" : "Ten and " + (n - 10) + " make which number?",
      numopt(N(lang, n), 10, 20), lang === "ar" ? "١٠ + " + N(lang, n - 10) + " = " + N(lang, n) + "، وهو " + W(lang, n) + "." : "10 + " + (n - 10) + " = " + n + ", which is " + W(lang, n) + ".", 2));
    out.push(C(lang === "ar" ? "كيف نقرأ العدد " + N(lang, n) + "؟" : "How do we read the number " + n + "?",
      opt(W(lang, n), shuf(range(11, 20).filter(x => x !== n)).slice(0, 3).map(x => W(lang, x))),
      lang === "ar" ? N(lang, n) + " هو " + W(lang, n) + "." : n + " is \"" + W(lang, n) + "\".", 1));
    out.push(C(lang === "ar" ? "ما العدد الذي نكتبه هكذا: «" + W(lang, n) + "»؟" : "Which number is \"" + W(lang, n) + "\"?",
      numopt(N(lang, n), 10, 20), lang === "ar" ? "«" + W(lang, n) + "» هو " + N(lang, n) + "." : "\"" + W(lang, n) + "\" is " + n + ".", 2));
  });
  return out;
};
FAM.tenAnd = (lang, cfg) => {
  const out = [];
  range(11, 20).forEach(n => {
    out.push(C(lang === "ar" ? N(lang, n) + " يساوي ١٠ و؟" : n + " is 10 and ?", numopt(N(lang, n - 10), 0, 10),
      lang === "ar" ? "نفصل " + N(lang, n) + " إلى عشرة و" + N(lang, n - 10) + "." : n + " splits into 10 and " + (n - 10) + ".", 2));
    out.push(C(lang === "ar" ? "أكمل: ١٠ و" + N(lang, n - 10) + " = ؟" : "10 and " + (n - 10) + " make ?", numopt(N(lang, n), 10, 20),
      lang === "ar" ? "١٠ + " + N(lang, n - 10) + " = " + N(lang, n) + "." : "10 + " + (n - 10) + " = " + n + ".", 1));
    out.push(T(lang === "ar" ? "صحيح أم خطأ: " + N(lang, n) + " هو ١٠ و" + N(lang, n - 10) + "." : "True or false: " + n + " is 10 and " + (n - 10) + ".",
      true, lang === "ar" ? N(lang, n) + " = ١٠ + " + N(lang, n - 10) + "." : n + " = 10 + " + (n - 10) + ".", 2));
  });
  return out;
};
FAM.numline = (lang, cfg) => {
  const out = [];
  [[11, 4], [12, 7], [10, 2], [15, 3], [13, 5], [16, 2], [14, 6], [11, 8], [17, 2], [12, 3]].forEach(([a, b]) => {
    const r = a + b;
    if (r <= 20) out.push(C(lang === "ar" ? "على خط الأعداد: ما العدد الذي يزيد " + N(lang, b) + " عن " + N(lang, a) + "؟" : "On the number line: what number is " + b + " more than " + a + "?",
      numopt(N(lang, r), 0, 20), lang === "ar" ? "نتحرك " + N(lang, b) + " خطوات إلى اليمين من " + N(lang, a) + "، فنصل إلى " + N(lang, r) + "." : "Move " + b + " steps to the right from " + a + ": you reach " + r + ".", 3));
  });
  [[18, 7], [15, 3], [20, 8], [17, 4], [19, 5], [16, 2], [14, 3], [13, 2], [12, 1], [20, 10]].forEach(([a, b]) => {
    const r = a - b;
    if (r >= 0) out.push(C(lang === "ar" ? "على خط الأعداد: ما العدد الذي يقل " + N(lang, b) + " عن " + N(lang, a) + "؟" : "On the number line: what number is " + b + " less than " + a + "?",
      numopt(N(lang, r), 0, 20), lang === "ar" ? "نتحرك " + N(lang, b) + " خطوات إلى اليسار من " + N(lang, a) + "، فنصل إلى " + N(lang, r) + "." : "Move " + b + " steps to the left from " + a + ": you reach " + r + ".", 3));
  });
  [[7, 9], [12, 14], [16, 18], [9, 11], [14, 16], [18, 20], [11, 13], [4, 6], [15, 17], [2, 4]].forEach(([a, b]) => {
    out.push(C(lang === "ar" ? "ما العدد الناقص بين " + N(lang, a) + " و" + N(lang, b) + " على خط الأعداد؟" : "Which number is missing between " + a + " and " + b + " on the number line?",
      numopt(N(lang, a + 1), 0, 20), lang === "ar" ? "بين " + N(lang, a) + " و" + N(lang, b) + " يأتي " + N(lang, a + 1) + "." : a + 1 + " comes between " + a + " and " + b + ".", 2));
  });
  return out;
};
FAM.addSub10 = (lang, cfg) => {
  const out = [];
  range(1, 9).forEach(k => {
    out.push(C(lang === "ar" ? "١٠ + " + N(lang, k) + " = ؟" : "10 + " + k + " = ?", numopt(N(lang, 10 + k), 10, 20),
      lang === "ar" ? "١٠ و" + N(lang, k) + " يكونان " + N(lang, 10 + k) + "." : "10 and " + k + " make " + (10 + k) + ".", 1));
    out.push(C(lang === "ar" ? N(lang, 10 + k) + " - " + N(lang, k) + " = ؟" : (10 + k) + " - " + k + " = ?", numopt(N(lang, 10), 0, 20),
      lang === "ar" ? "نطرح " + N(lang, k) + " من " + N(lang, 10 + k) + " فيبقى ١٠." : "Take " + k + " from " + (10 + k) + " and 10 is left.", 2));
    out.push(C(lang === "ar" ? "ما حاصل ١٠ زائد " + N(lang, k) + "؟" : "What is 10 plus " + k + "?", numopt(N(lang, 10 + k), 10, 20),
      lang === "ar" ? "١٠ + " + N(lang, k) + " = " + N(lang, 10 + k) + "." : "10 + " + k + " = " + (10 + k) + ".", 2));
    out.push(C(lang === "ar" ? "ما حاصل " + N(lang, 10 + k) + " ناقص " + N(lang, k) + "؟" : "What is " + (10 + k) + " minus " + k + "?", numopt(N(lang, 10), 0, 20),
      lang === "ar" ? N(lang, 10 + k) + " - " + N(lang, k) + " = ١٠." : (10 + k) + " - " + k + " = 10.", 2));
  });
  return out;
};
FAM.addSubTeen = (lang, cfg) => {
  const out = [];
  const adds = [[12, 2], [15, 4], [14, 3], [16, 2], [18, 1], [13, 6], [15, 3], [11, 3], [12, 5], [14, 4], [17, 2], [13, 4]];
  adds.forEach(([a, b]) => {
    const s = a + b;
    if (s > 20) return;
    out.push(C(lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " = ؟" : a + " + " + b + " = ?", numopt(N(lang, s), 10, 21),
      lang === "ar" ? "نحفظ العشرة ونضيف: " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, s) + "." : "Keep the 10 and add: " + a + " + " + b + " = " + s + ".", 3));
    out.push(C(lang === "ar" ? "ما حاصل " + N(lang, a) + " زائد " + N(lang, b) + "؟" : "What is " + a + " plus " + b + "?", numopt(N(lang, s), 10, 21),
      lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " = " + N(lang, s) + "." : a + " + " + b + " = " + s + ".", 3));
  });
  const subs = [[16, 1], [19, 7], [12, 1], [14, 2], [19, 4], [16, 3], [19, 5], [15, 4], [11, 3], [17, 4], [13, 2], [18, 6]];
  subs.forEach(([a, b]) => {
    const s = a - b;
    out.push(C(lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " = ؟" : a + " - " + b + " = ?", numopt(N(lang, s), 0, 20),
      lang === "ar" ? "نحفظ العشرة ونطرح: " + N(lang, a) + " - " + N(lang, b) + " = " + N(lang, s) + "." : "Keep the 10 and subtract: " + a + " - " + b + " = " + s + ".", 3));
  });
  return out;
};
FAM.over20 = (lang, cfg) => {
  const out = [];
  [[2, 1], [2, 4], [3, 2], [3, 5], [2, 7], [3, 0], [2, 9], [4, 3], [3, 8], [2, 6]].forEach(([t, u]) => {
    const n = t * 10 + u;
    out.push(C(lang === "ar" ? "كم عدد المجموعات من عشرة في " + N(lang, n) + "؟" : "How many groups of ten are in " + n + "?", numopt(N(lang, t), 1, 5),
      lang === "ar" ? N(lang, n) + " فيه " + N(lang, t) + " مجموعات من عشرة و" + N(lang, u) + "." : n + " has " + t + " groups of ten and " + u + ".", 3));
    out.push(C(lang === "ar" ? "كيف نكتب «" + W(lang, n) + "» بالأرقام؟" : "How do we write \"" + W(lang, n) + "\" in numerals?", numopt(N(lang, n), 20, 40),
      lang === "ar" ? "«" + W(lang, n) + "» هو " + N(lang, n) + "." : "\"" + W(lang, n) + "\" is " + n + ".", 2));
    out.push(C(lang === "ar" ? "كيف نقرأ العدد " + N(lang, n) + "؟" : "How do we read the number " + n + "?",
      opt(W(lang, n), shuf([21, 24, 32, 35, 27, 30, 29, 43, 38, 26].filter(x => x !== n)).slice(0, 3).map(x => W(lang, x))),
      lang === "ar" ? N(lang, n) + " هو " + W(lang, n) + "." : n + " is \"" + W(lang, n) + "\".", 2));
  });
  range(1, 5).forEach(t => {
    out.push(C(lang === "ar" ? N(lang, t) + " مجموعات من عشرة تكون أي عدد؟" : t + " groups of ten make which number?", numopt(N(lang, t * 10), 10, 50),
      lang === "ar" ? N(lang, t) + " × ١٠ = " + N(lang, t * 10) + "." : t + " tens make " + (t * 10) + ".", 2));
  });
  return out;
};

/* ---------- chapter 8: the clock ---------- */
FAM.clock = (lang, cfg) => {
  const out = [];
  range(1, 12).forEach(h => {
    out.push(C(lang === "ar" ? "العقرب القصير على " + N(lang, h) + " والعقرب الطويل على ١٢. ما الوقت؟" : "The short hand is on " + h + " and the long hand is on 12. What time is it?",
      opt(lang === "ar" ? "الساعة " + N(lang, h) : h + " o'clock", [lang === "ar" ? "الساعة " + N(lang, h) + " ونصف" : "half past " + h, lang === "ar" ? "الساعة " + N(lang, h === 12 ? 1 : h + 1) : (h === 12 ? 1 : h + 1) + " o'clock", lang === "ar" ? "الساعة " + N(lang, h === 1 ? 12 : h - 1) + " ونصف" : "half past " + (h === 1 ? 12 : h - 1)]),
      lang === "ar" ? "إذا كان العقرب الطويل على ١٢ فالوقت ساعة كاملة: الساعة " + N(lang, h) + "." : "When the long hand is on 12 the time is a whole hour: " + h + " o'clock.", 1));
    out.push(C(lang === "ar" ? "العقرب القصير بين " + N(lang, h) + " و" + N(lang, h === 12 ? 1 : h + 1) + " والعقرب الطويل على ٦. ما الوقت؟" : "The short hand is between " + h + " and " + (h === 12 ? 1 : h + 1) + " and the long hand is on 6. What time is it?",
      opt(lang === "ar" ? "الساعة " + N(lang, h) + " ونصف" : "half past " + h, [lang === "ar" ? "الساعة " + N(lang, h) : h + " o'clock", lang === "ar" ? "الساعة " + N(lang, h === 12 ? 1 : h + 1) + " ونصف" : "half past " + (h === 12 ? 1 : h + 1), lang === "ar" ? "الساعة " + N(lang, h === 1 ? 12 : h - 1) : (h === 1 ? 12 : h - 1) + " o'clock"]),
      lang === "ar" ? "إذا كان العقرب الطويل على ٦ نقول ونصف، والساعة هي " + N(lang, h) + "." : "When the long hand is on 6 we say half past, and the hour is " + h + ".", 3));
  });
  range(1, 12).forEach(h => {
    const nx = h === 12 ? 1 : h + 1;
    out.push(C(lang === "ar" ? "العقرب الطويل على ٦، والعقرب القصير بين " + N(lang, h) + " و" + N(lang, nx) + ". ما الوقت؟" : "The long hand is on 6 and the short hand is between " + h + " and " + nx + ". What time is it?",
      opt(lang === "ar" ? "الساعة " + N(lang, h) + " ونصف" : "half past " + h, [lang === "ar" ? "الساعة " + N(lang, nx) + " ونصف" : "half past " + nx, lang === "ar" ? "الساعة " + N(lang, h) : h + " o'clock", lang === "ar" ? "الساعة " + N(lang, nx) : nx + " o'clock"]),
      lang === "ar" ? "العقرب القصير بعد " + N(lang, h) + " ولم يصل " + N(lang, nx) + "، فالساعة " + N(lang, h) + " ونصف." : "The short hand has passed " + h + " but not reached " + nx + ", so it is half past " + h + ".", 3));
  });
  [[3, 0], [1, 30], [6, 30], [5, 0], [11, 30], [4, 30], [8, 0], [9, 30], [2, 0], [7, 30]].forEach(([h, m]) => {
    const label = lang === "ar" ? N(lang, h) + (m ? " ونصف" : "") : (m ? "half past " + h : h + " o'clock");
    const right = lang === "ar" ? (m ? "العقرب الطويل على ٦" : "العقرب الطويل على ١٢") : (m ? "the long hand is on 6" : "the long hand is on 12");
    const wrong = lang === "ar" ? (m ? "العقرب الطويل على ١٢" : "العقرب الطويل على ٦") : (m ? "the long hand is on 12" : "the long hand is on 6");
    out.push(C(lang === "ar" ? "تشير الساعة إلى " + label + ". أين العقرب الطويل؟" : "The clock shows " + label + ". Where is the long hand?",
      opt(right, [wrong, lang === "ar" ? "العقرب الطويل على ٣" : "the long hand is on 3", lang === "ar" ? "العقرب الطويل على ٩" : "the long hand is on 9"]),
      lang === "ar" ? (m ? "في النصف يكون العقرب الطويل على ٦." : "في الساعة الكاملة يكون العقرب الطويل على ١٢.") : (m ? "At half past, the long hand is on 6." : "At a whole hour, the long hand is on 12."), 2));
  });
  return out;
};

/* ---------- chapter 9: three numbers ---------- */
FAM.threeAdd = (lang, cfg) => {
  const out = [];
  const tri = [];
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 5; b++) for (let c = 1; c <= 4; c++) if (a + b + c <= 20) tri.push([a, b, c]);
  shuf(tri).slice(0, 22).forEach(([a, b, c]) => {
    const s = a + b + c;
    out.push(C(lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " + " + N(lang, c) + " = ؟" : a + " + " + b + " + " + c + " = ?", numopt(N(lang, s), 0, 20),
      lang === "ar" ? "نبدأ من اليسار: " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, a + b) + "، ثم " + N(lang, a + b) + " + " + N(lang, c) + " = " + N(lang, s) + "." : "Start from the left: " + a + " + " + b + " = " + (a + b) + ", then " + (a + b) + " + " + c + " = " + s + ".", 1));
  });
  cfg.objs.slice(0, 6).forEach((k, i) => {
    const a = 2 + (i % 4), b = 1 + (i % 3), c = 1 + ((i + 1) % 3), s = a + b + c;
    out.push(C(lang === "ar" ? "توجد " + nn(lang, a, k) + ". أتت " + nn(lang, b, k) + " أخرى، ثم أتى " + nn(lang, c, k) + " آخر. كم العدد الإجمالي؟"
      : "There are " + a + " " + noun(lang, k, true) + ". Then " + b + " more come. Then " + c + " more come. How many are there in total?",
      numopt(N(lang, s), 0, 20), lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " + " + N(lang, c) + " = " + N(lang, s) + "." : a + " + " + b + " + " + c + " = " + s + ".", 3));
  });
  return out;
};
FAM.threeSub = (lang, cfg) => {
  const out = [];
  const tri = [];
  for (let a = 4; a <= 15; a++) for (let b = 1; b < a; b++) for (let c = 1; c < a - b; c++) tri.push([a, b, c]);
  shuf(tri).slice(0, 22).forEach(([a, b, c]) => {
    const s = a - b - c;
    out.push(C(lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " - " + N(lang, c) + " = ؟" : a + " - " + b + " - " + c + " = ?", numopt(N(lang, s), 0, 15),
      lang === "ar" ? "نبدأ من اليسار: " + N(lang, a) + " - " + N(lang, b) + " = " + N(lang, a - b) + "، ثم " + N(lang, a - b) + " - " + N(lang, c) + " = " + N(lang, s) + "." : "Start from the left: " + a + " - " + b + " = " + (a - b) + ", then " + (a - b) + " - " + c + " = " + s + ".", 1));
  });
  cfg.objs.slice(0, 6).forEach((k, i) => {
    const a = 7 + (i % 3), b = 2 + (i % 3), c = 1 + (i % 2), s = a - b - c;
    out.push(C(lang === "ar" ? "كان هناك " + nn(lang, a, k) + ". أخذنا " + N(lang, b) + " أمس، ثم " + N(lang, c) + " اليوم. كم تبقى؟"
      : "There were " + a + " " + noun(lang, k, true) + ". You took " + b + " yesterday, then " + c + " today. How many are left?",
      numopt(N(lang, s), 0, 15), lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " - " + N(lang, c) + " = " + N(lang, s) + "." : a + " - " + b + " - " + c + " = " + s + ".", 3));
  });
  return out;
};
FAM.threeMixed = (lang, cfg) => {
  const out = [];
  const tri = [];
  for (let a = 4; a <= 12; a++) for (let b = 1; b < a; b++) for (let c = 1; c <= 5; c++) if (a - b + c <= 20) tri.push([a, b, c]);
  shuf(tri).slice(0, 24).forEach(([a, b, c]) => {
    const s = a - b + c;
    out.push(C(lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " + " + N(lang, c) + " = ؟" : a + " - " + b + " + " + c + " = ?", numopt(N(lang, s), 0, 20),
      lang === "ar" ? "نبدأ من اليسار: " + N(lang, a) + " - " + N(lang, b) + " = " + N(lang, a - b) + "، ثم " + N(lang, a - b) + " + " + N(lang, c) + " = " + N(lang, s) + "." : "Start from the left: " + a + " - " + b + " = " + (a - b) + ", then " + (a - b) + " + " + c + " = " + s + ".", 1));
  });
  cfg.objs.slice(0, 6).forEach((k, i) => {
    const a = 6 + (i % 4), b = 1 + (i % 3), c = 1 + (i % 4), s = a - b + c;
    out.push(C(lang === "ar" ? "كان هناك " + nn(lang, a, k) + ". نزل " + N(lang, b) + "، ثم صعد " + N(lang, c) + ". كم صار العدد؟"
      : "There were " + a + " " + noun(lang, k, true) + ". " + b + " went away, then " + c + " came. How many are there now?",
      numopt(N(lang, s), 0, 20), lang === "ar" ? N(lang, a) + " - " + N(lang, b) + " + " + N(lang, c) + " = " + N(lang, s) + "." : a + " - " + b + " + " + c + " = " + s + ".", 3));
  });
  return out;
};

/* ---------- chapter 2: position ---------- */
const ORD = {
  ar: ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر"],
  en: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"]
};
FAM.position = (lang, cfg) => {
  const out = [];
  [[5, 2, "dog"], [6, 3, "cat"], [7, 4, "rabbit"], [8, 5, "frog"], [9, 6, "duck"], [10, 7, "chick"], [6, 1, "car"], [7, 6, "bird"], [8, 2, "fish"], [5, 4, "ball"], [9, 3, "apple"], [10, 2, "star"], [8, 7, "cup"], [7, 5, "pencil"], [6, 4, "book"], [9, 8, "kite"], [10, 9, "cake"], [8, 6, "hat"], [7, 2, "bee"], [5, 3, "tree"]].forEach(([n, k, key]) => {
    const line = nn(lang, n, key);
    const backPos = n - k + 1;
    out.push(C(lang === "ar" ? "في صف فيه " + line + "، من الأمام إلى الخلف. " + ORD.ar[k - 1] + " من الأمام هو أي واحد من الخلف؟"
      : "There are " + n + " " + noun(lang, key, true) + " in a line from front to back. The " + ORD.en[k - 1] + " from the front is which one from the back?",
      opt(lang === "ar" ? ORD.ar[backPos - 1] + " من الخلف" : ORD.en[backPos - 1] + " from the back",
        [lang === "ar" ? ORD.ar[Math.max(0, k - 1)] + " من الخلف" : ORD.en[Math.max(0, k - 1)] + " from the back",
         lang === "ar" ? ORD.ar[Math.min(9, k)] + " من الخلف" : ORD.en[Math.min(9, k)] + " from the back",
         lang === "ar" ? ORD.ar[Math.min(9, backPos)] + " من الخلف" : ORD.en[Math.min(9, backPos)] + " from the back"]),
      lang === "ar" ? "عدد ما بعده " + N(lang, n - k) + "، فيكون " + N(lang, backPos) + " من الخلف." : ((n - k) === 1 ? "There is 1 after it" : "There are " + (n - k) + " after it") + ", so it is " + backPos + " from the back.", 3));
    out.push(C(lang === "ar" ? "في صف فيه " + line + ". ما موضع الأخير من الأمام؟" : "There are " + n + " " + noun(lang, key, true) + " in a line. What is the place of the last one from the front?",
      opt(lang === "ar" ? ORD.ar[n - 1] : ORD.en[n - 1], [lang === "ar" ? ORD.ar[0] : ORD.en[0], lang === "ar" ? ORD.ar[Math.max(0, n - 2)] : ORD.en[Math.max(0, n - 2)], lang === "ar" ? "الأخير من الخلف" : "the last from the back"]),
      lang === "ar" ? "عددهم " + N(lang, n) + "، فالأخير هو " + N(lang, n) + " من الأمام." : "There are " + n + " of them, so the last one is number " + n + " from the front.", 2));
    out.push(C(lang === "ar" ? "في صف فيه " + line + ". " + ORD.ar[k - 1] + " من الخلف هو أي واحد من الأمام؟"
      : "There are " + n + " " + noun(lang, key, true) + " in a line. The " + ORD.en[k - 1] + " from the back is which one from the front?",
      opt(lang === "ar" ? ORD.ar[n - k] + " من الأمام" : ORD.en[n - k] + " from the front",
        [lang === "ar" ? ORD.ar[Math.max(0, k - 1)] + " من الأمام" : ORD.en[Math.max(0, k - 1)] + " from the front",
         lang === "ar" ? ORD.ar[Math.min(9, k)] + " من الأمام" : ORD.en[Math.min(9, k)] + " from the front",
         lang === "ar" ? "الأول من الأمام" : "the 1st from the front"]),
      lang === "ar" ? "من الخلف " + N(lang, k) + " يعني من الأمام " + N(lang, n - k + 1) + "." : ORD.en[k - 1] + " from the back means " + (n - k + 1) + " from the front.", 3));
  });
  return out;
};
FAM.whereIs = (lang, cfg) => {
  const out = [];
  const items = [["book", "cup", "ball"], ["hat", "chair", "shoe"], ["plate", "spoon", "cup"]];
  const arN = { book: "الكتاب", cup: "الكوب", ball: "الكرة", hat: "القبعة", chair: "الكرسي", shoe: "الحذاء", plate: "الطبق", spoon: "الملعقة" };
  const enN = { book: "book", cup: "cup", ball: "ball", hat: "hat", chair: "chair", shoe: "shoe", plate: "plate", spoon: "spoon" };
  items.forEach(([a, b, c]) => {
    const A1 = lang === "ar" ? arN[a] : enN[a], B1 = lang === "ar" ? arN[b] : enN[b], C1 = lang === "ar" ? arN[c] : enN[c];
    out.push(C(lang === "ar" ? A1 + " فوق " + B1 + "، و" + B1 + " فوق " + C1 + ". ما الذي تحت " + B1 + "؟" : "The " + A1 + " is above the " + B1 + ", and the " + B1 + " is above the " + C1 + ". What is under the " + B1 + "?",
      opt(C1, [A1, B1, lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? "الترتيب من أعلى إلى أسفل: " + A1 + " ثم " + B1 + " ثم " + C1 + "، فالذي تحت " + B1 + " هو " + C1 + "." : "From top to bottom: " + A1 + ", then " + B1 + ", then " + C1 + ", so " + C1 + " is under " + B1 + ".", 2));
    out.push(C(lang === "ar" ? A1 + " فوق " + B1 + "، و" + B1 + " فوق " + C1 + ". ما الذي في الأعلى؟" : "The " + A1 + " is above the " + B1 + ", and the " + B1 + " is above the " + C1 + ". What is at the top?",
      opt(A1, [B1, C1, lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? A1 + " هو الأعلى لأنه فوق الاثنين." : "The " + A1 + " is on top because it is above both.", 1));
    out.push(C(lang === "ar" ? A1 + " على يمين " + B1 + "، و" + C1 + " على يسار " + B1 + ". ما الذي في الوسط؟" : "The " + A1 + " is to the right of the " + B1 + ", and the " + C1 + " is to the left of the " + B1 + ". What is in the middle?",
      opt(B1, [A1, C1, lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? B1 + " بين الاثنين، فهو في الوسط." : "The " + B1 + " is between them, so it is in the middle.", 2));
  });
  [[1, 2, 3], [2, 3, 4], [3, 4, 5], [1, 3, 5], [2, 4, 6]].forEach(([a, b, c]) => {
    out.push(C(lang === "ar" ? "في الرف: " + N(lang, a) + " من الكتب في الأعلى، ثم " + N(lang, b) + " في الوسط، ثم " + N(lang, c) + " في الأسفل. كم كتابًا في الرف؟"
      : "On the shelf: " + a + " books at the top, " + b + " in the middle, " + c + " at the bottom. How many books are on the shelf?",
      numopt(N(lang, a + b + c), 0, 20), lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " + " + N(lang, c) + " = " + N(lang, a + b + c) + "." : a + " + " + b + " + " + c + " = " + (a + b + c) + ".", 2));
  });
  return out;
};


/* more place questions, all described in words */
FAM.whereMore = (lang, cfg) => {
  const out = [];
  const triples = [["ball", "book", "pencil"], ["cup", "apple", "star"], ["hat", "star", "kite"], ["cat", "dog", "rabbit"], ["fish", "boat", "duck"], ["cake", "candy", "cookie"], ["flower", "tree", "bee"], ["car", "bike", "balloon"], ["egg", "carrot", "tomato"], ["lion", "giraffe", "camel"]];
  triples.forEach(([x, y, z]) => {
    const one = k => lang === "ar" ? O[k].ar[0] : noun(lang, k, false);
    out.push(C(lang === "ar" ? "في الصف من اليسار إلى اليمين: " + one(x) + "، ثم " + one(y) + "، ثم " + one(z) + ". ما الذي في الوسط؟"
      : "In the row from left to right: " + one(x) + ", then " + one(y) + ", then " + one(z) + ". What is in the middle?",
      opt(one(y), [one(x), one(z), lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? one(y) + " بين " + one(x) + " و" + one(z) + "، فهو في الوسط." : "The " + one(y) + " is between them, so it is in the middle.", 2));
    out.push(C(lang === "ar" ? "في الصف من اليسار إلى اليمين: " + one(x) + "، ثم " + one(y) + "، ثم " + one(z) + ". ما الذي على اليمين؟"
      : "In the row from left to right: " + one(x) + ", then " + one(y) + ", then " + one(z) + ". What is on the right?",
      opt(one(z), [one(x), one(y), lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? "آخر شيء في الصف من اليمين هو " + one(z) + "." : "The last one on the right is the " + one(z) + ".", 2));
    out.push(C(lang === "ar" ? "في الرف: " + one(x) + " فوق " + one(y) + "، و" + one(z) + " تحت " + one(y) + ". ما الذي في الوسط؟"
      : "On the shelf: the " + one(x) + " is above the " + one(y) + ", and the " + one(z) + " is under the " + one(y) + ". What is in the middle?",
      opt(one(y), [one(x), one(z), lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? one(y) + " بين الاثنين." : "The " + one(y) + " is between the two.", 2));
    out.push(C(lang === "ar" ? "في الرف: " + one(x) + " فوق " + one(y) + "، و" + one(z) + " تحت " + one(y) + ". ما الذي في الأسفل؟"
      : "On the shelf: the " + one(x) + " is above the " + one(y) + ", and the " + one(z) + " is under the " + one(y) + ". What is at the bottom?",
      opt(one(z), [one(x), one(y), lang === "ar" ? "لا شيء" : "nothing"]),
      lang === "ar" ? one(z) + " هو الأسفل لأنه تحت " + one(y) + "." : "The " + one(z) + " is at the bottom, under the " + one(y) + ".", 1));
    out.push(C(lang === "ar" ? "صف فيه ٥ من " + (lang === "ar" ? O[x].ar[2] : noun(lang, x, true)) + "، وصف فيه ٣ من " + (lang === "ar" ? O[y].ar[2] : noun(lang, y, true)) + ". أي الصفين أكثر؟"
      : "One row has 5 " + noun(lang, x, true) + " and another row has 3 " + noun(lang, y, true) + ". Which row has more?",
      opt(lang === "ar" ? "صف " + O[x].ar[2] : "the row of " + noun(lang, x, true), [lang === "ar" ? "صف " + O[y].ar[2] : "the row of " + noun(lang, y, true), lang === "ar" ? "الصفان متساويان" : "they are equal", lang === "ar" ? "لا يمكن المقارنة" : "we cannot compare"]),
      lang === "ar" ? "٥ أكبر من ٣." : "5 is more than 3.", 2));
  });
  return out;
};

/* ---------- extra practice families for the smaller lessons ---------- */
FAM.makeMore = (lang, cfg) => {
  const t = cfg.n, out = [];
  for (let a = 1; a < t; a++) {
    const b = t - a;
    out.push(C(lang === "ar" ? "كم نحتاج أن نضيف إلى " + N(lang, a) + " لنصل إلى " + N(lang, t) + "؟" : "How many do we add to " + a + " to reach " + t + "?",
      numopt(N(lang, b), 0, t), lang === "ar" ? N(lang, a) + " + " + N(lang, b) + " = " + N(lang, t) + "." : a + " + " + b + " = " + t + ".", 2));
    out.push(C(lang === "ar" ? "أي زوج من الأعداد يكون " + N(lang, t) + "؟" : "Which pair of numbers makes " + t + "?",
      opt(N(lang, a) + (lang === "ar" ? " و" : " and ") + N(lang, b),
        [N(lang, a) + (lang === "ar" ? " و" : " and ") + N(lang, b + 1), N(lang, a + 1) + (lang === "ar" ? " و" : " and ") + N(lang, b), N(lang, t) + (lang === "ar" ? " و" : " and ") + N(lang, b)]),
      lang === "ar" ? N(lang, a) + " و" + N(lang, b) + " يكونان " + N(lang, t) + "." : a + " and " + b + " make " + t + ".", 2));
    out.push(C(lang === "ar" ? "لديك " + N(lang, a) + "، وأضفت حتى صار المجموع " + N(lang, t) + ". كم أضفت؟" : "You have " + a + " and you add until the total is " + t + ". How many did you add?",
      numopt(N(lang, b), 0, t), lang === "ar" ? "أضفنا " + N(lang, b) + " لأن " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, t) + "." : "You added " + b + ", because " + a + " + " + b + " = " + t + ".", 3));
    out.push(C(lang === "ar" ? N(lang, t) + " - " + N(lang, a) + " = ؟" : t + " - " + a + " = ?", numopt(N(lang, b), 0, t),
      lang === "ar" ? "إذا كان " + N(lang, a) + " + " + N(lang, b) + " = " + N(lang, t) + "، فإن " + N(lang, t) + " - " + N(lang, a) + " = " + N(lang, b) + "." : "Since " + a + " + " + b + " = " + t + ", then " + t + " - " + a + " = " + b + ".", 3));
    out.push(C(lang === "ar" ? "نرسم " + N(lang, t) + " دوائر. لوّنا " + N(lang, a) + " منها. كم دائرة بقيت بلا تلوين؟" : "We draw " + t + " circles. We colour " + a + " of them. How many circles are left uncoloured?",
      numopt(N(lang, b), 0, t), lang === "ar" ? "من " + N(lang, t) + " نأخذ " + N(lang, a) + " فيبقى " + N(lang, b) + "." : "Take " + a + " from " + t + " and " + b + " are left.", 3));
  }
  return out;
};
FAM.zeroMore = (lang, cfg) => {
  const out = [];
  cfg.objs.slice(0, 10).forEach((k, i) => {
    out.push(C(lang === "ar" ? "لا توجد " + noun(lang, k, true) + " في الصورة. ما العدد الذي نكتبه؟" : "There are no " + noun(lang, k, true) + " in the picture. Which number do we write?",
      numopt("0", 0, 5), lang === "ar" ? "لا شيء يعني صفرًا." : "Nothing there means zero.", 1));
    out.push(T(lang === "ar" ? "صحيح أم خطأ: الصفر يعني ألا يوجد شيء." : "True or false: zero means nothing is there.", true,
      lang === "ar" ? "الصفر يعني ألا يوجد شيء." : "Zero means nothing is there.", 1));
    out.push(C(lang === "ar" ? "عدّ " + noun(lang, k, true) + " في الصورة ثم اكتب العدد." : "Count the " + noun(lang, k, true) + " in the picture. Write the number.",
      numopt("0", 0, 5), lang === "ar" ? "لا يوجد شيء، فالعدد صفر." : "There are none, so the number is 0.", 1));
  });
  range(1, 9).forEach(n => {
    out.push(C(lang === "ar" ? "أي عدد أصغر: " + N(lang, n) + " أم ٠؟" : "Which number is smaller, " + n + " or 0?", opt(N(lang, 0), [N(lang, n), N(lang, n + 1), N(lang, n + 2)]),
      lang === "ar" ? "الصفر أصغر من كل عدد موجب." : "Zero is smaller than every counting number.", 2));
    out.push(C(lang === "ar" ? "أي عدد أكبر: " + N(lang, n) + " أم ٠؟" : "Which number is bigger, " + n + " or 0?", opt(N(lang, n), [N(lang, 0), N(lang, Math.max(0, n - 1)), N(lang, Math.max(0, n - 2))]),
      lang === "ar" ? N(lang, n) + " أكبر من الصفر." : n + " is bigger than 0.", 2));
  });
  return out;
};

/* ---------- the book's chapters ---------- */
const CH = [
  { n: 1, ar: "الأعداد حتى ١٠", en: "Numbers up to 10" },
  { n: 2, ar: "ما هو الموقع؟", en: "What's the Position?" },
  { n: 3, ar: "الجمع", en: "Addition" },
  { n: 4, ar: "الطرح", en: "Subtraction" },
  { n: 5, ar: "مقارنة الأطوال", en: "Comparing Lengths" },
  { n: 6, ar: "تمثيل البيانات", en: "Representing Data" },
  { n: 7, ar: "الأعداد الأكبر من ١٠", en: "Numbers Greater than 10" },
  { n: 8, ar: "قراءة الساعة", en: "Reading the Clock" },
  { n: 9, ar: "العمليات التي تتضمن ٣ أعداد", en: "Operations with 3 Numbers" }
];
const OK = ["apple","orange","banana","flower","fish","bird","cat","dog","rabbit","car","bike","pencil","book","ball","star","balloon","cookie","candy","cup","frog","butterfly","duck","chick","strawb","tomato","carrot","egg","boat","hat","tree","bee","kite","cake","melon","grapes","lion","giraffe","camel","onion","eggplant"];
const OB = (o, n) => { const r = []; for (let i = 0; i < n; i++) r.push(OK[(o + i) % OK.length]); return r; };

/* the rule each lesson teaches, as the book states it */
const RULE = {
  count: { ar: ["كيف نعدّ؟", "<p>نشير إلى كل صورة بإصبعنا ونقول الأعداد بالترتيب: واحد، اثنان، ثلاثة…</p><p>آخر عدد نقوله هو عدد الأشياء.</p>"], en: ["How do we count?", "<p>Point to each picture with your finger and say the numbers in order: one, two, three…</p><p>The last number you say is how many there are.</p>"] },
  numword: { ar: ["العدد واسمه", "<p>لكل عدد شكل نكتبه واسم نقوله.</p><p>١ = واحد، ٢ = اثنان، ٣ = ثلاثة…</p>"], en: ["The number and its name", "<p>Every number has a way we write it and a name we say.</p><p>1 = one, 2 = two, 3 = three…</p>"] },
  order: { ar: ["ترتيب الأعداد", "<p>نعدّ بالترتيب، وكل عدد يأتي بعد العدد الذي قبله بواحد.</p>"], en: ["The order of numbers", "<p>We count in order, and each number comes one after the one before it.</p>"] },
  make: { ar: ["مكونات العدد", "<p>يمكن تكوين العدد من عددين أصغر منه.</p><p>نبحث عن كل الأزواج التي يكون مجموعها العدد المطلوب.</p>"], en: ["What makes a number", "<p>A number can be made from two smaller numbers.</p><p>We look for every pair that adds up to that number.</p>"] },
  compare: { ar: ["المقارنة", "<p>الأعداد تزداد كلما تحركنا إلى اليمين على خط الأعداد.</p><p>العدد الأكبر هو الذي يأتي بعد الآخر عند العدّ.</p>"], en: ["Comparing", "<p>Numbers get bigger as you go to the right on the number line.</p><p>The bigger number is the one you reach later when counting.</p>"] },
  zero: { ar: ["العدد صفر", "<p>الصفر يعني ألا يوجد شيء.</p><p>إذا لم نجد شيئًا في الصورة نكتب ٠.</p>"], en: ["The number zero", "<p>Zero means nothing is there.</p><p>If we find nothing in the picture, we write 0.</p>"] },
  add: { ar: ["معنى الجمع", "<p>عندما نجمع عددين نضع الأشياء معًا لنعرف المجموع.</p><p>٢ + ٣ = ٥، ونقول: اثنان زائد ثلاثة يساوي خمسة.</p>"], en: ["What addition means", "<p>When we add two numbers we put the things together to find the total.</p><p>2 + 3 = 5, and we say: two plus three equals five.</p>"] },
  addstory: { ar: ["قصص الجمع", "<p>نستخدم الجمع عندما نسأل: «كم العدد الإجمالي؟» أو «كم صار بعد أن أضفنا أكثر؟»</p><p>نكتب جملة الجمع ثم الإجابة.</p>"], en: ["Addition stories", "<p>We use addition when we ask: \"How many in total?\" or \"How many after adding more?\"</p><p>We write the addition sentence, then the answer.</p>"] },
  addzero: { ar: ["الجمع مع الصفر", "<p>يمكننا جمع الصفر مثل أي عدد آخر.</p><p>عندما نجمع الصفر إلى عدد، يبقى العدد كما هو: ٢ + ٠ = ٢.</p>"], en: ["Adding zero", "<p>We can add 0 just like any other number.</p><p>When we add 0 to a number, the number stays the same: 2 + 0 = 2.</p>"] },
  sub: { ar: ["معنى الطرح", "<p>عندما نأخذ عددًا من عدد أكبر نستخدم الطرح.</p><p>٥ - ٣ = ٢، ونقول: خمسة ناقص ثلاثة يساوي اثنين.</p>"], en: ["What subtraction means", "<p>When we take a number away from a bigger number we use subtraction.</p><p>5 - 3 = 2, and we say: five minus three equals two.</p>"] },
  substory: { ar: ["قصص الطرح", "<p>نستخدم الطرح عندما نسأل: «كم تبقى؟»</p><p>نكتب جملة الطرح ثم الإجابة.</p>"], en: ["Subtraction stories", "<p>We use subtraction when we ask: \"How many are left?\"</p><p>We write the subtraction sentence, then the answer.</p>"] },
  subzero: { ar: ["الطرح مع الصفر", "<p>طرح الصفر لا يغيّر العدد: ٢ - ٠ = ٢.</p><p>وإذا طرحنا العدد من نفسه يكون الناتج صفرًا: ٢ - ٢ = ٠.</p>"], en: ["Subtracting zero", "<p>Subtracting 0 does not change the number: 2 - 0 = 2.</p><p>When we subtract a number from itself the answer is 0: 2 - 2 = 0.</p>"] },
  diff: { ar: ["ما الفرق؟", "<p>نستخدم الطرح لمعرفة الفرق بين عددين.</p><p>نكتب العدد الأكبر أولًا ثم نطرح الأصغر منه.</p>"], en: ["What is the difference?", "<p>We use subtraction to find the difference between two numbers.</p><p>Write the bigger number first, then subtract the smaller one.</p>"] },
  length: { ar: ["أيهما أطول؟", "<p>عندما نقارن الطول نضع أحد الطرفين على خط واحد.</p><p>الطرف الذي يمتد أبعد هو الأطول.</p>"], en: ["Which one is longer?", "<p>When we compare lengths we line up one end.</p><p>The one that reaches further is longer.</p>"] },
  measure: { ar: ["كيف نقيس؟", "<p>إذا لم نتمكن من محاذاة الطرفين، نقيس الطول بشيء واحد مثل المكعبات أو الشريط.</p><p>ثم نقارن العددين.</p>"], en: ["How do we measure?", "<p>If we cannot line up the ends, we measure with the same thing, such as blocks or a tape.</p><p>Then we compare the two numbers.</p>"] },
  blocks: { ar: ["كم مكعبًا؟", "<p>نعدّ المكعبات التي يقيسها الشيء، والعدد الأكبر يعني شيئًا أطول.</p>"], en: ["How many blocks?", "<p>We count the blocks a thing is long. The bigger number means the longer thing.</p>"] },
  data: { ar: ["تمثيل البيانات بالصور", "<p>نعدّ كل نوع، ثم نلوّن مربعًا واحدًا لكل شيء.</p><p>نلوّن من الأسفل إلى الأعلى حتى نقارن بسهولة.</p>"], en: ["Representing data with pictures", "<p>We count each type, then colour one square for each item.</p><p>We colour from the bottom up so it is easy to compare.</p>"] },
  datamost: { ar: ["ما نتعلمه من النتائج", "<p>بعد التمثيل نرى أي نوع أكثر عددًا وأيها أقل عددًا، وأي الأنواع لها العدد نفسه.</p>"], en: ["What we learn from the results", "<p>After representing the data we can see which has the most, which has the least, and which have the same number.</p>"] },
  datacompare: { ar: ["مقارنة النتائج", "<p>عندما نقارن نتيجتين نعرف الفرق بينهما.</p><p>نطرح الأصغر من الأكبر.</p>"], en: ["Comparing results", "<p>When we compare two results we can see the difference.</p><p>We subtract the smaller from the bigger.</p>"] },
  teens: { ar: ["الأعداد حتى ٢٠", "<p>عشرة وواحد يكونان أحد عشر، عشرة واثنان يكونان اثني عشر… حتى عشرة وعشرة يكونان عشرين.</p>"], en: ["Numbers up to 20", "<p>Ten and one make eleven, ten and two make twelve… up to ten and ten make twenty.</p>"] },
  tenand: { ar: ["عشرة وعدد ما", "<p>كل عدد أكبر من ١٠ يمكن تقسيمه إلى ١٠ وعدد آخر.</p><p>١٣ = ١٠ و٣.</p>"], en: ["Ten and some number", "<p>Every number greater than 10 can be split into 10 and some number.</p><p>13 = 10 and 3.</p>"] },
  numline: { ar: ["خط الأعداد", "<p>على خط الأعداد تزداد الأعداد إلى اليمين وتقل إلى اليسار.</p><p>نستخدمه لمعرفة العدد الذي يزيد أو يقل بعدد معين.</p>"], en: ["The number line", "<p>On a number line, numbers get greater to the right and less to the left.</p><p>We use it to find a number that is more or less by a given amount.</p>"] },
  addsub10: { ar: ["١٠ زائد عدد", "<p>عندما نضيف عددًا من ١ إلى ٩ إلى ١٠ نحصل على عدد من ١١ إلى ١٩.</p><p>وإذا طرحنا العدد نفسه رجعنا إلى ١٠.</p>"], en: ["10 plus a number", "<p>Adding a number from 1 to 9 to 10 gives a number from 11 to 19.</p><p>Subtracting that number again gives 10.</p>"] },
  addsubteen: { ar: ["الجمع والطرح حتى ٢٠", "<p>نحفظ العشرة ثم نجمع أو نطرح باقي العدد.</p><p>مثال: ١٢ + ٢، نحفظ ١٠ ونجمع ٢ + ٢.</p>"], en: ["Adding and subtracting to 20", "<p>Keep the 10 and add or subtract the rest.</p><p>Example: 12 + 2: keep 10, then add 2 and 2.</p>"] },
  over20: { ar: ["الأعداد الأكبر من ٢٠", "<p>كل عشرة تكون مجموعة.</p><p>مجموعتان من عشرة تكونان ٢٠، وثلاث مجموعات تكون ٣٠.</p>"], en: ["Numbers greater than 20", "<p>Every ten makes a group.</p><p>Two groups of ten make 20, and three groups make 30.</p>"] },
  clock: { ar: ["قراءة الساعة", "<p>في الساعة عقربان: القصير يدل على الساعة والطويل يدل على الدقائق.</p><p>إذا كان الطويل على ١٢ فالساعة كاملة، وإذا كان على ٦ نقول ونصف.</p>"], en: ["Reading the clock", "<p>A clock has two hands: the short one shows the hour and the long one shows the minutes.</p><p>When the long hand is on 12 it is a whole hour; when it is on 6 we say half past.</p>"] },
  threeadd: { ar: ["جمع ثلاثة أعداد", "<p>لجمع ثلاثة أعداد نبدأ من اليسار إلى اليمين.</p><p>٣ + ٤ + ١: نجمع ٣ و٤ أولًا ثم نضيف ١.</p>"], en: ["Adding three numbers", "<p>To add three numbers we start from the left.</p><p>3 + 4 + 1: add 3 and 4 first, then add 1.</p>"] },
  threesub: { ar: ["طرح ثلاثة أعداد", "<p>للطرح نبدأ من اليسار إلى اليمين أيضًا.</p><p>٨ - ١ - ٢: نطرح ١ أولًا ثم نطرح ٢ من الناتج.</p>"], en: ["Subtracting three numbers", "<p>We subtract from left to right too.</p><p>8 - 1 - 2: subtract 1 first, then subtract 2 from the answer.</p>"] },
  threemixed: { ar: ["الحساب بثلاثة أعداد", "<p>إذا كان في المسألة جمع وطرح معًا، نحسب من اليسار إلى اليمين.</p><p>٨ - ٣ + ٢: نطرح ٣ أولًا ثم نضيف ٢.</p>"], en: ["Calculating with three numbers", "<p>When there is both addition and subtraction, calculate from left to right.</p><p>8 - 3 + 2: subtract 3 first, then add 2.</p>"] },
  position: { ar: ["تحديد الموقع", "<p>عندما نجيب عن سؤال «أين هو؟» نفكر أولًا من أين نبدأ العدّ.</p><p>نعدّ من الأمام أو من الخلف، من أعلى أو من أسفل.</p>"], en: ["Finding the position", "<p>When we answer \"Where is it?\" we first think about where to start counting from.</p><p>We count from the front or the back, from the top or the bottom.</p>"] },
  whereis: { ar: ["أين هو؟", "<p>نستخدم كلمات مثل: فوق، تحت، أعلى، أسفل، يمين، يسار، بين.</p><p>ننظر إلى الصورة ونحدد المكان.</p>"], en: ["Where is it?", "<p>We use words such as above, under, top, bottom, right, left and between.</p><p>We look at the picture and find the place.</p>"] }
};

/* the words of each chapter, as the book uses them */
const TERMS = {
  1: [["عدد", "ما نقوله عندما نعدّ الأشياء", "number", "what we say when we count things"], ["أكبر", "العدد الذي يأتي بعد غيره عند العدّ", "bigger", "the number you reach later when counting"], ["أصغر", "العدد الذي يأتي قبل غيره عند العدّ", "smaller", "the number you reach earlier when counting"]],
  2: [["أمام", "الجهة التي نبدأ منها العدّ في الصف", "front", "the side we start counting from in a line"], ["خلف", "الجهة المقابلة للأمام", "back", "the side opposite the front"], ["بين", "في الوسط بين شيئين", "between", "in the middle of two things"]],
  3: [["جمع", "نضع عددين معًا لنعرف المجموع", "addition", "putting two numbers together to find the total"], ["المجموع", "ناتج الجمع", "total", "the answer of an addition"], ["جملة الجمع", "مثل ٢ + ٣ = ٥", "addition sentence", "such as 2 + 3 = 5"]],
  4: [["طرح", "نأخذ عددًا من عدد أكبر", "subtraction", "taking a number away from a bigger number"], ["الباقي", "ما يتبقى بعد الطرح", "what is left", "what remains after subtracting"], ["الفرق", "مقدار ما بين عددين", "difference", "how far apart two numbers are"]],
  5: [["أطول", "يمتد أبعد من غيره", "longer", "reaches further than the other"], ["أقصر", "يمتد أقل من غيره", "shorter", "reaches less than the other"], ["مكعب", "شيء نقيس به الطول", "block", "a thing we use to measure length"]],
  6: [["تمثيل", "نلوّن مربعًا لكل شيء لنراه", "represent", "colour a square for each item so we can see it"], ["أكثر", "العدد الأكبر في التمثيل", "most", "the biggest number in the graph"], ["أقل", "العدد الأصغر في التمثيل", "least", "the smallest number in the graph"]],
  7: [["عشرة", "مجموعة كاملة من ١٠", "ten", "one full group of 10"], ["خط الأعداد", "خط تزداد عليه الأعداد إلى اليمين", "number line", "a line where numbers grow to the right"], ["عشرون", "عشرة وعشرة", "twenty", "ten and ten"]],
  8: [["الساعة", "ما نقرأه على الساعة", "clock", "what we read on a clock"], ["عقرب قصير", "يدل على الساعة", "short hand", "shows the hour"], ["ونصف", "عندما يكون العقرب الطويل على ٦", "half past", "when the long hand is on 6"]],
  9: [["ثلاثة أعداد", "مسألة فيها جمع أو طرح ثلاث مرات", "three numbers", "a problem with three numbers to add or subtract"], ["من اليسار إلى اليمين", "ترتيب الحساب", "left to right", "the order we calculate in"], ["الناتج", "الإجابة التي نصل إليها", "answer", "the result we reach"]]
};

/* ---------- the 40 printed lessons, in the book's order ---------- */
const L = (id, ch, ar, en, rule, fams, objs) => ({ id, ch, ar, en, rule, fams, objs: objs || OB(Number(id.split("-")[0]) * 11 + Number(id.split("-")[1]) * 7, 24) });
const LESSONS = [
  L("1-1", 1, "كم العدد؟", "How Many?", "count", [["count", { lo: 1, hi: 10 }], ["whichGroup", { lo: 1, hi: 10 }]]),
  L("1-2", 1, "الأعداد من ١ إلى ٥", "Numbers from 1 to 5", "numword", [["numWord", { lo: 1, hi: 5 }], ["count", { lo: 1, hi: 5 }], ["whichGroup", { lo: 1, hi: 5 }]]),
  L("1-3", 1, "هيا نعد! (من ١ إلى ٥)", "Let's Count! (from 1 to 5)", "count", [["count", { lo: 1, hi: 5 }], ["order", { lo: 1, hi: 5 }], ["numWord", { lo: 1, hi: 5 }]]),
  L("1-4", 1, "ما مكونات العدد ٥؟", "What Makes 5?", "make", [["makeNum", { n: 5 }], ["makeMore", { n: 5 }], ["count", { lo: 1, hi: 5 }]]),
  L("1-5", 1, "الأعداد من ٦ إلى ١٠", "Numbers from 6 to 10", "numword", [["numWord", { lo: 6, hi: 10 }], ["count", { lo: 6, hi: 10 }], ["whichGroup", { lo: 6, hi: 10 }]]),
  L("1-6", 1, "هيا نعد! (من ٦ إلى ١٠)", "Let's Count! (from 6 to 10)", "count", [["count", { lo: 6, hi: 10 }], ["order", { lo: 6, hi: 10 }], ["numWord", { lo: 6, hi: 10 }]]),
  L("1-7", 1, "ما مكونات العدد ٦؟", "What Makes 6?", "make", [["makeNum", { n: 6 }], ["makeMore", { n: 6 }], ["count", { lo: 1, hi: 6 }]]),
  L("1-8", 1, "ما مكونات العدد ٧؟", "What Makes 7?", "make", [["makeNum", { n: 7 }], ["makeMore", { n: 7 }], ["count", { lo: 1, hi: 7 }]]),
  L("1-9", 1, "ما مكونات العدد ٨؟", "What Makes 8?", "make", [["makeNum", { n: 8 }], ["makeMore", { n: 8 }], ["count", { lo: 1, hi: 8 }]]),
  L("1-10", 1, "ما مكونات العدد ٩؟", "What Makes 9?", "make", [["makeNum", { n: 9 }], ["makeMore", { n: 9 }], ["count", { lo: 1, hi: 9 }]]),
  L("1-11", 1, "ما مكونات العدد ١٠؟", "What Makes 10?", "make", [["makeNum", { n: 10 }], ["makeMore", { n: 10 }], ["count", { lo: 1, hi: 10 }]]),
  L("1-12", 1, "هيا نقارن الأعداد", "Let's Compare Numbers", "compare", [["compare", { lo: 1, hi: 10 }], ["order", { lo: 1, hi: 10 }], ["numWord", { lo: 1, hi: 10 }]]),
  L("1-13", 1, "العدد صفر", "The Number Zero", "zero", [["zero", {}], ["zeroMore", {}], ["order", { lo: 0, hi: 5 }], ["numWord", { lo: 0, hi: 5 }], ["compare", { lo: 0, hi: 5 }]]),
  L("2-1", 2, "حدد الموقع", "What's the Position?", "position", [["position", {}], ["whereMore", {}], ["order", { lo: 1, hi: 10 }]]),
  L("2-2", 2, "أين هو؟", "Where Is It?", "whereis", [["whereIs", {}], ["whereMore", {}], ["position", {}]]),
  L("3-1", 3, "الجمع (الجزء الأول)", "Addition (Part 1)", "add", [["add", { lo: 1, hi: 5, cap: 10 }], ["add", { lo: 1, hi: 9, cap: 10 }], ["count", { lo: 1, hi: 10 }]]),
  L("3-2", 3, "الجمع (الجزء الثاني)", "Addition (Part 2)", "addstory", [["addStory", {}], ["add", { lo: 1, hi: 8, cap: 10 }], ["makeNum", { n: 10 }]]),
  L("3-3", 3, 'الجمع مع العدد صفر "٠"', 'Addition with Zero "0"', "addzero", [["addZero", {}], ["add", { lo: 0, hi: 9, cap: 10 }], ["count", { lo: 1, hi: 8 }]]),
  L("3-4", 3, "قصص الجمع", "Making Addition Stories", "addstory", [["storyAdd", {}], ["addStory", {}], ["add", { lo: 1, hi: 6, cap: 10 }]]),
  L("4-1", 4, "الطرح (الجزء الأول)", "Subtraction (Part 1)", "sub", [["sub", { cap: 10 }], ["subStory", { cap: 10 }], ["count", { lo: 1, hi: 10 }]]),
  L("4-2", 4, "الطرح (الجزء الثاني)", "Subtraction (Part 2)", "substory", [["subStory", { cap: 10 }], ["sub", { cap: 10 }], ["makeNum", { n: 10 }]]),
  L("4-3", 4, 'الطرح مع العدد صفر "٠"', 'Subtraction with Zero "0"', "subzero", [["subZero", {}], ["sub", { cap: 10 }], ["addZero", {}]]),
  L("4-4", 4, "ما الفرق؟", "What Is the Difference?", "diff", [["difference", {}], ["subStory", { cap: 10 }], ["compare", { lo: 1, hi: 10 }]]),
  L("4-5", 4, "قصص الطرح", "Making Subtraction Stories", "substory", [["storySub", {}], ["subStory", { cap: 10 }], ["sub", { cap: 10 }]]),
  L("5-1", 5, "أيهما أطول؟", "Which One Is Longer?", "length", [["longer", {}], ["lengthExtra", {}], ["blocks", {}], ["measure", {}]]),
  L("5-2", 5, "كيف يمكننا القياس؟", "How Can We Measure?", "measure", [["measure", {}], ["lengthExtra", {}], ["longer", {}], ["blocks", {}]]),
  L("5-3", 5, "هيا نقارن الأطوال", "Let's Compare Lengths", "blocks", [["blocks", {}], ["measure", {}], ["longer", {}], ["lengthExtra", {}]]),
  L("6-1", 6, "تمثيل البيانات بالصور", "Representing Data with Pictures", "data", [["dataCount", {}], ["count", { lo: 1, hi: 10 }], ["whichGroup", { lo: 1, hi: 8 }]]),
  L("6-2", 6, "ما نتعلمه من النتائج", "What We Learn from Results", "datamost", [["dataMost", {}], ["dataCount", {}], ["compare", { lo: 1, hi: 10 }]]),
  L("6-3", 6, "هيا نقارن النتائج", "Let's Compare Results", "datacompare", [["dataCompare", {}], ["dataMost", {}], ["sub", { cap: 10 }]]),
  L("7-1", 7, "الأعداد حتى ٢٠", "Numbers up to 20", "teens", [["teens", {}], ["tenAnd", {}], ["numWord", { lo: 11, hi: 20 }], ["order", { lo: 10, hi: 20 }], ["compare", { lo: 10, hi: 20 }]]),
  L("7-2", 7, "عشرة وعدد ما (من ١ إلى ١٠)", "Ten and Some Number (from 1 to 10)", "tenand", [["tenAnd", {}], ["teens", {}], ["numWord", { lo: 11, hi: 20 }], ["makeNum", { n: 10 }], ["addSub10", {}]]),
  L("7-3", 7, "خط الأعداد", "Number Line", "numline", [["numline", {}], ["teens", {}], ["compare", { lo: 1, hi: 20 }]]),
  L("7-4", 7, "جمع وطرح الأعداد (الجزء الأول)", "Adding and Subtracting Numbers (Part 1)", "addsub10", [["addSub10", {}], ["tenAnd", {}], ["add", { lo: 1, hi: 9, cap: 10 }]]),
  L("7-5", 7, "جمع وطرح الأعداد (الجزء الثاني)", "Adding and Subtracting Numbers (Part 2)", "addsubteen", [["addSubTeen", {}], ["addSub10", {}], ["numline", {}]]),
  L("7-6", 7, "الأعداد الأكبر من ٢٠", "Numbers Greater than 20", "over20", [["over20", {}], ["tenAnd", {}], ["order", { lo: 18, hi: 30 }]]),
  L("8-1", 8, "قراءة الوقت على الساعة", "Telling Time on a Clock", "clock", [["clock", {}], ["numWord", { lo: 1, hi: 12 }], ["order", { lo: 1, hi: 11 }]]),
  L("9-1", 9, "جمع ثلاثة أعداد", "Adding Three Numbers", "threeadd", [["threeAdd", {}], ["add", { lo: 1, hi: 9, cap: 10 }], ["count", { lo: 1, hi: 10 }]]),
  L("9-2", 9, "طرح ثلاثة أعداد", "Subtracting Three Numbers", "threesub", [["threeSub", {}], ["sub", { cap: 10 }], ["subStory", { cap: 10 }]]),
  L("9-3", 9, "الحساب باستخدام ثلاثة أعداد", "Calculating with Three Numbers", "threemixed", [["threeMixed", {}], ["threeAdd", {}], ["threeSub", {}], ["add", { lo: 1, hi: 9, cap: 10 }]])
];

/* ---------- build ---------- */
const LVN = {
  ar: ["البداية", "العدّ", "الأعداد", "التكوين", "المقارنة", "الجمع والطرح", "المزيد من التدريب", "التطبيق", "مراجعة", "التحدي"],
  en: ["Start", "Counting", "Numbers", "Making numbers", "Comparing", "Add and subtract", "More practice", "Applying", "Review", "Challenge"]
};
const SHORT = [];
const USED = new Set();
function build(lang) {
  CURLANG = lang;
  LESSONS.forEach(cfg => {
    const cands = [];
    cfg.fams.forEach(([f, p], fi) => { try { FAM[f](lang, Object.assign({ objs: cfg.objs }, p)).forEach(q => { q.fam = fi; cands.push(q); }); } catch (e) { throw new Error(cfg.id + " " + f + ": " + e.message); } });
    const seen = new Set(), clean = [];
    cands.forEach(q => {
      if (!q || !q.q || !q.e) return;
      if (q.o) { if (q.o.length !== 4 || new Set(q.o).size !== 4 || q.o.some(x => x == null || String(x).trim() === "")) return; }
      else if (!("t" in q)) return;
      const k = q.q.replace(/\s+/g, " ").trim();
      if (seen.has(k)) return; seen.add(k); clean.push(q);
    });
    const key = q => q.q.replace(/\s+/g, " ").trim();
    const fresh = clean.filter(q => !USED.has(key(q)));
    const reuse = clean.filter(q => USED.has(key(q)));
    const pick = [];
    const take = arr => arr.forEach(q => { if (pick.length < 100 && pick.indexOf(q) < 0) pick.push(q); });
    [1, 2, 3].forEach(h => take(shuf(fresh.filter(q => q.fam === 0 && q.h === h)).slice(0, 60)));
    [1, 2, 3].forEach(h => take(shuf(fresh.filter(q => q.fam !== 0 && q.h === h))));
    [1, 2, 3].forEach(h => take(shuf(fresh.filter(q => q.fam === 0 && q.h === h))));
    [1, 2, 3].forEach(h => take(shuf(reuse.filter(q => q.h === h))));
    if (pick.length < 100) SHORT.push(cfg.id + " pool=" + pick.length);
    const ord = [];
    [1, 2, 3].forEach(h => pick.filter(q => q.h === h).forEach(q => ord.push(q)));
    ord.forEach(q => USED.add(key(q)));
    const levels = [];
    for (let i = 0; i < 10; i++) levels.push({ name: LVN[lang][i], questions: ord.slice(i * 10, i * 10 + 10) });
    const ch = CH[cfg.ch - 1];
    const title = lang === "ar" ? cfg.ar : cfg.en;
    const intro = lang === "ar"
      ? "من كتاب الرياضيات للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل " + A(cfg.ch) + ": " + ch.ar + "، الدرس " + cfg.id.split("-").map(x => A(Number(x))).join("-") + ": " + title
      : "From the Mathematics book, Primary 1, First Term. Chapter " + cfg.ch + ": " + ch.en + ", Lesson " + cfg.id + ": " + title;
    const r = RULE[cfg.rule][lang];
    const ex = [];
    const fam0 = FAM[cfg.fams[0][0]](lang, Object.assign({ objs: cfg.objs }, cfg.fams[0][1] || {}));
    for (let i = 0; i < 3 && i < fam0.length; i++) {
      const q = fam0[i];
      const ans = q.o ? q.o[0] : (q.t ? (lang === "ar" ? "صحيح" : "true") : "");
      ex.push("<p><b>" + q.q + "</b><br>" + (lang === "ar" ? "الإجابة" : "Answer") + ": " + ans + ". " + q.e + "</p>");
    }
    const sections = [
      { icon: "📖", h: r[0], html: r[1] },
      { icon: "💡", h: lang === "ar" ? "أمثلة محلولة" : "Worked examples", html: ex.join("") },
      { icon: "✏️", h: lang === "ar" ? "كيف نتدرب" : "How to practise", html: lang === "ar"
        ? "<p>كل مستوى فيه ١٠ أسئلة، وكل سؤال فيه أربع إجابات واحدة منها صحيحة، ومع كل إجابة شرح.</p><p>اقرأ الشرح بعد كل سؤال، ثم انتقل إلى المستوى التالي.</p>"
        : "<p>Each level has 10 questions. Every question has four options, only one of them right, and an explanation.</p><p>Read the explanation after each question, then go on to the next level.</p>" }
    ];
    const terms = (TERMS[cfg.ch] || []).map(t => lang === "ar" ? { t: t[0], d: t[1] } : { t: t[2], d: t[3] });
    registerLesson({ id: (lang === "ar" ? "p1-math-" : "p1-me-") + cfg.id, title, lang, intro, sections, terms, levels });
  });
}

build(LANG);
})();
