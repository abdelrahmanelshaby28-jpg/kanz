/* KG1 – الرياضيات: الترم الثاني، من كراس اكتشف (الترم الثاني)، الدروس ٦٤–٨٢:
   تكوين العدد ١٠، إطار الخانات العشر، لعبة أكواب العد، خط الأعداد، الجمع حتى ٥، مسائل الطرح اللفظية. */
(() => {
  let seed = 4242;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const nf = (n, A) => A ? ar(n) : String(n);
  const numOpts = (n, A) => { const s = [n]; let k = 1; while (s.length < 4 && k <= 12) { if (n + k <= 12) s.push(n + k); if (n - k >= 0 && s.length < 4) s.push(n - k); k++; } while (s.length < 4) s.push(n + s.length); return s.map(x => nf(x, A)); };
  function build(pools) {
    const seen = new Set();
    const clean = pools.map(([name, qs]) => [name, qs.filter(q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); return true; })]);
    const levels = clean.slice(0, 10).map(([name, qs]) => ({ name, questions: qs.slice(0, 10) }));
    const left = clean.slice(0, 10).flatMap(([, qs]) => qs.slice(10)).concat(clean.slice(10).flatMap(([, qs]) => qs));
    for (const lv of levels) { while (lv.questions.length < 10 && left.length) lv.questions.push(left.shift()); }
    levels.forEach((lv, i) => { if (i === 9) lv.name = "التحدي الكبير"; });
    return levels;
  }
  function ensure(pools, fns, min) {
    const seen = new Set(); pools.forEach(([, qs]) => qs.forEach(q => seen.add(q.q)));
    let total = seen.size;
    for (const fn of fns) { if (total >= (min || 140)) break; for (const q of fn()) { if (seen.has(q.q)) continue; seen.add(q.q); total++; pools[pools.length - 1][1].push(q); } }
  }
  const padGen = (A, hi) => {
    const items = [];
    for (let n = 0; n <= (hi || 10); n++) items.push(n);
    return [
      () => items.map(n => C(A ? `أيّ عدد هو ${ar(n)}؟` : `Which one is ${n}?`, numOpts(n, A), A ? `العدد ${ar(n)}.` : `The number is ${n}.`)),
      () => items.map(n => T(A ? `العدد ${ar(n)} أكبر من ${ar(Math.max(0, n - 1))}.` : `${n} is bigger than ${Math.max(0, n - 1)}.`, true, A ? "صح." : "True.")),
      () => items.map(n => C(A ? `ما العدد الذي يأتي بعد ${ar(n)}؟` : `What comes after ${n}?`, numOpts(Math.min(11, n + 1), A), A ? `بعده ${ar(Math.min(11, n + 1))}.` : `After ${n} comes ${Math.min(11, n + 1)}.`))
    ];
  };

  function mk(id, A, title, intro, sections, terms, pools) {
    ensure(pools, padGen(A, 10), 140);
    registerLesson({ id, lang: A ? undefined : "en", title, intro, sections, terms, levels: build(pools) });
  }

  /* ===== ١) الجمع على خط الأعداد حتى ٥ ===== */
  function poolsAdd(A) {
    const P = [];
    P.push([A ? "الجمع على خط الأعداد" : "Adding on the number line", (() => { const q = []; for (let a = 0; a <= 5; a++) for (let b = 0; b <= 5 - a; b++) { if (a + b === 0) continue;
      q.push(C(A ? `نبدأ من ${ar(a)} ونقفز ${ar(b)} خطوات على خط الأعداد. أين نصل؟` : `Start at ${a} and hop ${b} steps on the number line. Where do we land?`, numOpts(a + b, A), A ? `${ar(a)} + ${ar(b)} = ${ar(a + b)}.` : `${a} + ${b} = ${a + b}.`)); } return q; })()]);
    P.push([A ? "الجمع" : "Addition", (() => { const q = []; for (let a = 0; a <= 5; a++) for (let b = 0; b <= 5 - a; b++) { if (a + b === 0) continue;
      q.push(C(A ? `${ar(a)} + ${ar(b)} = ؟` : `${a} + ${b} = ?`, numOpts(a + b, A), A ? `الناتج ${ar(a + b)}.` : `The answer is ${a + b}.`)); } return q; })()]);
    P.push([A ? "مسائل الجمع اللفظية" : "Adding stories", (() => { const q = []; const names = A ? [["سارة", "تفاحات"], ["عمر", "كرات"], ["نور", "بالونات"], ["زياد", "كتب"], ["مريم", "أقلام"]] : [["Sara", "apples"], ["Omar", "balls"], ["Nour", "balloons"], ["Ziad", "books"], ["Mariam", "pencils"]];
      for (const [nm, it] of names) for (let a = 1; a <= 4; a++) for (let b = 1; b <= 5 - a; b++) {
        q.push(C(A ? `مع ${nm} ${ar(a)} ${it} وأخذ ${ar(b)} ${it} أخرى. كم ${it} معه الآن؟` : `${nm} has ${a} ${it} and gets ${b} more. How many ${it} now?`, numOpts(a + b, A), A ? `${ar(a)} + ${ar(b)} = ${ar(a + b)}.` : `${a} + ${b} = ${a + b}.`)); } return q; })()]);
    P.push([A ? "أكمل النمط" : "Number patterns", (() => { const q = []; for (let s = 1; s <= 2; s++) for (let i = 0; i <= 7; i++) {
      const seq = [s + i, s + i + 1, s + i + 2]; q.push(C(A ? `أكمل: ${seq.map(n => ar(n)).join("، ")}، ...` : `Continue: ${seq.join(", ")}, ...`, numOpts(s + i + 3, A), A ? `النمط يزيد واحدًا: ${ar(s + i + 3)}.` : `The pattern adds one: ${s + i + 3}.`)); } return q; })()]);
    P.push([A ? "أكبر أم أصغر؟" : "Bigger or smaller?", (() => { const q = []; for (let a = 0; a <= 9; a++) for (let b = a + 1; b <= 10; b += 3) {
      q.push(C(A ? `أيّ العددين أكبر: ${ar(a)} أم ${ar(b)}؟` : `Which is bigger: ${a} or ${b}?`, numOpts(b, A), A ? `${ar(b)} أكبر.` : `${b} is bigger.`));
      q.push(C(A ? `أيّ العددين أصغر: ${ar(a)} أم ${ar(b)}؟` : `Which is smaller: ${a} or ${b}?`, numOpts(a, A), A ? `${ar(a)} أصغر.` : `${a} is smaller.`)); } return q; })()]);
    P.push([A ? "صح أم خطأ؟" : "True or false?", (() => { const q = []; for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) {
      const ok = a + b <= 5; q.push(T(A ? `${ar(a)} + ${ar(b)} = ${ar(a + b)}.` : `${a} + ${b} = ${a + b}.`, ok, ok ? (A ? "صح." : "True.") : (A ? "خطأ، المجموع أكبر من ٥." : "False: the total is more than 5."))); } return q; })()]);
    P.push([A ? "قفز للخلف" : "Hopping back", (() => { const q = []; for (let a = 3; a <= 10; a++) for (let b = 1; b <= 3; b++) {
      q.push(C(A ? `نقف على ${ar(a)} ونقفز ${ar(b)} خطوات للخلف. أين نصل؟` : `Stand on ${a} and hop ${b} steps back. Where do we land?`, numOpts(a - b, A), A ? `${ar(a)} − ${ar(b)} = ${ar(a - b)}.` : `${a} - ${b} = ${a - b}.`)); } return q; })()]);
    P.push([A ? "أيّ جملة صحيحة؟" : "Which sentence is right?", (() => { const q = []; for (let a = 1; a <= 4; a++) for (let b = 1; b <= 3; b++) {
      const t = a + b; q.push(C(A ? `أيّ جملة جمع صحيحة لـ ${ar(a)} و${ar(b)}؟` : `Which addition is right for ${a} and ${b}?`, [A ? `${ar(a)} + ${ar(b)} = ${ar(t)}` : `${a} + ${b} = ${t}`, A ? `${ar(a)} + ${ar(b)} = ${ar(t + 1)}` : `${a} + ${b} = ${t + 1}`, A ? `${ar(a)} + ${ar(b)} = ${ar(Math.max(0, t - 1))}` : `${a} + ${b} = ${Math.max(0, t - 1)}`, A ? `${ar(a)} − ${ar(b)} = ${ar(t)}` : `${a} - ${b} = ${t}`], A ? `الصح ${ar(a)} + ${ar(b)} = ${ar(t)}.` : `The right one is ${a} + ${b} = ${t}.`)); } return q; })()]);
    P.push([A ? "عدّ واجمع" : "Count and add", (() => { const q = []; for (let a = 1; a <= 4; a++) for (let b = 1; b <= 3; b++) {
      q.push(C(A ? `${"🔴".repeat(a)} و${"🔵".repeat(b)}. كم كرة معًا؟` : `${"🔴".repeat(a)} and ${"🔵".repeat(b)}. How many balls together?`, numOpts(a + b, A), A ? `${ar(a)} + ${ar(b)} = ${ar(a + b)}.` : `${a} + ${b} = ${a + b}.`)); } return q; })()]);
    P.push([A ? "الجمع بالعشرة" : "Adding to ten", (() => { const q = []; for (let a = 5; a <= 10; a++) { const b = 10 - a;
      q.push(C(A ? `${ar(a)} + ${ar(b)} = ؟` : `${a} + ${b} = ?`, numOpts(10, A), A ? `الناتج ١٠.` : `The answer is 10.`)); } return q; })()]);
    return P;
  }

  /* ===== ٢) مسائل الطرح اللفظية ===== */
  function poolsSub(A) {
    const P = [];
    P.push([A ? "الطرح" : "Subtraction", (() => { const q = []; for (let a = 1; a <= 5; a++) for (let b = 0; b <= a; b++) {
      q.push(C(A ? `${ar(a)} − ${ar(b)} = ؟` : `${a} - ${b} = ?`, numOpts(a - b, A), A ? `الناتج ${ar(a - b)}.` : `The answer is ${a - b}.`)); } return q; })()]);
    P.push([A ? "مسائل الطرح اللفظية" : "Taking away stories", (() => { const q = []; const items = A ? [["تفاحات", "🍎"], ["بالونات", "🎈"], ["كرات", "⚽"], ["أقلام", "✏️"], ["حلويات", "🍬"]] : [["apples", "🍎"], ["balloons", "🎈"], ["balls", "⚽"], ["pencils", "✏️"], ["sweets", "🍬"]];
      for (const [it, e] of items) for (let a = 2; a <= 5; a++) for (let b = 1; b <= a; b++) {
        q.push(C(A ? `كان معنا ${ar(a)} ${it} ${e} وأخذنا ${ar(b)}. كم بقي؟` : `We had ${a} ${it} ${e} and took away ${b}. How many are left?`, numOpts(a - b, A), A ? `${ar(a)} − ${ar(b)} = ${ar(a - b)}.` : `${a} - ${b} = ${a - b}.`)); } return q; })()]);
    P.push([A ? "كم بقي؟" : "How many left?", (() => { const q = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= a; b++) {
      q.push(C(A ? `${"⭐".repeat(a)} أخذنا ${ar(b)} نجوم. كم بقي؟` : `${"⭐".repeat(a)} we take ${b} stars away. How many are left?`, numOpts(a - b, A), A ? `${ar(a)} − ${ar(b)} = ${ar(a - b)}.` : `${a} - ${b} = ${a - b}.`)); } return q; })()]);
    P.push([A ? "أكمل العد التنازلي" : "Count back", (() => { const q = []; for (let s = 10; s >= 6; s--) for (let k = 0; k < 3; k++) {
      const seq = [s - k, s - k - 1, s - k - 2]; if (seq[2] < 0) continue; q.push(C(A ? `أكمل العد تنازليًا: ${seq.map(n => ar(n)).join("، ")}، ...` : `Count back: ${seq.join(", ")}, ...`, numOpts(Math.max(0, s - k - 3), A), A ? `النمط ينقص واحدًا: ${ar(Math.max(0, s - k - 3))}.` : `The pattern takes one away: ${Math.max(0, s - k - 3)}.`)); } return q; })()]);
    P.push([A ? "صح أم خطأ؟" : "True or false?", (() => { const q = []; for (let a = 1; a <= 5; a++) for (let b = 0; b <= a; b++) {
      q.push(T(A ? `${ar(a)} − ${ar(b)} = ${ar(a - b)}.` : `${a} - ${b} = ${a - b}.`, true, A ? "صح." : "True."));
      if (a - b > 0) q.push(T(A ? `${ar(a)} − ${ar(b)} = ${ar(a - b + 1)}.` : `${a} - ${b} = ${a - b + 1}.`, false, A ? `الصواب ${ar(a - b)}.` : `The answer is ${a - b}.`)); } return q; })()]);
    P.push([A ? "الفرق" : "The difference", (() => { const q = []; for (let a = 2; a <= 6; a++) for (let b = 1; b < a; b++) {
      q.push(C(A ? `ما الفرق بين ${ar(a)} و${ar(b)}؟` : `What is the difference between ${a} and ${b}?`, numOpts(a - b, A), A ? `الفرق ${ar(a - b)}.` : `The difference is ${a - b}.`)); } return q; })()]);
    P.push([A ? "أي جملة طرح صحيحة؟" : "Which subtraction is right?", (() => { const q = []; for (let a = 3; a <= 6; a++) for (let b = 1; b < a; b++) {
      const r = a - b; q.push(C(A ? `أيّ جملة طرح صحيحة لـ ${ar(a)} و${ar(b)}؟` : `Which subtraction is right for ${a} and ${b}?`, [A ? `${ar(a)} − ${ar(b)} = ${ar(r)}` : `${a} - ${b} = ${r}`, A ? `${ar(a)} − ${ar(b)} = ${ar(r + 1)}` : `${a} - ${b} = ${r + 1}`, A ? `${ar(a)} + ${ar(b)} = ${ar(r)}` : `${a} + ${b} = ${r}`, A ? `${ar(a)} − ${ar(b)} = ${ar(a + b)}` : `${a} - ${b} = ${a + b}`], A ? `الصح ${ar(a)} − ${ar(b)} = ${ar(r)}.` : `The right one is ${a} - ${b} = ${r}.`)); } return q; })()]);
    P.push([A ? "أكواب فاضية" : "Empty cups", (() => { const q = []; for (let a = 3; a <= 8; a++) for (let b = 1; b <= 2; b++) {
      q.push(C(A ? `كان في الكوب ${ar(a)} كرات وأخذنا ${ar(b)}. كم بقي؟` : `A cup had ${a} balls and we took ${b}. How many are left?`, numOpts(a - b, A), A ? `${ar(a)} − ${ar(b)} = ${ar(a - b)}.` : `${a} - ${b} = ${a - b}.`)); } return q; })()]);
    P.push([A ? "الباقي من العشرة" : "Left from ten", (() => { const q = []; for (let b = 1; b <= 9; b++) {
      q.push(C(A ? `١٠ − ${ar(b)} = ؟` : `10 - ${b} = ?`, numOpts(10 - b, A), A ? `الباقي ${ar(10 - b)}.` : `The answer is ${10 - b}.`)); } return q; })()]);
    P.push([A ? "الطرح بالصور" : "Take away pictures", (() => { const q = []; for (let a = 4; a <= 8; a++) for (let b = 1; b <= 3; b++) {
      q.push(C(A ? `${"🍪".repeat(a)} أكلنا ${ar(b)}. كم بقي؟` : `${"🍪".repeat(a)} we ate ${b}. How many are left?`, numOpts(a - b, A), A ? `${ar(a)} − ${ar(b)} = ${ar(a - b)}.` : `${a} - ${b} = ${a - b}.`)); } return q; })()]);
    return P;
  }

  /* ===== ٣) إطار الخانات العشر وأكواب العد ===== */
  function poolsTen(A) {
    const P = [];
    P.push([A ? "كم يحتاج للعدد ١٠؟" : "How many more to make 10?", (() => { const q = []; for (let n = 0; n <= 10; n++) {
      q.push(C(A ? `معنا ${ar(n)}. كم نحتاج لنكوّن ١٠؟` : `We have ${n}. How many more to make 10?`, numOpts(10 - n, A), A ? `${ar(n)} + ${ar(10 - n)} = ١٠.` : `${n} + ${10 - n} = 10.`)); } return q; })()]);
    P.push([A ? "تكوين العدد ١٠" : "Ways to make 10", (() => { const q = []; for (let a = 0; a <= 10; a++) {
      q.push(C(A ? `${ar(a)} + ؟ = ١٠` : `${a} + ? = 10`, numOpts(10 - a, A), A ? `ناقص ${ar(10 - a)}.` : `We need ${10 - a}.`)); } return q; })()]);
    P.push([A ? "إطار الخانات العشر" : "The ten-frame", (() => { const q = []; for (let n = 0; n <= 10; n++) {
      const frame = "🟦".repeat(n) + "⬜".repeat(10 - n);
      q.push(C(A ? `كم مربعًا ملوّنًا في إطار الخانات؟ ${frame}` : `How many squares are filled? ${frame}`, numOpts(n, A), A ? `فيها ${ar(n)} مربعًا ملوّنًا.` : `${n} squares are filled.`)); } return q; })()]);
    P.push([A ? "أكواب العد" : "Counting cups", (() => { const q = []; for (let n = 0; n <= 10; n++) {
      q.push(C(A ? `في الأكواب ${"🔴".repeat(n)}${"⚪".repeat(10 - n)}. كم كوبًا فيه كرة؟` : `In the cups: ${"🔴".repeat(n)}${"⚪".repeat(10 - n)}. How many cups have a ball?`, numOpts(n, A), A ? `${ar(n)} كوبًا.` : `${n} cups.`)); } return q; })()]);
    P.push([A ? "أقرب إلى ١٠" : "Closer to 10", (() => { const q = []; for (let a = 0; a <= 9; a++) { const b = a + 1;
      const nums = [b, a]; for (let k = 0; nums.length < 4 && k <= 10; k++) if (!nums.includes(k)) nums.push(k);
      q.push(C(A ? `أيّهما أقرب إلى ١٠: ${ar(a)} أم ${ar(b)}؟` : `Which is closer to 10: ${a} or ${b}?`, nums.map(x => nf(x, A)), A ? `${ar(b)} أقرب.` : `${b} is closer.`)); } return q; })()]);
    P.push([A ? "مربعات فارغة" : "Empty squares", (() => { const q = []; for (let n = 1; n <= 10; n++) {
      q.push(C(A ? `في إطار الخانات ${"🟦".repeat(n)}${"⬜".repeat(10 - n)}. كم مربعًا فارغًا؟` : `In the ten-frame ${"🟦".repeat(n)}${"⬜".repeat(10 - n)}. How many squares are empty?`, numOpts(10 - n, A), A ? `${ar(10 - n)} مربعًا فارغًا.` : `${10 - n} squares are empty.`)); } return q; })()]);
    P.push([A ? "أي عددين يكوّنان ١٠؟" : "Which pair makes 10?", (() => { const q = []; for (let a = 1; a <= 9; a++) {
      const pair = n => A ? `${ar(a)} و${ar(n)}` : `${a} and ${n}`;
      const opts = [pair(10 - a), pair(10 - a + 1), pair(Math.max(0, 10 - a - 1)), pair(a), pair(a + 1)].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 4);
      q.push(C(A ? `أيّ عددين مجموعهما ١٠؟` : `Which two numbers make 10?`, opts, A ? `${ar(a)} + ${ar(10 - a)} = ١٠.` : `${a} + ${10 - a} = 10.`)); } return q; })()]);
    P.push([A ? "صح أم خطأ؟" : "True or false?", (() => { const q = []; for (let a = 0; a <= 10; a++) {
      q.push(T(A ? `${ar(a)} + ${ar(10 - a)} = ١٠.` : `${a} + ${10 - a} = 10.`, true, A ? "صح." : "True."));
      if (a < 10) q.push(T(A ? `${ar(a)} + ${ar(10 - a)} = ٩.` : `${a} + ${10 - a} = 9.`, false, A ? `الصواب ١٠.` : `The answer is 10.`)); } return q; })()]);
    P.push([A ? "عدّ الكرات" : "Count the balls", (() => { const q = []; for (let n = 0; n <= 10; n++) {
      q.push(C(A ? `في السلة ${"🟡".repeat(n)}${"⚫".repeat(10 - n)}. كم كرة صفراء؟` : `In the basket: ${"🟡".repeat(n)}${"⚫".repeat(10 - n)}. How many yellow balls?`, numOpts(n, A), A ? `${ar(n)} كرة صفراء.` : `${n} yellow balls.`)); } return q; })()]);
    P.push([A ? "أي عدد ناقص؟" : "Which number is missing?", (() => { const q = []; for (let a = 1; a <= 9; a++) {
      const pair = n => A ? `${ar(a)} + ${ar(n)}` : `${a} + ${n}`;
      q.push(C(A ? `${ar(a)} + ؟ = ١٠` : `${a} + ? = 10`, [A ? ar(10 - a) : String(10 - a), A ? ar(10 - a + 1) : String(10 - a + 1), A ? ar(Math.max(0, 10 - a - 1)) : String(Math.max(0, 10 - a - 1)), A ? ar(9) : "9"].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 4), A ? `الناقص ${ar(10 - a)}.` : `We need ${10 - a}.`)); } return q; })()]);
    return P;
  }

  mk("kg1-ma-13", true, "الجمع على خط الأعداد (١–٥)",
    "نبدأ من عدد على خط الأعداد ونقفز خطوات، فنصل إلى المجموع. ١ ٢ ٣ ٤ ٥ ➡️",
    [{ icon: "➡️", h: "نقفز على الخط", html: "<p>نضع إصبعنا على العدد الأول، ثم نقفز بعدد الخطوات الثاني، فنقرأ العدد الذي نصل إليه.</p>" },
     { icon: "➕", h: "الجمع", html: "<p>٢ + ٣: نبدأ من ٢ ونقفز ٣ خطوات، فنصل إلى ٥.</p>" },
     { icon: "🧮", h: "مسائل من الحياة", html: "<p>معي تفاحتان وأخذت ثلاثًا، فكم صار معي؟ نعدّ على الخط.</p>" }],
    [{ t: "خط الأعداد", d: "خط عليه الأعداد بالترتيب" }, { t: "نقفز", d: "نتحرك خطوة خطوة" }, { t: "المجموع", d: "ناتج الجمع" }],
    poolsAdd(true));
  mk("kg1-me-13", false, "Adding on the number line (1–5)",
    "We start on a number and hop forward to find the total. 1 2 3 4 5 ➡️",
    [{ icon: "➡️", h: "Hop on the line", html: "<p>Put your finger on the first number, hop the second number of steps, and read where you land.</p>" },
     { icon: "➕", h: "Adding", html: "<p>2 + 3: start at 2, hop 3 steps, and land on 5.</p>" },
     { icon: "🧮", h: "Stories", html: "<p>I have 2 apples and get 3 more. How many now? Count on the line.</p>" }],
    [{ t: "number line", d: "numbers in order on a line" }, { t: "hop", d: "move one step at a time" }, { t: "total", d: "the answer when we add" }],
    poolsAdd(false));
  mk("kg1-ma-14", true, "مسائل الطرح اللفظية",
    "نأخذ من المجموعة فيقلّ عددها: كان معنا خمسة وأخذنا اثنين فبقي ثلاثة. ➖",
    [{ icon: "➖", h: "نأخذ ونعد الباقي", html: "<p>كان معنا ٥، أخذنا ٢، فبقي ٣.</p>" },
     { icon: "⭐", h: "نعدّ الباقي", html: "<p>نشطب ما أخذناه ثم نعدّ ما بقي.</p>" },
     { icon: "🔙", h: "العد التنازلي", html: "<p>يمكننا العد تنازليًا على خط الأعداد لنعرف الباقي.</p>" }],
    [{ t: "طرح", d: "نأخذ من العدد" }, { t: "الباقي", d: "ما يتبقى بعد الأخذ" }, { t: "عد تنازلي", d: "نعد إلى الوراء" }],
    poolsSub(true));
  mk("kg1-me-14", false, "Subtraction stories",
    "We take away from a group and count what is left: 5 take away 2 leaves 3. ➖",
    [{ icon: "➖", h: "Take away", html: "<p>We had 5, we took 2, so 3 are left.</p>" },
     { icon: "⭐", h: "Count what is left", html: "<p>Cross out what we took and count the rest.</p>" },
     { icon: "🔙", h: "Count back", html: "<p>We can count back on the number line to find the answer.</p>" }],
    [{ t: "take away", d: "remove some" }, { t: "left", d: "what stays" }, { t: "count back", d: "count backwards" }],
    poolsSub(false));
  mk("kg1-ma-15", true, "تكوين العدد ١٠ وإطار الخانات العشر",
    "طرق كثيرة لتكوين ١٠: ٧ و٣، ٨ و٢، وإطار الخانات العشر يساعدنا. 🔟",
    [{ icon: "🔟", h: "تكوين ١٠", html: "<p>٦ + ٤ = ١٠ · ٧ + ٣ = ١٠ · ٨ + ٢ = ١٠ · ٩ + ١ = ١٠</p>" },
     { icon: "🟦", h: "إطار الخانات العشر", html: "<p>الإطار فيه عشرة مربعات. نملأ بعضها ونعدّ الفارغ لنعرف كم نحتاج.</p>" },
     { icon: "🥤", h: "أكواب العد", html: "<p>نضع كرة في كل كوب ونعدّ الأكواب الممتلئة.</p>" }],
    [{ t: "إطار الخانات العشر", d: "عشرة مربعات للعد" }, { t: "تكوين", d: "نجمع عددين لنحصل على ١٠" }, { t: "أكواب العد", d: "أكواب نضع فيها كرة" }],
    poolsTen(true));
  mk("kg1-me-15", false, "Making 10 and the ten-frame",
    "Many ways to make 10: 7 and 3, 8 and 2. The ten-frame helps us see it. 🔟",
    [{ icon: "🔟", h: "Ways to make 10", html: "<p>6 + 4 = 10 · 7 + 3 = 10 · 8 + 2 = 10 · 9 + 1 = 10</p>" },
     { icon: "🟦", h: "The ten-frame", html: "<p>The frame has ten squares. Fill some, count the empty ones, and you know how many more you need.</p>" },
     { icon: "🥤", h: "Counting cups", html: "<p>Put one ball in each cup and count the cups that have a ball.</p>" }],
    [{ t: "ten-frame", d: "ten squares for counting" }, { t: "make 10", d: "two numbers that add to 10" }, { t: "counting cups", d: "cups with a ball in each" }],
    poolsTen(false));
})();
