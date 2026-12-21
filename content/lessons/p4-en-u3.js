/* p4-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "p4-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Let's meet the animals =====
  lesson(1, { title: "Let's meet the animals", intro: "Animals live everywhere: on farms, in the wild, in the sea and in our homes. Let's describe them! 🐘🐬🐄",
    sections: [{ icon: "🐾", h: "Animal groups", html: "<ul><li><b>Farm animals</b>: cow, sheep, goat, horse, hen.</li><li><b>Wild animals</b>: lion, elephant, giraffe, monkey, crocodile.</li><li><b>Sea animals</b>: dolphin, whale, shark, octopus.</li><li><b>Pets</b>: cat, dog, rabbit, parrot.</li></ul>" },
      { icon: "📝", h: "Describing animals", html: "<p>Elephants are <b>big</b> and <b>heavy</b>. Cheetahs are <b>fast</b>. Turtles are <b>slow</b>. Giraffes have <b>long necks</b>. Monkeys are <b>funny</b>.</p><p>Comparing: The plane is <b>faster than</b> the train. A cheetah is <b>faster than</b> a lion.</p>" }] }, [
    ["Which animal lives on a farm?", "a cow", "a lion|a shark|a giraffe", "{} lives on a farm."],
    ["Which animal lives in the sea?", "a dolphin", "a goat|a camel|a rabbit", "{} lives in the sea."],
    ["Which is a wild animal?", "a lion", "a hen|a sheep|a cat", "{} is a wild animal."],
    ["Which is a pet?", "a cat", "a crocodile|a whale|an elephant", "{} is a pet."],
    ["Elephants are:", "big and heavy", "small and light|fast and tiny|thin and short", "Elephants are {}."],
    ["The fastest land animal is the:", "cheetah", "turtle|snail|cow", "The fastest land animal is the {}."],
    ["Turtles are:", "slow", "fast|loud|tall", "Turtles are {}."],
    ["Giraffes have long:", "necks", "tails only|ears|wings", "Giraffes have long {}."],
    ["\"A cheetah is ____ than a lion.\"", "faster", "fast|fastest|more fast", "A cheetah is {} than a lion."],
    ["\"An elephant is ____ than a mouse.\"", "bigger", "big|biggest|more big", "An elephant is {} than a mouse."],
    ["\"A turtle is ____ than a rabbit.\"", "slower", "slow|slowest|more slow", "A turtle is {} than a rabbit."],
    ["\"The plane is ____ than the train.\"", "faster", "fast|fastest|more faster", "The plane is {} than the train."],
    ["Birds have:", "feathers and wings", "fur and fins|scales and gills|shells", "Birds have {}."],
    ["Fish breathe with:", "gills", "lungs|noses|wings", "Fish breathe with {}."],
    ["A baby cat is a:", "kitten", "puppy|calf|chick", "A baby cat is a {}."],
    ["A baby dog is a:", "puppy", "kitten|lamb|foal", "A baby dog is a {}."],
    ["Cows give us:", "milk", "eggs|wool|honey", "Cows give us {}."],
    ["Sheep give us:", "wool", "milk only|eggs|honey", "Sheep give us {}."],
    ["Hens give us:", "eggs", "wool|milk|honey", "Hens give us {}."],
    ["A crocodile lives:", "in rivers", "in trees|in the sky|in the desert only", "A crocodile lives {}."],
    ["Monkeys love to eat:", "bananas", "meat only|grass only|fish only", "Monkeys love to eat {}."],
    ["The opposite of \"fast\" is:", "slow", "quick|big|strong", "The opposite of fast is {}."]
  ], [["farm animal", "an animal people keep on a farm"], ["wild animal", "an animal that lives in nature"], ["pet", "an animal that lives with people at home"], ["gills", "body parts fish breathe with"], ["faster than", "comparing speed"]]);

  // ===== 2) Taking care of animals =====
  lesson(2, { title: "Taking care of animals", intro: "Animals need food, water, shelter and kindness. How can we take care of them? 🐶💧🏠",
    sections: [{ icon: "💛", h: "What animals need", html: "<ul><li>clean <b>food</b> and fresh <b>water</b></li><li>a safe <b>shelter</b> (home)</li><li><b>exercise</b> and play</li><li>a <b>vet</b> when they are sick</li><li><b>kindness</b> – never hurt animals</li></ul><p>Language: Do you like cats? – Yes, I do. / No, I don't.</p>" }] }, [
    ["Animals need clean food and fresh:", "water", "juice|cola|tea", "Animals need clean food and fresh {}."],
    ["A home for an animal is called a:", "shelter", "school|shop|bank", "A home for an animal is a {}."],
    ["When a pet is sick we take it to the:", "vet", "teacher|baker|pilot", "When a pet is sick we take it to the {}."],
    ["A vet is a doctor for:", "animals", "cars|computers|houses", "A vet is a doctor for {}."],
    ["We should never:", "hurt animals", "feed animals|play with pets|give water to animals", "We should never {}."],
    ["Dogs need to go for a:", "walk", "swim in the sea every hour|drive|flight", "Dogs need to go for a {}."],
    ["A fish lives in a:", "fish tank", "cage for birds|kennel|nest", "A fish lives in a {}."],
    ["A bird lives in a:", "cage or nest", "fish tank|kennel|pond only", "A bird lives in a {}."],
    ["A dog's house is a:", "kennel", "nest|tank|hive", "A dog's house is a {}."],
    ["Bees live in a:", "hive", "kennel|tank|cage", "Bees live in a {}."],
    ["\"Do you like cats?\" – \"Yes, I ____.\"", "do", "does|am|like", "Yes, I {}."],
    ["\"Does she have a dog?\" – \"No, she ____.\"", "doesn't", "don't|isn't|not", "No, she {}."],
    ["\"Kind\" means:", "nice and gentle", "rude|angry|lazy", "Kind means {}."],
    ["The opposite of \"kind\" is:", "unkind", "nice|gentle|friendly", "The opposite of kind is {}."],
    ["We should brush a cat's:", "fur", "feathers|scales|shell", "We should brush a cat's {}."],
    ["In hot weather, street animals need:", "water and shade", "hot food|blankets|more sun", "In hot weather street animals need {}."],
    ["Rabbits like to eat:", "carrots", "meat|chocolate|fish", "Rabbits like to eat {}."],
    ["It is wrong to keep wild animals:", "in small cages at home", "in nature|in reserves|safe", "It is wrong to keep wild animals {}."],
    ["A place that protects wild animals:", "a nature reserve", "a supermarket|a bus stop|a restaurant", "{} protects wild animals."],
    ["\"Feed\" means:", "give food", "give water only|wash|sleep", "Feed means to {}."],
    ["\"I ____ my cat every morning.\"", "feed", "feeds|fed tomorrow|feeding", "I {} my cat every morning."],
    ["Taking care of animals teaches us:", "responsibility and kindness", "laziness|rudeness|selfishness", "Taking care of animals teaches us {}."]
  ], [["shelter", "a safe home"], ["vet", "an animal doctor"], ["kennel", "a dog's house"], ["hive", "a bee's home"], ["feed", "to give food"]]);

  // ===== 3) Story time: The Old Lion and the Fox =====
  lesson(3, { title: "Story time: The Old Lion and the Fox", intro: "A clever fox and a tricky old lion – an old fable about thinking carefully. 🦁🦊",
    sections: [story("The story (retold fable)", [
      "An old lion was too weak to hunt. So he lay in his cave and pretended to be sick. \"Come and visit me,\" he called. \"I am very ill.\"",
      "Many animals came into the cave to visit him, and the lion caught them and ate them.",
      "One day a fox came. But she stood outside the cave. \"Come in, my friend,\" said the lion. \"Why do you stay outside?\"",
      "\"I would like to come in,\" said the fox, \"but I see many footprints going <b>into</b> your cave, and none coming <b>out</b>!\" And the fox ran away."]),
      { icon: "💡", h: "The moral", html: "<p>Look carefully and think before you act. Smart people learn from what happens to others.</p>" },
      { icon: "📝", h: "Words", html: "<p>weak – hunt – cave – pretend – ill – footprints – clever</p>" }] }, [
    ["Why couldn't the lion hunt?", "he was old and weak", "he was asleep|he was full|it was raining", "The lion couldn't hunt because {}."],
    ["Where did the lion lie?", "in his cave", "in a tree|in the river|on a farm", "The lion lay {}."],
    ["The lion pretended to be:", "sick", "happy|a fox|dead", "The lion pretended to be {}."],
    ["What happened to the animals that went into the cave?", "the lion ate them", "they got gifts|they slept|they played", "The animals that went in: {}."],
    ["Where did the fox stand?", "outside the cave", "inside the cave|on the lion|in the river", "The fox stood {}."],
    ["What did the fox see?", "footprints going in, none coming out", "a big cake|a sleeping lion only|a door", "The fox saw {}."],
    ["What did the fox do at the end?", "she ran away", "she went in|she slept|she cried", "At the end {}."],
    ["The fox was:", "clever", "silly|lazy|sick", "The fox was {}."],
    ["The lion was:", "tricky", "honest|kind|young", "The lion was {}."],
    ["The moral of the story:", "think carefully before you act", "always visit sick friends|lions are kind|never go outside", "The moral is: {}."],
    ["\"Pretend\" means:", "act as if something is true when it isn't", "tell the truth|run fast|eat a lot", "Pretend means to {}."],
    ["\"Footprints\" are:", "marks that feet leave", "hand drawings|letters|stones", "Footprints are {}."],
    ["\"Ill\" means:", "sick", "happy|strong|tall", "Ill means {}."],
    ["\"Cave\" means:", "a big hole in a rock or mountain", "a house of wood|a car|a tree", "A cave is {}."],
    ["The opposite of \"weak\" is:", "strong", "old|tired|thin", "The opposite of weak is {}."],
    ["The opposite of \"old\" is:", "young", "weak|big|sick", "The opposite of old is {}."],
    ["The opposite of \"into\" is:", "out of", "inside|in|onto", "The opposite of into is {}."],
    ["The past of \"run\" is:", "ran", "runned|runs|running", "The past of run is {}."],
    ["The past of \"see\" is:", "saw", "seed|sees|seen", "The past of see is {}."],
    ["A story with animals that teaches a lesson is a:", "fable", "recipe|news report|map", "A story with animals and a lesson is a {}."],
    ["Who is the clever character?", "the fox", "the lion|the rabbit|the cave", "The clever character is {}."],
    ["A good title for the story:", "The Clever Fox", "The Happy Lion|A Day at the Beach|The Lost Hat", "A good title is {}."]
  ], [["fable", "a short story with a lesson"], ["pretend", "to act as if something is true"], ["footprints", "marks left by feet"], ["clever", "smart"], ["moral", "the lesson of a story"]]);

  // ===== 4) A research report and a collage =====
  lesson(4, { title: "A research report and a collage", intro: "Choose an animal, find facts about it, and write a short report. Then make a collage! 🔍🐪",
    sections: [{ icon: "🔍", h: "A research report", html: "<p>A report gives <b>facts</b> (true information). Parts:</p><ol><li><b>Title</b>: The Camel</li><li><b>Where it lives</b>: in the desert.</li><li><b>What it looks like</b>: tall, with a hump and long legs.</li><li><b>What it eats</b>: plants and dry grass.</li><li><b>An interesting fact</b>: it can live without water for many days.</li></ol>" },
      { icon: "🎨", h: "A collage", html: "<p>A <b>collage</b> is a picture made by sticking pieces of paper, photos and drawings on a big sheet.</p>" }] }, [
    ["A research report gives:", "facts", "jokes only|made-up stories|songs", "A research report gives {}."],
    ["A \"fact\" is:", "true information", "an opinion|a lie|a wish", "A fact is {}."],
    ["Where does a camel live?", "in the desert", "in the sea|in the snow|in the jungle", "A camel lives {}."],
    ["A camel has a ____ on its back.", "hump", "shell|wing|fin", "A camel has a {} on its back."],
    ["Camels can live without ____ for many days.", "water", "air|legs|eyes", "Camels can live without {} for many days."],
    ["A report starts with a:", "title", "goodbye|question mark|signature", "A report starts with a {}."],
    ["Where can we find facts?", "in books and encyclopedias", "in dreams|in jokes|in cartoons only", "We can find facts {}."],
    ["\"Research\" means:", "looking for information", "sleeping|drawing only|singing", "Research means {}."],
    ["A collage is made by:", "sticking pieces of paper and pictures", "cooking food|writing a song|playing football", "A collage is made by {}."],
    ["To make a collage we need:", "glue, scissors and pictures", "a hammer and nails|water and soap|a ball", "To make a collage we need {}."],
    ["\"It is a big animal\" is a:", "fact sentence about size", "question|greeting|joke", "It is a {}."],
    ["Which sentence is an opinion?", "Camels are the best animals.", "Camels live in the desert.|Camels have humps.|Camels eat plants.", "\"{}\" is an opinion."],
    ["Which sentence is a fact?", "Penguins cannot fly.", "Penguins are cute.|I love penguins.|Penguins are the best.", "\"{}\" is a fact."],
    ["\"It eats plants\" – the animal is a:", "herbivore", "carnivore|robot|toy", "An animal that eats plants is a {}."],
    ["An animal that eats meat is a:", "carnivore", "herbivore|vegetable|plant", "An animal that eats meat is a {}."],
    ["Lions are:", "carnivores", "herbivores|plants|fish", "Lions are {}."],
    ["Cows are:", "herbivores", "carnivores|insects|birds", "Cows are {}."],
    ["\"Habitat\" means:", "the place where an animal lives", "the food an animal eats|the color of an animal|a baby animal", "Habitat means {}."],
    ["In a report we use:", "headings to organize information", "no order at all|only pictures|only questions", "In a report we use {}."],
    ["An \"interesting fact\" is:", "a surprising true piece of information", "a lie|a boring opinion|a riddle", "An interesting fact is {}."],
    ["We write the report in our:", "own words", "friend's words copied|secret code|emojis only", "We write the report in our {}."],
    ["After finishing a report we should:", "check spelling and punctuation", "throw it away|tear it|hide it", "After finishing we should {}."]
  ], [["report", "writing that gives facts"], ["fact", "true information"], ["collage", "a picture made of stuck pieces"], ["herbivore", "an animal that eats plants"], ["carnivore", "an animal that eats meat"]]);
})();
