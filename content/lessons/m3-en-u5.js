/* m3-en-u5 (built by tools/monoasm.ps1) */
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
  const PRE = "m3-en-5", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) What is design thinking? =====
  lesson(1, { title: "What is design thinking?", intro: "Design thinking is a creative way to solve problems by focusing on people's needs. 💡",
    sections: [story("Text (written by Kanz): Thinking like a designer", [
      "Design thinking is a problem-solving method used by engineers, designers and businesses. It starts with people, not products.",
      "It has five stages: empathise (understand the users' feelings and needs), define (state the problem clearly), ideate (brainstorm many ideas), prototype (build a simple model) and test (try it with users and improve it).",
      "The process is not always in a straight line. Designers often go back to earlier stages when they learn something new. Mistakes are seen as chances to learn."]),
      { icon: "🔤", h: "Grammar: sequencing and purpose", html: "<p>Sequence: <i>First, … Then, … After that, … Finally, …</i> Purpose: <b>to + verb</b> / <b>so that</b>: <i>We test the model <b>to</b> find problems. We ask users questions <b>so that</b> we understand their needs.</i></p><p class=\"pg\">📄 Page 73</p>" }] }, [
    ["Design thinking is a method for:", "solving problems", "playing music|cooking food|drawing only", "Design thinking is for {}."],
    ["Design thinking starts with:", "people", "products|money|machines", "It starts with {}."],
    ["The number of stages in design thinking:", "five", "three|seven|ten", "There are {} stages."],
    ["The first stage is:", "empathise", "test|prototype|ideate", "The first stage is {}."],
    ["Understanding users' feelings and needs is called:", "empathising", "testing|defining|prototyping", "Understanding users is {}."],
    ["Stating the problem clearly is the ___ stage.", "define", "test|ideate|empathise", "Stating the problem is the {} stage."],
    ["Brainstorming many ideas is the ___ stage.", "ideate", "define|test|prototype", "Brainstorming is the {} stage."],
    ["Building a simple model is the ___ stage.", "prototype", "empathise|define|ideate", "Building a model is the {} stage."],
    ["The last stage is:", "test", "empathise|define|ideate", "The last stage is {}."],
    ["The process is not always in a:", "straight line", "circle only|school|factory", "The process is not always in a {}."],
    ["Designers see mistakes as:", "chances to learn", "reasons to stop|failures forever|bad luck", "Mistakes are {}."],
    ["A first simple model of a product is a:", "prototype", "protocol|prototype test|protein", "A first model is a {}."],
    ["Thinking of many ideas quickly in a group is:", "brainstorming", "brain surgery|daydreaming|memorising", "Many quick ideas is {}."],
    ["Understanding how others feel is:", "empathy", "energy|enemy|envy", "Understanding others' feelings is {}."],
    ["The people who use a product are its:", "users", "makers only|sellers|owners only", "The people who use it are {}."],
    ["\"We test the model ___ find problems.\" (purpose)", "to", "for|so|because", "We test the model {} find problems."],
    ["\"We ask questions ___ we understand their needs.\"", "so that", "because of|unless|although", "We ask questions {} we understand."],
    ["\"___, we build a prototype.\" (after ideate)", "Then", "First of all before everything|Finally at the start|Yesterday", "{}, we build a prototype."],
    ["\"Finally\" introduces the:", "last step", "first step|middle only|title", "\"Finally\" introduces the {}."],
    ["To make something better is to:", "improve it", "remove it|ignore it|break it", "To make it better is to {}."],
    ["The opposite of \"simple\" is:", "complicated", "easy|basic|plain", "The opposite of simple is {}."],
    ["The main idea of the text:", "the stages of design thinking", "how to draw a building|a story about engineers|buying products", "The main idea is {}."]
  ], [
    ["design thinking", "a people-focused way to solve problems"],
    ["empathy", "understanding how others feel"],
    ["brainstorming", "thinking of many ideas quickly"],
    ["prototype", "a first simple model"],
    ["user", "a person who uses a product"]
  ]);

  // ===== 2) Solving problems step by step =====
  lesson(2, { title: "Solving problems step by step", intro: "Let's watch a team use design thinking to solve a real problem at their school. 🧩",
    sections: [story("Text (written by Kanz): The hot classroom", [
      "In Mr Atef's class, students complained that the classroom became hot very quickly in the afternoon. \"Yes, it becomes hot very quickly,\" Mr Atef agreed.",
      "The students interviewed classmates and found that the sun shone directly through the large windows. They defined the problem: \"How might we keep our classroom cool without using more electricity?\"",
      "They brainstormed ideas: curtains, plants, painting the roof white and reflective window film. They made a cardboard model and tested it with a lamp and a thermometer. The model with white paint and plants stayed coolest, so they presented it to the head teacher."]),
      { icon: "🔤", h: "Grammar: past simple and past continuous", html: "<p>Past continuous for background actions: <i>The sun <b>was shining</b> through the windows.</i> Past simple for completed actions: <i>They <b>made</b> a model.</i> Together: <i>While they <b>were testing</b> the model, the lamp <b>broke</b>.</i></p><p class=\"pg\">📄 Page 75</p>" }] }, [
    ["The problem in the class was that the classroom became:", "hot", "dark|noisy|cold", "The classroom became {}."],
    ["The classroom became hot in the:", "afternoon", "early morning|night|winter only", "It became hot in the {}."],
    ["The students found that the sun shone through the large:", "windows", "doors|lights|desks", "The sun shone through the {}."],
    ["The students wanted to keep the classroom cool without using more:", "electricity", "water|books|teachers", "They didn't want to use more {}."],
    ["One brainstormed idea was:", "painting the roof white", "closing the school|buying heaters|removing windows", "One idea was {}."],
    ["The students made a model from:", "cardboard", "metal|glass|stone", "The model was made from {}."],
    ["To test the model they used a lamp and a:", "thermometer", "ruler|compass|clock", "They used a lamp and a {}."],
    ["The coolest model had white paint and:", "plants", "curtains only|a heater|black paint", "The coolest model had white paint and {}."],
    ["The students presented their idea to the:", "head teacher", "police|mayor|parents only", "They presented it to the {}."],
    ["Asking people questions to get information is to:", "interview them", "ignore them|inform them|invite them", "Asking questions is to {}."],
    ["A device that measures temperature is a:", "thermometer", "barometer|speedometer|telescope", "It measures temperature: a {}."],
    ["\"How might we…?\" is used to:", "define a problem as a question", "end a story|give an order|complain", "\"How might we…?\" is used to {}."],
    ["\"The sun ___ through the windows.\" (shine, background)", "was shining", "shines yesterday|shined now|is shine", "The sun {} through the windows."],
    ["\"They ___ a model.\" (make, completed)", "made", "were make|make yesterday|maked", "They {} a model."],
    ["\"While they ___ the model, the lamp broke.\"", "were testing", "tested while|test|are testing", "While they {} the model, the lamp broke."],
    ["\"The lamp ___ while they were testing.\" (break)", "broke", "was breaking suddenly|breaks|broken", "The lamp {} while they were testing."],
    ["To show your work to an audience is to:", "present it", "prevent it|pretend it|press it", "Showing your work is to {}."],
    ["A thin layer that reflects sunlight is reflective:", "film", "fire|field|fill", "A thin reflecting layer is reflective {}."],
    ["The opposite of \"hot\" is:", "cool", "warm|boiling|burning", "The opposite of hot is {}."],
    ["The students' solution saves energy because it:", "doesn't need more electricity", "uses many air conditioners|needs heaters|uses more lights", "It saves energy because it {}."],
    ["The students followed design thinking because they:", "understood users, tested ideas and improved", "guessed one answer|asked nobody|gave up", "They followed it because they {}."],
    ["The main idea of the text:", "students solving a real problem with design thinking", "how to paint a roof|a science test|a trip to the garden", "The main idea is {}."]
  ], [
    ["interview", "to ask someone questions for information"],
    ["thermometer", "a device that measures temperature"],
    ["model", "a small copy of something"],
    ["present", "to show your work to others"],
    ["solution", "an answer to a problem"]
  ]);

  // ===== 3) Our design project =====
  lesson(3, { title: "Our design project", intro: "Now it's your turn! How do you plan, build and present your own design project? 🛠️",
    sections: [story("Project report (written by Kanz): The smart water bottle", [
      "Problem: Many students forget to drink enough water during the school day, especially in summer.",
      "Users: We interviewed 30 students. Most said they forgot because they were busy, and some didn't like the taste of warm water.",
      "Idea and prototype: We designed a bottle with a light that flashes every hour and a cover that keeps water cool. Our prototype was made from a recycled bottle, a small timer and cloth.",
      "Testing and improvement: Ten students used it for a week. They drank more water, but said the light was too bright, so we made it softer."]),
      { icon: "🧩", h: "Writing a project report", html: "<p>Sections: <b>Problem → Users → Ideas → Prototype → Testing → Improvements → Conclusion</b>. Use clear headings, numbers and results. Use the past simple to report what you did.</p><p class=\"pg\">📄 Page 77</p>" }] }, [
    ["The problem was that students forget to drink enough:", "water", "milk|juice|tea", "Students forget to drink enough {}."],
    ["The problem is worse in:", "summer", "winter|spring only|autumn only", "It is worse in {}."],
    ["The team interviewed ___ students.", "30", "3|300|10", "They interviewed {} students."],
    ["Most students forgot to drink because they were:", "busy", "sick|asleep|on holiday", "They forgot because they were {}."],
    ["Some students didn't like the taste of:", "warm water", "cold juice|milk|fruit", "Some disliked {}."],
    ["The bottle has a light that flashes every:", "hour", "minute|day|week", "The light flashes every {}."],
    ["The bottle's cover keeps the water:", "cool", "hot|salty|sweet", "The cover keeps water {}."],
    ["The prototype was made from a recycled bottle, a small timer and:", "cloth", "glass|metal sheets|wood planks", "It was made with a timer and {}."],
    ["___ students tested the bottle.", "Ten", "Thirty|Two|Fifty", "{} students tested it."],
    ["The test lasted:", "a week", "a day|a year|an hour", "The test lasted {}."],
    ["Testers said the light was too:", "bright", "dark|small|slow", "The light was too {}."],
    ["The team improved the bottle by making the light:", "softer", "brighter|bigger|faster", "They made the light {}."],
    ["The first section of a project report is the:", "problem", "conclusion|improvements|testing", "A report starts with the {}."],
    ["The last section of a project report is the:", "conclusion", "problem|users|ideas", "A report ends with the {}."],
    ["We report what we did using the:", "past simple", "future only|present continuous only|imperative", "We report with the {}."],
    ["Used again instead of thrown away is:", "recycled", "replaced|refused|repeated", "Used again means {}."],
    ["A device that measures time and can give a signal is a:", "timer", "tiger|tower|tailor", "A time device is a {}."],
    ["\"Ten students ___ it for a week.\" (use)", "used", "use|using|uses", "Ten students {} it for a week."],
    ["\"We ___ the light softer.\" (make)", "made", "maked|make|making", "We {} the light softer."],
    ["The opposite of \"bright\" is:", "dim", "shiny|clear|strong", "The opposite of bright is {}."],
    ["Testing with real users helps designers:", "find and fix problems", "avoid all feedback|stop the project|sell faster only", "Testing helps designers {}."],
    ["The main idea of the report:", "designing and testing a smart water bottle", "a summer holiday|how to make cloth|a cooking project", "The main idea is {}."]
  ], [
    ["project report", "a document that explains a project"],
    ["feedback", "opinions that help you improve"],
    ["recycled", "used again instead of thrown away"],
    ["timer", "a device that measures time"],
    ["conclusion", "the final part that sums up results"]
  ]);
})();
