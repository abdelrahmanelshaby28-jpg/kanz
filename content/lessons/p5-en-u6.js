/* p5-en-u6 (built by tools/monoasm.ps1) */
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
  const PRE = "p5-en-6", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Our amazing Earth =====
  lesson(1, { title: "Our amazing Earth", intro: "Our planet Earth has oceans, mountains, deserts and forests. It's the only planet we know with life! 🌍",
    sections: [{ icon: "🌍", h: "Earth facts", html: "<ul><li>Earth is the <b>third planet</b> from the Sun.</li><li>About <b>70%</b> of Earth is covered with <b>water</b>.</li><li>There are <b>seven continents</b>: Africa, Asia, Europe, North America, South America, Australia and Antarctica.</li><li>There are <b>five oceans</b>; the biggest is the <b>Pacific</b>.</li></ul>" },
      { icon: "🏔️", h: "Landforms", html: "<p><b>Mountain</b>: very high land (Mount Everest is the highest). <b>Desert</b>: dry land (the Sahara is in Africa). <b>Forest</b>: many trees (the Amazon). <b>River</b>: the Nile is one of the longest rivers in the world. <b>Island</b>: land with water all around it.</p>" }] }, [
    ["Earth is the ___ planet from the Sun.", "third", "first|fifth|tenth", "Earth is the {} planet from the Sun."],
    ["About how much of Earth is covered with water?", "70%", "10%|30%|100%", "About {} of Earth is water."],
    ["How many continents are there?", "seven", "five|three|ten", "There are {} continents."],
    ["Egypt is in the continent of:", "Africa", "Europe|Australia|South America", "Egypt is in {}."],
    ["The biggest ocean is the:", "Pacific", "Atlantic|Indian|Arctic", "The biggest ocean is the {}."],
    ["The highest mountain in the world is:", "Mount Everest", "Mount Sinai|the Alps|the Pyramids", "The highest mountain is {}."],
    ["The Sahara is a big:", "desert", "forest|ocean|island", "The Sahara is a big {}."],
    ["A place with many trees is a:", "forest", "desert|beach|volcano", "A place with many trees is a {}."],
    ["The Amazon is a famous:", "rainforest", "desert|mountain|ice sheet", "The Amazon is a famous {}."],
    ["Land with water all around it is an:", "island", "ocean|valley|oasis", "Land with water all around it is an {}."],
    ["One of the longest rivers in the world is the:", "Nile", "Thames|Seine|Jordan", "One of the longest rivers is the {}."],
    ["The coldest continent, covered in ice, is:", "Antarctica", "Africa|Asia|Australia", "The coldest continent is {}."],
    ["Very high land is a:", "mountain", "valley|plain|beach", "Very high land is a {}."],
    ["Low land between mountains is a:", "valley", "peak|cliff|tower", "Low land between mountains is a {}."],
    ["The biggest continent is:", "Asia", "Europe|Australia|Antarctica", "The biggest continent is {}."],
    ["Earth goes around the:", "Sun", "Moon|Mars|stars", "Earth goes around the {}."],
    ["Earth is the only planet we know with:", "life", "rings|two moons|no air", "Earth is the only planet we know with {}."],
    ["\"The Pacific is ___ ocean.\" (big, superlative)", "the biggest", "bigger|big|the most big", "The Pacific is {} ocean."],
    ["\"Everest is ___ than Mount Sinai.\" (high)", "higher", "highest|more high|high", "Everest is {} than Mount Sinai."],
    ["\"There ___ seven continents.\"", "are", "is|am|be", "There {} seven continents."],
    ["A large body of salt water smaller than an ocean is a:", "sea", "river|pond|puddle", "A large body of salt water is a {}."],
    ["The Red Sea is to the ___ of Egypt.", "east", "west|north only|south only", "The Red Sea is to the {} of Egypt."]
  ], [
    ["continent", "one of the seven large areas of land on Earth"],
    ["ocean", "a very large area of salt water"],
    ["island", "land with water all around it"],
    ["valley", "low land between hills or mountains"],
    ["planet", "a large round object that goes around a star"]
  ]);

  // ===== 2) Protecting the Earth =====
  lesson(2, { title: "Protecting the Earth", intro: "Our Earth is our home. Pollution hurts it, but we can help! Reduce, reuse, recycle! ♻️🌱",
    sections: [{ icon: "🏭", h: "Kinds of pollution", html: "<ul><li><b>Air pollution</b>: smoke from cars and factories.</li><li><b>Water pollution</b>: rubbish and chemicals in rivers and seas.</li><li><b>Land pollution</b>: rubbish on the ground.</li><li><b>Noise pollution</b>: too much loud noise.</li></ul>" },
      { icon: "♻️", h: "The 3 Rs", html: "<p><b>Reduce</b>: use less (less plastic, less water). <b>Reuse</b>: use things again (glass jars, cloth bags). <b>Recycle</b>: turn old things into new ones (paper, cans, bottles).</p><p>Other ways: plant trees, walk or cycle, turn off lights, don't throw rubbish in the Nile.</p><p><b>First conditional</b>: <i>If we plant trees, the air will be cleaner.</i></p>" }] }, [
    ["Smoke from cars and factories causes ___ pollution.", "air", "noise|land only|light", "Smoke causes {} pollution."],
    ["Rubbish in rivers and seas causes ___ pollution.", "water", "air|noise|light", "Rubbish in rivers causes {} pollution."],
    ["Too much loud noise is ___ pollution.", "noise", "water|land|air", "Too much loud noise is {} pollution."],
    ["Rubbish on the ground is ___ pollution.", "land", "noise|sky|sound", "Rubbish on the ground is {} pollution."],
    ["\"Use less\" means:", "reduce", "reuse|recycle|waste", "\"Use less\" means {}."],
    ["\"Use things again\" means:", "reuse", "reduce|throw away|burn", "\"Use things again\" means {}."],
    ["\"Turn old things into new ones\" means:", "recycle", "reduce|pollute|waste", "\"Turn old things into new ones\" means {}."],
    ["Instead of plastic bags we can use:", "cloth bags", "more plastic bags|paper plates only|nothing ever", "Instead of plastic bags we use {}."],
    ["We can recycle paper, cans and:", "bottles", "food|people|animals", "We can recycle paper, cans and {}."],
    ["Planting trees makes the air:", "cleaner", "dirtier|hotter|smokier", "Planting trees makes the air {}."],
    ["Walking or cycling instead of driving reduces:", "air pollution", "exercise|happiness|health", "Walking reduces {}."],
    ["We mustn't throw rubbish in the:", "Nile", "bin|recycling box|rubbish truck", "We mustn't throw rubbish in the {}."],
    ["Rubbish should go in the:", "bin", "river|street|sea", "Rubbish should go in the {}."],
    ["\"If we plant trees, the air ___ cleaner.\"", "will be", "is being|was|were", "If we plant trees, the air {} cleaner."],
    ["\"If we recycle, we ___ less rubbish.\"", "will have", "had|having|has had", "If we recycle, we {} less rubbish."],
    ["\"If you ___ off the lights, you will save energy.\"", "turn", "will turn|turned|turning", "If you {} off the lights, you will save energy."],
    ["Plastic in the sea can hurt:", "sea animals", "the sun|the moon|rocks", "Plastic in the sea can hurt {}."],
    ["The opposite of \"clean\" is:", "dirty", "fresh|pure|neat", "The opposite of clean is {}."],
    ["A person who protects nature is an:", "environmentalist", "astronaut|athlete|accountant", "A person who protects nature is an {}."],
    ["The natural world around us is the:", "environment", "kitchen|classroom only|computer", "The natural world around us is the {}."],
    ["Turning off the tap while brushing your teeth saves:", "water", "food|money only|time only", "Turning off the tap saves {}."],
    ["The 3 Rs are reduce, reuse and:", "recycle", "relax|run|read", "The 3 Rs are reduce, reuse and {}."]
  ], [
    ["pollution", "making air, water or land dirty"],
    ["reduce", "use less of something"],
    ["reuse", "use something again"],
    ["recycle", "turn old things into new things"],
    ["environment", "the natural world around us"]
  ]);

  // ===== 3) Review: Earth and us =====
  lesson(3, { title: "Review: Earth and us", intro: "Let's review everything we learned in this unit about our amazing planet and how to protect it! 🌎✅",
    sections: [story("Text (written by Kanz): A letter from Earth", [
      "Dear children,",
      "I am Earth, your home. I give you water to drink, air to breathe, soil to grow food, and beautiful places like mountains, forests and seas.",
      "But sometimes I feel sick. Smoke makes my air dirty, plastic hurts my fish, and cutting down trees makes me hot.",
      "Please help me! Plant a tree, save water, recycle your rubbish and keep the Nile clean. If you take care of me, I will take care of you.",
      "With love, Earth 🌍"]),
      { icon: "📋", h: "Unit review", html: "<ul><li>7 continents, 5 oceans; Earth is the 3rd planet from the Sun.</li><li>Landforms: mountain, valley, desert, forest, island, river.</li><li>Pollution: air, water, land, noise.</li><li>The 3 Rs: reduce, reuse, recycle.</li><li>Grammar: superlatives (the biggest) and first conditional (If…, … will …).</li></ul>" }] }, [
    ["Who wrote the letter?", "Earth", "a teacher|a scientist|the Sun", "{} wrote the letter."],
    ["Who is the letter for?", "children", "fish|trees|the Moon", "The letter is for {}."],
    ["Earth gives us water to:", "drink", "throw away|pollute|waste", "Earth gives us water to {}."],
    ["Earth gives us air to:", "breathe", "burn|sell|hide", "Earth gives us air to {}."],
    ["Earth gives us soil to:", "grow food", "build cars|make plastic|play games", "Earth gives us soil to {}."],
    ["What makes Earth's air dirty?", "smoke", "trees|flowers|rain", "{} makes Earth's air dirty."],
    ["What hurts Earth's fish?", "plastic", "clean water|seaweed|sunlight", "{} hurts Earth's fish."],
    ["Cutting down trees makes Earth:", "hot", "cold|happy|clean", "Cutting down trees makes Earth {}."],
    ["Earth asks us to keep the ___ clean.", "Nile", "car|phone|TV", "Earth asks us to keep the {} clean."],
    ["\"If you take care of me, I ___ take care of you.\"", "will", "was|did|am", "If you take care of me, I {} take care of you."],
    ["The letter ends with:", "With love, Earth", "Dear children|Once upon a time|Ingredients", "The letter ends with \"{}\"."],
    ["The letter begins with:", "Dear children", "With love|The end|Hello Moon", "The letter begins with \"{}\"."],
    ["How does Earth sometimes feel?", "sick", "excellent|bored|sleepy", "Earth sometimes feels {}."],
    ["Earth is our:", "home", "enemy|toy|school", "Earth is our {}."],
    ["The main message of the letter is:", "Please protect the Earth.", "Let's cut down trees.|Plastic is good for fish.|Smoke is clean.", "The main message: \"{}\""],
    ["A forest is a place with many:", "trees", "buildings|cars|rocks only", "A forest has many {}."],
    ["\"Asia is ___ continent.\" (big, superlative)", "the biggest", "bigger|big|the most big", "Asia is {} continent."],
    ["\"Plant a tree\" is an:", "imperative (order)", "question|negative|past sentence", "\"Plant a tree\" is an {}."],
    ["Reusing a glass jar is an example of:", "reuse", "reduce|recycle|pollute", "Reusing a jar is an example of {}."],
    ["Using a reusable water bottle helps to ___ plastic.", "reduce", "increase|throw|burn", "A reusable bottle helps to {} plastic."],
    ["A text that starts with \"Dear…\" and ends with a name is a:", "letter", "recipe|flyer|poem", "A text with \"Dear…\" is a {}."],
    ["We can all help the Earth by:", "saving water and recycling", "wasting energy|littering|polluting rivers", "We help the Earth by {}."]
  ], [
    ["landform", "a natural shape of land, like a mountain"],
    ["protect", "keep safe from harm"],
    ["litter", "rubbish left on the ground"],
    ["reusable", "can be used again and again"],
    ["planet", "a large body that moves around a star"]
  ]);
})();
