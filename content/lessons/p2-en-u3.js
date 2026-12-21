/* p2-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "p2-en-3", EN = true;
  const pic = t => `<span style="font-size:1.5em">${t}</span>`;
  lesson(1, { title: "Classroom actions", intro: "Stand up! Sit down! Open your book! Let's learn classroom actions. 🧍📖",
    sections: [{ icon: "🧍", h: "Action words", html: "<p>stand up – sit down – open your book – close your book – listen – look – write – read – draw – raise your hand – be quiet</p>" }] }, [
    ["When the teacher says \"Stand up\", we:", "stand", "sit|sleep|run out", "When the teacher says \"Stand up\", we {}."],
    ["When the teacher says \"Sit down\", we:", "sit on our chairs", "jump|run|stand on the desk", "When the teacher says \"Sit down\", we {}."],
    ["\"____ your book\" (make it open)", "Open", "Close|Eat|Throw", "{} your book."],
    ["\"____ your book\" (shut it)", "Close", "Open|Read|Draw", "{} your book."],
    ["We ____ with our ears.", "listen", "look|write|draw", "We {} with our ears."],
    ["We ____ with our eyes.", "look", "listen|smell|taste", "We {} with our eyes."],
    [`What is she doing? ${pic("✍️")}`, "writing", "sleeping|swimming|eating", "✍️ She is {}."],
    [`What is he doing? ${pic("📖")}`, "reading", "jumping|singing|running", "📖 He is {}."],
    [`What is she doing? ${pic("🎨")}`, "drawing", "reading|cooking|swimming", "🎨 She is {}."],
    ["When we want to answer, we:", "raise our hand", "shout|clap|leave", "When we want to answer, we {}."],
    ["\"Be ____!\" means don't make noise.", "quiet", "loud|fast|late", "Be {}!"],
    ["The opposite of \"open\" is:", "close", "read|write|look", "The opposite of open is {}."],
    ["The opposite of \"stand up\" is:", "sit down", "jump|run|go out", "The opposite of stand up is {}."],
    ["\"Please ____ the door.\" (make it shut)", "close", "eat|draw|read", "Please {} the door."],
    ["\"Look ____ the board.\"", "at", "in|on|under", "Look {} the board."],
    ["\"Listen ____ the teacher.\"", "to", "at|on|in", "Listen {} the teacher."],
    ["We write with a:", "pencil", "chair|door|clock", "We write with a {}."],
    ["\"Don't ____ in class!\" ✋", "run", "read|listen|write", "Don't {} in class!"],
    ["\"Can I go out, please?\" We say it to the:", "teacher", "board|window|bag", "We say it to the {}."],
    ["\"Clean the board, please.\" We use a:", "duster", "pencil|ruler|book", "We clean the board with a {}."],
    ["A good pupil:", "listens carefully", "talks all the time|sleeps in class|throws paper", "A good pupil {}."],
    ["\"Let's sing!\" means:", "we sing together", "we sleep|we leave|we eat", "\"Let's sing!\" means {}."]
  ], [["stand up", "get up on your feet"], ["sit down", "sit on your chair"], ["listen", "hear carefully"], ["raise your hand", "put your hand up to speak"], ["quiet", "no noise"]]);

  lesson(2, { title: "Class routines", intro: "Every school day has a routine: we line up, say good morning, learn, eat and play! 🗓️",
    sections: [{ icon: "🗓️", h: "My school day", html: "<p>First, we line up. Then, we salute the flag. Next, we go to class. At break time, we eat our snack and play. After school, we go home.</p><p>Days: Sunday, Monday, Tuesday, Wednesday, Thursday (school days in Egypt), Friday and Saturday (weekend).</p>" }] }, [
    ["In the morning at school we first:", "line up", "go home|sleep|eat dinner", "In the morning we first {}."],
    ["At break time we:", "eat and play", "take a test|go home|sleep", "At break time we {}."],
    ["After school we:", "go home", "line up for the flag|start class|wake up", "After school we {}."],
    ["We salute the:", "flag", "door|clock|bag", "We salute the {}."],
    ["We eat a ____ at break time.", "snack", "desk|book|board", "We eat a {} at break time."],
    ["What comes after Sunday?", "Monday", "Saturday|Friday|Wednesday", "After Sunday comes {}."],
    ["What comes after Monday?", "Tuesday", "Sunday|Thursday|Friday", "After Monday comes {}."],
    ["What comes after Wednesday?", "Thursday", "Tuesday|Friday|Monday", "After Wednesday comes {}."],
    ["What comes before Sunday?", "Saturday", "Monday|Friday|Tuesday", "Before Sunday comes {}."],
    ["The weekend in Egypt is:", "Friday and Saturday", "Monday and Tuesday|Sunday only|Wednesday", "The weekend in Egypt is {}."],
    ["How many days are in a week?", "seven", "five|six|ten", "A week has {} days."],
    ["\"Good morning\" is said:", "in the morning", "at night|at bedtime|at midnight", "\"Good morning\" is said {}."],
    ["\"We ____ to school every day.\"", "go", "goes|going|went tomorrow", "We {} to school every day."],
    ["\"He ____ his teeth every morning.\"", "brushes", "brush|brushing|brushs", "He {} his teeth every morning."],
    ["\"I ____ breakfast at 7 o'clock.\"", "eat", "eats|eating|ate tomorrow", "I {} breakfast at 7 o'clock."],
    ["First, then, next and finally show the:", "order", "color|size|shape", "First, then, next and finally show the {}."],
    ["Before we eat we:", "wash our hands", "sleep|run|shout", "Before we eat we {}."],
    ["We do our ____ at home.", "homework", "break|line|flag", "We do our {} at home."],
    ["We go to bed at:", "night", "noon|break time|morning", "We go to bed at {}."],
    ["The first meal of the day is:", "breakfast", "lunch|dinner|snack", "The first meal is {}."],
    ["The school bus takes us to:", "school", "the sea|the moon|the zoo every day", "The school bus takes us to {}."],
    ["A routine is:", "things we do every day in order", "a kind of food|a game|a toy", "A routine is {}."]
  ], [["routine", "things we do every day"], ["line up", "stand in a line"], ["break time", "time to eat and play"], ["homework", "school work at home"], ["weekend", "Friday and Saturday"]]);
})();
