/* p2 math + math_en - chapter 4 (built by tools/asm2.ps1 from the shared math header) */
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
  const both = (n, fn) => { make(`p2-math-4-${n}`, false, fn(false)); make(`p2-me-4-${n}`, true, fn(true)); };

  const clock = (h, m) => { const a = (Math.PI / 180), mh = m * 6, hh = (h % 12) * 30 + m * 0.5; const hx = 50 + 24 * Math.sin(hh * a), hy = 50 - 24 * Math.cos(hh * a), mx = 50 + 36 * Math.sin(mh * a), my = 50 - 36 * Math.cos(mh * a);
    return `<svg width="110" height="110" viewBox="0 0 100 100" style="display:block;margin:6px auto"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#6c3ce9" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => { const t = (i + 1) * 30 * a; return `<text x="${50 + 37 * Math.sin(t)}" y="${54 + 37 * -Math.cos(t)}" font-size="10" text-anchor="middle">${i + 1}</text>`; }).join("")}<line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="#333" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="50" x2="${mx}" y2="${my}" stroke="#e53935" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#333"/></svg>`; };
  const tm = (h, m) => `${h}:${String(m).padStart(2, "0")}`;
  const rt = (quarters) => { const h = ri(1, 12), m = quarters ? pick([0, 15, 30, 45]) : pick([0, 30]); return [h, m]; };

  // ===== 1) قراءة الساعة =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    const words = (h, m) => m === 0 ? S(`الساعة ${h} تمامًا`, `${h} o'clock`) : m === 30 ? S(`الساعة ${h} ونصف`, `half past ${h}`) : m === 15 ? S(`الساعة ${h} وربع`, `quarter past ${h}`) : S(`الساعة ${h % 12 + 1} إلا ربعًا`, `quarter to ${h % 12 + 1}`);
    const alt = (h, m) => [[h, m], [h % 12 + 1, m], [h, (m + 30) % 60], [(h + 10) % 12 + 1, (m + 15) % 60]];
    return {
      title: S("قراءة الساعة", "Telling time"),
      intro: S("للساعة عقربان: القصير يشير إلى الساعات، والطويل يشير إلى الدقائق. هيا نقرأ الوقت! ⏰", "A clock has two hands: the short hand shows the hour and the long hand shows the minutes. Let's tell the time! ⏰"),
      sections: [{ icon: "⏰", h: S("العقربان", "The two hands"), html: S("<ul><li>العقرب <b>القصير</b> (الأسود): الساعات.</li><li>العقرب <b>الطويل</b> (الأحمر): الدقائق.</li><li>إذا أشار الطويل إلى 12 فالوقت «تمامًا»، وإلى 6 فالوقت «ونصف»، وإلى 3 «وربع»، وإلى 9 «إلا ربعًا».</li></ul>", "<ul><li>The <b>short</b> (black) hand: hours.</li><li>The <b>long</b> (red) hand: minutes.</li><li>Long hand on 12 → o'clock; on 6 → half past; on 3 → quarter past; on 9 → quarter to.</li></ul>") + clock(3, 30) + S("<p style='text-align:center'>الساعة 3:30 (ثلاثة ونصف)</p>", "<p style='text-align:center'>3:30 (half past three)</p>") },
        { icon: "🕐", h: S("حقائق", "Facts"), html: S("<p>الساعة = 60 دقيقة، ونصف الساعة = 30 دقيقة، وربع الساعة = 15 دقيقة، واليوم = 24 ساعة.</p>", "<p>1 hour = 60 minutes, half an hour = 30 minutes, a quarter of an hour = 15 minutes, 1 day = 24 hours.</p>") }],
      terms: [{ t: S("العقرب القصير", "short hand"), d: S("يشير إلى الساعات", "shows the hours") }, { t: S("العقرب الطويل", "long hand"), d: S("يشير إلى الدقائق", "shows the minutes") }],
      levels: [
        [S("الساعة تمامًا", "O'clock"), () => { const h = ri(1, 12); return C(S(`كم الساعة؟ ${clock(h, 0)}`, `What time is it? ${clock(h, 0)}`), alt(h, 0).map(([a, b]) => tm(a, b)), words(h, 0)); }],
        [S("الساعة ونصف", "Half past"), () => { const h = ri(1, 12); return C(S(`كم الساعة؟ ${clock(h, 30)}`, `What time is it? ${clock(h, 30)}`), alt(h, 30).map(([a, b]) => tm(a, b)), words(h, 30)); }],
        [S("ربع ساعة", "Quarter hours"), () => { const [h, m] = [ri(1, 12), pick([15, 45])]; return C(S(`كم الساعة؟ ${clock(h, m)}`, `What time is it? ${clock(h, m)}`), alt(h, m).map(([a, b]) => tm(a, b)), words(h, m)); }],
        [S("بالكلمات", "In words"), () => { const [h, m] = rt(true); return C(S(`اقرأ الوقت: ${clock(h, m)}`, `Read the time: ${clock(h, m)}`), alt(h, m).map(([a, b]) => words(a, b)).filter((x, i, A) => A.indexOf(x) === i).concat([S("الساعة 12 تمامًا", "12 o'clock")]).slice(0, 4), ""); }],
        [S("أين الساعة؟", "Find the clock"), () => { const [h, m] = rt(true); const al = alt(h, m); return C(S(`أيّ ساعة تشير إلى ${tm(h, m)}؟`, `Which clock shows ${tm(h, m)}?`), al.map(([a, b]) => clock(a, b)), ""); }],
        [S("العقرب القصير", "The short hand"), () => { const h = ri(1, 12); return M(S(`الساعة ${tm(h, 0)}: إلى أي رقم يشير العقرب القصير؟`, `At ${tm(h, 0)}, which number does the short hand point to?`), h, [h % 12 + 1, 12, (h + 5) % 12 + 1], ""); }],
        [S("العقرب الطويل", "The long hand"), () => { const m = pick([0, 15, 30, 45]), h = ri(1, 12); const n = { 0: 12, 15: 3, 30: 6, 45: 9 }[m]; return M(S(`الساعة ${tm(h, m)}: إلى أي رقم يشير العقرب الطويل؟`, `At ${tm(h, m)}, which number does the long hand point to?`), n, [12, 3, 6, 9].filter(x => x !== n), ""); }],
        [S("حقائق الوقت", "Time facts"), () => { if (rnd() < 0.6) { const h = ri(2, 9); return rnd() < 0.5 ? M(S(`كم دقيقة في ${h} ساعات؟`, `How many minutes are in ${h} hours?`), h * 60, [h * 100, h * 30, h + 60], `${h} × 60`) : M(S(`كم نصف ساعة في ${h} ساعات؟`, `How many half hours are in ${h} hours?`), h * 2, [h, h * 4, h + 2], `${h} × 2`); } const k = ri(0, 4); const q = [[S("كم دقيقة في الساعة؟", "How many minutes are in an hour?"), 60, [30, 100, 24]], [S("كم دقيقة في نصف الساعة؟", "How many minutes are in half an hour?"), 30, [60, 15, 50]], [S("كم دقيقة في ربع الساعة؟", "How many minutes are in a quarter of an hour?"), 15, [30, 25, 45]], [S("كم ساعة في اليوم؟", "How many hours are in a day?"), 24, [12, 60, 7]], [S("كم يومًا في الأسبوع؟", "How many days are in a week?"), 7, [5, 10, 12]]][k]; return M(q[0], q[1], q[2], ""); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const [h, m] = rt(true), ok = rnd() < 0.5; const [a, b] = ok ? [h, m] : alt(h, m)[ri(1, 3)]; return T(S(`الساعة تشير إلى ${tm(a, b)} ${clock(h, m)}`, `The clock shows ${tm(a, b)} ${clock(h, m)}`), ok || (a === h && b === m), `${tm(h, m)}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const h = ri(1, 11), m = pick([0, 30]); const h2 = h + 1; return C(S(`الساعة الآن ${tm(h, m)}. كم تكون بعد ساعة واحدة؟`, `It is ${tm(h, m)}. What time will it be in one hour?`), [tm(h2, m), tm(h, m), tm(h2 + 1 > 12 ? 1 : h2 + 1, m), tm(h, (m + 30) % 60)], ""); }]
      ]
    };
  });

  // ===== 2) المدة الزمنية =====
  both(2, en => {
    const S = (a, e) => en ? e : a;
    const AA = ["أحمد", "سارة", "عمر", "ليلى"], EE = ["Ahmed", "Sara", "Omar", "Laila"];
    return {
      title: S("المدة الزمنية", "How long does it take?"),
      intro: S("كم ساعة قضيت في المدرسة؟ كم دقيقة استغرق الطريق؟ هذه هي المدة الزمنية! ⏳", "How many hours were you at school? How many minutes was the trip? That is elapsed time! ⏳"),
      sections: [{ icon: "⏳", h: S("حساب المدة", "Finding the time taken"), html: S("<p>بدأ الدرس الساعة 8:00 وانتهى الساعة 10:00 ← المدة ساعتان.<br>من 4:00 إلى 4:30 ← نصف ساعة (30 دقيقة).</p>", "<p>A lesson starts at 8:00 and ends at 10:00 → 2 hours.<br>From 4:00 to 4:30 → half an hour (30 minutes).</p>") }],
      terms: [{ t: S("المدة الزمنية", "elapsed time"), d: S("الوقت بين البداية والنهاية", "the time from start to end") }],
      levels: [
        [S("بالساعات", "Whole hours"), () => { const a = ri(1, 9), d = ri(1, 3); return M(S(`من الساعة ${tm(a, 0)} إلى الساعة ${tm(a + d, 0)}. كم ساعة؟`, `From ${tm(a, 0)} to ${tm(a + d, 0)}. How many hours?`), d, [d + 1, d + 2, a], `${a + d} − ${a}`); }],
        [S("بعد ساعات", "Hours later"), () => { const a = ri(1, 8), d = ri(1, 3); return C(S(`الساعة الآن ${tm(a, 0)}. كم تكون بعد ${d} ساعات؟`, `It is ${tm(a, 0)}. What time will it be in ${d} hours?`), [tm(a + d, 0), tm(a + d + 1, 0), tm(a, 0), tm(a + d, 30)], ""); }],
        [S("قبل ساعات", "Hours earlier"), () => { const a = ri(4, 12), d = ri(1, 3); return C(S(`الساعة الآن ${tm(a, 0)}. كم كانت قبل ${d} ساعات؟`, `It is ${tm(a, 0)}. What time was it ${d} hours ago?`), [tm(a - d, 0), tm(a - d + 1, 0), tm(a, 0), tm(a - d, 30)], ""); }],
        [S("نصف ساعة", "Half an hour"), () => { const a = ri(1, 11); return C(S(`بدأ الرسم الساعة ${tm(a, 0)} واستمر نصف ساعة. متى انتهى؟`, `Drawing started at ${tm(a, 0)} and lasted half an hour. When did it end?`), [tm(a, 30), tm(a + 1, 0), tm(a + 1, 30), tm(a, 15)], ""); }],
        [S("بالدقائق", "In minutes"), () => { const a = ri(1, 12), d = pick([5, 10, 15, 20, 25, 30, 40, 45, 50]); return M(S(`من ${tm(a, 0)} إلى ${tm(a, d)}. كم دقيقة؟`, `From ${tm(a, 0)} to ${tm(a, d)}. How many minutes?`), d, [60, d + 15 <= 60 ? d + 15 : 5, d === 15 ? 30 : 15].filter(x => x !== d), ""); }],
        [S("ساعات ودقائق", "Hours and minutes"), () => { const h = ri(1, 10); return M(S(`كم دقيقة في ${h} ساعات؟`, `How many minutes are in ${h} hours?`), h * 60, [h * 100, h * 30, h + 60], `${h} × 60`); }],
        [S("مسائل", "Word problems"), () => { const k = ri(0, 3), a = ri(7, 9), d = ri(2, 5); return M(S(`ذهب ${AA[k]} إلى المدرسة الساعة ${tm(a, 0)} وعاد الساعة ${tm(a + d, 0)}. كم ساعة قضى في المدرسة؟`, `${EE[k]} went to school at ${tm(a, 0)} and came back at ${tm(a + d, 0)}. How many hours at school?`), d, [d + 1, a, d - 1 > 0 ? d - 1 : d + 2], ""); }],
        [S("أيام وأسابيع", "Days and weeks"), () => { const w = ri(1, 9); return rnd() < 0.5 ? M(S(`كم يومًا في ${w} أسابيع؟`, `How many days are in ${w} weeks?`), w * 7, [w * 5, w * 10, w + 7], `${w} × 7`) : M(S(`كم ساعة في ${w} أيام؟`, `How many hours are in ${w} days?`), w * 24, [w * 12, w * 60, w + 24], `${w} × 24`); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(1, 9), d = ri(1, 3), ok = rnd() < 0.5; return T(S(`من ${tm(a, 0)} إلى ${tm(a + d, 0)} مدته ${ok ? d : d + 1} ساعات.`, `From ${tm(a, 0)} to ${tm(a + d, 0)} is ${ok ? d : d + 1} hours.`), ok, `${d}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(1, 10), d1 = ri(1, 2); if (rnd() < 0.4) return C(S(`بدأ فيلم الساعة ${tm(a, 30)} واستمر ساعتين. متى انتهى؟`, `A film started at ${tm(a, 30)} and lasted two hours. When did it end?`), [tm(a + 2 > 12 ? a - 10 : a + 2, 30), tm(a + 1, 30), tm(a + 2 > 12 ? a - 10 : a + 2, 0), tm(a, 30)], ""); return C(S(`بدأت مباراة الساعة ${tm(a, 0)} واستمرت ساعة ونصفًا. متى انتهت؟`, `A match started at ${tm(a, 0)} and lasted an hour and a half. When did it end?`), [tm(a + 1, 30), tm(a + 1, 0), tm(a + 2, 30), tm(a, 30)], ""); }]
      ]
    };
  });
})();
