/* m3 (prep 3) math + math_en - unit 2 (built by tools/asm9.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m3-math-2-${n}`, false, fn(false)); make(`m3-me-2-${n}`, true, fn(true)); };

  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };
  const uniq = a => a.filter((x, i, A) => A.indexOf(x) === i);
  const Cu = (q, o, e) => { o = uniq(o); return o.length >= 4 ? C(q, o.slice(0, 4), e) : null; };
  const Mn = (q, a, sg, e) => Cu(q, [a, ...sg, a + 1, a - 1, a + 3, -a].map(neg), e);
  // "x + 3", "x − 3", "x"
  const xp = k => k === 0 ? "x" : `x ${k < 0 ? "−" : "+"} ${Math.abs(k)}`;
  const set = a => "{" + [...new Set(a)].sort((p, q) => p - q).map(neg).join(", ") + "}";
  const R = a => a.length ? "ℝ − " + set(a) : "ℝ";
  const quad = (a, b, c) => {
    let s = a === 1 ? "x²" : a === -1 ? "−x²" : `${neg(a)}x²`;
    if (b) s += ` ${b < 0 ? "−" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x`;
    if (c) s += ` ${c < 0 ? "−" : "+"} ${Math.abs(c)}`;
    return s;
  };

  // ===== 1) الدالة التربيعية =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الدالة التربيعية", "Quadratic functions"),
      intro: S("الدالة f(x) = ax² + bx + c حيث a ≠ 0 منحناها قطع مكافئ له رأس ومحور تماثل. 📈", "The function f(x) = ax² + bx + c with a ≠ 0 has a parabola graph with a vertex and an axis of symmetry. 📈"),
      sections: [{ icon: "📈", h: S("خصائص المنحنى", "Graph properties"), html: S("<ul><li>إذا كان a > 0 فالمنحنى مفتوح لأعلى وللدالة قيمة صغرى.</li><li>إذا كان a < 0 فالمنحنى مفتوح لأسفل وللدالة قيمة عظمى.</li><li>الإحداثي السيني للرأس: x = −b ÷ 2a.</li><li>محور التماثل: المستقيم x = −b ÷ 2a.</li><li>نقطة التقاطع مع محور الصادات: (0, c).</li></ul>", "<ul><li>If a > 0 the parabola opens upward and has a minimum value.</li><li>If a < 0 it opens downward and has a maximum value.</li><li>Vertex x-coordinate: x = −b ÷ 2a.</li><li>Axis of symmetry: the line x = −b ÷ 2a.</li><li>y-intercept: (0, c).</li></ul>") }],
      terms: [{ t: S("رأس المنحنى", "vertex"), d: S("نقطة القيمة العظمى أو الصغرى", "the maximum or minimum point") }, { t: S("محور التماثل", "axis of symmetry"), d: S("مستقيم رأسي يمر بالرأس", "the vertical line through the vertex") }],
      levels: [
        [S("قيمة الدالة", "Evaluate"), () => { const a = nz(-3, 3), b = ri(-6, 6), c = ri(-9, 9), x = ri(-4, 4); const v = a * x * x + b * x + c; return Mn(S(`إذا كان f(x) = ${quad(a, b, c)} فإن f(${neg(x)}) =`, `If f(x) = ${quad(a, b, c)}, then f(${neg(x)}) =`), v, [a * x + b * x + c, -a * x * x + b * x + c], ""); }],
        [S("اتجاه الفتحة", "Opening"), () => { const a = nz(-5, 5), b = ri(-6, 6), c = ri(-9, 9); return C(S(`منحنى الدالة f(x) = ${quad(a, b, c)} مفتوح:`, `The graph of f(x) = ${quad(a, b, c)} opens:`), a > 0 ? [S("لأعلى", "upward"), S("لأسفل", "downward"), S("لليمين", "to the right"), S("لليسار", "to the left")] : [S("لأسفل", "downward"), S("لأعلى", "upward"), S("لليمين", "to the right"), S("لليسار", "to the left")], a > 0 ? "a > 0" : "a < 0"); }],
        [S("نقطة التقاطع مع محور الصادات", "y-intercept"), () => { const a = nz(-4, 4), b = ri(-8, 8), c = nz(-12, 12); return Cu(S(`منحنى f(x) = ${quad(a, b, c)} يقطع محور الصادات في النقطة:`, `The graph of f(x) = ${quad(a, b, c)} cuts the y-axis at:`), [`(0, ${neg(c)})`, `(${neg(c)}, 0)`, `(0, ${neg(a)})`, `(0, ${neg(b)})`, `(0, ${neg(-c)})`], "f(0) = c"); }],
        [S("الإحداثي السيني للرأس", "Vertex x-coordinate"), () => { const a = nz(-3, 3), h = nz(-5, 5), c = ri(-9, 9); const b = -2 * a * h; return Mn(S(`الإحداثي السيني لرأس منحنى f(x) = ${quad(a, b, c)} هو:`, `The x-coordinate of the vertex of f(x) = ${quad(a, b, c)} is:`), h, [-h, b, 2 * h], `x = −b ÷ 2a = ${neg(-b)} ÷ ${neg(2 * a)}`); }],
        [S("معادلة محور التماثل", "Axis of symmetry"), () => { const a = nz(-3, 3), h = nz(-6, 6), c = ri(-9, 9); const b = -2 * a * h; return Cu(S(`معادلة محور تماثل منحنى f(x) = ${quad(a, b, c)} هي:`, `The axis of symmetry of f(x) = ${quad(a, b, c)} is:`), [`x = ${neg(h)}`, `x = ${neg(-h)}`, `y = ${neg(h)}`, `x = ${neg(b)}`, `x = ${neg(2 * h)}`], `x = −b ÷ 2a`); }],
        [S("القيمة العظمى أو الصغرى", "Max or min value"), () => { const a = nz(-3, 3), h = nz(-4, 4), k = ri(-10, 10); const b = -2 * a * h, c = a * h * h + k; return Mn(S(`${a > 0 ? "القيمة الصغرى" : "القيمة العظمى"} للدالة f(x) = ${quad(a, b, c)} هي:`, `The ${a > 0 ? "minimum" : "maximum"} value of f(x) = ${quad(a, b, c)} is:`), k, [h, c, -k], `f(${neg(h)}) = ${neg(k)}`); }],
        [S("رأس منحنى بسيط", "Simple vertex"), () => { const k = nz(-12, 12), s = rnd() < 0.5 ? 1 : -1; return Cu(S(`رأس منحنى الدالة f(x) = ${s > 0 ? "" : "−"}x² ${k < 0 ? "−" : "+"} ${Math.abs(k)} هو:`, `The vertex of f(x) = ${s > 0 ? "" : "−"}x² ${k < 0 ? "−" : "+"} ${Math.abs(k)} is:`), [`(0, ${neg(k)})`, `(${neg(k)}, 0)`, `(0, ${neg(-k)})`, `(1, ${neg(k)})`, `(0, 0)`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = nz(-5, 5), b = ri(-6, 6), c = ri(-6, 6), ok = rnd() < 0.5; const claim = ok === (a > 0); return T(S(`للدالة f(x) = ${quad(a, b, c)} قيمة ${claim ? "صغرى" : "عظمى"}`, `f(x) = ${quad(a, b, c)} has a ${claim ? "minimum" : "maximum"} value`), ok, a > 0 ? S("a > 0 فلها قيمة صغرى", "a > 0 so it has a minimum") : S("a < 0 فلها قيمة عظمى", "a < 0 so it has a maximum")); }],
        [S("نقطة على المنحنى", "Point on the graph"), () => { const a = nz(-2, 3), c = ri(-8, 8), x = ri(-3, 3), ok = rnd() < 0.5; const y = a * x * x + c + (ok ? 0 : nz(-3, 3)); return T(S(`النقطة (${neg(x)}, ${neg(y)}) تقع على منحنى f(x) = ${quad(a, 0, c)}`, `The point (${neg(x)}, ${neg(y)}) lies on the graph of f(x) = ${quad(a, 0, c)}`), ok, `f(${neg(x)}) = ${neg(a * x * x + c)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const h = nz(-5, 5), k = nz(-9, 9); const b = -2 * h, c = h * h + k; return Cu(S(`رأس منحنى f(x) = ${quad(1, b, c)} هو:`, `The vertex of f(x) = ${quad(1, b, c)} is:`), [`(${neg(h)}, ${neg(k)})`, `(${neg(-h)}, ${neg(k)})`, `(${neg(h)}, ${neg(c)})`, `(${neg(k)}, ${neg(h)})`, `(${neg(-h)}, ${neg(-k)})`], `x = ${neg(h)}, f(${neg(h)}) = ${neg(k)}`); }]
      ]
    };
  });

  // ===== 2) مجموعة أصفار الدالة كثيرة الحدود =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("مجموعة أصفار الدالة كثيرة الحدود", "Set of real zeros of polynomial functions"),
      intro: S("أصفار الدالة هي قيم x التي تجعل f(x) = 0، ونكتبها في صورة مجموعة z(f). 🎯", "The zeros of a function are the values of x that make f(x) = 0; we write them as the set z(f). 🎯"),
      sections: [{ icon: "🎯", h: S("طريقة الحل", "Method"), html: S("<ol><li>نضع f(x) = 0.</li><li>نحلل المقدار إلى عوامل.</li><li>نساوي كل عامل بالصفر.</li></ol><p>مثال: f(x) = x² − 9 = (x − 3)(x + 3) ← z(f) = {3, −3}</p><p>الدالة الثابتة f(x) = 5 ليس لها أصفار: z(f) = Ø، والدالة f(x) = 0 أصفارها ℝ.</p>", "<ol><li>Set f(x) = 0.</li><li>Factorise.</li><li>Set each factor equal to zero.</li></ol><p>Example: f(x) = x² − 9 = (x − 3)(x + 3) → z(f) = {3, −3}</p><p>The constant function f(x) = 5 has no zeros: z(f) = Ø; the zero function f(x) = 0 has z(f) = ℝ.</p>") }],
      terms: [{ t: S("صفر الدالة", "zero of a function"), d: S("قيمة x التي تجعل f(x) = 0", "a value of x with f(x) = 0") }, { t: "z(f)", d: S("مجموعة أصفار الدالة", "the set of zeros of f") }],
      levels: [
        [S("دالة خطية", "Linear function"), () => { const r = nz(-12, 12); return Cu(`f(x) = ${xp(-r)} ⟹ z(f) = ?`, [set([r]), set([-r]), set([0]), "Ø", set([r, -r])], `x = ${neg(r)}`); }],
        [S("دالة خطية بمعامل", "Linear with coefficient"), () => { const a = ri(2, 6), r = nz(-6, 6); return Cu(`f(x) = ${a}x ${-a * r < 0 ? "−" : "+"} ${Math.abs(a * r)} ⟹ z(f) = ?`, [set([r]), set([-r]), set([a * r]), set([-a * r]), set([a])], `${a}x = ${neg(a * r)}`); }],
        [S("حاصل ضرب عاملين", "Product of factors"), () => { const p = nz(-9, 9), q = nz(-9, 9); if (p === q) return null; return Cu(`f(x) = (${xp(-p)})(${xp(-q)}) ⟹ z(f) = ?`, [set([p, q]), set([-p, -q]), set([p, -q]), set([-p, q]), set([p * q])], ""); }],
        [S("فرق بين مربعين", "Difference of squares"), () => { const k = ri(1, 12); return Cu(`f(x) = x² − ${k * k} ⟹ z(f) = ?`, [set([k, -k]), set([k]), set([k * k]), "Ø", set([-k])], `(x − ${k})(x + ${k})`); }],
        [S("عامل مشترك", "Common factor"), () => { const k = nz(-9, 9); return Cu(`f(x) = x² ${-k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}x ⟹ z(f) = ?`, [set([0, k]), set([0, -k]), set([k]), set([0]), set([-k])], `x(${xp(-k)}) = 0`); }],
        [S("ثلاثي حدود", "Trinomial"), () => { const p = nz(-8, 8), q = nz(-8, 8); if (p === q) return null; const b = -(p + q), c = p * q; return Cu(`f(x) = ${quad(1, b, c)} ⟹ z(f) = ?`, [set([p, q]), set([-p, -q]), set([p, -q]), set([-p, q]), set([c])], `(${xp(-p)})(${xp(-q)})`); }],
        [S("دالة ثابتة", "Constant function"), () => { const k = nz(-50, 50); return Cu(`f(x) = ${neg(k)} ⟹ z(f) = ?`, ["Ø", set([k]), set([0]), "ℝ", set([-k])], S("لا توجد قيمة تجعل الدالة صفرًا", "no value makes it zero")); }],
        [S("دالة تكعيبية", "Cubic"), () => { const k = ri(1, 14); return Cu(`f(x) = x³ − ${k * k}x ⟹ z(f) = ?`, [set([0, k, -k]), set([k, -k]), set([0, k]), set([0, k * k]), set([0])], `x(x − ${k})(x + ${k})`); }],
        [S("مجموع مربعين", "Sum of squares"), () => { const k = ri(1, 12); const ok = rnd() < 0.5; return T(S(`مجموعة أصفار الدالة f(x) = x² + ${k * k} هي ${ok ? "Ø" : set([k, -k])}`, `The set of zeros of f(x) = x² + ${k * k} is ${ok ? "Ø" : set([k, -k])}`), ok, S("x² + عدد موجب لا يساوي صفرًا أبدًا", "x² + a positive number is never zero")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const r = nz(-8, 8), s = nz(-8, 8); const c = r * s, b = -(r + s); if (!c) return null; return Mn(S(`إذا كان ${neg(r)} صفرًا للدالة f(x) = x² + bx ${c < 0 ? "−" : "+"} ${Math.abs(c)} فإن b =`, `If ${neg(r)} is a zero of f(x) = x² + bx ${c < 0 ? "−" : "+"} ${Math.abs(c)}, then b =`), b, [r + s, s, -r], S(`الصفر الآخر ${neg(s)}`, `the other zero is ${neg(s)}`)); }]
      ]
    };
  });

  // ===== 3) الدالة الكسرية الجبرية =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الدالة الكسرية الجبرية", "Rational algebraic functions"),
      intro: S("الدالة الكسرية بسطها ومقامها كثيرتا حدود، ومجالها ℝ ما عدا أصفار المقام. ➗", "A rational function has a polynomial numerator and denominator; its domain is ℝ except the zeros of the denominator. ➗"),
      sections: [{ icon: "➗", h: S("المجال", "Domain"), html: S("<p>إذا كان n(x) = f(x) ÷ g(x) فإن مجال n = ℝ − z(g).</p><p>مثال: n(x) = (x + 1) ÷ (x² − 4) ← مجالها ℝ − {2, −2}.</p><p>صفر الدالة الكسرية: صفر البسط الذي ينتمي للمجال.</p>", "<p>If n(x) = f(x) ÷ g(x), then the domain of n = ℝ − z(g).</p><p>Example: n(x) = (x + 1) ÷ (x² − 4) → domain ℝ − {2, −2}.</p><p>A zero of a rational function is a zero of the numerator that is in the domain.</p>") }],
      terms: [{ t: S("الدالة الكسرية", "rational function"), d: S("خارج قسمة كثيرتي حدود", "a quotient of two polynomials") }, { t: S("المجال", "domain"), d: S("قيم x المسموح بها", "the allowed values of x") }],
      levels: [
        [S("مجال (مقام خطي)", "Domain (linear denominator)"), () => { const a = nz(-9, 9), b = ri(-9, 9); return Cu(S(`مجال n(x) = (${xp(b)}) ÷ (${xp(-a)}) هو:`, `The domain of n(x) = (${xp(b)}) ÷ (${xp(-a)}) is:`), [R([a]), R([-a]), R([-b]), "ℝ", R([a, -b])], `${xp(-a)} = 0 ⟹ x = ${neg(a)}`); }],
        [S("مجال (مقام فرق مربعين)", "Domain (difference of squares)"), () => { const k = ri(1, 10); return Cu(S(`مجال n(x) = 5 ÷ (x² − ${k * k}) هو:`, `The domain of n(x) = 5 ÷ (x² − ${k * k}) is:`), [R([k, -k]), R([k]), R([k * k]), "ℝ", R([-k])], `x² = ${k * k}`); }],
        [S("مجال (عاملان)", "Domain (two factors)"), () => { const p = nz(-8, 8), q = nz(-8, 8); if (p === q) return null; return Cu(S(`مجال n(x) = x ÷ ((${xp(-p)})(${xp(-q)})) هو:`, `The domain of n(x) = x ÷ ((${xp(-p)})(${xp(-q)})) is:`), [R([p, q]), R([-p, -q]), R([0]), R([p, -q]), "ℝ"], ""); }],
        [S("مقام لا يساوي صفرًا", "Denominator never zero"), () => { const k = ri(1, 12), m = nz(-9, 9); if (Math.abs(m) === k) return null; return Cu(S(`مجال n(x) = (${xp(-m)}) ÷ (x² + ${k * k}) هو:`, `The domain of n(x) = (${xp(-m)}) ÷ (x² + ${k * k}) is:`), ["ℝ", R([k, -k]), R([m]), R([k])], S("المقام لا يساوي صفرًا أبدًا", "the denominator is never zero")); }],
        [S("صفر الدالة", "Zero of the function"), () => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b) return null; return Cu(S(`مجموعة أصفار n(x) = (${xp(-a)}) ÷ (${xp(-b)}) هي:`, `The set of zeros of n(x) = (${xp(-a)}) ÷ (${xp(-b)}) is:`), [set([a]), set([b]), set([-a]), set([a, b]), "Ø"], S("صفر البسط الذي في المجال", "the numerator's zero in the domain")); }],
        [S("صفر خارج المجال", "Zero outside the domain"), () => { const a = nz(-9, 9); return Cu(S(`مجموعة أصفار n(x) = (${xp(-a)}) ÷ (x² − ${a * a}) هي:`, `The set of zeros of n(x) = (${xp(-a)}) ÷ (x² − ${a * a}) is:`), ["Ø", set([a]), set([-a]), set([a, -a])], S(`${neg(a)} ليس في المجال`, `${neg(a)} is not in the domain`)); }],
        [S("قيمة الدالة", "Evaluate"), () => { const a = nz(-6, 6), x = ri(-6, 6); if (x === a) return null; const num = x * x - a * a, den = x - a; return Mn(S(`إذا كان n(x) = (x² − ${a * a}) ÷ (${xp(-a)}) فإن n(${neg(x)}) =`, `If n(x) = (x² − ${a * a}) ÷ (${xp(-a)}), then n(${neg(x)}) =`), num / den, [x - a, num, x * x], `${neg(num)} ÷ ${neg(den)}`); }],
        [S("هل تنتمي للمجال؟", "In the domain?"), () => { const a = nz(-9, 9), ok = rnd() < 0.5, x = ok ? a + nz(-3, 3) : a; return T(S(`العدد ${neg(x)} ينتمي إلى مجال n(x) = 1 ÷ (${xp(-a)})`, `${neg(x)} belongs to the domain of n(x) = 1 ÷ (${xp(-a)})`), ok, S(`المجال ${R([a])}`, `domain ${R([a])}`)); }],
        [S("مجال (عامل مشترك)", "Domain (common factor)"), () => { const k = nz(-9, 9); return Cu(S(`مجال n(x) = (x + 1) ÷ (x² ${-k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}x) هو:`, `The domain of n(x) = (x + 1) ÷ (x² ${-k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}x) is:`), [R([0, k]), R([k]), R([0, -k]), R([0]), "ℝ"], `x(${xp(-k)})`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const p = nz(-7, 7), q = nz(-7, 7); if (p === q) return null; const b = -(p + q), c = p * q; return Cu(S(`مجال n(x) = 2x ÷ (${quad(1, b, c)}) هو:`, `The domain of n(x) = 2x ÷ (${quad(1, b, c)}) is:`), [R([p, q]), R([-p, -q]), R([c]), R([p, -q]), R([-p, q])], `(${xp(-p)})(${xp(-q)})`); }]
      ]
    };
  });

  // ===== 4) المجال المشترك وتساوي دالتين كسريتين =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("المجال المشترك وتساوي دالتين كسريتين", "Common domain and equivalent rational functions"),
      intro: S("المجال المشترك لدالتين هو تقاطع مجاليهما، وتتساوى الدالتان إذا تساوى المجال وقاعدة الاقتران. 🤝", "The common domain of two functions is the intersection of their domains; two functions are equal if they have the same domain and the same rule. 🤝"),
      sections: [{ icon: "🤝", h: S("القواعد", "Rules"), html: S("<ul><li>المجال المشترك = ℝ − (z(g₁) ∪ z(g₂)).</li><li>تبسيط: n(x) = (x² − 9) ÷ (x − 3) = x + 3 حيث x ≠ 3.</li><li>n₁ = n₂ إذا: (1) لهما نفس المجال، (2) n₁(x) = n₂(x) لكل x في المجال.</li></ul>", "<ul><li>Common domain = ℝ − (z(g₁) ∪ z(g₂)).</li><li>Simplify: n(x) = (x² − 9) ÷ (x − 3) = x + 3 where x ≠ 3.</li><li>n₁ = n₂ if (1) they have the same domain and (2) n₁(x) = n₂(x) for every x in it.</li></ul>") }],
      terms: [{ t: S("المجال المشترك", "common domain"), d: S("تقاطع مجالي الدالتين", "the intersection of the two domains") }, { t: S("الدالتان المتساويتان", "equal functions"), d: S("نفس المجال ونفس القاعدة", "same domain and same rule") }],
      levels: [
        [S("المجال المشترك", "Common domain"), () => { const a = nz(-8, 8), b = nz(-8, 8); if (a === b) return null; return Cu(S(`المجال المشترك للدالتين n₁(x) = 1 ÷ (${xp(-a)}) و n₂(x) = x ÷ (${xp(-b)}) هو:`, `The common domain of n₁(x) = 1 ÷ (${xp(-a)}) and n₂(x) = x ÷ (${xp(-b)}) is:`), [R([a, b]), R([a]), R([b]), R([-a, -b]), "ℝ"], ""); }],
        [S("مجال مشترك مع فرق مربعين", "With a difference of squares"), () => { const k = ri(1, 8), a = nz(-9, 9); if (Math.abs(a) === k) return null; return Cu(S(`المجال المشترك لـ n₁(x) = 3 ÷ (x² − ${k * k}) و n₂(x) = 1 ÷ (${xp(-a)}) هو:`, `The common domain of n₁(x) = 3 ÷ (x² − ${k * k}) and n₂(x) = 1 ÷ (${xp(-a)}) is:`), [R([k, -k, a]), R([k, -k]), R([a]), R([k, a]), R([k * k, a])], ""); }],
        [S("اختصار", "Simplify"), () => { const a = nz(-9, 9); return Cu(S(`في أبسط صورة: (x² − ${a * a}) ÷ (${xp(-a)}) =`, `In simplest form: (x² − ${a * a}) ÷ (${xp(-a)}) =`), [xp(a), xp(-a), "x", `x² ${a < 0 ? "+" : "−"} ${Math.abs(a)}`, xp(a * a)], `(${xp(-a)})(${xp(a)}) ÷ (${xp(-a)})`); }],
        [S("اختصار عامل مشترك", "Cancel a common factor"), () => { const k = nz(-9, 9); return Cu(S(`في أبسط صورة: (x² ${-k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}x) ÷ x =`, `In simplest form: (x² ${-k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}x) ÷ x =`), [xp(-k), xp(k), "x", `x² ${-k < 0 ? "−" : "+"} ${Math.abs(k)}`], `x(${xp(-k)}) ÷ x`); }],
        [S("مجال الدالة بعد الاختصار", "Domain kept"), () => { const a = nz(-9, 9); return Cu(S(`مجال n(x) = (x² − ${a * a}) ÷ (${xp(-a)}) هو:`, `The domain of n(x) = (x² − ${a * a}) ÷ (${xp(-a)}) is:`), [R([a]), "ℝ", R([-a]), R([a, -a])], S("المجال يؤخذ قبل الاختصار", "take the domain before simplifying")); }],
        [S("هل تتساوى الدالتان؟", "Are they equal?"), () => { const a = nz(-9, 9), ok = rnd() < 0.5; const b = ok ? a : a + nz(-3, 3); return T(S(`الدالتان n₁(x) = 2 ÷ (${xp(-a)}) و n₂(x) = 2 ÷ (${xp(-b)}) متساويتان`, `n₁(x) = 2 ÷ (${xp(-a)}) and n₂(x) = 2 ÷ (${xp(-b)}) are equal`), ok, ok ? S("نفس المجال ونفس القاعدة", "same domain and rule") : S("المجالان مختلفان", "the domains differ")); }],
        [S("x + a و صورتها الكسرية", "x + a vs its fraction"), () => { const a = nz(-9, 9); return T(S(`الدالة f(x) = ${xp(a)} تساوي n(x) = (x² − ${a * a}) ÷ (${xp(-a)})`, `f(x) = ${xp(a)} is equal to n(x) = (x² − ${a * a}) ÷ (${xp(-a)})`), false, S(`مجال f هو ℝ ومجال n هو ${R([a])}`, `f has domain ℝ but n has ${R([a])}`)); }],
        [S("أوجد المجهول", "Find the unknown"), () => { const a = nz(-9, 9); return Mn(S(`إذا كان مجال n(x) = 4 ÷ (x − k) هو ${R([a])} فإن k =`, `If the domain of n(x) = 4 ÷ (x − k) is ${R([a])}, then k =`), a, [-a, 4, 0], ""); }],
        [S("المجال المشترك (عامل x)", "Common domain with x"), () => { const a = nz(-9, 9); return Cu(S(`المجال المشترك لـ n₁(x) = 1 ÷ x و n₂(x) = 1 ÷ (${xp(-a)}) هو:`, `The common domain of n₁(x) = 1 ÷ x and n₂(x) = 1 ÷ (${xp(-a)}) is:`), [R([0, a]), R([a]), R([0]), R([0, -a]), "ℝ"], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const p = nz(-7, 7), q = nz(-7, 7); if (p === q || p === -q) return null; const b = -(p + q), c = p * q; return Cu(S(`في أبسط صورة: (${quad(1, b, c)}) ÷ (${xp(-p)}) =`, `In simplest form: (${quad(1, b, c)}) ÷ (${xp(-p)}) =`), [xp(-q), xp(q), xp(-p), xp(p), xp(-(p + q))], `(${xp(-p)})(${xp(-q)}) ÷ (${xp(-p)})`); }]
      ]
    };
  });

  // ===== 5) العمليات على الدوال الكسرية الجبرية =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("العمليات على الدوال الكسرية الجبرية", "Operations on rational algebraic functions"),
      intro: S("نجمع ونطرح ونضرب ونقسم الدوال الكسرية مثل الكسور العادية، مع الانتباه للمجال. 🧮", "We add, subtract, multiply and divide rational functions like ordinary fractions, paying attention to the domain. 🧮"),
      sections: [{ icon: "🧮", h: S("القواعد", "Rules"), html: S("<ul><li>الجمع والطرح بمقام موحد: a/c + b/c = (a + b)/c.</li><li>الضرب: نحلل ونختصر، والمجال = ℝ − أصفار المقامين.</li><li>القسمة: نضرب في المعكوس الضربي، والمجال = ℝ − أصفار المقامين وأصفار بسط المقسوم عليه.</li></ul>", "<ul><li>Add/subtract with a common denominator: a/c + b/c = (a + b)/c.</li><li>Multiply: factorise and cancel; domain = ℝ − zeros of both denominators.</li><li>Divide: multiply by the reciprocal; domain = ℝ − zeros of both denominators and of the divisor's numerator.</li></ul>") }],
      terms: [{ t: S("المعكوس الضربي", "multiplicative inverse"), d: S("مقلوب الكسر", "the reciprocal") }, { t: S("المقام الموحد", "common denominator"), d: S("مقام واحد للكسرين", "one denominator for both fractions") }],
      levels: [
        [S("جمع بمقام واحد", "Add, same denominator"), () => { const a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9); if (b + c === 0) return null; return Cu(`x ÷ (${xp(-a)}) + ${neg(b)} ÷ (${xp(-a)}) = ?`, [`(${xp(b)}) ÷ (${xp(-a)})`, `(${xp(-b)}) ÷ (${xp(-a)})`, `(${xp(b)}) ÷ (2x ${-2 * a < 0 ? "−" : "+"} ${Math.abs(2 * a)})`, `${neg(b)}x ÷ (${xp(-a)})`], ""); }],
        [S("طرح بمقام واحد", "Subtract, same denominator"), () => { const a = nz(-9, 9); return Cu(S(`في أبسط صورة: x ÷ (${xp(-a)}) − ${neg(a)} ÷ (${xp(-a)}) =`, `In simplest form: x ÷ (${xp(-a)}) − ${neg(a)} ÷ (${xp(-a)}) =`), ["1", "0", "x", `(${xp(a)}) ÷ (${xp(-a)})`], `(${xp(-a)}) ÷ (${xp(-a)}) = 1`); }],
        [S("ضرب واختصار", "Multiply and simplify"), () => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b || a === -b) return null; return Cu(S(`في أبسط صورة: (${xp(-a)}) ÷ (${xp(-b)}) × (${xp(-b)}) ÷ (${xp(a)}) =`, `In simplest form: (${xp(-a)}) ÷ (${xp(-b)}) × (${xp(-b)}) ÷ (${xp(a)}) =`), [`(${xp(-a)}) ÷ (${xp(a)})`, `(${xp(a)}) ÷ (${xp(-a)})`, "1", `(${xp(-b)}) ÷ (${xp(a)})`], ""); }],
        [S("مجال الضرب", "Domain of a product"), () => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b) return null; return Cu(S(`مجال n(x) = 1 ÷ (${xp(-a)}) × x ÷ (${xp(-b)}) هو:`, `The domain of n(x) = 1 ÷ (${xp(-a)}) × x ÷ (${xp(-b)}) is:`), [R([a, b]), R([a]), R([b]), R([0, a, b]), "ℝ"], ""); }],
        [S("مجال القسمة", "Domain of a quotient"), () => { const a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9); if (new Set([a, b, c]).size < 3) return null; return Cu(S(`مجال n(x) = [1 ÷ (${xp(-a)})] ÷ [(${xp(-c)}) ÷ (${xp(-b)})] هو:`, `The domain of n(x) = [1 ÷ (${xp(-a)})] ÷ [(${xp(-c)}) ÷ (${xp(-b)})] is:`), [R([a, b, c]), R([a, b]), R([a, c]), R([b, c]), R([a])], S("أصفار المقامات وصفر بسط المقسوم عليه", "denominator zeros and the divisor's numerator zero")); }],
        [S("المعكوس الضربي", "Reciprocal"), () => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b) return null; return Cu(S(`المعكوس الضربي للدالة n(x) = (${xp(-a)}) ÷ (${xp(-b)}) هو:`, `The multiplicative inverse of n(x) = (${xp(-a)}) ÷ (${xp(-b)}) is:`), [`(${xp(-b)}) ÷ (${xp(-a)})`, `(${xp(a)}) ÷ (${xp(b)})`, `(${xp(-a)}) ÷ (${xp(-b)})`, `−(${xp(-a)}) ÷ (${xp(-b)})`], ""); }],
        [S("مجال المعكوس الضربي", "Domain of the reciprocal"), () => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b) return null; return Cu(S(`مجال المعكوس الضربي لـ n(x) = (${xp(-a)}) ÷ (${xp(-b)}) هو:`, `The domain of the inverse of n(x) = (${xp(-a)}) ÷ (${xp(-b)}) is:`), [R([a, b]), R([a]), R([b]), "ℝ", R([-a, -b])], S("ℝ − أصفار البسط والمقام", "ℝ − zeros of numerator and denominator")); }],
        [S("ضرب بفرق مربعين", "Product with squares"), () => { const a = nz(-9, 9); return Cu(S(`في أبسط صورة: (x² − ${a * a}) ÷ x × 1 ÷ (${xp(a)}) =`, `In simplest form: (x² − ${a * a}) ÷ x × 1 ÷ (${xp(a)}) =`), [`(${xp(-a)}) ÷ x`, `(${xp(a)}) ÷ x`, xp(-a), `x ÷ (${xp(-a)})`], `(${xp(-a)})(${xp(a)}) ÷ (x(${xp(a)}))`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = nz(-9, 9), ok = rnd() < 0.5; return T(S(`(${xp(-a)}) ÷ (${xp(-a)}) = 1 ${ok ? `لكل x ≠ ${neg(a)}` : "لكل x ∈ ℝ"}`, `(${xp(-a)}) ÷ (${xp(-a)}) = 1 ${ok ? `for every x ≠ ${neg(a)}` : "for every x ∈ ℝ"}`), ok, S(`غير معرف عند x = ${neg(a)}`, `undefined at x = ${neg(a)}`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = nz(-8, 8), b = nz(-8, 8); if (a === b || a === -b) return null; return Cu(S(`في أبسط صورة: (x² − ${a * a}) ÷ (${xp(-b)}) ÷ [(${xp(a)}) ÷ (${xp(-b)})] =`, `In simplest form: (x² − ${a * a}) ÷ (${xp(-b)}) ÷ [(${xp(a)}) ÷ (${xp(-b)})] =`), [xp(-a), xp(a), xp(-b), "1", `x² − ${a * a}`], S("نضرب في المعكوس ثم نختصر", "multiply by the reciprocal, then cancel")); }]
      ]
    };
  });
})();
