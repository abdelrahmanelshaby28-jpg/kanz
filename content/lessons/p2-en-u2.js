/* p2-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "p2-en-2", EN = true;
  const pic = t => `<span style="font-size:1.5em">${t}</span>`;
  lesson(1, { title: "Shapes and colors around us", intro: "Circles, squares, triangles and rectangles — in many colors! Let's find them around us. 🔴🟦🔺",
    sections: [{ icon: "🔷", h: "Shapes", html: "<p>⚪ circle – 🟦 square – 🔺 triangle – ▬ rectangle – ⭐ star – ❤️ heart</p>" },
      { icon: "🎨", h: "Colors", html: "<p>red – blue – yellow – green – orange – purple – pink – brown – black – white</p><p>The ball is round. It's a circle. The door is a rectangle.</p>" }] }, [
    [`What shape is this? ${pic("🔺")}`, "a triangle", "a circle|a square|a star", "🔺 is {}."],
    [`What shape is this? ${pic("🟦")}`, "a square", "a triangle|a heart|a circle", "🟦 is {}."],
    [`What shape is this? ${pic("⚪")}`, "a circle", "a square|a rectangle|a triangle", "⚪ is {}."],
    [`What shape is this? ${pic("⭐")}`, "a star", "a heart|a circle|a square", "⭐ is {}."],
    [`What shape is this? ${pic("❤️")}`, "a heart", "a star|a triangle|a square", "❤️ is {}."],
    ["A door is shaped like a:", "rectangle", "circle|triangle|heart", "A door is shaped like a {}."],
    ["A ball is shaped like a:", "circle", "square|triangle|rectangle", "A ball is shaped like a {}."],
    ["A slice of pizza 🍕 looks like a:", "triangle", "circle|square|heart", "A slice of pizza looks like a {}."],
    ["How many sides does a triangle have?", "three", "four|two|five", "A triangle has {} sides."],
    ["How many sides does a square have?", "four", "three|five|six", "A square has {} sides."],
    ["A circle has:", "no corners", "three corners|four corners|five corners", "A circle has {}."],
    ["The sky on a sunny day is:", "blue", "green|black|pink", "The sky is {}."],
    ["Grass is:", "green", "blue|red|purple", "Grass is {}."],
    ["A banana is:", "yellow", "blue|purple|black", "A banana is {}."],
    ["Snow is:", "white", "black|green|orange", "Snow is {}."],
    ["An orange is:", "orange", "blue|green|white", "An orange is {}."],
    ["Mix red and yellow to get:", "orange", "green|purple|blue", "Red and yellow make {}."],
    ["Mix blue and yellow to get:", "green", "orange|pink|brown", "Blue and yellow make {}."],
    ["\"What color is it?\" 🍓 – \"It's ____.\"", "red", "blue|green|white", "It's {}."],
    ["\"It's a ____ circle.\" 🔵", "blue", "red|yellow|green", "It's a {} circle."],
    ["A clock is usually shaped like a:", "circle", "triangle|star|heart", "A clock is usually a {}."],
    ["A book is shaped like a:", "rectangle", "circle|triangle|star", "A book is shaped like a {}."]
  ], [["circle", "⚪ round shape"], ["square", "🟦 four equal sides"], ["triangle", "🔺 three sides"], ["rectangle", "▬ two long and two short sides"], ["color", "red, blue, yellow…"]]);

  lesson(2, { title: "Numbers and counting", intro: "Let's count from one to twenty! How many apples? How many pencils? 🔢",
    sections: [{ icon: "🔢", h: "Numbers 1–20", html: "<p>1 one – 2 two – 3 three – 4 four – 5 five – 6 six – 7 seven – 8 eight – 9 nine – 10 ten – 11 eleven – 12 twelve – 13 thirteen – 14 fourteen – 15 fifteen – 16 sixteen – 17 seventeen – 18 eighteen – 19 nineteen – 20 twenty</p><p>How many? – There are five apples.</p>" }] }, [
    ["\"seven\" is:", "7", "5|9|17", "seven = {}."],
    ["\"twelve\" is:", "12", "20|2|21", "twelve = {}."],
    ["\"fifteen\" is:", "15", "50|5|16", "fifteen = {}."],
    ["\"twenty\" is:", "20", "12|2|22", "twenty = {}."],
    ["\"eleven\" is:", "11", "1|10|17", "eleven = {}."],
    ["9 is:", "nine", "nineteen|six|ninety", "9 = {}."],
    ["14 is:", "fourteen", "forty|four|thirteen", "14 = {}."],
    ["18 is:", "eighteen", "eighty|eight|seventeen", "18 = {}."],
    [`How many? ${pic("🍎🍎🍎🍎🍎")}`, "five", "four|six|three", "There are {} apples."],
    [`How many? ${pic("⭐⭐⭐⭐⭐⭐⭐⭐")}`, "eight", "seven|nine|six", "There are {} stars."],
    [`How many? ${pic("🐟🐟🐟")}`, "three", "two|four|five", "There are {} fish."],
    ["What comes after ten?", "eleven", "nine|twelve|twenty", "After ten comes {}."],
    ["What comes before twenty?", "nineteen", "eighteen|twenty-one|ten", "Before twenty comes {}."],
    ["What comes after fifteen?", "sixteen", "fourteen|fifty|seventeen", "After fifteen comes {}."],
    ["2 + 3 =", "five", "six|four|three", "2 + 3 = {}."],
    ["10 + 2 =", "twelve", "eleven|twenty|thirteen", "10 + 2 = {}."],
    ["5 + 5 =", "ten", "nine|eleven|fifteen", "5 + 5 = {}."],
    ["\"How many ____ are there?\" (pencil)", "pencils", "pencil|penciles|pencils's", "How many {} are there?"],
    ["\"There ____ six books.\"", "are", "is|am|be", "There {} six books."],
    ["\"There ____ one cat.\"", "is", "are|am|be", "There {} one cat."],
    ["Count by twos: 2, 4, 6, ...", "8", "7|9|10", "2, 4, 6, {}."],
    ["The biggest number here:", "nineteen", "nine|eleven|sixteen", "The biggest is {}."]
  ], [["count", "say numbers in order"], ["How many?", "a question about number"], ["ten", "10"], ["twenty", "20"], ["plus", "+ add"]]);
})();
