/* m2-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "m2-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Overcoming challenges =====
  lesson(1, { title: "Overcoming challenges", intro: "Everyone faces challenges. What matters is how we deal with them! 💪🧗",
    sections: [story("Text (written by Kanz): Climbing my own mountain", [
      "Youssef was afraid of speaking in front of the class. His heart raced and his voice shook every time.",
      "His teacher suggested small steps: first he read a short paragraph to a friend, then to a small group, and finally to the whole class.",
      "He practised in front of a mirror, prepared notes and took deep breaths before speaking.",
      "By the end of the term, Youssef gave a five-minute talk about the Suez Canal. Everyone clapped. He learned that challenges become smaller when we face them step by step."]),
      { icon: "🧭", h: "How to overcome a challenge", html: "<ul><li>Name the problem clearly.</li><li>Break it into small steps.</li><li>Practise and be patient.</li><li>Ask for help and advice.</li><li>Learn from mistakes — don't give up!</li></ul><p>Words: <b>challenge, overcome, determination, perseverance, confidence, goal</b>.</p><p class=\"pg\">📄 Page 42</p>" }] }, [
    ["What was Youssef afraid of?", "speaking in front of the class", "swimming|the dark|dogs", "Youssef was afraid of {}."],
    ["When he spoke, his voice:", "shook", "sang|disappeared forever|got louder", "His voice {}."],
    ["Who suggested small steps?", "his teacher", "his brother|a doctor|a neighbour", "{} suggested small steps."],
    ["First, Youssef read a paragraph to:", "a friend", "the whole school|the head teacher|a TV audience", "First he read to {}."],
    ["Youssef practised in front of a:", "mirror", "window|camera crew|crowd", "He practised in front of a {}."],
    ["Before speaking he took:", "deep breaths", "a nap|a long walk|medicine", "Before speaking he took {}."],
    ["His final talk was about:", "the Suez Canal", "the moon|football|cooking", "His talk was about {}."],
    ["How long was his talk?", "five minutes", "one hour|ten seconds|two hours", "His talk lasted {}."],
    ["The lesson: challenges become smaller when we face them:", "step by step", "all at once|never|alone", "Challenges become smaller when we face them {}."],
    ["To \"overcome\" means to:", "succeed in dealing with a problem", "give up|make worse|ignore", "To overcome means to {}."],
    ["\"Determination\" means:", "not giving up until you succeed", "laziness|fear|luck", "Determination means {}."],
    ["\"Perseverance\" means:", "continuing despite difficulties", "stopping quickly|complaining|sleeping", "Perseverance means {}."],
    ["Believing in yourself is:", "confidence", "fear|shyness|doubt", "Believing in yourself is {}."],
    ["Something you want to achieve is a:", "goal", "mistake|problem|fear", "Something you want to achieve is a {}."],
    ["The opposite of \"afraid\" is:", "brave", "scared|nervous|worried", "The opposite of afraid is {}."],
    ["The opposite of \"succeed\" is:", "fail", "win|achieve|pass", "The opposite of succeed is {}."],
    ["A good first step to overcome a challenge is to:", "name the problem clearly", "pretend it doesn't exist|blame others|give up", "First, {}."],
    ["Mistakes help us to:", "learn", "stop|cry|forget", "Mistakes help us {}."],
    ["\"His heart raced\" means he felt:", "nervous", "bored|sleepy|hungry", "\"His heart raced\" means he felt {}."],
    ["If a classmate has a study challenge, good advice is:", "make a study timetable and ask for help", "stop studying|copy answers|stay up all night every night", "Good advice: {}."],
    ["\"By the end of the term\" tells us:", "when", "where|why|who", "This phrase tells us {}."],
    ["Everyone ___ when Youssef finished.", "clapped", "cried|left|slept", "Everyone {} when he finished."]
  ], [
    ["challenge", "something difficult to do"],
    ["overcome", "succeed in dealing with a problem"],
    ["determination", "not giving up until you succeed"],
    ["perseverance", "continuing despite difficulties"],
    ["confidence", "believing in yourself"]
  ]);

  // ===== 2) While, when, as and during =====
  lesson(2, { title: "While, when, as and during", intro: "Tell what was happening when something else happened — with the past continuous and time linkers! ⏳",
    sections: [{ icon: "⏳", h: "Past continuous", html: "<p>was / were + verb-ing: an action in progress in the past. <i>I <b>was studying</b> at 8 o'clock.</i></p><p>A longer action interrupted by a shorter one: <i>I <b>was studying</b> <b>when</b> my father <b>came</b> home.</i></p>" },
      { icon: "🔗", h: "Linkers", html: "<ul><li><b>while / as</b> + past continuous (long action): <i>While I was going home, I met a friend.</i></li><li><b>when</b> + past simple (short action): <i>I was reading when the phone rang.</i></li><li><b>during</b> + noun: <i>During my visit to Paris, I studied French.</i></li></ul><p class=\"pg\">📄 Page 44</p>" }, { icon: "📘", h: "Language in Use — page 45", html: "<p><b>Language in Use</b> — page 45:</p><p>6) Underline the correct verb form (past simple or past continuous) in each sentence: 1. While I (walked / was walking) to school, I (saw / was seeing) my friend. 2. We (ate / were eating) dinner when the phone (rang / was ringing). 3. My brother (arrived / was arriving) while I (did / was doing) my homework. 4. It (rained / was raining) when we (left / were leaving) the house. 5. The students (worked / were working) quietly when the teacher (came / was coming) in.</p><p>7) Fill in the spaces with the correct form of the verb in past simple or past continuous: 1. As I (walk) to school, it (begin) to rain. 2. She (cook) dinner when the phone (ring). 3. They (play) football yesterday. 4. I (break) my arm while I (ride) my bike. 5. My dad (drive) to work when he (have) a flat tire. 6. Zein (watch) a movie last night.</p><p><b>Tip</b> — Past Simple Tense: we use the past simple to talk about actions that started and finished in the past. Example: She fell during the race. Past Continuous Tense: we use the past continuous to describe an action that was in progress at a specific moment in the past. Example: I was reading a story at 10:00 yesterday. We use the past continuous for interrupted actions in the past. Example: She was running when she fell. While she was running, she fell down.</p><p>8) Write 4 sentences about your weekend using past simple and past continuous. Example: While I was playing football, it started to rain.</p>" }] }, [
    ["Past continuous = was/were + :", "verb-ing", "past participle|base verb|to + verb", "The past continuous is was/were + {}."],
    ["\"As I ___ to school, it started to rain.\" (walk)", "was walking", "walked|am walking|were walking", "As I {} to school, it started to rain."],
    ["\"They ___ football at 5 p.m. yesterday.\" (play)", "were playing", "was playing|played at|are playing", "They {} football at 5 p.m. yesterday."],
    ["\"While I ___ home, I met an old friend.\" (go)", "was going", "went|go|were going", "While I {} home, I met an old friend."],
    ["\"I was reading ___ the phone rang.\"", "when", "while|during|as long", "I was reading {} the phone rang."],
    ["\"___ my visit to Paris, I studied French.\"", "During", "While|When|As", "{} my visit to Paris, I studied French."],
    ["\"___ she was running, she fell down.\"", "While", "During|When the|For", "{} she was running, she fell down."],
    ["We use \"during\" before a:", "noun", "verb|sentence with a subject|adjective only", "During comes before a {}."],
    ["We usually use \"while\" with the:", "past continuous", "future|present simple only|imperative", "While usually goes with the {}."],
    ["\"When\" often introduces the:", "short action in the past simple", "long action only|future plan|order", "When often introduces the {}."],
    ["Rewrite: \"While I was visiting Paris, I studied French.\" (During)", "During my visit to Paris, I studied French.", "During I was visiting Paris, I studied French.|During visit Paris, I studied French.|During I visited Paris, I studied French.", "Rewrite: {}"],
    ["Rewrite: \"I was walking to school when I saw my friend.\" (While)", "While I was walking to school, I saw my friend.", "While I walked to school when I saw my friend.|While I walk to school, I see my friend.|While my friend walked, I was seeing school.", "Rewrite: {}"],
    ["\"What ___ you doing at 9 last night?\"", "were", "was|did|are", "What {} you doing at 9 last night?"],
    ["\"The students ___ quietly when the teacher came in.\" (work)", "were working", "was working|worked|are working", "The students {} quietly when the teacher came in."],
    ["\"The lights went out ___ we were watching TV.\"", "while", "during|when the|for", "The lights went out {} we were watching TV."],
    ["\"It ___ when we left the house.\" (rain)", "was raining", "rained when|is raining|were raining", "It {} when we left the house."],
    ["\"___ the race, she fell down.\"", "During", "While|When|As", "{} the race, she fell down."],
    ["\"As I ___ along the Nile, I saw a felucca.\" (walk)", "was walking", "walked along|am walking|were walking", "As I {} along the Nile, I saw a felucca."],
    ["In \"She was running when she fell\", the longer action is:", "running", "falling|she|when", "The longer action is {}."],
    ["In \"She was running when she fell\", the shorter action is:", "she fell", "she was running|running|was", "The shorter action is {}."],
    ["\"We ___ for the bus when it began to snow.\" (wait)", "were waiting", "was waiting|waited for|are waiting", "We {} for the bus when it began to snow."],
    ["Correct: \"While the lesson, I took notes.\"", "During the lesson, I took notes.", "While the lesson I was take notes.|When the lesson, I took notes.|As the lesson, I took notes.", "Correct: {}"]
  ], [
    ["past continuous", "was/were + verb-ing for actions in progress"],
    ["while", "linker for a long action in progress"],
    ["when", "linker often used for a short action"],
    ["during", "linker used before a noun"],
    ["interrupted action", "a long action stopped by a short one"]
  ]);

  // ===== 3) Writing about a story and its lessons =====
  lesson(3, { title: "Writing about a story and its lessons", intro: "Write a 100-word paragraph about a story you read and the lessons it teaches. ✍️📖",
    sections: [story("Model paragraph (written by Kanz)", [
      "<b>A Story I Read and Its Lessons</b>",
      "Last month I read a story called \"The Brave Little Fisherman\". It is about a boy called Karim who lived by the Red Sea. One day, a storm hit while his father was fishing. Karim did not panic. He used a radio to call the coast guard, who rescued his father. The story taught me three lessons. First, staying calm helps us think clearly. Second, knowing how to ask for help is a strength, not a weakness. Finally, courage does not mean having no fear; it means acting wisely in spite of it. I would recommend this story to every teenager."]),
      { icon: "🧩", h: "Paragraph plan", html: "<ol><li><b>Topic sentence</b>: the title and what the story is about.</li><li><b>Supporting sentences</b>: main events and characters.</li><li><b>The lessons</b>: first, second, finally.</li><li><b>Concluding sentence</b>: your opinion or recommendation.</li></ol><p>Count your words (about 100), check spelling and punctuation.</p><p class=\"pg\">📄 Page 46</p>" }] }, [
    ["What is the title of the story in the model?", "The Brave Little Fisherman", "A Story I Read and Its Lessons|Karim and the Pyramid|The Red Sea Monster", "The title is \"{}\"."],
    ["The main character is:", "Karim", "Youssef|Salma|Omar", "The main character is {}."],
    ["Karim lived by the:", "Red Sea", "Nile Delta|Mediterranean only|Western Desert", "Karim lived by the {}."],
    ["What happened while his father was fishing?", "a storm hit", "he caught a whale|he got lost in the desert|nothing", "While his father was fishing, {}."],
    ["Karim used ___ to call for help.", "a radio", "a drum|a letter|a mirror", "Karim used {} to call for help."],
    ["Who rescued the father?", "the coast guard", "Karim alone|a dolphin|the teacher", "{} rescued the father."],
    ["The first lesson is that staying calm helps us:", "think clearly", "sleep|run away|forget", "Staying calm helps us {}."],
    ["The second lesson says asking for help is:", "a strength", "a weakness|shameful|useless", "Asking for help is {}."],
    ["The model says courage means:", "acting wisely in spite of fear", "having no fear at all|being reckless|fighting everyone", "Courage means {}."],
    ["The paragraph should be about ___ words.", "100", "10|1,000|20", "The paragraph should be about {} words."],
    ["The first sentence that introduces the topic is the:", "topic sentence", "concluding sentence|title only|footnote", "The first sentence is the {}."],
    ["The last sentence that gives your opinion is the:", "concluding sentence", "topic sentence|heading|question", "The last sentence is the {}."],
    ["Sentences that give events and details are:", "supporting sentences", "titles|questions|captions", "Events and details are in {}."],
    ["Linking words used for the lessons:", "first, second, finally", "but, so, or|although, because|who, which", "The lessons use {}."],
    ["\"I would recommend this story\" shows the writer's:", "opinion", "address|age|teacher", "This shows the writer's {}."],
    ["\"Panic\" means to:", "suddenly feel very frightened", "relax|laugh|sleep", "To panic means to {}."],
    ["\"Panic\" means to:", "feel sudden fear and lose calm", "lose|ignore|catch", "To panic means to {}."],
    ["\"In spite of\" has the same meaning as:", "despite", "because of|thanks to|so that", "In spite of means {}."],
    ["After writing we should check:", "spelling and punctuation", "the weather|our shoes|the clock only", "After writing we check {}."],
    ["\"while his father was fishing\" uses the:", "past continuous", "present simple|future|passive", "This phrase uses the {}."],
    ["A good paragraph has one:", "main idea", "hundred topics|random list|unrelated sentences", "A good paragraph has one {}."],
    ["The model paragraph was written by:", "Kanz", "Karim|a newspaper|the coast guard", "The model was written by {}."]
  ], [
    ["topic sentence", "the sentence that introduces the main idea"],
    ["supporting sentence", "a sentence that gives details"],
    ["concluding sentence", "the last sentence that sums up"],
    ["recommend", "say something is good and others should try it"],
    ["courage", "acting bravely despite fear"]
  ]);
})();
