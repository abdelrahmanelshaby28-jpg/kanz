/* p2 math + math_en - chapter 2 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-2-${n}`, false, fn(false)); make(`p2-me-2-${n}`, true, fn(true)); };

  const NA = ["أحمد", "سارة", "عمر", "ليلى", "يوسف", "مريم"], NE = ["Ahmed", "Sara", "Omar", "Laila", "Youssef", "Mariam"];
  const col = (a, b, op) => `<table style="direction:ltr;margin:4px auto;font-size:1.2em"><tr><td></td><td>${a}</td></tr><tr><td>${op}</td><td style="border-bottom:2px solid currentColor">${b}</td></tr><tr><td></td><td>?</td></tr></table>`;
  // a + b with (reg=true) or without regrouping in the ones
  const pairAdd = (reg, lo, hi) => { for (let t = 0; t < 200; t++) { const a = ri(lo, hi), b = ri(lo, hi); const r = (a % 10) + (b % 10) >= 10; if (r === reg && a + b <= 99) return [a, b]; } return [12, 13]; };
  const addLesson = (n, reg) => both(n, en => {
    const S = (a, e) => en ? e : a;
    const P = () => pairAdd(reg, 10, 89);
    return {
      title: reg ? S("الجمع الرأسي مع إعادة التجميع", "Adding with regrouping") : S("الجمع الرأسي بدون إعادة تجميع", "Adding without regrouping"),
      intro: reg ? S("إذا زاد مجموع الآحاد على 9 نكوّن عشرة جديدة ونحملها إلى العشرات. ➕🔟", "If the ones add up to more than 9, we make a new ten and carry it to the tens. ➕🔟") : S("نكتب العددين تحت بعضهما: الآحاد تحت الآحاد والعشرات تحت العشرات، ونجمع من اليمين. ➕", "Write the numbers in columns: ones under ones, tens under tens, and add starting from the ones. ➕"),
      sections: [{ icon: "➕", h: S("الجمع الرأسي", "Column addition"), html: reg ? S("<p>47 + 25: نجمع الآحاد 7 + 5 = 12 ← نكتب 2 ونحمل 1 إلى العشرات، ثم 4 + 2 + 1 = 7 ← الناتج 72.</p>", "<p>47 + 25: ones 7 + 5 = 12 → write 2 and carry 1 to the tens; then 4 + 2 + 1 = 7 → 72.</p>") : S("<p>34 + 25: الآحاد 4 + 5 = 9، والعشرات 3 + 2 = 5 ← الناتج 59.</p>", "<p>34 + 25: ones 4 + 5 = 9, tens 3 + 2 = 5 → 59.</p>") }],
      terms: [{ t: S("الآحاد", "ones"), d: S("المنزلة الأولى من اليمين", "the first place on the right") }, { t: S("العشرات", "tens"), d: S("المنزلة الثانية", "the second place") }],
      levels: [
        [S("نجمع رأسيًا", "Add in columns"), () => { const [a, b] = P(); return M(`${col(a, b, "+")}`.replace("?", "?") + ` ${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 1], ""); }],
        [S("جمل الجمع", "Number sentences"), () => { const [a, b] = P(); return M(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 1, a + b + 1], ""); }],
        [S("جمع الآحاد", "Add the ones"), () => { const [a, b] = P(); const s = (a % 10) + (b % 10); return M(S(`في ${a} + ${b}: كم مجموع الآحاد؟`, `In ${a} + ${b}: what do the ones add up to?`), s, [s + 1, s - 1 >= 0 ? s - 1 : 2, Math.floor(a / 10) + Math.floor(b / 10)], `${a % 10} + ${b % 10}`); }],
        [S("جمع العشرات", "Add the tens"), () => { const [a, b] = P(); const t = Math.floor(a / 10) + Math.floor(b / 10) + (reg ? 1 : 0); return M(S(`في ${a} + ${b}: كم عدد العشرات في الناتج؟`, `In ${a} + ${b}: how many tens are in the answer?`), t, [t + 1, t - 1, Math.floor(a / 10) + Math.floor(b / 10) + (reg ? 0 : 1)], reg ? S("لا تنسَ العشرة المحمولة.", "Don't forget the carried ten.") : ""); }],
        [S("مسائل", "Word problems"), () => { const [a, b] = P(), k = ri(0, 5); return M(S(`مع ${NA[k]} ${a} قلمًا واشترى ${b} قلمًا. كم قلمًا معه الآن؟`, `${NE[k]} has ${a} pencils and buys ${b} more. How many pencils now?`), a + b, [a + b + 10, a + b - 1, a - b > 0 ? a - b : a + 1], `${a} + ${b}`); }],
        [S("العدد الناقص", "Missing number"), () => { const [a, b] = P(); return M(`${a} + □ = ${a + b}`, b, [b + 10, b + 1, a], `${a + b} − ${a}`); }],
        [S("الرقم الناقص", "Missing digit"), () => { const [a, b] = P(); const s = String(a + b); const k = ri(0, 1); const dg = s[k]; return M(`${a} + ${b} = ${s.split("").map((c, i) => i === k ? "□" : c).join("")}`, Number(dg), [(Number(dg) + 1) % 10, (Number(dg) + 9) % 10, (Number(dg) + 2) % 10], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [a, b] = P(), ok = rnd() < 0.5; const sh = ok ? a + b : a + b + (reg ? -10 : 10); return T(`${a} + ${b} = ${sh}`, ok, `${a + b}`); }],
        [S("التحقق", "Check"), () => { const [a, b] = P(); return C(S(`أي عملية تتحقق بها من ${a} + ${b} = ${a + b}؟`, `Which checks ${a} + ${b} = ${a + b}?`), [`${a + b} − ${b} = ${a}`, `${a + b} + ${b} = ${a}`, `${a} − ${b} = ${a + b}`, `${b} − ${a} = ${a + b}`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(10, 40), b = ri(10, 30), c = ri(1, 9); if (a + b + c > 99) return null; return M(`${a} + ${b} + ${c} = ?`, a + b + c, [a + b + c + 10, a + b, a + b + c - 1], ""); }]
      ]
    };
  });
  addLesson(1, false);
  addLesson(2, true);
})();
