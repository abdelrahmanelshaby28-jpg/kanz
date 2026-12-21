/* p2 math + math_en - chapter 6 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-6-${n}`, false, fn(false)); make(`p2-me-6-${n}`, true, fn(true)); };

  const n3 = () => ri(101, 999);
  const dg = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  // ===== 1) القيمة المكانية حتى 1000 =====
  both(1, en => {
    const S = (a, e) => en ? e : a, PL = en ? ["hundreds", "tens", "ones"] : ["المئات", "العشرات", "الآحاد"];
    const blocks = n => { const [h, t, o] = dg(n); return `<div style="direction:ltr;text-align:center;font-size:1.1em">${"🟦".repeat(h)} ${"🟩".repeat(t)} ${"🟨".repeat(o)}</div>`; };
    return {
      title: S("القيمة المكانية حتى 1000", "Place value to 1,000"),
      intro: S("الأعداد الكبيرة لها ثلاث منازل: الآحاد والعشرات والمئات. 🧱", "Big numbers have three places: ones, tens and hundreds. 🧱"),
      sections: [{ icon: "🧱", h: S("المنازل", "Places"), html: S("<p>العدد 345: 3 مئات و 4 عشرات و 5 آحاد.</p><p>🟦 = مئة، 🟩 = عشرة، 🟨 = واحد.<br>10 آحاد = عشرة، 10 عشرات = مئة، 10 مئات = ألف (1000).</p>", "<p>345 = 3 hundreds, 4 tens and 5 ones.</p><p>🟦 = a hundred, 🟩 = a ten, 🟨 = a one.<br>10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1,000.</p>") + `<table style="direction:ltr"><tr><th>${PL[0]}</th><th>${PL[1]}</th><th>${PL[2]}</th></tr><tr><td>3</td><td>4</td><td>5</td></tr></table>` }],
      terms: [{ t: S("المئات", "hundreds"), d: "100, 200, 300 …" }, { t: S("ألف", "thousand"), d: "1,000 = 10 × 100" }],
      levels: [
        [S("رقم المئات", "Hundreds digit"), () => { const n = n3(), [h] = dg(n); return M(S(`ما رقم المئات في ${n}؟`, `What is the hundreds digit in ${n}?`), h, dg(n).filter(x => x !== h).concat([(h + 1) % 10]), ""); }],
        [S("منزلة الرقم", "Name the place"), () => { const n = n3(), d = dg(n), k = ri(0, 2); if (new Set(d).size < 3) return null; return C(S(`في العدد ${n}، الرقم ${d[k]} في منزلة:`, `In ${n}, the digit ${d[k]} is in the place of:`), [PL[k], ...PL.filter((_, i) => i !== k), S("الآلاف", "thousands")], ""); }],
        [S("قيمة الرقم", "Value of a digit"), () => { const n = n3(), d = dg(n), k = ri(0, 1); if (!d[k]) return null; const v = d[k] * (k ? 10 : 100); return M(S(`ما قيمة الرقم ${d[k]} في ${n}؟`, `What is the value of the digit ${d[k]} in ${n}?`), v, [d[k], v * 10, k ? d[k] * 100 : d[k] * 10], ""); }],
        [S("نعدّ المكعبات", "Count the blocks"), () => { const n = ri(1, 4) * 100 + ri(0, 5) * 10 + ri(0, 9); return M(S(`ما العدد؟ (🟦 مئة، 🟩 عشرة، 🟨 واحد) ${blocks(n)}`, `What number is it? (🟦 hundred, 🟩 ten, 🟨 one) ${blocks(n)}`), n, [n + 10, n + 100, n - 1], ""); }],
        [S("تكوين العدد", "Build the number"), () => { const [h, t, o] = [ri(1, 9), ri(0, 9), ri(0, 9)]; return M(S(`${h} مئات و ${t} عشرات و ${o} آحاد = ؟`, `${h} hundreds, ${t} tens and ${o} ones = ?`), h * 100 + t * 10 + o, [h * 100 + o * 10 + t, h * 10 + t * 100 + o, h + t + o], ""); }],
        [S("كم عشرة؟", "How many tens?"), () => { const n = ri(10, 99) * 10; return M(S(`كم عشرة في العدد ${n}؟`, `How many tens are in ${n}?`), n / 10, [n / 100 >= 1 ? Math.floor(n / 100) : 1, n, n / 10 + 1], ""); }],
        [S("العدّ بالمئات", "Count by hundreds"), () => { const s = ri(1, 6) * 100 + ri(0, 9) * 10; return M(`${s}, ${s + 100}, ${s + 200}, □`, s + 300, [s + 400, s + 210, s + 30], ""); }],
        [S("العدّ بالعشرات", "Count by tens"), () => { const s = ri(10, 90) * 10 + ri(0, 9); return M(`${s}, ${s + 10}, ${s + 20}, □`, s + 30, [s + 3, s + 300, s + 40], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = n3(), d = dg(n), ok = rnd() < 0.5; return T(S(`في العدد ${n} رقم العشرات هو ${ok ? d[1] : d[0]}.`, `In ${n} the tens digit is ${ok ? d[1] : d[0]}.`), ok || d[1] === d[0], `${d[1]}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const ds = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3); const big = Number(ds.slice().sort((a, b) => b - a).join("")); const sm = Number(ds.slice().sort((a, b) => a - b).join("")); return M(S(`ما أكبر عدد من 3 أرقام نكوّنه من ${ds.join(" ، ")}؟`, `What is the greatest 3-digit number you can make with ${ds.join(", ")}?`), big, [sm, big - 9 > 100 ? Number(String(big)[1] + String(big)[0] + String(big)[2]) : big + 1, big + 10], ""); }]
      ]
    };
  });

  // ===== 2) صور كتابة العدد =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const exp = n => { const [h, t, o] = dg(n); return [h * 100, t * 10, o].filter(Boolean).join(" + "); };
    return {
      title: S("صور كتابة العدد", "Forms of numbers"),
      intro: S("نكتب العدد بالأرقام (القياسية) أو بالتحليل (الممتدة) أو بالمنازل. ✍️", "We can write a number in standard form, expanded form or with places. ✍️"),
      sections: [{ icon: "✍️", h: S("مثال", "Example"), html: S("<ul><li>القياسية: 527</li><li>التحليلية: 500 + 20 + 7</li><li>بالمنازل: 5 مئات و 2 عشرات و 7 آحاد</li></ul>", "<ul><li>Standard: 527</li><li>Expanded: 500 + 20 + 7</li><li>Places: 5 hundreds, 2 tens and 7 ones</li></ul>") }],
      terms: [{ t: S("الصورة القياسية", "standard form"), d: "527" }, { t: S("الصورة التحليلية", "expanded form"), d: "500 + 20 + 7" }],
      levels: [
        [S("من التحليلية", "From expanded"), () => { const n = n3(); return M(S(`اكتب العدد: ${exp(n)}`, `Write the number: ${exp(n)}`), n, [n + 10, n + 100, Number(String(n).split("").reverse().join("")) || n + 1], ""); }],
        [S("إلى التحليلية", "To expanded"), () => { const n = ri(1, 9) * 100 + ri(1, 9) * 10 + ri(1, 9), [h, t, o] = dg(n); return C(S(`الصورة التحليلية للعدد ${n}:`, `The expanded form of ${n}:`), [exp(n), `${h * 10} + ${t * 100} + ${o}`, `${h} + ${t} + ${o}`, `${h * 100} + ${t} + ${o * 10}`], ""); }],
        [S("العدد الناقص", "Missing part"), () => { const n = ri(1, 9) * 100 + ri(1, 9) * 10 + ri(1, 9), [h, t, o] = dg(n); return M(`${n} = ${h * 100} + □ + ${o}`, t * 10, [t, t * 100, o], ""); }],
        [S("بالمنازل", "With places"), () => { const n = n3(), [h, t, o] = dg(n); return C(S(`العدد ${n} يساوي:`, `${n} equals:`), [S(`${h} مئات و ${t} عشرات و ${o} آحاد`, `${h} hundreds, ${t} tens, ${o} ones`), S(`${o} مئات و ${t} عشرات و ${h} آحاد`, `${o} hundreds, ${t} tens, ${h} ones`), S(`${h} عشرات و ${t} مئات و ${o} آحاد`, `${h} tens, ${t} hundreds, ${o} ones`), S(`${h} مئات و ${o} عشرات و ${t} آحاد`, `${h} hundreds, ${o} tens, ${t} ones`)].filter((x, i, A) => A.indexOf(x) === i).concat([S("ألف واحد", "one thousand")]).slice(0, 4), ""); }],
        [S("بالمكعبات", "With blocks"), () => { const n = ri(1, 3) * 100 + ri(1, 4) * 10 + ri(1, 9), [h, t, o] = dg(n); return M(`${"🟦".repeat(h)} ${"🟩".repeat(t)} ${"🟨".repeat(o)} = ?`, n, [n + 1, n + 10, n - 10], ""); }],
        [S("عدد من الكلمات", "From words"), () => { const h = ri(1, 9), o = ri(1, 9); return M(S(`ما العدد المكوّن من ${h} مئات و ${o} آحاد (بدون عشرات)؟`, `Which number has ${h} hundreds, 0 tens and ${o} ones?`), h * 100 + o, [h * 100 + o * 10, h * 10 + o, h * 100 + 10 + o], S("نضع صفرًا مكان العشرات.", "Put 0 in the tens place.")); }],
        [S("الألف", "One thousand"), () => { if (rnd() < 0.6) { const a = ri(1, 9) * 100; return M(`${a} + □ = 1000`, 1000 - a, [1000 - a + 100, a, 1000 - a - 10], ""); } const k = ri(0, 2); const q = [[S("كم مئة في الألف؟", "How many hundreds make 1,000?"), 10, [100, 1, 1000]], [S("999 + 1 = ؟", "999 + 1 = ?"), 1000, [9991, 990, 1001]], [S("ما العدد الذي يأتي بعد 999؟", "What comes after 999?"), 1000, [998, 9910, 1001]]][k]; return M(q[0], q[1], q[2], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = ri(1, 9) * 100 + ri(1, 9) * 10 + ri(1, 9), ok = rnd() < 0.5, [h, t, o] = dg(n); return T(`${n} = ${ok ? exp(n) : `${h * 100} + ${o * 10} + ${t}`}`, ok || o === t, exp(n)); }],
        [S("العدد السابق والتالي", "Before and after"), () => { const n = n3(); return rnd() < 0.5 ? M(S(`ما العدد الذي يأتي بعد ${n}؟`, `What comes after ${n}?`), n + 1, [n - 1, n + 10, n + 100], "") : M(S(`ما العدد الذي يأتي قبل ${n}؟`, `What comes before ${n}?`), n - 1, [n + 1, n - 10, n - 100], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = ri(100, 899); return M(S(`ما العدد الذي يزيد 100 على ${n}؟`, `What number is 100 more than ${n}?`), n + 100, [n + 10, n + 1, n + 1000], ""); }]
      ]
    };
  });

  // ===== 3) مقارنة الأعداد وترتيبها =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    const sg = (a, b) => a > b ? ">" : a < b ? "<" : "=";
    const near = n => Math.min(999, Math.max(100, n + pick([-1, 1]) * pick([1, 9, 10, 90, 100])));
    return {
      title: S("مقارنة الأعداد وترتيبها", "Comparing and ordering numbers"),
      intro: S("نقارن الأعداد بدءًا من المئات، ثم العشرات، ثم الآحاد. 🐊", "Compare numbers starting with the hundreds, then tens, then ones. 🐊"),
      sections: [{ icon: "🐊", h: S("خطوات المقارنة", "How to compare"), html: S("<p>نقارن المئات أولًا: 532 > 487 لأن 5 > 4. إذا تساوت المئات نقارن العشرات: 362 < 371.</p><p>> أكبر من، < أصغر من، = يساوي.</p>", "<p>Compare hundreds first: 532 > 487 because 5 > 4. If the hundreds are equal, compare tens: 362 < 371.</p><p>> greater than, < less than, = equal to.</p>") }],
      terms: [{ t: ">", d: S("أكبر من", "greater than") }, { t: "<", d: S("أصغر من", "less than") }, { t: "=", d: S("يساوي", "equal to") }],
      levels: [
        [S("اختر العلامة", "Choose the sign"), () => { const a = ri(100, 999), b = rnd() < 0.1 ? a : near(a); const s = sg(a, b); return C(`${a} □ ${b}`, [s, ...[">", "<", "="].filter(x => x !== s), "+"], `${a} ${s} ${b}`); }],
        [S("الأكبر", "The greatest"), () => { const a = ri(150, 850), v = [a, near(a), near(a), near(a)]; if (new Set(v).size < 4) return null; const mx = Math.max(...v); return C(S(`ما أكبر عدد: ${shuf(v).join(" ، ")}؟`, `Which is the greatest: ${shuf(v).join(", ")}?`), [mx, ...v.filter(x => x !== mx)].map(String), ""); }],
        [S("الأصغر", "The smallest"), () => { const a = ri(150, 850), v = [a, near(a), near(a), near(a)]; if (new Set(v).size < 4) return null; const mn = Math.min(...v); return C(S(`ما أصغر عدد: ${shuf(v).join(" ، ")}؟`, `Which is the smallest: ${shuf(v).join(", ")}?`), [mn, ...v.filter(x => x !== mn)].map(String), ""); }],
        [S("ترتيب تصاعدي", "Smallest to greatest"), () => { const a = ri(150, 850), v = [a, near(a), near(a)]; if (new Set(v).size < 3) return null; const o = v.slice().sort((x, y) => x - y); const p = [o, [o[1], o[0], o[2]], [o[2], o[1], o[0]], [o[0], o[2], o[1]]].map(x => x.join(S(" ، ", ", "))); return C(S(`رتّب من الأصغر إلى الأكبر: ${shuf(v).join(" ، ")}`, `Order from smallest to greatest: ${shuf(v).join(", ")}`), p, ""); }],
        [S("ترتيب تنازلي", "Greatest to smallest"), () => { const a = ri(150, 850), v = [a, near(a), near(a)]; if (new Set(v).size < 3) return null; const o = v.slice().sort((x, y) => y - x); const p = [o, [o[1], o[0], o[2]], [o[2], o[1], o[0]], [o[0], o[2], o[1]]].map(x => x.join(S(" ، ", ", "))); return C(S(`رتّب من الأكبر إلى الأصغر: ${shuf(v).join(" ، ")}`, `Order from greatest to smallest: ${shuf(v).join(", ")}`), p, ""); }],
        [S("عدد بين عددين", "In between"), () => { const a = ri(100, 900), b = a + ri(5, 40), m = ri(a + 1, b - 1); return C(S(`أي عدد يقع بين ${a} و ${b}؟`, `Which number is between ${a} and ${b}?`), [m, a - ri(1, 9), b + ri(1, 9), b + 100].map(String), ""); }],
        [S("قارن صورتين", "Compare two forms"), () => { const a = ri(1, 9) * 100 + ri(0, 9) * 10 + ri(0, 9), b = near(a), [h, t, o] = dg(a); const s = sg(a, b); return C(`${[h * 100, t * 10, o].filter(Boolean).join(" + ")} □ ${b}`, [s, ...[">", "<", "="].filter(x => x !== s), "+"], `${a} ${s} ${b}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(100, 999), b = near(a); if (a === b) return null; const ok = rnd() < 0.5; return T(`${a} ${ok ? sg(a, b) : sg(b, a)} ${b}`, ok, `${a} ${sg(a, b)} ${b}`); }],
        [S("مسائل", "Word problems"), () => { const a = ri(100, 999), b = near(a); if (a === b) return null; return C(S(`في مكتبة المدرسة ${a} كتابًا، وفي مكتبة الحي ${b} كتابًا. أيهما فيها كتب أكثر؟`, `The school library has ${a} books and the town library has ${b}. Which has more books?`), [a > b ? S("مكتبة المدرسة", "the school library") : S("مكتبة الحي", "the town library"), a > b ? S("مكتبة الحي", "the town library") : S("مكتبة المدرسة", "the school library"), S("متساويتان", "they are equal"), S("لا نعرف", "we can't tell")], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const d = String(ri(1, 8)), t = ri(1, 7); const shown = `${d}□${t}`, cmp = Number(`${d}5${t}`); return C(S(`أيّ رقم يوضع في □ ليكون ${shown} أكبر من ${cmp}؟`, `Which digit makes ${shown} greater than ${cmp}?`), [String(ri(6, 9)), "5", String(ri(0, 2)), "3"], S("يجب أن يكون أكبر من 5.", "It must be greater than 5.")); }]
      ]
    };
  });
})();
