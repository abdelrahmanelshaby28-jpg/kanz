/* m1-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "m1-en-1", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) A day in my digital life =====
  lesson(1, { title: "A day in my digital life", intro: "From the alarm on our phone to video calls at night, technology is part of every hour of our day! 📱⏰",
    sections: [story("Text (written by Kanz): Omar's digital day", [
      "Omar is thirteen and lives in Giza. His phone alarm wakes him up at six o'clock every morning. Before breakfast he checks the weather app.",
      "At school, his class uses tablets to watch science videos and answer quizzes. In the afternoon he does his homework on an online learning platform.",
      "In the evening Omar video-calls his cousin in Alexandria. He usually stops using screens one hour before bed, because his mother says it helps him sleep better."]),
      { icon: "🔤", h: "Grammar: present simple for routines", html: "<p>We use the present simple for habits: <b>I check</b> / <b>he checks</b>. Adverbs of frequency: <b>always, usually, often, sometimes, never</b> come before the main verb: <i>He usually stops…</i></p><p class=\"pg\">📄 Page 14</p>" }, { icon: "📖", h: "From the book", html: "<p>Which device is used to make video calls?</p><p>Do you enjoy your routine?</p><p>Ayman never uses his tablet for homework.</p><p>Ayman's mom says screen time affects his sleep.</p>" }] }, [
    ["Omar is ___ years old.", "thirteen", "ten|sixteen|twenty", "Omar is {} years old."],
    ["Omar lives in:", "Giza", "Aswan|Luxor|Port Said", "Omar lives in {}."],
    ["What wakes Omar up?", "his phone alarm", "his brother|a rooster|the radio", "Omar is woken up by {}."],
    ["Omar wakes up at:", "six o'clock", "nine o'clock|noon|midnight", "Omar wakes up at {}."],
    ["Before breakfast Omar checks:", "the weather app", "his football scores|the news only|his email", "Before breakfast he checks {}."],
    ["At school the class uses ___ to watch science videos.", "tablets", "radios|typewriters|cassettes", "The class uses {} for science videos."],
    ["Omar does his homework on:", "an online learning platform", "the wall|a game console|the TV", "He does homework on {}."],
    ["Omar video-calls his cousin in:", "Alexandria", "Cairo|Dubai|London", "His cousin lives in {}."],
    ["Omar stops using screens ___ before bed.", "one hour", "one minute|five hours|one day", "He stops screens {} before bed."],
    ["Stopping screens early helps Omar:", "sleep better", "eat more|run faster|grow taller", "It helps him {}."],
    ["\"He ___ the weather app.\" (check)", "checks", "check|checking|is check", "He {} the weather app."],
    ["\"They ___ tablets at school.\" (use)", "use", "uses|using|is use", "They {} tablets at school."],
    ["\"He ___ stops using screens.\" (90% of the time)", "usually", "never|always never|rarely ever", "He {} stops using screens."],
    ["The adverb meaning 0% of the time is:", "never", "always|often|usually", "{} means 0% of the time."],
    ["The adverb meaning 100% of the time is:", "always", "sometimes|never|rarely", "{} means 100% of the time."],
    ["Adverbs of frequency usually come ___ the main verb.", "before", "after the object of|at the very end of|instead of", "They come {} the main verb."],
    ["A program on a phone is called an:", "app", "apple|ape|apron", "A program on a phone is an {}."],
    ["Talking to someone and seeing them on a screen is a:", "video call", "letter|telegram|postcard", "Seeing someone on screen while talking is a {}."],
    ["Short tests to check what you know are:", "quizzes", "holidays|recipes|songs", "Short tests are {}."],
    ["The opposite of \"wake up\" is:", "go to sleep", "get up|stand up|look up", "The opposite of wake up is {}."],
    ["\"Does Omar use a tablet?\" — \"Yes, he ___.\"", "does", "do|is|uses", "Yes, he {}."],
    ["The main idea of the text:", "how technology fills Omar's day", "how to cook breakfast|a trip to Alexandria|the history of phones", "The main idea is {}."]
  ], [
    ["app", "a program on a phone or tablet"],
    ["platform", "a website or service where you do activities online"],
    ["routine", "the things you usually do every day"],
    ["screen time", "time spent looking at screens"],
    ["video call", "a call where you see the other person"]
  ]);

  // ===== 2) We use technology: digital devices =====
  lesson(2, { title: "We use technology: digital devices", intro: "Laptops, smartwatches, tablets, smart TVs… Let's learn the names and uses of digital devices! 💻⌚",
    sections: [story("Text (written by Kanz): Devices in our home", [
      "In Mona's home there are many digital devices. Her father uses a laptop for work, and her mother wears a smartwatch that counts her steps.",
      "Mona's little brother watches cartoons on a smart TV, while Mona prefers her tablet because it is light and she can read e-books on it.",
      "The family has one rule: devices must charge in the living room at night, not in the bedrooms. This keeps everyone safe and rested."]),
      { icon: "🔤", h: "Grammar: comparatives", html: "<p>Short adjectives: <b>light → lighter</b>, <b>big → bigger</b>, <b>easy → easier</b>. Long adjectives: <b>more useful</b>, <b>more expensive</b>. Irregular: <b>good → better</b>, <b>bad → worse</b>. We use <b>than</b>: <i>A tablet is lighter than a laptop.</i></p><p class=\"pg\">📄 Page 16</p>" }, { icon: "📖", h: "From the book", html: "<p>I always start my morning by checking my phone.</p><p>With The Pronoun \"I\": Example: Rana and I love to read books.</p><p>Do digital devices help you in your day?</p>" }] }, [
    ["Mona's father uses a ___ for work.", "laptop", "smartwatch|smart TV|game console", "Her father uses a {} for work."],
    ["Mona's mother's smartwatch counts her:", "steps", "money|books|friends", "The smartwatch counts her {}."],
    ["Mona's brother watches cartoons on:", "a smart TV", "a laptop|a radio|a smartwatch", "He watches cartoons on {}."],
    ["Mona prefers her tablet because it is:", "light", "heavy|old|broken", "She prefers her tablet because it is {}."],
    ["Mona reads ___ on her tablet.", "e-books", "newspapers only|maps|posters", "She reads {} on it."],
    ["At night, devices charge in:", "the living room", "the bedrooms|the kitchen sink|the car", "Devices charge in {}."],
    ["The family rule keeps everyone:", "safe and rested", "awake all night|bored|hungry", "The rule keeps everyone {}."],
    ["A watch that connects to the internet is a:", "smartwatch", "sundial|alarm clock|stopwatch", "An internet watch is a {}."],
    ["A book you read on a screen is an:", "e-book", "notebook|textbook only|cookbook", "A book on a screen is an {}."],
    ["To fill a battery with power is to:", "charge it", "break it|wash it|paint it", "Filling a battery is to {}."],
    ["\"A tablet is ___ than a laptop.\" (light)", "lighter", "more light|lightest|lighten", "A tablet is {} than a laptop."],
    ["\"A laptop is ___ than a phone.\" (big)", "bigger", "biger|more big|biggest", "A laptop is {} than a phone."],
    ["\"A smart TV is ___ than a radio.\" (expensive)", "more expensive", "expensiver|most expensive|expensivest", "A smart TV is {} than a radio."],
    ["\"This app is ___ than that one.\" (good)", "better", "gooder|more good|best", "This app is {} than that one."],
    ["\"The old phone is ___ than the new one.\" (bad)", "worse", "badder|more bad|worst", "The old phone is {} than the new one."],
    ["\"Typing is ___ than writing by hand for me.\" (easy)", "easier", "more easy|easyer|easiest", "Typing is {} for me."],
    ["After a comparative adjective we use:", "than", "then|that|the", "After a comparative we use {}."],
    ["The opposite of \"light\" (weight) is:", "heavy", "bright|easy|thin", "The opposite of light is {}."],
    ["A device you carry and use on your lap is a:", "laptop", "desktop|fridge|oven", "A portable computer is a {}."],
    ["\"Who prefers the tablet?\"", "Mona", "her father|her brother|her mother", "{} prefers the tablet."],
    ["The rule is about where devices:", "charge at night", "are bought|are repaired|are made", "The rule is about where devices {}."],
    ["The main idea of the text:", "the devices a family uses and a smart rule", "how to fix a TV|a football match|a cooking lesson", "The main idea is {}."]
  ], [
    ["device", "a machine or tool made for a purpose"],
    ["charge", "to fill a battery with power"],
    ["smartwatch", "a watch connected to the internet"],
    ["e-book", "a book you read on a screen"],
    ["comparative", "an adjective form used to compare two things"]
  ]);

  // ===== 3) An email to a friend =====
  lesson(3, { title: "An email to a friend", intro: "How do we write a friendly email? Let's learn its parts and useful phrases! 📧",
    sections: [story("Email (written by Kanz)", [
      "Subject: My new robot club!",
      "Hi Karim, I hope you're well. I'm writing to tell you about my new robot club at school. We meet every Tuesday after lessons, and we are building a small robot that can pick up rubbish.",
      "Last week we programmed it to move forward and turn left. It was difficult but really exciting! Would you like to visit our club next month?",
      "Write back soon. Best wishes, Hany"]),
      { icon: "✉️", h: "Parts of an email", html: "<ol><li><b>Subject line</b>: what the email is about.</li><li><b>Greeting</b>: Hi / Dear + name.</li><li><b>Opening</b>: I hope you're well.</li><li><b>Body</b>: your news.</li><li><b>Closing</b>: Write back soon.</li><li><b>Sign-off</b>: Best wishes / Love + your name.</li></ol><p class=\"pg\">📄 Page 22</p>" }] }, [
    ["The subject of Hany's email is:", "My new robot club!", "My holiday|A birthday party|My new phone", "The subject is {}."],
    ["Hany is writing to:", "Karim", "his teacher|his mother|the robot club", "Hany is writing to {}."],
    ["The robot club meets every:", "Tuesday", "Friday|Sunday|day", "The club meets every {}."],
    ["The club meets:", "after lessons", "before breakfast|at midnight|during exams only", "They meet {}."],
    ["The robot can:", "pick up rubbish", "cook food|fly|sing songs", "The robot can {}."],
    ["Last week they programmed the robot to move forward and:", "turn left", "jump|swim|talk", "They programmed it to move forward and {}."],
    ["Hany felt the work was difficult but:", "really exciting", "boring|easy|useless", "It was difficult but {}."],
    ["Hany invites Karim to visit the club:", "next month", "yesterday|last year|never", "He invites Karim {}."],
    ["\"I hope you're well\" is part of the:", "opening", "subject line|sign-off|address", "\"I hope you're well\" is the {}."],
    ["\"Best wishes\" is part of the:", "sign-off", "greeting|subject line|body", "\"Best wishes\" is the {}."],
    ["\"Hi Karim\" is the:", "greeting", "closing|subject|body", "\"Hi Karim\" is the {}."],
    ["The line that tells what the email is about:", "subject line", "sign-off|greeting|signature", "The {} tells what the email is about."],
    ["\"Write back soon\" means:", "please reply soon", "never write again|write on the back|read slowly", "\"Write back soon\" means {}."],
    ["\"Last week we ___ it.\" (program, past)", "programmed", "program|programs|programming", "Last week we {} it."],
    ["\"It ___ difficult.\" (be, past)", "was", "were|is being|be", "It {} difficult."],
    ["\"Would you like ___ our club?\"", "to visit", "visit|visiting|visited", "Would you like {} our club?"],
    ["To give instructions to a computer or robot is to:", "program it", "paint it|eat it|sell it", "Giving instructions to a robot is to {}."],
    ["The tone of a friendly email is:", "informal", "very formal|angry|scientific", "A friendly email is {}."],
    ["A formal email to a teacher starts with:", "Dear Mr Ali,", "Hey buddy!|Yo!|Hi mate,", "A formal email starts with {}."],
    ["Another word for \"rubbish\" is:", "trash", "treasure|toys|tools", "Another word for rubbish is {}."],
    ["\"Would you like to visit?\" is an:", "invitation", "apology|complaint|order", "This sentence is an {}."],
    ["The main purpose of Hany's email:", "to share news and invite his friend", "to complain|to say sorry|to sell a robot", "The purpose is {}."]
  ], [
    ["subject line", "the line that says what an email is about"],
    ["greeting", "the words used to start a message"],
    ["sign-off", "the words before your name at the end"],
    ["invitation", "asking someone to come or join"],
    ["informal", "friendly and relaxed in style"]
  ]);
})();
