/* p2 math + math_en - chapter 5 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-5-${n}`, false, fn(false)); make(`p2-me-5-${n}`, true, fn(true)); };

  // ===== وحدات الطول =====
  both(1, en => {
    const S = (a, e) => en ? e : a, cm = S("سم", "cm"), m = S("م", "m");
    const ruler = (len) => `<svg width="${len * 14 + 30}" height="48" style="display:block;margin:6px auto;direction:ltr"><rect x="10" y="4" width="${len * 14}" height="12" rx="6" fill="#43a047"/>${Array.from({ length: len + 1 }, (_, i) => `<line x1="${10 + i * 14}" y1="24" x2="${10 + i * 14}" y2="${i % 5 ? 32 : 36}" stroke="#555"/><text x="${10 + i * 14}" y="46" font-size="9" text-anchor="middle">${i}</text>`).join("")}<line x1="10" y1="24" x2="${10 + len * 14}" y2="24" stroke="#555"/></svg>`;
    const THINGS = en ? [["a classroom", "m"], ["a pencil", "cm"], ["a football field", "m"], ["an eraser", "cm"], ["a bus", "m"], ["a spoon", "cm"], ["a road", "m"], ["a notebook", "cm"], ["a swimming pool", "m"], ["a crayon", "cm"]] : [["طول الفصل", "m"], ["طول القلم", "cm"], ["طول ملعب الكرة", "m"], ["طول الممحاة", "cm"], ["طول الأتوبيس", "m"], ["طول الملعقة", "cm"], ["طول الطريق", "m"], ["طول الكراسة", "cm"], ["طول حمام السباحة", "m"], ["طول قلم التلوين", "cm"]];
    return {
      title: S("وحدات الطول: السنتيمتر والمتر", "Length: centimeters and meters"),
      intro: S("نقيس الأشياء الصغيرة بالسنتيمتر، والأشياء الكبيرة بالمتر. 📏", "We measure small things in centimeters and big things in meters. 📏"),
      sections: [{ icon: "📏", h: S("السنتيمتر والمتر", "Centimeter and meter"), html: S("<ul><li>المتر = 100 سنتيمتر.</li><li>نقيس بالمسطرة ونبدأ دائمًا من الصفر.</li><li>القلم والممحاة بالسنتيمتر (سم)، والفصل والملعب بالمتر (م).</li></ul>", "<ul><li>1 meter = 100 centimeters.</li><li>Measure with a ruler and always start at zero.</li><li>A pencil or eraser in centimeters (cm); a classroom or field in meters (m).</li></ul>") + ruler(8) + S("<p style='text-align:center'>طول الشريط 8 سم</p>", "<p style='text-align:center'>The strip is 8 cm long</p>") }],
      terms: [{ t: S("سم", "cm"), d: S("سنتيمتر", "centimeter") }, { t: S("م", "m"), d: S("متر = 100 سم", "meter = 100 cm") }],
      levels: [
        [S("نقيس بالمسطرة", "Measure with a ruler"), () => { const L = ri(2, 15); return M(S(`كم طول الشريط؟ ${ruler(L)}`, `How long is the strip? ${ruler(L)}`), L, [L + 1, L - 1, L + 2], `${L} ${cm}`); }],
        [S("الوحدة المناسبة", "Choose the unit"), () => { const [t, u] = pick(THINGS); return C(S(`نقيس ${t} بـ:`, `We measure ${t} in:`), [u === "m" ? S("المتر", "meters") : S("السنتيمتر", "centimeters"), u === "m" ? S("السنتيمتر", "centimeters") : S("المتر", "meters"), S("اللتر", "liters"), S("الكيلوجرام", "kilograms")], ""); }],
        [S("متر إلى سنتيمتر", "Meters to centimeters"), () => { const n = ri(1, 15); return M(S(`${n} ${m} = كم ${cm}؟`, `${n} m = how many cm?`), n * 100, [n * 10, n + 100, n * 1000], `${n} × 100`); }],
        [S("سنتيمتر إلى متر", "Centimeters to meters"), () => { const n = ri(1, 15); return M(S(`${n * 100} ${cm} = كم ${m}؟`, `${n * 100} cm = how many m?`), n, [n * 10, n * 100, n + 1], ""); }],
        [S("نجمع الأطوال", "Add lengths"), () => { const a = ri(5, 50), b = ri(5, 49); return M(S(`${a} ${cm} + ${b} ${cm} = ؟`, `${a} cm + ${b} cm = ?`), a + b, [a + b + 10, a + b - 1, a + b + 1], ""); }],
        [S("نطرح الأطوال", "Subtract lengths"), () => { const a = ri(30, 99), b = ri(5, a - 1); return M(S(`${a} ${cm} − ${b} ${cm} = ؟`, `${a} cm − ${b} cm = ?`), a - b, [a + b, a - b + 10, a - b + 1], ""); }],
        [S("المقارنة", "Compare"), () => { const n = ri(1, 4), c = pick([50, 90, 100, 150, 200, 300, 450]); const A = n * 100; const s = A > c ? ">" : A < c ? "<" : "="; return C(S(`${n} ${m} □ ${c} ${cm}`, `${n} m □ ${c} cm`), [s, ...[">", "<", "="].filter(x => x !== s), "+"], `${A} ${cm}`); }],
        [S("الأطول", "The longest"), () => { const v = shuf([12, 25, 38, 47, 56, 63, 71, 89]).slice(0, 4); const mx = Math.max(...v); return C(S(`أيّها الأطول؟`, `Which is the longest?`) + ` (${v.join(", ")})`, [mx, ...v.filter(x => x !== mx)].map(x => `${x} ${cm}`), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(1, 9), ok = rnd() < 0.5; return T(S(`${n} ${m} = ${ok ? n * 100 : n * 10} ${cm}`, `${n} m = ${ok ? n * 100 : n * 10} cm`), ok, `${n * 100} ${cm}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(20, 60), b = ri(10, 40); return M(S(`طول قلم ${a} ${cm}، وطول مسطرة أطول منه بـ ${b} ${cm}. كم طول المسطرة؟`, `A pencil is ${a} cm long. A ruler is ${b} cm longer. How long is the ruler?`), a + b, [a - b > 0 ? a - b : a + 1, a, b], `${a} + ${b}`); }]
      ]
    };
  });
})();
