/* p2 math + math_en - chapter 8 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-8-${n}`, false, fn(false)); make(`p2-me-8-${n}`, true, fn(true)); };

  const NA = ["أحمد", "سارة", "عمر", "ليلى"], NE = ["Ahmed", "Sara", "Omar", "Laila"];
  // ===== 1) جمع أعداد من 3 أرقام =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const P = () => { const a = ri(100, 799), b = ri(100, 999 - a); return [a, b]; };
    return {
      title: S("جمع أعداد من 3 أرقام", "Adding 3-digit numbers"),
      intro: S("نجمع الآحاد ثم العشرات ثم المئات، ونحمل إذا زاد المجموع على 9. ➕", "Add the ones, then the tens, then the hundreds, and carry when a sum is more than 9. ➕"),
      sections: [{ icon: "➕", h: S("مثال", "Example"), html: S("<p>265 + 148: الآحاد 5 + 8 = 13 ← 3 ونحمل 1. العشرات 6 + 4 + 1 = 11 ← 1 ونحمل 1. المئات 2 + 1 + 1 = 4 ← الناتج 413.</p>", "<p>265 + 148: ones 5 + 8 = 13 → 3, carry 1. Tens 6 + 4 + 1 = 11 → 1, carry 1. Hundreds 2 + 1 + 1 = 4 → 413.</p>") }],
      terms: [{ t: S("المجموع", "sum"), d: S("ناتج الجمع", "the answer of adding") }],
      levels: [
        [S("بدون حمل", "No carrying"), () => { const a = ri(1, 4) * 100 + ri(0, 4) * 10 + ri(0, 4), b = ri(1, 4) * 100 + ri(0, 4) * 10 + ri(0, 5); return M(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b + 100, a + b - 1], ""); }],
        [S("جمع رأسي", "Column adding"), () => { const [a, b] = P(); return M(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 100], ""); }],
        [S("جمع المئات", "Adding hundreds"), () => { const a = ri(1, 5) * 100, b = ri(1, 4) * 100; return M(`${a} + ${b} = ?`, a + b, [a + b + 100, a + b - 100, (a + b) / 10], ""); }],
        [S("جمع العشرات", "Adding tens"), () => { const a = ri(10, 50) * 10, b = ri(1, 40) * 10; return M(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b + 100, a + b - 10], ""); }],
        [S("مسائل", "Word problems"), () => { const [a, b] = P(), k = ri(0, 3); return M(S(`في مزرعة ${a} دجاجة، واشترى صاحبها ${b} دجاجة أخرى. كم دجاجة صارت في المزرعة؟`, `A farm has ${a} chickens. The owner buys ${b} more. How many chickens now?`), a + b, [a + b + 100, a + b - 10, a - b > 0 ? a - b : a + 1], `${a} + ${b}`); }],
        [S("العدد الناقص", "Missing number"), () => { const [a, b] = P(); return M(`${a} + □ = ${a + b}`, b, [b + 10, a, b + 100], `${a + b} − ${a}`); }],
        [S("التقدير", "Estimating"), () => { const [a, b] = P(); const r = x => Math.round(x / 100) * 100; return M(S(`قدّر لأقرب مئة: ${a} + ${b}`, `Estimate to the nearest hundred: ${a} + ${b}`), r(a) + r(b), [a + b, r(a) + r(b) + 100, r(a) + r(b) - 100], `${r(a)} + ${r(b)}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [a, b] = P(), ok = rnd() < 0.5; return T(`${a} + ${b} = ${ok ? a + b : a + b + pick([10, 100, -10])}`, ok, `${a + b}`); }],
        [S("ثلاثة أعداد", "Three numbers"), () => { const a = ri(100, 300), b = ri(100, 300), c = ri(10, 99); return M(`${a} + ${b} + ${c} = ?`, a + b + c, [a + b + c + 10, a + b, a + b + c + 100], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(200, 500), b = ri(100, 400); if (a + b > 999) return null; return M(S(`قرأ ${NA[0]} ${a} صفحة، وقرأت ${NA[1]} ${b} صفحة أكثر منه. كم صفحة قرأت ${NA[1]}؟`, `${NE[0]} read ${a} pages. ${NE[1]} read ${b} more pages than him. How many pages did ${NE[1]} read?`), a + b, [a, b, a - b > 0 ? a - b : a + 1], `${a} + ${b}`); }]
      ]
    };
  });

  // ===== 2) طرح أعداد من 3 أرقام =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const P = () => { const a = ri(200, 999), b = ri(100, a - 1); return [a, b]; };
    return {
      title: S("طرح أعداد من 3 أرقام", "Subtracting 3-digit numbers"),
      intro: S("نطرح الآحاد ثم العشرات ثم المئات، ونستلف إذا كان الرقم العلوي أصغر. ➖", "Subtract ones, then tens, then hundreds, and regroup when the top digit is smaller. ➖"),
      sections: [{ icon: "➖", h: S("مثال", "Example"), html: S("<p>532 − 218: الآحاد 2 أصغر من 8 فنستلف: 12 − 8 = 4. العشرات 2 − 1 = 1. المئات 5 − 2 = 3 ← الناتج 314.</p><p>للتحقق: 314 + 218 = 532 ✔️</p>", "<p>532 − 218: 2 is less than 8, so regroup: 12 − 8 = 4. Tens 2 − 1 = 1. Hundreds 5 − 2 = 3 → 314.</p><p>Check: 314 + 218 = 532 ✔️</p>") }],
      terms: [{ t: S("الفرق", "difference"), d: S("ناتج الطرح", "the answer of subtracting") }],
      levels: [
        [S("بدون استلاف", "No regrouping"), () => { const a = ri(5, 9) * 100 + ri(5, 9) * 10 + ri(5, 9), b = ri(1, 4) * 100 + ri(0, 4) * 10 + ri(0, 4); return M(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b + 100, a + b], ""); }],
        [S("طرح رأسي", "Column subtracting"), () => { const [a, b] = P(); return M(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b - 10 > 0 ? a - b - 10 : a - b + 1, a - b + 100], ""); }],
        [S("طرح المئات", "Subtracting hundreds"), () => { const a = ri(5, 9) * 100, b = ri(1, 4) * 100; return M(`${a} − ${b} = ?`, a - b, [a - b + 100, a + b, (a - b) / 10], ""); }],
        [S("الطرح من المئات الكاملة", "From whole hundreds"), () => { const a = ri(2, 9) * 100, b = ri(11, a - 1); if (b % 10 === 0) return null; return M(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b + 100, a - b - 1], ""); }],
        [S("مسائل", "Word problems"), () => { const [a, b] = P(); return M(S(`في المكتبة ${a} كتابًا، استعار التلاميذ ${b} كتابًا. كم كتابًا بقي؟`, `A library has ${a} books. Pupils borrow ${b}. How many are left?`), a - b, [a + b, a - b + 10, a - b + 100], `${a} − ${b}`); }],
        [S("العدد الناقص", "Missing number"), () => { const [a, b] = P(); return M(`${a} − □ = ${a - b}`, b, [a - b, b + 10, b + 100], ""); }],
        [S("التحقق", "Check"), () => { const [a, b] = P(); return C(S(`أي عملية تتحقق بها من ${a} − ${b} = ${a - b}؟`, `Which checks ${a} − ${b} = ${a - b}?`), [`${a - b} + ${b} = ${a}`, `${a} + ${b} = ${a - b}`, `${a - b} − ${b} = ${a}`, `${b} − ${a} = ${a - b}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [a, b] = P(), ok = rnd() < 0.5; return T(`${a} − ${b} = ${ok ? a - b : a - b + pick([10, 100])}`, ok, `${a - b}`); }],
        [S("كم الفرق؟", "How many more?"), () => { const [a, b] = P(); return M(S(`في الحديقة ${a} وردة حمراء و ${b} وردة صفراء. كم يزيد الأحمر على الأصفر؟`, `A garden has ${a} red roses and ${b} yellow roses. How many more red than yellow?`), a - b, [a + b, a - b + 10, b], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(500, 999), b = ri(100, 300), c = ri(10, 99); if (a - b - c < 0) return null; return M(`${a} − ${b} − ${c} = ?`, a - b - c, [a - b, a - b - c + 10, a - b + c], ""); }]
      ]
    };
  });
})();
