/* m1-en-u6b — Review 2: Units 4-6 (mixed practice) */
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
  const PRE = "m1-en-6", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Review 2: Units 4-6 =====
  lesson(4, { title: "Review 2: Units 4-6", intro: "Mixed practice on Units 4, 5 and 6: obligation, the first conditional, plans and jobs, and the language of the environment. 📝",
    sections: [{ icon: "📝", h: "What this review covers", html: "<ul><li><b>Unit 4</b>: must / have to / don't have to / mustn't, the first conditional, so / because / but.</li><li><b>Unit 5</b>: want to be / would like to be / might, question words, jobs with a/an.</li><li><b>Unit 6</b>: can / can't, quantifiers (many, much, a few, a little, a lot of), present perfect with have/has.</li></ul><p>This is consolidation practice, not new material.</p>" },
      { icon: "🔤", h: "Quick reminder", html: "<table><tr><td><b>must / have to</b></td><td>necessary: <i>I have to wear a seat belt.</i></td></tr><tr><td><b>don't have to</b></td><td>not necessary: <i>You don't have to come.</i></td></tr><tr><td><b>mustn't</b></td><td>not allowed: <i>You mustn't drop litter.</i></td></tr><tr><td><b>first conditional</b></td><td><i>If we save water, we will help the planet.</i></td></tr><tr><td><b>present perfect</b></td><td><i>We have planted twenty trees.</i></td></tr></table>" },
      { icon: "🌍", h: "Vocabulary of Units 4-6", html: "<p><b>Choices:</b> decision, consequence, advice, spend, save. <b>Future:</b> career, architect, engineer, pilot, interview, skill. <b>Global citizen:</b> ocean, plastic, pollution, recycle, volunteer, planet.</p><p class=\"pg\">📄 Page 101</p>" }] }, [
    ["\"You ___ wear a seat belt. It's the law.\"", "must", "mustn't|don't have to|needn't", "You {} wear a seat belt."],
    ["\"You ___ drop litter in the street.\" (not allowed)", "mustn't", "must|don't have to|should", "You {} drop litter."],
    ["\"It's Sunday, so you ___ go to school.\" (not necessary)", "don't have to", "mustn't|must|shouldn't", "You {} go to school."],
    ["\"must\" and \"have to\" both express:", "necessity", "permission|possibility|ability", "They express {}."],
    ["First conditional: \"If it rains, we ___ at home.\"", "will stay", "stayed|would stay|stay will", "If it rains, we {} at home."],
    ["In the first conditional, the if-clause uses:", "the present simple", "will + verb|the past simple|the -ing form", "The if-clause uses {}."],
    ["\"If you don't study, you ___ the test.\"", "will fail", "failed|would fail|fails", "If you don't study, you {} the test."],
    ["\"If I ___ time, I will help you.\"", "have", "will have|had|having", "If I {} time, I will help you."],
    ["\"I'd like ___ an architect.\"", "to be", "be|being|been", "I'd like {} an architect."],
    ["\"I might ___ an engineer.\"", "become", "becoming|to become|became", "I might {} an engineer."],
    ["\"might\" expresses:", "possibility", "certainty|obligation|permission", "\"might\" expresses {}."],
    ["We use \"a/an\" before:", "jobs", "countries|sports|colours", "We use a/an before {}."],
    ["\"She is ___ engineer.\"", "an", "a|the only|no article", "She is {} engineer."],
    ["Question word for a reason:", "Why", "Where|When|Who", "{} asks about a reason."],
    ["Question word for a place:", "Where", "Why|What|Who", "{} asks about a place."],
    ["Past question: \"How ___ you become a pilot?\"", "did", "do|are|was", "How {} you become a pilot?"],
    ["\"___ can we save water?\" (way)", "How", "Why|Who|When", "{} can we save water?"],
    ["Countable nouns take:", "many", "much|a little|a great deal of", "Countable nouns take {}."],
    ["Uncountable nouns take:", "much", "many|a few|several", "Uncountable nouns take {}."],
    ["\"There isn't ___ water in the bottle.\"", "much", "many|a few|several", "There isn't {} water in the bottle."],
    ["\"There are ___ bottles on the beach.\"", "many", "much|a little|a great deal", "There are {} bottles on the beach."],
    ["\"We have ___ time, so let's hurry.\" (small amount)", "a little", "a few|many|several", "We have {} time."],
    ["Present perfect is formed with:", "have/has + past participle", "am/is/are + -ing|did + verb|will + verb", "It is formed with {}."],
    ["\"We ___ twenty trees so far.\"", "have planted", "planted|are planting|will plant", "We {} twenty trees so far."],
    ["\"She ___ her homework already.\"", "has finished", "finished|is finishing|finish", "She {} her homework already."],
    ["\"can\" expresses:", "ability and possibility", "obligation|necessity|permission only", "\"can\" expresses {}."],
    ["\"You ___ help the planet by recycling.\" (possibility)", "can", "mustn't|have to|will", "You {} help the planet by recycling."],
    ["A choice you make after thinking is a:", "decision", "consequence|advice|result", "It is a {}."],
    ["The result of a choice is its:", "consequence", "decision|advice|opinion", "It is its {}."],
    ["To use something again instead of throwing it away is to:", "recycle", "pollute|waste|burn", "It is to {}."],
    ["Harmful things in air or water are called:", "pollution", "recycling|volunteering|conservation", "They are called {}."],
    ["A person who works without payment to help is a:", "volunteer", "customer|manager|tourist", "This person is a {}."],
    ["\"If we don't protect the oceans, fish ___ .\"", "will disappear", "disappeared|would disappear|disappears", "If we don't protect the oceans, fish {}."]
  ], [
    ["must / have to", "used to say something is necessary"],
    ["mustn't", "used to say something is not allowed"],
    ["first conditional", "if + present simple, will + verb for real future results"],
    ["present perfect", "have/has + past participle for past actions with a result now"],
    ["quantifier", "a word like much or many that shows how much or how many"],
    ["consequence", "the result of a choice or action"]
  ]);
})();
