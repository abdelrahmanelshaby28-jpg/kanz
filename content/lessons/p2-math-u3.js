/* p2 math + math_en - chapter 3 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-3-${n}`, false, fn(false)); make(`p2-me-3-${n}`, true, fn(true)); };

  const NA = ["أحمد", "سارة", "عمر", "ليلى", "يوسف", "مريم"], NE = ["Ahmed", "Sara", "Omar", "Laila", "Youssef", "Mariam"];
  const col = (a, b) => `<table style="direction:ltr;margin:4px auto;font-size:1.2em"><tr><td></td><td>${a}</td></tr><tr><td>−</td><td style="border-bottom:2px solid currentColor">${b}</td></tr><tr><td></td><td>?</td></tr></table>`;
  const pairSub = (reg) => { for (let t = 0; t < 200; t++) { const a = ri(20, 99), b = ri(10, a - 1); const r = (a % 10) < (b % 10); if (r === reg) return [a, b]; } return [57, 23]; };
  const subLesson = (n, reg) => both(n, en => {
    const S = (a, e) => en ? e : a;
    const P = () => pairSub(reg);
    return {
      title: reg ? S("الطرح الرأسي مع الاستلاف", "Subtracting with regrouping") : S("الطرح الرأسي بدون استلاف", "Subtracting without regrouping"),
      intro: reg ? S("إذا كان رقم الآحاد في الأعلى أصغر، نستلف عشرة من العشرات. ➖", "If the top ones digit is smaller, we borrow a ten from the tens. ➖") : S("نطرح الآحاد من الآحاد والعشرات من العشرات، ونبدأ من اليمين. ➖", "Subtract ones from ones and tens from tens, starting from the right. ➖"),
      sections: [{ icon: "➖", h: S("الطرح الرأسي", "Column subtraction"), html: reg ? S("<p>52 − 27: الآحاد 2 أصغر من 7 فنستلف عشرة: 12 − 7 = 5، ثم 4 − 2 = 2 ← الناتج 25.</p>", "<p>52 − 27: 2 is less than 7, so borrow a ten: 12 − 7 = 5; then 4 − 2 = 2 → 25.</p>") : S("<p>58 − 23: الآحاد 8 − 3 = 5، والعشرات 5 − 2 = 3 ← الناتج 35.</p>", "<p>58 − 23: ones 8 − 3 = 5, tens 5 − 2 = 3 → 35.</p>") },
        { icon: "✅", h: S("التحقق بالجمع", "Check with addition"), html: S("<p>الباقي + العدد المطروح = العدد الأول: 25 + 27 = 52 ✔️</p>", "<p>Answer + the number taken away = the first number: 25 + 27 = 52 ✔️</p>") }],
      terms: [{ t: S("الطرح", "subtract"), d: S("نأخذ عددًا من عدد", "take away") }, { t: S("الاستلاف", "regroup"), d: S("نأخذ عشرة من العشرات", "take a ten from the tens") }],
      levels: [
        [S("نطرح رأسيًا", "Subtract in columns"), () => { const [a, b] = P(); return M(`${col(a, b)} ${a} − ${b} = ?`, a - b, [a - b + 10, a + b, a - b + 1], ""); }],
        [S("جمل الطرح", "Number sentences"), () => { const [a, b] = P(); return M(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b - 1 >= 0 ? a - b - 1 : 1, a - b + 1], ""); }],
        [S("طرح الآحاد", "Subtract the ones"), () => { const [a, b] = P(); const o = reg ? 10 + a % 10 - b % 10 : a % 10 - b % 10; return M(S(`في ${a} − ${b}: ما رقم الآحاد في الناتج؟`, `In ${a} − ${b}: what is the ones digit of the answer?`), o, [(o + 1) % 10, Math.abs(a % 10 - b % 10) === o ? (o + 2) % 10 : Math.abs(a % 10 - b % 10), (o + 5) % 10], ""); }],
        [S("مسائل", "Word problems"), () => { const [a, b] = P(), k = ri(0, 5); return M(S(`مع ${NA[k]} ${a} جنيهًا، اشترى كتابًا بـ ${b} جنيهًا. كم جنيهًا بقي معه؟`, `${NE[k]} has ${a} pounds and buys a book for ${b} pounds. How much is left?`), a - b, [a + b, a - b + 10, a - b - 1 >= 0 ? a - b - 1 : 1], `${a} − ${b}`); }],
        [S("كم الفرق؟", "Find the difference"), () => { const [a, b] = P(); return M(S(`ما الفرق بين ${a} و ${b}؟`, `What is the difference between ${a} and ${b}?`), a - b, [a + b, a - b + 1, a - b + 10], ""); }],
        [S("العدد الناقص", "Missing number"), () => { const [a, b] = P(); return M(`${a} − □ = ${a - b}`, b, [a - b, b + 1, b + 10], `${a} − ${a - b}`); }],
        [S("التحقق", "Check"), () => { const [a, b] = P(); return C(S(`أي عملية تتحقق بها من ${a} − ${b} = ${a - b}؟`, `Which checks ${a} − ${b} = ${a - b}?`), [`${a - b} + ${b} = ${a}`, `${a} + ${b} = ${a - b}`, `${a - b} − ${b} = ${a}`, `${b} − ${a - b} = ${a}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [a, b] = P(), ok = rnd() < 0.5; const sh = ok ? a - b : a - b + (reg ? 10 : 1); return T(`${a} − ${b} = ${sh}`, ok, `${a - b}`); }],
        [S("الطرح من العشرات الكاملة", "Subtract from tens"), () => { const a = ri(2, 9) * 10, b = ri(1, a - 1); if (b % 10 === 0) return null; return M(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b - 1, a - b + 1], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(50, 99), b = ri(10, 30), c = ri(1, 9); if (a - b - c < 0) return null; return M(`${a} − ${b} − ${c} = ?`, a - b - c, [a - b, a - b - c + 10, a - b + c], ""); }]
      ]
    };
  });
  subLesson(1, false);
  subLesson(2, true);
})();
