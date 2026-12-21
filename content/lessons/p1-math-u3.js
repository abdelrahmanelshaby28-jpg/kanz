/* p1 math + math_en - unit 3 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-3-${n}`, false, fn(false)); make(`p1-me-3-${n}`, true, fn(true)); };

  const EM = ["🍎", "⭐", "🐟", "🌸", "🚗", "🎈", "🐱", "🍌", "⚽", "🦋", "🐤", "🍓", "🌳", "🐞", "🍪", "🚲", "🐢", "🍩"];
  const rep = (e, n) => n ? `<span style="font-size:1.4em;letter-spacing:.12em">${e.repeat(n)}</span>` : "⬜";
  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);
  const line = (a, b) => `<span style="direction:ltr;display:inline-block">${Array.from({ length: 11 }, (_, i) => i === a ? `<b style="color:#e5484d">${i}</b>` : i === a + b ? `<b style="color:#1e88e5">${i}</b>` : i).join(" ")}</span>`;

  // ===== 1) معنى الجمع =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("معنى الجمع: جزء وجزء وكل", "Adding: part, part, whole"),
      intro: S("عندما نضم مجموعتين معًا نجمع! 3 و 2 يساوي 5 ، ونكتبها 3 + 2 = 5. ➕", "When we put two groups together we add! 3 and 2 make 5, written 3 + 2 = 5. ➕"),
      sections: [{ icon: "➕", h: S("الجملة الرياضية", "The number sentence"), html: `<p>${rep("🍎", 3)} + ${rep("🍎", 2)} = ${rep("🍎", 5)}</p><p>3 + 2 = 5</p>` + S("<p>العلامة + تعني «و» أو «زائد»، والعلامة = تعني «يساوي».</p>", "<p>+ means “plus” or “and”; = means “equals”.</p>") }],
      terms: [{ t: "+", d: S("زائد (نجمع)", "plus (add)") }, { t: "=", d: S("يساوي", "equals") }, { t: S("المجموع", "sum"), d: S("ناتج الجمع", "the answer to an addition") }],
      levels: [
        [S("بالصور", "With pictures"), () => { const a = ri(1, 5), b = ri(1, 5), e = pick(EM); return M(`${rep(e, a)} + ${rep(e, b)} = ?`, a + b, near(a + b, 1, 10), `${a} + ${b} = ${a + b}`); }],
        [S("الجملة الرياضية", "Number sentences"), () => { const a = ri(1, 5), b = ri(1, 5), e = pick(EM); return C(S(`أي جملة تمثل: ${rep(e, a)} و ${rep(e, b)}؟`, `Which sentence shows ${rep(e, a)} and ${rep(e, b)}?`), [`${a} + ${b} = ${a + b}`, `${a} + ${b} = ${a + b + 1}`, `${a + 1} + ${b} = ${a + b}`, `${a} + ${b + 1} = ${a + b}`], ""); }],
        [S("اجمع", "Add"), () => { const a = ri(1, 9), b = ri(1, 10 - a); return M(`${a} + ${b} = ?`, a + b, near(a + b, 1, 10), ""); }],
        [S("قصة جمع", "Story"), () => { const a = ri(1, 6), b = ri(1, 4), e = pick(EM); return M(S(`مع سلمى ${a} ${e} وأعطتها أمها ${b}. كم معها الآن؟`, `Salma has ${a} ${e}. Mum gives her ${b} more. How many now?`), a + b, near(a + b, 1, 10), `${a} + ${b}`); }],
        [S("الجزء الناقص", "Missing part"), () => { const a = ri(1, 6), b = ri(1, 4); return M(`${a} + □ = ${a + b}`, b, near(b, 0, 10), `${a + b} − ${a}`); }],
        [S("الترتيب لا يهم", "Order doesn't matter"), () => { const a = ri(1, 6), b = ri(1, 4); if (a === b) return null; return C(`${a} + ${b} = ${b} + □`, [a, b, a + b, a + 1].map(String).filter((x, i, A) => A.indexOf(x) === i).concat(["0"]).slice(0, 4), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1, 6), b = ri(1, 4), ok = rnd() < 0.5; return T(`${a} + ${b} = ${ok ? a + b : a + b + 1}`, ok, `${a + b}`); }],
        [S("جزء وجزء وكل", "Part-part-whole"), () => { const a = ri(1, 5), b = ri(1, 5), e = pick(EM); return M(S(`الجزء الأول ${a} ${e} والجزء الثاني ${b}. الكل =`, `Part one is ${a} ${e}, part two is ${b}. The whole =`), a + b, near(a + b, 1, 10), ""); }],
        [S("أكبر مجموع", "Biggest sum"), () => { const p = shuf([[1, 2], [2, 3], [4, 1], [3, 3], [5, 4], [2, 6], [1, 1], [4, 4]]).slice(0, 4); const best = p.reduce((m, x) => x[0] + x[1] > m[0] + m[1] ? x : m); if (p.filter(x => x[0] + x[1] === best[0] + best[1]).length > 1) return null; return C(S("أي جمع ناتجه أكبر؟", "Which sum is biggest?") + ` ${pick(EM)}`, [best, ...p.filter(x => x !== best)].map(x => `${x[0]} + ${x[1]}`), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(2, 5), b = ri(2, 5), e = pick(EM); return M(S(`في الحديقة ${a} ${e} و ${b} ${e} وجاء ${e} واحد. كم صار العدد؟`, `In the garden there are ${a} ${e} and ${b} ${e}, then one more comes. How many now?`), a + b + 1, near(a + b + 1, 1, 12), ""); }]
      ]
    };
  });

  // ===== 2) الجمع مع الصفر وعلى خط الأعداد =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("الجمع مع الصفر وعلى خط الأعداد", "Adding zero and on a number line"),
      intro: S("أي عدد + صفر = العدد نفسه! ونستطيع أن نجمع بالقفز على خط الأعداد. 🐸", "Any number + 0 = the same number! We can also add by hopping on a number line. 🐸"),
      sections: [{ icon: "🐸", h: S("خط الأعداد", "The number line"), html: `<p>${line(3, 4)}</p>` + S("<p>نبدأ من 3 ونقفز 4 قفزات للأمام فنصل إلى 7: 3 + 4 = 7.</p><p>5 + 0 = 5</p>", "<p>Start at 3 and hop 4 forward to reach 7: 3 + 4 = 7.</p><p>5 + 0 = 5</p>") }],
      terms: [{ t: "0", d: S("الصفر لا يغيّر العدد عند الجمع", "zero does not change a number when added") }],
      levels: [
        [S("+ صفر", "+ zero"), () => { const a = ri(0, 10), e = pick(EM); return M(`${a} + 0 = ? ${e}`, a, near(a, 0, 10), ""); }],
        [S("صفر +", "zero +"), () => { const a = ri(1, 10), e = pick(EM); return M(`0 + ${a} = ? ${e}`, a, near(a, 0, 10), ""); }],
        [S("خط الأعداد", "Number line"), () => { const a = ri(0, 6), b = ri(1, 10 - a); if (a + b > 10) return null; return M(S(`نبدأ من ${a} ونقفز ${b} قفزات للأمام 🐸. أين نصل؟`, `Start at ${a} and hop ${b} forward 🐸. Where do you land?`), a + b, near(a + b, 0, 10), ""); }],
        [S("قراءة خط الأعداد", "Read the line"), () => { const a = ri(0, 6), b = ri(1, 4); if (a + b > 10) return null; return C(S(`القفز من الأحمر إلى الأزرق: ${line(a, b)} يمثل:`, `Hopping from red to blue: ${line(a, b)} shows:`), [`${a} + ${b} = ${a + b}`, `${a} + ${b + 1} = ${a + b + 1}`, `${b} + ${b} = ${2 * b}`, `${a + b} + ${b} = ${a + 2 * b}`].filter((x, i, A) => A.indexOf(x) === i).concat([`${a} + 0 = ${a}`]).slice(0, 4), ""); }],
        [S("اجمع", "Add"), () => { const a = ri(0, 10), b = ri(0, 10 - a); return M(`${a} + ${b} = ?`, a + b, near(a + b, 0, 10), ""); }],
        [S("العد للأمام", "Count on"), () => { const a = ri(4, 8), b = ri(1, 2); return M(S(`ابدأ بالعدد الأكبر وعدّ للأمام: ${b} + ${a} = ?`, `Start with the bigger number and count on: ${b} + ${a} = ?`), a + b, near(a + b, 0, 10), `${a}, ${a + 1}${b > 1 ? ", " + (a + 2) : ""}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1, 10), ok = rnd() < 0.5; return T(`${a} + 0 = ${ok ? a : 0}`, ok, `${a} + 0 = ${a}`); }],
        [S("كم قفزة؟", "How many hops?"), () => { const a = ri(0, 6), b = ri(1, 4); return M(S(`قفز الضفدع 🐸 من ${a} إلى ${a + b}. كم قفزة؟`, `The frog 🐸 hopped from ${a} to ${a + b}. How many hops?`), b, near(b, 0, 10), `${a + b} − ${a}`); }],
        [S("قصة مع صفر", "A zero story"), () => { const a = ri(1, 9), e = pick(EM); return M(S(`مع علي ${a} ${e} ولم يأخذ أي شيء آخر. كم معه؟`, `Ali has ${a} ${e} and gets no more. How many does he have?`), a, near(a, 0, 10), `${a} + 0`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(0, 5), b = ri(0, 5); return M(`${a} + 0 + ${b} = ?`, a + b, near(a + b, 0, 10), ""); }]
      ]
    };
  });
})();
