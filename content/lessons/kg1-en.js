/* KG1 English — rebuilt from the book (2025/2026): lessons 1 and 2 are re-registered at the end of this file and replace the old versions */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const orig = g.registerLesson;
  const SW = new Set(["kg1-en-1","kg1-en-2"]);
  g.registerLesson = function (o) { if (o && SW.has(o.id)) return; return orig.apply(this, arguments); };
  g.__kanzRestoreRegister = () => { g.registerLesson = orig; };
})();
/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-en-1":"Page 3","kg1-en-2":"Page 19"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { if (s[i].html.indexOf('class="pg"') < 0) { s[i].html += '<p class="pg">📄 ' + PG[o.id] + '</p>'; } break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* kg1-en (built by tools/monoasm.ps1) */
(() => {
  // ---------- مولّد أسئلة من معلومات ثنائية اللغة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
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
      tr.push(T(`${t}: ${d}`, true, `True. ${t} means ${d}.`));
      fa.push(T(`${t}: ${od[0][1]}`, false, `${t}: ${d}`));
    });
    const seen = new Set();
    const pool = [...shuf(mc), ...shuf(fill), ...shuf(tr.concat(fa))].filter(q => !seen.has(q.q) && seen.add(q.q));
    // اختيار متوازن: كل مستوى فيه خليط، والأسهل في البداية
    const lv = [];
    for (let i = 0; i < 10; i++) lv.push({ name: LV[en ? "en" : "ar"][i], questions: [] });
    const take = pool.slice(0, 100);
    // توزيع موضع الإجابة الصح: تدوير الخيارات فقط، بدون أي تغيير في النص
    (() => { let k = 0; take.forEach(q => { if (!q || 't' in q) return; const t = k % 4; k++;
      const o = q.o.slice(); const ai = (typeof q.a === 'number') ? q.a : o.indexOf(q.a);
      const ans = o[ai]; const rest = o.slice(0, ai).concat(o.slice(ai + 1)); const no = []; let r = 0;
      for (let s = 0; s < o.length; s++) { no.push(s === t ? ans : rest[r++]); }
      q.o = no; q.a = t; }); })();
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
  const PRE = "kg1-en", EN = true;
  const pic = (t) => `<span style="font-size:1.5em">${t}</span>`;

  // ===== 1) Hello! Greetings and feelings =====
  lesson(1, { title: "Hello! Greetings and feelings", intro: "Hello! Good morning! How are you? Let's learn to greet friends and say how we feel. 👋😊",
    sections: [{ icon: "👋", h: "Greetings", html: "<ul><li>👋 <b>Hello!</b> / <b>Hi!</b></li><li>🌅 <b>Good morning!</b></li><li>🌙 <b>Good night!</b></li><li>👋 <b>Goodbye!</b> / <b>Bye!</b></li><li>🙏 <b>Thank you!</b></li></ul>" },
      { icon: "😊", h: "Feelings", html: "<p>How are you? – I am <b>happy</b> 😊 / <b>sad</b> 😢 / <b>angry</b> 😠 / <b>tired</b> 😴 / <b>scared</b> 😨.</p>" }] }, [
    ["When we meet a friend we say:", "Hello!", "Goodbye!|Good night!|Sorry!", "When we meet a friend we say \"{}\""],
    ["In the morning we say:", "Good morning!", "Good night!|Goodbye!|Happy birthday!", "In the morning we say \"{}\""],
    ["Before we sleep we say:", "Good night!", "Good morning!|Hello!|Welcome!", "Before we sleep we say \"{}\""],
    ["When we leave we say:", "Goodbye!", "Hello!|Good morning!|Thank you!", "When we leave we say \"{}\""],
    ["When someone gives us a gift we say:", "Thank you!", "Goodbye!|Good night!|Hello!", "When someone gives us a gift we say \"{}\""],
    [`This face ${pic("😊")} is:`, "happy", "sad|angry|tired", "😊 is {}."],
    [`This face ${pic("😢")} is:`, "sad", "happy|angry|sleepy", "😢 is {}."],
    [`This face ${pic("😠")} is:`, "angry", "happy|sad|tired", "😠 is {}."],
    [`This face ${pic("😴")} is:`, "tired", "angry|happy|scared", "😴 is {}."],
    [`This face ${pic("😨")} is:`, "scared", "happy|tired|angry", "😨 is {}."],
    ["\"How are you?\" – \"I am ____.\"", "fine, thank you", "goodbye|seven|a cat", "How are you? – I am {}."],
    ["\"What's your name?\" – \"My name ____ Ali.\"", "is", "are|am|be", "My name {} Ali."],
    ["\"I ____ happy.\"", "am", "is|are|be", "I {} happy."],
    ["\"Hi\" means the same as:", "Hello", "Goodbye|Sorry|Night", "\"Hi\" means {}."],
    ["\"Bye\" means the same as:", "Goodbye", "Hello|Thank you|Please", "\"Bye\" means {}."],
    ["When we want something nicely we say:", "Please", "Go away|No|Stop", "When we want something nicely we say \"{}\""],
    ["When we make a mistake we say:", "Sorry", "Hello|Hooray|Good night", "When we make a mistake we say \"{}\""],
    ["A friend says \"Thank you\". You say:", "You're welcome", "Goodbye|Sorry|Good night", "When someone says thank you, we say \"{}\""],
    [`${pic("🌅")} is the time for:`, "Good morning", "Good night|Goodbye|Happy birthday", "🌅 is the time for \"{}\"."],
    [`${pic("🌙")} is the time for:`, "Good night", "Good morning|Hello|Welcome", "🌙 is the time for \"{}\"."],
    ["We feel happy when we:", "play with friends", "lose our toy|fall down|get sick", "We feel happy when we {}."],
    ["When we feel sad we can:", "talk to Mom or Dad", "break things|shout|hit", "When we feel sad we can {}."]
  ], [["Hello", "a word to greet someone 👋"], ["Goodbye", "a word when you leave"], ["happy", "😊 feeling good"], ["sad", "😢 feeling bad"], ["Thank you", "words when someone helps you"]]);

  // ===== 2) My classroom =====
  lesson(2, { title: "My classroom", intro: "What is in your classroom? A table, a chair, crayons… And where are they: in, on or under? 🏫✏️",
    sections: [{ icon: "🏫", h: "Classroom things", html: "<p>✏️ pencil – 🖍️ crayons – ✂️ scissors – 📖 book – 🎒 bag – 🪑 chair – 🧑‍🏫 teacher – 🖥️ computer – 📦 box – 📏 ruler</p>" },
      { icon: "📍", h: "in – on – under", html: "<p>The ball is <b>in</b> the box 📦. The cat is <b>on</b> the chair 🪑. The shoes are <b>under</b> the bed 🛏️.</p>" }] }, [
    [`What is this? ${pic("✏️")}`, "a pencil", "a chair|a bag|a book", "✏️ is {}."],
    [`What are these? ${pic("🖍️")}`, "crayons", "scissors|chairs|books", "🖍️ are {}."],
    [`What is this? ${pic("✂️")}`, "scissors", "a pencil|a ruler|a table", "✂️ are {}."],
    [`What is this? ${pic("📖")}`, "a book", "a bag|a box|a chair", "📖 is {}."],
    [`What is this? ${pic("🎒")}`, "a bag", "a book|a pencil|a computer", "🎒 is {}."],
    [`What is this? ${pic("🪑")}`, "a chair", "a table|a box|a bag", "🪑 is {}."],
    [`What is this? ${pic("🖥️")}`, "a computer", "a chair|a crayon|a ruler", "🖥️ is {}."],
    [`What is this? ${pic("📏")}`, "a ruler", "scissors|a book|a bag", "📏 is {}."],
    ["We cut paper with:", "scissors", "a ruler|a chair|crayons", "We cut paper with {}."],
    ["We color pictures with:", "crayons", "scissors|a chair|a bag", "We color pictures with {}."],
    ["We sit on a:", "chair", "pencil|book|crayon", "We sit on a {}."],
    ["We carry our books in a:", "bag", "chair|ruler|cup", "We carry our books in a {}."],
    ["The ball is inside the box. The ball is ____ the box.", "in", "on|under|next", "The ball is {} the box."],
    ["The cat is on top of the chair. The cat is ____ the chair.", "on", "in|under|behind", "The cat is {} the chair."],
    ["The shoes are below the bed. The shoes are ____ the bed.", "under", "on|in|over", "The shoes are {} the bed."],
    ["\"Where is the pencil?\" – \"It's ____ the bag.\" (inside)", "in", "on|under|up", "It's {} the bag."],
    ["The person who teaches us is the:", "teacher", "doctor|driver|baker", "The person who teaches us is the {}."],
    ["\"This is my ____.\" 🎒", "bag", "cat|car|cake", "This is my {}."],
    ["\"I have a ____.\" 📏", "ruler", "rabbit|rocket|rose", "I have a {}."],
    ["We read a:", "book", "chair|crayon|box", "We read a {}."],
    ["In class we should:", "listen to the teacher", "shout|run around|sleep", "In class we should {}."],
    ["After using crayons we:", "put them back in the box", "throw them|break them|eat them", "After using crayons we {}."]
  ], [["pencil", "✏️ we write with it"], ["crayons", "🖍️ we color with them"], ["scissors", "✂️ we cut with them"], ["in", "inside something"], ["under", "below something"]]);

  // ===== 3) Let's play! =====
  lesson(3, { title: "Let's play!", intro: "I can run, jump and climb! Let's play on the slide and the swing. 🛝🏃",
    sections: [{ icon: "🏃", h: "Action words", html: "<p>🏃 run – 🦘 jump – 🧗 climb – 🏊 swim – 💃 dance – 🎨 draw – 🎤 sing – ⚽ kick</p>" },
      { icon: "🛝", h: "At the playground", html: "<p>slide 🛝 – swing – seesaw – sandbox. We go <b>up</b> ⬆️ the ladder and slide <b>down</b> ⬇️!</p><p>I can run. I can jump. I can climb.</p><p>A fish can swim but a fish cannot run. A bird can fly.</p>" }] }, [
    [`What is he doing? ${pic("🏃")}`, "running", "swimming|sleeping|eating", "🏃 He is {}."],
    [`What is she doing? ${pic("🏊")}`, "swimming", "running|drawing|singing", "🏊 She is {}."],
    [`What is she doing? ${pic("💃")}`, "dancing", "sleeping|reading|cooking", "💃 She is {}."],
    [`What is he doing? ${pic("🧗")}`, "climbing", "swimming|eating|sitting", "🧗 He is {}."],
    ["\"I can ____\" 🦘", "jump", "sleep|eat|read", "I can {}."],
    ["\"I can ____\" 🎨", "draw", "swim|run|jump", "I can {}."],
    ["\"I can ____\" 🎤", "sing", "draw|climb|swim", "I can {}."],
    ["We kick a:", "ball", "book|chair|cup", "We kick a {}."],
    ["We go down the ____ at the playground.", "slide", "table|bed|car", "We go down the {}."],
    ["The opposite of \"up\" is:", "down", "in|on|under", "The opposite of up is {}."],
    ["The opposite of \"down\" is:", "up", "under|in|out", "The opposite of down is {}."],
    [`This arrow ${pic("⬆️")} means:`, "up", "down|left|stop", "⬆️ means {}."],
    [`This arrow ${pic("⬇️")} means:`, "down", "up|right|go", "⬇️ means {}."],
    ["\"Can you swim?\" – \"Yes, I ____.\"", "can", "am|do|is", "Yes, I {}."],
    ["\"Can a fish run?\" – \"No, it ____.\"", "can't", "can|is|does", "No, it {}."],
    ["A fish can:", "swim", "climb trees|fly|run", "A fish can {}."],
    ["A bird can:", "fly", "swim like a fish|drive|read", "A bird can {}."],
    ["A monkey can:", "climb", "fly|swim like a fish|drive", "A monkey can {}."],
    ["A rabbit can:", "jump", "fly|swim like a fish|sing songs", "A rabbit can {}."],
    ["At the playground we should:", "take turns", "push friends|fight|throw sand", "At the playground we should {}."],
    ["After playing we:", "wash our hands", "eat with dirty hands|sleep on the floor|cry", "After playing we {}."],
    ["Playing outside makes us:", "healthy and happy", "sick|sad|tired always", "Playing outside makes us {}."]
  ], [["run", "🏃 move very fast"], ["jump", "🦘 go up in the air"], ["climb", "🧗 go up using hands and feet"], ["slide", "🛝 a playground toy to slide down"], ["up", "⬆️ the opposite of down"]]);

  // ===== 4) Food I like =====
  lesson(4, { title: "Food words — extra practice", intro: "I like rice! Do you like eggs? Let's learn food words. 🍚🥚🥛",
    sections: [{ icon: "🍽️", h: "Food words", html: "<p>🍚 rice – 🥚 eggs – 🥛 milk – 🧀 cheese – 🍞 bread – 🍫 chocolate – 🍎 apple – 🍌 banana – 🍗 chicken – 🐟 fish – 🫘 beans – 🥣 yogurt</p>" },
      { icon: "🗣️", h: "Language", html: "<p>I like rice. 😋 / I don't like onions. 😖<br>Do you like milk? – <b>Yes, I do.</b> / <b>No, I don't.</b></p>" }] }, [
    [`What is this? ${pic("🍚")}`, "rice", "milk|bread|cheese", "🍚 is {}."],
    [`What are these? ${pic("🥚")}`, "eggs", "apples|beans|bananas", "🥚 are {}."],
    [`What is this? ${pic("🥛")}`, "milk", "juice|rice|bread", "🥛 is {}."],
    [`What is this? ${pic("🧀")}`, "cheese", "chocolate|cake|egg", "🧀 is {}."],
    [`What is this? ${pic("🍞")}`, "bread", "rice|milk|fish", "🍞 is {}."],
    [`What is this? ${pic("🍫")}`, "chocolate", "cheese|bread|yogurt", "🍫 is {}."],
    [`What is this? ${pic("🍗")}`, "chicken", "fish|cake|milk", "🍗 is {}."],
    [`What is this? ${pic("🐟")}`, "fish", "chicken|beans|eggs", "🐟 is {}."],
    [`What is this? ${pic("🍌")}`, "a banana", "an apple|an orange|a pear", "🍌 is {}."],
    ["\"Do you like milk?\" – \"Yes, I ____.\"", "do", "am|is|can", "Yes, I {}."],
    ["\"Do you like beans?\" – \"No, I ____.\"", "don't", "do|am not|isn't", "No, I {}."],
    ["\"I ____ cheese.\" 😋", "like", "likes|liking|am like", "I {} cheese."],
    ["We drink:", "milk", "rice|bread|cheese", "We drink {}."],
    ["Hens give us:", "eggs", "milk|rice|bread", "Hens give us {}."],
    ["Cows give us:", "milk", "eggs|fish|bananas", "Cows give us {}."],
    ["A healthy food is:", "an apple", "lots of chocolate|lots of candy|cola", "A healthy food is {}."],
    ["Yogurt is made from:", "milk", "rice|bread|apples", "Yogurt is made from {}."],
    ["Before we eat we:", "wash our hands", "play in the mud|sleep|shout", "Before we eat we {}."],
    ["Too much chocolate is bad for our:", "teeth", "shoes|books|hair", "Too much chocolate is bad for our {}."],
    ["A yellow fruit:", "banana", "cherry|grape|watermelon", "A yellow fruit is a {}."],
    ["A red fruit:", "apple", "banana|lemon|pear", "A red fruit is an {}."],
    ["In the morning we eat:", "breakfast", "dinner|bedtime|lunch at night", "In the morning we eat {}."]
  ], [["rice", "🍚 white grains we eat"], ["eggs", "🥚 from hens"], ["milk", "🥛 a white drink from cows"], ["cheese", "🧀 made from milk"], ["breakfast", "the morning meal"]]);

  // ===== 5) Animals on the farm =====
  lesson(5, { title: "Animals on the farm", intro: "Moo! Baa! Cluck! Let's visit the farm and meet the animals. 🐄🐑🐔",
    sections: [{ icon: "🏡", h: "Farm animals", html: "<p>🐄 cow – 🐑 sheep – 🐐 goat – 🐎 horse – 🐔 chicken – 🦆 duck – 🐴 donkey – 🐱 cat – 🐶 dog</p>" },
      { icon: "🔊", h: "Animal sounds", html: "<p>cow: <b>moo</b> – sheep: <b>baa</b> – chicken: <b>cluck</b> – duck: <b>quack</b> – dog: <b>woof</b> – cat: <b>meow</b> – horse: <b>neigh</b></p>" }] }, [
    [`What animal is this? ${pic("🐄")}`, "a cow", "a goat|a horse|a duck", "🐄 is {}."],
    [`What animal is this? ${pic("🐑")}`, "a sheep", "a cow|a dog|a chicken", "🐑 is {}."],
    [`What animal is this? ${pic("🐐")}`, "a goat", "a sheep|a horse|a cat", "🐐 is {}."],
    [`What animal is this? ${pic("🐎")}`, "a horse", "a donkey|a cow|a goat", "🐎 is {}."],
    [`What animal is this? ${pic("🐔")}`, "a chicken", "a duck|a bird|a dog", "🐔 is {}."],
    [`What animal is this? ${pic("🦆")}`, "a duck", "a chicken|a cat|a fish", "🦆 is {}."],
    [`What animal is this? ${pic("🐴")}`, "a donkey", "a cow|a sheep|a duck", "🐴 is {}."],
    ["What does the cow say?", "moo", "baa|cluck|woof", "The cow says {}."],
    ["What does the sheep say?", "baa", "moo|quack|meow", "The sheep says {}."],
    ["What does the duck say?", "quack", "moo|woof|neigh", "The duck says {}."],
    ["What does the dog say?", "woof", "meow|baa|cluck", "The dog says {}."],
    ["What does the cat say?", "meow", "woof|moo|quack", "The cat says {}."],
    ["What does the chicken say?", "cluck", "quack|moo|baa", "The chicken says {}."],
    ["What does the horse say?", "neigh", "baa|woof|meow", "The horse says {}."],
    ["Which animal gives us milk?", "the cow", "the duck|the dog|the cat", "{} gives us milk."],
    ["Which animal gives us wool?", "the sheep", "the horse|the chicken|the duck", "{} gives us wool."],
    ["Which animal gives us eggs?", "the chicken", "the cow|the goat|the dog", "{} gives us eggs."],
    ["Which animal can swim in the pond?", "the duck", "the horse|the cow|the goat", "{} can swim in the pond."],
    ["People ride a:", "horse", "chicken|duck|cat", "People ride a {}."],
    ["A baby chicken is a:", "chick", "kitten|puppy|lamb", "A baby chicken is a {}."],
    ["A baby sheep is a:", "lamb", "chick|calf|puppy", "A baby sheep is a {}."],
    ["The person who works on a farm is a:", "farmer", "pilot|dentist|teacher", "The person who works on a farm is a {}."]
  ], [["farm", "a place with animals and crops"], ["cow", "🐄 gives us milk"], ["sheep", "🐑 gives us wool"], ["chicken", "🐔 gives us eggs"], ["farmer", "a person who works on a farm"]]);

  // ===== 6) My body and my family =====
  lesson(6, { title: "My body and my family", intro: "I have two eyes, two ears and one nose! And I love my family: Father, Mother, brother and sister. 👀👨‍👩‍👧‍👦",
    sections: [{ icon: "🧍", h: "My body", html: "<p>👀 eyes – 👂 ears – 👃 nose – 👄 mouth – ✋ hand – 🦶 foot – 💪 arm – 🦵 leg – 🦷 teeth – 💇 hair</p><p>I <b>see</b> with my eyes, <b>hear</b> with my ears, <b>smell</b> with my nose.</p>" },
      { icon: "👨‍👩‍👧‍👦", h: "My family", html: "<p>👨 father – 👩 mother – 👦 brother – 👧 sister – 👴 grandfather – 👵 grandmother – 👶 baby</p>" },
      { icon: "🧼", h: "Keep clean", html: "<p>I wash my hands 🧼. I brush my teeth 🪥. I comb my hair.</p>" }] }, [
    [`What is this? ${pic("👀")}`, "eyes", "ears|hands|feet", "👀 are {}."],
    [`What is this? ${pic("👂")}`, "an ear", "a nose|a mouth|an eye", "👂 is {}."],
    [`What is this? ${pic("👃")}`, "a nose", "an ear|a hand|a foot", "👃 is {}."],
    [`What is this? ${pic("✋")}`, "a hand", "a foot|a leg|a nose", "✋ is {}."],
    [`What is this? ${pic("🦶")}`, "a foot", "a hand|an arm|an ear", "🦶 is {}."],
    ["We see with our:", "eyes", "ears|nose|feet", "We see with our {}."],
    ["We hear with our:", "ears", "eyes|hands|teeth", "We hear with our {}."],
    ["We smell with our:", "nose", "ears|eyes|legs", "We smell with our {}."],
    ["We walk with our:", "feet", "ears|eyes|hair", "We walk with our {}."],
    ["We brush our:", "teeth", "ears|feet|eyes", "We brush our {}."],
    ["We comb our:", "hair", "teeth|nose|hands", "We comb our {}."],
    ["How many eyes do you have?", "two", "one|three|five", "I have {} eyes."],
    ["How many noses do you have?", "one", "two|three|four", "I have {} nose."],
    [`Who is this? ${pic("👨")} (my dad)`, "father", "sister|baby|grandmother", "My dad is my {}."],
    [`Who is this? ${pic("👩")} (my mom)`, "mother", "brother|father|grandfather", "My mom is my {}."],
    ["A boy in my family is my:", "brother", "sister|mother|grandmother", "A boy in my family is my {}."],
    ["A girl in my family is my:", "sister", "brother|father|grandfather", "A girl in my family is my {}."],
    ["My father's father is my:", "grandfather", "brother|baby|sister", "My father's father is my {}."],
    ["My mother's mother is my:", "grandmother", "sister|father|baby", "My mother's mother is my {}."],
    [`Who is this? ${pic("👶")}`, "a baby", "a grandfather|a teacher|a doctor", "👶 is {}."],
    ["We wash our hands with:", "soap and water", "juice|milk|sand", "We wash our hands with {}."],
    ["\"I love my family\" – love means:", "I like them very much", "I don't know them|I am angry|I am scared", "\"Love\" means {}."]
  ], [["eyes", "👀 we see with them"], ["ears", "👂 we hear with them"], ["family", "the people we live with and love"], ["father", "👨 dad"], ["mother", "👩 mom"]]);
})();

