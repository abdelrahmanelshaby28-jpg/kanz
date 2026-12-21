/* p2-en-u4 (built by tools/monoasm.ps1) */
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
  const PRE = "p2-en-4", EN = true;
  const pic = t => `<span style="font-size:1.5em">${t}</span>`;
  lesson(1, { title: "All about me", intro: "Hi! My name is Ali. I'm seven. I like football. Let's talk about ourselves! 🙋",
    sections: [{ icon: "🙋", h: "Talking about me", html: "<p>What's your name? – My name is …<br>How old are you? – I'm seven.<br>What do you like? – I like football.<br>I have brown eyes and black hair.</p>" }] }, [
    ["\"What's your name?\" – \"My name ____ Ali.\"", "is", "are|am|be", "My name {} Ali."],
    ["\"How old are you?\" – \"I'm ____.\"", "seven", "blue|happy|Ali", "I'm {}."],
    ["\"How old are you?\" asks about your:", "age", "name|color|school", "\"How old are you?\" asks about your {}."],
    ["\"What's your name?\" asks about your:", "name", "age|house|food", "\"What's your name?\" asks about your {}."],
    ["\"I ____ football.\" 😍", "like", "likes|liking|am like", "I {} football."],
    ["\"She ____ swimming.\" 😍", "likes", "like|liking|is like", "She {} swimming."],
    ["\"I have two ____.\" 👀", "eyes", "noses|mouths|heads", "I have two {}."],
    ["\"I have one ____.\" 👃", "nose", "eyes|ears|hands", "I have one {}."],
    ["We hear with our:", "ears", "eyes|hands|feet", "We hear with our {}."],
    ["We see with our:", "eyes", "ears|nose|mouth", "We see with our {}."],
    ["We walk with our:", "feet", "hands|ears|eyes", "We walk with our {}."],
    ["We hold things with our:", "hands", "feet|ears|hair", "We hold things with our {}."],
    [`How do I feel? ${pic("😊")}`, "happy", "sad|angry|tired", "😊 I am {}."],
    [`How do I feel? ${pic("😢")}`, "sad", "happy|hungry|angry", "😢 I am {}."],
    ["\"I'm a ____.\" (boy or girl)", "boy", "box|bus|bag", "I'm a {}."],
    ["\"My favorite color ____ blue.\"", "is", "are|am|be", "My favorite color {} blue."],
    ["\"I can ____.\" 🏊", "swim", "sleep|read|eat", "I can {}."],
    ["\"I can't ____.\" ✈️ (people can't)", "fly", "walk|read|talk", "I can't {}."],
    ["\"Nice to meet you\" is said when we:", "meet someone new", "go to bed|eat|leave school", "\"Nice to meet you\" is said when we {}."],
    ["The plural of \"foot\" is:", "feet", "foots|feets|footes", "The plural of foot is {}."],
    ["The plural of \"tooth\" is:", "teeth", "tooths|teeths|toothes", "The plural of tooth is {}."],
    ["\"I am seven years old\" means I am:", "7", "70|17|5", "I am {} years old."]
  ], [["name", "what people call you"], ["age", "how old you are"], ["like", "enjoy something"], ["eyes", "👀 we see with them"], ["feet", "🦶 we walk with them"]]);

  lesson(2, { title: "Me and my family", intro: "This is my family! My father, my mother, my brother and my sister. 👨‍👩‍👧‍👦",
    sections: [{ icon: "👨‍👩‍👧‍👦", h: "My family", html: "<p>father (dad) – mother (mom) – brother – sister – grandfather (grandpa) – grandmother (grandma) – uncle – aunt – cousin – baby</p><p>This is my mother. She is a teacher. He is my brother. He is ten.</p>" }] }, [
    ["My dad is my:", "father", "brother|uncle|son", "My dad is my {}."],
    ["My mom is my:", "mother", "sister|aunt|daughter", "My mom is my {}."],
    ["A boy with the same parents as me is my:", "brother", "sister|cousin|uncle", "He is my {}."],
    ["A girl with the same parents as me is my:", "sister", "brother|aunt|grandma", "She is my {}."],
    ["My father's father is my:", "grandfather", "uncle|brother|cousin", "My father's father is my {}."],
    ["My mother's mother is my:", "grandmother", "aunt|sister|cousin", "My mother's mother is my {}."],
    ["My father's brother is my:", "uncle", "grandpa|cousin|brother", "My father's brother is my {}."],
    ["My mother's sister is my:", "aunt", "grandma|sister|cousin", "My mother's sister is my {}."],
    ["My uncle's son is my:", "cousin", "brother|uncle|father", "My uncle's son is my {}."],
    [`Who is this? ${pic("👶")}`, "the baby", "grandpa|my uncle|my teacher", "👶 is {}."],
    ["\"This ____ my sister.\"", "is", "are|am|be", "This {} my sister."],
    ["\"These ____ my parents.\"", "are", "is|am|be", "These {} my parents."],
    ["\"He ____ my brother.\"", "is", "she|are|am", "He {} my brother."],
    ["We use \"she\" for:", "a girl or a woman", "a boy|a man|a book", "We use \"she\" for {}."],
    ["We use \"he\" for:", "a boy or a man", "a girl|a woman|a pencil", "We use \"he\" for {}."],
    ["\"My mother is a doctor. ____ works in a hospital.\"", "She", "He|It|They", "My mother is a doctor. {} works in a hospital."],
    ["\"My father is a pilot. ____ flies planes.\"", "He", "She|It|We", "My father is a pilot. {} flies planes."],
    ["Mother and father are:", "parents", "cousins|brothers|babies", "Mother and father are {}."],
    ["\"I love my family\" means I:", "like them very much", "don't know them|am scared of them|am angry", "\"I love my family\" means I {}."],
    ["We help our family by:", "tidying our room", "making a mess|shouting|breaking things", "We help our family by {}."],
    ["\"How many brothers do you have?\" – \"I have ____.\"", "two brothers", "a red|very happy|seven years", "I have {}."],
    ["The family eats dinner:", "together", "alone always|at school|in the car", "The family eats dinner {}."]
  ], [["family", "the people we live with and love"], ["parents", "mother and father"], ["brother", "a boy in my family"], ["sister", "a girl in my family"], ["cousin", "my uncle's or aunt's child"]]);
})();
