/* p5 math + math_en - unit 6 (built by tools/asm5.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p5-math-6-${n}`, false, fn(false)); make(`p5-me-6-${n}`, true, fn(true)); };

  const r4 = x => Math.round(x * 10000) / 10000;
  const dec = (lo, hi, dp) => r4(ri(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp);
  const sx = x => String(r4(x));
  const DO = (ans, alts) => [ans, ...alts].map(sx).filter((x, i, a) => a.indexOf(x) === i).concat([sx(ans + 1), sx(ans * 2 + 0.5)]).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
  // ===== ترتيب العمليات مع الكسور العشرية =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("ترتيب العمليات مع الكسور العشرية", "Order of operations with decimals"),
      intro: S("الأقواس أولًا، ثم الضرب والقسمة من اليسار إلى اليمين، ثم الجمع والطرح. 🚦", "Brackets first, then × and ÷ from left to right, then + and −. 🚦"),
      sections: [{ icon: "🚦", h: S("مثال", "Example"), html: S("<p>8.2 ÷ 0.4 × 0.1: نقسم أولًا (من اليسار): 8.2 ÷ 0.4 = 20.5، ثم × 0.1 = 2.05.</p><p>3 + 2.5 × 4 = 3 + 10 = 13</p>", "<p>8.2 ÷ 0.4 × 0.1: divide first (left to right): 8.2 ÷ 0.4 = 20.5, then × 0.1 = 2.05.</p><p>3 + 2.5 × 4 = 3 + 10 = 13</p>") }],
      terms: [{ t: S("الأولوية", "priority"), d: "( ) → × ÷ → + −" }],
      levels: [
        [S("ضرب ثم جمع", "× then +"), () => { const a = ri(1, 9), b = dec(0.5, 5, 1), c = ri(2, 9); return C(`${a} + ${b} × ${c} = ?`, DO(a + b * c, [(a + b) * c, a + b + c, a * b + c]), `${a} + ${sx(b * c)}`); }],
        [S("الأقواس أولًا", "Brackets first"), () => { const a = dec(1, 5, 1), b = dec(1, 5, 1), c = ri(2, 6); return C(`(${a} + ${b}) × ${c} = ?`, DO((a + b) * c, [a + b * c, a * c + b, (a + b) + c]), `${sx(a + b)} × ${c}`); }],
        [S("قسمة ثم طرح", "÷ then −"), () => { const d = ri(2, 5), q = dec(1, 9, 1), a = dec(q + 1, 20, 1); return C(`${a} − ${sx(d * q)} ÷ ${d} = ?`, DO(a - q, [(a - d * q) / d, a - d * q, a + q]), `${a} − ${q}`); }],
        [S("من اليسار إلى اليمين", "Left to right"), () => { const a = dec(2, 9, 1), b = pick([2, 4, 5]), c = pick([10, 0.1, 2]); return C(`${a} ÷ ${b} × ${c} = ?`, DO(a / b * c, [a / (b * c), a * c / 10, a / b + c]), S("الضرب والقسمة من اليسار إلى اليمين.", "× and ÷ from left to right.")); }],
        [S("ما الخطوة الأولى؟", "What comes first?"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 1), c = ri(2, 9); const k = ri(0, 1); const ex = k ? `${a} + ${b} × ${c}` : `(${a} + ${b}) × ${c}`; return C(S(`ما أول خطوة في ${ex}؟`, `What is the first step in ${ex}?`), k ? [`${b} × ${c}`, `${a} + ${b}`, `${a} × ${c}`, `${a} + ${c}`] : [`${a} + ${b}`, `${b} × ${c}`, `${a} × ${c}`, `${b} + ${c}`], ""); }],
        [S("ضع الأقواس", "Place the brackets"), () => { const a = ri(1, 9), b = dec(0.5, 5, 1), c = ri(2, 6); const t = r4((a + b) * c); if (t === r4(a + b * c)) return null; return C(S(`أين نضع الأقواس ليكون الناتج ${t}؟ ${a} + ${b} × ${c}`, `Where do brackets go to get ${t}? ${a} + ${b} × ${c}`), [`(${a} + ${b}) × ${c}`, `${a} + (${b} × ${c})`, `${a} + ${b} × (${c})`, S("بدون أقواس", "no brackets")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1, 9), b = dec(0.5, 5, 1), c = ri(2, 9), ok = rnd() < 0.5; return T(`${a} + ${b} × ${c} = ${ok ? sx(a + b * c) : sx((a + b) * c)}`, ok || r4(a + b * c) === r4((a + b) * c), sx(a + b * c)); }],
        [S("مسائل", "Word problems"), () => { const k = ri(2, 6), p = dec(1, 9, 2), e = dec(1, 9, 1); return C(S(`اشترت سارة ${k} كراسات ثمن الواحدة ${p} جنيه وقلمًا بـ ${e} جنيه. ما المبلغ؟ (${k} × ${p} + ${e})`, `Sara bought ${k} notebooks at ${p} each and a pen for ${e}. How much? (${k} × ${p} + ${e})`), DO(k * p + e, [k * (p + e), k + p + e, k * p]), ""); }],
        [S("ثلاث عمليات", "Three operations"), () => { const a = dec(1, 9, 1), b = ri(2, 5), c = dec(1, 5, 1), d = ri(2, 4); return C(`${a} × ${b} − ${c} × ${d} = ?`, DO(a * b - c * d, [(a * b - c) * d, a * (b - c) * d, a * b + c * d]), `${sx(a * b)} − ${sx(c * d)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = dec(1, 5, 1), b = dec(1, 5, 1), c = ri(2, 5), d = dec(0.5, 2, 1); return C(`(${a} + ${b}) × ${c} − ${d} = ?`, DO((a + b) * c - d, [a + b * c - d, (a + b) * (c - d), (a + b) * c + d]), ""); }]
      ]
    };
  });
})();
