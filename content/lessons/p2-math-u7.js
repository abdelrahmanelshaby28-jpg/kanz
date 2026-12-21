/* p2 math + math_en - chapter 7 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-7-${n}`, false, fn(false)); make(`p2-me-7-${n}`, true, fn(true)); };

  // ===== وحدات السعة =====
  both(1, en => {
    const S = (a, e) => en ? e : a, L = S("لتر", "L"), ml = S("مل", "mL"), dl = S("دسل", "dL");
    const ITEMS = en ? [["a bathtub", "L"], ["a spoon of medicine", "mL"], ["a bucket", "L"], ["a small juice cup", "mL"], ["a fish tank", "L"], ["an eye dropper", "mL"], ["a big water bottle", "L"], ["a cup of tea", "mL"], ["a car's petrol tank", "L"], ["a perfume bottle", "mL"]] : [["حوض الاستحمام", "L"], ["ملعقة الدواء", "mL"], ["الجردل", "L"], ["كوب العصير الصغير", "mL"], ["حوض السمك", "L"], ["قطّارة العين", "mL"], ["زجاجة المياه الكبيرة", "L"], ["فنجان الشاي", "mL"], ["خزان البنزين", "L"], ["زجاجة العطر", "mL"]];
    return {
      title: S("وحدات السعة: اللتر والملليلتر", "Capacity: liters and milliliters"),
      intro: S("السعة هي كمية السائل التي يتسع لها الإناء. نقيسها باللتر والملليلتر. 🥛", "Capacity is how much liquid a container holds. We measure it in liters and milliliters. 🥛"),
      sections: [{ icon: "🥛", h: S("الوحدات", "Units"), html: S("<ul><li>اللتر = 1000 ملليلتر.</li><li>اللتر = 10 ديسيلترات، والديسيلتر = 100 ملليلتر.</li><li>الأشياء الكبيرة (الجردل) باللتر، والصغيرة (الملعقة) بالملليلتر.</li></ul>", "<ul><li>1 liter = 1,000 milliliters.</li><li>1 liter = 10 deciliters, and 1 deciliter = 100 milliliters.</li><li>Big containers (a bucket) in liters; small ones (a spoon) in milliliters.</li></ul>") }],
      terms: [{ t: S("لتر", "liter"), d: "1,000 mL" }, { t: S("ديسيلتر", "deciliter"), d: "100 mL" }],
      levels: [
        [S("الوحدة المناسبة", "Choose the unit"), () => { const [t, u] = pick(ITEMS); return C(S(`نقيس سعة ${t} بـ:`, `We measure ${t} in:`), [u === "L" ? S("اللتر", "liters") : S("الملليلتر", "milliliters"), u === "L" ? S("الملليلتر", "milliliters") : S("اللتر", "liters"), S("المتر", "meters"), S("الساعة", "hours")], ""); }],
        [S("لتر إلى مل", "Liters to mL"), () => { const n = ri(1, 15); return M(S(`${n} ${L} = كم ${ml}؟`, `${n} L = how many mL?`), n * 1000, [n * 100, n * 10, n + 1000], `${n} × 1,000`); }],
        [S("ديسيلتر", "Deciliters"), () => { const n = ri(1, 15); return M(S(`${n} ${dl} = كم ${ml}؟`, `${n} dL = how many mL?`), n * 100, [n * 10, n * 1000, n + 100], `${n} × 100`); }],
        [S("لتر إلى ديسيلتر", "Liters to dL"), () => { const n = ri(1, 15); return M(S(`${n} ${L} = كم ${dl}؟`, `${n} L = how many dL?`), n * 10, [n * 100, n, n + 10], `${n} × 10`); }],
        [S("نجمع السعات", "Add capacities"), () => { const a = ri(1, 9), b = ri(1, 9); return M(S(`${a} ${L} + ${b} ${L} = ؟`, `${a} L + ${b} L = ?`), a + b, [a * b, a + b + 1, a + b + 10], ""); }],
        [S("نطرح السعات", "Subtract capacities"), () => { const a = ri(10, 99), b = ri(1, a - 1); return M(S(`${a} ${L} − ${b} ${L} = ؟`, `${a} L − ${b} L = ?`), a - b, [a + b, a - b + 1, a - b + 10], ""); }],
        [S("المقارنة", "Compare"), () => { const a = ri(1, 3), c = pick([500, 900, 1000, 1500, 2000, 2500, 3000]); const A = a * 1000, s = A > c ? ">" : A < c ? "<" : "="; return C(S(`${a} ${L} □ ${c} ${ml}`, `${a} L □ ${c} mL`), [s, ...[">", "<", "="].filter(x => x !== s), "+"], `${A} ${ml}`); }],
        [S("مسائل", "Word problems"), () => { const k = ri(2, 6), c = ri(2, 5); return M(S(`في الثلاجة ${k} زجاجات عصير، في كل زجاجة ${c} ${L}. كم لترًا في كل الزجاجات؟`, `There are ${k} juice bottles with ${c} L in each. How many liters in all?`), k * c, [k + c, k * c + 1, k * c - 1], `${k} × ${c}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(1, 9), ok = rnd() < 0.5; return T(S(`${n} ${L} = ${ok ? n * 1000 : n * 100} ${ml}`, `${n} L = ${ok ? n * 1000 : n * 100} mL`), ok, `${n * 1000}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 5), b = ri(1, 9) * 100; return M(S(`في إبريق ${a} ${L} من الماء، صببنا منه ${b} ${ml}. كم ملليلترًا بقي؟`, `A jug has ${a} L of water. We pour out ${b} mL. How many mL are left?`), a * 1000 - b, [a * 1000 + b, a * 1000, a * 100 - b > 0 ? a * 100 - b : b], `${a * 1000} − ${b}`); }]
      ]
    };
  });
})();
