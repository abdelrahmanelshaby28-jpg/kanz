/* p1 math + math_en - unit 5 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-5-${n}`, false, fn(false)); make(`p1-me-5-${n}`, true, fn(true)); };

  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);
  const THINGS = en => en ? [["pencil", "✏️"], ["snake", "🐍"], ["ribbon", "🎀"], ["train", "🚆"], ["rope", "🪢"], ["worm", "🪱"], ["crayon", "🖍️"], ["stick", "🥢"], ["ruler", "📏"], ["scarf", "🧣"], ["bus", "🚌"], ["carrot", "🥕"]]
    : [["القلم", "✏️"], ["الثعبان", "🐍"], ["الشريط", "🎀"], ["القطار", "🚆"], ["الحبل", "🪢"], ["الدودة", "🪱"], ["قلم التلوين", "🖍️"], ["العصا", "🥢"], ["المسطرة", "📏"], ["الوشاح", "🧣"], ["الحافلة", "🚌"], ["الجزرة", "🥕"]];
  const bar = (n, c) => `<span style="display:inline-block;height:12px;width:${n * 16}px;background:${c};border-radius:6px;vertical-align:middle"></span>`;

  // ===== 1) أيهما أطول؟ =====
  both(1, en => {
    const S = (a, e) => en ? e : a, TH = THINGS(en);
    const LONG = S("أطول", "longer"), SHORT = S("أقصر", "shorter"), SAME = S("متساويان", "the same length");
    return {
      title: S("أيهما أطول؟", "Which is longer?"),
      intro: S("نقارن الأطوال: نضع الأشياء بجوار بعضها ونبدأ من نفس النقطة. 📏", "We compare lengths by lining things up from the same starting point. 📏"),
      sections: [{ icon: "📏", h: S("المقارنة", "Comparing"), html: `<p>${bar(8, "#e5484d")} ${S("أطول", "longer")}</p><p>${bar(4, "#1e88e5")} ${S("أقصر", "shorter")}</p>` + S("<p>نبدأ دائمًا من خط البداية نفسه.</p>", "<p>Always start from the same line.</p>") }],
      terms: [{ t: LONG, d: S("أكثر طولًا", "has more length") }, { t: SHORT, d: S("أقل طولًا", "has less length") }],
      levels: [
        [S("أيهما أطول؟", "Which is longer?"), () => { const a = ri(2, 12), b = ri(2, 12); if (a === b) return null; const [x, y] = shuf(TH).slice(0, 2); return C(S(`${x[1]} ${x[0]}: ${bar(a, "#e5484d")}<br>${y[1]} ${y[0]}: ${bar(b, "#1e88e5")}<br>أيهما أطول؟`, `${x[1]} ${x[0]}: ${bar(a, "#e5484d")}<br>${y[1]} ${y[0]}: ${bar(b, "#1e88e5")}<br>Which is longer?`), [a > b ? x[0] : y[0], a > b ? y[0] : x[0], SAME, S("لا أعرف", "I don't know")], ""); }],
        [S("أيهما أقصر؟", "Which is shorter?"), () => { const a = ri(2, 12), b = ri(2, 12); if (a === b) return null; const [x, y] = shuf(TH).slice(0, 2); return C(S(`${x[1]} ${x[0]}: ${bar(a, "#43a047")}<br>${y[1]} ${y[0]}: ${bar(b, "#fb8c00")}<br>أيهما أقصر؟`, `${x[1]} ${x[0]}: ${bar(a, "#43a047")}<br>${y[1]} ${y[0]}: ${bar(b, "#fb8c00")}<br>Which is shorter?`), [a < b ? x[0] : y[0], a < b ? y[0] : x[0], SAME, S("لا أعرف", "I don't know")], ""); }],
        [S("الكلمة المناسبة", "The right word"), () => { const a = ri(2, 12), b = ri(2, 12); const [x, y] = shuf(TH).slice(0, 2); const w = a > b ? LONG : a < b ? SHORT : S("مساوٍ", "the same as"); return C(S(`${x[0]} (${a} مكعبات) … ${y[0]} (${b} مكعبات)`, `The ${x[0]} (${a} cubes) is … the ${y[0]} (${b} cubes)`), [w, ...[LONG, SHORT, S("مساوٍ", "the same as")].filter(z => z !== w), S("أثقل", "heavier")], ""); }],
        [S("الأطول بين ثلاثة", "Longest of three"), () => { const v = shuf([2, 4, 6, 8, 10, 12]).slice(0, 3), th = shuf(TH).slice(0, 3); const i = v.indexOf(Math.max(...v)); return C(th.map((t, k) => `${t[1]} ${t[0]}: ${bar(v[k], "#8e44ad")}`).join("<br>") + S("<br>أيها الأطول؟", "<br>Which is the longest?"), [th[i][0], ...th.filter((_, k) => k !== i).map(t => t[0]), SAME], ""); }],
        [S("الأقصر بين ثلاثة", "Shortest of three"), () => { const v = shuf([3, 5, 7, 9, 11]).slice(0, 3), th = shuf(TH).slice(0, 3); const i = v.indexOf(Math.min(...v)); return C(th.map((t, k) => `${t[1]} ${t[0]}: ${bar(v[k], "#16a085")}`).join("<br>") + S("<br>أيها الأقصر؟", "<br>Which is the shortest?"), [th[i][0], ...th.filter((_, k) => k !== i).map(t => t[0]), SAME], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(2, 12), b = ri(2, 12); if (a === b) return null; const [x, y] = shuf(TH).slice(0, 2), ok = rnd() < 0.5; const claim = ok === (a > b); return T(S(`${x[0]} (${a} مشابك) أطول من ${y[0]} (${b} مشابك)`, `The ${x[0]} (${a} clips) is longer than the ${y[0]} (${b} clips).`), claim, ""); }],
        [S("خط البداية", "Starting line"), () => { const k = ri(1, 20); return C(S("لنقارن طول قلمين بدقة يجب أن:", "To compare two pencils fairly we must:") + ` ${pick(TH)[1]}`, [S("نبدأ من نفس النقطة", "start them at the same point"), S("نضع أحدهما مائلًا", "tilt one of them"), S("نبعدهما عن بعض", "put them far apart"), S("نغمض أعيننا", "close our eyes")], ""); }],
        [S("كم أطول؟", "How much longer?"), () => { const a = ri(4, 12), b = ri(1, a - 1); const [x, y] = shuf(TH).slice(0, 2); return M(S(`${x[0]} طوله ${a} مكعبات و ${y[0]} طوله ${b}. بكم مكعبًا يزيد ${x[0]}؟`, `The ${x[0]} is ${a} cubes long and the ${y[0]} is ${b}. How many cubes longer is the ${x[0]}?`), a - b, near(a - b, 0, 12), `${a} − ${b}`); }],
        [S("طويل وقصير", "Tall and short"), () => { const P2 = en ? [["the giraffe 🦒", "the cat 🐱"], ["the tree 🌳", "the flower 🌷"], ["the building 🏢", "the house 🏠"], ["the dad 👨", "the baby 👶"], ["the palm tree 🌴", "the grass 🌱"], ["the camel 🐫", "the rabbit 🐰"]] : [["الزرافة 🦒", "القطة 🐱"], ["الشجرة 🌳", "الزهرة 🌷"], ["العمارة 🏢", "البيت 🏠"], ["الأب 👨", "الرضيع 👶"], ["النخلة 🌴", "العشب 🌱"], ["الجمل 🐫", "الأرنب 🐰"]]; const p = pick(P2), q = rnd() < 0.5; return C(S(`أيهما ${q ? "أطول" : "أقصر"}: ${p[0]} أم ${p[1]}؟`, `Which is ${q ? "taller" : "shorter"}: ${p[0]} or ${p[1]}?`), [q ? p[0] : p[1], q ? p[1] : p[0], S("متساويان", "the same"), S("لا أحد", "neither")], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const [x, y, z] = shuf(TH).slice(0, 3); return C(S(`${x[0]} أطول من ${y[0]} ، و ${y[0]} أطول من ${z[0]}. أيها الأقصر؟`, `The ${x[0]} is longer than the ${y[0]}, and the ${y[0]} is longer than the ${z[0]}. Which is shortest?`), [z[0], x[0], y[0], SAME], ""); }]
      ]
    };
  });

  // ===== 2) القياس بوحدات غير قياسية =====
  both(2, en => {
    const S = (a, e) => en ? e : a, TH = THINGS(en);
    const U = en ? [["paper clips", "📎"], ["cubes", "🟦"], ["hand spans", "✋"], ["footsteps", "👣"], ["erasers", "🧽"], ["crayons", "🖍️"]] : [["مشبك ورق", "📎"], ["مكعب", "🟦"], ["شبر", "✋"], ["خطوة", "👣"], ["ممحاة", "🧽"], ["قلم تلوين", "🖍️"]];
    return {
      title: S("القياس بوحدات غير قياسية", "Measuring with non-standard units"),
      intro: S("نستطيع قياس الأشياء بالمشابك أو المكعبات أو الشبر أو الخطوات! 📎🟦✋", "We can measure things with paper clips, cubes, hand spans or footsteps! 📎🟦✋"),
      sections: [{ icon: "📎", h: S("كيف نقيس؟", "How to measure"), html: S("<p>نصف الوحدات متلاصقة بدون فراغات ودون تداخل، ونبدأ من طرف الشيء، ثم نعدّها.</p><p>✏️ = 📎📎📎📎📎 ← طول القلم 5 مشابك.</p>", "<p>Put the units end to end with no gaps or overlaps, start at the edge, then count.</p><p>✏️ = 📎📎📎📎📎 → the pencil is 5 paper clips long.</p>") }],
      terms: [{ t: S("الوحدة", "unit"), d: S("الشيء الذي نقيس به", "the thing we measure with") }],
      levels: [
        [S("عدّ الوحدات", "Count the units"), () => { const n = ri(2, 10), u = pick(U), t = pick(TH); return M(S(`${t[1]} ${t[0]} = ${u[1].repeat(n)}. كم ${u[0]} طوله؟`, `${t[1]} The ${t[0]} = ${u[1].repeat(n)}. How many ${u[0]} long is it?`), n, near(n, 1, 12), ""); }],
        [S("الأطول بالقياس", "Longer by measuring"), () => { const a = ri(2, 10), b = ri(2, 10); if (a === b) return null; const [x, y] = shuf(TH).slice(0, 2), u = pick(U); return C(S(`${x[0]} طوله ${a} ${u[0]} و ${y[0]} طوله ${b} ${u[0]}. أيهما أطول؟`, `The ${x[0]} is ${a} ${u[0]} long and the ${y[0]} is ${b} ${u[0]}. Which is longer?`), [a > b ? x[0] : y[0], a > b ? y[0] : x[0], S("متساويان", "the same"), S("لا يمكن المعرفة", "can't tell")], ""); }],
        [S("طريقة القياس الصحيحة", "Measuring correctly"), () => { const k = ri(0, 3), j = ri(1, 30); const Q = [[S("عند القياس بالمشابك نضعها:", "When measuring with clips we put them:"), S("متلاصقة بلا فراغات", "end to end with no gaps"), [S("متباعدة", "far apart"), S("فوق بعضها", "on top of each other"), S("بشكل مائل", "slanting")]], [S("نبدأ القياس من:", "We start measuring from:"), S("طرف الشيء", "the edge of the object"), [S("منتصف الشيء", "the middle"), S("أي مكان", "anywhere"), S("الطرف الآخر فقط", "only the far end")]], [S("الوحدات المستخدمة في قياس واحد يجب أن تكون:", "The units in one measurement should be:"), S("متساوية في الطول", "the same length"), [S("مختلفة الأطوال", "different lengths"), S("ملونة فقط", "only coloured"), S("كبيرة وصغيرة", "big and small")]], [S("لقياس طول الفصل نستخدم:", "To measure the classroom we use:"), S("الخطوات", "footsteps"), [S("حبات الأرز", "grains of rice"), S("المشابك فقط", "only clips"), S("الأظافر", "fingernails")]]][k]; return C(Q[0] + ` ${pick(TH)[1]}`, [Q[1], ...Q[2]], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(2, 10), u = pick(U), t = pick(TH), ok = rnd() < 0.5; return T(S(`${t[0]} = ${u[1].repeat(n)} ، إذن طوله ${ok ? n : n + 1} ${u[0]}`, `The ${t[0]} = ${u[1].repeat(n)}, so it is ${ok ? n : n + 1} ${u[0]} long.`), ok, ""); }],
        [S("الفرق", "Difference"), () => { const a = ri(4, 12), b = ri(1, a - 1), u = pick(U); return M(S(`الطاولة ${a} ${u[0]} والكرسي ${b} ${u[0]}. كم الفرق؟`, `The table is ${a} ${u[0]} and the chair is ${b} ${u[0]}. What is the difference?`), a - b, near(a - b, 0, 12), ""); }],
        [S("وحدة أكبر", "Bigger unit"), () => { const k = ri(1, 25); return C(S("نقيس نفس القلم مرة بالمشابك ومرة بالأقلام الكبيرة. نحتاج عددًا أقل من:", "We measure one pencil with clips and with big crayons. We need fewer:") + ` ${pick(TH)[1]}`, [S("الأقلام الكبيرة (الوحدة الأكبر)", "big crayons (the bigger unit)"), S("المشابك (الوحدة الأصغر)", "clips (the smaller unit)"), S("لا فرق", "no difference"), S("لا نعرف أبدًا", "we can never know")], S("كلما كبرت الوحدة قل عددها", "the bigger the unit, the fewer you need")); }],
        [S("المجموع", "Total"), () => { const a = ri(1, 6), b = ri(1, 6), u = pick(U); return M(S(`قطعتان من الشريط: الأولى ${a} ${u[0]} والثانية ${b} ${u[0]}. إذا وصلناهما يكون الطول =`, `Two ribbons: one is ${a} ${u[0]} and the other is ${b} ${u[0]}. Joined together they are:`), a + b, near(a + b, 1, 12), ""); }],
        [S("الأطول بين ثلاثة", "Longest of three"), () => { const v = shuf([2, 3, 5, 6, 8, 9]).slice(0, 3), th = shuf(TH).slice(0, 3), u = pick(U); const i = v.indexOf(Math.max(...v)); return C(th.map((t, k) => `${t[0]}: ${v[k]} ${u[1]}`).join(" ، ") + S(" — أيها الأطول؟", " — which is longest?"), [th[i][0], ...th.filter((_, k) => k !== i).map(t => t[0]), S("متساوية", "all the same")], ""); }],
        [S("الخطوات", "Footsteps"), () => { const a = ri(5, 15), b = ri(1, 4); return M(S(`طول الحديقة ${a} خطوة. مشيت منها ${b} خطوات. كم خطوة بقيت؟ 👣`, `The garden is ${a} steps long. I walked ${b} steps. How many steps are left? 👣`), a - b, near(a - b, 0, 15), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = ri(2, 12); return M(S(`القلم طوله ${n} مكعبات. كم مكعبًا طول قلمين متتاليين؟ 🟦`, `A pencil is ${n} cubes long. How many cubes long are two pencils end to end? 🟦`), 2 * n, [n, 2 * n + 1, n + 1], `${n} + ${n}`); }]
      ]
    };
  });
})();
