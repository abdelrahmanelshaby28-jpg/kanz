/* m1 (prep 1) math + math_en - unit 3 (built by tools/asm7.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m1-math-3-${n}`, false, fn(false)); make(`m1-me-3-${n}`, true, fn(true)); };

  const neg = n => n < 0 ? "−" + (-n) : String(n);

  // ===== 1) أنواع الزوايا والعلاقات بينها =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const TY = [S("حادة", "acute"), S("قائمة", "right"), S("منفرجة", "obtuse"), S("مستقيمة", "straight"), S("منعكسة", "reflex")];
    const ty = d => d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : d === 180 ? 3 : 4;
    return {
      title: S("أنواع الزوايا والعلاقات بينها", "Types of angles and angle relationships"),
      intro: S("الزاوية حادة أو قائمة أو منفرجة أو مستقيمة أو منعكسة، وبين الزوايا علاقات: التتام والتكامل والتقابل بالرأس. 📐", "Angles can be acute, right, obtuse, straight or reflex, and they can be complementary, supplementary or vertically opposite. 📐"),
      sections: [{ icon: "📐", h: S("العلاقات", "Relationships"), html: S("<ul><li>زاويتان متتامتان: مجموعهما 90°.</li><li>زاويتان متكاملتان: مجموعهما 180°.</li><li>الزاويتان المتقابلتان بالرأس متساويتان.</li><li>مجموع الزوايا المتجمعة حول نقطة = 360°.</li></ul>", "<ul><li>Complementary angles add up to 90°.</li><li>Supplementary angles add up to 180°.</li><li>Vertically opposite angles are equal.</li><li>Angles around a point add up to 360°.</li></ul>") }],
      terms: [{ t: S("متتامتان", "complementary"), d: "90°" }, { t: S("متكاملتان", "supplementary"), d: "180°" }],
      levels: [
        [S("نوع الزاوية", "Type of angle"), () => { const d = pick([ri(5, 89), 90, ri(91, 179), 180, ri(181, 359)]); const k = ty(d); return C(S(`زاوية قياسها ${d}° هي زاوية:`, `An angle of ${d}° is:`), [TY[k], ...TY.filter((_, i) => i !== k).slice(0, 3)], ""); }],
        [S("المتممة", "Complement"), () => { const d = ri(5, 85); return M(S(`متممة الزاوية ${d}° قياسها:`, `The complement of ${d}° is:`), 90 - d, [180 - d, d, 90 + d], `90 − ${d}`); }],
        [S("المكملة", "Supplement"), () => { const d = ri(5, 175); return M(S(`مكملة الزاوية ${d}° قياسها:`, `The supplement of ${d}° is:`), 180 - d, [90 - d > 0 ? 90 - d : 180 + d, d, 360 - d], `180 − ${d}`); }],
        [S("المتقابلة بالرأس", "Vertically opposite"), () => { const d = ri(20, 160); return M(S(`زاويتان متقابلتان بالرأس، قياس إحداهما ${d}°. قياس الأخرى:`, `Two angles are vertically opposite. One is ${d}°. The other is:`), d, [180 - d, 90, 360 - d], ""); }],
        [S("حول نقطة", "Around a point"), () => { const a = ri(60, 140), b = ri(60, 140); if (a + b >= 340) return null; return M(S(`ثلاث زوايا حول نقطة، قياس اثنتين ${a}° و ${b}°. الثالثة =`, `Three angles around a point: two are ${a}° and ${b}°. The third =`), 360 - a - b, [180 - (a + b) % 180, a + b, 360 - a], `360 − (${a} + ${b})`); }],
        [S("على خط مستقيم", "On a straight line"), () => { const a = ri(20, 80), b = ri(20, 80); return M(S(`ثلاث زوايا متجاورة على خط مستقيم: ${a}° و ${b}° و x. قيمة x:`, `Three adjacent angles on a straight line: ${a}°, ${b}° and x. x =`), 180 - a - b, [360 - a - b, a + b, 90 - a > 0 ? 90 - a : 100], ""); }],
        [S("معادلة زاوية", "Angle equation"), () => { const x = ri(10, 40), k = ri(2, 3), b = 180 - (k + 1) * x; if (b < 0) return null; return M(S(`زاويتان متكاملتان قياساهما x° و (${k}x + ${b})°. قيمة x:`, `Two supplementary angles are x° and (${k}x + ${b})°. x =`), x, [x + 10, k * x, b], `${k + 1}x + ${b} = 180`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const d = ri(5, 85), ok = rnd() < 0.5; return T(S(`الزاويتان ${d}° و ${ok ? 90 - d : 180 - d}° متتامتان`, `${d}° and ${ok ? 90 - d : 180 - d}° are complementary`), ok, ""); }],
        [S("المنعكسة", "Reflex"), () => { const d = ri(20, 170); return M(S(`قياس الزاوية المنعكسة للزاوية ${d}° =`, `The reflex angle of ${d}° =`), 360 - d, [180 - d, 180 + d, d], `360 − ${d}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x = ri(10, 25); return M(S(`زاويتان متتامتان قياساهما (2x + ${x})° و (x + ${90 - 4 * x})°. قيمة x:`, `Two complementary angles are (2x + ${x})° and (x + ${90 - 4 * x})°. x =`), x, [2 * x, x + 5, 90 - x], `3x + ${90 - 3 * x} = 90`); }]
      ]
    };
  });

  // ===== 2) التوازي =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التوازي", "Parallel lines"),
      intro: S("إذا قطع مستقيم مستقيمين متوازيين تكونت زوايا متبادلة ومتناظرة وداخلة. 🛤️", "When a transversal cuts two parallel lines it makes alternate, corresponding and co-interior angles. 🛤️"),
      sections: [{ icon: "🛤️", h: S("النظريات", "The rules"), html: S("<ul><li>الزاويتان المتبادلتان متساويتان (شكل Z).</li><li>الزاويتان المتناظرتان متساويتان (شكل F).</li><li>الزاويتان الداخلتان في جهة واحدة متكاملتان (مجموعهما 180°) (شكل C/U).</li></ul>", "<ul><li>Alternate angles are equal (Z shape).</li><li>Corresponding angles are equal (F shape).</li><li>Co-interior angles add up to 180° (C/U shape).</li></ul>") }],
      terms: [{ t: S("القاطع", "transversal"), d: S("مستقيم يقطع مستقيمين", "a line crossing two lines") }],
      levels: [
        [S("المتبادلتان", "Alternate"), () => { const d = ri(20, 160); return M(S(`مستقيمان متوازيان وقاطع. إحدى زاويتين متبادلتين ${d}°. الأخرى =`, `Two parallel lines and a transversal. One of two alternate angles is ${d}°. The other =`), d, [180 - d, 90, 360 - d], S("المتبادلتان متساويتان", "alternate angles are equal")); }],
        [S("المتناظرتان", "Corresponding"), () => { const d = ri(20, 160); return M(S(`إحدى زاويتين متناظرتين ${d}° (والمستقيمان متوازيان). الأخرى =`, `One of two corresponding angles is ${d}° (lines parallel). The other =`), d, [180 - d, 2 * d > 180 ? 360 - 2 * d : 2 * d, 90 - d / 2 === d ? 1 : 90], ""); }],
        [S("الداخلتان في جهة واحدة", "Co-interior"), () => { const d = ri(20, 160); return M(S(`زاويتان داخلتان في جهة واحدة، إحداهما ${d}°. الأخرى =`, `Two co-interior angles: one is ${d}°. The other =`), 180 - d, [d, 360 - d, 90], `180 − ${d}`); }],
        [S("اسم العلاقة", "Name the pair"), () => { const k = ri(0, 2), d = ri(20, 160); const N2 = [S("متبادلتان", "alternate"), S("متناظرتان", "corresponding"), S("داخلتان في جهة واحدة", "co-interior")]; const sh = ["Z", "F", "C"][k]; return C(S(`زاويتان (إحداهما ${d}°) تكوّنان شكل الحرف «${sh}» بين متوازيين، فهما:`, `Two angles (one is ${d}°) forming a "${sh}" shape between parallel lines are:`), [N2[k], ...N2.filter((_, i) => i !== k), S("متتامتان", "complementary")], ""); }],
        [S("إيجاد x", "Find x"), () => { const x = ri(10, 40), k = ri(2, 4); return M(S(`زاويتان متبادلتان قياساهما (${k}x)° و ${k * x}°. x =`, `Two alternate angles are (${k}x)° and ${k * x}°. x =`), x, [k * x, x + k, 180 - k * x], ""); }],
        [S("إيجاد x 2", "Find x 2"), () => { const x = ri(15, 35); if (3 * x + 20 + 2 * x >= 180 || 5 * x + 20 !== 180 && false) return null; const a = 180 - (2 * x + 10); return M(S(`زاويتان داخلتان في جهة واحدة: (2x + 10)° و ${a}°. x =`, `Co-interior angles: (2x + 10)° and ${a}°. x =`), x, [x + 10, 2 * x, a], `2x + 10 + ${a} = 180`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const d = ri(20, 160), ok = rnd() < 0.5; return T(S(`إذا كانت زاويتان داخلتان في جهة واحدة ${d}° و ${ok ? 180 - d : d}° فالمستقيمان متوازيان`, `If co-interior angles are ${d}° and ${ok ? 180 - d : d}°, the lines are parallel`), ok || d === 90, ""); }],
        [S("زاوية مجاورة", "Adjacent"), () => { const d = ri(20, 160); return M(S(`عند تقاطع القاطع مع أحد المتوازيين، زاوية قياسها ${d}°. الزاوية المجاورة لها على نفس المستقيم =`, `Where the transversal meets a parallel line, one angle is ${d}°. The adjacent angle on the same line =`), 180 - d, [d, 360 - d, 90], ""); }],
        [S("عدد الزوايا", "How many angles"), () => { const d = ri(20, 160); if (d === 90) return null; return M(S(`قاطع لمستقيمين متوازيين كوّن 8 زوايا، إحداها ${d}°. كم زاوية أخرى قياسها ${d}°؟`, `A transversal of two parallel lines makes 8 angles; one is ${d}°. How many other angles measure ${d}°?`), 3, [1, 7, 4], S("4 زوايا متساوية و 4 مكملة لها", "4 equal angles and 4 supplementary ones")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(30, 70), b = ri(30, 70); return M(S(`AB // CD ، نقطة E بينهما، m(∠BAE) = ${a}° و m(∠DCE) = ${b}°. m(∠AEC) =`, `AB // CD, point E lies between them, m(∠BAE) = ${a}° and m(∠DCE) = ${b}°. m(∠AEC) =`), a + b, [180 - a - b, Math.abs(a - b) || 10, 360 - a - b], S("نرسم مستقيمًا موازيًا من E", "draw a parallel line through E")); }]
      ]
    };
  });

  // ===== 3) المثلث =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("المثلث", "The triangle"),
      intro: S("مجموع قياسات زوايا المثلث = 180°، والزاوية الخارجة = مجموع الزاويتين الداخلتين غير المجاورتين. 🔺", "The angles of a triangle add up to 180°, and an exterior angle equals the two opposite interior angles. 🔺"),
      sections: [{ icon: "🔺", h: S("أنواع المثلث", "Kinds of triangle"), html: S("<ul><li>حسب الزوايا: حاد الزوايا، قائم الزاوية، منفرج الزاوية.</li><li>حسب الأضلاع: متساوي الأضلاع، متساوي الساقين، مختلف الأضلاع.</li><li>متباينة المثلث: مجموع طولي أي ضلعين > طول الضلع الثالث.</li></ul>", "<ul><li>By angles: acute, right, obtuse.</li><li>By sides: equilateral, isosceles, scalene.</li><li>Triangle inequality: any two sides add up to more than the third.</li></ul>") }],
      terms: [{ t: S("الزاوية الخارجة", "exterior angle"), d: S("تساوي مجموع الداخلتين البعيدتين", "equals the two opposite interior angles") }],
      levels: [
        [S("الزاوية الثالثة", "Third angle"), () => { const a = ri(20, 100), b = ri(20, 100); if (a + b >= 170) return null; return M(S(`مثلث قياس زاويتين فيه ${a}° و ${b}°. الثالثة =`, `A triangle has angles ${a}° and ${b}°. The third =`), 180 - a - b, [a + b, 360 - a - b, 90], `180 − (${a} + ${b})`); }],
        [S("الزاوية الخارجة", "Exterior angle"), () => { const a = ri(20, 80), b = ri(20, 80); return M(S(`في مثلث زاويتان داخلتان ${a}° و ${b}°. الزاوية الخارجة عند الرأس الثالث =`, `Two interior angles are ${a}° and ${b}°. The exterior angle at the third vertex =`), a + b, [180 - a - b, 180 - a, 360 - a - b], `${a} + ${b}`); }],
        [S("النوع حسب الزوايا", "Type by angles"), () => { const a = ri(20, 100), b = ri(20, 100); if (a + b >= 175) return null; const c = 180 - a - b, mx = Math.max(a, b, c); const N2 = [S("حاد الزوايا", "acute"), S("قائم الزاوية", "right"), S("منفرج الزاوية", "obtuse")]; const k = mx < 90 ? 0 : mx === 90 ? 1 : 2; return C(S(`مثلث زواياه ${a}° و ${b}° و ${c}°، نوعه:`, `A triangle with angles ${a}°, ${b}° and ${c}° is:`), [N2[k], ...N2.filter((_, i) => i !== k), S("مستقيم", "straight")], ""); }],
        [S("النوع حسب الأضلاع", "Type by sides"), () => { const k = ri(0, 2), a = ri(3, 12), b = a + ri(1, 3), c = b + 1; const sides = [[a, a, a], [a, a, b], [a, b, c]][k]; const N2 = [S("متساوي الأضلاع", "equilateral"), S("متساوي الساقين", "isosceles"), S("مختلف الأضلاع", "scalene")]; return C(S(`مثلث أطوال أضلاعه ${sides.join(" ، ")} سم، نوعه:`, `A triangle with sides ${sides.join(", ")} cm is:`), [N2[k], ...N2.filter((_, i) => i !== k), S("قائم دائمًا", "always right")], ""); }],
        [S("متباينة المثلث", "Triangle inequality"), () => { const a = ri(2, 10), b = ri(2, 10), c = ri(1, 22); const ok = a + b > c && a + c > b && b + c > a; return T(S(`يمكن رسم مثلث أطوال أضلاعه ${a} ، ${b} ، ${c} سم`, `A triangle can have sides ${a}, ${b} and ${c} cm`), ok, ""); }],
        [S("المثلث المتساوي الأضلاع", "Equilateral"), () => { const s = ri(2, 20); return M(S(`مثلث متساوي الأضلاع طول ضلعه ${s} سم. محيطه =`, `An equilateral triangle has side ${s} cm. Its perimeter =`), 3 * s, [2 * s, s * s, 3 * s + 3], "") ; }],
        [S("المثلث القائم", "Right triangle"), () => { const a = ri(10, 80); return M(S(`مثلث قائم الزاوية، إحدى زاويتيه الحادتين ${a}°. الأخرى =`, `A right triangle has an acute angle of ${a}°. The other acute angle =`), 90 - a, [180 - a, a, 90 + a], `90 − ${a}`); }],
        [S("معادلة الزوايا", "Angle equation"), () => { const x = ri(15, 40); if (4 * x >= 180) return null; return M(S(`مثلث زواياه x° و 2x° و ${180 - 3 * x}°. قيمة x:`, `A triangle has angles x°, 2x° and ${180 - 3 * x}°. x =`), x, [2 * x, 180 - 3 * x, x + 10], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const k = ri(0, 3), n = ri(1, 9); const st = [[S("يمكن أن يحتوي المثلث على زاويتين قائمتين", "A triangle can have two right angles"), false], [S("كل زاوية في المثلث المتساوي الأضلاع = 60°", "Each angle of an equilateral triangle is 60°"), true], [S("المثلث المنفرج له زاوية منفرجة واحدة فقط", "An obtuse triangle has exactly one obtuse angle"), true], [S("مجموع زوايا المثلث = 360°", "The angles of a triangle add up to 360°"), false]][k]; return T(st[0] + ` (${n})`, st[1], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x = ri(20, 50); const ext = 2 * x + 30; if (ext >= 180) return null; return M(S(`زاوية خارجة لمثلث قياسها (2x + 30)° ، والداخلتان البعيدتان x° و ${x + 30}°. x =`, `An exterior angle is (2x + 30)°; the opposite interior angles are x° and ${x + 30}°. x =`), x, [x + 30, 2 * x, x + 10], ""); }]
      ]
    };
  });

  // ===== 4) الأشكال الرباعية =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الأشكال الرباعية", "Quadrilaterals"),
      intro: S("مجموع قياسات زوايا الشكل الرباعي = 360°. ومن أنواعه: متوازي الأضلاع والمستطيل والمعين والمربع وشبه المنحرف. ⬜", "The angles of a quadrilateral add up to 360°. Kinds include the parallelogram, rectangle, rhombus, square and trapezium. ⬜"),
      sections: [{ icon: "⬜", h: S("الخواص", "Properties"), html: S("<ul><li>متوازي الأضلاع: كل ضلعين متقابلين متوازيان ومتساويان، والزاويتان المتقابلتان متساويتان.</li><li>المستطيل: متوازي أضلاع زواياه قوائم.</li><li>المعين: متوازي أضلاع أضلاعه متساوية.</li><li>المربع: أضلاع متساوية وزوايا قوائم.</li><li>شبه المنحرف: فيه ضلعان فقط متوازيان.</li></ul>", "<ul><li>Parallelogram: opposite sides parallel and equal; opposite angles equal.</li><li>Rectangle: a parallelogram with right angles.</li><li>Rhombus: a parallelogram with equal sides.</li><li>Square: equal sides and right angles.</li><li>Trapezium: only one pair of parallel sides.</li></ul>") }],
      terms: [{ t: S("الشكل الرباعي", "quadrilateral"), d: S("مضلع له 4 أضلاع", "a polygon with 4 sides") }],
      levels: [
        [S("الزاوية الرابعة", "Fourth angle"), () => { const a = ri(60, 120), b = ri(60, 120), c = ri(60, 120); if (a + b + c >= 350) return null; return M(S(`شكل رباعي ثلاث زوايا منه ${a}° و ${b}° و ${c}°. الرابعة =`, `A quadrilateral has angles ${a}°, ${b}° and ${c}°. The fourth =`), 360 - a - b - c, [180 - (a + b + c) % 180, a + b + c, 360 - a - b], ""); }],
        [S("متوازي الأضلاع", "Parallelogram"), () => { const a = ri(40, 140); if (a === 90) return null; return M(S(`متوازي أضلاع قياس إحدى زواياه ${a}°. قياس الزاوية المجاورة لها =`, `A parallelogram has an angle of ${a}°. The adjacent angle =`), 180 - a, [a, 360 - a, 90], S("الزاويتان المتتاليتان متكاملتان", "consecutive angles are supplementary")); }],
        [S("الزاوية المقابلة", "Opposite angle"), () => { const a = ri(40, 140); return M(S(`متوازي أضلاع قياس إحدى زواياه ${a}°. قياس الزاوية المقابلة لها =`, `A parallelogram has an angle of ${a}°. The opposite angle =`), a, [180 - a === a ? 1 : 180 - a, 360 - a, 2 * a], ""); }],
        [S("اسم الشكل", "Name it"), () => { const k = ri(0, 4), n = ri(1, 9); const D = [[S("أضلاعه متساوية وزواياه قوائم", "equal sides and right angles"), S("المربع", "square")], [S("زواياه قوائم وكل ضلعين متقابلين متساويان", "right angles, opposite sides equal"), S("المستطيل", "rectangle")], [S("أضلاعه الأربعة متساوية وزواياه غير قائمة", "four equal sides, no right angles"), S("المعين", "rhombus")], [S("فيه ضلعان فقط متوازيان", "only one pair of parallel sides"), S("شبه المنحرف", "trapezium")], [S("كل ضلعين متقابلين متوازيان وزواياه غير قائمة وأضلاعه غير متساوية", "two pairs of parallel sides, no right angles, unequal sides"), S("متوازي الأضلاع", "parallelogram")]]; return C(S(`شكل رباعي ${D[k][0]} هو:`, `A quadrilateral with ${D[k][0]} is a:`) + (n > 2 ? "" : " "), [D[k][1], ...D.filter((_, i) => i !== k).slice(0, 3).map(d => d[1])], ""); }],
        [S("محيط المستطيل", "Rectangle perimeter"), () => { const l = ri(3, 20), w = ri(2, l); return M(S(`مستطيل طوله ${l} سم وعرضه ${w} سم. محيطه =`, `A rectangle is ${l} cm by ${w} cm. Its perimeter =`), 2 * (l + w), [l * w, l + w, 2 * l + w], `2 × (${l} + ${w})`); }],
        [S("مساحة المستطيل", "Rectangle area"), () => { const l = ri(3, 20), w = ri(2, 15); return M(S(`مستطيل طوله ${l} سم وعرضه ${w} سم. مساحته بالسم² =`, `A rectangle is ${l} cm by ${w} cm. Its area in cm² =`), l * w, [2 * (l + w), l + w, l * w + l], ""); }],
        [S("محيط المعين", "Rhombus perimeter"), () => { const s = ri(3, 25); return M(S(`معين طول ضلعه ${s} سم. محيطه =`, `A rhombus has side ${s} cm. Its perimeter =`), 4 * s, [2 * s, s * s, 4 * s + 4], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const k = ri(0, 3), n = ri(1, 9); const st = [[S("كل مربع مستطيل", "Every square is a rectangle"), true], [S("كل مستطيل مربع", "Every rectangle is a square"), false], [S("كل مربع معين", "Every square is a rhombus"), true], [S("قطرا المستطيل متساويان", "The diagonals of a rectangle are equal"), true]][k]; return T(st[0] + ` (${n})`, st[1], ""); }],
        [S("معادلة الزوايا", "Angle equation"), () => { const x = ri(20, 60); if (x + 2 * x + 3 * x >= 350) return null; return M(S(`شكل رباعي زواياه x° و 2x° و 3x° و ${360 - 6 * x}°. x =`, `A quadrilateral has angles x°, 2x°, 3x° and ${360 - 6 * x}°. x =`), x, [2 * x, 360 - 6 * x, x + 10], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(50, 80); return M(S(`ABCD متوازي أضلاع فيه m(∠A) = (2x + ${a - 20})° و m(∠C) = ${a + 20}°. x =`, `ABCD is a parallelogram with m(∠A) = (2x + ${a - 20})° and m(∠C) = ${a + 20}°. x =`), 20, [40, a, 10], S("∠A = ∠C", "∠A = ∠C")); }]
      ]
    };
  });

  // ===== 5) المستوى الإحداثي =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    const Q = [S("الأول", "first"), S("الثاني", "second"), S("الثالث", "third"), S("الرابع", "fourth")];
    const quad = (x, y) => x > 0 && y > 0 ? 0 : x < 0 && y > 0 ? 1 : x < 0 && y < 0 ? 2 : 3;
    const pt = (x, y) => `(${neg(x)}, ${neg(y)})`;
    const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };
    return {
      title: S("المستوى الإحداثي", "The coordinate plane"),
      intro: S("نحدد موقع أي نقطة بزوج مرتب (x, y): الإحداثي الأفقي ثم الرأسي. 📍", "We locate any point with an ordered pair (x, y): horizontal first, then vertical. 📍"),
      sections: [{ icon: "📍", h: S("الأرباع", "Quadrants"), html: S("<p>الربع الأول (+, +)، الثاني (−, +)، الثالث (−, −)، الرابع (+, −). نقطة الأصل (0, 0).</p><p>النقطة (3, 0) تقع على محور السينات، والنقطة (0, −2) على محور الصادات.</p>", "<p>Quadrant I (+, +), II (−, +), III (−, −), IV (+, −). The origin is (0, 0).</p><p>(3, 0) lies on the x-axis; (0, −2) lies on the y-axis.</p>") }],
      terms: [{ t: S("الزوج المرتب", "ordered pair"), d: "(x, y)" }, { t: S("نقطة الأصل", "origin"), d: "(0, 0)" }],
      levels: [
        [S("الربع", "Quadrant"), () => { const x = nz(-9, 9), y = nz(-9, 9); const k = quad(x, y); return C(S(`النقطة ${pt(x, y)} تقع في الربع:`, `The point ${pt(x, y)} is in quadrant:`), [Q[k], ...Q.filter((_, i) => i !== k)], ""); }],
        [S("على المحاور", "On the axes"), () => { const a = nz(-9, 9), onx = rnd() < 0.5; return C(S(`النقطة ${onx ? pt(a, 0) : pt(0, a)} تقع على:`, `The point ${onx ? pt(a, 0) : pt(0, a)} lies on:`), onx ? [S("محور السينات", "the x-axis"), S("محور الصادات", "the y-axis"), S("الربع الأول", "quadrant I"), S("نقطة الأصل", "the origin")] : [S("محور الصادات", "the y-axis"), S("محور السينات", "the x-axis"), S("الربع الثالث", "quadrant III"), S("نقطة الأصل", "the origin")], ""); }],
        [S("الإحداثي السيني", "x-coordinate"), () => { const x = nz(-9, 9), y = nz(-9, 9); if (x === y) return null; return M(S(`الإحداثي السيني للنقطة ${pt(x, y)} =`, `The x-coordinate of ${pt(x, y)} =`), x, [y, -x, x + y], ""); }],
        [S("البعد عن المحور", "Distance from an axis"), () => { const x = nz(-9, 9), y = nz(-9, 9); return M(S(`بُعد النقطة ${pt(x, y)} عن محور السينات =`, `The distance of ${pt(x, y)} from the x-axis =`), Math.abs(y), [Math.abs(x) === Math.abs(y) ? Math.abs(y) + 1 : Math.abs(x), y < 0 ? Math.abs(y) + 2 : y + 1, Math.abs(x) + Math.abs(y)], ""); }],
        [S("الانعكاس", "Reflection"), () => { const x = nz(-9, 9), y = nz(-9, 9), ax = rnd() < 0.5; return C(S(`صورة النقطة ${pt(x, y)} بالانعكاس في محور ${ax ? "السينات" : "الصادات"}:`, `The image of ${pt(x, y)} reflected in the ${ax ? "x" : "y"}-axis:`), [ax ? pt(x, -y) : pt(-x, y), ax ? pt(-x, y) : pt(x, -y), pt(-x, -y), pt(y, x)].filter((v, i, A) => A.indexOf(v) === i).concat([pt(x, y)]).slice(0, 4), ""); }],
        [S("طول قطعة أفقية", "Horizontal length"), () => { const y = nz(-9, 9), a = ri(-9, 3), b = a + ri(2, 8); return M(S(`طول القطعة المستقيمة من ${pt(a, y)} إلى ${pt(b, y)} =`, `The length of the segment from ${pt(a, y)} to ${pt(b, y)} =`), b - a, [Math.abs(a + b) === b - a ? b - a + 2 : Math.abs(a + b), b - a + 1, Math.abs(y)], `${neg(b)} − (${neg(a)})`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const x = nz(-9, 9), y = nz(-9, 9), k = quad(x, y), ok = rnd() < 0.5; return T(S(`النقطة ${pt(x, y)} تقع في الربع ${ok ? Q[k] : Q[(k + 1) % 4]}`, `${pt(x, y)} is in quadrant ${ok ? Q[k] : Q[(k + 1) % 4]}`), ok, ""); }],
        [S("الشكل الهندسي", "Shapes"), () => { const a = ri(1, 6), b = ri(1, 6); return M(S(`مستطيل رؤوسه (0, 0) و (${a}, 0) و (${a}, ${b}) و (0, ${b}). مساحته =`, `A rectangle has vertices (0, 0), (${a}, 0), (${a}, ${b}) and (0, ${b}). Its area =`), a * b, [2 * (a + b), a + b, a * b + 1], ""); }],
        [S("نقطة الأصل", "Origin"), () => { const k = nz(-12, 12), ax = rnd() < 0.5; return M(S(`بُعد النقطة ${ax ? pt(k, 0) : pt(0, k)} عن نقطة الأصل =`, `The distance of ${ax ? pt(k, 0) : pt(0, k)} from the origin =`), Math.abs(k), [Math.abs(k) + 1, 0, 2 * Math.abs(k)], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const k = ri(-6, 6); return M(S(`إذا كانت النقطة (k − 4, ${neg(k)}) تقع على محور الصادات فإن k =`, `If the point (k − 4, ${neg(k)}) lies on the y-axis, then k =`), 4, [0, -4, k === 4 ? 8 : k], S("الإحداثي السيني = 0", "x-coordinate = 0")); }]
      ]
    };
  });
})();
