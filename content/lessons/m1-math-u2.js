/* m1 (prep 1) math + math_en - unit 2 (built by tools/asm7.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m1-math-2-${n}`, false, fn(false)); make(`m1-me-2-${n}`, true, fn(true)); };

  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const VAR = ["x", "y", "a", "b", "m", "n"];
  const co = (c, v) => (c === 1 ? "" : c === -1 ? "−" : neg(c)) + v;
  const lin = (a, v, b) => `${co(a, v)} ${b < 0 ? "−" : "+"} ${Math.abs(b)}`;
  const Mn = (q, a, sg, e) => { const o = [a, ...sg, a + 1, a - 1, a + 3, -a].map(neg).filter((x, i, A) => A.indexOf(x) === i).slice(0, 4); return C(q, o, e); };
  const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };

  // ===== 1) التعابير والجمل الرياضية =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التعابير والجمل الرياضية", "Expressions and number sentences"),
      intro: S("التعبير الجبري مثل 3x + 2 ليس فيه علامة =، أما الجملة الرياضية (المعادلة) فيها علامة =. 🔤", "An algebraic expression like 3x + 2 has no = sign; a number sentence (equation) has one. 🔤"),
      sections: [{ icon: "🔤", h: S("المفاهيم", "Key ideas"), html: S("<ul><li>الحد الجبري: 5x² (المعامل 5، المتغير x، الأس 2).</li><li>الحدود المتشابهة: لها نفس المتغير ونفس الأس: 3x و 7x.</li><li>نجمع الحدود المتشابهة: 3x + 7x = 10x.</li><li>التعويض: إذا كان x = 2 فإن 3x + 1 = 7.</li></ul>", "<ul><li>A term: 5x² (coefficient 5, variable x, power 2).</li><li>Like terms have the same variable and power: 3x and 7x.</li><li>Combine like terms: 3x + 7x = 10x.</li><li>Substitute: if x = 2 then 3x + 1 = 7.</li></ul>") }],
      terms: [{ t: S("المعامل", "coefficient"), d: S("العدد المضروب في المتغير", "the number multiplying the variable") }, { t: S("الحدود المتشابهة", "like terms"), d: S("نفس المتغير ونفس الأس", "same variable and power") }],
      levels: [
        [S("المعامل", "Coefficient"), () => { const v = pick(VAR), c = nz(-12, 12); if (c === 1 || c === -1) return null; return M(S(`معامل ${v} في الحد ${co(c, v)} هو:`, `The coefficient of ${v} in ${co(c, v)} is:`), c, [-c, c + 1, 1], ""); }],
        [S("جمع حدود متشابهة", "Combine like terms"), () => { const v = pick(VAR), a = nz(-9, 9), b = nz(-9, 9); if (a + b === 0) return null; return C(`${co(a, v)} + ${co(b, v)} = ?`, [co(a + b, v), co(a * b, v), co(a - b, v), co(a + b, v + "²")].filter((x, i, A) => A.indexOf(x) === i).concat([co(a + b + 1, v)]).slice(0, 4), ""); }],
        [S("طرح حدود متشابهة", "Subtract like terms"), () => { const v = pick(VAR), a = ri(5, 15), b = ri(1, 4); return C(`${a}${v} − ${b}${v} = ?`, [co(a - b, v), co(a + b, v), String(a - b), co(a - b, v + "²")], ""); }],
        [S("التعويض", "Substitute"), () => { const v = pick(VAR), a = nz(-6, 6), b = nz(-9, 9), x = nz(-5, 5); return M(S(`إذا كان ${v} = ${neg(x)} فإن ${lin(a, v, b)} =`, `If ${v} = ${neg(x)}, then ${lin(a, v, b)} =`), a * x + b, [a + x + b, a * x - b, -(a * x + b) === a * x + b ? 1 : -(a * x + b)], `${neg(a)} × (${neg(x)}) + (${neg(b)})`); }],
        [S("تعبير أم معادلة؟", "Expression or equation?"), () => { const v = pick(VAR), a = ri(2, 9), b = ri(1, 9), c = ri(10, 30), eq = rnd() < 0.5; return C(S(`«${eq ? `${a}${v} + ${b} = ${c}` : `${a}${v} + ${b}`}» هو:`, `"${eq ? `${a}${v} + ${b} = ${c}` : `${a}${v} + ${b}`}" is:`), eq ? [S("جملة رياضية (معادلة)", "an equation"), S("تعبير جبري", "an expression"), S("عدد", "a number"), S("متغير", "a variable")] : [S("تعبير جبري", "an expression"), S("معادلة", "an equation"), S("متباينة", "an inequality"), S("عدد", "a number")], ""); }],
        [S("الترجمة إلى رموز", "Words to symbols"), () => { const v = pick(VAR), a = ri(2, 9), b = ri(2, 9); return C(S(`«${a} أمثال عدد ${v} مضافًا إليها ${b}» تكتب:`, `"${a} times a number ${v}, plus ${b}" is written:`), [`${a}${v} + ${b}`, `${a}(${v} + ${b})`, `${v} + ${a + b}`, `${b}${v} + ${a}`], ""); }],
        [S("التبسيط", "Simplify"), () => { const a = ri(2, 6), b = ri(1, 9), c = ri(2, 6), d = ri(1, 9); return C(`(${a}x + ${b}) + (${c}x + ${d}) = ?`, [`${a + c}x + ${b + d}`, `${a + c}x + ${b * d}`, `${a + b}x + ${c + d}`, `${a + b + c + d}x`], ""); }],
        [S("خاصية التوزيع", "Distributive"), () => { const k = ri(2, 6), a = ri(2, 6), b = nz(-9, 9); return C(`${k}(${lin(a, "x", b)}) = ?`, [lin(k * a, "x", k * b), lin(k * a, "x", b), lin(a, "x", k * b), lin(k + a, "x", k + b)].filter((x, i, A) => A.indexOf(x) === i).concat([lin(k * a, "x", -k * b)]).slice(0, 4), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(2, 9), b = ri(2, 9), ok = rnd() < 0.5; return T(`${a}x + ${b}x = ${ok ? `${a + b}x` : `${a + b}x²`}`, ok, `${a + b}x`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 6), b = ri(1, 6), c = ri(2, 6), d = ri(1, 6); return C(`(${a}x + ${b}) − (${c}x − ${d}) = ?`, [lin(a - c || 1, "x", b + d).replace(/^1x/, "x"), lin(a - c || 1, "x", b - d).replace(/^1x/, "x"), lin(a + c, "x", b + d), lin(a - c || 1, "x", -(b + d)).replace(/^1x/, "x")].map(s => s.replace(/^0x [+−] /, "")).filter((x, i, A) => A.indexOf(x) === i).concat([`${a * c}x`]).slice(0, 4), S("نوزع إشارة السالب", "distribute the minus sign")); }]
      ]
    };
  });

  // ===== 2) حل المعادلات الخطية =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("حل المعادلات الخطية", "Solving linear equations"),
      intro: S("نحل المعادلة بإجراء نفس العملية على الطرفين حتى يبقى المتغير وحده. ⚖️", "Solve an equation by doing the same thing to both sides until the variable is alone. ⚖️"),
      sections: [{ icon: "⚖️", h: S("مثال", "Example"), html: S("<p>2x + 5 = 13</p><p>نطرح 5 من الطرفين: 2x = 8</p><p>نقسم الطرفين على 2: x = 4</p><p>التحقق: 2 × 4 + 5 = 13 ✔️</p>", "<p>2x + 5 = 13</p><p>Subtract 5 from both sides: 2x = 8</p><p>Divide both sides by 2: x = 4</p><p>Check: 2 × 4 + 5 = 13 ✔️</p>") }],
      terms: [{ t: S("المعادلة الخطية", "linear equation"), d: S("أس المتغير فيها 1", "the variable's power is 1") }],
      levels: [
        [S("خطوة واحدة (جمع)", "One step (+)"), () => { const v = pick(VAR), x = nz(-15, 15), b = nz(-15, 15); return Mn(`${v} + (${neg(b)}) = ${neg(x + b)} ⟹ ${v} = ?`, x, [x + b, x - b === x ? x + 1 : x - b, -x], ""); }],
        [S("خطوة واحدة (ضرب)", "One step (×)"), () => { const v = pick(VAR), x = nz(-12, 12), a = nz(-9, 9); if (Math.abs(a) === 1) return null; return Mn(`${co(a, v)} = ${neg(a * x)} ⟹ ${v} = ?`, x, [a * x, -x, x + a], ""); }],
        [S("خطوتان", "Two steps"), () => { const v = pick(VAR), x = nz(-10, 10), a = ri(2, 9), b = nz(-20, 20); return Mn(`${lin(a, v, b)} = ${neg(a * x + b)} ⟹ ${v} = ?`, x, [x + 1, -x, (a * x + b) / a === x ? x + 2 : Math.round((a * x + b) / a)], ""); }],
        [S("مقام", "With a fraction"), () => { const v = pick(VAR), k = ri(2, 6), x = k * nz(-8, 8), b = ri(1, 9); return Mn(`${v}/${k} + ${b} = ${neg(x / k + b)} ⟹ ${v} = ?`, x, [x / k, x + k, x - k], ""); }],
        [S("متغير في الطرفين", "Variable on both sides"), () => { const x = nz(-9, 9), a = ri(3, 9), c = ri(1, a - 1), b = nz(-15, 15); const d = a * x + b - c * x; return Mn(`${lin(a, "x", b)} = ${lin(c, "x", d)} ⟹ x = ?`, x, [x + 1, -x, x + 2], ""); }],
        [S("التحقق", "Check"), () => { const x = nz(-9, 9), a = ri(2, 9), b = nz(-15, 15), ok = rnd() < 0.5, g = ok ? x : x + 1; return T(S(`x = ${neg(g)} حل للمعادلة ${lin(a, "x", b)} = ${neg(a * x + b)}`, `x = ${neg(g)} solves ${lin(a, "x", b)} = ${neg(a * x + b)}`), ok, `x = ${neg(x)}`); }],
        [S("مسائل", "Word problems"), () => { const x = ri(3, 20), a = ri(2, 5), b = ri(1, 15); return Mn(S(`عدد إذا ضُرب في ${a} ثم أضيف إليه ${b} كان الناتج ${a * x + b}. ما العدد؟`, `A number times ${a}, plus ${b}, gives ${a * x + b}. What is the number?`), x, [x + 1, a * x, x + b], `${a}x + ${b} = ${a * x + b}`); }],
        [S("الأعمار", "Ages"), () => { const s = ri(5, 15), k = ri(2, 4); return Mn(S(`عمر الأب ${k} أمثال عمر ابنه، ومجموع عمريهما ${s * (k + 1)} سنة. عمر الابن =`, `A father is ${k} times as old as his son. Their ages add up to ${s * (k + 1)}. The son's age =`), s, [s * k, s + k, s * (k + 1) / 2], `x + ${k}x = ${s * (k + 1)}`); }],
        [S("المحيط", "Perimeter"), () => { const w = ri(2, 12), d = ri(1, 6); return Mn(S(`مستطيل طوله يزيد على عرضه ${d} سم ومحيطه ${2 * (2 * w + d)} سم. العرض =`, `A rectangle is ${d} cm longer than it is wide and its perimeter is ${2 * (2 * w + d)} cm. The width =`), w, [w + d, 2 * w + d, w + 1], `2(x + x + ${d}) = ${2 * (2 * w + d)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x = nz(-6, 6), a = ri(2, 4), b = nz(-5, 5), c = ri(2, 5); if (c === a) return null; return Mn(`${a}(x ${b < 0 ? "−" : "+"} ${Math.abs(b)}) = ${neg(a * (x + b) - c * x)} + ${c}x ⟹ x = ?`, x, [x + 1, -x, x - 1], ""); }]
      ]
    };
  });
})();
