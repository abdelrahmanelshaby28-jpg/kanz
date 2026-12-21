/* p5-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "p5-en-1", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Egyptian food and nature =====
  lesson(1, { title: "Egyptian food and nature", intro: "Egypt has delicious food and beautiful nature, from the Nile Valley to the Red Sea! 🍲🌴",
    sections: [{ icon: "🍲", h: "Famous Egyptian food", html: "<ul><li><b>Koshary</b>: rice, lentils, pasta, tomato sauce and fried onions.</li><li><b>Ful medames</b>: cooked fava beans, often eaten for breakfast.</li><li><b>Ta'meya</b>: Egyptian falafel made from fava beans.</li><li><b>Molokhia</b>: a green soup made from jute leaves.</li><li><b>Feteer</b>: a flaky pastry.</li></ul>" },
      { icon: "🌴", h: "Nature in Egypt", html: "<p>Egypt has the <b>River Nile</b>, green <b>farms</b> in the Delta, wide <b>deserts</b>, <b>oases</b> like Siwa, and the <b>Red Sea</b> with colorful <b>coral reefs</b>. Dates grow on <b>palm trees</b>.</p><p>Useful words: <i>delicious, spicy, sweet, salty, healthy</i>.</p>" }] }, [
    ["Which dish has rice, lentils and pasta?", "koshary", "molokhia|feteer|ful", "{} has rice, lentils and pasta."],
    ["Ful medames is made from:", "fava beans", "rice|chicken|apples", "Ful medames is made from {}."],
    ["Egyptian falafel is called:", "ta'meya", "koshary|feteer|basbousa", "Egyptian falafel is called {}."],
    ["Molokhia is a green:", "soup", "cake|drink|salad dressing", "Molokhia is a green {}."],
    ["Ful is often eaten for:", "breakfast", "dessert only|a midnight snack only|never", "Ful is often eaten for {}."],
    ["A flaky Egyptian pastry is:", "feteer", "koshary|ful|molokhia", "A flaky Egyptian pastry is {}."],
    ["Koshary is topped with tomato sauce and fried:", "onions", "apples|bananas|chocolate", "Koshary is topped with fried {}."],
    ["Dates grow on:", "palm trees", "rose bushes|cactus|grass", "Dates grow on {}."],
    ["The longest river in Egypt is:", "the Nile", "the Thames|the Amazon|the Danube", "The longest river in Egypt is {}."],
    ["A green place with water in the desert is an:", "oasis", "ocean|island|iceberg", "A green place in the desert is an {}."],
    ["A famous oasis in Egypt is:", "Siwa", "Paris|London|Tokyo", "A famous oasis in Egypt is {}."],
    ["Colorful coral reefs are found in the:", "Red Sea", "Nile Delta|Western Desert|Siwa Oasis", "Coral reefs are found in the {}."],
    ["Food with a lot of chili is:", "spicy", "sweet|cold|sour", "Food with chili is {}."],
    ["Sugar makes food:", "sweet", "salty|bitter|spicy", "Sugar makes food {}."],
    ["Food that is very good to eat is:", "delicious", "awful|empty|boring", "Food that tastes very good is {}."],
    ["Fruit and vegetables are:", "healthy", "harmful|unhealthy|dangerous", "Fruit and vegetables are {}."],
    ["The green farmland in the north of Egypt is the:", "Delta", "Sahara|Sinai mountains|Red Sea", "The green farmland in the north is the {}."],
    ["A big area of sand with little rain is a:", "desert", "forest|lake|swamp", "A big sandy area with little rain is a {}."],
    ["Fish and dolphins live in the:", "sea", "desert|sky|mountains", "Fish and dolphins live in the {}."],
    ["\"I ___ koshary.\" (like, present)", "like", "likes|liking|liked yesterday", "I {} koshary."],
    ["\"She ___ ful every morning.\"", "eats", "eat|eating|eaten", "She {} ful every morning."],
    ["\"There ___ many palm trees in Siwa.\"", "are", "is|am|be", "There {} many palm trees in Siwa."]
  ], [
    ["koshary", "an Egyptian dish of rice, lentils and pasta"],
    ["oasis", "a green place with water in the desert"],
    ["coral reef", "colorful sea rocks made by tiny animals"],
    ["delicious", "very good to eat"],
    ["spicy", "hot because of chili or pepper"]
  ]);

  // ===== 2) Let's make a recipe =====
  lesson(2, { title: "Let's make a recipe", intro: "A recipe tells us what we need and what to do, step by step. Let's make a fruit salad! 🥗",
    sections: [{ icon: "📝", h: "Recipe: Fruit salad (written by Kanz)", html: "<p><b>Ingredients</b>: 2 bananas, 1 apple, 1 orange, a cup of grapes, 2 spoons of honey.</p><p><b>Steps</b>:</p><ol><li><b>First</b>, wash the fruit.</li><li><b>Next</b>, peel the bananas and the orange.</li><li><b>Then</b>, cut the fruit into small pieces.</li><li><b>After that</b>, put the pieces in a bowl and add honey.</li><li><b>Finally</b>, mix and serve.</li></ol>" },
      { icon: "🔤", h: "Language focus", html: "<p>Recipes use <b>imperatives</b> (orders): <i>wash, peel, cut, mix, add, pour, serve</i>.</p><p>Sequence words: <b>first, next, then, after that, finally</b>.</p><p>Countable: <i>an apple, two bananas</i>. Uncountable: <i>some honey, some water</i>.</p>" }] }, [
    ["A list of what we need for a recipe is the:", "ingredients", "steps|plates|prices", "What we need for a recipe is the {}."],
    ["How many bananas are in the fruit salad?", "two", "one|five|ten", "The salad has {} bananas."],
    ["What do we add to the fruit salad to make it sweet?", "honey", "salt|pepper|vinegar", "We add {} to the fruit salad."],
    ["The first step of the recipe is:", "wash the fruit", "serve the salad|add honey|mix", "The first step is to {}."],
    ["We remove the skin of a banana. We ___ it.", "peel", "wash|pour|boil", "We {} a banana."],
    ["We use a knife to ___ the fruit.", "cut", "drink|pour|wash", "We use a knife to {} the fruit."],
    ["We put the fruit pieces in a:", "bowl", "shoe|bag of sand|box of toys", "We put the fruit pieces in a {}."],
    ["The last step of the recipe is:", "mix and serve", "wash the fruit|peel the orange|cut the apple", "The last step is to {}."],
    ["\"Wash the fruit\" is an:", "imperative (order)", "question|past sentence|negative", "\"Wash the fruit\" is an {}."],
    ["A sequence word that comes first:", "First", "Finally|After that|Then", "{} starts the steps."],
    ["A sequence word for the last step:", "Finally", "First|Next|Then", "{} begins the last step."],
    ["We pour milk or water. \"Pour\" means:", "make a liquid go from one container to another", "cut into pieces|throw away|freeze", "Pour means {}."],
    ["\"___ apple\" (a / an)", "an", "a|the two|many", "We say {} apple."],
    ["\"___ banana\" (a / an)", "a", "an|many|much", "We say {} banana."],
    ["Honey and water are:", "uncountable", "countable|plural only|verbs", "Honey and water are {}."],
    ["Apples and bananas are:", "countable", "uncountable|liquids|verbs", "Apples and bananas are {}."],
    ["\"How ___ honey do we need?\"", "much", "many|lot|few", "How {} honey do we need?"],
    ["\"How ___ apples do we need?\"", "many", "much|little|lot", "How {} apples do we need?"],
    ["We cook eggs in hot water. We ___ them.", "boil", "freeze|peel|wash", "We {} eggs in hot water."],
    ["Before cooking, we must ___ our hands.", "wash", "paint|cut|hide", "We must {} our hands before cooking."],
    ["A grown-up should help when we use a:", "sharp knife", "spoon|napkin|plate", "A grown-up should help with a {}."],
    ["A fruit salad is a ___ snack.", "healthy", "harmful|salty|greasy", "A fruit salad is a {} snack."]
  ], [
    ["recipe", "instructions for making food"],
    ["ingredients", "the things you need to make a dish"],
    ["peel", "remove the skin of fruit or vegetables"],
    ["mix", "put things together and stir"],
    ["serve", "give food to people to eat"]
  ]);

  // ===== 3) Writing a flyer =====
  lesson(3, { title: "Writing a flyer", intro: "A flyer is a small paper that tells people about an event. Let's write one for a school food fair! 📄🎉",
    sections: [story("Sample flyer (written by Kanz)", [
      "<b>🍲 Egyptian Food Fair! 🍲</b>",
      "<b>When?</b> Thursday, 15th November, from 10 a.m. to 1 p.m.",
      "<b>Where?</b> The school playground.",
      "<b>What?</b> Taste koshary, ta'meya and basbousa made by Grade 5 pupils!",
      "<b>Price:</b> 10 pounds. All money goes to the school library.",
      "<b>Don't miss it! Bring your family and friends!</b>"]),
      { icon: "🧾", h: "Parts of a flyer", html: "<ul><li>A big, catchy <b>title</b>.</li><li>The <b>date and time</b> (When?).</li><li>The <b>place</b> (Where?).</li><li><b>Details</b> about the event (What?).</li><li>A <b>call to action</b>: <i>Come and join us! Don't miss it!</i></li><li>Pictures and bright colors.</li></ul>" }] }, [
    ["A small paper that tells people about an event is a:", "flyer", "diary|letter to a friend|recipe", "A paper about an event is a {}."],
    ["What is the event in the sample flyer?", "an Egyptian food fair", "a football match|a science fair|a music concert", "The event is {}."],
    ["When is the food fair?", "Thursday", "Monday|Saturday|Sunday", "The food fair is on {}."],
    ["The fair starts at:", "10 a.m.", "8 p.m.|6 a.m.|3 p.m.", "The fair starts at {}."],
    ["Where is the food fair?", "the school playground", "the classroom|the library|the beach", "The fair is in {}."],
    ["Who made the food?", "Grade 5 pupils", "a famous chef|the head teacher|a restaurant", "The food was made by {}."],
    ["How much is the ticket?", "10 pounds", "100 pounds|1 pound|free", "The ticket is {}."],
    ["Where does the money go?", "to the school library", "to the teacher|to a shop|nowhere", "The money goes {}."],
    ["A flyer needs a big, catchy:", "title", "story|essay|diary", "A flyer needs a big, catchy {}."],
    ["\"When?\" in a flyer tells us the:", "date and time", "place|price|people", "\"When?\" tells us the {}."],
    ["\"Where?\" in a flyer tells us the:", "place", "time|price|food", "\"Where?\" tells us the {}."],
    ["\"Don't miss it!\" is a:", "call to action", "question|title|price", "\"Don't miss it!\" is a {}."],
    ["Flyers use pictures and ___ colors.", "bright", "dark only|invisible|no", "Flyers use {} colors."],
    ["A flyer should be:", "short and clear", "very long|boring|hard to read", "A flyer should be {}."],
    ["We put a flyer on a:", "notice board", "dinner plate|pillow|shoe", "We put a flyer on a {}."],
    ["\"Come and join us!\" invites people to:", "come to the event", "stay at home|go to sleep|leave", "\"Come and join us!\" invites people to {}."],
    ["\"The fair is ___ Thursday.\" (preposition)", "on", "in|at|by", "The fair is {} Thursday."],
    ["\"The fair starts ___ 10 a.m.\" (preposition)", "at", "on|in|of", "The fair starts {} 10 a.m."],
    ["\"The fair is ___ November.\" (preposition)", "in", "on|at|to", "The fair is {} November."],
    ["Basbousa is a sweet Egyptian:", "cake", "soup|bread with beans|drink", "Basbousa is a sweet Egyptian {}."],
    ["Words in capital letters on a flyer help to:", "catch people's eyes", "hide the message|make it boring|confuse readers", "Capital letters help to {}."],
    ["A flyer is a kind of:", "advertisement", "diary|letter to grandma|poem", "A flyer is a kind of {}."]
  ], [
    ["flyer", "a small paper that advertises an event"],
    ["event", "something special that happens, like a fair"],
    ["fair", "an event with food, games or things to see"],
    ["call to action", "words that ask people to do something"],
    ["notice board", "a board where we pin papers for people to read"]
  ]);
})();
