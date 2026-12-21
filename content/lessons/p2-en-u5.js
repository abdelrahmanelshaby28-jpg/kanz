/* p2-en-u5 (built by tools/monoasm.ps1) */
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
  const PRE = "p2-en-5", EN = true;
  const pic = t => `<span style="font-size:1.5em">${t}</span>`;
  lesson(1, { title: "What's in my home?", intro: "A bed, a sofa, a table, a lamp… Let's name the things in our home! 🏠",
    sections: [{ icon: "🏠", h: "Things at home", html: "<p>🛏️ bed – 🛋️ sofa – 🪑 chair – table – 💡 lamp – 📺 TV – 🚿 shower – 🛁 bathtub – 🧊 fridge – 🕰️ clock – 🖼️ picture – 🪞 mirror</p><p>There is a sofa in the living room. There are two beds in my bedroom.</p>" }] }, [
    [`What is this? ${pic("🛏️")}`, "a bed", "a sofa|a table|a lamp", "🛏️ is {}."],
    [`What is this? ${pic("🛋️")}`, "a sofa", "a bed|a fridge|a shower", "🛋️ is {}."],
    [`What is this? ${pic("📺")}`, "a TV", "a lamp|a clock|a picture", "📺 is {}."],
    [`What is this? ${pic("💡")}`, "a lamp", "a TV|a mirror|a bed", "💡 is {}."],
    [`What is this? ${pic("🚿")}`, "a shower", "a fridge|a sofa|a chair", "🚿 is {}."],
    [`What is this? ${pic("🪞")}`, "a mirror", "a window|a door|a clock", "🪞 is {}."],
    ["We sleep in a:", "bed", "fridge|bathtub|sofa", "We sleep in a {}."],
    ["We keep food cold in the:", "fridge", "bed|sofa|lamp", "We keep food cold in the {}."],
    ["We watch cartoons on the:", "TV", "fridge|bed|mirror", "We watch cartoons on the {}."],
    ["We look at ourselves in the:", "mirror", "TV|fridge|door", "We look at ourselves in the {}."],
    ["We wash in the:", "shower", "sofa|fridge|bed", "We wash in the {}."],
    ["We sit on the ____ in the living room.", "sofa", "fridge|bathtub|oven", "We sit on the {} in the living room."],
    ["\"There ____ a lamp in my room.\"", "is", "are|am|be", "There {} a lamp in my room."],
    ["\"There ____ three chairs in the kitchen.\"", "are", "is|am|be", "There {} three chairs in the kitchen."],
    ["\"Is there a TV?\" – \"Yes, there ____.\"", "is", "are|am|isn't", "Yes, there {}."],
    ["\"Is there a bathtub?\" – \"No, there ____.\"", "isn't", "is|are|aren't a", "No, there {}."],
    ["We cook food on the:", "cooker (stove)", "bed|sofa|mirror", "We cook food on the {}."],
    ["The light comes from the:", "lamp", "fridge|sofa|bed", "The light comes from the {}."],
    ["The ____ tells us the time.", "clock", "bed|fridge|sofa", "The {} tells us the time."],
    ["A house has doors and:", "windows", "wings|wheels|fins", "A house has doors and {}."],
    ["\"My house is big. It has five ____.\"", "rooms", "room|roomes|room's", "My house is big. It has five {}."],
    ["We keep our home:", "clean and tidy", "dirty|messy|noisy", "We keep our home {}."]
  ], [["bed", "🛏️ we sleep in it"], ["sofa", "🛋️ we sit on it"], ["fridge", "keeps food cold"], ["lamp", "💡 gives light"], ["mirror", "🪞 we see ourselves in it"]]);

  lesson(2, { title: "Where things are in my home", intro: "Where is the cat? It's under the table! Let's learn in, on, under, next to and behind. 🐱📍",
    sections: [{ icon: "📍", h: "Prepositions", html: "<p><b>in</b> the box 📦 – <b>on</b> the table – <b>under</b> the bed – <b>next to</b> the sofa – <b>behind</b> the door – <b>between</b> the two chairs</p><p>Where is the ball? – It's under the chair.</p>" }] }, [
    ["The ball is inside the box. It's ____ the box.", "in", "on|under|behind", "It's {} the box."],
    ["The book is on top of the table. It's ____ the table.", "on", "in|under|behind", "It's {} the table."],
    ["The shoes are below the bed. They're ____ the bed.", "under", "on|in|between", "They're {} the bed."],
    ["The lamp is beside the sofa. It's ____ the sofa.", "next to", "under|in|on", "It's {} the sofa."],
    ["The cat is at the back of the door. It's ____ the door.", "behind", "on|in|next to", "It's {} the door."],
    ["The table is in the middle of two chairs. It's ____ the chairs.", "between", "under|on|in", "It's {} the chairs."],
    ["\"Where ____ the cat?\"", "is", "are|am|be", "Where {} the cat?"],
    ["\"Where ____ my shoes?\"", "are", "is|am|be", "Where {} my shoes?"],
    ["\"It's ____ the bed.\" 🐱⬇️🛏️ (below)", "under", "on|in|behind", "It's {} the bed."],
    ["\"The milk is ____ the fridge.\" (inside)", "in", "on|under|between", "The milk is {} the fridge."],
    ["\"The picture is ____ the wall.\"", "on", "in|under|between", "The picture is {} the wall."],
    ["\"The clock is ____ the wall.\"", "on", "under|in|behind", "The clock is {} the wall."],
    ["\"The bird is ____ the cage.\" (inside)", "in", "on|under|next to", "The bird is {} the cage."],
    ["The opposite of \"on\" is:", "under", "in|next to|behind", "The opposite of on is {}."],
    ["The opposite of \"in front of\" is:", "behind", "under|on|in", "The opposite of in front of is {}."],
    ["\"Where is the remote?\" – \"It's ____ the sofa.\" (on top)", "on", "in|under|behind", "It's {} the sofa."],
    ["\"My bag is ____ my desk.\" (beside)", "next to", "in|on top of|behind", "My bag is {} my desk."],
    ["Words like in, on, under tell us:", "where things are", "what color things are|how many things|what time it is", "In, on and under tell us {}."],
    ["\"The fish is ____ the water.\"", "in", "on|under|next to", "The fish is {} the water."],
    ["\"The boy is sitting ____ the chair.\"", "on", "in|under|between", "The boy is sitting {} the chair."],
    ["\"The dog is sleeping ____ the table.\" (below)", "under", "on|in|behind", "The dog is sleeping {} the table."],
    ["After playing, we put toys:", "in the toy box", "on the floor|under the bed|in the fridge", "After playing, we put toys {}."]
  ], [["in", "inside"], ["on", "on top of"], ["under", "below"], ["next to", "beside"], ["behind", "at the back of"]]);
})();
