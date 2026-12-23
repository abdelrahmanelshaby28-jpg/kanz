/* m3-en-u6b — Reported Speech + Review 2 */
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
  // ===== 4) Grammar: Reported Speech (book Unit 6) =====
  lesson(4, { title: "Grammar: Reported Speech", intro: "\"I am tired,\" he said. → He said he was tired. Learn how to report what people say. 🗣️",
    sections: [{ icon: "🔤", h: "say and tell", html: "<p><b>say</b> + (that) + sentence: <i>He said (that) he was tired.</i><br><b>tell</b> + <b>person</b> + (that) + sentence: <i>He told me (that) he was tired.</i></p><p>Never say <i>He said me</i> ✗.</p>" },
      { icon: "⏪", h: "Tense backshift", html: "<table><tr><td>present simple</td><td>→ past simple</td></tr><tr><td>present continuous</td><td>→ past continuous</td></tr><tr><td>past simple</td><td>→ past perfect</td></tr><tr><td>will</td><td>→ would</td></tr><tr><td>can</td><td>→ could</td></tr><tr><td>may</td><td>→ might</td></tr><tr><td>must</td><td>→ had to</td></tr></table><p><i>\"I am busy,\" she said. → She said she was busy.</i><br><i>\"I will help you,\" he said. → He said he would help me.</i></p>" },
      { icon: "🕐", h: "Time and place changes", html: "<ul><li>now → then</li><li>today → that day</li><li>tomorrow → the next day</li><li>yesterday → the day before</li><li>here → there</li><li>this → that, these → those</li></ul>" },
      { icon: "❓", h: "Reported questions and commands", html: "<p><b>Questions</b>: no inversion, use <b>if / whether</b> for yes/no questions, keep the wh- word:<br><i>\"Are you ready?\" → She asked if I was ready.</i><br><i>\"Where do you live?\" → He asked where I lived.</i></p><p><b>Commands and requests</b>: <b>told / asked</b> + person + <b>to</b> + verb:<br><i>\"Close the door.\" → She told me to close the door.</i><br><i>\"Please don't be late.\" → He asked us not to be late.</i></p>" },
      { icon: "💬", h: "Dialogue (written by Kanz)", html: "<p><b>Direct:</b> \"I'm going to the library tomorrow,\" said Mona. \"Can you come with me? Don't forget your card.\"<br><b>Reported:</b> Mona said she was going to the library the next day. She asked if I could come with her, and she told me not to forget my card.</p><p class=\"pg\">📄 Page 89</p>" }] }, [
    ["Reported speech tells us what someone:", "said, without quoting the exact words", "will say|wrote in a book|thinks quietly", "Reported speech tells what someone {}."],
    ["\"I am tired,\" he said. → He said he ___ tired.", "was", "is|has been|were", "He said he {} tired."],
    ["\"I will help you,\" she said. → She said she ___ help me.", "would", "will|can|did", "She said she {} help me."],
    ["\"I can swim,\" he said. → He said he ___ swim.", "could", "can|will|would can", "He said he {} swim."],
    ["\"I may come,\" she said. → She said she ___ come.", "might", "may|will|can", "She said she {} come."],
    ["\"You must go,\" he said. → He said I ___ go.", "had to", "must|have to|would must", "He said I {} go."],
    ["Present continuous in direct speech becomes:", "past continuous", "present simple|past perfect|future", "\"I am working\" → he was working."],
    ["Past simple in direct speech usually becomes:", "past perfect", "present perfect|past continuous|present simple", "Past simple → {}."],
    ["\"say\" is followed by:", "a clause, without a person", "a person only|to + verb|the -ing form", "\"say\" is followed by {}."],
    ["\"tell\" is followed by:", "a person, then a clause", "a clause only|to + verb|nothing", "\"tell\" is followed by {}."],
    ["\"He said me he was tired\" is:", "wrong", "correct|formal|rare", "The sentence is {}."],
    ["\"now\" in reported speech becomes:", "then", "now|today|soon", "\"now\" → {}."],
    ["\"today\" becomes:", "that day", "this day|now|the day before", "\"today\" → {}."],
    ["\"tomorrow\" becomes:", "the next day", "today|yesterday|that day", "\"tomorrow\" → {}."],
    ["\"yesterday\" becomes:", "the day before", "the next day|today|then", "\"yesterday\" → {}."],
    ["\"here\" becomes:", "there", "where|then|that", "\"here\" → {}."],
    ["\"this\" becomes:", "that", "these|then|there", "\"this\" → {}."],
    ["In reported questions there is:", "no inversion", "inversion|a question mark|no verb", "Reported questions have {}."],
    ["Yes/no questions are reported with:", "if or whether", "that|what|which", "They are reported with {}."],
    ["\"Are you ready?\" → She asked ___ I was ready.", "if", "that|what|do", "She asked {} I was ready."],
    ["\"Where do you live?\" → He asked where I ___ .", "lived", "live|do live|living", "He asked where I {}."],
    ["\"Close the door.\" → She told me ___ the door.", "to close", "close|closing|closed", "She told me {} the door."],
    ["\"Please don't be late.\" → He asked us ___ late.", "not to be", "to not be|don't be|not being", "He asked us {} late."],
    ["Reported commands use:", "told/asked + person + to + verb", "said + to + verb|tell + verb|ask + verb only", "They use {}."],
    ["\"I'm going to the library tomorrow\" → Mona said she ___ to the library the next day.", "was going", "is going|goes|will go", "Mona said she {} to the library the next day."],
    ["In the dialogue, Mona asked if I ___ come with her.", "could", "can|will|may", "She asked if I {} come with her."],
    ["In the dialogue, Mona told me ___ my card.", "not to forget", "to not forget|don't forget|not forgetting", "She told me {} my card."],
    ["When the reporting verb is in the past, the tenses usually:", "move one step back", "stay the same|move forward|disappear", "The tenses {}."],
    ["\"I have finished,\" he said. → He said he ___ finished.", "had", "has|have|was", "He said he {} finished."],
    ["Reported speech is used to:", "pass on what someone said", "give orders only|ask a direct question|write a story", "It is used to {}."],
    ["\"Do you like coffee?\" → He asked me ___ I liked coffee.", "whether", "that|which|what", "He asked me {} I liked coffee."]
  ], [
    ["reported speech", "the way we tell someone what another person said"],
    ["backshift", "moving the tense one step back in reported speech"],
    ["say / tell", "say + clause, tell + person + clause"],
    ["whether", "a word like if, used to report yes/no questions"],
    ["reported command", "told or asked + person + to + verb"]
  ]);

  // ===== 5) Review 2: Units 4-6 =====
  lesson(5, { title: "Review 2: Units 4-6", intro: "Mixed practice on Units 4, 5 and 6: screen time, design thinking, stories, relative clauses and reported speech. 📝",
    sections: [{ icon: "📝", h: "What this review covers", html: "<ul><li><b>Unit 4</b>: quantifiers, imperatives and must/mustn't, -ed and -ing adjectives, vocabulary of screen time.</li><li><b>Unit 5</b>: sequencing and purpose linkers, past simple and past continuous, vocabulary of design thinking.</li><li><b>Unit 6</b>: relative clauses, story elements, reported speech, vocabulary of stories.</li></ul><p>This is consolidation practice, not new material.</p>" },
      { icon: "🔗", h: "Quick reminder", html: "<table><tr><td><b>relative clauses</b></td><td><i>The boy who won the prize is my cousin.</i></td></tr><tr><td><b>purpose</b></td><td><i>I went out to buy a book.</i> / <i>so that I could…</i></td></tr><tr><td><b>-ed / -ing</b></td><td><i>I am bored. The film is boring.</i></td></tr><tr><td><b>reported speech</b></td><td><i>He said he was tired.</i></td></tr></table>" },
      { icon: "🌍", h: "Vocabulary of Units 4-6", html: "<p><b>Screen time:</b> screen, habit, limit, balance, attention, notification. <b>Design:</b> problem, solution, prototype, test, improve, step. <b>Stories:</b> character, setting, plot, ending, narrator, theme.</p><p class=\"pg\">📄 Page 100</p>" }] }, [
    ["\"There aren't ___ hours in the day.\" (countable)", "many", "much|a little|a great deal", "There aren't {} hours in the day."],
    ["\"Don't spend too ___ time on your phone.\" (uncountable)", "much", "many|a few|several", "Don't spend too {} time on your phone."],
    ["\"You ___ use your phone while driving.\" (not allowed)", "mustn't", "don't have to|needn't|should", "You {} use your phone while driving."],
    ["\"___ your phone off during the lesson.\" (imperative)", "Turn", "Turning|To turn|Turns", "{} your phone off during the lesson."],
    ["\"The lesson was ___ , so I fell asleep.\" (-ing)", "boring", "bored|bore|boredom", "The lesson was {}."],
    ["\"I was ___ , so I went out.\" (-ed)", "bored", "boring|bore|boredom", "I was {}, so I went out."],
    ["\"The news was ___ ; everybody was shocked.\" (-ing)", "surprising", "surprised|surprise|surprisingly", "The news was {}."],
    ["-ed adjectives describe:", "how a person feels", "what causes a feeling|an action|a place", "-ed adjectives describe {}."],
    ["-ing adjectives describe:", "the thing that causes the feeling", "how a person feels|a past action|a rule", "-ing adjectives describe {}."],
    ["\"First, then, finally\" are used for:", "sequencing", "purpose|contrast|comparison", "They are used for {}."],
    ["\"I went to the shop ___ buy some bread.\" (purpose)", "to", "for|so|because", "I went to the shop {} buy some bread."],
    ["\"She spoke slowly ___ everyone could understand.\"", "so that", "because|although|unless", "She spoke slowly {} everyone could understand."],
    ["\"He ___ TV when the phone rang.\"", "was watching", "watched|watches|is watching", "He {} TV when the phone rang."],
    ["\"They ___ the project last week.\"", "finished", "finish|are finishing|finishes", "They {} the project last week."],
    ["\"The girl ___ won the prize is my cousin.\" (relative pronoun for a person)", "who", "which|whose|where", "The girl {} won the prize is my cousin."],
    ["\"The book ___ I read was interesting.\" (relative pronoun for a thing)", "which", "who|whose|when", "The book {} I read was interesting."],
    ["\"The house ___ roof is red is ours.\"", "whose", "who|which|where", "The house {} roof is red is ours."],
    ["\"This is the school ___ I studied.\" (place)", "where", "which|who|whose", "This is the school {} I studied."],
    ["\"I'm tired,\" he said. → He said he ___ tired.", "was", "is|has been|were", "He said he {} tired."],
    ["\"I will come,\" she said. → She said she ___ come.", "would", "will|can|did", "She said she {} come."],
    ["\"Where do you live?\" → He asked where I ___ .", "lived", "live|do live|living", "He asked where I {}."],
    ["\"Open the window.\" → She told me ___ the window.", "to open", "open|opening|opened", "She told me {} the window."],
    ["The people in a story are its:", "characters", "settings|plot|theme", "They are its {}."],
    ["The place and time of a story is its:", "setting", "plot|character|narrator", "It is its {}."],
    ["The events of a story are its:", "plot", "setting|character|title", "They are its {}."],
    ["The person who tells a story is the:", "narrator", "character|reader|author only", "It is the {}."],
    ["The main idea or lesson of a story is its:", "theme", "plot|setting|ending", "It is its {}."],
    ["The time you spend looking at a screen is your:", "screen time", "free time|bedtime|playtime", "It is your {}."],
    ["A first model of a design is a:", "prototype", "photo|poster|plan only", "It is a {}."],
    ["\"___ you mind closing the door?\" (polite request)", "Would", "Do|Are|Will", "{} you mind closing the door?"],
    ["\"You ___ take a break every hour.\" (advice)", "should", "mustn't|needn't|had better not", "You {} take a break every hour."]
  ], [
    ["relative clause", "a clause that gives more information about a noun, using who, which, whose or where"],
    ["-ed adjective", "an adjective that says how a person feels"],
    ["-ing adjective", "an adjective that says what causes a feeling"],
    ["reported speech", "the way we tell someone what another person said"],
    ["setting", "the place and time in which a story happens"],
    ["prototype", "a first working model of a design"]
  ]);
})();
