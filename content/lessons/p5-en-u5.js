/* p5-en-u5 (built by tools/monoasm.ps1) */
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
  const PRE = "p5-en-5", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) The gifts of nature =====
  lesson(1, { title: "The gifts of nature", intro: "Nature gives us water, air, soil, plants and animals. These are natural resources! 🌳💧",
    sections: [{ icon: "🌍", h: "Natural resources", html: "<ul><li><b>Water</b>: for drinking, farming and electricity.</li><li><b>Air</b>: we need oxygen to breathe.</li><li><b>Soil</b>: plants grow in it.</li><li><b>Plants</b>: give us food, wood and cotton.</li><li><b>Animals</b>: give us milk, meat, wool and eggs.</li><li><b>Sunlight and wind</b>: clean energy.</li></ul>" },
      { icon: "♻️", h: "Renewable or not?", html: "<p><b>Renewable</b> resources do not run out: sun, wind, water. <b>Non-renewable</b> resources can run out: oil, gas, coal.</p><p>We must <b>save</b> resources: <i>turn off the tap, switch off lights, recycle paper</i>.</p>" }] }, [
    ["Things from nature that people use are natural:", "resources", "toys|machines|shops", "Things from nature that we use are natural {}."],
    ["We need ___ in the air to breathe.", "oxygen", "smoke|sand|salt", "We need {} to breathe."],
    ["Plants grow in:", "soil", "plastic|glass|metal", "Plants grow in {}."],
    ["Sheep give us:", "wool", "cotton|wood|oil", "Sheep give us {}."],
    ["Cows give us:", "milk", "wool|eggs|honey", "Cows give us {}."],
    ["Hens give us:", "eggs", "milk|wool|cotton", "Hens give us {}."],
    ["Bees give us:", "honey", "milk|wool|wood", "Bees give us {}."],
    ["We get wood from:", "trees", "rocks|fish|clouds", "We get wood from {}."],
    ["Our clothes can be made from cotton, which comes from:", "plants", "rocks|metal|fish", "Cotton comes from {}."],
    ["Resources that do not run out are:", "renewable", "non-renewable|broken|dangerous", "Resources that do not run out are {}."],
    ["Resources that can run out are:", "non-renewable", "renewable|endless|free forever", "Resources that can run out are {}."],
    ["An example of a renewable resource:", "the sun", "oil|coal|gas", "{} is a renewable resource."],
    ["An example of a non-renewable resource:", "oil", "wind|sunlight|water", "{} is a non-renewable resource."],
    ["To save water we should turn off the:", "tap", "TV|fridge|oven", "To save water we turn off the {}."],
    ["To save electricity we should switch off the:", "lights", "taps|trees|windows", "To save electricity we switch off the {}."],
    ["Using things again to make new things is:", "recycling", "wasting|polluting|burning", "Using things again is {}."],
    ["The wind can make clean:", "electricity", "smoke|oil|plastic", "The wind can make clean {}."],
    ["\"We ___ save water.\" (it is necessary)", "must", "mustn't|can't|don't", "We {} save water."],
    ["\"We ___ waste food.\" (it is wrong)", "mustn't", "must|should|can", "We {} waste food."],
    ["The opposite of \"save\" is:", "waste", "keep|protect|store", "The opposite of save is {}."],
    ["Nature's gifts are important because we need them to:", "live", "sleep only|play only|nothing", "We need nature's gifts to {}."],
    ["Trees help clean the:", "air", "cars|roads|phones", "Trees help clean the {}."]
  ], [
    ["natural resources", "useful things that come from nature"],
    ["renewable", "will not run out"],
    ["non-renewable", "can run out one day"],
    ["recycle", "use something again to make something new"],
    ["oxygen", "the gas in the air that we breathe"]
  ]);

  // ===== 2) Metals and minerals in our world =====
  lesson(2, { title: "Metals and minerals in our world", intro: "Gold, iron, copper… metals and minerals come from the ground and are all around us! ⛏️🔩",
    sections: [{ icon: "⛏️", h: "Metals and minerals", html: "<ul><li><b>Iron</b>: strong; for buildings, bridges and cars.</li><li><b>Gold</b>: shiny; for jewelry. Egypt has a gold mine called <b>Sukari</b>.</li><li><b>Copper</b>: carries electricity; for wires.</li><li><b>Aluminum</b>: light; for cans and planes.</li><li><b>Salt</b>: a mineral we eat.</li></ul>" },
      { icon: "🏺", h: "Did you know?", html: "<p>Ancient Egyptians used <b>copper</b> tools and <b>gold</b> jewelry. Tutankhamun's mask is made of gold!</p><p>We dig metals out of the ground in a <b>mine</b>. A person who works in a mine is a <b>miner</b>.</p><p>Describing materials: <i>hard, soft, shiny, heavy, light, strong</i>.</p>" }] }, [
    ["A strong metal used for buildings and bridges:", "iron", "gold|salt|paper", "{} is used for buildings and bridges."],
    ["A shiny metal used for jewelry:", "gold", "iron|copper wire|aluminum cans", "{} is used for jewelry."],
    ["The famous gold mine in Egypt is:", "Sukari", "Siwa|Giza|Nubia", "Egypt's famous gold mine is {}."],
    ["A metal that carries electricity in wires:", "copper", "wood|plastic|glass", "{} carries electricity in wires."],
    ["A light metal used for cans and planes:", "aluminum", "iron|gold|lead", "{} is used for cans and planes."],
    ["A mineral that we eat:", "salt", "iron|copper|aluminum", "{} is a mineral we eat."],
    ["Tutankhamun's mask is made of:", "gold", "plastic|paper|wood", "Tutankhamun's mask is made of {}."],
    ["Ancient Egyptians used tools made of:", "copper", "plastic|aluminum|steel only", "Ancient Egyptians used {} tools."],
    ["A place where we dig metals out of the ground:", "mine", "farm|mall|beach", "We dig metals in a {}."],
    ["A person who works in a mine is a:", "miner", "sailor|baker|pilot", "A person who works in a mine is a {}."],
    ["Metals and minerals come from the:", "ground", "sky|sea only|trees", "Metals and minerals come from the {}."],
    ["Gold is ___ and bright.", "shiny", "dull|soft as cotton|invisible", "Gold is {} and bright."],
    ["Iron is very:", "strong", "weak|soft|light as a feather", "Iron is very {}."],
    ["Aluminum is ___, so planes can fly.", "light", "heavy|dark|soft", "Aluminum is {}."],
    ["The opposite of \"heavy\" is:", "light", "strong|hard|big", "The opposite of heavy is {}."],
    ["The opposite of \"hard\" is:", "soft", "strong|shiny|heavy", "The opposite of hard is {}."],
    ["Cars and trains are mostly made of:", "iron and steel", "gold|salt|paper", "Cars are mostly made of {}."],
    ["We should recycle aluminum:", "cans", "apples|clouds|sand", "We should recycle aluminum {}."],
    ["\"This ring ___ made of gold.\" (passive)", "is", "are|am|be", "This ring {} made of gold."],
    ["\"These cans ___ made of aluminum.\" (passive)", "are", "is|am|be", "These cans {} made of aluminum."],
    ["Phosphate from Egypt is used to make:", "fertilizers", "jewelry|planes|wires", "Phosphate is used to make {}."],
    ["Metals are important because we use them to make:", "many useful things", "nothing|only toys|only food", "We use metals to make {}."]
  ], [
    ["metal", "a hard, often shiny material like iron or gold"],
    ["mineral", "a natural material from the ground, like salt"],
    ["mine", "a place where people dig metals from the ground"],
    ["miner", "a person who works in a mine"],
    ["copper", "a metal that carries electricity well"]
  ]);

  // ===== 3) Story: The little digger =====
  lesson(3, { title: "Story: The little digger", intro: "A small digger with a big heart! Read this original story about hard work and helping others. 🚜💛",
    sections: [story("Story (written by Kanz): The Little Digger", [
      "In a busy mine near the Red Sea, there was a little yellow digger called Dodo. The big diggers laughed at him. \"You are too small to dig!\" they said.",
      "Dodo was sad, but he didn't give up. Every day he practiced digging small holes, carefully and patiently.",
      "One day, a rock fell and blocked a narrow tunnel. A miner was trapped inside! The big diggers were too large to enter the tunnel.",
      "\"I can go in!\" said Dodo. He drove slowly into the tunnel, moved the rocks one by one and saved the miner. Everyone cheered. The big diggers said, \"Sorry, Dodo. You are small, but you are a hero!\""]),
      { icon: "💡", h: "The moral", html: "<p>Never judge others by their size. Everyone has something special. Hard work and patience help us succeed.</p>" }] }, [
    ["What is the little digger's name?", "Dodo", "Max|Big Bob|Rocky", "The little digger's name is {}."],
    ["What color is Dodo?", "yellow", "red|blue|black", "Dodo is {}."],
    ["Where was the mine?", "near the Red Sea", "in Alexandria|in the Delta|on the moon", "The mine was {}."],
    ["The big diggers laughed because Dodo was:", "too small", "too big|too fast|too old", "They laughed because Dodo was {}."],
    ["How did Dodo feel when they laughed?", "sad", "happy|excited|angry", "Dodo felt {}."],
    ["Dodo didn't give up. Every day he:", "practiced digging", "slept all day|ran away|cried", "Every day Dodo {}."],
    ["What blocked the tunnel?", "a rock", "a tree|a car|water", "{} blocked the tunnel."],
    ["Who was trapped inside the tunnel?", "a miner", "a big digger|a dog|a teacher", "{} was trapped inside."],
    ["Why couldn't the big diggers help?", "They were too large to enter.", "They were asleep.|They were broken.|They didn't care.", "The big diggers couldn't help: {}"],
    ["How did Dodo drive into the tunnel?", "slowly", "very fast|backwards|carelessly", "Dodo drove {} into the tunnel."],
    ["Dodo moved the rocks:", "one by one", "all at once|with magic|by shouting", "Dodo moved the rocks {}."],
    ["What did the big diggers say at the end?", "Sorry, Dodo. You are a hero!", "Go away, Dodo!|You are too slow!|We don't need you!", "At the end they said: \"{}\""],
    ["The moral of the story: never judge others by their:", "size", "kindness|work|courage", "Never judge others by their {}."],
    ["Dodo was ___ when he practiced every day.", "patient", "lazy|rude|careless", "Dodo was {}."],
    ["A person who does something brave to help others is a:", "hero", "villain|thief|loser", "A brave helper is a {}."],
    ["A long narrow passage under the ground is a:", "tunnel", "bridge|tower|window", "A passage under the ground is a {}."],
    ["\"The big diggers ___ at Dodo.\" (past of laugh)", "laughed", "laugh|laughs|laughing", "The big diggers {} at Dodo."],
    ["\"Dodo ___ the miner.\" (past of save)", "saved", "save|saves|saving", "Dodo {} the miner."],
    ["\"A rock ___ and blocked the tunnel.\" (past of fall)", "fell", "falled|falls|fall", "A rock {} and blocked the tunnel."],
    ["The opposite of \"narrow\" is:", "wide", "thin|small|short", "The opposite of narrow is {}."],
    ["\"Give up\" means:", "stop trying", "try harder|win|start", "\"Give up\" means {}."],
    ["This story teaches us about:", "hard work and patience", "being rude|laziness|giving up", "The story teaches us about {}."]
  ], [
    ["digger", "a machine that digs the ground"],
    ["tunnel", "a passage under the ground"],
    ["trapped", "not able to get out"],
    ["patient", "able to wait calmly and keep trying"],
    ["moral", "the lesson a story teaches"]
  ]);
})();
