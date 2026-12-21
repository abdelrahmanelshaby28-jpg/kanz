/* p5 math + math_en - unit 3 (built by tools/asm5.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p5-math-3-${n}`, false, fn(false)); make(`p5-me-3-${n}`, true, fn(true)); };

  // ===== 1) نموذج المساحة =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const area = (a, b) => { const [a1, a2] = [Math.floor(a / 10) * 10, a % 10], [b1, b2] = [Math.floor(b / 10) * 10, b % 10]; return `<table style="direction:ltr"><tr><th>×</th><th>${b1}</th><th>${b2}</th></tr><tr><th>${a1}</th><td>${a1 * b1}</td><td>${a1 * b2}</td></tr><tr><th>${a2}</th><td>${a2 * b1}</td><td>${a2 * b2}</td></tr></table>`; };
    return {
      title: S("الضرب باستخدام نموذج المساحة", "Multiplying with the area model"),
      intro: S("نحلّل العددين إلى عشرات وآحاد، ونضرب كل جزء في الآخر، ثم نجمع النواتج الجزئية. 🟩", "Split both numbers into tens and ones, multiply each part, then add the partial products. 🟩"),
      sections: [{ icon: "🟩", h: S("مثال 23 × 25", "Example 23 × 25"), html: area(23, 25) + S("<p>400 + 100 + 60 + 15 = 575</p>", "<p>400 + 100 + 60 + 15 = 575</p>") }],
      terms: [{ t: S("النواتج الجزئية", "partial products"), d: "400 + 100 + 60 + 15" }],
      levels: [
        [S("من الجدول", "From the table"), () => { const a = ri(11, 49), b = ri(11, 49); if (a % 10 === 0 || b % 10 === 0) return null; return M(S(`${area(a, b)} ما ناتج ${a} × ${b}؟`, `${area(a, b)} What is ${a} × ${b}?`), a * b, [a * b + 10, a * b - 100, a * b + 1], ""); }],
        [S("ناتج جزئي", "A partial product"), () => { const a = ri(11, 99), b = ri(11, 99); const a1 = Math.floor(a / 10) * 10, b2 = b % 10; if (!b2 || !(a % 10)) return null; return M(S(`في نموذج المساحة لـ ${a} × ${b}: ما ناتج ${a1} × ${b2}؟`, `In the area model of ${a} × ${b}: what is ${a1} × ${b2}?`), a1 * b2, [a1 * b2 * 10, a1 + b2, a1 * b2 + 10], ""); }],
        [S("رقمان × رقمين", "2-digit × 2-digit"), () => { const a = ri(11, 99), b = ri(11, 99); return M(`${a} × ${b} = ?`, a * b, [a * b + 10, a * b - 10, a * b + 100], ""); }],
        [S("التوزيع", "Distributive"), () => { const a = ri(11, 49), t = ri(1, 9) * 10, o = ri(1, 9); return M(`${a} × ${t + o} = ${a} × ${t} + ${a} × □`, o, [t, a, o + 1], ""); }],
        [S("ثلاثة أرقام × رقمين", "3-digit × 2-digit"), () => { const a = ri(101, 499), b = ri(11, 40); return M(`${a} × ${b} = ?`, a * b, [a * b + 100, a * b - 10, a * b + 1000], ""); }],
        [S("مسائل", "Word problems"), () => { const r = ri(12, 35), c = ri(12, 40); return M(S(`في مسرح ${r} صفًا، في كل صف ${c} مقعدًا. كم مقعدًا في المسرح؟`, `A theater has ${r} rows of ${c} seats. How many seats?`), r * c, [r + c, r * c + c, r * c - r], ""); }],
        [S("التقدير", "Estimate"), () => { const a = ri(21, 98), b = ri(21, 98); const ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10; return M(S(`قدّر بالتقريب لأقرب عشرة: ${a} × ${b}`, `Estimate by rounding to tens: ${a} × ${b}`), ra * rb, [a * b, ra * rb + 100, (ra + 10) * rb], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(11, 99), b = ri(11, 99), ok = rnd() < 0.5; return T(`${a} × ${b} = ${ok ? a * b : a * b + 10}`, ok, `${a * b}`); }],
        [S("العامل الناقص", "Missing factor"), () => { const a = ri(11, 50), b = ri(11, 30); return M(`${a} × □ = ${a * b}`, b, [b + 1, a, b * 10], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const l = ri(6, 9), k = ri(12, 25); return M(S(`تستخدم منى ${l} ليمونات لكل لتر عصير. كم ليمونة تحتاج لـ ${k} لترًا؟`, `Mona uses ${l} lemons for each liter of juice. How many lemons for ${k} liters?`), l * k, [l + k, l * k + l, l * (k - 1)], ""); }]
      ]
    };
  });

  // ===== 2) ضرب أعداد متعددة الأرقام =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("ضرب أعداد متعددة الأرقام", "Multiplying multi-digit numbers"),
      intro: S("نضرب بالطريقة الرأسية: نضرب في الآحاد، ثم في العشرات (مع وضع صفر)، ثم نجمع. ✖️", "Use the column method: multiply by the ones, then by the tens (with a zero), then add. ✖️"),
      sections: [{ icon: "✖️", h: S("مثال 234 × 53", "Example 234 × 53"), html: S("<p>234 × 3 = 702<br>234 × 50 = 11,700<br>702 + 11,700 = 12,402</p>", "<p>234 × 3 = 702<br>234 × 50 = 11,700<br>702 + 11,700 = 12,402</p>") }],
      terms: [{ t: S("حاصل الضرب", "product"), d: S("ناتج الضرب", "the answer of multiplying") }],
      levels: [
        [S("3 أرقام × رقمين", "3-digit × 2-digit"), () => { const a = ri(101, 999), b = ri(11, 99); return M(`${f(a)} × ${b} = ?`, a * b, [a * b + 100, a * b - 1000, a * b + 10], ""); }],
        [S("4 أرقام × رقمين", "4-digit × 2-digit"), () => { const a = ri(1001, 9999), b = ri(11, 60); return M(`${f(a)} × ${b} = ?`, a * b, [a * b + 1000, a * b - 100, a * b + 10], ""); }],
        [S("الضرب في الآحاد أولًا", "Ones first"), () => { const a = ri(101, 999), b = ri(11, 99); return M(S(`في ${a} × ${b}: ما ناتج الضرب في الآحاد (${a} × ${b % 10})؟`, `In ${a} × ${b}: what is ${a} × ${b % 10}?`), a * (b % 10), [a * Math.floor(b / 10), a * (b % 10) * 10, a + b], ""); }],
        [S("الضرب في العشرات", "Then the tens"), () => { const a = ri(101, 999), b = ri(11, 99); const t = Math.floor(b / 10) * 10; return M(S(`في ${a} × ${b}: ما ناتج ${a} × ${t}؟`, `In ${a} × ${b}: what is ${a} × ${t}?`), a * t, [a * t / 10, a * (b % 10), a * t + a], ""); }],
        [S("مضاعفات العشرة", "Multiples of ten"), () => { const a = ri(100, 999) * 10, b = ri(2, 9) * 10; return M(`${f(a)} × ${b} = ?`, a * b, [a * b / 10, a * b * 10, a * b + 100], ""); }],
        [S("مسائل", "Word problems"), () => { const p = ri(120, 950), k = ri(12, 48); return M(S(`ثمن الجهاز ${p} جنيهًا. ما ثمن ${k} جهازًا؟`, `A device costs ${p} pounds. What do ${k} devices cost?`), p * k, [p + k, p * k + p, p * (k - 1)], ""); }],
        [S("التقدير", "Estimate"), () => { const a = ri(201, 999), b = ri(21, 98); const ra = Math.round(a / 100) * 100, rb = Math.round(b / 10) * 10; return M(S(`قدّر: ${a} × ${b} (لأقرب مئة × لأقرب عشرة)`, `Estimate: ${a} × ${b} (nearest hundred × nearest ten)`), ra * rb, [a * b, ra * rb + 1000, ra * (rb + 10)], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(101, 999), b = ri(11, 99), ok = rnd() < 0.5; return T(`${a} × ${b} = ${f(ok ? a * b : a * b + 100)}`, ok, `${f(a * b)}`); }],
        [S("التحقق بالتقدير", "Reasonable?"), () => { const a = ri(201, 999), b = ri(21, 98); return C(S(`أي ناتج معقول لـ ${a} × ${b}؟`, `Which answer is reasonable for ${a} × ${b}?`), [a * b, a * b * 10, Math.round(a * b / 10), a + b].map(f), S("نقدّر الناتج أولًا.", "Estimate first.")); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1001, 9999), b = ri(41, 99); return M(`${f(a)} × ${b} = ?`, a * b, [a * b + 1000, a * b - 1000, a * b + 100], ""); }]
      ]
    };
  });
})();
