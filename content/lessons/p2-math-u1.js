/* p2 math + math_en - chapter 1 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-1-${n}`, false, fn(false)); make(`p2-me-1-${n}`, true, fn(true)); };

  // ===== 1) الجداول والرسوم البيانية =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const SETS = [
      [S("الفاكهة المفضلة", "Favorite fruit"), [[S("تفاح", "apples"), "🍎"], [S("موز", "bananas"), "🍌"], [S("برتقال", "oranges"), "🍊"], [S("فراولة", "strawberries"), "🍓"]]],
      [S("حيوانات الحديقة", "Zoo animals"), [[S("أسود", "lions"), "🦁"], [S("قرود", "monkeys"), "🐒"], [S("فيلة", "elephants"), "🐘"], [S("زرافات", "giraffes"), "🦒"]]],
      [S("الألعاب", "Toys"), [[S("كرات", "balls"), "⚽"], [S("دمى", "dolls"), "🧸"], [S("سيارات", "cars"), "🚗"], [S("طائرات", "planes"), "✈️"]]],
      [S("الرياضة المفضلة", "Favorite sport"), [[S("كرة القدم", "football"), "⚽"], [S("السباحة", "swimming"), "🏊"], [S("الجري", "running"), "🏃"], [S("السلة", "basketball"), "🏀"]]]
    ];
    const data = () => { const [t, cats] = pick(SETS); const v = cats.map(() => ri(2, 9)); if (new Set(v).size < 4) return null; return { t, cats, v }; };
    const tbl = d => `<table><tr><th>${d.t}</th>${d.cats.map(c => `<th>${c[1]} ${c[0]}</th>`).join("")}</tr><tr><td>${S("العدد", "Number")}</td>${d.v.map(x => `<td>${x}</td>`).join("")}</tr></table>`;
    const pic = d => `<table>${d.cats.map((c, i) => `<tr><td>${c[0]}</td><td style="text-align:start">${c[1].repeat(d.v[i])}</td></tr>`).join("")}</table>`;
    const Q = (gen) => () => { const d = data(); return d && gen(d); };
    return {
      title: S("الجداول والرسوم البيانية", "Tables and graphs"),
      intro: S("نجمع المعلومات وننظمها في جدول أو رسم بالصور، فيسهل علينا قراءتها والمقارنة بينها. 📊", "We collect information and organize it in a table or picture graph, so it is easy to read and compare. 📊"),
      sections: [{ icon: "📋", h: S("الجدول", "Tables"), html: S("<p>الجدول ينظّم الأعداد في صفوف وأعمدة. مثال: عدد التلاميذ الذين يحبون كل فاكهة.</p>", "<p>A table organizes numbers in rows and columns. Example: how many pupils like each fruit.</p>") + `<table><tr><th>🍎</th><th>🍌</th><th>🍊</th></tr><tr><td>5</td><td>3</td><td>7</td></tr></table>` },
        { icon: "📊", h: S("الرسم بالصور", "Picture graphs"), html: S("<p>في الرسم بالصور كل صورة تمثل شيئًا واحدًا. نعدّ الصور لنعرف العدد، والصف الأطول هو الأكثر.</p>", "<p>In a picture graph each picture stands for one thing. Count the pictures; the longest row is the most.</p>") }],
      terms: [{ t: S("الجدول", "table"), d: S("تنظيم المعلومات في صفوف وأعمدة", "information in rows and columns") }, { t: S("الرسم البياني", "graph"), d: S("صورة توضح الأعداد", "a picture that shows numbers") }],
      levels: [
        [S("نقرأ الجدول", "Read the table"), Q(d => { const i = ri(0, 3); return M(S(`${tbl(d)} كم عدد ${d.cats[i][0]}؟`, `${tbl(d)} How many ${d.cats[i][0]}?`), d.v[i], d.v.filter((_, k) => k !== i), ""); })],
        [S("نقرأ الرسم بالصور", "Read the picture graph"), Q(d => { const i = ri(0, 3); return M(S(`${pic(d)} كم عدد ${d.cats[i][0]}؟`, `${pic(d)} How many ${d.cats[i][0]}?`), d.v[i], d.v.filter((_, k) => k !== i), S("نعدّ الصور.", "Count the pictures.")); })],
        [S("الأكثر", "The most"), Q(d => { const mx = d.v.indexOf(Math.max(...d.v)); return C(S(`${tbl(d)} أيّها الأكثر؟`, `${tbl(d)} Which has the most?`), [d.cats[mx][0], ...d.cats.filter((_, k) => k !== mx).map(c => c[0])], ""); })],
        [S("الأقل", "The least"), Q(d => { const mn = d.v.indexOf(Math.min(...d.v)); return C(S(`${pic(d)} أيّها الأقل؟`, `${pic(d)} Which has the fewest?`), [d.cats[mn][0], ...d.cats.filter((_, k) => k !== mn).map(c => c[0])], ""); })],
        [S("الفرق", "How many more?"), Q(d => { const [i, j] = shuf([0, 1, 2, 3]).slice(0, 2); const a = Math.max(d.v[i], d.v[j]), b = Math.min(d.v[i], d.v[j]); const big = d.v[i] >= d.v[j] ? i : j, sm = big === i ? j : i; return M(S(`${tbl(d)} كم يزيد عدد ${d.cats[big][0]} على عدد ${d.cats[sm][0]}؟`, `${tbl(d)} How many more ${d.cats[big][0]} than ${d.cats[sm][0]}?`), a - b, [a + b, a, b], `${a} − ${b} = ${a - b}`); })],
        [S("مجموع اثنين", "Total of two"), Q(d => { const [i, j] = shuf([0, 1, 2, 3]).slice(0, 2); return M(S(`${tbl(d)} كم عدد ${d.cats[i][0]} و ${d.cats[j][0]} معًا؟`, `${tbl(d)} How many ${d.cats[i][0]} and ${d.cats[j][0]} altogether?`), d.v[i] + d.v[j], [d.v[i], Math.abs(d.v[i] - d.v[j]) || 1, d.v[i] + d.v[j] + 1], `${d.v[i]} + ${d.v[j]}`); })],
        [S("المجموع الكلي", "Grand total"), Q(d => { const s = d.v.reduce((a, b) => a + b, 0); return M(S(`${pic(d)} كم العدد الكلي؟`, `${pic(d)} What is the total?`), s, [s + 1, s - 1, s + 10], d.v.join(" + ")); })],
        [S("صح أم خطأ؟", "True or false?"), Q(d => { const i = ri(0, 3), ok = rnd() < 0.5, sh = ok ? d.v[i] : d.v[i] + 1; return T(S(`${tbl(d)} عدد ${d.cats[i][0]} هو ${sh}.`, `${tbl(d)} There are ${sh} ${d.cats[i][0]}.`), ok, `${d.v[i]}`); })],
        [S("الترتيب", "Order"), Q(d => { const o = d.cats.map((c, i) => [c[0], d.v[i]]).sort((a, b) => b[1] - a[1]).map(x => x[0]); const p = [o, [o[1], o[0], o[2], o[3]], [o[3], o[2], o[1], o[0]], [o[0], o[2], o[1], o[3]]].map(x => x.join(S(" ، ", ", "))); return C(S(`${tbl(d)} رتّب من الأكثر إلى الأقل:`, `${tbl(d)} Order from most to least:`), p, ""); })],
        [S("التحدي الكبير", "Big challenge"), Q(d => { const i = ri(0, 3), s = d.v.reduce((a, b) => a + b, 0); const shown = d.v.map((x, k) => k === i ? "?" : x); return M(S(`المجموع الكلي ${s}. <table><tr>${d.cats.map(c => `<th>${c[1]} ${c[0]}</th>`).join("")}</tr><tr>${shown.map(x => `<td>${x}</td>`).join("")}</tr></table> ما العدد الناقص؟`, `The total is ${s}. <table><tr>${d.cats.map(c => `<th>${c[1]} ${c[0]}</th>`).join("")}</tr><tr>${shown.map(x => `<td>${x}</td>`).join("")}</tr></table> What is the missing number?`), d.v[i], [d.v[i] + 1, d.v[i] - 1 > 0 ? d.v[i] - 1 : 10, s], `${s} − ${s - d.v[i]}`); })]
      ]
    };
  });
})();
