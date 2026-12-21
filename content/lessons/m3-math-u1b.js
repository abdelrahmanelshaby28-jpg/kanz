/* m3 (prep 3) math + math_en - unit 1 addition: exponential equations */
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
  const both = (n, fn) => { make(`m3-math-1-${n}`, false, fn(false)); make(`m3-me-1-${n}`, true, fn(true)); };

  const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  const sp = n => String(n).split("").map(c => SUP[c] || c).join("");
  const pw = (b, n) => n === 1 ? b : b + sp(n);
  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const VAR = ["x", "y", "a", "b", "m", "n"];
  // ===== 2) المعادلات الأسية =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const CH = { "x": "ˣ", "y": "ʸ", "+": "⁺", "-": "⁻", "−": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
    const sx = s => String(s).split("").map(c => CH[c] || c).join("");
    const frac = (b, k) => "1/" + String(Math.pow(b, k));
    const BM = { 4: [2, 2], 8: [2, 3], 9: [3, 2], 25: [5, 2] };
    return {
      title: S("المعادلات الأسية", "Exponential equations"),
      intro: S("لحل معادلة أسية نُوحّد الأساس ثم نساوي الأسس. 🔢", "To solve an exponential equation we make the bases equal, then set the exponents equal. 🔢"),
      sections: [{ icon: "🔢", h: S("القاعدة الأساسية", "The key rule"), html: S("<p>إذا كان <b>a<sup>m</sup> = a<sup>n</sup></b> وكان a &gt; 0 و a ≠ 1 فإن <b>m = n</b>.</p><p>خطوات الحل: (1) نحوّل الطرفين إلى الأساس نفسه، (2) نساوي الأسس، (3) نحل المعادلة الناتجة، (4) نتحقق بالتعويض.</p>", "<p>If <b>a<sup>m</sup> = a<sup>n</sup></b> with a &gt; 0 and a ≠ 1, then <b>m = n</b>.</p><p>Steps: (1) write both sides with the same base, (2) equate the exponents, (3) solve, (4) check by substitution.</p>") },
        { icon: "✏️", h: S("أساسات يجب حفظها", "Bases worth knowing"), html: "<p>4 = 2²، 8 = 2³، 16 = 2⁴، 32 = 2⁵، 9 = 3²، 27 = 3³، 25 = 5²، 125 = 5³.</p><p>2ˣ = 1/8 = 2⁻³ ⟹ x = −3</p>" },
        { icon: "⚠️", h: S("تنبيهات", "Notes"), html: S("<ul><li>a⁰ = 1 لكل a ≠ 0، فـ bˣ = 1 تعني x = 0.</li><li>a⁻ⁿ = 1 ÷ aⁿ.</li><li>(aᵐ)ⁿ = aᵐⁿ، ومنها 4ˣ = 2²ˣ.</li><li>نتحقق دائمًا بالتعويض في المعادلة الأصلية.</li></ul>", "<ul><li>a⁰ = 1 for every a ≠ 0, so bˣ = 1 gives x = 0.</li><li>a⁻ⁿ = 1 ÷ aⁿ.</li><li>(aᵐ)ⁿ = aᵐⁿ, so 4ˣ = 2²ˣ.</li><li>Always check by substitution.</li></ul>") }],
      terms: [
        { t: S("المعادلة الأسية", "exponential equation"), d: S("معادلة المجهول فيها في موضع الأس", "an equation in which the unknown is in the exponent") },
        { t: S("توحيد الأساس", "equal bases"), d: S("كتابة الطرفين على صورة قوة للأساس نفسه", "writing both sides as powers of the same base") },
        { t: S("a⁰ = 1", "a⁰ = 1"), d: S("أي عدد غير الصفر أسه صفر يساوي 1", "any non-zero number to the power zero is 1") }
      ],
      levels: [
        [S("مباشرة", "Direct"), () => { const b = pick([2, 3, 5, 7]), k = pick([2, 3, 4]); return M(S(`${b}ˣ = ${Math.pow(b, k)}، فإن x =`, `${b}ˣ = ${Math.pow(b, k)}, so x =`), k, [k + 1, k + 2, k * b], `${b}ˣ = ${b}${sx(k)}`); }],
        [S("أساس مشترك", "Common base"), () => {
          const a = pick([4, 8, 9, 25]), m = BM[a][1], b = BM[a][0];
          const N = m * pick([1, 2, 3, 4, 5, 6]);
          return M(S(`${a}ˣ = ${b}${sx(N)}، فإن x =`, `${a}ˣ = ${b}${sx(N)}, so x =`), N / m, [N, N / m + 1, N / m + 2], `${a} = ${b}${sx(m)} ⟹ ${m}x = ${N} ⟹ x = ${N / m}`);
        }],
        [S("جمع في الأس", "Adding in the exponent"), () => { const b = pick([2, 3]), c = pick([1, 2, 3]), k = c + pick([2, 3]); return M(S(`${b}${sx("x+" + c)} = ${Math.pow(b, k)}، فإن x =`, `${b}${sx("x+" + c)} = ${Math.pow(b, k)}, so x =`), k - c, [k + c, k, k - c + 1], `x + ${c} = ${k} ⟹ x = ${k - c}`); }],
        [S("طرح في الأس", "Subtracting in the exponent"), () => { const b = pick([2, 3, 5]), c = pick([1, 2, 3]), k = pick([2, 3]); return M(S(`${b}${sx("x-" + c)} = ${Math.pow(b, k)}، فإن x =`, `${b}${sx("x-" + c)} = ${Math.pow(b, k)}, so x =`), k + c, [k, k + c + 1, k + c + 2], `x − ${c} = ${k} ⟹ x = ${k + c}`); }],
        [S("أسس سالبة", "Negative exponents"), () => { const b = pick([2, 3, 5]), k = pick([1, 2, 3, 4]); return M(S(`${b}ˣ = ${frac(b, k)}، فإن x =`, `${b}ˣ = 1/${Math.pow(b, k)}, so x =`), -k, [k, k + 1, k + 2], `${b}ˣ = ${b}${sx("-" + k)} ⟹ x = −${k}`); }],
        [S("معامل في الأس", "Coefficient in the exponent"), () => {
          const b = pick([2, 3]), m = pick([2, 3]), t = pick([1, 2, 3]), k = m * t, val = Math.pow(b, k);
          const rhs = val <= 1000 ? String(val) : `${b}${sx(k)}`;
          return M(S(`${b}${sx(m + "x")} = ${rhs}، فإن x =`, `${b}${sx(m + "x")} = ${rhs}, so x =`), t, [k, t + 1, t + 2], `${m}x = ${k} ⟹ x = ${t}`);
        }],
        [S("الأس صفر", "Power zero"), () => {
          const b = pick([2, 3, 5, 7, 10, 11, 13]);
          if (rnd() < 0.5) return M(S(`${b}ˣ = 1، فإن x =`, `${b}ˣ = 1, so x =`), 0, [1, b, 2], S("أي عدد غير الصفر أسه صفر = 1", "any non-zero number to the power zero is 1"));
          return M(S(`${b}⁰ =`, `${b}⁰ =`), 1, [0, b, b + 1], S("أي عدد غير الصفر أسه صفر = 1", "any non-zero number to the power zero is 1"));
        }],
        [S("أساسان مختلفان", "Two different bases"), () => { const b = pick([2, 3]), a = pick([1, 2, 3]), d = pick([1, 2]); return M(S(`${b}${sx("x+" + a)} = ${b * b}${sx("x-" + d)}، فإن x =`, `${b}${sx("x+" + a)} = ${b * b}${sx("x-" + d)}, so x =`), a + 2 * d, [a + d, 2 * a + d, a + 2 * d + 1], `x + ${a} = 2(x − ${d}) ⟹ x = ${a + 2 * d}`); }],
        [S("معادلة من الدرجة الثانية", "A quadratic in disguise"), () => { const b = pick([2, 3]), k = pick([2, 3, 4]), big = rnd() < 0.5; const B = Math.pow(b, k); const q = `${b}${sx("2x")} − ${B + 1}·${b}ˣ + ${B} = 0`; return M(S(`${q}، فإن ${big ? "أكبر" : "أصغر"} قيمة لـ x =`, `${q}, so the ${big ? "largest" : "smallest"} value of x =`), big ? k : 0, big ? [0, k + 1, k + 2] : [k, 1, k + 1], S(`بوضع y = ${b}ˣ: y² − ${B + 1}y + ${B} = 0 ⟹ y = 1 أو ${B} ⟹ x = 0 أو ${k}`, `let y = ${b}ˣ: y² − ${B + 1}y + ${B} = 0 ⟹ y = 1 or ${B} ⟹ x = 0 or ${k}`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const b = pick([2, 3, 5]), c = pick([1, 2, 3]), k = pick([1, 2]); return M(S(`${b}${sx("x+" + c)} = ${frac(b, k)}، فإن x =`, `${b}${sx("x+" + c)} = 1/${Math.pow(b, k)}, so x =`), -k - c, [k + c, k + c + 1, k + c + 2], `x + ${c} = −${k} ⟹ x = −${k + c}`); }]
      ]
    };
  });
})();
