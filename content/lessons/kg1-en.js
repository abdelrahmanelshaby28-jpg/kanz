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
      tr.push(T(`${t}: ${d}`, true, `True. ${t} means ${d}.`));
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
      { icon: "🛝", h: "At the playground", html: "<p>slide 🛝 – swing – seesaw – sandbox. We go <b>up</b> ⬆️ the ladder and slide <b>down</b> ⬇️!</p><p>I can run. I can jump. I can climb.</p>" }] }, [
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
