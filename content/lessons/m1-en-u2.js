/* m1-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "m1-en-2", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) My learning journey =====
  lesson(1, { title: "My learning journey", intro: "Everyone learns in a different way. What kind of learner are you? 🧠🎒",
    sections: [story("Text (written by Kanz): Three ways to learn", [
      "Salma is a visual learner. She remembers things best when she sees pictures, charts and mind maps.",
      "Her friend Ziad is an auditory learner. He likes to listen to explanations and podcasts, and he often reads his notes aloud.",
      "Their classmate Nour is a kinaesthetic learner. She learns by doing: building models, doing experiments and moving around. Their teacher says that good learners try different methods and find what works best for them."]),
      { icon: "🔤", h: "Grammar: like / love / enjoy + -ing", html: "<p>After <b>like, love, enjoy, hate, prefer</b> we often use the -ing form: <i>She enjoys drawing mind maps.</i> <i>He loves listening to podcasts.</i></p><p class=\"pg\">📄 Page 28</p>" }, { icon: "📖", h: "From the book", html: "<p>I like to say things out loud to remember them, 5.</p><p>When you know how you learn best, you can choose the right methods for yourself.</p>" }] }, [
    ["Salma remembers best when she:", "sees pictures and charts", "listens to music|moves around|sleeps", "Salma remembers best when she {}."],
    ["Salma is a ___ learner.", "visual", "auditory|kinaesthetic|lazy", "Salma is a {} learner."],
    ["Ziad is a ___ learner.", "auditory", "visual|kinaesthetic|silent", "Ziad is an {} learner."],
    ["Ziad likes to listen to explanations and:", "podcasts", "silence|paintings|traffic", "Ziad likes explanations and {}."],
    ["Ziad often reads his notes:", "aloud", "silently only|backwards|never", "Ziad reads his notes {}."],
    ["Nour learns by:", "doing", "only watching|only listening|sleeping", "Nour learns by {}."],
    ["Nour is a ___ learner.", "kinaesthetic", "visual|auditory|careless", "Nour is a {} learner."],
    ["Nour likes building models and doing:", "experiments", "nothing|dishes|shopping", "Nour likes doing {}."],
    ["The teacher says good learners:", "try different methods", "use one method only|never ask questions|copy friends", "Good learners {}."],
    ["A diagram that links ideas around a central topic is a:", "mind map", "road map|weather map|treasure map", "A diagram linking ideas is a {}."],
    ["\"Visual\" is connected to:", "seeing", "hearing|tasting|smelling", "Visual means connected to {}."],
    ["\"Auditory\" is connected to:", "hearing", "seeing|touching|running", "Auditory means connected to {}."],
    ["\"She enjoys ___ mind maps.\" (draw)", "drawing", "draw|to drawing|drew", "She enjoys {} mind maps."],
    ["\"He loves ___ to podcasts.\" (listen)", "listening", "listen|listened|listens", "He loves {} to podcasts."],
    ["\"Nour hates ___ still for a long time.\" (sit)", "sitting", "sit|sat|to sat", "Nour hates {} still."],
    ["\"I prefer ___ in groups.\" (work)", "working", "work|worked|works", "I prefer {} in groups."],
    ["A recorded talk you can listen to online is a:", "podcast", "poster|puzzle|passport", "A recorded online talk is a {}."],
    ["A way of doing something is a:", "method", "mistake|meal|market", "A way of doing something is a {}."],
    ["The opposite of \"remember\" is:", "forget", "recall|memorise|review", "The opposite of remember is {}."],
    ["\"What works best for them\" means:", "the most helpful way", "the hardest job|the best salary|the fastest car", "It means {}."],
    ["Who reads notes aloud?", "Ziad", "Salma|Nour|the teacher", "{} reads notes aloud."],
    ["The main idea of the text:", "people learn in different ways", "how to build a model|a trip to a museum|a sports match", "The main idea is that {}."]
  ], [
    ["visual learner", "someone who learns best by seeing"],
    ["auditory learner", "someone who learns best by listening"],
    ["kinaesthetic learner", "someone who learns best by doing"],
    ["mind map", "a diagram that links ideas"],
    ["method", "a way of doing something"]
  ]);

  // ===== 2) Learning challenges and solutions =====
  lesson(2, { title: "Learning challenges and solutions", intro: "Feeling stressed before a test? Can't concentrate? Every problem has a solution! 💡",
    sections: [story("Text (written by Kanz): Ask Dr Hoda", [
      "Problem: \"I can't concentrate when I study. My phone keeps buzzing.\" — Dr Hoda: You should put your phone in another room and study for 25 minutes, then take a 5-minute break.",
      "Problem: \"I get very nervous before tests.\" — Dr Hoda: You shouldn't stay up late. Revise a little every day, sleep well and take deep breaths.",
      "Problem: \"I forget new English words quickly.\" — Dr Hoda: Why don't you write each word on a flashcard and use it in a sentence? Review your cards every evening."]),
      { icon: "🔤", h: "Grammar: should / shouldn't", html: "<p>We use <b>should + verb</b> to give advice: <i>You should sleep well.</i> Negative: <b>shouldn't</b>: <i>You shouldn't stay up late.</i> Another way: <b>Why don't you…?</b></p><p class=\"pg\">📄 Page 30</p>" }] }, [
    ["The first student can't concentrate because:", "the phone keeps buzzing", "the room is cold|the book is lost|the teacher is loud", "He can't concentrate because {}."],
    ["Dr Hoda advises putting the phone in:", "another room", "your pocket|your hand|the bed", "Put the phone in {}."],
    ["Study for ___ minutes, then take a break.", "25", "5|60|100", "Study for {} minutes."],
    ["The break should be ___ minutes.", "5", "25|50|90", "Take a {}-minute break."],
    ["The second student gets nervous before:", "tests", "meals|holidays|parties", "The student gets nervous before {}."],
    ["To feel calm before tests you should take:", "deep breaths", "more coffee|a long trip|no sleep", "Take {} to feel calm."],
    ["Dr Hoda says you shouldn't:", "stay up late", "sleep well|revise|breathe deeply", "You shouldn't {}."],
    ["The third student forgets new:", "English words", "phone numbers|faces|songs", "The student forgets new {}."],
    ["Write each new word on a:", "flashcard", "wall|shoe|plate", "Write each word on a {}."],
    ["Review your cards every:", "evening", "year|month only|minute", "Review your cards every {}."],
    ["\"You ___ sleep well.\" (advice)", "should", "shouldn't|mustn't ever|don't", "You {} sleep well."],
    ["\"You ___ stay up late.\" (negative advice)", "shouldn't", "should|must to|are", "You {} stay up late."],
    ["\"Why don't you ___ a flashcard?\"", "use", "using|to use|used", "Why don't you {} a flashcard?"],
    ["After \"should\" we use the verb:", "without \"to\"", "with \"-ing\"|with \"to\"|in the past", "After should we use the verb {}."],
    ["To focus your attention on something is to:", "concentrate", "celebrate|complain|copy", "To focus is to {}."],
    ["Feeling worried and a bit afraid is feeling:", "nervous", "relaxed|proud|sleepy", "Worried and afraid means {}."],
    ["To study again before a test is to:", "revise", "relax|refuse|repair", "Studying again is to {}."],
    ["A short rest from work is a:", "break", "brake|bank|book", "A short rest is a {}."],
    ["The opposite of \"nervous\" is:", "calm", "anxious|worried|scared", "The opposite of nervous is {}."],
    ["A card with a word on one side to help you learn is a:", "flashcard", "postcard|credit card|ID card", "A learning card is a {}."],
    ["Dr Hoda gives:", "advice", "orders to buy things|punishments|homework marks", "Dr Hoda gives {}."],
    ["The main idea of the text:", "solutions to common learning problems", "a story about phones|how to cook|a holiday plan", "The main idea is {}."]
  ], [
    ["concentrate", "to focus your attention"],
    ["nervous", "worried and a bit afraid"],
    ["revise", "to study again before a test"],
    ["flashcard", "a card that helps you memorise"],
    ["advice", "an opinion about what someone should do"]
  ]);

  // ===== 3) Learning together and my learning plan =====
  lesson(3, { title: "Learning together and my learning plan", intro: "We learn more when we work together and plan our goals. 🤝📅",
    sections: [story("Text (written by Kanz): Hana's learning plan", [
      "Hana wants to improve her English this term. She wrote a plan with three goals: read one short story every week, learn ten new words every day, and speak English with her study group on Thursdays.",
      "In the study group, each member has a role. One person is the leader, one takes notes, and one checks the time. They help each other and share ideas.",
      "At the end of every month, Hana will check her progress and change her plan if she needs to."]),
      { icon: "🔤", h: "Grammar: going to / will for plans", html: "<p><b>be going to + verb</b> for plans: <i>I'm going to read a story every week.</i> <b>will + verb</b> for decisions and promises: <i>I will check my progress.</i></p><p class=\"pg\">📄 Page 32</p>" }] }, [
    ["Hana wants to improve her:", "English", "cooking|football|drawing", "Hana wants to improve her {}."],
    ["Hana's plan has ___ goals.", "three", "two|five|ten", "Her plan has {} goals."],
    ["Hana wants to read one short story every:", "week", "day|year|hour", "She reads a story every {}."],
    ["Hana wants to learn ___ new words every day.", "ten", "two|fifty|hundred", "She learns {} new words a day."],
    ["Hana speaks English with her study group on:", "Thursdays", "Mondays|Saturdays|Fridays", "She speaks with her group on {}."],
    ["In the group, one member takes:", "notes", "photos|money|naps", "One member takes {}."],
    ["One person in the group checks the:", "time", "weather|phones|bags", "One person checks the {}."],
    ["The group members help each other and share:", "ideas", "food only|secrets|games", "They share {}."],
    ["Hana will check her progress every:", "month", "minute|decade|second", "She checks her progress every {}."],
    ["Something you want to achieve is a:", "goal", "gift|game|guess", "Something you want to achieve is a {}."],
    ["Moving forward and getting better is:", "progress", "problem|promise|price", "Getting better is {}."],
    ["The job a person does in a team is their:", "role", "roll|rule|road", "A person's job in a team is their {}."],
    ["\"I'm going ___ read a story.\"", "to", "for|at|-", "I'm going {} read a story."],
    ["\"She ___ going to speak English.\" (be)", "is", "are|am|be", "She {} going to speak English."],
    ["\"I ___ check my progress.\" (promise)", "will", "am|going|did", "I {} check my progress."],
    ["\"We are going to ___ together.\"", "study", "studying|studied|studies", "We are going to {} together."],
    ["The person who guides a group is the:", "leader", "follower|visitor|reader only", "The person who guides is the {}."],
    ["A period of study at school is a:", "term", "team|tent|test only", "A study period is a {}."],
    ["The opposite of \"improve\" is:", "get worse", "get better|develop|grow", "The opposite of improve is {}."],
    ["Working together towards one aim is:", "cooperation", "competition|confusion|correction", "Working together is {}."],
    ["Hana may change her plan if:", "she needs to", "it rains|she is hungry|her friend says no", "She changes her plan if {}."],
    ["The main idea of the text:", "planning goals and learning in a group", "a holiday trip|a cooking contest|buying books", "The main idea is {}."]
  ], [
    ["goal", "something you want to achieve"],
    ["progress", "improvement over time"],
    ["role", "the job someone does in a group"],
    ["study group", "students who learn together"],
    ["cooperation", "working together towards one aim"]
  ]);
})();
