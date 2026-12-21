/* p1 math + math_en - unit 8 (built by tools/asm1.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p1-math-8-${n}`, false, fn(false)); make(`p1-me-8-${n}`, true, fn(true)); };

  const clock = (h, half) => { const ha = ((h % 12) + (half ? .5 : 0)) * 30 * Math.PI / 180, ma = (half ? 180 : 0) * Math.PI / 180; const hx = 50 + 22 * Math.sin(ha), hy = 50 - 22 * Math.cos(ha), mx = 50 + 34 * Math.sin(ma), my = 50 - 34 * Math.cos(ma); const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${50 + 40 * Math.sin(a)}" y="${54 + 40 * -Math.cos(a)}" font-size="10" text-anchor="middle">${i + 1}</text>`; }).join(""); return `<svg viewBox="0 0 100 100" width="130" height="130" style="display:block;margin:4px auto"><circle cx="50" cy="50" r="47" fill="#fff8ec" stroke="#6c3ce9" stroke-width="3"/>${nums}<line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${mx}" y2="${my}" stroke="#1e88e5" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3"/></svg>`; };
  const near = (n, lo, hi) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter(x => x >= lo && x <= hi && x !== n);

  // ===== 1) الساعة ونصف الساعة =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const t = (h, half) => en ? (half ? `half past ${h}` : `${h} o'clock`) : (half ? `الساعة ${h} والنصف` : `الساعة ${h}`);
    return {
      title: S("الساعة ونصف الساعة", "O'clock and half past"),
      intro: S("للساعة عقربان: الصغير يدل على الساعات، والكبير يدل على الدقائق. ⏰", "A clock has two hands: the short hand shows the hour and the long hand shows the minutes. ⏰"),
      sections: [{ icon: "⏰", h: S("قراءة الساعة", "Reading the clock"), html: `<div style="display:flex;gap:1em;justify-content:center;flex-wrap:wrap"><div>${clock(3, false)}<p style="text-align:center">${t(3, false)}</p></div><div>${clock(3, true)}<p style="text-align:center">${t(3, true)}</p></div></div>` + S("<p>عندما يشير العقرب الكبير (الأزرق) إلى 12 تكون الساعة بالضبط، وعندما يشير إلى 6 تكون «والنصف».</p>", "<p>When the long (blue) hand points to 12 it is o'clock; when it points to 6 it is half past.</p>") }],
      terms: [{ t: S("عقرب الساعات", "hour hand"), d: S("العقرب الصغير", "the short hand") }, { t: S("عقرب الدقائق", "minute hand"), d: S("العقرب الكبير", "the long hand") }],
      levels: [
        [S("كم الساعة؟", "What time is it?"), () => { const h = ri(1, 12); return C(clock(h, false) + S("كم الساعة؟", "What time is it?"), [t(h, false), t(h % 12 + 1, false), t(h, true), t((h + 10) % 12 + 1, false)], ""); }],
        [S("والنصف", "Half past"), () => { const h = ri(1, 12); return C(clock(h, true) + S("كم الساعة؟", "What time is it?"), [t(h, true), t(h, false), t(h % 12 + 1, true), t(h % 12 + 1, false)], ""); }],
        [S("العقرب الكبير", "The long hand"), () => { const h = ri(1, 12), half = rnd() < 0.5; return M(S(`في ${t(h, half)}، يشير العقرب الكبير إلى العدد:`, `At ${t(h, half)} the long hand points to:`), half ? 6 : 12, half ? [12, 3, 9] : [6, 3, 9], ""); }],
        [S("العقرب الصغير", "The short hand"), () => { const h = ri(1, 12); return M(S(`في ${t(h, false)} يشير العقرب الصغير إلى:`, `At ${t(h, false)} the short hand points to:`), h, [h % 12 + 1, (h + 10) % 12 + 1, 12 === h ? 6 : 12], ""); }],
        [S("بعد ساعة", "One hour later"), () => { const h = ri(1, 11); return C(S(`الساعة الآن ${h}. بعد ساعة تكون:`, `It is ${h} o'clock. One hour later it is:`), [t(h + 1, false), t(h, true), t(h - 1 || 12, false), t(h + 2, false)], ""); }],
        [S("بعد نصف ساعة", "Half an hour later"), () => { const h = ri(1, 12); return C(S(`الساعة الآن ${h}. بعد نصف ساعة تكون:`, `It is ${h} o'clock. Half an hour later it is:`), [t(h, true), t(h % 12 + 1, false), t(h % 12 + 1, true), t(h - 1 || 12, true)], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const h = ri(1, 12), half = rnd() < 0.5, ok = rnd() < 0.5; return T(clock(h, half) + S(`الساعة الآن ${ok ? t(h, half) : t(h, !half)}`, `The time is ${ok ? t(h, half) : t(h, !half)}.`), ok, t(h, half)); }],
        [S("الروتين اليومي", "Daily routine"), () => { const R = en ? [["I wake up", 7, false], ["School starts", 8, false], ["We have lunch", 2, false], ["I do my homework", 4, true], ["I go to bed", 9, false], ["We eat dinner", 7, true], ["The bus comes", 7, true], ["I play football", 5, false], ["Mum comes home", 3, true], ["I read a story", 8, true]] : [["أستيقظ", 7, false], ["تبدأ المدرسة", 8, false], ["نتناول الغداء", 2, false], ["أذاكر دروسي", 4, true], ["أنام", 9, false], ["نتناول العشاء", 7, true], ["تأتي الحافلة", 7, true], ["ألعب الكرة", 5, false], ["تعود أمي", 3, true], ["أقرأ قصة", 8, true]]; const r = pick(R); return C(clock(r[1], r[2]) + S(`${r[0]} في:`, `${r[0]} at:`), [t(r[1], r[2]), t(r[1], !r[2]), t(r[1] % 12 + 1, r[2]), t((r[1] + 4) % 12 + 1, r[2])], ""); }],
        [S("قبل ساعة", "One hour earlier"), () => { const h = ri(2, 12), half = rnd() < 0.5; return C(S(`الساعة الآن ${t(h, half)}. قبل ساعة كانت:`, `It is ${t(h, half)}. One hour earlier it was:`), [t(h - 1, half), t(h + 1 > 12 ? 1 : h + 1, half), t(h, !half), t(h - 1, !half)], ""); }],
        [S("التحدي الكبير", "Big challenge"), () => { const h = ri(1, 9), d = ri(2, 3); return C(S(`بدأ الفيلم الساعة ${h} واستمر ${d} ساعات. متى انتهى؟`, `A film started at ${h} o'clock and lasted ${d} hours. When did it end?`), [t(h + d, false), t(h + d - 1, false), t(h + d, true), t(h + d + 1, false)], `${h} + ${d}`); }]
      ]
    };
  });
})();
