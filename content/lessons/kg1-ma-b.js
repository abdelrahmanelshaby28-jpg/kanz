/* أسئلة مبنية على نص الدرس — ٢٨ ديسمبر ٢٠٢٦ */
(function(){var __g=(typeof window!=='undefined')?window:globalThis;__g.KG_GROUNDED_20261228 = {"kg1-me-8":[{"name":"Heavy or light?","questions":[{"q":"Which one is heavy?","o":["the elephant","the feather","the balloon","the flower"],"e":"الدرس: The elephant is heavy.","a":0},{"q":"Which one is light?","o":["the elephant","the feather","the car","the table"],"e":"الدرس: The feather is light.","a":1},{"q":"The feather is:","o":["heavy","a car","light","a table"],"e":"الدرس: 🪶 The feather is light.","a":2},{"q":"The elephant is:","o":["light","a balloon","a feather","heavy"],"e":"الدرس: 🐘 The elephant is heavy.","a":3},{"q":"The car is:","o":["heavy","light","a balloon","a feather"],"e":"الدرس: 🚗 The car is heavy.","a":0},{"q":"The balloon is:","o":["heavy","light","a car","an elephant"],"e":"الدرس: 🎈 the balloon is light.","a":1},{"q":"A table needs two hands because it is:","o":["light","small","heavy","a balloon"],"e":"الدرس: A table needs two hands because it is heavy.","a":2},{"q":"I carry a bag with:","o":["two hands","my foot","no hands","one hand"],"e":"الدرس: I carry a bag with one hand.","a":3},{"q":"A balloon is big but:","o":["light","heavy","small","a car"],"e":"الدرس: A balloon is big but light.","a":0},{"q":"A small rock can be:","o":["light","heavy","a balloon","a feather"],"e":"الدرس: A small rock can be heavy.","a":1}]},{"name":"What the words mean","questions":[{"q":"What does \"heavy\" mean?","o":["easy to carry","big","hard to carry","small"],"e":"كلمات الدرس: heavy = hard to carry.","a":2},{"q":"What does \"light\" mean?","o":["hard to carry","big","long","easy to carry"],"e":"كلمات الدرس: light = easy to carry.","a":3},{"q":"What does \"carry\" mean?","o":["hold and move","eat","colour","count"],"e":"كلمات الدرس: carry = hold and move.","a":0},{"q":"\"The elephant is heavy\" means:","o":["the elephant is easy to carry","the elephant is hard to carry","the elephant is small","the elephant is light"],"e":"الدرس: The elephant is heavy، أي أنه صعب الحمل.","a":1},{"q":"\"The feather is light\" means:","o":["the feather is hard to carry","the feather is heavy","the feather is easy to carry","the feather is big"],"e":"الدرس: The feather is light، أي أنه سهل الحمل.","a":2},{"q":"Big is not always:","o":["light","big","round","heavy"],"e":"الدرس: Big is not always heavy.","a":3},{"q":"A balloon is big but light. So big does not always mean:","o":["heavy","light","round","red"],"e":"الدرس: A balloon is big but light، فالكبير ليس دائمًا ثقيلًا.","a":0},{"q":"A small thing can be heavy. Example in the lesson:","o":["a balloon","a small rock","a feather","a bag"],"e":"الدرس: A small rock can be heavy.","a":1},{"q":"Which two words go together?","o":["big – heavy","light – car","heavy – light","heavy – balloon"],"e":"الدرس يعطي الزوج heavy – light، والكبير قد يكون خفيفًا.","a":2},{"q":"Which sentence is in the lesson?","o":["\"The car is light; the balloon is heavy.\"","\"The table is light.\"","\"The rock is easy to carry.\"","\"The car is heavy; the balloon is light.\""],"e":"قسم Heavy and light: 🚗 The car is heavy; 🎈 the balloon is light.","a":3}]},{"name":"Finish and compare","questions":[{"q":"Complete: An elephant is ...","o":["heavy","light","a feather","a balloon"],"e":"الدرس: An elephant is heavy.","a":0},{"q":"Complete: A feather is ...","o":["heavy","light","a car","a table"],"e":"الدرس: A feather is light.","a":1},{"q":"Complete: A table needs ... hands.","o":["one","three","two","no"],"e":"الدرس: A table needs two hands because it is heavy.","a":2},{"q":"Complete: I carry a bag with ... hand.","o":["two","three","no","one"],"e":"الدرس: I carry a bag with one hand.","a":3},{"q":"Complete: A balloon is big but ...","o":["light","heavy","small","a car"],"e":"الدرس: A balloon is big but light.","a":0},{"q":"Complete: A small rock can be ...","o":["light","heavy","a balloon","big"],"e":"الدرس: A small rock can be heavy.","a":1},{"q":"Which is heavy?","o":["the feather","the balloon","the table","the bag"],"e":"الدرس: A table needs two hands because it is heavy، أما الحقيبة فنحملها بيد واحدة.","a":2},{"q":"Which is light?","o":["the car","the table","the elephant","the balloon"],"e":"الدرس: the balloon is light.","a":3},{"q":"The car and the elephant are both:","o":["heavy","light","small","feathers"],"e":"الدرس: The car is heavy، وThe elephant is heavy.","a":0},{"q":"The feather and the balloon are both:","o":["heavy","light","cars","tables"],"e":"الدرس: The feather is light، وthe balloon is light.","a":1}]}]};})();
/* KG1 – الرياضيات: إضافات كتاب الوزارة (كراس الرياضيات ص 33–38)
   العدد صفر، تكوين 10 وإطار الخانات العشر، خط الأعداد — بالعربي واللغات،
   وكمان ثقيل/خفيف وأيام الأسبوع للغات عشان المسارين يبقوا متساويين. */
