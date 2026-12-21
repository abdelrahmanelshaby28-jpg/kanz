/* p2-en-u6 (built by tools/monoasm.ps1) */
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
  const PRE = "p2-en-6", EN = true;
  const pic = t => `<span style="font-size:1.5em">${t}</span>`;
  lesson(1, { title: "Rooms at home", intro: "Living room, bedroom, kitchen, bathroom… Every room has its job! 🏠",
    sections: [{ icon: "🏠", h: "Rooms", html: "<ul><li><b>living room</b>: we sit and watch TV 🛋️📺</li><li><b>bedroom</b>: we sleep 🛏️</li><li><b>kitchen</b>: we cook 🍳</li><li><b>bathroom</b>: we wash 🚿</li><li><b>dining room</b>: we eat 🍽️</li><li><b>garden</b>: we play and plant 🌳</li></ul>" }] }, [
    ["We sleep in the:", "bedroom", "kitchen|bathroom|garden", "We sleep in the {}."],
    ["We cook in the:", "kitchen", "bedroom|bathroom|living room", "We cook in the {}."],
    ["We wash in the:", "bathroom", "kitchen|garden|bedroom", "We wash in the {}."],
    ["We watch TV in the:", "living room", "bathroom|kitchen|garage", "We watch TV in the {}."],
    ["We eat dinner in the:", "dining room", "bathroom|bedroom|garage", "We eat dinner in the {}."],
    ["We plant flowers in the:", "garden", "kitchen|bathroom|bedroom", "We plant flowers in the {}."],
    ["The car is kept in the:", "garage", "kitchen|bedroom|bathroom", "The car is kept in the {}."],
    [`Which room has this? ${pic("🛁")}`, "the bathroom", "the kitchen|the bedroom|the garden", "🛁 is in {}."],
    [`Which room has this? ${pic("🍳")}`, "the kitchen", "the bedroom|the bathroom|the garage", "🍳 is in {}."],
    [`Which room has this? ${pic("🛏️")}`, "the bedroom", "the kitchen|the garden|the bathroom", "🛏️ is in {}."],
    [`Which room has this? ${pic("🛋️")}`, "the living room", "the bathroom|the kitchen|the garage", "🛋️ is in {}."],
    ["\"My favorite room is my ____.\" (where I sleep)", "bedroom", "kitchen|garage|bathroom", "My favorite room is my {}."],
    ["\"There are four ____ in my house.\"", "rooms", "room|roomes|room's", "There are four {} in my house."],
    ["\"Where is Mom?\" – \"She's in the kitchen. She's ____.\"", "cooking", "sleeping|swimming|driving", "She's {}."],
    ["\"Where is Dad?\" – \"He's in the garden. He's ____ flowers.\"", "watering", "cooking|reading|sleeping", "He's {} flowers."],
    ["\"Where is the baby?\" – \"She's in the bedroom. She's ____.\"", "sleeping", "cooking|driving|painting", "She's {}."],
    ["A big house can have:", "many rooms", "no doors|no windows|one wall", "A big house can have {}."],
    ["An apartment is:", "a home in a big building", "a kind of car|a park|a shop", "An apartment is {}."],
    ["We go up to the next floor using the:", "stairs", "window|fridge|sofa", "We go up using the {}."],
    ["\"I live in a ____.\" 🏠", "house", "horse|mouse|hose", "I live in a {}."],
    ["\"This is ____ bedroom.\" (belongs to me)", "my", "I|me|mine's", "This is {} bedroom."],
    ["We keep every room:", "clean and tidy", "dirty|messy|dark always", "We keep every room {}."]
  ], [["bedroom", "🛏️ where we sleep"], ["kitchen", "🍳 where we cook"], ["bathroom", "🚿 where we wash"], ["living room", "🛋️ where we sit together"], ["garden", "🌳 where we play and plant"]]);

  lesson(2, { title: "Actions at home", intro: "At home we help! I make my bed, I wash the dishes, I water the plants. 🧹🍽️🌱",
    sections: [{ icon: "🧹", h: "Helping at home", html: "<p>make my bed – tidy my room – wash the dishes – water the plants – sweep the floor – set the table – feed the cat – take out the trash</p><p>What are you doing? – I'm washing the dishes.</p>" }] }, [
    ["\"I make my ____ every morning.\"", "bed", "car|TV|garden", "I make my {} every morning."],
    ["We water the:", "plants", "TV|books|chairs", "We water the {}."],
    ["We wash the:", "dishes", "TV|sofa|lamp", "We wash the {}."],
    ["We sweep the:", "floor", "sky|book|cat", "We sweep the {}."],
    ["Before dinner we set the:", "table", "bed|window|garden", "Before dinner we set the {}."],
    ["We feed the:", "cat", "lamp|sofa|door", "We feed the {}."],
    ["We take out the:", "trash", "bed|TV|fridge", "We take out the {}."],
    ["We tidy our:", "room", "sky|sea|street", "We tidy our {}."],
    [`What is she doing? ${pic("🧹")}`, "sweeping the floor", "cooking|swimming|sleeping", "🧹 She is {}."],
    [`What is he doing? ${pic("🍽️🧽")}`, "washing the dishes", "playing football|reading|driving", "He is {}."],
    [`What is she doing? ${pic("🌱💧")}`, "watering the plants", "eating|drawing|sleeping", "She is {}."],
    ["\"What are you doing?\" – \"I'm ____ my room.\"", "tidying", "tidy|tidies|tidied tomorrow", "I'm {} my room."],
    ["\"She ____ cooking dinner.\"", "is", "are|am|be", "She {} cooking dinner."],
    ["\"They ____ playing in the garden.\"", "are", "is|am|be", "They {} playing in the garden."],
    ["\"I ____ helping my mom.\"", "am", "is|are|be", "I {} helping my mom."],
    ["Helping at home makes our family:", "happy", "angry|sad|tired", "Helping at home makes our family {}."],
    ["After eating we:", "clear the table", "leave the dishes|throw food|sleep on the table", "After eating we {}."],
    ["We hang our clothes in the:", "wardrobe", "fridge|oven|bathtub", "We hang our clothes in the {}."],
    ["We put dirty clothes in the:", "laundry basket", "fridge|oven|bookshelf", "We put dirty clothes in the {}."],
    ["\"Can you help me, please?\" – \"Yes, ____!\"", "of course", "never|go away|no way", "Yes, {}!"],
    ["A child can help by:", "putting toys away", "breaking toys|drawing on walls|leaving a mess", "A child can help by {}."],
    ["When we finish playing, we:", "tidy up", "leave everything|go to sleep on the floor|shout", "When we finish playing, we {}."]
  ], [["tidy", "put things in their places"], ["sweep", "clean the floor with a broom"], ["dishes", "plates and cups"], ["water", "give water to plants"], ["help", "do something for someone"]]);
})();
