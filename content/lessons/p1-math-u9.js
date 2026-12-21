/* p1 math + math_en - unit 9 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-9-${n}`, false, fn(false)); make(`p1-me-9-${n}`, true, fn(true)); };

  const EM = ["🍎", "⭐", "🐟", "🌸", "🚗", "🎈", "🐱", "🍌", "⚽", "🦋", "🐤", "🍓", "🌳", "🐞", "🍪", "🚲", "🐢", "🍩"];
  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);
  const rep = (e, n) => `<span style="font-size:1.3em">${e.repeat(n)}</span>`;

  // ===== 1) جمع ثلاثة أعداد =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("جمع ثلاثة أعداد", "Adding three numbers"),
      intro: S("لجمع ثلاثة أعداد نجمع عددين أولًا ثم نضيف الثالث. نبحث عن عددين مجموعهما 10 لنسهّل! 🧮", "To add three numbers, add two first, then the third. Look for two that make 10 to make it easy! 🧮"),
      sections: [{ icon: "🧮", h: S("مثال", "Example"), html: S("<p>3 + 5 + 2: نجمع 3 + 5 = 8 ثم 8 + 2 = 10.</p><p>أو: 3 + 7 + 4 = (3 + 7) + 4 = 10 + 4 = 14.</p>", "<p>3 + 5 + 2: 3 + 5 = 8, then 8 + 2 = 10.</p><p>Or: 3 + 7 + 4 = (3 + 7) + 4 = 10 + 4 = 14.</p>") }],
      terms: [{ t: S("ثلاثة أعداد", "three addends"), d: S("نجمعها اثنين اثنين", "add them two at a time") }],
      levels: [
        [S("بالصور", "With pictures"), () => { const a = ri(1, 4), b = ri(1, 4), c = ri(1, 4), e = pick(EM); return M(`${rep(e, a)} + ${rep(e, b)} + ${rep(e, c)} = ?`, a + b + c, near(a + b + c, 1, 20), ""); }],
        [S("اجمع", "Add"), () => { const a = ri(1, 5), b = ri(1, 5), c = ri(1, 5); return M(`${a} + ${b} + ${c} = ?`, a + b + c, near(a + b + c, 1, 20), `${a + b} + ${c}`); }],
        [S("ابحث عن العشرة", "Find ten"), () => { const a = ri(1, 9), c = ri(1, 9); return M(`${a} + ${c} + ${10 - a} = ?`, 10 + c, near(10 + c, 1, 20), `(${a} + ${10 - a}) + ${c} = 10 + ${c}`); }],
        [S("الخطوة الأولى", "First step"), () => { const a = ri(1, 6), b = ri(1, 6), c = ri(1, 6); return M(S(`في ${a} + ${b} + ${c}: ما ناتج ${a} + ${b} أولًا؟`, `In ${a} + ${b} + ${c}: what is ${a} + ${b} first?`), a + b, near(a + b, 1, 20), ""); }],
        [S("قصة", "Story"), () => { const a = ri(1, 6), b = ri(1, 6), c = ri(1, 6), e = pick(EM); return M(S(`أكلت سلمى ${a} ${e} وأكل علي ${b} وأكلت مريم ${c}. كم أكلوا معًا؟`, `Salma ate ${a} ${e}, Ali ate ${b} and Mariam ate ${c}. How many did they eat in all?`), a + b + c, near(a + b + c, 1, 20), ""); }],
        [S("الناقص", "Missing number"), () => { const a = ri(1, 5), b = ri(1, 5), c = ri(1, 5); return M(`${a} + □ + ${c} = ${a + b + c}`, b, near(b, 0, 10), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1, 6), b = ri(1, 6), c = ri(1, 6), ok = rnd() < 0.5; return T(`${a} + ${b} + ${c} = ${ok ? a + b + c : a + b + c + 1}`, ok, `${a + b + c}`); }],
        [S("الترتيب", "Order"), () => { const a = ri(1, 8), b = ri(1, 8), c = ri(1, 8); if (new Set([a, b, c]).size < 3) return null; return C(`${a} + ${b} + ${c} = ${c} + ${a} + □`, [b, a, c, a + b].map(String).filter((x, i, A) => A.indexOf(x) === i).concat(["0"]).slice(0, 4), S("ترتيب الأعداد لا يغير المجموع", "Changing the order does not change the sum")); }],
        [S("الأزواج المتساوية", "Doubles plus one"), () => { const a = ri(2, 7), c = ri(1, 4); return M(`${a} + ${a} + ${c} = ?`, 2 * a + c, near(2 * a + c, 1, 20), `${2 * a} + ${c}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 6), b = ri(2, 6), c = ri(2, 6); return M(S(`في الفصل ${a} أولاد و ${b} بنات ثم جاء ${c} آخرون. كم صار العدد؟ 🧒`, `There are ${a} boys and ${b} girls, then ${c} more children come. How many now? 🧒`), a + b + c, near(a + b + c, 1, 20), ""); }]
      ]
    };
  });
})();
