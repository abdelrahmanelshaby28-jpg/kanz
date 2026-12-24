/* m2-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "m2-en-1", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Meet Gen Alpha =====
  lesson(1, { title: "Meet Gen Alpha", intro: "Gen Alpha are the children born from about 2010 to the mid-2020s — the first generation to grow up with smartphones from birth! 📱👧",
    sections: [story("Text (written by Kanz): Who are Gen Alpha?", [
      "Gen Alpha are the children of Millennials. They were born from around 2010 to the mid-2020s, the same years the iPad and smart speakers appeared.",
      "Many of them learn to swipe a screen before they can read. They watch short videos, play online games and talk to voice assistants.",
      "Experts say Gen Alpha are creative, curious and fast learners. But they also need to balance screen time with outdoor play, reading and real conversations.",
      "Parents and teachers are trying to help them use technology wisely, not let it control their lives."]),
      { icon: "🔤", h: "Useful words", html: "<p><b>generation</b>, <b>digital native</b>, <b>screen time</b>, <b>balance</b>, <b>creative</b>, <b>curious</b>, <b>voice assistant</b>, <b>represent</b>.</p><p class=\"pg\">📄 Page 14</p>" }] }, [
    ["Gen Alpha were born from around:", "2010 to the mid-2020s", "1980 to 1995|1946 to 1964|1997 to 2009", "Gen Alpha were born from around {}."],
    ["Gen Alpha are the children of:", "Millennials", "Baby Boomers|Gen Alpha|their grandparents only", "Gen Alpha are the children of {}."],
    ["Many Gen Alpha children learn to ___ before they can read.", "swipe a screen", "drive a car|write novels|cook dinner", "Many learn to {} before they can read."],
    ["Experts describe Gen Alpha as creative and:", "curious", "lazy|bored|slow", "Gen Alpha are creative and {}."],
    ["Gen Alpha need to balance screen time with:", "outdoor play and reading", "more screen time|no sleep|only games", "They should balance screen time with {}."],
    ["A person who grows up using technology from birth is a:", "digital native", "digital tourist|robot|programmer", "Someone who grows up with technology is a {}."],
    ["The amount of time you spend looking at screens is:", "screen time", "free time|bedtime|lunch time", "Time spent on screens is {}."],
    ["\"Balance\" here means:", "a healthy mix of activities", "doing only one thing|a weighing machine|falling down", "Balance means {}."],
    ["Software you talk to, like a smart speaker, is a:", "voice assistant", "printer|keyboard|calculator", "Software you talk to is a {}."],
    ["Parents want children to use technology:", "wisely", "all day|never|carelessly", "Parents want children to use technology {}."],
    ["People born in the same period make a:", "generation", "family tree|class only|team", "People born in the same period form a {}."],
    ["The opposite of \"creative\" is:", "unimaginative", "inventive|artistic|original", "The opposite of creative is {}."],
    ["The opposite of \"wisely\" is:", "foolishly", "cleverly|carefully|sensibly", "The opposite of wisely is {}."],
    ["\"Gen Alpha ___ short videos.\" (like, present simple)", "like", "likes|liking|is like", "Gen Alpha {} short videos."],
    ["\"They ___ online games and talk to voice assistants.\" (play)", "play", "plays|playing|is play", "They {} online games and talk to voice assistants."],
    ["\"They ___ voice assistants to ask questions.\" (use)", "use", "uses|using|is use", "They {} voice assistants."],
    ["Funny pictures or videos shared online are:", "memes", "maps|menus|meals", "Funny pictures shared online are {}."],
    ["Gen Alpha are fast:", "learners", "sleepers|runners only|eaters", "Gen Alpha are fast {}."],
    ["Technology should not ___ children's lives.", "control", "help|improve|support", "Technology should not {} their lives."],
    ["\"Curious\" means:", "wanting to learn and know things", "afraid|tired|angry", "Curious means {}."],
    ["The tablet that appeared in 2010 was the:", "iPad", "radio|typewriter|cassette", "The tablet from 2010 was the {}."],
    ["To \"represent\" something means to:", "stand for it", "forget it|break it|hide it", "To represent means to {}."]
  ], [
    ["generation", "people born in the same period"],
    ["digital native", "someone who grows up using technology"],
    ["screen time", "time spent looking at screens"],
    ["balance", "a healthy mix of activities"],
    ["curious", "wanting to learn about things"]
  ]);

  // ===== 2) Gen Alpha's digital life (present simple vs present continuous) =====
  lesson(2, { title: "Gen Alpha's digital life", intro: "We use the present simple for habits and the present continuous for things happening now. ⏰📱",
    sections: [{ icon: "⏰", h: "Present simple", html: "<p>Habits, routines and facts: <i>She <b>checks</b> her messages every morning. Gen Alpha <b>use</b> tablets at school.</i></p><p>Time words: <b>always, usually, often, every day, on Fridays</b>.</p>" },
      { icon: "▶️", h: "Present continuous", html: "<p>Actions happening now or around now: am / is / are + verb-ing. <i>He <b>is watching</b> a video now. They <b>are playing</b> tennis this week.</i></p><p>Time words: <b>now, at the moment, right now, this week, Look!, Listen!</b></p><p>Also for fixed future plans: <i>I <b>am travelling</b> next week.</i></p><p class=\"pg\">📄 Page 16</p>" }, { icon: "📘", h: "Language in Use — page 17", html: "<p><b>Language in Use</b> — page 17:</p><p>6) Read the following sentences in the present continuous form: 1. I am not watching TV now. 2. The baby is sleeping. 3. The students are studying now. 4. Look! The birds are flying in the sky.</p><p>7) Complete the following sentences using the present continuous form of the verb in brackets: 1. He (write) his posts in English now. 2. Now, they (do) a new project on how to use the internet safely. 3. Look! Many children (read) in the library. 4. Nader (volunteer) to help his classmates today. 5. The ship (sail) on Monday next week. It is arranged.</p><p><b>Tip</b>: We use the present continuous to talk about: actions happening right now; temporary actions; future arrangements: they are actions that are already arranged and confirmed. Rule: Subject + am/is/are + verb + ing + future time expression. Ex.: I am traveling to Luxor tomorrow at 9 p.m. Time adverbs: now, at the moment, today, this week, right now, next (month).</p><p>9) Find the mistakes in the underlined words and correct them: 1. He plays online games next week. 2. Rahma eats apples at the moment. 3. Ali doesn't visit his cousins at this moment. 4. Listen! The children are sing in their room.</p>" }] }, [
    ["\"He ___ his posts in English now.\" (write)", "is writing", "writes|write|is write", "He {} his posts in English now."],
    ["\"The baby ___ now.\" (sleep)", "is sleeping", "sleeps|sleep|is sleep", "The baby {} now."],
    ["\"She ___ her messages every morning.\" (check)", "checks", "check|is checking|checking", "She {} her messages every morning."],
    ["\"Nader ___ to help his classmates today.\" (volunteer)", "is volunteering", "volunteers|volunteer|is volunteer", "Nader {} to help his classmates today."],
    ["\"This week, they ___ tennis.\"", "are playing", "are play|plays|is playing", "This week, they {} tennis."],
    ["\"Look! Many children ___ in the library.\" (read)", "are reading", "read|reads|is reading", "Look! Many children {} in the library."],
    ["\"I ___ to Luxor tomorrow at 9 p.m.\" (fixed plan)", "am traveling", "travels|traveled|is travel", "I {} to Luxor tomorrow at 9 p.m."],
    ["\"Gen Alpha ___ tablets at school.\" (fact)", "use", "are use|uses|is using", "Gen Alpha {} tablets at school."],
    ["\"Listen! The children ___ in their room.\" (sing)", "are singing", "sing|sings|is singing", "Listen! The children {} in their room."],
    ["\"She usually ___ to school by bus.\"", "goes", "is going|go|going", "She usually {} to school by bus."],
    ["We use the present simple for:", "habits and facts", "actions happening now|past actions|future guesses only", "The present simple is for {}."],
    ["We use the present continuous for:", "actions happening now", "habits|facts only|finished past actions", "The present continuous is for {}."],
    ["A time word for the present continuous:", "at the moment", "every day|usually|on Fridays", "{} goes with the present continuous."],
    ["A time word for the present simple:", "every morning", "right now|at the moment|Look!", "{} goes with the present simple."],
    ["Correct the mistake: \"He is done a new project right now.\"", "He is doing a new project right now.", "He does a new project right now.|He done a new project right now.|He is do a new project right now.", "The correct sentence is: {}"],
    ["Correct the mistake: \"Rahma eats apples at the moment.\"", "Rahma is eating apples at the moment.", "Rahma eat apples at the moment.|Rahma is eat apples at the moment.|Rahma eating apples at the moment.", "The correct sentence is: {}"],
    ["\"The ship ___ on Monday next week. It is arranged.\" (sail)", "is sailing", "sails|sail|is sail", "The ship {} on Monday next week."],
    ["\"___ the baby ___ now?\" (sleep)", "Is … sleeping", "Do … sleep|Are … sleeping|Does … sleep", "{} the baby {} now?"],
    ["\"___ she ___ video games every day?\"", "Does … play", "Is … playing|Do … play|Are … playing", "{} video games every day?"],
    ["\"Ali ___ his cousins at this moment.\" (not visit)", "doesn't visit", "isn't visiting|don't visit|not visits", "Ali {} his cousins at this moment."],
    ["\"The students ___ now.\" (study)", "are studying", "study|studies|is studying", "The students {} now."],
    ["\"Gen Alpha rarely ___ a day without technology.\"", "spend", "spends|are spending|spending", "Gen Alpha rarely {} a day without technology."]
  ], [
    ["present simple", "tense for habits, routines and facts"],
    ["present continuous", "am/is/are + verb-ing for actions now"],
    ["routine", "things you do regularly"],
    ["at the moment", "now"],
    ["stative verb", "a verb like know or like, not usually in -ing"]
  ]);

  // ===== 3) The digital bridge: summary writing =====
  lesson(3, { title: "The digital bridge: summary writing", intro: "Gen Z and Gen Alpha can build a bridge between generations — and you can learn to summarise texts in five sentences! 🌉✍️",
    sections: [story("Text (written by Kanz): The digital bridge", [
      "Gen Z (born around 1997–2009) remember life before smartphones were everywhere. Gen Alpha have never known a world without them.",
      "Older siblings from Gen Z can teach Gen Alpha online safety and good habits. In return, Gen Alpha often discover new apps and tools first.",
      "Grandparents also join the bridge: children help them make video calls, and grandparents share stories, values and life experience.",
      "When generations learn from each other, technology brings families closer instead of pushing them apart."]),
      { icon: "✍️", h: "How to write a five-sentence summary", html: "<ol><li>Read the text twice and find the <b>main idea</b>.</li><li>Sentence 1: the topic. Sentences 2–4: the key points. Sentence 5: the conclusion.</li><li>Use <b>your own words</b>; don't copy whole sentences.</li><li>Leave out small details, examples and opinions.</li><li>Use linking words: <i>first, also, in addition, finally</i>.</li></ol><p class=\"pg\">📄 Page 18</p>" }] }, [
    ["Gen Z were born around:", "1997 to 2009", "2010 to 2025|1946 to 1964|1980 to 1996", "Gen Z were born around {}."],
    ["Gen Z can teach Gen Alpha:", "online safety and good habits", "how to stop using phones forever|nothing|only games", "Gen Z can teach Gen Alpha {}."],
    ["Gen Alpha often discover ___ first.", "new apps and tools", "old books|radio stations|typewriters", "Gen Alpha often discover {} first."],
    ["Children help grandparents to:", "make video calls", "drive cars|cook dinner|build houses", "Children help grandparents {}."],
    ["Grandparents share:", "stories, values and experience", "passwords|video games|homework answers", "Grandparents share {}."],
    ["The main idea of the text is that generations can:", "learn from each other", "never understand each other|avoid technology|stop talking", "The main idea: generations can {}."],
    ["When generations learn from each other, technology brings families:", "closer", "apart|nowhere|into trouble", "Technology brings families {}."],
    ["A short version of a text in your own words is a:", "summary", "title|dictionary|quiz", "A short version in your own words is a {}."],
    ["The first sentence of a summary gives the:", "topic", "conclusion|small details|author's address", "The first sentence gives the {}."],
    ["The last sentence of a summary gives the:", "conclusion", "topic|title|examples", "The last sentence gives the {}."],
    ["In a summary we should leave out:", "small details and examples", "the main idea|key points|the topic", "In a summary we leave out {}."],
    ["In a summary we should use:", "our own words", "the exact text|a different language|no verbs", "In a summary we use {}."],
    ["Before summarising, we should read the text:", "twice", "never|backwards|only the title", "Read the text {} before summarising."],
    ["A linking word to add a point:", "in addition", "finally|first|because", "{} adds a point."],
    ["A linking word for the last point:", "finally", "first|also|in addition", "{} introduces the last point."],
    ["A bridge here is a word for a:", "connection between people", "river|road for cars|game", "A bridge here means a {}."],
    ["\"Sibling\" means a:", "brother or sister", "cousin|teacher|neighbour", "A sibling is a {}."],
    ["The opposite of \"closer\" is:", "further apart", "nearer|together|tighter", "The opposite of closer is {}."],
    ["\"Discover\" means to:", "find something new", "lose|forget|break", "To discover means to {}."],
    ["\"Values\" in the text means:", "important beliefs about right and wrong", "prices|numbers|coins", "Values means {}."],
    ["\"Gen Alpha ___ never known a world without smartphones.\"", "have", "has|is|are", "Gen Alpha {} never known a world without smartphones."],
    ["A good five-sentence summary is:", "short, clear and in your own words", "long and copied|full of examples|written in note form only", "A good summary is {}."]
  ], [
    ["summary", "a short version of a text in your own words"],
    ["main idea", "what the text is mostly about"],
    ["conclusion", "the final point or result"],
    ["sibling", "a brother or sister"],
    ["linking word", "a word that joins ideas, like also"]
  ]);
})();
