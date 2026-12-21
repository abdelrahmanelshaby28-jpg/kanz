/* p4-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "p4-en-1", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) What are the five senses? =====
  lesson(1, { title: "What are the five senses?", intro: "We learn about the world with our five senses: sight, hearing, smell, taste and touch! 👀👂👃👅✋",
    sections: [{ icon: "🧠", h: "The five senses", html: "<ul><li>👀 <b>sight</b> – we <b>see</b> with our <b>eyes</b>.</li><li>👂 <b>hearing</b> – we <b>hear</b> with our <b>ears</b>.</li><li>👃 <b>smell</b> – we <b>smell</b> with our <b>nose</b>.</li><li>👅 <b>taste</b> – we <b>taste</b> with our <b>tongue</b>.</li><li>✋ <b>touch</b> – we <b>feel</b> with our <b>skin</b> and fingers.</li></ul>" },
      { icon: "📝", h: "Useful words", html: "<p>sweet 🍯 – salty 🧂 – sour 🍋 – bitter ☕ – soft 🧸 – rough 🪨 – hot 🔥 – cold 🧊 – loud 📢 – quiet 🤫</p>" }] }, [
    ["We see with our:", "eyes", "ears|nose|tongue", "We see with our {}."],
    ["We hear with our:", "ears", "eyes|hands|tongue", "We hear with our {}."],
    ["We smell with our:", "nose", "ears|eyes|feet", "We smell with our {}."],
    ["We taste with our:", "tongue", "nose|ears|eyes", "We taste with our {}."],
    ["We feel things with our:", "skin", "hair|teeth|ears", "We feel things with our {}."],
    ["How many senses do we have?", "five", "three|four|six", "We have {} senses."],
    ["Honey tastes:", "sweet", "salty|sour|bitter", "Honey tastes {}."],
    ["A lemon tastes:", "sour", "sweet|salty|spicy", "A lemon tastes {}."],
    ["Chips usually taste:", "salty", "sour|sweet|bitter", "Chips usually taste {}."],
    ["A teddy bear feels:", "soft", "rough|sharp|hot", "A teddy bear feels {}."],
    ["A rock feels:", "rough and hard", "soft and fluffy|wet and sweet|loud", "A rock feels {}."],
    ["Ice feels:", "cold", "hot|soft|loud", "Ice feels {}."],
    ["We use this sense to enjoy a flower's scent:", "smell", "hearing|taste|sight", "We use {} to enjoy a flower's scent."],
    ["We use this sense to enjoy music:", "hearing", "taste|smell|touch", "We use {} to enjoy music."],
    ["We use this sense to read a book:", "sight", "smell|taste|hearing", "We use {} to read a book."],
    ["A drum sounds:", "loud", "quiet|sweet|soft", "A drum sounds {}."],
    ["A whisper is:", "quiet", "loud|bitter|rough", "A whisper is {}."],
    ["Fire feels:", "hot", "cold|soft|sour", "Fire feels {}."],
    ["The plural of \"nose\" is:", "noses", "nosies|nose|nosis", "The plural of nose is {}."],
    ["\"I ____ with my ears.\"", "hear", "see|smell|taste", "I {} with my ears."],
    ["\"She ____ the cake with her tongue.\"", "tastes", "hears|sees|smells music", "She {} the cake with her tongue."],
    ["Our senses help us to:", "learn about the world", "sleep all day|stop thinking|forget things", "Our senses help us to {}."]
  ], [["sight", "the sense of seeing"], ["hearing", "the sense of listening"], ["smell", "the sense of the nose"], ["taste", "the sense of the tongue"], ["touch", "the sense of feeling"]]);

  // ===== 2) Healthy habits =====
  lesson(2, { title: "Healthy habits", intro: "Healthy habits keep our bodies and our senses strong. Let's learn some! 🥦💧🪥",
    sections: [{ icon: "✅", h: "Good habits", html: "<ul><li>Wash your hands before you eat. 🧼</li><li>Brush your teeth twice a day. 🪥</li><li>Eat fruit and vegetables. 🥕🍎</li><li>Drink a lot of water. 💧</li><li>Sleep early (about 9–10 hours). 😴</li><li>Exercise and play outside. ⚽</li><li>Don't read in the dark or sit too close to the TV. 📺</li></ul>" },
      { icon: "🗣️", h: "Language: should / shouldn't", html: "<p>You <b>should</b> eat vegetables. You <b>shouldn't</b> eat too many sweets.</p>" }] }, [
    ["We should wash our hands:", "before we eat", "only once a week|never|after we sleep only", "We should wash our hands {}."],
    ["We should brush our teeth:", "twice a day", "once a month|never|once a year", "We should brush our teeth {}."],
    ["A healthy snack is:", "an apple", "a big bag of sweets|cola|chips every hour", "A healthy snack is {}."],
    ["We should drink a lot of:", "water", "cola|coffee|energy drinks", "We should drink a lot of {}."],
    ["Children should sleep about:", "9–10 hours", "2 hours|20 hours|4 hours", "Children should sleep about {}."],
    ["\"You ____ eat too many sweets.\"", "shouldn't", "should|must always|can every day", "You {} eat too many sweets."],
    ["\"You ____ exercise every day.\"", "should", "shouldn't|never|don't", "You {} exercise every day."],
    ["To protect our eyes we shouldn't:", "read in the dark", "eat carrots|sleep well|wear sunglasses", "To protect our eyes we shouldn't {}."],
    ["To protect our ears we shouldn't:", "listen to very loud music", "wash our ears gently|sleep|read books", "To protect our ears we shouldn't {}."],
    ["Carrots are good for our:", "eyes", "hair only|shoes|clothes", "Carrots are good for our {}."],
    ["Vegetables give us:", "vitamins", "germs|dirt|noise", "Vegetables give us {}."],
    ["We use soap to kill:", "germs", "vitamins|water|food", "We use soap to kill {}."],
    ["Playing football is a kind of:", "exercise", "sleep|food|medicine", "Playing football is a kind of {}."],
    ["An unhealthy habit is:", "staying up very late", "eating fruit|drinking water|washing hands", "An unhealthy habit is {}."],
    ["Too many sweets are bad for our:", "teeth", "shoes|books|eyes only", "Too many sweets are bad for our {}."],
    ["We should eat breakfast:", "every morning", "never|only on Fridays|at midnight", "We should eat breakfast {}."],
    ["\"Healthy\" means:", "good for your body", "bad for your body|very sweet|very fast", "Healthy means {}."],
    ["The opposite of \"healthy\" is:", "unhealthy", "happy|strong|clean", "The opposite of healthy is {}."],
    ["We should sit ____ the TV.", "far from", "very close to|on top of|inside", "We should sit {} the TV."],
    ["Before we sleep we should:", "brush our teeth", "drink cola|eat sweets|play loud games", "Before we sleep we should {}."],
    ["A good drink for strong bones is:", "milk", "cola|tea with lots of sugar|energy drink", "A good drink for strong bones is {}."],
    ["Healthy habits make us:", "strong and active", "weak and tired|sick|sleepy all day", "Healthy habits make us {}."]
  ], [["habit", "something you do often"], ["healthy", "good for your body"], ["germs", "tiny living things that can make us sick"], ["exercise", "moving your body to stay fit"], ["vitamins", "good things in food that keep us healthy"]]);

  // ===== 3) Story time: Goha's Great Meal =====
  lesson(3, { title: "Story time: Goha's Great Meal", intro: "A funny folk tale about Goha and his coat. What does it teach us? 🧥😄",
    sections: [story("The story (retold folk tale)", [
      "One day Goha was invited to a big dinner. He went in his old, dusty work clothes. Nobody smiled at him, and nobody gave him a seat. He went home feeling sad.",
      "Then Goha put on his best new coat and went back to the dinner. Now everyone welcomed him! They gave him the best seat and put delicious food in front of him.",
      "Goha took a piece of meat and put it in his coat pocket. He poured soup on his sleeve and said, \"Eat, my coat! Eat!\"",
      "The people were surprised. \"Why are you feeding your coat?\" they asked. Goha said, \"When I came in old clothes, you didn't see me. You welcomed my coat, not me. So my coat should eat!\""]),
      { icon: "💡", h: "The lesson", html: "<p>We should respect people for who they are, not for their clothes or money.</p>" },
      { icon: "📝", h: "Words", html: "<p>invited – dusty – welcomed – delicious – sleeve – surprised – respect</p>" }] }, [
    ["Where was Goha invited?", "to a big dinner", "to a football match|to school|to the zoo", "Goha was invited {}."],
    ["What did Goha wear first?", "old, dusty work clothes", "a new coat|a crown|a uniform", "First Goha wore {}."],
    ["How did people treat Goha in old clothes?", "nobody welcomed him", "they gave him the best seat|they sang for him|they hugged him", "In old clothes, {}."],
    ["How did Goha feel when he went home?", "sad", "happy|excited|sleepy", "Goha felt {}."],
    ["What did Goha wear the second time?", "his best new coat", "his old clothes|pajamas|a costume", "The second time he wore {}."],
    ["How did people treat him in the new coat?", "they welcomed him", "they ignored him|they laughed at him|they sent him away", "In the new coat, {}."],
    ["Where did Goha put the meat?", "in his coat pocket", "in his mouth|on the floor|in a bag", "Goha put the meat {}."],
    ["What did Goha say to his coat?", "Eat, my coat! Eat!", "Go home, coat!|Sleep, coat!|Run, coat!", "Goha said, \"{}\""],
    ["The people were:", "surprised", "angry with the coat|asleep|singing", "The people were {}."],
    ["Why did Goha feed his coat?", "because they welcomed the coat, not him", "because the coat was hungry|because he was full|because it was cold", "Goha fed his coat {}."],
    ["The lesson of the story:", "respect people, not their clothes", "always wear old clothes|eat a lot|never go to dinners", "The lesson is: {}."],
    ["\"Delicious\" means:", "very tasty", "very old|very dirty|very loud", "Delicious means {}."],
    ["\"Dusty\" means:", "covered with dust", "very clean|very new|wet", "Dusty means {}."],
    ["\"Surprised\" means:", "feeling something unexpected", "very tired|very hungry|very bored", "Surprised means {}."],
    ["The opposite of \"old\" is:", "new", "dusty|big|sad", "The opposite of old is {}."],
    ["The opposite of \"sad\" is:", "happy", "angry|tired|hungry", "The opposite of sad is {}."],
    ["The past of \"go\" is:", "went", "goed|gone|going", "The past of go is {}."],
    ["The past of \"put\" is:", "put", "putted|puts|puting", "The past of put is {}."],
    ["Goha poured soup on his:", "sleeve", "shoe|head|book", "Goha poured soup on his {}."],
    ["Goha is a character from:", "folk tales", "science books|maps|news", "Goha is a character from {}."],
    ["Who is the main character?", "Goha", "the cook|the king|the coat maker", "The main character is {}."],
    ["A good title for the story is:", "The Coat That Ate", "The Big Match|A Day at School|The Lost Cat", "A good title is {}."]
  ], [["invited", "asked to come to an event"], ["welcomed", "greeted someone happily"], ["sleeve", "the arm part of a coat or shirt"], ["respect", "treating someone as important"], ["folk tale", "an old story people tell"]]);

  // ===== 4) Sequence words: think and create =====
  lesson(4, { title: "Sequence words: think and create", intro: "First, next, then, finally! Sequence words help us tell things in order. 🔢✍️",
    sections: [{ icon: "🔢", h: "Sequence words", html: "<p><b>First</b> → <b>Next</b> → <b>Then</b> → <b>After that</b> → <b>Finally</b></p><p>Example: <b>First</b>, wash your hands. <b>Next</b>, cut the fruit. <b>Then</b>, put it in a bowl. <b>Finally</b>, eat your fruit salad!</p>" },
      { icon: "🎨", h: "Think and create", html: "<p>Make a poster: \"How to brush your teeth\" with four pictures and sequence words.</p>" }] }, [
    ["Which word comes first in a sequence?", "First", "Finally|Then|After that", "We start with \"{}\"."],
    ["Which word ends a sequence?", "Finally", "First|Next|Then", "We end with \"{}\"."],
    ["\"First, wash your hands. ____, cut the fruit.\"", "Next", "Finally|Before|Last night", "First, wash your hands. {}, cut the fruit."],
    ["Sequence words show:", "the order of steps", "colors|sizes|feelings only", "Sequence words show {}."],
    ["To make a sandwich, first you:", "take two pieces of bread", "eat the sandwich|wash the plate|close the box", "First you {}."],
    ["After you eat, finally you:", "wash the plate", "buy the bread|cut the cheese|open the fridge", "Finally you {}."],
    ["To brush your teeth, first:", "put toothpaste on the brush", "rinse your mouth|put the brush away|smile", "First, {}."],
    ["To plant a seed, first:", "dig a small hole", "water the flower|pick the fruit|eat the plant", "First, {}."],
    ["To plant a seed, finally:", "water it", "dig a hole|buy the seed|open the bag", "Finally, {}."],
    ["\"Then\" means:", "after that", "before that|never|always", "\"Then\" means {}."],
    ["\"____, I woke up. Then I had breakfast.\"", "First", "Finally|Last|After that", "{}, I woke up."],
    ["\"I had breakfast. ____, I went to school.\"", "After that", "First|Before|At first", "I had breakfast. {}, I went to school."],
    ["A poster should have:", "pictures and short sentences", "only long stories|no words or pictures|only numbers", "A poster should have {}."],
    ["\"Create\" means:", "make something new", "break something|forget something|sell something", "Create means {}."],
    ["The correct order is:", "First, Next, Then, Finally", "Finally, First, Then, Next|Then, Finally, First, Next|Next, First, Finally, Then", "The correct order is {}."],
    ["We use a comma after sequence words, like:", "First, ...", "First. ...|First? ...|First! ...", "We write \"{}\"."],
    ["To make tea, after boiling the water you:", "pour it into the cup", "buy the tea|wash the kettle first|drink it cold", "After boiling the water you {}."],
    ["Sequence words help the reader to:", "follow the steps easily", "get confused|stop reading|skip steps", "Sequence words help the reader {}."],
    ["\"Finally\" is the ____ step.", "last", "first|second|middle", "\"Finally\" is the {} step."],
    ["To wash your hands, first:", "turn on the water", "dry your hands|turn off the water|put the towel away", "First, {}."],
    ["To wash your hands, then:", "rub them with soap", "eat lunch|open the door|close the book", "Then, {}."],
    ["A text with steps in order is called:", "instructions", "a poem|a riddle|a joke", "A text with steps in order is called {}."]
  ], [["first", "the step at the beginning"], ["next", "the step that comes after"], ["finally", "the last step"], ["sequence", "the order of things"], ["poster", "a big paper with pictures and words"]]);
})();
