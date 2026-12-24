/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-en-20":"Page 92","kg1-en-21":"Page 93","kg1-en-22":"Page 88"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { if (s[i].html.indexOf('class="pg"') < 0) { s[i].html += '<p class="pg">📄 ' + PG[o.id] + '</p>'; } break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* مراجعات نهاية الكتاب: صفحة ٩١ عربي، وصفحتا ٩٢ و٩٣ إنجليزي، وصفحة Show and Tell.
   مبني على صفحات كتاب الوزارة: نشاطا ص ٩١، «Circle the correct letter then trace» ص ٩٢،
   «Count and circle the number» ص ٩٣، و«This is my family tree» ص ٨٨. */
(() => {
  let seed = 91293;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const pick = (arr, n, ...not) => shuf(arr.filter(x => !not.includes(x))).slice(0, n);
  const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const arA = ["أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "هـ", "و", "ي"];
  const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const numOpts = (n, A) => { const f = x => A ? ar(x) : String(x); const s = [f(n)]; let k = 1; while (s.length < 4) { s.push(f(n + k)); if (s.length < 4) s.push(f(Math.max(0, n - k))); k++; } return s; };
  function opt4(correct, pool) {
    const out = [correct];
    for (const x of shuf(pool)) { if (out.length >= 4) break; if (!out.includes(x)) out.push(x); }
    let k = 0; while (out.length < 4) out.push("option " + (++k));
    return out;
  }
  function build(pools) {
    const seen = new Set();
    const clean = pools.map(p => [p[0], p[1].filter(q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); return true; })]);
    const levels = clean.slice(0, 10).map(p => ({ name: p[0], questions: p[1].slice(0, 10) }));
    const left = [];
    clean.forEach(p => p[1].slice(10).forEach(q => left.push(q)));
    levels.forEach(lv => { while (lv.questions.length < 10 && left.length) lv.questions.push(left.shift()); });
    levels.forEach((lv, i) => { if (i === 9) lv.name = "التحدي الكبير"; });
    return levels;
  }
  function ensure(pools, fns, min) {
    const seen = new Set();
    pools.forEach(p => p[1].forEach(q => seen.add(q.q)));
    let total = seen.size;
    for (const fn of fns) {
      if (total >= (min || 140)) break;
      for (const q of fn()) {
        if (seen.has(q.q)) continue;
        seen.add(q.q); total++; pools[pools.length - 1][1].push(q);
      }
    }
  }
  const q4 = (q, correct, wrong, exp) => C(q, opt4(correct, wrong), exp);
  const padWords = list => [
    () => list.map(w => q4(`What is the first letter of "${w}"?`, w[0].toUpperCase(), pick(ALPHA.filter(x => x !== w[0].toUpperCase()), 3), `"${w}" starts with ${w[0].toUpperCase()}.`)),
    () => list.map(w => q4(`What is the last letter of "${w}"?`, w[w.length - 1].toUpperCase(), pick(ALPHA.filter(x => x !== w[w.length - 1].toUpperCase()), 3), `"${w}" ends with ${w[w.length - 1].toUpperCase()}.`)),
    () => list.map(w => q4(`How many letters are in "${w}"?`, String(w.length), ["2", "3", "4", "5", "6", "7", "8", "9", "10"].filter(n => n !== String(w.length)), `"${w}" has ${w.length} letters.`)),
    () => list.map(w => q4(`Complete the word: _${w.slice(1)}`, w[0].toUpperCase(), pick(ALPHA.filter(x => x !== w[0].toUpperCase()), 3), `"${w}" starts with ${w[0].toUpperCase()}.`)),
    () => list.map(w => T(`"${w}" is a word from this lesson.`, true, `Yes, "${w}".`)),
    () => list.map(w => q4(`Which word has ${w.length} letters?`, w, pick(list, 3, w), `"${w}" has ${w.length} letters.`)),
    () => list.map(w => q4(`Which word starts with ${w[0].toUpperCase()}?`, w, pick(list, 3, w), `"${w}" starts with ${w[0].toUpperCase()}.`)),
    () => list.slice(0, 6).map(w => q4(`Which word is longer: "${w}" or "${list[list.length - 1]}"?`, w.length >= list[list.length - 1].length ? w : list[list.length - 1], [w, list[list.length - 1]].filter(x => x !== (w.length >= list[list.length - 1].length ? w : list[list.length - 1])), `The longer word is "${w.length >= list[list.length - 1].length ? w : list[list.length - 1]}".`)),
    () => list.map(w => q4(`Which word do we read here: "${w}"?`, w, pick(list, 3, w), `It is "${w}".`))
  ];

  /* ================= عربي: مراجعة ص ٩١ ================= */
  (() => {
    const PAIRS = [["دب", "🐻", "أ", "أسد", "🦁"], ["موز", "🍌", "م", "خيار", "🥒"], ["جمل", "🐪", "ح", "حصان", "🐎"], ["ديك", "🐓", "د", "عنب", "🍇"]];
    const MATCH = [["بطة", "🦆", "ب"], ["خس", "🥬", "خ"], ["سمكة", "🐟", "س"], ["نجمة", "⭐", "ن"]];
    const ALLW = ["دب", "أسد", "موز", "خيار", "جمل", "حصان", "ديك", "عنب", "بطة", "خس", "سمكة", "نجمة"];
    const P = [];
    const p1 = [];
    PAIRS.forEach(p => p1.push(q4(`أيّ صورة تبدأ بحرف ( ${p[2]} ): ${p[1]} ${p[0]} أم ${p[4]} ${p[3]}؟`, p[0], [p[3], ...pick(arA.filter(x => x !== p[2]), 2)], `«${p[0]}» تبدأ بحرف ( ${p[2]} ).`)));
    P.push(["ضع دائرة حول الصورة المناسبة", p1]);
    const p2 = [];
    PAIRS.forEach(p => {
      p2.push(q4(`ما الحرف الأول في «${p[0]}» ${p[1]}؟`, p[2], pick(arA.filter(x => x !== p[2]), 3), `«${p[0]}» تبدأ بحرف ( ${p[2]} ).`));
      p2.push(q4(`ما الحرف الأول في «${p[3]}» ${p[4]}؟`, p[3][0], pick(arA.filter(x => x !== p[3][0]), 3), `«${p[3]}» تبدأ بحرف ( ${p[3][0]} ).`));
      p2.push(T(`«${p[3]}» تبدأ بحرف ( ${p[2]} ).`, false, `خطأ: «${p[3]}» تبدأ بحرف ( ${p[3][0]} ).`));
    });
    P.push(["أنطق وأختار", p2]);
    const p3 = [];
    MATCH.forEach(m => {
      p3.push(q4(`بأيّ حرف تبدأ «${m[0]}» ${m[1]}؟`, m[2], pick(arA.filter(x => x !== m[2]), 3), `«${m[0]}» تبدأ بحرف ( ${m[2]} ).`));
      p3.push(q4(`أيّ صورة نصلها بحرف ( ${m[2]} )؟`, m[0], pick(MATCH.filter(x => x[2] !== m[2]), 3).map(x => x[0]), `حرف ( ${m[2]} ) مع «${m[0]}».`));
    });
    P.push(["أصل الصورة بالحرف", p3]);
    const p4 = [];
    MATCH.forEach(m => {
      const i = m[0].indexOf(m[2]);
      const pos = i === 0 ? "أول" : (i === m[0].length - 1 ? "آخر" : "وسط");
      p4.push(q4(`أين حرف ( ${m[2]} ) في «${m[0]}» ${m[1]}؟`, pos, ["أول", "وسط", "آخر", "ليست في الكلمة"].filter(x => x !== pos), `حرف ( ${m[2]} ) في «${m[0]}» في ${pos} الكلمة.`));
    });
    PAIRS.forEach(p => {
      const w = p[0], l = p[2], i = w.indexOf(l);
      const pos = i === 0 ? "أول" : (i === w.length - 1 ? "آخر" : "وسط");
      p4.push(q4(`أين حرف ( ${l} ) في «${w}» ${p[1]}؟`, pos, ["أول", "وسط", "آخر", "ليست في الكلمة"].filter(x => x !== pos), `حرف ( ${l} ) في «${w}» في ${pos} الكلمة.`));
    });
    P.push(["الحرف في الكلمة", p4]);
    const p5 = [];
    ALLW.forEach(w => p5.push(q4(`كم حرفًا في «${w}»؟`, numOpts([...w].length, true), [], `«${w}» عدد حروفها ${ar([...w].length)}.`)));
    P.push(["عدد حروف الكلمة", p5]);
    const p6 = [];
    PAIRS.forEach(p => { p6.push(q4(`ما هذه الصورة؟ ${p[1]}`, p[0], pick(ALLW, 3, p[0]), `الصورة «${p[0]}».`)); p6.push(q4(`ما هذه الصورة؟ ${p[4]}`, p[3], pick(ALLW, 3, p[3]), `الصورة «${p[3]}».`)); });
    MATCH.forEach(m => p6.push(q4(`ما هذه الصورة؟ ${m[1]}`, m[0], pick(ALLW, 3, m[0]), `الصورة «${m[0]}».`)));
    P.push(["الكلمة والصورة", p6]);
    const p7 = [];
    ALLW.forEach(w => p7.push(q4(`أكمل الحرف الأول: (…)${w.slice(1)}`, w[0], pick(arA.filter(x => x !== w[0]), 3), `«${w}» أولها ( ${w[0]} ).`)));
    P.push(["الحرف الناقص", p7]);
    P.push(["صح أم خطأ؟", [
      T("«دب» تبدأ بحرف الدال.", true, "صح."),
      T("«أسد» تبدأ بحرف الألف.", true, "صح."),
      T("«موز» تبدأ بحرف الحاء.", false, "خطأ: تبدأ بالميم."),
      T("«خيار» تبدأ بحرف الخاء.", true, "صح."),
      T("«جمل» تبدأ بحرف الجيم.", true, "صح."),
      T("«حصان» تبدأ بحرف الحاء.", true, "صح."),
      T("«دجاجة» تبدأ بحرف العين.", false, "خطأ: تبدأ بالدال."),
      T("«عنب» تبدأ بحرف العين.", true, "صح."),
      T("«بطة» تبدأ بحرف الباء.", true, "صح."),
      T("«سمكة» تبدأ بحرف الشين.", false, "خطأ: تبدأ بالسين."),
      T("«نجمة» تبدأ بحرف النون.", true, "صح."),
      T("«خس» تبدأ بحرف الخاء.", true, "صح.")
    ]]);
    P.push(["أيّ كلمة لا تنتمي؟", [
      q4("أيّ كلمة لا تبدأ بحرف ( أ )؟", "دب", ["أسد", "أرنب", "أذن"], "«دب» تبدأ بالدال."),
      q4("أيّ كلمة لا تبدأ بحرف ( م )؟", "خيار", ["موز", "مفتاح", "مدرسة"], "«خيار» تبدأ بالخاء."),
      q4("أيّ كلمة لا تبدأ بحرف ( ح )؟", "جمل", ["حصان", "حوت", "حذاء"], "«جمل» تبدأ بالجيم."),
      q4("أيّ كلمة لا تبدأ بحرف ( د )؟", "عنب", ["ديك", "دب", "دلو"], "«عنب» تبدأ بالعين."),
      q4("أيّ كلمة لا تبدأ بحرف ( ب )؟", "سمكة", ["بطة", "باب", "بالون"], "«سمكة» تبدأ بالسين."),
      q4("أيّ كلمة لا تبدأ بحرف ( س )؟", "نجمة", ["سمكة", "سحابة", "ساعة"], "«نجمة» تبدأ بالنون."),
      q4("أيّ كلمة لا تبدأ بحرف ( ن )؟", "خس", ["نجمة", "نحلة", "نظارة"], "«خس» تبدأ بالخاء."),
      q4("أيّ كلمة لا تبدأ بحرف ( خ )؟", "بطة", ["خس", "خبز", "خروف"], "«بطة» تبدأ بالباء.")
    ]]);
    P.push(["التحدي الكبير", []]);
    ensure(P, [
      () => ALLW.map(w => q4(`أيّ كلمة نقرأها هنا: ${w}؟`, w, pick(ALLW, 3, w), `الكلمة «${w}».`)),
      () => ALLW.map(w => T(`«${w}» من كلمات هذه المراجعة.`, true, "صح."))
    ], 140);
    void 0
  })();

  /* ================= إنجليزي: مراجعة ص ٩٢ ================= */
  (() => {
    const ITEMS = [["cap", "🧢", "C", "E"], ["night", "🌙", "N", "A"], ["dress", "👗", "D", "R"], ["pants", "👖", "P", "M"]];
    const WORDS = ITEMS.map(x => x[0]);
    const BANK = ["cap", "night", "dress", "pants", "school", "toys", "turtle", "nest", "cloud", "mom", "man", "mud", "kiwi", "kick", "kite", "desk", "sun", "star"];
    const P = [];
    const p1 = [];
    ITEMS.forEach(it => p1.push(q4(`Which letter does "${it[0]}" ${it[1]} start with: ${it[2]} or ${it[3]}?`, it[2], [it[3], ...pick(ALPHA.filter(x => x !== it[2] && x !== it[3]), 2)], `"${it[0]}" starts with ${it[2]}.`)));
    P.push(["Circle the correct letter", p1]);
    const p2 = [];
    ITEMS.forEach(it => p2.push(q4(`What is the first letter of "${it[0]}" ${it[1]}?`, it[2], pick(ALPHA.filter(x => x !== it[2]), 3), `"${it[0]}" starts with ${it[2]}.`)));
    P.push(["First letter", p2]);
    const p3 = [];
    ITEMS.forEach(it => {
      p3.push(q4(`Which is the small letter of ${it[2]}?`, it[2].toLowerCase(), [it[3].toLowerCase(), ...pick(ALPHA.filter(x => x !== it[2] && x !== it[3]).map(x => x.toLowerCase()), 2)], `${it[2]} ${it[2].toLowerCase()}.`));
      p3.push(q4(`Which is the capital letter of ${it[2].toLowerCase()}?`, it[2], [it[3], ...pick(ALPHA.filter(x => x !== it[2] && x !== it[3]), 2)], `${it[2].toLowerCase()} ${it[2]}.`));
    });
    P.push(["Big and small letter", p3]);
    const p4 = [];
    ITEMS.forEach(it => {
      p4.push(q4(`Complete the word: _${it[0].slice(1)} ${it[1]}`, it[2], [it[3], ...pick(ALPHA.filter(x => x !== it[2] && x !== it[3]), 2)], `"${it[0]}" starts with ${it[2]}.`));
      p4.push(q4(`How many letters are in "${it[0]}"?`, String(it[0].length), ["2", "3", "4", "5", "6"].filter(n => n !== String(it[0].length)), `"${it[0]}" has ${it[0].length} letters.`));
    });
    P.push(["Trace and say", p4]);
    P.push(["Letter sounds", [
      q4("Which word starts with C?", "cap", ["dress", "night", "pants"], "Cap starts with C."),
      q4("Which word starts with N?", "night", ["cap", "dress", "pants"], "Night starts with N."),
      q4("Which word starts with D?", "dress", ["cap", "night", "pants"], "Dress starts with D."),
      q4("Which word starts with P?", "pants", ["cap", "night", "dress"], "Pants starts with P."),
      q4("Which picture shows something you wear on your head?", "cap 🧢", ["dress 👗", "pants 👖", "night 🌙"], "A cap goes on your head."),
      q4("Which picture shows something you see at night?", "night 🌙", ["cap 🧢", "dress 👗", "pants 👖"], "At night we see the moon."),
      q4("Which one is a dress?", "👗", ["🧢", "👖", "🌙"], "👗 is a dress."),
      q4("Which one is pants?", "👖", ["🧢", "👗", "🌙"], "👖 is pants.")
    ]]);
    P.push(["True or false?", [
      T('"Cap" starts with C.', true, "True."),
      T('"Night" starts with N.', true, "True."),
      T('"Dress" starts with R.', false, "False: it starts with D."),
      T('"Pants" starts with P.', true, "True."),
      T('"Cap" starts with E.', false, "False: it starts with C."),
      T('"Night" starts with A.', false, "False: it starts with N."),
      T('"Dress" starts with D.', true, "True."),
      T('"Pants" starts with M.', false, "False: it starts with P."),
      T("A cap is something we wear.", true, "True."),
      T("Pants are something we wear.", true, "True.")
    ]]);
    const p5 = [];
    ITEMS.forEach(it => {
      const i = ALPHA.indexOf(it[2]);
      if (i < 25) p5.push(q4(`Which letter comes after ${it[2]}?`, ALPHA[i + 1], pick(ALPHA.filter(x => x !== ALPHA[i + 1] && x !== it[2]), 3), `${it[2]} ${ALPHA[i + 1]}.`));
      if (i > 0) p5.push(q4(`Which letter comes before ${it[2]}?`, ALPHA[i - 1], pick(ALPHA.filter(x => x !== ALPHA[i - 1] && x !== it[2]), 3), `${ALPHA[i - 1]} ${it[2]}.`));
    });
    P.push(["ABC order", p5]);
    const p6 = [];
    ITEMS.forEach(it => p6.push(q4(`Which picture shows "${it[0]}"?`, `${it[1]} ${it[0]}`, pick(ITEMS, 3, it).map(x => `${x[1]} ${x[0]}`), `"${it[0]}" is ${it[1]}.`)));
    P.push(["Word and picture", p6]);
    P.push(["Which is different?", [
      q4("Which one does not start with C?", "dress", ["cap", "cake", "cat"], "Dress starts with D."),
      q4("Which one does not start with N?", "cap", ["night", "nose", "nest"], "Cap starts with C."),
      q4("Which one does not start with D?", "night", ["dress", "dog", "door"], "Night starts with N."),
      q4("Which one does not start with P?", "dress", ["pants", "pen", "pig"], "Dress starts with D."),
      q4("Which one is not clothes?", "night", ["cap", "dress", "pants"], "Night is not clothes."),
      q4("Which one is not a letter?", "cap", ["C", "D", "N"], "Cap is a word, not a letter.")
    ]]);
    P.push(["Big challenge", []]);
    ensure(P, [
      () => ITEMS.map(it => T(`"${it[0]}" ${it[1]} is in this review.`, true, "Yes.")),
      () => ITEMS.map(it => q4(`Which word is this: ${it[1]}?`, it[0], pick(WORDS, 3, it[0]), `It is "${it[0]}".`))
    , ...padWords(BANK)], 140);
    registerLesson({
      id: "kg1-en-20", lang: "en", title: "Review: circle the correct letter",
      intro: "The book's review page: look at the picture, circle the correct letter, then trace it. ✏️",
      sections: [
        { icon: "🧢", h: "cap", html: "<p>🧢 cap: circle <b>Cc</b>, not Ee.</p>" },
        { icon: "🌙", h: "night", html: "<p>🌙 night: circle <b>Nn</b>, not Aa.</p>" },
        { icon: "👗", h: "dress", html: "<p>👗 dress: circle <b>Dd</b>, not Rr.</p>" },
        { icon: "👖", h: "pants", html: "<p>👖 pants: circle <b>Pp</b>, not Mm.</p>" }
      ],
      terms: [{ t: "cap", d: "🧢 we wear it on the head" }, { t: "night", d: "🌙 dark time of day" }, { t: "pants", d: "👖 we wear them on our legs" }],
      levels: build(P)
    });
  })();

  /* ================= إنجليزي: مراجعة ص ٩٣ ================= */
  (() => {
    const P = [];
    const ITEMS = [["circle", "🟢", 3, "1"], ["diamond", "🔷", 5, "4"], ["pentagon", "🔺", 4, "2"]];
    const NUMW = ["one", "two", "three", "four", "five"];
    const BANK = ["one", "two", "three", "four", "five", "circle", "diamond", "pentagon", "star", "count", "number", "shape", "oval", "triangle", "square", "heart"];
    const p1 = [];
    ITEMS.forEach(it => p1.push(q4(`How many ${it[0]}s? ${it[1].repeat(it[2])} Circle ${it[2]} or ${it[3]}.`, String(it[2]), [it[3], String(it[2] + 1), String(Math.max(1, it[2] - 1))], `There are ${it[2]}.`)));
    P.push(["Count and circle the number", p1]);
    P.push(["Counting shapes", [
      q4("How many circles? 🟢🟢🟢", "3", ["1", "2", "4"], "Three circles."),
      q4("How many diamonds? 🔷🔷🔷🔷🔷", "5", ["4", "3", "6"], "Five diamonds."),
      q4("How many pentagons? 🔺🔺🔺🔺", "4", ["2", "3", "5"], "Four pentagons."),
      q4("How many circles? 🟢", "1", ["2", "3", "4"], "One circle."),
      q4("How many diamonds? 🔷🔷", "2", ["1", "3", "4"], "Two diamonds."),
      q4("How many pentagons? 🔺🔺", "2", ["3", "4", "5"], "Two pentagons."),
      q4("How many circles? 🟢🟢", "2", ["1", "3", "4"], "Two circles."),
      q4("How many diamonds? 🔷🔷🔷", "3", ["2", "4", "5"], "Three diamonds.")
    ]]);
    const p2 = [];
    [1, 2, 3, 4, 5].forEach(n => p2.push(q4(`Which word is ${n}?`, NUMW[n - 1], NUMW.filter(x => x !== NUMW[n - 1]), `${n} is ${NUMW[n - 1]}.`)));
    P.push(["Number words", p2]);
    P.push(["More or less", [
      q4("Which is more: 3 or 5?", "5", ["3", "1", "2"], "5 is more."),
      q4("Which is more: 4 or 2?", "4", ["2", "1", "3"], "4 is more."),
      q4("Which is less: 3 or 1?", "1", ["3", "2", "4"], "1 is less."),
      q4("Which is less: 5 or 4?", "4", ["5", "3", "2"], "4 is less."),
      q4("Which number is the biggest?", "5", ["1", "2", "3"], "5 is the biggest."),
      q4("Which number is the smallest?", "1", ["3", "4", "5"], "1 is the smallest.")
    ]]);
    P.push(["Name the shape", [
      q4("What shape is 🟢?", "circle", ["diamond", "pentagon", "square"], "It is a circle."),
      q4("What shape is 🔷?", "diamond", ["circle", "pentagon", "star"], "It is a diamond."),
      q4("What shape is 🔺?", "pentagon", ["circle", "diamond", "heart"], "It is a pentagon."),
      q4("Which shape is round?", "circle", ["diamond", "pentagon", "square"], "The circle is round."),
      q4("How many sides does a pentagon have?", "five", ["three", "four", "six"], "A pentagon has five sides."),
      q4("Which shape has four sides?", "diamond", ["circle", "pentagon", "star"], "A diamond has four sides.")
    ]]);
    P.push(["True or false?", [
      T("🟢🟢🟢 is three circles.", true, "True."),
      T("🔷🔷🔷🔷🔷 is four diamonds.", false, "False: there are five."),
      T("🔺🔺🔺🔺 is four pentagons.", true, "True."),
      T("Two circles and one more make three.", true, "True."),
      T("Five is less than three.", false, "False: five is more."),
      T("One diamond is fewer than three diamonds.", true, "True."),
      T("A circle has straight sides.", false, "False: a circle is round."),
      T("A pentagon has five sides.", true, "True.")
    ]]);
    const p3 = [];
    [1, 2, 3, 4, 5].forEach(n => {
      p3.push(q4(`Count the stars: ${"⭐".repeat(n)}`, String(n), [String(n + 1), String(Math.max(1, n - 1)), String(n + 2)], `There are ${n}.`));
      p3.push(q4(`Count the balls: ${"🔵".repeat(n)}`, String(n), [String(n + 1), String(Math.max(1, n - 1)), String(n + 2)], `There are ${n}.`));
    });
    P.push(["Count and say", p3]);
    const p4 = [];
    [1, 2, 3, 4].forEach(n => p4.push(q4(`${n}, ... what comes next?`, NUMW[n], NUMW.filter((x, i) => i !== n), `After ${NUMW[n - 1]} comes ${NUMW[n]}.`)));
    P.push(["Next number", p4]);
    P.push(["Big challenge", []]);
    P.push(["Extra counting", [
      q4("Count the stars: ⭐⭐⭐⭐", "4", ["3", "5", "2"], "Four stars."),
      q4("Count the stars: ⭐⭐", "2", ["1", "3", "4"], "Two stars."),
      q4("Count the shapes: 🔷🔷🔷🔷", "4", ["3", "5", "2"], "Four diamonds."),
      q4("Count the shapes: 🟢🟢🟢🟢🟢", "5", ["4", "3", "6"], "Five circles."),
      q4("Count the shapes: 🔺", "1", ["2", "3", "4"], "One pentagon."),
      q4("Count the shapes: 🔺🔺🔺", "3", ["2", "4", "5"], "Three pentagons."),
      q4("Count the shapes: 🟢🟢🟢🟢", "4", ["3", "5", "6"], "Four circles."),
      q4("Count the shapes: 🔷", "1", ["2", "3", "4"], "One diamond."),
      q4("Which number comes after four?", "five", ["three", "two", "one"], "After four comes five."),
      q4("Which number comes before three?", "two", ["four", "five", "one"], "Before three comes two.")
    ]]);
    ensure(P, [
      () => [1, 2, 3, 4, 5].map(n => q4(`Which picture shows ${n}?`, "🔷".repeat(n), [1, 2, 3, 4, 5].filter(k => k !== n).map(k => "🔷".repeat(k)), `${n} diamonds.`)),
      () => [1, 2, 3, 4, 5].map(n => q4(`Which digit is ${NUMW[n - 1]}?`, String(n), [1, 2, 3, 4, 5].filter(k => k !== n).map(String), `${NUMW[n - 1]} is ${n}.`))
    , ...padWords(BANK)], 140);
    registerLesson({
      id: "kg1-en-21", lang: "en", title: "Review: count and circle the number",
      intro: "The book's second review page: count the shapes, then circle the right number. 🔢",
      sections: [
        { icon: "🟢", h: "Circles", html: "<p>🟢🟢🟢 — three circles: circle <b>3</b>, not 1.</p>" },
        { icon: "🔷", h: "Diamonds", html: "<p>🔷🔷🔷🔷🔷 — five diamonds: circle <b>5</b>, not 4.</p>" },
        { icon: "🔺", h: "Pentagons", html: "<p>🔺🔺🔺🔺 — four pentagons: circle <b>4</b>, not 2.</p>" }
      ],
      terms: [{ t: "count", d: "say the numbers in order" }, { t: "circle", d: "draw a ring round it" }, { t: "number", d: "1 2 3 4 5" }],
      levels: build(P)
    });
  })();

  /* ================= إنجليزي: Show and Tell ================= */
  (() => {
    const FAM = [["grandfather", "👴"], ["grandmother", "👵"], ["mother", "👩"], ["father", "👨"], ["sister", "👧"], ["brother", "👦"]];
    const FW = FAM.map(x => x[0]);
    const BANK = ["grandfather", "grandmother", "mother", "father", "sister", "brother", "family", "microphone", "tree", "class", "listen", "speak", "photo", "smile", "hello", "friend"];
    const P = [];
    const p1 = [];
    FAM.forEach(f => p1.push(q4(`Who is this? ${f[1]}`, f[0], pick(FW, 3, f[0]), `This is my ${f[0]}.`)));
    P.push(["My family tree", p1]);
    P.push(["Show and tell", [
      q4("What do we hold when we speak to the class?", "a microphone", ["a spoon", "a shoe", "a ball"], "We hold a microphone."),
      q4("What does the boy show the class?", "his family tree", ["his lunch", "his shoes", "his toys"], "He shows his family tree."),
      q4("What does he say?", "This is my family tree.", ["I am hungry.", "Good night.", "I can jump."], "He says: This is my family tree."),
      q4("Where do the family names go on a family tree?", "on the branches", ["in the bin", "on the floor", "in a cup"], "Names go on the branches."),
      q4("Who is your mother's mother?", "grandmother", ["sister", "brother", "father"], "She is your grandmother."),
      q4("Who is your father's father?", "grandfather", ["brother", "sister", "mother"], "He is your grandfather."),
      q4("Who is a girl in your family?", "sister", ["brother", "father", "grandfather"], "A sister is a girl."),
      q4("Who is a boy in your family?", "brother", ["sister", "mother", "grandmother"], "A brother is a boy.")
    ]]);
    const p2 = [];
    FAM.forEach(f => {
      p2.push(q4(`Which picture shows ${f[0]}?`, `${f[1]} ${f[0]}`, pick(FAM, 3, f).map(x => `${x[1]} ${x[0]}`), `${f[1]} is ${f[0]}.`));
      p2.push(q4(`Which word means ${f[1]}?`, f[0], pick(FW, 3, f[0]), `${f[1]} is ${f[0]}.`));
    });
    P.push(["Who is in my family?", p2]);
    const p3 = [];
    FAM.forEach(f => p3.push(q4(`What is the first letter of "${f[0]}"?`, f[0][0].toUpperCase(), pick(ALPHA.filter(x => x !== f[0][0].toUpperCase()), 3), `"${f[0]}" starts with ${f[0][0].toUpperCase()}.`)));
    P.push(["First letter", p3]);
    const p4 = [];
    FAM.forEach(f => p4.push(q4(`How many letters are in "${f[0]}"?`, String(f[0].length), ["3", "4", "5", "6", "7", "8", "9", "10"].filter(n => n !== String(f[0].length)), `"${f[0]}" has ${f[0].length} letters.`)));
    P.push(["How many letters?", p4]);
    P.push(["True or false?", [
      T("A family tree shows the people in your family.", true, "True."),
      T("Your grandmother is your mother's mother.", true, "True."),
      T("Your brother is a girl.", false, "False: a brother is a boy."),
      T("We show and tell in front of the class.", true, "True."),
      T("A microphone is used for eating.", false, "False: we speak into it."),
      T("Your father is a man in your family.", true, "True."),
      T("A sister is a boy.", false, "False: a sister is a girl."),
      T("The family tree has branches.", true, "True.")
    ]]);
    P.push(["Say it", [
      q4("How do we start when we show our family tree?", "This is my family tree.", ["This is my bag.", "I am nine.", "Goodbye."], "We say: This is my family tree."),
      q4("How do we speak so everyone hears?", "clearly", ["quietly", "very fast", "with no voice"], "We speak clearly."),
      q4("What do we do when a friend is speaking?", "listen", ["talk over them", "walk away", "shout"], "We listen."),
      q4("Who do we thank after show and tell?", "the class", ["nobody", "the door", "the chair"], "We thank the class.")
    ]]);
    P.push(["Family words", [
      q4("Which one is a family word?", "mother", ["pencil", "window", "bottle"], "Mother is a family word."),
      q4("Which one is NOT a family word?", "chair", ["father", "sister", "brother"], "Chair is furniture."),
      q4("Who takes care of you at home?", "mother and father", ["a bus", "a cat", "a book"], "Your parents take care of you."),
      q4("Which word means the same as dad?", "father", ["sister", "grandmother", "brother"], "Dad means father.")
    ]]);
    P.push(["Big challenge", []]);
    P.push(["Extra family talk", [
      q4("How many people are in a family tree?", "as many as in your family", ["always three", "always one", "none"], "A family tree shows your family."),
      q4("Who is your mother's son?", "your brother", ["your sister", "your teacher", "your friend"], "Your mother's son is your brother."),
      q4("Who is your father's daughter?", "your sister", ["your brother", "your doctor", "your neighbour"], "Your father's daughter is your sister."),
      q4("Which word do we use for a very young child?", "baby", ["grandfather", "teacher", "driver"], "A very young child is a baby."),
      q4("What do we say when we finish show and tell?", "thank you", ["goodbye forever", "I am hungry", "no"], "We say thank you."),
      q4("What do we look at while speaking?", "our friends", ["the floor", "the window", "our shoes"], "We look at our friends."),
      q4("Which one is a family member?", "grandmother", ["a bus", "a pencil", "a chair"], "Grandmother is a family member."),
      q4("Which one is NOT a family member?", "teacher", ["father", "mother", "sister"], "A teacher is not a family member."),
      q4("What do we show in show and tell?", "something we made or know", ["nothing", "a secret", "our lunch only"], "We show something and talk about it."),
      q4("Who listens when we speak?", "our class", ["nobody", "the door", "the wall"], "Our class listens.")
    ]]);
    ensure(P, [
      () => FAM.map(f => T(`"${f[0]}" is in my family tree.`, true, `Yes, ${f[0]}.`)),
      () => FAM.map(f => q4(`Which word is this: ${f[1]}?`, f[0], pick(FW, 3, f[0]), `It is ${f[0]}.`))
    , ...padWords(BANK)], 140);
    registerLesson({
      id: "kg1-en-22", lang: "en", title: "Show and Tell: this is my family tree",
      intro: "The book's show-and-tell page: hold the microphone, show your family tree and say the words. 🎤",
      sections: [
        { icon: "🎤", h: "Stand and speak", html: "<p>Hold the microphone, look at your friends, and speak clearly.</p>" },
        { icon: "🌳", h: "My family tree", html: "<p>grandfather 👴 · grandmother 👵 · father 👨 · mother 👩 · brother 👦 · sister 👧</p>" },
        { icon: "🗣️", h: "Say it", html: "<p>«This is my family tree.»</p>" }
      ],
      terms: [{ t: "show and tell", d: "speak to the class about something" }, { t: "family tree", d: "a tree of your family" }, { t: "microphone", d: "🎤 we speak into it" }],
      levels: build(P)
    });
  })();
})();

