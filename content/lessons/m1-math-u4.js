/* m1 (prep 1) math + math_en - unit 4 (built by tools/asm7.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m1-math-4-${n}`, false, fn(false)); make(`m1-me-4-${n}`, true, fn(true)); };

  const r2 = x => Math.round(x * 100) / 100;
  const CATS = en => en ? [["Football", "Basketball", "Tennis", "Swimming"], ["Maths", "Science", "Arabic", "English"], ["Red", "Blue", "Green", "Yellow"], ["Bus", "Car", "Walking", "Bike"]] : [["كرة القدم", "كرة السلة", "التنس", "السباحة"], ["الرياضيات", "العلوم", "العربي", "الإنجليزي"], ["الأحمر", "الأزرق", "الأخضر", "الأصفر"], ["الحافلة", "السيارة", "المشي", "الدراجة"]];
  const tbl = (names, vals) => `<table style="margin:6px auto;direction:ltr"><tr>${names.map(n => `<th>${n}</th>`).join("")}</tr><tr>${vals.map(v => `<td>${v}</td>`).join("")}</tr></table>`;
  const data = (k, lo, hi) => Array.from({ length: k }, () => ri(lo, hi));

  // ===== 1) جمع البيانات وتمثيلها =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("جمع البيانات وتمثيلها", "Collecting and representing data"),
      intro: S("نجمع البيانات بالاستبيان أو الملاحظة، وننظمها في جداول، ونمثلها بالأعمدة أو الخطوط أو القطاعات. 📊", "We collect data with surveys or observation, organise it in tables and show it with bar, line or pie charts. 📊"),
      sections: [{ icon: "📊", h: S("أنواع البيانات والتمثيل", "Data and graphs"), html: S("<ul><li><b>بيانات وصفية</b>: مثل اللون المفضل. <b>بيانات كمية</b>: مثل الطول والدرجات.</li><li><b>الأعمدة البيانية</b>: لمقارنة فئات.</li><li><b>الخط البياني</b>: لتغير قيمة مع الزمن.</li><li><b>القطاعات الدائرية</b>: لأجزاء من كل.</li></ul>", "<ul><li><b>Categorical data</b>: e.g. favourite colour. <b>Numerical data</b>: e.g. height or marks.</li><li><b>Bar chart</b>: to compare categories.</li><li><b>Line graph</b>: to show change over time.</li><li><b>Pie chart</b>: to show parts of a whole.</li></ul>") }],
      terms: [{ t: S("الاستبيان", "survey"), d: S("أسئلة نجمع بها البيانات", "questions used to collect data") }],
      levels: [
        [S("قراءة الجدول", "Read the table"), () => { const c = pick(CATS(en)), v = data(4, 3, 30), i = ri(0, 3); return M(tbl(c, v) + S(`كم عدد ${c[i]}؟`, `How many chose ${c[i]}?`), v[i], [v[(i + 1) % 4], v[i] + 1, v[i] + 10], ""); }],
        [S("المجموع", "Total"), () => { const c = pick(CATS(en)), v = data(4, 3, 30); const s = v.reduce((a, b) => a + b, 0); return M(tbl(c, v) + S("عدد المشاركين في الاستبيان =", "How many people took part?"), s, [s - v[0], s + 5, Math.max(...v)], ""); }],
        [S("الأكثر", "Most popular"), () => { const c = pick(CATS(en)); let v; do { v = data(4, 3, 30); } while (new Set(v).size < 4); const i = v.indexOf(Math.max(...v)); return C(tbl(c, v) + S("الأكثر اختيارًا:", "The most popular is:"), [c[i], ...c.filter((_, j) => j !== i)], ""); }],
        [S("الفرق", "Difference"), () => { const c = pick(CATS(en)), v = data(4, 3, 30); return M(tbl(c, v) + S(`الفرق بين ${c[0]} و ${c[1]} =`, `The difference between ${c[0]} and ${c[1]} =`), Math.abs(v[0] - v[1]), [v[0] + v[1], Math.abs(v[0] - v[1]) + 1, Math.max(v[0], v[1])], ""); }],
        [S("نوع البيانات", "Type of data"), () => { const Q = en ? [["favourite colour", 0], ["height in cm", 1], ["test marks", 1], ["favourite food", 0], ["number of brothers", 1], ["type of pet", 0], ["shoe size", 1], ["favourite sport", 0], ["mass in kg", 1], ["eye colour", 0], ["age in years", 1], ["country of birth", 0]] : [["اللون المفضل", 0], ["الطول بالسنتيمتر", 1], ["درجات الامتحان", 1], ["الأكلة المفضلة", 0], ["عدد الإخوة", 1], ["نوع الحيوان الأليف", 0], ["مقاس الحذاء", 1], ["الرياضة المفضلة", 0], ["الكتلة بالكيلوجرام", 1], ["لون العينين", 0], ["العمر بالسنوات", 1], ["بلد الميلاد", 0]]; const q = pick(Q); return C(S(`البيانات عن «${q[0]}» بيانات:`, `Data about "${q[0]}" is:`), q[1] ? [S("كمية", "numerical"), S("وصفية", "categorical"), S("لا تُجمع", "impossible to collect"), S("خيالية", "imaginary")] : [S("وصفية", "categorical"), S("كمية", "numerical"), S("لا تُجمع", "impossible to collect"), S("خيالية", "imaginary")], ""); }],
        [S("التمثيل المناسب", "Best graph"), () => { const Q = en ? [["temperature each day for a week", "line graph"], ["favourite fruits of a class", "bar chart"], ["how a family spends its money (parts of the whole)", "pie chart"], ["a baby's weight every month", "line graph"], ["number of pupils in each class", "bar chart"], ["the share of each subject in the timetable", "pie chart"], ["the height of a plant every week", "line graph"], ["the number of medals each country won", "bar chart"], ["the parts of a day spent sleeping, at school and playing", "pie chart"], ["the price of bread over ten years", "line graph"], ["the favourite pets of a class", "bar chart"], ["the percentage of land used for farms, towns and desert", "pie chart"]] : [["درجة الحرارة كل يوم لمدة أسبوع", "الخط البياني"], ["الفاكهة المفضلة لتلاميذ الفصل", "الأعمدة البيانية"], ["توزيع دخل الأسرة على البنود (أجزاء من كل)", "القطاعات الدائرية"], ["وزن طفل كل شهر", "الخط البياني"], ["عدد التلاميذ في كل فصل", "الأعمدة البيانية"], ["نصيب كل مادة من الجدول الدراسي", "القطاعات الدائرية"], ["طول نبات كل أسبوع", "الخط البياني"], ["عدد الميداليات لكل دولة", "الأعمدة البيانية"], ["أجزاء اليوم بين النوم والمدرسة واللعب", "القطاعات الدائرية"], ["سعر الخبز خلال عشر سنوات", "الخط البياني"], ["الحيوانات الأليفة المفضلة لتلاميذ الفصل", "الأعمدة البيانية"], ["نسب استخدام الأرض للزراعة والمدن والصحراء", "القطاعات الدائرية"]]; const q = pick(Q), all = en ? ["line graph", "bar chart", "pie chart", "map"] : ["الخط البياني", "الأعمدة البيانية", "القطاعات الدائرية", "الخريطة"]; return C(S(`أنسب تمثيل لـ «${q[0]}»:`, `The best graph for "${q[0]}":`), [q[1], ...all.filter(x => x !== q[1])], ""); }],
        [S("النسبة المئوية", "Percentage"), () => { const c = pick(CATS(en)); const t = pick([20, 25, 40, 50]), v = [ri(1, t / 2), 0, 0, 0]; v[1] = ri(1, t - v[0] - 2); v[2] = ri(1, t - v[0] - v[1] - 1); v[3] = t - v[0] - v[1] - v[2]; return M(tbl(c, v) + S(`النسبة المئوية لمن اختاروا ${c[0]} =`, `The percentage who chose ${c[0]} =`), v[0] * 100 / t, [v[0], v[0] * 100 / t + 5, 100 - v[0] * 100 / t], `${v[0]} ÷ ${t} × 100`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const c = pick(CATS(en)), v = data(4, 3, 30), i = ri(0, 3), ok = rnd() < 0.5; return T(tbl(c, v) + S(`عدد من اختاروا ${c[i]} = ${ok ? v[i] : v[i] + 2}`, `${ok ? v[i] : v[i] + 2} people chose ${c[i]}`), ok, ""); }],
        [S("طريقة الجمع", "How to collect"), () => { const Q = en ? [["the favourite sport of pupils", "a survey"], ["how many cars pass the school in an hour", "observation and counting"], ["the temperature at noon each day", "measuring"], ["the height of each pupil", "measuring"]] : [["الرياضة المفضلة للتلاميذ", "استبيان"], ["عدد السيارات التي تمر أمام المدرسة في ساعة", "الملاحظة والعد"], ["درجة الحرارة ظهر كل يوم", "القياس"], ["طول كل تلميذ", "القياس"]]; const q = pick(Q), all = en ? ["a survey", "observation and counting", "measuring", "guessing"] : ["استبيان", "الملاحظة والعد", "القياس", "التخمين"]; return C(S(`أنسب طريقة لجمع بيانات عن «${q[0]}»: (${ri(1, 99)})`, `The best way to collect data about "${q[0]}": (${ri(1, 99)})`), [q[1], ...all.filter(x => x !== q[1])], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const c = pick(CATS(en)), v = data(4, 5, 30); const i = v.indexOf(Math.max(...v)), j = v.indexOf(Math.min(...v)); return M(tbl(c, v) + S("الفرق بين الأكثر والأقل =", "The difference between the most and the least ="), v[i] - v[j], [v[i] + v[j], v[i], v[i] - v[j] + 2], ""); }]
      ]
    };
  });

  // ===== 2) الوسط الحسابي =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الوسط الحسابي", "The mean"),
      intro: S("الوسط الحسابي = مجموع القيم ÷ عددها. هو القيمة التي لو أخذتها كل البيانات لكان مجموعها كما هو. ⚖️", "Mean = total ÷ number of values. It is the value each item would have if the total were shared equally. ⚖️"),
      sections: [{ icon: "⚖️", h: S("مثال", "Example"), html: S("<p>القيم: 3 ، 7 ، 4 ، 6 ، 5 ← المجموع 25 ← العدد 5 ← الوسط = 25 ÷ 5 = 5.</p><p><b>المدى</b> = أكبر قيمة − أصغر قيمة.</p>", "<p>Values: 3, 7, 4, 6, 5 → total 25 → count 5 → mean = 25 ÷ 5 = 5.</p><p><b>Range</b> = biggest − smallest.</p>") }],
      terms: [{ t: S("الوسط الحسابي", "mean"), d: S("المجموع ÷ العدد", "total ÷ count") }, { t: S("المدى", "range"), d: S("الأكبر − الأصغر", "largest − smallest") }],
      levels: [
        [S("الوسط", "Mean"), () => { const n = ri(3, 6), m = ri(4, 20); const v = Array.from({ length: n - 1 }, () => ri(m - 4, m + 4)); v.push(m * n - v.reduce((a, b) => a + b, 0)); if (v[n - 1] < 0) return null; return M(S(`الوسط الحسابي للقيم ${v.join(" ، ")} =`, `The mean of ${v.join(", ")} =`), m, [m + 1, m * n, Math.max(...v)], `${m * n} ÷ ${n}`); }],
        [S("من المجموع", "From the total"), () => { const n = ri(4, 30), m = ri(5, 50); return M(S(`مجموع ${n} قيم = ${n * m}. الوسط الحسابي =`, `${n} values add up to ${n * m}. The mean =`), m, [n * m - n, m + n, m * 2], ""); }],
        [S("المجموع من الوسط", "Total from mean"), () => { const n = ri(3, 12), m = ri(5, 40); return M(S(`الوسط الحسابي لـ ${n} قيم = ${m}. مجموعها =`, `The mean of ${n} values is ${m}. Their total =`), n * m, [n + m, m, n * m + n], `${m} × ${n}`); }],
        [S("المدى", "Range"), () => { const v = shuf(Array.from({ length: 5 }, () => ri(1, 50))); return M(S(`مدى القيم ${v.join(" ، ")} =`, `The range of ${v.join(", ")} =`), Math.max(...v) - Math.min(...v), [Math.max(...v), Math.max(...v) + Math.min(...v), Math.max(...v) - Math.min(...v) + 1], ""); }],
        [S("القيمة الناقصة", "Missing value"), () => { const m = ri(5, 20), a = ri(m - 4, m + 4), b = ri(m - 4, m + 4); const c = 3 * m - a - b; if (c < 0) return null; return M(S(`الوسط الحسابي للقيم ${a} ، ${b} ، x هو ${m}. قيمة x =`, `The mean of ${a}, ${b} and x is ${m}. x =`), c, [m, c + 1, 3 * m], `x = ${3 * m} − ${a + b}`); }],
        [S("درجات", "Marks"), () => { const v = Array.from({ length: 4 }, () => ri(10, 20)); const s = v.reduce((a, b) => a + b, 0); if (s % 4) return null; return M(S(`درجات تلميذ: ${v.join(" ، ")}. متوسط درجاته =`, `A pupil's marks: ${v.join(", ")}. The mean mark =`), s / 4, [s, s / 4 + 1, Math.max(...v)], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(3, 6), m = ri(4, 20), ok = rnd() < 0.5; return T(S(`إذا كان مجموع ${n} قيم ${n * m} فإن وسطها ${ok ? m : m + 1}`, `If ${n} values add up to ${n * m}, their mean is ${ok ? m : m + 1}`), ok, ""); }],
        [S("إضافة قيمة", "Adding a value"), () => { const n = ri(3, 6), m = ri(5, 15), x = m + n + 1; return M(S(`وسط ${n} قيم = ${m}. أضفنا قيمة ${x}. الوسط الجديد =`, `The mean of ${n} values is ${m}. We add ${x}. The new mean =`), (n * m + x) / (n + 1), [m, (m + x) / 2, m + 2], `(${n * m} + ${x}) ÷ ${n + 1}`); }],
        [S("إضافة عدد ثابت", "Add a constant"), () => { const m = ri(5, 40), k = ri(1, 9); return M(S(`وسط مجموعة قيم = ${m}. إذا أضفنا ${k} لكل قيمة يصبح الوسط =`, `The mean of some values is ${m}. If we add ${k} to every value, the new mean =`), m + k, [m, m * k, m + 2 * k], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(10, 20), b = ri(20, 30), na = ri(2, 5), nb = ri(2, 5); const s = a * na + b * nb; if (s % (na + nb)) return null; return M(S(`${na} تلاميذ متوسط درجاتهم ${a} و ${nb} تلاميذ متوسطهم ${b}. متوسط الجميع =`, `${na} pupils average ${a} and ${nb} pupils average ${b}. The overall mean =`), s / (na + nb), [(a + b) / 2 === s / (na + nb) ? s / (na + nb) + 1 : (a + b) / 2, a + b, s], `${s} ÷ ${na + nb}`); }]
      ]
    };
  });

  // ===== 3) القطاعات الدائرية =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("القطاعات الدائرية", "Pie charts"),
      intro: S("في القطاعات الدائرية تمثل الدائرة كلها 100% أو 360°، وكل قطاع جزء من الكل. 🥧", "In a pie chart the whole circle is 100% or 360°, and each sector is a part of the whole. 🥧"),
      sections: [{ icon: "🥧", h: S("الحساب", "Calculations"), html: S("<p>زاوية القطاع = (قيمة الجزء ÷ المجموع) × 360°</p><p>النسبة المئوية للقطاع = (زاوية القطاع ÷ 360°) × 100%</p><p>مثال: 25% ← 90°، 50% ← 180°.</p>", "<p>Sector angle = (part ÷ total) × 360°</p><p>Sector % = (angle ÷ 360°) × 100%</p><p>Example: 25% → 90°, 50% → 180°.</p>") }],
      terms: [{ t: S("القطاع الدائري", "sector"), d: S("جزء من الدائرة", "a slice of the circle") }],
      levels: [
        [S("النسبة إلى زاوية", "Percent to angle"), () => { const p = pick([10, 20, 25, 30, 40, 50, 60, 75, 5, 15]); return M(S(`قطاع يمثل ${p}%. زاويته =`, `A sector shows ${p}%. Its angle =`), p * 3.6, [p, 360 - p * 3.6, p * 2], `${p}% × 360`); }],
        [S("الزاوية إلى نسبة", "Angle to percent"), () => { const a = pick([36, 72, 90, 108, 144, 180, 18, 54, 126, 162]); return M(S(`قطاع زاويته ${a}°. نسبته المئوية =`, `A sector has angle ${a}°. Its percentage =`), a / 3.6, [a, a / 2, 100 - a / 3.6], `${a} ÷ 360 × 100`); }],
        [S("القيمة من النسبة", "Value from percent"), () => { const t = pick([200, 400, 500, 800, 1000, 1200]), p = pick([10, 20, 25, 50]); return M(S(`استبيان شمل ${t} شخص. قطاع يمثل ${p}%. عدد أفراده =`, `A survey of ${t} people. A sector shows ${p}%. How many people?`), t * p / 100, [p, t / p, t * p / 10], ""); }],
        [S("الزاوية من القيم", "Angle from values"), () => { const t = pick([30, 36, 40, 60, 72, 90, 120]); const v = pick([5, 10, 15, 20, 30].filter(x => x < t && (x * 360) % t === 0)); if (!v) return null; return M(S(`من بين ${t} تلميذًا اختار ${v} اللون الأحمر. زاوية القطاع =`, `Of ${t} pupils, ${v} chose red. The sector angle =`), v * 360 / t, [v, v * 3.6, 360 - v * 360 / t], `${v} ÷ ${t} × 360`); }],
        [S("القطاع الناقص", "Missing sector"), () => { const a = ri(4, 12) * 10, b = ri(4, 10) * 10; if (a + b >= 330) return null; return M(S(`دائرة بها ثلاثة قطاعات: ${a}° و ${b}° و x°. x =`, `A pie chart has three sectors: ${a}°, ${b}° and x°. x =`), 360 - a - b, [180 - (a + b) % 180, a + b, 360 - a], ""); }],
        [S("النسبة الناقصة", "Missing percent"), () => { const a = ri(1, 6) * 10, b = ri(1, 4) * 10; return M(S(`قطاعات نسبها ${a}% و ${b}% و x%. x =`, `Sectors are ${a}%, ${b}% and x%. x =`), 100 - a - b, [a + b, 360 - a - b, 50], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), ok = rnd() < 0.5; return T(S(`القطاع الذي يمثل ${p}% زاويته ${ok ? p * 3.6 : p * 2}°`, `A ${p}% sector has an angle of ${ok ? p * 3.6 : p * 2}°`), ok, ""); }],
        [S("النصف والربع", "Half and quarter"), () => { const D = pick([[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 8], [1, 9], [1, 10], [1, 12], [2, 3], [3, 4], [3, 8], [2, 5], [5, 6]]); const a = 360 * D[0] / D[1]; return M(S(`زاوية قطاع يمثل ${D[0]}/${D[1]} الدائرة =`, `The angle of a sector showing ${D[0]}/${D[1]} of the circle =`), a, [a / 2, 360 - a, 100 * D[0] / D[1] === a ? a + 10 : Math.round(100 * D[0] / D[1])], `${D[0]}/${D[1]} × 360`); }],
        [S("الأكبر", "Largest sector"), () => { const v = shuf([30, 60, 90, 180]); const names = CATS(en)[ri(0, 3)]; const i = v.indexOf(180); return C(`<table style="margin:6px auto">${names.map((n, j) => `<tr><td>${n}</td><td>${v[j]}°</td></tr>`).join("")}</table>` + S("القطاع الذي يمثل نصف المجموع:", "The sector showing half of the total:"), [names[i], ...names.filter((_, j) => j !== i)], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const t = pick([300, 600, 900, 1200]), a = pick([60, 90, 120]); return M(S(`أسرة دخلها ${t} جنيه، قطاع الطعام زاويته ${a}°. ما تنفقه على الطعام =`, `A family earns ${t} pounds. The food sector is ${a}°. Money spent on food =`), t * a / 360, [a, t / a, t - t * a / 360], `${a} ÷ 360 × ${t}`); }]
      ]
    };
  });
})();
