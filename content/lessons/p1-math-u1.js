/* p1 math + math_en - unit 1 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-1-${n}`, false, fn(false)); make(`p1-me-1-${n}`, true, fn(true)); };

  const EM = ["🍎", "⭐", "🐟", "🌸", "🚗", "🎈", "🐱", "🍌", "⚽", "🦋", "🐤", "🍓", "🌳", "🐞", "🍪", "🚲", "🐢", "🍩"];
  const AR = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة"];
  const ENN = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const rep = (e, n) => n ? `<span style="font-size:1.5em;letter-spacing:.15em">${e.repeat(n)}</span>` : "⬜";
  const near = (n, lo, hi) => { const o = [n - 1, n + 1, n + 2, n - 2].filter(x => x >= lo && x <= hi && x !== n); return o; };
  const frame = n => `<span style="font-size:1.4em">${"🔵".repeat(n)}${"⚪".repeat((n > 5 ? 10 : 5) - n)}</span>`;

  // ===== 1) الأعداد من 1 إلى 5 =====
  both(1, en => {
    const S = (a, e) => en ? e : a, NM = en ? ENN : AR;
    return {
      title: S("الأعداد من 1 إلى 5", "Numbers 1 to 5"),
      intro: S("هيا نعد الأشياء من حولنا: واحد، اثنان، ثلاثة، أربعة، خمسة! 🖐️", "Let's count things around us: one, two, three, four, five! 🖐️"),
      sections: [{ icon: "🖐️", h: S("نعد معًا", "Count with me"), html: [1, 2, 3, 4, 5].map(n => `<p>${rep("🍎", n)} = <b>${n}</b> (${NM[n]})</p>`).join("") }],
      terms: [1, 2, 3, 4, 5].map(n => ({ t: String(n), d: NM[n] })),
      levels: [
        [S("كم العدد؟", "How many?"), () => { const n = ri(1, 5), e = pick(EM); return M(S(`كم عدد الصور؟ ${rep(e, n)}`, `How many? ${rep(e, n)}`), n, near(n, 1, 5), ""); }],
        [S("اسم العدد", "Number names"), () => { const n = ri(1, 5), k = ri(1, 30); return C(S(`ما اسم العدد ${n}؟`, `What is the name of ${n}?`) + (k > 25 ? "" : ` ${pick(EM)}`), [NM[n], ...near(n, 1, 5).slice(0, 3).map(x => NM[x]), NM[0]].slice(0, 4), ""); }],
        [S("رمز العدد", "Number symbols"), () => { const n = ri(1, 5), e = pick(EM); return M(S(`اكتب العدد «${NM[n]}» بالأرقام ${e}`, `Write "${NM[n]}" as a number ${e}`), n, near(n, 1, 5), ""); }],
        [S("أين المجموعة؟", "Find the group"), () => { const n = ri(1, 5), e = pick(EM); const o = [n, ...near(n, 1, 5)].slice(0, 4); return C(S(`أي مجموعة فيها ${n}؟`, `Which group has ${n}?`) + ` ${e}`, o.map(x => e.repeat(x)), ""); }],
        [S("العدد التالي", "Next number"), () => { const n = ri(1, 4), e = pick(EM); return M(S(`ما العدد الذي يأتي بعد ${n}؟ ${e}`, `What comes after ${n}? ${e}`), n + 1, [n, n - 1 || 5, n + 2 > 5 ? 3 : n + 2], ""); }],
        [S("العدد السابق", "Number before"), () => { const n = ri(2, 5), e = pick(EM); return M(S(`ما العدد الذي يأتي قبل ${n}؟ ${e}`, `What comes before ${n}? ${e}`), n - 1, [n, n + 1 > 5 ? 2 : n + 1, n - 2 || 4].filter(x => x !== n - 1), ""); }],
        [S("إطار العد", "Five frame"), () => { const n = ri(1, 5), e = ri(1, 9); return M(S(`كم دائرة زرقاء؟ ${frame(n)}`, `How many blue dots? ${frame(n)}`) + (e > 2 ? "" : ` (${e})`), n, near(n, 1, 5), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(1, 5), e = pick(EM), ok = rnd() < 0.5, s = ok ? n : (n === 5 ? 4 : n + 1); return T(S(`${rep(e, n)} عددها ${s}`, `${rep(e, n)} There are ${s}.`), ok, `${n}`); }],
        [S("العدد الناقص", "Missing number"), () => { const k = ri(1, 4), e = pick(EM); const seq = [1, 2, 3, 4, 5].map(x => x === k + 1 ? "□" : x).join(" , "); return M(`${seq} ${e}`, k + 1, near(k + 1, 1, 5), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = ri(1, 4), e = pick(EM); return M(S(`معي ${rep(e, n)} وأخذت واحدًا آخر. كم معي الآن؟`, `I have ${rep(e, n)} and I get one more. How many now?`), n + 1, [n, n + 2 > 5 ? n - 1 || 3 : n + 2, 1].filter(x => x !== n + 1), ""); }]
      ]
    };
  });

  // ===== 2) تكوين الأعداد حتى 5 =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تكوين الأعداد حتى 5", "Making numbers to 5"),
      intro: S("العدد 5 يمكن أن نكوّنه من جزأين: 4 و 1 ، أو 3 و 2 … 🧩", "We can make 5 from two parts: 4 and 1, or 3 and 2 … 🧩"),
      sections: [{ icon: "🧩", h: S("مكونات العدد 5", "Parts of 5"), html: `<p>${rep("🔴", 4)}${rep("🔵", 1)} = 4 ${S("و", "and")} 1</p><p>${rep("🔴", 3)}${rep("🔵", 2)} = 3 ${S("و", "and")} 2</p><p>${rep("🔴", 5)} = 5 ${S("و", "and")} 0</p>` }],
      terms: [{ t: S("الجزء", "part"), d: S("قطعة من العدد", "a piece of a number") }, { t: S("الكل", "whole"), d: S("العدد كله", "the whole number") }],
      levels: [
        [S("الجزء الناقص من 5", "Missing part of 5"), () => { const a = ri(0, 5), e = pick(EM); return M(S(`5 = ${a} و □ ${e}`, `5 = ${a} and □ ${e}`), 5 - a, near(5 - a, 0, 5), ""); }],
        [S("الجزء الناقص من 4", "Missing part of 4"), () => { const a = ri(0, 4), e = pick(EM); return M(S(`4 = ${a} و □ ${e}`, `4 = ${a} and □ ${e}`), 4 - a, near(4 - a, 0, 5), ""); }],
        [S("الجزء الناقص من 3", "Missing part of 3"), () => { const a = ri(0, 3), e = pick(EM); return M(S(`3 = □ و ${a} ${e}`, `3 = □ and ${a} ${e}`), 3 - a, near(3 - a, 0, 5), ""); }],
        [S("لونان", "Two colours"), () => { const a = ri(1, 4), b = ri(1, 5 - a); const e1 = pick(["🔴", "🟢", "🟡"]), e2 = pick(["🔵", "🟣", "🟠"]); return M(S(`كم المجموع؟ ${rep(e1, a)}${rep(e2, b)}`, `How many in all? ${rep(e1, a)}${rep(e2, b)}`), a + b, near(a + b, 1, 5), `${a} ${S("و", "and")} ${b}`); }],
        [S("كم المخفي؟", "How many are hidden?"), () => { const t = ri(2, 5), a = ri(1, t - 1), e = pick(EM); return M(S(`معي ${t} ${e}، أرى ${rep(e, a)} والباقي في الصندوق 📦. كم في الصندوق؟`, `I have ${t} ${e}. I can see ${rep(e, a)} and the rest are in the box 📦. How many are in the box?`), t - a, near(t - a, 0, 5), ""); }],
        [S("أي زوج يكوّن العدد؟", "Which pair makes it?"), () => { const t = ri(3, 5), a = ri(0, t), e = ri(1, 9); return C(S(`أي زوج يكوّن العدد ${t}؟`, `Which pair makes ${t}?`) + (e > 3 ? "" : ` (${e})`), [`${a} ${S("و", "and")} ${t - a}`, `${a} ${S("و", "and")} ${t - a + 1}`, `${a + 1} ${S("و", "and")} ${t - a + 1}`, `${a + 2} ${S("و", "and")} ${t - a}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const t = ri(3, 5), a = ri(0, t), ok = rnd() < 0.5, b = ok ? t - a : t - a + 1; return T(S(`${a} و ${b} يكوّنان العدد ${t}`, `${a} and ${b} make ${t}`), ok, `${a} ${S("و", "and")} ${t - a}`); }],
        [S("بيت العدد", "Number house"), () => { const t = ri(2, 5), a = ri(0, t), k = ri(1, 3); return M(S(`في بيت العدد ${t} 🏠: الغرفة الأولى ${a}. كم في الغرفة الثانية؟`, `In the ${t} house 🏠, room one has ${a}. How many in room two?`) + (k === 1 ? "" : " ".repeat(k)), t - a, near(t - a, 0, 5), ""); }],
        [S("الأصابع", "Fingers"), () => { const a = ri(1, 4), b = ri(1, 5 - a); return M(S(`رفعت ${a} أصابع من يد و ${b} من اليد الأخرى ✋. كم إصبعًا؟`, `I hold up ${a} fingers on one hand and ${b} on the other ✋. How many fingers?`), a + b, near(a + b, 1, 5), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const t = ri(3, 5), a = ri(0, t), e = pick(EM); return M(S(`كم طريقة لتكوين ${t} من جزأين (بالصفر)؟ ${e}`, `How many ways can you make ${t} from two parts (with zero)? ${e}`), t + 1, [t, t - 1, t + 2], `0+${t} … ${t}+0`); }]
      ]
    };
  });

  // ===== 3) الأعداد من 6 إلى 10 =====
  both(3, en => {
    const S = (a, e) => en ? e : a, NM = en ? ENN : AR;
    return {
      title: S("الأعداد من 6 إلى 10", "Numbers 6 to 10"),
      intro: S("نكمل العد: ستة، سبعة، ثمانية، تسعة، عشرة! 🔟", "Let's keep counting: six, seven, eight, nine, ten! 🔟"),
      sections: [{ icon: "🔟", h: S("نعد معًا", "Count with me"), html: [6, 7, 8, 9, 10].map(n => `<p>${frame(n)} = <b>${n}</b> (${NM[n]})</p>`).join("") }],
      terms: [6, 7, 8, 9, 10].map(n => ({ t: String(n), d: NM[n] })),
      levels: [
        [S("كم العدد؟", "How many?"), () => { const n = ri(6, 10), e = pick(EM); return M(S(`كم عدد الصور؟ ${rep(e, n)}`, `How many? ${rep(e, n)}`), n, near(n, 1, 10), ""); }],
        [S("إطار العشرة", "Ten frame"), () => { const n = ri(6, 10), k = ri(1, 9); return M(S(`كم دائرة زرقاء؟ ${frame(n)}`, `How many blue dots? ${frame(n)}`) + (k > 2 ? "" : ` (${k})`), n, near(n, 1, 10), ""); }],
        [S("اسم العدد", "Number names"), () => { const n = ri(6, 10), e = pick(EM); return C(S(`ما اسم العدد ${n}؟ ${e}`, `What is the name of ${n}? ${e}`), [NM[n], ...near(n, 1, 10).slice(0, 3).map(x => NM[x])], ""); }],
        [S("رمز العدد", "Number symbols"), () => { const n = ri(6, 10), e = pick(EM); return M(S(`اكتب العدد «${NM[n]}» بالأرقام ${e}`, `Write "${NM[n]}" as a number ${e}`), n, near(n, 1, 10), ""); }],
        [S("العدد التالي", "Next number"), () => { const n = ri(5, 9), e = pick(EM); return M(S(`ما العدد الذي يأتي بعد ${n}؟ ${e}`, `What comes after ${n}? ${e}`), n + 1, [n, n - 1, n + 2 > 10 ? n - 2 : n + 2], ""); }],
        [S("العدد السابق", "Number before"), () => { const n = ri(6, 10), e = pick(EM); return M(S(`ما العدد الذي يأتي قبل ${n}؟ ${e}`, `What comes before ${n}? ${e}`), n - 1, [n, n - 2, n + 1 > 10 ? n - 3 : n + 1], ""); }],
        [S("العدد الناقص", "Missing number"), () => { const k = ri(5, 9), e = pick(EM); const seq = [5, 6, 7, 8, 9, 10].map(x => x === k + 1 ? "□" : x).join(" , "); return M(`${seq} ${e}`, k + 1, near(k + 1, 1, 10), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(6, 10), e = pick(EM), ok = rnd() < 0.5, s = ok ? n : n - 1; return T(S(`${rep(e, n)} عددها ${s}`, `${rep(e, n)} There are ${s}.`), ok, `${n}`); }],
        [S("خمسة وكم؟", "Five and how many?"), () => { const n = ri(6, 10), e = pick(EM); return M(S(`${n} = 5 و □ ${e}`, `${n} = 5 and □ ${e}`), n - 5, near(n - 5, 0, 10), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = ri(6, 9), e = pick(EM); return M(S(`معي ${rep(e, n)}. كم أحتاج لأكمل 10؟`, `I have ${rep(e, n)}. How many more to make 10?`), 10 - n, near(10 - n, 0, 10), ""); }]
      ]
    };
  });

  // ===== 4) تكوين الأعداد من 6 إلى 10 =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("تكوين الأعداد من 6 إلى 10", "Making numbers 6 to 10"),
      intro: S("العدد 10 = 7 و 3 = 6 و 4 = 5 و 5 … هيا نكتشف مكونات الأعداد! 🧩", "10 = 7 and 3 = 6 and 4 = 5 and 5 … let's find the parts of numbers! 🧩"),
      sections: [{ icon: "🧩", h: S("أصدقاء العشرة", "Friends of ten"), html: "<p>1 + 9 ، 2 + 8 ، 3 + 7 ، 4 + 6 ، 5 + 5</p>" }],
      terms: [{ t: S("أصدقاء العشرة", "friends of ten"), d: S("عددان مجموعهما 10", "two numbers that make 10") }],
      levels: [
        [S("الجزء الناقص من 6", "Missing part of 6"), () => { const a = ri(0, 6), e = pick(EM); return M(S(`6 = ${a} و □ ${e}`, `6 = ${a} and □ ${e}`), 6 - a, near(6 - a, 0, 10), ""); }],
        [S("الجزء الناقص من 7", "Missing part of 7"), () => { const a = ri(0, 7), e = pick(EM); return M(S(`7 = □ و ${a} ${e}`, `7 = □ and ${a} ${e}`), 7 - a, near(7 - a, 0, 10), ""); }],
        [S("الجزء الناقص من 8", "Missing part of 8"), () => { const a = ri(0, 8), e = pick(EM); return M(S(`8 = ${a} و □ ${e}`, `8 = ${a} and □ ${e}`), 8 - a, near(8 - a, 0, 10), ""); }],
        [S("الجزء الناقص من 9", "Missing part of 9"), () => { const a = ri(0, 9), e = pick(EM); return M(S(`9 = □ و ${a} ${e}`, `9 = □ and ${a} ${e}`), 9 - a, near(9 - a, 0, 10), ""); }],
        [S("أصدقاء العشرة", "Friends of ten"), () => { const a = ri(0, 10), e = pick(EM); return M(S(`10 = ${a} و □ ${e}`, `10 = ${a} and □ ${e}`), 10 - a, near(10 - a, 0, 10), ""); }],
        [S("لونان", "Two colours"), () => { const a = ri(2, 7), b = ri(1, 10 - a); if (a + b < 6) return null; const e1 = pick(["🔴", "🟢", "🟡"]), e2 = pick(["🔵", "🟣", "🟠"]); return M(S(`كم المجموع؟ ${rep(e1, a)}${rep(e2, b)}`, `How many in all? ${rep(e1, a)}${rep(e2, b)}`), a + b, near(a + b, 1, 10), ""); }],
        [S("كم المخفي؟", "How many are hidden?"), () => { const t = ri(6, 10), a = ri(1, t - 1), e = pick(EM); return M(S(`معي ${t} ${e}، أرى ${rep(e, a)} والباقي مخفي. كم المخفي؟`, `I have ${t} ${e}. I see ${rep(e, a)}. How many are hidden?`), t - a, near(t - a, 0, 10), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const t = ri(6, 10), a = ri(0, t), ok = rnd() < 0.5, b = ok ? t - a : t - a + 1; return T(S(`${a} و ${b} يكوّنان العدد ${t}`, `${a} and ${b} make ${t}`), ok, ""); }],
        [S("أي زوج؟", "Which pair?"), () => { const t = ri(6, 10), a = ri(1, t - 1), k = ri(1, 9); return C(S(`أي زوج يكوّن العدد ${t}؟`, `Which pair makes ${t}?`) + (k > 4 ? "" : ` (${k})`), [`${a} ${S("و", "and")} ${t - a}`, `${a} ${S("و", "and")} ${t - a + 1}`, `${a + 1} ${S("و", "and")} ${t - a + 1}`, `${a} ${S("و", "and")} ${t - a - 1}`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1, 4), b = ri(1, 4), c = 10 - a - b; if (c < 1) return null; return M(S(`10 = ${a} و ${b} و □`, `10 = ${a} and ${b} and □`), c, near(c, 0, 10), ""); }]
      ]
    };
  });

  // ===== 5) الصفر ومقارنة الأعداد =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    const GT = S("أكبر من", "greater than"), LT = S("أصغر من", "less than"), EQ = S("يساوي", "equal to");
    return {
      title: S("الصفر ومقارنة الأعداد", "Zero and comparing numbers"),
      intro: S("الصفر يعني لا شيء! ونقارن الأعداد بالرموز > و < و =. 🐊", "Zero means nothing! We compare numbers with >, < and =. 🐊"),
      sections: [{ icon: "🐊", h: S("المقارنة", "Comparing"), html: S("<p>صندوق فارغ ⬜ = 0.</p><p>7 > 4 (سبعة أكبر من أربعة) ، 2 < 6 (اثنان أصغر من ستة) ، 5 = 5.</p><p>فم التمساح مفتوح دائمًا نحو العدد الأكبر 🐊.</p>", "<p>An empty box ⬜ = 0.</p><p>7 > 4 (seven is greater than four), 2 < 6 (two is less than six), 5 = 5.</p><p>The crocodile's mouth always opens to the bigger number 🐊.</p>") }],
      terms: [{ t: "0", d: S("صفر: لا شيء", "zero: nothing") }, { t: ">", d: GT }, { t: "<", d: LT }],
      levels: [
        [S("الصفر", "Zero"), () => { const e = pick(EM), k = ri(1, 18); return M(S(`كان معي ${rep(e, 1)}${k > 9 ? "" : " وأكلته"} … ثم لم يبق شيء. كم معي الآن؟ ${"⬜".repeat(1)}`, `I had ${rep(e, 1)} and then nothing was left. How many now? ⬜`) + (k > 9 ? "" : " ".repeat(k)), 0, [1, 2, 10], ""); }],
        [S("> أم < أم =", "> or < or ="), () => { const a = ri(0, 10), b = ri(0, 10); const s = a > b ? ">" : a < b ? "<" : "="; return C(`${a} □ ${b}`, [s, ...[">", "<", "="].filter(x => x !== s), "+"], ""); }],
        [S("الأكبر", "The greatest"), () => { const v = shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4); return C(S(`أي عدد أكبر؟ ${v.join(" ، ")}`, `Which number is greatest? ${v.join(", ")}`), [Math.max(...v), ...v.filter(x => x !== Math.max(...v))].map(String), ""); }],
        [S("الأصغر", "The least"), () => { const v = shuf([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4); return C(S(`أي عدد أصغر؟ ${v.join(" ، ")}`, `Which number is least? ${v.join(", ")}`), [Math.min(...v), ...v.filter(x => x !== Math.min(...v))].map(String), ""); }],
        [S("مقارنة المجموعات", "Compare groups"), () => { const a = ri(1, 8), b = ri(1, 8); if (a === b) return null; const e = pick(EM), f2 = pick(EM.filter(x => x !== e)); return C(S(`أي المجموعتين أكثر؟ (أ) ${rep(e, a)} (ب) ${rep(f2, b)}`, `Which group has more? (a) ${rep(e, a)} (b) ${rep(f2, b)}`), a > b ? [S("المجموعة (أ)", "group (a)"), S("المجموعة (ب)", "group (b)"), S("متساويتان", "the same"), S("لا شيء", "neither")] : [S("المجموعة (ب)", "group (b)"), S("المجموعة (أ)", "group (a)"), S("متساويتان", "the same"), S("لا شيء", "neither")], `${a} ${S("و", "and")} ${b}`); }],
        [S("الكلمات", "Words"), () => { const a = ri(0, 10), b = ri(0, 10); const s = a > b ? GT : a < b ? LT : EQ; return C(`${a} … ${b}`, [s, ...[GT, LT, EQ].filter(x => x !== s), S("ضعف", "double")], ""); }],
        [S("ترتيب تصاعدي", "Smallest to biggest"), () => { const v = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3); const up = v.slice().sort((x, y) => x - y); return C(S(`رتب من الأصغر للأكبر: ${v.join(" ، ")}`, `Order from smallest: ${v.join(", ")}`), [up.join(" , "), up.slice().reverse().join(" , "), [up[1], up[0], up[2]].join(" , "), [up[0], up[2], up[1]].join(" , ")], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(0, 10), b = ri(0, 10); if (a === b) return null; const ok = rnd() < 0.5, s = ok ? (a > b ? ">" : "<") : (a > b ? "<" : ">"); return T(`${a} ${s} ${b}`, ok, ""); }],
        [S("بين عددين", "In between"), () => { const a = ri(0, 8); return M(S(`ما العدد الذي يقع بين ${a} و ${a + 2}؟`, `What number is between ${a} and ${a + 2}?`) + ` ${pick(EM)}`, a + 1, [a, a + 2, a + 3], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1, 9); return M(S(`أنا عدد أكبر من ${a - 1} وأصغر من ${a + 1}. من أنا؟`, `I am greater than ${a - 1} and less than ${a + 1}. Who am I?`) + ` ${pick(EM)}`, a, [a - 1, a + 1, a + 2], ""); }]
      ]
    };
  });
})();
