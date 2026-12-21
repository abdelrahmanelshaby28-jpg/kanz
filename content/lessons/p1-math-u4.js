/* p1 math + math_en - unit 4 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-4-${n}`, false, fn(false)); make(`p1-me-4-${n}`, true, fn(true)); };

  const EM = ["🍎", "⭐", "🐟", "🌸", "🚗", "🎈", "🐱", "🍌", "⚽", "🦋", "🐤", "🍓", "🌳", "🐞", "🍪", "🚲", "🐢", "🍩"];
  const rep = (e, n) => n ? `<span style="font-size:1.4em;letter-spacing:.12em">${e.repeat(n)}</span>` : "⬜";
  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);

  // ===== 1) معنى الطرح =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("معنى الطرح", "What subtraction means"),
      intro: S("عندما نأخذ من مجموعة نطرح! 5 أخذنا منها 2 يتبقى 3 ، ونكتبها 5 − 2 = 3. ➖", "When we take away from a group we subtract! 5 take away 2 leaves 3, written 5 − 2 = 3. ➖"),
      sections: [{ icon: "➖", h: S("الجملة الرياضية", "The number sentence"), html: `<p>${rep("🎈", 5)} ← ${S("طار", "fly away")} ${rep("🎈", 2)} ← ${S("يتبقى", "left")} ${rep("🎈", 3)}</p><p>5 − 2 = 3</p>` + S("<p>العلامة − تعني «ناقص» أو «نطرح».</p>", "<p>− means “minus” or “take away”.</p>") }],
      terms: [{ t: "−", d: S("ناقص (نطرح)", "minus (subtract)") }, { t: S("الباقي", "what is left"), d: S("ناتج الطرح", "the answer to a subtraction") }],
      levels: [
        [S("بالصور", "With pictures"), () => { const t = ri(3, 10), a = ri(1, t - 1), e = pick(EM); return M(S(`${rep(e, t)} أخذنا منها ${a}. كم يتبقى؟`, `${rep(e, t)} Take away ${a}. How many are left?`), t - a, near(t - a, 0, 10), `${t} − ${a} = ${t - a}`); }],
        [S("اطرح", "Subtract"), () => { const t = ri(2, 10), a = ri(0, t); return M(`${t} − ${a} = ?`, t - a, near(t - a, 0, 10), ""); }],
        [S("الجملة الرياضية", "Number sentences"), () => { const t = ri(3, 9), a = ri(1, t - 1), e = pick(EM); return C(S(`كان ${t} ${e} وذهب ${a}. أي جملة صحيحة؟`, `There were ${t} ${e} and ${a} went away. Which sentence is right?`), [`${t} − ${a} = ${t - a}`, `${t} + ${a} = ${t + a}`, `${t} − ${a} = ${t - a + 1}`, `${a} − ${t} = ${t - a}`], ""); }],
        [S("قصة طرح", "Story"), () => { const t = ri(4, 10), a = ri(1, t - 1), e = pick(EM); return M(S(`مع عمر ${t} ${e} أكل منها ${a}. كم بقي معه؟`, `Omar has ${t} ${e}. He eats ${a}. How many are left?`), t - a, near(t - a, 0, 10), ""); }],
        [S("− صفر", "− zero"), () => { const t = ri(1, 10), e = pick(EM); return M(`${t} − 0 = ? ${e}`, t, near(t, 0, 10), S("لم نأخذ شيئًا", "we took nothing")); }],
        [S("العدد − نفسه", "Number − itself"), () => { const t = ri(1, 10), e = pick(EM); return M(`${t} − ${t} = ? ${e}`, 0, [1, t, 2 * t > 10 ? 2 : 2 * t].filter(x => x !== 0), S("لم يبق شيء", "nothing is left")); }],
        [S("الناقص", "Missing number"), () => { const t = ri(3, 10), a = ri(1, t - 1); return M(`${t} − □ = ${t - a}`, a, near(a, 0, 10), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const t = ri(3, 10), a = ri(1, t - 1), ok = rnd() < 0.5; return T(`${t} − ${a} = ${ok ? t - a : t - a + 1}`, ok, `${t - a}`); }],
        [S("العد للخلف", "Count back"), () => { const t = ri(4, 10), a = ri(1, 3); return M(S(`ابدأ من ${t} وعُدّ للخلف ${a}: كم تصل؟`, `Start at ${t} and count back ${a}. Where do you land?`), t - a, near(t - a, 0, 10), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const t = ri(6, 10), a = ri(1, 3), b = ri(1, 2), e = pick(EM); return M(S(`على الشجرة ${t} ${e} طار ${a} ثم طار ${b}. كم بقي؟`, `There are ${t} ${e} on the tree. ${a} fly away, then ${b} more. How many are left?`), t - a - b, near(t - a - b, 0, 10), ""); }]
      ]
    };
  });

  // ===== 2) الطرح للمقارنة =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الطرح للمقارنة (كم الفرق؟)", "Subtracting to compare"),
      intro: S("مع مريم 7 أزهار ومع سارة 4. كم زهرة أكثر مع مريم؟ نطرح: 7 − 4 = 3. ⚖️", "Mariam has 7 flowers and Sara has 4. How many more does Mariam have? Subtract: 7 − 4 = 3. ⚖️"),
      sections: [{ icon: "⚖️", h: S("الفرق", "The difference"), html: `<p>${rep("🌸", 7)}</p><p>${rep("🌼", 4)}</p>` + S("<p>نقارن واحدًا بواحد: يزيد 3. الفرق = 7 − 4 = 3.</p>", "<p>Match one to one: 3 are extra. The difference = 7 − 4 = 3.</p>") }],
      terms: [{ t: S("الفرق", "difference"), d: S("كم يزيد عدد على آخر", "how many more one number is than another") }],
      levels: [
        [S("كم أكثر؟", "How many more?"), () => { const a = ri(3, 10), b = ri(1, a - 1), e = pick(EM), g = pick(EM.filter(x => x !== e)); return M(S(`${rep(e, a)}<br>${rep(g, b)}<br>كم يزيد الصف الأول؟`, `${rep(e, a)}<br>${rep(g, b)}<br>How many more in the first row?`), a - b, near(a - b, 0, 10), `${a} − ${b}`); }],
        [S("كم أقل؟", "How many fewer?"), () => { const a = ri(3, 10), b = ri(1, a - 1), e = pick(EM); return M(S(`مع ليلى ${a} ${e} ومع هدى ${b}. كم تنقص هدى؟`, `Laila has ${a} ${e} and Huda has ${b}. How many fewer does Huda have?`), a - b, near(a - b, 0, 10), ""); }],
        [S("الفرق", "Difference"), () => { const a = ri(2, 10), b = ri(0, a); return M(S(`الفرق بين ${a} و ${b} =`, `The difference between ${a} and ${b} =`), a - b, near(a - b, 0, 10), `${a} − ${b}`); }],
        [S("الجملة", "Sentence"), () => { const a = ri(4, 9), b = ri(1, a - 1), e = pick(EM); return C(S(`مع مريم ${a} ${e} ومع سارة ${b}. أي جملة توضح الفرق؟`, `Mariam has ${a} ${e} and Sara has ${b}. Which sentence shows the difference?`), [`${a} − ${b} = ${a - b}`, `${a} + ${b} = ${a + b}`, `${b} − ${a} = ${a - b}`, `${a} − ${b} = ${a - b + 1}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(3, 10), b = ri(1, a - 1), ok = rnd() < 0.5; return T(S(`${a} أكثر من ${b} بمقدار ${ok ? a - b : a - b + 1}`, `${a} is ${ok ? a - b : a - b + 1} more than ${b}`), ok, `${a} − ${b} = ${a - b}`); }],
        [S("متساويان؟", "Equal?"), () => { const a = ri(1, 9), e = pick(EM); return M(S(`مع أحمد ${a} ${e} ومع يوسف ${a} ${e}. ما الفرق؟`, `Ahmed has ${a} ${e} and Youssef has ${a} ${e}. What is the difference?`), 0, [1, a, 2], ""); }],
        [S("كم يحتاج؟", "How many does he need?"), () => { const a = ri(4, 10), b = ri(1, a - 1), e = pick(EM); return M(S(`يريد كريم ${a} ${e} ومعه ${b} فقط. كم يحتاج بعد؟`, `Karim wants ${a} ${e} but has only ${b}. How many more does he need?`), a - b, near(a - b, 0, 10), ""); }],
        [S("أي أكثر؟", "Which is more?"), () => { const a = ri(1, 10), b = ri(1, 10); if (a === b) return null; const e = pick(EM); return C(S(`سلمى ${a} ${e} وعلي ${b} ${e}. من معه أكثر؟`, `Salma has ${a} ${e} and Ali has ${b} ${e}. Who has more?`), a > b ? [S("سلمى", "Salma"), S("علي", "Ali"), S("متساويان", "the same"), S("لا أحد", "nobody")] : [S("علي", "Ali"), S("سلمى", "Salma"), S("متساويان", "the same"), S("لا أحد", "nobody")], ""); }],
        [S("ناقص", "Missing"), () => { const a = ri(3, 10), d = ri(1, a - 1); return M(`${a} − □ = ${d}`, a - d, near(a - d, 0, 10), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const b = ri(1, 6), d = ri(1, 4), e = pick(EM); return M(S(`مع هالة ${b} ${e} ومع نور أكثر منها بـ ${d}. كم مع نور؟`, `Hala has ${b} ${e}. Nour has ${d} more than Hala. How many does Nour have?`), b + d, near(b + d, 0, 10), `${b} + ${d}`); }]
      ]
    };
  });
})();
