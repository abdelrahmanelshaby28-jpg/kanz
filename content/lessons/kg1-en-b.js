/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-en-9":"Page 37","kg1-en-10":"Page 63","kg1-en-11":"Page 12","kg1-en-12":"Page 90"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { if (s[i].html.indexOf('class="pg"') < 0) { s[i].html += '<p class="pg">📄 ' + PG[o.id] + '</p>'; } break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* KG1 – English: Unit 3 (My Body, My Care!), Unit 4 (My Family Picnic!), Colours, Review units 1–4
   Built from the ministry KG1 English book (Term 1), contents grid: vocabulary, phonics, math and
   everyday skills per unit, plus the Review page. */
(() => {
  let seed = 771;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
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

  /* ===== Unit 3: My Body, My Care! ===== */
  enLesson({
    id: "kg1-en-9", title: "My Body, My Care!",
    intro: "My body has many parts: hair, head, face, eyes, ears, nose, mouth, teeth, arms, hands, legs and feet. I take care of my body every day. 🧼",
    sections: [
      { icon: "🙂", h: "My face", html: "<p>I have <b>hair</b>, a <b>head</b> and a <b>face</b>. On my face: <b>eyes</b> 👀, <b>ears</b> 👂, a <b>nose</b> 👃, a <b>mouth</b> 👄 and <b>teeth</b> 🦷.</p>" },
      { icon: "💪", h: "My body", html: "<p>I have <b>arms</b>, <b>hands</b>, <b>legs</b> and <b>feet</b>. I use my hands to clap and my legs to run.</p>" },
      { icon: "🧼", h: "I take care of my body", html: "<p>I wash my hands with <b>soap</b> 🧼 and <b>water</b> 💧. I brush my <b>teeth</b> with a <b>toothbrush</b> 🪥. I wash my face with a <b>towel</b>.</p>" },
      { icon: "🔢", h: "Math: number 3, star, yellow", html: "<p><b>Number 3</b>: 1, 2, 3. <b>Shape</b>: star ⭐. <b>Colour</b>: yellow 🟡.</p>" }
    ],
    terms: [{ t: "eyes", d: "we see with them" }, { t: "ears", d: "we hear with them" }, { t: "soap", d: "we wash our hands with it" }, { t: "star", d: "a shape ⭐" }],
    words: [["hair", "💇"], ["head", "🗣️"], ["face", "🙂"], ["eyes", "👀"], ["ears", "👂"], ["nose", "👃"], ["mouth", "👄"], ["teeth", "🦷"], ["arms", "💪"], ["hands", "✋"], ["legs", "🦵"], ["feet", "🦶"], ["soap", "🧼"], ["toothbrush", "🪥"], ["towel", "🧻"], ["water", "💧"]],
    extraQ: [
      ["What do we see with?", "eyes", ["ears", "nose", "mouth"], "We see with our eyes."],
      ["What do we hear with?", "ears", ["eyes", "hands", "feet"], "We hear with our ears."],
      ["What do we smell with?", "nose", ["eyes", "teeth", "legs"], "We smell with our nose."],
      ["What do we eat with?", "mouth", ["ears", "arms", "feet"], "We eat with our mouth."],
      ["What do we brush?", "teeth", ["hands", "feet", "hair"], "We brush our teeth."],
      ["What do we wash our hands with?", "soap", ["milk", "juice", "bread"], "We wash our hands with soap and water."],
      ["How many eyes do we have?", "two", ["one", "three", "four"], "We have two eyes."],
      ["How many noses do we have?", "one", ["two", "three", "four"], "We have one nose."],
      ["How many hands do we have?", "two", ["one", "four", "five"], "We have two hands."],
      ["What number comes after 2?", "3", ["1", "4", "5"], "1, 2, 3."],
      ["What colour is the sun?", "yellow", ["blue", "green", "red"], "The sun is yellow."],
      ["What shape is this ⭐?", "star", ["circle", "square", "triangle"], "It is a star."]
    ],
    tf: [
      ["We see with our eyes.", true, "Yes."],
      ["We hear with our nose.", false, "No, we hear with our ears."],
      ["We brush our teeth with a toothbrush.", true, "Yes."],
      ["We have three noses.", false, "No, we have one nose."],
      ["We wash our hands with soap.", true, "Yes."],
      ["A star is a shape.", true, "Yes."],
      ["Yellow is a colour.", true, "Yes."],
      ["We have four hands.", false, "No, we have two hands."]
    ],
    sounds: [
      ["Which word starts with the sound P?", "pen", ["dog", "cat", "sun"], "Pen starts with P."],
      ["Which word starts with the sound H?", "hat", ["sun", "egg", "moon"], "Hat starts with H."],
      ["Which word starts with the sound D?", "dog", ["pen", "kite", "apple"], "Dog starts with D."],
      ["Which word starts with the sound R?", "rabbit", ["table", "book", "cup"], "Rabbit starts with R."]
    ]
  });

  /* ===== Unit 4: My Family Picnic! ===== */
  enLesson({
    id: "kg1-en-10", title: "My Family Picnic!",
    intro: "My family goes to the garden for a picnic: grandfather, grandmother, father, mother, sister and brother. We eat fruits, chocolate, chips, a sandwich and drink juice. 🧺",
    sections: [
      { icon: "👨‍👩‍👧‍👦", h: "My family", html: "<p><b>grandfather</b> 👴, <b>grandmother</b> 👵, <b>father</b> 👨, <b>mother</b> 👩, <b>sister</b> 👧, <b>brother</b> 👦 and <b>baby</b> 👶.</p>" },
      { icon: "🌳", h: "In the garden", html: "<p>We sit in the <b>garden</b> under a <b>tree</b> 🌳, near the <b>flowers</b> 🌸 and the <b>grass</b> 🌿.</p>" },
      { icon: "🥪", h: "Picnic food", html: "<p>We take <b>fruits</b> 🍎, <b>chocolate</b> 🍫, <b>chips</b> 🍟, a <b>sandwich</b> 🥪 and <b>juice</b> 🧃.</p>" },
      { icon: "🔢", h: "Math: 4 and 5, heart, triangle, green, orange", html: "<p><b>Numbers</b>: 4 and 5. <b>Shapes</b>: heart ❤️ and triangle 🔺. <b>Colours</b>: green 🟢 and orange 🟠.</p>" }
    ],
    terms: [{ t: "grandfather", d: "my father's father" }, { t: "grandmother", d: "my mother's mother" }, { t: "picnic", d: "a meal outside" }, { t: "garden", d: "a place with grass and trees" }],
    words: [["grandfather", "👴"], ["grandmother", "👵"], ["father", "👨"], ["mother", "👩"], ["sister", "👧"], ["brother", "👦"], ["baby", "👶"], ["garden", "🌳"], ["tree", "🌳"], ["flower", "🌸"], ["grass", "🌿"], ["fruits", "🍎"], ["chocolate", "🍫"], ["chips", "🍟"], ["juice", "🧃"], ["sandwich", "🥪"]],
    extraQ: [
      ["Who is my father's father?", "grandfather", ["brother", "baby", "sister"], "My father's father is my grandfather."],
      ["Who is my mother's mother?", "grandmother", ["aunt", "brother", "father"], "My mother's mother is my grandmother."],
      ["Who is my parents' daughter?", "sister", ["brother", "grandfather", "baby"], "My parents' daughter is my sister."],
      ["Who is my parents' son?", "brother", ["sister", "mother", "grandmother"], "My parents' son is my brother."],
      ["Where do we have a picnic?", "in the garden", ["in the classroom", "in the car", "in the bath"], "We have a picnic in the garden."],
      ["What do we drink at a picnic?", "juice", ["soap", "milk?", "water?"], "We drink juice."],
      ["What colour is the grass?", "green", ["red", "blue", "yellow"], "Grass is green."],
      ["What shape is this ❤️?", "heart", ["circle", "square", "star"], "It is a heart."],
      ["What shape is this 🔺?", "triangle", ["heart", "circle", "square"], "It is a triangle."],
      ["What number comes after 4?", "5", ["3", "6", "2"], "4, 5."],
      ["What colour is an orange?", "orange", ["blue", "green", "black"], "An orange is orange."],
      ["What do we eat at a picnic?", "sandwich", ["soap", "a pencil", "a chair"], "We eat a sandwich."]
    ],
    tf: [
      ["Grandfather is in my family.", true, "Yes."],
      ["A picnic is in the classroom.", false, "No, a picnic is outside in the garden."],
      ["Grass is green.", true, "Yes."],
      ["We drink juice at a picnic.", true, "Yes."],
      ["A heart is a shape.", true, "Yes."],
      ["We eat soap at a picnic.", false, "No, we eat sandwiches and fruits."],
      ["Grandmother is my mother's mother.", true, "Yes."],
      ["A triangle has four sides.", false, "No, a triangle has three sides."]
    ],
    sounds: [
      ["Which word starts with the sound E?", "egg", ["cat", "dog", "sun"], "Egg starts with E."],
      ["Which word starts with the sound C?", "cow", ["apple", "pen", "kite"], "Cow starts with C."],
      ["Which word starts with the sound K?", "kite", ["book", "table", "moon"], "Kite starts with K."],
      ["Which word starts with the sound M?", "mom", ["sun", "egg", "dog"], "Mom starts with M."]
    ]
  });

  /* ===== Colours ===== */
  enLesson({
    id: "kg1-en-11", title: "Colours: red, blue, yellow, green, orange",
    intro: "The book gives us a colour in every unit: red, blue, yellow, green and orange. Let's find these colours everywhere! 🎨",
    sections: [
      { icon: "🔴", h: "Five colours", html: "<ul><li>🔴 <b>red</b> — the apple, the flower</li><li>🔵 <b>blue</b> — the sky, the sea</li><li>🟡 <b>yellow</b> — the sun, the banana</li><li>🟢 <b>green</b> — the grass, the tree</li><li>🟠 <b>orange</b> — the orange, the carrot</li></ul>" },
      { icon: "🎨", h: "Colours in the book", html: "<p>Unit 1: <b>red</b>. Unit 2: <b>blue</b>. Unit 3: <b>yellow</b>. Unit 4: <b>green</b> and <b>orange</b>.</p>" }
    ],
    terms: [{ t: "red", d: "🔴" }, { t: "blue", d: "🔵" }, { t: "yellow", d: "🟡" }, { t: "green", d: "🟢" }, { t: "orange", d: "🟠" }],
    words: [["red", "🔴"], ["blue", "🔵"], ["yellow", "🟡"], ["green", "🟢"], ["orange", "🟠"], ["apple", "🍎"], ["sky", "🌌"], ["sun", "☀️"], ["grass", "🌿"], ["banana", "🍌"]],
    extraQ: [
      ["What colour is the apple?", "red", ["blue", "green", "yellow"], "The apple is red."],
      ["What colour is the sky?", "blue", ["red", "green", "orange"], "The sky is blue."],
      ["What colour is the sun?", "yellow", ["blue", "black", "green"], "The sun is yellow."],
      ["What colour is the grass?", "green", ["red", "blue", "yellow"], "The grass is green."],
      ["What colour is an orange?", "orange", ["red", "blue", "green"], "An orange is orange."],
      ["What colour is a banana?", "yellow", ["blue", "red", "orange"], "A banana is yellow."],
      ["Which colour is this 🔴?", "red", ["blue", "yellow", "green"], "🔴 is red."],
      ["Which colour is this 🔵?", "blue", ["red", "green", "orange"], "🔵 is blue."],
      ["Which colour is this 🟢?", "green", ["yellow", "red", "orange"], "🟢 is green."],
      ["Which colour is this 🟠?", "orange", ["blue", "yellow", "red"], "🟠 is orange."]
    ],
    tf: [
      ["Red is a colour.", true, "Yes."],
      ["The sun is blue.", false, "No, the sun is yellow."],
      ["Grass is green.", true, "Yes."],
      ["The sky is red.", false, "No, the sky is blue."],
      ["An orange is orange.", true, "Yes."],
      ["There are five colours in the book.", true, "Yes: red, blue, yellow, green, orange."]
    ],
    sounds: [
      ["Which word starts with the sound R?", "red", ["blue", "green", "yellow"], "Red starts with R."],
      ["Which word starts with the sound B?", "blue", ["red", "orange", "green"], "Blue starts with B."]
    ]
  });

  /* ===== Review units 1–4 ===== */
  (() => {
    const L = [["T", ["train", "toys", "turtle"]], ["I", ["insect", "ink"]], ["S", ["star", "sun", "school"]], ["A", ["apple", "ant"]], ["N", ["nest", "night", "numbers"]], ["P", ["pen", "pants", "pan"]], ["H", ["heart", "honey", "helicopter"]], ["D", ["dog", "desk", "dress"]], ["R", ["rabbit", "robot", "rice"]], ["E", ["egg", "eagle", "elephant"]], ["C", ["cow", "cloud", "cap"]], ["K", ["kiwi", "kite"]], ["M", ["mom", "man", "mud"]]];
    const W = [["red", "🔴"], ["blue", "🔵"], ["yellow", "🟡"], ["green", "🟢"], ["orange", "🟠"], ["circle", "⭕"], ["square", "⬜"], ["star", "⭐"], ["heart", "❤️"], ["triangle", "🔺"], ["one", "1️⃣"], ["two", "2️⃣"], ["three", "3️⃣"], ["four", "4️⃣"], ["five", "5️⃣"], ["teacher", "👩‍🏫"], ["book", "📖"], ["pencil", "✏️"]];
    const P = [];
    P.push(["Letters", L.map(([l, ws]) => C(`Which word starts with the letter ${l}?`, opt4(ws[0], pick(L.filter(x => x[0] !== l).map(x => x[1][0]), 3)), `"${ws[0]}" starts with ${l}.`))]);
    P.push(["Letter sounds", L.flatMap(([l, ws]) => ws.map(w => C(`What is the first letter of "${w}"?`, opt4(l, pick(L.filter(x => x[0] !== l).map(x => x[0]), 3)), `"${w}" starts with ${l}.`)))]);
    P.push(["Colours", W.slice(0, 5).map(w => C(`Which colour is ${w[1]}?`, opt4(w[0], pick(W.slice(0, 5), 3, w).map(x => x[0])), `${w[1]} is ${w[0]}.`))]);
    P.push(["Shapes", W.slice(5, 10).map(w => C(`Which shape is ${w[1]}?`, opt4(w[0], pick(W.slice(5, 10), 3, w).map(x => x[0])), `${w[1]} is a ${w[0]}.`))]);
    P.push(["Numbers", W.slice(10, 15).map(w => C(`Which number is ${w[1]}?`, opt4(w[0], pick(W.slice(10, 15), 3, w).map(x => x[0])), `${w[1]} is ${w[0]}.`))]);
    P.push(["Classroom", W.slice(15).map(w => C(`What is this? ${w[1]}`, opt4(w[0], pick(W.slice(15), 3, w).map(x => x[0])), `This is a ${w[0]}.`))]);
    P.push(["Counting", [
      C("How many eyes do you have?", opt4("two", ["one", "three", "four"]), "Two eyes."),
      C("How many legs does a cat have?", opt4("four", ["two", "three", "five"]), "A cat has four legs."),
      C("How many fingers on one hand?", opt4("five", ["two", "three", "four"]), "Five fingers."),
      C("1, 2, 3, 4, … what comes next?", opt4("5", ["2", "3", "6"]), "Next is 5."),
      C("2, 3, 4, … what comes next?", opt4("5", ["1", "6", "7"]), "Next is 5."),
      C("How many colours are in the book?", opt4("five", ["two", "three", "four"]), "Red, blue, yellow, green, orange."),
      C("How many shapes are in the review?", opt4("five", ["two", "three", "four"]), "Circle, square, star, heart, triangle."),
      C("How many letters are in \"cat\"?", opt4("3", ["2", "4", "5"]), "\"cat\" has three letters.")
    ]]);
    P.push(["My classroom", [
      C("What do we write with?", opt4("a pencil", ["a chair", "a table", "a door"]), "We write with a pencil."),
      C("What do we read?", opt4("a book", ["a chair", "a bag", "a cup"]), "We read a book."),
      C("Where do we sit in the classroom?", opt4("on a chair", ["on a tree", "on a bus", "on a cloud"]), "We sit on a chair."),
      C("Who teaches us?", opt4("the teacher", ["the driver", "the doctor", "the baker"]), "The teacher teaches us."),
      C("What do we carry our books in?", opt4("a school bag", ["a cup", "a shoe", "a plate"]), "We carry books in a school bag."),
      C("What do we play on in the playground?", opt4("the swing", ["the board", "the desk", "the pencil"]), "We play on the swing.")
    ]]);
    P.push(["True or false?", [
      T("Red is a colour.", true, "Yes."), T("A triangle has three sides.", true, "Yes."), T("A circle has four corners.", false, "No, a circle has no corners."),
      T("We read a book.", true, "Yes."), T("A cat has two legs.", false, "No, a cat has four legs."), T("\"Sun\" starts with S.", true, "Yes."),
      T("Five comes after four.", true, "Yes."), T("Blue is a number.", false, "No, blue is a colour."), T("A star is a shape.", true, "Yes."), T("\"Egg\" starts with A.", false, "No, it starts with E.")
    ]]);
    P.push(["Big challenge", []]);
    ensure(P, [...padGen(W)], 130);
    registerLesson({
      id: "kg1-en-12", lang: "en", title: "Review units 1–4",
      intro: "We learned a lot: letters Tt–Mm, numbers 1–5, five shapes and five colours. Let's review them all! 🏆",
      sections: [
        { icon: "🔤", h: "Letters Tt–Mm", html: `<p>${L.map(x => `<b>${x[0]}</b>: ${x[1].join(", ")}`).join(" · ")}</p>` },
        { icon: "🔢", h: "Numbers 1–5", html: "<p>1 one · 2 two · 3 three · 4 four · 5 five</p>" },
        { icon: "⭐", h: "Shapes and colours", html: "<p><b>Shapes</b>: circle, square, star, heart, triangle.</p><p><b>Colours</b>: red, blue, yellow, green, orange.</p>" },
        { icon: "🎒", h: "Project: My Classroom", html: "<p>Draw your classroom: a board, a table, a chair, a book, a pencil and your school bag. Say what you see.</p>" }
      ],
      terms: [{ t: "review", d: "we look at what we learned" }, { t: "shape", d: "circle, square, star, heart, triangle" }, { t: "colour", d: "red, blue, yellow, green, orange" }],
      words: W, levels: build(P)
    });
  })();
})();
