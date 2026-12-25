/* كي جي 2 – الرياضيات (عربي) و Math (لغات): ملف واحد يسجّل كل الدروس */
(() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const relation = (lang, value) => {
    const text = String(value);
    return lang === "en" || !/[<>≤≥≠±]/.test(text) ? value : `<span class="m" dir="ltr">${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span>`;
  };
  const EMO = ["🍎", "🍌", "🍓", "🍇", "⭐", "🌸", "🐟", "🐤", "🐞", "🎈", "⚽", "🚗", "🍪", "🦋", "🐱", "🌙", "🍋", "🐢", "🍩", "🐝"];
  const grp = (e, n) => { let s = ""; for (let i = 0; i < n; i++) s += e + ((i + 1) % 5 === 0 && i + 1 < n ? " " : ""); return s; };

  const LANG = {
    ar: {
      d: n => String(n).replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]),
      w: ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر", "عشرون"],
      sep: " ، ",
      count: (e, g) => `كم ${e} هنا؟ ${g}`,
      which: (n, e) => `أيّ مجموعة فيها ${n} ${e}؟`,
      read: n => `العدد ( ${n} ) نقرؤه:`,
      write: w => `كيف نكتب العدد «${w}» بالأرقام؟`,
      after: n => `ما العدد الذي يأتي بعد ${n}؟`,
      before: n => `ما العدد الذي يأتي قبل ${n}؟`,
      missing: s => `ما العدد الناقص؟ ${s}`,
      more: (a, b) => `المجموعة ${a} أكثر من المجموعة ${b}.`,
      isN: (g, n) => `عدد الأشياء هنا ${n}: ${g}`,
      oneMore: (n, e) => `معك ${n} ${e}، وأخذت ${e} واحدًا آخر. كم صار معك؟`,
      oneLess: (n, e) => `معك ${n} ${e}، وأكلت (أو أعطيت) واحدًا. كم بقي؟`,
      bigger: (a, b) => `أيّ العددين أكبر: ${a} أم ${b}؟`,
      smaller: (a, b) => `أيّ العددين أصغر: ${a} أم ${b}؟`,
      biggest: s => `ما أكبر عدد في: ${s}؟`,
      smallest: s => `ما أصغر عدد في: ${s}؟`,
      order: s => `رتّب من الأصغر إلى الأكبر: ${s}`,
      tens: (n, o) => `${n} = ${"\u0661\u0660"} + ${o}`,
      tensQ: n => `العدد ${n} يساوي عشرة و ... ؟`,
      ok: "صح.", no: n => `خطأ: العدد الصحيح ${n}.`,
      eCount: n => `نعدّ واحدًا واحدًا: العدد ${n}.`,
      facts: [["كم عينًا لك؟ 👀", 2], ["كم أنفًا لك؟ 👃", 1], ["كم رِجلًا للبطة؟ 🦆", 2], ["كم عجلة للدراجة؟ 🚲", 2], ["كم رِجلًا للقطة؟ 🐱", 4], ["كم ضلعًا للمثلث؟ 🔺", 3], ["كم إصبعًا في يدك الواحدة؟ ✋", 5], ["كم رِجلًا للنملة؟ 🐜", 6], ["كم رِجلًا للعنكبوت؟ 🕷️", 8], ["كم يومًا في الأسبوع؟ 📅", 7], ["كم إصبعًا في يديك معًا؟ 🙌", 10], ["كم عجلة للسيارة؟ 🚗", 4], ["كم أذنًا للأرنب؟ 🐰", 2], ["كم شمسًا في السماء؟ ☀️", 1], ["كم جناحًا للعصفور؟ 🐦", 2], ["كم فمًا لك؟ 👄", 1], ["كم ضلعًا للمربع؟ 🟦", 4], ["كم رِجلًا للدجاجة؟ 🐔", 2], ["كم ركنًا للمثلث؟ 🔺", 3], ["كم ذراعًا للأخطبوط؟ 🐙", 8]],
      lv: ["نعدّ معًا", "أين المجموعة؟", "نقرأ ونكتب الأعداد", "قبل وبعد", "العدد الناقص", "أكثر وأقل", "صح أم خطأ؟", "واحد زيادة وواحد أقل", "أعداد حولنا", "التحدي الكبير"]
    },
    en: {
      d: n => String(n),
      w: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"],
      sep: ", ",
      count: (e, g) => `How many ${e} are there? ${g}`,
      which: (n, e) => `Which group has ${n} ${e}?`,
      read: n => `How do we read the number ${n}?`,
      write: w => `Which number is "${w}"?`,
      after: n => `Which number comes after ${n}?`,
      before: n => `Which number comes before ${n}?`,
      missing: s => `What is the missing number? ${s}`,
      more: (a, b) => `The group ${a} has more than the group ${b}.`,
      isN: (g, n) => `There are ${n} here: ${g}`,
      oneMore: (n, e) => `You have ${n} ${e}. You get one more ${e}. How many now?`,
      oneLess: (n, e) => `You have ${n} ${e}. You give one away. How many are left?`,
      bigger: (a, b) => `Which number is bigger: ${a} or ${b}?`,
      smaller: (a, b) => `Which number is smaller: ${a} or ${b}?`,
      biggest: s => `What is the biggest number: ${s}?`,
      smallest: s => `What is the smallest number: ${s}?`,
      order: s => `Order from smallest to biggest: ${s}`,
      tens: (n, o) => `${n} = ten and ${o}`,
      tensQ: n => `${n} is ten and how many ones?`,
      ok: "True.", no: n => `False: the right number is ${n}.`,
      eCount: n => `Count one by one: ${n}.`,
      facts: [["How many eyes do you have? 👀", 2], ["How many noses do you have? 👃", 1], ["How many legs does a duck have? 🦆", 2], ["How many wheels does a bike have? 🚲", 2], ["How many legs does a cat have? 🐱", 4], ["How many sides does a triangle have? 🔺", 3], ["How many fingers are on one hand? ✋", 5], ["How many legs does an ant have? 🐜", 6], ["How many legs does a spider have? 🕷️", 8], ["How many days are in a week? 📅", 7], ["How many fingers are on two hands? 🙌", 10], ["How many wheels does a car have? 🚗", 4], ["How many ears does a rabbit have? 🐰", 2], ["How many suns are in the sky? ☀️", 1], ["How many wings does a bird have? 🐦", 2], ["How many mouths do you have? 👄", 1], ["How many sides does a square have? 🟦", 4], ["How many legs does a hen have? 🐔", 2], ["How many corners does a triangle have? 🔺", 3], ["How many arms does an octopus have? 🐙", 8], ["How many toes are on two feet? 🦶", 10]],
      lv: ["Let's count", "Find the group", "Read and write numbers", "Before and after", "Missing numbers", "More and less", "True or false?", "One more, one less", "Numbers around us", "Big challenge"]
    }
  };

  // 4 أعداد مختلفة: الإجابة أولًا ثم أعداد قريبة منها
  function nOpts(ans, lo, hi) {
    const out = [ans];
    const near = shuf([ans - 1, ans + 1, ans - 2, ans + 2, ans + 3, ans - 3]);
    for (const x of near) if (x >= lo && x <= hi && !out.includes(x) && out.length < 4) out.push(x);
    for (const x of shuf(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i))) if (!out.includes(x) && out.length < 4) out.push(x);
    for (let x = 1; out.length < 4; x++) if (!out.includes(x)) out.push(x);
    return out;
  }

  // يبني 10 مستويات × 10، وما ينقص من نوع يكمل من الأنواع التالية ثم السابقة
  function build(pools, names) {
    const seen = new Set();
    const lists = pools.map(p => p.filter(q => !seen.has(q.q) && seen.add(q.q)));
    return names.map((name, i) => {
      const qs = [];
      const take = j => { while (lists[j] && lists[j].length && qs.length < 10) qs.push(lists[j].shift()); };
      take(i);
      for (let j = i + 1; j < lists.length && qs.length < 10; j++) take(j);
      for (let j = 0; j < lists.length && qs.length < 10; j++) take(j);
      return { name, questions: qs };
    });
  }

  // ===== دروس الأعداد =====
  function numLesson(lang, id, title, F, lo, hi, intro) {
    seed = 13 + id.length * 7 + F[0] * 101 + (lang === "en" ? 5 : 0);
    const L = LANG[lang], D = L.d;
    const opts = (n, a = lo, b = hi) => nOpts(n, Math.max(1, a), b).map(D);
    const E = shuf(EMO);
    const P = [[], [], [], [], [], [], [], [], []];
    const big = hi > 10;
    // 1 العد
    E.forEach((e, i) => F.forEach((n, k) => { if ((i + k) % 2 === 0 || F.length <= 2) P[0].push(C(L.count(e, grp(e, n)), opts(n, 1, Math.max(hi, 5)), L.eCount(D(n)))); }));
    // 2 أين المجموعة / عشرات وآحاد
    if (!big) E.forEach((e, i) => { const n = F[i % F.length]; const o = nOpts(n, 1, Math.max(hi, 5)); P[1].push(C(L.which(D(n), e), o.map(x => grp(e, x)), L.eCount(D(n)))); });
    else F.forEach(n => { if (n > 10 && n < 20) { P[1].push(C(L.tensQ(D(n)), nOpts(n - 10, 1, 9).map(D), L.tens(D(n), D(n - 10)))); P[1].push(T(L.tens(D(n), D(n - 10)), true, L.ok)); P[1].push(T(L.tens(D(n), D(n - 9)), false, L.tens(D(n), D(n - 10)))); } });
    // 3 قراءة وكتابة
    const rng = []; for (let n = lo; n <= hi; n++) rng.push(n);
    shuf(rng).forEach(n => {
      const ws = nOpts(n, 0, 20).map(x => L.w[x]);
      P[2].push(C(L.read(D(n)), ws, `${D(n)} = ${L.w[n]}`));
      P[2].push(C(L.write(L.w[n]), opts(n, 1, Math.max(hi, 5)), `${L.w[n]} = ${D(n)}`));
    });
    // 4 قبل وبعد
    rng.forEach(n => {
      if (n + 1 <= Math.max(hi, 3)) P[3].push(C(L.after(D(n)), opts(n + 1, 1, Math.max(hi, 5)), `${D(n)}${L.sep}${D(n + 1)}`));
      if (n - 1 >= 1) P[3].push(C(L.before(D(n)), opts(n - 1, 1, Math.max(hi, 5)), `${D(n - 1)}${L.sep}${D(n)}`));
    });
    // 5 العدد الناقص
    const top = Math.max(hi, 4);
    for (let s = Math.max(1, lo - 2); s + 2 <= top; s++) for (let m = 0; m < 3; m++) {
      const seq = [s, s + 1, s + 2].map((x, k) => k === m ? "□" : D(x)).join(L.sep);
      P[4].push(C(L.missing(seq), opts(s + m, 1, top), [s, s + 1, s + 2].map(D).join(L.sep)));
    }
    // 6 أكثر وأقل
    E.forEach((e, i) => {
      const a = F[i % F.length], b = nOpts(a, 1, Math.min(Math.max(hi, 4), 10))[1 + (i % 3)];
      if (!big) P[5].push(T(L.more(grp(e, a), grp(e, b)), a > b, a > b ? L.ok : relation(lang, `${D(a)} < ${D(b)}`)));
      P[5].push(C(L.bigger(D(a), D(b)), [Math.max(a, b), Math.min(a, b), ...nOpts(a + b, 1, 20).filter(x => x !== a && x !== b).slice(0, 2)].map(D), relation(lang, `${D(Math.max(a, b))} > ${D(Math.min(a, b))}`)));
    });
    // 7 صح أم خطأ في العد
    E.forEach((e, i) => { const n = F[(i + 1) % F.length]; const m = i % 2 ? n : nOpts(n, 1, Math.max(hi, 5))[1]; P[6].push(T(L.isN(grp(e, n), D(m)), m === n, m === n ? L.ok : L.no(D(n)))); });
    // 8 واحد زيادة وواحد أقل
    E.forEach((e, i) => {
      const n = F[i % F.length];
      if (i % 2 === 0 && n - 1 >= 1) P[7].push(C(L.oneMore(D(n - 1), e), opts(n, 1, Math.max(hi, 5)), `${D(n - 1)} + ${D(1)} = ${D(n)}`));
      else if (n + 1 <= 20) P[7].push(C(L.oneLess(D(n + 1), e), opts(n, 1, Math.max(hi, 5)), `${D(n + 1)} − ${D(1)} = ${D(n)}`));
    });
    // 9 أعداد حولنا
    L.facts.forEach(([q, n]) => { if (n >= lo && n <= hi) P[8].push(C(q, opts(n, 1, Math.max(hi, 5)), D(n))); });
    const pools = P.map(shuf);
    pools.push(shuf(L.facts.filter(f => f[1] <= hi).map(([q, n]) => C(q, opts(n, 1, Math.max(hi, 10)), D(n)))));
    registerLesson({
      id, title, lang: lang === "en" ? "en" : undefined, intro,
      sections: [
        { icon: "🔢", h: lang === "en" ? "Meet the numbers" : "نتعرّف على الأعداد", html: `<div style="display:flex;flex-wrap:wrap;gap:.6em;justify-content:center">${F.map(n => `<div style="text-align:center;border:2px dashed #c9b6ff;border-radius:14px;padding:.4em .8em"><div style="font-size:2.4em;font-weight:800">${D(n)}</div><div>${L.w[n]}</div><div style="font-size:1.1em">${grp(E[n % E.length], n)}</div></div>`).join("")}</div>` },
        { icon: "🪜", h: lang === "en" ? "Counting order" : "ترتيب الأعداد", html: `<p style="font-size:1.4em;text-align:center">${rng.map(D).join(L.sep)}</p><p>${lang === "en" ? "Each number is one more than the number before it." : "كل عدد يزيد واحدًا على العدد الذي قبله."}</p>` },
        { icon: "💡", h: lang === "en" ? "Tip" : "نصيحة", html: lang === "en" ? "<p>Touch each thing with your finger as you count, and say the last number out loud: that is how many!</p>" : "<p>المس كل شيء بإصبعك وأنت تعدّ، وآخر عدد تقوله هو عدد الأشياء كلها!</p>" }
      ],
      terms: F.map(n => ({ t: D(n), d: L.w[n] })),
      levels: build(pools, L.lv)
    });
  }

  numLesson("ar", "kg2-ma-1", "العددان ١ و ٢", [1, 2], 1, 2, "هيا نتعرّف على العدد واحد ( ١ ) والعدد اثنين ( ٢ )، ونعدّ بهما أشياء كثيرة حولنا. 🍎");
  numLesson("ar", "kg2-ma-2", "العددان ٣ و ٤", [3, 4], 1, 4, "تعرّفنا على ١ و ٢، واليوم نتعرّف على ثلاثة ( ٣ ) وأربعة ( ٤ ). 🐞");
  numLesson("ar", "kg2-ma-3", "العددان ٥ و ٦", [5, 6], 1, 6, "خمسة ( ٥ ) مثل أصابع يدك الواحدة، وستة ( ٦ ) تزيد عليها واحدًا! ✋");
  numLesson("ar", "kg2-ma-4", "العددان ٧ و ٨", [7, 8], 1, 8, "سبعة ( ٧ ) مثل أيام الأسبوع، وثمانية ( ٨ ) مثل أرجل العنكبوت! 🕷️");
  numLesson("ar", "kg2-ma-5", "العددان ٩ و ١٠", [9, 10], 1, 10, "تسعة ( ٩ ) وعشرة ( ١٠ ) مثل أصابع يديك معًا! 🙌");
  numLesson("en", "kg2-me-1", "Numbers 1 to 5", [1, 2, 3, 4, 5], 1, 5, "Let's learn the numbers one to five and count fun things! 🍎");
  numLesson("en", "kg2-me-2", "Numbers 6 to 10", [6, 7, 8, 9, 10], 1, 10, "Now we count bigger: six, seven, eight, nine and ten! 🙌");
  numLesson("en", "kg2-me-3", "Numbers 11 to 20", [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], 1, 20, "Numbers 11 to 20 are a ten and some more ones. Let's count! 🔟");
  numLesson("ar", "kg2-ma-10", "العددان ١١ و ١٢", [11, 12], 1, 12, "بعد العشرة تبدأ الأعداد الكبيرة: أحد عشر ( ١١ ) واثنا عشر ( ١٢ )، وكل عدد منهما عشرة وزيادة. 🔟");
  numLesson("ar", "kg2-ma-11", "العددان ١٣ و ١٤", [13, 14], 1, 14, "ثلاثة عشر ( ١٣ ) وأربعة عشر ( ١٤ ): نعدّ إلى العشرة ثم نزيد عليها. 🍪");
  numLesson("ar", "kg2-ma-12", "العددان ١٥ و ١٦", [15, 16], 1, 16, "خمسة عشر ( ١٥ ) وستة عشر ( ١٦ )، ونعدّ واحدًا واحدًا حتى نتأكد. 🎈");
  numLesson("ar", "kg2-ma-13", "العددان ١٧ و ١٨", [17, 18], 1, 18, "سبعة عشر ( ١٧ ) وثمانية عشر ( ١٨ )، ونقارن بينهما: أيّهما أكبر؟ 🐞");
  numLesson("ar", "kg2-ma-14", "العددان ١٩ و ٢٠", [19, 20], 1, 20, "آخر عددين في الكتاب: تسعة عشر ( ١٩ ) وعشرون ( ٢٠ )، وبعدهما نعدّ إلى ما لا نهاية! 🌟");

  // ===== العد والمقارنة =====
  function compareLesson(lang, id, title, hi, intro) {
    seed = 77 + hi + (lang === "en" ? 3 : 0);
    const L = LANG[lang], D = L.d, E = shuf(EMO);
    const P = [[], [], [], [], [], [], [], [], [], []];
    const pairs = []; for (let a = 1; a <= hi; a++) for (let b = 1; b <= hi; b++) if (a !== b) pairs.push([a, b]);
    const pr = shuf(pairs);
    E.forEach((e, i) => { const n = 1 + Math.floor(rnd() * Math.min(hi, 10)); P[0].push(C(L.count(e, grp(e, n)), nOpts(n, 1, hi).map(D), L.eCount(D(n)))); });
    pr.slice(0, 14).forEach(([a, b]) => P[1].push(C(L.bigger(D(a), D(b)), [Math.max(a, b), Math.min(a, b), ...nOpts(a, 1, hi).filter(x => x !== a && x !== b).slice(0, 2)].map(D), relation(lang, `${D(Math.max(a, b))} > ${D(Math.min(a, b))}`))));
    pr.slice(14, 28).forEach(([a, b]) => P[2].push(C(L.smaller(D(a), D(b)), [Math.min(a, b), Math.max(a, b), ...nOpts(b, 1, hi).filter(x => x !== a && x !== b).slice(0, 2)].map(D), relation(lang, `${D(Math.min(a, b))} < ${D(Math.max(a, b))}`))));
    const sym = (a, b) => a > b ? ">" : a < b ? "<" : "=";
    pr.slice(28, 40).concat([[3, 3], [5, 5], [7, 7]]).forEach(([a, b]) => P[3].push(C((lang === "en" ? "Choose the sign: " : "اختر العلامة: ") + `${D(a)} □ ${D(b)}`, [sym(a, b), ...[">", "<", "="].filter(s => s !== sym(a, b)), "+"].map(s => relation(lang, s)), relation(lang, `${D(a)} ${sym(a, b)} ${D(b)}`))));
    for (let k = 0; k < 12; k++) { const s = shuf(Array.from({ length: hi }, (_, i) => i + 1)).slice(0, 4); P[4].push(C(L.biggest(s.map(D).join(L.sep)), [Math.max(...s), ...s.filter(x => x !== Math.max(...s))].map(D), D(Math.max(...s)))); }
    for (let k = 0; k < 12; k++) { const s = shuf(Array.from({ length: hi }, (_, i) => i + 1)).slice(0, 4); P[5].push(C(L.smallest(s.map(D).join(L.sep)), [Math.min(...s), ...s.filter(x => x !== Math.min(...s))].map(D), D(Math.min(...s)))); }
    for (let k = 0; k < 12; k++) {
      const s = shuf(Array.from({ length: hi }, (_, i) => i + 1)).slice(0, 3), ok = s.slice().sort((a, b) => a - b);
      const perms = [ok, [ok[1], ok[0], ok[2]], [ok[2], ok[1], ok[0]], [ok[0], ok[2], ok[1]]].map(p => p.map(D).join(L.sep));
      P[6].push(C(L.order(s.map(D).join(L.sep)), perms, perms[0]));
    }
    pr.slice(40, 52).forEach(([a, b], i) => { const e = E[i % E.length]; P[7].push(T(L.more(grp(e, a), grp(e, b)), a > b, a > b ? L.ok : relation(lang, `${D(a)} < ${D(b)}`))); });
    for (let n = 1; n < hi; n++) { P[8].push(C(L.after(D(n)), nOpts(n + 1, 1, hi).map(D), D(n + 1))); P[8].push(C(L.before(D(n + 1)), nOpts(n, 1, hi).map(D), D(n))); }
    for (let s = 1; s + 2 <= hi; s++) { const m = s % 3; P[9].push(C(L.missing([s, s + 1, s + 2].map((x, k) => k === m ? "□" : D(x)).join(L.sep)), nOpts(s + m, 1, hi).map(D), [s, s + 1, s + 2].map(D).join(L.sep))); }
    const names = lang === "en" ? ["Count it", "Which is bigger?", "Which is smaller?", "> < or =", "The biggest number", "The smallest number", "Put in order", "More or less?", "Before and after", "Big challenge"]
                                : ["نعدّ معًا", "الأكبر", "الأصغر", `العلامات ${relation(lang, ">") } ${relation(lang, "<")} =`, "أكبر عدد", "أصغر عدد", "نرتّب الأعداد", "أكثر أم أقل؟", "قبل وبعد", "التحدي الكبير"];
    registerLesson({
      id, title, lang: lang === "en" ? "en" : undefined, intro,
      sections: lang === "en" ? [
        { icon: "🐊", h: "Bigger and smaller", html: `<p>The crocodile's mouth always opens to the <b>bigger</b> number: ${D(7)} &gt; ${D(3)} and ${D(2)} &lt; ${D(9)}. If both are the same we use <b>=</b>: ${D(5)} = ${D(5)}.</p>` },
        { icon: "🪜", h: "Counting order", html: `<p style="text-align:center;font-size:1.3em">${Array.from({ length: hi }, (_, i) => D(i + 1)).join(L.sep)}</p><p>A number that comes later when we count is bigger.</p>` }
      ] : [
        { icon: "🐊", h: "أكبر وأصغر", html: `<p>فم التمساح المفتوح يأكل دائمًا العدد <b>الأكبر</b>: ${relation(lang, `${D(7)} > ${D(3)}`)} و ${relation(lang, `${D(2)} < ${D(9)}`)}. وإذا تساوى العددان نضع <b>=</b> مثل ${D(5)} = ${D(5)}.</p>` },
        { icon: "🪜", h: "ترتيب الأعداد", html: `<p style="text-align:center;font-size:1.3em">${Array.from({ length: hi }, (_, i) => D(i + 1)).join(L.sep)}</p><p>العدد الذي يأتي بعد غيره في العدّ يكون أكبر منه.</p>` }
      ],
      terms: lang === "en" ? [{ t: ">", d: "bigger than" }, { t: "<", d: "smaller than" }, { t: "=", d: "equal to" }] : [{ t: relation(lang, ">"), d: "أكبر من" }, { t: relation(lang, "<"), d: "أصغر من" }, { t: "=", d: "يساوي" }],
      levels: build(P.map(shuf), names)
    });
  }
  compareLesson("ar", "kg2-ma-6", "العد والمقارنة حتى ١٠", 10, "نعدّ الأشياء حتى ١٠، ونعرف أيّ عدد أكبر وأيّ عدد أصغر، ونرتّب الأعداد. 🐊");
  compareLesson("en", "kg2-me-4", "Counting and comparing", 20, "Let's count up to 20, find the bigger and the smaller number, and put numbers in order. 🐊");

  // ===== الأشكال الهندسية =====
  const COL = { red: ["#e53935", "أحمر", "red"], green: ["#43a047", "أخضر", "green"], blue: ["#1e88e5", "أزرق", "blue"], yellow: ["#fdd835", "أصفر", "yellow"], orange: ["#fb8c00", "برتقالي", "orange"], purple: ["#8e24aa", "بنفسجي", "purple"] };
  const SHP = {
    circle:   { ar: "دائرة", en: "circle",    s: 0, svg: c => `<circle cx="22" cy="22" r="18" fill="${c}"/>`, obj: ["🍩", "⚽", "🕐", "🌕", "🍪", "🎯"] },
    square:   { ar: "مربع",  en: "square",    s: 4, svg: c => `<rect x="5" y="5" width="34" height="34" fill="${c}"/>`, obj: ["🎲", "🔲", "🟫", "🖼️"] },
    triangle: { ar: "مثلث",  en: "triangle",  s: 3, svg: c => `<polygon points="22,3 41,40 3,40" fill="${c}"/>`, obj: ["🍕", "⛺", "📐", "🧀"] },
    rect:     { ar: "مستطيل", en: "rectangle", s: 4, svg: c => `<rect x="2" y="11" width="40" height="22" fill="${c}"/>`, obj: ["🚪", "📱", "📺", "📖", "✉️"] }
  };
  const draw = (k, col) => `<svg width="44" height="44" viewBox="0 0 44 44" style="vertical-align:middle">${SHP[k].svg(COL[col][0])}</svg>`;
  function shapesLesson(lang, id) {
    seed = lang === "en" ? 501 : 502;
    const en = lang === "en", D = LANG[lang].d, K = Object.keys(SHP), CL = Object.keys(COL);
    const nm = k => en ? SHP[k].en : SHP[k].ar, cn = c => en ? COL[c][2] : COL[c][1];
    const P = [[], [], [], [], [], [], [], [], [], []];
    K.forEach(k => CL.forEach(c => {
      P[0].push(C((en ? "What is this shape? " : "ما اسم هذا الشكل؟ ") + draw(k, c), [nm(k), ...K.filter(x => x !== k).map(nm)], en ? `It is a ${nm(k)}.` : `هذا ${nm(k)}.`));
      const others = K.filter(x => x !== k).map((x, i) => draw(x, CL[(CL.indexOf(c) + i + 1) % CL.length]));
      P[1].push(C(en ? `Find the ${cn(c)} ${nm(k)}:` : `أين ${nm(k) === "دائرة" ? "الدائرة" : "ال" + nm(k)} ال${cn(c)}${nm(k) === "دائرة" ? "اء" : ""}؟`, [draw(k, c), ...others], en ? `It is the ${cn(c)} ${nm(k)}.` : `الشكل المطلوب هو ${nm(k)} بلون ${cn(c)}.`));
      P[5].push(C((en ? "What color is this shape? " : "ما لون هذا الشكل؟ ") + draw(k, c), [cn(c), ...shuf(CL.filter(x => x !== c)).slice(0, 3).map(cn)], en ? `The color is ${cn(c)}.` : `لونه ${cn(c)}.`));
    }));
    // fix Arabic feminine color names for the circle
    P[1].forEach(q => { q.q = q.q.replace("الأحمراء", "الحمراء").replace("الأخضراء", "الخضراء").replace("الأزرقاء", "الزرقاء").replace("الأصفراء", "الصفراء").replace("البرتقالياء", "البرتقالية").replace("البنفسجياء", "البنفسجية"); });
    K.forEach(k => SHP[k].obj.forEach(o => P[2].push(C((en ? "This thing looks like which shape? " : "هذا الشيء يشبه أيّ شكل؟ ") + `<span style="font-size:1.6em">${o}</span>`, [nm(k), ...K.filter(x => x !== k).map(nm)], en ? `It looks like a ${nm(k)}.` : `هذا الشيء يشبه ${nm(k)}.`))));
    K.forEach(k => {
      P[3].push(C(en ? `How many sides does a ${nm(k)} have?` : `كم ضلعًا لل${nm(k) === "دائرة" ? "دائرة" : nm(k)}؟`, nOpts(SHP[k].s, 0, 5).map(D), k === "circle" ? (en ? "A circle has no straight sides." : "الدائرة ليس لها أضلاع مستقيمة.") : D(SHP[k].s)));
      P[3].push(C(en ? `How many corners does a ${nm(k)} have?` : `كم ركنًا لل${nm(k)}؟`, nOpts(SHP[k].s, 0, 5).map(D), k === "circle" ? (en ? "A circle has no corners: it is round." : "الدائرة ليس لها أركان، فهي مستديرة.") : D(SHP[k].s)));
    });
    P[3].push(C(en ? "Which shape is round with no corners?" : "أيّ شكل مستدير ليس له أركان؟", ["circle", "square", "triangle", "rectangle"].map(k => nm(k === "rectangle" ? "rect" : k)), en ? "The circle is round and has no corners." : "الدائرة مستديرة وليس لها أركان."));
    P[3].push(C(en ? "Which shape has 3 sides?" : `أيّ شكل له ${D(3)} أضلاع؟`, [nm("triangle"), nm("square"), nm("rect"), nm("circle")], en ? "A triangle has 3 sides." : "المثلث له ثلاثة أضلاع."));
    P[3].push(C(en ? "Which shape has 4 equal sides?" : "أيّ شكل له ٤ أضلاع متساوية؟", [nm("square"), nm("rect"), nm("triangle"), nm("circle")], en ? "A square has 4 equal sides." : "المربع له أربعة أضلاع متساوية."));
    P[3].push(C(en ? "Which shape has 2 long sides and 2 short sides?" : "أيّ شكل له ضلعان طويلان وضلعان قصيران؟", [nm("rect"), nm("square"), nm("triangle"), nm("circle")], en ? "A rectangle has 2 long sides and 2 short sides." : "المستطيل له ضلعان طويلان وضلعان قصيران."));
    // counting shapes
    K.forEach((k, i) => [2, 3, 4, 5].forEach((n, j) => {
      const c = CL[(i + j) % CL.length];
      P[4].push(C((en ? `How many ${nm(k)}s? ` : `كم ${nm(k) === "دائرة" ? "دائرة" : nm(k) === "مثلث" ? "مثلثًا" : nm(k) === "مربع" ? "مربعًا" : "مستطيلًا"} هنا؟ `) + Array(n).fill(draw(k, c)).join(""), nOpts(n, 1, 6).map(D), D(n)));
    }));
    // true / false
    K.forEach(k => CL.forEach((c, j) => {
      const w = j % 2 ? k : K[(K.indexOf(k) + 1 + j % 3) % 4];
      P[6 + (j % 3 === 2 ? 1 : 0)].push(T((en ? `This is a ${nm(w)}: ` : `هذا الشكل ${nm(w)}: `) + draw(k, c), w === k, w === k ? (en ? "True." : "صح.") : (en ? `False: it is a ${nm(k)}.` : `خطأ: هذا ${nm(k)}.`)));
    }));
    // odd one out
    K.forEach(k => CL.slice(0, 4).forEach((c, j) => {
      const o = K[(K.indexOf(k) + 1 + j % 3) % 4];
      P[8].push(C(en ? "Which shape is different? " : "أيّ شكل مختلف عن الباقي؟ ", [draw(o, c), draw(k, c), draw(k, CL[(CL.indexOf(c) + 1) % 6]), draw(k, CL[(CL.indexOf(c) + 2) % 6])], en ? `The different shape is the ${nm(o)}.` : `الشكل المختلف هو ${nm(o)}.`));
    }));
    // make the odd-one-out stems distinct
    P[8].forEach((q, i) => q.q += ` (${D(i + 1)})`);
    const names = en ? ["Name the shape", "Find the shape", "Shapes around us", "Sides and corners", "Count the shapes", "Colors and shapes", "True or false?", "Look carefully", "Which is different?", "Big challenge"]
                     : ["ما اسم الشكل؟", "أين الشكل؟", "أشكال حولنا", "الأضلاع والأركان", "نعدّ الأشكال", "ألوان وأشكال", "صح أم خطأ؟", "انظر جيدًا", "الشكل المختلف", "التحدي الكبير"];
    registerLesson({
      id, lang: en ? "en" : undefined,
      title: en ? "Shapes" : "الأشكال الهندسية",
      intro: en ? "Look around you: shapes are everywhere! Let's meet the circle, the square, the triangle and the rectangle. 🔺" : "انظر حولك: الأشكال في كل مكان! هيا نتعرّف على الدائرة والمربع والمثلث والمستطيل. 🔺",
      sections: [{ icon: "🔷", h: en ? "Our shapes" : "أشكالنا", html: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.6em">${K.map((k, i) => `<div style="text-align:center;border:2px dashed #c9b6ff;border-radius:14px;padding:.5em">${draw(k, CL[i])}<div><b>${nm(k)}</b></div><div>${k === "circle" ? (en ? "round, no corners" : "مستديرة، بلا أركان") : (en ? `${SHP[k].s} sides, ${SHP[k].s} corners` : `${D(SHP[k].s)} أضلاع و ${D(SHP[k].s)} أركان`)}</div><div style="font-size:1.4em">${SHP[k].obj.slice(0, 3).join(" ")}</div></div>`).join("")}</div>` },
        { icon: "💡", h: en ? "Square or rectangle?" : "مربع أم مستطيل؟", html: en ? "<p>Both have 4 sides. In a <b>square</b> all sides are the same. A <b>rectangle</b> has 2 long sides and 2 short sides.</p>" : "<p>كلاهما له ٤ أضلاع. في <b>المربع</b> كل الأضلاع متساوية، أما <b>المستطيل</b> فله ضلعان طويلان وضلعان قصيران.</p>" }],
      terms: K.map(k => ({ t: nm(k), d: k === "circle" ? (en ? "round shape" : "شكل مستدير") : (en ? `${SHP[k].s} sides` : `${D(SHP[k].s)} أضلاع`) })),
      levels: build(P.map(shuf), names)
    });
  }
  shapesLesson("ar", "kg2-ma-7");
  shapesLesson("en", "kg2-me-5");

  // ===== الأنماط =====
  function patternsLesson(lang, id) {
    seed = lang === "en" ? 801 : 802;
    const en = lang === "en", D = LANG[lang].d;
    const SET = ["🔴", "🔵", "🟡", "🟢", "⭐", "🌙", "🍎", "🍌", "🐱", "🐶", "🌸", "⚽", "🚗", "🎈"];
    const TPL = [["AB", [0, 1]], ["AAB", [0, 0, 1]], ["ABB", [0, 1, 1]], ["ABC", [0, 1, 2]], ["AABB", [0, 0, 1, 1]]];
    const P = [[], [], [], [], [], [], [], [], [], []];
    const triples = []; for (let i = 0; i < SET.length; i++) triples.push([SET[i], SET[(i + 3) % SET.length], SET[(i + 7) % SET.length]]);
    TPL.forEach(([nmT, u], ti) => triples.forEach((tr, j) => {
      const seq = Array.from({ length: u.length * 2 + 1 }, (_, i) => tr[u[i % u.length]]);
      const ans = tr[u[seq.length % u.length]];
      const outs = shuf(SET.filter(s => !tr.includes(s)));
      const opt = [ans, ...tr.slice(0, Math.max(...u) + 1).filter(x => x !== ans), ...outs].slice(0, 4);
      const lv = ti === 0 ? 0 : ti === 1 || ti === 2 ? 1 : ti === 3 ? 2 : 3;
      P[lv].push(C((en ? "What comes next? " : "ماذا يأتي بعد ذلك؟ ") + seq.join(" ") + " ❓", opt, (en ? "The pattern repeats: " : "النمط يتكرر: ") + u.map(k => tr[k]).join("")));
      // missing in the middle
      const m = 1 + (j % (seq.length - 2));
      const s2 = seq.map((x, i) => i === m ? "❓" : x);
      P[4 + (ti % 2)].push(C((en ? "What is missing? " : "ما الناقص في النمط؟ ") + s2.join(" "), [seq[m], ...tr.slice(0, Math.max(...u) + 1).filter(x => x !== seq[m]), ...outs].slice(0, 4), (en ? "The pattern repeats: " : "النمط يتكرر: ") + u.map(k => tr[k]).join("")));
      // which unit repeats
      if (j % 2 === 0) {
        const alts = TPL.filter((_, k) => k !== ti).map(([, v]) => v.map(k => tr[k]).join(""));
        const uniqAlts = [...new Set(alts)].filter(a => a !== u.map(k => tr[k]).join(""));
        P[6].push(C((en ? "Which part repeats? " : "ما الجزء الذي يتكرر؟ ") + seq.join(" "), [u.map(k => tr[k]).join(""), ...uniqAlts].slice(0, 4), (en ? `The part that repeats is: ${u.map(k => tr[k]).join("")}` : `الجزء المتكرر هو: ${u.map(k => tr[k]).join("")}`)));
      }
      // true / false
      if (j % 2 === 1) {
        const wrong = tr[(u[seq.length % u.length] + 1) % (Math.max(...u) + 1)];
        const t = (j + ti) % 2 === 0;
        P[7].push(T((en ? "The next one is " : "الذي يأتي بعد ذلك هو ") + (t ? ans : wrong) + ": " + seq.join(" "), t, (en ? "Next: " : "التالي: ") + ans));
      }
    }));
    // number patterns
    for (let a = 1; a <= 6; a++) for (let b = a + 1; b <= a + 2; b++) {
      const seq = [a, b, a, b, a].map(D).join(LANG[lang].sep);
      P[8].push(C((en ? "What comes next? " : "ما العدد التالي؟ ") + seq + LANG[lang].sep + "□", nOpts(b, 1, 9).map(D), D(b)));
    }
    for (let s = 1; s <= 6; s++) P[8].push(C((en ? "Continue counting: " : "أكمل العدّ: ") + [s, s + 1, s + 2].map(D).join(LANG[lang].sep) + LANG[lang].sep + "□", nOpts(s + 3, 1, 10).map(D), D(s + 3)));
    // shapes / colors patterns with svg
    const CL = Object.keys(COL), K = Object.keys(SHP);
    for (let i = 0; i < 12; i++) {
      const a = [K[i % 4], CL[i % 6]], b = [K[(i + 1) % 4], CL[(i + 2) % 6]];
      const seq = [a, b, a, b, a].map(x => draw(x[0], x[1])).join(" ");
      P[9].push(C((en ? "What comes next? " : "ماذا يأتي بعد ذلك؟ ") + seq, [draw(b[0], b[1]), draw(a[0], a[1]), draw(K[(i + 2) % 4], CL[(i + 4) % 6]), draw(b[0], CL[(i + 5) % 6])], (en ? `The answer is ${a[0]} ${a[1]}.` : `الإجابة هي ${a[0]} ${a[1]}.`)));
    }
    const names = en ? ["AB patterns", "AAB and ABB", "ABC patterns", "AABB patterns", "Find the missing one", "Missing in the middle", "Which part repeats?", "True or false?", "Number patterns", "Shape patterns"]
                     : ["نمط أ ب", "نمط أ أ ب و أ ب ب", "نمط أ ب ج", "نمط أ أ ب ب", "أكمل الناقص", "الناقص في الوسط", "ما الذي يتكرر؟", "صح أم خطأ؟", "أنماط الأعداد", "أنماط الأشكال"];
    registerLesson({
      id, lang: en ? "en" : undefined,
      title: en ? "Patterns" : "الأنماط",
      intro: en ? "A pattern is something that repeats again and again in the same order. Let's find what comes next! 🔴🔵🔴🔵" : "النمط شيء يتكرر مرة بعد مرة بنفس الترتيب. هيا نكتشف ماذا يأتي بعد ذلك! 🔴🔵🔴🔵",
      sections: [
        { icon: "🔁", h: en ? "What is a pattern?" : "ما النمط؟", html: en ? "<p>Look: 🔴🔵 🔴🔵 🔴🔵 — the part <b>🔴🔵</b> repeats. So after 🔵 comes 🔴.</p><p>Patterns can repeat 2 things (🍎🍌), 3 things (⭐🌙🌸), or the same thing twice (🐱🐱🐶).</p>" : "<p>انظر: 🔴🔵 🔴🔵 🔴🔵 — الجزء <b>🔴🔵</b> يتكرر. إذن بعد 🔵 يأتي 🔴.</p><p>النمط قد يتكرر فيه شيئان (🍎🍌) أو ثلاثة (⭐🌙🌸) أو شيء مرتين (🐱🐱🐶).</p>" },
        { icon: "💡", h: en ? "How to solve" : "كيف نحل؟", html: en ? "<p>1) Find the part that repeats. 2) Say the pattern out loud. 3) Continue it!</p>" : "<p>١) ابحث عن الجزء الذي يتكرر. ٢) قل النمط بصوت عالٍ. ٣) أكمل بنفس الترتيب!</p>" }
      ],
      terms: en ? [{ t: "pattern", d: "things that repeat in the same order" }, { t: "next", d: "the one that comes after" }] : [{ t: "النمط", d: "أشياء تتكرر بنفس الترتيب" }, { t: "التالي", d: "الذي يأتي بعد ذلك" }],
      levels: build(P.map(shuf), names)
    });
  }
  patternsLesson("ar", "kg2-ma-8");
  patternsLesson("en", "kg2-me-6");

  // ===== أيام الأسبوع وشهور السنة =====
  (() => {
    seed = 901;
    const D = LANG.ar.d;
    const DAYS = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
    const MON = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const o4 = (arr, ans) => [ans, ...shuf(arr.filter(x => x !== ans)).slice(0, 3)];
    const P = [[], [], [], [], [], [], [], [], [], []];
    DAYS.forEach((d, i) => {
      P[0].push(C(`ما اليوم الذي يأتي بعد يوم ${d}؟`, o4(DAYS, DAYS[(i + 1) % 7]), `بعد ${d} يأتي ${DAYS[(i + 1) % 7]}.`));
      P[1].push(C(`ما اليوم الذي يأتي قبل يوم ${d}؟`, o4(DAYS, DAYS[(i + 6) % 7]), `قبل ${d} يأتي ${DAYS[(i + 6) % 7]}.`));
      P[2].push(C(`إذا كان اليوم ${d}، فماذا يكون غدًا؟`, o4(DAYS, DAYS[(i + 1) % 7]), `غدًا ${DAYS[(i + 1) % 7]}.`));
      P[2].push(C(`إذا كان اليوم ${d}، فماذا كان أمس؟`, o4(DAYS, DAYS[(i + 6) % 7]), `أمس كان ${DAYS[(i + 6) % 7]}.`));
      P[7].push(T(`${d} من أيام الأسبوع.`, true, "صح."));
    });
    MON.forEach((m, i) => {
      if (i < 11) P[3].push(C(`ما الشهر الذي يأتي بعد شهر ${m}؟`, o4(MON, MON[i + 1]), `بعد ${m} يأتي ${MON[i + 1]}.`));
      if (i > 0) P[4].push(C(`ما الشهر الذي يأتي قبل شهر ${m}؟`, o4(MON, MON[i - 1]), `قبل ${m} يأتي ${MON[i - 1]}.`));
      P[5].push(C(`شهر ${m} هو الشهر رقم كم في السنة؟`, nOpts(i + 1, 1, 12).map(D), `${m} هو الشهر رقم ${D(i + 1)}.`));
      P[7].push(T(`${m} من أيام الأسبوع.`, false, `خطأ: ${m} شهر من شهور السنة.`));
    });
    P[6].push(C("كم يومًا في الأسبوع؟", nOpts(7, 1, 12).map(D), "الأسبوع ٧ أيام."));
    P[6].push(C("كم شهرًا في السنة؟", nOpts(12, 5, 14).map(D), "السنة ١٢ شهرًا."));
    P[6].push(C("ما أول شهر في السنة؟", o4(MON, "يناير"), "أول شهر هو يناير."));
    P[6].push(C("ما آخر شهر في السنة؟", o4(MON, "ديسمبر"), "آخر شهر هو ديسمبر."));
    P[6].push(C("في أيّ يوم نذهب لصلاة الجمعة في المسجد؟", o4(DAYS, "الجمعة"), "يوم الجمعة."));
    P[6].push(C("أيّ هذه الكلمات اسم يوم؟", ["الخميس", "مارس", "يوليو", "أكتوبر"], "الخميس يوم، والباقي شهور."));
    P[6].push(C("أيّ هذه الكلمات اسم شهر؟", ["أبريل", "السبت", "الأحد", "الثلاثاء"], "أبريل شهر، والباقي أيام."));
    P[6].push(C("ما الكلمة التي تعني اليوم الذي بعد اليوم؟", ["غدًا", "أمس", "الآن", "ليلًا"], "غدًا = اليوم الذي بعد اليوم."));
    P[6].push(C("ما الكلمة التي تعني اليوم الذي قبل اليوم؟", ["أمس", "غدًا", "صباحًا", "بعد غد"], "أمس = اليوم الذي قبل اليوم."));
    P[6].push(C("أيّ هذه يأتي في السنة مرة واحدة؟", ["شهر يناير", "يوم السبت", "يوم الأحد", "يوم الاثنين"], "كل يوم من أيام الأسبوع يأتي كل أسبوع، أما يناير فمرة في السنة."));
    P[6].push(C("نستيقظ ونذهب إلى الروضة في:", ["الصباح", "منتصف الليل", "آخر الليل", "وقت النوم"], "نستيقظ في الصباح ونذهب إلى الروضة في الصباح."));
    P[6].push(C("ننام في:", ["الليل", "الصباح الباكر بعد الاستيقاظ", "الظهر في الروضة", "وقت الفطار"], "ننام في الليل."));
    for (let k = 1; k <= 3; k++) DAYS.forEach((d, i) => { if ((i + k) % 2) P[8].push(C(`إذا كان اليوم ${d}، فبعد ${D(k + 1)} ${k + 1 === 2 ? "يومين" : "أيام"} يكون:`, o4(DAYS, DAYS[(i + k + 1) % 7]), `نعدّ: ${Array.from({ length: k + 2 }, (_, j) => DAYS[(i + j) % 7]).join(" ← ")}.`)); });
    MON.forEach((m, i) => { if (i < 10) P[9].push(T(`شهر ${MON[i + 1]} يأتي بعد شهر ${i % 2 ? m : MON[i + 2]}.`, i % 2 === 1, `بعد ${m} يأتي ${MON[i + 1]}.`)); });
    DAYS.forEach((d, i) => P[9].push(T(`يوم ${DAYS[(i + 1) % 7]} يأتي بعد يوم ${i % 2 ? d : DAYS[(i + 2) % 7]}.`, i % 2 === 1, `بعد ${d} يأتي ${DAYS[(i + 1) % 7]}.`)));
    registerLesson({
      id: "kg2-ma-9", title: "أيام الأسبوع وشهور السنة",
      intro: "الأسبوع ٧ أيام، والسنة ١٢ شهرًا. هيا نحفظها بالترتيب ونعرف ما قبل كل يوم وما بعده. 📅",
      sections: [
        { icon: "📅", h: "أيام الأسبوع (٧ أيام)", html: `<ol>${DAYS.map(d => `<li>${d}</li>`).join("")}</ol><p>بعد الجمعة يبدأ أسبوع جديد بيوم السبت. يوم الجمعة نصلي صلاة الجمعة في المسجد.</p>` },
        { icon: "🗓️", h: "شهور السنة (١٢ شهرًا)", html: `<ol>${MON.map(m => `<li>${m}</li>`).join("")}</ol><p>أول شهر يناير وآخر شهر ديسمبر، ثم تبدأ سنة جديدة.</p>` },
        { icon: "⏰", h: "أمس واليوم وغدًا", html: "<p><b>أمس</b>: اليوم الذي مضى. <b>اليوم</b>: الذي نحن فيه الآن. <b>غدًا</b>: اليوم الذي سيأتي.</p>" }
      ],
      terms: [{ t: "الأسبوع", d: "٧ أيام" }, { t: "السنة", d: "١٢ شهرًا" }, { t: "غدًا", d: "اليوم الذي بعد اليوم" }, { t: "أمس", d: "اليوم الذي قبل اليوم" }],
      levels: build(P.map(shuf), ["اليوم التالي", "اليوم السابق", "أمس وغدًا", "الشهر التالي", "الشهر السابق", "ترتيب الشهور", "أسئلة متنوعة", "يوم أم شهر؟", "نعدّ الأيام", "التحدي الكبير"])
    });
  })();

  // ===== الكل والجزء: مكونات الأعداد (من الكتاب: مخطط الكل والجزء من العدد ٩) =====
  function partWholeLesson(lang, id) {
    seed = lang === "en" ? 1201 : 1202;
    const en = lang === "en", L = LANG[lang], D = L.d, E = shuf(EMO);
    const P = [[], [], [], [], [], [], [], [], [], []];
    const W = []; for (let w = 5; w <= 20; w++) W.push(w);
    const T1 = en ? {
      q1: (w, a) => `The whole is ${D(w)}. One part is ${D(a)}. What is the other part?`,
      q2: (a, b) => `One part is ${D(a)} and the other part is ${D(b)}. What is the whole?`,
      q3: (w, a, b) => `Is this right? ${D(w)} = ${D(a)} + ${D(b)}`,
      q4: w => `Which two parts make the whole ${D(w)}?`,
      q5: (a, b, e) => `How many in all? ${grp(e, a)} and ${grp(e, b)}`,
      q6: w => `Which number can NOT be a part of ${D(w)}?`,
      q7: (w, b) => `The whole is ${D(w)} and one part is ${D(b)}. What is the missing part? ${D(w)} = □ + ${D(b)}`,
      q8: (a, w) => `Complete the whole: ${D(a)} + □ = ${D(w)}`,
      q9: (a, b) => `I put ${D(a)} beans in one cup and ${D(b)} beans in another cup. How many beans in all?`,
      q10: w => `The whole is ${D(w)} and the two parts are the same. How big is each part?`,
      ok: "True.",
      no: (a, b) => `False: ${D(a)} + ${D(b)} = ${D(a + b)}.`,
      e1: (w, a) => `${D(w)} = ${D(a)} + ${D(w - a)}.`,
      e6: (w, x, a) => `${D(w)} = ${D(a)} + ${D(w - a)}, so ${D(x)} cannot be a part of ${D(w)}.`
    } : {
      q1: (w, a) => `الكل ${D(w)}، والجزء الأول ${D(a)}. فما الجزء الثاني؟`,
      q2: (a, b) => `الجزء الأول ${D(a)} والجزء الثاني ${D(b)}. فما الكل؟`,
      q3: (w, a, b) => `هل هذا صحيح؟ ${D(w)} = ${D(a)} + ${D(b)}`,
      q4: w => `أيّ جزءين يكونان العدد ${D(w)} (الكل)؟`,
      q5: (a, b, e) => `كم صار المجموع؟ ${grp(e, a)} و ${grp(e, b)}`,
      q6: w => `أيّ عدد لا يمكن أن يكون جزءًا من العدد ${D(w)}؟`,
      q7: (w, b) => `الكل ${D(w)} والجزء الأول ${D(b)}. فما الجزء الناقص؟ ${D(w)} = □ + ${D(b)}`,
      q8: (a, w) => `أكمل الكل: ${D(a)} + □ = ${D(w)}`,
      q9: (a, b) => `وضعت ${D(a)} حبة فول في كوب و ${D(b)} حبة في كوب آخر. كم حبة معك في الكل؟`,
      q10: w => `الكل ${D(w)} والجزءان متساويان. فما مقدار كل جزء؟`,
      ok: "صح.",
      no: (a, b) => `خطأ: ${D(a)} + ${D(b)} = ${D(a + b)}.`,
      e1: (w, a) => `${D(w)} = ${D(a)} + ${D(w - a)}.`,
      e6: (w, x, a) => `${D(w)} = ${D(a)} + ${D(w - a)}، فلا يمكن أن يكون ${D(x)} جزءًا من ${D(w)}.`
    };
    const nums = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
    const opts = n => nOpts(n, 1, 20).map(D);
    // 1 الكل وجزء منه
    W.forEach(w => shuf(nums(1, w - 1)).slice(0, 4).forEach(a => P[0].push(C(T1.q1(w, a), opts(w - a), T1.e1(w, a)))));
    // 2 من الجزأين إلى الكل
    W.forEach(w => shuf(nums(1, w - 1)).slice(0, 4).forEach(a => P[1].push(C(T1.q2(a, w - a), opts(w), `${D(a)} + ${D(w - a)} = ${D(w)}.`))));
    // 3 صح أم خطأ
    W.forEach(w => shuf(nums(1, w - 1)).slice(0, 3).forEach((a, i) => {
      const b = w - a, t = i % 2 === 0, bb = t ? b : b + 1;
      P[2].push(T(T1.q3(w, a, bb), t, t ? T1.ok : T1.no(a, bb)));
    }));
    // 4 أيّ جزءين يكونان الكل
    W.forEach(w => shuf(nums(1, w - 1)).slice(0, 2).forEach(a => {
      const right = `${D(a)} + ${D(w - a)}`;
      P[3].push(C(T1.q4(w), [right, `${D(a + 1)} + ${D(w - a)}`, `${D(a + 2)} + ${D(w - a)}`, `${D(a + 3)} + ${D(w - a)}`], `${D(w)} = ${D(a)} + ${D(w - a)}.`));
    }));
    // 5 نعدّ ونضمّ
    W.forEach((w, i) => { const a = 1 + (i % 4), b = w - a; if (b >= 1) P[4].push(C(T1.q5(a, b, E[i % E.length]), opts(w), `${D(a)} + ${D(b)} = ${D(w)}.`)); });
    // 6 أيّ عدد ليس جزءًا
    W.forEach(w => { const a = 1 + (w % 3); P[5].push(C(T1.q6(w), [D(w + 1), D(a), D(w - 1), D(w + 2)], T1.e6(w, w + 1, a))); });
    // 7 الجزء الناقص
    W.forEach(w => shuf(nums(1, w - 1)).slice(0, 3).forEach(b => P[6].push(C(T1.q7(w, b), opts(w - b), `${D(w)} = ${D(w - b)} + ${D(b)}.`))));
    // 8 أكمل الكل (الجزء + الناقص = الكل)
    W.forEach(w => shuf(nums(1, w - 1)).slice(0, 4).forEach(a => P[7].push(C(T1.q8(a, w), opts(w - a), `${D(a)} + ${D(w - a)} = ${D(w)}.`))));
    // 9 حبات الفول
    W.forEach((w, i) => { const a = 1 + (i % 4), b = w - a; if (b >= 1) P[8].push(C(T1.q9(a, b), opts(w), `${D(a)} + ${D(b)} = ${D(w)}.`)); });
    // 10 جزءان متساويان
    for (let w = 6; w <= 20; w += 2) P[9].push(C(T1.q10(w), opts(w / 2), `${D(w)} = ${D(w / 2)} + ${D(w / 2)}.`));
    const names = en ? ["Part and whole", "Two parts make the whole", "True or false?", "Which two parts?", "Count them all", "Which is not a part?", "The missing part", "Complete the whole", "Beans in two cups", "Big challenge"]
                     : ["الكل والجزء", "من الجزأين إلى الكل", "صح أم خطأ؟", "أيّ جزءين؟", "نعدّ ونضمّ", "أيّها ليس جزءًا؟", "الجزء الناقص", "أكمل الكل", "حبات الفول", "التحدي الكبير"];
    const circle = (n, lbl, col) => `<div style="display:inline-block;text-align:center;margin:.3em"><div style="width:4.6em;height:4.6em;border:3px solid ${col};border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.9em;font-weight:800;margin:auto">${n}</div><div style="font-size:.95em">${lbl}</div></div>`;
    registerLesson({
      id, lang: en ? "en" : undefined,
      title: en ? "Part and whole: numbers to 20" : "الكل والجزء: مكونات الأعداد",
      intro: en ? "Every number can be split into two parts, and the two parts always make the whole again. Let's try it the way the book does, with beans! 🥜" : "كل عدد يمكن أن ينقسم إلى جزأين، والجزءان معًا يعطيان الكل مرة أخرى. هيا نجرّبها كما في الكتاب بحبات الفول! 🥜",
      sections: [
        { icon: "⭕", h: en ? "The whole and its parts" : "الكل والجزء", html: `<div style="text-align:center">${circle("٩", en ? "the whole" : "الكل", "#7c4dff")}<div style="font-size:1.5em;font-weight:800">↓</div>${circle("٤", en ? "part" : "الجزء الأول", "#26a69a")}${circle("٥", en ? "part" : "الجزء الثاني", "#26a69a")}</div><p>${en ? "4 and 5 together make 9, so 9 = 4 + 5. The whole is the biggest number; the two parts are smaller." : "٤ و ٥ معًا يكونان ٩، إذن ٩ = ٤ + ٥. الكل هو العدد الأكبر، والجزءان أصغر منه."}</p>` },
        { icon: "🥜", h: en ? "Beans in a cup (like the book)" : "حبات الفول (كما في الكتاب)", html: en ? "<p>Put 9 beans in a cup. Now move one bean to the second cup: 8 and 1. Move another: 7 and 2. Keep going: 6 and 3, 5 and 4. Every time the two cups still make 9!</p><p>Write the whole in the big circle and the two parts in the small circles.</p>" : "<p>ضع ٩ حبات فول في كوب. انقل حبة إلى الكوب الثاني: ٨ و ١. انقل أخرى: ٧ و ٢. ثم ٦ و ٣، ثم ٥ و ٤. في كل مرة يعطينا الكوبان العدد ٩ نفسه!</p><p>اكتب الكل في الدائرة الكبيرة، والجزأين في الدائرتين الصغيرتين.</p>" },
        { icon: "💡", h: en ? "Tip" : "نصيحة", html: en ? "<p>If you know the whole and one part, count on from the part until you reach the whole: that is the other part.</p>" : "<p>إذا عرفت الكل وأحد الجزأين، اعدّ من الجزء حتى تصل إلى الكل: الباقي هو الجزء الآخر.</p>" }
      ],
      terms: en ? [{ t: "whole", d: "the number we split" }, { t: "part", d: "one of the two pieces of the whole" }, { t: "+", d: "put the two parts together" }]
                 : [{ t: "الكل", d: "العدد الذي نقسمه" }, { t: "الجزء", d: "أحد قسمي الكل" }, { t: "+", d: "نجمع الجزأين" }],
      levels: build(P.map(shuf), names)
    });
  }
  partWholeLesson("ar", "kg2-ma-15");
  partWholeLesson("en", "kg2-me-7");


  // ===== الترم الثاني: الجمع والطرح والمسائل اللفظية والمال والبيانات =====
  // الأنشطة مؤلَّفة (كراس الرياضيات قائمة تعليمات للمعلم، لا صفحات أنشطة)، والأعداد والأسعار من صفحات الكتاب.
  const T2S = {
    ar: {
      d: n => String(n).replace(/\d/g, x => "٠١٢٣٤٥٦٧٨٩"[x]),
      g: n => n + " جنيهات",
      plus: (a, b) => `كم يساوي ${a} + ${b}؟`,
      addStory: (a, b) => `معك ${a} بالونات، وأعطاك صديقك ${b}. كم صار معك؟`,
      addMissing: (a, c) => `${a} + ... = ${c}. ما العدد الناقص؟`,
      three: (a, b, c) => `كم يساوي ${a} + ${b} + ${c}؟`,
      double: a => `كم يساوي ${a} + ${a}؟`,
      zero: a => `كم يساوي ${a} + 0؟`,
      sub: (a, b) => `كم يساوي ${a} - ${b}؟`,
      subStory: (a, b) => `معك ${a} تفاحات، وأكلت ${b}. كم بقي معك؟`,
      subMissing: (a, c) => `${a} - ... = ${c}. ما العدد الناقص؟`,
      tf: s => s,
      bigger: (x, y) => `أيّهما أكبر: ${x} أم ${y}؟`,
      storyAdd: (a, b, who) => `${who} معه ${a} كورة، وأهداه صديقه ${b}. كم صار معه؟`,
      storySub: (a, b, who) => `${who} معها ${a} حلوى، وأكلت ${b}. كم بقي معها؟`,
      storyMore: (a, b, who) => `${who} معه ${a} قلمًا، واشترى ${b} أقلام. كم صار معه؟`,
      storyLeft: (a, b) => `في السلة ${a} فاكهة، أخذنا ${b}. كم بقي؟`,
      total: (a, b) => `سعر ${a} جنيهات، وسعر آخر ${b} جنيهات. كم التكلفة الإجمالية؟`,
      change: (paid, price) => `معك ${paid} جنيهات، اشتريت بـ${price} جنيهات. كم يبقى؟`,
      afford: (budget, price) => `معك ${budget} جنيهات، وسعر المنتج ${price} جنيهات. هل يكفي؟`,
      least: (a, b) => `أيّ السعرين أقل: ${a} جنيهات أم ${b} جنيهات؟`,
      diff: (a, b) => `ما الفرق بين ${a} جنيهات و${b} جنيهات؟`,
      count: (e, n) => `كم ${e} في المجموعة؟ ${n}`,
      more: (a, b) => `أيّهما أكثر: ${a} أم ${b}؟`,
      tableQ: (x, n, y, m) => `في الجدول: ${x} = ${n}، و${y} = ${m}. أيّهما أكثر؟`,
      total2: (x, n, y, m) => `في الجدول: ${x} = ${n}، و${y} = ${m}. كم مجموعهما؟`,
      ok: "صح.", no: n => `الصحيح ${n}.`
    },
    en: {
      d: n => String(n),
      g: n => n + " pounds",
      plus: (a, b) => `What is ${a} + ${b}?`,
      addStory: (a, b) => `You have ${a} balloons and your friend gives you ${b}. How many now?`,
      addMissing: (a, c) => `${a} + ... = ${c}. What is the missing number?`,
      three: (a, b, c) => `What is ${a} + ${b} + ${c}?`,
      double: a => `What is ${a} + ${a}?`,
      zero: a => `What is ${a} + 0?`,
      sub: (a, b) => `What is ${a} - ${b}?`,
      subStory: (a, b) => `You have ${a} apples and you eat ${b}. How many are left?`,
      subMissing: (a, c) => `${a} - ... = ${c}. What is the missing number?`,
      tf: s => s,
      bigger: (x, y) => `Which is bigger: ${x} or ${y}?`,
      storyAdd: (a, b, who) => `${who} has ${a} balls and gets ${b} more. How many now?`,
      storySub: (a, b, who) => `${who} has ${a} sweets and eats ${b}. How many are left?`,
      storyMore: (a, b, who) => `${who} has ${a} pencils and buys ${b}. How many now?`,
      storyLeft: (a, b) => `There are ${a} fruits in the basket and we take ${b}. How many are left?`,
      total: (a, b) => `One item costs ${a} pounds and another ${b} pounds. What is the total?`,
      change: (paid, price) => `You have ${paid} pounds and spend ${price}. How much is left?`,
      afford: (budget, price) => `You have ${budget} pounds and the item costs ${price}. Is that enough?`,
      least: (a, b) => `Which is cheaper: ${a} pounds or ${b} pounds?`,
      diff: (a, b) => `What is the difference between ${a} and ${b} pounds?`,
      count: (e, n) => `How many ${e} are there? ${n}`,
      more: (a, b) => `Which is more: ${a} or ${b}?`,
      tableQ: (x, n, y, m) => `In the table: ${x} = ${n} and ${y} = ${m}. Which is more?`,
      total2: (x, n, y, m) => `In the table: ${x} = ${n} and ${y} = ${m}. What is the total?`,
      ok: "True.", no: n => `The right answer is ${n}.`
    }
  };
  const NAMES2 = {
    ar: ["نجمع", "نطرح", "العدد الناقص", "صح أم خطأ؟", "مسائل من الحياة", "المال والتكلفة", "الميزانية والباقي", "البيانات والجدول", "أكثر وأقل", "التحدي الكبير"],
    en: ["Add", "Subtract", "Missing number", "True or false?", "Word problems", "Money and cost", "Budget and change", "Data and tables", "More and less", "Big challenge"]
  };
  const PICK2 = (arr, n, seed2) => { const a = shuf(arr); return a.slice(0, n); };
  const pairs = (hi, cap) => { const out = []; for (let a = 1; a <= hi; a++) for (let b = 1; b <= hi; b++) if (a + b <= cap) out.push([a, b]); return out; };
  const ADDP = pairs(19, 20), SUBP = pairs(19, 19).filter(([a, b]) => a > b);
  // أجسام الدروس التي كانت بلا شرح: مكتوبة من مقدمة الدرس وكلماته وأسئلته نفسها،
  // لأنه لا يوجد كتاب رياضيات لكي جي 2 في مكتبة الوزارة تحت أي من الجذرين.
  const T2SECTIONS = {
    "kg2-ma-16": [{"icon": "➕", "h": "نجمع حتى ٢٠", "html": "<p>نجمع المجموعتين، ونعدّ على الأصابع، ونكتب الناتج. معك ٤ بالونات، وأعطاك صديقك ٤، صار معك ٨.</p><p style=\"text-align:center;font-size:1.4em;font-weight:800\">٩ + ٥ = ١٤</p><p>و ٨ + ١٢ = ٢٠، وهو أكبر مجموع في الدرس.</p>"}, {"icon": "🔍", "h": "العدد الناقص والصفر", "html": "<p>في ٦ + ... = ٩ نبحث عن العدد الناقص، فيكون ٣.</p><p>وإذا أضفنا صفرًا بقي العدد كما هو: ٣ + ٠ = ٣، و ٤ + ٠ = ٤.</p>"}, {"icon": "💡", "h": "نصيحة", "html": "<p>اجمع الثلاثة واحدًا واحدًا: ٣ + ٢ + ٥ = ١٠. وتذكّر أن الأكثر هو العدد الأكبر: ١٢ أكثر من ١٠.</p>"}],
    "kg2-ma-17": [{"icon": "➖", "h": "نطرح حتى ٢٠", "html": "<p>نأخذ من المجموعة، ونعدّ ما بقي. معك ٧ تفاحات، وأكلت ٤، بقي ٣.</p><p style=\"text-align:center;font-size:1.4em;font-weight:800\">١٤ - ٥ = ٩</p>"}, {"icon": "🔍", "h": "الباقي صفر والعدد الناقص", "html": "<p>إذا أخذنا كل شيء بقي صفر: ٩ - ٩ = ٠، و ٧ - ٧ = ٠.</p><p>وفي ٨ - ... = ٥ يكون الناقص ٣.</p>"}, {"icon": "💡", "h": "نصيحة", "html": "<p>اطرح واحدًا واحدًا: ١٢ - ١ = ١١، و ١٤ - ١ = ١٣. والباقي دائمًا أقل من العدد الذي بدأنا به.</p>"}],
    "kg2-ma-18": [{"icon": "🖼️", "h": "نتخيّل المسألة", "html": "<p>نقرأ المسألة، ونتخيلها في ذهننا. عمر معه ١ كورة، وأهداه صديقه ٦، نتخيل ١ و ٦ ثم نجمع: ٧.</p>"}, {"icon": "✏️", "h": "نرسم ثم نجيب", "html": "<p>سلمى معها ١٦ حلوى، وأكلت ٣، نتخيل ١٦ ونأخذ ٣: بقي ١٣.</p><p>ومعك ٧ بالونات، وأعطاك صديقك ٨، نرسم ٧ و ٨ ثم نجمع: ١٥.</p>"}, {"icon": "💡", "h": "نصيحة", "html": "<p>ابحث عن الكلمات: «أعطاك» و«صار معه» تعني جمعًا، و«أكلت» و«بقي» تعني طرحًا.</p>"}],
    "kg2-ma-19": [{"icon": "💰", "h": "السعر والتكلفة", "html": "<p>سعر ١ جنيه، وسعر آخر ١ جنيه، فالتكلفة ٢ جنيه.</p><p>وسعر ٣ جنيهات وسعر آخر ٤ جنيهات، التكلفة ٧ جنيهات.</p>"}, {"icon": "🛒", "h": "الباقي والأقل سعرًا", "html": "<p>معك ١٠ جنيهات، واشتريت بـ ٢، يبقى ٨.</p><p>وأي السعرين أقل: ١ جنيه أم ٣ جنيهات؟ ١ جنيه أقل.</p>"}, {"icon": "💡", "h": "نصيحة", "html": "<p>قبل أن تشتري اسأل: هل المبلغ يكفي؟ معك ٥ جنيهات، والمنتج بـ ٣، نعم يكفي.</p>"}],
    "kg2-ma-20": [{"icon": "📊", "h": "نعدّ ونسجّل", "html": "<p>نعدّ الأشياء، ونسجّل العدد: 🍎🍎🍎 عددها ٣، و 🍌🍌🍌🍌 عددها ٤.</p>"}, {"icon": "⚖️", "h": "أيّهما أكثر؟", "html": "<p>نقارن العددين: ٨ أكثر من ١، و ٥ و ٥ متساويان.</p><p>وفي الجدول: تفاح ٨ وموز ٨، أي متساويان.</p>"}, {"icon": "💡", "h": "نصيحة", "html": "<p>نجمع المجموعتين لنعرف المجموع: في الجدول قلم ٩ وكورة ٤، مجموعهما ١٣.</p>"}],
    "kg2-me-8": [{"icon": "➕", "h": "Adding to 20", "html": "<p>Join the two groups, count on, and write the answer. You have 3 balloons and your friend gives you 2, so you have 5.</p><p style=\"text-align:center;font-size:1.4em;font-weight:800\">2 + 14 = 16</p><p>And 12 + 5 = 17, 7 + 7 = 14.</p>"}, {"icon": "🔍", "h": "Missing number and zero", "html": "<p>In 4 + ... = 12 the missing number is 8.</p><p>Adding zero keeps the number as it is: 3 + 0 = 3, and 4 + 0 = 4.</p>"}, {"icon": "💡", "h": "Tip", "html": "<p>Add three numbers one at a time: 5 + 9 + 5 = 19. And <b>more</b> means the bigger number: 17 is more than 15.</p>"}],
    "kg2-me-9": [{"icon": "➖", "h": "Taking away to 20", "html": "<p>Take away from the group, and count what is left. You have 13 apples and you eat 1, so 12 are left.</p><p style=\"text-align:center;font-size:1.4em;font-weight:800\">11 - 1 = 10</p>"}, {"icon": "🔍", "h": "Nothing left, and the missing number", "html": "<p>If you take away everything, nothing is left: 10 - 10 = 0, and 9 - 9 = 0.</p><p>In 9 - ... = 4 the missing number is 5.</p>"}, {"icon": "💡", "h": "Tip", "html": "<p>Take away one at a time: 11 - 1 = 10, and 13 - 1 = 12. What is left is always <b>less</b> than the number you started with.</p>"}],
    "kg2-me-10": [{"icon": "🖼️", "h": "Picture the problem", "html": "<p>Read the problem, and picture it in your head. Omar has 9 balls and gets 10 more, so picture 9 and 10, then add: 19.</p>"}, {"icon": "✏️", "h": "Draw, then answer", "html": "<p>Salma has 3 sweets and eats 2, so picture 3 and take away 2: 1 is left.</p><p>You have 15 balloons and your friend gives you 3: draw 15 and 3, then add, 18.</p>"}, {"icon": "💡", "h": "Tip", "html": "<p>Listen for the words: <b>gets more</b> and <b>gives you</b> mean add, and <b>eats</b> and <b>are left</b> mean take away.</p>"}],
    "kg2-me-11": [{"icon": "💰", "h": "Price and total", "html": "<p>One item costs 1 pound and another costs 1 pound, so the total is 2 pounds.</p><p>One costs 3 pounds and another costs 4 pounds, so the total is 7 pounds.</p>"}, {"icon": "🛒", "h": "Change and the cheaper item", "html": "<p>You have 10 pounds and you spend 2, so 8 pounds are left.</p><p>Which is cheaper: 1 pound or 3 pounds? 1 pound is cheaper.</p>"}, {"icon": "💡", "h": "Tip", "html": "<p>Before you buy, ask: is that enough? You have 5 pounds and the item costs 3, so yes, it is enough.</p>"}],
    "kg2-me-12": [{"icon": "📊", "h": "Count and record", "html": "<p>Count the things, and write the number: 🍎🍎🍎 is 3, and 🍌🍌🍌🍌 is 4.</p>"}, {"icon": "⚖️", "h": "Which is more?", "html": "<p>Compare the two numbers: 8 is more than 1, and 5 and 5 are equal.</p><p>In the table, apples 8 and bananas 8 are equal too.</p>"}, {"icon": "💡", "h": "Tip", "html": "<p>Add the two groups to get the total: in the table, pencils 9 and a ball 4 make 13.</p>"}],
  };

  function t2Lesson(kind, lang, id, title, intro, terms) {
    seed = 900 + id.length * 17 + (lang === "en" ? 7 : 0);
    const S = T2S[lang], D = S.d, P = [];
    const num = (n, hi) => nOpts(n, 0, hi || 20).map(D);
    if (kind === "add") {
      P.push(PICK2(ADDP, 14).map(([a, b]) => C(S.plus(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(ADDP, 12).map(([a, b]) => C(S.addStory(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(ADDP, 12).map(([a, b]) => C(S.addMissing(D(a), D(a + b)), num(b), `الناقص ${D(b)}: ${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(ADDP, 12).map(([a, b]) => { const good = a + b, bad = good + (a % 2 ? 1 : -1); return T(S.tf(`${D(a)} + ${D(b)} = ${D(good)}`), true, S.ok); }));
      P.push(PICK2(ADDP, 10).map(([a, b]) => C(S.bigger(D(a + b), D(a + b - 2)), [D(a + b), D(a + b - 2), D(a + b + 1), D(a + b - 1)], `${D(a + b)} أكبر.`)));
      P.push(PICK2(ADDP, 12).map(([a, b]) => { const c = Math.max(1, Math.min(20 - a - b, 5)); return C(S.three(D(a), D(b), D(c)), num(a + b + c), `${D(a)}+${D(b)}+${D(c)} = ${D(a + b + c)}.`); }));
      P.push([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(a => C(S.zero(D(a)), num(a), `${D(a)} + ٠ = ${D(a)}.`)));
      P.push([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(a => C(S.double(D(a)), num(a + a), `${D(a)} + ${D(a)} = ${D(a + a)}.`)));
      P.push(PICK2(ADDP, 12).map(([a, b]) => C(S.storyMore(D(a), D(b), "أحمد"), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(ADDP, 12).map(([a, b]) => C(S.addStory(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
    } else if (kind === "sub") {
      P.push(PICK2(SUBP, 14).map(([a, b]) => C(S.sub(D(a), D(b)), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => C(S.subStory(D(a), D(b)), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => C(S.subMissing(D(a), D(a - b)), num(b), `الناقص ${D(b)}: ${D(a)} - ${D(b)} = ${D(a - b)}.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => T(S.tf(`${D(a)} - ${D(b)} = ${D(a - b)}`), true, S.ok)));
      P.push(PICK2(SUBP, 10).map(([a, b]) => C(S.bigger(D(a), D(a - b)), [D(a), D(a - b), D(a + 1), D(a - b - 1)].filter((v, i, arr) => arr.indexOf(v) === i).concat([D(a + 2)]).slice(0, 4), `${D(a)} أكبر.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => { const c = Math.min(a - b, 6) || 1; return C(S.sub(D(a), D(b + c)), num(a - b - c >= 0 ? a - b - c : 0), `${D(a)} - ${D(b + c)} = ${D(a - b - c >= 0 ? a - b - c : 0)}.`); }));
      P.push([10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(a => C(S.sub(D(a), D(a)), num(0), `${D(a)} - ${D(a)} = ٠.`)));
      P.push([5, 6, 7, 8, 9, 10, 12, 14, 16, 20].map(a => C(S.sub(D(a), "١"), num(a - 1), `${D(a)} - ١ = ${D(a - 1)}.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => C(S.storyLeft(D(a), D(b)), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => C(S.subStory(D(a), D(b)), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
    } else if (kind === "word") {
      P.push(PICK2(ADDP, 12).map(([a, b]) => C(S.storyAdd(D(a), D(b), "عمر"), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(SUBP, 12).map(([a, b]) => C(S.storySub(D(a), D(b), "سلمى"), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
      P.push(PICK2(ADDP, 10).map(([a, b]) => C(S.addStory(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(SUBP, 10).map(([a, b]) => C(S.subStory(D(a), D(b)), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
      P.push(PICK2(ADDP, 10).map(([a, b]) => C(`${S.addStory(D(a), D(b))} نرسم ${D(a)} و${D(b)} ثم نجمع.`, num(a + b), `الجواب ${D(a + b)}.`)));
      P.push(PICK2(SUBP, 10).map(([a, b]) => C(`${S.subStory(D(a), D(b))} نتخيل ${D(a)} ونأخذ ${D(b)}.`, num(a - b), `الجواب ${D(a - b)}.`)));
      P.push(PICK2(ADDP, 10).map(([a, b]) => C(S.bigger(D(a + b), D(a)), [D(a + b), D(a), D(b), D(a - b >= 0 ? a - b : 0)].filter((v, i, arr) => arr.indexOf(v) === i).concat([D(a + b + 1)]).slice(0, 4), `${D(a + b)} أكبر.`)));
      P.push(PICK2(SUBP, 10).map(([a, b]) => T(`${S.subStory(D(a), D(b))} الجواب ${D(a - b)}.`, true, S.ok)));
      P.push(PICK2(ADDP, 10).map(([a, b]) => C(S.plus(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)}.`)));
      P.push(PICK2(SUBP, 10).map(([a, b]) => C(S.sub(D(a), D(b)), num(a - b), `${D(a)} - ${D(b)} = ${D(a - b)}.`)));
    } else if (kind === "money") {
      const PR = [1, 2, 3, 5, 7, 10];
      P.push(PR.flatMap(a => PR.filter(b => a + b <= 20).slice(0, 3).map(b => C(S.total(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)} جنيهًا.`))).slice(0, 12));
      P.push([10, 20].flatMap(p => PR.filter(x => x < p).slice(0, 5).map(x => C(S.change(D(p), D(x)), num(p - x), `${D(p)} - ${D(x)} = ${D(p - x)} جنيهًا.`))).slice(0, 12));
      P.push(PR.flatMap(a => PR.filter(b => b !== a).slice(0, 2).map(b => C(S.least(D(a), D(b)), [D(Math.min(a, b)), D(Math.max(a, b)), D(a + b), D(a + b + 1)], `${D(Math.min(a, b))} أقل.`))).slice(0, 12));
      P.push(PR.flatMap(a => PR.filter(b => b < a).slice(0, 2).map(b => C(S.diff(D(a), D(b)), num(a - b), `الفرق ${D(a - b)} جنيهًا.`))).slice(0, 12));
      P.push([5, 7, 10, 12, 15, 20].flatMap(b => [1, 3, 5].map(p => C(S.afford(D(b), D(p)), ["نعم", "لا", "لا أعرف", "ربما"], b >= p ? "نعم، المبلغ يكفي." : "لا، المبلغ لا يكفي."))).slice(0, 12));
      P.push([[3, 4], [5, 2], [6, 3], [7, 5], [8, 4], [9, 6], [10, 5], [2, 2], [4, 6], [5, 5]].map(([a, b]) => C(S.total(D(a), D(b)), num(a + b), `${D(a)} + ${D(b)} = ${D(a + b)} جنيهًا.`)));
      P.push([[10, 3], [10, 4], [10, 5], [10, 6], [10, 7], [20, 5], [20, 8], [20, 10], [20, 12], [20, 15]].map(([p, x]) => C(S.change(D(p), D(x)), num(p - x), `${D(p)} - ${D(x)} = ${D(p - x)} جنيهًا.`)));
      P.push([[1, 2], [2, 3], [3, 5], [5, 7], [7, 10], [1, 10], [2, 7], [3, 10], [1, 5], [5, 10]].map(([a, b]) => C(S.least(D(a), D(b)), [D(Math.min(a, b)), D(Math.max(a, b)), D(a + b), D(a + b + 1)], `${D(Math.min(a, b))} أقل.`)));
      P.push(PR.flatMap(a => PR.filter(b => a + b <= 20).slice(0, 2).map(b => T(S.tf(`${D(a)} + ${D(b)} = ${D(a + b)} جنيهًا`), true, S.ok))).slice(0, 12));
      P.push([[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [1, 4], [2, 6], [5, 10]].map(([a, b]) => C(S.total(D(a), D(b)), num(a + b), `التكلفة ${D(a + b)} جنيهًا.`)));
    } else {
      // بيانات
      const ITEMS = [["تفاح", "🍎"], ["موز", "🍌"], ["كورة", "⚽"], ["قلم", "✏️"], ["زهرة", "🌸"], ["نجمة", "⭐"], ["سمكة", "🐟"], ["كوب", "🥛"]];
      P.push(ITEMS.map(([n, e], i) => { const k = 3 + i; return C(S.count(e, grp(e, k)), num(k), `عددها ${D(k)}.`); }));
      P.push(ITEMS.map(([n, e], i) => { const k = 2 + i; return C(S.count(e, grp(e, k)), num(k), `عددها ${D(k)}.`); }));
      P.push([[3, 5], [4, 2], [6, 3], [2, 7], [5, 5], [8, 1], [4, 6], [3, 3], [7, 2], [9, 4]].map(([a, b]) => C(S.more(D(a), D(b)), a === b ? ["متساويان", D(a), D(a + 1), "لا أعرف"] : [D(Math.max(a, b)), D(Math.min(a, b)), D(a + b), "لا أعرف"], a === b ? "متساويان." : `${D(Math.max(a, b))} أكثر.`)));
      P.push([["تفاح", 4, "موز", 3], ["كورة", 5, "قلم", 2], ["زهرة", 6, "نجمة", 1], ["سمكة", 3, "كوب", 7], ["تفاح", 8, "موز", 8], ["قلم", 9, "كورة", 4], ["نجمة", 5, "زهرة", 5], ["كوب", 2, "سمكة", 6], ["موز", 7, "تفاح", 2], ["كورة", 1, "قلم", 8]].map(([x, n, y, m]) => C(S.tableQ(x, D(n), y, D(m)), n === m ? ["متساويان", D(n), D(n + 1), "لا أعرف"] : [n > m ? x : y, n > m ? y : x, "لا أعرف", "متساويان"], n === m ? "متساويان." : `${n > m ? x : y} أكثر.`)));
      P.push([["تفاح", 4, "موز", 3], ["كورة", 5, "قلم", 2], ["زهرة", 6, "نجمة", 1], ["سمكة", 3, "كوب", 7], ["قلم", 9, "كورة", 4], ["كوب", 2, "سمكة", 6], ["موز", 7, "تفاح", 2], ["كورة", 1, "قلم", 8], ["زهرة", 4, "نجمة", 6], ["سمكة", 5, "كوب", 5]].map(([x, n, y, m]) => C(S.total2(x, D(n), y, D(m)), num(n + m), `المجموع ${D(n + m)}.`)));
      P.push([3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(k => C(S.count("⭐", grp("⭐", Math.min(k, 20))), num(Math.min(k, 20)), `عددها ${D(Math.min(k, 20))}.`)));
      P.push([[2, 5], [3, 8], [4, 1], [5, 2], [6, 4], [7, 3], [8, 2], [9, 1], [10, 5], [4, 9]].map(([a, b]) => C(S.more(D(a), D(b)), [D(Math.max(a, b)), D(Math.min(a, b)), D(a + b), "متساويان"], `${D(Math.max(a, b))} أكثر.`)));
      P.push(ITEMS.map(([n, e], i) => { const k = 5 + (i % 5); return C(S.count(e, grp(e, k)), num(k), `عددها ${D(k)}.`); }));
      P.push([[1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [6, 4], [7, 3], [8, 2], [9, 1], [10, 10]].map(([a, b]) => C(S.total2("تفاح", D(a), "موز", D(b)), num(a + b), `المجموع ${D(a + b)}.`)));
      P.push([[5, 5], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10], [4, 4], [3, 3], [2, 2], [1, 1]].map(([a, b]) => T(S.tf(`${a} = ${b}`), true, S.ok)));
      P.push(ITEMS.slice(0, 10).map(([n, e], i) => { const k = 2 + i; return T(S.count(e, grp(e, k)) + " " + D(k), true, S.ok); }));
    }
    if (kind === "money") {
      P.push([[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10]].map(([a, b]) => C(S.total(D(a), D(b)), num(a + b), `التكلفة ${D(a + b)} جنيهًا.`)));
      P.push([[20, 1], [20, 2], [20, 3], [20, 4], [20, 6], [20, 7], [20, 9], [20, 11], [20, 13], [20, 14]].map(([p, x]) => C(S.change(D(p), D(x)), num(p - x), `${D(p)} - ${D(x)} = ${D(p - x)} جنيهًا.`)));
    } else {
      const IT2 = [["تفاح", "🍎"], ["موز", "🍌"], ["كورة", "⚽"], ["قلم", "✏️"], ["زهرة", "🌸"], ["نجمة", "⭐"], ["سمكة", "🐟"], ["كوب", "🥛"], ["كتاب", "📖"], ["بالون", "🎈"]];
      P.push(IT2.map(([n, e], i) => { const k = 1 + i; return C(S.count(e, grp(e, k)), num(k), `عددها ${D(k)}.`); }));
      P.push([[2, 1], [3, 1], [4, 2], [5, 3], [6, 2], [7, 4], [8, 3], [9, 2], [10, 1], [10, 4]].map(([a, b]) => C(S.more(D(a), D(b)), [D(Math.max(a, b)), D(Math.min(a, b)), D(a + b), "متساويان"], `${D(Math.max(a, b))} أكثر.`)));
    }
    registerLesson({ id, title, lang: lang === "en" ? "en" : undefined, intro, terms, ...(T2SECTIONS[id] ? { sections: T2SECTIONS[id] } : {}), levels: build(P, NAMES2[lang]) });
  }
  t2Lesson("add", "ar", "kg2-ma-16", "الجمع حتى ٢٠",
    "نجمع الأعداد حتى ٢٠: نجمع المجموعتين، ونعدّ على الأصابع، ونكتب الناتج. ➕",
    [{ t: "جمع", d: "نضمّ مجموعة إلى مجموعة" }, { t: "المجموع", d: "ناتج الجمع" }, { t: "أكثر", d: "عدد أكبر" }]);
  t2Lesson("sub", "ar", "kg2-ma-17", "الطرح حتى ٢٠",
    "نطرح من الأعداد حتى ٢٠: نأخذ من المجموعة، ونعدّ ما بقي. ➖",
    [{ t: "طرح", d: "نأخذ من مجموعة" }, { t: "الباقي", d: "ما يبقى بعد الطرح" }, { t: "أقل", d: "عدد أصغر" }]);
  t2Lesson("word", "ar", "kg2-ma-18", "المسائل اللفظية: تخيّل وارسم وأجب",
    "نقرأ المسألة، ونتخيلها، ونرسمها، ثم نجيب. ➕➖",
    [{ t: "مسألة لفظية", d: "حكاية صغيرة فيها حساب" }, { t: "أتخيّل", d: "أرسم المسألة في ذهني" }, { t: "أرسم", d: "أحوّل المسألة إلى صورة" }]);
  t2Lesson("money", "ar", "kg2-ma-19", "المال والتكلفة حتى ٢٠ جنيهًا",
    "نعرف أسعار الأشياء، ونحسب التكلفة، والباقي، والأقل سعرًا — بأسعار صفحة «إلى السوق». 💰",
    [{ t: "جنيه", d: "نقد مصري" }, { t: "سعر", d: "كم يكلّف الشيء" }, { t: "تكلفة", d: "مجموع الأسعار" }, { t: "الباقي", d: "ما يبقى معنا بعد الشراء" }]);
  t2Lesson("data", "ar", "kg2-ma-20", "البيانات: نعدّ ونسجّل",
    "نعدّ الأشياء، ونسجّل النتيجة، ونقارن: أيّهما أكثر؟ وكم المجموع؟ 📊",
    [{ t: "بيانات", d: "أعداد نسجّلها" }, { t: "أكثر", d: "العدد الأكبر" }, { t: "أقل", d: "العدد الأصغر" }]);

  t2Lesson("add", "en", "kg2-me-8", "Addition to 20",
    "We add numbers to 20: join the two groups, count on, and write the answer. ➕",
    [{ t: "add", d: "join two groups" }, { t: "sum", d: "the answer to an addition" }, { t: "more", d: "a bigger number" }]);
  t2Lesson("sub", "en", "kg2-me-9", "Subtraction to 20",
    "We subtract from numbers to 20: take away from the group and count what is left. ➖",
    [{ t: "subtract", d: "take away from a group" }, { t: "left", d: "what remains" }, { t: "less", d: "a smaller number" }]);
  t2Lesson("word", "en", "kg2-me-10", "Word problems: imagine, draw, answer",
    "We read the problem, imagine it, draw it, then answer. ➕➖",
    [{ t: "word problem", d: "a short story with a sum in it" }, { t: "imagine", d: "picture the problem in your head" }, { t: "draw", d: "turn the problem into a picture" }]);
  t2Lesson("money", "en", "kg2-me-11", "Money and cost to 20 pounds",
    "We read prices, work out the total, the change and the cheaper item — with the prices from the market pages. 💰",
    [{ t: "pound", d: "Egyptian money" }, { t: "price", d: "what an item costs" }, { t: "total", d: "the prices added together" }, { t: "change", d: "what is left after paying" }]);
  t2Lesson("data", "en", "kg2-me-12", "Data: count and record",
    "We count things, record the number, and compare: which is more, and what is the total? 📊",
    [{ t: "data", d: "numbers we record" }, { t: "more", d: "the bigger number" }, { t: "less", d: "the smaller number" }]);

})();
