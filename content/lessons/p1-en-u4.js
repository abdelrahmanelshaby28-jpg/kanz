/* p1-en-u4 (built by tools/monoasm.ps1) */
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
  const PRE = "p1-en-4", EN = true;
  // ===== 1) Head to toe =====
  lesson(1, { title: "Head to toe", intro: "Touch your head, shoulders, knees and toes! Let's learn the parts of the body. 🧍",
    sections: [{ icon: "🧍", h: "My body", html: "<p>head · hair 💇 · eyes 👀 · ears 👂 · nose 👃 · mouth 👄 · teeth 🦷 · neck · shoulders · arms 💪 · hands ✋ · fingers · legs 🦵 · knees · feet 🦶 · toes</p><p><b>I have two eyes.</b> · <b>I have one nose.</b> · <b>Touch your head!</b></p>" }] }, [
    ["We see with our:", "eyes 👀", "ears 👂|nose 👃|feet 🦶", "We see with our {}."],
    ["We hear with our:", "ears 👂", "eyes 👀|hands ✋|knees", "We hear with our {}."],
    ["We smell with our:", "nose 👃", "mouth 👄|ears 👂|toes", "We smell with our {}."],
    ["We eat with our:", "mouth 👄", "nose 👃|ears 👂|eyes 👀", "We eat with our {}."],
    ["We walk with our:", "legs and feet", "hands|ears|nose", "We walk with our {}."],
    ["We write with our:", "hand ✋", "foot 🦶|ear 👂|knee", "We write with our {}."],
    ["The top of the body is the:", "head", "foot|knee|toe", "The top of the body is the {}."],
    ["The bottom of the body is the:", "feet", "head|nose|ears", "The bottom of the body is the {}."],
    ["We brush our:", "teeth 🦷", "toes|knees|ears", "We brush our {}."],
    ["We comb our:", "hair", "teeth|nose|toes", "We comb our {}."],
    ["\"I have ___ eyes.\"", "two", "one|three|five", "I have {} eyes."],
    ["\"I have ___ nose.\"", "one", "two|four|three", "I have {} nose."],
    ["\"I have ___ fingers on one hand.\"", "five", "two|ten|three", "I have {} fingers on one hand."],
    ["\"I have ten ___.\" (on my feet)", "toes", "noses|heads|mouths", "I have ten {}."],
    ["The part between the head and the body:", "neck", "knee|toe|elbow", "The part between head and body is the {}."],
    ["The joint in the middle of the leg:", "knee", "neck|ear|nose", "The joint in the middle of the leg is the {}."],
    ["\"Touch your ___!\" (the top of your body)", "head", "toes|knees|feet", "Touch your {}!"],
    ["One foot, two:", "feet", "foots|feets|footies", "One foot, two {}."],
    ["One tooth, many:", "teeth", "tooths|teeths|tooth", "One tooth, many {}."],
    ["We clap with our:", "hands 👏", "feet|ears|eyes", "We clap with our {}."],
    ["We kick a ball with our:", "foot ⚽", "hand|head only|nose", "We kick a ball with our {}."],
    ["We keep our body clean by washing with:", "soap and water", "juice|mud|sand", "We keep clean with {}."]
  ], [
    ["head", "the top part of the body"],
    ["hand", "it has five fingers"],
    ["foot", "we stand on it"],
    ["knee", "the middle of the leg"],
    ["shoulders", "the tops of the arms"]
  ]);

  // ===== 3) My five senses =====
  lesson(3, { title: "My five senses", intro: "I can see, hear, smell, taste and touch! These are my five senses. 👀👂👃👅✋",
    sections: [{ icon: "🖐️", h: "My senses", html: "<ul><li>I can <b>see</b> with my eyes 👀</li><li>I can <b>hear</b> with my ears 👂</li><li>I can <b>smell</b> with my nose 👃</li><li>I can <b>taste</b> with my tongue 👅</li><li>I can <b>touch</b> with my hands ✋</li></ul>" }] }, [
    ["I can see with my:", "eyes", "ears|nose|tongue", "I can see with my {}."],
    ["I can hear with my:", "ears", "eyes|hands|tongue", "I can hear with my {}."],
    ["I can smell with my:", "nose", "ears|eyes|hands", "I can smell with my {}."],
    ["I can taste with my:", "tongue", "nose|ears|eyes", "I can taste with my {}."],
    ["I can touch with my:", "hands", "ears|nose|eyes", "I can touch with my {}."],
    ["How many senses do we have?", "five", "two|three|ten", "We have {} senses."],
    ["I ___ a flower with my nose. 🌹", "smell", "hear|see|taste", "I {} a flower with my nose."],
    ["I ___ music with my ears. 🎵", "hear", "taste|smell|touch", "I {} music with my ears."],
    ["I ___ a rainbow with my eyes. 🌈", "see", "hear|taste|smell", "I {} a rainbow with my eyes."],
    ["I ___ ice cream with my tongue. 🍦", "taste", "hear|see|smell", "I {} ice cream with my tongue."],
    ["I ___ a soft kitten with my hands. 🐱", "touch", "taste|hear|smell", "I {} a soft kitten with my hands."],
    ["Lemons taste:", "sour 🍋", "sweet only|salty|spicy", "Lemons taste {}."],
    ["Honey tastes:", "sweet 🍯", "sour|salty|bitter", "Honey tastes {}."],
    ["Ice feels:", "cold 🧊", "hot|soft|sweet", "Ice feels {}."],
    ["Fire feels:", "hot 🔥", "cold|wet|sweet", "Fire feels {}."],
    ["A teddy bear feels:", "soft 🧸", "hard|sharp|hot", "A teddy bear feels {}."],
    ["A rock feels:", "hard 🪨", "soft|wet|sweet", "A rock feels {}."],
    ["A drum sounds:", "loud 🥁", "quiet|sweet|soft as a feather", "A drum sounds {}."],
    ["A whisper sounds:", "quiet 🤫", "loud|smelly|bright", "A whisper sounds {}."],
    ["We use our nose to smell food that is:", "yummy 😋", "loud|bright|soft", "We smell food that is {}."],
    ["We must not touch things that are:", "hot", "soft|cold water|our toys", "We must not touch things that are {}."],
    ["Glasses help people to:", "see better 👓", "hear better|smell better|taste better", "Glasses help people to {}."]
  ], [
    ["see", "use your eyes"],
    ["hear", "use your ears"],
    ["smell", "use your nose"],
    ["taste", "use your tongue"],
    ["touch", "use your hands"]
  ]);
})();
