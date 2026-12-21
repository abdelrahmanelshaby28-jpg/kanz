/* p5 math + math_en - unit 2 (built by tools/asm5.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p5-math-2-${n}`, false, fn(false)); make(`p5-me-2-${n}`, true, fn(true)); };

  const r3 = x => Math.round(x * 1000) / 1000;
  const dec = (lo, hi, dp) => r3(ri(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp);
  const VAR = ["a", "b", "m", "n", "x", "y", "h", "k"];
  const pf = n => { const r = []; let d = 2; while (n > 1) { while (n % d === 0) { r.push(d); n /= d; } d++; } return r; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;

  // ===== 1) المتغيرات والمعادلات =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("المتغيرات والمعادلات", "Variables and equations"),
      intro: S("المتغير حرف يرمز إلى عدد مجهول، والمعادلة جملة رياضية فيها علامة =. 🔤", "A variable is a letter that stands for an unknown number; an equation is a math sentence with an = sign. 🔤"),
      sections: [{ icon: "🔤", h: S("المتغير والمعادلة", "Variable and equation"), html: S("<p>في المعادلة <b>n + 5 = 12</b>: المتغير هو n، وقيمته 7.</p><p>نكتب الجملة «عدد مضافًا إليه 4 يساوي 15» هكذا: y + 4 = 15.</p>", "<p>In <b>n + 5 = 12</b>, the variable is n and its value is 7.</p><p>\"A number plus 4 equals 15\" is written y + 4 = 15.</p>") }],
      terms: [{ t: S("المتغير", "variable"), d: S("حرف يرمز لعدد مجهول", "a letter for an unknown number") }, { t: S("المعادلة", "equation"), d: S("جملة رياضية فيها =", "a math sentence with =") }],
      levels: [
        [S("حدد المتغير", "Find the variable"), () => { const v = pick(VAR), a = ri(2, 20), b = ri(21, 60); return C(S(`ما المتغير في المعادلة ${v} + ${a} = ${b}؟`, `What is the variable in ${v} + ${a} = ${b}?`), [v, String(a), String(b), "="], ""); }],
        [S("اكتب المعادلة", "Write the equation"), () => { const v = pick(VAR), a = ri(2, 20), b = ri(21, 60); return C(S(`أي معادلة تمثّل: «عدد ${v} مضافًا إليه ${a} يساوي ${b}»؟`, `Which equation shows "a number ${v} plus ${a} equals ${b}"?`), [`${v} + ${a} = ${b}`, `${v} − ${a} = ${b}`, `${a} − ${v} = ${b}`, `${v} × ${a} = ${b}`], ""); }],
        [S("معادلة طرح", "Subtraction equation"), () => { const v = pick(VAR), a = ri(2, 20), b = ri(5, 40); return C(S(`أي معادلة تمثّل: «عدد ${v} مطروحًا منه ${a} يساوي ${b}»؟`, `Which equation shows "a number ${v} minus ${a} equals ${b}"?`), [`${v} − ${a} = ${b}`, `${v} + ${a} = ${b}`, `${a} − ${v} = ${b}`, `${b} − ${v} = ${a}`], ""); }],
        [S("هل هو حل؟", "Is it a solution?"), () => { const v = pick(VAR), x = ri(2, 30), a = ri(2, 20), ok = rnd() < 0.5, t = ok ? x : x + ri(1, 3); return T(S(`${v} = ${t} حلّ للمعادلة ${v} + ${a} = ${x + a}`, `${v} = ${t} is a solution of ${v} + ${a} = ${x + a}`), ok, `${v} = ${x}`); }],
        [S("أوجد القيمة", "Find the value"), () => { const v = pick(VAR), x = ri(2, 50), a = ri(2, 30); return M(`${v} + ${a} = ${x + a} ⟹ ${v} = ?`, x, [x + a, x + 2 * a, a], `${x + a} − ${a}`); }],
        [S("التعويض", "Substitute"), () => { const v = pick(VAR), x = ri(2, 20), a = ri(2, 20); return M(S(`إذا كان ${v} = ${x}، فما قيمة ${v} + ${a}؟`, `If ${v} = ${x}, what is ${v} + ${a}?`), x + a, [x * a, Math.abs(x - a) || 1, x + a + 1], ""); }],
        [S("المقدار الجبري", "Expressions"), () => { const v = pick(VAR), a = ri(2, 9); return C(S(`أي مقدار يعني «${a} أكثر من ${v}»؟`, `Which expression means "${a} more than ${v}"?`), [`${v} + ${a}`, `${v} − ${a}`, `${a} − ${v}`, `${a} × ${v}`], ""); }],
        [S("المعادلة أم المقدار؟", "Equation or expression?"), () => { const v = pick(VAR), a = ri(2, 9), b = ri(10, 30); const eq = rnd() < 0.5; return C(S(`«${eq ? `${v} + ${a} = ${b}` : `${v} + ${a}`}» هو:`, `"${eq ? `${v} + ${a} = ${b}` : `${v} + ${a}`}" is:`), eq ? [S("معادلة", "an equation"), S("مقدار جبري فقط", "only an expression"), S("عدد", "a number"), S("متغير", "a variable")] : [S("مقدار جبري", "an expression"), S("معادلة", "an equation"), S("عدد", "a number"), S("علامة يساوي", "an equals sign")], S("المعادلة فيها علامة =.", "An equation has an = sign.")); }],
        [S("مسائل", "Word problems"), () => { const a = ri(5, 30), t = ri(a + 5, 80); return C(S(`مع سارة بعض الكتب، وأعطتها أمها ${a} كتابًا فأصبح معها ${t}. أي معادلة تمثل ذلك؟`, `Sara had some books. Mom gave her ${a} more and now she has ${t}. Which equation shows this?`), [`b + ${a} = ${t}`, `b − ${a} = ${t}`, `${a} − b = ${t}`, `b + ${t} = ${a}`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const v = pick(VAR), x = ri(10, 40), a = ri(2, 9), b = ri(2, 9); return M(`${v} − ${a} + ${b} = ${x - a + b} ⟹ ${v} = ?`, x, [x - a + b, x + a, x - b], ""); }]
      ]
    };
  });

  // ===== 2) حل معادلات الجمع والطرح =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("حل معادلات الجمع والطرح", "Solving addition and subtraction equations"),
      intro: S("نحل المعادلة باستخدام العملية العكسية: الطرح عكس الجمع، والجمع عكس الطرح. ⚖️", "Solve with the inverse operation: subtraction undoes addition, and addition undoes subtraction. ⚖️"),
      sections: [{ icon: "⚖️", h: S("أمثلة", "Examples"), html: S("<ul><li>h + 2.3 = 6.1 ⟹ h = 6.1 − 2.3 = 3.8</li><li>m − 4.5 = 7 ⟹ m = 7 + 4.5 = 11.5</li><li>345.6 − m = 100.01 ⟹ m = 345.6 − 100.01 = 245.59</li></ul><p>تحقق دائمًا بالتعويض في المعادلة.</p>", "<ul><li>h + 2.3 = 6.1 ⟹ h = 6.1 − 2.3 = 3.8</li><li>m − 4.5 = 7 ⟹ m = 7 + 4.5 = 11.5</li><li>345.6 − m = 100.01 ⟹ m = 345.6 − 100.01 = 245.59</li></ul><p>Always check by substituting.</p>") }],
      terms: [{ t: S("العملية العكسية", "inverse operation"), d: S("الجمع ↔ الطرح", "addition ↔ subtraction") }],
      levels: [
        [S("جمع بأعداد صحيحة", "Addition, whole numbers"), () => { const v = pick(VAR), x = ri(10, 99), a = ri(10, 99); return M(`${v} + ${a} = ${x + a} ⟹ ${v} = ?`, x, [x + a, x + 2 * a, x - 1], ""); }],
        [S("طرح بأعداد صحيحة", "Subtraction, whole numbers"), () => { const v = pick(VAR), x = ri(30, 99), a = ri(5, 29); return M(`${v} − ${a} = ${x - a} ⟹ ${v} = ?`, x, [x - 2 * a, x - a, x + 1], ""); }],
        [S("جمع بكسور عشرية", "Addition, decimals"), () => { const v = pick(VAR), x = dec(1, 20, 1), a = dec(1, 9, 1); return C(`${v} + ${a} = ${r3(x + a)} ⟹ ${v} = ?`, [x, r3(x + 2 * a), r3(x + a), r3(x + 0.1)].map(String), ""); }],
        [S("طرح بكسور عشرية", "Subtraction, decimals"), () => { const v = pick(VAR), x = dec(10, 50, 2), a = dec(1, 9, 2); return C(`${v} − ${a} = ${r3(x - a)} ⟹ ${v} = ?`, [x, r3(x - 2 * a), r3(x - a), r3(x + 1)].map(String), ""); }],
        [S("المجهول مطروح", "Unknown subtracted"), () => { const v = pick(VAR), a = dec(50, 200, 1), x = dec(10, 49, 2); return C(`${a} − ${v} = ${r3(a - x)} ⟹ ${v} = ?`, [x, r3(2 * a - x), r3(a + x), r3(x + 1)].map(String), `${a} − ${r3(a - x)}`); }],
        [S("العملية العكسية", "Inverse operation"), () => { const v = pick(VAR), a = ri(5, 50), b = ri(60, 99); const add = rnd() < 0.5; return C(S(`لحل ${add ? `${v} + ${a} = ${b}` : `${v} − ${a} = ${b}`} نستخدم:`, `To solve ${add ? `${v} + ${a} = ${b}` : `${v} − ${a} = ${b}`} we:`), add ? [S(`نطرح ${a}`, `subtract ${a}`), S(`نجمع ${a}`, `add ${a}`), S(`نضرب في ${a}`, `multiply by ${a}`), S("نقسم على 2", "divide by 2")] : [S(`نجمع ${a}`, `add ${a}`), S(`نطرح ${a}`, `subtract ${a}`), S(`نضرب في ${a}`, `multiply by ${a}`), S("نقسم على 2", "divide by 2")], ""); }],
        [S("التحقق", "Check"), () => { const v = pick(VAR), x = dec(1, 20, 1), a = dec(1, 9, 1), ok = rnd() < 0.5; return T(S(`${v} = ${ok ? x : r3(x + 0.1)} حلّ للمعادلة ${v} + ${a} = ${r3(x + a)}`, `${v} = ${ok ? x : r3(x + 0.1)} solves ${v} + ${a} = ${r3(x + a)}`), ok, `${v} = ${x}`); }],
        [S("مسائل", "Word problems"), () => { const a = dec(10, 40, 2), t = r3(a + dec(5, 30, 2)); return C(S(`اشترى عمر قلمًا وكتابًا بـ ${t} جنيه. ثمن الكتاب ${a} جنيه. إذا كان ثمن القلم p، فما قيمة p؟`, `Omar paid ${t} pounds for a pen and a book. The book cost ${a}. If the pen costs p, what is p?`), [r3(t - a), r3(t + a), r3(t - a + 1), a].map(String), `p + ${a} = ${t}`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const v = pick(VAR), x = ri(10, 60), a = ri(5, 30), ok = rnd() < 0.5; return T(`${v} − ${a} = ${x} ⟹ ${v} = ${ok ? x + a : x - a}`, ok, `${v} = ${x + a}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const v = pick(VAR), x = dec(10, 50, 2), a = dec(1, 9, 2), b = dec(1, 9, 1); return C(`${v} + ${a} − ${b} = ${r3(x + a - b)} ⟹ ${v} = ?`, [x, r3(x + a), r3(x - b), r3(x + 1)].map(String), ""); }]
      ]
    };
  });

  // ===== 3) التحليل إلى العوامل الأولية =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    const NUM = [8, 12, 18, 20, 24, 27, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 54, 56, 60, 63, 64, 66, 70, 72, 75, 80, 84, 90, 96, 98, 100];
    const fmt = a => a.join(" × ");
    return {
      title: S("التحليل إلى العوامل الأولية", "Prime factorization"),
      intro: S("كل عدد غير أولي يمكن كتابته كحاصل ضرب أعداد أولية فقط. 🌳", "Every composite number can be written as a product of prime numbers only. 🌳"),
      sections: [{ icon: "🌳", h: S("شجرة العوامل", "Factor tree"), html: S("<p>18 = 2 × 9 = 2 × 3 × 3. العوامل الأولية للعدد 18 هي 2 و 3.</p><p>الأعداد الأولية: 2 ، 3 ، 5 ، 7 ، 11 ، 13 …</p>", "<p>18 = 2 × 9 = 2 × 3 × 3. The prime factors of 18 are 2 and 3.</p><p>Primes: 2, 3, 5, 7, 11, 13 …</p>") }],
      terms: [{ t: S("العامل الأولي", "prime factor"), d: S("عامل للعدد وهو عدد أولي", "a factor that is prime") }],
      levels: [
        [S("التحليل", "Factorize"), () => { const n = pick(NUM), p = pf(n); const w1 = p.slice(0, -1).concat([p[p.length - 1] * 2]), w2 = [2, n / 2], w3 = p.concat([2]); return C(S(`حلّل ${n} إلى عوامله الأولية:`, `Write ${n} as a product of primes:`), [fmt(p), fmt(w1), fmt(w2), fmt(w3)].filter((x, i, a) => a.indexOf(x) === i).concat([fmt([1, ...p])]).slice(0, 4), ""); }],
        [S("العوامل الأولية المختلفة", "Distinct prime factors"), () => { const n = pick(NUM), u = [...new Set(pf(n))]; return C(S(`ما العوامل الأولية (المختلفة) للعدد ${n}؟`, `What are the (different) prime factors of ${n}?`), [u.join(S(" و ", " and ")), [...u, u[u.length - 1] + 2].join(S(" و ", " and ")), [1, ...u].join(S(" و ", " and ")), String(n)], ""); }],
        [S("ما العدد؟", "What is the number?"), () => { const p = shuf([2, 2, 3, 3, 5, 7]).slice(0, 3).sort((a, b) => a - b), n = p.reduce((a, b) => a * b, 1); return M(`${fmt(p)} = ?`, n, [n + p[0], n * 2, p.reduce((a, b) => a + b, 0)], ""); }],
        [S("العامل الناقص", "Missing factor"), () => { const n = pick(NUM), p = pf(n); const k = ri(0, p.length - 1); return M(`${n} = ${p.map((x, i) => i === k ? "□" : x).join(" × ")}`, p[k], [p[k] + 1, p[k] * 2, 1], ""); }],
        [S("أولي أم لا؟", "Prime or not?"), () => { const n = ri(2, 60), isP = pf(n).length === 1; return C(S(`العدد ${n}:`, `The number ${n} is:`), [isP ? S("أولي", "prime") : S("غير أولي", "composite"), isP ? S("غير أولي", "composite") : S("أولي", "prime"), S("ليس أوليًا ولا غير أولي", "neither"), S("زوجي دائمًا", "always even")], ""); }],
        [S("كم عاملًا أوليًا؟", "How many prime factors?"), () => { const n = pick(NUM), p = pf(n); return M(S(`كم عاملًا أوليًا (مع التكرار) في تحليل ${n}؟`, `How many prime factors (with repeats) does ${n} have?`), p.length, [p.length + 1, p.length - 1 > 0 ? p.length - 1 : p.length + 2, new Set(p).size === p.length ? p.length + 2 : new Set(p).size], fmt(p)); }],
        [S("أصغر عامل أولي", "Smallest prime factor"), () => { const n = ri(15, 99); if (pf(n).length === 1) return null; return M(S(`ما أصغر عامل أولي للعدد ${n}؟`, `What is the smallest prime factor of ${n}?`), pf(n)[0], [1, pf(n)[0] + 1, n], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = pick(NUM), p = pf(n), ok = rnd() < 0.5; const sh = ok ? p : p.slice(0, -1).concat([p[p.length - 1] + 1]); return T(`${n} = ${fmt(sh)}`, ok, `${n} = ${fmt(p)}`); }],
        [S("الأسس", "With powers"), () => { const b = pick([2, 3, 5]), k = b === 2 ? ri(2, 7) : b === 3 ? ri(2, 5) : ri(2, 4); return M(S(`${b} × ${b} × … × ${b} (${k} مرات) = ؟`, `${b} × ${b} × … × ${b} (${k} times) = ?`), b ** k, [b * k, b ** (k - 1), b ** k + b], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = pick([105, 110, 120, 126, 130, 132, 140, 144, 150, 154, 156, 165, 170, 180, 182, 190, 195, 200, 210, 220, 231, 252, 260, 300, 360]), p = pf(n); return M(S(`ما أكبر عامل أولي للعدد ${n}؟`, `What is the greatest prime factor of ${n}?`), p[p.length - 1], [p[0] === p[p.length - 1] ? p[0] + 2 : p[0], n / 2, p[p.length - 1] + 2], fmt(p)); }]
      ]
    };
  });

  // ===== 4) ع.م.أ و م.م.أ =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("العامل المشترك الأكبر والمضاعف المشترك الأصغر", "GCF and LCM"),
      intro: S("ع.م.أ أكبر عدد يقسم العددين، و م.م.أ أصغر عدد يقبل القسمة على العددين. 🤝", "The GCF is the biggest number that divides both; the LCM is the smallest number both divide into. 🤝"),
      sections: [{ icon: "🤝", h: S("أمثلة", "Examples"), html: S("<p>ع.م.أ (9 ، 12) = 3. م.م.أ (10 ، 12) = 60.</p><p>بالتحليل: 12 = 2 × 2 × 3 و 18 = 2 × 3 × 3 ← العوامل المشتركة 2 × 3 = 6 = ع.م.أ.</p>", "<p>GCF(9, 12) = 3. LCM(10, 12) = 60.</p><p>By factorizing: 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3 → common factors 2 × 3 = 6 = GCF.</p>") }],
      terms: [{ t: S("ع.م.أ", "GCF"), d: S("أكبر عامل مشترك", "greatest common factor") }, { t: S("م.م.أ", "LCM"), d: S("أصغر مضاعف مشترك", "least common multiple") }],
      levels: [
        [S("ع.م.أ (سهل)", "GCF (easy)"), () => { const g = ri(2, 6), a = g * ri(2, 6), b = g * ri(2, 6); if (a === b) return null; const G = gcd(a, b); return M(S(`ع.م.أ (${a} ، ${b}) = ؟`, `GCF(${a}, ${b}) = ?`), G, [G * 2, 1, Math.min(a, b) === G ? G + 1 : Math.min(a, b)], ""); }],
        [S("ع.م.أ", "GCF"), () => { const g = ri(2, 12), a = g * ri(2, 8), b = g * ri(2, 8); if (a === b) return null; const G = gcd(a, b); return M(S(`ع.م.أ (${a} ، ${b}) = ؟`, `GCF(${a}, ${b}) = ?`), G, [G * 2, G / 2 === Math.floor(G / 2) ? G / 2 : G + 1, lcm(a, b)], ""); }],
        [S("م.م.أ (سهل)", "LCM (easy)"), () => { const a = ri(2, 9), b = ri(2, 9); if (a === b) return null; const L = lcm(a, b); return M(S(`م.م.أ (${a} ، ${b}) = ؟`, `LCM(${a}, ${b}) = ?`), L, [a * b === L ? L * 2 : a * b, L + a, gcd(a, b)], ""); }],
        [S("م.م.أ", "LCM"), () => { const a = ri(4, 15), b = ri(4, 15); if (a === b) return null; const L = lcm(a, b); return M(S(`م.م.أ (${a} ، ${b}) = ؟`, `LCM(${a}, ${b}) = ?`), L, [a * b === L ? L * 2 : a * b, L + b, Math.max(a, b)], ""); }],
        [S("أعداد أولية فيما بينها", "Coprime numbers"), () => { const ps = shuf([2, 3, 5, 7, 11]).slice(0, 2); return M(S(`ع.م.أ (${ps[0]} ، ${ps[1]}) = ؟`, `GCF(${ps[0]}, ${ps[1]}) = ?`), 1, [ps[0], ps[1], ps[0] * ps[1]], S("العددان أوليان فلا عامل مشترك إلا 1.", "They are primes, so the only common factor is 1.")); }],
        [S("مسائل ع.م.أ", "GCF problems"), () => { const g = ri(2, 9), a = g * ri(2, 6), b = g * ri(2, 6); if (a === b) return null; const G = gcd(a, b); return M(S(`عند معلمة ${a} قلمًا و ${b} كراسة، تريد توزيعها في أكياس متساوية دون باقٍ. ما أكبر عدد من الأكياس؟`, `A teacher has ${a} pens and ${b} notebooks to put into identical bags with none left. What is the greatest number of bags?`), G, [G * 2, a + b, 1], S("ع.م.أ", "GCF")); }],
        [S("مسائل م.م.أ", "LCM problems"), () => { const a = ri(2, 8), b = ri(3, 10); if (a === b) return null; const L = lcm(a, b); return M(S(`حافلة تمر كل ${a} دقائق وأخرى كل ${b} دقائق. إذا مرّتا معًا الآن، فبعد كم دقيقة تمران معًا مرة أخرى؟`, `One bus comes every ${a} minutes and another every ${b} minutes. If they come together now, after how many minutes will they come together again?`), L, [a + b, a * b === L ? L + a : a * b, Math.max(a, b)], S("م.م.أ", "LCM")); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(4, 20), b = ri(4, 20); if (a === b) return null; const ok = rnd() < 0.5, G = gcd(a, b); return T(S(`ع.م.أ (${a} ، ${b}) = ${ok ? G : G + 1}`, `GCF(${a}, ${b}) = ${ok ? G : G + 1}`), ok, `${G}`); }],
        [S("بالتحليل", "By factorizing"), () => { const a = pick([12, 18, 24, 30, 36]), b = pick([16, 20, 27, 40, 45]); const G = gcd(a, b); return M(S(`استخدم التحليل: ع.م.أ (${a} ، ${b}) = ؟`, `Use factors: GCF(${a}, ${b}) = ?`), G, [G * 2, G + 1, lcm(a, b)], `${a} = ${pf(a).join("×")}, ${b} = ${pf(b).join("×")}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(4, 12), b = ri(4, 12); if (a === b) return null; return M(S(`ع.م.أ × م.م.أ للعددين ${a} و ${b} = ؟`, `GCF × LCM of ${a} and ${b} = ?`), a * b, [a + b, a * b + 1, lcm(a, b)], S("حاصل ضرب العددين نفسه!", "It equals the product of the two numbers!")); }]
      ]
    };
  });
})();
