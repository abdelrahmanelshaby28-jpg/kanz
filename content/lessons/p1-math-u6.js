/* p1 math + math_en - unit 6 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-6-${n}`, false, fn(false)); make(`p1-me-6-${n}`, true, fn(true)); };

  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);
  const SETS = en => en ? [[["apples", "🍎"], ["bananas", "🍌"], ["grapes", "🍇"]], [["cats", "🐱"], ["dogs", "🐶"], ["birds", "🐦"]], [["cars", "🚗"], ["bikes", "🚲"], ["buses", "🚌"]], [["red", "🟥"], ["blue", "🟦"], ["green", "🟩"]], [["football", "⚽"], ["basketball", "🏀"], ["tennis", "🎾"]], [["sunny days", "☀️"], ["rainy days", "🌧️"], ["cloudy days", "☁️"]]]
    : [[["التفاح", "🍎"], ["الموز", "🍌"], ["العنب", "🍇"]], [["القطط", "🐱"], ["الكلاب", "🐶"], ["العصافير", "🐦"]], [["السيارات", "🚗"], ["الدراجات", "🚲"], ["الحافلات", "🚌"]], [["الأحمر", "🟥"], ["الأزرق", "🟦"], ["الأخضر", "🟩"]], [["كرة القدم", "⚽"], ["كرة السلة", "🏀"], ["التنس", "🎾"]], [["الأيام المشمسة", "☀️"], ["الأيام الممطرة", "🌧️"], ["الأيام الغائمة", "☁️"]]];
  const graph = (cats, vals) => `<table style="margin:6px auto;border-collapse:collapse">${cats.map((c, i) => `<tr><td style="padding:2px 8px">${c[0]}</td><td style="letter-spacing:.1em;font-size:1.3em">${c[1].repeat(vals[i])}</td></tr>`).join("")}</table>`;
  const mk = en => { const s = pick(SETS(en)); let v; do { v = [ri(1, 7), ri(1, 7), ri(1, 7)]; } while (new Set(v).size < 3); return { s, v }; };

  // ===== 1) التمثيل بالصور =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("التمثيل بالصور", "Picture graphs"),
      intro: S("نجمع المعلومات ونمثلها بالصور لنعرف بسرعة: كم؟ ومن الأكثر؟ 📊", "We collect information and show it with pictures to see quickly how many and which has the most. 📊"),
      sections: [{ icon: "📊", h: S("مثال", "Example"), html: graph(SETS(en)[0], [4, 2, 5]) + S("<p>كل صورة تعني شيئًا واحدًا.</p>", "<p>Each picture stands for one thing.</p>") }],
      terms: [{ t: S("التمثيل بالصور", "picture graph"), d: S("عرض المعلومات بالصور", "showing data with pictures") }],
      levels: [
        [S("كم العدد؟", "How many?"), () => { const { s, v } = mk(en), i = ri(0, 2); return M(graph(s, v) + S(`كم عدد ${s[i][0]}؟`, `How many ${s[i][0]}?`), v[i], near(v[i], 0, 10), ""); }],
        [S("الأكثر", "The most"), () => { const { s, v } = mk(en); const i = v.indexOf(Math.max(...v)); return C(graph(s, v) + S("أيها الأكثر؟", "Which has the most?"), [s[i][0], ...s.filter((_, k) => k !== i).map(x => x[0]), S("متساوية", "all equal")], ""); }],
        [S("الأقل", "The least"), () => { const { s, v } = mk(en); const i = v.indexOf(Math.min(...v)); return C(graph(s, v) + S("أيها الأقل؟", "Which has the least?"), [s[i][0], ...s.filter((_, k) => k !== i).map(x => x[0]), S("متساوية", "all equal")], ""); }],
        [S("المجموع", "Total"), () => { const { s, v } = mk(en); return M(graph(s, v) + S("كم المجموع كله؟", "How many in all?"), v[0] + v[1] + v[2], near(v[0] + v[1] + v[2], 1, 21), ""); }],
        [S("مجموع اثنين", "Two together"), () => { const { s, v } = mk(en); return M(graph(s, v) + S(`كم ${s[0][0]} و ${s[1][0]} معًا؟`, `How many ${s[0][0]} and ${s[1][0]} together?`), v[0] + v[1], near(v[0] + v[1], 1, 14), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const { s, v } = mk(en), i = ri(0, 2), ok = rnd() < 0.5; return T(graph(s, v) + S(`عدد ${s[i][0]} = ${ok ? v[i] : v[i] + 1}`, `There are ${ok ? v[i] : v[i] + 1} ${s[i][0]}.`), ok, ""); }],
        [S("ماذا تعني الصورة؟", "What does a picture mean?"), () => { const s = pick(SETS(en)), k = ri(1, 20); return C(S(`في التمثيل بالصور، كل ${s[0][1]} تعني:`, `In a picture graph, each ${s[0][1]} stands for:`) + (k > 3 ? "" : ` (${k})`), [S("شيئًا واحدًا", "one thing"), S("عشرة أشياء", "ten things"), S("لا شيء", "nothing"), S("نصف شيء", "half a thing")], ""); }],
        [S("الترتيب", "Order"), () => { const { s, v } = mk(en); const ord = [0, 1, 2].sort((a, b) => v[b] - v[a]); return C(graph(s, v) + S("رتّب من الأكثر إلى الأقل:", "Order from most to least:"), [ord.map(i => s[i][0]).join(" ← "), ord.slice().reverse().map(i => s[i][0]).join(" ← "), [ord[1], ord[0], ord[2]].map(i => s[i][0]).join(" ← "), [ord[0], ord[2], ord[1]].map(i => s[i][0]).join(" ← ")], ""); }],
        [S("اختر التمثيل", "Choose the graph"), () => { const s = pick(SETS(en)); const a = ri(1, 5), b = ri(1, 5); if (a === b) return null; return C(S(`أي تمثيل يوضح: ${s[0][0]} = ${a} و ${s[1][0]} = ${b}؟`, `Which graph shows ${s[0][0]} = ${a} and ${s[1][0]} = ${b}?`), [`${s[0][1].repeat(a)} | ${s[1][1].repeat(b)}`, `${s[0][1].repeat(b)} | ${s[1][1].repeat(a)}`, `${s[0][1].repeat(a + 1)} | ${s[1][1].repeat(b)}`, `${s[0][1].repeat(a)} | ${s[1][1].repeat(b + 1)}`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const { s, v } = mk(en); const mx = Math.max(...v), mn = Math.min(...v); return M(graph(s, v) + S("كم يزيد الأكثر على الأقل؟", "How many more does the most have than the least?"), mx - mn, near(mx - mn, 0, 10), `${mx} − ${mn}`); }]
      ]
    };
  });

  // ===== 2) قراءة البيانات ومقارنتها =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const tally = n => "|".repeat(n);
    return {
      title: S("قراءة البيانات ومقارنتها", "Reading and comparing data"),
      intro: S("نسأل أصدقاءنا ونسجل الإجابات بالعلامات |||| ثم نقارن النتائج. 📝", "We ask our friends, record answers with tally marks |||| and compare the results. 📝"),
      sections: [{ icon: "📝", h: S("علامات العد", "Tally marks"), html: S("<p>كل علامة | تعني صوتًا واحدًا. ||| = 3.</p><p>نسأل: ما فاكهتك المفضلة؟ ثم نعد ونقارن: أيها الأكثر؟ كم الفرق؟</p>", "<p>Each mark | means one vote. ||| = 3.</p><p>We ask: what is your favourite fruit? Then count and compare: which is most? What is the difference?</p>") }],
      terms: [{ t: S("البيانات", "data"), d: S("معلومات نجمعها", "information we collect") }, { t: "|", d: S("علامة عد واحدة", "one tally mark") }],
      levels: [
        [S("علامات العد", "Tally marks"), () => { const n = ri(1, 9), s = pick(SETS(en)); return M(S(`${s[0][1]} ${tally(n)} — كم العدد؟`, `${s[0][1]} ${tally(n)} — how many?`), n, near(n, 0, 10), ""); }],
        [S("كم الفرق؟", "What's the difference?"), () => { const { s, v } = mk(en); const [a, b] = [v[0], v[1]]; return M(graph(s, v) + S(`كم الفرق بين ${s[0][0]} و ${s[1][0]}؟`, `What is the difference between ${s[0][0]} and ${s[1][0]}?`), Math.abs(a - b), near(Math.abs(a - b), 0, 10), ""); }],
        [S("كم أكثر؟", "How many more?"), () => { const { s, v } = mk(en); const i = v.indexOf(Math.max(...v)), j = v.indexOf(Math.min(...v)); return M(graph(s, v) + S(`كم يزيد ${s[i][0]} على ${s[j][0]}؟`, `How many more ${s[i][0]} than ${s[j][0]}?`), v[i] - v[j], near(v[i] - v[j], 0, 10), ""); }],
        [S("الجدول", "Table"), () => { const { s, v } = mk(en), i = ri(0, 2); return M(`<table style="margin:6px auto">${s.map((c, k) => `<tr><td>${c[1]} ${c[0]}</td><td>${tally(v[k])}</td></tr>`).join("")}</table>` + S(`كم صوتًا لـ ${s[i][0]}؟`, `How many votes for ${s[i][0]}?`), v[i], near(v[i], 0, 10), ""); }],
        [S("المجموع", "Total"), () => { const { s, v } = mk(en); return M(`<table style="margin:6px auto">${s.map((c, k) => `<tr><td>${c[1]}</td><td>${tally(v[k])}</td></tr>`).join("")}</table>` + S("كم عدد الأصوات كلها؟", "How many votes in all?"), v[0] + v[1] + v[2], near(v[0] + v[1] + v[2], 1, 21), ""); }],
        [S("الأكثر تفضيلًا", "Favourite"), () => { const { s, v } = mk(en); const i = v.indexOf(Math.max(...v)); return C(`<table style="margin:6px auto">${s.map((c, k) => `<tr><td>${c[1]} ${c[0]}</td><td>${tally(v[k])}</td></tr>`).join("")}</table>` + S("ما الأكثر تفضيلًا؟", "Which is the favourite?"), [s[i][0], ...s.filter((_, k) => k !== i).map(x => x[0]), S("متساوية", "all equal")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const { s, v } = mk(en), ok = rnd() < 0.5; const more = v[0] > v[1]; return T(graph(s, v) + S(`${s[0][0]} أكثر من ${s[1][0]}`, `There are more ${s[0][0]} than ${s[1][0]}.`), more, `${v[0]} ${S("و", "and")} ${v[1]}`); }],
        [S("أضف صوتًا", "Add a vote"), () => { const { s, v } = mk(en), i = ri(0, 2), k = ri(1, 3); return M(graph(s, v) + S(`إذا أضفنا ${k} إلى ${s[i][0]}، يصبح العدد:`, `If we add ${k} to ${s[i][0]}, the number becomes:`), v[i] + k, near(v[i] + k, 0, 12), ""); }],
        [S("كم يحتاج ليتساوى؟", "To make them equal"), () => { const { s, v } = mk(en); const i = v.indexOf(Math.max(...v)), j = v.indexOf(Math.min(...v)); return M(graph(s, v) + S(`كم نضيف إلى ${s[j][0]} ليتساوى مع ${s[i][0]}؟`, `How many must we add to ${s[j][0]} to equal ${s[i][0]}?`), v[i] - v[j], near(v[i] - v[j], 0, 10), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const { s, v } = mk(en); return M(graph(s, v) + S(`كم عدد ${s[0][0]} و ${s[2][0]} معًا ناقص ${s[1][0]}؟`, `How many ${s[0][0]} and ${s[2][0]} together, minus ${s[1][0]}?`), v[0] + v[2] - v[1], near(v[0] + v[2] - v[1], 0, 14), ""); }]
      ]
    };
  });
})();
