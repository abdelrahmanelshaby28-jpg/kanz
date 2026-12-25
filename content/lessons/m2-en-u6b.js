/* m2-en-u6b — First and Second Conditionals + Review 2 */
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
  const PRE = "m2-en-6", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Grammar: First and Second Conditionals (book Unit 6) =====
  lesson(4, { title: "Grammar: First and Second Conditionals", intro: "If I study, I will pass. If I were rich, I would travel the world. Learn the two conditionals and when to use each. 💭",
    sections: [{ icon: "🔤", h: "First conditional: real and possible", html: "<p><b>If + present simple, will + verb</b></p><p><i>If I finish my project, I will show it to the class.</i><br><i>If it rains tomorrow, we will stay at home.</i><br><i>If you don't charge the battery, the phone will stop.</i></p><p>We use it for something that is <b>likely</b> to happen.</p>" },
      { icon: "💭", h: "Second conditional: imaginary or unlikely", html: "<p><b>If + past simple, would + verb</b></p><p><i>If I had a robot, I would ask it to do my homework.</i><br><i>If I were you, I would talk to the teacher.</i><br><i>If we lived on Mars, we would need special suits.</i></p><p>We use it for something <b>imaginary</b>, or very unlikely to happen. With the verb <b>be</b> we usually use <b>were</b> for all persons: <i>If I were…</i></p>" },
      { icon: "⚖️", h: "The difference", html: "<table><tr><td><b>First</b></td><td>If I study hard, I will pass. (possible)</td></tr><tr><td><b>Second</b></td><td>If I studied hard, I would pass. (imaginary, or I don't really study)</td></tr></table><p>In the result clause we can also use <b>can, may, might, could</b>: <i>If you hurry, you might catch the bus.</i></p>" },
      { icon: "⚠️", h: "Common mistakes", html: "<ul><li>Never use <b>will</b> in the if-clause: <i>If I will study…</i> ✗ → <i>If I study…</i> ✓</li><li>Never use <b>would</b> in the if-clause: <i>If I would have time…</i> ✗ → <i>If I had time…</i> ✓</li><li><b>unless</b> = if not: <i>Unless you practise, you won't improve.</i></li><li>When the if-clause comes first, we put a comma after it.</li></ul>" },
      { icon: "💬", h: "Dialogue (written by Kanz)", html: "<p><b>Yara:</b> What will you do if you win the science prize?<br><b>Karim:</b> If I win, I will buy a 3D printer and build a model of our school.<br><b>Yara:</b> And if you had a million pounds?<br><b>Karim:</b> If I had a million pounds, I would build a lab for every school in my town. But that's only a dream!<br><b>Yara:</b> Unless we dream, nothing changes.</p><p class=\"pg\">📄 Page 91</p>" }] }, [
    ["First conditional form:", "if + present simple, will + verb", "if + past simple, would + verb|if + will, present simple|if + would, past simple", "The first conditional is {}."],
    ["Second conditional form:", "if + past simple, would + verb", "if + present simple, will + verb|if + will, would + verb|if + would, present simple", "The second conditional is {}."],
    ["First conditional is used for:", "real, possible situations", "imaginary situations|past events|habits", "The first conditional is for {}."],
    ["Second conditional is used for:", "imaginary or unlikely situations", "real situations|past events|commands", "The second conditional is for {}."],
    ["\"If it rains, we ___ at home.\"", "will stay", "would stay|stayed|stay will", "If it rains, we {} at home."],
    ["\"If I had more time, I ___ more books.\"", "would read", "will read|read will|reads", "If I had more time, I {} more books."],
    ["\"If you heat ice, it ___ .\" (general truth, first form)", "melts", "will melting|would melt|melted", "If you heat ice, it {}."],
    ["\"If I ___ you, I would apologise.\"", "were", "am|will be|would be", "If I {} you, I would apologise."],
    ["In the second conditional, \"be\" is usually:", "were for all persons", "was for all persons|is for all persons|be for all persons", "In the second conditional be is {}."],
    ["\"If she ___ harder, she would pass.\"", "studied", "studies|will study|would study", "If she {} harder, she would pass."],
    ["\"If you don't hurry, you ___ the bus.\"", "will miss", "would miss|missed|miss", "If you don't hurry, you {} the bus."],
    ["\"I would travel the world if I ___ rich.\"", "were", "am|will be|would be", "I would travel the world if I {} rich."],
    ["Which is WRONG in the if-clause?", "will", "present simple|past simple|were", "{} cannot be used in the if-clause."],
    ["\"If I will see him…\" is:", "wrong", "correct|formal|American English", "The sentence is {}."],
    ["\"If I would have a car…\" is:", "wrong", "correct|formal|poetic", "The sentence is {}."],
    ["\"unless\" means:", "if not", "if also|because|so that", "\"unless\" means {}."],
    ["\"___ you practise, you won't improve.\"", "Unless", "If|When|Because", "{} you practise, you won't improve."],
    ["When the if-clause comes first, we use:", "a comma after it", "no punctuation|a question mark|a colon", "We use {}."],
    ["In the result clause of the first conditional we can also use:", "can, may or might", "would or could only|must or should only|will only", "We can also use {}."],
    ["\"If you finish early, you ___ go home.\" (permission)", "can", "would|will not|did", "If you finish early, you {} go home."],
    ["\"If we left now, we ___ catch the early train.\" (possibility)", "might", "will|must|did", "If we left now, we {} catch the early train."],
    ["\"If I ___ a robot, I would ask it to clean my room.\"", "had", "have|will have|would have", "If I {} a robot, I would ask it to clean my room."],
    ["\"If you eat too much sugar, you ___ weight.\"", "will gain", "would gain|gained|gain will", "If you eat too much sugar, you {} weight."],
    ["\"If I knew the answer, I ___ you.\"", "would tell", "will tell|tell|told", "If I knew the answer, I {} you."],
    ["In the dialogue, Karim will buy a 3D printer if he:", "wins the science prize", "loses the prize|leaves school|finds a job", "He will buy it if he {}."],
    ["In the dialogue, Karim would build a lab if he:", "had a million pounds", "won a medal|met a scientist|had a robot", "He would build it if he {}."],
    ["\"Unless we dream, nothing changes\" means:", "if we don't dream, nothing changes", "dreams are useless|we always dream|dreams are dangerous", "It means {}."],
    ["The second conditional can describe:", "an unreal present or future", "a finished past action|a daily habit|an order", "It can describe {}."],
    ["\"If he ___ late again, the teacher will be angry.\"", "is", "were|would be|will be", "If he {} late again, the teacher will be angry."],
    ["\"What ___ you do if you saw a snake?\"", "would", "will|do|did", "What {} you do if you saw a snake?"],
    ["\"If they ___ the map, they wouldn't get lost.\"", "had", "have|will have|has", "If they {} the map, they wouldn't get lost."],
    ["\"If you press this button, the machine ___ .\"", "starts", "would start|started|will starting", "If you press this button, the machine {}."],
    ["A sentence with \"would\" in the result clause usually has:", "a past simple in the if-clause", "a present simple in the if-clause|will in the if-clause|no if-clause", "It usually has {}."]
  ], [
    ["first conditional", "if + present simple, will + verb for real possibilities"],
    ["second conditional", "if + past simple, would + verb for imaginary situations"],
    ["unless", "if not"],
    ["if-clause", "the part of the sentence that begins with if"],
    ["result clause", "the part of the sentence that gives the consequence"]
  ]);

  // ===== 5) Review 2: Units 4-6 =====
  lesson(5, { title: "Review 2: Units 4-6", intro: "Mixed practice on Units 4, 5 and 6: linking words, the present perfect, comparatives, wh- questions, and the two conditionals. 📝",
    sections: [{ icon: "📝", h: "What this review covers", html: "<ul><li><b>Unit 4</b>: although / because / but, the vocabulary of art.</li><li><b>Unit 5</b>: present perfect, comparatives and superlatives, travel vocabulary.</li><li><b>Unit 6</b>: wh- questions, the design process, the first and second conditionals.</li></ul><p>This is consolidation practice, not new material.</p>" },
      { icon: "🔗", h: "Quick reminder", html: "<table><tr><td><b>although</b></td><td>contrast: <i>Although it was raining, we went out.</i></td></tr><tr><td><b>because</b></td><td>reason: <i>I stayed because I was tired.</i></td></tr><tr><td><b>present perfect</b></td><td><i>I have visited three countries.</i></td></tr><tr><td><b>second conditional</b></td><td><i>If I had a car, I would drive to the sea.</i></td></tr></table>" },
      { icon: "🌍", h: "Vocabulary of Units 4-6", html: "<p><b>Art:</b> painting, sculpture, gallery, portrait, exhibition. <b>Travel:</b> ancient, modern, crowded, peaceful, breathtaking. <b>Innovation:</b> invention, design, prototype, improve, community.</p><p class=\"pg\">📄 Page 100</p>" }] }, [
    ["\"___ it was raining, we went out.\"", "Although", "Because|So|Unless", "{} it was raining, we went out."],
    ["\"I stayed ___ I was tired.\"", "because", "although|but|unless", "I stayed {} I was tired."],
    ["\"The exhibition was crowded ___ peaceful.\"", "but", "because|although|so that", "The exhibition was crowded {} peaceful."],
    ["Present perfect is formed with:", "have/has + past participle", "was/were + -ing|do + verb|will + verb", "It is formed with {}."],
    ["\"She ___ never visited the ancient gallery.\"", "has", "have|is|was", "She {} never visited the ancient gallery."],
    ["\"They ___ visited the ancient gallery.\"", "have", "has|are|were", "They {} visited the ancient gallery."],
    ["\"I have ___ visited the ancient gallery.\"", "already", "yet|ago|last week", "I have {} visited the ancient gallery."],
    ["The present perfect of \"improve\" is:", "have/has improved", "improving|improved|will improve", "It is {}."],
    ["Superlative of \"peaceful\":", "the most peaceful", "peacefuler|more peaceful|peacefulest", "peaceful → {}."],
    ["Superlative of \"modern\":", "the most modern", "moderner|more modern|modernest", "modern → {}."],
    ["Comparative of \"crowded\":", "more crowded", "crowdeder|most crowded|crowdedest", "crowded → {}."],
    ["\"The modern gallery is ___ than the ancient one.\" (crowded)", "more crowded", "crowdeder|most crowded|crowdedest", "The modern gallery is {} than the ancient one."],
    ["We use \"the\" before:", "superlatives", "comparatives only|all adjectives|verbs", "We use \"the\" before {}."],
    ["Wh- question word for a person:", "Who", "Where|When|Why", "{} asks about a person."],
    ["Wh- question word for a reason:", "Why", "Who|How|Which", "{} asks about a reason."],
    ["\"___ did you improve the prototype?\" (way)", "How", "Who|Whose|Why", "{} did you improve the prototype?"],
    ["\"___ do you prefer, the ancient sculpture or the modern painting?\"", "Which", "Who|Whose|Why", "{} do you prefer, the ancient sculpture or the modern painting?"],
    ["First conditional: \"If you try, you ___ .\"", "will succeed", "would succeed|succeeded|succeed will", "If you try, you {}."],
    ["Second conditional: \"If I ___ a car, I would drive to the sea.\"", "had", "have|will have|has", "If I {} a car, I would drive to the sea."],
    ["\"If I were you, I ___ improve the design.\"", "would", "will|do|am", "If I were you, I {} improve the design."],
    ["\"Unless you improve the prototype, it ___ work.\"", "won't", "will|would|did", "Unless you improve the prototype, it {} work."],
    ["An exhibition of paintings is held in a:", "gallery", "garage|factory|stadium", "It is held in a {}."],
    ["A painting of a person is a:", "portrait", "landscape|poster|sketch", "It is a {}."],
    ["A place that is very old is:", "ancient", "modern|new|recent", "It is {}."],
    ["A place that is very quiet and calm is:", "peaceful", "crowded|noisy|busy", "It is {}."],
    ["A new thing that someone creates is an:", "invention", "invitation|instruction|invitation card", "It is an {}."],
    ["A first working model of a product is a:", "prototype", "photograph|poster|prototype copy", "It is a {}."],
    ["To make something better is to:", "improve", "remove|repeat|refuse", "It is to {}."],
    ["\"The exhibition was ___ than the gallery.\" (comparative of peaceful)", "more peaceful", "peacefuler than|most peaceful than|peaceful more than", "The exhibition was {} than the gallery."],
    ["\"This is ___ gallery in the community.\" (superlative of crowded)", "the most crowded", "the most crowdeder|more crowded|the crowdedest", "This is {} gallery in the community."],
    ["\"I have ___ three countries.\" (present perfect)", "visited", "visit|visiting|visits", "I have {} three countries."],
    ["\"Portrait\" is a kind of ___ .", "painting", "sculpture|gallery|design", "Portrait is a kind of {}."],
    ["\"If it ___ tomorrow, the trip will be cancelled.\"", "rains", "will rain|rained|would rain", "If it {} tomorrow, the trip will be cancelled."]
  ], [
    ["although", "a linking word that introduces a contrast"],
    ["present perfect", "have/has + past participle for past actions with a present result"],
    ["superlative", "the form of an adjective used to compare three or more things"],
    ["wh- question", "a question beginning with who, what, where, when, why, which or how"],
    ["prototype", "a first working model of a new product"],
    ["conditionals", "sentences with if that describe real or imaginary situations"]
  ]);
})();
