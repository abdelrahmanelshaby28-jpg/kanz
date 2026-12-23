/* m3-en-u6 (built by tools/monoasm.ps1) */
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
  const PRE = "m3-en-6", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) The power of stories =====
  lesson(1, { title: "The power of stories", intro: "Humans have told stories for thousands of years. Why do we love them so much? 📖✨",
    sections: [story("Text (written by Kanz): Why stories matter", [
      "Long before writing was invented, people sat around fires and told stories. Stories helped them remember history, teach lessons and share values with their children.",
      "Scientists say that when we hear a story, our brains become more active than when we read simple facts. We imagine the scenes, feel the characters' emotions and remember the message longer.",
      "That is why teachers, leaders and advertisers use stories. In Egypt, grandparents have always told folk tales that teach children to be honest, brave and kind."]),
      { icon: "🔤", h: "Grammar: relative clauses", html: "<p><b>who</b> for people, <b>which</b> for things, <b>where</b> for places: <i>Grandparents <b>who</b> tell stories… Folk tales <b>which</b> teach values… The village <b>where</b> she grew up…</i></p><p class=\"pg\">📄 Page 86</p>" }] }, [
    ["Long ago, people told stories around:", "fires", "computers|televisions|cars", "People told stories around {}."],
    ["Stories helped people remember:", "history", "phone numbers|passwords|prices", "Stories helped them remember {}."],
    ["When we hear a story our brains become:", "more active", "less active|asleep|empty", "Our brains become {}."],
    ["With stories we imagine the scenes and feel the characters':", "emotions", "weight|height|address", "We feel the characters' {}."],
    ["We remember a story's message:", "longer", "shorter|never|for one second", "We remember the message {}."],
    ["People who use stories include teachers, leaders and:", "advertisers", "robots|plants|machines", "Stories are used by teachers, leaders and {}."],
    ["In Egypt, grandparents have always told:", "folk tales", "news reports|science papers|recipes", "Grandparents tell {}."],
    ["Folk tales teach children to be honest, brave and:", "kind", "rich|famous|lazy", "Folk tales teach children to be {}."],
    ["A traditional story passed down by people is a:", "folk tale", "folk song only|fact sheet|forecast", "A traditional story is a {}."],
    ["The people in a story are the:", "characters", "chapters|captions|covers", "The people in a story are the {}."],
    ["A strong feeling such as joy or fear is an:", "emotion", "election|edition|engine", "A strong feeling is an {}."],
    ["\"Grandparents ___ tell stories are wise.\"", "who", "which|where|whose things", "Grandparents {} tell stories are wise."],
    ["\"Folk tales ___ teach values are important.\"", "which", "who|where|when people", "Folk tales {} teach values are important."],
    ["\"This is the village ___ she grew up.\"", "where", "which|who|whom", "This is the village {} she grew up."],
    ["\"Who\" is used for:", "people", "things|places|times", "\"Who\" is for {}."],
    ["\"Which\" is used for:", "things", "people|places only|times only", "\"Which\" is for {}."],
    ["To form pictures in your mind is to:", "imagine", "imitate|ignore|import", "Forming pictures in your mind is to {}."],
    ["The main lesson of a story is its:", "message", "massage|margin|measure", "The main lesson is the {}."],
    ["Before writing, stories were passed on:", "by speaking", "by email|by printing|by text messages", "Stories were passed on {}."],
    ["The opposite of \"ancient\" is:", "modern", "old|historic|traditional", "The opposite of ancient is {}."],
    ["Advertisers use stories because they:", "are memorable and emotional", "are boring|are short only|cost nothing always", "Advertisers use stories because they {}."],
    ["The main idea of the text:", "why stories are powerful", "how to start a fire|the history of Egypt|advertising prices", "The main idea is {}."]
  ], [
    ["folk tale", "a traditional story passed down"],
    ["character", "a person or animal in a story"],
    ["message", "the main lesson of a story"],
    ["imagine", "to form pictures in your mind"],
    ["relative clause", "a clause starting with who, which or where"]
  ]);

  // ===== 2) Story elements =====
  lesson(2, { title: "Story elements", intro: "Every good story has characters, a setting, a plot, a conflict and a resolution. 🎭",
    sections: [story("Story (written by Kanz): The lost key", [
      "On a windy evening in old Cairo, a young boy named Ziad found an old key near the Khan el-Khalili market. An elderly lady was crying nearby because she had lost the key to her shop.",
      "Ziad had a choice: keep the beautiful key or find its owner. He decided to ask the shopkeepers until he reached the lady.",
      "The lady's sons lived far from their mother, so she was alone. To thank Ziad, she gave him a small lantern and invited him to visit her shop every week. They became good friends."]),
      { icon: "🎭", h: "Story elements", html: "<ul><li><b>Characters</b>: Ziad, the elderly lady.</li><li><b>Setting</b>: old Cairo, a windy evening.</li><li><b>Plot</b>: the events in order.</li><li><b>Conflict</b>: the problem or choice (keep the key or return it).</li><li><b>Climax</b>: the most exciting point.</li><li><b>Resolution</b>: how the problem ends.</li><li><b>Theme</b>: the big idea (honesty).</li></ul><p class=\"pg\">📄 Page 88</p>" }] }, [
    ["The story takes place in:", "old Cairo", "Alexandria|Aswan|London", "The story is set in {}."],
    ["The time of the story is a ___ evening.", "windy", "snowy|sunny|rainy", "It was a {} evening."],
    ["Ziad found an old:", "key", "coin|ring|map", "Ziad found an old {}."],
    ["Ziad found it near the ___ market.", "Khan el-Khalili", "Attaba|fish|flower", "He found it near the {} market."],
    ["The elderly lady had lost the key to her:", "shop", "car|house in Aswan|box", "She lost the key to her {}."],
    ["Ziad's choice was to keep the key or:", "find its owner", "sell it|throw it away|hide it", "His choice was to keep it or {}."],
    ["To find the owner, Ziad asked the:", "shopkeepers", "police only|teachers|tourists", "He asked the {}."],
    ["The lady was alone because her sons:", "lived far from their mother", "were at school|were sick|were in the shop", "She was alone because her sons {}."],
    ["To thank Ziad, the lady gave him a small:", "lantern", "car|book|cake", "She gave him a small {}."],
    ["At the end, Ziad and the lady became:", "good friends", "enemies|business partners|strangers", "They became {}."],
    ["The time and place of a story is the:", "setting", "plot|theme|conflict", "Time and place make the {}."],
    ["The sequence of events in a story is the:", "plot", "setting|character|title", "The events make the {}."],
    ["The main problem or struggle in a story is the:", "conflict", "resolution|setting|theme", "The problem is the {}."],
    ["How the problem is solved at the end is the:", "resolution", "conflict|climax|setting", "The solution is the {}."],
    ["The most exciting or important moment of a story is the:", "climax", "climate|clue|close", "The most exciting moment is the {}."],
    ["The big idea or lesson of a story is its:", "theme", "team|time|title only", "The big idea is its {}."],
    ["The theme of \"The lost key\" is:", "honesty", "greed|fear|laziness", "The theme is {}."],
    ["The conflict in \"The lost key\" is Ziad's choice between:", "keeping the key and returning it", "two schools|two friends|two markets", "The conflict is between {}."],
    ["\"The lady's sons lived ___ their mother.\"", "far from", "far to|away at|close of", "Her sons lived {} their mother."],
    ["\"She had lost the key.\" This is the:", "past perfect", "present simple|future|imperative", "\"had lost\" is the {}."],
    ["An old woman is an ___ lady.", "elderly", "early|easy|empty", "An old woman is an {} lady."],
    ["Ziad's character can be described as:", "honest and kind", "greedy|lazy|rude", "Ziad is {}."]
  ], [
    ["setting", "the time and place of a story"],
    ["plot", "the events of a story in order"],
    ["conflict", "the main problem in a story"],
    ["resolution", "how the problem ends"],
    ["theme", "the big idea of a story"]
  ]);

  // ===== 3) Telling my own story =====
  lesson(3, { title: "Telling my own story", intro: "Everyone has a story worth telling. Let's plan and write a short personal narrative! ✍️",
    sections: [story("Model narrative (written by Kanz): My first train journey alone", [
      "I will never forget the day I travelled alone by train from Cairo to Alexandria to visit my aunt. I was thirteen and very nervous.",
      "When I got on the train, I realised I had left my ticket at home! My heart was beating fast. Then a kind ticket inspector listened to me, called my father and let me pay again on the train.",
      "When I arrived, my aunt hugged me and laughed. That day I learnt to check my bag twice, and I also learnt that asking for help is a strength, not a weakness."]),
      { icon: "🧩", h: "Planning a narrative", html: "<ol><li><b>Beginning</b>: introduce when, where and who.</li><li><b>Middle</b>: the problem and what happened.</li><li><b>Climax</b>: the most exciting moment.</li><li><b>End</b>: how it was solved and what you learnt.</li></ol><p>Use time words (<i>when, then, suddenly, finally</i>), feelings and the first person (<i>I</i>).</p><p class=\"pg\">📄 Page 90</p>" }] }, [
    ["The writer travelled by train from Cairo to:", "Alexandria", "Aswan|Luxor|Port Said", "The writer travelled to {}."],
    ["The writer was going to visit his:", "aunt", "uncle|grandfather|teacher", "He was visiting his {}."],
    ["The writer was ___ years old.", "thirteen", "ten|sixteen|eighteen", "He was {} years old."],
    ["At first the writer felt very:", "nervous", "bored|calm|angry", "He felt very {}."],
    ["On the train he realised he had left his ___ at home.", "ticket", "phone|bag|jacket", "He had left his {} at home."],
    ["The person who helped him was a kind ticket:", "inspector", "seller only|driver|passenger", "A kind ticket {} helped him."],
    ["The inspector called the writer's:", "father", "aunt|teacher|friend", "The inspector called his {}."],
    ["When he arrived, his aunt:", "hugged him and laughed", "shouted at him|didn't come|was angry", "His aunt {}."],
    ["The writer learnt to check his bag:", "twice", "never|once a year|after travelling", "He learnt to check his bag {}."],
    ["The writer learnt that asking for help is:", "a strength", "a weakness|a crime|useless", "Asking for help is {}."],
    ["A story about something that happened to you is a personal:", "narrative", "newspaper|notice|number", "A story about your life is a personal {}."],
    ["A personal narrative is usually written in the:", "first person (I)", "third person only|second person (you)|passive only", "It is written in the {}."],
    ["The beginning of a narrative introduces:", "when, where and who", "the lesson learnt|the ending|the climax", "The beginning introduces {}."],
    ["The end of a narrative tells:", "how it was solved and what you learnt", "the setting only|the characters' names only|the title", "The end tells {}."],
    ["\"I realised I ___ my ticket at home.\" (leave, past perfect)", "had left", "have left|leave|was leaving", "I realised I {} my ticket at home."],
    ["\"My heart ___ fast.\" (beat, past continuous)", "was beating", "beats|is beating|beaten", "My heart {} fast."],
    ["\"___, the inspector smiled.\" (sudden event)", "Suddenly", "Usually|Yesterday always|Never", "{}, the inspector smiled."],
    ["A person who checks tickets on a train is an:", "inspector", "instructor|investor|inventor", "A ticket checker is an {}."],
    ["To become aware of something is to:", "realise", "relax|rely|recall only", "Becoming aware is to {}."],
    ["The opposite of \"nervous\" is:", "calm", "worried|anxious|scared", "The opposite of nervous is {}."],
    ["The climax of the narrative is when the writer:", "found he had no ticket", "arrived in Alexandria|hugged his aunt|bought a snack", "The climax is when he {}."],
    ["The main idea of the narrative:", "a scary journey that taught a lesson", "the history of trains|how to buy a ticket online|a holiday by the sea", "The main idea is {}."]
  ], [
    ["narrative", "a story of events"],
    ["first person", "writing with I and we"],
    ["climax", "the most exciting moment"],
    ["inspector", "a person who checks tickets"],
    ["time words", "words like then, suddenly, finally"]
  ]);
})();