(() => {
  let seed = 606;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const pick = (arr, n, ...not) => shuf([...new Set(arr.filter(x => !not.includes(x)))]).slice(0, n);
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const D = (n, ar) => (ar ? AR(n) : String(n));
  const W = (n, ar) => (ar ? ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة"][n] : ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n]);
  const grp = (e, n) => n === 0 ? "—" : Array(n).fill(e).join(" ");
  function opt4(correct, pool) {
    const out = [correct];
    for (const x of shuf(pool)) { if (out.length >= 4) break; if (!out.includes(x)) out.push(x); }
    // لا نكمّل بخيار وهمي زي "?1": نكمّل بأعداد مجاورة من نفس مجال الدرس (٠–٢٠)، وإلا نسيب الخيارات اللي عندنا
    const toLatin = v => String(v).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    const s0 = String(correct), plain = toLatin(s0), v = /^[0-9]+$/.test(plain) ? Number(plain) : null;
    if (v !== null) {
      const arabic = /[٠-٩]/.test(s0);
      for (let d = 1; out.length < 4 && d <= 20; d++) for (const cand of [v - d, v + d]) {
        if (out.length >= 4) break;
        if (cand < 0 || cand > 20) continue;
        const str = arabic ? AR(cand) : String(cand);
        if (!out.includes(str)) out.push(str);
      }
    }
    return out;
  }
  function numOpts(correct, ar, lo, hi) {
    const out = [D(correct, ar)];
    for (let d = 1; out.length < 4 && d < 20; d++) [correct - d, correct + d].forEach(n => {
      if (out.length < 4 && n >= (lo === undefined ? 0 : lo) && n <= (hi === undefined ? 20 : hi) && !out.includes(D(n, ar))) out.push(D(n, ar));
    });
    return out;
  }
  function build(pools) {
    const seen = new Set();
    const clean = pools.map(([name, qs]) => [name, qs.filter(q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); return true; })]);
    const levels = []; for (let i = 0; i < 10; i++) levels.push({ name: clean[i] ? clean[i][0] : "مراجعة", questions: clean[i] ? clean[i][1].slice(0, 10) : [] });
    const left = clean.slice(0, 10).flatMap(([, qs]) => qs.slice(10)).concat(clean.slice(10).flatMap(([, qs]) => qs));
    for (const lv of levels) { while (lv.questions.length < 10 && left.length) lv.questions.push(left.shift()); }
    levels.forEach((lv, i) => { if (i === 9) lv.name = "التحدي الكبير"; });
    return levels;
  }
  function ensure(pools, fns, min) {
    const seen = new Set(); pools.forEach(([, qs]) => qs.forEach(q => seen.add(q.q)));
    let total = seen.size;
    for (const fn of fns) { if (total >= (min || 130)) break; for (const q of fn()) { if (seen.has(q.q)) continue; seen.add(q.q); total++; pools[pools.length - 1][1].push(q); } }
  }

  const q = (ar, a, b) => (ar ? a : b);
  function poolsZero(ar) {
    const n = x => D(x, ar), P = [];
    P.push([q(ar, "كم؟", "How many?"), ["🍎", "⭐", "🍌", "🍓", "🎈", "🐟", "🌙", "🚗", "🍇", "🍋"].map((e, i) => {
      const c = [0, 0, 1, 2, 3, 4, 0, 2, 1, 3][i];
      return C(q(ar, `كم ${e} هنا؟ `, `How many ${e}? `) + grp(e, c), numOpts(c, ar, 0, 6), n(c) + ".");
    })]);
    P.push([q(ar, "أين الصفر؟", "Where is zero?"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k =>
      C(q(ar, `أيّ مجموعة فيها صفر؟ (${k})`, `Which group shows zero? (${k})`), opt4(q(ar, "لا شيء", "none"), [n(k), n(k + 1), n(k + 2)]), q(ar, "الصفر يعني لا شيء.", "Zero means none.")))]);
    P.push([q(ar, "قبل وبعد", "Before and after"), [
      C(q(ar, "ما العدد الذي يأتي قبل ١؟", "What number comes before 1?"), numOpts(0, ar, 0, 5), n(0) + "."),
      C(q(ar, "ما العدد الذي يأتي بعد ٠؟", "What number comes after 0?"), numOpts(1, ar, 0, 5), n(1) + "."),
      C(q(ar, "أيّ عدد أصغر: ٠ أم ٢؟", "Which is smaller: 0 or 2?"), opt4(n(0), [n(2), n(3), n(4)]), n(0) + "."),
      C(q(ar, "أيّ عدد أكبر: ٠ أم ٣؟", "Which is bigger: 0 or 3?"), opt4(n(3), [n(0), n(1), n(2)]), n(3) + "."),
      C(q(ar, "هل ٠ أكبر من ٢؟", "Is 0 bigger than 2?"), opt4(q(ar, "لا", "No"), [q(ar, "نعم", "Yes"), q(ar, "أحيانًا", "Sometimes"), q(ar, "لا أعرف", "I don't know")]), q(ar, "لا، ٠ أصغر.", "No, 0 is smaller.")),
      C(q(ar, "٠ ثم ...", "0 then ..."), numOpts(1, ar, 0, 4), n(1) + "."),
      C(q(ar, "٠، ١، ٢، ٣، ...", "0, 1, 2, 3, ..."), numOpts(4, ar, 0, 6), n(4) + "."),
      C(q(ar, "٣، ٢، ١، ...", "3, 2, 1, ..."), numOpts(0, ar, 0, 4), n(0) + ".")
    ]]);
    P.push([q(ar, "كتابة الصفر", "Writing zero"), [
      C(q(ar, "كيف نكتب العدد صفر؟", "How do we write zero?"), opt4(n(0), [n(1), n(2), n(3)]), n(0) + "."),
      C(q(ar, "أيّ عدد يعني «لا شيء»؟", "Which number means none?"), opt4(n(0), [n(1), n(5), n(10)]), n(0) + "."),
      C(q(ar, "كم عدد أصابع اليد الفارغة؟", "How many fingers on an empty hand?"), numOpts(0, ar, 0, 5), n(0) + "."),
      C(q(ar, "الطبق فاضي، كم تفاحة فيه؟", "The plate is empty. How many apples?"), numOpts(0, ar, 0, 5), n(0) + "."),
      C(q(ar, "كم صفر في السطر: ٠ ٠ ٠ ؟", "How many zeros: 0 0 0 ?"), numOpts(3, ar, 0, 5), n(3) + ".")
    ]]);
    P.push([q(ar, "صح أم خطأ؟", "True or false?"), [
      T(q(ar, "الصفر يعني لا شيء.", "Zero means none."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "الصفر أكبر من ٣.", "Zero is bigger than 3."), false, q(ar, "خطأ، ٠ أصغر.", "No, 0 is smaller.")),
      T(q(ar, "٠ + ٢ = ٢", "0 + 2 = 2"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٠ + ٠ = ١", "0 + 0 = 1"), false, q(ar, "خطأ، = ٠", "No, = 0.")),
      T(q(ar, "الصفر يأتي قبل ١.", "Zero comes before 1."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "الصفر عدد.", "Zero is a number."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٥ + ٠ = ٥", "5 + 0 = 5"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٣ + ٠ = ٤", "3 + 0 = 4"), false, q(ar, "خطأ، = ٣", "No, = 3.")),
      T(q(ar, "٠ أصغر عدد.", "Zero is the smallest number."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "١ أصغر من ٠.", "1 is smaller than 0."), false, q(ar, "خطأ.", "No."))
    ]]);
    P.push([q(ar, "الجمع مع الصفر", "Adding zero"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k =>
      C(q(ar, `٠ + ${n(k)} = ؟`, `0 + ${n(k)} = ?`), numOpts(k, ar, 0, 10), `${n(0)} + ${n(k)} = ${n(k)}.`))]);
    P.push([q(ar, "العد من صفر", "Counting from zero"), [
      C(q(ar, "عُدّ: ٠، ١، ٢، ...", "Count: 0, 1, 2, ..."), numOpts(3, ar, 0, 5), n(3) + "."),
      C(q(ar, "عُدّ: ٠، ١، ٢، ٣، ...", "Count: 0, 1, 2, 3, ..."), numOpts(4, ar, 0, 6), n(4) + "."),
      C(q(ar, "عُدّ: ٠، ١، ٢، ٣، ٤، ...", "Count: 0, 1, 2, 3, 4, ..."), numOpts(5, ar, 0, 7), n(5) + "."),
      C(q(ar, "عُدّ تنازليًا: ٣، ٢، ١، ...", "Count down: 3, 2, 1, ..."), numOpts(0, ar, 0, 5), n(0) + "."),
      C(q(ar, "عُدّ تنازليًا: ٢، ١، ...", "Count down: 2, 1, ..."), numOpts(0, ar, 0, 4), n(0) + ".")
    ]]);
    P.push([q(ar, "أصغر عدد", "Smallest"), [1, 2, 3, 4, 5, 6, 7, 8].map(k =>
      C(q(ar, `ما أصغر عدد في: ٠، ${n(k)}، ${n(k + 1)}؟`, `What is the smallest: 0, ${n(k)}, ${n(k + 1)}?`), opt4(n(0), [n(k), n(k + 1), n(k + 2)]), n(0) + "."))]);
    P.push([q(ar, "الترتيب", "Ordering"), [
      C(q(ar, "رتّب من الأصغر: ٠، ١، ٢", "Order from smallest: 0, 1, 2"), opt4(q(ar, "٠، ١، ٢", "0, 1, 2"), [q(ar, "١، ٠، ٢", "1, 0, 2"), q(ar, "٢، ١، ٠", "2, 1, 0"), q(ar, "١، ٢، ٠", "1, 2, 0")]), "0, 1, 2."),
      C(q(ar, "رتّب من الأصغر: ٠، ٢، ٣", "Order from smallest: 0, 2, 3"), opt4(q(ar, "٠، ٢، ٣", "0, 2, 3"), [q(ar, "٢، ٠، ٣", "2, 0, 3"), q(ar, "٣، ٢، ٠", "3, 2, 0"), q(ar, "٢، ٣، ٠", "2, 3, 0")]), "0, 2, 3."),
      C(q(ar, "ما أول عدد في العد؟", "What is the first number when we count?"), opt4(n(0), [n(1), n(2), n(10)]), n(0) + "."),
      C(q(ar, "أيّ مجموعة فيها صفر نجوم؟", "Which group has zero stars?"), opt4(q(ar, "لا نجوم", "no stars"), [q(ar, "نجمة", "one star"), q(ar, "نجمتان", "two stars"), q(ar, "ثلاث نجوم", "three stars")]), q(ar, "لا نجوم = ٠", "No stars = 0."))
    ]]);
    P.push([q(ar, "التحدي", "Challenge"), []]);
    ensure(P, [
      () => [0, 1, 2, 3, 4].map(k => C(q(ar, `كم نجمة؟ ${grp("⭐", k)}`, `How many stars? ${grp("⭐", k)}`), numOpts(k, ar, 0, 6), n(k) + ".")),
      () => [0, 1, 2, 3].map(k => T(q(ar, `عدد النجوم هنا ${n(k)}: ${grp("⭐", k)}`, `There are ${n(k)} stars: ${grp("⭐", k)}`), true, q(ar, "صح.", "Yes.")))
    ], 130);
    return P;
  }

  function poolsTens(ar) {
    const n = x => D(x, ar), P = [];
    const frame = k => "⚫".repeat(k) + "⬜".repeat(10 - k);
    P.push([q(ar, "كم في إطار العشرة؟", "How many in the ten-frame?"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k =>
      C(q(ar, `إطار الخانات العشر: ${frame(k)} — كم دائرة؟`, `Ten-frame: ${frame(k)} — how many dots?`), numOpts(k, ar, 0, 10), n(k) + "."))]);
    P.push([q(ar, "كم يتبقى للعشرة؟", "How many more to make 10?"), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k =>
      C(q(ar, `معك ${n(k)}، كم تحتاج ليكمل ١٠؟`, `You have ${n(k)}. How many more to make 10?`), numOpts(10 - k, ar, 0, 10), `${n(k)} + ${n(10 - k)} = ${n(10)}.`))]);
    P.push([q(ar, "أكمل للعشرة", "Make ten"), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k =>
      C(q(ar, `${n(k)} و ... = ١٠`, `${n(k)} and ... = 10`), numOpts(10 - k, ar, 0, 10), `${n(k)} + ${n(10 - k)} = ${n(10)}.`))]);
    P.push([q(ar, "أيّ زوج يكوّن ١٠؟", "Which pair makes 10?"), [[1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [6, 4], [7, 3], [8, 2], [9, 1], [10, 0]].map(([a, b]) =>
      C(q(ar, "أيّ جمع ناتجه ١٠؟", "Which sum makes 10?"), opt4(`${n(a)} + ${n(b)}`, [`${n(a)} + ${n(b + 1)}`, `${n(Math.max(0, a - 1))} + ${n(b)}`, `${n(a + 1)} + ${n(b)}`]), `${n(a)} + ${n(b)} = ${n(10)}.`))]);
    P.push([q(ar, "الجمع", "Adding"), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k =>
      C(`${n(k)} + ${n(10 - k)} = ؟`, numOpts(10, ar, 0, 12), `${n(k)} + ${n(10 - k)} = ${n(10)}.`))]);
    P.push([q(ar, "الطرح من عشرة", "Taking from ten"), [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k =>
      C(`${n(10)} − ${n(k)} = ؟`, numOpts(10 - k, ar, 0, 10), `${n(10)} − ${n(k)} = ${n(10 - k)}.`))]);
    P.push([q(ar, "صح أم خطأ؟", "True or false?"), [
      T(q(ar, "٥ + ٥ = ١٠", "5 + 5 = 10"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٤ + ٦ = ١٠", "4 + 6 = 10"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٣ + ٨ = ١٠", "3 + 8 = 10"), false, q(ar, "خطأ، = ١١", "No, = 11.")),
      T(q(ar, "إطار الخانات العشر فيه ١٠ خانات.", "A ten-frame has 10 boxes."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٧ + ٣ = ١٠", "7 + 3 = 10"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "١٠ − ٤ = ٦", "10 - 4 = 6"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٢ + ٢ = ١٠", "2 + 2 = 10"), false, q(ar, "خطأ، = ٤", "No, = 4.")),
      T(q(ar, "٩ + ١ = ١٠", "9 + 1 = 10"), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٦ + ٤ = ٩", "6 + 4 = 9"), false, q(ar, "خطأ، = ١٠", "No, = 10.")),
      T(q(ar, "الإطار الكامل فيه ١٠.", "A full ten-frame has 10."), true, q(ar, "صح.", "Yes."))
    ]]);
    P.push([q(ar, "الإطار الكامل", "The full frame"), [
      C(q(ar, "الإطار الكامل فيه كم دائرة؟", "How many dots in a full ten-frame?"), numOpts(10, ar, 0, 12), n(10) + "."),
      C(q(ar, "الإطار فاضي، كم دائرة؟", "An empty ten-frame has how many dots?"), numOpts(0, ar, 0, 5), n(0) + "."),
      C(q(ar, "إطار فيه ٥، كم خانة فاضية؟", "A frame has 5. How many empty boxes?"), numOpts(5, ar, 0, 10), n(5) + "."),
      C(q(ar, "إطار فيه ٨، كم خانة فاضية؟", "A frame has 8. How many empty boxes?"), numOpts(2, ar, 0, 10), n(2) + "."),
      C(q(ar, "كم خانة في إطار الخانات العشر؟", "How many boxes in a ten-frame?"), numOpts(10, ar, 0, 12), n(10) + ".")
    ]]);
    P.push([q(ar, "أيّ إطار فيه ١٠؟", "Which frame has 10?"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k =>
      C(q(ar, "أيّ إطار فيه ١٠ دوائر؟", "Which frame has 10 dots?"), opt4("⚫⚫⚫⚫⚫⚫⚫⚫⚫⚫", [frame(k), frame(Math.max(0, k - 1)), frame(k % 10)]), q(ar, "الإطار الكامل = ١٠", "A full frame = 10.")))]);
    P.push([q(ar, "التحدي", "Challenge"), []]);
    ensure(P, [
      () => [1, 2, 3, 4, 5].map(k => C(q(ar, `${n(k)} + ${n(10 - k)} = ؟ (إطار)`, `${n(k)} + ${n(10 - k)} = ? (frame)`), numOpts(10, ar, 0, 12), n(10) + ".")),
      () => [6, 7, 8, 9].map(k => C(q(ar, `١٠ − ${n(k)} = ؟ (إطار)`, `10 - ${n(k)} = ? (frame)`), numOpts(10 - k, ar, 0, 10), n(10 - k) + "."))
    ], 130);
    return P;
  }
  function poolsLine(ar) {
    const n = x => D(x, ar), P = [];
    const line = (a, b) => { let s = []; for (let i = a; i <= b; i++) s.push(n(i)); return s.join(" - "); };
    P.push([q(ar, "بعد العدد", "After"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k =>
      C(q(ar, `على خط الأعداد: ${line(0, 10)} — ما العدد الذي يأتي بعد ${n(k)}؟`, `On the number line: ${line(0, 10)} — what comes after ${n(k)}?`), numOpts(k + 1, ar, 0, 12), n(k + 1) + "."))]);
    P.push([q(ar, "قبل العدد", "Before"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k =>
      C(q(ar, `ما العدد الذي يأتي قبل ${n(k)}؟`, `What comes before ${n(k)}?`), numOpts(k - 1, ar, 0, 10), n(k - 1) + "."))]);
    P.push([q(ar, "بين عددين", "Between"), [[1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 8], [7, 9], [8, 10]].map(([a, b]) =>
      C(q(ar, `ما العدد الذي بين ${n(a)} و${n(b)}؟`, `What number is between ${n(a)} and ${n(b)}?`), numOpts(a + 1, ar, 0, 12), n(a + 1) + "."))]);
    P.push([q(ar, "قفزة واحدة", "One jump"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k =>
      C(q(ar, `نقف من ${n(k)} قفزة واحدة، نصل إلى ...؟`, `One jump from ${n(k)} lands on ...?`), numOpts(k + 1, ar, 0, 12), n(k + 1) + "."))]);
    P.push([q(ar, "قفزتان", "Two jumps"), [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k =>
      C(q(ar, `نقف من ${n(k)} قفزتين، نصل إلى ...؟`, `Two jumps from ${n(k)} land on ...?`), numOpts(k + 2, ar, 0, 12), n(k + 2) + "."))]);
    P.push([q(ar, "الأقرب للصفر", "Closest to zero"), [[1, 5], [2, 6], [3, 8], [1, 4], [2, 9], [4, 7], [3, 6], [5, 10]].map(([a, b]) =>
      C(q(ar, `أيّ عدد أقرب إلى الصفر: ${n(a)} أم ${n(b)}؟`, `Which is closer to zero: ${n(a)} or ${n(b)}?`), opt4(n(a), [n(b), n(b + 1), n(a + 2)]), n(a) + "."))]);
    P.push([q(ar, "الترتيب على الخط", "Order on the line"), [[1, 2, 3], [2, 3, 4], [3, 4, 5], [4, 5, 6], [5, 6, 7], [6, 7, 8], [1, 3, 5], [2, 4, 6]].map(t => {
      const s = t.slice().sort((a, b) => a - b).map(n).join("، ");
      return C(q(ar, `رتّب من الأصغر: ${t.map(n).join("، ")}`, `Order from smallest: ${t.map(n).join(", ")}`), opt4(s, [t.slice().reverse().map(n).join("، "), [t[1], t[0], t[2]].map(n).join("، "), [t[2], t[0], t[1]].map(n).join("، ")]), s);
    })]);
    P.push([q(ar, "العد بالقفز", "Skip counting"), [
      C(q(ar, "اقفز اثنين: ٢، ٤، ٦، ...", "Skip by two: 2, 4, 6, ..."), numOpts(8, ar, 0, 12), n(8) + "."),
      C(q(ar, "اقفز اثنين: ١، ٣، ٥، ...", "Skip by two: 1, 3, 5, ..."), numOpts(7, ar, 0, 12), n(7) + "."),
      C(q(ar, "اقفز اثنين: ٢، ٤، ...", "Skip by two: 2, 4, ..."), numOpts(6, ar, 0, 12), n(6) + "."),
      C(q(ar, "اقفز خمسة: ٥، ١٠، ...", "Skip by five: 5, 10, ..."), numOpts(15, ar, 0, 20), n(15) + "."),
      C(q(ar, "اقفز عشرة: ١٠، ٢٠، ...", "Skip by ten: 10, 20, ..."), numOpts(30, ar, 0, 40), n(30) + ".")
    ]]);
    P.push([q(ar, "كم خطوة؟", "How many steps?"), [[1, 4], [2, 5], [3, 6], [0, 3], [4, 7], [1, 6], [5, 9], [2, 7]].map(([a, b]) =>
      C(q(ar, `كم خطوة من ${n(a)} إلى ${n(b)}؟`, `How many steps from ${n(a)} to ${n(b)}?`), numOpts(b - a, ar, 0, 12), n(b - a) + "."))]);
    P.push([q(ar, "صح أم خطأ؟", "True or false?"), [
      T(q(ar, "على خط الأعداد الأعداد بتزيد من الشمال لليمين.", "On the number line numbers grow to the right."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٥ يأتي قبل ٤ على خط الأعداد.", "5 comes before 4 on the number line."), false, q(ar, "خطأ، ٤ قبل ٥.", "No, 4 comes before 5.")),
      T(q(ar, "بعد ٩ يأتي ١٠.", "After 9 comes 10."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "قبل ١ يأتي ٠.", "Before 1 comes 0."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "بين ٣ و٥ يأتي ٤.", "Between 3 and 5 comes 4."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٨ أصغر من ٣.", "8 is smaller than 3."), false, q(ar, "خطأ.", "No.")),
      T(q(ar, "العدد الأقرب للصفر هو ١.", "1 is the closest to zero."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "قفزتان من ٣ نصل إلى ٦.", "Two jumps from 3 land on 6."), false, q(ar, "خطأ، نصل إلى ٥.", "No, we land on 5.")),
      T(q(ar, "١٠ أكبر عدد في الخط من ٠ إلى ١٠.", "10 is the biggest on the line 0 to 10."), true, q(ar, "صح.", "Yes.")),
      T(q(ar, "٤ يأتي بعد ٥.", "4 comes after 5."), false, q(ar, "خطأ.", "No."))
    ]]);
    P.push([q(ar, "التحدي", "Challenge"), []]);
    ensure(P, [
      () => [0, 1, 2, 3, 4, 5].map(k => C(q(ar, `على خط الأعداد ٠ إلى ١٠: أيّ عدد بعد ${n(k)}؟`, `Number line 0 to 10: what comes after ${n(k)}?`), numOpts(k + 1, ar, 0, 12), n(k + 1) + ".")),
      () => [1, 2, 3, 4, 5, 6].map(k => T(q(ar, `${n(k)} يأتي بعد ${n(k - 1)}.`, `${n(k)} comes after ${n(k - 1)}.`), true, q(ar, "صح.", "Yes.")))
    ], 130);
    return P;
  }
  const PAIRS = [["elephant", "🐘", "feather", "🪶"], ["car", "🚗", "bicycle", "🚲"], ["book", "📖", "paper", "📄"], ["rock", "🪨", "leaf", "🍃"], ["table", "🪵", "cup", "🥤"], ["bag", "🎒", "balloon", "🎈"], ["chair", "🪑", "pencil", "✏️"], ["melon", "🍉", "grape", "🍇"], ["shoe", "👞", "sock", "🧦"], ["television", "📺", "remote", "🎛️"]];
  function poolsHeavy() {
    const P = [];
    P.push(["Which is heavier?", PAIRS.map(([a, ea, b, eb]) => C(`Which is heavier: ${a} ${ea} or ${b} ${eb}?`, opt4(a, [b, "a leaf", "a balloon"]), `${a} is heavier than ${b}.`))]);
    P.push(["Which is lighter?", PAIRS.map(([a, ea, b, eb]) => C(`Which is lighter: ${a} ${ea} or ${b} ${eb}?`, opt4(b, [a, "a rock", "a table"]), `${b} is lighter than ${a}.`))]);
    P.push(["True or false?", [
      T("An elephant is heavier than a feather.", true, "Yes."), T("A feather is heavier than a rock.", false, "No, a rock is heavier."),
      T("A car is heavier than a bicycle.", true, "Yes."), T("A balloon is heavier than a bag.", false, "No, a balloon is light."),
      T("A table is heavier than a cup.", true, "Yes."), T("A pencil is heavier than a chair.", false, "No, a chair is heavier."),
      T("We can carry a balloon with one hand.", true, "Yes."), T("We can carry an elephant with one hand.", false, "No."),
      T("Heavy things are hard to carry.", true, "Yes."), T("Light things are hard to carry.", false, "No, they are easy.")
    ]]);
    P.push(["Order by weight", [[["elephant", "cat", "feather"], "elephant, cat, feather"], [["car", "bicycle", "balloon"], "car, bicycle, balloon"], [["table", "chair", "pencil"], "table, chair, pencil"], [["rock", "leaf", "paper"], "rock, leaf, paper"]].map(([t, s]) =>
      C(`Order from heaviest to lightest: ${t.join(", ")}`, opt4(s, [t.slice().reverse().join(", "), [t[1], t[0], t[2]].join(", "), [t[0], t[2], t[1]].join(", ")]), `Heaviest first: ${s}.`))]);
    P.push(["One hand or two?", [["balloon", "one hand"], ["feather", "one hand"], ["pencil", "one hand"], ["cup", "one hand"], ["chair", "two hands"], ["table", "two hands"], ["bag", "one hand"], ["rock", "two hands"]].map(([o, h]) =>
      C(`Can we carry a ${o} with ${h}?`, opt4("yes", ["no", "only with a car", "we cannot"]), `A ${o}: ${h}.`))]);
    P.push(["Heavy or light?", [["feather", "light"], ["elephant", "heavy"], ["balloon", "light"], ["rock", "heavy"], ["leaf", "light"], ["car", "heavy"], ["paper", "light"], ["table", "heavy"]].map(([o, w]) =>
      C(`Is a ${o} heavy or light?`, opt4(w, [w === "heavy" ? "light" : "heavy", "both", "neither"]), `A ${o} is ${w}.`))]);
    P.push(["Big or heavy?", [
      C("A big balloon is ...", opt4("light", ["heavy", "hard", "cold"]), "A balloon is big but light."),
      C("A small rock is ...", opt4("heavy", ["light", "soft", "hot"]), "A small rock can be heavy."),
      C("Is big always heavy?", opt4("no", ["yes", "always", "sometimes yes always"]), "No: a balloon is big and light."),
      C("Is small always light?", opt4("no", ["yes", "always", "never"]), "No: a small rock can be heavy.")
    ]]);
    P.push(["Which one is heavy?", [["rock", "🪨"], ["balloon", "🎈"], ["elephant", "🐘"], ["table", "🪵"], ["cup", "🥤"], ["chair", "🪑"], ["pencil", "✏️"], ["car", "🚗"], ["bicycle", "🚲"]].map(([o, e]) =>
      C(`Which is heavy: ${e} ${o} or a feather?`, opt4(o, ["feather", "a leaf", "a balloon"]), `${o} is heavier than a feather.`))]);
    P.push(["Finish the sentence", [
      C("The elephant is ...", opt4("heavy", ["light", "small", "soft"]), "An elephant is heavy."),
      C("The feather is ...", opt4("light", ["heavy", "big", "hard"]), "A feather is light."),
      C("I carry the bag with ...", opt4("my hand", ["my foot", "my ear", "my nose"]), "We carry a bag with our hand."),
      C("The table is ... to carry.", opt4("hard", ["easy", "fun", "nice"]), "A table is heavy, so it is hard to carry.")
    ]]);
    P.push(["Big challenge", []]);
    ensure(P, [
      () => PAIRS.map(([a, ea, b, eb]) => C(`Which is heavier: ${b} ${eb} or ${a} ${ea}?`, opt4(a, [b, "a leaf", "a balloon"]), `${a} is heavier.`)),
      () => PAIRS.map(([a, ea, b, eb]) => T(`${a} is heavier than ${b}.`, true, "Yes."))
    ], 130);
    return P;
  }
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function poolsDays() {
    const P = [];
    P.push(["The day after", DAYS.map((d, i) => C(`Which day comes after ${d}?`, opt4(DAYS[(i + 1) % 7], [DAYS[(i + 2) % 7], DAYS[(i + 3) % 7], DAYS[(i + 4) % 7]]), `${DAYS[(i + 1) % 7]} comes after ${d}.`))]);
    P.push(["The day before", DAYS.map((d, i) => C(`Which day comes before ${d}?`, opt4(DAYS[(i + 6) % 7], [DAYS[(i + 5) % 7], DAYS[(i + 4) % 7], DAYS[(i + 3) % 7]]), `${DAYS[(i + 6) % 7]} comes before ${d}.`))]);
    P.push(["First and last", [
      C("What is the first day of the week?", opt4("Sunday", ["Saturday", "Monday", "Friday"]), "The week starts on Sunday."),
      C("What is the last day of the week?", opt4("Saturday", ["Sunday", "Monday", "Friday"]), "The week ends on Saturday."),
      C("How many days are in a week?", opt4("seven", ["five", "six", "ten"]), "A week has seven days."),
      C("Which day comes after Saturday?", opt4("Sunday", ["Monday", "Friday", "Tuesday"]), "After Saturday comes Sunday."),
      C("Which day comes before Sunday?", opt4("Saturday", ["Monday", "Friday", "Thursday"]), "Before Sunday comes Saturday.")
    ]]);
    P.push(["School days and weekend", [
      C("Which days are the weekend?", opt4("Friday and Saturday", ["Sunday and Monday", "Monday and Tuesday", "Wednesday and Thursday"]), "In Egypt the weekend is Friday and Saturday."),
      C("Do we go to school on Friday?", opt4("no", ["yes", "sometimes", "always"]), "Friday is a weekend day."),
      C("Do we go to school on Monday?", opt4("yes", ["no", "never", "only at night"]), "Monday is a school day."),
      C("How many school days are in the week?", opt4("five", ["seven", "two", "three"]), "Sunday to Thursday: five days.")
    ]]);
    P.push(["True or false?", [
      T("A week has seven days.", true, "Yes."), T("Monday comes after Sunday.", true, "Yes."), T("Friday comes before Thursday.", false, "No, after."),
      T("Saturday is the last day of the week.", true, "Yes."), T("There are ten days in a week.", false, "No, seven."),
      T("Wednesday is a school day.", true, "Yes."), T("Sunday comes before Monday.", true, "Yes."), T("Tuesday comes after Wednesday.", false, "No, before.")
    ]]);
    P.push(["Counting days", [
      C("Sunday, Monday, ... what comes next?", opt4("Tuesday", ["Wednesday", "Friday", "Saturday"]), "Next is Tuesday."),
      C("Monday, Tuesday, ... what comes next?", opt4("Wednesday", ["Thursday", "Sunday", "Friday"]), "Next is Wednesday."),
      C("How many days from Sunday to Thursday?", opt4("five", ["four", "six", "seven"]), "Sunday to Thursday: five."),
      C("How many weekend days?", opt4("two", ["one", "three", "five"]), "Friday and Saturday: two."),
      C("Thursday, Friday, ... what comes next?", opt4("Saturday", ["Sunday", "Monday", "Tuesday"]), "Next is Saturday.")
    ]]);
    P.push(["Today and tomorrow", [
      C("Today is Monday. What is tomorrow?", opt4("Tuesday", ["Sunday", "Wednesday", "Friday"]), "Tomorrow is Tuesday."),
      C("Today is Thursday. What is tomorrow?", opt4("Friday", ["Wednesday", "Saturday", "Sunday"]), "Tomorrow is Friday."),
      C("Today is Saturday. What is tomorrow?", opt4("Sunday", ["Friday", "Monday", "Tuesday"]), "Tomorrow is Sunday."),
      C("Today is Tuesday. What was yesterday?", opt4("Monday", ["Wednesday", "Sunday", "Friday"]), "Yesterday was Monday."),
      C("Today is Friday. What was yesterday?", opt4("Thursday", ["Saturday", "Wednesday", "Sunday"]), "Yesterday was Thursday.")
    ]]);
    P.push(["Big challenge", []]);
    ensure(P, [
      () => DAYS.map((d, i) => C(`Which day comes two days after ${d}?`, opt4(DAYS[(i + 2) % 7], [DAYS[(i + 1) % 7], DAYS[(i + 3) % 7], DAYS[(i + 4) % 7]]), `${DAYS[(i + 2) % 7]}.`)),
      () => DAYS.map(d => T(`${d} is a day of the week.`, true, "Yes."))
    ], 130);
    return P;
  }
  function numPad(ar, hi) {
    const n = x => D(x, ar);
    return [
      () => { const out = []; for (let a = 0; a <= hi; a++) for (let b = a + 1; b <= hi; b++) out.push(C(q(ar, `أيّ عدد أكبر: ${n(a)} أم ${n(b)}؟`, `Which is bigger: ${n(a)} or ${n(b)}?`), opt4(n(b), [n(a), n(Math.max(0, a - 1)), n(b + 1)]), `${n(b)}.`)); return out; },
      () => { const out = []; for (let a = 0; a <= hi; a++) for (let b = a + 1; b <= hi; b++) out.push(C(q(ar, `أيّ عدد أصغر: ${n(a)} أم ${n(b)}؟`, `Which is smaller: ${n(a)} or ${n(b)}?`), opt4(n(a), [n(b), n(b + 1), n(Math.max(0, a + 1))]), `${n(a)}.`)); return out; },
      () => { const out = []; for (let a = 0; a <= hi; a++) for (let b = 0; a + b <= hi; b++) out.push(C(`${n(a)} + ${n(b)} = ؟`, numOpts(a + b, ar, 0, 12), `${n(a)} + ${n(b)} = ${n(a + b)}.`)); return out; }
    ];
  }
  function heavyPad() {
    return [
      () => PAIRS.map(([a, ea, b, eb]) => C(`Which is heavier: ${b} ${eb} or ${a} ${ea}?`, opt4(a, [b, "a leaf", "a balloon"]), `${a} is heavier.`)),
      () => PAIRS.map(([a, ea, b, eb]) => C(`Which is lighter: ${b} ${eb} or ${a} ${ea}?`, opt4(b, [a, "a rock", "a table"]), `${b} is lighter.`)),
      () => PAIRS.map(([a, ea, b, eb]) => T(`${b} is lighter than ${a}.`, true, "Yes.")),
      () => PAIRS.map(([a, ea, b, eb]) => T(`${b} is heavier than ${a}.`, false, `No, ${a} is heavier.`))
    ];
  }
  function daysPad() {
    return [
      () => DAYS.map(d => C(`What is the first letter of ${d}?`, opt4(d[0], pick(DAYS.map(x => x[0]).filter(x => x !== d[0]), 3)), `${d} starts with ${d[0]}.`)),
      () => DAYS.map(d => C(`How many letters are in ${d}?`, opt4(String(d.length), ["5", "6", "7", "8", "9", "10"].filter(n => n !== String(d.length))), `${d} has ${d.length} letters.`)),
      () => DAYS.map((d, i) => C(`Which number day of the week is ${d}?`, opt4(String(i + 1), ["1", "2", "3", "4", "5", "6", "7"].filter(n => n !== String(i + 1))), `${d} is day ${i + 1}.`)),
      () => DAYS.map(d => T(`${d} is a day of the week.`, true, "Yes.")),
      () => DAYS.map((d, i) => C(`Which day comes three days after ${d}?`, opt4(DAYS[(i + 3) % 7], [DAYS[(i + 1) % 7], DAYS[(i + 2) % 7], DAYS[(i + 4) % 7]]), `${DAYS[(i + 3) % 7]}.`)),
      () => DAYS.map((d, i) => C(`Which day comes two days before ${d}?`, opt4(DAYS[(i + 5) % 7], [DAYS[(i + 6) % 7], DAYS[(i + 4) % 7], DAYS[(i + 3) % 7]]), `${DAYS[(i + 5) % 7]}.`)),
      () => DAYS.map((d, i) => T(`${d} is a school day.`, i !== 5 && i !== 6, (i === 5 || i === 6) ? `${d} is a weekend day.` : `${d} is a school day.`)),
      () => DAYS.map((d, i) => C(`Today is ${d}. What is the day after tomorrow?`, opt4(DAYS[(i + 2) % 7], [DAYS[(i + 1) % 7], DAYS[(i + 3) % 7], DAYS[(i + 4) % 7]]), `${DAYS[(i + 2) % 7]}.`))
    ];
  }
  function mk(id, ar, title, intro, sections, terms, pools) {
    if (id === "kg1-me-8") ensure(pools, heavyPad(), 140);
    else if (id === "kg1-me-12") ensure(pools, daysPad(), 140);
    else ensure(pools, numPad(ar, 10), 200);
    const levels = build(pools);
    if (!ar) levels[9].name = "Big challenge";
    registerLesson({ id, lang: ar ? undefined : "en", title, intro, sections, terms, levels: (KG_GROUNDED_20261228[id] || levels) });
  }
  mk("kg1-ma-10", true, "العدد صفر",
    "الصفر عدد يعني «لا شيء». نكتبه ٠، ويأتي قبل الواحد، ولو جمعناه بأي عدد لا يغيّره. 0️⃣",
    [{ icon: "0️⃣", h: "الصفر يعني لا شيء", html: "<p>لو الطبق فاضي، عدد التفاح فيه <b>٠</b>. الصفر عدد نكتبه ونقرأه.</p>" },
     { icon: "🔢", h: "مكان الصفر", html: "<p>الصفر يأتي <b>قبل</b> ١: ٠ – ١ – ٢ – ٣ … وهو أصغر عدد.</p>" },
     { icon: "➕", h: "الجمع مع الصفر", html: "<p>٠ + ٥ = ٥، و٥ + ٠ = ٥. الصفر لا يغيّر الناتج.</p>" }],
    [{ t: "صفر", d: "عدد يعني لا شيء" }, { t: "لا شيء", d: "فاضي تمامًا" }, { t: "أصغر", d: "الأقل" }],
    poolsZero(true));
  mk("kg1-ma-11", true, "تكوين العدد ١٠ وإطار الخانات العشر",
    "إطار الخانات العشر فيه ١٠ خانات. نكوّن العدد ١٠ بطريقتين: ٥ و٥، أو ٦ و٤، أو ٧ و٣… 🔟",
    [{ icon: "🔟", h: "إطار الخانات العشر", html: "<p>الإطار فيه <b>١٠ خانات</b> في صفين، كل صف ٥. نملأ الخانات بدوائر ونعدّ.</p>" },
     { icon: "➕", h: "تكوين العشرة", html: "<p>١+٩، ٢+٨، ٣+٧، ٤+٦، ٥+٥ — كلها تساوي <b>١٠</b>.</p>" },
     { icon: "➖", h: "الطرح من عشرة", html: "<p>١٠ − ٣ = ٧، و١٠ − ٦ = ٤.</p>" }],
    [{ t: "إطار الخانات العشر", d: "إطار فيه ١٠ خانات" }, { t: "أكوّن", d: "أجمع عددين ليصيرا عشرة" }, { t: "أكمل", d: "أضيف الناقص" }],
    poolsTens(true));
  mk("kg1-ma-12", true, "خط الأعداد",
    "خط الأعداد صف من الأعداد بالترتيب: ٠ – ١ – ٢ – ٣ … نستخدمه لمعرفة الذي قبل والذي بعد، والقفزات. 📏",
    [{ icon: "📏", h: "خط الأعداد", html: "<p style='font-size:1.3em;text-align:center'>٠ – ١ – ٢ – ٣ – ٤ – ٥ – ٦ – ٧ – ٨ – ٩ – ١٠</p>" },
     { icon: "➡️", h: "قبل وبعد", html: "<p>قبل ٤ هو ٣، وبعد ٤ هو ٥. وبين ٣ و٥ هو ٤.</p>" },
     { icon: "🐰", h: "القفز على الخط", html: "<p>من ٣ نقفزة واحدة نصل ٤، وبقفزتين نصل ٥.</p>" }],
    [{ t: "خط الأعداد", d: "صف الأعداد بالترتيب" }, { t: "قفزة", d: "خطوة على الخط" }, { t: "بين", d: "في الوسط" }],
    poolsLine(true));
  mk("kg1-me-8", false, "Heavy and light",
    "Some things are heavy and some are light. An elephant is heavy; a feather is light. ⚖️",
    [{ icon: "⚖️", h: "Heavy and light", html: "<ul><li>🐘 The elephant is <b>heavy</b>.</li><li>🪶 The feather is <b>light</b>.</li><li>🚗 The car is heavy; 🎈 the balloon is light.</li></ul>" },
     { icon: "✋", h: "We can feel it", html: "<p>I carry a bag with <b>one hand</b>. A table needs <b>two hands</b> because it is heavy.</p>" },
     { icon: "🤔", h: "Big is not always heavy", html: "<p>A balloon is big but light. A small rock can be heavy.</p>" }],
    [{ t: "heavy", d: "hard to carry" }, { t: "light", d: "easy to carry" }, { t: "carry", d: "hold and move" }],
    poolsHeavy());
  mk("kg1-me-9", false, "Zero",
    "Zero means none. We write it 0, it comes before 1, and adding zero does not change a number. 0️⃣",
    [{ icon: "0️⃣", h: "Zero means none", html: "<p>An empty plate has <b>0</b> apples.</p>" },
     { icon: "🔢", h: "Where is zero?", html: "<p>0 – 1 – 2 – 3 … Zero comes before one and it is the smallest number.</p>" },
     { icon: "➕", h: "Adding zero", html: "<p>0 + 5 = 5 and 5 + 0 = 5.</p>" }],
    [{ t: "zero", d: "none" }, { t: "none", d: "nothing" }, { t: "smallest", d: "the least" }],
    poolsZero(false));
  mk("kg1-me-10", false, "Making 10 and the ten-frame",
    "A ten-frame has 10 boxes. We make 10 in pairs: 5 and 5, 6 and 4, 7 and 3… 🔟",
    [{ icon: "🔟", h: "The ten-frame", html: "<p>Ten boxes in two rows of five. Fill them with dots and count.</p>" },
     { icon: "➕", h: "Making ten", html: "<p>1+9, 2+8, 3+7, 4+6, 5+5 all make <b>10</b>.</p>" },
     { icon: "➖", h: "Taking from ten", html: "<p>10 − 3 = 7 and 10 − 6 = 4.</p>" }],
    [{ t: "ten-frame", d: "a frame with 10 boxes" }, { t: "make ten", d: "add two numbers to get 10" }, { t: "more", d: "what we still need" }],
    poolsTens(false));
  mk("kg1-me-11", false, "The number line",
    "A number line shows numbers in order: 0 – 1 – 2 – 3 … We use it for before, after and jumps. 📏",
    [{ icon: "📏", h: "The number line", html: "<p style='font-size:1.2em;text-align:center'>0 – 1 – 2 – 3 – 4 – 5 – 6 – 7 – 8 – 9 – 10</p>" },
     { icon: "➡️", h: "Before and after", html: "<p>Before 4 is 3. After 4 is 5. Between 3 and 5 is 4.</p>" },
     { icon: "🐰", h: "Jumping", html: "<p>One jump from 3 lands on 4. Two jumps land on 5.</p>" }],
    [{ t: "number line", d: "numbers in order" }, { t: "jump", d: "one step" }, { t: "between", d: "in the middle" }],
    poolsLine(false));
  mk("kg1-me-12", false, "Days of the week",
    "There are seven days: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday and Saturday. 🗓️",
    [{ icon: "🗓️", h: "The seven days", html: "<p>Sunday · Monday · Tuesday · Wednesday · Thursday · Friday · Saturday</p>" },
     { icon: "🏫", h: "School days", html: "<p>We go to school from Sunday to Thursday. Friday and Saturday are the weekend.</p>" },
     { icon: "➡️", h: "Before and after", html: "<p>After Sunday comes Monday. Before Sunday comes Saturday.</p>" }],
    [{ t: "week", d: "seven days" }, { t: "weekend", d: "Friday and Saturday" }, { t: "tomorrow", d: "the day after today" }],
    poolsDays());
})();
