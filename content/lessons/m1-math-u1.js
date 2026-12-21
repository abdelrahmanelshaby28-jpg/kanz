/* m1 (prep 1) math + math_en - unit 1 (built by tools/asm7.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m1-math-1-${n}`, false, fn(false)); make(`m1-me-1-${n}`, true, fn(true)); };

  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const neg = n => n < 0 ? "−" + (-n) : String(n);
  const fr = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? neg(a) : `${neg(a)}/${b}`; };
  const nz = (a, b) => { let x; do { x = ri(a, b); } while (x === 0); return x; };
  const NM = ["أحمد", "سارة", "عمر", "مريم", "يوسف", "هدى", "كريم", "ليلى"];

  // ===== 1) التناسب =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التناسب", "Proportion"),
      intro: S("التناسب هو تساوي نسبتين: 2 : 3 = 4 : 6. حاصل ضرب الطرفين = حاصل ضرب الوسطين. ⚖️", "A proportion is two equal ratios: 2 : 3 = 4 : 6. The product of the extremes = the product of the means. ⚖️"),
      sections: [{ icon: "⚖️", h: S("خاصية التناسب", "The property"), html: S("<p>إذا كان a/b = c/d فإن a × d = b × c.</p><p>مثال: 3/x = 6/8 ⟸ 6x = 24 ⟸ x = 4.</p><p>النسبة تُكتب في أبسط صورة: 12 : 18 = 2 : 3.</p>", "<p>If a/b = c/d then a × d = b × c.</p><p>Example: 3/x = 6/8 ⟹ 6x = 24 ⟹ x = 4.</p><p>Write a ratio in simplest form: 12 : 18 = 2 : 3.</p>") }],
      terms: [{ t: S("النسبة", "ratio"), d: S("مقارنة بين كميتين بالقسمة", "comparing two quantities by division") }, { t: S("التناسب", "proportion"), d: S("تساوي نسبتين", "two equal ratios") }],
      levels: [
        [S("أبسط صورة", "Simplest form"), () => { const k = ri(2, 9), a = ri(1, 9), b = ri(1, 9); if (gcd(a, b) !== 1 || a === b) return null; return C(`${a * k} : ${b * k} = ?`, [`${a} : ${b}`, `${b} : ${a}`, `${a * k} : ${b}`, `${a + 1} : ${b}`], ""); }],
        [S("الحد المجهول", "Missing term"), () => { const a = ri(1, 9), b = ri(2, 9), k = ri(2, 6); return M(`${a}/${b} = x/${b * k}`, a * k, [a + k, a * k + 1, b * k], `x = ${a} × ${k}`); }],
        [S("الحد المجهول 2", "Missing term 2"), () => { const a = ri(1, 9), b = ri(2, 9), k = ri(2, 6); return M(`${a}/x = ${a * k}/${b * k}`, b, [b * k, b + 1, a], ""); }],
        [S("هل تكوّن تناسبًا؟", "Is it a proportion?"), () => { const a = ri(1, 9), b = ri(2, 9), k = ri(2, 5), ok = rnd() < 0.5, d = ok ? b * k : b * k + 1; return T(S(`الأعداد ${a} ، ${b} ، ${a * k} ، ${d} متناسبة`, `${a}, ${b}, ${a * k}, ${d} are in proportion`), ok, `${a} × ${d} ${ok ? "=" : "≠"} ${b} × ${a * k}`); }],
        [S("الطرفان والوسطان", "Extremes and means"), () => { const a = ri(2, 9), b = ri(2, 9), c = a * ri(2, 4), d = c / a * b; return M(S(`في التناسب ${a} : ${b} = ${c} : ${d}، حاصل ضرب الطرفين =`, `In ${a} : ${b} = ${c} : ${d}, the product of the extremes =`), a * d, [a * c, b + c, a + d], `${a} × ${d}`); }],
        [S("الرابع المتناسب", "The fourth proportional"), () => { const a = ri(2, 6), b = ri(2, 9), k = ri(2, 5); return M(S(`الرابع المتناسب للأعداد ${a} ، ${b} ، ${a * k} هو:`, `The fourth proportional to ${a}, ${b}, ${a * k} is:`), b * k, [b + k, a * b, b * k + 1], `${a}/${b} = ${a * k}/x`); }],
        [S("النسبة بين كميتين", "Ratio of quantities"), () => { const g = ri(2, 8), a = ri(1, 5), b = ri(1, 5); if (gcd(a, b) !== 1 || a === b) return null; return C(S(`في فصل ${a * g} ولدًا و ${b * g} بنتًا. النسبة بين الأولاد والبنات:`, `A class has ${a * g} boys and ${b * g} girls. The ratio of boys to girls is:`), [`${a} : ${b}`, `${b} : ${a}`, `${a * g} : ${b}`, `${a} : ${a + b}`], ""); }],
        [S("نسبة جزء إلى الكل", "Part to whole"), () => { const a = ri(1, 6), b = ri(1, 6), g = ri(2, 5); if (gcd(a, b) !== 1) return null; return C(S(`${a * g} تفاحات و ${b * g} برتقالات. نسبة التفاح إلى كل الفاكهة:`, `${a * g} apples and ${b * g} oranges. The ratio of apples to all the fruit is:`), [`${a} : ${a + b}`, `${a} : ${b}`, `${b} : ${a + b}`, `${a + b} : ${a}`], ""); }],
        [S("وحدات مختلفة", "Different units"), () => { const m = ri(1, 9), c = ri(10, 90); if (gcd(m * 100, c) === c && false) return null; return C(S(`النسبة بين ${m} م و ${c} سم في أبسط صورة:`, `The ratio of ${m} m to ${c} cm in simplest form:`), [fr(m * 100, c).includes("/") ? fr(m * 100, c).replace("/", " : ") : `${fr(m * 100, c)} : 1`, `${m} : ${c}`, fr(c, m * 100).includes("/") ? fr(c, m * 100).replace("/", " : ") : `${fr(c, m * 100)} : 1`, `${m * 10} : ${c}`].filter((x, i, A) => A.indexOf(x) === i).concat([`${m} : ${c * 10}`]).slice(0, 4), S("نحوّل إلى نفس الوحدة أولًا", "Change to the same unit first")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 5), b = ri(2, 5); if (a === b) return null; const x = ri(2, 6) * (a + b); return M(S(`عددان النسبة بينهما ${a} : ${b} ومجموعهما ${x}. العدد الأكبر =`, `Two numbers are in the ratio ${a} : ${b} and their sum is ${x}. The bigger number =`), Math.max(a, b) * x / (a + b), [Math.min(a, b) * x / (a + b), x / 2, Math.max(a, b) * x / (a + b) + 1], `${x} ÷ ${a + b} = ${x / (a + b)}`); }]
      ]
    };
  });

  // ===== 2) تطبيقات النسبة والتناسب =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تطبيقات النسبة والتناسب", "Applications of ratio and proportion"),
      intro: S("نستخدم النسبة في مقياس الرسم والتقسيم التناسبي والنسبة المئوية. 🗺️💯", "We use ratio for map scales, sharing in a ratio and percentages. 🗺️💯"),
      sections: [{ icon: "🗺️", h: S("التطبيقات", "Applications"), html: S("<ul><li><b>مقياس الرسم</b> = الطول في الرسم ÷ الطول الحقيقي (بنفس الوحدة). مقياس 1 : 100000 يعني 1 سم = 1 كم.</li><li><b>التقسيم التناسبي</b>: نقسم 120 بنسبة 1 : 3 ← 30 و 90.</li><li><b>النسبة المئوية</b>: 20% من 500 = 0.2 × 500 = 100.</li></ul>", "<ul><li><b>Scale</b> = drawing length ÷ real length (same units). 1 : 100000 means 1 cm = 1 km.</li><li><b>Sharing in a ratio</b>: 120 in the ratio 1 : 3 → 30 and 90.</li><li><b>Percentage</b>: 20% of 500 = 0.2 × 500 = 100.</li></ul>") }],
      terms: [{ t: S("مقياس الرسم", "scale"), d: S("الطول في الرسم : الطول الحقيقي", "drawing length : real length") }, { t: "%", d: S("من مئة", "out of a hundred") }],
      levels: [
        [S("النسبة المئوية من عدد", "Percent of a number"), () => { const p = pick([10, 20, 25, 30, 40, 50, 60, 75]), n = ri(2, 20) * 20; return M(`${p}% × ${n} = ?`, p * n / 100, [p * n / 10, n - p, p + n], `${p}/100 × ${n}`); }],
        [S("كم في المئة؟", "What percent?"), () => { const n = pick([20, 25, 40, 50, 80, 200]), p = pick([10, 20, 25, 50]); const a = n * p / 100; if (!Number.isInteger(a)) return null; return M(S(`${a} من ${n} تمثل كم في المئة؟`, `${a} out of ${n} is what percent?`), p, [p * 2, 100 - p, a], ""); }],
        [S("التقسيم التناسبي", "Share in a ratio"), () => { const a = ri(1, 5), b = ri(1, 5); if (a === b) return null; const k = ri(2, 15), t = (a + b) * k; return C(S(`قُسّم ${t} جنيهًا بين ${pick(NM)} و ${pick(NM)} بنسبة ${a} : ${b}. نصيبهما:`, `${t} pounds is shared in the ratio ${a} : ${b}. The shares are:`), [`${a * k} ${S("و", "and")} ${b * k}`, `${b * k} ${S("و", "and")} ${a * k}`, `${t / 2} ${S("و", "and")} ${t / 2}`, `${a * k + 1} ${S("و", "and")} ${b * k - 1}`].filter((x, i, A) => A.indexOf(x) === i).concat([`${a} ${S("و", "and")} ${b}`]).slice(0, 4), `${t} ÷ ${a + b} = ${k}`); }],
        [S("المسافة الحقيقية", "Real distance"), () => { const d = ri(2, 12), s = pick([100000, 200000, 500000, 1000000]); return M(S(`مقياس رسم خريطة 1 : ${f(s)}. المسافة على الخريطة ${d} سم. المسافة الحقيقية بالكيلومتر =`, `A map scale is 1 : ${f(s)}. The map distance is ${d} cm. The real distance in km =`), d * s / 100000, [d * s / 1000000 || d + 1, d * s / 10000, d], `${d} × ${f(s)} ${S("سم", "cm")}`); }],
        [S("المسافة على الرسم", "Map distance"), () => { const s = pick([100000, 200000, 500000]), km = s / 100000 * ri(2, 9); return M(S(`مقياس الرسم 1 : ${f(s)}. المسافة الحقيقية ${km} كم. المسافة على الخريطة بالسنتيمتر =`, `Scale 1 : ${f(s)}. The real distance is ${km} km. The map distance in cm =`), km * 100000 / s, [km, km * 100000 / s * 10, km * 100000 / s + 1], ""); }],
        [S("إيجاد مقياس الرسم", "Find the scale"), () => { const d = ri(2, 9), k = pick([100, 1000, 10000]); return C(S(`طول ${d} م رُسم بطول ${d * 100 / k} سم. مقياس الرسم:`, `A ${d} m length is drawn as ${d * 100 / k} cm. The scale is:`).replace("0.", "0."), [`1 : ${k}`, `${k} : 1`, `1 : ${k * 10}`, `1 : ${k / 10}`], ""); }],
        [S("الخصم", "Discount"), () => { const p = pick([10, 20, 25, 50]), price = ri(2, 20) * 100; return M(S(`سعر سلعة ${price} جنيه، عليها خصم ${p}%. السعر بعد الخصم =`, `An item costs ${price} pounds with a ${p}% discount. The new price =`), price * (100 - p) / 100, [price * p / 100, price - p, price], `${price} − ${price * p / 100}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const p = pick([10, 20, 25, 50]), n = ri(2, 20) * 20, ok = rnd() < 0.5; return T(`${p}% × ${n} = ${ok ? p * n / 100 : p * n / 10}`, ok, `${p * n / 100}`); }],
        [S("السرعة", "Speed"), () => { const v = ri(4, 12) * 10, t = ri(2, 5); return M(S(`سيارة سرعتها ${v} كم/س. كم كيلومترًا تقطع في ${t} ساعات؟`, `A car goes ${v} km/h. How far does it go in ${t} hours?`), v * t, [v + t, v * t + v, v * (t - 1)], `${v} × ${t}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 4), b = ri(2, 4), c = ri(1, 3); const k = ri(2, 10), t = (a + b + c) * k; return M(S(`قسّم ${t} بنسبة ${a} : ${b} : ${c}. أصغر نصيب =`, `Share ${t} in the ratio ${a} : ${b} : ${c}. The smallest share =`), Math.min(a, b, c) * k, [Math.max(a, b, c) * k, t / 3, k], `${t} ÷ ${a + b + c} = ${k}`); }]
      ]
    };
  });

  // ===== 3) المجموعات والعمليات عليها =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    const set = a => `{${a.slice().sort((x, y) => x - y).join(", ")}}`;
    const two = () => { const U = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]); const A = U.slice(0, ri(3, 5)), B = U.slice(ri(1, 3), ri(5, 7)); return [A, B]; };
    return {
      title: S("المجموعات والعمليات عليها", "Sets and operations on sets"),
      intro: S("المجموعة تجمع عناصر محددة. نتعلم التقاطع والاتحاد والفرق والمكملة. 🔵🟢", "A set is a collection of definite elements. We learn intersection, union, difference and complement. 🔵🟢"),
      sections: [{ icon: "🔵", h: S("العمليات", "Operations"), html: S("<p>A = {1, 2, 3} ، B = {2, 3, 4}</p><ul><li>التقاطع A ∩ B = {2, 3}</li><li>الاتحاد A ∪ B = {1, 2, 3, 4}</li><li>الفرق A − B = {1}</li><li>∈ ينتمي ، ∉ لا ينتمي ، ⊂ مجموعة جزئية من، Ø المجموعة الخالية.</li></ul>", "<p>A = {1, 2, 3}, B = {2, 3, 4}</p><ul><li>A ∩ B = {2, 3}</li><li>A ∪ B = {1, 2, 3, 4}</li><li>A − B = {1}</li><li>∈ belongs to, ∉ does not belong, ⊂ subset of, Ø the empty set.</li></ul>") }],
      terms: [{ t: "∩", d: S("التقاطع: العناصر المشتركة", "intersection: common elements") }, { t: "∪", d: S("الاتحاد: كل العناصر", "union: all elements") }],
      levels: [
        [S("التقاطع", "Intersection"), () => { const [A, B] = two(); const I = A.filter(x => B.includes(x)); return C(`A = ${set(A)} , B = ${set(B)} ⟹ A ∩ B = ?`, [I.length ? set(I) : "Ø", set([...new Set([...A, ...B])]), set(A.filter(x => !B.includes(x))) === "{}" ? "{0}" : set(A.filter(x => !B.includes(x))), set(B)].filter((x, i, Ar) => Ar.indexOf(x) === i).concat([set(A)]).slice(0, 4), ""); }],
        [S("الاتحاد", "Union"), () => { const [A, B] = two(); const Un = [...new Set([...A, ...B])]; return C(`A = ${set(A)} , B = ${set(B)} ⟹ A ∪ B = ?`, [set(Un), set(A.filter(x => B.includes(x))) === "{}" ? "Ø" : set(A.filter(x => B.includes(x))), set(A), set(B)].filter((x, i, Ar) => Ar.indexOf(x) === i).concat([set([...Un, 10])]).slice(0, 4), ""); }],
        [S("الفرق", "Difference"), () => { const [A, B] = two(); const D = A.filter(x => !B.includes(x)); return C(`A = ${set(A)} , B = ${set(B)} ⟹ A − B = ?`, [D.length ? set(D) : "Ø", set(B.filter(x => !A.includes(x))) === "{}" ? "{0}" : set(B.filter(x => !A.includes(x))), set(A), set([...new Set([...A, ...B])])].filter((x, i, Ar) => Ar.indexOf(x) === i).concat([set(B)]).slice(0, 4), ""); }],
        [S("الانتماء", "Belonging"), () => { const A = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), x = ri(1, 9); return C(`A = ${set(A)} : ${x} … A`, A.includes(x) ? ["∈", "∉", "⊂", "="] : ["∉", "∈", "⊂", "="], ""); }],
        [S("المجموعة الجزئية", "Subsets"), () => { const A = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), ok = rnd() < 0.5, B = ok ? A.slice(0, 2) : [A[0], 10]; return T(`${set(B)} ⊂ ${set(A)}`, ok, ""); }],
        [S("عدد العناصر", "Number of elements"), () => { const [A, B] = two(); return M(S(`A = ${set(A)} , B = ${set(B)}. عدد عناصر A ∪ B =`, `A = ${set(A)}, B = ${set(B)}. n(A ∪ B) =`), new Set([...A, ...B]).size, [A.length + B.length, A.filter(x => B.includes(x)).length, A.length], ""); }],
        [S("المجموعة الخالية", "The empty set"), () => { const a = ri(1, 20); const A = [a, a + 2], B = [a + 1, a + 3]; return C(`${set(A)} ∩ ${set(B)} = ?`, ["Ø", set([...A, ...B]), set(A), "{0}"], S("لا يوجد عنصر مشترك", "no common element")); }],
        [S("المكملة", "Complement"), () => { const U = [1, 2, 3, 4, 5, 6], A = shuf(U).slice(0, ri(2, 4)); const Ac = U.filter(x => !A.includes(x)); return C(S(`U = ${set(U)} , A = ${set(A)} ⟹ المكملة A′ =`, `U = ${set(U)}, A = ${set(A)} ⟹ A′ =`), [set(Ac), set(A), set(U), Ac.length > 1 ? set(Ac.slice(1)) : "Ø"], ""); }],
        [S("بالصفة", "Describe it"), () => { const m = ri(2, 6), lim = ri(3, 6) * m + ri(1, m - 1); const M2 = []; for (let x = m; x < lim; x += m) M2.push(x); return C(S(`مجموعة مضاعفات ${m} الأقل من ${lim} = ؟`, `The set of multiples of ${m} less than ${lim} = ?`), [set(M2), set([0, ...M2]), set(M2.slice(1)), set([...M2, M2[M2.length - 1] + m])], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(10, 20), b = ri(8, 18), c = ri(2, 7); return M(S(`في فصل يلعب ${a} تلميذًا كرة القدم و ${b} كرة السلة و ${c} يلعبون اللعبتين. كم تلميذًا يلعب لعبة واحدة على الأقل؟`, `In a class ${a} pupils play football, ${b} play basketball and ${c} play both. How many play at least one game?`), a + b - c, [a + b, a + b - 2 * c, a + b + c], `${a} + ${b} − ${c}`); }]
      ]
    };
  });

  // ===== 4) العمليات على الأعداد الصحيحة =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("العمليات على الأعداد الصحيحة", "Operations on integers"),
      intro: S("الأعداد الصحيحة Z تضم الموجبة والسالبة والصفر. لنتعلم قواعد الإشارات! ➕➖", "The integers Z include positive numbers, negative numbers and zero. Let's learn the sign rules! ➕➖"),
      sections: [{ icon: "➕", h: S("قواعد الإشارات", "Sign rules"), html: S("<ul><li>(−3) + (−5) = −8 ، (−7) + 4 = −3</li><li>الطرح = الجمع مع المعكوس الجمعي: 5 − (−2) = 5 + 2 = 7</li><li>الضرب والقسمة: موجب × موجب = موجب، سالب × سالب = موجب، موجب × سالب = سالب.</li><li>القيمة المطلقة: |−6| = 6</li></ul>", "<ul><li>(−3) + (−5) = −8, (−7) + 4 = −3</li><li>Subtracting = adding the opposite: 5 − (−2) = 5 + 2 = 7</li><li>× and ÷: + × + = +, − × − = +, + × − = −.</li><li>Absolute value: |−6| = 6</li></ul>") }],
      terms: [{ t: "Z", d: S("مجموعة الأعداد الصحيحة", "the set of integers") }, { t: "| |", d: S("القيمة المطلقة", "absolute value") }],
      levels: [
        [S("الجمع", "Adding"), () => { const a = nz(-15, 15), b = nz(-15, 15); return C(`(${neg(a)}) + (${neg(b)}) = ?`, [a + b, a - b, -(a + b), Math.abs(a) + Math.abs(b) === Math.abs(a + b) ? a + b + 1 : Math.abs(a) + Math.abs(b)].map(neg).filter((x, i, A) => A.indexOf(x) === i).concat([neg(a + b + 2)]).slice(0, 4), ""); }],
        [S("الطرح", "Subtracting"), () => { const a = nz(-15, 15), b = nz(-15, 15); return C(`(${neg(a)}) − (${neg(b)}) = ?`, [a - b, a + b, b - a, -(a + b) === a - b ? a - b + 1 : -(a + b)].map(neg).filter((x, i, A) => A.indexOf(x) === i).concat([neg(a - b + 2)]).slice(0, 4), `(${neg(a)}) + (${neg(-b)})`); }],
        [S("الضرب", "Multiplying"), () => { const a = nz(-12, 12), b = nz(-12, 12); return C(`(${neg(a)}) × (${neg(b)}) = ?`, [a * b, -a * b, a + b, a * b + (a * b > 0 ? 1 : -1)].map(neg).filter((x, i, A) => A.indexOf(x) === i).concat([neg(a * b * 2)]).slice(0, 4), ""); }],
        [S("القسمة", "Dividing"), () => { const b = nz(-9, 9), q = nz(-9, 9); return C(`(${neg(b * q)}) ÷ (${neg(b)}) = ?`, [q, -q, b * q, q + 1 === -q ? q + 2 : q + 1].map(neg).filter((x, i, A) => A.indexOf(x) === i).concat([neg(b)]).slice(0, 4), ""); }],
        [S("القيمة المطلقة", "Absolute value"), () => { const a = nz(-20, 20), b = nz(-20, 20); return M(`|${neg(a)}| + |${neg(b)}| = ?`, Math.abs(a) + Math.abs(b), [Math.abs(a + b), Math.abs(a - b) === Math.abs(a) + Math.abs(b) ? Math.abs(a) + Math.abs(b) + 2 : Math.abs(a - b), Math.abs(a) * 2], ""); }],
        [S("الترتيب", "Ordering"), () => { const v = shuf([-9, -7, -5, -3, -1, 0, 2, 4, 6, 8]).slice(0, 4); const up = v.slice().sort((x, y) => x - y); return C(S(`رتّب تصاعديًا: ${v.map(neg).join(" ، ")}`, `Order from least: ${v.map(neg).join(", ")}`), [up.map(neg).join(" , "), up.slice().reverse().map(neg).join(" , "), v.slice().sort((x, y) => Math.abs(x) - Math.abs(y)).map(neg).join(" , "), [up[1], up[0], up[2], up[3]].map(neg).join(" , ")].filter((x, i, A) => A.indexOf(x) === i).concat([[up[0], up[2], up[1], up[3]].map(neg).join(" , ")]).slice(0, 4), ""); }],
        [S("المعكوس الجمعي", "Additive inverse"), () => { const a = nz(-30, 30); return C(S(`المعكوس الجمعي للعدد ${neg(a)} هو:`, `The additive inverse of ${neg(a)} is:`), [neg(-a), neg(a), "0", `1/${neg(a)}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = nz(-9, 9), b = nz(-9, 9), ok = rnd() < 0.5; return T(`(${neg(a)}) × (${neg(b)}) = ${neg(ok ? a * b : -a * b)}`, ok, ""); }],
        [S("درجات الحرارة", "Temperatures"), () => { const t = ri(-10, 5), d = ri(3, 12); return C(S(`درجة الحرارة ${neg(t)}° ثم ارتفعت ${d}°. صارت:`, `The temperature was ${neg(t)}° and rose ${d}°. Now it is:`), [t + d, t - d, d - t, -(t + d) === t + d ? t + d + 1 : -(t + d)].map(x => neg(x) + "°").filter((x, i, A) => A.indexOf(x) === i).concat([neg(t + d + 1) + "°"]).slice(0, 4), `${neg(t)} + ${d}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6); return C(`(${neg(a)}) × (${neg(b)}) − (${neg(c)}) = ?`, [a * b - c, a * b + c, a * (b - c), -(a * b - c) === a * b - c ? a * b - c + 1 : -(a * b - c)].map(neg).filter((x, i, A) => A.indexOf(x) === i).concat([neg(a * b - c + 2)]).slice(0, 4), `${neg(a * b)} + (${neg(-c)})`); }]
      ]
    };
  });

  // ===== 5) العمليات على الأعداد النسبية =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    const P = x => x.startsWith("−") ? `(${x})` : x;
    const rq = () => { const b = ri(2, 9); let a; do { a = nz(-9, 9); } while (gcd(a, b) !== 1); return [a, b]; };
    return {
      title: S("العمليات على الأعداد النسبية", "Operations on rational numbers"),
      intro: S("العدد النسبي يُكتب على صورة a/b حيث b ≠ 0. نجمعه ونطرحه ونضربه ونقسمه. ➗", "A rational number can be written as a/b with b ≠ 0. We add, subtract, multiply and divide them. ➗"),
      sections: [{ icon: "➗", h: S("القواعد", "Rules"), html: S("<ul><li>الجمع والطرح: نوحّد المقامات: 1/2 + 1/3 = 3/6 + 2/6 = 5/6</li><li>الضرب: البسط × البسط والمقام × المقام: 2/3 × 3/4 = 6/12 = 1/2</li><li>القسمة: نضرب في المقلوب: 2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6</li><li>المعكوس الضربي للعدد 3/4 هو 4/3.</li></ul>", "<ul><li>Add/subtract: use a common denominator: 1/2 + 1/3 = 3/6 + 2/6 = 5/6</li><li>Multiply: tops × tops, bottoms × bottoms: 2/3 × 3/4 = 1/2</li><li>Divide: multiply by the reciprocal: 2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6</li><li>The multiplicative inverse of 3/4 is 4/3.</li></ul>") }],
      terms: [{ t: "Q", d: S("مجموعة الأعداد النسبية", "the set of rational numbers") }, { t: S("المعكوس الضربي", "reciprocal"), d: S("مقلوب العدد", "the number flipped") }],
      levels: [
        [S("الجمع", "Adding"), () => { const [a, b] = rq(), [c, d] = rq(); return C(`${fr(a, b)} + ${P(fr(c, d))} = ?`, [fr(a * d + c * b, b * d), fr(a + c, b + d), fr(a * c, b * d), fr(a * d - c * b, b * d)].filter((x, i, A) => A.indexOf(x) === i).concat([fr(a * d + c * b + 1, b * d)]).slice(0, 4), ""); }],
        [S("الطرح", "Subtracting"), () => { const [a, b] = rq(), [c, d] = rq(); return C(`${fr(a, b)} − ${P(fr(c, d))} = ?`, [fr(a * d - c * b, b * d), fr(a - c, b - d || 1), fr(a * d + c * b, b * d), fr(c * b - a * d, b * d)].filter((x, i, A) => A.indexOf(x) === i).concat([fr(a * d - c * b + 1, b * d)]).slice(0, 4), ""); }],
        [S("الضرب", "Multiplying"), () => { const [a, b] = rq(), [c, d] = rq(); return C(`${fr(a, b)} × ${P(fr(c, d))} = ?`, [fr(a * c, b * d), fr(a * d, b * c), fr(a + c, b + d), fr(-a * c, b * d)].filter((x, i, A) => A.indexOf(x) === i).concat([fr(a * c + 1, b * d)]).slice(0, 4), ""); }],
        [S("القسمة", "Dividing"), () => { const [a, b] = rq(), [c, d] = rq(); return C(`${fr(a, b)} ÷ ${P(fr(c, d))} = ?`, [fr(a * d, b * c), fr(a * c, b * d), fr(b * c, a * d), fr(-a * d, b * c)].filter((x, i, A) => A.indexOf(x) === i).concat([fr(a * d + 1, b * c)]).slice(0, 4), S("نضرب في المقلوب", "multiply by the reciprocal")); }],
        [S("المعكوس الضربي", "Reciprocal"), () => { const [a, b] = rq(); return C(S(`المعكوس الضربي للعدد ${fr(a, b)} هو:`, `The multiplicative inverse of ${fr(a, b)} is:`), [fr(b, a), fr(-a, b), fr(-b, a), fr(a, b)].filter((x, i, A) => A.indexOf(x) === i).concat(["1"]).slice(0, 4), ""); }],
        [S("المقارنة", "Comparing"), () => { const [a, b] = rq(), [c, d] = rq(); const L = a * d, R = c * b; if (L === R) return null; const s = L > R ? ">" : "<"; return C(`${fr(a, b)} □ ${fr(c, d)}`, [s, s === ">" ? "<" : ">", "=", "≥"], ""); }],
        [S("أبسط صورة", "Simplest form"), () => { const k = ri(2, 9), [a, b] = rq(); return C(`${neg(a * k)}/${b * k} = ?`, [fr(a, b), fr(a * k, b), fr(a, b * k), fr(b, a)].filter((x, i, A) => A.indexOf(x) === i).concat([fr(a + 1, b)]).slice(0, 4), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [a, b] = rq(), [c, d] = rq(), ok = rnd() < 0.5; return T(`${fr(a, b)} × ${P(fr(c, d))} = ${ok ? fr(a * c, b * d) : fr(a + c, b + d)}`, ok || fr(a * c, b * d) === fr(a + c, b + d), ""); }],
        [S("عدد نسبي بين عددين", "Between two numbers"), () => { const a = ri(-6, 12), b = a + 1; return C(S(`عدد نسبي يقع بين ${a} و ${b}:`, `A rational number between ${neg(a)} and ${neg(b)}:`).replace(`بين ${a} و ${b}`, `بين ${neg(a)} و ${neg(b)}`), [fr(2 * a + 1, 2), fr(2 * b + 1, 2), fr(2 * a - 1, 2), neg(b + 1)], `(${a} + ${b}) ÷ 2`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const [a, b] = rq(), [c, d] = rq(), [e, g] = rq(); return C(`${fr(a, b)} + ${P(fr(c, d))} × ${P(fr(e, g))} = ?`, [fr(a * d * g + c * e * b, b * d * g), fr((a * d + c * b) * e, b * d * g), fr(a + c + e, b + d + g), fr(a * d * g - c * e * b, b * d * g)].filter((x, i, A) => A.indexOf(x) === i).concat([fr(a * c * e, b * d * g)]).slice(0, 4), S("الضرب قبل الجمع", "multiply before adding")); }]
      ]
    };
  });
})();
