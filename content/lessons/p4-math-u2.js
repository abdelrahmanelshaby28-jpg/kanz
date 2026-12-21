/* الصف الرابع – رياضيات (عربي) + Math (لغات) – الوحدة 2: الجمع والطرح */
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
  const both = (n, fn) => { make(`p4-math-2-${n}`, false, fn(false)); make(`p4-me-2-${n}`, true, fn(true)); };

  const sep = en => en ? ", " : " ، ";
  const NAMES_A = ["أحمد", "سارة", "عمر", "ليلى", "يوسف", "مريم", "كريم", "هنا"], NAMES_E = ["Ahmed", "Sara", "Omar", "Laila", "Youssef", "Mariam", "Karim", "Hana"];
  const ITEMS = [["كتابًا", "books"], ["جنيهًا", "pounds"], ["زائرًا", "visitors"], ["تذكرة", "tickets"], ["شجرة", "trees"], ["كيلوجرامًا", "kilograms"]];
  const r1000 = n => Math.round(n / 1000) * 1000;

  // ===== 1) خواص الجمع =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const PR = [S("الإبدال", "commutative property"), S("الدمج (التجميع)", "associative property"), S("العنصر المحايد (الصفر)", "identity property"), S("لا شيء مما سبق", "none of these")];
    return {
      title: S("خواص الجمع", "Properties of addition"),
      intro: S("للجمع خواص ذكية تجعل الحساب الذهني أسهل وأسرع. هيا نتعرّف عليها! 🧠", "Addition has clever properties that make mental math faster. Let's learn them! 🧠"),
      sections: [
        { icon: "🔄", h: S("خاصية الإبدال", "Commutative property"), html: S("<p>تغيير ترتيب العددين لا يغيّر الناتج: 25 + 13 = 13 + 25</p>", "<p>Changing the order does not change the sum: 25 + 13 = 13 + 25</p>") },
        { icon: "🤝", h: S("خاصية الدمج (التجميع)", "Associative property"), html: S("<p>تغيير طريقة تجميع الأعداد لا يغيّر الناتج: (7 + 15) + 5 = 7 + (15 + 5)</p><p>نجمع أولًا الأعداد التي تكوّن عشرات كاملة: 15 + 5 = 20.</p>", "<p>Changing the grouping does not change the sum: (7 + 15) + 5 = 7 + (15 + 5)</p><p>Group numbers that make a ten first: 15 + 5 = 20.</p>") },
        { icon: "0️⃣", h: S("العنصر المحايد", "Identity property"), html: S("<p>أي عدد + صفر = العدد نفسه: 345 + 0 = 345</p>", "<p>Any number + 0 = the same number: 345 + 0 = 345</p>") }
      ],
      terms: [{ t: S("الإبدال", "commutative"), d: "a + b = b + a" }, { t: S("الدمج", "associative"), d: "(a + b) + c = a + (b + c)" }, { t: S("المحايد", "identity"), d: "a + 0 = a" }],
      levels: [
        [S("ما الخاصية؟", "Which property?"), () => { const a = ri(10, 999), b = ri(10, 999), c = ri(10, 99); const k = ri(0, 2); const q = [`${a} + ${b} = ${b} + ${a}`, `(${a} + ${b}) + ${c} = ${a} + (${b} + ${c})`, `${a} + 0 = ${a}`][k]; return C(S(`ما الخاصية المستخدمة؟ ${q}`, `Which property is shown? ${q}`), [PR[k], ...PR.filter((_, i) => i !== k)], ""); }],
        [S("الإبدال", "Commutative"), () => { const a = ri(100, 9999), b = ri(100, 9999); return M(`${f(a)} + ${f(b)} = ${f(b)} + □`, a, [b, a + b, a + 1], S("خاصية الإبدال.", "Commutative property.")); }],
        [S("الدمج", "Associative"), () => { const a = ri(10, 99), b = ri(10, 99), c = ri(10, 99); return M(`(${a} + ${b}) + ${c} = ${a} + (□ + ${c})`, b, [a, c, a + b], S("خاصية الدمج.", "Associative property.")); }],
        [S("العنصر المحايد", "Identity"), () => { const a = ri(100, 99999); return rnd() < 0.5 ? M(`${f(a)} + □ = ${f(a)}`, 0, [1, a, 10], S("الصفر عنصر محايد في الجمع.", "Zero is the identity for addition.")) : M(`0 + ${f(a)} = □`, a, [0, a + 1, a * 10], ""); }],
        [S("حساب ذهني بالدمج", "Mental math by grouping"), () => { const a = ri(1, 9) * 10 + ri(1, 9), c = 100 - a, b = ri(11, 89); return M(S(`استخدم خاصية الدمج: ${a} + ${b} + ${c} = ؟`, `Use grouping: ${a} + ${b} + ${c} = ?`), a + b + c, [a + b + c + 10, a + b + c - 10, a + c], `(${a} + ${c}) + ${b} = 100 + ${b} = ${a + b + c}`); }],
        [S("اختر المعادلة", "Choose the equation"), () => { const a = ri(10, 99), b = ri(10, 99); if (a === b) return null; const good = `${a} + ${b} = ${b} + ${a}`; return C(S("أي معادلة تمثّل خاصية الإبدال؟", "Which equation shows the commutative property?") + ` (${a}, ${b})`, [good, `${a} + 0 = ${a}`, `(${a} + ${b}) + 1 = ${a} + (${b} + 1)`, `${a} − ${b} = ${b} − ${a}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(10, 99), b = ri(10, 99); if (a === b) return null; const k = ri(0, 3); const st = [[`${a} + ${b} = ${b} + ${a}`, true], [`${a} − ${b} = ${b} − ${a}`, false], [`${a} + 0 = 0`, false], [`(${a} + 5) + 5 = ${a} + (5 + 5)`, true]][k]; return T(st[0], st[1], st[1] ? S("صح.", "True.") : S("خطأ.", "False.")); }],
        [S("أسهل طريقة", "The easy way"), () => { const a = ri(2, 8) * 25, b = 200 - a, c = ri(13, 97); return M(`${c} + (${a} + ${b}) = ?`, a + b + c, [a + b + c + 100, c + a, a + b + c - 1], `${a} + ${b} = 200`); }],
        [S("مسائل", "Word problems"), () => { const n = ri(0, 7), x = ri(100, 900), y = ri(100, 900), z = 1000 - x; return M(S(`جمع ${NAMES_A[n]} ${x} جنيهًا في الأسبوع الأول و ${y} في الثاني و ${z} في الثالث. كم جنيهًا جمع؟`, `${NAMES_E[n]} saved ${x} pounds in week 1, ${y} in week 2 and ${z} in week 3. How many pounds altogether?`), x + y + z, [x + y + z + 100, x + y + z - 100, x + z], S(`(${x} + ${z}) + ${y} = 1,000 + ${y}`, `(${x} + ${z}) + ${y} = 1,000 + ${y}`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(100, 999), b = ri(100, 999); return M(`${a} + (${b} + □) = (${a} + ${b}) + 75`, 75, [a, b, 0], S("خاصية الدمج.", "Associative property.")); }]
      ]
    };
  });

  // ===== 2) جمع الأعداد الكبيرة والتقدير =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const add = (d1, d2) => () => { const a = ri(10 ** (d1 - 1), 10 ** d1 - 1), b = ri(10 ** (d2 - 1), 10 ** d2 - 1); const s = a + b; return M(`${f(a)} + ${f(b)} = ?`, s, [s + 10, s - 100, s + 1000, s - 1], ""); };
    return {
      title: S("جمع الأعداد الكبيرة والتقدير", "Adding large numbers and estimating"),
      intro: S("نجمع الأعداد الكبيرة بترتيب المنازل تحت بعضها، ونقدّر الناتج لنتأكد أن إجابتنا معقولة. ➕", "We add big numbers by lining up the places, and estimate to check the answer is reasonable. ➕"),
      sections: [
        { icon: "➕", h: S("الجمع الرأسي", "Column addition"), html: S("<p>نكتب العددين بحيث تكون الآحاد تحت الآحاد والعشرات تحت العشرات… ونبدأ الجمع من الآحاد. إذا زاد المجموع على 9 نكتب الآحاد و<b>نحمل</b> 1 إلى المنزلة التالية.</p><p>مثال: 45,812 + 68,325 = 114,137</p>", "<p>Line up ones under ones, tens under tens… and start adding from the ones. If a sum is more than 9, write the ones and <b>regroup</b> 1 to the next place.</p><p>Example: 45,812 + 68,325 = 114,137</p>") },
        { icon: "🎯", h: S("التقدير", "Estimating"), html: S("<p>نقرّب كل عدد (مثلًا لأقرب ألف) ثم نجمع: 45,812 + 68,325 ≈ 46,000 + 68,000 = 114,000، وهو قريب من الناتج الفعلي 114,137 ✔️</p>", "<p>Round each number (e.g. to the nearest thousand), then add: 45,812 + 68,325 ≈ 46,000 + 68,000 = 114,000, close to the exact 114,137 ✔️</p>") }
      ],
      terms: [{ t: S("المجموع", "sum"), d: S("ناتج الجمع", "the answer of addition") }, { t: S("التقدير", "estimate"), d: S("ناتج تقريبي", "approximate answer") }],
      levels: [
        [S("جمع 4 أرقام", "4-digit addition"), add(4, 4)], [S("جمع 5 أرقام", "5-digit addition"), add(5, 5)], [S("جمع 6 أرقام", "6-digit addition"), add(6, 5)],
        [S("ثلاثة أعداد", "Three addends"), () => { const a = ri(1000, 9999), b = ri(1000, 9999), c = ri(100, 999); const s = a + b + c; return M(`${f(a)} + ${f(b)} + ${f(c)} = ?`, s, [s + 100, s - 10, a + b], ""); }],
        [S("التقدير لأقرب ألف", "Estimate to the nearest thousand"), () => { const a = ri(10000, 99999), b = ri(10000, 99999); const e = r1000(a) + r1000(b); return M(S(`قدّر لأقرب ألف: ${f(a)} + ${f(b)}`, `Estimate to the nearest thousand: ${f(a)} + ${f(b)}`), e, [a + b, e + 1000, e - 1000], `${f(r1000(a))} + ${f(r1000(b))} = ${f(e)}`); }],
        [S("هل الإجابة معقولة؟", "Is it reasonable?"), () => { const a = ri(10000, 99999), b = ri(10000, 99999); const ok = rnd() < 0.5; const sh = ok ? a + b : a + b + pick([10000, -10000, 9000, 20000]); return T(S(`${f(a)} + ${f(b)} = ${f(sh)} (استخدم التقدير للتحقق)`, `${f(a)} + ${f(b)} = ${f(sh)} (use estimation to check)`), ok, S(`الناتج ${f(a + b)}`, `The sum is ${f(a + b)}`)); }],
        [S("الرقم الناقص", "Missing digit"), () => { const a = ri(1000, 9999), b = ri(1000, 9999), s = a + b; const k = ri(0, 3); const sa = String(a).split(""); const dg = sa[k]; sa[k] = "□"; return M(S(`أوجد الرقم في □: ${sa.join("")} + ${b} = ${s}`, `Find the missing digit: ${sa.join("")} + ${b} = ${s}`), Number(dg), [(Number(dg) + 1) % 10, (Number(dg) + 9) % 10, (Number(dg) + 5) % 10], ""); }],
        [S("مسائل", "Word problems"), () => { const n = ri(0, 7), a = ri(10000, 60000), b = ri(10000, 60000); return M(S(`اشترت ${NAMES_A[n]} هاتفًا بـ ${f(a)} جنيه وحاسوبًا بـ ${f(b)} جنيه. كم دفعت في المجموع؟`, `${NAMES_E[n]} bought a phone for ${f(a)} pounds and a laptop for ${f(b)} pounds. How much did they pay altogether?`), a + b, [a + b + 1000, a + b - 100, a + b + 10], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1000, 99999), b = ri(1000, 99999); const ok = rnd() < 0.5; const sh = ok ? a + b : a + b + pick([10, 100, -10, 1000]); return T(`${f(a)} + ${f(b)} = ${f(sh)}`, ok, `${f(a + b)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(100000, 999999), b = ri(100000, 999999); const s = a + b; return M(`${f(a)} + ${f(b)} = ?`, s, [s + 100000, s - 1000, s + 10], ""); }]
      ]
    };
  });

  // ===== 3) طرح الأعداد الكبيرة =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    const sub = (d) => () => { const a = ri(10 ** (d - 1) * 2, 10 ** d - 1), b = ri(10 ** (d - 1), a - 1); const r = a - b; return M(`${f(a)} − ${f(b)} = ?`, r, [r + 10, r - 100, r + 1000, a + b], S(`للتحقق: ${f(r)} + ${f(b)} = ${f(a)}`, `Check: ${f(r)} + ${f(b)} = ${f(a)}`)); };
    return {
      title: S("طرح الأعداد الكبيرة", "Subtracting large numbers"),
      intro: S("نطرح الأعداد الكبيرة منزلة منزلة، وإذا كان الرقم العلوي أصغر نستلف من المنزلة التالية. ➖", "We subtract big numbers place by place; when the top digit is smaller we regroup (borrow) from the next place. ➖"),
      sections: [
        { icon: "➖", h: S("الطرح بالاستلاف", "Subtracting with regrouping"), html: S("<p>مثال: 8,572 − 6,385: الآحاد 2 أقل من 5 فنستلف عشرة: 12 − 5 = 7، ثم 6 − 8 نستلف: 16 − 8 = 8، ثم 4 − 3 = 1، ثم 8 − 6 = 2 ← الناتج 2,187.</p>", "<p>Example: 8,572 − 6,385: 2 ones is less than 5, so regroup: 12 − 5 = 7; then 6 − 8, regroup: 16 − 8 = 8; then 4 − 3 = 1; then 8 − 6 = 2 → 2,187.</p>") },
        { icon: "✅", h: S("التحقق بالجمع", "Check with addition"), html: S("<p>الباقي + المطروح = المطروح منه: 2,187 + 6,385 = 8,572 ✔️</p>", "<p>Difference + the number subtracted = the first number: 2,187 + 6,385 = 8,572 ✔️</p>") },
        { icon: "0️⃣", h: S("الطرح من الأصفار", "Subtracting across zeros"), html: S("<p>5,000 − 2,375: نستلف عبر الأصفار فيصبح 4,9910، والناتج 2,625.</p>", "<p>5,000 − 2,375: regroup across the zeros; the answer is 2,625.</p>") }
      ],
      terms: [{ t: S("الفرق (الباقي)", "difference"), d: S("ناتج الطرح", "the answer of subtraction") }, { t: S("الاستلاف", "regrouping"), d: S("أخذ 1 من المنزلة الأعلى", "taking 1 from the next place") }],
      levels: [
        [S("طرح 4 أرقام", "4-digit subtraction"), sub(4)], [S("طرح 5 أرقام", "5-digit subtraction"), sub(5)], [S("طرح 6 أرقام", "6-digit subtraction"), sub(6)],
        [S("الطرح من الأصفار", "Across zeros"), () => { const a = ri(2, 9) * 10 ** ri(3, 5), b = ri(100, a - 1); return M(`${f(a)} − ${f(b)} = ?`, a - b, [a - b + 10, a - b - 1, a - b + 100], ""); }],
        [S("الفرق بين عددين", "Find the difference"), () => { const a = ri(1000, 9999), b = ri(1000, 9999); if (a === b) return null; const x = Math.max(a, b), y = Math.min(a, b); return M(S(`ما الفرق بين العددين ${f(a)} و ${f(b)}؟`, `What is the difference between ${f(a)} and ${f(b)}?`), x - y, [x + y, x - y + 10, x - y - 100], ""); }],
        [S("التحقق بالجمع", "Check with addition"), () => { const a = ri(10000, 99999), b = ri(1000, a - 1), r = a - b; return C(S(`أي عملية نستخدمها للتحقق من: ${f(a)} − ${f(b)} = ${f(r)}؟`, `Which operation checks ${f(a)} − ${f(b)} = ${f(r)}?`), [`${f(r)} + ${f(b)} = ${f(a)}`, `${f(r)} + ${f(a)} = ${f(b)}`, `${f(a)} + ${f(b)} = ${f(r)}`, `${f(r)} − ${f(b)} = ${f(a)}`], ""); }],
        [S("التقدير", "Estimating"), () => { const a = ri(50000, 99999), b = ri(10000, 49999); const e = r1000(a) - r1000(b); return M(S(`قدّر لأقرب ألف: ${f(a)} − ${f(b)}`, `Estimate to the nearest thousand: ${f(a)} − ${f(b)}`), e, [a - b, e + 1000, e - 1000], `${f(r1000(a))} − ${f(r1000(b))} = ${f(e)}`); }],
        [S("مسائل", "Word problems"), () => { const n = ri(0, 7), a = ri(20000, 90000), b = ri(1000, a - 1000); return M(S(`مع ${NAMES_A[n]} ${f(a)} جنيه، اشترى منها جهازًا بـ ${f(b)} جنيه. كم بقي معه؟`, `${NAMES_E[n]} had ${f(a)} pounds and spent ${f(b)} pounds on a device. How much is left?`), a - b, [a + b, a - b + 1000, a - b - 10], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(10000, 99999), b = ri(1000, a - 1), ok = rnd() < 0.5; const sh = ok ? a - b : a - b + pick([10, 100, 1000, -10]); return T(`${f(a)} − ${f(b)} = ${f(sh)}`, ok, `${f(a - b)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1000000, 9999999), b = ri(100000, a - 1); return M(`${f(a)} − ${f(b)} = ?`, a - b, [a - b + 100000, a - b - 1000, a - b + 10], ""); }]
      ]
    };
  });

  // ===== 4) إيجاد العدد المجهول =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    const LET = ["a", "b", "c", "x", "y", "z", "m", "n"];
    return {
      title: S("إيجاد العدد المجهول", "Finding the unknown number"),
      intro: S("في المعادلة عدد مختفٍ نرمز له بحرف أو □. نستخدم العملية العكسية ونموذج الشريط لنكتشفه! 🕵️", "An equation can hide a number shown by a letter or □. We use the inverse operation and a bar model to find it! 🕵️"),
      sections: [
        { icon: "🔁", h: S("العمليات العكسية", "Inverse operations"), html: S("<ul><li>إذا كان <b>a + 1,253 = 8,415</b> فإن a = 8,415 − 1,253 = 7,162</li><li>إذا كان <b>x − 70 = 780</b> فإن x = 780 + 70 = 850</li><li>إذا كان <b>850 − y = 780</b> فإن y = 850 − 780 = 70</li></ul>", "<ul><li>If <b>a + 1,253 = 8,415</b>, then a = 8,415 − 1,253 = 7,162</li><li>If <b>x − 70 = 780</b>, then x = 780 + 70 = 850</li><li>If <b>850 − y = 780</b>, then y = 850 − 780 = 70</li></ul>") },
        { icon: "📊", h: S("نموذج الشريط", "Bar model"), html: S("<p>الشريط الكامل = مجموع الجزأين. إذا عرفنا الكل وجزءًا نطرح لنجد الجزء الآخر.</p>", "<p>The whole bar = the sum of its parts. If we know the whole and one part, subtract to find the other part.</p>") + `<div style="max-width:340px;margin:auto"><div style="border:2px solid #6c3ce9;border-radius:8px;text-align:center;padding:4px">8,415</div><div style="display:flex;margin-top:4px"><div style="flex:6;border:2px solid #43a047;border-radius:8px;text-align:center;padding:4px">a = ?</div><div style="flex:2;border:2px solid #fb8c00;border-radius:8px;text-align:center;padding:4px">1,253</div></div></div>` }
      ],
      terms: [{ t: S("المجهول", "unknown"), d: S("العدد الذي نبحث عنه", "the number we look for") }, { t: S("العملية العكسية", "inverse operation"), d: S("الجمع عكس الطرح", "addition undoes subtraction") }],
      levels: [
        [S("a + عدد = ناتج", "a + number = sum"), () => { const x = ri(100, 9999), b = ri(100, 9999), l = pick(LET); return M(S(`إذا كان ${l} + ${f(b)} = ${f(x + b)} فما قيمة ${l}؟`, `If ${l} + ${f(b)} = ${f(x + b)}, what is ${l}?`), x, [x + b + b, b, x + 10], `${l} = ${f(x + b)} − ${f(b)}`); }],
        [S("عدد + □", "number + □"), () => { const x = ri(100, 9999), b = ri(100, 9999); return M(`${f(b)} + □ = ${f(x + b)}`, x, [x + b, x - 10, x + 100], ""); }],
        [S("x − عدد = ناتج", "x − number = result"), () => { const x = ri(1000, 9999), b = ri(10, x - 1), l = pick(LET); return M(S(`إذا كان ${l} − ${f(b)} = ${f(x - b)} فما قيمة ${l}؟`, `If ${l} − ${f(b)} = ${f(x - b)}, what is ${l}?`), x, [x - b - b, x - 2 * b > 0 ? x - 2 * b : x + 1, x + 10], `${l} = ${f(x - b)} + ${f(b)}`); }],
        [S("عدد − y = ناتج", "number − y = result"), () => { const a = ri(1000, 9999), y = ri(10, a - 1), l = pick(LET); return M(S(`إذا كان ${f(a)} − ${l} = ${f(a - y)} فما قيمة ${l}؟`, `If ${f(a)} − ${l} = ${f(a - y)}, what is ${l}?`), y, [a + (a - y), y + 10, y - 1], `${l} = ${f(a)} − ${f(a - y)}`); }],
        [S("نموذج الشريط", "Bar model"), () => { const w = ri(1000, 9999), p = ri(100, w - 100); return M(S(`في نموذج الشريط: الكل = ${f(w)} وأحد الجزأين = ${f(p)}. ما الجزء الآخر؟`, `In a bar model the whole is ${f(w)} and one part is ${f(p)}. What is the other part?`), w - p, [w + p, w - p + 100, p], ""); }],
        [S("اختر المعادلة", "Choose the equation"), () => { const w = ri(500, 999), p = ri(100, 400); const good = `${w} − ${p} = □`; return C(S(`أي معادلة تحل: ${p} + □ = ${w}؟`, `Which equation solves ${p} + □ = ${w}?`), [good, `${w} + ${p} = □`, `${p} − ${w} = □`, `□ = ${p} + ${p}`], ""); }],
        [S("مسائل", "Word problems"), () => { const n = ri(0, 7), tot = ri(300, 900), had = ri(100, tot - 50); return M(S(`مع ${NAMES_A[n]} ${had} طابعًا، وبعد أن أهدته جدته طوابع أصبح معه ${tot}. كم طابعًا أهدته؟`, `${NAMES_E[n]} had ${had} stamps. After Grandma gave some more, they had ${tot}. How many did Grandma give?`), tot - had, [tot + had, tot - had + 10, had], `${tot} − ${had} = ${tot - had}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const x = ri(100, 999), b = ri(100, 999), ok = rnd() < 0.5, sh = ok ? x : x + pick([10, 100, -10]); return T(S(`إذا كان z + ${b} = ${x + b} فإن z = ${sh}`, `If z + ${b} = ${x + b}, then z = ${sh}`), ok, `z = ${x}`); }],
        [S("مجهولان بالترتيب", "Step by step"), () => { const a = ri(100, 500), b = ri(100, 500), c = a + b, d = ri(50, 400); return M(S(`إذا كان a = ${a} + ${b} و c = a + ${d} فما قيمة c؟`, `If a = ${a} + ${b} and c = a + ${d}, what is c?`), c + d, [c, c - d, c + d + 10], `a = ${c}, c = ${c} + ${d}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x = ri(10000, 99999), b = ri(10000, 99999); return M(`□ − ${f(b)} = ${f(x)}`, x + b, [x - b > 0 ? x - b : x + 1, x, b], `${f(x)} + ${f(b)}`); }]
      ]
    };
  });

  // ===== 5) مسائل متعددة الخطوات =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("مسائل متعددة الخطوات", "Multi-step word problems"),
      intro: S("بعض المسائل تحتاج أكثر من عملية. نقرأ جيدًا، ونحدّد المطلوب، ونحل خطوة خطوة. 🪜", "Some problems need more than one step. Read carefully, find what is asked, and solve step by step. 🪜"),
      sections: [
        { icon: "🪜", h: S("خطوات الحل", "Steps"), html: S("<ol><li>اقرأ المسألة وحدّد <b>المعطيات</b> و<b>المطلوب</b>.</li><li>ارسم نموذج شريط إن احتجت.</li><li>حل الخطوة الأولى ثم استخدم ناتجها في الخطوة الثانية.</li><li>تحقق بالتقدير.</li></ol><p>مثال: في مكتبة 345 كتابًا، تبرّع أولياء الأمور بـ 128 كتابًا، ثم أُعير 90 كتابًا. كم بقي؟ 345 + 128 = 473 ثم 473 − 90 = 383.</p>", "<ol><li>Read and find what you <b>know</b> and what is <b>asked</b>.</li><li>Draw a bar model if it helps.</li><li>Solve step 1, then use its answer in step 2.</li><li>Check by estimating.</li></ol><p>Example: A library has 345 books, parents donate 128, then 90 are borrowed. How many are left? 345 + 128 = 473, then 473 − 90 = 383.</p>") }
      ],
      terms: [{ t: S("المعطيات", "given"), d: S("ما نعرفه في المسألة", "what we know") }, { t: S("المطلوب", "asked"), d: S("ما نبحث عنه", "what we find") }],
      levels: [
        [S("جمع ثم طرح", "Add then subtract"), () => { const a = ri(200, 600), b = ri(100, 300), c = ri(50, 200); return M(S(`في مكتبة المدرسة ${a} كتابًا، تبرّع أولياء الأمور بـ ${b} كتابًا، ثم استعار التلاميذ ${c} كتابًا. كم كتابًا بقي في المكتبة؟`, `A school library has ${a} books. Parents donate ${b} books, then pupils borrow ${c}. How many books are left?`), a + b - c, [a + b + c, a + b, a - c], `${a} + ${b} − ${c} = ${a + b - c}`); }],
        [S("طرح ثم طرح", "Subtract twice"), () => { const a = ri(5000, 9000), b = ri(1000, 2000), c = ri(500, 1500); return M(S(`مع أسرة ${f(a)} جنيه، دفعت ${f(b)} للإيجار و ${f(c)} للطعام. كم بقي؟`, `A family had ${f(a)} pounds. They paid ${f(b)} for rent and ${f(c)} for food. How much is left?`), a - b - c, [a - b, a - b + c, a + b + c], `${f(a)} − ${f(b)} − ${f(c)}`); }],
        [S("ضرب ثم جمع", "Multiply then add"), () => { const k = ri(2, 6), e = ri(10, 25), x = ri(3, 15); return M(S(`اشترى عمر ${k} علب أقلام في كل علبة ${e} قلمًا، ومعه ${x} أقلام من قبل. كم قلمًا معه الآن؟`, `Omar bought ${k} boxes of pens with ${e} pens in each box. He already had ${x} pens. How many pens does he have now?`), k * e + x, [k * e, k + e + x, k * e - x], `${k} × ${e} + ${x} = ${k * e + x}`); }],
        [S("المقارنة", "How many more?"), () => { const a = ri(300, 700), b = ri(100, 300), c = ri(100, 300); return M(S(`في مزرعة ${a} دجاجة. اشترى صاحبها ${b} دجاجة وباع ${c}. كم زاد العدد أو نقص عن ${a}؟ (اكتب مقدار التغيير)`, `A farm has ${a} chickens. The owner buys ${b} and sells ${c}. By how much did the number change from ${a}?`), Math.abs(b - c), [b + c, b, c].filter(v => v !== Math.abs(b - c)), `${b} − ${c}`); }],
        [S("إجمالي ثم فرق", "Total then difference"), () => { const a = ri(1000, 5000), b = ri(1000, 5000), c = ri(a + b + 100, a + b + 5000); return M(S(`باع متجر ${f(a)} قطعة يوم السبت و ${f(b)} يوم الأحد. الهدف ${f(c)} قطعة. كم قطعة باقية لتحقيق الهدف؟`, `A shop sold ${f(a)} items on Saturday and ${f(b)} on Sunday. The goal is ${f(c)}. How many more items are needed?`), c - a - b, [c - a, a + b, c + a + b], ""); }],
        [S("العدد الناقص", "Find the missing amount"), () => { const tot = ri(500, 999), a = ri(100, 300), b = ri(100, 300); if (a + b >= tot) return null; return M(S(`في رحلة ${tot} تلميذًا في ثلاث حافلات: الأولى ${a} والثانية ${b}. كم تلميذًا في الثالثة؟`, `${tot} pupils go on a trip in three buses: ${a} in the first and ${b} in the second. How many are in the third?`), tot - a - b, [tot - a, a + b, tot + a - b], ""); }],
        [S("التقدير", "Estimate"), () => { const a = ri(1000, 9999), b = ri(1000, 9999), c = ri(1000, 9999); const e = r1000(a) + r1000(b) - r1000(c); if (e <= 0) return null; return M(S(`قدّر لأقرب ألف: ${f(a)} + ${f(b)} − ${f(c)}`, `Estimate to the nearest thousand: ${f(a)} + ${f(b)} − ${f(c)}`), e, [a + b - c, e + 1000, e + 2000], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(100, 900), b = ri(100, 900), c = ri(50, 99), ok = rnd() < 0.5, sh = ok ? a + b - c : a + b + c; return T(`${a} + ${b} − ${c} = ${sh}`, ok, `${a + b - c}`); }],
        [S("خطوتان بالقيمة", "Two steps with money"), () => { const p = ri(20, 90), k = ri(2, 5), m = ri(k * p + 10, k * p + 200); return M(S(`ثمن الكتاب ${p} جنيهًا. اشترت ليلى ${k} كتب ودفعت ${m} جنيهًا. كم جنيهًا الباقي لها؟`, `A book costs ${p} pounds. Laila buys ${k} books and pays ${m} pounds. How much change does she get?`), m - k * p, [m - p, k * p, m + k * p], `${m} − ${k} × ${p}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(10000, 50000), b = ri(5000, 20000), c = ri(1000, 5000); return M(S(`في ملعب ${f(a)} مقعد. حضر المباراة ${f(b)} مشجع في الصباح و ${f(c)} في المساء. كم مقعدًا بقي فارغًا لو حضر الجميع معًا؟`, `A stadium has ${f(a)} seats. ${f(b)} fans came in the morning and ${f(c)} in the evening. If all of them sat together, how many seats would be empty?`), a - b - c, [a - b, a - c, b + c], ""); }]
      ]
    };
  });
})();
