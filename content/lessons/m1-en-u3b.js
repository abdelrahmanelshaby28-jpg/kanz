/* m1-en-u3b — Review 1: Units 1-3 (mixed practice) */
(() => {
  // ---------- مولّد أسئلة من معلومات ثنائية اللغة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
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
  const PRE = "m1-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Review 1: Units 1-3 =====
  lesson(4, { title: "Review 1: Units 1-3", intro: "Mixed practice on everything from Units 1, 2 and 3: routines, comparatives, the present continuous and the past simple. 📝",
    sections: [{ icon: "📝", h: "What this review covers", html: "<ul><li><b>Unit 1</b>: present simple for routines, adverbs of frequency, comparatives.</li><li><b>Unit 2</b>: can / can't, the present continuous, learning vocabulary.</li><li><b>Unit 3</b>: past simple, adjectives of character, so / because / but.</li></ul><p>This is consolidation practice, not new material.</p>" },
      { icon: "🔤", h: "Quick reminder: the four tenses of Units 1-3", html: "<table><tr><td><b>Present simple</b></td><td>habits: <i>He checks his email every morning.</i></td></tr><tr><td><b>Present continuous</b></td><td>now: <i>He is checking his email now.</i></td></tr><tr><td><b>Past simple</b></td><td>finished past: <i>He checked his email yesterday.</i></td></tr><tr><td><b>Comparatives</b></td><td><i>A tablet is lighter than a laptop.</i></td></tr></table>" },
      { icon: "🔗", h: "Linking words", html: "<p><b>because</b> + reason, <b>so</b> + result, <b>but</b> + contrast: <i>He was tired, <b>so</b> he went to bed early.</i> <i>She passed <b>because</b> she revised every day.</i> <i>It was hard, <b>but</b> he didn't stop.</i></p><p class=\"pg\">📄 Page 55</p>" }] }, [
    ["\"She ___ to school every day.\" (routine)", "goes", "is going|went|going", "She {} to school every day."],
    ["\"He ___ his email at the moment.\" (now)", "is checking", "checks|checked|check", "He {} his email at the moment."],
    ["\"They ___ a film yesterday.\" (past)", "watched", "watch|are watching|watches", "They {} a film yesterday."],
    ["\"I ___ my homework now.\" (now)", "am doing", "do|did|does", "I {} my homework now."],
    ["Adverbs of frequency come:", "before the main verb", "after the object|at the end only|before the subject", "Adverbs of frequency come {}."],
    ["\"He ___ late for school.\" (frequency: never)", "is never", "never is|never be|be never", "He {} late for school."],
    ["Comparative of \"light\":", "lighter", "lightest|more light|light more", "light → {}."],
    ["Comparative of \"good\":", "better", "gooder|more good|best", "good → {}."],
    ["Comparative of \"expensive\":", "more expensive", "expensiver|most expensive|expensive more", "expensive → {}."],
    ["Comparative of \"big\":", "bigger", "biger|more big|biggest", "big → {}."],
    ["We use \"than\" after:", "a comparative", "a superlative|the present simple|a noun", "\"than\" comes after {}."],
    ["Past simple of \"win\":", "won", "winned|wining|wins", "win → {}."],
    ["Past simple of \"study\":", "studied", "studyed|studed|studies", "study → {}."],
    ["Past simple of \"be\" (they):", "were", "was|been|are", "They {} at school yesterday."],
    ["Past simple of \"forget\":", "forgot", "forgetted|forgotten|forgets", "forget → {}."],
    ["Negative past of \"go\":", "didn't go", "don't go|didn't went|not went", "The negative is {}."],
    ["Past question: \"___ you see him yesterday?\"", "Did", "Do|Are|Was", "{} you see him yesterday?"],
    ["\"He worked hard ___ he had a dream.\"", "because", "so|but|or", "He worked hard {} he had a dream."],
    ["\"It was difficult, ___ he didn't give up.\"", "but", "because|so|and so", "It was difficult, {} he didn't give up."],
    ["\"She was tired, ___ she went to bed.\"", "so", "because|but|or", "She was tired, {} she went to bed."],
    ["An adjective meaning \"not afraid of danger\":", "brave", "lazy|shy|careless", "{} means not afraid of danger."],
    ["An adjective meaning \"gives a lot to others\":", "generous", "mean|selfish|rude", "{} means giving a lot."],
    ["An adjective meaning \"tells the truth\":", "honest", "dishonest|secretive|rude", "{} means telling the truth."],
    ["After \"can\" we use:", "the bare verb", "the -ing form|to + verb|the past form", "After can we use {}."],
    ["\"She can ___ three languages.\"", "speak", "speaking|to speak|spoke", "She can {} three languages."],
    ["Negative of \"They can help\":", "They can't help", "They don't can help|They can not helping|They not can help", "The negative is {}."],
    ["A learner who remembers pictures and charts is a:", "visual learner", "auditory learner|kinaesthetic learner|slow learner", "This learner is a {}."],
    ["A learner who learns by doing is a:", "kinaesthetic learner", "visual learner|auditory learner|lazy learner", "This learner is a {}."],
    ["A machine you can carry to read e-books is a:", "tablet", "printer|router|scanner", "An e-book reader is a {}."],
    ["A person you admire and want to be like is a:", "role model", "stranger|neighbour|classmate", "This person is a {}."],
    ["\"I ___ to school by bus every morning.\" (routine)", "go", "am going|went|gone", "I {} to school by bus every morning."],
    ["\"Look! The teacher ___ at us.\" (now)", "is looking", "looks|looked|look", "Look! The teacher {} at us."],
    ["\"We ___ our project last week.\" (past)", "finished", "finish|are finishing|finishes", "We {} our project last week."]
  ], [
    ["present simple", "the verb form for habits and routines"],
    ["present continuous", "am/is/are + verb-ing for actions happening now"],
    ["past simple", "the verb form for finished actions in the past"],
    ["comparative", "the form of an adjective used to compare two things"],
    ["role model", "a person you admire and want to be like"],
    ["adverb of frequency", "a word like always or never that says how often"]
  ]);
})();