registerLesson({"id":"kg1-ar-78","title":"مراجعة الحروف: أنطق وأضع دائرة","intro":"نراجع حروفنا: نضع دائرة حول كل صورة تبدأ بالحرف، ونصل كل صورة بالحرف الأول من اسمها. 🔤 (صفحة ٩١)","sections":[{"icon":"🔤","h":"ألوّن وأضع دائرة","html":"<p>ألوّن، وأضع دائرة حول كل صورة تبدأ بالحرف: <b>خروف</b> 🐑، <b>تمر</b> 🌴، <b>نخلة</b> 🌴، <b>ليمون</b> 🍋.</p>"},{"icon":"🎯","h":"أصل الصورة بالحرف","html":"<ul><li><b>ن</b> نملة 🐜</li><li><b>خ</b> خبز 🍞</li><li><b>ت</b> تمساح 🐊</li><li><b>س</b> سمكة 🐟</li></ul>"}],"terms":[{"t":"أنطق","d":"أقول الحرف بصوت واضح"},{"t":"أضع دائرة","d":"أحدد الشيء بخط دائري"}],"levels":[{"name":"كلمات الدرس","questions":[{"q":"أيّ كلمة من درسنا فيها حرف ( ب )؟","o":["خبز","نملة","ليمون","خروف"],"e":"«خبز» فيها حرف ( ب )."},{"q":"أكمل: أصل كل صورة بالحرف ... من اسمها","o":["الأول","تمساح","نخلة","خروف"],"e":"نصل الصورة بالحرف الأول."},{"q":"ما الحرف الأول في «نملة»؟","o":["ن","خ","ت","س"],"e":"نملة تبدأ بالنون."},{"q":"كم حرفًا في كلمة «نخلة»؟","o":["4","3","5","6"],"e":"كلمة «نخلة» فيها 4 حروف."},{"q":"أكمل: ألوّن، وأضع دائرة حول كل صورة تبدأ ...","o":["بالحرف","خروف","سمكة","ليمون"],"e":"ندوّر حول الصور التي تبدأ بالحرف."},{"q":"ما الحرف الأول في «ليمون»؟","o":["ل","خ","ن","ت"],"e":"ليمون تبدأ باللام."},{"q":"كم حرفًا في كلمة «خبز»؟","o":["3","2","4","5"],"e":"كلمة «خبز» فيها 3 حروف."},{"q":"ما الحرف الأول في «سمكة»؟","o":["س","خ","ن","ت"],"e":"سمكة تبدأ بالسين."},{"q":"أين صورة نخلة؟","o":["🌴","🍋","🐟","🐑"],"e":"🌴 هي نخلة."}]},{"name":"أكمل الجملة","questions":[{"q":"ما الحرف الأول في «تمساح»؟","o":["ت","خ","ن","س"],"e":"تمساح تبدأ بالتاء."},{"q":"أيّ كلمة من درسنا فيها حرف ( ي )؟","o":["ليمون","سمكة","نملة","نخلة"],"e":"«ليمون» فيها حرف ( ي )."},{"q":"ما الحرف الأول في «خروف»؟","o":["خ","ن","ت","س"],"e":"خروف تبدأ بالخاء."},{"q":"أكمل أول حرف: (…)روف 🐑","o":["خ","ع","س","ذ"],"e":"أول حرف في «خروف» هو ( خ )."},{"q":"أي صورة تبدأ بحرف الخاء؟","o":["خبز","نملة","تمساح","سمكة"],"e":"الخبز يبدأ بالخاء."},{"q":"أيّ كلمة من درسنا فيها حرف ( م )؟","o":["تمر","خبز","نخلة","خروف"],"e":"«تمر» فيها حرف ( م )."},{"q":"أين صورة نملة؟","o":["🐜","🍋","🐟","🐑"],"e":"🐜 هي نملة."},{"q":"أيّ كلمة من درسنا فيها حرف ( و )؟","o":["خروف","نملة","سمكة","نخلة"],"e":"«خروف» فيها حرف ( و )."},{"q":"أيّ كلمة من درسنا فيها حرف ( ف )؟","o":["خروف","نخلة","خبز","تمر"],"e":"«خروف» فيها حرف ( ف )."}]},{"name":"أسئلة الدرس","questions":[{"q":"ما الحرف الأول في كلمة «سمكة» 🐟؟","o":["س","آ","خ","غ"],"e":"«سمكة» تبدأ بحرف ( س )."},{"q":"كم حرفًا في كلمة «سمكة»؟","o":["4","3","5","6"],"e":"كلمة «سمكة» فيها 4 حروف."},{"q":"أكمل أول حرف: (…)ملة 🐜","o":["ن","ص","ة","ح"],"e":"أول حرف في «نملة» هو ( ن )."},{"q":"أكمل أول حرف: (…)مساح 🐊","o":["ت","ح","ز","ه"],"e":"أول حرف في «تمساح» هو ( ت )."},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( ت )؟","o":["تمر","خروف","خبز","سمكة"],"e":"«تمر» تبدأ بحرف ( ت )."},{"q":"رتّب الحروف: و + خ + ف + ر — ما الكلمة؟","o":["خروف","تمساح","ليمون","تمر"],"e":"الكلمة هي «خروف»."},{"q":"رتّب الحروف: ب + ز + خ — ما الكلمة؟","o":["خبز","تمساح","خروف","نخلة"],"e":"الكلمة هي «خبز»."},{"q":"ما الحرف الأخير في كلمة «خبز» 🍞؟","o":["ز","س","ذ","ق"],"e":"«خبز» تنتهي بحرف ( ز )."},{"q":"رتّب الحروف: س + ا + ح + ت + م — ما الكلمة؟","o":["تمساح","نملة","ليمون","سمكة"],"e":"الكلمة هي «تمساح»."}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا فيها حرف ( ح )؟","o":["تمساح","خبز","نملة","خروف"],"e":"«تمساح» فيها حرف ( ح )."},{"q":"رتّب الحروف: ت + م + ر — ما الكلمة؟","o":["تمر","ليمون","نملة","خروف"],"e":"الكلمة هي «تمر»."},{"q":"أكمل أول حرف: (…)بز 🍞","o":["خ","ف","ث","م"],"e":"أول حرف في «خبز» هو ( خ )."},{"q":"ما الحرف الأخير في كلمة «سمكة» 🐟؟","o":["ة","ء","ن","ش"],"e":"«سمكة» تنتهي بحرف ( ة )."},{"q":"ما الحرف الأخير في كلمة «تمر» 🌴؟","o":["ر","ظ","ح","ق"],"e":"«تمر» تنتهي بحرف ( ر )."},{"q":"أكمل أول حرف: (…)يمون 🍋","o":["ل","أ","ن","ت"],"e":"أول حرف في «ليمون» هو ( ل )."},{"q":"ما الحرف الأخير في كلمة «نملة» 🐜؟","o":["ة","ع","ظ","غ"],"e":"«نملة» تنتهي بحرف ( ة )."},{"q":"أين صورة ليمون؟","o":["🍋","🐟","🐜","🍞"],"e":"🍋 هي ليمون."},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( ز )؟","o":["خبز","نخلة","خروف","تمساح"],"e":"«خبز» تنتهي بحرف ( ز )."}]},{"name":"أسئلة الدرس","questions":[{"q":"أين صورة خبز؟","o":["🍞","🐑","🐊","🐟"],"e":"🍞 هي خبز."},{"q":"أيّ كلمة من درسنا فيها حرف ( ة )؟","o":["نخلة","خروف","خبز","ليمون"],"e":"«نخلة» فيها حرف ( ة )."},{"q":"ما الحرف الأخير في كلمة «نخلة» 🌴؟","o":["ة","ي","ظ","ء"],"e":"«نخلة» تنتهي بحرف ( ة )."},{"q":"أكمل أول حرف: (…)مر 🌴","o":["ت","ا","ع","ي"],"e":"أول حرف في «تمر» هو ( ت )."},{"q":"ما الحرف الذي في وسط كلمة «ليمون» 🍋؟","o":["م","ض","ش","ذ"],"e":"الحرف الأوسط في «ليمون» هو ( م )."},{"q":"أيّ كلمة من درسنا فيها حرف ( ل )؟","o":["نخلة","سمكة","خروف","تمساح"],"e":"«نخلة» فيها حرف ( ل )."},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( ة )؟","o":["نخلة","خبز","خروف","ليمون"],"e":"«نخلة» تنتهي بحرف ( ة )."},{"q":"رتّب الحروف: ل + ن + ة + م — ما الكلمة؟","o":["نملة","تمر","نخلة","خروف"],"e":"الكلمة هي «نملة»."},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( ح )؟","o":["تمساح","ليمون","سمكة","تمر"],"e":"«تمساح» تنتهي بحرف ( ح )."}]},{"name":"أسئلة الدرس","questions":[{"q":"ما الحرف الأول في كلمة «نملة» 🐜؟","o":["ن","ب","و","ء"],"e":"«نملة» تبدأ بحرف ( ن )."},{"q":"ما الحرف الأول في كلمة «خروف» 🐑؟","o":["خ","ط","ذ","إ"],"e":"«خروف» تبدأ بحرف ( خ )."},{"q":"رتّب الحروف: م + ل + ي + و + ن — ما الكلمة؟","o":["ليمون","نملة","تمر","خبز"],"e":"الكلمة هي «ليمون»."},{"q":"أكمل أول حرف: (…)خلة 🌴","o":["ن","ح","ت","س"],"e":"أول حرف في «نخلة» هو ( ن )."},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( س )؟","o":["سمكة","نخلة","خبز","خروف"],"e":"«سمكة» تبدأ بحرف ( س )."},{"q":"ما الحرف الأخير في كلمة «خروف» 🐑؟","o":["ف","ج","ق","ز"],"e":"«خروف» تنتهي بحرف ( ف )."},{"q":"أيّ كلمة من درسنا فيها حرف ( ت )؟","o":["تمر","ليمون","نخلة","نملة"],"e":"«تمر» فيها حرف ( ت )."},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( ف )؟","o":["خروف","نخلة","خبز","تمر"],"e":"«خروف» تنتهي بحرف ( ف )."}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا فيها حرف ( س )؟","o":["تمساح","تمر","خبز","ليمون"],"e":"«تمساح» فيها حرف ( س )."},{"q":"ما الحرف الأخير في كلمة «ليمون» 🍋؟","o":["ن","ت","ذ","ج"],"e":"«ليمون» تنتهي بحرف ( ن )."},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( ر )؟","o":["تمر","نخلة","سمكة","ليمون"],"e":"«تمر» تنتهي بحرف ( ر )."},{"q":"أكمل أول حرف: (…)مكة 🐟","o":["س","ي","ق","ا"],"e":"أول حرف في «سمكة» هو ( س )."},{"q":"أيّ كلمة من درسنا فيها حرف ( ا )؟","o":["تمساح","خروف","ليمون","سمكة"],"e":"«تمساح» فيها حرف ( ا )."},{"q":"كم حرفًا في كلمة «خروف»؟","o":["4","3","5","6"],"e":"كلمة «خروف» فيها 4 حروف."},{"q":"ما الحرف الأخير في كلمة «تمساح» 🐊؟","o":["ح","ن","ذ","و"],"e":"«تمساح» تنتهي بحرف ( ح )."},{"q":"كم حرفًا في كلمة «تمر»؟","o":["3","2","4","5"],"e":"كلمة «تمر» فيها 3 حروف."}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا فيها حرف ( ن )؟","o":["نخلة","تمر","تمساح","سمكة"],"e":"«نخلة» فيها حرف ( ن )."},{"q":"ما الحرف الأول في كلمة «نخلة» 🌴؟","o":["ن","ز","ش","ب"],"e":"«نخلة» تبدأ بحرف ( ن )."},{"q":"ما الحرف الأول في كلمة «ليمون» 🍋؟","o":["ل","ك","ز","و"],"e":"«ليمون» تبدأ بحرف ( ل )."},{"q":"أيّ كلمة من درسنا فيها حرف ( ر )؟","o":["خروف","نملة","نخلة","سمكة"],"e":"«خروف» فيها حرف ( ر )."},{"q":"ما الحرف الأول في كلمة «تمر» 🌴؟","o":["ت","د","إ","ة"],"e":"«تمر» تبدأ بحرف ( ت )."},{"q":"ما الحرف الذي في وسط كلمة «تمساح» 🐊؟","o":["س","ئ","ك","ؤ"],"e":"الحرف الأوسط في «تمساح» هو ( س )."},{"q":"أيّ كلمة من درسنا فيها حرف ( خ )؟","o":["خروف","ليمون","سمكة","تمساح"],"e":"«خروف» فيها حرف ( خ )."},{"q":"أيّ كلمة من درسنا فيها حرف ( ك )؟","o":["سمكة","تمساح","خبز","نخلة"],"e":"«سمكة» فيها حرف ( ك )."}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا تبدأ بحرف ( ن )؟","o":["نخلة","تمر","ليمون","سمكة"],"e":"«نخلة» تبدأ بحرف ( ن )."},{"q":"أين صورة تمساح؟","o":["🐊","🐑","🌴","🐜"],"e":"🐊 هي تمساح."},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( خ )؟","o":["خروف","نملة","ليمون","تمساح"],"e":"«خروف» تبدأ بحرف ( خ )."},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( ل )؟","o":["ليمون","تمر","خروف","خبز"],"e":"«ليمون» تبدأ بحرف ( ل )."},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( ن )؟","o":["ليمون","خروف","نخلة","تمساح"],"e":"«ليمون» تنتهي بحرف ( ن )."},{"q":"كم حرفًا في كلمة «نملة»؟","o":["4","3","5","6"],"e":"كلمة «نملة» فيها 4 حروف."},{"q":"كم حرفًا في كلمة «ليمون»؟","o":["5","4","6","7"],"e":"كلمة «ليمون» فيها 5 حروف."},{"q":"ما الحرف الأول في كلمة «تمساح» 🐊؟","o":["ت","ك","ر","م"],"e":"«تمساح» تبدأ بحرف ( ت )."}]},{"name":"التحدي الكبير","questions":[{"q":"كم حرفًا في كلمة «تمساح»؟","o":["5","4","6","7"],"e":"كلمة «تمساح» فيها 5 حروف."},{"q":"أين صورة تمر؟","o":["🌴","🐑","🐟","🐊"],"e":"🌴 هي تمر."},{"q":"أيّ كلمة من درسنا فيها حرف ( ز )؟","o":["خبز","ليمون","نخلة","تمساح"],"e":"«خبز» فيها حرف ( ز )."},{"q":"ما الحرف الأول في كلمة «خبز» 🍞؟","o":["خ","و","ث","م"],"e":"«خبز» تبدأ بحرف ( خ )."},{"q":"رتّب الحروف: خ + ن + ة + ل — ما الكلمة؟","o":["نخلة","خبز","نملة","تمساح"],"e":"الكلمة هي «نخلة»."},{"q":"رتّب الحروف: ك + ة + م + س — ما الكلمة؟","o":["سمكة","تمساح","خروف","ليمون"],"e":"الكلمة هي «سمكة»."},{"q":"أين صورة سمكة؟","o":["🐟","🌴","🍋","🐜"],"e":"🐟 هي سمكة."},{"q":"أين صورة خروف؟","o":["🐑","🍋","🐊","🌴"],"e":"🐑 هي خروف."}]}]});
