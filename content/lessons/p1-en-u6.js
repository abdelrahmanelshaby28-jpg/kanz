/* p1-en-u6 (built by tools/monoasm.ps1) */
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
  const PRE = "p1-en-6", EN = true;
  // ===== 1) Welcome to the jungle =====
  lesson(1, { title: "Welcome to the jungle", intro: "Roar! Let's meet the wild animals of the jungle! 🦁🐒🐘",
    sections: [{ icon: "🌴", h: "Jungle animals", html: "<p>🦁 lion · 🐯 tiger · 🐘 elephant · 🦒 giraffe · 🐒 monkey · 🐍 snake · 🦓 zebra · 🐊 crocodile · 🦜 parrot · 🦛 hippo</p><p><b>The lion is big.</b> · <b>The giraffe is tall.</b> · <b>The monkey can climb.</b></p>" }] }, [
    ["The king of the jungle:", "lion 🦁", "mouse 🐭|rabbit 🐰|duck 🦆", "The king of the jungle is the {}."],
    ["The tallest animal:", "giraffe 🦒", "snake 🐍|monkey 🐒|zebra 🦓", "The tallest animal is the {}."],
    ["A big grey animal with a long trunk:", "elephant 🐘", "tiger 🐯|lion 🦁|parrot 🦜", "The animal with a trunk is the {}."],
    ["An orange animal with black stripes:", "tiger 🐯", "zebra 🦓|lion 🦁|hippo 🦛", "The orange animal with stripes is the {}."],
    ["A black and white animal with stripes, like a horse:", "zebra 🦓", "tiger 🐯|panda 🐼|cow 🐄", "The striped horse-like animal is the {}."],
    ["It has no legs and moves on the ground:", "snake 🐍", "monkey 🐒|lion 🦁|giraffe 🦒", "The {} has no legs."],
    ["It climbs trees and loves bananas:", "monkey 🐒", "elephant 🐘|crocodile 🐊|zebra 🦓", "The {} climbs trees."],
    ["A colourful bird that can talk:", "parrot 🦜", "owl 🦉|duck 🦆|hen 🐔", "The colourful talking bird is the {}."],
    ["A green animal with big teeth that lives in the river:", "crocodile 🐊", "monkey 🐒|parrot 🦜|giraffe 🦒", "The {} lives in the river."],
    ["The lion says:", "roar", "moo|tweet|quack", "The lion says {}."],
    ["The snake says:", "hiss", "roar|moo|woof", "The snake says {}."],
    ["The elephant is:", "big", "small|tiny|short", "The elephant is {}."],
    ["The mouse is:", "small", "big|huge|tall", "The mouse is {}."],
    ["The giraffe has a long:", "neck", "tail only|trunk|beak", "The giraffe has a long {}."],
    ["The elephant has a long:", "trunk", "neck|beak|wing", "The elephant has a long {}."],
    ["\"The monkey can ___.\" 🌳", "climb", "swim only|fly|read", "The monkey can {}."],
    ["\"The parrot can ___.\" 🦜", "fly", "swim|climb only|run fast", "The parrot can {}."],
    ["A jungle has many:", "trees 🌳", "cars 🚗|houses 🏠|shops 🏪", "A jungle has many {}."],
    ["Jungle animals are:", "wild", "pets|toys|robots", "Jungle animals are {}."],
    ["We see wild animals safely at the:", "zoo", "school|kitchen|bathroom", "We see wild animals at the {}."],
    ["\"I can see a ___.\" 🦛", "hippo", "lion|tiger|snake", "I can see a {}."],
    ["\"How many lions?\" 🦁🦁 — \"___ lions.\"", "Two", "Three|One|Four", "{} lions."]
  ], [
    ["jungle", "a place with many trees and wild animals"],
    ["wild", "not living with people"],
    ["trunk", "an elephant's long nose"],
    ["stripes", "long lines of colour"],
    ["zoo", "a place where we can see wild animals"]
  ]);

  // ===== 3) My pets =====
  lesson(3, { title: "My pets", intro: "A pet is an animal that lives with us at home. Where is the cat? It's on the sofa! 🐱🛋️",
    sections: [{ icon: "🐾", h: "Pets", html: "<p>🐱 cat · 🐶 dog · 🐠 fish · 🐦 bird · 🐰 rabbit · 🐹 hamster · 🐢 turtle</p>" },
      { icon: "📍", h: "Where is it?", html: "<p><b>in</b> 📦 · <b>on</b> 🛋️ · <b>under</b> 🪑</p><p>The cat is <b>on</b> the couch. The dog is <b>under</b> the chair. The bird is <b>in</b> the cage.</p>" }] }, [
    ["An animal that lives with us at home:", "pet", "wild animal|farm|zoo", "An animal that lives with us is a {}."],
    ["A pet that says woof:", "dog 🐶", "cat 🐱|fish 🐠|bird 🐦", "A pet that says woof is a {}."],
    ["A pet that says meow:", "cat 🐱", "dog 🐶|rabbit 🐰|turtle 🐢", "A pet that says meow is a {}."],
    ["A pet that lives in water:", "fish 🐠", "dog 🐶|cat 🐱|hamster 🐹", "A pet that lives in water is a {}."],
    ["A pet that lives in a cage and sings:", "bird 🐦", "fish 🐠|turtle 🐢|dog 🐶", "A pet that sings in a cage is a {}."],
    ["A slow pet with a hard shell:", "turtle 🐢", "rabbit 🐰|cat 🐱|bird 🐦", "A slow pet with a shell is a {}."],
    ["A pet with long ears that hops:", "rabbit 🐰", "fish 🐠|turtle 🐢|bird 🐦", "A pet that hops is a {}."],
    ["The bird is ___ the cage. 🐦", "in", "under|on top of|behind", "The bird is {} the cage."],
    ["The cat is ___ the couch. 🐱🛋️", "on", "in|under|inside", "The cat is {} the couch."],
    ["The dog is ___ the chair. 🐶🪑 (below it)", "under", "on|in|above", "The dog is {} the chair."],
    ["The fish is ___ the water. 🐠", "in", "on|under|next to", "The fish is {} the water."],
    ["The opposite of \"on\" is:", "under", "in|at|up", "The opposite of on is {}."],
    ["\"Where is the cat?\" — \"It's ___ the box.\" 📦 (inside)", "in", "on|under|over", "It's {} the box."],
    ["A dog lives in a:", "kennel", "cage|tank|nest", "A dog lives in a {}."],
    ["A fish lives in a:", "fish tank", "kennel|cage|nest", "A fish lives in a {}."],
    ["We give our pets food and:", "water", "candy|soda|toys only", "We give pets food and {}."],
    ["A dog likes to eat:", "a bone 🦴", "a carrot only|a flower|ice", "A dog likes to eat {}."],
    ["A cat likes to drink:", "milk 🥛", "coffee|juice|soda", "A cat likes to drink {}."],
    ["We must be ___ to our pets.", "kind", "rough|noisy|mean", "We must be {} to our pets."],
    ["A baby dog is a:", "puppy", "kitten|chick|calf", "A baby dog is a {}."],
    ["A baby cat is a:", "kitten", "puppy|lamb|foal", "A baby cat is a {}."],
    ["\"I have a pet. It is a ___.\" 🐹", "hamster", "lion|tiger|whale", "I have a pet. It is a {}."]
  ], [
    ["pet", "an animal that lives with us"],
    ["in", "inside something"],
    ["on", "on top of something"],
    ["under", "below something"],
    ["cage", "a home for a pet bird"]
  ]);
})();
