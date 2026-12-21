/* m3 (prep 3) math + math_en - unit 1 (built by tools/asm9.ps1 from the shared math header) */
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

  // ===== 1) قوة القوة وقوانين الأسس =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("قوة القوة وقوانين الأسس", "Power of powers and the laws of exponents"),
      intro: S("نتعلم كيف نبسط القوى بسرعة باستخدام قوانين الأسس، مثل (a²)³ = a⁶. 🚀", "Learn to simplify powers quickly with the laws of exponents, like (a²)³ = a⁶. 🚀"),
      sections: [{ icon: "📐", h: S("قوانين الأسس", "Laws of exponents"), html: S("<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ</li><li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)</li><li>(aᵐ)ⁿ = aᵐⁿ (قوة القوة)</li><li>(ab)ⁿ = aⁿbⁿ</li><li>a⁰ = 1 (a ≠ 0)</li><li>a⁻ⁿ = 1 / aⁿ</li></ul>", "<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ</li><li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)</li><li>(aᵐ)ⁿ = aᵐⁿ (power of a power)</li><li>(ab)ⁿ = aⁿbⁿ</li><li>a⁰ = 1 (a ≠ 0)</li><li>a⁻ⁿ = 1 / aⁿ</li></ul>") },
        { icon: "✏️", h: S("مثال", "Example"), html: "<p>(3x²y)² = 9x⁴y²</p><p>(2³)² = 2⁶ = 64</p>" }],
      terms: [{ t: S("الأساس", "base"), d: S("العدد المكرر في الضرب", "the repeated factor") }, { t: S("الأس", "exponent"), d: S("عدد مرات تكرار الأساس", "how many times the base is multiplied") }],
      levels: [
        [S("ضرب قوى لها نفس الأساس", "Multiply same base"), () => { const v = pick(VAR), m = ri(2, 12), n = ri(2, 12); return C(`${pw(v, m)} × ${pw(v, n)} = ?`, [pw(v, m + n), pw(v, m * n), pw(v, Math.abs(m - n) || 1), pw(v + "²", m + n)].filter((x, i, A) => A.indexOf(x) === i).concat([pw(v, m + n + 1)]).slice(0, 4), S(`نجمع الأسس: ${m} + ${n}`, `add the exponents: ${m} + ${n}`)); }],
        [S("قسمة قوى لها نفس الأساس", "Divide same base"), () => { const v = pick(VAR), n = ri(2, 9), m = n + ri(1, 9); return C(`${pw(v, m)} ÷ ${pw(v, n)} = ?`, [pw(v, m - n), pw(v, m + n), pw(v, m * n), pw(v, m - n + 1)].filter((x, i, A) => A.indexOf(x) === i).slice(0, 4), S(`نطرح الأسس: ${m} − ${n}`, `subtract the exponents: ${m} − ${n}`)); }],
        [S("قوة القوة", "Power of a power"), () => { const v = pick(VAR), m = ri(2, 9), n = ri(2, 6); return C(`(${pw(v, m)})${sp(n)} = ?`, [pw(v, m * n), pw(v, m + n), pw(v, m * n + 1), pw(v, Math.abs(m - n) + 1)].filter((x, i, A) => A.indexOf(x) === i).concat([pw(v, m * n + 2)]).slice(0, 4), S(`نضرب الأسس: ${m} × ${n}`, `multiply the exponents: ${m} × ${n}`)); }],
        [S("قيمة عددية", "Evaluate"), () => { const b = pick([2, 3, 2, 5, 10]), m = ri(1, b === 2 ? 3 : 2), n = ri(2, b === 2 ? 3 : 2); const v = Math.pow(b, m * n); return M(`(${pw(b, m)})${sp(n)} = ?`, v, [Math.pow(b, m + n), v * b, b * m * n], `${pw(b, m * n)} = ${v}`); }],
        [S("قوة حاصل الضرب", "Power of a product"), () => { const k = ri(2, 5), m = ri(1, 4), n = ri(2, 3); return C(`(${k}${pw("x", m)}y)${sp(n)} = ?`, [`${Math.pow(k, n)}${pw("x", m * n)}${pw("y", n)}`, `${k * n}${pw("x", m * n)}${pw("y", n)}`, `${Math.pow(k, n)}${pw("x", m + n)}${pw("y", n)}`, `${k}${pw("x", m * n)}${pw("y", n)}`].filter((x, i, A) => A.indexOf(x) === i).concat([`${Math.pow(k, n)}${pw("x", m * n)}y`]).slice(0, 4), S("نرفع كل عامل للقوة", "raise every factor to the power")); }],
        [S("الأس الصفري", "Zero exponent"), () => { const b = pick(["x", "a", "y"]) , k = ri(2, 99), ok = rnd() < 0.5; return T(`${ok ? `(${k}${b})⁰ = 1` : `(${k}${b})⁰ = 0`}`, ok, S("أي عدد لا يساوي صفرًا أسه صفر = 1", "any non-zero number to the power 0 equals 1")); }],
        [S("الأس السالب", "Negative exponent"), () => { const b = pick([2, 3, 4, 5, 10]), n = ri(1, 3); const v = Math.pow(b, n); return C(`${b}${sp(-n)} = ?`, [`1/${v}`, `−${v}`, `${v}`, `−1/${v}`], `${b}${sp(-n)} = 1/${pw(b, n)}`); }],
        [S("تبسيط", "Simplify"), () => { const m = ri(2, 6), n = ri(2, 4), p = ri(1, 9); return C(`(${pw("a", m)})${sp(n)} × ${pw("a", p)} = ?`, [pw("a", m * n + p), pw("a", m + n + p), pw("a", m * n * p), pw("a", m * (n + p))].filter((x, i, A) => A.indexOf(x) === i).concat([pw("a", m * n + p + 1)]).slice(0, 4), `${pw("a", m * n)} × ${pw("a", p)}`); }],
        [S("أوجد الأس المجهول", "Find the missing exponent"), () => { const m = ri(2, 8), n = ri(2, 6); return M(S(`إذا كان (${pw("x", m)})ᵏ = ${pw("x", m * n)} فإن k =`, `If (${pw("x", m)})ᵏ = ${pw("x", m * n)}, then k =`), n, [m * n - m, m + n, n + 1], `${m} × k = ${m * n}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 4), m = ri(1, 3), n = ri(2, 3), p = ri(1, 3); const num = Math.pow(a, n); return C(S(`مساحة مربع طول ضلعه ${a}${pw("x", m)}${pw("y", p)} وحدة طول تساوي:`, `The area of a square with side ${a}${pw("x", m)}${pw("y", p)} length units is:`), [`${a * a}${pw("x", 2 * m)}${pw("y", 2 * p)}`, `${2 * a}${pw("x", 2 * m)}${pw("y", 2 * p)}`, `${a * a}${pw("x", m + 2)}${pw("y", p + 2)}`, `${4 * a}${pw("x", m)}${pw("y", p)}`].filter((x, i, A) => A.indexOf(x) === i).slice(0, 4), S("المساحة = (الضلع)²", "area = (side)²")); }]
      ]
    };
  });
})();
