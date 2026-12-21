/* p5 math + math_en - unit 4 (built by tools/asm5.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p5-math-4-${n}`, false, fn(false)); make(`p5-me-4-${n}`, true, fn(true)); };

  const qr = (en, q, r) => r ? (en ? `${q} R ${r}` : `${q} والباقي ${r}`) : `${q}`;
  // ===== 1) القسمة على عدد من رقمين =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("القسمة على عدد من رقمين", "Dividing by a 2-digit number"),
      intro: S("نقسم على عدد من رقمين بخطوات: نقدّر، نقسم، نضرب، نطرح، ثم ننزل الرقم التالي. ➗", "Divide by a 2-digit number: estimate, divide, multiply, subtract, then bring down. ➗"),
      sections: [{ icon: "➗", h: S("مثال 3813 ÷ 31", "Example 3813 ÷ 31"), html: S("<p>38 ÷ 31 = 1، والباقي 7 ← ننزل 1: 71 ÷ 31 = 2 والباقي 9 ← ننزل 3: 93 ÷ 31 = 3 ← الناتج 123.</p>", "<p>38 ÷ 31 = 1 R 7 → bring down 1: 71 ÷ 31 = 2 R 9 → bring down 3: 93 ÷ 31 = 3 → 123.</p>") }],
      terms: [{ t: S("المقسوم عليه", "divisor"), d: S("العدد الذي نقسم عليه", "the number we divide by") }, { t: S("خارج القسمة", "quotient"), d: S("ناتج القسمة", "the answer") }],
      levels: [
        [S("قسمة سهلة", "Easy division"), () => { const d = ri(11, 25), q = ri(2, 9); return M(`${d * q} ÷ ${d} = ?`, q, [q + 1, q - 1, d], ""); }],
        [S("3 أرقام ÷ رقمين", "3-digit ÷ 2-digit"), () => { const d = ri(11, 49), q = ri(10, Math.floor(999 / d)); return M(`${d * q} ÷ ${d} = ?`, q, [q + 1, q + 10, q - 1], `${d} × ${q} = ${d * q}`); }],
        [S("4 أرقام ÷ رقمين", "4-digit ÷ 2-digit"), () => { const d = ri(11, 49), q = ri(Math.ceil(1000 / d), Math.floor(9999 / d)); return M(`${f(d * q)} ÷ ${d} = ?`, q, [q + 1, q + 10, q - 10], ""); }],
        [S("مع باقٍ", "With a remainder"), () => { const d = ri(11, 30), q = ri(10, 99), r = ri(1, d - 1); return C(`${f(d * q + r)} ÷ ${d} = ?`, [qr(en, q, r), qr(en, q + 1, r), qr(en, q, r + 1 < d ? r + 1 : 0), qr(en, q - 1, r)], `${d} × ${q} + ${r}`); }],
        [S("الخطوة الأولى", "First step"), () => { const d = ri(11, 49), q = ri(100, 199); const n = d * q; const lead = Number(String(n).slice(0, 2)) >= d ? Number(String(n).slice(0, 2)) : Number(String(n).slice(0, 3)); const first = Math.floor(lead / d); return M(S(`في ${f(n)} ÷ ${d}: كم مرة يحتوي ${lead} على ${d}؟`, `In ${f(n)} ÷ ${d}: how many times does ${d} go into ${lead}?`), first, [first + 1, first + 2, 0].filter(x => x !== first), ""); }],
        [S("مسائل", "Word problems"), () => { const d = ri(12, 30), q = ri(20, 99); return M(S(`وُزّع ${f(d * q)} كتابًا بالتساوي على ${d} مدرسة. نصيب كل مدرسة؟`, `${f(d * q)} books are shared equally among ${d} schools. How many does each get?`), q, [q + 1, q * 2, d * q - d], ""); }],
        [S("الباقي فقط", "Only the remainder"), () => { const d = ri(11, 25), q = ri(5, 40), r = ri(1, d - 1); return M(S(`ما باقي قسمة ${d * q + r} على ${d}؟`, `What is the remainder of ${d * q + r} ÷ ${d}?`), r, [r + 1 < d ? r + 1 : 0, q, d], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const d = ri(11, 40), q = ri(10, 99), ok = rnd() < 0.5; return T(`${f(d * q)} ÷ ${d} = ${ok ? q : q + 1}`, ok, `${d} × ${q} = ${f(d * q)}`); }],
        [S("المقسوم الناقص", "Missing dividend"), () => { const d = ri(11, 40), q = ri(10, 99); return M(`□ ÷ ${d} = ${q}`, d * q, [d + q, d * q + d, d * (q + 1) + 1], `${d} × ${q}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const c = ri(12, 40), n = c * ri(20, 60) + ri(1, c - 1); const b = Math.floor(n / c) + 1; return M(S(`${f(n)} تلميذًا في رحلة، والحافلة تتسع لـ ${c}. كم حافلة نحتاج؟`, `${f(n)} pupils go on a trip. Each bus holds ${c}. How many buses are needed?`), b, [b - 1, b + 1, n % c], S("نزيد حافلة للباقي.", "Add one bus for the remainder.")); }]
      ]
    };
  });

  // ===== 2) التقدير والتحقق =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التقدير والتحقق في القسمة", "Estimating and checking division"),
      intro: S("نقدّر خارج القسمة بأعداد متناغمة، ونتحقق بالضرب: خارج القسمة × المقسوم عليه + الباقي = المقسوم. ✅", "Estimate the quotient with compatible numbers, and check by multiplying: quotient × divisor + remainder = dividend. ✅"),
      sections: [{ icon: "✅", h: S("التحقق", "Checking"), html: S("<p>4642 ÷ 22 = 211 ← نتحقق: 211 × 22 = 4642 ✔️</p><p>التقدير: 1995 ÷ 15 ≈ 2000 ÷ 20 = 100 تقريبًا (أو 1950 ÷ 15 = 130).</p>", "<p>4642 ÷ 22 = 211 → check: 211 × 22 = 4642 ✔️</p><p>Estimate: 1995 ÷ 15 ≈ 2000 ÷ 20 = 100 (or 1950 ÷ 15 = 130).</p>") }],
      terms: [{ t: S("الأعداد المتناغمة", "compatible numbers"), d: S("أعداد يسهل قسمتها ذهنيًا", "numbers easy to divide mentally") }],
      levels: [
        [S("التحقق بالضرب", "Check by multiplying"), () => { const d = ri(11, 40), q = ri(10, 99); return C(S(`أي عملية تتحقق بها من ${f(d * q)} ÷ ${d} = ${q}؟`, `Which checks ${f(d * q)} ÷ ${d} = ${q}?`), [`${q} × ${d}`, `${q} + ${d}`, `${f(d * q)} × ${d}`, `${q} − ${d}`], ""); }],
        [S("مع الباقي", "With a remainder"), () => { const d = ri(11, 30), q = ri(10, 60), r = ri(1, d - 1); return M(S(`ناتج قسمة عدد على ${d} هو ${q} والباقي ${r}. ما العدد؟`, `A number ÷ ${d} = ${q} R ${r}. What is the number?`), d * q + r, [d * q, d * q - r, (d + r) * q], `${q} × ${d} + ${r}`); }],
        [S("أعداد متناغمة", "Compatible numbers"), () => { const d = ri(2, 9) * 10, q = ri(2, 9) * 10; const n = d * q + ri(-9, 9); return M(S(`قدّر: ${f(n)} ÷ ${d}`, `Estimate: ${f(n)} ÷ ${d}`), q, [q * 10, q + 10, q / 10 >= 1 ? q / 10 : q + 5], `${f(d * q)} ÷ ${d}`); }],
        [S("هل الناتج صحيح؟", "Is it correct?"), () => { const d = ri(11, 40), q = ri(10, 99), ok = rnd() < 0.5, sh = ok ? q : q + ri(1, 3); return T(S(`${f(d * q)} ÷ ${d} = ${sh} لأن ${sh} × ${d} = ${f(sh * d)}`, `${f(d * q)} ÷ ${d} = ${sh} because ${sh} × ${d} = ${f(sh * d)}`), ok, `${q} × ${d} = ${f(d * q)}`); }],
        [S("ناتج معقول", "A reasonable answer"), () => { const d = ri(11, 40), q = ri(100, 300); return C(S(`أي ناتج معقول لـ ${f(d * q)} ÷ ${d}؟`, `Which is a reasonable answer for ${f(d * q)} ÷ ${d}?`), [q, q * 10, Math.round(q / 10), q * 100].map(String), ""); }],
        [S("عدد أرقام الناتج", "Digits in the quotient"), () => { const d = ri(11, 49), q = pick([ri(10, 99), ri(100, 199)]); return M(S(`كم رقمًا في خارج قسمة ${f(d * q)} ÷ ${d}؟`, `How many digits are in the quotient of ${f(d * q)} ÷ ${d}?`), String(q).length, [String(q).length + 1, String(q).length - 1, 4].filter(x => x > 0 && x !== String(q).length), ""); }],
        [S("مسائل", "Word problems"), () => { const d = ri(12, 24), q = ri(30, 90); return M(S(`مصنع أنتج ${f(d * q)} قطعة في ${d} يومًا بالتساوي. كم قطعة في اليوم؟`, `A factory made ${f(d * q)} items equally in ${d} days. How many per day?`), q, [q + 1, q - 1, q * 2], ""); }],
        [S("خطأ في الحل", "Spot the mistake"), () => { const d = ri(11, 30), q = ri(10, 60); return C(S(`قال أحمد: ${f(d * q)} ÷ ${d} = ${q * 10}. ما الصواب؟`, `Ahmed says ${f(d * q)} ÷ ${d} = ${q * 10}. What is correct?`), [q, q * 10, q + 10, q * 100].map(String), `${q} × ${d} = ${f(d * q)}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const d = ri(11, 30), q = ri(10, 60), r = ri(1, d - 1), ok = rnd() < 0.5; return T(S(`${f(d * q + r)} = ${q} × ${d} + ${ok ? r : r + 1}`, `${f(d * q + r)} = ${q} × ${d} + ${ok ? r : r + 1}`), ok, `${q} × ${d} + ${r}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const d = ri(15, 25), q = ri(100, 400); return M(S(`ما العدد الذي إذا ضربناه في ${d} كان الناتج ${f(d * q)}؟`, `Which number times ${d} equals ${f(d * q)}?`), q, [q + 1, q * 10, q - 10], ""); }]
      ]
    };
  });
})();
