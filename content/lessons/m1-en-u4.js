/* m1-en-u4 (built by tools/monoasm.ps1) */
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
  const PRE = "m1-en-4", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Think before you choose =====
  lesson(1, { title: "Think before you choose", intro: "Every day we make choices: what to eat, how to spend money, what to do in our free time. Smart choices need thinking! 🤔",
    sections: [story("Text (written by Kanz): Adam's pocket money", [
      "Adam gets 200 pounds pocket money every month. Last month he spent it all on snacks and phone games in the first week, and then he had nothing left.",
      "This month he decided to make a budget. He wrote down his needs and his wants. Needs are things he must have, like a bus ticket and a notebook. Wants are things that are nice to have, like sweets.",
      "Now Adam saves 50 pounds every month. He wants to buy a bike at the end of the year."]),
      { icon: "🔤", h: "Grammar: must / have to / don't have to", html: "<p><b>must / have to</b> = it is necessary: <i>I have to buy a bus ticket.</i> <b>don't have to</b> = it is not necessary: <i>You don't have to buy sweets.</i> <b>mustn't</b> = it is not allowed.</p><p class=\"pg\">📄 Page 60</p>" }, { icon: "📖", h: "From the book", html: "<p>They want advice on whether to spend it now or save it for something bigger later.</p><p>If she eats too much candy, she .......................</p>" }] }, [
    ["Adam gets ___ pounds pocket money every month.", "200", "50|500|20", "Adam gets {} pounds a month."],
    ["Last month Adam spent his money on snacks and:", "phone games", "books|bus tickets|clothes", "He spent it on snacks and {}."],
    ["Last month Adam's money finished in the first:", "week", "day of the year|hour only|month after", "His money finished in the first {}."],
    ["This month Adam decided to make a:", "budget", "cake|robot|film", "Adam decided to make a {}."],
    ["Things you must have are:", "needs", "wants|wishes|gifts", "Things you must have are {}."],
    ["Things that are nice to have are:", "wants", "needs|bills|rules", "Things that are nice to have are {}."],
    ["An example of a need for Adam:", "a bus ticket", "sweets|a toy car|a video game", "{} is a need."],
    ["An example of a want for Adam:", "sweets", "a notebook|a bus ticket|school shoes", "{} is a want."],
    ["Adam now saves ___ pounds every month.", "50", "200|5|150", "Adam saves {} pounds a month."],
    ["Adam wants to buy a ___ at the end of the year.", "bike", "house|plane|horse", "He wants to buy a {}."],
    ["A plan for spending money is a:", "budget", "bill|bank|bonus", "A spending plan is a {}."],
    ["To keep money to use later is to:", "save", "spend|waste|lose", "Keeping money for later is to {}."],
    ["Money parents give children to spend is:", "pocket money", "salary|rent|tax", "Money for children to spend is {}."],
    ["\"I ___ buy a bus ticket.\" (necessary)", "have to", "don't have to|mustn't|can't to", "I {} buy a bus ticket."],
    ["\"You ___ buy sweets.\" (not necessary)", "don't have to", "must|have to|has to", "You {} buy sweets."],
    ["\"You ___ cheat in exams.\" (not allowed)", "mustn't", "don't have to|have to|must", "You {} cheat in exams."],
    ["\"She ___ to save money.\" (have)", "has", "have|having|is have", "She {} to save money."],
    ["The opposite of \"save money\" is:", "spend money", "keep money|earn money|count money", "The opposite of save is {}."],
    ["The opposite of \"necessary\" is:", "unnecessary", "important|needed|essential", "The opposite of necessary is {}."],
    ["Adam's new plan is smart because he:", "thinks before he spends", "spends everything at once|borrows money|forgets his needs", "His plan is smart because he {}."],
    ["\"How much does Adam save?\"", "50 pounds a month", "200 pounds a week|nothing|a bike", "Adam saves {}."],
    ["The main idea of the text:", "making smart choices with money", "how to ride a bike|a football story|a trip by bus", "The main idea is {}."]
  ], [
    ["budget", "a plan for spending money"],
    ["needs", "things you must have"],
    ["wants", "things that are nice to have"],
    ["save", "to keep money for later"],
    ["pocket money", "money parents give children"]
  ]);

  // ===== 2) Decisions and consequences =====
  lesson(2, { title: "Decisions and consequences", intro: "Every decision has a result. If we think about the consequences, we choose better! ⚖️",
    sections: [story("Text (written by Kanz): Two choices", [
      "On Wednesday night Laila had a maths test the next day. Her friends invited her to play an online game until midnight.",
      "Laila thought: \"If I play until midnight, I will be tired tomorrow. If I study and sleep early, I will feel ready.\"",
      "She decided to study for an hour and go to bed at ten. The next day she felt calm and got a good mark. She played the game with her friends at the weekend."]),
      { icon: "🔤", h: "Grammar: first conditional", html: "<p><b>If + present simple, will + verb</b> for real possible results: <i>If I study, I will pass.</i> <i>If you don't sleep, you will feel tired.</i></p><p class=\"pg\">📄 Page 62</p>" }, { icon: "📖", h: "From the book", html: "<p>What is a synonym of consequence?</p><p>Why did Akmal stay home?</p><p>How many people did Youssef invite to his party ?</p><p>Nader is a wise man.</p><p>I decided I shouldn't run.</p>" }] }, [
    ["Laila had a ___ test the next day.", "maths", "music|art|PE", "Laila had a {} test."],
    ["Laila's friends invited her to play:", "an online game", "football|chess at school|cards in the park", "Her friends invited her to play {}."],
    ["Her friends wanted to play until:", "midnight", "noon|seven o'clock|sunrise", "They wanted to play until {}."],
    ["Laila thought that if she played late she would be:", "tired", "excited|rich|famous", "If she played late she would be {}."],
    ["Laila decided to study for:", "an hour", "five minutes|all night|a week", "She studied for {}."],
    ["Laila went to bed at:", "ten", "midnight|two|eight in the morning", "She went to bed at {}."],
    ["The next day Laila felt:", "calm", "sleepy|angry|sick", "The next day she felt {}."],
    ["Laila got ___ mark.", "a good", "a bad|no|a zero", "Laila got {} mark."],
    ["Laila played the game with her friends:", "at the weekend", "during the test|never|at midnight", "She played {}."],
    ["The result of a decision is a:", "consequence", "competition|conversation|celebration", "The result of a decision is a {}."],
    ["To choose after thinking is to:", "decide", "divide|delay|deliver", "Choosing after thinking is to {}."],
    ["\"If I study, I ___ pass.\"", "will", "would have|am|did", "If I study, I {} pass."],
    ["\"If you ___ sleep, you will feel tired.\"", "don't", "won't|didn't|aren't", "If you {} sleep, you will feel tired."],
    ["\"If it rains, we ___ stay at home.\"", "will", "are|did|was", "If it rains, we {} stay at home."],
    ["\"If she ___ early, she will feel ready.\" (sleep)", "sleeps", "slept|will sleep|sleeping", "If she {} early, she will feel ready."],
    ["In the first conditional, the if-clause uses the:", "present simple", "future|past perfect|-ing form only", "The if-clause uses the {}."],
    ["The opposite of \"early\" is:", "late", "soon|quick|first", "The opposite of early is {}."],
    ["To ask someone to come or join is to:", "invite", "ignore|insist|insult", "Asking someone to join is to {}."],
    ["Laila's choice was wise because she:", "thought about the results", "followed her friends|didn't care|played first", "Her choice was wise because she {}."],
    ["\"What did Laila decide?\"", "to study and sleep early", "to play all night|to miss the test|to stay at a friend's house", "Laila decided {}."],
    ["A grade on a test is a:", "mark", "map|mask|match", "A grade on a test is a {}."],
    ["The main idea of the text:", "thinking about consequences before deciding", "how to win online games|a maths lesson|a weekend trip", "The main idea is {}."]
  ], [
    ["decision", "a choice you make after thinking"],
    ["consequence", "the result of an action"],
    ["invite", "to ask someone to join"],
    ["wise", "showing good judgement"],
    ["mark", "a grade on a test"]
  ]);

  // ===== 3) Asking for and giving advice =====
  lesson(3, { title: "Asking for and giving advice", intro: "When we have a problem, we ask for advice. Let's learn polite phrases to ask and give advice! 💬",
    sections: [story("Dialogue (written by Kanz)", [
      "Tamer: Hi Rana. Can I ask you for some advice? I want to join a club, but I don't know which one.",
      "Rana: What do you enjoy doing?  Tamer: I like drawing and I'm good at computers.",
      "Rana: If I were you, I'd join the design club. You can use computers to draw. You could also try the coding club.",
      "Tamer: That's a great idea! Thanks a lot.  Rana: You're welcome. Good luck!"]),
      { icon: "💬", h: "Useful phrases", html: "<p><b>Asking</b>: Can I ask you for some advice? / What should I do? / What do you think I should do?</p><p><b>Giving</b>: You should… / Why don't you…? / If I were you, I'd… / You could… / It's a good idea to…</p><p><b>Responding</b>: That's a great idea! / Thanks, I'll try that.</p><p class=\"pg\">📄 Page 68</p>" }, { icon: "📖", h: "From the book", html: "<p>Word-building skills 4 Choose the correct answer from a, b, c or d.</p><p>If Nawal didn't get to school early, she'll skip the first lesson.</p><p>Before You Write: Let´s Get Ready Target language You should ask your teacher for help.</p>" }] }, [
    ["Tamer wants to join a:", "club", "bank|team bus|shop", "Tamer wants to join a {}."],
    ["Tamer's problem is that he doesn't know:", "which club to choose", "where the school is|Rana's name|how to read", "Tamer doesn't know {}."],
    ["Tamer likes:", "drawing", "swimming|cooking|singing", "Tamer likes {}."],
    ["Tamer is good at:", "computers", "football|dancing|gardening", "Tamer is good at {}."],
    ["Rana suggests the ___ club first.", "design", "football|cooking|music", "Rana suggests the {} club."],
    ["Rana's second suggestion is the ___ club.", "coding", "drama|chess|reading", "She also suggests the {} club."],
    ["In the design club Tamer can use computers to:", "draw", "cook|sing|swim", "He can use computers to {}."],
    ["Tamer responds to the advice by saying:", "That's a great idea!", "I don't care.|Go away.|That's terrible.", "Tamer says: {}"],
    ["Rana answers \"Thanks a lot\" with:", "You're welcome.", "Sorry.|Excuse me.|Me too.", "Rana says: {}"],
    ["\"Can I ask you for some advice?\" is used to:", "ask for advice", "give advice|say goodbye|apologise", "This phrase is used to {}."],
    ["\"If I were you, I'd…\" is used to:", "give advice", "ask for help|refuse|complain", "This phrase is used to {}."],
    ["\"If I were you, I'd ___ the design club.\"", "join", "joined|joining|to join", "If I were you, I'd {} the design club."],
    ["\"Why don't you ___ the coding club?\"", "try", "trying|to try|tried", "Why don't you {} the coding club?"],
    ["\"You could ___ a teacher.\"", "ask", "asking|asked|to ask", "You could {} a teacher."],
    ["\"It's a good idea ___ early.\"", "to start", "start|starting|started", "It's a good idea {} early."],
    ["\"What ___ I do?\" (asking for advice)", "should", "am|does|was", "What {} I do?"],
    ["Writing instructions for computers is:", "coding", "cooking|cycling|camping", "Writing computer instructions is {}."],
    ["\"Good luck!\" is said to:", "wish someone success", "say sorry|ask a question|complain", "We say \"Good luck!\" to {}."],
    ["The opposite of \"polite\" is:", "rude", "kind|nice|friendly", "The opposite of polite is {}."],
    ["\"I'd\" is short for:", "I would", "I did only|I had only|I do", "\"I'd\" here means {}."],
    ["Rana's advice is good because it matches Tamer's:", "interests and skills", "age only|shoes|favourite food", "Her advice matches his {}."],
    ["The main idea of the dialogue:", "asking for and giving advice politely", "buying a computer|a football match|a cooking lesson", "The main idea is {}."]
  ], [
    ["advice", "an opinion about what someone should do"],
    ["suggest", "to offer an idea"],
    ["coding", "writing instructions for computers"],
    ["polite", "showing good manners"],
    ["skill", "something you can do well"]
  ]);
})();
