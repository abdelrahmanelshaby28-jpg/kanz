/* p1 math + math_en - unit 2 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-2-${n}`, false, fn(false)); make(`p1-me-2-${n}`, true, fn(true)); };

  const OBJ = en => en ? [["the cat", "🐱"], ["the ball", "⚽"], ["the bird", "🐦"], ["the apple", "🍎"], ["the book", "📖"], ["the dog", "🐶"], ["the teddy", "🧸"], ["the car", "🚗"], ["the duck", "🦆"], ["the cup", "☕"], ["the hat", "🎩"], ["the bee", "🐝"]]
    : [["القطة", "🐱"], ["الكرة", "⚽"], ["العصفور", "🐦"], ["التفاحة", "🍎"], ["الكتاب", "📖"], ["الكلب", "🐶"], ["الدبدوب", "🧸"], ["السيارة", "🚗"], ["البطة", "🦆"], ["الكوب", "☕"], ["القبعة", "🎩"], ["النحلة", "🐝"]];
  const PL = en => en ? [["the table", "🪑"], ["the box", "📦"], ["the bed", "🛏️"], ["the tree", "🌳"], ["the chair", "🪑"], ["the shelf", "🗄️"]] : [["الطاولة", "🪑"], ["الصندوق", "📦"], ["السرير", "🛏️"], ["الشجرة", "🌳"], ["الكرسي", "🪑"], ["الرف", "🗄️"]];

  // ===== 1) أعلى وأسفل وفوق وتحت =====
  both(1, en => {
    const S = (a, e) => en ? e : a, O = OBJ(en), P = PL(en);
    const W = en ? ["on", "under", "above", "below"] : ["فوق", "تحت", "أعلى", "أسفل"];
    const OPP = en ? { on: "under", under: "on", above: "below", below: "above" } : { "فوق": "تحت", "تحت": "فوق", "أعلى": "أسفل", "أسفل": "أعلى" };
    return {
      title: S("أعلى وأسفل وفوق وتحت", "Above, below, on and under"),
      intro: S("أين القطة؟ فوق الطاولة أم تحتها؟ هيا نتعلم كلمات الموقع! 📍", "Where is the cat? On the table or under it? Let's learn position words! 📍"),
      sections: [{ icon: "📍", h: S("كلمات الموقع", "Position words"), html: S("<p>🐱 <b>فوق</b> الطاولة ، ⚽ <b>تحت</b> الكرسي.</p><p>🐦 <b>أعلى</b> الشجرة ، 🐞 <b>أسفل</b> الورقة.</p><p>فوق عكس تحت ، وأعلى عكس أسفل.</p>", "<p>🐱 <b>on</b> the table, ⚽ <b>under</b> the chair.</p><p>🐦 <b>above</b> the tree, 🐞 <b>below</b> the leaf.</p><p>On is the opposite of under; above is the opposite of below.</p>") }],
      terms: W.map(w => ({ t: w, d: S("كلمة موقع", "a position word") })),
      levels: [
        [S("أين الشيء؟", "Where is it?"), () => { const o = pick(O), p = pick(P), w = pick(W); return C(S(`${o[1]} ${o[0]} ${w} ${p[0]} ${p[1]}. أين ${o[0]}؟`, `${o[1]} ${o[0]} is ${w} ${p[0]} ${p[1]}. Where is ${o[0]}?`), [`${w} ${p[0]}`, ...W.filter(x => x !== w).slice(0, 3).map(x => `${x} ${p[0]}`)], ""); }],
        [S("العكس", "Opposites"), () => { const w = pick(W), k = ri(1, 12); return C(S(`عكس كلمة «${w}» هو:`, `The opposite of "${w}" is:`) + ` ${pick(O)[1]}`.repeat(k > 10 ? 0 : 1), [OPP[w], ...W.filter(x => x !== OPP[w])], ""); }],
        [S("فوق أم تحت؟", "On or under?"), () => { const o = pick(O), p = pick(P), up = rnd() < 0.5; return C(S(`${o[0]} ${o[1]} موجودة ${up ? "على سطح" : "أسفل"} ${p[0]}. نقول:`, `${o[0]} ${o[1]} is ${up ? "on top of" : "beneath"} ${p[0]}. We say:`), up ? [W[0], W[1], W[3], S("بجوار", "next to")] : [W[1], W[0], W[2], S("بجوار", "next to")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const o = pick(O), p = pick(P), w = pick(W), ok = rnd() < 0.5; return T(S(`إذا كان ${o[0]} ${w} ${p[0]} فإنه ${ok ? w : OPP[w]} ${p[0]}`, `If ${o[0]} is ${w} ${p[0]}, then it is ${ok ? w : OPP[w]} ${p[0]}.`), ok, ""); }],
        [S("الطابق", "The floors"), () => { const n = ri(2, 5), f2 = ri(1, n - 1), o = pick(O); return C(S(`عمارة من ${n} طوابق 🏢. ${o[0]} ${o[1]} في الطابق ${f2 + 1} وأنا في الطابق ${f2}. ${o[0]}:`, `A building has ${n} floors 🏢. ${o[0]} ${o[1]} is on floor ${f2 + 1} and I am on floor ${f2}. ${o[0]} is:`), [S("أعلى مني", "above me"), S("أسفل مني", "below me"), S("بجواري", "next to me"), S("خلفي", "behind me")], ""); }],
        [S("السماء والأرض", "Sky and ground"), () => { const items = en ? [["the sun", "☀️", 1], ["the fish", "🐟", 0], ["the plane", "✈️", 1], ["the roots", "🌱", 0], ["the moon", "🌙", 1], ["the worm", "🪱", 0], ["the cloud", "☁️", 1], ["the mole", "🐀", 0], ["the kite", "🪁", 1], ["the carrot root", "🥕", 0], ["the star", "⭐", 1], ["the ant nest", "🐜", 0]] : [["الشمس", "☀️", 1], ["السمكة في البحر", "🐟", 0], ["الطائرة", "✈️", 1], ["الجذور", "🌱", 0], ["القمر", "🌙", 1], ["الدودة", "🪱", 0], ["السحابة", "☁️", 1], ["الخلد", "🐀", 0], ["الطائرة الورقية", "🪁", 1], ["الجزرة في الأرض", "🥕", 0], ["النجمة", "⭐", 1], ["بيت النمل", "🐜", 0]]; const it = pick(items); return C(S(`${it[0]} ${it[1]} يكون غالبًا … رؤوسنا`, `${it[0]} ${it[1]} is usually … our heads`), it[2] ? [W[2], W[3], S("داخل", "inside"), S("بجوار", "next to")] : [W[3], W[2], S("فوق", "on"), S("بجوار", "next to")], ""); }],
        [S("الرف", "The shelf"), () => { const a = pick(O), b = pick(O.filter(x => x !== a)); return C(S(`على الرف: ${a[1]} في الأعلى و ${b[1]} في الأسفل. ما الذي في الأسفل؟`, `On the shelf: ${a[1]} is at the top and ${b[1]} is at the bottom. What is at the bottom?`), [b[0], a[0], ...shuf(O.filter(x => x !== a && x !== b)).slice(0, 2).map(x => x[0])], ""); }],
        [S("الرف 2", "The shelf 2"), () => { const a = pick(O), b = pick(O.filter(x => x !== a)); return C(S(`${a[1]} فوق ${b[1]}. ما الذي فوق؟`, `${a[1]} is on ${b[1]}. Which one is on top?`), [a[0], b[0], ...shuf(O.filter(x => x !== a && x !== b)).slice(0, 2).map(x => x[0])], ""); }],
        [S("اختر الكلمة", "Choose the word"), () => { const o = pick(O), p = pick(P); return C(S(`النحلة 🐝 تطير … الزهرة 🌸 (هي في الهواء أعلى منها) ${o[1]}`, `The bee 🐝 flies … the flower 🌸 (it is higher in the air) ${o[1]}`), [W[2], W[3], W[1], S("داخل", "inside")], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const [a, b, c] = shuf(O).slice(0, 3); return C(S(`برج من ثلاثة: ${a[1]} فوق ${b[1]} و ${b[1]} فوق ${c[1]}. ما الذي في الأسفل تمامًا؟`, `A tower of three: ${a[1]} is on ${b[1]} and ${b[1]} is on ${c[1]}. Which is at the very bottom?`), [c[0], a[0], b[0], S("لا شيء", "nothing")], ""); }]
      ]
    };
  });

  // ===== 2) يمين ويسار وأمام وخلف =====
  both(2, en => {
    const S = (a, e) => en ? e : a, O = OBJ(en);
    const R = S("يمين", "right"), L = S("يسار", "left"), F = S("أمام", "in front of"), B = S("خلف", "behind");
    return {
      title: S("يمين ويسار وأمام وخلف", "Right, left, in front of and behind"),
      intro: S("يدك اليمنى تكتب بها غالبًا، واليسرى في الجهة الأخرى. ومن يقف أمامك تراه، ومن خلفك لا تراه! ↔️", "Many people write with their right hand; the left is on the other side. You can see who is in front of you, but not who is behind you! ↔️"),
      sections: [{ icon: "↔️", h: S("كلمات الموقع", "Position words"), html: S("<p>🍎 ⚽ 🐱 : إذا قرأنا من اليمين فالتفاحة أول ما نراه، والقطة على اليسار.</p><p>في الطابور: من يقف أمامي أراه، ومن يقف خلفي وراء ظهري.</p>", "<p>🍎 ⚽ 🐱 : reading from the left, the apple comes first and the cat is on the right.</p><p>In a line: I can see the person in front of me; the person behind me is at my back.</p>") }],
      terms: [R, L, F, B].map(w => ({ t: w, d: S("كلمة موقع", "a position word") })),
      levels: [
        [S("العكس", "Opposites"), () => { const k = ri(0, 3), e = pick(O); const P2 = [[R, L], [L, R], [F, B], [B, F]][k]; return C(S(`عكس «${P2[0]}» هو: ${e[1]}`, `The opposite of "${P2[0]}" is: ${e[1]}`), [P2[1], ...[R, L, F, B].filter(x => x !== P2[1])], ""); }],
        [S("الطابور", "The line"), () => { const n = ri(3, 8), p = ri(2, n - 1); return M(S(`في طابور من ${n} أطفال 🧒، أنا رقم ${p}. كم طفلًا أمامي؟`, `In a line of ${n} children 🧒, I am number ${p}. How many are in front of me?`), p - 1, [p, n - p, p + 1], ""); }],
        [S("خلفي", "Behind me"), () => { const n = ri(3, 9), p = ri(1, n - 1); return M(S(`في طابور من ${n} أطفال 🧒، أنا رقم ${p}. كم طفلًا خلفي؟`, `In a line of ${n} children 🧒, I am number ${p}. How many are behind me?`), n - p, [p, n - p + 1, p - 1 || n], ""); }],
        [S("الصف", "The row"), () => { const row = shuf(O).slice(0, 4); const k = ri(0, 3); return C(S(`نبدأ العد من اليمين: ${row.map(x => x[1]).join(" ")} — ما الشيء رقم ${k + 1}؟`, `Count from the left: ${row.slice().reverse().map(x => x[1]).join(" ")} — what is number ${k + 1}?`), [row[k][0], ...row.filter((_, i) => i !== k).map(x => x[0])], ""); }],
        [S("بجوار", "Next to"), () => { const row = shuf(O).slice(0, 3); return C(S(`${row.map(x => x[1]).join(" ")} — ما الذي في المنتصف؟`, `${row.map(x => x[1]).join(" ")} — what is in the middle?`), [row[1][0], row[0][0], row[2][0], S("لا شيء", "nothing")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(3, 8), p = ri(2, n - 1), ok = rnd() < 0.5; return T(S(`في طابور من ${n} وأنا رقم ${p}: أمامي ${ok ? p - 1 : p} أطفال`, `In a line of ${n}, I am number ${p}: there are ${ok ? p - 1 : p} children in front of me.`), ok, ""); }],
        [S("الأمام والخلف", "Front and back"), () => { const a = pick(O), b = pick(O.filter(x => x !== a)); return C(S(`${a[0]} ${a[1]} أمام ${b[0]} ${b[1]}. إذن ${b[0]}:`, `${a[0]} ${a[1]} is in front of ${b[0]} ${b[1]}. So ${b[0]} is:`), [S(`خلف ${a[0]}`, `behind ${a[0]}`), S(`أمام ${a[0]}`, `in front of ${a[0]}`), S(`فوق ${a[0]}`, `on ${a[0]}`), S(`تحت ${a[0]}`, `under ${a[0]}`)], ""); }],
        [S("اليد", "Hands"), () => { const k = ri(0, 1), e = pick(O); return C(S(`رفعت يدي ${k ? "اليمنى" : "اليسرى"} ✋. الأخرى هي اليد … ${e[1]}`, `I raise my ${k ? "right" : "left"} hand ✋. The other one is my … hand ${e[1]}`), k ? [S("اليسرى", "left"), S("اليمنى", "right"), S("الأمامية", "front"), S("العلوية", "top")] : [S("اليمنى", "right"), S("اليسرى", "left"), S("الخلفية", "back"), S("السفلية", "bottom")], ""); }],
        [S("السيارات", "Cars in a row"), () => { const n = ri(3, 7), p = ri(1, n); return M(S(`${n} سيارات 🚗 في صف. السيارة الحمراء هي رقم ${p} من الأمام. كم سيارة أمامها؟`, `${n} cars 🚗 in a row. The red car is number ${p} from the front. How many cars are in front of it?`), p - 1, [p, n - p === p - 1 ? n : n - p, p + 1], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = ri(4, 9), p = ri(2, n - 1); return M(S(`في طابور ${p - 1} أطفال أمامي و ${n - p} خلفي. كم طفلًا في الطابور كله؟`, `In a line there are ${p - 1} children in front of me and ${n - p} behind me. How many children in all?`), n, [n - 1, p - 1 + n - p === n - 1 ? n + 1 : n - 1, n + 2], S("لا تنسَ نفسك!", "Don't forget yourself!")); }]
      ]
    };
  });
})();
