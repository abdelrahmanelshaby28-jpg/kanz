/* m2 (prep 2) math + math_en - unit 1 (built by tools/asm8.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m2-math-1-${n}`, false, fn(false)); make(`m2-me-1-${n}`, true, fn(true)); };

  const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  const sup = n => String(n).split("").map(c => SUP[c] || c).join("");
  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const SQ = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225];
  const NSQ = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30];
  const SF = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19];
  const CU = [8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728, 2744, 3375];
  const isSq = n => Number.isInteger(Math.sqrt(n));
  // تبسيط الجذر التربيعي: k√m
  const simp = n => { let k = 1, m = n; for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; } return [k, m]; };
  const rt = (k, m) => m === 1 ? String(k) : (k === 1 ? `√${m}` : `${k}√${m}`);
  const cs = (a, b) => (a + "," + b);

  // ===== 1) الأعداد الحقيقية =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const RAT = S("نسبي", "rational"), IRR = S("غير نسبي", "irrational");
    return {
      title: S("الأعداد الحقيقية", "Real numbers"),
      intro: S("مجموعة الأعداد الحقيقية R تضم الأعداد النسبية Q والأعداد غير النسبية Q′ معًا. 🔢", "The set of real numbers R contains the rational numbers Q and the irrational numbers Q′ together. 🔢"),
      sections: [{ icon: "🔢", h: S("المجموعات", "The sets"), html: S("<p>N ⊂ Z ⊂ Q ⊂ R ، و R = Q ∪ Q′.</p><ul><li><b>العدد النسبي</b>: يُكتب على صورة a/b حيث b ≠ 0، مثل 3 ، −0.5 ، √25.</li><li><b>العدد غير النسبي</b>: لا يمكن كتابته على صورة كسر، مثل √2 ، √7 ، ∛5 ، π.</li></ul>", "<p>N ⊂ Z ⊂ Q ⊂ R and R = Q ∪ Q′.</p><ul><li><b>Rational</b>: can be written as a/b with b ≠ 0, e.g. 3, −0.5, √25.</li><li><b>Irrational</b>: cannot be written as a fraction, e.g. √2, √7, ∛5, π.</li></ul>") },
        { icon: "✅", h: S("حل المعادلات في R", "Solving equations in R"), html: S("<p>x² = 5 ⟹ x = ±√5. ، x³ = 7 ⟹ x = ∛7.</p><p>√10 يقع بين 3 و 4 لأن 9 < 10 < 16.</p>", "<p>x² = 5 ⟹ x = ±√5; x³ = 7 ⟹ x = ∛7.</p><p>√10 lies between 3 and 4 because 9 < 10 < 16.</p>") }],
      terms: [{ t: S("العدد غير النسبي", "irrational number"), d: S("عدد لا يُكتب على صورة a/b", "a number that cannot be written as a/b") }, { t: "R", d: S("مجموعة الأعداد الحقيقية", "the set of real numbers") }],
      levels: [
        [S("نسبي أم غير نسبي؟", "Rational or irrational?"), () => { const sq = rnd() < 0.5, n = sq ? pick(SQ) : pick(NSQ); return C(S(`العدد √${n}:`, `The number √${n} is:`), sq ? [RAT, IRR, S("ليس عددًا حقيقيًا", "not a real number"), S("عدد سالب", "negative")] : [IRR, RAT, S("ليس عددًا حقيقيًا", "not a real number"), S("عدد صحيح", "an integer")], sq ? `√${n} = ${Math.sqrt(n)}` : ""); }],
        [S("أي الأعداد غير نسبي؟", "Which is irrational?"), () => { const n = pick(NSQ), s = pick(SQ), c = pick(CU); return C(S("أي الأعداد الآتية غير نسبي؟", "Which number is irrational?") + ` (${n})`, [`√${n}`, `√${s}`, `∛${c}`, `${ri(1, 9)}/${ri(2, 9)}`], ""); }],
        [S("الجذر التربيعي", "Square roots"), () => { const n = pick(SQ); return M(`√${n} = ?`, Math.sqrt(n), [n / 2, Math.sqrt(n) + 1, Math.sqrt(n) * 2], ""); }],
        [S("الجذر التكعيبي", "Cube roots"), () => { const n = pick(CU); return M(`∛${n} = ?`, Math.round(Math.cbrt(n)), [n / 3, Math.round(Math.cbrt(n)) + 1, Math.round(Math.cbrt(n)) * 3], ""); }],
        [S("بين أي عددين؟", "Between which integers?"), () => { const n = pick(NSQ.concat([31, 33, 35, 40, 45, 50, 55, 60, 70, 80, 90])), a = Math.floor(Math.sqrt(n)); return C(S(`√${n} يقع بين العددين:`, `√${n} lies between:`), [cs(a, a + 1), cs(a - 1, a), cs(a + 1, a + 2), cs(a * 2, a * 2 + 1)].map(x => x.replace(",", S(" و ", " and "))), `${a * a} < ${n} < ${(a + 1) * (a + 1)}`); }],
        [S("حل x² = a", "Solve x² = a"), () => { const n = pick(NSQ), b = ri(1, 9); return C(S(`مجموعة حل المعادلة x² + ${b} = ${n + b} في R:`, `The solution set of x² + ${b} = ${n + b} in R:`),[`{√${n}, −√${n}}`, `{√${n}}`, `{${n}}`, `{${n / 2}}`], `x² = ${n}`); }],
        [S("حل x³ = a", "Solve x³ = a"), () => { const n = pick(NSQ), b = ri(1, 20); return C(S(`مجموعة حل x³ + ${b} = ${n + b} في R:`, `Solution set of x³ + ${b} = ${n + b} in R:`), [`{∛${n}}`, `{±∛${n}}`, `{√${n}}`, `{${n}}`], `x³ = ${n}`); }],
        [S("المقارنة", "Compare"), () => { const n = pick(NSQ), b = ri(2, 6); const s = n > b * b ? ">" : n < b * b ? "<" : "="; return C(`√${n} □ ${b}`, [s, ...[">", "<", "="].filter(x => x !== s), "≥"], `${b} = √${b * b}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const k = ri(0, 4); const st = [[S("كل عدد نسبي هو عدد حقيقي", "Every rational number is a real number"), true], [S("√2 عدد نسبي", "√2 is rational"), false], [S("π عدد غير نسبي", "π is irrational"), true], [S("Q ∩ Q′ = Q", "Q ∩ Q′ = Q"), false], [S("N ⊂ Z ⊂ Q ⊂ R", "N ⊂ Z ⊂ Q ⊂ R"), true]][k]; const n = pick(SQ); return rnd() < 0.5 ? T(st[0], st[1], "") : T(S(`√${n} ∈ Q`, `√${n} ∈ Q`), true, `√${n} = ${Math.sqrt(n)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 5), n = pick(NSQ); return C(S(`مجموعة حل ${a}x² = ${a * n} في R:`, `Solution set of ${a}x² = ${a * n} in R:`), [`{±√${n}}`, `{√${n}}`, `{±${n}}`, `{±√${a * n}}`], `x² = ${n}`); }]
      ]
    };
  });

  // ===== 2) الفترات والعمليات عليها =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const iv = (lc, a, b, rc) => `${lc ? "[" : "]"}${neg(a)}, ${neg(b)}${rc ? "]" : "["}`;
    const gen = () => { const a = ri(-5, 1), b = a + ri(1, 3), c = b + ri(1, 3), d = c + ri(1, 3); return { a, b, c, d, X: [rnd() < 0.5, a, c, rnd() < 0.5], Y: [rnd() < 0.5, b, d, rnd() < 0.5] }; };
    const sh = I => iv(I[0], I[1], I[2], I[3]);
    return {
      title: S("الفترات والعمليات عليها", "Intervals and operations on them"),
      intro: S("الفترة مجموعة جزئية من R نمثلها على خط الأعداد. 📏", "An interval is a subset of R that we show on the number line. 📏"),
      sections: [{ icon: "📏", h: S("أنواع الفترات", "Kinds of intervals"), html: S("<ul><li><b>مغلقة</b> [2, 5] = {x : 2 ≤ x ≤ 5}</li><li><b>مفتوحة</b> ]2, 5[ = {x : 2 < x < 5}</li><li><b>نصف مفتوحة</b> [2, 5[ أو ]2, 5]</li><li><b>غير محدودة</b> [2, ∞[ = {x : x ≥ 2}</li></ul>", "<ul><li><b>Closed</b> [2, 5] = {x : 2 ≤ x ≤ 5}</li><li><b>Open</b> ]2, 5[ = {x : 2 < x < 5}</li><li><b>Half-open</b> [2, 5[ or ]2, 5]</li><li><b>Unbounded</b> [2, ∞[ = {x : x ≥ 2}</li></ul>") },
        { icon: "🔗", h: S("العمليات", "Operations"), html: S("<p>إذا كانت X = [1, 4] و Y = [2, 6] فإن: X ∩ Y = [2, 4] ، X ∪ Y = [1, 6] ، X − Y = [1, 2[.</p>", "<p>If X = [1, 4] and Y = [2, 6]: X ∩ Y = [2, 4], X ∪ Y = [1, 6], X − Y = [1, 2[.</p>") }],
      terms: [{ t: S("الفترة المغلقة", "closed interval"), d: S("تحتوي على طرفيها", "includes both ends") }, { t: S("الفترة المفتوحة", "open interval"), d: S("لا تحتوي على طرفيها", "excludes both ends") }],
      levels: [
        [S("هل العدد ينتمي؟", "Does it belong?"), () => { const a = ri(-5, 3), b = a + ri(2, 6), lc = rnd() < 0.5, rc = rnd() < 0.5, x = pick([a, b, a + 1]); const ok = x === a ? lc : x === b ? rc : true; return T(`${neg(x)} ∈ ${iv(lc, a, b, rc)}`, ok, ""); }],
        [S("من المتباينة إلى الفترة", "Inequality to interval"), () => { const a = ri(-5, 3), b = a + ri(2, 6), lc = rnd() < 0.5, rc = rnd() < 0.5; return C(`{x : ${neg(a)} ${lc ? "≤" : "<"} x ${rc ? "≤" : "<"} ${neg(b)}} = ?`, [iv(lc, a, b, rc), iv(!lc, a, b, rc), iv(lc, a, b, !rc), iv(!lc, a, b, !rc)], ""); }],
        [S("نوع الفترة", "Kind of interval"), () => { const a = ri(-5, 3), b = a + ri(2, 6), k = ri(0, 2); const I = [iv(true, a, b, true), iv(false, a, b, false), iv(true, a, b, false)][k]; const names = [S("مغلقة", "closed"), S("مفتوحة", "open"), S("نصف مفتوحة", "half-open"), S("غير محدودة", "unbounded")]; return C(S(`الفترة ${I}:`, `The interval ${I} is:`), [names[k], ...names.filter((_, i) => i !== k)], ""); }],
        [S("الفترات غير المحدودة", "Unbounded intervals"), () => { const a = ri(-6, 6), ge = rnd() < 0.5, cl = rnd() < 0.5; const rel = ge ? (cl ? "≥" : ">") : (cl ? "≤" : "<"); const ans = ge ? `${cl ? "[" : "]"}${neg(a)}, ∞[` : `]−∞, ${neg(a)}${cl ? "]" : "["}`; const w = ge ? [`]−∞, ${neg(a)}${cl ? "]" : "["}`, `${cl ? "]" : "["}${neg(a)}, ∞[`, `[${neg(a)}, ∞]`] : [`${cl ? "[" : "]"}${neg(a)}, ∞[`, `]−∞, ${neg(a)}${cl ? "[" : "]"}`, `[−∞, ${neg(a)}]`]; return C(`{x : x ${rel} ${neg(a)}} = ?`, [ans, ...w], ""); }],
        [S("التقاطع", "Intersection"), () => { const g = gen(); const ans = iv(g.Y[0], g.b, g.c, g.X[3]); return C(`X = ${sh(g.X)} , Y = ${sh(g.Y)} ⟹ X ∩ Y = ?`, [ans, iv(g.X[0], g.a, g.d, g.Y[3]), iv(g.X[0], g.a, g.b, !g.Y[0]), iv(!g.Y[0], g.b, g.c, !g.X[3])], ""); }],
        [S("الاتحاد", "Union"), () => { const g = gen(); const ans = iv(g.X[0], g.a, g.d, g.Y[3]); return C(`X = ${sh(g.X)} , Y = ${sh(g.Y)} ⟹ X ∪ Y = ?`, [ans, iv(g.Y[0], g.b, g.c, g.X[3]), iv(!g.X[0], g.a, g.d, !g.Y[3]), iv(g.X[0], g.a, g.c, g.X[3])], ""); }],
        [S("الفرق", "Difference"), () => { const g = gen(); const ans = iv(g.X[0], g.a, g.b, !g.Y[0]); return C(`X = ${sh(g.X)} , Y = ${sh(g.Y)} ⟹ X − Y = ?`, [ans, iv(g.X[0], g.a, g.b, g.Y[0]), iv(g.Y[0], g.b, g.c, g.X[3]), iv(!g.X[3], g.c, g.d, g.Y[3])], ""); }],
        [S("عدد الأعداد الصحيحة", "Counting integers"), () => { const a = ri(-5, 3), b = a + ri(2, 7), lc = rnd() < 0.5, rc = rnd() < 0.5; const n = b - a + 1 - (lc ? 0 : 1) - (rc ? 0 : 1); return M(S(`كم عددًا صحيحًا في الفترة ${iv(lc, a, b, rc)}؟`, `How many integers are in ${iv(lc, a, b, rc)}?`), n, [n + 1, n + 2, n - 1 > 0 ? n - 1 : n + 3], ""); }],
        [S("طول الفترة", "Length of an interval"), () => { const a = ri(-8, 3), b = a + ri(2, 12); return M(S(`طول الفترة [${neg(a)}, ${neg(b)}] =`, `The length of [${neg(a)}, ${neg(b)}] =`), b - a, [b + a > 0 && b + a !== b - a ? b + a : b - a + 2, b - a + 1, Math.abs(b) + 1 === b - a ? b - a + 3 : Math.abs(b) + 1], `${neg(b)} − (${neg(a)})`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(-4, 0), b = a + ri(2, 4), c = b + ri(1, 3); return C(S(`إذا كانت X = [${neg(a)}, ${neg(c)}] و Y = ]${neg(b)}, ∞[ فإن X − Y =`, `If X = [${neg(a)}, ${neg(c)}] and Y = ]${neg(b)}, ∞[, then X − Y =`), [`[${neg(a)}, ${neg(b)}]`, `[${neg(a)}, ${neg(b)}[`, `]${neg(b)}, ${neg(c)}]`, `[${neg(a)}, ∞[`], ""); }]
      ]
    };
  });

  // ===== 3) العمليات على الأعداد الحقيقية =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("العمليات على الأعداد الحقيقية", "Operations on real numbers"),
      intro: S("نجمع الجذور المتشابهة كما نجمع الحدود الجبرية المتشابهة: 2√3 + 5√3 = 7√3. ➕", "We add like roots just like like terms: 2√3 + 5√3 = 7√3. ➕"),
      sections: [{ icon: "➕", h: S("قواعد مهمة", "Key rules"), html: S("<ul><li>a√m + b√m = (a + b)√m</li><li>√a × √b = √(ab) ، (√a)² = a</li><li>المرافق للعدد 3 + √2 هو 3 − √2 ، وحاصل ضربهما 9 − 2 = 7.</li><li>المعكوس الجمعي للعدد √5 هو −√5 ، والمعكوس الضربي هو 1/√5 = √5/5.</li></ul>", "<ul><li>a√m + b√m = (a + b)√m</li><li>√a × √b = √(ab), (√a)² = a</li><li>The conjugate of 3 + √2 is 3 − √2; their product is 9 − 2 = 7.</li><li>The additive inverse of √5 is −√5; the multiplicative inverse is 1/√5 = √5/5.</li></ul>") }],
      terms: [{ t: S("المرافق", "conjugate"), d: "a + √b ↔ a − √b" }],
      levels: [
        [S("جمع الجذور", "Adding roots"), () => { const m = pick(SF), a = ri(2, 9), b = ri(2, 9); return C(`${a}√${m} + ${b}√${m} = ?`, [rt(a + b, m), rt(a * b, m), rt(a + b, 2 * m), `${a + b}√${2 * m}`].filter((x, i, A) => A.indexOf(x) === i).concat([rt(a + b + 1, m)]).slice(0, 4), ""); }],
        [S("طرح الجذور", "Subtracting roots"), () => { const m = pick(SF), a = ri(6, 12), b = ri(1, 5); return C(`${a}√${m} − ${b}√${m} = ?`, [rt(a - b, m), rt(a + b, m), `${a - b}`, rt(a - b, 2 * m)], ""); }],
        [S("ضرب الجذور", "Multiplying roots"), () => { const a = pick([2, 3, 5, 6, 7]), b = pick([2, 3, 5, 7, 10, 11]); if (a === b) return null; return C(`√${a} × √${b} = ?`, [`√${a * b}`, `√${a + b}`, `${a * b}`, `2√${a * b}`], ""); }],
        [S("مربع الجذر", "Square of a root"), () => { const a = pick(NSQ), k = ri(2, 5); return M(`(${k}√${a})² = ?`, k * k * a, [k * a, k * k + a, 2 * k * a], `${k}² × ${a}`); }],
        [S("المرافق", "Conjugate"), () => { const a = ri(1, 9), b = pick(NSQ); return C(S(`مرافق العدد ${a} + √${b} هو:`, `The conjugate of ${a} + √${b} is:`), [`${a} − √${b}`, `−${a} + √${b}`, `${a} + √${b}`, `${a} × √${b}`], ""); }],
        [S("ضرب المترافقين", "Conjugate product"), () => { const a = ri(2, 9), b = pick(NSQ.slice(0, 14)); return M(`(${a} + √${b})(${a} − √${b}) = ?`, a * a - b, [a * a + b, a - b > 0 ? a - b : a + b + 1, a * a], `${a}² − ${b}`); }],
        [S("المعكوس الجمعي", "Additive inverse"), () => { const b = pick(NSQ), a = ri(1, 9); return C(S(`المعكوس الجمعي للعدد ${a} − √${b} هو:`, `The additive inverse of ${a} − √${b} is:`), [`√${b} − ${a}`, `${a} + √${b}`, `1/(${a} − √${b})`, `${a} − √${b}`], ""); }],
        [S("المعكوس الضربي", "Multiplicative inverse"), () => { const b = pick(NSQ.slice(0, 14)); return C(S(`المعكوس الضربي للعدد √${b} في أبسط صورة:`, `The multiplicative inverse of √${b} in simplest form:`), [`√${b}/${b}`, `−√${b}`, `${b}/√${b}`, `√${b}`], `1/√${b} × √${b}/√${b}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = pick([2, 3, 5]), b = pick([7, 11, 13]), ok = rnd() < 0.5; return T(`√${a} + √${b} = ${ok ? `√${a} + √${b}` : `√${a + b}`}`, ok, S("لا نجمع جذورًا مختلفة.", "Unlike roots cannot be added.")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1, 6), b = pick([2, 3, 5]); return C(`(${a} + √${b})² = ?`, [`${a * a + b} + ${2 * a}√${b}`, `${a * a + b}`, `${a * a} + ${b}√${b}`, `${a * a + b} + ${a}√${b}`], `${a}² + 2×${a}√${b} + ${b}`); }]
      ]
    };
  });

  // ===== 4) قوانين الجذور التربيعية والتكعيبية =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("قوانين الجذور التربيعية والتكعيبية", "Laws of square and cube roots"),
      intro: S("نبسّط الجذر بإخراج المربعات الكاملة منه: √50 = √(25 × 2) = 5√2. 🌱", "Simplify a root by taking out perfect squares: √50 = √(25 × 2) = 5√2. 🌱"),
      sections: [{ icon: "🌱", h: S("القوانين", "The laws"), html: S("<ul><li>√(ab) = √a × √b ، √(a/b) = √a / √b</li><li>∛(ab) = ∛a × ∛b</li><li>√(a²) = |a| ، ∛(a³) = a</li><li>∛(−27) = −3 (الجذر التكعيبي للسالب سالب)</li></ul>", "<ul><li>√(ab) = √a × √b, √(a/b) = √a / √b</li><li>∛(ab) = ∛a × ∛b</li><li>√(a²) = |a|, ∛(a³) = a</li><li>∛(−27) = −3 (the cube root of a negative is negative)</li></ul>") }],
      terms: [{ t: S("أبسط صورة للجذر", "simplest root form"), d: "√72 = 6√2" }],
      levels: [
        [S("تبسيط الجذر", "Simplify a root"), () => { const k = ri(2, 6), m = pick([2, 3, 5, 6, 7]); const n = k * k * m; return C(`√${n} = ?`, [rt(k, m), rt(m, k), rt(k * k, m), rt(k, m * 2)].filter((x, i, A) => A.indexOf(x) === i).concat([rt(k + 1, m)]).slice(0, 4), `√(${k * k} × ${m})`); }],
        [S("إدخال العدد تحت الجذر", "Put inside the root"), () => { const k = ri(2, 6), m = pick([2, 3, 5, 6, 7]); return C(`${k}√${m} = ?`, [`√${k * k * m}`, `√${k * m}`, `√${k + m}`, `√${k * k + m}`], `√(${k}² × ${m})`); }],
        [S("الجذر التكعيبي السالب", "Negative cube roots"), () => { const n = pick(CU); const r = Math.round(Math.cbrt(n)); return C(`∛(−${n}) = ?`, [`−${r}`, `${r}`, S("غير موجود في R", "not in R"), `−${r * 3}`], ""); }],
        [S("جذر الكسر", "Root of a fraction"), () => { const a = pick([1, 4, 9, 16, 25, 36]), b = pick([4, 9, 16, 25, 49, 64, 81, 100]); if (a === b) return null; return C(`√(${a}/${b}) = ?`, [`${Math.sqrt(a)}/${Math.sqrt(b)}`, `${a}/${Math.sqrt(b)}`, `${Math.sqrt(a)}/${b}`, `${a / 2}/${b / 2}`], ""); }],
        [S("جذر الضرب", "Root of a product"), () => { const a = pick([4, 9, 16, 25]), b = pick([2, 3, 5, 7]); return C(`√${a} × √${b} = ?`, [rt(Math.sqrt(a), b), `√${a + b}`, rt(a, b), `${Math.sqrt(a) * b}`], ""); }],
        [S("تبسيط الجذر التكعيبي", "Simplify a cube root"), () => { const k = ri(2, 5), m = pick([2, 3, 5, 6, 7]); return C(`∛${k * k * k * m} = ?`, [`${k}∛${m}`, `${m}∛${k}`, `${k * k}∛${m}`, `${k}√${m}`], `∛(${k * k * k} × ${m})`); }],
        [S("جمع بعد التبسيط", "Simplify then add"), () => { const m = pick([2, 3, 5]), a = ri(2, 4), b = ri(2, 5); if (a === b) return null; return C(`√${a * a * m} + √${b * b * m} = ?`, [rt(a + b, m), `√${(a * a + b * b) * m}`, rt(a * b, m), rt(a + b, 2 * m)], `${a}√${m} + ${b}√${m}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = pick(CU), r = Math.round(Math.cbrt(n)), ok = rnd() < 0.5; return T(`∛(${n}) × ∛(${n}) × ∛(${n}) = ${ok ? n : r}`, ok, `(∛a)³ = a`); }],
        [S("القيمة العددية", "Numerical value"), () => { const a = pick([2, 3, 5]), k = ri(2, 6); return M(S(`إذا كان x = ${k}√${a} فإن x² =`, `If x = ${k}√${a}, then x² =`), k * k * a, [k * a, 2 * k * a, k * k + a], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const m = pick([2, 3]), a = ri(2, 4), b = ri(1, 3); return C(`√${a * a * m * 4} − ${b}√${m} = ?`, [rt(2 * a - b, m), rt(2 * a + b, m), rt(a - b > 0 ? a - b : a + 5, m), `√${a * a * m * 4 - b * b * m}`], `${2 * a}√${m} − ${b}√${m}`); }]
      ]
    };
  });

  // ===== 5) قوانين الأسس =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    const B = ["x", "y", "a", "m"];
    return {
      title: S("قوانين الأسس في الأعداد الحقيقية", "Laws of exponents in real numbers"),
      intro: S("عند ضرب أساسات متساوية نجمع الأسس، وعند القسمة نطرحها. ⚡", "When multiplying equal bases we add the exponents; when dividing we subtract them. ⚡"),
      sections: [{ icon: "⚡", h: S("القوانين", "The laws"), html: S("<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ</li><li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</li><li>(aᵐ)ⁿ = aᵐⁿ ، (ab)ⁿ = aⁿbⁿ</li><li>a⁰ = 1 ، a⁻ⁿ = 1/aⁿ (حيث a ≠ 0)</li></ul>", "<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ</li><li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</li><li>(aᵐ)ⁿ = aᵐⁿ, (ab)ⁿ = aⁿbⁿ</li><li>a⁰ = 1, a⁻ⁿ = 1/aⁿ (a ≠ 0)</li></ul>") }],
      terms: [{ t: S("الأس الصفري", "zero exponent"), d: "a⁰ = 1" }, { t: S("الأس السالب", "negative exponent"), d: "a⁻ⁿ = 1/aⁿ" }],
      levels: [
        [S("الضرب", "Multiplying"), () => { const v = pick(B), m = ri(2, 9), n = ri(2, 9); return C(`${v}${sup(m)} × ${v}${sup(n)} = ?`, [`${v}${sup(m + n)}`, `${v}${sup(m * n)}`, `${v}${sup(Math.abs(m - n) || 11)}`, `${v}${sup(m + n + 1)}`].filter((x, i, A) => A.indexOf(x) === i).concat([`2${v}${sup(m + n)}`]).slice(0, 4), ""); }],
        [S("القسمة", "Dividing"), () => { const v = pick(B), m = ri(6, 12), n = ri(2, 5); return C(`${v}${sup(m)} ÷ ${v}${sup(n)} = ?`, [`${v}${sup(m - n)}`, `${v}${sup(m + n)}`, `${v}${sup(Math.round(m / n))}`.replace(`${v}${sup(m - n)}`, `${v}${sup(m - n + 1)}`), `1`], ""); }],
        [S("أس الأس", "Power of a power"), () => { const v = pick(B), m = ri(2, 5), n = ri(2, 5); return C(`(${v}${sup(m)})${sup(n)} = ?`, [`${v}${sup(m * n)}`, `${v}${sup(m + n)}`, `${v}${sup(m * n + 1)}`, `${n}${v}${sup(m)}`], ""); }],
        [S("الأس الصفري", "Zero exponent"), () => { const a = ri(2, 99); return C(`(${a})⁰ + ${a}⁰ = ?`, ["2", "0", "1", `${2 * a}`], S("كل عدد غير الصفر أسه صفر = 1", "Any non-zero number to the power 0 is 1")); }],
        [S("الأس السالب", "Negative exponent"), () => { const a = ri(2, 10), n = ri(2, 3); return C(`${a}⁻${sup(n)} = ?`, [`1/${a ** n}`, `−${a ** n}`, `−${a * n}`, `${a ** n}`], `1/${a}${sup(n)}`); }],
        [S("القيمة العددية", "Evaluate"), () => { const a = pick([2, 3]), m = ri(2, 4), n = ri(1, 3); return M(`${a}${sup(m)} × ${a}${sup(n)} = ?`, a ** (m + n), [a ** (m * n), a * (m + n), a ** (m + n) + a], `${a}${sup(m + n)}`); }],
        [S("أسس الجذور", "Powers of roots"), () => { const a = pick([2, 3, 5, 6, 7, 10]), n = pick([2, 4, 6]); return M(`(√${a})${sup(n)} = ?`, a ** (n / 2), [a ** n, a * n, a ** (n / 2) + 1], ""); }],
        [S("ضرب حاصل ضرب", "Power of a product"), () => { const n = ri(2, 4), k = ri(2, 5), v = pick(B); return C(`(${k}${v})${sup(n)} = ?`, [`${k ** n}${v}${sup(n)}`, `${k * n}${v}${sup(n)}`, `${k}${v}${sup(n)}`, `${k ** n}${v}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(2, 5), m = ri(2, 4), n = ri(2, 4), ok = rnd() < 0.5; return T(`${a}${sup(m)} × ${a}${sup(n)} = ${a}${sup(ok ? m + n : m * n)}`, ok || m + n === m * n, ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const m = ri(3, 9), n = ri(1, 3); return M(`(2${sup(m)} × 2${sup(n)}) ÷ 2${sup(m + n - 2)} = ?`, 4, [2, 8, 2 ** (m + n)], `2²`); }]
      ]
    };
  });
})();
