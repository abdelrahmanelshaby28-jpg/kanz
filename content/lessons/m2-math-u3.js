/* m2 (prep 2) math + math_en - unit 3 (built by tools/asm8.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m2-math-3-${n}`, false, fn(false)); make(`m2-me-3-${n}`, true, fn(true)); };

  const TR = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  const trip = () => { const t = pick(TR), k = ri(1, 4); return t.map(x => x * k); };
  const NM = { 3: ["مثلث", "triangle"], 4: ["رباعي", "quadrilateral"], 5: ["خماسي", "pentagon"], 6: ["سداسي", "hexagon"], 8: ["ثماني", "octagon"], 9: ["تساعي", "nonagon"], 10: ["عشاري", "decagon"], 12: ["ذو اثني عشر ضلعًا", "12-sided polygon"] };
  const deg = x => `${x}°`;

  // ===== 1) التطابق =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const CASES = [["ضلع، ضلع، ضلع", "SSS"], ["ضلعان والزاوية المحصورة بينهما", "SAS"], ["زاويتان والضلع المرسوم بينهما", "ASA"], ["الوتر وضلع قائمة", "RHS"]];
    return {
      title: S("التطابق", "Congruence"),
      intro: S("يتطابق المثلثان إذا كان أحدهما صورة طبق الأصل من الآخر: نفس الأضلاع ونفس الزوايا. 🔺🔺", "Two triangles are congruent if one is an exact copy of the other: same sides and same angles. 🔺🔺"),
      sections: [{ icon: "🔺", h: S("حالات تطابق المثلثين", "Congruence cases"), html: S("<ol><li>ثلاثة أضلاع (ض.ض.ض).</li><li>ضلعان والزاوية المحصورة بينهما (ض.ز.ض).</li><li>زاويتان والضلع المرسوم بينهما (ز.ض.ز).</li><li>في المثلث القائم: الوتر وضلع قائمة.</li></ol><p>إذا كان ΔABC ≡ ΔDEF فإن AB = DE ، BC = EF ، m(∠A) = m(∠D) … (بالترتيب).</p><p>تساوي الزوايا الثلاث وحده <b>لا</b> يكفي للتطابق.</p>", "<ol><li>Three sides (SSS).</li><li>Two sides and the included angle (SAS).</li><li>Two angles and the included side (ASA).</li><li>Right triangles: hypotenuse and one leg (RHS).</li></ol><p>If ΔABC ≡ ΔDEF then AB = DE, BC = EF, m(∠A) = m(∠D) … (in order).</p><p>Three equal angles alone are <b>not</b> enough.</p>") }],
      terms: [{ t: S("التطابق", "congruence"), d: S("تساوي الأضلاع والزوايا المتناظرة", "equal corresponding sides and angles") }],
      levels: [
        [S("الضلع المناظر", "Corresponding side"), () => { const T2 = pick(["DEF", "XYZ", "LMN", "PQR", "KLM"]); const P = [["AB", T2[0] + T2[1]], ["BC", T2[1] + T2[2]], ["AC", T2[0] + T2[2]]], [x, y] = pick(P); return C(S(`إذا كان ΔABC ≡ Δ${T2} فإن ${x} =`, `If ΔABC ≡ Δ${T2} then ${x} =`), [y, ...P.map(p => p[1]).filter(z => z !== y), T2[2] + T2[0] === y ? T2[1] + T2[0] : T2[2] + T2[0]], ""); }],
        [S("الزاوية المناظرة", "Corresponding angle"), () => { const P = [["A", "D"], ["B", "E"], ["C", "F"]], [x, y] = pick(P); const a = ri(30, 100); return C(S(`ΔABC ≡ ΔDEF ، m(∠${x}) = ${a}° ، إذن:`, `ΔABC ≡ ΔDEF, m(∠${x}) = ${a}°, so:`), [`m(∠${y}) = ${a}°`, ...P.map(p => p[1]).filter(z => z !== y).map(z => `m(∠${z}) = ${a}°`), `m(∠${y}) = ${180 - a}°`], ""); }],
        [S("حالة التطابق", "Which case?"), () => { const k = ri(0, 3), a = ri(3, 12), b = ri(3, 12), c = ri(3, 12), x = ri(30, 80), y = ri(30, 80); const D = [S(`AB = DE = ${a} ، BC = EF = ${b} ، AC = DF = ${c}`, `AB = DE = ${a}, BC = EF = ${b}, AC = DF = ${c}`), S(`AB = DE = ${a} ، m(∠B) = m(∠E) = ${x}° ، BC = EF = ${b}`, `AB = DE = ${a}, m(∠B) = m(∠E) = ${x}°, BC = EF = ${b}`), S(`m(∠B) = m(∠E) = ${x}° ، BC = EF = ${b} ، m(∠C) = m(∠F) = ${y}°`, `m(∠B) = m(∠E) = ${x}°, BC = EF = ${b}, m(∠C) = m(∠F) = ${y}°`), S(`m(∠B) = m(∠E) = 90° ، AC = DF = ${Math.max(a, b) + 2} ، AB = DE = ${Math.min(a, b)}`, `m(∠B) = m(∠E) = 90°, AC = DF = ${Math.max(a, b) + 2}, AB = DE = ${Math.min(a, b)}`)]; return C(S(`في ΔABC و ΔDEF: ${D[k]}. حالة التطابق:`, `In ΔABC and ΔDEF: ${D[k]}. The congruence case is:`), (LB => [LB[k], ...LB.filter((_, i) => i !== k)])(en ? CASES.map(c => c[1]) : ["ض.ض.ض", "ض.ز.ض", "ز.ض.ز", "الوتر وضلع القائمة"]), ""); }],
        [S("إيجاد x", "Find x"), () => { const x = ri(2, 15), a = ri(1, 9); return M(S(`ΔABC ≡ ΔXYZ ، AB = ${x + a} سم ، XY = (x + ${a}) سم ، أوجد x`, `ΔABC ≡ ΔXYZ, AB = ${x + a} cm, XY = (x + ${a}) cm. Find x.`), x, [x + a, x + 2 * a, a], ""); }],
        [S("إيجاد زاوية", "Find an angle"), () => { const a = ri(30, 80), b = ri(30, 70); if (a + b >= 170) return null; return M(S(`ΔABC ≡ ΔDEF ، m(∠A) = ${a}° ، m(∠E) = ${b}° ، أوجد m(∠C)`, `ΔABC ≡ ΔDEF, m(∠A) = ${a}°, m(∠E) = ${b}°. Find m(∠C).`), 180 - a - b, [a + b, 180 - a, 180 - b], `180 − (${a} + ${b})`); }],
        [S("هل يكفي؟", "Is it enough?"), () => { const k = ri(0, 3); const st = [[S("تساوي الزوايا الثلاث يكفي لتطابق المثلثين", "Three equal angles are enough for congruence"), false], [S("تساوي ثلاثة أضلاع يكفي لتطابق المثلثين", "Three equal sides are enough for congruence"), true], [S("ض.ز.ض تعني أن الزاوية محصورة بين الضلعين", "In SAS the angle is between the two sides"), true], [S("المثلثان المتطابقان لهما نفس المساحة", "Congruent triangles have the same area"), true]][k]; const n = ri(2, 30); return T(st[0] + (n > 26 ? "" : ` (${n})`), st[1], ""); }],
        [S("المحيط", "Perimeter"), () => { const [a, b, c] = [ri(3, 12), ri(3, 12), ri(3, 12)]; if (a + b <= c || a + c <= b || b + c <= a) return null; return M(S(`ΔABC ≡ ΔDEF ، أطوال أضلاع ΔABC هي ${a} ، ${b} ، ${c} سم. محيط ΔDEF =`, `ΔABC ≡ ΔDEF; ΔABC has sides ${a}, ${b}, ${c} cm. The perimeter of ΔDEF =`), a + b + c, [2 * (a + b + c), a * b, a + b], ""); }],
        [S("المثلث القائم", "Right triangle"), () => { const [a, b, c] = trip(); return M(S(`مثلثان قائمان متطابقان، الوتر = ${c} سم وأحد ضلعي القائمة = ${a} سم. طول الضلع الآخر =`, `Two congruent right triangles: hypotenuse ${c} cm, one leg ${a} cm. The other leg =`), b, [c - a, a + c, b + 1], `√(${c}² − ${a}²)`); }],
        [S("معادلتان", "Two equations"), () => { const x = ri(2, 9), y = ri(2, 9); return M(S(`ΔABC ≡ ΔDEF ، AB = ${2 * x + 1} ، DE = 2x + 1 ، BC = ${x + y} ، EF = x + y. إذا كان x = ${x} فإن BC =`, `ΔABC ≡ ΔDEF, AB = ${2 * x + 1}, DE = 2x + 1, BC = ${x + y}, EF = x + y. If x = ${x}, BC =`), x + y, [2 * x + 1, x * y, y], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(25, 70); return M(S(`ΔABD ≡ ΔACD حيث D على BC و m(∠BAD) = ${a}°. أوجد m(∠BAC)`, `ΔABD ≡ ΔACD with D on BC and m(∠BAD) = ${a}°. Find m(∠BAC).`), 2 * a, [a, 180 - a, 90 - a], `${a} + ${a}`); }]
      ]
    };
  });

  // ===== 2) نظرية فيثاغورث وعكسها =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("نظرية فيثاغورث وعكسها", "Pythagoras' theorem and its converse"),
      intro: S("في المثلث القائم: مربع طول الوتر = مجموع مربعي طولي ضلعي القائمة. 📐", "In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides. 📐"),
      sections: [{ icon: "📐", h: S("النظرية وعكسها", "Theorem and converse"), html: S("<p>إذا كانت الزاوية B قائمة فإن (AC)² = (AB)² + (BC)².</p><p><b>العكس</b>: إذا كان مربع أطول ضلع = مجموع مربعي الضلعين الآخرين فالمثلث قائم. وإذا كان <b>أكبر</b> فالمثلث منفرج، وإذا كان <b>أصغر</b> فالمثلث حاد.</p><p>أشهر الثلاثيات: 3، 4، 5 ، و 5، 12، 13.</p>", "<p>If ∠B is right then (AC)² = (AB)² + (BC)².</p><p><b>Converse</b>: if the square of the longest side equals the sum of the squares of the other two, the triangle is right-angled. If it is <b>greater</b>, the triangle is obtuse; if <b>less</b>, it is acute.</p><p>Famous triples: 3, 4, 5 and 5, 12, 13.</p>") }],
      terms: [{ t: S("الوتر", "hypotenuse"), d: S("الضلع المقابل للزاوية القائمة", "the side opposite the right angle") }],
      levels: [
        [S("طول الوتر", "Hypotenuse"), () => { const [a, b, c] = trip(); return M(S(`مثلث قائم ضلعا القائمة ${a} سم و ${b} سم. طول الوتر =`, `A right triangle has legs ${a} cm and ${b} cm. The hypotenuse =`), c, [a + b, c + 1, Math.abs(b - a) || c + 2], `√(${a}² + ${b}²)`); }],
        [S("ضلع القائمة", "A leg"), () => { const [a, b, c] = trip(); return M(S(`مثلث قائم وتره ${c} سم وأحد ضلعي القائمة ${a} سم. الضلع الآخر =`, `A right triangle has hypotenuse ${c} cm and one leg ${a} cm. The other leg =`), b, [c - a, c + a, b + 1], `√(${c}² − ${a}²)`); }],
        [S("هل المثلث قائم؟", "Is it right-angled?"), () => { const [a, b, c] = trip(), ok = rnd() < 0.5, d = ok ? c : c + 1; return T(S(`المثلث الذي أطوال أضلاعه ${a} ، ${b} ، ${d} قائم الزاوية`, `A triangle with sides ${a}, ${b}, ${d} is right-angled`), ok, `${a}² + ${b}² = ${c * c}`); }],
        [S("نوع المثلث", "Type of triangle"), () => { const a = ri(3, 12), b = ri(3, 12), c = ri(Math.max(a, b), a + b - 1); const L = c * c, R = a * a + b * b; if (c < Math.max(a, b)) return null; const k = L === R ? 0 : L > R ? 1 : 2; const N = [S("قائم", "right"), S("منفرج", "obtuse"), S("حاد", "acute"), S("لا يوجد مثلث", "no triangle")]; return C(S(`مثلث أطوال أضلاعه ${a} ، ${b} ، ${c} ، نوعه بالنسبة لزواياه:`, `A triangle with sides ${a}, ${b}, ${c} is:`), [N[k], ...N.filter((_, i) => i !== k)], `${c}² = ${L} ، ${a}² + ${b}² = ${R}`); }],
        [S("قطر المستطيل", "Diagonal of a rectangle"), () => { const [a, b, c] = trip(); return M(S(`مستطيل بعداه ${a} سم و ${b} سم. طول قطره =`, `A rectangle is ${a} cm by ${b} cm. Its diagonal =`), c, [a + b, 2 * (a + b), c + 2], ""); }],
        [S("السلم", "The ladder"), () => { const [a, b, c] = trip(); return M(S(`سلم طوله ${c} م يستند على حائط، وبُعد قاعدته عن الحائط ${a} م. ارتفاع نقطة ارتكازه على الحائط =`, `A ${c} m ladder leans on a wall with its foot ${a} m from the wall. How high up the wall does it reach?`), b, [c - a, c + a, b + 2], ""); }],
        [S("المربعات", "Squares"), () => { const a = ri(2, 15), b = ri(2, 15); return M(S(`مثلث قائم ضلعا القائمة ${a} و ${b}. مربع طول الوتر =`, `A right triangle has legs ${a} and ${b}. The square of the hypotenuse =`), a * a + b * b, [(a + b) * (a + b), a * b, a * a + b], ""); }],
        [S("الوتر جذر", "Root hypotenuse"), () => { const a = ri(1, 9), b = ri(1, 9); const n = a * a + b * b; if (Number.isInteger(Math.sqrt(n))) return null; return C(S(`ضلعا القائمة ${a} و ${b}. طول الوتر =`, `Legs ${a} and ${b}. The hypotenuse =`), [`√${n}`, `${a + b}`, `√${a + b}`, `√${n + 1}`], ""); }],
        [S("المربع", "The square"), () => { const s = ri(2, 12); return C(S(`مربع طول ضلعه ${s} سم. طول قطره =`, `A square has side ${s} cm. Its diagonal =`), [`${s}√2`, `${2 * s}`, `${s}√${s}`, `√${2 * s}`], `√(${s}² + ${s}²)`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const [a, b, c] = trip(); return M(S(`في ΔABC: m(∠B) = 90° ، AB = ${a} ، AC = ${c}. مساحة المثلث =`, `In ΔABC, m(∠B) = 90°, AB = ${a}, AC = ${c}. The area =`), a * b / 2, [a * b, a * c / 2, a + b + c], `BC = ${b}`); }]
      ]
    };
  });

  // ===== 3) تطبيقات التوازي =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تطبيقات التوازي", "Applications of parallel lines"),
      intro: S("القطعة المستقيمة الواصلة بين منتصفي ضلعين في مثلث توازي الضلع الثالث وطولها نصف طوله. 🛤️", "The segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length. 🛤️"),
      sections: [{ icon: "🛤️", h: S("النظريات", "The theorems"), html: S("<ul><li>إذا كانت D منتصف AB و E منتصف AC فإن DE // BC و DE = ½ BC.</li><li>المستقيم المرسوم من منتصف ضلع موازيًا لضلع آخر ينصّف الضلع الثالث.</li><li>إذا قطعت مستقيمات متوازية قاطعًا في أجزاء متساوية، فإنها تقطع أي قاطع آخر في أجزاء متساوية.</li></ul>", "<ul><li>If D is the midpoint of AB and E the midpoint of AC, then DE // BC and DE = ½ BC.</li><li>A line through the midpoint of one side parallel to another side bisects the third side.</li><li>If parallel lines cut equal parts on one transversal, they cut equal parts on any other transversal.</li></ul>") }],
      terms: [{ t: S("المنتصف", "midpoint"), d: S("نقطة تقسم القطعة إلى نصفين متساويين", "the point that splits a segment into two equal halves") }],
      levels: [
        [S("طول DE", "Length of DE"), () => { const b = ri(2, 30) * 2; return M(S(`D و E منتصفا AB و AC ، BC = ${b} سم. DE =`, `D and E are midpoints of AB and AC; BC = ${b} cm. DE =`), b / 2, [b, b * 2, b / 2 + 1], `½ × ${b}`); }],
        [S("طول BC", "Length of BC"), () => { const d = ri(2, 30); return M(S(`D و E منتصفا AB و AC ، DE = ${d} سم. BC =`, `D and E are midpoints of AB and AC; DE = ${d} cm. BC =`), 2 * d, [d, d / 2 === Math.floor(d / 2) ? d / 2 : d + 2, 3 * d], ""); }],
        [S("محيط المثلث الصغير", "Small triangle perimeter"), () => { const p = ri(5, 40) * 2; return M(S(`محيط ΔABC = ${p} سم. محيط المثلث الذي رؤوسه منتصفات أضلاعه =`, `ΔABC has perimeter ${p} cm. The triangle joining its midpoints has perimeter =`), p / 2, [p, p / 4 === Math.floor(p / 4) ? p / 4 : p + 2, 2 * p], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const b = ri(3, 30) * 2, ok = rnd() < 0.5; return T(S(`إذا كان DE يصل منتصفي ضلعين في مثلث والضلع الثالث ${b} سم فإن DE = ${ok ? b / 2 : b} سم`, `If DE joins the midpoints of two sides and the third side is ${b} cm, then DE = ${ok ? b / 2 : b} cm`), ok, ""); }],
        [S("إيجاد x", "Find x"), () => { const x = ri(2, 12), a = ri(1, 8); return M(S(`D و E منتصفا AB و AC ، DE = (x + ${a}) سم ، BC = ${2 * (x + a)} سم. x =`, `D and E are midpoints; DE = (x + ${a}) cm and BC = ${2 * (x + a)} cm. x =`), x, [x + a, 2 * x, x + 1], ""); }],
        [S("نصف الضلع", "Half a side"), () => { const c = ri(2, 25) * 2; return M(S(`D منتصف AB ، رُسم DE // BC ويقطع AC في E. إذا كان AC = ${c} سم فإن AE =`, `D is the midpoint of AB; DE // BC meets AC at E. If AC = ${c} cm, AE =`), c / 2, [c, c / 2 + 1, 2 * c], S("E منتصف AC", "E is the midpoint of AC")); }],
        [S("القواطع", "Transversals"), () => { const k = ri(2, 15); return M(S(`ثلاثة مستقيمات متوازية تقطع قاطعًا في جزأين طول كل منهما ${k} سم ، وتقطع قاطعًا آخر في جزأين أحدهما ${k + 3} سم. الجزء الآخر =`, `Three parallel lines cut two equal ${k} cm parts on one transversal; on another they cut a ${k + 3} cm part. The other part =`), k + 3, [k, 2 * k + 3, k + 6], S("الأجزاء متساوية", "The parts are equal")); }],
        [S("شبه المنحرف", "Trapezium"), () => { const a = ri(2, 15), b = a + 2 * ri(1, 8); return M(S(`شبه منحرف طولا قاعدتيه المتوازيتين ${a} سم و ${b} سم. طول القطعة الواصلة بين منتصفي ساقيه =`, `A trapezium has parallel sides ${a} cm and ${b} cm. The segment joining the midpoints of its legs =`), (a + b) / 2, [a + b, b - a, (b - a) / 2], `(${a} + ${b}) ÷ 2`); }],
        [S("المثلث المتساوي الأضلاع", "Equilateral triangle"), () => { const s = ri(2, 20) * 2; return M(S(`مثلث متساوي الأضلاع طول ضلعه ${s} سم. محيط المثلث الذي رؤوسه منتصفات أضلاعه =`, `An equilateral triangle has side ${s} cm. The triangle joining the midpoints has perimeter =`), 3 * s / 2, [3 * s, s / 2, s], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const b = ri(3, 20) * 4; return M(S(`D و E منتصفا AB و AC ، ثم X و Y منتصفا AD و AE. إذا كان BC = ${b} فإن XY =`, `D, E are midpoints of AB, AC; X, Y are midpoints of AD, AE. If BC = ${b}, XY =`), b / 4, [b / 2, b, b / 8 === Math.floor(b / 8) ? b / 8 : b / 4 + 1], `DE = ${b / 2} ⟸ XY = ${b / 4}`); }]
      ]
    };
  });

  // ===== 4) متوسطات المثلث =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("متوسطات المثلث", "Medians of a triangle"),
      intro: S("متوسط المثلث يصل رأسًا بمنتصف الضلع المقابل، والمتوسطات الثلاثة تتقاطع في نقطة واحدة. 🎯", "A median joins a vertex to the midpoint of the opposite side; the three medians meet at one point. 🎯"),
      sections: [{ icon: "🎯", h: S("نقطة تقاطع المتوسطات", "The centroid"), html: S("<p>تتقاطع متوسطات المثلث في نقطة واحدة G تقسم كل متوسط بنسبة <b>2 : 1</b> من جهة الرأس.</p><p>إذا كان AD متوسطًا فإن AG = ⅔ AD و GD = ⅓ AD.</p><p>في المثلث القائم: طول المتوسط الخارج من رأس القائمة = ½ طول الوتر.</p>", "<p>The medians meet at one point G that divides each median in the ratio <b>2 : 1</b> from the vertex.</p><p>If AD is a median then AG = ⅔ AD and GD = ⅓ AD.</p><p>In a right triangle, the median from the right angle = ½ the hypotenuse.</p>") }],
      terms: [{ t: S("المتوسط", "median"), d: S("قطعة من رأس إلى منتصف الضلع المقابل", "a segment from a vertex to the midpoint of the opposite side") }],
      levels: [
        [S("AG من AD", "AG from AD"), () => { const k = ri(1, 15), ad = 3 * k; return M(S(`G نقطة تقاطع متوسطات ΔABC ، AD متوسط طوله ${ad} سم. AG =`, `G is the centroid of ΔABC and AD is a median of length ${ad} cm. AG =`), 2 * k, [k, ad, 3 * k / 2 === Math.floor(3 * k / 2) && 3 * k / 2 !== 2 * k ? 3 * k / 2 : 2 * k + 1], `⅔ × ${ad}`); }],
        [S("GD من AD", "GD from AD"), () => { const k = ri(1, 15), ad = 3 * k; return M(S(`G نقطة تقاطع المتوسطات ، AD = ${ad} سم. GD =`, `G is the centroid, AD = ${ad} cm. GD =`), k, [2 * k, ad, k + 1], `⅓ × ${ad}`); }],
        [S("AD من AG", "AD from AG"), () => { const k = ri(1, 15); return M(S(`G نقطة تقاطع المتوسطات ، AG = ${2 * k} سم. AD =`, `G is the centroid, AG = ${2 * k} cm. AD =`), 3 * k, [4 * k, 2 * k, k], ""); }],
        [S("AG من GD", "AG from GD"), () => { const k = ri(1, 20); return M(S(`G نقطة تقاطع المتوسطات ، GD = ${k} سم. AG =`, `G is the centroid, GD = ${k} cm. AG =`), 2 * k, [3 * k, k, k + 2], ""); }],
        [S("النسبة", "The ratio"), () => { const k = ri(1, 20); return C(S(`G تقاطع متوسطات ΔABC ، AD متوسط طوله ${3 * k} سم. النسبة AG : GD =`, `G is the centroid, median AD = ${3 * k} cm. The ratio AG : GD =`), ["2 : 1", "1 : 2", "1 : 1", "3 : 1"], `AG = ${2 * k} ، GD = ${k}`); }],
        [S("المثلث القائم", "Right triangle"), () => { const [a, b, c] = trip(); if (c % 2) return null; return M(S(`ΔABC قائم في B ، AC = ${c} سم ، BD متوسط. BD =`, `ΔABC is right-angled at B, AC = ${c} cm, BD is a median. BD =`), c / 2, [c, a, b], `½ × ${c}`); }],
        [S("الوتر من المتوسط", "Hypotenuse from median"), () => { const m = ri(2, 25); return M(S(`في مثلث قائم، طول المتوسط الخارج من رأس القائمة ${m} سم. طول الوتر =`, `In a right triangle the median from the right angle is ${m} cm. The hypotenuse =`), 2 * m, [m, 3 * m, m + 2], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const k = ri(1, 12), ok = rnd() < 0.5; return T(S(`إذا كان AD = ${3 * k} سم متوسطًا و G تقاطع المتوسطات فإن GD = ${ok ? k : 2 * k} سم`, `If median AD = ${3 * k} cm and G is the centroid then GD = ${ok ? k : 2 * k} cm`), ok, ""); }],
        [S("عدد المتوسطات", "How many medians?"), () => { const q = ri(0, 2); const R = [[S("عدد متوسطات المثلث", "The number of medians in a triangle"), "3", ["2", "4", "6"]], [S("تتقاطع متوسطات المثلث في", "The medians of a triangle meet at"), S("نقطة واحدة", "one point"), [S("نقطتين", "two points"), S("ثلاث نقاط", "three points"), S("لا تتقاطع", "they do not meet")]], [S("نقطة تقاطع المتوسطات تقع دائمًا", "The centroid is always"), S("داخل المثلث", "inside the triangle"), [S("خارج المثلث", "outside the triangle"), S("على أحد الرؤوس", "at a vertex"), S("على أحد الأضلاع", "on a side")]]][q]; const n = ri(1, 9); return C(R[0] + (n > 3 ? "" : ` (${n})`) + ":", [R[1], ...R[2]], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x = ri(2, 15); return M(S(`G تقاطع المتوسطات ، AG = (x + ${x}) ، GD = ${x}. x =`, `G is the centroid, AG = (x + ${x}), GD = ${x}. x =`), x, [2 * x, x + 1, 3 * x], `x + ${x} = 2 × ${x}`); }]
      ]
    };
  });

  // ===== 5) المثلث المتساوي الساقين =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("المثلث المتساوي الساقين", "The isosceles triangle"),
      intro: S("في المثلث المتساوي الساقين تتساوى زاويتا القاعدة. 🔺", "In an isosceles triangle the two base angles are equal. 🔺"),
      sections: [{ icon: "🔺", h: S("خواص", "Properties"), html: S("<ul><li>زاويتا القاعدة متساويتان، والعكس: إذا تساوت زاويتان في مثلث تساوى الضلعان المقابلان لهما.</li><li>المتوسط الخارج من الرأس عمودي على القاعدة وينصّف زاوية الرأس.</li><li>المثلث المتساوي الأضلاع: كل زاوية = 60°.</li></ul>", "<ul><li>The base angles are equal; conversely, if two angles are equal, the opposite sides are equal.</li><li>The median from the vertex is perpendicular to the base and bisects the vertex angle.</li><li>An equilateral triangle: every angle = 60°.</li></ul>") }],
      terms: [{ t: S("زاوية الرأس", "vertex angle"), d: S("الزاوية المحصورة بين الساقين", "the angle between the two equal sides") }],
      levels: [
        [S("زاوية القاعدة", "Base angle"), () => { const v = ri(10, 160); if (v % 2) return null; return M(S(`مثلث متساوي الساقين قياس زاوية رأسه ${v}°. قياس إحدى زاويتي القاعدة =`, `An isosceles triangle has vertex angle ${v}°. Each base angle =`), (180 - v) / 2, [180 - v, v, 90 - v / 2 + 10], `(180 − ${v}) ÷ 2`); }],
        [S("زاوية الرأس", "Vertex angle"), () => { const b = ri(20, 85); return M(S(`مثلث متساوي الساقين قياس إحدى زاويتي قاعدته ${b}°. قياس زاوية الرأس =`, `An isosceles triangle has base angle ${b}°. The vertex angle =`), 180 - 2 * b, [180 - b, 2 * b, 90 - b], `180 − 2 × ${b}`); }],
        [S("المتساوي الأضلاع", "Equilateral"), () => { const q = ri(0, 2), n = ri(1, 40); const R = [[S("قياس زاوية المثلث المتساوي الأضلاع", "Each angle of an equilateral triangle"), 60, [45, 90, 30]], [S("قياس الزاوية الخارجة للمثلث المتساوي الأضلاع", "The exterior angle of an equilateral triangle"), 120, [60, 90, 180]], [S("مجموع زاويتين في مثلث متساوي الأضلاع", "The sum of two angles in an equilateral triangle"), 120, [60, 180, 90]]][q]; return M(R[0] + (n > 5 ? "" : ` (${n})`) + " =", R[1], R[2], ""); }],
        [S("الزاوية الخارجة", "Exterior angle"), () => { const b = ri(20, 85); return M(S(`مثلث متساوي الساقين زاوية قاعدته ${b}°. قياس الزاوية الخارجة عند أحد طرفي القاعدة =`, `An isosceles triangle has base angle ${b}°. The exterior angle at a base vertex =`), 180 - b, [b, 2 * b, 180 - 2 * b], ""); }],
        [S("متساوي الساقين وقائم", "Right isosceles"), () => { const s2 = ri(1, 15) * 2; return M(S(`مثلث قائم الزاوية ومتساوي الساقين، طول كل من ساقيه ${s2} سم. مساحته =`, `A right isosceles triangle has legs ${s2} cm. Its area =`), s2 * s2 / 2, [s2 * s2, 2 * s2, s2 * s2 / 4], S("وكل زاوية حادة = 45°", "and each acute angle = 45°")); }],
        [S("المتوسط من الرأس", "Median from the vertex"), () => { const b = ri(2, 20) * 2; return M(S(`ΔABC فيه AB = AC ، AD متوسط ، BC = ${b} سم. BD =`, `In ΔABC, AB = AC, AD is a median, BC = ${b} cm. BD =`), b / 2, [b, b / 2 + 1, 2 * b], ""); }],
        [S("زاوية بين المتوسط والقاعدة", "Median and base"), () => { const v = ri(20, 140); return M(S(`ΔABC فيه AB = AC ، AD متوسط. m(∠ADB) =`, `In ΔABC with AB = AC and median AD, m(∠ADB) =`) + ` (m∠A = ${v}°)`, 90, [v / 2 === 90 ? 80 : v / 2, 180 - v, v], S("المتوسط عمودي على القاعدة", "The median is perpendicular to the base")); }],
        [S("نصف زاوية الرأس", "Half the vertex angle"), () => { const v = ri(10, 80) * 2; return M(S(`ΔABC فيه AB = AC ، AD متوسط ، m(∠BAC) = ${v}°. m(∠BAD) =`, `In ΔABC, AB = AC, AD a median, m(∠BAC) = ${v}°. m(∠BAD) =`), v / 2, [v, 90 - v / 2, 180 - v], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(30, 80), ok = rnd() < 0.5; return T(S(`إذا كان في ΔABC: m(∠B) = m(∠C) = ${a}° فإن ${ok ? "AB = AC" : "AB = BC"}`, `If in ΔABC m(∠B) = m(∠C) = ${a}°, then ${ok ? "AB = AC" : "AB = BC"}`), ok, S("الضلعان المقابلان للزاويتين المتساويتين متساويان", "Sides opposite equal angles are equal")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x = ri(10, 40); return M(S(`مثلث متساوي الساقين زاويتا قاعدته (2x)° و (x + ${x})°. قياس زاوية رأسه =`, `An isosceles triangle has base angles (2x)° and (x + ${x})°. Its vertex angle =`), 180 - 4 * x, [2 * x, 180 - 2 * x, 4 * x], `x = ${x}`); }]
      ]
    };
  });

  // ===== 6) الزوايا الداخلة والخارجة للمضلعات =====
  both(6, en => {
    const S = (a, e) => en ? e : a;
    const NS = [5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36];
    return {
      title: S("الزوايا الداخلة والخارجة للمضلعات", "Interior and exterior angles of polygons"),
      intro: S("مجموع قياسات الزوايا الداخلة لمضلع عدد أضلاعه n يساوي (n − 2) × 180°. ⬡", "The sum of the interior angles of an n-sided polygon is (n − 2) × 180°. ⬡"),
      sections: [{ icon: "⬡", h: S("القوانين", "The rules"), html: S("<ul><li>مجموع الزوايا الداخلة = (n − 2) × 180°</li><li>الزاوية الداخلة للمضلع المنتظم = (n − 2) × 180° ÷ n</li><li>مجموع الزوايا الخارجة لأي مضلع = 360°</li><li>الزاوية الخارجة للمضلع المنتظم = 360° ÷ n</li></ul><p>مثال: السداسي المنتظم: مجموع الداخلة 720° وكل زاوية 120°، والخارجة 60°.</p>", "<ul><li>Sum of interior angles = (n − 2) × 180°</li><li>Each interior angle of a regular polygon = (n − 2) × 180° ÷ n</li><li>Sum of exterior angles of any polygon = 360°</li><li>Each exterior angle of a regular polygon = 360° ÷ n</li></ul><p>Example: a regular hexagon has interior sum 720°, each angle 120°, exterior 60°.</p>") }],
      terms: [{ t: S("المضلع المنتظم", "regular polygon"), d: S("أضلاعه متساوية وزواياه متساوية", "all sides and all angles equal") }],
      levels: [
        [S("مجموع الداخلة", "Interior sum"), () => { const n = ri(4, 20); return M(S(`مجموع قياسات الزوايا الداخلة لمضلع عدد أضلاعه ${n} =`, `The sum of the interior angles of a ${n}-sided polygon =`), (n - 2) * 180, [n * 180, (n - 1) * 180, 360], `(${n} − 2) × 180`); }],
        [S("الزاوية الخارجة", "Exterior angle"), () => { const n = pick(NS); return M(S(`قياس الزاوية الخارجة لمضلع منتظم عدد أضلاعه ${n} =`, `Each exterior angle of a regular ${n}-sided polygon =`), 360 / n, [180 / n === Math.floor(180 / n) ? 180 / n : 360 / n + 5, 180 - 360 / n, 360], `360 ÷ ${n}`); }],
        [S("الزاوية الداخلة", "Interior angle"), () => { const n = pick(NS.concat([4])); return M(S(`قياس الزاوية الداخلة لمضلع منتظم عدد أضلاعه ${n} =`, `Each interior angle of a regular ${n}-sided polygon =`), 180 - 360 / n, [360 / n, (n - 2) * 180, 180 - 180 / n === 180 - 360 / n ? 100 : Math.round(180 - 180 / n)], `180 − ${360 / n}`); }],
        [S("مجموع الخارجة", "Exterior sum"), () => { const n = ri(3, 40); return M(S(`مجموع قياسات الزوايا الخارجة لمضلع عدد أضلاعه ${n} =`, `The sum of the exterior angles of a ${n}-sided polygon =`), 360, [(n - 2) * 180 === 360 ? 540 : (n - 2) * 180, 180, n * 360 === 360 ? 720 : n * 360], S("دائمًا 360°", "always 360°")); }],
        [S("عدد الأضلاع من الخارجة", "Sides from exterior angle"), () => { const n = pick(NS); return M(S(`مضلع منتظم قياس زاويته الخارجة ${360 / n}°. عدد أضلاعه =`, `A regular polygon has exterior angle ${360 / n}°. Number of sides =`), n, [n + 2, 360 / n, n * 2], `360 ÷ ${360 / n}`); }],
        [S("عدد الأضلاع من الداخلة", "Sides from interior angle"), () => { const n = pick(NS); return M(S(`مضلع منتظم قياس زاويته الداخلة ${180 - 360 / n}°. عدد أضلاعه =`, `A regular polygon has interior angle ${180 - 360 / n}°. Number of sides =`), n, [n + 1, n - 1, 2 * n], S(`الخارجة = ${360 / n}°`, `exterior = ${360 / n}°`)); }],
        [S("عدد الأضلاع من المجموع", "Sides from the sum"), () => { const n = ri(4, 16); return M(S(`مضلع مجموع زواياه الداخلة ${(n - 2) * 180}°. عدد أضلاعه =`, `A polygon has interior angle sum ${(n - 2) * 180}°. Number of sides =`), n, [n - 2, n + 2, n - 1], `${(n - 2) * 180} ÷ 180 + 2`); }],
        [S("اسم المضلع", "Name the polygon"), () => { const ks = [5, 6, 8, 10]; const n = pick(ks); const nm = k => NM[k][en ? 1 : 0]; const extra = ri(1, 30); return C(S(`مضلع منتظم زاويته الخارجة ${360 / n}° هو`, `A regular polygon with exterior angle ${360 / n}° is a`) + (extra > 4 ? "" : ` (${extra})`) + ":", [nm(n), ...ks.filter(k => k !== n).map(nm)], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = pick(NS), ok = rnd() < 0.5; return T(S(`الزاوية الداخلة والخارجة عند أي رأس متكاملتان (مجموعهما 180°) ، ففي المضلع المنتظم ذي ${n} ضلعًا الداخلة = ${ok ? 180 - 360 / n : 360 / n}°`, `At any vertex, interior + exterior = 180°, so a regular ${n}-gon has interior angle ${ok ? 180 - 360 / n : 360 / n}°`), ok, ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = pick([5, 6, 8, 9, 10, 12]); const d = (n - 2) * 180; const a = ri(80, 150); return M(S(`مضلع عدد أضلاعه ${n}، قياسات ${n - 1} من زواياه الداخلة مجموعها ${d - a}°. قياس الزاوية الأخيرة =`, `A ${n}-sided polygon has ${n - 1} interior angles adding to ${d - a}°. The last angle =`), a, [d - a, 360 - a, 180 - a], `${d} − ${d - a}`); }]
      ]
    };
  });
})();
