/* m2 (prep 2) math + math_en - unit 2 (built by tools/asm8.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m2-math-2-${n}`, false, fn(false)); make(`m2-me-2-${n}`, true, fn(true)); };

  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  // كتابة الحدود: co(3,"x")="3x", co(1,"x")="x", co(-1,"x")="−x"
  const co = (c, v) => v ? (c === 1 ? v : c === -1 ? "−" + v : (c < 0 ? "−" + (-c) : c) + v) : (c < 0 ? "−" + (-c) : String(c));
  // poly([[3,"x²"],[−5,"x"],[2,""]]) → "3x² − 5x + 2"
  const poly = ts => ts.filter(t => t[0] !== 0).map((t, i) => { const s = co(Math.abs(t[0]), t[1]); return i === 0 ? co(t[0], t[1]) : (t[0] < 0 ? " − " : " + ") + s; }).join("");
  const lin = (v, p) => p === 0 ? v : `${v} ${p < 0 ? "−" : "+"} ${Math.abs(p)}`; // x + 3 / x − 3
  const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };

  // ===== 1) التحليل بإخراج العامل المشترك الأكبر =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التحليل بإخراج العامل المشترك الأكبر", "Factoring out the GCF"),
      intro: S("نبحث عن أكبر عامل مشترك بين كل الحدود ونخرجه خارج القوس: 6x² + 9x = 3x(2x + 3). 🧲", "Find the greatest factor common to every term and take it outside a bracket: 6x² + 9x = 3x(2x + 3). 🧲"),
      sections: [{ icon: "🧲", h: S("الخطوات", "Steps"), html: S("<ol><li>نوجد ع.م.أ للمعاملات العددية.</li><li>نأخذ المتغير المشترك بأصغر أس.</li><li>نقسم كل حد على ع.م.أ ونكتب الناتج داخل القوس.</li></ol><p>مثال: 12x³y − 8x²y² = 4x²y(3x − 2y).</p>", "<ol><li>Find the GCF of the numbers.</li><li>Take the common variable with the smallest power.</li><li>Divide every term by the GCF and write the result inside the bracket.</li></ol><p>Example: 12x³y − 8x²y² = 4x²y(3x − 2y).</p>") }],
      terms: [{ t: S("التحليل", "factorization"), d: S("كتابة المقدار كحاصل ضرب عوامل", "writing an expression as a product of factors") }],
      levels: [
        [S("ع.م.أ للحدود", "GCF of terms"), () => { const g = ri(2, 9), a = ri(1, 7), b = ri(1, 7); if (gcd(a, b) !== 1) return null; return C(S(`ع.م.أ للحدين ${g * a}x² و ${g * b}x هو:`, `The GCF of ${g * a}x² and ${g * b}x is:`), [`${g}x`, `${g}x²`, `${g * a * b}x`, `${g}`], ""); }],
        [S("عامل عددي", "A number factor"), () => { const g = ri(2, 9), a = ri(1, 9), b = ri(1, 9); if (gcd(a, b) !== 1) return null; return C(`${poly([[g * a, "x"], [g * b, ""]])} = ?`, [`${g}(${poly([[a, "x"], [b, ""]])})`, `${g}(${poly([[a, "x"], [g * b, ""]])})`, `${g}x(${a} + ${b})`, `${g * a}(x + ${b})`], ""); }],
        [S("عامل متغير", "A variable factor"), () => { const a = ri(2, 9), b = nz(-9, 9); if (gcd(a, Math.abs(b)) !== 1) return null; return C(`${poly([[a, "x²"], [b, "x"]])} = ?`, [`x(${poly([[a, "x"], [b, ""]])})`, `x²(${poly([[a, ""], [b, "x"]])})`, `${a}x(${poly([[1, "x"], [b, ""]])})`, `x(${poly([[a, "x"], [-b, ""]])})`], ""); }],
        [S("عامل كامل", "The full GCF"), () => { const g = ri(2, 6), a = ri(1, 6), b = nz(-6, 6); if (gcd(a, Math.abs(b)) !== 1) return null; return C(`${poly([[g * a, "x³"], [g * b, "x²"]])} = ?`, [`${g}x²(${poly([[a, "x"], [b, ""]])})`, `${g}x(${poly([[a, "x²"], [b, ""]])})`, `x²(${poly([[g * a, "x"], [b, ""]])})`, `${g}x²(${poly([[a, "x"], [-b, ""]])})`], ""); }],
        [S("ثلاثة حدود", "Three terms"), () => { const g = ri(2, 7), a = ri(1, 5), b = nz(-6, 6), c = nz(-6, 6); if (gcd(gcd(a, b), c) !== 1) return null; return C(`${poly([[g * a, "x²"], [g * b, "x"], [g * c, ""]])} = ?`, [`${g}(${poly([[a, "x²"], [b, "x"], [c, ""]])})`, `${g}x(${poly([[a, "x"], [b, ""], [c, ""]])})`, `${g}(${poly([[a, "x²"], [b, "x"], [g * c, ""]])})`, `${g}(${poly([[a, "x²"], [-b, "x"], [c, ""]])})`], ""); }],
        [S("قوس مشترك", "A common bracket"), () => { const p = nz(-9, 9), k = ri(2, 9); return C(`${k}(${lin("x", p)}) + y(${lin("x", p)}) = ?`, [`(${lin("x", p)})(${k} + y)`, `(${lin("x", p)})(${k}y)`, `${k}y(${lin("x", p)})`, `(${lin("x", -p)})(${k} + y)`], ""); }],
        [S("العامل الناقص", "The missing factor"), () => { const g = ri(2, 9), a = ri(1, 9), b = ri(1, 9); if (gcd(a, b) !== 1) return null; return C(`${g * a}x² + ${g * b}xy = ${g}x(□)`, [`${poly([[a, "x"], [b, "y"]])}`, `${poly([[g * a, "x"], [b, "y"]])}`, `${poly([[a, "x²"], [b, "xy"]])}`, `${poly([[a, ""], [b, "y"]])}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const g = ri(2, 9), a = ri(2, 9), ok = rnd() < 0.5; return T(`${g * a}x + ${g} = ${g}(${a}x ${ok ? "+ 1" : ""})`.replace(" )", ")"), ok, `${g}(${a}x + 1)`); }],
        [S("حساب ذهني بالتحليل", "Mental math by factoring"), () => { const k = ri(11, 49), a = ri(11, 89); return M(`${k} × ${a} + ${k} × ${100 - a} = ?`, k * 100, [k * 10, k * 100 + a, k * a], `${k} × (${a} + ${100 - a}) = ${k} × 100`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const b = ri(1, 9), a = ri(2, 9); return C(`${a}(x − ${b}) + (${b} − x) = ?`, [`(x − ${b})(${a - 1})`, `(x − ${b})(${a + 1})`, `(${b} − x)(${a})`, `${a}(x − ${b})`], S(`(${b} − x) = −(x − ${b})`, `(${b} − x) = −(x − ${b})`)); }]
      ]
    };
  });

  // ===== 2) تحليل المقدار الثلاثي =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const tri = (p, q) => poly([[1, "x²"], [p + q, "x"], [p * q, ""]]);
    const fac = (p, q) => `(${lin("x", p)})(${lin("x", q)})`;
    const pq = () => { const p = nz(-9, 9), q = nz(-9, 9); return p + q === 0 ? null : [p, q]; };
    return {
      title: S("تحليل المقدار الثلاثي", "Factoring trinomials"),
      intro: S("نحلل x² + bx + c بالبحث عن عددين حاصل ضربهما c ومجموعهما b. 🔍", "Factor x² + bx + c by finding two numbers whose product is c and whose sum is b. 🔍"),
      sections: [{ icon: "🔍", h: S("مثال", "Example"), html: S("<p>x² + 7x + 12: عددان حاصل ضربهما 12 ومجموعهما 7 هما 3 و 4 ⟸ (x + 3)(x + 4).</p><p>x² − x − 6 = (x − 3)(x + 2).</p><p>للمقدار ax² + bx + c نجرب عوامل a وعوامل c: 2x² + 7x + 3 = (2x + 1)(x + 3).</p>", "<p>x² + 7x + 12: two numbers with product 12 and sum 7 are 3 and 4 ⟹ (x + 3)(x + 4).</p><p>x² − x − 6 = (x − 3)(x + 2).</p><p>For ax² + bx + c, try factors of a and c: 2x² + 7x + 3 = (2x + 1)(x + 3).</p>") }],
      terms: [{ t: S("المقدار الثلاثي", "trinomial"), d: S("مقدار من ثلاثة حدود", "an expression with three terms") }],
      levels: [
        [S("موجب الحدين", "Both positive"), () => { const p = ri(1, 9), q = ri(1, 9); return C(`${tri(p, q)} = ?`, [fac(p, q), fac(-p, -q), fac(p, -q), fac(p + q, p * q > 9 ? 1 : p * q)], ""); }],
        [S("سالب الحدين", "Both negative"), () => { const p = ri(1, 9), q = ri(1, 9); return C(`${tri(-p, -q)} = ?`, [fac(-p, -q), fac(p, q), fac(-p, q), fac(p, -q)].filter((x, i, A) => A.indexOf(x) === i).concat([fac(-p - 1, -q)]).slice(0, 4), ""); }],
        [S("إشارتان مختلفتان", "Mixed signs"), () => { const r = pq(); if (!r) return null; const [p, q] = r; if (p * q > 0) return null; return C(`${tri(p, q)} = ?`, [fac(p, q), fac(-p, -q), fac(p, -q), fac(-p, q)], ""); }],
        [S("العددان", "The two numbers"), () => { const r = pq(); if (!r) return null; const [p, q] = r; return C(S(`عددان حاصل ضربهما ${p * q} ومجموعهما ${p + q}:`, `Two numbers with product ${p * q} and sum ${p + q}:`), [`${p}, ${q}`.replace(/-/g, "−"), `${-p}, ${-q}`.replace(/-/g, "−"), `${p}, ${-q}`.replace(/-/g, "−"), `${p * q}, 1`.replace(/-/g, "−")], ""); }],
        [S("العامل الآخر", "The other factor"), () => { const r = pq(); if (!r) return null; const [p, q] = r; return C(S(`إذا كان (${lin("x", p)}) أحد عوامل ${tri(p, q)} فالعامل الآخر:`, `If (${lin("x", p)}) is a factor of ${tri(p, q)}, the other factor is:`), [`${lin("x", q)}`, `${lin("x", -q)}`, `${lin("x", p * q)}`, `${lin("x", p + q)}`].filter((x, i, A) => A.indexOf(x) === i).concat([`${lin("x", q + 1)}`]).slice(0, 4), ""); }],
        [S("المعامل الأول ليس 1", "Leading coefficient not 1"), () => { const a = pick([2, 3, 5]), p = nz(-5, 5), q = nz(-5, 5); const b = a * q + p, c = p * q; if (b === 0) return null; return C(`${poly([[a, "x²"], [b, "x"], [c, ""]])} = ?`, [`(${a}${lin("x", p)})(${lin("x", q)})`, `(${a}${lin("x", q)})(${lin("x", p)})`, `(${a}${lin("x", -p)})(${lin("x", -q)})`, `(${lin("x", p)})(${lin("x", q)})`].filter((x, i, A) => A.indexOf(x) === i).concat([`(${a}${lin("x", p + 1)})(${lin("x", q)})`]).slice(0, 4), ""); }],
        [S("إيجاد b", "Find b"), () => { const r = pq(); if (!r) return null; const [p, q] = r; return M(S(`إذا كان x² + bx + ${p * q} = ${fac(p, q)} فإن b =`, `If x² + bx + ${p * q} = ${fac(p, q)}, then b =`).replace("+ -", "− "), p + q, [p * q, p - q, -(p + q)], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const r = pq(); if (!r) return null; const [p, q] = r, ok = rnd() < 0.5; return T(`${tri(p, q)} = ${ok ? fac(p, q) : fac(-p, -q)}`, ok, fac(p, q)); }],
        [S("حل المعادلة", "Solve the equation"), () => { const r = pq(); if (!r) return null; const [p, q] = r; if (p === q) return null; return C(S(`مجموعة حل ${tri(p, q)} = 0:`, `Solution set of ${tri(p, q)} = 0:`), [`{${-p}, ${-q}}`, `{${p}, ${q}}`, `{${-p}, ${q}}`, `{${p * q}}`].map(x => x.replace(/-/g, "−")), fac(p, q) + " = 0"); }],
        [S("التحدي الكبير", "Big challenge"), () => { const g = ri(2, 4), p = nz(-6, 6), q = nz(-6, 6); if (p + q === 0) return null; return C(`${poly([[g, "x²"], [g * (p + q), "x"], [g * p * q, ""]])} = ?`, [`${g}${fac(p, q)}`, fac(g * p, q), `${g}${fac(-p, -q)}`, fac(p, q)], S(`نخرج ${g} أولًا`, `Take out ${g} first`)); }]
      ]
    };
  });

  // ===== 3) تحليل الحالات الخاصة =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تحليل الحالات الخاصة", "Factoring special cases"),
      intro: S("بعض المقادير لها أشكال مميزة نحللها مباشرة: الفرق بين مربعين، والمربع الكامل، ومجموع وفرق مكعبين. ⭐", "Some expressions have special forms we can factor at once: difference of two squares, perfect squares, and sum or difference of cubes. ⭐"),
      sections: [{ icon: "⭐", h: S("القوانين", "The rules"), html: S("<ul><li><b>الفرق بين مربعين</b>: a² − b² = (a − b)(a + b)</li><li><b>المربع الكامل</b>: a² ± 2ab + b² = (a ± b)²</li><li><b>فرق مكعبين</b>: a³ − b³ = (a − b)(a² + ab + b²)</li><li><b>مجموع مكعبين</b>: a³ + b³ = (a + b)(a² − ab + b²)</li></ul>", "<ul><li><b>Difference of squares</b>: a² − b² = (a − b)(a + b)</li><li><b>Perfect square</b>: a² ± 2ab + b² = (a ± b)²</li><li><b>Difference of cubes</b>: a³ − b³ = (a − b)(a² + ab + b²)</li><li><b>Sum of cubes</b>: a³ + b³ = (a + b)(a² − ab + b²)</li></ul>") }],
      terms: [{ t: S("المربع الكامل", "perfect square"), d: "(a ± b)²" }],
      levels: [
        [S("الفرق بين مربعين", "Difference of squares"), () => { const k = ri(1, 12); return C(`x² − ${k * k} = ?`, [`(x − ${k})(x + ${k})`, `(x − ${k})²`, `(x + ${k})²`, `(x − ${k * k})(x + 1)`], ""); }],
        [S("بمعامل", "With a coefficient"), () => { const a = ri(2, 7), k = ri(1, 9); if (gcd(a, k) !== 1) return null; return C(`${a * a}x² − ${k * k} = ?`, [`(${a}x − ${k})(${a}x + ${k})`, `(${a * a}x − ${k})(x + ${k})`, `(${a}x − ${k})²`, `(${a}x − ${k * k})(${a}x + 1)`], ""); }],
        [S("حساب ذهني", "Mental math"), () => { const a = ri(51, 99), b = ri(1, a - 50); return M(`${a}² − ${b}² = ?`, a * a - b * b, [(a - b) * (a - b), (a - b) * 100, a * a + b * b], `(${a} − ${b})(${a} + ${b})`); }],
        [S("المربع الكامل", "Perfect square"), () => { const k = ri(1, 12), s = rnd() < 0.5 ? 1 : -1; return C(`${poly([[1, "x²"], [2 * k * s, "x"], [k * k, ""]])} = ?`, [`(${lin("x", k * s)})²`, `(${lin("x", -k * s)})²`, `(x − ${k})(x + ${k})`, `(${lin("x", 2 * k * s)})²`], ""); }],
        [S("هل هو مربع كامل؟", "Is it a perfect square?"), () => { const k = ri(2, 9), ok = rnd() < 0.5, m = ok ? 2 * k : 2 * k + pick([1, 2, -1]); return T(S(`المقدار x² + ${m}x + ${k * k} مربع كامل`, `x² + ${m}x + ${k * k} is a perfect square`), ok, `(x + ${k})² = x² + ${2 * k}x + ${k * k}`); }],
        [S("الحد الأوسط", "The middle term"), () => { const a = ri(1, 5), k = ri(1, 9); return M(S(`ما الحد الناقص ليصبح ${a * a}x² + □x + ${k * k} مربعًا كاملًا؟ (معامل x)`, `What number in ${a * a}x² + □x + ${k * k} makes a perfect square? (coefficient of x)`), 2 * a * k, [a * k, a * a + k * k, 4 * a * k], `2 × ${a}x × ${k}`); }],
        [S("فرق مكعبين", "Difference of cubes"), () => { const a = pick([1, 1, 2, 3]), k = ri(1, 6); if (gcd(a, k) !== 1) return null; const X = a === 1 ? "x" : a + "x", X2 = a === 1 ? "x²" : a * a + "x²", AK = a * k === 1 ? "x" : a * k + "x"; return C(`${a === 1 ? "" : a ** 3}x³ − ${k ** 3} = ?`, [`(${X} − ${k})(${X2} + ${AK} + ${k * k})`, `(${X} − ${k})(${X2} − ${AK} + ${k * k})`, `(${X} + ${k})(${X2} − ${AK} + ${k * k})`, `(${X} − ${k})³`], ""); }],
        [S("مجموع مكعبين", "Sum of cubes"), () => { const a = pick([1, 1, 2, 3]), k = ri(1, 6); if (gcd(a, k) !== 1) return null; const X = a === 1 ? "x" : a + "x", X2 = a === 1 ? "x²" : a * a + "x²", AK = a * k === 1 ? "x" : a * k + "x"; return C(`${a === 1 ? "" : a ** 3}x³ + ${k ** 3} = ?`, [`(${X} + ${k})(${X2} − ${AK} + ${k * k})`, `(${X} + ${k})(${X2} + ${AK} + ${k * k})`, `(${X} − ${k})(${X2} + ${AK} + ${k * k})`, `(${X} + ${k})³`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const k = ri(2, 12), ok = rnd() < 0.5; return T(`x² + ${k * k} = ${ok ? `(x + ${k})(x + ${k})` : `(x − ${k})(x + ${k})`}`, false, S(`x² + ${k * k} لا يحلل في R (مجموع مربعين)`, `x² + ${k * k} cannot be factored in R (a sum of squares)`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const g = ri(2, 5), k = ri(1, 6); return C(`${g}x² − ${g * k * k} = ?`, [`${g}(x − ${k})(x + ${k})`, `(${g}x − ${k})(${g}x + ${k})`, `${g}(x − ${k})²`, `(x − ${g * k})(x + ${k})`], S(`نخرج ${g} ثم الفرق بين مربعين`, `Take out ${g}, then difference of squares`)); }]
      ]
    };
  });

  // ===== 4) التحليل بالتقسيم =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التحليل بالتقسيم", "Factoring by grouping"),
      intro: S("إذا كان المقدار من أربعة حدود، نقسمه إلى مجموعتين ونخرج عاملًا مشتركًا من كل مجموعة. 🧩", "If an expression has four terms, split it into two groups and take a common factor from each group. 🧩"),
      sections: [{ icon: "🧩", h: S("مثال", "Example"), html: S("<p>ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)</p><p>x³ + 2x² + 3x + 6 = x²(x + 2) + 3(x + 2) = (x + 2)(x² + 3)</p>", "<p>ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)</p><p>x³ + 2x² + 3x + 6 = x²(x + 2) + 3(x + 2) = (x + 2)(x² + 3)</p>") }],
      terms: [{ t: S("التقسيم", "grouping"), d: S("تجميع الحدود في مجموعتين", "putting terms into two groups") }],
      levels: [
        [S("أربعة حدود حرفية", "Four letter terms"), () => { const [a, b, x, y] = shuf(["a", "b", "m", "n"]).concat([]).slice(0, 2).concat(shuf(["x", "y", "z"]).slice(0, 2)); return C(`${a}${x} + ${a}${y} + ${b}${x} + ${b}${y} = ?`, [`(${x} + ${y})(${a} + ${b})`, `(${x} + ${y})(${a}${b})`, `${a}${b}(${x} + ${y})`, `(${x}${y})(${a} + ${b})`], ""); }],
        [S("مكعب وثلاثة حدود", "A cubic"), () => { const p = ri(1, 9), q = ri(1, 9); return C(`x³ + ${p}x² + ${q}x + ${p * q} = ?`, [`(x + ${p})(x² + ${q})`, `(x + ${q})(x² + ${p})`, `(x + ${p})(x + ${q})`, `x(x + ${p})(x + ${q})`], `x²(x + ${p}) + ${q}(x + ${p})`); }],
        [S("بإشارة سالبة", "With a minus"), () => { const p = ri(1, 9), q = ri(1, 9); return C(`x³ − ${p}x² + ${q}x − ${p * q} = ?`, [`(x − ${p})(x² + ${q})`, `(x + ${p})(x² − ${q})`, `(x − ${p})(x² − ${q})`, `(x − ${q})(x² + ${p})`], `x²(x − ${p}) + ${q}(x − ${p})`); }],
        [S("المجموعة الأولى", "First group"), () => { const p = ri(1, 9), q = ri(1, 9); return C(S(`عند تحليل x³ + ${p}x² + ${q}x + ${p * q}: المجموعة الأولى x³ + ${p}x² = ؟`, `Factoring x³ + ${p}x² + ${q}x + ${p * q}: the first group x³ + ${p}x² = ?`), [`x²(x + ${p})`, `x(x² + ${p})`, `${p}x(x + 1)`, `x²(x + ${q})`], ""); }],
        [S("عامل مشترك عددي", "Number factors"), () => { const a = ri(2, 9), b = ri(2, 9); if (a === b) return null; return C(`${a}x + ${a}y + ${b}x + ${b}y = ?`, [`${a + b}(x + y)`, `${a * b}(x + y)`, `(x + y)(${a}x + ${b})`, `${a}(x + y) + ${b}`], `(x + y)(${a} + ${b})`); }],
        [S("ترتيب الحدود", "Rearranging"), () => { const v = pick(["y", "z", "m"]), q = ri(2, 9); return C(`x² + ${q}${v} + ${q}x + x${v} = ?`, [`(x + ${q})(x + ${v})`, `(x + ${v})(${q} + ${v})`, `(x + ${q}${v})(x + 1)`, `x(x + ${q}) + ${v}`], S(`نرتب: x² + ${q}x + x${v} + ${q}${v}`, `Reorder: x² + ${q}x + x${v} + ${q}${v}`)); }],
        [S("ثلاثة + واحد", "Three + one"), () => { const k = ri(1, 9), m = ri(1, 9); if (k === m) return null; return C(`x² + ${2 * k}x + ${k * k} − ${m * m} = ?`, [`(x + ${k} − ${m})(x + ${k} + ${m})`, `(x + ${k})² − ${m}`, `(x + ${k * k} − ${m})(x + ${m})`, `(x − ${k} − ${m})(x + ${k} + ${m})`], `(x + ${k})² − ${m}²`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const p = ri(1, 9), q = ri(1, 9), ok = rnd() < 0.5; return T(`x³ + ${p}x² + ${q}x + ${p * q} = ${ok ? `(x + ${p})(x² + ${q})` : `(x + ${p})(x + ${q})`}`, ok || false, ""); }],
        [S("القيمة العددية", "Evaluate"), () => { const a = ri(2, 9), b = ri(2, 9); if (a === b) return null; return M(S(`إذا كان x + y = 100 فما قيمة ${a}x + ${a}y + ${b}x + ${b}y؟`, `If x + y = 100, find ${a}x + ${a}y + ${b}x + ${b}y.`), (a + b) * 100, [a * b * 100, (a + b) * 10, a + b + 100], `(x + y)(${a} + ${b})`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const p = ri(1, 5), q = ri(1, 4); return C(`x³ + ${p}x² − ${q * q}x − ${p * q * q} = ?`, [`(x + ${p})(x − ${q})(x + ${q})`, `(x + ${p})(x² + ${q * q})`, `(x − ${p})(x − ${q})(x + ${q})`, `(x + ${p})(x − ${q})²`], `x²(x + ${p}) − ${q * q}(x + ${p})`); }]
      ]
    };
  });
})();
