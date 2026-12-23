/* m3-en-u3b — Review 1: Units 1-3 */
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
  const PRE = "m3-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Review 1: Units 1-3 =====
  lesson(4, { title: "Review 1: Units 1-3", intro: "Mixed practice on Units 1, 2 and 3: tenses, used to, advice, the passive, the present perfect passive and the third conditional. 📝",
    sections: [{ icon: "📝", h: "What this review covers", html: "<ul><li><b>Unit 1</b>: present simple vs present continuous, used to, the present perfect (active and passive), vocabulary of identity and self-confidence.</li><li><b>Unit 2</b>: should / ought to / had better, present perfect with for and since, the third conditional, vocabulary of family, friends and polite talk.</li><li><b>Unit 3</b>: the passive in the present, past and future, vocabulary of artificial intelligence.</li></ul><p>This is consolidation practice, not new material.</p>" },
      { icon: "🔤", h: "Quick reminder", html: "<table><tr><td><b>used to</b></td><td><i>I used to play tennis.</i> (I don't now)</td></tr><tr><td><b>had better</b></td><td><i>You had better see a doctor.</i> (strong advice)</td></tr><tr><td><b>present perfect passive</b></td><td><i>The app has been updated.</i></td></tr><tr><td><b>third conditional</b></td><td><i>If I had known, I would have called.</i></td></tr></table>" },
      { icon: "🌍", h: "Vocabulary of Units 1-3", html: "<p><b>Identity:</b> confident, shy, proud, identity, personality, achieve. <b>Communication:</b> polite, rude, honest, argument, advice, respect. <b>AI:</b> robot, algorithm, data, device, programme, automatic.</p><p class=\"pg\">📄 Page 55</p>" }] }, [
    ["\"She ___ tennis when she was young.\" (past habit)", "used to play", "uses to play|is used to play|use to played", "She {} tennis when she was young."],
    ["\"used to\" describes:", "a past habit that has stopped", "a present habit|a future plan|a rule", "\"used to\" describes {}."],
    ["\"He ___ wear glasses, but now he does.\"", "didn't use to", "doesn't use to|didn't used to|not used to", "He {} wear glasses, but now he does."],
    ["\"You ___ see a doctor, you look ill.\" (strong advice)", "had better", "would better|have better|better", "You {} see a doctor."],
    ["\"You ___ be rude to your friends.\" (advice)", "shouldn't", "should|had better not to|ought not", "You {} be rude to your friends."],
    ["\"ought to\" is followed by:", "the bare verb", "to + verb|the -ing form|the past form", "\"ought to\" is followed by {}."],
    ["Present perfect passive form:", "have/has been + past participle", "have/has + past participle|was/were + past participle|is + past participle", "It is {}."],
    ["\"The software ___ updated.\" (passive)", "has been", "have been|is been|was been", "The software {} updated."],
    ["\"The results ___ published.\" (plural, passive)", "have been", "has been|is been|were been", "The results {} published."],
    ["Present simple passive: \"Data ___ by the program.\"", "is collected", "collects|is collecting|collected", "Data {} by the program."],
    ["Past simple passive: \"The robot ___ in Japan.\"", "was designed", "designed|is designing|designs", "The robot {} in Japan."],
    ["Future passive: \"New jobs ___ created soon.\"", "will be", "will|are|were", "New jobs {} created soon."],
    ["Third conditional: \"If I ___ harder, I would have won.\"", "had trained", "trained|have trained|would train", "If I {} harder, I would have won."],
    ["\"If she had called, I ___ .\"", "would have answered", "would answer|answered|will answer", "If she had called, I {}."],
    ["\"I ___ here since 2021.\" (present perfect)", "have worked", "work|worked|am working", "I {} here since 2021."],
    ["\"She ___ finished her homework yet.\"", "hasn't", "haven't|isn't|doesn't", "She {} finished her homework yet."],
    ["\"They ___ friends for ten years.\"", "have been", "are|were|have being", "They {} friends for ten years."],
    ["\"___ you ever been to Aswan?\"", "Have", "Has|Are|Do", "{} you ever been to Aswan?"],
    ["\"He ___ TV when I arrived.\" (past continuous)", "was watching", "watched|watches|is watching", "He {} TV when I arrived."],
    ["\"I ___ my phone, so I can't call you.\" (present perfect)", "have lost", "lost|lose|am losing", "I {} my phone, so I can't call you."],
    ["A person who believes in their own ability is:", "confident", "shy|jealous|lazy", "That person is {}."],
    ["A person who finds it hard to talk to new people is:", "shy", "confident|proud|rude", "That person is {}."],
    ["Speaking in a respectful way is being:", "polite", "rude|noisy|careless", "It is being {}."],
    ["A machine that can do tasks without a person is a:", "robot", "radio|ruler|rocket", "It is a {}."],
    ["Information used by a computer is called:", "data", "paper|paint|poetry", "It is called {}."],
    ["A set of steps a computer follows is an:", "algorithm", "argument|album|agreement", "It is an {}."],
    ["\"AI\" stands for:", "artificial intelligence", "automatic internet|advanced information|active input", "AI means {}."],
    ["\"She ___ be shy, but now she speaks in public.\" (past habit)", "used to", "uses to|is used to|would used to", "She {} be shy."],
    ["\"If they had left earlier, they ___ the traffic.\"", "would have avoided", "would avoid|avoided|will avoid", "If they had left earlier, they {} the traffic."],
    ["\"The homework ___ checked by the teacher.\" (passive, result now)", "has been", "have been|is been|has", "The homework {} checked by the teacher."]
  ], [
    ["used to", "a form for a past habit that has stopped"],
    ["had better", "a strong form of advice"],
    ["present perfect passive", "have/has been + past participle"],
    ["third conditional", "if + past perfect, would have + past participle"],
    ["algorithm", "a set of steps a computer follows"],
    ["confident", "believing in your own ability"]
  ]);
})();
