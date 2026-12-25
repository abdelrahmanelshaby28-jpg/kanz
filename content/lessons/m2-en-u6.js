/* m2-en-u6 (built by tools/monoasm.ps1) */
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

  // ===== 1) Turning ideas into impact =====
  lesson(1, { title: "Turning ideas into impact", intro: "Every invention starts as an idea. How do innovators turn ideas into something that changes lives? 💡🚀",
    sections: [{ icon: "💡", h: "The design process", html: "<ol><li><b>Identify</b> a problem.</li><li><b>Research</b> it: ask people, read, observe.</li><li><b>Brainstorm</b> many ideas.</li><li><b>Design</b> and build a <b>prototype</b> (a first model).</li><li><b>Test</b> it and get <b>feedback</b>.</li><li><b>Improve</b> it and try again.</li></ol>" },
      { icon: "❓", h: "Wh- questions", html: "<p>Use question words to research a problem: <b>What</b> is the problem? <b>Who</b> does it affect? <b>Where/When</b> does it happen? <b>Why</b> does it happen? <b>How often</b> do you…? <b>How</b> can we solve it?</p><p class=\"pg\">📄 Page 88</p>" }, { icon: "📖", h: "Reading — page 88", html: "<p><b>Making your Ideas Happen</b></p><p>Have you ever had a great idea and wondered how to make it real? Many inventions start with a simple thought. To turn that thought into something real and useful takes some work and a few easy steps. First, you need to find a problem. Inventors look at the world and ask, \"What could be better?\" Once they find a problem, they start thinking of ways to solve it.</p><p>Next, you need to make a plan. This means you might draw pictures, list the things you need, and decide how your invention will work. Then, you build a model of your idea using simple stuff.</p><p>After you build your model, you have to test it. You ask questions like, \"Does it do what I want it to? Is it safe? Can I make it better?\" If it doesn't work, you change it, and test it again.</p><p>Finally, when your invention works well, you might show it to other people, build a real version, or even try to sell it.</p><p>Inventions don't have to be big or complex. What's important is the impact - how your invention helps people or solves a problem. With some imagination, patience, and effort, anyone can turn a simple idea into something that makes a difference.</p>" }] }, [
    ["The first step in the design process is to:", "identify a problem", "sell the product|test the prototype|celebrate", "The first step is to {}."],
    ["Thinking of many ideas quickly is called:", "brainstorming", "testing|selling|copying", "Thinking of many ideas is {}."],
    ["A first model of an invention is a:", "prototype", "patent|poster|price", "A first model is a {}."],
    ["Comments that help you improve your work are:", "feedback", "homework|headlines|footnotes", "Helpful comments are {}."],
    ["After testing, you should:", "improve it and try again", "give up|hide it|throw it away immediately", "After testing, you should {}."],
    ["Finding information about a problem is:", "research", "rest|repair|replace", "Finding information is {}."],
    ["The effect an idea has on people's lives is its:", "impact", "price|colour|weight", "The effect on people is its {}."],
    ["A person who creates new ideas or products is an:", "inventor", "audience|employee only|visitor", "A creator of new ideas is an {}."],
    ["\"___ is the problem?\" asks about the thing.", "What", "Who|Where|When", "\"{} is the problem?\""],
    ["\"___ does it affect?\" asks about people.", "Who", "What|Where|How much", "\"{} does it affect?\""],
    ["\"___ does it happen?\" asks about the reason.", "Why", "Where|Who|Which", "\"{} does it happen?\""],
    ["\"___ often do inventors test their model?\"", "How", "What|Why|Who", "\"{} often do inventors test their model?\""],
    ["\"___ could be better?\" — the inventors ask this to find a problem.", "What", "Who|Where|When", "\"{} could be better?\""],
    ["\"___ did you build the model?\" — \"After the plan.\"", "When", "Where|Who|What", "\"{} did you build the model?\""],
    ["\"___ did you show the invention to other people?\" — \"Finally.\"", "When", "Where|Who|What", "\"{} did you show the invention to other people?\""],
    ["\"___ can we solve it?\" asks about the method.", "How", "Who|Where|Whose", "\"{} can we solve it?\""],
    ["Testing an invention helps us find:", "problems to fix", "nothing|new friends only|money only", "Testing helps us find {}."],
    ["The opposite of \"complex\" is:", "simple", "difficult|huge|expensive", "The opposite of complex is {}."],
    ["A good invention should solve a real:", "problem", "holiday|dream|song", "A good invention solves a real {}."],
    ["\"Improve\" means to:", "make better", "make worse|break|hide", "To improve means to {}."],
    ["Working in a team helps innovators because:", "people share different skills", "nobody talks|it takes longer for no reason|only one person thinks", "Teams help because {}."],
    ["Turning an idea into impact needs:", "planning, testing and patience", "luck only|money only|doing nothing", "Turning an idea into impact needs {}."]
  ], [
    ["innovator", "a person who creates new ideas or products"],
    ["prototype", "a first model of an invention"],
    ["brainstorm", "think of many ideas quickly"],
    ["feedback", "comments that help you improve"],
    ["impact", "the effect something has on people"]
  ]);

  // ===== 2) Inspiring young inventors =====
  lesson(2, { title: "Inspiring young inventors", intro: "Young people around the world invent amazing things. Read about some inspiring examples! 🧒🔧",
    sections: [story("Text (written by Kanz): Small inventors, big ideas", [
      "At the age of 15, a girl in the USA designed an app that helps people find clean water sources nearby. A boy in Kenya invented lights that scare lions away from his family's cows without hurting them.",
      "In Egypt, a team of school students built a small robot that sorts plastic and paper for recycling. They tested it at school and improved it after every test.",
      "What do these inventors have in common? They noticed a problem around them, they were curious, and they never gave up after mistakes.",
      "You don't need a big laboratory to invent. You need a notebook, an open mind and the courage to try."]),
      { icon: "🔤", h: "Vocabulary", html: "<p><b>dryer</b>, <b>messy / tidy</b>, <b>device</b>, <b>invent / invention / inventor</b>, <b>sort</b>, <b>recycle</b>, <b>laboratory</b>, <b>open-minded</b>.</p><p class=\"pg\">📄 Page 90</p>" }] }, [
    ["The girl in the USA designed an app that finds:", "clean water sources", "cheap clothes|video games|lost pets", "The app finds {}."],
    ["The boy in Kenya invented lights that scare away:", "lions", "birds|mosquitoes|elephants", "The lights scare away {}."],
    ["The lights protected his family's:", "cows", "crops only|car|house only", "The lights protected the {}."],
    ["The Egyptian students built a robot that sorts:", "plastic and paper", "books and pens|fruit and vegetables|clothes", "The robot sorts {}."],
    ["The Egyptian team improved the robot after every:", "test", "holiday|meal|exam", "They improved it after every {}."],
    ["The inventors all noticed a:", "problem around them", "famous person|lot of money|holiday", "They noticed a {}."],
    ["To invent you need a notebook, an open mind and:", "the courage to try", "a big laboratory|lots of money|famous friends", "You need {}."],
    ["A machine that dries clothes is a:", "dryer", "oven|fridge|sink", "A machine that dries clothes is a {}."],
    ["The opposite of \"messy\" is:", "tidy", "dirty|untidy|crowded", "The opposite of messy is {}."],
    ["A small machine or tool made for a purpose is a:", "device", "desk|dream|disease", "A small machine for a purpose is a {}."],
    ["To put things into groups is to:", "sort", "mix|lose|break", "To put things into groups is to {}."],
    ["The noun from \"invent\" for the thing created:", "invention", "inventor|inventing|inventive", "The thing created is an {}."],
    ["The noun from \"invent\" for the person:", "inventor", "invention|inventory|inventive", "The person who invents is an {}."],
    ["A room for scientific experiments is a:", "laboratory", "library|lavatory|lobby", "A room for experiments is a {}."],
    ["\"Open-minded\" means:", "willing to consider new ideas", "always angry|closed and stubborn|sleepy", "Open-minded means {}."],
    ["\"His room was so ___ that it was hard to find his clothes.\"", "messy", "tidy|neat|clean", "His room was so {} that it was hard to find his clothes."],
    ["\"After washing the clothes, she put them in the ___.\"", "dryer", "oven|fridge|sink", "She put the clothes in the {}."],
    ["The inventors never gave up after:", "mistakes", "lunch|school|holidays", "They never gave up after {}."],
    ["\"Inspiring\" means:", "giving people the wish to do something good", "boring|frightening|confusing", "Inspiring means {}."],
    ["\"At the age of 15\" tells us her:", "age", "address|name|height", "This phrase tells us her {}."],
    ["The main idea of the text:", "Young people can invent useful things.", "Only adults can invent.|Inventions are useless.|Lions are dangerous.", "The main idea: {}"],
    ["The text was written by:", "Kanz", "the girl in the USA|the boy in Kenya|a robot", "The text was written by {}."]
  ], [
    ["invention", "something new that is created"],
    ["device", "a small machine made for a purpose"],
    ["sort", "put things into groups"],
    ["laboratory", "a room for scientific work"],
    ["inspiring", "making people want to do great things"]
  ]);

  // ===== 3) An invention for my community =====
  lesson(3, { title: "An invention for my community", intro: "Plan and describe an invention that would help your community — a great way to finish the term! 🏘️🔧",
    sections: [story("Model paragraph (written by Kanz): A smart recycling bin", [
      "I want to invent a smart recycling bin to help my community. In my neighbourhood, people often throw plastic, paper and food waste together, so very little is recycled.",
      "My bin would use a camera and sensors to recognise each type of waste and open the right compartment automatically. A small screen would show how much waste the street has recycled each week.",
      "To make it real, I would first research recycling in my city, then design a prototype with my classmates, test it at school and improve it.",
      "I believe this invention would keep our streets cleaner, save resources and encourage everyone to recycle."]),
      { icon: "🧩", h: "Paragraph plan", html: "<ol><li>The problem in your community.</li><li>Your invention and how it works.</li><li>The steps to make it real.</li><li>Its impact on the community.</li></ol><p>Useful language: <i>I want to… / It would… / First…, then…, finally… / I believe…</i></p><p class=\"pg\">📄 Page 92</p>" }] }, [
    ["What does the writer want to invent?", "a smart recycling bin", "a flying car|a robot teacher|a solar lamp", "The writer wants to invent {}."],
    ["The problem is that people throw ___ together.", "plastic, paper and food waste", "books and pens|clothes and shoes|toys and games", "People throw {} together."],
    ["The bin would use a camera and:", "sensors", "magnets only|speakers only|wheels only", "The bin would use a camera and {}."],
    ["The bin would open the right ___ automatically.", "compartment", "window|door of the house|car", "It opens the right {}."],
    ["A small screen would show:", "how much waste was recycled", "TV shows|the weather only|games", "The screen would show {}."],
    ["The first step to make it real is to:", "research recycling in the city", "sell it|throw it away|forget it", "The first step is to {}."],
    ["The writer would design a prototype with:", "classmates", "strangers|robots only|nobody", "The writer would work with {}."],
    ["Where would they test it?", "at school", "on the moon|in a desert|in a bank", "They would test it {}."],
    ["The invention would keep the streets:", "cleaner", "dirtier|noisier|darker", "It would keep the streets {}."],
    ["The invention would encourage everyone to:", "recycle", "waste more|litter|stay inside", "It would encourage everyone to {}."],
    ["\"It would\" is used to talk about:", "an imagined result", "a past fact|a daily habit|an order", "\"It would\" talks about {}."],
    ["A part of a container that is separated from the others:", "compartment", "complement|community|competition", "A separate part of a container is a {}."],
    ["Devices that detect things like light or movement:", "sensors", "senders|sentences|seasons", "Devices that detect things are {}."],
    ["The people living in an area form a:", "community", "committee|commute|compass", "People living in an area form a {}."],
    ["\"Automatically\" means:", "by itself, without a person", "by hand|slowly|never", "Automatically means {}."],
    ["\"Save resources\" means to:", "use less of what we need", "waste materials|buy more|destroy nature", "To save resources is to {}."],
    ["A good paragraph about an invention explains the problem, the invention, the steps and the:", "impact", "price only|colour only|inventor's age", "It explains the problem, invention, steps and {}."],
    ["\"First…, then…, finally…\" are words that show:", "order (sequence)", "contrast|reason|place", "These words show {}."],
    ["\"I believe…\" introduces the writer's:", "opinion", "address|question|recipe", "\"I believe\" introduces an {}."],
    ["The neighbourhood is the area:", "around where you live", "inside a factory|on another planet|in the sea", "The neighbourhood is the area {}."],
    ["Mixing waste together makes recycling:", "harder", "easier|faster|unnecessary", "Mixing waste makes recycling {}."],
    ["The model paragraph was written by:", "Kanz", "a mayor|a famous scientist|a factory", "The model paragraph was written by {}."]
  ], [
    ["community", "the people living in an area"],
    ["compartment", "a separate part of a container"],
    ["sensor", "a device that detects light, heat or movement"],
    ["recycle", "turn waste into something new"],
    ["neighbourhood", "the area around where you live"]
  ]);
})();
