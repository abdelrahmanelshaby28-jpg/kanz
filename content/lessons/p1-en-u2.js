/* p1-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "p1-en-2", EN = true;
  // ===== 1) In the garden =====
  lesson(1, { title: "In the garden", intro: "Let's go to the garden! The sky is blue, the grass is green and the birds sing. 🌳🌸🐦",
    sections: [{ icon: "🌳", h: "In the garden I can see", html: "<p>🌳 tree · 🌸 flower · 🐦 bird · 🦋 butterfly · 🐝 bee · 🌱 grass · ☀️ sun · ☁️ cloud · 🐞 ladybird · 🐛 caterpillar</p><p><b>I can see a tree.</b> · <b>The sky is blue.</b> · <b>The grass is green.</b></p>" }] }, [
    ["The sky is:", "blue", "green|red|black", "The sky is {}."],
    ["The grass is:", "green", "blue|pink|purple", "The grass is {}."],
    ["A tall plant with leaves and branches:", "tree 🌳", "flower 🌸|bird 🐦|bee 🐝", "A tall plant with branches is a {}."],
    ["A pretty plant with colourful petals:", "flower 🌸", "tree 🌳|rock 🪨|cloud ☁️", "A pretty plant with petals is a {}."],
    ["It has wings and sings in the tree:", "bird 🐦", "fish 🐟|cat 🐱|snake 🐍", "It sings in the tree: a {}."],
    ["It has colourful wings and flies from flower to flower:", "butterfly 🦋", "dog 🐶|frog 🐸|cow 🐄", "It flies from flower to flower: a {}."],
    ["It makes honey:", "bee 🐝", "ant 🐜|bird 🐦|spider 🕷️", "A {} makes honey."],
    ["It shines in the sky in the day:", "sun ☀️", "moon 🌙|star ⭐|lamp 💡", "The {} shines in the day."],
    ["It is white and floats in the sky:", "cloud ☁️", "tree 🌳|flower 🌸|bird 🐦", "A {} floats in the sky."],
    ["A small red insect with black spots:", "ladybird 🐞", "bee 🐝|ant 🐜|fly 🪰", "A small red insect with spots is a {}."],
    ["\"I can ___ a tree.\" 👀", "see", "eat|sing|drink", "I can {} a tree."],
    ["\"This is a ___.\" 🐦", "bird", "tree|flower|bee", "This is a {}."],
    ["\"The flower is ___.\" 🌻", "yellow", "blue|black|grey", "The flower is {}."],
    ["\"The ___ is in the tree.\" 🐦🌳", "bird", "fish|car|cake", "The {} is in the tree."],
    ["Plants need water and:", "sun", "candy|toys|shoes", "Plants need water and {}."],
    ["We give plants:", "water 💧", "juice 🧃|milk 🥛|soda 🥤", "We give plants {}."],
    ["A baby butterfly is a:", "caterpillar 🐛", "chick 🐤|puppy 🐶|kitten 🐱", "A baby butterfly is a {}."],
    ["We should ___ flowers in the garden.", "not pick", "eat|break|step on", "We should {} flowers in the garden."],
    ["The leaves of a tree are:", "green", "blue|pink|purple", "The leaves are {}."],
    ["\"How many birds?\" 🐦🐦🐦 — \"___ birds.\"", "Three", "Two|Four|One", "{} birds."],
    ["A garden is a place with plants and:", "flowers", "cars|buses|planes", "A garden has plants and {}."],
    ["\"Look! A ___!\" 🦋", "butterfly", "bee|bird|tree", "Look! A {}!"]
  ], [
    ["garden", "a place with plants and flowers"],
    ["tree", "a tall plant with branches"],
    ["flower", "a pretty plant with petals"],
    ["sky", "it is above us and blue"],
    ["grass", "small green plants on the ground"]
  ]);

  // ===== 3) Shapes and colors =====
  lesson(3, { title: "Shapes and colors", intro: "Circles, squares, triangles and rectangles in many colours! 🔺🟦🟢", sections: [{ icon: "🔷", h: "Shapes", html: "<p>⚪ <b>circle</b> (round) · 🟥 <b>square</b> (4 equal sides) · 🔺 <b>triangle</b> (3 sides) · ▭ <b>rectangle</b> (2 long sides and 2 short sides)</p>" },
      { icon: "🎨", h: "Colours", html: "<p>🔴 red · 🔵 blue · 🟢 green · 🟡 yellow · 🟠 orange · 🟣 purple · ⚫ black · ⚪ white · 🟤 brown · 🩷 pink</p>" }] }, [
    ["A round shape:", "circle", "square|triangle|rectangle", "A round shape is a {}."],
    ["A shape with 3 sides:", "triangle", "circle|square|rectangle", "A shape with 3 sides is a {}."],
    ["A shape with 4 equal sides:", "square", "triangle|circle|oval", "A shape with 4 equal sides is a {}."],
    ["A shape with 2 long sides and 2 short sides:", "rectangle", "circle|triangle|square", "This shape is a {}."],
    ["A ball is shaped like a:", "circle", "triangle|square|rectangle", "A ball looks like a {}."],
    ["A door is shaped like a:", "rectangle", "circle|triangle|star", "A door looks like a {}."],
    ["A slice of pizza 🍕 looks like a:", "triangle", "circle|square|rectangle", "A pizza slice looks like a {}."],
    ["The sun is often drawn as a:", "circle", "triangle|square|rectangle", "We draw the sun as a {}."],
    ["How many sides does a triangle have?", "3", "4|5|0", "A triangle has {} sides."],
    ["How many sides does a square have?", "4", "3|5|2", "A square has {} sides."],
    ["How many sides does a circle have?", "0", "3|4|1", "A circle has {} straight sides."],
    ["Bananas are:", "yellow", "blue|purple|black", "Bananas are {}."],
    ["Strawberries are:", "red", "blue|green|white", "Strawberries are {}."],
    ["Oranges are:", "orange", "pink|blue|black", "Oranges are {}."],
    ["Grapes can be:", "purple", "blue only|white only|orange", "Grapes can be {}."],
    ["Milk is:", "white", "black|red|green", "Milk is {}."],
    ["Chocolate is:", "brown", "white only|blue|yellow", "Chocolate is {}."],
    ["The night sky is:", "black", "yellow|pink|orange", "The night sky is {}."],
    ["\"What colour is it?\" 🟢 — \"It's ___.\"", "green", "red|blue|yellow", "It's {}."],
    ["\"What shape is it?\" 🔺 — \"It's a ___.\"", "triangle", "circle|square|rectangle", "It's a {}."],
    ["Red and yellow make:", "orange", "green|purple|blue", "Red and yellow make {}."],
    ["Blue and yellow make:", "green", "orange|purple|pink", "Blue and yellow make {}."]
  ], [
    ["circle", "a round shape"],
    ["square", "a shape with four equal sides"],
    ["triangle", "a shape with three sides"],
    ["rectangle", "a shape with two long and two short sides"],
    ["colour", "red, blue, green and yellow are colours"]
  ]);
})();
