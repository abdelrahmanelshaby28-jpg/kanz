/* m3 (prep 3) math + math_en - unit 3 (built by tools/asm9.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m3-math-3-${n}`, false, fn(false)); make(`m3-me-3-${n}`, true, fn(true)); };

  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };
  const uniq = a => a.filter((x, i, A) => A.indexOf(x) === i);
  const Cu = (q, o, e) => { o = uniq(o); return o.length >= 4 ? C(q, o.slice(0, 4), e) : null; };
  const Mn = (q, a, sg, e) => Cu(q, [a, ...sg, a + 1, a - 1, a + 3, -a].map(neg), e);
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? neg(n) : `${neg(n)}/${d}`; };
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [9, 40, 41], [12, 16, 20], [15, 20, 25], [10, 24, 26], [12, 35, 37]];
  const LET = [["A", "B", "C"], ["X", "Y", "Z"], ["L", "M", "N"], ["D", "E", "F"], ["P", "Q", "R"]];

  // ===== 1) تشابه المضلعات =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تشابه المضلعات", "Similarity of polygons"),
      intro: S("يتشابه مضلعان إذا تساوت زواياهما المتناظرة وتناسبت أطوال أضلاعهما المتناظرة. 🔷", "Two polygons are similar if corresponding angles are equal and corresponding sides are proportional. 🔷"),
      sections: [{ icon: "🔷", h: S("القواعد", "Rules"), html: S("<ul><li>نسبة التشابه k = طول ضلع في الثاني ÷ طول نظيره في الأول.</li><li>إذا k > 1 فهو تكبير، وإذا 0 < k < 1 فهو تصغير، وإذا k = 1 فالمضلعان متطابقان.</li><li>نسبة المحيطين = k، ونسبة المساحتين = k².</li><li>كل المربعات متشابهة، وكل المضلعات المنتظمة التي لها نفس عدد الأضلاع متشابهة.</li></ul>", "<ul><li>Scale factor k = side in the second ÷ corresponding side in the first.</li><li>k > 1 enlargement, 0 < k < 1 reduction, k = 1 congruent.</li><li>Ratio of perimeters = k; ratio of areas = k².</li><li>All squares are similar; all regular polygons with the same number of sides are similar.</li></ul>") }],
      terms: [{ t: S("نسبة التشابه", "scale factor"), d: S("نسبة أطوال الأضلاع المتناظرة", "the ratio of corresponding sides") }, { t: S("المضلعان المتشابهان", "similar polygons"), d: S("زوايا متساوية وأضلاع متناسبة", "equal angles, proportional sides") }],
      levels: [
        [S("نسبة التشابه", "Scale factor"), () => { const a = ri(2, 12), k = pick([2, 3, 4, 5]); return Cu(S(`ضلع في المضلع الأول طوله ${a} سم ونظيره في المضلع الثاني ${a * k} سم. نسبة التشابه =`, `A side of the first polygon is ${a} cm and its corresponding side in the second is ${a * k} cm. The scale factor =`), [String(k), `1/${k}`, String(a * k - a), String(k * k)], `${a * k} ÷ ${a}`); }],
        [S("ضلع مجهول", "Missing side"), () => { const a = ri(2, 15), b = ri(2, 15), k = ri(2, 5); if (a === b) return null; return Mn(S(`مضلعان متشابهان نسبة التشابه ${k}. إذا كان طول ضلع في الأول ${b} سم فإن نظيره في الثاني =`, `Two similar polygons have scale factor ${k}. A side in the first is ${b} cm, so its corresponding side in the second =`), b * k, [b + k, b * k * k, a * k], `${b} × ${k}`); }],
        [S("نسبة المحيطين", "Ratio of perimeters"), () => { const p = ri(2, 9), q = ri(2, 9); if (p === q || gcd(p, q) !== 1) return null; return Cu(S(`مضلعان متشابهان النسبة بين ضلعين متناظرين ${p} : ${q}. النسبة بين محيطيهما =`, `Two similar polygons have corresponding sides in the ratio ${p} : ${q}. The ratio of their perimeters =`), [`${p} : ${q}`, `${p * p} : ${q * q}`, `${q} : ${p}`, `${2 * p} : ${q}`], S("نسبة المحيطين = نسبة التشابه", "perimeter ratio = scale factor")); }],
        [S("نسبة المساحتين", "Ratio of areas"), () => { const p = ri(1, 7), q = ri(2, 8); if (p === q || gcd(p, q) !== 1) return null; return Cu(S(`مضلعان متشابهان النسبة بين ضلعين متناظرين ${p} : ${q}. النسبة بين مساحتيهما =`, `Two similar polygons have corresponding sides in the ratio ${p} : ${q}. The ratio of their areas =`), [`${p * p} : ${q * q}`, `${p} : ${q}`, `${2 * p} : ${2 * q}`, `${q * q} : ${p * p}`], S("نسبة المساحتين = مربع نسبة التشابه", "area ratio = (scale factor)²")); }],
        [S("المحيط", "Perimeter"), () => { const P = ri(10, 60), k = pick([2, 3, 4, 5]); return Mn(S(`محيط مضلع ${P} سم، ومضلع مشابه له نسبة التشابه ${k}. محيط المضلع الثاني =`, `A polygon has perimeter ${P} cm. A similar polygon has scale factor ${k}. Its perimeter =`), P * k, [P * k * k, P + k, P], `${P} × ${k}`); }],
        [S("المساحة", "Area"), () => { const A = ri(4, 40), k = pick([2, 3, 4]); return Mn(S(`مساحة مضلع ${A} سم²، ومضلع مشابه له نسبة التشابه ${k}. مساحة المضلع الثاني =`, `A polygon has area ${A} cm². A similar polygon has scale factor ${k}. Its area =`), A * k * k, [A * k, A + k, A * 2 * k], `${A} × ${k}²`); }],
        [S("نوع التحويل", "Type of change"), () => { const k = pick([2, 3, 1.5, 0.5, 0.25, 1, 4, 0.75, 5, 0.2, 2.5, 0.4, 6, 0.6]); return C(S(`إذا كانت نسبة التشابه ${k} فإن المضلع الثاني:`, `If the scale factor is ${k}, the second polygon is:`), k > 1 ? [S("تكبير للأول", "an enlargement"), S("تصغير للأول", "a reduction"), S("مطابق للأول", "congruent"), S("غير مشابه", "not similar")] : k < 1 ? [S("تصغير للأول", "a reduction"), S("تكبير للأول", "an enlargement"), S("مطابق للأول", "congruent"), S("غير مشابه", "not similar")] : [S("مطابق للأول", "congruent"), S("تكبير للأول", "an enlargement"), S("تصغير للأول", "a reduction"), S("غير مشابه", "not similar")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const items = [[S("كل المربعات متشابهة", "All squares are similar"), true], [S("كل المستطيلات متشابهة", "All rectangles are similar"), false], [S("كل المعينات متشابهة", "All rhombuses are similar"), false], [S("كل المثلثات المتساوية الأضلاع متشابهة", "All equilateral triangles are similar"), true], [S("كل الأشكال السداسية المنتظمة متشابهة", "All regular hexagons are similar"), true], [S("كل متوازيات الأضلاع متشابهة", "All parallelograms are similar"), false], [S("كل الدوائر متشابهة", "All circles are similar"), true], [S("المضلعان المتطابقان متشابهان ونسبة تشابههما 1", "Congruent polygons are similar with scale factor 1"), true], [S("يتشابه مضلعان إذا تساوت زواياهما فقط دائمًا", "Equal angles alone always make two polygons similar"), false], [S("كل المثلثات القائمة متشابهة", "All right triangles are similar"), false]]; const [s, t] = pick(items); return T(s, t, ""); }],
        [S("مستطيلان متشابهان", "Similar rectangles"), () => { const w = ri(2, 9), l = w + ri(1, 9), k = ri(2, 4); return Mn(S(`مستطيل بعداه ${l} سم و ${w} سم، ومستطيل مشابه له طوله ${l * k} سم. عرضه =`, `A rectangle is ${l} cm by ${w} cm. A similar rectangle has length ${l * k} cm. Its width =`), w * k, [w + k, l * k - w, w], `${w} × ${k}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const p = ri(1, 5), q = ri(2, 6); if (p >= q || gcd(p, q) !== 1) return null; const A = ri(2, 9) * p * p; return Mn(S(`مضلعان متشابهان النسبة بين محيطيهما ${p} : ${q}. إذا كانت مساحة الأصغر ${A} سم² فإن مساحة الأكبر =`, `Two similar polygons have perimeters in the ratio ${p} : ${q}. The smaller has area ${A} cm², so the larger has area =`), A * q * q / (p * p), [A * q / p, A * q, A + q], `${A} × (${q}/${p})²`); }]
      ]
    };
  });

  // ===== 2) تشابه المثلثات =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تشابه المثلثات", "Similarity of triangles"),
      intro: S("يكفي لتشابه مثلثين تساوي زاويتين، أو تناسب الأضلاع الثلاثة، أو تناسب ضلعين وتساوي الزاوية المحصورة. 🔺", "Two triangles are similar if two angles are equal (AA), all three sides are proportional (SSS), or two sides are proportional with the included angle equal (SAS). 🔺"),
      sections: [{ icon: "🔺", h: S("حالات التشابه", "Similarity cases"), html: S("<ol><li>زاويتان (AA).</li><li>تناسب الأضلاع الثلاثة (SSS).</li><li>تناسب ضلعين وتساوي الزاوية المحصورة (SAS).</li></ol><p>المستقيم الموازي لأحد أضلاع مثلث يكوّن مثلثًا صغيرًا مشابهًا للمثلث الأصلي.</p>", "<ol><li>Two equal angles (AA).</li><li>Three proportional sides (SSS).</li><li>Two proportional sides and the included angle (SAS).</li></ol><p>A line parallel to one side of a triangle cuts off a smaller triangle similar to the original.</p>") }],
      terms: [{ t: "AA", d: S("تساوي زاويتين", "two equal angles") }, { t: "SSS", d: S("تناسب الأضلاع الثلاثة", "three proportional sides") }],
      levels: [
        [S("الزاوية الثالثة", "Third angle"), () => { const [A, B, Cc] = pick(LET), a = ri(30, 90), b = ri(20, 80); if (a + b >= 170) return null; return Mn(S(`△${A}${B}${Cc} ~ △${A}′${B}′${Cc}′ و ∠${A} = ${a}° و ∠${B} = ${b}°. قياس ∠${Cc}′ =`, `△${A}${B}${Cc} ~ △${A}′${B}′${Cc}′, ∠${A} = ${a}°, ∠${B} = ${b}°. ∠${Cc}′ =`), 180 - a - b, [a, b, 180 - a], `180 − ${a} − ${b}`); }],
        [S("ضلع مجهول", "Missing side"), () => { const [a, b, c] = pick(TRI), k = ri(2, 4); return Mn(S(`مثلثان متشابهان أضلاع الأول ${a}، ${b}، ${c} سم، وأصغر أضلاع الثاني ${a * k} سم. أكبر أضلاع الثاني =`, `Two similar triangles: the first has sides ${a}, ${b}, ${c} cm; the second's shortest side is ${a * k} cm. Its longest side =`), c * k, [c + k, b * k, c * k * k], S(`نسبة التشابه ${k}`, `scale factor ${k}`)); }],
        [S("هل يتشابهان؟ (SSS)", "Similar? (SSS)"), () => { const [a, b, c] = pick(TRI), k = ri(2, 4), ok = rnd() < 0.5; const c2 = ok ? c * k : c * k + 1; return T(S(`المثلث ${a}، ${b}، ${c} يشابه المثلث ${a * k}، ${b * k}، ${c2}`, `The triangle ${a}, ${b}, ${c} is similar to ${a * k}, ${b * k}, ${c2}`), ok, ok ? S(`النسبة ${k} في الأضلاع الثلاثة`, `ratio ${k} for all sides`) : S("الأضلاع غير متناسبة", "the sides are not proportional")); }],
        [S("حالة التشابه", "Which case?"), () => { const cases = [[S("∠A = ∠D و ∠B = ∠E", "∠A = ∠D and ∠B = ∠E"), "AA"], [S("AB/DE = BC/EF = AC/DF", "AB/DE = BC/EF = AC/DF"), "SSS"], [S("AB/DE = AC/DF و ∠A = ∠D", "AB/DE = AC/DF and ∠A = ∠D"), "SAS"]]; const [c, ans] = pick(cases); const v = ri(2, 9); return Cu(S(`(${v}) △ABC ~ △DEF إذا كان ${c}. الحالة هي:`, `(${v}) △ABC ~ △DEF if ${c}. The case is:`), [ans, ...["AA", "SSS", "SAS", "RHS"].filter(x => x !== ans)], ""); }],
        [S("مستقيم موازٍ لضلع", "Parallel line"), () => { const ad = ri(2, 9), db = ri(2, 9), de = ri(2, 9) * (ad + db) / gcd(ad + db, 1); const bc = ad + db; return Mn(S(`في △ABC: D ∈ AB و E ∈ AC و DE // BC. إذا كان AD = ${ad} سم و AB = ${ad + db} سم و BC = ${bc * 2} سم فإن DE =`, `In △ABC, D ∈ AB, E ∈ AC and DE // BC. If AD = ${ad} cm, AB = ${ad + db} cm and BC = ${bc * 2} cm, then DE =`), ad * 2, [db * 2, bc, ad], `DE/BC = AD/AB`); }],
        [S("نسبة المساحتين", "Ratio of areas"), () => { const k = ri(2, 6), A = ri(2, 15); return Mn(S(`مثلثان متشابهان نسبة التشابه ${k}. مساحة الأصغر ${A} سم². مساحة الأكبر =`, `Two similar triangles have scale factor ${k}. The smaller's area is ${A} cm². The larger's area =`), A * k * k, [A * k, A + k, A * 2 * k], `${A} × ${k}²`); }],
        [S("ارتفاع بالظل", "Height by shadow"), () => { const h = ri(1, 3) + 0, s = ri(1, 4), k = ri(3, 12); return Mn(S(`عصا طولها ${h} م ظلها ${s} م، وفي نفس اللحظة ظل شجرة ${s * k} م. طول الشجرة =`, `A ${h} m stick casts a ${s} m shadow. At the same time a tree's shadow is ${s * k} m. The tree's height =`), h * k, [s * k, h + k, h * k + s], S("مثلثان متشابهان", "similar triangles")); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const items = [[S("كل المثلثات المتساوية الأضلاع متشابهة", "All equilateral triangles are similar"), true], [S("كل المثلثات المتساوية الساقين متشابهة", "All isosceles triangles are similar"), false], [S("يتشابه مثلثان قائمان إذا تساوت زاوية حادة في كل منهما", "Two right triangles with an equal acute angle are similar"), true], [S("يكفي تساوي زاويتين لتشابه مثلثين", "Two equal angles are enough for triangles to be similar"), true], [S("المثلثان المتشابهان متطابقان دائمًا", "Similar triangles are always congruent"), false], [S("المثلثان المتطابقان متشابهان", "Congruent triangles are similar"), true]]; const [s, t] = pick(items); const v = ri(1, 3); return T(s + (v === 1 ? "" : v === 2 ? " ." : " !"), t, ""); }],
        [S("المحيط", "Perimeter"), () => { const [a, b, c] = pick(TRI), k = ri(2, 5); return Mn(S(`مثلث أضلاعه ${a}، ${b}، ${c} سم يشابه مثلثًا نسبة تشابهه ${k}. محيط المثلث الثاني =`, `A triangle with sides ${a}, ${b}, ${c} cm is similar to one with scale factor ${k}. The second's perimeter =`), (a + b + c) * k, [a + b + c, (a + b + c) * k * k, (a + b + c) + k], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const ad = ri(2, 8), db = ri(1, 8), ae = ri(2, 8) * 1; const ec = db * ae / ad; if (!Number.isInteger(ec)) return null; return Mn(S(`في △ABC: DE // BC، AD = ${ad} سم، DB = ${db} سم، AE = ${ae} سم. EC =`, `In △ABC, DE // BC, AD = ${ad} cm, DB = ${db} cm, AE = ${ae} cm. EC =`), ec, [ae + db - ad, ad, ae], `AD/DB = AE/EC`); }]
      ]
    };
  });

  // ===== 3) التمدد =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التمدد", "Dilation"),
      intro: S("التمدد تحويل هندسي يكبر الشكل أو يصغره بمعامل k من مركز ثابت، والصورة تشابه الأصل. 🔍", "A dilation enlarges or reduces a figure by a factor k from a fixed centre; the image is similar to the original. 🔍"),
      sections: [{ icon: "🔍", h: S("القواعد", "Rules"), html: S("<ul><li>التمدد بمركز نقطة الأصل ومعامل k: (x, y) ← (kx, ky).</li><li>|k| > 1 تكبير، 0 < |k| < 1 تصغير، k = 1 تطابق.</li><li>إذا كان k سالبًا تكون الصورة في الجهة المقابلة للمركز.</li><li>طول القطعة في الصورة = |k| × طولها في الأصل.</li></ul>", "<ul><li>Dilation centre the origin, factor k: (x, y) → (kx, ky).</li><li>|k| > 1 enlargement, 0 < |k| < 1 reduction, k = 1 identity.</li><li>If k is negative the image is on the opposite side of the centre.</li><li>Image length = |k| × original length.</li></ul>") }],
      terms: [{ t: S("معامل التمدد", "scale factor"), d: "k" }, { t: S("مركز التمدد", "centre of dilation"), d: S("النقطة الثابتة", "the fixed point") }],
      levels: [
        [S("صورة نقطة", "Image of a point"), () => { const x = nz(-6, 6), y = nz(-6, 6), k = pick([2, 3, 4, 5]); return Cu(S(`صورة النقطة (${neg(x)}, ${neg(y)}) بالتمدد (O, ${k}) هي:`, `The image of (${neg(x)}, ${neg(y)}) under the dilation (O, ${k}) is:`), [`(${neg(k * x)}, ${neg(k * y)})`, `(${neg(x + k)}, ${neg(y + k)})`, `(${neg(k * x)}, ${neg(y)})`, `(${neg(-k * x)}, ${neg(-k * y)})`, `(${neg(x)}, ${neg(k * y)})`], `(${k} × ${neg(x)}, ${k} × ${neg(y)})`); }],
        [S("معامل سالب", "Negative factor"), () => { const x = nz(-6, 6), y = nz(-6, 6), k = pick([-2, -3, -1]); return Cu(S(`صورة النقطة (${neg(x)}, ${neg(y)}) بالتمدد (O, ${neg(k)}) هي:`, `The image of (${neg(x)}, ${neg(y)}) under the dilation (O, ${neg(k)}) is:`), [`(${neg(k * x)}, ${neg(k * y)})`, `(${neg(-k * x)}, ${neg(-k * y)})`, `(${neg(x + k)}, ${neg(y + k)})`, `(${neg(k * x)}, ${neg(y)})`, `(${neg(y)}, ${neg(x)})`], ""); }],
        [S("تصغير", "Reduction"), () => { const k = pick([2, 3, 4]), x = nz(-5, 5) * k, y = nz(-5, 5) * k; return Cu(S(`صورة النقطة (${neg(x)}, ${neg(y)}) بالتمدد (O, 1/${k}) هي:`, `The image of (${neg(x)}, ${neg(y)}) under the dilation (O, 1/${k}) is:`), [`(${neg(x / k)}, ${neg(y / k)})`, `(${neg(x * k)}, ${neg(y * k)})`, `(${neg(x - k)}, ${neg(y - k)})`, `(${neg(-x / k)}, ${neg(-y / k)})`], ""); }],
        [S("معامل التمدد", "Find k"), () => { const x = nz(-6, 6), y = nz(-6, 6), k = pick([2, 3, 4, -2, -3]); return Mn(S(`إذا كانت صورة النقطة (${neg(x)}, ${neg(y)}) بالتمدد (O, k) هي (${neg(k * x)}, ${neg(k * y)}) فإن k =`, `If the image of (${neg(x)}, ${neg(y)}) under (O, k) is (${neg(k * x)}, ${neg(k * y)}), then k =`), k, [-k, k * x, k + 1], ""); }],
        [S("طول الصورة", "Image length"), () => { const L = ri(2, 20), k = pick([2, 3, 4, -2, -3, 5]); return Mn(S(`طول AB = ${L} سم. طول صورتها بتمدد معامله ${neg(k)} =`, `AB = ${L} cm. The length of its image under a dilation with factor ${neg(k)} =`), Math.abs(k) * L, [k * L < 0 ? L + Math.abs(k) : L * k * k, L, L + 1], `|${neg(k)}| × ${L}`); }],
        [S("نوع التمدد", "Type"), () => { const k = pick([2, 3, -2, 0.5, -0.5, 1.5, 1 / 3, -3, 0.25, 4, -4, 5, 0.75, -1.5, 2.5]); const big = Math.abs(k) > 1; const kk = k === 1 / 3 ? "1/3" : neg(k); return C(S(`التمدد الذي معامله ${kk} يمثل:`, `A dilation with factor ${kk} is:`), big ? [S("تكبيرًا", "an enlargement"), S("تصغيرًا", "a reduction"), S("تطابقًا", "an identity"), S("انعكاسًا فقط", "only a reflection")] : [S("تصغيرًا", "a reduction"), S("تكبيرًا", "an enlargement"), S("تطابقًا", "an identity"), S("انعكاسًا فقط", "only a reflection")], `|k| ${big ? ">" : "<"} 1`); }],
        [S("مساحة الصورة", "Image area"), () => { const A = ri(2, 30), k = pick([2, 3, -2, 4]); return Mn(S(`مساحة شكل ${A} سم². مساحة صورته بتمدد معامله ${neg(k)} =`, `A figure has area ${A} cm². Its image under a dilation with factor ${neg(k)} has area =`), A * k * k, [A * Math.abs(k), A, A + k * k], `${A} × ${neg(k)}²`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const items = [[S("الصورة بالتمدد تشابه الأصل", "A dilation image is similar to the original"), true], [S("التمدد يغير قياسات الزوايا", "A dilation changes angle sizes"), false], [S("التمدد بمعامل 1 يعطي شكلًا مطابقًا", "A dilation with factor 1 gives a congruent figure"), true], [S("مركز التمدد صورته نفسه", "The centre of dilation is its own image"), true], [S("التمدد بمعامل 2 يضاعف المساحة مرتين فقط", "A dilation with factor 2 only doubles the area"), false], [S("التمدد يحافظ على التوازي", "A dilation preserves parallel lines"), true]]; const [s, t] = pick(items); const v = ri(1, 3); return T(s + (v === 1 ? "" : v === 2 ? " ." : " !"), t, ""); }],
        [S("الأصل من الصورة", "Original from image"), () => { const k = pick([2, 3, 4]), x = nz(-5, 5), y = nz(-5, 5); return Cu(S(`صورة النقطة A بالتمدد (O, ${k}) هي (${neg(k * x)}, ${neg(k * y)}). إذن A =`, `The image of A under (O, ${k}) is (${neg(k * x)}, ${neg(k * y)}). So A =`), [`(${neg(x)}, ${neg(y)})`, `(${neg(k * k * x)}, ${neg(k * k * y)})`, `(${neg(-x)}, ${neg(-y)})`, `(${neg(k * x - k)}, ${neg(k * y - k)})`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const k = pick([2, 3]), x1 = nz(-4, 4), y1 = nz(-4, 4), x2 = x1 + pick([3, 6, 8]) , y2 = y1 + pick([4, 8, 6]); const d = Math.hypot(x2 - x1, y2 - y1); if (!Number.isInteger(d)) return null; return Mn(S(`A(${neg(x1)}, ${neg(y1)}) و B(${neg(x2)}, ${neg(y2)}). طول صورة AB بالتمدد (O, ${k}) =`, `A(${neg(x1)}, ${neg(y1)}), B(${neg(x2)}, ${neg(y2)}). The length of the image of AB under (O, ${k}) =`), d * k, [d, d * k * k, d + k], S(`AB = ${d}`, `AB = ${d}`)); }]
      ]
    };
  });

  // ===== 4) النسب المثلثية للزاوية الحادة =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("النسب المثلثية للزاوية الحادة", "Trigonometric ratios of acute angles"),
      intro: S("في المثلث القائم: الجيب = المقابل ÷ الوتر، وجيب التمام = المجاور ÷ الوتر، والظل = المقابل ÷ المجاور. 📐", "In a right triangle: sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent. 📐"),
      sections: [{ icon: "📐", h: S("النسب الأساسية", "Basic ratios"), html: S("<ul><li>sin θ = المقابل ÷ الوتر</li><li>cos θ = المجاور ÷ الوتر</li><li>tan θ = المقابل ÷ المجاور = sin θ ÷ cos θ</li><li>sin² θ + cos² θ = 1</li><li>إذا كانت θ حادة فإن sin θ = cos(90° − θ).</li></ul>", "<ul><li>sin θ = opposite ÷ hypotenuse</li><li>cos θ = adjacent ÷ hypotenuse</li><li>tan θ = opposite ÷ adjacent = sin θ ÷ cos θ</li><li>sin² θ + cos² θ = 1</li><li>For acute θ: sin θ = cos(90° − θ).</li></ul>") }],
      terms: [{ t: S("الوتر", "hypotenuse"), d: S("الضلع المقابل للزاوية القائمة", "the side opposite the right angle") }, { t: "sin, cos, tan", d: S("الجيب، جيب التمام، الظل", "sine, cosine, tangent") }],
      levels: [
        [S("الجيب", "Sine"), () => { const [a, b, c] = pick(TRI), sw = rnd() < 0.5; const o = sw ? b : a, d = sw ? a : b; return Cu(S(`مثلث قائم فيه المقابل للزاوية θ = ${o}، والمجاور = ${d}، والوتر = ${c}. sin θ =`, `In a right triangle, opposite θ = ${o}, adjacent = ${d}, hypotenuse = ${c}. sin θ =`), [fr(o, c), fr(d, c), fr(o, d), fr(c, o)], S("المقابل ÷ الوتر", "opposite ÷ hypotenuse")); }],
        [S("جيب التمام", "Cosine"), () => { const [a, b, c] = pick(TRI), sw = rnd() < 0.5; const o = sw ? b : a, d = sw ? a : b; return Cu(S(`مثلث قائم فيه المقابل للزاوية θ = ${o}، والمجاور = ${d}، والوتر = ${c}. cos θ =`, `In a right triangle, opposite θ = ${o}, adjacent = ${d}, hypotenuse = ${c}. cos θ =`), [fr(d, c), fr(o, c), fr(o, d), fr(c, d)], S("المجاور ÷ الوتر", "adjacent ÷ hypotenuse")); }],
        [S("الظل", "Tangent"), () => { const [a, b, c] = pick(TRI), sw = rnd() < 0.5; const o = sw ? b : a, d = sw ? a : b; return Cu(S(`مثلث قائم فيه المقابل للزاوية θ = ${o}، والمجاور = ${d}، والوتر = ${c}. tan θ =`, `In a right triangle, opposite θ = ${o}, adjacent = ${d}, hypotenuse = ${c}. tan θ =`), [fr(o, d), fr(d, o), fr(o, c), fr(d, c)], S("المقابل ÷ المجاور", "opposite ÷ adjacent")); }],
        [S("طول الوتر", "Find the hypotenuse"), () => { const [a, b, c] = pick(TRI); return Mn(S(`مثلث قائم طولا ضلعي القائمة ${a} سم و ${b} سم. طول الوتر =`, `A right triangle has legs ${a} cm and ${b} cm. The hypotenuse =`), c, [a + b, c + 1, b], `√(${a}² + ${b}²)`); }],
        [S("من الجيب إلى جيب التمام", "From sin to cos"), () => { let [a, b, c] = pick(TRI); if (rnd() < 0.5) [a, b] = [b, a]; return Cu(S(`إذا كانت θ حادة و sin θ = ${fr(a, c)} فإن cos θ =`, `If θ is acute and sin θ = ${fr(a, c)}, then cos θ =`), [fr(b, c), fr(a, b), fr(c - a, c), fr(b, a)], `sin² θ + cos² θ = 1`); }],
        [S("المتطابقة الأساسية", "Identity"), () => { const v = ri(10, 80); return Mn(`sin² ${v}° + cos² ${v}° = ?`, 1, [0, 2, v], S("لكل زاوية", "for every angle")); }],
        [S("الزاويتان المتتامتان", "Complementary angles"), () => { const v = ri(5, 85); return Cu(`sin ${v}° = ?`, [`cos ${90 - v}°`, `cos ${v}°`, `tan ${90 - v}°`, `sin ${90 - v}°`], `${v}° + ${90 - v}° = 90°`); }],
        [S("ضلع من النسبة", "Side from a ratio"), () => { const [a, b, c] = pick(TRI), k = ri(1, 3); return Mn(S(`في مثلث قائم الوتر = ${c * k} سم و sin θ = ${fr(a, c)}. طول الضلع المقابل لـ θ =`, `In a right triangle the hypotenuse is ${c * k} cm and sin θ = ${fr(a, c)}. The side opposite θ =`), a * k, [b * k, c * k - a, a], `${c * k} × ${fr(a, c)}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [a, b, c] = pick(TRI), ok = rnd() < 0.5; return T(S(`إذا كان sin θ = ${fr(a, c)} و cos θ = ${fr(b, c)} فإن tan θ = ${ok ? fr(a, b) : fr(b, a)}`, `If sin θ = ${fr(a, c)} and cos θ = ${fr(b, c)}, then tan θ = ${ok ? fr(a, b) : fr(b, a)}`), ok, `tan θ = sin θ ÷ cos θ = ${fr(a, b)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { let [a, b, c] = pick(TRI); if (rnd() < 0.5) [a, b] = [b, a]; return Cu(S(`إذا كان tan θ = ${fr(a, b)} و θ حادة فإن sin θ =`, `If tan θ = ${fr(a, b)} and θ is acute, then sin θ =`), [fr(a, c), fr(b, c), fr(a, b), fr(c, a)], S(`الوتر = ${c} (مضاعف)`, `hypotenuse ∝ ${c}`)); }]
      ]
    };
  });

  // ===== 5) النسب المثلثية لبعض الزوايا الخاصة =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    const VAL = { "sin 30°": [1, 2], "cos 60°": [1, 2], "tan 45°": [1, 1], "sin 90°": [1, 1], "cos 0°": [1, 1], "sin 0°": [0, 1], "cos 90°": [0, 1] };
    const SQ = [["sin 30°", "1/2"], ["cos 60°", "1/2"], ["sin 60°", "√3/2"], ["cos 30°", "√3/2"], ["tan 45°", "1"], ["sin 45°", "1/√2"], ["cos 45°", "1/√2"], ["tan 60°", "√3"], ["tan 30°", "1/√3"]];
    const ALL = ["1/2", "√3/2", "1", "1/√2", "√3", "1/√3", "2", "0"];
    return {
      title: S("النسب المثلثية لبعض الزوايا الخاصة", "Trigonometric ratios of special angles"),
      intro: S("نحفظ نسب الزوايا 30° و 45° و 60° لنحل المسائل بسرعة. ⭐", "We memorise the ratios of 30°, 45° and 60° to solve problems quickly. ⭐"),
      sections: [{ icon: "⭐", h: S("جدول الزوايا الخاصة", "Special angles table"), html: "<p>sin 30° = cos 60° = 1/2</p><p>sin 60° = cos 30° = √3/2</p><p>sin 45° = cos 45° = 1/√2</p><p>tan 30° = 1/√3 ، tan 45° = 1 ، tan 60° = √3</p>" }],
      terms: [{ t: S("الزوايا الخاصة", "special angles"), d: "30°, 45°, 60°" }],
      levels: [
        [S("قيمة نسبة", "Value of a ratio"), () => { const [k, v] = pick(SQ), w = ri(1, 9); return Cu(S(`(${w}) قيمة ${k} =`, `(${w}) ${k} =`), [v, ...shuf(ALL.filter(x => x !== v))], ""); }],
        [S("عملية بسيطة", "Simple expression"), () => { const a = ri(2, 12); return Mn(`${a * 2} sin 30° = ?`, a, [a * 2, a / 2 === Math.floor(a / 2) ? a / 2 : a + 2, 2 * a + 1], `${a * 2} × 1/2`); }],
        [S("جمع نسب", "Adding ratios"), () => { const a = ri(1, 9), b = ri(1, 9); return Mn(`${a * 2} cos 60° + ${b} tan 45° = ?`, a + b, [2 * a + b, a * b, a + b + 1], `${a} + ${b}`); }],
        [S("مربع النسبة", "Squared ratio"), () => { const a = ri(1, 20); return Mn(`${a * 4} sin² 60° = ?`, a * 3, [a * 4, a * 2, a], `${a * 4} × 3/4`); }],
        [S("tan² 60°", "tan² 60°"), () => { const a = ri(1, 12); return Mn(`${a} tan² 60° = ?`, 3 * a, [a, 9 * a, 3 + a], `${a} × 3`); }],
        [S("أوجد الزاوية", "Find the angle"), () => { const items = [["sin θ = 1/2", "30°"], ["cos θ = 1/2", "60°"], ["tan θ = 1", "45°"], ["tan θ = √3", "60°"], ["sin θ = √3/2", "60°"], ["cos θ = √3/2", "30°"], ["tan θ = 1/√3", "30°"], ["sin θ = 1/√2", "45°"]]; const [q, a] = pick(items), w = ri(1, 9); return Cu(S(`(${w}) إذا كان ${q} حيث θ حادة فإن θ =`, `(${w}) If ${q} and θ is acute, then θ =`), [a, ...["30°", "45°", "60°", "90°"].filter(x => x !== a)], ""); }],
        [S("2 sin 45° cos 45°", "2 sin 45° cos 45°"), () => { const a = ri(1, 12); return Mn(`${a * 2} sin 45° cos 45° = ?`, a, [a * 2, a / 2, a * 4], `${a * 2} × 1/2`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const items = [["sin 30° = cos 60°", true], ["tan 45° = 1", true], ["sin 60° = 1/2", false], ["cos 30° = sin 60°", true], ["tan 30° = √3", false], ["sin 45° = cos 45°", true], ["sin 30° + sin 60° = sin 90°", false], ["2 sin 30° = 1", true], ["cos 60° = 2 cos 30°", false], ["tan 60° = sin 60° ÷ cos 60°", true]]; const [s, t] = pick(items); return T(s, t, ""); }],
        [S("مثلث خاص", "Special triangle"), () => { const h = ri(2, 15) * 2; return Mn(S(`مثلث قائم فيه زاوية 30° ووتره ${h} سم. طول الضلع المقابل للزاوية 30° =`, `A right triangle has a 30° angle and hypotenuse ${h} cm. The side opposite 30° =`), h / 2, [h, h * 2, h / 2 + 1], `${h} × sin 30°`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1, 6), b = ri(1, 6); return Mn(`${a * 4} sin² 45° + ${b * 4} cos² 60° = ?`, a * 2 + b, [a * 4 + b, a + b, a * 2 + b * 2], `${a * 4} × 1/2 + ${b * 4} × 1/4`); }]
      ]
    };
  });

  // ===== 6) العلاقة بين المستقيمات المتوازية والمتعامدة =====
  both(6, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("العلاقة بين المستقيمات المتوازية والمتعامدة", "Parallel and perpendicular lines"),
      intro: S("الميل يحدد اتجاه المستقيم: المتوازيان لهما نفس الميل، والمتعامدان حاصل ضرب ميليهما = −1. ↗️", "The slope gives a line's direction: parallel lines have equal slopes; perpendicular slopes multiply to −1. ↗️"),
      sections: [{ icon: "↗️", h: S("القواعد", "Rules"), html: S("<ul><li>ميل المستقيم المار بالنقطتين (x₁, y₁) و (x₂, y₂): m = (y₂ − y₁) ÷ (x₂ − x₁).</li><li>المستقيمان متوازيان ⟺ m₁ = m₂.</li><li>المستقيمان متعامدان ⟺ m₁ × m₂ = −1.</li><li>المستقيم الأفقي ميله صفر، والرأسي ميله غير معرف.</li></ul>", "<ul><li>Slope through (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁) ÷ (x₂ − x₁).</li><li>Parallel ⟺ m₁ = m₂.</li><li>Perpendicular ⟺ m₁ × m₂ = −1.</li><li>A horizontal line has slope 0; a vertical line's slope is undefined.</li></ul>") }],
      terms: [{ t: S("الميل", "slope"), d: S("التغير الرأسي ÷ التغير الأفقي", "rise ÷ run") }],
      levels: [
        [S("الميل من نقطتين", "Slope from two points"), () => { const x1 = ri(-6, 6), y1 = ri(-6, 6), dx = nz(-5, 5), dy = ri(-9, 9); return Cu(S(`ميل المستقيم المار بالنقطتين (${neg(x1)}, ${neg(y1)}) و (${neg(x1 + dx)}, ${neg(y1 + dy)}) =`, `The slope through (${neg(x1)}, ${neg(y1)}) and (${neg(x1 + dx)}, ${neg(y1 + dy)}) =`), [fr(dy, dx), fr(dx, dy || 1), fr(-dy, dx), fr(dy + 1, dx)], `(${neg(y1 + dy)} − ${neg(y1)}) ÷ (${neg(x1 + dx)} − ${neg(x1)})`); }],
        [S("ميل مستقيم موازٍ", "Parallel slope"), () => { const n = nz(-9, 9), d = ri(1, 5); return Cu(S(`مستقيم ميله ${fr(n, d)}. ميل أي مستقيم يوازيه =`, `A line has slope ${fr(n, d)}. The slope of any parallel line =`), [fr(n, d), fr(-n, d), fr(d, n), fr(-d, n)], S("المتوازيان لهما نفس الميل", "parallel lines have equal slopes")); }],
        [S("ميل مستقيم عمودي", "Perpendicular slope"), () => { const n = nz(-9, 9), d = ri(1, 5); return Cu(S(`مستقيم ميله ${fr(n, d)}. ميل المستقيم العمودي عليه =`, `A line has slope ${fr(n, d)}. The slope of a perpendicular line =`), [fr(-d, n), fr(d, n), fr(n, d), fr(-n, d)], "m₁ × m₂ = −1"); }],
        [S("متوازيان أم متعامدان؟", "Parallel or perpendicular?"), () => { const n = nz(-6, 6), d = ri(1, 4), t = pick([0, 1, 2]); const m2 = t === 0 ? fr(n, d) : t === 1 ? fr(-d, n) : fr(n + 1, d); return C(S(`مستقيمان ميلاهما ${fr(n, d)} و ${m2}. المستقيمان:`, `Two lines have slopes ${fr(n, d)} and ${m2}. They are:`), t === 0 ? [S("متوازيان", "parallel"), S("متعامدان", "perpendicular"), S("غير ذلك", "neither"), S("منطبقان دائمًا", "always the same line")] : t === 1 ? [S("متعامدان", "perpendicular"), S("متوازيان", "parallel"), S("غير ذلك", "neither"), S("منطبقان دائمًا", "always the same line")] : [S("غير ذلك", "neither"), S("متوازيان", "parallel"), S("متعامدان", "perpendicular"), S("منطبقان دائمًا", "always the same line")], ""); }],
        [S("ميل مستقيم أفقي", "Horizontal line"), () => { const y = nz(-9, 9), x1 = ri(-9, 0), x2 = ri(1, 9); return Mn(S(`ميل المستقيم المار بالنقطتين (${neg(x1)}, ${neg(y)}) و (${x2}, ${neg(y)}) =`, `The slope through (${neg(x1)}, ${neg(y)}) and (${x2}, ${neg(y)}) =`), 0, [y, 1, x2 - x1], S("مستقيم أفقي", "horizontal line")); }],
        [S("أوجد k للتوازي", "Find k (parallel)"), () => { const m = nz(-6, 6); return Mn(S(`إذا كان المستقيم الذي ميله k يوازي مستقيمًا ميله ${neg(m)} فإن k =`, `If a line with slope k is parallel to a line with slope ${neg(m)}, then k =`), m, [-m, m + 1, 0], ""); }],
        [S("أوجد k للتعامد", "Find k (perpendicular)"), () => { const d = nz(-6, 6); if (Math.abs(d) === 1) return null; return Cu(S(`إذا كان المستقيم الذي ميله k عموديًا على مستقيم ميله ${neg(d)} فإن k =`, `If a line with slope k is perpendicular to a line with slope ${neg(d)}, then k =`), [fr(-1, d), fr(1, d), neg(d), neg(-d)], "m₁ × m₂ = −1"); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = nz(-6, 6), d = ri(1, 4), ok = rnd() < 0.5; return T(S(`المستقيمان اللذان ميلاهما ${fr(n, d)} و ${ok ? fr(-d, n) : fr(d, n)} متعامدان`, `Lines with slopes ${fr(n, d)} and ${ok ? fr(-d, n) : fr(d, n)} are perpendicular`), ok, "m₁ × m₂ = −1"); }],
        [S("ميل من معادلة", "Slope from an equation"), () => { const m = nz(-9, 9), c = ri(-9, 9); return Mn(S(`ميل المستقيم y = ${neg(m)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} هو:`, `The slope of y = ${neg(m)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} is:`), m, [c, -m, m + c], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const x1 = ri(-5, 5), y1 = ri(-5, 5), dx = nz(-4, 4), dy = nz(-6, 6); return Cu(S(`ميل المستقيم العمودي على المستقيم المار بالنقطتين (${neg(x1)}, ${neg(y1)}) و (${neg(x1 + dx)}, ${neg(y1 + dy)}) =`, `The slope perpendicular to the line through (${neg(x1)}, ${neg(y1)}) and (${neg(x1 + dx)}, ${neg(y1 + dy)}) =`), [fr(-dx, dy), fr(dy, dx), fr(dx, dy), fr(-dy, dx)], S(`الميل الأصلي ${fr(dy, dx)}`, `original slope ${fr(dy, dx)}`)); }]
      ]
    };
  });

  // ===== 7) معادلة الخط المستقيم =====
  both(7, en => {
    const S = (a, e) => en ? e : a;
    const line = (m, c) => `y = ${m === 1 ? "" : m === -1 ? "−" : neg(m)}x${c ? ` ${c < 0 ? "−" : "+"} ${Math.abs(c)}` : ""}`;
    return {
      title: S("معادلة الخط المستقيم", "Equation of a straight line"),
      intro: S("معادلة المستقيم بمعلومية ميله m وطول الجزء المقطوع من محور الصادات c هي y = mx + c. ✏️", "The equation of a line with slope m and y-intercept c is y = mx + c. ✏️"),
      sections: [{ icon: "✏️", h: S("القواعد", "Rules"), html: S("<ul><li>y = mx + c حيث m الميل و c الجزء المقطوع من محور الصادات.</li><li>لإيجاد c من نقطة (x₁, y₁): c = y₁ − m x₁.</li><li>المستقيم المار بنقطة الأصل: y = mx.</li><li>المستقيم الأفقي: y = c، والرأسي: x = a.</li></ul>", "<ul><li>y = mx + c where m is the slope and c the y-intercept.</li><li>From a point (x₁, y₁): c = y₁ − m x₁.</li><li>Through the origin: y = mx.</li><li>Horizontal: y = c; vertical: x = a.</li></ul>") }],
      terms: [{ t: S("الجزء المقطوع من محور الصادات", "y-intercept"), d: "c" }],
      levels: [
        [S("كتابة المعادلة", "Write the equation"), () => { const m = nz(-6, 6), c = nz(-9, 9); return Cu(S(`معادلة المستقيم الذي ميله ${neg(m)} ويقطع من محور الصادات ${neg(c)} هي:`, `The line with slope ${neg(m)} and y-intercept ${neg(c)} is:`), [line(m, c), line(c, m), line(m, -c), line(-m, c)], ""); }],
        [S("الجزء المقطوع", "y-intercept"), () => { const m = nz(-6, 6), c = nz(-12, 12); return Mn(S(`المستقيم ${line(m, c)} يقطع من محور الصادات جزءًا طوله:`, `The line ${line(m, c)} has y-intercept:`), c, [m, -c, m + c], ""); }],
        [S("هل تقع النقطة على المستقيم؟", "Point on the line?"), () => { const m = nz(-5, 5), c = ri(-9, 9), x = ri(-5, 5), ok = rnd() < 0.5; const y = m * x + c + (ok ? 0 : nz(-3, 3)); return T(S(`النقطة (${neg(x)}, ${neg(y)}) تقع على المستقيم ${line(m, c)}`, `The point (${neg(x)}, ${neg(y)}) lies on ${line(m, c)}`), ok, `y = ${neg(m * x + c)}`); }],
        [S("المعادلة من نقطة وميل", "From a point and slope"), () => { const m = nz(-5, 5), x = nz(-5, 5), c = ri(-9, 9); const y = m * x + c; return Cu(S(`معادلة المستقيم الذي ميله ${neg(m)} ويمر بالنقطة (${neg(x)}, ${neg(y)}) هي:`, `The line with slope ${neg(m)} through (${neg(x)}, ${neg(y)}) is:`), [line(m, c), line(m, y), line(m, -c), line(-m, c), line(m, c + 1)], `c = ${neg(y)} − ${neg(m)} × ${neg(x)} = ${neg(c)}`); }],
        [S("المار بنقطة الأصل", "Through the origin"), () => { const x = nz(-6, 6), m = nz(-6, 6); return Cu(S(`معادلة المستقيم المار بنقطة الأصل والنقطة (${neg(x)}, ${neg(m * x)}) هي:`, `The line through the origin and (${neg(x)}, ${neg(m * x)}) is:`), [line(m, 0), line(-m, 0), line(m, m * x), line(x, 0)], `m = ${neg(m * x)} ÷ ${neg(x)}`); }],
        [S("نقطة التقاطع مع محور السينات", "x-intercept"), () => { const m = nz(-5, 5), r = nz(-6, 6); const c = -m * r; return Mn(S(`المستقيم ${line(m, c)} يقطع محور السينات عند x =`, `The line ${line(m, c)} cuts the x-axis at x =`), r, [-r, c, m], "y = 0"); }],
        [S("المعادلة من نقطتين", "From two points"), () => { const m = nz(-4, 4), c = ri(-8, 8), x1 = ri(-4, 0), x2 = ri(1, 5); return Cu(S(`معادلة المستقيم المار بالنقطتين (${neg(x1)}, ${neg(m * x1 + c)}) و (${x2}, ${neg(m * x2 + c)}) هي:`, `The line through (${neg(x1)}, ${neg(m * x1 + c)}) and (${x2}, ${neg(m * x2 + c)}) is:`), [line(m, c), line(-m, c), line(m, -c), line(c || 1, m), line(m, c + 2)], S(`الميل ${neg(m)}`, `slope ${neg(m)}`)); }],
        [S("مستقيم موازٍ", "Parallel line"), () => { const m = nz(-6, 6), c1 = ri(-9, 9), c2 = nz(-9, 9); if (c1 === c2) return null; return Cu(S(`معادلة المستقيم الموازي لـ ${line(m, c1)} والذي يقطع من محور الصادات ${neg(c2)} هي:`, `The line parallel to ${line(m, c1)} with y-intercept ${neg(c2)} is:`), [line(m, c2), line(-m, c2), line(m, c1), line(c2, m)], ""); }],
        [S("مستقيم أفقي ورأسي", "Horizontal and vertical"), () => { const a = nz(-9, 9), b = nz(-9, 9); if (a === b) return null; const h = rnd() < 0.5; return Cu(S(`معادلة المستقيم ${h ? "الأفقي" : "الرأسي"} المار بالنقطة (${neg(a)}, ${neg(b)}) هي:`, `The ${h ? "horizontal" : "vertical"} line through (${neg(a)}, ${neg(b)}) is:`), h ? [`y = ${neg(b)}`, `x = ${neg(a)}`, `y = ${neg(a)}`, `x = ${neg(b)}`] : [`x = ${neg(a)}`, `y = ${neg(b)}`, `x = ${neg(b)}`, `y = ${neg(a)}`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = nz(-4, 4), x = nz(-4, 4), y = ri(-8, 8); if (Math.abs(n) === 1) return null; const cnum = y * n + x; if (cnum % n !== 0) return null; const c = cnum / n; return Cu(S(`معادلة المستقيم العمودي على y = ${neg(n)}x + 1 والمار بالنقطة (${neg(x)}, ${neg(y)}) هي:`, `The line perpendicular to y = ${neg(n)}x + 1 through (${neg(x)}, ${neg(y)}) is:`), [`y = ${fr(-1, n)}x${c ? ` ${c < 0 ? "−" : "+"} ${Math.abs(c)}` : ""}`, `y = ${neg(n)}x${c ? ` ${c < 0 ? "−" : "+"} ${Math.abs(c)}` : ""}`, `y = ${fr(1, n)}x${c ? ` ${c < 0 ? "−" : "+"} ${Math.abs(c)}` : ""}`, `y = ${fr(-1, n)}x ${y < 0 ? "−" : "+"} ${Math.abs(y) || 1}`], S(`الميل ${fr(-1, n)}`, `slope ${fr(-1, n)}`)); }]
      ]
    };
  });
})();
