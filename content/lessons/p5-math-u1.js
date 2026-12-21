/* p5 math + math_en - unit 1 (built by tools/asm5.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p5-math-1-${n}`, false, fn(false)); make(`p5-me-1-${n}`, true, fn(true)); };

  const r3 = x => Math.round(x * 1000) / 1000;
  const dec = (lo, hi, dp) => r3(ri(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp);
  const D3 = () => { let n; do n = dec(0, 99, 3); while (Math.round(n * 1000) % 10 === 0); return n; };
  const digs = n => { const s = n.toFixed(3); const [w, fr] = s.split("."); return { w: Number(w), t: +fr[0], h: +fr[1], th: +fr[2] }; };
  const NA = ["أحمد", "سارة", "عمر", "ليلى"], NE = ["Ahmed", "Sara", "Omar", "Laila"];

  // ===== 1) القيمة المكانية =====
  both(1, en => {
    const S = (a, e) => en ? e : a, PL = en ? ["tenths", "hundredths", "thousandths"] : ["الأجزاء من عشرة", "الأجزاء من مئة", "الأجزاء من ألف"];
    return {
      title: S("القيمة المكانية حتى الأجزاء من ألف", "Place value to thousandths"),
      intro: S("بعد العلامة العشرية تأتي منازل صغيرة: الأجزاء من عشرة، ومن مئة، ومن ألف. 🔍", "After the decimal point come small places: tenths, hundredths and thousandths. 🔍"),
      sections: [{ icon: "🔍", h: S("المنازل العشرية", "Decimal places"), html: S("<p>في 4.375: الرقم 4 آحاد، و3 أجزاء من عشرة (0.3)، و7 أجزاء من مئة (0.07)، و5 أجزاء من ألف (0.005).</p><p>كل منزلة = 10 أمثال المنزلة التي على يمينها: 0.1 = 10 × 0.01.</p>", "<p>In 4.375: 4 ones, 3 tenths (0.3), 7 hundredths (0.07) and 5 thousandths (0.005).</p><p>Each place is 10 times the place to its right: 0.1 = 10 × 0.01.</p>") }],
      terms: [{ t: "0.1", d: S("جزء من عشرة", "one tenth") }, { t: "0.01", d: S("جزء من مئة", "one hundredth") }, { t: "0.001", d: S("جزء من ألف", "one thousandth") }],
      levels: [
        [S("منزلة الرقم", "Name the place"), () => { const n = D3(), d = digs(n), k = ri(0, 2), v = [d.t, d.h, d.th][k]; if (new Set([d.t, d.h, d.th]).size < 3) return null; return C(S(`في ${n.toFixed(3)} الرقم ${v} في منزلة:`, `In ${n.toFixed(3)}, the digit ${v} is in the:`), [PL[k], ...PL.filter((_, i) => i !== k), S("الآحاد", "ones")], ""); }],
        [S("قيمة الرقم", "Value of a digit"), () => { const n = D3(), d = digs(n), k = ri(0, 2), v = [d.t, d.h, d.th][k]; if (!v) return null; const val = r3(v / 10 ** (k + 1)); return C(S(`ما قيمة الرقم ${v} في ${n.toFixed(3)}؟`, `What is the value of the digit ${v} in ${n.toFixed(3)}?`), [val, r3(val * 10), r3(val / 10), v].map(x => String(x)), ""); }],
        [S("الرقم في المنزلة", "Find the digit"), () => { const n = D3(), d = digs(n), k = ri(0, 2); const v = [d.t, d.h, d.th][k]; return M(S(`ما الرقم في منزلة ${PL[k]} في ${n.toFixed(3)}؟`, `Which digit is in the ${PL[k]} place in ${n.toFixed(3)}?`), v, [d.t, d.h, d.th, d.w % 10].filter(x => x !== v), ""); }],
        [S("كم جزءًا؟", "How many parts?"), () => { const k = ri(1, 999); const n = r3(k / 1000); return M(S(`${n} = كم جزءًا من ألف؟`, `${n} = how many thousandths?`), k, [k * 10, Math.round(k / 10) || k + 1, k + 100], ""); }],
        [S("العلاقة بين المنازل", "Relating places"), () => { const k = ri(0, 2); const q = [[S("كم جزءًا من مئة في جزء من عشرة؟", "How many hundredths make one tenth?"), 10], [S("كم جزءًا من ألف في جزء من مئة؟", "How many thousandths make one hundredth?"), 10], [S("كم جزءًا من ألف في جزء من عشرة؟", "How many thousandths make one tenth?"), 100]][k]; const m = ri(2, 9); return M(S(`${q[0]} (ثم اضرب في ${m})`, `${q[0]} (then multiply by ${m})`), q[1] * m, [q[1], q[1] * m * 10, m], ""); }],
        [S("كتابة الكسر العشري", "Write the decimal"), () => { const t = ri(0, 9), h = ri(0, 9), th = ri(1, 9); const n = r3(t / 10 + h / 100 + th / 1000); return C(S(`${t} أجزاء من عشرة و ${h} أجزاء من مئة و ${th} أجزاء من ألف = ؟`, `${t} tenths, ${h} hundredths and ${th} thousandths = ?`), [n.toFixed(3), `0.${th}${h}${t}`, `0.${t}${th}${h}`, `${t}.${h}${th}`], ""); }],
        [S("10 أمثال", "10 times"), () => { const n = dec(0, 9, 3); if (!n) return null; return C(S(`ما العدد الذي يساوي 10 أمثال ${n}؟`, `What is 10 times ${n}?`), [r3(n * 10), r3(n * 100), r3(n / 10), r3(n + 10)].map(String), ""); }],
        [S("جزء من عشرة من العدد", "One tenth of"), () => { const n = dec(1, 99, 1); return C(S(`ما 1/10 العدد ${n}؟`, `What is 1/10 of ${n}?`), [r3(n / 10), r3(n * 10), r3(n / 100), r3(n - 1)].map(String), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = D3(), d = digs(n), ok = rnd() < 0.5; return T(S(`في ${n.toFixed(3)} رقم الأجزاء من مئة هو ${ok ? d.h : d.th}.`, `In ${n.toFixed(3)}, the hundredths digit is ${ok ? d.h : d.th}.`), ok || d.h === d.th, `${d.h}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1, 9), b = ri(1, 9); return C(S(`${a} أجزاء من مئة + ${b} أجزاء من ألف = ؟`, `${a} hundredths + ${b} thousandths = ?`), [r3(a / 100 + b / 1000), r3(a / 10 + b / 100), r3(a / 1000 + b / 100), r3(a / 100 + b / 100)].map(x => x.toFixed(3)), ""); }]
      ]
    };
  });

  // ===== 2) صور كتابة الكسر العشري =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const expd = n => { const d = digs(n); return [d.w, d.t / 10, d.h / 100, d.th / 1000].map(r3).filter(Boolean).join(" + "); };
    return {
      title: S("صور كتابة الكسر العشري", "Forms of decimals"),
      intro: S("نكتب الكسر العشري بالصورة القياسية أو التحليلية أو اللفظية. ✍️", "We write decimals in standard, expanded or word form. ✍️"),
      sections: [{ icon: "✍️", h: S("مثال", "Example"), html: S("<ul><li>القياسية: 46.023</li><li>التحليلية: 40 + 6 + 0.02 + 0.003</li><li>اللفظية: ستة وأربعون و ثلاثة وعشرون جزءًا من ألف</li></ul>", "<ul><li>Standard: 46.023</li><li>Expanded: 40 + 6 + 0.02 + 0.003</li><li>Words: forty-six and twenty-three thousandths</li></ul>") }],
      terms: [{ t: S("الصورة التحليلية", "expanded form"), d: "2 + 0.7 + 0.03 + 0.005" }],
      levels: [
        [S("من التحليلية", "From expanded"), () => { const n = D3(); return C(S(`اكتب بالصورة القياسية: ${expd(n)}`, `Write in standard form: ${expd(n)}`), [n, r3(n * 10), r3(n + 0.01), r3(n + 0.1)].map(x => x.toFixed(3)).filter((x, i, a) => a.indexOf(x) === i).concat([r3(n + 1).toFixed(3)]).slice(0, 4), ""); }],
        [S("إلى التحليلية", "To expanded"), () => { const n = r3(ri(1, 9) + ri(1, 9) / 10 + ri(1, 9) / 100 + ri(1, 9) / 1000), d = digs(n); return C(S(`الصورة التحليلية لـ ${n.toFixed(3)}:`, `The expanded form of ${n.toFixed(3)}:`), [expd(n), `${d.w} + ${d.t / 100} + ${d.h / 10} + ${d.th / 1000}`, `${d.w} + ${d.t} + ${d.h} + ${d.th}`, `${d.w / 10} + ${d.t / 10} + ${d.h / 100} + ${d.th / 1000}`], ""); }],
        [S("الجزء الناقص", "Missing part"), () => { const n = r3(ri(1, 9) + ri(1, 9) / 10 + ri(1, 9) / 100 + ri(1, 9) / 1000), d = digs(n); return C(`${n.toFixed(3)} = ${d.w} + □ + ${r3(d.h / 100)} + ${r3(d.th / 1000)}`, [r3(d.t / 10), r3(d.t / 100), d.t, r3(d.t / 1000)].map(String), ""); }],
        [S("بالمنازل", "With places"), () => { const n = r3(ri(0, 9) / 10 + ri(1, 9) / 100 + ri(1, 9) / 1000), d = digs(n); return M(S(`${n.toFixed(3)} = ${d.t} أجزاء من عشرة و □ أجزاء من مئة و ${d.th} أجزاء من ألف`, `${n.toFixed(3)} = ${d.t} tenths, □ hundredths and ${d.th} thousandths`), d.h, [d.t, d.th, d.h + 1].filter(x => x !== d.h), ""); }],
        [S("جمع عدد صحيح وكسر", "Whole + decimal"), () => { const w = ri(10, 99), f = r3(ri(1, 999) / 1000); return C(`${w} + ${f} = ?`, [r3(w + f), r3(w + f * 10), r3(w / 10 + f), r3(w * f)].map(x => String(x)), ""); }],
        [S("القراءة", "Reading decimals"), () => { const k = ri(1, 99), n = r3(k / 100); return C(S(`كيف نقرأ ${n}؟`, `How do we read ${n}?`), [S(`${k} جزءًا من مئة`, `${k} hundredths`), S(`${k} جزءًا من عشرة`, `${k} tenths`), S(`${k} جزءًا من ألف`, `${k} thousandths`), S(`${k} آحاد`, `${k} ones`)], ""); }],
        [S("كسر اعتيادي إلى عشري", "Fraction to decimal"), () => { const den = pick([10, 100, 1000]), num = ri(1, den - 1); return C(`${num}/${den} = ?`, [r3(num / den), r3(num / den * 10), r3(num / den / 10), num].map(String).filter((x, i, a) => a.indexOf(x) === i).concat([String(r3(num / den + 1))]).slice(0, 4), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = r3(ri(1, 9) + ri(1, 9) / 10 + ri(1, 9) / 100 + ri(1, 9) / 1000), ok = rnd() < 0.5, d = digs(n); return T(`${n.toFixed(3)} = ${ok ? expd(n) : `${d.w} + ${d.t / 100} + ${d.h / 10} + ${d.th / 1000}`}`, ok || d.t === d.h, expd(n)); }],
        [S("الأصفار", "Zeros"), () => { const t = ri(1, 9), th = ri(1, 9); return C(S(`عدد فيه ${t} أجزاء من عشرة و ${th} أجزاء من ألف (بدون أجزاء من مئة):`, `A number with ${t} tenths and ${th} thousandths (no hundredths):`), [`0.${t}0${th}`, `0.${t}${th}`, `0.${th}0${t}`, `0.0${t}${th}`], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = D3(); return C(S(`ما العدد الذي يزيد 0.01 على ${n.toFixed(3)}؟`, `What is 0.01 more than ${n.toFixed(3)}?`), [r3(n + 0.01), r3(n + 0.1), r3(n + 0.001), r3(n + 1)].map(x => x.toFixed(3)), ""); }]
      ]
    };
  });

  // ===== 3) المقارنة والترتيب =====
  both(3, en => {
    const S = (a, e) => en ? e : a;
    const near = n => r3(Math.max(0.001, n + pick([-1, 1]) * pick([0.001, 0.01, 0.1, 0.009, 0.09])));
    const sg = (a, b) => a > b ? ">" : a < b ? "<" : "=";
    return {
      title: S("مقارنة الكسور العشرية وترتيبها", "Comparing and ordering decimals"),
      intro: S("نقارن الكسور العشرية منزلة منزلة من اليسار، ويمكن إضافة أصفار في النهاية دون تغيير القيمة. ⚖️", "Compare decimals place by place from the left; adding zeros at the end doesn't change the value. ⚖️"),
      sections: [{ icon: "⚖️", h: S("طريقة المقارنة", "How to compare"), html: S("<p>نقارن الأعداد الصحيحة أولًا، ثم الأجزاء من عشرة، ثم من مئة، ثم من ألف.</p><p>0.5 = 0.50 = 0.500، لذلك 0.5 > 0.48.</p>", "<p>Compare the whole numbers first, then tenths, hundredths, thousandths.</p><p>0.5 = 0.50 = 0.500, so 0.5 > 0.48.</p>") }],
      terms: [{ t: ">", d: S("أكبر من", "greater than") }, { t: "<", d: S("أصغر من", "less than") }],
      levels: [
        [S("اختر العلامة", "Choose the sign"), () => { const a = D3(), b = rnd() < 0.1 ? a : near(a); const s = sg(a, b); return C(`${a} □ ${b}`, [s, ...[">", "<", "="].filter(x => x !== s), "+"], ""); }],
        [S("الأصفار في النهاية", "Trailing zeros"), () => { const a = dec(0, 9, 1); const b = a.toFixed(3); const s = "="; return C(`${a} □ ${b}`, [s, ">", "<", "+"], S("الأصفار في نهاية الكسر لا تغيّر قيمته.", "Zeros at the end don't change the value.")); }],
        [S("الأكبر", "The greatest"), () => { const a = D3(), v = [a, near(a), near(a), near(a)]; if (new Set(v).size < 4) return null; const mx = Math.max(...v); return C(S(`ما أكبر عدد: ${shuf(v).join(" ، ")}؟`, `Which is the greatest: ${shuf(v).join(", ")}?`), [mx, ...v.filter(x => x !== mx)].map(String), ""); }],
        [S("الأصغر", "The smallest"), () => { const a = D3(), v = [a, near(a), near(a), near(a)]; if (new Set(v).size < 4) return null; const mn = Math.min(...v); return C(S(`ما أصغر عدد: ${shuf(v).join(" ، ")}؟`, `Which is the smallest: ${shuf(v).join(", ")}?`), [mn, ...v.filter(x => x !== mn)].map(String), ""); }],
        [S("تصاعدي", "Ascending"), () => { const a = D3(), v = [a, near(a), near(a)]; if (new Set(v).size < 3) return null; const o = v.slice().sort((x, y) => x - y); const p = [o, [o[1], o[0], o[2]], [o[2], o[1], o[0]], [o[0], o[2], o[1]]].map(x => x.join(S(" ، ", ", "))); return C(S(`رتّب تصاعديًا: ${shuf(v).join(" ، ")}`, `Order from smallest: ${shuf(v).join(", ")}`), p, ""); }],
        [S("تنازلي", "Descending"), () => { const a = D3(), v = [a, near(a), near(a)]; if (new Set(v).size < 3) return null; const o = v.slice().sort((x, y) => y - x); const p = [o, [o[1], o[0], o[2]], [o[2], o[1], o[0]], [o[0], o[2], o[1]]].map(x => x.join(S(" ، ", ", "))); return C(S(`رتّب تنازليًا: ${shuf(v).join(" ، ")}`, `Order from greatest: ${shuf(v).join(", ")}`), p, ""); }],
        [S("خطأ شائع", "A common mistake"), () => { const a = r3(ri(1, 9) / 10), b = r3(ri(11, 99) / 100 + ri(0, 9)); const x = r3(Math.floor(b) + a), y = r3(Math.floor(b) + ri(11, 99) / 100); if (x === y) return null; return C(S(`أيهما أكبر: ${x} أم ${y}؟`, `Which is greater: ${x} or ${y}?`), [Math.max(x, y), Math.min(x, y), S("متساويان", "equal"), S("لا يمكن المقارنة", "can't compare")].map(String), S("نقارن منزلة الأجزاء من عشرة أولًا.", "Compare the tenths first.")); }],
        [S("عدد بين عددين", "In between"), () => { const a = dec(0, 9, 1), b = r3(a + 0.1); const m = r3(a + ri(1, 9) / 100); return C(S(`أي عدد يقع بين ${a} و ${b}؟`, `Which number is between ${a} and ${b}?`), [m, r3(b + 0.05), r3(a - 0.05 > 0 ? a - 0.05 : b + 0.2), r3(b + 0.1)].map(String), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = D3(), b = near(a); if (a === b) return null; const ok = rnd() < 0.5; return T(`${a} ${ok ? sg(a, b) : sg(b, a)} ${b}`, ok, `${a} ${sg(a, b)} ${b}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const k = ri(0, 3); const n = NA[k], ne = NE[k]; const a = r3(ri(120, 199) / 100), b = r3(ri(120, 199) / 100); if (a === b) return null; return C(S(`قفز ${n} ${a} م وقفز صديقه ${b} م. من قفز أبعد؟`, `${ne} jumped ${a} m and a friend jumped ${b} m. Who jumped farther?`), [a > b ? n : S("صديقه", "the friend"), a > b ? S("صديقه", "the friend") : n, S("متساويان", "the same"), S("لا نعرف", "we can't tell")].map(x => en && x === n ? ne : x), ""); }]
      ]
    };
  });

  // ===== 4) التقريب =====
  both(4, en => {
    const S = (a, e) => en ? e : a;
    const R = (n, p) => r3(Math.round(n * 10 ** p) / 10 ** p);
    const PN = [S("أقرب عدد صحيح", "the nearest whole number"), S("أقرب جزء من عشرة", "the nearest tenth"), S("أقرب جزء من مئة", "the nearest hundredth")];
    const lv = p => () => { const n = D3(); const r = R(n, p); const alt = r3(r + (n > r ? 1 : -1) / 10 ** p); return C(S(`قرّب ${n.toFixed(3)} إلى ${PN[p]}.`, `Round ${n.toFixed(3)} to ${PN[p]}.`), [r, alt, R(n, p + 1), r3(r + 2 / 10 ** p)].map(x => String(x)).filter((x, i, a) => a.indexOf(x) === i).concat([String(r3(r + 3 / 10 ** p))]).slice(0, 4), S("ننظر إلى الرقم على اليمين: 5 أو أكثر نزيد واحدًا.", "Look at the digit to the right: 5 or more rounds up.")); };
    return {
      title: S("تقريب الكسور العشرية", "Rounding decimals"),
      intro: S("نقرّب الكسر العشري لأقرب عدد صحيح أو جزء من عشرة أو من مئة لنسهّل الحساب. 🎯", "We round decimals to the nearest whole number, tenth or hundredth to make calculating easier. 🎯"),
      sections: [{ icon: "🎯", h: S("القاعدة", "The rule"), html: S("<p>ننظر إلى الرقم على يمين منزلة التقريب: إذا كان 5 أو أكثر نزيد واحدًا، وإذا كان أقل من 5 يبقى كما هو.</p><p>4.67 لأقرب عدد صحيح = 5، و 4.63 لأقرب جزء من عشرة = 4.6.</p>", "<p>Look at the digit to the right of the rounding place: 5 or more → add 1; less than 5 → keep it.</p><p>4.67 to the nearest whole number = 5; 4.63 to the nearest tenth = 4.6.</p>") }],
      terms: [{ t: S("التقريب", "rounding"), d: S("إيجاد عدد قريب أسهل", "finding a close, easier number") }],
      levels: [
        [S("لأقرب عدد صحيح", "Nearest whole"), lv(0)], [S("لأقرب جزء من عشرة", "Nearest tenth"), lv(1)], [S("لأقرب جزء من مئة", "Nearest hundredth"), lv(2)],
        [S("أي عدد يقرب إلى…", "Which rounds to…"), () => { const r = dec(1, 20, 1); const g = r3(r + ri(-4, 4) / 100), b1 = r3(r + ri(6, 9) / 100), b2 = r3(r - ri(6, 9) / 100), b3 = r3(r + 0.15); return C(S(`أي عدد يُقرَّب إلى ${r} لأقرب جزء من عشرة؟`, `Which number rounds to ${r} to the nearest tenth?`), [g, b1, b2, b3].map(String), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const n = D3(), p = ri(0, 2), r = R(n, p), ok = rnd() < 0.5; const sh = ok ? r : r3(r + 1 / 10 ** p); return T(S(`تقريب ${n.toFixed(3)} إلى ${PN[p]} هو ${sh}.`, `${n.toFixed(3)} rounded to ${PN[p]} is ${sh}.`), sh === r, `${r}`); }],
        [S("تقدير الجمع", "Estimate a sum"), () => { const a = dec(1, 20, 2), b = dec(1, 20, 2); return M(S(`قدّر ${a} + ${b} بالتقريب لأقرب عدد صحيح.`, `Estimate ${a} + ${b} by rounding to whole numbers.`), Math.round(a) + Math.round(b), [Math.round(a) + Math.round(b) + 1, Math.floor(a) + Math.floor(b) === Math.round(a) + Math.round(b) ? Math.round(a) + Math.round(b) - 1 : Math.floor(a) + Math.floor(b), Math.round(a + b) + 2], ""); }],
        [S("مسائل النقود", "Money"), () => { const p = dec(2, 50, 2); return M(S(`ثمن كتاب ${p} جنيه. كم ثمنه تقريبًا لأقرب جنيه؟`, `A book costs ${p} pounds. About how much is it to the nearest pound?`), Math.round(p), [Math.floor(p) === Math.round(p) ? Math.ceil(p) : Math.floor(p), Math.round(p) + 10, Math.round(p) - 2 > 0 ? Math.round(p) - 2 : Math.round(p) + 2], ""); }],
        [S("قرّب الطول", "Round a length"), () => { const n = dec(1, 9, 2); return C(S(`طول لوح ${n} م. قرّبه لأقرب جزء من عشرة.`, `A board is ${n} m long. Round it to the nearest tenth.`), [R(n, 1), r3(R(n, 1) + 0.1), r3(R(n, 1) - 0.1 > 0 ? R(n, 1) - 0.1 : R(n, 1) + 0.2), Math.round(n)].map(String).filter((x, i, a) => a.indexOf(x) === i).concat([String(r3(R(n, 1) + 0.3))]).slice(0, 4), ""); }],
        [S("التقريب والمقارنة", "Rounding to compare"), () => { const a = dec(1, 9, 2); return C(S(`أيّ عدد صحيح أقرب إلى ${a}؟`, `Which whole number is closest to ${a}?`), [Math.round(a), Math.round(a) + 1, Math.round(a) - 1 >= 0 ? Math.round(a) - 1 : Math.round(a) + 2, Math.round(a) + 2].map(String), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const n = r3(ri(1, 19) + pick([0.996, 0.997, 0.998, 0.999])); return C(S(`قرّب ${n} لأقرب جزء من مئة.`, `Round ${n} to the nearest hundredth.`), [r3(Math.ceil(n)).toFixed(2), r3(n - 0.005).toFixed(2), n.toFixed(3), r3(n + 0.1).toFixed(2)], S("9 + 1 = 10 فنحمل إلى المنازل التالية.", "9 + 1 = 10, so we carry to the next places.")); }]
      ]
    };
  });

  // ===== 5) الجمع والتقدير =====
  both(5, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("جمع الكسور العشرية والتقدير", "Adding decimals and estimating"),
      intro: S("نرتب العلامات العشرية تحت بعضها ثم نجمع كما نجمع الأعداد الصحيحة. ➕", "Line up the decimal points, then add like whole numbers. ➕"),
      sections: [{ icon: "➕", h: S("خطوات الجمع", "Steps"), html: S("<p>4.09 + 5.9: نكتب 5.90 لنساوي المنازل، ثم 4.09 + 5.90 = 9.99.</p><p>للتقدير نقرّب كل عدد: 4.09 + 5.9 ≈ 4 + 6 = 10.</p>", "<p>4.09 + 5.9: write 5.90 so the places match, then 4.09 + 5.90 = 9.99.</p><p>To estimate, round: 4.09 + 5.9 ≈ 4 + 6 = 10.</p>") }],
      terms: [{ t: S("العلامة العشرية", "decimal point"), d: S("النقطة التي تفصل العدد الصحيح عن الكسر", "the dot between whole and parts") }],
      levels: [
        [S("أجزاء من عشرة", "Tenths"), () => { const a = dec(0, 9, 1), b = dec(0, 9, 1); return C(`${a} + ${b} = ?`, [r3(a + b), r3(a + b + 0.1), r3(a + b + 1), r3(a + b - 0.1 > 0 ? a + b - 0.1 : a + b + 0.2)].map(String), ""); }],
        [S("أجزاء من مئة", "Hundredths"), () => { const a = dec(0, 20, 2), b = dec(0, 20, 2); return C(`${a} + ${b} = ?`, [r3(a + b), r3(a + b + 0.1), r3(a + b + 0.01), r3(a + b + 1)].map(String), ""); }],
        [S("منازل مختلفة", "Different places"), () => { const a = dec(1, 20, 2), b = dec(1, 20, 1); return C(`${a} + ${b} = ?`, [r3(a + b), r3(a + b / 10), r3(a + b + 0.1), r3(a + b + 1)].map(String).filter((x, i, A) => A.indexOf(x) === i).concat([String(r3(a + b + 0.01))]).slice(0, 4), ""); }],
        [S("بالكلمات", "In words"), () => { const a = ri(11, 49), b = ri(11, 49); return M(S(`${a} جزءًا من مئة + ${b} جزءًا من مئة = كم جزءًا من مئة؟`, `${a} hundredths + ${b} hundredths = how many hundredths?`), a + b, [a + b + 10, a + b - 1, (a + b) * 10], ""); }],
        [S("التقدير", "Estimate"), () => { const a = dec(1, 30, 2), b = dec(1, 30, 2); return M(S(`قدّر لأقرب عدد صحيح: ${a} + ${b}`, `Estimate to the nearest whole: ${a} + ${b}`), Math.round(a) + Math.round(b), [Math.round(a) + Math.round(b) + 1, Math.round(a) + Math.round(b) + 2, Math.round(a) + Math.round(b) - 2], ""); }],
        [S("مسائل", "Word problems"), () => { const a = dec(10, 60, 2), b = dec(10, 40, 2), k = ri(0, 3); return C(S(`مع ${NA[k]} ${a} جنيه ومع أخيه ${b} جنيه. كم معهما معًا؟`, `${NE[k]} has ${a} pounds and a brother has ${b} pounds. How much together?`), [r3(a + b), r3(a + b + 1), r3(a + b + 0.1), r3(Math.abs(a - b))].map(String), ""); }],
        [S("العدد الناقص", "Missing number"), () => { const a = dec(1, 9, 2), b = dec(1, 9, 2); return C(`${a} + □ = ${r3(a + b)}`, [b, r3(b + 0.1), r3(a + b), r3(b + 1)].map(String), ""); }],
        [S("ثلاثة أعداد", "Three numbers"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 2), c = dec(1, 9, 1); return C(`${a} + ${b} + ${c} = ?`, [r3(a + b + c), r3(a + b + c + 1), r3(a + b + c + 0.1), r3(a + c)].map(String), ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = dec(1, 9, 2), b = dec(1, 9, 1), ok = rnd() < 0.5; return T(`${a} + ${b} = ${ok ? r3(a + b) : r3(a + b / 10)}`, ok || r3(a + b) === r3(a + b / 10), `${r3(a + b)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = dec(10, 99, 3), b = dec(10, 99, 2); return C(`${a} + ${b} = ?`, [r3(a + b), r3(a + b + 0.01), r3(a + b + 0.1), r3(a + b + 1)].map(x => x.toFixed(3)), ""); }]
      ]
    };
  });

  // ===== 6) الطرح والتقدير =====
  both(6, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("طرح الكسور العشرية والتقدير", "Subtracting decimals and estimating"),
      intro: S("نرتب العلامات العشرية، ونكمل بالأصفار، ثم نطرح ونستلف عند الحاجة. ➖", "Line up the decimal points, fill in zeros, then subtract and regroup if needed. ➖"),
      sections: [{ icon: "➖", h: S("مثال", "Example"), html: S("<p>6.3 − 2.05: نكتب 6.30 − 2.05 = 4.25.</p><p>التقدير: 43.85 − 20.34 ≈ 44 − 20 = 24.</p>", "<p>6.3 − 2.05: write 6.30 − 2.05 = 4.25.</p><p>Estimate: 43.85 − 20.34 ≈ 44 − 20 = 24.</p>") }],
      terms: [{ t: S("الفرق", "difference"), d: S("ناتج الطرح", "the answer of subtraction") }],
      levels: [
        [S("أجزاء من عشرة", "Tenths"), () => { const a = dec(5, 20, 1), b = dec(1, 4.9, 1); return C(`${a} − ${b} = ?`, [r3(a - b), r3(a - b + 0.1), r3(a + b), r3(a - b + 1)].map(String), ""); }],
        [S("أجزاء من مئة", "Hundredths"), () => { const a = dec(10, 50, 2), b = dec(1, 9.99, 2); return C(`${a} − ${b} = ?`, [r3(a - b), r3(a - b + 0.1), r3(a - b + 0.01), r3(a + b)].map(String), ""); }],
        [S("نكمل بالأصفار", "Fill in zeros"), () => { const a = dec(5, 20, 1), b = dec(1, 4.99, 2); return C(`${a} − ${b} = ?`, [r3(a - b), r3(a - b / 10), r3(a - b + 0.1), r3(a - b + 1)].map(String).filter((x, i, A) => A.indexOf(x) === i).concat([String(r3(a - b - 0.01))]).slice(0, 4), S("نضع أصفارًا لتتساوى المنازل.", "Add zeros so the places match.")); }],
        [S("الطرح من عدد صحيح", "From a whole number"), () => { const a = ri(2, 20), b = dec(0.1, 1.99, 2); return C(`${a} − ${b} = ?`, [r3(a - b), r3(a - b + 0.1), r3(a - b + 1), r3(a + b)].map(String), ""); }],
        [S("التقدير", "Estimate"), () => { const a = dec(20, 60, 2), b = dec(1, 19, 2); return M(S(`قدّر لأقرب عدد صحيح: ${a} − ${b}`, `Estimate to the nearest whole: ${a} − ${b}`), Math.round(a) - Math.round(b), [Math.round(a) - Math.round(b) + 1, Math.round(a) - Math.round(b) - 1, Math.round(a) + Math.round(b)], ""); }],
        [S("بالكلمات", "In words"), () => { const a = ri(30, 99), b = ri(10, a - 1); return M(S(`${a} جزءًا من ألف − ${b} جزءًا من ألف = كم جزءًا من ألف؟`, `${a} thousandths − ${b} thousandths = how many thousandths?`), a - b, [a + b, a - b + 10, a - b - 1], ""); }],
        [S("مسائل", "Word problems"), () => { const a = dec(30, 90, 2), b = dec(5, 25, 2); return C(S(`شاحنة تحمل ${a} طن من الفاكهة، أُنزل منها ${b} طن. كم طنًّا بقي؟`, `A truck carries ${a} tons of fruit. ${b} tons are unloaded. How many tons are left?`), [r3(a - b), r3(a + b), r3(a - b + 1), r3(a - b + 0.1)].map(String), ""); }],
        [S("التحقق", "Check"), () => { const a = dec(5, 20, 2), b = dec(1, 4.99, 2), r = r3(a - b); return C(S(`أي عملية تتحقق بها من ${a} − ${b} = ${r}؟`, `Which checks ${a} − ${b} = ${r}?`), [`${r} + ${b} = ${a}`, `${a} + ${b} = ${r}`, `${r} − ${b} = ${a}`, `${b} − ${r} = ${a}`], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = dec(5, 20, 2), b = dec(1, 4.99, 2), ok = rnd() < 0.5; return T(`${a} − ${b} = ${ok ? r3(a - b) : r3(a - b + 0.1)}`, ok, `${r3(a - b)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = dec(50, 99, 3), b = dec(10, 49, 2), c = dec(1, 9, 1); return C(`${a} − ${b} − ${c} = ?`, [r3(a - b - c), r3(a - b + c), r3(a - b - c + 0.1), r3(a - b)].map(x => x.toFixed(3)), ""); }]
      ]
    };
  });

  // ===== 7) مسائل الجمع والطرح =====
  both(7, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("مسائل الجمع والطرح", "Word problems"),
      intro: S("نستخدم جمع الكسور العشرية وطرحها لحل مسائل من حياتنا: النقود والأطوال والأوزان. 🧩", "We use adding and subtracting decimals to solve real problems with money, lengths and masses. 🧩"),
      sections: [{ icon: "🧩", h: S("خطوات الحل", "Steps"), html: S("<ol><li>اقرأ المسألة وحدد المعطيات والمطلوب.</li><li>حدد العملية: «معًا/الكل» جمع، «بقي/الفرق/كم يزيد» طرح.</li><li>قدّر الناتج ثم احسب وتحقق.</li></ol>", "<ol><li>Read and find what you know and what is asked.</li><li>Choose: \"altogether/total\" → add; \"left/difference/how much more\" → subtract.</li><li>Estimate, calculate, then check.</li></ol>") }],
      terms: [{ t: S("معًا", "altogether"), d: S("جمع", "add") }, { t: S("الباقي", "left"), d: S("طرح", "subtract") }],
      levels: [
        [S("نقود: جمع", "Money: add"), () => { const a = dec(5, 50, 2), b = dec(5, 50, 2); return C(S(`اشترت مريم قصة بـ ${a} جنيه ولعبة بـ ${b} جنيه. كم دفعت؟`, `Mariam bought a story for ${a} pounds and a toy for ${b} pounds. How much did she pay?`), [r3(a + b), r3(Math.abs(a - b)), r3(a + b + 1), r3(a + b + 0.1)].map(String), ""); }],
        [S("نقود: الباقي", "Money: change"), () => { const p = dec(5, 45, 2), m = pick([50, 100]); return C(S(`ثمن هدية ${p} جنيه، دفع عمر ${m} جنيه. كم الباقي له؟`, `A gift costs ${p} pounds. Omar pays ${m} pounds. How much change?`), [r3(m - p), r3(m + p), r3(m - p + 1), r3(m - p + 0.1)].map(String), ""); }],
        [S("أطوال", "Lengths"), () => { const a = dec(1, 5, 2), b = dec(1, 5, 2); return C(S(`قطعة قماش ${a} م وأخرى ${b} م. ما طولهما معًا؟`, `One piece of cloth is ${a} m and another is ${b} m. What is their total length?`), [r3(a + b), r3(Math.abs(a - b)), r3(a + b + 1), r3(a + b + 0.01)].map(String), ""); }],
        [S("كم يزيد؟", "How much more?"), () => { const a = dec(30, 60, 2), b = dec(10, 29, 2); return C(S(`كتلة أحمد ${a} كجم وكتلة أخيه ${b} كجم. كم تزيد كتلة أحمد؟`, `Ahmed's mass is ${a} kg and his brother's is ${b} kg. How much heavier is Ahmed?`), [r3(a - b), r3(a + b), r3(a - b + 1), r3(a - b + 0.1)].map(String), ""); }],
        [S("خطوتان", "Two steps"), () => { const m = pick([50, 100]), a = dec(5, 20, 2), b = dec(5, 20, 2); return C(S(`مع ليلى ${m} جنيه، اشترت كتابًا بـ ${a} وقلمًا بـ ${b}. كم بقي معها؟`, `Laila has ${m} pounds. She buys a book for ${a} and a pen for ${b}. How much is left?`), [r3(m - a - b), r3(m - a), r3(a + b), r3(m - a - b + 1)].map(String), ""); }],
        [S("جمع أم طرح؟", "Add or subtract?"), () => { const a = dec(1, 9, 1), b = dec(1, 9, 1), add = rnd() < 0.5; return C(add ? S(`كم المجموع الكلي لـ ${a} لتر و ${b} لتر؟ نستخدم:`, `What is the total of ${a} L and ${b} L? We:`) : S(`كم الفرق بين ${a} لتر و ${b} لتر؟ نستخدم:`, `What is the difference between ${a} L and ${b} L? We:`), add ? [S("الجمع", "add"), S("الطرح", "subtract"), S("الضرب", "multiply"), S("القسمة", "divide")] : [S("الطرح", "subtract"), S("الجمع", "add"), S("الضرب", "multiply"), S("القسمة", "divide")], ""); }],
        [S("التقدير أولًا", "Estimate first"), () => { const a = dec(10, 40, 2), b = dec(10, 40, 2); return M(S(`قدّر لأقرب عدد صحيح: اشترى أب لحمًا بـ ${a} جنيه وخضارًا بـ ${b} جنيه. حوالي كم دفع؟`, `Estimate to whole numbers: Dad paid ${a} pounds for meat and ${b} for vegetables. About how much?`), Math.round(a) + Math.round(b), [Math.round(a) + Math.round(b) + 2, Math.round(a) + Math.round(b) - 2, Math.round(a) + Math.round(b) + 10], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = dec(10, 40, 2), b = dec(1, 9, 2), ok = rnd() < 0.5; return T(S(`إذا كان معك ${a} جنيه وصرفت ${b} جنيه يبقى معك ${ok ? r3(a - b) : r3(a - b + 1)} جنيه.`, `If you have ${a} pounds and spend ${b}, you have ${ok ? r3(a - b) : r3(a - b + 1)} left.`), ok, `${r3(a - b)}`); }],
        [S("المسافات", "Distances"), () => { const a = dec(1, 9, 2), b = dec(1, 9, 2); return C(S(`مشى يوسف ${a} كم صباحًا و ${b} كم مساءً. كم كيلومترًا مشى؟`, `Youssef walked ${a} km in the morning and ${b} km in the evening. How far in all?`), [r3(a + b), r3(Math.abs(a - b)), r3(a + b + 1), r3(a + b + 0.1)].map(String), ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const t = dec(80, 99, 1), a = dec(10, 30, 2), b = dec(10, 30, 2); return C(S(`في خزان ${t} لترًا، استخدمنا ${a} لترًا صباحًا و ${b} لترًا مساءً. كم لترًا بقي؟`, `A tank has ${t} L. We used ${a} L in the morning and ${b} L in the evening. How much is left?`), [r3(t - a - b), r3(t - a), r3(a + b), r3(t + a - b)].map(String), ""); }]
      ]
    };
  });
})();
