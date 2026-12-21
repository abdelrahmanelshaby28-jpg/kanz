/* m3 (prep 3) math + math_en - unit 4 (built by tools/asm9.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m3-math-4-${n}`, false, fn(false)); make(`m3-me-4-${n}`, true, fn(true)); };

  const r2 = x => Math.round(x * 100) / 100;
  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / a.length); };
  // sets with integer mean and integer standard deviation
  const NICE = [[2, 4, 4, 4, 5, 5, 7, 9], [1, 3, 5, 7, 9], [3, 5, 7], [2, 6], [4, 8], [1, 5], [10, 14], [6, 10], [5, 5, 5, 5], [1, 1, 5, 5], [2, 2, 8, 8], [3, 3, 9, 9], [0, 6], [7, 13], [9, 15]];

  // ===== 1) مقاييس التشتت =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("مقاييس التشتت", "Measures of dispersion"),
      intro: S("هل القيم متقاربة أم متباعدة؟ مقاييس التشتت تجيب: المدى والانحراف المعياري. 📊", "Are the values close together or spread out? Measures of dispersion tell us: the range and the standard deviation. 📊"),
      sections: [{ icon: "📊", h: S("المفاهيم", "Key ideas"), html: S("<ul><li><b>المدى</b> = أكبر قيمة − أصغر قيمة (أبسط مقاييس التشتت).</li><li><b>الانحراف المعياري</b> σ = √( مجموع (x − x̄)² ÷ n ) وهو أدق مقاييس التشتت.</li><li>كلما صغر الانحراف المعياري كانت القيم أكثر تجانسًا.</li><li>إذا تساوت كل القيم فإن σ = 0.</li></ul>", "<ul><li><b>Range</b> = largest value − smallest value (the simplest measure).</li><li><b>Standard deviation</b> σ = √( Σ(x − x̄)² ÷ n ), the most accurate measure.</li><li>The smaller σ is, the more consistent the values.</li><li>If all values are equal, σ = 0.</li></ul>") },
        { icon: "✏️", h: S("مثال", "Example"), html: "<p>2, 6 → x̄ = 4، (2−4)² + (6−4)² = 8، 8 ÷ 2 = 4، σ = √4 = 2</p>" }],
      terms: [{ t: S("المدى", "range"), d: S("أكبر قيمة − أصغر قيمة", "largest − smallest value") }, { t: S("الانحراف المعياري", "standard deviation"), d: S("الجذر التربيعي لمتوسط مربعات انحرافات القيم عن وسطها", "the square root of the mean of squared deviations") }],
      levels: [
        [S("المدى", "Range"), () => { const a = Array.from({ length: ri(5, 7) }, () => ri(3, 60)); const R = Math.max(...a) - Math.min(...a); if (!R) return null; return M(S(`مدى القيم ${a.join("، ")} هو:`, `The range of ${a.join(", ")} is:`), R, [Math.max(...a), Math.min(...a), R + 1], `${Math.max(...a)} − ${Math.min(...a)} = ${R}`); }],
        [S("الوسط الحسابي", "Mean"), () => { const n = ri(4, 6), m = ri(5, 30); const a = Array.from({ length: n - 1 }, () => m + ri(-5, 5)); a.push(m * n - a.reduce((s, x) => s + x, 0)); if (a[n - 1] < 0) return null; return M(S(`الوسط الحسابي للقيم ${a.join("، ")} هو:`, `The mean of ${a.join(", ")} is:`), m, [m + 1, m * n, m - 1], `${m * n} ÷ ${n} = ${m}`); }],
        [S("الانحراف عن الوسط", "Deviation from the mean"), () => { const m = ri(10, 40), x = m + ri(-9, 9); if (x === m) return null; const d = x - m; return C(S(`إذا كان الوسط ${m} فإن انحراف القيمة ${x} عن الوسط =`, `If the mean is ${m}, the deviation of ${x} from the mean =`), [neg(d), neg(-d), String(x + m), neg(d * d)].filter((v, i, A) => A.indexOf(v) === i).concat([neg(d + 1)]).slice(0, 4), `${x} − ${m}`); }],
        [S("مربع الانحراف", "Squared deviation"), () => { const d = ri(1, 12) * (rnd() < 0.5 ? -1 : 1); return M(`(${neg(d)})² = ?`, d * d, [2 * Math.abs(d), d * d + 1, Math.abs(d)], ""); }],
        [S("الانحراف المعياري", "Standard deviation"), () => { const base = pick(NICE), k = ri(0, 20); const a = base.map(x => x + k); const s = sd(a); return M(S(`الانحراف المعياري للقيم ${a.join("، ")} هو:`, `The standard deviation of ${a.join(", ")} is:`), r2(s), [r2(s * s), r2(s + 1), r2(mean(a))], S(`الوسط = ${mean(a)}`, `mean = ${mean(a)}`)); }],
        [S("من التباين إلى الانحراف", "From variance to σ"), () => { const s = ri(1, 15); return M(S(`إذا كان متوسط مربعات الانحرافات = ${s * s} فإن σ =`, `If the mean of squared deviations is ${s * s}, then σ =`), s, [s * s, 2 * s, s + 1], `√${s * s} = ${s}`); }],
        [S("قيم متساوية", "Equal values"), () => { const v = ri(2, 99), n = ri(3, 8); return M(S(`الانحراف المعياري لـ ${n} قيم كل منها ${v} يساوي:`, `The standard deviation of ${n} values each equal to ${v} is:`), 0, [v, 1, n], S("لا يوجد تشتت", "there is no spread")); }],
        [S("أيهما أكثر تجانسًا؟", "Which is more consistent?"), () => { const a = ri(1, 9), b = a + ri(1, 9); const ok = rnd() < 0.5; return T(S(`المجموعة التي انحرافها المعياري ${ok ? a : b} أكثر تجانسًا من المجموعة التي انحرافها المعياري ${ok ? b : a}`, `A set with σ = ${ok ? a : b} is more consistent than a set with σ = ${ok ? b : a}`), ok, S("الأصغر في σ أكثر تجانسًا", "the smaller σ is more consistent")); }],
        [S("إضافة عدد ثابت", "Adding a constant"), () => { const s = ri(1, 12), k = ri(2, 20); return M(S(`إذا كان σ لمجموعة قيم = ${s} ثم أضفنا ${k} لكل قيمة فإن σ الجديد =`, `If σ of a set is ${s} and we add ${k} to every value, the new σ =`), s, [s + k, s * k, k], S("الإضافة لا تغير التشتت", "adding a constant does not change the spread")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const m = ri(10, 50), d = ri(1, 9); const a = [m - d, m + d]; return M(S(`الانحراف المعياري للقيمتين ${a[0]}، ${a[1]} هو:`, `The standard deviation of ${a[0]} and ${a[1]} is:`), d, [2 * d, d * d, m], S(`الوسط ${m} وكل انحراف = ${d}`, `mean ${m}, each deviation = ${d}`)); }]
      ]
    };
  });
})();
