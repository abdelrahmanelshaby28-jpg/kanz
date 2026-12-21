/* p1-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "p1-en-1", EN = true;
  // ===== 1) Greetings =====
  lesson(1, { title: "Greetings", intro: "Hello! Let's learn how to say hello, goodbye and make new friends. 👋😊",
    sections: [{ icon: "👋", h: "Say hello", html: "<ul><li><b>Hello! / Hi!</b> 👋</li><li><b>Good morning!</b> 🌅</li><li><b>What's your name?</b> — <b>My name is Ali.</b></li><li><b>How are you?</b> — <b>I'm fine, thank you.</b></li><li><b>Nice to meet you!</b></li><li><b>Goodbye! / Bye!</b> 👋</li></ul>" },
      { icon: "🧒", h: "Friends", html: "<p>Let's <b>play</b> together. We are <b>friends</b>! 🤝</p>" }] }, [
    ["When we meet someone, we say:", "Hello!", "Goodbye!|Good night!|Sorry!", "When we meet someone, we say \"{}\""],
    ["When we leave, we say:", "Goodbye!", "Hello!|Good morning!|Thank you!", "When we leave, we say \"{}\""],
    ["In the morning, we say:", "Good morning!", "Good night!|Goodbye!|Happy birthday!", "In the morning, we say \"{}\""],
    ["\"What's your name?\" — \"My name is ___.\"", "Ali", "fine|six|hello", "My name is {}."],
    ["\"How are you?\" — \"I'm ___, thank you.\"", "fine", "Ali|seven|goodbye", "I'm {}, thank you."],
    ["When we meet a new friend, we say: \"Nice to ___ you!\"", "meet", "eat|sleep|run", "Nice to {} you!"],
    ["Someone gives you a gift. You say:", "Thank you!", "Goodbye!|No!|Good night!", "You say \"{}\""],
    ["At bedtime, we say:", "Good night!", "Good morning!|Hello!|Nice to meet you!", "At bedtime, we say \"{}\""],
    ["A short way to say hello:", "Hi!", "Bye!|Yes!|Wow!", "A short way to say hello is \"{}\""],
    ["A short way to say goodbye:", "Bye!", "Hi!|Yes!|Please!", "A short way to say goodbye is \"{}\""],
    ["We wave our ___ to say hello. 👋", "hand", "foot|nose|ear", "We wave our {} to say hello."],
    ["Children we like to play with are our:", "friends", "teachers|parents|doctors", "Children we play with are our {}."],
    ["\"Let's ___ together!\" ⚽", "play", "sleep|cry|eat", "Let's {} together!"],
    ["The person who teaches us at school:", "teacher", "doctor|driver|baker", "The person who teaches us is the {}."],
    ["\"___ are you?\" — \"I'm fine.\"", "How", "What|Who|Where", "{} are you?"],
    ["\"___ your name?\" — \"Sara.\"", "What's", "How's|Who's|Where's", "{} your name?"],
    ["When we smile, we feel:", "happy 😊", "sad 😢|angry 😠|sleepy 😴", "When we smile, we feel {}."],
    ["\"Hello, I'm Omar.\" — \"Hello, ___ Mona.\"", "I'm", "you're|he's|it's", "Hello, {} Mona."],
    ["A word that is polite when we ask:", "please", "bye|no|hi", "A polite word when we ask is \"{}\""],
    ["When we make a mistake, we say:", "Sorry!", "Hello!|Yummy!|Hooray!", "When we make a mistake we say \"{}\""],
    ["\"Nice to meet you!\" — \"Nice to meet you, ___!\"", "too", "two|to|tea", "Nice to meet you, {}!"],
    ["Hello and goodbye are:", "greetings", "colours|animals|numbers", "Hello and goodbye are {}."]
  ], [
    ["hello", "a word we say when we meet"],
    ["goodbye", "a word we say when we leave"],
    ["friend", "someone you like and play with"],
    ["thank you", "words we say when someone is kind"],
    ["name", "what people call you"]
  ]);

  // ===== 3) Around my classroom =====
  lesson(3, { title: "Around my classroom", intro: "What can you see in your classroom? A book, a bag, a pencil and a board! 🏫✏️",
    sections: [{ icon: "🏫", h: "Classroom things", html: "<p>📖 book · 🎒 bag · ✏️ pencil · 🖍️ crayon · 📏 ruler · ✂️ scissors · 🗄️ desk · 🪑 chair · 🧽 eraser · 🖊️ pen · 📋 board</p><p><b>What's this?</b> — <b>It's a book.</b></p>" },
      { icon: "🗣️", h: "Classroom words", html: "<p><b>Stand up</b> · <b>Sit down</b> · <b>Open your book</b> · <b>Close your book</b> · <b>Listen</b> · <b>Look</b></p>" }] }, [
    ["We read a:", "book 📖", "chair 🪑|ball ⚽|cake 🎂", "We read a {}."],
    ["We carry our books in a:", "bag 🎒", "cup ☕|hat 🎩|box of toys 🧸", "We carry our books in a {}."],
    ["We write with a:", "pencil ✏️", "spoon 🥄|shoe 👟|key 🔑", "We write with a {}."],
    ["We colour with:", "crayons 🖍️", "socks 🧦|apples 🍎|stones 🪨", "We colour with {}."],
    ["We cut paper with:", "scissors ✂️", "a ruler 📏|a book 📖|a bag 🎒", "We cut paper with {}."],
    ["We draw straight lines with a:", "ruler 📏", "rubber duck 🦆|cup ☕|hat 🎩", "We draw lines with a {}."],
    ["We sit on a:", "chair 🪑", "board 📋|pencil ✏️|book 📖", "We sit on a {}."],
    ["We put our books on the:", "desk", "floor only|roof|bus", "We put our books on the {}."],
    ["The teacher writes on the:", "board", "door|window|floor", "The teacher writes on the {}."],
    ["We rub out mistakes with an:", "eraser 🧽", "egg 🥚|apple 🍎|ink 🖋️", "We rub out mistakes with an {}."],
    ["\"What's this?\" — \"It's a ___.\" ✏️", "pencil", "bag|book|desk", "It's a {}."],
    ["\"What's this?\" — \"It's a ___.\" 🎒", "bag", "pen|ruler|chair", "It's a {}."],
    ["The teacher says \"Stand up!\" so we:", "stand", "sit|sleep|run out", "When the teacher says \"Stand up!\" we {}."],
    ["The opposite of \"Stand up\" is:", "Sit down", "Open your book|Listen|Look", "The opposite of Stand up is {}."],
    ["The opposite of \"Open your book\" is:", "Close your book", "Stand up|Sit down|Look", "The opposite of Open your book is {}."],
    ["We use our ears to:", "listen 👂", "look 👀|write ✍️|jump 🦘", "We use our ears to {}."],
    ["We use our eyes to:", "look 👀", "listen 👂|smell 👃|taste 👅", "We use our eyes to {}."],
    ["A room where we learn at school is a:", "classroom", "kitchen|bathroom|garden", "A room where we learn is a {}."],
    ["\"___ is my pen.\"", "This", "These|They|Those", "{} is my pen."],
    ["\"I have ___ book.\"", "a", "an|two a|the a", "I have {} book."],
    ["\"I have ___ eraser.\"", "an", "a|two|some a", "I have {} eraser."],
    ["We keep our classroom:", "clean and tidy", "dirty|messy|noisy all day", "We keep our classroom {}."]
  ], [
    ["classroom", "a room where we learn"],
    ["desk", "a table we use at school"],
    ["board", "where the teacher writes"],
    ["ruler", "we draw straight lines with it"],
    ["eraser", "we rub out mistakes with it"]
  ]);
})();
