/* m1-en-u6 (built by tools/monoasm.ps1) */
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
  const PRE = "m1-en-6", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Being a global citizen =====
  lesson(1, { title: "Being a global citizen", intro: "A global citizen cares about people and the planet, not only about their own town. 🌍🤝",
    sections: [story("Text (written by Kanz): What is a global citizen?", [
      "A global citizen knows that we all share one planet. What happens in one country can affect people in another.",
      "Global citizens respect people from different cultures, learn about world problems such as poverty and climate change, and take action to help.",
      "You don't have to be an adult to be a global citizen. You can save water and electricity, recycle, donate old clothes and be kind to everyone."]),
      { icon: "🔤", h: "Grammar: can / can't for ability and possibility", html: "<p><b>can + verb</b>: <i>You can save water.</i> Negative: <b>can't</b>. Question: <i>Can we help?</i> — <i>Yes, we can.</i></p><p class=\"pg\">📄 Page 88</p>" }, { icon: "📖", h: "From the book", html: "<p>It is important to respect different cultures, languages, and traditions.</p><p>We mustn’t waste food or throw rubbish on the ground.</p><p>Speaking Think–Pair–Share 5 Ask and answer about the following topic.</p>" }] }, [
    ["A global citizen knows we all share one:", "planet", "house|school|car", "We all share one {}."],
    ["What happens in one country can ___ people in another.", "affect", "ignore|forget|hide", "It can {} people in other countries."],
    ["Global citizens respect people from different:", "cultures", "planets|centuries|species", "They respect people from different {}."],
    ["One world problem in the text is:", "poverty", "homework|traffic lights|holidays", "{} is a world problem."],
    ["Another world problem in the text is:", "climate change", "football results|video games|fashion", "{} is a world problem."],
    ["Global citizens learn about problems and take:", "action", "photos only|a nap|a break", "They take {}."],
    ["To be a global citizen you ___ be an adult.", "don't have to", "must|have to|need to", "You {} be an adult."],
    ["Young people can save water and:", "electricity", "money in banks only|homework|time zones", "You can save water and {}."],
    ["Young people can donate old:", "clothes", "food that is bad|rubbish|broken glass", "You can donate old {}."],
    ["A person who belongs to a country is a:", "citizen", "cousin|customer|cyclist", "A person who belongs to a country is a {}."],
    ["The ideas, customs and way of life of a group is its:", "culture", "climate|capital|currency", "A group's way of life is its {}."],
    ["Being very poor is:", "poverty", "property|priority|pottery", "Being very poor is {}."],
    ["To give something to help others is to:", "donate", "demand|delete|deny", "Giving to help others is to {}."],
    ["To use old materials again to make new things is to:", "recycle", "refuse|repeat|rewrite", "Using materials again is to {}."],
    ["\"We ___ save water.\" (ability)", "can", "can to|cans|could to", "We {} save water."],
    ["\"___ we help?\" — \"Yes, we can.\"", "Can", "Do can|Are|Cans", "{} we help?"],
    ["\"She ___ speak three languages.\" (ability)", "can", "cans|can to|is can", "She {} speak three languages."],
    ["\"We ___ waste food.\" (we shouldn't, not able to accept)", "can't", "can|cans|can to", "We {} waste food."],
    ["\"Global\" means connected to:", "the whole world", "one village|one family|one street", "Global means connected to {}."],
    ["The opposite of \"respect\" is:", "disrespect", "honour|admire|value", "The opposite of respect is {}."],
    ["Long-term changes in the Earth's weather are called:", "climate change", "weather forecast|a rainy day|a season", "Long-term weather changes are {}."],
    ["The main idea of the text:", "what global citizens do for the world", "how to travel abroad|a football tournament|cooking world food", "The main idea is {}."]
  ], [
    ["global citizen", "someone who cares about people and the planet"],
    ["culture", "the customs and way of life of a group"],
    ["poverty", "being very poor"],
    ["donate", "to give something to help others"],
    ["take action", "to do something to solve a problem"]
  ]);

  // ===== 2) Ocean circle: protecting our oceans =====
  lesson(2, { title: "Ocean circle: protecting our oceans", intro: "Oceans give us food, oxygen and jobs, but they are in danger from plastic. Let's help! 🌊🐢",
    sections: [story("Text (written by Kanz): Save our seas", [
      "Oceans cover about 70% of the Earth's surface. They produce much of the oxygen we breathe, and millions of people depend on them for food and work.",
      "Every year, millions of tonnes of plastic go into the oceans. Sea turtles think plastic bags are jellyfish and eat them. Fishing nets left in the sea trap dolphins and fish.",
      "We can help by using reusable bags and bottles, never throwing rubbish on beaches, and joining beach clean-ups. Small actions by many people make a big difference."]),
      { icon: "🔤", h: "Grammar: quantifiers", html: "<p>Countable: <b>many</b> fish, <b>a few</b> bottles. Uncountable: <b>much</b> plastic, <b>a little</b> water. Both: <b>a lot of</b>, <b>some</b>, <b>any</b>.</p><p class=\"pg\">📄 Page 92</p>" }, { icon: "📖", h: "From the book", html: "<p>I want to keep doing more to help the environment and people in need.</p><p>To convince readers to take action and protect the oceans.</p>" }] }, [
    ["Oceans cover about ___ of the Earth's surface.", "70%", "10%|30%|100%", "Oceans cover about {} of the Earth."],
    ["Oceans produce much of the ___ we breathe.", "oxygen", "smoke|dust|carbon only", "Oceans produce much of the {} we breathe."],
    ["Millions of people depend on oceans for food and:", "work", "homework|games|cars", "People depend on oceans for food and {}."],
    ["Every year, millions of tonnes of ___ go into the oceans.", "plastic", "gold|sand|sugar", "Millions of tonnes of {} go into the sea."],
    ["Sea turtles think plastic bags are:", "jellyfish", "rocks|sharks|boats", "Turtles think plastic bags are {}."],
    ["Fishing nets left in the sea trap dolphins and:", "fish", "birds in the sky|camels|trees", "Old nets trap dolphins and {}."],
    ["We can help by using reusable bags and:", "bottles", "plastic straws|balloons|cups once only", "We can use reusable bags and {}."],
    ["We should never throw rubbish on:", "beaches", "bins|recycling points|rubbish bags", "Never throw rubbish on {}."],
    ["We can join beach:", "clean-ups", "parties only|races|concerts", "We can join beach {}."],
    ["Small actions by many people make:", "a big difference", "no difference|more plastic|problems", "Small actions make {}."],
    ["Something you can use again and again is:", "reusable", "disposable|broken|useless", "Something used again is {}."],
    ["A sea animal like a large fish that breathes air and is very clever:", "dolphin", "octopus|crab|shark", "A clever air-breathing sea animal is a {}."],
    ["Large areas of salty water are:", "oceans", "lakes|rivers|ponds", "Large salty water areas are {}."],
    ["\"There are ___ fish in the sea.\" (large number, countable)", "many", "much|a little|any much", "There are {} fish."],
    ["\"There is too ___ plastic in the sea.\" (uncountable)", "much", "many|few|a few", "There is too {} plastic."],
    ["\"We need ___ volunteers.\" (small number, countable)", "a few", "a little|much|any much", "We need {} volunteers."],
    ["\"Add ___ water.\" (small amount, uncountable)", "a little", "a few|many|few many", "Add {} water."],
    ["\"There are ___ bottles on the beach.\" (works with both)", "a lot of", "much|a little|many much", "There are {} bottles."],
    ["The opposite of \"protect\" is:", "harm", "save|guard|defend", "The opposite of protect is {}."],
    ["To catch and hold something so it can't escape is to:", "trap", "free|feed|follow", "To catch and hold is to {}."],
    ["To need something to live is to:", "depend on it", "forget it|refuse it|break it", "Needing something is to {}."],
    ["The main idea of the text:", "why oceans matter and how to protect them", "how to catch fish|a holiday by the sea|the history of ships", "The main idea is {}."]
  ], [
    ["ocean", "a very large area of salty water"],
    ["reusable", "can be used again"],
    ["trap", "to catch and hold"],
    ["clean-up", "an event to collect rubbish"],
    ["depend on", "to need something"]
  ]);

  // ===== 3) Let's make a difference =====
  lesson(3, { title: "Let's make a difference", intro: "From a small idea to a big project: students who changed their school and community! ✨",
    sections: [story("Text (written by Kanz): The Green School project", [
      "Last year, students in Grade 7 at a school in Tanta noticed that the playground had no trees and the classrooms were very hot.",
      "They started a project called \"Green School\". They collected money by selling handmade cards, planted twenty trees and put plants on the windows.",
      "They also made posters to teach others how to save energy. Now the school is cooler and more beautiful, and three other schools have copied their idea."]),
      { icon: "🔤", h: "Grammar: present perfect (intro)", html: "<p><b>have/has + past participle</b> for past actions with a result now: <i>Three schools <b>have copied</b> their idea.</i> <i>We <b>have planted</b> twenty trees.</i></p><p class=\"pg\">📄 Page 96</p>" }, { icon: "📖", h: "From the book", html: "<p>We can plant trees, share with others, and help keep our community safe and clean.</p><p>What are the posters about?</p>" }] }, [
    ["The students were in Grade:", "7", "1|10|12", "The students were in Grade {}."],
    ["The school is in:", "Tanta", "Luxor|Ismailia|Hurghada", "The school is in {}."],
    ["The students noticed the playground had no:", "trees", "students|walls|balls", "The playground had no {}."],
    ["The classrooms were very:", "hot", "cold|dark|small", "The classrooms were very {}."],
    ["The project was called:", "Green School", "Blue Sea|Smart City|Happy Home", "The project was called {}."],
    ["They collected money by selling handmade:", "cards", "cakes|toys|shoes", "They sold handmade {}."],
    ["They planted ___ trees.", "twenty", "two|two hundred|five", "They planted {} trees."],
    ["They put plants on the:", "windows", "roof only|doors|desks", "They put plants on the {}."],
    ["Their posters taught others how to save:", "energy", "money only|time|food", "The posters were about saving {}."],
    ["Now the school is cooler and more:", "beautiful", "crowded|noisy|dangerous", "The school is cooler and more {}."],
    ["___ other schools have copied their idea.", "Three", "Ten|No|Twenty", "{} other schools copied the idea."],
    ["A planned piece of work to reach a goal is a:", "project", "product|problem|promise", "Planned work for a goal is a {}."],
    ["Made by hand, not by a machine:", "handmade", "homemade only|machine-made|handwritten", "Made by hand means {}."],
    ["A large printed picture with information on a wall is a:", "poster", "postcard|letter|stamp", "A large printed notice is a {}."],
    ["\"Three schools ___ copied their idea.\"", "have", "has|are|did", "Three schools {} copied their idea."],
    ["\"She ___ planted a tree.\" (present perfect)", "has", "have|is|did", "She {} planted a tree."],
    ["\"We have ___ twenty trees.\" (plant)", "planted", "plant|planting|plants", "We have {} twenty trees."],
    ["\"They have ___ posters.\" (make)", "made", "maked|make|making", "They have {} posters."],
    ["The opposite of \"cooler\" is:", "hotter", "colder|fresher|wetter", "The opposite of cooler is {}."],
    ["To see or become aware of something is to:", "notice", "nod|note down only|nap", "Becoming aware of something is to {}."],
    ["The students showed that young people can:", "make a difference", "do nothing|only play|wait for adults", "Young people can {}."],
    ["The main idea of the text:", "students made their school greener", "a trip to Tanta|a card shop|a football team", "The main idea is that {}."]
  ], [
    ["project", "planned work to reach a goal"],
    ["handmade", "made by hand"],
    ["poster", "a large printed notice"],
    ["energy", "power used for light, heat and machines"],
    ["notice", "to see or become aware of"]
  ]);
})();