/* rebuilt from the book */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  if (g.__kanzRestoreRegister) g.__kanzRestoreRegister();
})();
/* page markers — built from the KG1 English book (2025/2026), printed page numbers */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-en-1":"Pages 5-17","kg1-en-2":"Pages 18-36"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { if (s[i].html.indexOf('class="pg"') < 0) { s[i].html += '<p class="pg">📄 ' + PG[o.id] + '</p>'; } break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();

registerLesson({"id":"kg1-en-1","title":"Hello! Greetings and feelings","intro":"Say hello, say goodbye, and tell how you feel. Learn the letters Tt and Ii, the number 1, the circle and the colour red. (pages 5-17)","sections":[{"icon":"👋","h":"Greetings","html":"<p><b>Hello!</b> <b>Hi!</b> <b>Good morning!</b> <b>Goodbye!</b></p><p>The children say hello at school and goodbye when they go home.</p>"},{"icon":"🧒","h":"A boy or a girl?","html":"<p>He is a <b>boy</b>. She is a <b>girl</b>. They are <b>friends</b>.</p>"},{"icon":"🙂","h":"Feelings","html":"<p><b>happy</b> · <b>sad</b></p><p>I am happy. I am sad.</p>"},{"icon":"🔤","h":"Phonics","html":"<p><b>Tt</b>: train, toys, turtle. <b>Ii</b>: in, insect, ink.</p>"},{"icon":"🔢","h":"Number, shape and colour","html":"<p>Number <b>1</b>. Shape: <b>circle</b>. Colour: <b>red</b>. I can see a red circle. I can see 1 train. I can see 1 turtle.</p>"},{"icon":"📚","h":"Lesson words","html":"<p>hello, hi, good morning, goodbye, boy, girl, friends, happy, sad, train, toys, turtle, insect, ink, one, circle, red.</p>"}],"terms":[{"t":"Hello","d":"a word we say when we meet someone"},{"t":"Goodbye","d":"a word we say when we leave"},{"t":"happy","d":"feeling good"},{"t":"phonics","d":"the sounds that letters and letter groups make. (هتدرسه بالتفصيل في الصف الثاني الابتدائي)"}],"levels":[{"name":"كلمات الدرس","questions":[{"q":"رتّب الحروف: h + l + l + e + o — ما الكلمة؟","o":["hello","girl","red","toys"],"e":"الكلمة هي «hello».","a":0},{"q":"أكمل: I can see 1 ...","o":["insect","train","goodbye","friends"],"e":"I can see 1 train.","a":1},{"q":"What do you say in the morning?","o":["Good night!","Goodbye!","Good morning!","Hello, red"],"e":"We say good morning.","a":2},{"q":"كم حرفًا في كلمة «train»؟","o":["4","6","7","5"],"e":"كلمة «train» فيها 5 حروف.","a":3},{"q":"أكمل: I can see a red ...","o":["circle","turtle","girl","insect"],"e":"I can see a red circle.","a":0},{"q":"Which letter does 'insect' begin with?","o":["T","I","N","P"],"e":"Insect begins with I.","a":1},{"q":"أين صورة ink؟","o":["🐜","🚂","🖋️","👋"],"e":"🖋️ هي ink.","a":2},{"q":"What do you say when you meet a friend?","o":["Goodbye!","Sad","Red","Hello!"],"e":"We say hello.","a":3},{"q":"رتّب الحروف: s + a + d — ما الكلمة؟","o":["sad","train","insect","goodbye"],"e":"الكلمة هي «sad».","a":0},{"q":"How many trains can you see?","o":["2","1","3","5"],"e":"I can see 1 train.","a":1}]},{"name":"أكمل الجملة","questions":[{"q":"ما الحرف الأول في كلمة «friends» 👫؟","o":["y","ق","f","ح"],"e":"«friends» تبدأ بحرف ( f ).","a":2},{"q":"What shape is a ball?","o":["square","star","heart","circle"],"e":"A ball is a circle.","a":3},{"q":"أيّ كلمة من درسنا فيها حرف ( k )؟","o":["ink","girl","circle","toys"],"e":"«ink» فيها حرف ( k ).","a":0},{"q":"He is a ...","o":["girl","boy","turtle","circle"],"e":"A boy.","a":1},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( s )؟","o":["happy","turtle","sad","train"],"e":"«sad» تبدأ بحرف ( s ).","a":2},{"q":"What do you say when you go home?","o":["Hello!","Hi!","Circle","Goodbye!"],"e":"We say goodbye.","a":3},{"q":"كم حرفًا في كلمة «ink»؟","o":["3","2","4","5"],"e":"كلمة «ink» فيها 3 حروف.","a":0},{"q":"How do you feel when you smile?","o":["sad","happy","red","one"],"e":"A smile shows happy.","a":1},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( g )؟","o":["insect","happy","goodbye","turtle"],"e":"«goodbye» تبدأ بحرف ( g ).","a":2},{"q":"How do you feel when you cry?","o":["happy","tall","blue","sad"],"e":"Crying shows sad.","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"ما الحرف الأخير في كلمة «boy» 👦؟","o":["y","ن","ع","ت"],"e":"«boy» تنتهي بحرف ( y ).","a":0},{"q":"Which letter does 'train' begin with?","o":["I","T","A","S"],"e":"Train begins with T.","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( s )؟","o":["ink","turtle","friends","happy"],"e":"«friends» فيها حرف ( s ).","a":2},{"q":"What colour is the circle on page 12?","o":["blue","yellow","green","red"],"e":"The circle is red.","a":3},{"q":"أيّ حرف تكرّر في كلمة «turtle» 🐢؟","o":["t","n","ز","ظ"],"e":"في «turtle» تكرّر حرف ( t ).","a":0},{"q":"She is a ...","o":["boy","girl","train","insect"],"e":"A girl.","a":1},{"q":"ما الحرف الأخير في كلمة «happy» 😊؟","o":["ه","ؤ","y","د"],"e":"«happy» تنتهي بحرف ( y ).","a":2},{"q":"رتّب الحروف: i + k + n — ما الكلمة؟","o":["boy","sad","hello","ink"],"e":"الكلمة هي «ink».","a":3},{"q":"أيّ حرف تكرّر في كلمة «goodbye» 🖐️؟","o":["o","خ","ا","ت"],"e":"في «goodbye» تكرّر حرف ( o ).","a":0},{"q":"ما الحرف الأخير في كلمة «train» 🚂؟","o":["ب","n","t","y"],"e":"«train» تنتهي بحرف ( n ).","a":1}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا فيها حرف ( r )؟","o":["goodbye","boy","girl","ink"],"e":"«girl» فيها حرف ( r ).","a":2},{"q":"أيّ كلمة من درسنا فيها حرف ( h )؟","o":["friends","girl","goodbye","hello"],"e":"«hello» فيها حرف ( h ).","a":3},{"q":"ما الحرف الأول في كلمة «turtle» 🐢؟","o":["t","ئ","ق","ظ"],"e":"«turtle» تبدأ بحرف ( t ).","a":0},{"q":"ما الحرف الأول في كلمة «red» 🔴؟","o":["ض","r","إ","ه"],"e":"«red» تبدأ بحرف ( r ).","a":1},{"q":"ما الحرف الأول في كلمة «circle» ⭕؟","o":["ث","ق","c","ن"],"e":"«circle» تبدأ بحرف ( c ).","a":2},{"q":"أيّ كلمة من درسنا فيها حرف ( g )؟","o":["ink","boy","red","goodbye"],"e":"«goodbye» فيها حرف ( g ).","a":3},{"q":"ما الحرف الأول في كلمة «ink» 🖋️؟","o":["i","u","n","ش"],"e":"«ink» تبدأ بحرف ( i ).","a":0},{"q":"رتّب الحروف: h + p + p + y + a — ما الكلمة؟","o":["friends","happy","turtle","toys"],"e":"الكلمة هي «happy».","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( c )؟","o":["friends","boy","insect","hello"],"e":"«insect» فيها حرف ( c ).","a":2},{"q":"ما الحرف الأول في كلمة «insect» 🐜؟","o":["ا","n","ض","i"],"e":"«insect» تبدأ بحرف ( i ).","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا فيها حرف ( n )؟","o":["friends","sad","boy","hello"],"e":"«friends» فيها حرف ( n ).","a":0},{"q":"كم حرفًا في كلمة «red»؟","o":["2","3","4","5"],"e":"كلمة «red» فيها 3 حروف.","a":1},{"q":"ما الحرف الأخير في كلمة «friends» 👫؟","o":["r","ت","s","ض"],"e":"«friends» تنتهي بحرف ( s ).","a":2},{"q":"ما الحرف الأخير في كلمة «insect» 🐜؟","o":["p","م","ق","t"],"e":"«insect» تنتهي بحرف ( t ).","a":3},{"q":"ما الحرف الأخير في كلمة «goodbye» 🖐️؟","o":["e","n","l","د"],"e":"«goodbye» تنتهي بحرف ( e ).","a":0},{"q":"أيّ حرف تكرّر في كلمة «circle» ⭕؟","o":["ث","c","د","ظ"],"e":"في «circle» تكرّر حرف ( c ).","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( p )؟","o":["red","circle","happy","sad"],"e":"«happy» فيها حرف ( p ).","a":2},{"q":"كم حرفًا في كلمة «turtle»؟","o":["5","7","8","6"],"e":"كلمة «turtle» فيها 6 حروف.","a":3},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( s )؟","o":["friends","train","boy","turtle"],"e":"«friends» تنتهي بحرف ( s ).","a":0},{"q":"أيّ كلمة من درسنا فيها حرف ( b )؟","o":["happy","goodbye","turtle","girl"],"e":"«goodbye» فيها حرف ( b ).","a":1}]},{"name":"أسئلة الدرس","questions":[{"q":"ما الحرف الأخير في كلمة «red» 🔴؟","o":["ل","ن","d","ذ"],"e":"«red» تنتهي بحرف ( d ).","a":2},{"q":"أيّ كلمة من درسنا فيها حرف ( i )؟","o":["sad","turtle","hello","girl"],"e":"«girl» فيها حرف ( i ).","a":3},{"q":"أكمل أول حرف: (…)ed 🔴","o":["r","م","f","i"],"e":"أول حرف في «red» هو ( r ).","a":0},{"q":"أكمل أول حرف: (…)nsect 🐜","o":["ع","i","l","ل"],"e":"أول حرف في «insect» هو ( i ).","a":1},{"q":"رتّب الحروف: r + i + t + a + n — ما الكلمة؟","o":["friends","boy","train","toys"],"e":"الكلمة هي «train».","a":2},{"q":"رتّب الحروف: n + s + c + i + t + e — ما الكلمة؟","o":["turtle","sad","red","insect"],"e":"الكلمة هي «insect».","a":3},{"q":"ما الحرف الأخير في كلمة «sad» 😢؟","o":["d","ف","ح","b"],"e":"«sad» تنتهي بحرف ( d ).","a":0},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( h )؟","o":["insect","hello","boy","friends"],"e":"«hello» تبدأ بحرف ( h ).","a":1},{"q":"أكمل أول حرف: (…)oodbye 🖐️","o":["ث","ت","g","ذ"],"e":"أول حرف في «goodbye» هو ( g ).","a":2},{"q":"ما الحرف الذي في وسط كلمة «train» 🚂؟","o":["e","ل","y","a"],"e":"الحرف الأوسط في «train» هو ( a ).","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"أين صورة happy؟","o":["😊","🧸","🐜","🖋️"],"e":"😊 هي happy.","a":0},{"q":"أيّ حرف تكرّر في كلمة «happy» 😊؟","o":["ف","p","ي","k"],"e":"في «happy» تكرّر حرف ( p ).","a":1},{"q":"رتّب الحروف: t + y + o + s — ما الكلمة؟","o":["sad","happy","toys","boy"],"e":"الكلمة هي «toys».","a":2},{"q":"أكمل أول حرف: (…)nk 🖋️","o":["ذ","ت","p","i"],"e":"أول حرف في «ink» هو ( i ).","a":3},{"q":"ما الحرف الذي في وسط كلمة «friends» 👫؟","o":["e","ح","ل","ط"],"e":"الحرف الأوسط في «friends» هو ( e ).","a":0},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( t )؟","o":["goodbye","train","happy","sad"],"e":"«train» تبدأ بحرف ( t ).","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( d )؟","o":["turtle","boy","goodbye","ink"],"e":"«goodbye» فيها حرف ( d ).","a":2},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( c )؟","o":["girl","sad","hello","circle"],"e":"«circle» تبدأ بحرف ( c ).","a":3},{"q":"أيّ كلمة من درسنا فيها حرف ( f )؟","o":["friends","turtle","sad","girl"],"e":"«friends» فيها حرف ( f ).","a":0},{"q":"ما الحرف الأخير في كلمة «girl» 👧؟","o":["t","l","ت","k"],"e":"«girl» تنتهي بحرف ( l ).","a":1}]},{"name":"أسئلة الدرس","questions":[{"q":"أكمل أول حرف: (…)appy 😊","o":["م","ض","h","آ"],"e":"أول حرف في «happy» هو ( h ).","a":2},{"q":"ما الحرف الذي في وسط كلمة «happy» 😊؟","o":["أ","ه","م","p"],"e":"الحرف الأوسط في «happy» هو ( p ).","a":3},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( r )؟","o":["red","happy","boy","turtle"],"e":"«red» تبدأ بحرف ( r ).","a":0},{"q":"أين صورة boy؟","o":["🖐️","👦","⭕","😊"],"e":"👦 هي boy.","a":1},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( o )؟","o":["girl","goodbye","hello","sad"],"e":"«hello» تنتهي بحرف ( o ).","a":2},{"q":"ما الحرف الأول في كلمة «girl» 👧؟","o":["a","ف","آ","g"],"e":"«girl» تبدأ بحرف ( g ).","a":3},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( y )؟","o":["boy","girl","circle","toys"],"e":"«boy» تنتهي بحرف ( y ).","a":0},{"q":"كم حرفًا في كلمة «toys»؟","o":["3","4","5","6"],"e":"كلمة «toys» فيها 4 حروف.","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( e )؟","o":["boy","ink","hello","toys"],"e":"«hello» فيها حرف ( e ).","a":2},{"q":"أين صورة friends؟","o":["🚂","👋","👧","👫"],"e":"👫 هي friends.","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا تنتهي بحرف ( l )؟","o":["girl","friends","toys","circle"],"e":"«girl» تنتهي بحرف ( l ).","a":0},{"q":"أين صورة sad؟","o":["👧","😢","😊","🧸"],"e":"😢 هي sad.","a":1},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( f )؟","o":["girl","insect","friends","boy"],"e":"«friends» تبدأ بحرف ( f ).","a":2},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( e )؟","o":["toys","sad","happy","goodbye"],"e":"«goodbye» تنتهي بحرف ( e ).","a":3},{"q":"أكمل أول حرف: (…)ello 👋","o":["h","د","ا","ظ"],"e":"أول حرف في «hello» هو ( h ).","a":0},{"q":"ما الحرف الأول في كلمة «goodbye» 🖐️؟","o":["ز","g","أ","آ"],"e":"«goodbye» تبدأ بحرف ( g ).","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( u )؟","o":["red","boy","turtle","ink"],"e":"«turtle» فيها حرف ( u ).","a":2},{"q":"رتّب الحروف: i + c + c + l + r + e — ما الكلمة؟","o":["train","happy","toys","circle"],"e":"الكلمة هي «circle».","a":3},{"q":"ما الحرف الأخير في كلمة «ink» 🖋️؟","o":["k","ض","ح","a"],"e":"«ink» تنتهي بحرف ( k ).","a":0},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( n )؟","o":["red","train","hello","sad"],"e":"«train» تنتهي بحرف ( n ).","a":1}]},{"name":"التحدي الكبير","questions":[{"q":"أكمل أول حرف: (…)riends 👫","o":["ن","ح","f","ء"],"e":"أول حرف في «friends» هو ( f ).","a":2},{"q":"ما الحرف الأخير في كلمة «circle» ⭕؟","o":["ض","ك","إ","e"],"e":"«circle» تنتهي بحرف ( e ).","a":3},{"q":"ما الحرف الأخير في كلمة «hello» 👋؟","o":["o","ش","a","c"],"e":"«hello» تنتهي بحرف ( o ).","a":0},{"q":"أكمل أول حرف: (…)irl 👧","o":["l","g","ئ","h"],"e":"أول حرف في «girl» هو ( g ).","a":1},{"q":"ما الحرف الأول في كلمة «sad» 😢؟","o":["g","أ","s","ر"],"e":"«sad» تبدأ بحرف ( s ).","a":2},{"q":"كم حرفًا في كلمة «sad»؟","o":["2","4","5","3"],"e":"كلمة «sad» فيها 3 حروف.","a":3},{"q":"كم حرفًا في كلمة «goodbye»؟","o":["7","6","8","9"],"e":"كلمة «goodbye» فيها 7 حروف.","a":0},{"q":"أين صورة red؟","o":["🐢","🔴","😊","🐜"],"e":"🔴 هي red.","a":1},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( t )؟","o":["boy","happy","insect","hello"],"e":"«insect» تنتهي بحرف ( t ).","a":2},{"q":"أين صورة goodbye؟","o":["😊","🐜","😢","🖐️"],"e":"🖐️ هي goodbye.","a":3}]}],"lang":"en"});
registerLesson({"id":"kg1-en-2","title":"My classroom","intro":"Find things in the classroom and at the playground. Learn Ss, Aa and Nn, the number 2, the square and the colour blue. (pages 18-36)","sections":[{"icon":"🏫","h":"At school","html":"<p><b>school</b> · <b>classroom</b> · <b>playground</b></p>"},{"icon":"🪑","h":"In the classroom","html":"<p><b>board</b>, <b>teacher</b>, <b>desk</b>, <b>chair</b>, <b>book</b>, <b>pencil</b>, <b>eraser</b>, <b>crayon</b>.</p>"},{"icon":"🛝","h":"At the playground","html":"<p><b>swing</b>, <b>slide</b>. What can you see at the playground?</p>"},{"icon":"🔤","h":"Phonics","html":"<p><b>Ss</b>: star, sun, school. <b>Aa</b>: apple, ant. <b>Nn</b>: nest, night, numbers.</p>"},{"icon":"🔢","h":"Number, shape and colour","html":"<p>Number <b>2</b>. Shape: <b>square</b>. Colour: <b>blue</b>. I can see 2 chairs. I can see 2 pencils. I can see a blue square.</p>"},{"icon":"📚","h":"Lesson words","html":"<p>school, classroom, playground, board, teacher, desk, chair, book, pencil, eraser, crayon, swing, slide, star, sun, apple, ant, nest, night, numbers, two, square, blue.</p>"}],"terms":[{"t":"classroom","d":"the room where we learn"},{"t":"eraser","d":"we rub out with it"},{"t":"playground","d":"the place where we play at school"}],"levels":[{"name":"كلمات الدرس","questions":[{"q":"رتّب الحروف: b + k + o + o — ما الكلمة؟","o":["book","square","blue","star"],"e":"الكلمة هي «book».","a":0},{"q":"أكمل: I can see a blue ...","o":["night","square","playground","ant"],"e":"I can see a blue square.","a":1},{"q":"Who teaches the class?","o":["the boy","the ant","the teacher","the sun"],"e":"The teacher teaches.","a":2},{"q":"أيّ كلمة من درسنا فيها حرف ( d )؟","o":["blue","eraser","pencil","board"],"e":"«board» فيها حرف ( d ).","a":3},{"q":"أكمل: I can see 2 ...","o":["chairs","chair","slide","ant"],"e":"I can see 2 chairs.","a":0},{"q":"What do we rub out with?","o":["a book","an eraser","a crayon","a swing"],"e":"We rub out with an eraser.","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( r )؟","o":["school","blue","classroom","sun"],"e":"«classroom» فيها حرف ( r ).","a":2},{"q":"What do we colour with?","o":["a board","a desk","a nest","a crayon"],"e":"We colour with a crayon.","a":3},{"q":"أكمل أول حرف: (…)chool 🏫","o":["s","ع","i","d"],"e":"أول حرف في «school» هو ( s ).","a":0},{"q":"Which letter does 'apple' begin with?","o":["S","A","N","P"],"e":"Apple begins with A.","a":1}]},{"name":"أكمل الجملة","questions":[{"q":"أيّ كلمة من درسنا تبدأ بحرف ( p )؟","o":["sun","eraser","pencil","school"],"e":"«pencil» تبدأ بحرف ( p ).","a":2},{"q":"Which letter does 'star' begin with?","o":["A","N","T","S"],"e":"Star begins with S.","a":3},{"q":"أكمل أول حرف: (…)ight 🌙","o":["n","r","آ","ث"],"e":"أول حرف في «night» هو ( n ).","a":0},{"q":"How many chairs can you see?","o":["1","2","3","4"],"e":"I can see 2 chairs.","a":1},{"q":"أين صورة desk؟","o":["📕","🌙","🪑","🏫"],"e":"🪑 هي desk.","a":2},{"q":"What shape is the blue shape?","o":["circle","star","heart","square"],"e":"The shape is a square.","a":3},{"q":"أيّ كلمة من درسنا فيها حرف ( n )؟","o":["pencil","eraser","slide","apple"],"e":"«pencil» فيها حرف ( n ).","a":0},{"q":"What can you see at the playground?","o":["a board","a slide","a desk","a pencil"],"e":"We can see a slide.","a":1},{"q":"أين صورة playground؟","o":["📕","🚪","🛝","✏️"],"e":"🛝 هي playground.","a":2},{"q":"Which letter does 'nest' begin with?","o":["A","S","M","N"],"e":"Nest begins with N.","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"أيّ كلمة من درسنا تنتهي بحرف ( t )؟","o":["ant","classroom","apple","star"],"e":"«ant» تنتهي بحرف ( t ).","a":0},{"q":"Where do we learn at school?","o":["at the playground","in the classroom","in the garden","on the bus"],"e":"We learn in the classroom.","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( i )؟","o":["square","desk","chair","crayon"],"e":"«chair» فيها حرف ( i ).","a":2},{"q":"What do we write with?","o":["a chair","a desk","a board","a pencil"],"e":"We write with a pencil.","a":3},{"q":"أين صورة pencil؟","o":["✏️","🟦","🍎","🐜"],"e":"✏️ هي pencil.","a":0},{"q":"What colour is the square?","o":["red","blue","yellow","green"],"e":"The square is blue.","a":1},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( e )؟","o":["board","teacher","slide","book"],"e":"«slide» تنتهي بحرف ( e ).","a":2},{"q":"Where do we play at school?","o":["the classroom","the desk","the book","the playground"],"e":"We play at the playground.","a":3},{"q":"أين صورة classroom؟","o":["🚪","📋","🪑","✏️"],"e":"🚪 هي classroom.","a":0},{"q":"رتّب الحروف: s + d + e + k — ما الكلمة؟","o":["school","desk","teacher","playground"],"e":"الكلمة هي «desk».","a":1}]},{"name":"أسئلة الدرس","questions":[{"q":"رتّب الحروف: s + e + t + n — ما الكلمة؟","o":["apple","pencil","nest","desk"],"e":"الكلمة هي «nest».","a":2},{"q":"أكمل أول حرف: (…)ook 📕","o":["l","w","u","b"],"e":"أول حرف في «book» هو ( b ).","a":3},{"q":"أكمل أول حرف: (…)pple 🍎","o":["a","ء","ؤ","ذ"],"e":"أول حرف في «apple» هو ( a ).","a":0},{"q":"كم حرفًا في كلمة «apple»؟","o":["4","5","6","7"],"e":"كلمة «apple» فيها 5 حروف.","a":1},{"q":"رتّب الحروف: a + r + i + h + c — ما الكلمة؟","o":["desk","school","chair","square"],"e":"الكلمة هي «chair».","a":2},{"q":"أكمل أول حرف: (…)oard 📋","o":["r","o","e","b"],"e":"أول حرف في «board» هو ( b ).","a":3},{"q":"أين صورة eraser؟","o":["🧽","☀️","🛝","📋"],"e":"🧽 هي eraser.","a":0},{"q":"ما الحرف الأخير في كلمة «pencil» ✏️؟","o":["y","l","ا","ع"],"e":"«pencil» تنتهي بحرف ( l ).","a":1},{"q":"أين صورة blue؟","o":["📕","🐜","🔵","🏫"],"e":"🔵 هي blue.","a":2},{"q":"أيّ كلمة من درسنا فيها حرف ( a )؟","o":["desk","nest","slide","classroom"],"e":"«classroom» فيها حرف ( a ).","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"أكمل أول حرف: (…)lassroom 🚪","o":["c","ي","أ","ل"],"e":"أول حرف في «classroom» هو ( c ).","a":0},{"q":"ما الحرف الأول في كلمة «star» ⭐؟","o":["ز","s","ص","ر"],"e":"«star» تبدأ بحرف ( s ).","a":1},{"q":"كم حرفًا في كلمة «playground»؟","o":["9","11","10","12"],"e":"كلمة «playground» فيها 10 حروف.","a":2},{"q":"أين صورة book؟","o":["🌙","🖍️","🚪","📕"],"e":"📕 هي book.","a":3},{"q":"أيّ كلمة من درسنا فيها حرف ( e )؟","o":["teacher","ant","book","playground"],"e":"«teacher» فيها حرف ( e ).","a":0},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( g )؟","o":["book","swing","teacher","square"],"e":"«swing» تنتهي بحرف ( g ).","a":1},{"q":"أين صورة square؟","o":["📋","🔵","🟦","🌙"],"e":"🟦 هي square.","a":2},{"q":"ما الحرف الأول في كلمة «teacher» 👩‍🏫؟","o":["آ","ظ","d","t"],"e":"«teacher» تبدأ بحرف ( t ).","a":3},{"q":"كم حرفًا في كلمة «classroom»؟","o":["9","8","10","11"],"e":"كلمة «classroom» فيها 9 حروف.","a":0},{"q":"ما الحرف الأخير في كلمة «crayon» 🖍️؟","o":["ث","n","e","d"],"e":"«crayon» تنتهي بحرف ( n ).","a":1}]},{"name":"أسئلة الدرس","questions":[{"q":"أكمل أول حرف: (…)eacher 👩‍🏫","o":["ي","أ","t","k"],"e":"أول حرف في «teacher» هو ( t ).","a":2},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( d )؟","o":["blue","pencil","crayon","board"],"e":"«board» تنتهي بحرف ( d ).","a":3},{"q":"ما الحرف الأول في كلمة «ant» 🐜؟","o":["a","ط","ك","م"],"e":"«ant» تبدأ بحرف ( a ).","a":0},{"q":"أيّ حرف تكرّر في كلمة «book» 📕؟","o":["ا","o","l","أ"],"e":"في «book» تكرّر حرف ( o ).","a":1},{"q":"ما الحرف الأخير في كلمة «desk» 🪑؟","o":["خ","ؤ","k","ش"],"e":"«desk» تنتهي بحرف ( k ).","a":2},{"q":"كم حرفًا في كلمة «teacher»؟","o":["6","8","9","7"],"e":"كلمة «teacher» فيها 7 حروف.","a":3},{"q":"أين صورة apple؟","o":["🍎","🪹","👩‍🏫","🌙"],"e":"🍎 هي apple.","a":0},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( k )؟","o":["swing","desk","night","square"],"e":"«desk» تنتهي بحرف ( k ).","a":1},{"q":"كم حرفًا في كلمة «book»؟","o":["3","5","4","6"],"e":"كلمة «book» فيها 4 حروف.","a":2},{"q":"ما الحرف الذي في وسط كلمة «slide» 🛝؟","o":["h","p","غ","i"],"e":"الحرف الأوسط في «slide» هو ( i ).","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"أكمل أول حرف: (…)hair 🪑","o":["c","l","ك","o"],"e":"أول حرف في «chair» هو ( c ).","a":0},{"q":"ما الحرف الأخير في كلمة «night» 🌙؟","o":["ز","t","a","ق"],"e":"«night» تنتهي بحرف ( t ).","a":1},{"q":"أين صورة slide؟","o":["🧽","📕","🛝","👩‍🏫"],"e":"🛝 هي slide.","a":2},{"q":"أيّ حرف تكرّر في كلمة «apple» 🍎؟","o":["ر","s","ز","p"],"e":"في «apple» تكرّر حرف ( p ).","a":3},{"q":"أكمل أول حرف: (…)encil ✏️","o":["p","ب","i","t"],"e":"أول حرف في «pencil» هو ( p ).","a":0},{"q":"ما الحرف الأخير في كلمة «nest» 🪹؟","o":["ه","t","ف","ق"],"e":"«nest» تنتهي بحرف ( t ).","a":1},{"q":"كم حرفًا في كلمة «eraser»؟","o":["5","7","6","8"],"e":"كلمة «eraser» فيها 6 حروف.","a":2},{"q":"رتّب الحروف: n + u + s — ما الكلمة؟","o":["board","desk","night","sun"],"e":"الكلمة هي «sun».","a":3},{"q":"كم حرفًا في كلمة «desk»؟","o":["4","3","5","6"],"e":"كلمة «desk» فيها 4 حروف.","a":0},{"q":"كم حرفًا في كلمة «school»؟","o":["5","6","7","8"],"e":"كلمة «school» فيها 6 حروف.","a":1}]},{"name":"أسئلة الدرس","questions":[{"q":"أين صورة board؟","o":["🧽","🔵","📋","🚪"],"e":"📋 هي board.","a":2},{"q":"كم حرفًا في كلمة «chair»؟","o":["4","6","7","5"],"e":"كلمة «chair» فيها 5 حروف.","a":3},{"q":"كم حرفًا في كلمة «pencil»؟","o":["6","5","7","8"],"e":"كلمة «pencil» فيها 6 حروف.","a":0},{"q":"كم حرفًا في كلمة «slide»؟","o":["4","5","6","7"],"e":"كلمة «slide» فيها 5 حروف.","a":1},{"q":"رتّب الحروف: a + e + p + l + p — ما الكلمة؟","o":["slide","nest","apple","night"],"e":"الكلمة هي «apple».","a":2},{"q":"أكمل أول حرف: (…)lue 🔵","o":["ئ","ت","س","b"],"e":"أول حرف في «blue» هو ( b ).","a":3},{"q":"أين صورة sun؟","o":["☀️","🖍️","🔵","🐜"],"e":"☀️ هي sun.","a":0},{"q":"كم حرفًا في كلمة «ant»؟","o":["2","3","4","5"],"e":"كلمة «ant» فيها 3 حروف.","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( w )؟","o":["star","book","swing","teacher"],"e":"«swing» فيها حرف ( w ).","a":2},{"q":"ما الحرف الأول في كلمة «eraser» 🧽؟","o":["ه","خ","h","e"],"e":"«eraser» تبدأ بحرف ( e ).","a":3}]},{"name":"أسئلة الدرس","questions":[{"q":"ما الحرف الأخير في كلمة «chair» 🪑؟","o":["r","ص","أ","د"],"e":"«chair» تنتهي بحرف ( r ).","a":0},{"q":"ما الحرف الأول في كلمة «playground» 🛝؟","o":["ر","p","ض","g"],"e":"«playground» تبدأ بحرف ( p ).","a":1},{"q":"كم حرفًا في كلمة «sun»؟","o":["2","4","3","5"],"e":"كلمة «sun» فيها 3 حروف.","a":2},{"q":"أين صورة swing؟","o":["👩‍🏫","📋","🐜","🎠"],"e":"🎠 هي swing.","a":3},{"q":"أيّ حرف تكرّر في كلمة «teacher» 👩‍🏫؟","o":["e","ت","ن","ط"],"e":"في «teacher» تكرّر حرف ( e ).","a":0},{"q":"رتّب الحروف: l + o + o + c + s + h — ما الكلمة؟","o":["ant","school","star","night"],"e":"الكلمة هي «school».","a":1},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( t )؟","o":["blue","crayon","teacher","classroom"],"e":"«teacher» تبدأ بحرف ( t ).","a":2},{"q":"أيّ كلمة من درسنا تنتهي بحرف ( l )؟","o":["teacher","blue","square","school"],"e":"«school» تنتهي بحرف ( l ).","a":3},{"q":"أيّ كلمة من درسنا فيها حرف ( m )؟","o":["classroom","night","ant","playground"],"e":"«classroom» فيها حرف ( m ).","a":0},{"q":"ما الحرف الذي في وسط كلمة «classroom» 🚪؟","o":["ف","s","ح","س"],"e":"الحرف الأوسط في «classroom» هو ( s ).","a":1}]},{"name":"التحدي الكبير","questions":[{"q":"ما الحرف الذي في وسط كلمة «night» 🌙؟","o":["t","غ","g","r"],"e":"الحرف الأوسط في «night» هو ( g ).","a":2},{"q":"أيّ كلمة من درسنا فيها حرف ( t )؟","o":["crayon","apple","eraser","teacher"],"e":"«teacher» فيها حرف ( t ).","a":3},{"q":"أيّ كلمة من درسنا تبدأ بحرف ( c )؟","o":["classroom","star","pencil","blue"],"e":"«classroom» تبدأ بحرف ( c ).","a":0},{"q":"ما الحرف الأول في كلمة «board» 📋؟","o":["آ","b","ؤ","ن"],"e":"«board» تبدأ بحرف ( b ).","a":1},{"q":"أيّ كلمة من درسنا فيها حرف ( h )؟","o":["pencil","book","school","nest"],"e":"«school» فيها حرف ( h ).","a":2},{"q":"ما الحرف الأول في كلمة «night» 🌙؟","o":["د","و","m","n"],"e":"«night» تبدأ بحرف ( n ).","a":3},{"q":"كم حرفًا في كلمة «swing»؟","o":["5","4","6","7"],"e":"كلمة «swing» فيها 5 حروف.","a":0},{"q":"رتّب الحروف: h + i + g + t + n — ما الكلمة؟","o":["swing","night","book","pencil"],"e":"الكلمة هي «night».","a":1},{"q":"ما الحرف الأول في كلمة «apple» 🍎؟","o":["د","m","a","إ"],"e":"«apple» تبدأ بحرف ( a ).","a":2},{"q":"ما الحرف الأول في كلمة «pencil» ✏️؟","o":["u","م","y","p"],"e":"«pencil» تبدأ بحرف ( p ).","a":3}]}],"lang":"en"});
