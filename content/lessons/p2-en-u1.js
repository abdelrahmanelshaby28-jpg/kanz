/* p2-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "p2-en-1", EN = true;
  const pic = t => `<span style="font-size:1.5em">${t}</span>`;
  lesson(1, { title: "Around the classroom", intro: "Welcome to school! Let's learn the places and people around our classroom. 🏫",
    sections: [{ icon: "🏫", h: "In our school", html: "<p>classroom – playground – library – teacher – pupil – desk – board – door – window – clock</p><p>This is my classroom. That is the board. My teacher is kind.</p>" }] }, [
    ["The person who teaches us is the:", "teacher", "pupil|doctor|driver", "The person who teaches us is the {}."],
    ["A child who learns at school is a:", "pupil", "teacher|farmer|pilot", "A child who learns at school is a {}."],
    ["The teacher writes on the:", "board", "floor|door|window", "The teacher writes on the {}."],
    ["We play at break time in the:", "playground", "library|kitchen|classroom", "We play at break time in the {}."],
    ["We borrow books from the:", "library", "playground|garden|bathroom", "We borrow books from the {}."],
    [`What is this? ${pic("🕐")}`, "a clock", "a door|a desk|a book", "🕐 is {}."],
    [`What is this? ${pic("🚪")}`, "a door", "a window|a board|a clock", "🚪 is {}."],
    [`What is this? ${pic("🪟")}`, "a window", "a door|a chair|a bag", "🪟 is {}."],
    ["We sit at a ____ in class.", "desk", "bed|car|tree", "We sit at a {} in class."],
    ["\"This is my ____.\" 🏫", "school", "house|car|bed", "This is my {}."],
    ["\"Good morning, ____!\" (to the teacher)", "teacher", "baby|dog|cat", "Good morning, {}!"],
    ["\"Hello, my name ____ Omar.\"", "is", "are|am|be", "Hello, my name {} Omar."],
    ["\"I ____ a pupil.\"", "am", "is|are|be", "I {} a pupil."],
    ["\"She ____ my teacher.\"", "is", "am|are|be", "She {} my teacher."],
    ["The opposite of \"open\" the door is:", "close", "push|walk|draw", "The opposite of open is {}."],
    ["In class we:", "listen to the teacher", "shout|run|sleep", "In class we {}."],
    ["When we want to speak in class we:", "raise our hand", "shout|stand on the desk|leave", "When we want to speak we {}."],
    ["We keep our classroom:", "clean and tidy", "dirty|messy|noisy", "We keep our classroom {}."],
    ["The room where we learn is the:", "classroom", "kitchen|bedroom|garage", "The room where we learn is the {}."],
    ["\"Where is the library?\" – \"It's ____ the classroom.\"", "next to", "eat|blue|happy", "It's {} the classroom."],
    ["A good pupil:", "does homework", "breaks pencils|is always late|shouts", "A good pupil {}."],
    ["\"Goodbye, teacher!\" We say it when we:", "leave school", "arrive at school|eat|sleep", "We say goodbye when we {}."]
  ], [["teacher", "a person who teaches"], ["pupil", "a child at school"], ["board", "where the teacher writes"], ["playground", "where we play at break"], ["library", "where we borrow books"]]);

  lesson(2, { title: "Our classroom objects", intro: "Pencil, eraser, ruler, sharpener… Let's name the things in our school bags! ✏️🎒",
    sections: [{ icon: "🎒", h: "School things", html: "<p>✏️ pencil – 🖊️ pen – 📏 ruler – ✂️ scissors – 📒 notebook – 📖 book – 🎒 bag – 🖍️ crayons – eraser – sharpener</p><p>What's this? – It's a ruler. What are these? – They're crayons.</p>" }] }, [
    [`What's this? ${pic("✏️")}`, "It's a pencil.", "It's a ruler.|It's a bag.|It's a desk.", "✏️ {}"],
    [`What's this? ${pic("📏")}`, "It's a ruler.", "It's a pen.|It's a book.|It's a clock.", "📏 {}"],
    [`What's this? ${pic("📒")}`, "It's a notebook.", "It's a pencil.|It's a door.|It's a cat.", "📒 {}"],
    [`What's this? ${pic("🎒")}`, "It's a bag.", "It's a book.|It's a ruler.|It's a chair.", "🎒 {}"],
    [`What are these? ${pic("🖍️🖍️")}`, "They're crayons.", "It's a crayon.|They're books.|They're bags.", "🖍️🖍️ {}"],
    [`What are these? ${pic("✂️")}`, "They're scissors.", "It's a pen.|They're pencils.|It's a ruler.", "✂️ {}"],
    ["We rub out mistakes with an:", "eraser", "ruler|bag|board", "We rub out mistakes with an {}."],
    ["We make a pencil sharp with a:", "sharpener", "ruler|book|bag", "We make a pencil sharp with a {}."],
    ["We draw straight lines with a:", "ruler", "sharpener|eraser|crayon", "We draw straight lines with a {}."],
    ["We write in a:", "notebook", "bag|clock|door", "We write in a {}."],
    ["We cut paper with:", "scissors", "an eraser|a ruler|a notebook", "We cut paper with {}."],
    ["\"I ____ a pencil.\"", "have", "has|having|am", "I {} a pencil."],
    ["\"She ____ a red bag.\"", "has", "have|having|am", "She {} a red bag."],
    ["\"This ____ my book.\"", "is", "are|am|be", "This {} my book."],
    ["\"These ____ my crayons.\"", "are", "is|am|be", "These {} my crayons."],
    ["The plural of \"pencil\" is:", "pencils", "pencil|pencilies|pencils's", "The plural of pencil is {}."],
    ["The plural of \"box\" is:", "boxes", "boxs|boxies|box", "The plural of box is {}."],
    ["\"How many pens?\" ✏️✏️✏️ – \"____ pens.\"", "Three", "Two|Four|One", "{} pens."],
    ["We put our books in our:", "bag", "shoe|cup|clock", "We put our books in our {}."],
    ["We color pictures with:", "crayons", "scissors|a ruler|an eraser", "We color pictures with {}."],
    ["\"Can I borrow your eraser, ____?\"", "please", "goodbye|sorry|hello", "Can I borrow your eraser, {}?"],
    ["We should keep our school things:", "neat and tidy", "broken|dirty|lost", "We should keep our school things {}."]
  ], [["pencil", "✏️ we write with it"], ["eraser", "we rub out mistakes with it"], ["sharpener", "makes a pencil sharp"], ["ruler", "📏 for straight lines"], ["notebook", "📒 we write in it"]]);
})();
