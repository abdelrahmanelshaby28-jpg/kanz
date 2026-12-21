/* الصف الرابع – رياضيات (عربي) + Math (لغات) – الوحدة 1: القيمة المكانية والأعداد الكبيرة */
(() => {
  // ---------- أدوات مشتركة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = a => a[Math.floor(rnd() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const f = n => typeof n === "number" ? n.toLocaleString("en-US") : String(n);
  const opts = (ans, sugg = []) => {
    const out = [f(ans)];
    const c = sugg.concat(typeof ans === "number" ? [ans + 1, ans * 10, ans + 10, ans - 1, Math.round(ans / 10), ans + 100, ans + 2] : []);
    for (const x of c) { if (typeof x === "number" && (x < 0 || !isFinite(x))) continue; const s = f(x); if (out.length < 4 && !out.includes(s)) out.push(s); }
    return out;
  };
  const M = (q, a, s, e) => ({ q, o: opts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
  function make(id, en, spec) {
    seed = hash(id);
    const seen = new Set();
    registerLesson({
      id, lang: en ? "en" : undefined, title: spec.title, intro: spec.intro, sections: spec.sections, terms: spec.terms,
      levels: spec.levels.map(([name, gen]) => {
        const qs = [];
        for (let t = 0; qs.length < 10 && t < 500; t++) { const q = gen(); if (q && !seen.has(q.q) && (!q.o || new Set(q.o).size === 4)) { seen.add(q.q); qs.push(q); } }
        return { name, questions: qs };
      })
    });
  }
  const both = (n, fn) => { make(`p4-math-1-${n}`, false, fn(false)); make(`p4-me-1-${n}`, true, fn(true)); };

  // ---------- المنازل ----------
  const PA = ["الآحاد", "العشرات", "المئات", "الآلاف", "عشرات الآلاف", "مئات الآلاف", "الملايين", "عشرات الملايين"];
  const PE = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands", "millions", "ten millions"];
  const digits = n => String(n).split("").reverse().map(Number); // digits[0] = ones
  const distinctNum = len => { let s; do { s = shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, len); } while (s[0] === 0); return Number(s.join("")); };
  const table = (en, n) => {
    const d = digits(n), P = en ? PE : PA;
    return `<table><tr>${d.map((_, i) => `<th>${P[d.length - 1 - i]}</th>`).join("")}</tr><tr>${d.slice().reverse().map(x => `<td>${x}</td>`).join("")}</tr></table>`;
  };
  const expanded = n => digits(n).map((d, i) => d * 10 ** i).filter(Boolean).reverse().map(f).join(" + ");

  // ===== الدرس 1: القيمة المكانية =====
  both(1, en => {
    const S = (a, e) => en ? e : a, P = en ? PE : PA;
    return {
      title: S("القيمة المكانية حتى عشرات الملايين", "Place value to ten millions"),
      intro: S("كل رقم في العدد له منزلة وقيمة. الرقم نفسه قد تكون قيمته 5 أو 5,000,000 حسب منزلته! هيا نتعلّم قراءة الأعداد الكبيرة حتى عشرات الملايين. 🔢",
               "Every digit in a number has a place and a value. The same digit can be worth 5 or 5,000,000 depending on its place! Let's read big numbers up to ten millions. 🔢"),
      sections: [
        { icon: "🏠", h: S("جدول المنازل", "The place value chart"), html: S("<p>نقسّم العدد إلى فصول من اليمين كل 3 أرقام: فصل الآحاد، ثم فصل الآلاف، ثم فصل الملايين.</p>", "<p>We split the number into periods of 3 digits from the right: the ones period, the thousands period, then the millions period.</p>") + table(en, 53861427) + S("<p>في العدد 53,861,427: الرقم 5 في منزلة عشرات الملايين وقيمته 50,000,000، والرقم 6 في منزلة عشرات الآلاف وقيمته 60,000.</p>", "<p>In 53,861,427: the digit 5 is in the ten millions place, so its value is 50,000,000; the digit 6 is in the ten thousands place, so its value is 60,000.</p>") },
        { icon: "✖️", h: S("قيمة الرقم تكبر 10 مرات", "Each place is 10 times bigger"), html: S("<p>كل منزلة تساوي <b>10 أمثال</b> المنزلة التي على يمينها: 10 آحاد = عشرة، 10 عشرات = مئة، 10 مئات = ألف… وعشرة أمثال 48 هو 480.</p>", "<p>Each place is <b>10 times</b> the place to its right: 10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1 thousand… 10 times 48 is 480.</p>") },
        { icon: "🧩", h: S("أكبر وأصغر عدد من بطاقات", "Greatest and smallest number from cards"), html: S("<p>لتكوين <b>أكبر</b> عدد نرتّب الأرقام من الأكبر إلى الأصغر، ولتكوين <b>أصغر</b> عدد نرتّبها من الأصغر إلى الأكبر بشرط ألا نبدأ بالصفر.</p>", "<p>For the <b>greatest</b> number, order the digits from greatest to smallest. For the <b>smallest</b>, order them from smallest to greatest, but never start with 0.</p>") }
      ],
      terms: [{ t: S("المنزلة", "place"), d: S("مكان الرقم في العدد", "the position of a digit") }, { t: S("القيمة", "value"), d: S("الرقم × قيمة منزلته", "digit × its place") }, { t: S("الفصل", "period"), d: S("كل 3 منازل معًا", "a group of 3 places") }],
      levels: [
        [S("منزلة الرقم", "Name the place"), () => { const n = distinctNum(ri(6, 8)), d = digits(n), i = ri(0, d.length - 1); return C(S(`ما منزلة الرقم ${d[i]} في العدد ${f(n)}؟`, `What is the place of the digit ${d[i]} in ${f(n)}?`), [P[i], ...shuf(P.filter((_, k) => k !== i)).slice(0, 3)], S(`${d[i]} في منزلة ${P[i]}.`, `${d[i]} is in the ${P[i]} place.`)); }],
        [S("قيمة الرقم", "Value of a digit"), () => { const n = distinctNum(ri(6, 8)), d = digits(n), i = ri(1, d.length - 1); if (!d[i]) return null; return M(S(`ما قيمة الرقم ${d[i]} في العدد ${f(n)}؟`, `What is the value of the digit ${d[i]} in ${f(n)}?`), d[i] * 10 ** i, [d[i] * 10 ** (i - 1), d[i] * 10 ** (i + 1), d[i]], S(`${d[i]} × ${f(10 ** i)} = ${f(d[i] * 10 ** i)}`, `${d[i]} × ${f(10 ** i)} = ${f(d[i] * 10 ** i)}`)); }],
        [S("الرقم في منزلة معيّنة", "Find the digit"), () => { const n = distinctNum(ri(7, 8)), d = digits(n), i = ri(0, d.length - 1); return M(S(`ما الرقم الموجود في منزلة ${P[i]} في العدد ${f(n)}؟`, `Which digit is in the ${P[i]} place in ${f(n)}?`), d[i], shuf(d.filter(x => x !== d[i])).slice(0, 3), ""); }],
        [S("عشرة أمثال العدد", "10 times a number"), () => { const n = ri(12, 99999); return M(S(`ما العدد الذي يساوي 10 أمثال ${f(n)}؟`, `What number is 10 times ${f(n)}?`), n * 10, [n * 100, n + 10, n], S(`${f(n)} × 10 = ${f(n * 10)}`, `${f(n)} × 10 = ${f(n * 10)}`)); }],
        [S("جزء من عشرة", "One tenth of a number"), () => { const n = ri(12, 99999) * 10; return M(S(`العدد ${f(n)} يساوي 10 أمثال أي عدد؟`, `${f(n)} is 10 times which number?`), n / 10, [n / 100 > 1 ? Math.round(n / 100) : n + 1, n * 10, n - 10], S(`${f(n)} ÷ 10 = ${f(n / 10)}`, `${f(n)} ÷ 10 = ${f(n / 10)}`)); }],
        [S("أكبر عدد من البطاقات", "Greatest number from cards"), () => { const ds = shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 7), big = Number(ds.slice().sort((a, b) => b - a).join("")); const s = ds.slice().sort((a, b) => b - a); const w1 = Number([s[1], s[0], ...s.slice(2)].join("")), w2 = Number([...s.slice(0, 5), s[6], s[5]].join("")); return M(S(`ما أكبر عدد يمكن تكوينه من البطاقات: ${ds.join(" ، ")}؟`, `What is the greatest number you can make with the cards ${ds.join(", ")}?`), big, [w1, w2, Number(s.slice().reverse().join("")) || w1 + 1], S("نرتّب الأرقام من الأكبر إلى الأصغر.", "Order the digits from greatest to smallest.")); }],
        [S("أصغر عدد من البطاقات", "Smallest number from cards"), () => { const ds = shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6); const up = ds.slice().sort((a, b) => a - b); let sm = up.slice(); if (sm[0] === 0) { sm = [sm[1], 0, ...sm.slice(2)]; } const ans = Number(sm.join("")); const wrong = up[0] === 0 ? Number([up[1], up[2], 0, ...up.slice(3)].join("")) : Number([up[1], up[0], ...up.slice(2)].join("")); return M(S(`ما أصغر عدد يمكن تكوينه من البطاقات: ${ds.join(" ، ")}؟`, `What is the smallest number you can make with the cards ${ds.join(", ")}?`), ans, [wrong, Number(up.slice().reverse().join("")), ans + 9], S("نرتّب من الأصغر للأكبر ولا نبدأ بالصفر.", "Order from smallest to greatest; never start with 0.")); }],
        [S("كم مثلًا؟", "How many times as much?"), () => { const d = ri(1, 9), i = ri(2, 7), j = i - ri(1, 2); const a = d * 10 ** i, b = d * 10 ** j; return M(S(`قيمة الرقم ${d} في المنزلة الأولى ${f(a)} وفي الثانية ${f(b)}. الأولى تساوي كم مثلًا للثانية؟`, `The digit ${d} has the value ${f(a)} in one place and ${f(b)} in another. ${f(a)} is how many times ${f(b)}?`), a / b, [a / b / 10 || 1, a / b * 10, a / b + 1], `${f(b)} × ${f(a / b)} = ${f(a)}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = distinctNum(8), d = digits(n), i = ri(0, 7), ok = rnd() < 0.5, j = ok ? i : (i + ri(1, 6)) % 8; return T(S(`في العدد ${f(n)} الرقم ${d[i]} في منزلة ${P[j]}.`, `In ${f(n)}, the digit ${d[i]} is in the ${P[j]} place.`), ok, S(`الرقم ${d[i]} في منزلة ${P[i]}.`, `${d[i]} is in the ${P[i]} place.`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const i = ri(3, 7), d = ri(1, 9); const mk = (pl) => { const n = distinctNum(8); const s = String(n).split(""); const k = 7 - pl; if (s.includes(String(d))) s[s.indexOf(String(d))] = s[k]; s[k] = String(d); if (s[0] === "0") return null; return Number(s.join("")); }; const good = mk(i); if (!good) return null; const bad = [1, 2, 3].map(k => mk((i + k) % 8)).filter(Boolean); if (bad.length < 3) return null; return C(S(`أي عدد فيه الرقم ${d} في منزلة ${P[i]}؟`, `Which number has the digit ${d} in the ${P[i]} place?`), [f(good), ...bad.map(f)], ""); }]
      ]
    };
  });

  // ===== الدرس 2: صور كتابة العدد =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const word = n => { const m = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, o = n % 1000; return [m ? S(`${m} مليون`, `${m} million`) : "", t ? S(`${t} ألف`, `${t} thousand`) : "", o ? `${o}` : ""].filter(Boolean).join(S(" و ", ", ")); };
    const gen8 = () => { let n; do { n = ri(1, 99) * 1e6 + ri(0, 999) * 1000 + ri(0, 999); } while (String(n).includes("00") === false && rnd() < 0.5); return n; };
    return {
      title: S("صور كتابة العدد", "Forms of writing numbers"),
      intro: S("يمكن كتابة العدد نفسه بأكثر من صورة: الصورة القياسية، والصورة التحليلية (الممتدة)، والصورة اللفظية. ✍️", "We can write the same number in different forms: standard form, expanded form and word form. ✍️"),
      sections: [
        { icon: "📝", h: S("ثلاث صور لعدد واحد", "Three forms of one number"), html: S("<ul><li><b>القياسية</b>: 4,167,235</li><li><b>التحليلية</b>: 4,000,000 + 100,000 + 60,000 + 7,000 + 200 + 30 + 5</li><li><b>اللفظية</b>: 4 مليون و 167 ألف و 235</li></ul><p>ويمكن كتابة التحليلية بالضرب: (4 × 1,000,000) + (1 × 100,000) + (6 × 10,000) + …</p>", "<ul><li><b>Standard form</b>: 4,167,235</li><li><b>Expanded form</b>: 4,000,000 + 100,000 + 60,000 + 7,000 + 200 + 30 + 5</li><li><b>Word form</b>: 4 million, 167 thousand, 235</li></ul><p>Expanded form can also use multiplication: (4 × 1,000,000) + (1 × 100,000) + (6 × 10,000) + …</p>") },
        { icon: "0️⃣", h: S("انتبه للصفر", "Watch the zeros"), html: S("<p>إذا خلت منزلة من الأرقام نضع فيها صفرًا في الصورة القياسية: 1 مليون و 228 ألف و 9 = 1,228,009.</p>", "<p>If a place is empty, write 0 there in standard form: 1 million, 228 thousand, 9 = 1,228,009.</p>") }
      ],
      terms: [{ t: S("الصورة القياسية", "standard form"), d: "4,167,235" }, { t: S("الصورة التحليلية", "expanded form"), d: "4,000,000 + 167,000 + 235" }],
      levels: [
        [S("من اللفظية إلى القياسية", "Word form to standard form"), () => { const n = gen8(); const m = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, o = n % 1000; return M(S(`اكتب بالصورة القياسية: ${word(n)}`, `Write in standard form: ${word(n)}`), n, [m * 1e6 + t * 1000 + o * 10, m * 1e5 + t * 1000 + o, m * 1e6 + o * 1000 + t].filter(x => x !== n), ""); }],
        [S("من التحليلية إلى القياسية", "Expanded to standard"), () => { const n = distinctNum(7) + (rnd() < 0.5 ? 0 : 0); const d = digits(n); const z = ri(1, 5); const n2 = n - d[z] * 10 ** z; return M(S(`اكتب بالصورة القياسية: ${expanded(n2)}`, `Write in standard form: ${expanded(n2)}`), n2, [n2 + d[z] * 10 ** z, Number(String(n2).replace("0", "")) || n2 + 1, n2 * 10], ""); }],
        [S("التحليل بالضرب", "Expanded with multiplication"), () => { const n = distinctNum(ri(6, 8)); const s = digits(n).map((d, i) => d ? `(${d} × ${f(10 ** i)})` : "").filter(Boolean).reverse().join(" + "); return M(S(`ما الصورة القياسية للعدد: ${s}؟`, `What is the standard form of ${s}?`), n, [Number(String(n).split("").reverse().join("")), n + 1000, Math.floor(n / 10)], ""); }],
        [S("الصورة التحليلية", "Find the expanded form"), () => { const n = distinctNum(6); const d = digits(n); const good = expanded(n); const b1 = digits(n).map((x, i) => x * 10 ** Math.max(0, i - 1)).filter(Boolean).reverse().map(f).join(" + "); const b2 = digits(n).map((x, i) => x * 10 ** (i + 1)).filter(Boolean).reverse().map(f).join(" + "); const b3 = d.slice().reverse().join(" + "); return C(S(`ما الصورة التحليلية للعدد ${f(n)}؟`, `Which is the expanded form of ${f(n)}?`), [good, b1, b2, b3], good); }],
        [S("العدد الناقص", "Missing number"), () => { const n = distinctNum(7); const d = digits(n); const k = ri(1, 5); const parts = d.map((x, i) => x * 10 ** i).filter(Boolean).reverse(); const miss = d[k] * 10 ** k; if (!miss) return null; return M(S(`أكمل: ${f(n)} = ${parts.map(p => p === miss ? "□" : f(p)).join(" + ")}`, `Complete: ${f(n)} = ${parts.map(p => p === miss ? "□" : f(p)).join(" + ")}`), miss, [d[k], miss * 10, miss / 10], ""); }],
        [S("من القياسية إلى اللفظية", "Standard to word form"), () => { const n = gen8(); const m = Math.floor(n / 1e6), t = Math.floor(n / 1000) % 1000, o = n % 1000; const w = x => word(x); const alts = [m * 1e6 + o * 1000 + t, (m + 1) * 1e6 + t * 1000 + o, m * 1e6 + t * 1000 + (o + 10) % 1000].filter(x => x !== n); return C(S(`ما الصورة اللفظية للعدد ${f(n)}؟`, `What is the word form of ${f(n)}?`), [w(n), ...alts.map(w)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4).concat([w(n + 1e6 * 10)]).slice(0, 4), ""); }],
        [S("كم ألفًا؟", "How many thousands?"), () => { const n = ri(1000, 9999) * 1000 + ri(1, 999); return M(S(`أكمل: ${f(n)} = □ ألف و ${n % 1000}`, `Complete: ${f(n)} = □ thousand, ${n % 1000}`), Math.floor(n / 1000), [Math.floor(n / 1e6), Math.floor(n / 100), Math.floor(n / 10000)], ""); }],
        [S("تكوين العدد", "Build the number"), () => { const a = ri(1, 9), b = ri(1, 9), c = ri(1, 9), e = ri(1, 9); const n = a * 1e6 + b * 1e5 + c * 10 + e; return M(S(`${a} ملايين + ${b} مئات آلاف + ${c} عشرات + ${e} آحاد = ؟`, `${a} millions + ${b} hundred thousands + ${c} tens + ${e} ones = ?`), n, [a * 1e6 + b * 1e4 + c * 10 + e, a * 1e5 + b * 1e4 + c * 10 + e, a * 1e6 + b * 1e5 + c * 100 + e], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = distinctNum(7); const ok = rnd() < 0.5; const d = digits(n); const k = ri(1, 5); const e = ok ? expanded(n) : d.map((x, i) => (i === k ? x * 10 ** (i + 1) : x * 10 ** i)).filter(Boolean).reverse().map(f).join(" + "); return T(`${f(n)} = ${e}`, ok, ok ? "" : S(`الصحيح: ${expanded(n)}`, `Correct: ${expanded(n)}`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const m = ri(1, 30), t = ri(1, 999); const n = m * 1e6 + t * 1000 + ri(0, 9); return M(S(`ما العدد الذي يتكون من ${m} مليون و ${t} ألف و ${n % 10} آحاد؟`, `Which number is made of ${m} million, ${t} thousand and ${n % 10} ones?`), n, [m * 1e6 + t * 100 + n % 10, m * 1e5 + t * 1000 + n % 10, m * 1e6 + t * 1000 + (n % 10) * 10], ""); }]
      ]
    };
  });

  // ===== الدرس 3: مقارنة الأعداد وترتيبها =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    const near = n => { const d = digits(n); const k = ri(0, Math.min(5, d.length - 2)); let v = n + (rnd() < 0.5 ? 1 : -1) * ri(1, 9) * 10 ** k; return v > 0 ? v : n + 10 ** k; };
    const sign = (a, b) => a > b ? ">" : a < b ? "<" : "=";
    const CITIES = en ? ["Cairo", "Giza", "Aswan", "Luxor", "Tanta", "Suez"] : ["القاهرة", "الجيزة", "أسوان", "الأقصر", "طنطا", "السويس"];
    return {
      title: S("مقارنة الأعداد وترتيبها", "Comparing and ordering numbers"),
      intro: S("أيّ العددين أكبر: 34,600,719 أم 23,060,719؟ هيا نتعلّم كيف نقارن الأعداد الكبيرة ونرتّبها. ⚖️", "Which is greater: 34,600,719 or 23,060,719? Let's learn to compare and order big numbers. ⚖️"),
      sections: [
        { icon: "⚖️", h: S("خطوات المقارنة", "How to compare"), html: S("<ol><li>العدد الذي فيه أرقام <b>أكثر</b> هو الأكبر.</li><li>إذا تساوى عدد الأرقام نقارن من <b>اليسار</b> (أعلى منزلة) رقمًا رقمًا حتى نجد رقمين مختلفين.</li></ol><p>مثال: 63,524 &gt; 63,452 لأن 5 مئات &gt; 4 مئات.</p>", "<ol><li>The number with <b>more</b> digits is greater.</li><li>If they have the same number of digits, compare from the <b>left</b> (greatest place) until two digits are different.</li></ol><p>Example: 63,524 &gt; 63,452 because 5 hundreds &gt; 4 hundreds.</p>") },
        { icon: "📶", h: S("الترتيب", "Ordering"), html: S("<p><b>تصاعدي</b>: من الأصغر إلى الأكبر. <b>تنازلي</b>: من الأكبر إلى الأصغر.</p>", "<p><b>Ascending</b>: from smallest to greatest. <b>Descending</b>: from greatest to smallest.</p>") }
      ],
      terms: [{ t: ">", d: S("أكبر من", "greater than") }, { t: "<", d: S("أصغر من", "less than") }, { t: S("تصاعدي", "ascending"), d: S("من الأصغر للأكبر", "smallest to greatest") }, { t: S("تنازلي", "descending"), d: S("من الأكبر للأصغر", "greatest to smallest") }],
      levels: [
        [S("اختر العلامة", "Choose the sign"), () => { const a = distinctNum(ri(6, 8)), b = rnd() < 0.15 ? a : near(a); const s = sign(a, b); return C(`${f(a)} □ ${f(b)}`, [s, ...[">", "<", "="].filter(x => x !== s), "≠"].slice(0, 4), `${f(a)} ${s} ${f(b)}`); }],
        [S("الأكبر", "The greatest"), () => { const a = distinctNum(7), s = [a, near(a), near(a), near(a)]; if (new Set(s).size < 4) return null; const mx = Math.max(...s); return C(S(`ما أكبر عدد: ${shuf(s).map(f).join(" ، ")}؟`, `Which is the greatest: ${shuf(s).map(f).join(", ")}?`), [f(mx), ...s.filter(x => x !== mx).map(f)], ""); }],
        [S("الأصغر", "The smallest"), () => { const a = distinctNum(6), s = [a, near(a), near(a), near(a)]; if (new Set(s).size < 4) return null; const mn = Math.min(...s); return C(S(`ما أصغر عدد: ${shuf(s).map(f).join(" ، ")}؟`, `Which is the smallest: ${shuf(s).map(f).join(", ")}?`), [f(mn), ...s.filter(x => x !== mn).map(f)], ""); }],
        [S("ترتيب تصاعدي", "Ascending order"), () => { const a = distinctNum(6), s = [a, near(a), near(a)]; if (new Set(s).size < 3) return null; const o = s.slice().sort((x, y) => x - y); const p = [o, [o[1], o[0], o[2]], [o[2], o[1], o[0]], [o[0], o[2], o[1]]].map(x => x.map(f).join(S(" ، ", ", "))); return C(S(`رتّب تصاعديًا: ${shuf(s).map(f).join(" ، ")}`, `Order from smallest to greatest: ${shuf(s).map(f).join(", ")}`), p, p[0]); }],
        [S("ترتيب تنازلي", "Descending order"), () => { const a = distinctNum(7), s = [a, near(a), near(a)]; if (new Set(s).size < 3) return null; const o = s.slice().sort((x, y) => y - x); const p = [o, [o[1], o[0], o[2]], [o[2], o[1], o[0]], [o[0], o[2], o[1]]].map(x => x.map(f).join(S(" ، ", ", "))); return C(S(`رتّب تنازليًا: ${shuf(s).map(f).join(" ، ")}`, `Order from greatest to smallest: ${shuf(s).map(f).join(", ")}`), p, p[0]); }],
        [S("الرقم الناقص", "Missing digit"), () => {
          const d = String(distinctNum(6)).split(""), k = ri(1, 3), t = ri(2, 7);
          const cmp = Number(d.map((x, i) => i === k ? String(t) : i > k ? "9" : x).join(""));
          const shown = d.map((x, i) => i === k ? "□" : x).join("");
          const sh = shown.slice(0, 3) + "," + shown.slice(3);
          const good = ri(t + 1, 9), bad = shuf(Array.from({ length: t + 1 }, (_, i) => i)).slice(0, 3);
          return C(S(`أي رقم يوضع في □ لتصبح العبارة صحيحة؟ ${sh} > ${f(cmp)}`, `Which digit makes it true? ${sh} > ${f(cmp)}`), [good, ...bad].map(String), S(`يجب أن يكون الرقم أكبر من ${t}.`, `The digit must be greater than ${t}.`));
        }],
        [S("قارن بين صورتين", "Compare two forms"), () => { const a = distinctNum(7), b = rnd() < 0.3 ? a : near(a); const s = sign(a, b); return C(`${expanded(a)} □ ${f(b)}`, [s, ...[">", "<", "="].filter(x => x !== s), "≠"].slice(0, 4), `${f(a)} ${s} ${f(b)}`); }],
        [S("مسائل", "Word problems"), () => { const c = shuf(CITIES).slice(0, 2); const a = distinctNum(7), b = near(a); if (a === b) return null; return C(S(`عدد سكان ${c[0]} ${f(a)} نسمة، وعدد سكان ${c[1]} ${f(b)} نسمة. أيهما أكثر سكانًا؟`, `${c[0]} has ${f(a)} people and ${c[1]} has ${f(b)} people. Which city has more people?`), [a > b ? c[0] : c[1], a > b ? c[1] : c[0], S("متساويتان", "They are equal"), S("لا يمكن المعرفة", "We can't tell")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = distinctNum(ri(6, 8)), b = near(a); if (a === b) return null; const ok = rnd() < 0.5; const s = ok ? sign(a, b) : sign(b, a); return T(`${f(a)} ${s} ${f(b)}`, ok, `${f(a)} ${sign(a, b)} ${f(b)}`); }],
        [S("عدد بين عددين", "A number in between"), () => { const a = distinctNum(6), b = a + ri(50, 900); const m = ri(a + 1, b - 1); return C(S(`أي عدد يقع بين ${f(a)} و ${f(b)}؟`, `Which number is between ${f(a)} and ${f(b)}?`), [f(m), f(a - ri(1, 40)), f(b + ri(1, 40)), f(b + 1000)], ""); }]
      ]
    };
  });

  // ===== الدرس 4: التقريب =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    const PL = [[10, S("أقرب عشرة", "the nearest ten")], [100, S("أقرب مئة", "the nearest hundred")], [1000, S("أقرب ألف", "the nearest thousand")], [10000, S("أقرب عشرة آلاف", "the nearest ten thousand")], [100000, S("أقرب مئة ألف", "the nearest hundred thousand")], [1000000, S("أقرب مليون", "the nearest million")]];
    const rnd0 = (n, p) => Math.round(n / p) * p;
    const lv = k => () => { const [p, nm] = PL[k]; const n = ri(p, Math.min(p * 1000 - 1, 99999999)); if (n % p === 0) return null; const r = rnd0(n, p); return M(S(`قرّب العدد ${f(n)} إلى ${nm}.`, `Round ${f(n)} to ${nm}.`), r, [Math.floor(n / p) * p === r ? Math.ceil(n / p) * p : Math.floor(n / p) * p, rnd0(n, p * 10), rnd0(n, p / 10 >= 1 ? p / 10 : 1)], S(`ننظر إلى الرقم على يمين منزلة التقريب: إذا كان 5 أو أكثر نزيد واحدًا. الناتج ${f(r)}.`, `Look at the digit to the right: 5 or more rounds up. Answer: ${f(r)}.`)); };
    return {
      title: S("تقريب الأعداد", "Rounding numbers"),
      intro: S("أحيانًا لا نحتاج العدد بالضبط، فنقرّبه ليسهل علينا الحساب والتقدير. 🎯", "Sometimes we don't need the exact number, so we round it to make estimating easier. 🎯"),
      sections: [
        { icon: "🎯", h: S("قاعدة التقريب", "The rounding rule"), html: S("<ol><li>حدّد منزلة التقريب.</li><li>انظر إلى الرقم <b>على يمينها</b>.</li><li>إذا كان <b>5 أو أكثر</b> نزيد رقم منزلة التقريب واحدًا، وإذا كان <b>أقل من 5</b> يبقى كما هو.</li><li>نضع أصفارًا في كل المنازل على يمين منزلة التقريب.</li></ol><p>مثال: 7,906 لأقرب عشرة = 7,910، و 290,312 لأقرب مئة ألف = 300,000.</p>", "<ol><li>Find the rounding place.</li><li>Look at the digit <b>to its right</b>.</li><li>If it is <b>5 or more</b>, add 1 to the rounding digit; if it is <b>less than 5</b>, keep it.</li><li>Change all digits to the right into zeros.</li></ol><p>Example: 7,906 to the nearest ten = 7,910, and 290,312 to the nearest hundred thousand = 300,000.</p>") },
        { icon: "📏", h: S("خط الأعداد", "On a number line"), html: S("<p>7,400 أقرب إلى 7,000 من 8,000، لذلك تقريبه لأقرب ألف = 7,000.</p>", "<p>7,400 is closer to 7,000 than to 8,000, so it rounds to 7,000.</p>") + numLineSVG(7000, 8000, [{ v: 7400, t: "7,400", c: "#e53935" }], "") }
      ],
      terms: [{ t: S("التقريب", "rounding"), d: S("إيجاد عدد قريب سهل", "finding a close, easier number") }, { t: S("التقدير", "estimate"), d: S("ناتج تقريبي", "an approximate answer") }],
      levels: [
        [S("لأقرب عشرة", "Nearest ten"), lv(0)], [S("لأقرب مئة", "Nearest hundred"), lv(1)], [S("لأقرب ألف", "Nearest thousand"), lv(2)],
        [S("لأقرب عشرة آلاف", "Nearest ten thousand"), lv(3)], [S("لأقرب مئة ألف", "Nearest hundred thousand"), lv(4)], [S("لأقرب مليون", "Nearest million"), lv(5)],
        [S("أي عدد يقرب إلى…؟", "Which number rounds to…?"), () => { const r = ri(2, 98) * 1000; const good = r + ri(-499, 499); const bad = [r + ri(500, 900), r - ri(501, 900), r + ri(1100, 1900)]; return C(S(`أي عدد يُقرَّب إلى ${f(r)} لأقرب ألف؟`, `Which number rounds to ${f(r)} to the nearest thousand?`), [f(good), ...bad.map(f)], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const k = ri(0, 5); const [p, nm] = PL[k]; const n = ri(p, p * 1000 - 1); if (n % p === 0) return null; const r = rnd0(n, p); const ok = rnd() < 0.5; const sh = ok ? r : (r === Math.floor(n / p) * p ? Math.ceil(n / p) * p : Math.floor(n / p) * p); return T(S(`تقريب ${f(n)} إلى ${nm} هو ${f(sh)}.`, `${f(n)} rounded to ${nm} is ${f(sh)}.`), sh === r, `${f(r)}`); }],
        [S("التقدير", "Estimating"), () => { const a = ri(1000, 99999), b = ri(1000, 99999); const e = rnd0(a, 1000) + rnd0(b, 1000); return M(S(`قدّر ناتج ${f(a)} + ${f(b)} بالتقريب لأقرب ألف.`, `Estimate ${f(a)} + ${f(b)} by rounding to the nearest thousand.`), e, [a + b, e + 1000, e - 1000], `${f(rnd0(a, 1000))} + ${f(rnd0(b, 1000))} = ${f(e)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = ri(1000000, 99999999); const k = ri(2, 5); const [p, nm] = PL[k]; const r = rnd0(n, p); if (n % p === 0) return null; return M(S(`قرّب ${f(n)} إلى ${nm}.`, `Round ${f(n)} to ${nm}.`), r, [Math.floor(n / p) * p === r ? Math.ceil(n / p) * p : Math.floor(n / p) * p, rnd0(n, p * 10), rnd0(n, p / 10)], `${f(r)}`); }]
      ]
    };
  });
})();
