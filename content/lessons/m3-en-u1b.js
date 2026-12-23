/* m3-en-u1b — Grammar: Present Perfect active and passive */
(() => {
  // ---------- مولّد أسئلة من معلومات ثنائية اللغة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
  const LV = {
    ar: ["نبدأ معًا", "نفكّر", "نتذكّر", "عالم صغير", "نلاحظ", "نجرّب", "نستنتج", "بطل العلوم", "عبقري", "التحدي الكبير"],
    en: ["Warm up", "Think", "Remember", "Little scientist", "Observe", "Explore", "Conclude", "Science hero", "Genius", "Big challenge"]
  };
  // F: [[q, answer, "w1|w2|w3", "sentence with {}"] (ar), [same] (en)]
  // K: [[term, definition] (ar), [term, definition] (en)]
  function build(F, K, L) {
    const en = L === 1, mc = [], fill = [], tr = [], fa = [];
    F.forEach(p => {
      const [q, a, w, s] = p, ws = w.split("|"), o = [a, ...ws], line = s.replace("{}", a);
      mc.push(C(q, o, line));
      fill.push(C((en ? "Complete: " : "أكمل: ") + s.replace("{}", "....."), o, line));
      tr.push(T(line, true, line));
      fa.push(T(s.replace("{}", ws[0]), false, (en ? "False. Correct: " : "خطأ، والصواب: ") + line));
    });
    const ks = K;
    ks.forEach(([t, d], i) => {
      const od = shuf(ks.filter((_, j) => j !== i)).slice(0, 3);
      mc.push(C(en ? `What does "${t}" mean?` : `ما معنى «${t}»؟`, [d, ...od.map(x => x[1])], `${t}: ${d}`));
      mc.push(C(en ? `Which term means: ${d}?` : `ما المصطلح الذي يعني: ${d}؟`, [t, ...od.map(x => x[0])], `${t}: ${d}`));
      tr.push(T(`${t}: ${d}`, true, ""));
      fa.push(T(`${t}: ${od[0][1]}`, false, `${t}: ${d}`));
    });
    const seen = new Set();
    const pool = [...shuf(mc), ...shuf(fill), ...shuf(tr.concat(fa))].filter(q => !seen.has(q.q) && seen.add(q.q));
    // اختيار متوازن: كل مستوى فيه خليط، والأسهل في البداية
    const lv = [];
    for (let i = 0; i < 10; i++) lv.push({ name: LV[en ? "en" : "ar"][i], questions: [] });
    const take = pool.slice(0, 100);
    take.forEach((q, k) => lv[Math.floor(k / 10)].questions.push(q));
    lv.forEach(l => { l.questions = shuf(l.questions); });
    return lv;
  }
  // lesson(n, {title, intro, sections}, facts [q,a,"w1|w2|w3","sentence {}"], terms [t,d]) → PRE + "-" + n
  function lesson(n, d, F, K) {
    const id = PRE + "-" + n;
    seed = hash(id);
    registerLesson({ id, lang: EN ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
      terms: K.map(k => ({ t: k[0], d: k[1] })), levels: build(F, K, EN ? 1 : 0) });
  }
  const PRE = "m3-en-1", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Grammar: Present Perfect, active and passive (book Unit 1) =====
  lesson(4, { title: "Grammar: Present Perfect, active and passive", intro: "I have finished. The work has been finished. Learn the present perfect in both voices. ✅",
    sections: [{ icon: "🔤", h: "Active: have / has + past participle", html: "<p><b>I / You / We / They have finished.</b> <b>He / She / It has finished.</b></p><p>We use it for a past action that matters <b>now</b>, for experience, and for a period that is not finished: <i>I have lost my keys.</i> (I don't have them now) <i>She has visited Rome twice.</i> <i>We have worked here since 2020.</i></p>" },
      { icon: "🔁", h: "Passive: have / has been + past participle", html: "<p><b>The work has been finished.</b> <b>The letters have been sent.</b></p><p>We use the passive when the <b>doer</b> is unknown, unimportant, or obvious: <i>The road has been repaired.</i> (we don't care who did it)</p><p>Negative: <i>The email hasn't been sent yet.</i> Question: <i>Has the report been written?</i></p>" },
      { icon: "⏱️", h: "Words that go with it", html: "<ul><li><b>for</b> + a length of time: for three years.</li><li><b>since</b> + a starting point: since 2020, since Monday.</li><li><b>already</b> (positive), <b>yet</b> (negative and questions), <b>just</b>, <b>ever</b>, <b>never</b>.</li></ul>" },
      { icon: "⚖️", h: "Present perfect passive vs past simple passive", html: "<table><tr><td><b>has been repaired</b></td><td>the result matters now: <i>The bridge has been repaired, so we can cross it.</i></td></tr><tr><td><b>was repaired</b></td><td>a finished past event: <i>The bridge was repaired in 1990.</i></td></tr></table>" },
      { icon: "⚠️", h: "Common mistakes", html: "<ul><li><i>has been wrote</i> ✗ → <i>has been written</i> ✓ (past participle, not past simple).</li><li><i>is been sent</i> ✗ → <i>has been sent</i> ✓.</li><li><i>I have finished it yesterday</i> ✗ → <i>I finished it yesterday</i> ✓ (a finished time word needs the past simple).</li></ul><p class=\"pg\">📄 Page 17</p>" }] }, [
    ["Present perfect active is formed with:", "have/has + past participle", "was/were + -ing|have/has been + -ing|do + verb", "It is formed with {}."],
    ["Present perfect passive is formed with:", "have/has been + past participle", "have/has + past participle|was/were + past participle|is being + past participle", "It is formed with {}."],
    ["\"The letters ___ sent.\" (passive)", "have been", "has been|are been|have", "The letters {} sent."],
    ["\"The report ___ written.\" (passive, singular)", "has been", "have been|is been|has", "The report {} written."],
    ["\"She ___ finished her project.\" (active)", "has", "have|is|was", "She {} finished her project."],
    ["\"They ___ visited the museum.\" (active)", "have", "has|are|were", "They {} visited the museum."],
    ["Past participle of \"write\":", "written", "wrote|writed|writing", "write → {}."],
    ["Past participle of \"send\":", "sent", "sended|send|sending", "send → {}."],
    ["Past participle of \"do\":", "done", "did|doed|doing", "do → {}."],
    ["Past participle of \"build\":", "built", "builded|building|builds", "build → {}."],
    ["\"The app ___ downloaded a million times.\" (passive)", "has been", "have been|was being|is", "The app {} downloaded a million times."],
    ["\"The windows ___ cleaned already.\" (plural, passive)", "have been", "has been|are been|were", "The windows {} cleaned already."],
    ["Negative passive: \"The email ___ sent yet.\"", "hasn't been", "haven't been|isn't been|hasn't", "The email {} sent yet."],
    ["Question passive: \"___ the work been finished?\"", "Has", "Have|Is|Was", "{} the work been finished?"],
    ["We use the passive when the doer is:", "unknown or unimportant", "always named|the subject|a pronoun", "We use it when the doer is {}."],
    ["\"for\" is used with:", "a length of time", "a starting point|a date|a clock time", "\"for\" is used with {}."],
    ["\"since\" is used with:", "a starting point", "a length of time|a number of days|a duration", "\"since\" is used with {}."],
    ["\"I have lived here ___ 2019.\"", "since", "for|from|ago", "I have lived here {} 2019."],
    ["\"She has worked here ___ five years.\"", "for", "since|ago|from", "She has worked here {} five years."],
    ["\"I have ___ finished, so I can help you.\"", "already", "yet|ago|last week", "I have {} finished."],
    ["\"Have you done your homework ___?\"", "yet", "already|just now|ago", "Have you done your homework {}?"],
    ["\"He has ___ been to Japan.\" (never)", "never", "ever|already|yet", "He has {} been to Japan."],
    ["\"The bridge has been repaired, so we can cross it\" shows:", "a result that matters now", "a finished past date|a habit|a future plan", "It shows {}."],
    ["\"The bridge was repaired in 1990\" is:", "past simple passive", "present perfect passive|present simple passive|active", "The sentence is {}."],
    ["\"I have finished it yesterday\" is:", "wrong", "correct|formal|American English", "The sentence is {}."],
    ["\"has been wrote\" is:", "wrong", "correct|formal|rare", "It is {}."],
    ["\"is been sent\" is:", "wrong", "correct|informal|old-fashioned", "It is {}."],
    ["\"The results ___ published.\" (passive, result now)", "have been", "has been|are been|were been", "The results {} published."],
    ["\"Someone has stolen my bag\" in the passive:", "My bag has been stolen", "My bag has stolen|My bag is stolen|My bag was been stolen", "The passive is {}."],
    ["\"They have built a new school\" in the passive:", "A new school has been built", "A new school has built|A new school is built|A new school have been built", "The passive is {}."],
    ["In \"The homework has been done\", the doer is:", "not mentioned", "the homework|the teacher|always named", "The doer is {}."],
    ["Present perfect connects the past with:", "the present", "the future|only the past|only habits", "It connects the past with {}."],
    ["\"I ___ my keys, so I can't open the door.\" (active)", "have lost", "lost|am losing|had lost", "I {} my keys, so I can't open the door."]
  ], [
    ["present perfect active", "have/has + past participle"],
    ["present perfect passive", "have/has been + past participle"],
    ["past participle", "the third form of a verb, used after have or be"],
    ["for / since", "for + length of time, since + starting point"],
    ["doer", "the person or thing that performs the action"]
  ]);
})();
