/* p1-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "p1-en-3", EN = true;
  // ===== 1) Who's in my family? =====
  lesson(1, { title: "Who's in my family?", intro: "This is my family! My father, my mother, my brother and my sister. 👨‍👩‍👧‍👦",
    sections: [{ icon: "👨‍👩‍👧‍👦", h: "My family", html: "<p>👨 father (dad) · 👩 mother (mum) · 👦 brother · 👧 sister · 👴 grandfather (grandpa) · 👵 grandmother (grandma) · 👶 baby</p><p><b>This is my father.</b> · <b>I have two sisters.</b> · <b>Who's this? — This is my grandma.</b></p>" }] }, [
    ["My father's father is my:", "grandfather 👴", "brother 👦|uncle 👨|baby 👶", "My father's father is my {}."],
    ["My mother's mother is my:", "grandmother 👵", "sister 👧|aunt 👩|mother 👩", "My mother's mother is my {}."],
    ["A boy in my family is my:", "brother 👦", "sister 👧|mother 👩|grandma 👵", "A boy in my family is my {}."],
    ["A girl in my family is my:", "sister 👧", "brother 👦|father 👨|grandpa 👴", "A girl in my family is my {}."],
    ["Another word for father:", "dad", "mum|gran|sis", "Another word for father is {}."],
    ["Another word for mother:", "mum", "dad|bro|grandpa", "Another word for mother is {}."],
    ["A very young child is a:", "baby 👶", "grandpa 👴|teacher 👩‍🏫|doctor 👨‍⚕️", "A very young child is a {}."],
    ["\"___ is my father.\"", "This", "These|They|We", "{} is my father."],
    ["\"I ___ two sisters.\"", "have", "has|am|is", "I {} two sisters."],
    ["\"___'s this?\" — \"This is my grandma.\"", "Who", "What|How|Where", "{}'s this?"],
    ["\"I have two ___.\" 👦👦", "brothers", "brother|sister|sisters", "I have two {}."],
    ["\"I have one ___.\" 👧", "sister", "sisters|brothers|babies", "I have one {}."],
    ["Grandma and grandpa are my:", "grandparents", "cousins|friends|teachers", "Grandma and grandpa are my {}."],
    ["Mum and dad are my:", "parents", "grandparents|neighbours|pets", "Mum and dad are my {}."],
    ["A family lives together in a:", "house 🏠", "tree 🌳|car 🚗|school 🏫", "A family lives in a {}."],
    ["We ___ our family.", "love", "hate|forget|lose", "We {} our family."],
    ["\"Do you have any brothers?\" — \"Yes, I ___.\"", "do", "am|is|have do", "Yes, I {}."],
    ["\"This is my mother. ___ is kind.\"", "She", "He|It|They", "This is my mother. {} is kind."],
    ["\"This is my brother. ___ is tall.\"", "He", "She|It|We", "This is my brother. {} is tall."],
    ["We help our family at:", "home", "the zoo|the moon|the sea", "We help our family at {}."],
    ["A family photo shows our:", "family members", "pets only|toys|cars", "A family photo shows our {}."],
    ["\"How many people are in your family?\" — \"There are ___.\" 👨‍👩‍👦", "three", "ten|one|zero", "There are {}."]
  ], [
    ["family", "the people you live with and love"],
    ["father", "dad"],
    ["mother", "mum"],
    ["brother", "a boy with the same parents as you"],
    ["sister", "a girl with the same parents as you"]
  ]);

  // ===== 3) Numbers 1 to 5 =====
  lesson(3, { title: "Numbers 1 to 5", intro: "Let's count: one, two, three, four, five! 🖐️",
    sections: [{ icon: "🔢", h: "Count with me", html: "<p>1 one ☝️ · 2 two ✌️ · 3 three · 4 four · 5 five 🖐️</p><p><b>How many cats?</b> 🐱🐱🐱 — <b>Three cats.</b></p>" }] }, [
    ["How many? 🍎", "one", "two|three|four", "There is {} apple."],
    ["How many? 🐱🐱", "two", "one|three|five", "There are {} cats."],
    ["How many? ⭐⭐⭐", "three", "two|four|one", "There are {} stars."],
    ["How many? 🐟🐟🐟🐟", "four", "three|five|two", "There are {} fish."],
    ["How many? 🎈🎈🎈🎈🎈", "five", "four|three|six", "There are {} balloons."],
    ["The number 1 is:", "one", "two|three|five", "1 is {}."],
    ["The number 2 is:", "two", "one|four|three", "2 is {}."],
    ["The number 3 is:", "three", "five|two|four", "3 is {}."],
    ["The number 4 is:", "four", "five|three|one", "4 is {}."],
    ["The number 5 is:", "five", "four|two|three", "5 is {}."],
    ["What comes after two?", "three", "one|four|five", "After two comes {}."],
    ["What comes after four?", "five", "three|one|two", "After four comes {}."],
    ["What comes before two?", "one", "three|four|five", "Before two comes {}."],
    ["What comes before five?", "four", "three|one|two", "Before five comes {}."],
    ["One hand has ___ fingers. 🖐️", "five", "four|three|two", "One hand has {} fingers."],
    ["I have ___ eyes. 👀", "two", "one|three|five", "I have {} eyes."],
    ["I have ___ nose. 👃", "one", "two|three|four", "I have {} nose."],
    ["A triangle has ___ sides. 🔺", "three", "four|five|two", "A triangle has {} sides."],
    ["A square has ___ sides. 🟥", "four", "three|five|one", "A square has {} sides."],
    ["one + one =", "two", "three|four|one", "One plus one is {}."],
    ["two + two =", "four", "three|five|two", "Two plus two is {}."],
    ["\"How many dogs?\" 🐶🐶🐶 — \"___ dogs.\"", "Three", "Two|Four|Five", "{} dogs."]
  ], [
    ["one", "1"],
    ["two", "2"],
    ["three", "3"],
    ["four", "4"],
    ["five", "5"]
  ]);
})();
