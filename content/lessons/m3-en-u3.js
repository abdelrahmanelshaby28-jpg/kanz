/* m3-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "m3-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) What is artificial intelligence? =====
  lesson(1, { title: "What is artificial intelligence?", intro: "AI is technology that lets machines learn from data and do tasks that usually need human thinking. 🤖",
    sections: [story("Text (written by Kanz): Machines that learn", [
      "Artificial intelligence, or AI, is a branch of computer science. It helps computers learn from large amounts of data, recognise patterns and make decisions.",
      "For example, an AI system can be trained with thousands of photos of cats until it can recognise a cat in a new photo. This process is called machine learning.",
      "AI is very good at fast calculations and repeating tasks, but it does not have feelings or common sense like humans. That is why people must check AI's answers and use it responsibly."]),
      { icon: "🔤", h: "Grammar: passive voice (present simple)", html: "<p><b>am/is/are + past participle</b> when the action is more important than who does it: <i>AI <b>is used</b> in hospitals. Data <b>is collected</b> from many sources.</i> Add <b>by</b> to show the doer: <i>Robots are controlled by computers.</i></p><p class=\"pg\">📄 Page 42</p>" }] }, [
    ["AI stands for:", "artificial intelligence", "automatic internet|active information|advanced industry", "AI stands for {}."],
    ["AI is a branch of:", "computer science", "biology|history|geography", "AI is part of {}."],
    ["AI helps computers learn from large amounts of:", "data", "food|sand|water", "AI learns from {}."],
    ["An AI system can recognise a cat after being trained with thousands of:", "photos", "songs|books|maps", "It is trained with {}."],
    ["Training a computer with data so it improves is called:", "machine learning", "machine washing|hand writing|web surfing", "This process is {}."],
    ["AI is very good at:", "fast calculations and repeating tasks", "feeling emotions|common sense|being creative like humans always", "AI is good at {}."],
    ["AI does not have:", "feelings or common sense", "speed|memory|data", "AI does not have {}."],
    ["People must ___ AI's answers.", "check", "ignore|copy always|delete", "People must {} AI's answers."],
    ["Regular repeated arrangements that AI finds in data are:", "patterns", "parents|passports|paintings", "AI recognises {}."],
    ["Using AI in a careful, honest way is using it:", "responsibly", "carelessly|secretly|lazily", "We should use AI {}."],
    ["\"AI ___ in hospitals.\" (use, passive)", "is used", "uses|is using|used", "AI {} in hospitals."],
    ["\"Data ___ from many sources.\" (collect, passive)", "is collected", "collects|collecting|are collect", "Data {} from many sources."],
    ["\"Robots ___ by computers.\" (control, passive)", "are controlled", "is controlled|control|are controlling", "Robots {} by computers."],
    ["In the passive, we show the doer with:", "by", "from|with only|at", "We show the doer with \"{}\"."],
    ["\"Photos are recognised by AI.\" The doer is:", "AI", "photos|are|recognised", "The doer is {}."],
    ["Basic practical judgement that most people have is:", "common sense", "common cold|computer code|common room", "Practical judgement is {}."],
    ["To identify something you have seen before is to:", "recognise it", "recycle it|repair it|remove it", "To identify it is to {}."],
    ["Facts and numbers collected for analysis are:", "data", "dates|doors|dreams", "Collected facts are {}."],
    ["The opposite of \"artificial\" is:", "natural", "fake|man-made|synthetic", "The opposite of artificial is {}."],
    ["A set of step-by-step instructions a computer follows is an:", "algorithm", "album|alarm|alphabet", "Step-by-step instructions are an {}."],
    ["AI can make mistakes, so it should be used:", "with human checking", "without any checking|only by children|never", "AI should be used {}."],
    ["The main idea of the text:", "what AI is and what it can and can't do", "how to train a cat|computer history only|buying a robot", "The main idea is {}."]
  ], [
    ["artificial intelligence", "technology that lets machines learn and decide"],
    ["machine learning", "training computers with data"],
    ["data", "facts and numbers collected for analysis"],
    ["algorithm", "step-by-step instructions for a computer"],
    ["passive voice", "be + past participle"]
  ]);

  // ===== 2) AI in our daily life =====
  lesson(2, { title: "AI in our daily life", intro: "From maps to medicine, AI is already part of our everyday lives. 📱🏥",
    sections: [story("Text (written by Kanz): A day with AI", [
      "Heba wakes up and asks a voice assistant about the weather. On her way to school, a map app uses AI to find the fastest route and avoid traffic.",
      "At school, a learning app suggests exercises that match Heba's level. In the afternoon, her grandfather has a video consultation with a doctor, who uses an AI tool to study his X-ray more quickly. Even doctors use technology for remote treatment.",
      "In the evening, Heba's streaming app recommends films she might like. AI makes life easier, but Heba knows she must protect her personal data and not believe everything she sees online."]),
      { icon: "🔤", h: "Grammar: passive voice (past simple)", html: "<p><b>was/were + past participle</b>: <i>The X-ray <b>was studied</b> by an AI tool. The films <b>were recommended</b> by the app.</i></p><p class=\"pg\">📄 Page 44</p>" }] }, [
    ["Heba asks a voice assistant about the:", "weather", "news only|homework answers|football scores", "She asks about the {}."],
    ["The map app uses AI to find the:", "fastest route", "longest road|nearest shop only|oldest street", "It finds the {}."],
    ["The map app helps Heba avoid:", "traffic", "school|friends|rain", "It helps her avoid {}."],
    ["At school, a learning app suggests exercises that match Heba's:", "level", "clothes|height|name", "Exercises match her {}."],
    ["Heba's grandfather has a video consultation with a:", "doctor", "teacher|lawyer|chef", "He talks to a {}."],
    ["The doctor uses an AI tool to study an:", "X-ray", "essay|map|recipe", "The doctor studies an {}."],
    ["Treating patients from a distance using technology is:", "remote treatment", "home cooking|online shopping|distance running", "Treating from a distance is {}."],
    ["The streaming app recommends:", "films", "medicine|routes|exercises", "The app recommends {}."],
    ["Heba knows she must protect her:", "personal data", "phone colour|favourite films|school bag", "She must protect her {}."],
    ["Heba knows she shouldn't believe:", "everything she sees online", "her teachers|her doctor|her family", "She shouldn't believe {}."],
    ["\"The X-ray ___ by an AI tool.\" (study, past passive)", "was studied", "is study|studied|were studied", "The X-ray {} by an AI tool."],
    ["\"The films ___ by the app.\" (recommend, past passive)", "were recommended", "was recommended|recommended|are recommend", "The films {} by the app."],
    ["\"The route ___ in seconds.\" (find, past passive)", "was found", "was finded|found|were find", "The route {} in seconds."],
    ["\"The report will be ___ by the manager.\" (prepare)", "prepared", "preparing|prepare|prepares", "The report will be {} by the manager."],
    ["A meeting to get expert advice, like from a doctor, is a:", "consultation", "competition|celebration|collection", "Getting expert advice is a {}."],
    ["To suggest something you think someone will like is to:", "recommend it", "remove it|repeat it|refuse it", "Suggesting something is to {}."],
    ["A way from one place to another is a:", "route", "root|roof|room", "A way between places is a {}."],
    ["Information about you, like your address and photos, is your:", "personal data", "public holiday|daily routine|school report", "Information about you is your {}."],
    ["Far away, not in the same place, is:", "remote", "nearby|local|close", "Far away is {}."],
    ["The opposite of \"easier\" is:", "harder", "simpler|lighter|faster", "The opposite of easier is {}."],
    ["AI in hospitals can help doctors work:", "faster and more accurately", "less carefully|without patients|only at night", "AI helps doctors work {}."],
    ["The main idea of the text:", "how AI helps in everyday life", "how to become a doctor|the history of films|a school trip", "The main idea is {}."]
  ], [
    ["voice assistant", "software you talk to"],
    ["remote treatment", "treating patients from a distance"],
    ["recommend", "to suggest something good"],
    ["personal data", "information about you"],
    ["consultation", "a meeting to get expert advice"]
  ]);

  // ===== 3) The future of AI =====
  lesson(3, { title: "The future of AI", intro: "What will AI do in the future? Let's discuss the benefits and the risks. 🔮",
    sections: [story("Text (written by Kanz): Two sides of the future", [
      "Experts believe AI will change many jobs in the next twenty years. Some tasks, like data entry, will be done by machines, but new jobs, like AI trainers and robot technicians, will be created.",
      "AI may help scientists discover new medicines, predict natural disasters and reduce energy waste. However, there are risks: fake videos, loss of privacy and people depending too much on machines.",
      "To prepare for this future, students should develop skills that machines cannot easily copy, such as creativity, critical thinking and teamwork."]),
      { icon: "🔤", h: "Grammar: future passive and will", html: "<p><b>will be + past participle</b>: <i>Some tasks <b>will be done</b> by machines. New jobs <b>will be created</b>.</i> Predictions: <i>AI <b>will</b> change many jobs. It <b>may</b> help scientists.</i></p><p class=\"pg\">📄 Page 46</p>" }] }, [
    ["Experts believe AI will change many jobs in the next ___ years.", "twenty", "two|hundred|five", "AI will change jobs in the next {} years."],
    ["A task that machines will do, according to the text:", "data entry", "teamwork|creative writing|caring for children", "Machines will do {}."],
    ["New jobs mentioned include AI trainers and robot:", "technicians", "teachers only|farmers|singers", "New jobs include robot {}."],
    ["AI may help scientists discover new:", "medicines", "planets only|languages|songs", "AI may help discover new {}."],
    ["AI may help predict natural:", "disasters", "colours|holidays|recipes", "AI may predict natural {}."],
    ["One risk of AI is fake:", "videos", "fruit|money only|trees", "One risk is fake {}."],
    ["Another risk is loss of:", "privacy", "weight|sleep only|homework", "Another risk is loss of {}."],
    ["Another risk is people depending too much on:", "machines", "friends|books|teachers", "People may depend too much on {}."],
    ["Students should develop skills like creativity and:", "critical thinking", "copying|memorising only|sleeping", "Students should develop creativity and {}."],
    ["\"Some tasks ___ by machines.\" (do, future passive)", "will be done", "will done|will be do|will doing", "Some tasks {} by machines."],
    ["\"New jobs ___.\" (create, future passive)", "will be created", "will create|will be create|are creating", "New jobs {}."],
    ["\"AI ___ help scientists.\" (possibility)", "may", "must|mustn't|did", "AI {} help scientists."],
    ["\"In 2040, robots ___ many jobs.\" (prediction)", "will do", "did|do yesterday|were doing", "In 2040, robots {} many jobs."],
    ["Keeping your personal life secret from others is:", "privacy", "piracy|priority|primary", "Keeping your life secret is {}."],
    ["Analysing ideas carefully before believing them is:", "critical thinking", "fast typing|daydreaming|guessing", "Analysing ideas is {}."],
    ["To say what will happen in the future is to:", "predict", "protect|produce|prevent", "Saying what will happen is to {}."],
    ["The ability to make new and original things is:", "creativity", "curiosity|captivity|activity", "Making original things is {}."],
    ["Working well with others in a group is:", "teamwork", "homework|network|framework", "Working with others is {}."],
    ["The opposite of \"benefit\" is:", "disadvantage", "advantage|profit|gain", "The opposite of benefit is {}."],
    ["\"However\" is used to show:", "contrast", "time|place|reason", "\"However\" shows {}."],
    ["The text says AI has:", "benefits and risks", "only benefits|only risks|no effect", "AI has {}."],
    ["The main idea of the text:", "the future of AI and how to prepare for it", "how to make fake videos|a robot story|a science test", "The main idea is {}."]
  ], [
    ["privacy", "keeping your personal life to yourself"],
    ["critical thinking", "analysing ideas carefully"],
    ["predict", "to say what will happen"],
    ["creativity", "making new and original things"],
    ["technician", "a skilled worker who repairs machines"]
  ]);
})();
