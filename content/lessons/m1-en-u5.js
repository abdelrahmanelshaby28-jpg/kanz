/* m1-en-u5 (built by tools/monoasm.ps1) */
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
  const PRE = "m1-en-5", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Discover your future =====
  lesson(1, { title: "Discover your future", intro: "What do you want to be in the future? Your interests and skills can guide you! 🚀",
    sections: [story("Text (written by Kanz): Career day", [
      "Last Thursday our school had a career day. People with different jobs came to talk to us.",
      "A pilot explained that he flies planes to many countries, and he needs to be calm and good at maths. An architect showed us designs of buildings; she said architects must be creative and careful.",
      "A vet told us she looks after sick animals. My friend Yassin loves animals, so now he wants to be a vet. I'm good at computers, so I might become a software engineer."]),
      { icon: "🔤", h: "Grammar: want to be / might / would like to", html: "<p><b>want to be / would like to be + job</b>: <i>I'd like to be an architect.</i> <b>might + verb</b> for possibility: <i>I might become an engineer.</i> Use <b>a/an</b> with jobs: <i>a pilot, an architect.</i></p><p class=\"pg\">📄 Page 74</p>" }] }, [
    ["The school had a career day last:", "Thursday", "Monday|Saturday|Sunday", "Career day was last {}."],
    ["On career day, people came to talk about their:", "jobs", "holidays|pets|houses", "People talked about their {}."],
    ["The pilot flies:", "planes", "kites|trains|boats", "The pilot flies {}."],
    ["A pilot needs to be calm and good at:", "maths", "singing|drawing|cooking", "A pilot must be good at {}."],
    ["The architect showed designs of:", "buildings", "clothes|cars|cakes", "She showed designs of {}."],
    ["Architects must be creative and:", "careful", "careless|lazy|noisy", "Architects must be creative and {}."],
    ["A vet looks after sick:", "animals", "machines|plants only|buildings", "A vet looks after sick {}."],
    ["Yassin wants to be a vet because he loves:", "animals", "planes|buildings|computers", "Yassin loves {}."],
    ["The writer is good at:", "computers", "animals|flying|drawing buildings", "The writer is good at {}."],
    ["The writer might become a:", "software engineer", "pilot|vet|farmer", "The writer might become a {}."],
    ["A person who designs buildings is an:", "architect", "actor|astronaut|artist only", "A person who designs buildings is an {}."],
    ["A doctor for animals is a:", "vet", "vendor|vicar|visitor", "A doctor for animals is a {}."],
    ["A job you do for many years is a:", "career", "carpet|carton|cartoon", "A long-term job is a {}."],
    ["\"I'd like to be ___ architect.\"", "an", "a|the|-", "I'd like to be {} architect."],
    ["\"She wants to be ___ pilot.\"", "a", "an|the|some", "She wants to be {} pilot."],
    ["\"I ___ become an engineer.\" (possibility)", "might", "must|mustn't|did", "I {} become an engineer."],
    ["\"He would like ___ a vet.\"", "to be", "be|being|been", "He would like {} a vet."],
    ["\"What do you want ___ in the future?\"", "to be", "be|being|is", "What do you want {}?"],
    ["Someone who writes computer programs is a:", "software engineer", "mechanic|plumber|carpenter", "A computer programmer is a {}."],
    ["The opposite of \"careful\" is:", "careless", "cautious|attentive|thoughtful", "The opposite of careful is {}."],
    ["Choosing a job that matches your ___ is smart.", "interests and skills", "shoe size|favourite colour|birthday", "Choose a job that matches your {}."],
    ["The main idea of the text:", "learning about jobs to choose a future career", "a trip by plane|caring for a pet|building a house", "The main idea is {}."]
  ], [
    ["career", "a job you do for a long time"],
    ["architect", "a person who designs buildings"],
    ["vet", "a doctor for animals"],
    ["pilot", "a person who flies planes"],
    ["software engineer", "a person who makes computer programs"]
  ]);

  // ===== 2) An interview with a scientist =====
  lesson(2, { title: "An interview with a scientist", intro: "What is it like to be a scientist? Let's read an interview with a young Egyptian researcher! 🔬🎤",
    sections: [story("Interview (written by Kanz)", [
      "Reporter: Dr Mariam, what do you do?  Dr Mariam: I'm a marine biologist. I study the coral reefs in the Red Sea.",
      "Reporter: Why are coral reefs important?  Dr Mariam: They are home to thousands of kinds of fish, and they protect the coast from strong waves.",
      "Reporter: How did you become a scientist?  Dr Mariam: When I was a child, I went snorkelling in Hurghada and fell in love with the sea. I studied science at university and never stopped asking questions.",
      "Reporter: What advice do you have for young people?  Dr Mariam: Be curious, read a lot, and don't be afraid of making mistakes."]),
      { icon: "🔤", h: "Grammar: question words", html: "<p><b>What</b> (thing), <b>Why</b> (reason), <b>How</b> (way), <b>When</b> (time), <b>Where</b> (place), <b>Who</b> (person). Past questions: <i>How <b>did</b> you <b>become</b>…?</i></p><p class=\"pg\">📄 Page 76</p>" }] }, [
    ["Dr Mariam is a:", "marine biologist", "pilot|chef|architect", "Dr Mariam is a {}."],
    ["Dr Mariam studies:", "coral reefs", "mountains|deserts|volcanoes", "She studies {}."],
    ["The coral reefs she studies are in the:", "Red Sea", "Mediterranean Sea only|Nile|Atlantic Ocean", "The reefs are in the {}."],
    ["Coral reefs are home to thousands of kinds of:", "fish", "birds|camels|trees", "Reefs are home to many kinds of {}."],
    ["Coral reefs protect the coast from strong:", "waves", "winds only|sunlight|sand", "Reefs protect the coast from {}."],
    ["As a child, Dr Mariam went snorkelling in:", "Hurghada", "Aswan|Cairo|Fayoum", "She went snorkelling in {}."],
    ["After snorkelling she fell in love with:", "the sea", "the desert|mountains|cities", "She fell in love with {}."],
    ["She studied ___ at university.", "science", "law|art|business", "She studied {} at university."],
    ["Her first advice is to be:", "curious", "lazy|afraid|bored", "Her advice is to be {}."],
    ["She says don't be afraid of making:", "mistakes", "friends|money|food", "Don't be afraid of making {}."],
    ["A scientist who studies sea life is a:", "marine biologist", "geologist|astronomer|chemist only", "A sea-life scientist is a {}."],
    ["Swimming with a mask and a breathing tube is:", "snorkelling", "skiing|skating|sailing", "Swimming with a mask and tube is {}."],
    ["The land along the edge of the sea is the:", "coast", "cost|coat|court", "The land by the sea is the {}."],
    ["A person who asks questions for a newspaper or TV is a:", "reporter", "repairer|referee|receptionist", "A person who asks questions for the news is a {}."],
    ["The question word for a reason is:", "Why", "Where|When|Who", "{} asks for a reason."],
    ["The question word for a place is:", "Where", "Why|What|How", "{} asks about a place."],
    ["The question word for a way or method is:", "How", "Who|When|Where", "{} asks about the way."],
    ["\"How ___ you become a scientist?\" (past)", "did", "do|were|does", "How {} you become a scientist?"],
    ["\"When ___ you go snorkelling?\" (past)", "did", "do|are|was", "When {} you go snorkelling?"],
    ["The opposite of \"curious\" is:", "uninterested", "interested|eager|inquisitive", "The opposite of curious is {}."],
    ["A conversation where one person asks and another answers is an:", "interview", "invention|island|instrument", "Questions and answers form an {}."],
    ["The main idea of the interview:", "the work and advice of a marine scientist", "a holiday in Hurghada only|how to cook fish|a football match", "The main idea is {}."]
  ], [
    ["marine biologist", "a scientist who studies sea life"],
    ["coral reef", "a rock-like structure in warm seas made by tiny animals"],
    ["coast", "the land along the sea"],
    ["interview", "a meeting where questions are asked and answered"],
    ["curious", "wanting to know and learn"]
  ]);

  // ===== 3) My plan for a future career =====
  lesson(3, { title: "My plan for a future career", intro: "A dream needs a plan! Let's write steps to reach our future career. 🗺️",
    sections: [story("Text (written by Kanz): Rania's career plan", [
      "I want to be a doctor because I want to help people feel better. This is my plan.",
      "First, I'm going to work hard in science and maths at school. Next, I will volunteer at the hospital near my home in the summer to learn about the job.",
      "After that, I will study medicine at university for several years. Finally, I'd like to work in a village where people need more doctors. I know it will take a long time, but I'm ready."]),
      { icon: "🔤", h: "Writing: sequencing words", html: "<p>Use <b>First, Next, Then, After that, Finally</b> to order steps. Give reasons with <b>because</b>. Use <b>going to / will</b> for future plans.</p><p class=\"pg\">📄 Page 78</p>" }] }, [
    ["Rania wants to be a:", "doctor", "pilot|vet|teacher", "Rania wants to be a {}."],
    ["Rania wants to be a doctor because she wants to:", "help people feel better", "become rich|travel the world|be famous", "She wants to {}."],
    ["First, Rania is going to work hard in science and:", "maths", "music|art|PE", "First she works hard in science and {}."],
    ["Rania will volunteer at the ___ near her home.", "hospital", "bank|airport|zoo", "She will volunteer at the {}."],
    ["She will volunteer in the:", "summer", "winter only|night|exam week", "She will volunteer in the {}."],
    ["Rania will study ___ at university.", "medicine", "law|engineering|history", "She will study {} at university."],
    ["Finally, Rania would like to work in a:", "village", "big company|space station|ship", "She would like to work in a {}."],
    ["She chose the village because people there:", "need more doctors", "have many doctors|are rich|don't get sick", "She chose it because people {}."],
    ["Rania knows her plan will take:", "a long time", "one day|a week|no time", "Her plan will take {}."],
    ["To work without being paid to help others is to:", "volunteer", "vote|visit|vanish", "Working for free to help is to {}."],
    ["The study of how to treat illnesses is:", "medicine", "music|maths|marketing", "The study of treating illness is {}."],
    ["The sequencing word for the last step is:", "Finally", "First|Next|Then", "{} introduces the last step."],
    ["The sequencing word for the first step is:", "First", "Finally|After that|Then", "{} introduces the first step."],
    ["\"I'm going ___ work hard.\"", "to", "for|-|at", "I'm going {} work hard."],
    ["\"I ___ study medicine.\" (future)", "will", "did|was|am", "I {} study medicine."],
    ["\"I want to be a doctor ___ I want to help people.\"", "because", "so|but|or", "I want to be a doctor {} I want to help people."],
    ["\"I'd like ___ in a village.\"", "to work", "work|working|worked", "I'd like {} in a village."],
    ["Someone ready and willing to start is:", "ready", "tired|lost|unable", "Willing to start means {}."],
    ["The opposite of \"near\" is:", "far", "close|next to|beside", "The opposite of near is {}."],
    ["A small community in the countryside is a:", "village", "capital|city centre|skyscraper", "A small countryside community is a {}."],
    ["The text is organised by:", "steps in order", "random ideas|a poem|a list of prices", "The text is organised by {}."],
    ["The main idea of the text:", "a step-by-step plan to become a doctor", "a day at the hospital|a holiday in a village|a science test", "The main idea is {}."]
  ], [
    ["volunteer", "to work without pay to help others"],
    ["medicine", "the study of treating illness"],
    ["plan", "steps to reach a goal"],
    ["sequencing words", "words that order steps: first, next, finally"],
    ["village", "a small community in the countryside"]
  ]);
})();
