/* p1 math + math_en - unit 7 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-7-${n}`, false, fn(false)); make(`p1-me-7-${n}`, true, fn(true)); };

  const EM = ["🍎", "⭐", "🐟", "🌸", "🚗", "🎈", "🐱", "🍌", "⚽", "🦋", "🐤", "🍓", "🌳", "🐞", "🍪", "🚲", "🐢", "🍩"];
  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);
  const tf = n => `<span style="font-size:1.25em">${"🔵".repeat(10)}</span><br><span style="font-size:1.25em">${"🔵".repeat(n - 10)}${"⚪".repeat(20 - n)}</span>`;
  const AR = ["", "", "", "", "", "", "", "", "", "", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر", "عشرون"];
  const ENN = ["", "", "", "", "", "", "", "", "", "", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
  const nl = (lo, hi, mark) => `<span style="direction:ltr;display:inline-block">${Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map(x => x === mark ? "□" : x).join(" ")}</span>`;

  // ===== 1) الأعداد من 11 إلى 20 =====
  both(1, en => {
    const S = (a, e) => en ? e : a, NM = en ? ENN : AR;
    return {
      title: S("الأعداد من 11 إلى 20", "Numbers 11 to 20"),
      intro: S("العدد 13 = عشرة و 3. كل عدد من 11 إلى 19 هو عشرة وعدد! 🔟➕", "13 = ten and 3. Every number from 11 to 19 is ten and some more! 🔟➕"),
      sections: [{ icon: "🔟", h: S("عشرة وعدد", "Ten and some more"), html: `<p>${tf(13)}</p><p>13 = 10 + 3</p>` }],
      terms: [{ t: S("العشرة", "ten"), d: S("مجموعة من 10", "a group of 10") }, { t: S("الآحاد", "ones"), d: S("ما يزيد على العشرة", "the extra ones") }],
      levels: [
        [S("إطار العشرين", "Twenty frame"), () => { const n = ri(11, 20), k = ri(1, 9); return M(S(`كم دائرة زرقاء؟<br>${tf(n)}`, `How many blue dots?<br>${tf(n)}`) + (k > 2 ? "" : ` (${k})`), n, near(n, 10, 20), ""); }],
        [S("عشرة وكم؟", "Ten and how many?"), () => { const n = ri(11, 20), e = pick(EM); return M(`${n} = 10 + □ ${e}`, n - 10, near(n - 10, 0, 10), ""); }],
        [S("كوّن العدد", "Make the number"), () => { const a = ri(1, 10), e = pick(EM); return M(`10 + ${a} = ? ${e}`, 10 + a, near(10 + a, 10, 20), ""); }],
        [S("اسم العدد", "Number names"), () => { const n = ri(11, 20), e = pick(EM); return C(S(`ما اسم العدد ${n}؟ ${e}`, `What is the name of ${n}? ${e}`), [NM[n], ...near(n, 10, 20).slice(0, 3).map(x => NM[x])], ""); }],
        [S("رمز العدد", "Number symbols"), () => { const n = ri(11, 20), e = pick(EM); return M(S(`اكتب «${NM[n]}» بالأرقام ${e}`, `Write "${NM[n]}" as a number ${e}`), n, near(n, 10, 20), ""); }],
        [S("بعده", "After"), () => { const n = ri(10, 19), e = pick(EM); return M(S(`ما العدد بعد ${n}؟ ${e}`, `What comes after ${n}? ${e}`), n + 1, [n, n - 1, n + 2], ""); }],
        [S("قبله", "Before"), () => { const n = ri(11, 20), e = pick(EM); return M(S(`ما العدد قبل ${n}؟ ${e}`, `What comes before ${n}? ${e}`), n - 1, [n, n + 1, n - 2], ""); }],
        [S("المقارنة", "Compare"), () => { const a = ri(10, 20), b = ri(10, 20); const s = a > b ? ">" : a < b ? "<" : "="; return C(`${a} □ ${b}`, [s, ...[">", "<", "="].filter(x => x !== s), "+"], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(11, 19), ok = rnd() < 0.5; return T(`${n} = 10 + ${ok ? n - 10 : n - 9}`, ok, `${n} = 10 + ${n - 10}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(11, 18), e = pick(EM); return M(S(`أنا عدد بين ${a} و ${a + 2}. من أنا؟ ${e}`, `I am between ${a} and ${a + 2}. Who am I? ${e}`), a + 1, [a, a + 2, a + 3], ""); }]
      ]
    };
  });

  // ===== 2) خط الأعداد =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("خط الأعداد", "The number line"),
      intro: S("على خط الأعداد تزداد الأعداد كلما اتجهنا للأمام (يمين الخط). 📏🐸", "On a number line, numbers get bigger as we move forward (to the right). 📏🐸"),
      sections: [{ icon: "📏", h: S("خط الأعداد", "Number line"), html: `<p>${nl(0, 20, -1)}</p>` + S("<p>العدد الذي على اليمين أكبر. نقفز للأمام عند الجمع وللخلف عند الطرح.</p>", "<p>A number further right is bigger. We hop forward to add and back to subtract.</p>") }],
      terms: [{ t: S("خط الأعداد", "number line"), d: S("خط عليه الأعداد بالترتيب", "a line with numbers in order") }],
      levels: [
        [S("العدد الناقص", "Missing number"), () => { const lo = ri(0, 14), m = ri(lo + 1, lo + 5); return M(nl(lo, lo + 6, m), m, near(m, 0, 20), ""); }],
        [S("قفز للأمام", "Hop forward"), () => { const a = ri(5, 15), b = ri(1, 5); return M(S(`ابدأ من ${a} واقفز ${b} للأمام 🐸`, `Start at ${a} and hop ${b} forward 🐸`), a + b, near(a + b, 0, 20), ""); }],
        [S("قفز للخلف", "Hop back"), () => { const a = ri(8, 20), b = ri(1, 6); return M(S(`ابدأ من ${a} واقفز ${b} للخلف 🐸`, `Start at ${a} and hop ${b} back 🐸`), a - b, near(a - b, 0, 20), ""); }],
        [S("العد بالاثنين", "Count by 2s"), () => { const s = ri(0, 1) + 2 * ri(0, 4); const seq = [s, s + 2, s + 4, s + 6]; return M(S(`أكمل: ${seq.join(" , ")} , □`, `Continue: ${seq.join(", ")}, □`), s + 8, [s + 7, s + 9, s + 10], ""); }],
        [S("العد التنازلي", "Count down"), () => { const s = ri(9, 20); return M(S(`أكمل: ${s} , ${s - 1} , ${s - 2} , □`, `Continue: ${s}, ${s - 1}, ${s - 2}, □`), s - 3, [s - 2, s - 4, s + 1], ""); }],
        [S("الأقرب", "Closer"), () => { const a = ri(11, 19); const k = rnd() < 0.5 ? 10 : 20; return C(S(`هل ${a} أقرب إلى 10 أم 20؟`, `Is ${a} closer to 10 or 20?`) + ` ${pick(EM)}`, a < 15 ? ["10", "20", S("متساويان", "the same"), "15"] : a > 15 ? ["20", "10", S("متساويان", "the same"), "15"] : [S("متساويان", "the same"), "10", "20", "15"], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1, 19), b = ri(1, 19); if (a === b) return null; const ok = rnd() < 0.5; return T(S(`على خط الأعداد، ${a} يقع يمين ${b}`, `On the number line, ${a} is to the right of ${b}.`), a > b, ""); }],
        [S("كم قفزة؟", "How many hops?"), () => { const a = ri(2, 12), b = ri(1, 7); return M(S(`من ${a} إلى ${a + b}: كم قفزة؟ 🐸`, `From ${a} to ${a + b}: how many hops? 🐸`), b, near(b, 0, 10), ""); }],
        [S("العد بالخمسات", "Count by 5s"), () => { const k = ri(0, 1); const seq = k ? [0, 5, 10] : [5, 10, 15]; return M(S(`أكمل: ${seq.join(" , ")} , □`, `Continue: ${seq.join(", ")}, □`) + ` ${pick(EM)}`, seq[2] + 5, [seq[2] + 1, seq[2] + 10, seq[2] + 2], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(3, 10), b = ri(2, 6), c = ri(1, 4); return M(S(`ابدأ من ${a}، اقفز ${b} للأمام ثم ${c} للخلف 🐸`, `Start at ${a}, hop ${b} forward then ${c} back 🐸`), a + b - c, near(a + b - c, 0, 20), ""); }]
      ]
    };
  });

  // ===== 3) الجمع والطرح حتى 20 =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الجمع والطرح حتى 20", "Adding and subtracting to 20"),
      intro: S("نستخدم العشرة لنجمع ونطرح بسرعة: 8 + 5 = 8 + 2 + 3 = 13. ⚡", "We use ten to add and subtract fast: 8 + 5 = 8 + 2 + 3 = 13. ⚡"),
      sections: [{ icon: "⚡", h: S("أكمل العشرة", "Make ten"), html: S("<p>9 + 4: نأخذ 1 من 4 لنكمل 10 ← 10 + 3 = 13.</p><p>15 − 3 = 12 (نطرح من الآحاد).</p>", "<p>9 + 4: take 1 from 4 to make 10 → 10 + 3 = 13.</p><p>15 − 3 = 12 (subtract the ones).</p>") }],
      terms: [{ t: S("أكمل العشرة", "make ten"), d: S("نكمل 10 أولًا ثم نضيف الباقي", "make 10 first, then add the rest") }],
      levels: [
        [S("عشرة + عدد", "Ten + ones"), () => { const a = ri(1, 10); return M(`10 + ${a} = ?`, 10 + a, near(10 + a, 0, 20), ""); }],
        [S("اجمع حتى 20", "Add to 20"), () => { const a = ri(10, 17), b = ri(1, 20 - a); return M(`${a} + ${b} = ?`, a + b, near(a + b, 0, 20), ""); }],
        [S("أكمل العشرة", "Make ten"), () => { const a = ri(6, 9), b = ri(11 - a, 9); return M(`${a} + ${b} = ?`, a + b, near(a + b, 0, 20), `${a} + ${10 - a} + ${b - (10 - a)}`); }],
        [S("اطرح الآحاد", "Subtract ones"), () => { const a = ri(12, 20), b = ri(1, a - 10); return M(`${a} − ${b} = ?`, a - b, near(a - b, 0, 20), ""); }],
        [S("اطرح العشرة", "Take away ten"), () => { const a = ri(11, 20); return M(`${a} − 10 = ?`, a - 10, near(a - 10, 0, 20), ""); }],
        [S("الأزواج المتساوية", "Doubles"), () => { const a = ri(1, 10); return M(`${a} + ${a} = ? ${pick(EM)}`, 2 * a, near(2 * a, 0, 20), ""); }],
        [S("قصة جمع", "Add story"), () => { const a = ri(8, 12), b = ri(2, 8), e = pick(EM); return M(S(`في السلة ${a} ${e} ووضعنا ${b}. كم صارت؟`, `There are ${a} ${e} in a basket. We add ${b}. How many now?`), a + b, near(a + b, 0, 20), ""); }],
        [S("قصة طرح", "Take-away story"), () => { const a = ri(12, 20), b = ri(2, 9), e = pick(EM); return M(S(`مع منى ${a} ${e} أعطت أختها ${b}. كم بقي؟`, `Mona has ${a} ${e}. She gives her sister ${b}. How many are left?`), a - b, near(a - b, 0, 20), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(5, 10), b = ri(3, 10), ok = rnd() < 0.5; return T(`${a} + ${b} = ${ok ? a + b : a + b - 1}`, ok, `${a + b}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(4, 9), s = ri(11, 18); if (s - a < 1 || s - a > 10) return null; return M(`${a} + □ = ${s}`, s - a, near(s - a, 0, 20), `${s} − ${a}`); }]
      ]
    };
  });
})();
