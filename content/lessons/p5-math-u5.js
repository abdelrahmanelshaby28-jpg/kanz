/* p5 math + math_en - unit 5 (built by tools/asm5.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p5-math-5-${n}`, false, fn(false)); make(`p5-me-5-${n}`, true, fn(true)); };

  const r4 = x => Math.round(x * 10000) / 10000;
  const dec = (lo, hi, dp) => r4(ri(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp);
  const sx = x => String(r4(x));
  const DO = (ans, alts) => [ans, ...alts].map(sx).filter((x, i, a) => a.indexOf(x) === i).concat([sx(ans + 1), sx(ans * 2 + 0.5)]).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);

  // ===== 1) الضرب في 10 و100 و0.1 و0.01 =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الضرب في 10 و100 و0.1 و0.01", "Multiplying by 10, 100, 0.1 and 0.01"),
      intro: S("عند الضرب في 10 أو 100 تتحرك العلامة العشرية يمينًا، وعند الضرب في 0.1 أو 0.01 تتحرك يسارًا. ↔️", "Multiplying by 10 or 100 moves the decimal point right; by 0.1 or 0.01 moves it left. ↔️"),
      sections: [{ icon: "↔️", h: S("القاعدة", "The rule"), html: S("<ul><li>14.5 × 10 = 145 (خانة يمينًا)</li><li>14.5 × 100 = 1450 (خانتان يمينًا)</li><li>14.5 × 0.1 = 1.45 (خانة يسارًا)</li><li>14.5 × 0.01 = 0.145 (خانتان يسارًا)</li></ul>", "<ul><li>14.5 × 10 = 145 (one place right)</li><li>14.5 × 100 = 1450 (two places right)</li><li>14.5 × 0.1 = 1.45 (one place left)</li><li>14.5 × 0.01 = 0.145 (two places left)</li></ul>") }],
      terms: [{ t: "× 0.1", d: S("مثل القسمة على 10", "same as ÷ 10") }, { t: "× 0.01", d: S("مثل القسمة على 100", "same as ÷ 100") }],
      levels: [
        [S("× 10", "× 10"), () => { const n = dec(0.1, 99, 2); return C(`${n} × 10 = ?`, DO(n * 10, [n * 100, n / 10, n + 10]), ""); }],
        [S("× 100", "× 100"), () => { const n = dec(0.1, 99, 2); return C(`${n} × 100 = ?`, DO(n * 100, [n * 10, n * 1000, n / 100]), ""); }],
        [S("× 0.1", "× 0.1"), () => { const n = dec(1, 99, 1); return C(`${n} × 0.1 = ?`, DO(n / 10, [n * 10, n / 100, n - 0.1]), ""); }],
        [S("× 0.01", "× 0.01"), () => { const n = dec(1, 99, 1); return C(`${n} × 0.01 = ?`, DO(n / 100, [n / 10, n * 100, n / 1000]), ""); }],
        [S("× 1000", "× 1000"), () => { const n = dec(0.01, 9, 3); return C(`${n} × 1000 = ?`, DO(n * 1000, [n * 100, n * 10, n * 10000]), ""); }],
        [S("المضروب فيه الناقص", "Missing factor"), () => { const n = dec(1, 99, 1), m = pick([10, 100, 0.1, 0.01]); return C(`${n} × □ = ${sx(n * m)}`, [m, 10, 100, 0.1, 0.01].filter((x, i, a) => a.indexOf(x) === i).map(String).sort((a, b) => a === String(m) ? -1 : b === String(m) ? 1 : 0).slice(0, 4), ""); }],
        [S("المقارنة", "Compare"), () => { const n = dec(1, 9, 1); const a = r4(n * 10), b = r4(n * 0.1); return C(`${n} × 10 □ ${n} × 0.1`, [">", "<", "=", "+"], `${a} > ${b}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = dec(1, 99, 1), ok = rnd() < 0.5; return T(`${n} × 0.1 = ${ok ? sx(n / 10) : sx(n * 10)}`, ok, sx(n / 10)); }],
        [S("مسائل", "Word problems"), () => { const p = dec(1, 9, 2); return C(S(`ثمن القلم ${p} جنيه. ما ثمن 100 قلم؟`, `A pen costs ${p} pounds. What do 100 pens cost?`), DO(p * 100, [p * 10, p * 1000, p + 100]), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = dec(1, 99, 1); return C(`${n} × 10 × 0.01 = ?`, DO(n / 10, [n * 10, n / 100, n]), ""); }]
      ]
    };
  });

  // ===== 2) ضرب كسر عشري في عدد صحيح =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("ضرب كسر عشري في عدد صحيح", "Multiplying a decimal by a whole number"),
      intro: S("نضرب كأن العددين صحيحان، ثم نضع العلامة العشرية بعدد المنازل العشرية نفسه. ✖️", "Multiply as whole numbers, then place the decimal point with the same number of decimal places. ✖️"),
      sections: [{ icon: "✖️", h: S("مثال", "Example"), html: S("<p>8 × 0.7: 8 × 7 = 56 ← منزلة عشرية واحدة ← 5.6</p><p>التقدير: 4 × 1.6 ≈ 4 × 2 = 8.</p>", "<p>8 × 0.7: 8 × 7 = 56 → one decimal place → 5.6</p><p>Estimate: 4 × 1.6 ≈ 4 × 2 = 8.</p>") }],
      terms: [{ t: S("المنازل العشرية", "decimal places"), d: S("عدد الأرقام بعد العلامة العشرية", "digits after the point") }],
      levels: [
        [S("رقم × أجزاء من عشرة", "Digit × tenths"), () => { const a = ri(2, 9), b = dec(0.1, 0.9, 1); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a + b, a * b / 10]), ""); }],
        [S("رقم × كسر", "Digit × decimal"), () => { const a = ri(2, 9), b = dec(1, 9, 1); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b + 1, a * b / 10]), ""); }],
        [S("رقمان × كسر", "2-digit × decimal"), () => { const a = ri(11, 50), b = dec(0.1, 9, 2); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b / 10, a * b + 1]), ""); }],
        [S("التقدير", "Estimate"), () => { const a = ri(2, 9), b = dec(1, 9, 1); return M(S(`قدّر: ${a} × ${b} (قرّب الكسر لأقرب عدد صحيح)`, `Estimate: ${a} × ${b} (round the decimal)`), a * Math.round(b), [a * Math.round(b) + a, a * Math.floor(b) === a * Math.round(b) ? a * Math.ceil(b) : a * Math.floor(b), a + Math.round(b)], ""); }],
        [S("المقارنة بالتقدير", "Compare by estimating"), () => { const a = ri(2, 9), b = dec(0.1, 0.9, 1), c = ri(2, 9), d = dec(1, 2, 1); const x = r4(a * b), y = r4(c * d); if (x === y) return null; const s = x > y ? ">" : "<"; return C(`${a} × ${b} □ ${c} × ${d}`, [s, s === ">" ? "<" : ">", "=", "+"], `${x} ${s} ${y}`); }],
        [S("عدد المنازل", "Decimal places"), () => { const a = ri(2, 99), dp = ri(1, 3), b = dec(0.1, 9, dp); if (Number.isInteger(b)) return null; const p = (String(b).split(".")[1] || "").length; return M(S(`كم منزلة عشرية في ناتج ${a} × ${b}؟ (قبل حذف الأصفار)`, `How many decimal places does ${a} × ${b} have (before dropping zeros)?`), p, [p + 1, p - 1 >= 0 ? (p === 1 ? 2 : p - 1) : 2, 0].filter(x => x !== p), ""); }],
        [S("مسائل", "Word problems"), () => { const k = ri(3, 12), p = dec(1, 20, 2); return C(S(`ثمن الكيلو ${p} جنيه. ما ثمن ${k} كيلوجرامات؟`, `One kilo costs ${p} pounds. What do ${k} kilos cost?`), DO(k * p, [k * p * 10, k + p, k * p + 1]), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(2, 9), b = dec(0.1, 9, 1), ok = rnd() < 0.5; return T(`${a} × ${b} = ${ok ? sx(a * b) : sx(a * b * 10)}`, ok, sx(a * b)); }],
        [S("العدد الناقص", "Missing number"), () => { const a = ri(2, 9), b = dec(0.1, 9, 1); return C(`${a} × □ = ${sx(a * b)}`, DO(b, [b * 10, b / 10, b + 1]), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(11, 99), b = dec(0.01, 0.99, 2); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b * 100, a * b + 0.1]), ""); }]
      ]
    };
  });

  // ===== 3) ضرب كسرين عشريين =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("ضرب كسرين عشريين", "Multiplying two decimals"),
      intro: S("نضرب الكسرين كأنهما عددان صحيحان، ثم نعدّ المنازل العشرية في العددين معًا. 🔢", "Multiply as whole numbers, then count the decimal places in both numbers together. 🔢"),
      sections: [{ icon: "🔢", h: S("مثال", "Example"), html: S("<p>2.7 × 1.8: 27 × 18 = 486 ← منزلتان عشريتان ← 4.86</p><p>0.6 × 1.3 = 0.78</p>", "<p>2.7 × 1.8: 27 × 18 = 486 → two decimal places → 4.86</p><p>0.6 × 1.3 = 0.78</p>") }],
      terms: [{ t: S("المنازل العشرية", "decimal places"), d: S("نجمع منازل العددين", "add the places of both numbers") }],
      levels: [
        [S("أجزاء من عشرة × أجزاء من عشرة", "Tenths × tenths"), () => { const a = dec(0.1, 0.9, 1), b = dec(0.1, 0.9, 1); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b * 100, a + b]), ""); }],
        [S("كسر × كسر", "Decimal × decimal"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 1); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b / 10, a * b + 1]), ""); }],
        [S("أجزاء من مئة", "With hundredths"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 2); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b / 10, a * b + 0.1]), ""); }],
        [S("كم منزلة؟", "How many places?"), () => { const a = dec(0.1, 9, ri(1, 2)), b = dec(0.1, 9, ri(1, 2)); if (Number.isInteger(a) || Number.isInteger(b)) return null; const p = (String(a).split(".")[1] || "").length + (String(b).split(".")[1] || "").length; return M(S(`كم منزلة عشرية في ناتج ${a} × ${b} (قبل حذف الأصفار)؟`, `How many decimal places in ${a} × ${b} (before dropping zeros)?`), p, [p + 1, p - 1 > 0 ? p - 1 : p + 2, 5].filter(x => x !== p), ""); }],
        [S("المقارنة", "Compare"), () => { const a = dec(1, 9, 1), b = dec(0.1, 0.9, 1); return C(S(`${a} × ${b} □ ${a}`, `${a} × ${b} □ ${a}`), ["<", ">", "=", "+"], S("الضرب في عدد أقل من 1 يعطي ناتجًا أصغر.", "Multiplying by less than 1 makes it smaller.")); }],
        [S("المساحة", "Area"), () => { const l = dec(1, 9, 1), w = dec(1, 9, 1); return C(S(`ما مساحة مستطيل ${l} م × ${w} م؟ (م²)`, `What is the area of a ${l} m × ${w} m rectangle? (m²)`), DO(l * w, [2 * (l + w), l * w * 10, l + w]), ""); }],
        [S("مسائل", "Word problems"), () => { const p = dec(10, 30, 1), k = dec(1, 5, 1); return C(S(`ثمن الكيلو ${p} جنيه. ما ثمن ${k} كيلوجرام؟`, `One kilo costs ${p} pounds. What does ${k} kg cost?`), DO(p * k, [p * k * 10, p + k, p * k / 10]), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 1), ok = rnd() < 0.5; return T(`${a} × ${b} = ${ok ? sx(a * b) : sx(a * b * 10)}`, ok, sx(a * b)); }],
        [S("ضرب ثلاثة", "Three factors"), () => { const a = dec(0.1, 0.9, 1), b = ri(2, 9), c = dec(1, 3, 1); return C(`${a} × ${b} × ${c} = ?`, DO(a * b * c, [a * b * c * 10, a * b + c, a * b * c / 10]), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 2); return C(`${a} × ${b} = ?`, DO(a * b, [a * b * 10, a * b * 100, a * b + 1]), ""); }]
      ]
    };
  });

  // ===== 4) تحويل وحدات القياس المترية =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    const U = en ? [["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["kg", "g", 1000], ["L", "mL", 1000], ["m", "mm", 1000]] : [["كم", "م", 1000], ["م", "سم", 100], ["سم", "مم", 10], ["كجم", "جم", 1000], ["لتر", "مل", 1000], ["م", "مم", 1000]];
    return {
      title: S("تحويل وحدات القياس المترية", "Converting metric units"),
      intro: S("من الوحدة الكبيرة إلى الصغيرة نضرب، ومن الصغيرة إلى الكبيرة نقسم. 📏⚖️🥛", "From a big unit to a small one we multiply; from small to big we divide. 📏⚖️🥛"),
      sections: [{ icon: "📏", h: S("العلاقات", "Relations"), html: S("<ul><li>1 كم = 1000 م، 1 م = 100 سم، 1 سم = 10 مم</li><li>1 كجم = 1000 جم</li><li>1 لتر = 1000 مل</li></ul><p>670 مل = 670 ÷ 1000 = 0.67 لتر. 27.1 سم = 0.271 م.</p>", "<ul><li>1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm</li><li>1 kg = 1000 g</li><li>1 L = 1000 mL</li></ul><p>670 mL = 670 ÷ 1000 = 0.67 L. 27.1 cm = 0.271 m.</p>") }],
      terms: [{ t: S("كبيرة ← صغيرة", "big → small"), d: S("نضرب", "multiply") }, { t: S("صغيرة ← كبيرة", "small → big"), d: S("نقسم", "divide") }],
      levels: [
        [S("كبيرة إلى صغيرة", "Big to small"), () => { const [b, s, k] = pick(U), n = dec(1, 20, 1); return C(S(`${n} ${b} = كم ${s}؟`, `${n} ${b} = how many ${s}?`), DO(n * k, [n * k / 10, n / k, n * k * 10]), ""); }],
        [S("صغيرة إلى كبيرة", "Small to big"), () => { const [b, s, k] = pick(U), n = ri(1, 999); return C(S(`${n} ${s} = كم ${b}؟`, `${n} ${s} = how many ${b}?`), DO(n / k, [n * k, n / k * 10, n / k / 10]), ""); }],
        [S("جرام إلى كيلوجرام", "Grams to kilograms"), () => { const n = ri(1, 999); return C(S(`${n} جم = كم كجم؟`, `${n} g = how many kg?`), DO(n / 1000, [n / 100, n * 1000, n / 10]), ""); }],
        [S("ملليلتر إلى لتر", "mL to liters"), () => { const n = ri(1, 999); return C(S(`${n} مل = كم لترًا؟`, `${n} mL = how many liters?`), DO(n / 1000, [n / 100, n * 1000, n / 10]), ""); }],
        [S("متر إلى سنتيمتر", "Meters to cm"), () => { const n = dec(1, 50, 2); return C(S(`${n} م = كم سم؟`, `${n} m = how many cm?`), DO(n * 100, [n * 10, n * 1000, n / 100]), ""); }],
        [S("المقارنة", "Compare"), () => { const a = dec(1, 5, 1), b = ri(500, 6000); const A = a * 1000, s = A > b ? ">" : A < b ? "<" : "="; return C(S(`${a} كجم □ ${b} جم`, `${a} kg □ ${b} g`), [s, ...[">", "<", "="].filter(x => x !== s), "+"], `${A} ${S("جم", "g")}`); }],
        [S("الجمع بعد التحويل", "Convert then add"), () => { const a = dec(1, 5, 1), b = ri(100, 900); return C(S(`${a} م + ${b} سم = كم مترًا؟`, `${a} m + ${b} cm = how many meters?`), DO(a + b / 100, [a + b, a + b / 10, a * 100 + b]), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(1, 999), ok = rnd() < 0.5; return T(S(`${n} جم = ${ok ? sx(n / 1000) : sx(n / 100)} كجم`, `${n} g = ${ok ? sx(n / 1000) : sx(n / 100)} kg`), ok, sx(n / 1000)); }],
        [S("مسائل", "Word problems"), () => { const n = ri(4, 12), m = ri(150, 750); return C(S(`في ثلاجة ${n} علب عصير، سعة كل علبة ${m} مل. كم لترًا في العلب كلها؟`, `A fridge has ${n} juice boxes of ${m} mL each. How many liters in all?`), DO(n * m / 1000, [n * m, n * m / 100, n * m / 10000]), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = dec(1, 9, 3); return C(S(`${a} كم = كم سم؟`, `${a} km = how many cm?`), DO(a * 100000, [a * 1000, a * 100, a * 10000]), S("كم ← م (× 1000) ← سم (× 100)", "km → m (× 1000) → cm (× 100)")); }]
      ]
    };
  });

  // ===== 5) القسمة على 10 و100 و0.1 =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("القسمة على 10 و100 و0.1", "Dividing by 10, 100 and 0.1"),
      intro: S("القسمة على 10 أو 100 تحرك العلامة العشرية يسارًا، والقسمة على 0.1 أو 0.01 تحركها يمينًا! 🔄", "Dividing by 10 or 100 moves the point left; dividing by 0.1 or 0.01 moves it right! 🔄"),
      sections: [{ icon: "🔄", h: S("القاعدة", "The rule"), html: S("<ul><li>2.75 ÷ 10 = 0.275</li><li>2.75 ÷ 100 = 0.0275</li><li>36.9 ÷ 0.1 = 369 (مثل × 10)</li><li>36.9 ÷ 0.01 = 3690 (مثل × 100)</li></ul>", "<ul><li>2.75 ÷ 10 = 0.275</li><li>2.75 ÷ 100 = 0.0275</li><li>36.9 ÷ 0.1 = 369 (like × 10)</li><li>36.9 ÷ 0.01 = 3690 (like × 100)</li></ul>") }],
      terms: [{ t: "÷ 0.1", d: S("مثل الضرب في 10", "same as × 10") }],
      levels: [
        [S("÷ 10", "÷ 10"), () => { const n = dec(1, 99, 1); return C(`${n} ÷ 10 = ?`, DO(n / 10, [n * 10, n / 100, n - 10 > 0 ? n - 10 : n + 1]), ""); }],
        [S("÷ 100", "÷ 100"), () => { const n = dec(1, 99, 1); return C(`${n} ÷ 100 = ?`, DO(n / 100, [n / 10, n * 100, n / 1000]), ""); }],
        [S("÷ 0.1", "÷ 0.1"), () => { const n = dec(1, 99, 1); return C(`${n} ÷ 0.1 = ?`, DO(n * 10, [n / 10, n * 100, n / 100]), S("القسمة على 0.1 = الضرب في 10", "÷ 0.1 = × 10")); }],
        [S("÷ 0.01", "÷ 0.01"), () => { const n = dec(1, 99, 1); return C(`${n} ÷ 0.01 = ?`, DO(n * 100, [n / 100, n * 10, n * 1000]), ""); }],
        [S("÷ 1000", "÷ 1000"), () => { const n = ri(100, 9999); return C(`${n} ÷ 1000 = ?`, DO(n / 1000, [n / 100, n * 1000, n / 10]), ""); }],
        [S("المقسوم عليه الناقص", "Missing divisor"), () => { const n = dec(1, 99, 1), m = pick([10, 100, 0.1]); return C(`${n} ÷ □ = ${sx(n / m)}`, ["10", "100", "0.1", "0.01"].sort((a, b) => a === String(m) ? -1 : b === String(m) ? 1 : 0), ""); }],
        [S("مسائل", "Word problems"), () => { const p = ri(100, 900); return C(S(`ثمن 100 قلم ${p} جنيه. ما ثمن القلم الواحد؟`, `100 pens cost ${p} pounds. What does one pen cost?`), DO(p / 100, [p / 10, p * 100, p / 1000]), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = dec(1, 99, 1), ok = rnd() < 0.5; return T(`${n} ÷ 0.1 = ${ok ? sx(n * 10) : sx(n / 10)}`, ok, sx(n * 10)); }],
        [S("× أم ÷؟", "× or ÷?"), () => { const n = dec(1, 99, 1); return C(S(`${n} ÷ 0.1 يساوي:`, `${n} ÷ 0.1 equals:`), [`${n} × 10`, `${n} ÷ 10`, `${n} × 0.1`, `${n} × 100`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = dec(1, 99, 1); return C(`${n} ÷ 10 ÷ 0.1 = ?`, DO(n, [n / 100, n * 100, n / 10]), ""); }]
      ]
    };
  });

  // ===== 6) قسمة كسر عشري على عدد صحيح =====
  both(6, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("قسمة كسر عشري على عدد صحيح", "Dividing a decimal by a whole number"),
      intro: S("نقسم كالعادة ونضع العلامة العشرية في الناتج فوق العلامة العشرية في المقسوم. ➗", "Divide as usual and put the decimal point in the answer right above the point in the dividend. ➗"),
      sections: [{ icon: "➗", h: S("مثال", "Example"), html: S("<p>40.4 ÷ 5 = 8.08 (نضيف صفرًا: 40.40)<br>45.5 ÷ 14 = 3.25</p>", "<p>40.4 ÷ 5 = 8.08 (add a zero: 40.40)<br>45.5 ÷ 14 = 3.25</p>") }],
      terms: [{ t: S("المقسوم", "dividend"), d: S("العدد الذي نقسمه", "the number divided") }],
      levels: [
        [S("قسمة على رقم", "÷ a digit"), () => { const d = ri(2, 9), q = dec(1, 20, 1); return C(`${sx(d * q)} ÷ ${d} = ?`, DO(q, [q * 10, q / 10, q + 1]), `${d} × ${q}`); }],
        [S("أجزاء من مئة", "Hundredths"), () => { const d = ri(2, 9), q = dec(0.1, 9, 2); return C(`${sx(d * q)} ÷ ${d} = ?`, DO(q, [q * 10, q / 10, q + 0.1]), ""); }],
        [S("قسمة على رقمين", "÷ 2 digits"), () => { const d = ri(11, 25), q = dec(1, 9, 2); return C(`${sx(d * q)} ÷ ${d} = ?`, DO(q, [q * 10, q / 10, q + 1]), ""); }],
        [S("نضيف أصفارًا", "Add zeros"), () => { const d = pick([2, 4, 5, 8]), q = dec(1, 9, 3); if (Math.round(d * q * 10) / 10 !== r4(d * q)) return null; return C(`${sx(d * q)} ÷ ${d} = ?`, DO(q, [q * 10, r4(q + 0.01), q / 10]), S("نضيف أصفارًا بعد العلامة العشرية لنكمل القسمة.", "Add zeros after the point to finish dividing.")); }],
        [S("مسائل", "Word problems"), () => { const k = ri(3, 9), p = dec(1, 20, 2); return C(S(`ثمن ${k} أقلام ${sx(k * p)} جنيه. ما ثمن القلم؟`, `${k} pens cost ${sx(k * p)} pounds. What does one cost?`), DO(p, [p * 10, p / 10, p + 1]), ""); }],
        [S("التقدير", "Estimate"), () => { const d = ri(2, 9), q = ri(2, 20); const n = r4(d * q + ri(-4, 4) / 10); return M(S(`قدّر: ${n} ÷ ${d}`, `Estimate: ${n} ÷ ${d}`), q, [q * 10, q + 5, q / 2 >= 1 ? Math.round(q / 2) : q + 2], `${d * q} ÷ ${d}`); }],
        [S("التحقق", "Check"), () => { const d = ri(2, 9), q = dec(1, 20, 1); return C(S(`أي عملية تتحقق بها من ${sx(d * q)} ÷ ${d} = ${q}؟`, `Which checks ${sx(d * q)} ÷ ${d} = ${q}?`), [`${q} × ${d}`, `${q} + ${d}`, `${q} − ${d}`, `${sx(d * q)} × ${d}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const d = ri(2, 9), q = dec(1, 20, 2), ok = rnd() < 0.5; return T(`${sx(d * q)} ÷ ${d} = ${ok ? q : sx(q * 10)}`, ok, `${q}`); }],
        [S("التوزيع", "Sharing"), () => { const k = ri(2, 8), l = dec(1, 9, 1); return C(S(`وُزّع ${sx(k * l)} لتر من العصير بالتساوي على ${k} أكواب كبيرة. كم لترًا في كل كوب؟`, `${sx(k * l)} L of juice is shared equally into ${k} jugs. How much in each?`), DO(l, [l * 10, l + k, l / 10]), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const d = ri(12, 30), q = dec(1, 9, 2); return C(`${sx(d * q)} ÷ ${d} = ?`, DO(q, [q * 10, r4(q + 0.1), q / 10]), ""); }]
      ]
    };
  });
})();
