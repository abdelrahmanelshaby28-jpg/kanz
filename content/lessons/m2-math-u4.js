/* m2 (prep 2) math + math_en - unit 4 (built by tools/asm8.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`m2-math-4-${n}`, false, fn(false)); make(`m2-me-4-${n}`, true, fn(true)); };

  // جدول تكراري ذو مجموعات: start, width, freqs
  const mk = () => { const st = pick([0, 5, 10, 20]), w = pick([5, 10]), fr = Array.from({ length: 5 }, () => ri(2, 15)); return { st, w, fr, n: fr.reduce((a, b) => a + b, 0) }; };
  const tbl = (t, en) => `<table style="direction:ltr;margin:6px auto"><tr><th>${en ? "Groups" : "المجموعات"}</th>${t.fr.map((_, i) => `<th>${t.st + i * t.w} −</th>`).join("")}<th>${en ? "Total" : "المجموع"}</th></tr><tr><th>${en ? "Frequency" : "التكرار"}</th>${t.fr.map(x => `<td>${x}</td>`).join("")}<td>${t.n}</td></tr></table>`;
  const cum = (t, k) => t.fr.slice(0, k).reduce((a, b) => a + b, 0); // عدد القيم الأقل من الحد st + k*w
  const r2 = x => Math.round(x * 100) / 100;

  // ===== 1) الجدول التكراري المتجمع الصاعد =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الجدول التكراري المتجمع الصاعد وتمثيله بيانيًا", "Ascending cumulative frequency tables and graphs"),
      intro: S("التكرار المتجمع الصاعد يخبرنا كم قيمة تقل عن حد معين. 📈", "The ascending cumulative frequency tells us how many values are below a given limit. 📈"),
      sections: [{ icon: "📈", h: S("طريقة العمل", "How it works"), html: S("<p>نكتب الحدود العليا «أقل من 10، أقل من 20، …» ونجمع التكرارات تدريجيًا. آخر قيمة = مجموع التكرارات.</p><p>نمثله بـ<b>منحنى</b> المحور الأفقي فيه الحدود العليا والرأسي التكرار المتجمع، ويبدأ من الصفر.</p><p>«10 −» تعني من 10 إلى أقل من 20 (إذا كان طول المجموعة 10).</p>", "<p>Write the upper limits “less than 10, less than 20, …” and add the frequencies step by step. The last value = the total frequency.</p><p>We draw it as a <b>curve</b>: upper limits on the horizontal axis, cumulative frequency on the vertical axis, starting from zero.</p><p>“10 −” means from 10 to less than 20 (when the class width is 10).</p>") }],
      terms: [{ t: S("التكرار المتجمع الصاعد", "ascending cumulative frequency"), d: S("عدد القيم الأقل من حد معين", "the number of values less than a limit") }],
      levels: [
        [S("أقل من الحد الثاني", "Less than the 2nd limit"), () => { const t = mk(); return M(`${tbl(t, en)}` + S(`عدد القيم الأقل من ${t.st + 2 * t.w} =`, `How many values are less than ${t.st + 2 * t.w}?`), cum(t, 2), [t.fr[1], cum(t, 3), t.fr[0]], `${t.fr[0]} + ${t.fr[1]}`); }],
        [S("أقل من الحد الثالث", "Less than the 3rd limit"), () => { const t = mk(); return M(`${tbl(t, en)}` + S(`التكرار المتجمع الصاعد المقابل لـ «أقل من ${t.st + 3 * t.w}» =`, `The ascending cumulative frequency for “less than ${t.st + 3 * t.w}” =`), cum(t, 3), [cum(t, 2), t.fr[2], cum(t, 4)], ""); }],
        [S("آخر قيمة", "The last value"), () => { const t = mk(); return M(`${tbl(t, en)}` + S(`آخر قيمة في الجدول المتجمع الصاعد =`, `The last value of the ascending cumulative table =`), t.n, [t.fr[4], cum(t, 4), t.n + t.fr[0]], S("= مجموع التكرارات", "= the total frequency")); }],
        [S("الأكبر من أو يساوي", "At least"), () => { const t = mk(); const k = ri(1, 4); return M(`${tbl(t, en)}` + S(`عدد القيم التي ≥ ${t.st + k * t.w} =`, `How many values are ≥ ${t.st + k * t.w}?`), t.n - cum(t, k), [cum(t, k), t.n - cum(t, k) + t.fr[k - 1], t.n], `${t.n} − ${cum(t, k)}`); }],
        [S("من المتجمع إلى التكرار", "From cumulative to frequency"), () => { const a = ri(3, 20), b = a + ri(2, 15), g = pick([10, 20, 30]); return M(S(`في جدول متجمع صاعد: «أقل من ${g}» = ${a} ، «أقل من ${g + 10}» = ${b}. تكرار المجموعة ${g} − =`, `In an ascending cumulative table: “less than ${g}” = ${a}, “less than ${g + 10}” = ${b}. The frequency of the group ${g} − =`), b - a, [a + b, b, a], `${b} − ${a}`); }],
        [S("معنى المجموعة", "Meaning of a group"), () => { const w = pick([5, 10, 20]), s = ri(1, 9) * w; return C(S(`إذا كان طول المجموعة ${w} فإن المجموعة «${s} −» تعني:`, `If the class width is ${w}, the group “${s} −” means:`), [S(`من ${s} إلى أقل من ${s + w}`, `from ${s} to less than ${s + w}`), S(`أقل من ${s}`, `less than ${s}`), S(`من ${s - w} إلى ${s}`, `from ${s - w} to ${s}`), S(`أكبر من ${s + w}`, `more than ${s + w}`)], ""); }],
        [S("النسبة المئوية", "Percentage"), () => { const t = mk(); const k = ri(1, 4); const p = r2(cum(t, k) / t.n * 100); return C(`${tbl(t, en)}` + S(`النسبة المئوية للقيم الأقل من ${t.st + k * t.w} ≈`, `The percentage of values less than ${t.st + k * t.w} ≈`), [`${p}%`, `${r2(100 - p)}%`, `${cum(t, k)}%`, `${r2(t.fr[k - 1] / t.n * 100)}%`].filter((x, i, A) => A.indexOf(x) === i).concat([`${r2(p + 10)}%`]).slice(0, 4), `${cum(t, k)} ÷ ${t.n} × 100`); }],
        [S("المنحنى", "The curve"), () => { const t = mk(); const q = ri(0, 1); return C(`${tbl(t, en)}` + (q ? S("المحور الرأسي في منحنى التكرار المتجمع الصاعد يمثل:", "The vertical axis of the ascending cumulative curve shows:") : S(`أول نقطة في منحنى التكرار المتجمع الصاعد لهذا الجدول هي:`, `The first point of this table's ascending cumulative curve is:`)), q ? [S("التكرار المتجمع", "the cumulative frequency"), S("الحدود العليا", "the upper limits"), S("مراكز المجموعات", "the class midpoints"), S("الوسط الحسابي", "the mean")] : [`(${t.st}, 0)`, `(${t.st}, ${t.fr[0]})`, `(${t.st + t.w}, 0)`, `(0, ${t.st})`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const t = mk(), ok = rnd() < 0.5; return T(`${tbl(t, en)}` + S(`عدد القيم الأقل من ${t.st + 4 * t.w} = ${ok ? cum(t, 4) : t.fr[3]}`, `The number of values less than ${t.st + 4 * t.w} is ${ok ? cum(t, 4) : t.fr[3]}`), ok || cum(t, 4) === t.fr[3], `${cum(t, 4)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const t = mk(); const k = ri(0, 4); const fr = t.fr.slice(); const miss = fr[k]; fr[k] = "k"; return M(`<table style="direction:ltr;margin:6px auto"><tr>${fr.map((_, i) => `<th>${t.st + i * t.w} −</th>`).join("")}<th>Σ</th></tr><tr>${fr.map(x => `<td>${x}</td>`).join("")}<td>${t.n}</td></tr></table>` + S("أوجد قيمة k", "Find k"), miss, [miss + 1, t.n - miss, miss + 2], `${t.n} − (${t.fr.filter((_, i) => i !== k).join(" + ")})`); }]
      ]
    };
  });

  // ===== 2) مقاييس النزعة المركزية للجدول ذي المجموعات =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const mid = (t, i) => t.st + i * t.w + t.w / 2;
    const sxf = t => t.fr.reduce((a, f, i) => a + f * mid(t, i), 0);
    return {
      title: S("مقاييس النزعة المركزية للجدول التكراري ذي المجموعات", "Measures of central tendency for grouped data"),
      intro: S("نحسب الوسط الحسابي لجدول ذي مجموعات باستخدام مراكز المجموعات. ⚖️", "We find the mean of grouped data using the class midpoints. ⚖️"),
      sections: [{ icon: "⚖️", h: S("الوسط الحسابي", "The mean"), html: S("<ol><li>مركز المجموعة = (الحد الأدنى + الحد الأعلى) ÷ 2.</li><li>نضرب كل مركز في تكراره: x × f.</li><li>الوسط الحسابي = Σ(x × f) ÷ Σf.</li></ol><p><b>المنوال</b>: يقع في المجموعة ذات أكبر تكرار. <b>الوسيط</b>: ترتيبه = Σf ÷ 2 ونقرأه من المنحنى المتجمع الصاعد.</p>", "<ol><li>Class midpoint = (lower limit + upper limit) ÷ 2.</li><li>Multiply each midpoint by its frequency: x × f.</li><li>Mean = Σ(x × f) ÷ Σf.</li></ol><p><b>Mode</b>: in the class with the highest frequency. <b>Median</b>: its position is Σf ÷ 2, read from the ascending cumulative curve.</p>") }],
      terms: [{ t: S("مركز المجموعة", "class midpoint"), d: S("منتصف المجموعة", "the middle of a class") }, { t: S("الوسط الحسابي", "mean"), d: "Σ(x × f) ÷ Σf" }],
      levels: [
        [S("مركز المجموعة", "Class midpoint"), () => { const a = ri(0, 18) * 5, w = pick([4, 6, 10, 20]); return M(S(`مركز المجموعة «${a} −» التي طولها ${w} =`, `The midpoint of the class “${a} −” with width ${w} =`), a + w / 2, [a + w, a, a + w / 4 === Math.floor(a + w / 4) ? a + w / 4 : a + w - 1], `(${a} + ${a + w}) ÷ 2`); }],
        [S("مجموع التكرارات", "Total frequency"), () => { const t = mk(); return M(tbl({ ...t, n: "?" }, en) + S("Σf =", "Σf ="), t.n, [t.n - t.fr[0], t.n + 5, cum(t, 4)], ""); }],
        [S("الوسط من المجاميع", "Mean from sums"), () => { const n = pick([10, 20, 25, 40, 50]), m = ri(8, 60); return M(S(`إذا كان Σ(x × f) = ${n * m} و Σf = ${n} فإن الوسط الحسابي =`, `If Σ(x × f) = ${n * m} and Σf = ${n}, the mean =`), m, [n * m - n, m * 2, m + n], `${n * m} ÷ ${n}`); }],
        [S("ناتج x × f", "x × f"), () => { const t = mk(), i = ri(0, 4); return M(tbl(t, en) + S(`حاصل ضرب مركز المجموعة «${t.st + i * t.w} −» في تكرارها =`, `The midpoint of “${t.st + i * t.w} −” times its frequency =`), mid(t, i) * t.fr[i], [(t.st + i * t.w) * t.fr[i], mid(t, i) + t.fr[i], mid(t, i) * t.fr[i] + t.fr[i]], `${mid(t, i)} × ${t.fr[i]}`); }],
        [S("Σ(x × f)", "Σ(x × f)"), () => { const t = mk(); return M(tbl(t, en) + "Σ(x × f) =", sxf(t), [sxf(t) + t.n, sxf(t) - t.w * 5, t.n * mid(t, 2)].filter(x => x !== sxf(t)), ""); }],
        [S("الوسط الحسابي", "The mean"), () => { const t = mk(); const m = r2(sxf(t) / t.n); return C(tbl(t, en) + S("الوسط الحسابي ≈", "The mean ≈"), [m, r2(m + t.w / 2), r2(sxf(t) / 5), r2(m - t.w)].map(String).filter((x, i, A) => A.indexOf(x) === i).concat([String(r2(m + 1))]).slice(0, 4), `${sxf(t)} ÷ ${t.n}`); }],
        [S("مجموعة المنوال", "The modal class"), () => { const t = mk(); const mx = Math.max(...t.fr); if (t.fr.filter(x => x === mx).length > 1) return null; const i = t.fr.indexOf(mx); return C(tbl(t, en) + S("المنوال يقع في المجموعة:", "The mode lies in the class:"), [`${t.st + i * t.w} −`, ...t.fr.map((_, j) => `${t.st + j * t.w} −`).filter((_, j) => j !== i).slice(0, 3)], S("أكبر تكرار", "highest frequency")); }],
        [S("ترتيب الوسيط", "Median position"), () => { const n = ri(5, 60) * 2; return M(S(`مجموع التكرارات ${n}. ترتيب الوسيط =`, `The total frequency is ${n}. The position of the median =`), n / 2, [n, n / 2 + 1, n / 4 === Math.floor(n / 4) ? n / 4 : n / 2 + 2], `${n} ÷ 2`); }],
        [S("مجموعة الوسيط", "The median class"), () => { const t = mk(); const h = t.n / 2; let i = 0; while (cum(t, i + 1) < h) i++; if (cum(t, i + 1) === h) return null; return C(tbl(t, en) + S("الوسيط يقع في المجموعة:", "The median lies in the class:"), [`${t.st + i * t.w} −`, ...t.fr.map((_, j) => `${t.st + j * t.w} −`).filter((_, j) => j !== i).slice(0, 3)], S(`ترتيبه ${h}`, `position ${h}`)); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = pick([10, 20, 25, 40]), m = ri(10, 50), k = ri(1, 9); return M(S(`الوسط الحسابي لـ ${n} قيمة = ${m}. إذا أضفنا ${k} لكل قيمة يصبح الوسط =`, `The mean of ${n} values is ${m}. If we add ${k} to every value, the new mean =`), m + k, [m, m + k * n, m * k], ""); }]
      ]
    };
  });
})();
