/* KG1 – English Term 2: In My Home!, Lets Move Around!, Meet the Birds Around Us!, Under the Sea!, Review units 1-4
   Built from the ministry KG1 English book (Term 1), contents grid: vocabulary, phonics, math and
   everyday skills per unit, plus the Review page. */
(() => {
  let seed = 771;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const em = w => w[1] + " " + w[0];
  const pick = (arr, n, ...not) => shuf(arr.filter(x => !not.includes(x))).slice(0, n);
  const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const NUM = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  function opt4(correct, pool) {
    const out = [correct];
    for (const x of shuf(pool)) { if (out.length >= 4) break; if (!out.includes(x)) out.push(x); }
    let k = 0; while (out.length < 4) out.push("option " + (++k));
    return out;
  }
  function build(pools) {
    const seen = new Set();
    const clean = pools.map(([name, qs]) => [name, qs.filter(q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); return true; })]);
    const levels = clean.slice(0, 10).map(([name, qs]) => ({ name, questions: qs.slice(0, 10) }));
    const left = clean.slice(0, 10).flatMap(([, qs]) => qs.slice(10)).concat(clean.slice(10).flatMap(([, qs]) => qs));
    for (const lv of levels) { while (lv.questions.length < 10 && left.length) lv.questions.push(left.shift()); }
    levels.forEach((lv, i) => { if (i === 9) lv.name = "Big challenge"; });
    return levels;
  }
  function ensure(pools, fns, min) {
    const seen = new Set(); pools.forEach(([, qs]) => qs.forEach(q => seen.add(q.q)));
    let total = seen.size;
    for (const fn of fns) { if (total >= (min || 130)) break; for (const q of fn()) { if (seen.has(q.q)) continue; seen.add(q.q); total++; pools[pools.length - 1][1].push(q); } }
  }
  function padGen(W) {
    const firstOf = w => w[0][0].toUpperCase();
    const lastOf = w => w[w.length - 1].toUpperCase();
    return [
      () => W.map(w => C(`What is the first letter of "${w[0]}"?`, opt4(firstOf(w[0]), pick(ALPHA.filter(x => x !== firstOf(w[0])), 3)), `"${w[0]}" starts with ${firstOf(w[0])}.`)),
      () => W.map(w => C(`What is the last letter of "${w[0]}"?`, opt4(lastOf(w[0]), pick(ALPHA.filter(x => x !== lastOf(w[0])), 3)), `"${w[0]}" ends with ${lastOf(w[0])}.`)),
      () => W.map(w => C(`How many letters are in "${w[0]}"?`, opt4(String(w[0].length), ["2", "3", "4", "5", "6"].filter(n => n !== String(w[0].length))), `"${w[0]}" has ${w[0].length} letters.`)),
      () => W.map(w => T(`"${w[0]}" ${w[1]} is in this lesson.`, true, "Yes, it is.")),
      () => W.map(w => C(`Which picture shows "${w[0]}"?`, opt4(em(w), pick(W, 3, w).map(em)), `"${w[0]}" is ${w[1]}.`)),
      () => W.map(w => C(`Which word starts with the letter ${firstOf(w[0])}?`, opt4(w[0], pick(W, 3, w).map(x => x[0])), `"${w[0]}" starts with ${firstOf(w[0])}.`))
    ];
  }
  const DISTRACT = [["apple", "🍎"], ["banana", "🍌"], ["orange", "🍊"], ["cat", "🐱"], ["dog", "🐶"], ["fish", "🐟"], ["car", "🚗"], ["bus", "🚌"], ["ball", "⚽"], ["book", "📖"], ["pencil", "✏️"], ["chair", "🪑"], ["table", "🪵"], ["house", "🏠"], ["door", "🚪"], ["sun", "☀️"], ["moon", "🌙"], ["star", "⭐"], ["tree", "🌳"], ["flower", "🌸"], ["water", "💧"], ["milk", "🥛"], ["bread", "🍞"], ["egg", "🥚"], ["hat", "🧢"], ["shoe", "👞"], ["sock", "🧦"], ["spoon", "🥄"], ["cup", "🥤"], ["bed", "🛏️"], ["clock", "⌚"], ["key", "🔑"], ["bag", "🎒"], ["kite", "🪁"], ["train", "🚆"], ["boat", "⛵"], ["bird", "🐦"], ["cow", "🐄"], ["duck", "🦆"], ["bee", "🐝"], ["frog", "🐸"], ["cake", "🍰"], ["juice", "🧃"], ["cheese", "🧀"]];

  function enLesson(cfg) {
    const W = cfg.words, P = [];
    P.push(["New words", W.map(w => C(`What is this? ${w[1]}`, opt4(w[0], pick(DISTRACT.filter(x => !W.some(y => y[0] === x[0])), 3).map(x => x[0])), `This is ${w[0]}.`))]);
    P.push(["Word and picture", W.map(w => C(`Which picture shows "${w[0]}"?`, opt4(em(w), pick(W, 3, w).map(em)), `"${w[0]}" is ${w[1]}.`))]);
    P.push(["Lesson questions", (cfg.extraQ || []).map(q => C(q[0], opt4(q[1], q[2]), q[3] || `Answer: ${q[1]}.`))]);
    P.push(["True or false?", [...(cfg.tf || []).map(x => T(x[0], x[1], x[2])), ...W.slice(0, 6).map(w => T(`"${w[0]}" ${w[1]} is in this lesson.`, true, "Yes, it is."))]]);
    P.push(["First letter", W.map(w => C(`What is the first letter of "${w[0]}" ${w[1]}?`, opt4(w[0][0].toUpperCase(), pick(ALPHA.filter(x => x !== w[0][0].toUpperCase()), 3)), `"${w[0]}" starts with ${w[0][0].toUpperCase()}.`))]);
    P.push(["Missing letter", W.map(w => C(`Fill in the missing letter: (…)${w[0].slice(1)} ${w[1]}`, opt4(w[0][0].toUpperCase(), pick(ALPHA.filter(x => x !== w[0][0].toUpperCase()), 3)), `"${w[0]}" starts with ${w[0][0].toUpperCase()}.`))]);
    P.push(["Which word is different?", W.slice(0, 6).map(w => C(`Which word does not belong to "${cfg.title}"?`, opt4(pick(DISTRACT.filter(x => !W.some(y => y[0] === x[0])), 1)[0][0], pick(W, 3, w).map(x => x[0])), `The other words are from this lesson.`))]);
    P.push(["Count the letters", W.slice(0, 8).map(w => C(`How many letters are in "${w[0]}"?`, opt4(String(w[0].length), ["2", "3", "4", "5", "6", "7"].filter(n => n !== String(w[0].length))), `"${w[0]}" has ${w[0].length} letters.`))]);
    P.push(["Sounds", (cfg.sounds || []).map(q => C(q[0], opt4(q[1], q[2]), q[3] || `Answer: ${q[1]}.`))]);
    P.push(["Big challenge", []]);
    ensure(P, [...padGen(W)], 130);
    registerLesson({
      id: cfg.id, lang: "en", title: cfg.title, intro: cfg.intro,
      sections: cfg.sections, terms: cfg.terms,
      levels: build(P)
    });
  }


  enLesson({
    id: "kg1-en-13", title: "Unit 1: In My Home!",
    intro: "In my home there are rooms: bedroom, bathroom, living room and kitchen. 🏠",
    sections: [
      { icon: "🏠", h: "Rooms in my home", html: "<ul><li>🛏️ <b>bedroom</b>: bed, closet</li><li>🚿 <b>bathroom</b>: toilet, sink</li><li>🛋️ <b>living room</b>: couch, carpet</li><li>🍳 <b>kitchen</b>: oven, fridge</li></ul>" },
      { icon: "🔤", h: "Phonics and math", html: "<p><b>g</b>: grapes, goat · <b>o</b>: ostrich, orange · <b>l</b>: lion, lemon. Number <b>6</b>, shape <b>oval</b>, colour <b>black</b>.</p>" }
    ],
    terms: [{ t: "bedroom", d: "the room with the bed" }, { t: "kitchen", d: "the room where we cook" }, { t: "bathroom", d: "the room where we wash" }],
    words: [["bedroom", "🛏️"], ["bed", "🛏️"], ["closet", "🚪"], ["bathroom", "🚿"], ["toilet", "🚽"], ["sink", "🚰"], ["living room", "🛋️"], ["couch", "🛋️"], ["carpet", "🧶"], ["kitchen", "🍳"], ["oven", "🔥"], ["fridge", "🧊"]],
    extraQ: [
      ["Where do we sleep?", "bedroom", ["kitchen", "bathroom", "living room"]],
      ["Where do we cook?", "kitchen", ["bedroom", "bathroom", "living room"]],
      ["Where do we wash?", "bathroom", ["kitchen", "bedroom", "living room"]],
      ["Where do we sit with the family?", "living room", ["kitchen", "bathroom", "bedroom"]],
      ["What keeps food cold?", "fridge", ["bed", "carpet", "closet"]],
      ["What number comes after 5?", "6", ["4", "7", "8"]]
    ],
    tf: [
      ["We sleep in the bedroom.", true, "Yes."], ["We cook in the bathroom.", false, "No, in the kitchen."],
      ["The fridge keeps food cold.", true, "Yes."], ["Six comes after five.", true, "Yes."],
      ["An oval is a shape.", true, "Yes."], ["Black is a colour.", true, "Yes."]
    ],
    sounds: [
      ["Which word starts with the sound G?", "goat", ["lion", "orange", "bed"]],
      ["Which word starts with the sound O?", "orange", ["goat", "lemon", "sink"]],
      ["Which word starts with the sound L?", "lemon", ["goat", "octopus", "fridge"]]
    ]
  });

  enLesson({
    id: "kg1-en-14", title: "Unit 2: Let's Move Around!",
    intro: "We travel on land, in the air and on water. 🚗✈️🚢",
    sections: [
      { icon: "🚗", h: "Land, air and water", html: "<ul><li>🛣️ <b>land</b>: car, bus, train</li><li>✈️ <b>air</b>: airplane, helicopter</li><li>🌊 <b>water</b>: boat, ship</li></ul>" },
      { icon: "🔤", h: "Phonics and math", html: "<p><b>u</b>: umbrella, up · <b>f</b>: fork, fan, frog · <b>b</b>: ball, banana, bird. Number <b>7</b>, shape <b>rectangle</b>, colour <b>white</b>.</p>" }
    ],
    terms: [{ t: "land", d: "where we walk and drive" }, { t: "air", d: "above us in the sky" }, { t: "water", d: "where boats go" }],
    words: [["car", "🚗"], ["bus", "🚌"], ["train", "🚆"], ["airplane", "✈️"], ["helicopter", "🚁"], ["boat", "⛵"], ["ship", "🚢"], ["umbrella", "☂️"], ["fork", "🍴"], ["fan", "🪭"], ["ball", "⚽"], ["banana", "🍌"]],
    extraQ: [
      ["Which one travels on land?", "car", ["airplane", "boat", "helicopter"]],
      ["Which one flies in the air?", "airplane", ["bus", "ship", "train"]],
      ["Which one travels on water?", "boat", ["car", "train", "bus"]],
      ["What number comes after 6?", "7", ["5", "8", "9"]],
      ["What shape is a door?", "rectangle", ["oval", "circle", "star"]],
      ["What colour is milk?", "white", ["black", "brown", "pink"]]
    ],
    tf: [
      ["A car travels on land.", true, "Yes."], ["A boat travels in the air.", false, "No, on water."],
      ["Seven comes after six.", true, "Yes."], ["A rectangle has four sides.", true, "Yes."],
      ["White is a colour.", true, "Yes."], ["An airplane flies.", true, "Yes."]
    ],
    sounds: [
      ["Which word starts with the sound U?", "umbrella", ["car", "boat", "train"]],
      ["Which word starts with the sound F?", "fork", ["bus", "ship", "ball"]],
      ["Which word starts with the sound B?", "banana", ["train", "airplane", "fan"]]
    ]
  });

  enLesson({
    id: "kg1-en-15", title: "Unit 3: Meet the Birds Around Us!",
    intro: "Birds have a beak, feathers and wings. Some birds can fly, some can swim. 🦜",
    sections: [
      { icon: "🦜", h: "Birds around us", html: "<ul><li>🦜 <b>parrot</b>, 🦅 <b>eagle</b>, 🦉 <b>owl</b></li><li>🦩 <b>flamingo</b>, 🦆 <b>duck</b>, <b>goose</b>, 🦚 <b>peacock</b></li><li>Every bird has a <b>beak</b>, <b>feathers</b> and <b>wings</b>.</li></ul>" },
      { icon: "🔤", h: "Phonics and math", html: "<p><b>j</b>: jam, jacket, jellyfish · <b>w</b>: whale, window, watermelon · <b>v</b>: van, violin, vase. Numbers <b>8</b> and <b>9</b>, shape <b>moon</b>, colour <b>brown</b>.</p>" }
    ],
    terms: [{ t: "beak", d: "the bird's mouth" }, { t: "feathers", d: "what covers a bird" }, { t: "wings", d: "what a bird flies with" }],
    words: [["parrot", "🦜"], ["eagle", "🦅"], ["owl", "🦉"], ["flamingo", "🦩"], ["duck", "🦆"], ["goose", "🪿"], ["peacock", "🦚"], ["beak", "🐦"], ["feathers", "🪶"], ["wings", "🪽"], ["jam", "🍯"], ["violin", "🎻"]],
    extraQ: [
      ["What covers a bird's body?", "feathers", ["fur", "scales", "wool"]],
      ["What does a bird use to fly?", "wings", ["legs", "tail", "beak"]],
      ["Which bird can swim?", "duck", ["eagle", "parrot", "owl"]],
      ["Which bird is awake at night?", "owl", ["duck", "peacock", "flamingo"]],
      ["What number comes after 7?", "8", ["6", "9", "10"]],
      ["What colour is chocolate?", "brown", ["black", "white", "pink"]]
    ],
    tf: [
      ["A bird has feathers.", true, "Yes."], ["A bird has a beak.", true, "Yes."],
      ["Nine comes after eight.", true, "Yes."], ["An owl sleeps at night and flies in the day.", false, "No, the owl is awake at night."],
      ["Brown is a colour.", true, "Yes."], ["A duck can swim.", true, "Yes."]
    ],
    sounds: [
      ["Which word starts with the sound J?", "jam", ["duck", "owl", "van"]],
      ["Which word starts with the sound W?", "watermelon", ["parrot", "jam", "violin"]],
      ["Which word starts with the sound V?", "violin", ["wings", "eagle", "jam"]]
    ]
  });

  enLesson({
    id: "kg1-en-16", title: "Unit 4: Under the Sea!",
    intro: "Under the sea there are fish, sharks, crabs and dolphins. Some are big and some are small. 🐟",
    sections: [
      { icon: "🐟", h: "Sea creatures", html: "<ul><li>🐟 <b>fish</b>, 🦈 <b>shark</b>, 🦀 <b>crab</b>, ⭐ <b>starfish</b></li><li>🐬 <b>dolphin</b>, 🦭 <b>seal</b>, 🐠 <b>seahorse</b>, 🐢 <b>sea turtle</b></li><li>Opposites: <b>big</b> and <b>small</b>.</li></ul>" },
      { icon: "🔤", h: "Phonics and math", html: "<p><b>z</b>: zebra, zero, zoo · <b>y</b>: yo-yo, yogurt, yarn · <b>x</b>: fox, X-ray · <b>q</b>: queen, quack, quiet. Number <b>10</b>, shape <b>diamond</b>, colour <b>pink</b>.</p>" }
    ],
    terms: [{ t: "big", d: "not small" }, { t: "small", d: "not big" }, { t: "sea", d: "the water where fish live" }],
    words: [["fish", "🐟"], ["shark", "🦈"], ["crab", "🦀"], ["starfish", "⭐"], ["dolphin", "🐬"], ["seal", "🦭"], ["seahorse", "🐠"], ["sea turtle", "🐢"], ["big", "🐋"], ["small", "🐠"], ["zebra", "🦓"], ["queen", "👑"]],
    extraQ: [
      ["Which sea animal is the biggest?", "whale", ["crab", "starfish", "seahorse"]],
      ["Which one is small?", "starfish", ["whale", "shark", "dolphin"]],
      ["What number comes after 9?", "10", ["8", "11", "12"]],
      ["What shape is this 🔷?", "diamond", ["oval", "rectangle", "moon"]],
      ["What colour is this 🌸?", "pink", ["black", "white", "brown"]],
      ["Which sea animal has eight legs?", "crab", ["dolphin", "shark", "seal"]]
    ],
    tf: [
      ["A shark lives in the sea.", true, "Yes."], ["A crab has eight legs.", true, "Yes."],
      ["Ten comes after nine.", true, "Yes."], ["A whale is small.", false, "No, a whale is big."],
      ["Pink is a colour.", true, "Yes."], ["A dolphin lives in the sea.", true, "Yes."]
    ],
    sounds: [
      ["Which word starts with the sound Z?", "zebra", ["fish", "queen", "dolphin"]],
      ["Which word starts with the sound Y?", "yogurt", ["shark", "zebra", "crab"]],
      ["Which word starts with the sound Q?", "queen", ["seal", "fish", "yarn"]]
    ]
  });

  (() => {
    const L = [["G", ["grapes", "goat", "gorilla"]], ["O", ["orange", "octopus", "ostrich"]], ["L", ["lion", "lemon", "lollipop"]], ["U", ["umbrella", "up"]], ["F", ["fork", "fan", "frog"]], ["B", ["ball", "banana", "bird"]], ["J", ["jam", "jacket", "jellyfish"]], ["W", ["whale", "window", "watermelon"]], ["V", ["van", "violin", "vase"]], ["Z", ["zebra", "zero", "zoo"]], ["Y", ["yogurt", "yarn"]], ["X", ["fox", "X-ray"]], ["Q", ["queen", "quack", "quiet"]]];
    const W = [["oval", "⭕"], ["rectangle", "▭"], ["moon", "🌙"], ["diamond", "🔷"], ["black", "⚫"], ["white", "⚪"], ["brown", "🟤"], ["pink", "🌸"], ["six", "6️⃣"], ["seven", "7️⃣"], ["eight", "8️⃣"], ["nine", "9️⃣"], ["ten", "🔟"]];
    const P = [];
    P.push(["Letters", L.map(([l, ws]) => C(`Which word starts with the letter ${l}?`, opt4(ws[0], pick(L.filter(x => x[0] !== l).map(x => x[1][0]), 3)), `"${ws[0]}" starts with ${l}.`))]);
    P.push(["Letter sounds", L.flatMap(([l, ws]) => ws.map(w => C(`What is the first letter of "${w}"?`, opt4(l, pick(L.filter(x => x[0] !== l).map(x => x[0]), 3)), `"${w}" starts with ${l}.`)))]);
    P.push(["Shapes", W.slice(0, 4).map(w => C(`Which shape is ${w[1]}?`, opt4(w[0], pick(W.slice(0, 4), 3, w).map(x => x[0])), `${w[1]} is ${w[0]}.`))]);
    P.push(["Colours", W.slice(4, 8).map(w => C(`Which colour is ${w[1]}?`, opt4(w[0], pick(W.slice(4, 8), 3, w).map(x => x[0])), `${w[1]} is ${w[0]}.`))]);
    P.push(["Numbers", W.slice(8).map(w => C(`Which number is ${w[1]}?`, opt4(w[0], pick(W.slice(8), 3, w).map(x => x[0])), `${w[1]} is ${w[0]}.`))]);
    P.push(["Cut and paste shapes", [
      C("How many sides does a rectangle have?", opt4("four", ["three", "two", "five"]), "A rectangle has four sides."),
      C("How many sides does a diamond have?", opt4("four", ["three", "five", "six"]), "A diamond has four sides."),
      C("Which shape is round and long?", opt4("oval", ["rectangle", "diamond", "moon"]), "An oval is round and long."),
      C("Which shape looks like the moon?", opt4("moon", ["oval", "rectangle", "diamond"]), "The moon shape is a crescent."),
      C("Which shape is this ⭕?", opt4("oval", ["rectangle", "diamond", "moon"]), "It is an oval.")
    ]]);
    P.push(["Counting 6 to 10", [
      C("5, 6, 7, ... what comes next?", opt4("8", ["9", "6", "10"]), "Next is 8."),
      C("7, 8, 9, ... what comes next?", opt4("10", ["6", "7", "11"]), "Next is 10."),
      C("How many fingers on two hands?", opt4("ten", ["five", "eight", "nine"]), "Ten fingers."),
      C("Which is bigger: 8 or 10?", opt4("10", ["8", "6", "7"]), "10 is bigger."),
      C("Which is smaller: 6 or 9?", opt4("6", ["9", "10", "8"]), "6 is smaller.")
    ]]);
    P.push(["Rooms and travel", [
      C("Where do we sleep?", opt4("bedroom", ["kitchen", "bathroom", "garden"]), "In the bedroom."),
      C("Which one travels in the air?", opt4("airplane", ["bus", "boat", "train"]), "An airplane flies."),
      C("Which one travels on water?", opt4("ship", ["car", "bus", "train"]), "A ship sails on water.")
    ]]);
    P.push(["More practice", L.slice(0, 10).map(([l, ws]) => C(`Which letter starts the word "${ws[1] || ws[0]}"?`, opt4(l, pick(L.filter(x => x[0] !== l).map(x => x[0]), 3)), `"${ws[1] || ws[0]}" starts with ${l}.`))]);
    P.push(["Big challenge", []]);
    ensure(P, [...padGen(W)], 130);
    registerLesson({
      id: "kg1-en-17", lang: "en", title: "Review units 1–4 (Term 2)",
      intro: "We learned rooms, travel, birds and sea animals: letters Gg–Qq, numbers 6–10, four shapes and four colours. 🏆",
      sections: [
        { icon: "🔤", h: "Letters Gg–Qq", html: `<p>${L.map(x => `<b>${x[0]}</b>: ${x[1].join(", ")}`).join(" · ")}</p>` },
        { icon: "🔢", h: "Numbers, shapes and colours", html: "<p><b>Numbers</b>: 6, 7, 8, 9, 10.</p><p><b>Shapes</b>: oval, rectangle, moon, diamond.</p><p><b>Colours</b>: black, white, brown, pink.</p>" },
        { icon: "✂️", h: "Project: Cut and paste shapes", html: "<p>Cut shapes from paper and paste them to make a picture. Say the name of every shape.</p>" }
      ],
      terms: [{ t: "review", d: "we look at what we learned" }, { t: "shape", d: "oval, rectangle, moon, diamond" }, { t: "colour", d: "black, white, brown, pink" },{"t":"project","d":"planned work to reach a goal. (هتدرسه بالتفصيل في الصف الأول الإعدادي)"}],
      words: W, levels: build(P)
    });
  })();
})();
