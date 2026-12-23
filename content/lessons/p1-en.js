/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p1-en-1-1":"8","p1-en-1-2":"12","p1-en-1-3":"17","p1-en-1-4":"21","p1-en-2-1":"26","p1-en-2-2":"30","p1-en-2-3":"34","p1-en-2-4":"38","p1-en-3-1":"43","p1-en-3-2":"47","p1-en-3-3":"52","p1-en-3-4":"56","p1-en-3-5":"61","p1-en-4-1":"66","p1-en-4-2":"70","p1-en-4-3":"75","p1-en-4-4":"79","p1-en-5-1":"85","p1-en-5-2":"89","p1-en-5-3":"94","p1-en-5-4":"98","p1-en-6-1":"104","p1-en-6-2":"108","p1-en-6-3":"113","p1-en-6-4":"117","p1-en-6-5":"122"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { s[i].html += '<p class="pg">📄 Page ' + PG[o.id] + '</p>'; break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* Primary 1 – English (Term 1)
   Built from the Ministry of Education book: English, Primary 1, First Term 2026/2027.
   Every lesson is a printed lesson in the book, in the book's order, with the book's own words.
   100 questions per lesson: 10 levels of 10, four distinct options, an explanation on each. */
(() => {
  let seed = 3571;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const opt = (right, pool) => { const out = [right]; shuf(pool).forEach(x => { if (out.length < 4 && x != null && x !== "" && !out.includes(x)) out.push(x); }); return out; };
  const C = (q, o, e) => ({ q, o, e });
  const T = (q, t, e) => ({ q, t, e });
  const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  /* the words the book prints for each letter it teaches */
  const LW = {
    T: [["tomato", "🍅"], ["tiger", "🐯"], ["table", "🪑"], ["tree", "🌳"]],
    I: [["in", "📥"], ["ill", "🤒"], ["ink", "🖋️"], ["insect", "🐞"]],
    S: [["sun", "☀️"], ["star", "⭐"], ["snake", "🐍"], ["spoon", "🥄"], ["spider", "🕷️"]],
    A: [["apple", "🍎"], ["arrow", "🏹"], ["axe", "🪓"], ["ant", "🐜"]],
    N: [["nose", "👃"], ["nail", "🔨"], ["net", "🥅"], ["neck", "🧣"], ["nurse", "👩‍⚕️"]],
    P: [["pencil", "✏️"], ["potato", "🥔"], ["parrot", "🦜"], ["panda", "🐼"], ["pizza", "🍕"]],
    H: [["hair", "💇"], ["hat", "👒"], ["hands", "✋"], ["house", "🏠"], ["horse", "🐎"]],
    D: [["dog", "🐶"], ["duck", "🦆"], ["drum", "🥁"], ["doll", "🪆"], ["door", "🚪"]],
    R: [["rabbit", "🐰"], ["robot", "🤖"], ["rocket", "🚀"]],
    E: [["eggplant", "🍆"], ["egg", "🥚"], ["elephant", "🐘"], ["elbow", "💪"], ["enter", "🚪"]],
    C: [["cake", "🎂"], ["carrot", "🥕"], ["cup", "🥤"], ["car", "🚗"]],
    K: [["kangaroo", "🦘"], ["kitchen", "🍳"], ["kite", "🪁"]],
    M: [["moon", "🌙"], ["monkey", "🐒"], ["milk", "🥛"], ["mango", "🥭"], ["mouse", "🐭"]],
    G: [["guitar", "🎸"], ["grapes", "🍇"], ["goat", "🐐"], ["girl", "👧"], ["gloves", "🧤"]],
    O: [["octopus", "🐙"], ["on", "⬆️"], ["ostrich", "🦩"], ["olive", "🫒"]],
    F: [["fox", "🦊"], ["fish", "🐟"], ["fork", "🍴"], ["frog", "🐸"]],
    B: [["bird", "🐦"], ["boy", "👦"], ["ball", "⚽"], ["banana", "🍌"], ["bike", "🚲"]],
    L: [["lamp", "💡"], ["lemon", "🍋"], ["lion", "🦁"], ["leaf", "🍃"], ["lunch", "🍱"]],
    U: [["up", "⤴️"], ["unlock", "🔓"], ["umbrella", "☂️"], ["under", "⬇️"]],
    J: [["jam", "🍓"], ["jacket", "🧥"], ["jar", "🫙"], ["jellyfish", "🪼"], ["jeans", "👖"]]
  };
  const ALLWORDS = [], ALLEMOJI = [], EMOJI_OF = {};
  const wordsOf = L => (LW[L] || []).map(x => x[0]);
  const otherWords = (mine, n) => shuf(ALLWORDS.filter(w => !mine.includes(w))).slice(0, n || 3);
  const otherEmoji = (mine, n) => shuf(ALLEMOJI.filter(e => !mine.includes(e))).slice(0, n || 3);
  const startsWith = (w, L) => w[0].toUpperCase() === L;
  const LETTERS = L => AB.filter(x => x !== L);

  /* ---------- question families ---------- */
  function poolWords(cfg) {
    const P = [];
    const mine = cfg.words.map(w => w[0]);
    const mineE = cfg.words.map(w => w[1]);
    cfg.words.forEach(([w, e], i) => {
      const letters = w.split("");
      const first = letters[0].toUpperCase(), last = letters[letters.length - 1].toUpperCase(), n = letters.length;
      const mid = Math.max(1, Math.floor(n / 2));
      const blank = letters.map((c, k) => k === mid ? "_" : c).join("");
      P.push(C(`What is this? <span style="font-size:1.7em">${e}</span>`, opt(w, [...mine, ...otherWords(mine)].filter(x => x !== w && EMOJI_OF[x] !== e)), `The picture shows "${w}".`));
      P.push(C(`Which picture shows "${w}"?`, opt(e, [...mineE, ...otherEmoji(mineE)]), `${e} is ${w}.`));
      P.push(C(`What is the first letter of "${w}"?`, opt(first, LETTERS(first)), `"${w}" starts with ${first}.`));
      P.push(C(`What is the last letter of "${w}"?`, opt(last, LETTERS(last)), `"${w}" ends with ${last}.`));
      P.push(C(`How many letters are in "${w}"?`, opt(String(n), [String(n - 1), String(n + 1), String(n + 2)]), `"${w}" has ${n} letters.`));
      if (n >= 3) P.push(C(`Complete the word: ${blank} ${e}`, opt(letters[mid], LETTERS(letters[mid].toUpperCase()).map(x => x.toLowerCase())), `The word is "${w}".`));
      P.push(T(`"${w}" starts with ${first}. ${e}`, true, `"${w}" starts with ${first}.`));
      const noSame = ALLWORDS.filter(x => x !== w && x[0].toUpperCase() !== first);
      if (noSame.length >= 3) P.push(C(`Which word starts with ${first}? (${i + 1})`, opt(w, noSame), `"${w}" starts with ${first}.`));
      const endsSame = ALLWORDS.filter(x => x !== w && x[x.length - 1].toUpperCase() !== last);
      if (endsSame.length >= 3) P.push(C(`Which word ends with ${last}?`, opt(w, endsSame), `"${w}" ends with ${last}.`));
      P.push(C(`Which letter is missing at the beginning? ${e} ${"_" + letters.slice(1).join("")}`, opt(first, LETTERS(first)), `The word is "${w}"; it starts with ${first}.`));
      P.push(T(`"${w}" has ${n + 1} letters. ${e}`, false, `"${w}" has ${n} letters.`));
      if (n >= 3) P.push(C(`Which word do these letters make? ${shuf(letters).join(" ")}`, opt(w, otherWords(mine)), `The letters make "${w}".`));
      const diffLen = ALLWORDS.filter(x => x !== w && x.length !== n);
      if (diffLen.length >= 3) P.push(C(`Which word has ${n} letters?`, opt(w, diffLen), `"${w}" has ${n} letters.`));
    });
    return P;
  }

  function poolLetters(cfg) {
    const P = [];
    (cfg.letters || []).forEach(L => {
      const lo = L.toLowerCase();
      const ws = LW[L] || [];
      P.push(C(`Which is the capital letter ${L}?`, opt(L, LETTERS(L)), `The capital letter is ${L}.`));
      P.push(C(`Which is the small letter of ${L}?`, opt(lo, LETTERS(L).map(x => x.toLowerCase())), `The small letter of ${L} is ${lo}.`));
      P.push(T(`${L} and ${lo} are the same letter.`, true, `${L} ${lo}`));
      P.push(T(`${L} and ${lo} are different letters.`, false, `${L} and ${lo} are the same letter.`));
      const nxt = AB[(AB.indexOf(L) + 1) % 26], prv = AB[(AB.indexOf(L) + 25) % 26];
      P.push(C(`Which letter comes after ${L}?`, opt(nxt, LETTERS(L).filter(x => x !== nxt)), `${L} then ${nxt}.`));
      P.push(C(`Which letter comes before ${L}?`, opt(prv, LETTERS(L).filter(x => x !== prv)), `${prv} then ${L}.`));
      ws.forEach(([w, e]) => {
        P.push(C(`Which word starts with ${L}? ${e}`, opt(w, ALLWORDS.filter(x => x !== w && x[0].toUpperCase() !== L)), `"${w}" starts with ${L}.`));
        P.push(C(`Which picture starts with ${L}? (${ws.findIndex(x => x[0] === w) + 1})`, opt(e, ALLEMOJI.filter(x => x !== e)), `${e} is ${w}; it starts with ${L}.`));
      });
      const notStart = ALLWORDS.filter(x => x[0].toUpperCase() !== L && !ws.some(y => y[0] === x));
      if (notStart.length >= 3) P.push(C(`Which word does NOT start with ${L}?`, opt(shuf(notStart)[0], ws.map(x => x[0])), `Only the words ${ws.map(x => x[0]).join(", ")} start with ${L}.`));
    });
    return P;
  }

  function poolSentences(cfg) {
    const ans = (cfg.sentences || []).map(s => s[1]);
    return (cfg.sentences || []).map(([q, a, e]) => C(`Complete: ${q}`, opt(a, ans.filter(x => x !== a)), e));
  }
  function poolFacts(cfg) { return (cfg.facts || []).map(([s, t, e]) => T(s, t, e)); }
  function poolTerms(cfg) {
    const defs = (cfg.terms || []).map(t => t.d);
    return (cfg.terms || []).map(t => C(`What does "${t.t}" mean?`, opt(t.d, defs.filter(x => x !== t.d)), `"${t.t}" means: ${t.d}.`));
  }
  function poolExtra(cfg) {
    return (cfg.extra || []).map(x => {
      if (!Array.isArray(x)) return x;
      if (x.length === 3 && typeof x[1] === "boolean") return T(x[0], x[1], x[2]);
      if (x.length === 4 && Array.isArray(x[2])) return C(x[0], [x[1], ...x[2]], x[3]);
      return C(x[0], x[1], x[2]);
    });
  }
  function poolFromLesson(cfg) {
    const mine = cfg.words.map(w => w[0]);
    const P = [];
    mine.forEach((w, i) => { const out = otherWords(mine, 1)[0]; if (out) P.push(C(`Which word is from this lesson? (${i + 1})`, opt(w, [out, ...otherWords([...mine, out], 2)]), `"${w}" is from this lesson.`)); });
    mine.forEach((w, i) => { const out = otherWords(mine, 1)[0]; if (out) P.push(C(`Which word is NOT from this lesson? (${i + 1})`, opt(out, mine), `"${out}" is not from this lesson.`)); });
    const byLen = mine.slice().sort((a, b) => b.length - a.length);
    const longest = byLen[0], shortest = byLen[byLen.length - 1];
    const notLong = mine.filter(x => x.length !== longest.length), notShort = mine.filter(x => x.length !== shortest.length);
    if (notLong.length >= 3) P.push(C("Which word from this lesson has the most letters?", opt(longest, notLong), `"${longest}" has ${longest.length} letters.`));
    if (notShort.length >= 3) P.push(C("Which word from this lesson has the fewest letters?", opt(shortest, notShort), `"${shortest}" has ${shortest.length} letters.`));
    return P;
  }

  /* ---------- build ---------- */
  function cleanList(list, seen) {
    return (list || []).filter(q => {
      if (!q || !q.q || !q.e) return false;
      if (q.o) { if (q.o.length !== 4 || new Set(q.o).size !== 4 || q.o.some(x => x == null || String(x).trim() === "")) return false; }
      const k = q.q.replace(/\s+/g, " ").trim();
      if (seen.has(k)) return false;
      seen.add(k); return true;
    });
  }
  function build2(named, filler) {
    const used = new Set();
    return named.map(([name, pool]) => {
      const qs = [];
      const take = p => { for (const q of (p || [])) { if (qs.length >= 10) break; if (!used.has(q)) { used.add(q); qs.push(q); } } };
      take(pool);
      if (qs.length < 10) take(filler);
      return { name, questions: qs };
    });
  }
  const LV = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "From the book", "Mixed practice", "Big challenge"];
  const REG = [], SHORT = [];
  function mk(cfg) {
    const seen = new Set();
    const W = cleanList(poolWords(cfg), seen);
    const LT = cleanList(poolLetters(cfg), seen);
    const SE = cleanList(poolSentences(cfg), seen);
    const FA = cleanList(poolFacts(cfg), seen);
    const TE = cleanList(poolTerms(cfg), seen);
    const EX = cleanList(poolExtra(cfg), seen);
    const LS = cleanList(poolFromLesson(cfg), seen);
    const isPic = q => /What is this\?|Which picture shows/.test(q.q);
    const PIC = W.filter(isPic), WORDS = W.filter(q => !isPic(q));
    const filler = shuf([...W, ...LT, ...SE, ...FA, ...TE, ...EX, ...LS]);
    const named = [
      ["Words", WORDS], ["Sentences", SE], ["True or false?", FA], ["Letters", LT],
      ["First sound", []], ["Find the picture", PIC], ["Missing letter", []],
      ["From the book", EX], ["Mixed practice", LS], ["Big challenge", []]
    ];
    const total = W.length + LT.length + SE.length + FA.length + TE.length + EX.length + LS.length;
    const levels = build2(named, filler);
    REG.push({ id: cfg.id, title: cfg.title, unit: cfg.unit });
    if (total < 100 || levels.some(l => l.questions.length !== 10)) SHORT.push(`${cfg.id} pool=${total} [${levels.map(l => l.questions.length).join(",")}]`);
    registerLesson({ id: cfg.id, title: cfg.title, lang: "en", intro: cfg.intro, sections: cfg.cards, terms: cfg.terms, levels });
  }

  /* ============================================================
     Lesson data — every lesson from the book's own pages
     ============================================================ */
  const U1 = "Unit 1: Welcome to My School";
  const U2 = "Unit 2: The Garden of Colors and Shapes";
  const U3 = "Unit 3: I Love My Family";
  const U4 = "Unit 4: My Body and My Senses";
  const U5 = "Unit 5: On the Farm";
  const U6 = "Unit 6: Animals Around Me";
  const CFG = [];

  /* 1) Greetings — pages 8-11 */
  CFG.push({
    id: "p1-en-1-1", unit: U1, title: "Greetings",
    intro: "Hello! What's your name? Let's meet Maya and Hana. 👋",
    cards: [
      { icon: "💬", h: "The dialog (page 8)", html: "<p>Maya: Hello!<br>Hana: Hello!<br>Maya: What's your name?<br>Hana: My name is Maya.<br>Maya: I'm Hana!<br>Hana: Nice to meet you, Maya!<br>Maya: Nice to meet you, too, Hana!<br>Hana: Do you want to shake hands?<br>Maya: Yes!<br>Hana: Goodbye, Hana!</p>" },
      { icon: "🔤", h: "Words on the page (page 11)", html: "<p><b>friends · play · goodbye · shake hands · hello</b></p><p>Look at the picture and the word. Put ✔ if they match, and ✘ if they don't.</p>" }
    ],
    words: [["hello", "😀"], ["name", "🏷️"], ["friends", "👫"], ["play", "🎈"], ["goodbye", "👋"], ["shake hands", "🤝"], ["nice", "😊"], ["too", "➕"]],
    sentences: [
      ["______! (a greeting)", "Hello", "Hana says: Hello!"],
      ["What's your ______?", "name", "Maya asks: What's your name?"],
      ["My ______ is Maya.", "name", "Hana says: My name is Maya."],
      ["Nice to ______ you.", "meet", "Nice to meet you, Maya!"],
      ["Nice to meet you, ______.", "too", "Maya answers: Nice to meet you, too."],
      ["Do you want to ______ hands?", "shake", "Hana asks: Do you want to shake hands?"],
      ["______, Hana!", "Goodbye", "The dialog ends with Goodbye, Hana!"],
      ["We are ______.", "friends", "The page has the word friends."]
    ],
    facts: [
      ["Hana says: Hello!", true, "Page 8."],
      ["Maya asks: What's your name?", true, "Page 8."],
      ["Maya's name is Maya.", true, "Hana says: My name is Maya."],
      ["Hana and Maya shake hands.", true, "They shake hands in the dialog."],
      ["Maya says: Nice to meet you, too.", true, "Page 8."],
      ["The dialog ends with Goodbye.", true, "Page 8."],
      ["Hana says: My name is Hana.", false, "Hana says: My name is Maya."],
      ["They say hello at the start.", true, "Both say Hello!"],
      ["The words on page 11 are friends, play, goodbye, shake hands, hello.", true, "Page 11."],
      ["We shake hands with our feet.", false, "We shake hands with our hands."],
      ["\"hello\" starts with the letter H.", true, "h-e-l-l-o."],
      ["\"goodbye\" starts with the letter G.", true, "g-o-o-d-b-y-e."]
    ],
    terms: [{ t: "hello", d: "what we say when we meet someone" }, { t: "goodbye", d: "what we say when we leave" }, { t: "shake hands", d: "hold each other's hand to say hello" }],
    extra: [
      ["What do we say when we meet a friend?", "Hello", ["Goodbye", "Sit down", "Stand up"], "We say Hello when we meet."],
      ["What do we say when we leave?", "Goodbye", ["Hello", "Nice", "Play"], "We say Goodbye when we leave."],
      ["Maya and Hana are ______.", "friends", ["teachers", "parents", "sisters"], "They are friends."],
      ["Which word starts with H?", "hello", ["name", "play", "too"], "\"hello\" starts with H."],
      ["Which word starts with G?", "goodbye", ["friends", "name", "nice"], "\"goodbye\" starts with G."],
      ["Which word starts with F?", "friends", ["hello", "name", "too"], "\"friends\" starts with F."],
      ["Which word starts with N?", "name", ["hello", "play", "goodbye"], "\"name\" starts with N."],
      ["We say \"Nice to meet you\" when we ______ someone.", "meet", ["leave", "play", "sit"], "Nice to meet you is a greeting."],
      ["\"play\" starts with the letter P.", true, "p-l-a-y."],
      ["\"name\" starts with the letter M.", false, "It starts with N."],
      ["\"friends\" starts with the letter F.", true, "f-r-i-e-n-d-s."],
      ["In the dialog Maya and Hana shake ______.", "hands", ["books", "chairs", "bags"], "Do you want to shake hands?"],
      ["How many letters are in the word \"name\"?", "4", ["3", "5", "6"], "n-a-m-e has 4 letters."],
      ["How many letters are in the word \"play\"?", "4", ["3", "5", "6"], "p-l-a-y has 4 letters."]
    ]
  });

  /* 2) Phonics: Tt — pages 12-16 */
  CFG.push({
    id: "p1-en-1-2", unit: U1, title: "Phonics: Tt",
    intro: "Listen to the t sound: tomato, tiger, table, tree. 🐯",
    cards: [
      { icon: "🔤", h: "The letter Tt (pages 12-16)", html: "<p style='font-size:1.6em;font-weight:800'>T t</p><p>Trace the capital T and the small t.</p>" },
      { icon: "🍅", h: "Words that start with Tt", html: "<p>🍅 tomato · 🐯 tiger · 🪑 table · 🌳 tree</p>" },
      { icon: "✏️", h: "What the page asks (page 15)", html: "<p>Trace the beginning letter in each word. Look at the picture, then circle the beginning letter.</p>" }
    ],
    words: [["tomato", "🍅"], ["tiger", "🐯"], ["table", "🪑"], ["tree", "🌳"]],
    letters: ["T"],
    sentences: [
      ["A ______ is red and round. 🍅", "tomato", "Tomato starts with t."],
      ["The ______ is a big cat. 🐯", "tiger", "Tiger starts with t."],
      ["We put the book on the ______. 🪑", "table", "Table starts with t."],
      ["The bird is in the ______. 🌳", "tree", "Tree starts with t."]
    ],
    facts: [
      ["Tt is the letter on this page.", true, "Pages 12-16."],
      ["tomato starts with T.", true, "t-o-m-a-t-o."],
      ["tiger starts with T.", true, "t-i-g-e-r."],
      ["table starts with T.", true, "t-a-b-l-e."],
      ["tree starts with T.", true, "t-r-e-e."],
      ["The small letter of T is t.", true, "T t."],
      ["tiger starts with the letter D.", false, "It starts with T."],
      ["The page asks us to trace the letter Tt.", true, "Page 15."],
      ["A tree is a plant.", true, "Trees grow in the garden."],
      ["A tiger is a small animal.", false, "A tiger is a big cat."],
      ["\"tree\" has 4 letters.", true, "t-r-e-e."],
      ["\"tomato\" has 6 letters.", true, "t-o-m-a-t-o."]
    ],
    terms: [{ t: "T t", d: "the letter of this lesson" }, { t: "tiger", d: "a big wild cat" }, { t: "trace", d: "write over the dots" }],
    extra: [
      ["Which word starts with T?", "tiger", ["apple", "sun", "dog"], "Tiger starts with T."],
      ["Which word starts with T?", "table", ["ball", "cat", "egg"], "Table starts with T."],
      ["Which word does NOT start with T?", "apple", ["tomato", "tiger", "tree"], "Apple starts with A."],
      ["What is the first letter of \"tree\"?", "T", ["R", "E", "D"], "tree starts with T."],
      ["What is the last letter of \"tomato\"?", "O", ["T", "M", "A"], "tomato ends with o."],
      ["How many letters are in \"tree\"?", "4", ["3", "5", "6"], "t-r-e-e."],
      ["How many letters are in \"table\"?", "5", ["4", "6", "7"], "t-a-b-l-e."],
      ["Which is the small letter of T?", "t", ["f", "l", "i"], "T t."],
      ["Which is the capital letter?", "T", ["t", "e", "r"], "The capital letter is T."]
      ["How many of these words start with T: tomato, tiger, table, tree?", "4", ["3", "2", "1"], "All four start with T."],
      ["Which word is an animal?", "tiger", ["tomato", "table", "tree"], "A tiger is an animal."],
      ["Which word can we eat?", "tomato", ["tiger", "table", "tree"], "We eat tomatoes."],
      ["Which word is a plant?", "tree", ["tomato", "tiger", "table"], "A tree is a plant."],
      ["We put a book on the ______.", "table", ["tiger", "tomato", "tree"], "We put a book on the table."],
      ["\"tiger\" and \"tree\" start with the same letter.", true, "Both start with T."],
      ["Which word is the shortest?", "tree", ["tomato", "table", "tiger"], "tree has 4 letters."],
      ["Which word is the longest?", "tomato", ["tiger", "table", "tree"], "tomato has 6 letters."]
      ["Which word has 6 letters?", "tomato", ["tree", "table", "tiger"], "tomato has 6 letters."],
      ["Trace the beginning letter: ___ree", "t", ["r", "e", "d"], "The word is tree; it starts with t."],
      ["Which word is the name of a big cat?", "tiger", ["tomato", "table", "tree"], "A tiger is a big cat."]
    ]
  });

  /* 3) Around My Classroom — pages 17-20 */
  CFG.push({
    id: "p1-en-1-3", unit: U1, title: "Around My Classroom",
    intro: "chair, bag, pencil, desk, board, teacher, book. 🎒",
    cards: [
      { icon: "🏫", h: "In the classroom (page 17)", html: "<p style='font-size:1.3em'>🪑 chair · 🎒 bag · ✏️ pencil · 🖥️ desk · 📋 board · 🧑‍🏫 teacher · 📖 book</p>" },
      { icon: "✏️", h: "What the page asks (pages 19-20)", html: "<p>Circle the pictures that you can find in your classroom. Put ✔ if the picture and the word match. Write ✔ for the matching picture.</p><p><b>sit down · stand up</b></p>" }
    ],
    words: [["chair", "🪑"], ["bag", "🎒"], ["pencil", "✏️"], ["desk", "🖥️"], ["board", "📋"], ["teacher", "🧑‍🏫"], ["book", "📖"], ["sit down", "💺"]],
    sentences: [
      ["I sit on a ______. 🪑", "chair", "We sit on a chair."],
      ["I carry my ______ to school. 🎒", "bag", "We carry a bag."],
      ["I write with a ______. ✏️", "pencil", "We write with a pencil."],
      ["My ______ is in the classroom. 🖥️", "desk", "Every child has a desk."],
      ["The ______ is on the wall. 📋", "board", "The board is in the classroom."],
      ["The ______ teaches us. 🧑‍🏫", "teacher", "The teacher teaches."],
      ["I read a ______. 📖", "book", "We read a book."],
      ["Please ______ on the chair. 💺", "sit down", "Sit down on the chair."]
    ],
    facts: [
      ["A chair is in the classroom.", true, "Page 17."],
      ["A bag is in the classroom.", true, "Page 17."],
      ["A pencil is in the classroom.", true, "Page 17."],
      ["A board is in the classroom.", true, "Page 17."],
      ["A teacher is in the classroom.", true, "Page 17."],
      ["We write with a book.", false, "We write with a pencil."],
      ["We read a book.", true, "A book is for reading."],
      ["We sit on a desk.", false, "We sit on a chair."],
      ["\"chair\" starts with C.", true, "c-h-a-i-r."],
      ["\"bag\" starts with B.", true, "b-a-g."],
      ["\"pencil\" starts with P.", true, "p-e-n-c-i-l."],
      ["\"teacher\" starts with T.", true, "t-e-a-c-h-e-r."]
    ],
    terms: [{ t: "chair", d: "we sit on it" }, { t: "board", d: "the teacher writes on it" }, { t: "stand up", d: "get up on your feet" }],
    extra: [
      ["What do we sit on?", "chair", ["bag", "book", "pencil"], "We sit on a chair."],
      ["What do we write with?", "pencil", ["chair", "desk", "board"], "We write with a pencil."],
      ["Who teaches us?", "teacher", ["pencil", "bag", "book"], "The teacher teaches us."],
      ["What do we read?", "book", ["desk", "bag", "chair"], "We read a book."],
      ["Which word starts with B?", "bag", ["chair", "desk", "pencil"], "bag starts with B."],
      ["Which word starts with C?", "chair", ["book", "desk", "teacher"], "chair starts with C."],
      ["Which word starts with T?", "teacher", ["bag", "chair", "book"], "teacher starts with T."],
      ["How many letters are in \"bag\"?", "3", ["2", "4", "5"], "b-a-g."],
      ["How many letters are in \"book\"?", "4", ["3", "5", "6"], "b-o-o-k."],
      ["\"desk\" starts with D.", true, "d-e-s-k."],
      ["\"chair\" starts with S.", false, "It starts with C."],
      ["We stand up when the teacher comes.", true, "Stand up is on the page."],
      ["Which word does NOT start with P?", "chair", ["pencil", "play", "parrot"], "chair starts with C."],
      ["I put my books in my ______.", "bag", ["chair", "board", "pencil"], "We put books in a bag."]
    ]
  });

  /* 4) Phonics: Ii — pages 21-23 */
  CFG.push({
    id: "p1-en-1-4", unit: U1, title: "Phonics: Ii",
    intro: "Listen to the i sound: in, ill, ink, insect. 🐞",
    cards: [
      { icon: "🔤", h: "The letter Ii (pages 21-23)", html: "<p style='font-size:1.6em;font-weight:800'>I i</p><p>Trace the capital I and the small i.</p>" },
      { icon: "🐞", h: "Words that start with Ii", html: "<p>📥 in · 🤒 ill · 🖋️ ink · 🐞 insect</p>" },
      { icon: "✏️", h: "What the page asks (pages 22-23)", html: "<p>Match the objects that start with the letter (Ii). Circle all the pictures that start with the letter (Ii).</p>" }
    ],
    words: [["in", "📥"], ["ill", "🤒"], ["ink", "🖋️"], ["insect", "🐞"]],
    letters: ["I"],
    sentences: [
      ["The bird is ______ the cage. 📥", "in", "in starts with i."],
      ["I am ______ today, so I stay at home. 🤒", "ill", "ill starts with i."],
      ["I write with a pen and ______. 🖋️", "ink", "ink starts with i."],
      ["A small bug is an ______. 🐞", "insect", "insect starts with i."]
    ],
    facts: [
      ["Ii is the letter on this page.", true, "Pages 21-23."],
      ["in starts with I.", true, "i-n."],
      ["ill starts with I.", true, "i-l-l."],
      ["ink starts with I.", true, "i-n-k."],
      ["insect starts with I.", true, "i-n-s-e-c-t."],
      ["The small letter of I is i.", true, "I i."],
      ["An insect is a small animal.", true, "Bugs are insects."],
      ["ink starts with the letter E.", false, "It starts with I."],
      ["The page asks us to trace the letter Ii.", true, "Page 22."],
      ["The bird is in the tree.", true, "in tells us where."],
      ["\"in\" has 2 letters.", true, "i-n."],
      ["\"ill\" has 3 letters.", true, "i-l-l."]
    ],
    terms: [{ t: "I i", d: "the letter of this lesson" }, { t: "insect", d: "a small animal like a bug" }, { t: "ink", d: "what is inside a pen" }],
    extra: [
      ["Which word starts with I?", "insect", ["apple", "sun", "dog"], "Insect starts with I."],
      ["Which word starts with I?", "ink", ["ball", "cat", "egg"], "Ink starts with I."],
      ["Which word does NOT start with I?", "ant", ["in", "ill", "insect"], "Ant starts with A."],
      ["What is the first letter of \"insect\"?", "I", ["E", "S", "N"], "insect starts with I."],
      ["What is the last letter of \"ill\"?", "L", ["I", "E", "T"], "ill ends with l."],
      ["How many letters are in \"in\"?", "2", ["1", "3", "4"], "i-n."],
      ["How many letters are in \"insect\"?", "6", ["5", "7", "4"], "i-n-s-e-c-t."],
      ["Which is the small letter of I?", "i", ["l", "t", "e"], "I i."],
      ["Which is the capital letter?", "I", ["i", "l", "n"], "The capital letter is I."]
      ["How many of these words start with I: in, ill, ink, insect?", "4", ["3", "2", "1"], "All four start with I."],
      ["Which word means \"not well\"?", "ill", ["in", "ink", "insect"], "Ill means sick."],
      ["We write with a pen and ______.", "ink", ["in", "ill", "insect"], "A pen has ink."],
      ["A very small animal is an ______.", "insect", ["ink", "ill", "in"], "An insect is a small animal."],
      ["\"in\" and \"insect\" start with the same letter.", true, "Both start with I."],
      ["Which word is the shortest?", "in", ["ill", "ink", "insect"], "in has 2 letters."],
      ["Which word is the longest?", "insect", ["in", "ill", "ink"], "insect has 6 letters."],
      ["Put the letters i-n-k in order. Which word is it?", "ink", ["in", "ill", "insect"], "i-n-k makes ink."],
      ["Which word tells us where something is?", "in", ["ill", "ink", "insect"], "in tells us where."]
      ["Which word has 6 letters?", "insect", ["in", "ill", "ink"], "insect has 6 letters."],
      ["Trace the beginning letter: ___nsect", "i", ["n", "s", "e"], "The word is insect; it starts with i."],
      ["Which word is the name of a small bug?", "insect", ["in", "ill", "ink"], "An insect is a small bug."]
    ]
  });

  /* 5) In the Garden — pages 26-28 */
  CFG.push({
    id: "p1-en-2-1", unit: U2, title: "In the Garden",
    intro: "I can see a bird, a flower and a butterfly in the garden. 🌳",
    cards: [
      { icon: "💬", h: "The dialog (page 26)", html: "<p>Maya: Look! The grass is green.<br>Hana: I can see a flower.<br>Maya: Yes, the flower is red.<br>Hana: And look at the sky! It's blue.<br>Maya: I can see a tree.<br>Hana: Me too! Oh, look! A butterfly! The butterfly is flying near the tree!<br>Maya: And I see a little bird in the tree!</p>" },
      { icon: "🌿", h: "Vocabulary (page 27)", html: "<p>I can see a bird. · What's this?<br>The grass is green. · The sky is blue. · The sun is yellow. · The flower is red. · The butterfly is flying.</p><p>🐦 bird · 🌸 flower · 🦋 butterfly · 🌿 grass · 🌤️ sky · 🌳 tree</p>" }
    ],
    words: [["bird", "🐦"], ["flower", "🌸"], ["butterfly", "🦋"], ["grass", "🌿"], ["sky", "🌤️"], ["tree", "🌳"], ["sun", "☀️"]],
    sentences: [
      ["I can see a ______ in the tree. 🐦", "bird", "Page 27: I can see a bird."],
      ["The ______ is red. 🌸", "flower", "Page 27: The flower is red."],
      ["The ______ is flying near the tree. 🦋", "butterfly", "Page 27: The butterfly is flying."],
      ["The ______ is green. 🌿", "grass", "Page 27: The grass is green."],
      ["The ______ is blue. 🌤️", "sky", "Page 27: The sky is blue."],
      ["I can see a ______ in the garden. 🌳", "tree", "Page 26: I can see a tree."],
      ["The ______ is yellow. ☀️", "sun", "Page 27: The sun is yellow."],
      ["What's ______?", "this", "Page 27: What's this?"]
    ],
    facts: [
      ["The grass is green.", true, "Page 27."],
      ["The sky is blue.", true, "Page 27."],
      ["The sun is yellow.", true, "Page 27."],
      ["The flower is red.", true, "Page 27."],
      ["The butterfly is flying.", true, "Page 27."],
      ["The sky is green.", false, "The sky is blue."],
      ["The grass is red.", false, "The grass is green."],
      ["A bird is in the tree.", true, "Page 26: a little bird in the tree."],
      ["The butterfly is flying near the tree.", true, "Page 26."],
      ["A flower is an animal.", false, "A flower is a plant."],
      ["\"bird\" starts with B.", true, "b-i-r-d."],
      ["\"flower\" starts with F.", true, "f-l-o-w-e-r."]
    ],
    terms: [{ t: "garden", d: "a place with grass, flowers and trees" }, { t: "sky", d: "the space above us" }, { t: "flying", d: "moving in the air" }],
    extra: [
      ["What color is the grass?", "green", ["red", "blue", "yellow"], "The grass is green."],
      ["What color is the sky?", "blue", ["green", "red", "yellow"], "The sky is blue."],
      ["What color is the sun?", "yellow", ["blue", "green", "red"], "The sun is yellow."],
      ["What color is the flower?", "red", ["blue", "green", "yellow"], "The flower is red."],
      ["Which one can fly?", "butterfly", ["tree", "grass", "flower"], "A butterfly can fly."],
      ["Which one is a plant?", "flower", ["bird", "butterfly", "sun"], "A flower is a plant."],
      ["Which word starts with B?", "bird", ["flower", "sky", "tree"], "bird starts with B."],
      ["Which word starts with S?", "sky", ["bird", "grass", "flower"], "sky starts with S."],
      ["How many letters are in \"bird\"?", "4", ["3", "5", "6"], "b-i-r-d."],
      ["How many letters are in \"tree\"?", "4", ["3", "5", "6"], "t-r-e-e."],
      ["\"grass\" starts with G.", true, "g-r-a-s-s."],
      ["\"sky\" starts with K.", false, "It starts with S."],
      ["Which word does NOT start with F?", "tree", ["flower", "fish", "fork"], "tree starts with T."],
      ["Where is the bird?", "in the tree", ["under the desk", "in the bag", "on the board"], "Page 26: a little bird in the tree."]
    ]
  });

  /* 6) Phonics: Ss — pages 31-33 */
  CFG.push({
    id: "p1-en-2-2", unit: U2, title: "Phonics: Ss",
    intro: "Listen to the s sound: sun, star, snake, spoon, spider. ⭐",
    cards: [
      { icon: "🔤", h: "The letter Ss (pages 31-33)", html: "<p style='font-size:1.6em;font-weight:800'>S s</p><p>Trace the capital S and the small s.</p>" },
      { icon: "☀️", h: "Words that start with Ss", html: "<p>☀️ sun · ⭐ star · 🐍 snake · 🥄 spoon · 🕷️ spider</p>" },
      { icon: "✏️", h: "What the page asks (page 33)", html: "<p>Trace and color the pictures that start with the letter (Ss). Trace the beginning letter.</p>" }
    ],
    words: [["sun", "☀️"], ["star", "⭐"], ["snake", "🐍"], ["spoon", "🥄"], ["spider", "🕷️"]],
    letters: ["S"],
    sentences: [
      ["The ______ is in the sky. ☀️", "sun", "Sun starts with s."],
      ["I can see a ______ at night. ⭐", "star", "Star starts with s."],
      ["The ______ is long. 🐍", "snake", "Snake starts with s."],
      ["I eat with a ______. 🥄", "spoon", "Spoon starts with s."],
      ["A ______ is a small animal. 🕷️", "spider", "Spider starts with s."]
    ],
    facts: [
      ["Ss is the letter on this page.", true, "Pages 31-33."],
      ["sun starts with S.", true, "s-u-n."],
      ["star starts with S.", true, "s-t-a-r."],
      ["snake starts with S.", true, "s-n-a-k-e."],
      ["spoon starts with S.", true, "s-p-o-o-n."],
      ["spider starts with S.", true, "s-p-i-d-e-r."],
      ["The small letter of S is s.", true, "S s."],
      ["star starts with the letter T.", false, "It starts with S."],
      ["The page asks us to trace the letter Ss.", true, "Page 31."],
      ["A snake is a plant.", false, "A snake is an animal."],
      ["\"sun\" has 3 letters.", true, "s-u-n."],
      ["\"spoon\" has 5 letters.", true, "s-p-o-o-n."]
    ],
    terms: [{ t: "S s", d: "the letter of this lesson" }, { t: "snake", d: "a long animal with no legs" }, { t: "spider", d: "a small animal with eight legs" }],
    extra: [
      ["Which word starts with S?", "snake", ["apple", "dog", "cat"], "Snake starts with S."],
      ["Which word starts with S?", "spoon", ["ball", "egg", "fish"], "Spoon starts with S."],
      ["Which word does NOT start with S?", "sun" === "sun" ? "cat" : "cat", ["sun", "star", "spoon"], "Cat starts with C."],
      ["What is the first letter of \"star\"?", "S", ["T", "A", "R"], "star starts with S."],
      ["What is the last letter of \"sun\"?", "N", ["S", "U", "M"], "sun ends with n."],
      ["How many letters are in \"star\"?", "4", ["3", "5", "6"], "s-t-a-r."],
      ["How many letters are in \"snake\"?", "5", ["4", "6", "7"], "s-n-a-k-e."],
      ["Which is the small letter of S?", "s", ["a", "e", "c"], "S s."],
      ["Which is the capital letter?", "S", ["s", "e", "t"], "The capital letter is S."]
    ]
  });

  /* 7) Shapes and Colors — pages 34-37 */
  CFG.push({
    id: "p1-en-2-3", unit: U2, title: "Shapes and Colors",
    intro: "Red, blue, green, yellow. Circle, triangle, rectangle, square. 🔵",
    cards: [
      { icon: "🎨", h: "Colors (pages 34-35)", html: "<p>The grass is <b>green</b>. The sky is <b>blue</b>. The sun is <b>yellow</b>. The flower is <b>red</b>.</p>" },
      { icon: "🔷", h: "Shapes (pages 36-37)", html: "<p>This is a <b>circle</b>. What color is the square? The square is blue.<br>This is a <b>square</b>. The <b>rectangle</b> has 4 sides. The <b>triangle</b> has 3 sides.</p>" }
    ],
    words: [["red", "🔴"], ["blue", "🔵"], ["green", "🟢"], ["yellow", "🟡"], ["circle", "⭕"], ["triangle", "🔺"], ["rectangle", "▬"], ["square", "🟦"]],
    sentences: [
      ["The flower is ______. 🔴", "red", "Page 34: The flower is red."],
      ["The sky is ______. 🔵", "blue", "Page 34: The sky is blue."],
      ["The grass is ______. 🟢", "green", "Page 34: The grass is green."],
      ["The sun is ______. 🟡", "yellow", "Page 34: The sun is yellow."],
      ["This is a ______. ⭕", "circle", "Page 36: This is a circle."],
      ["The ______ has 3 sides. 🔺", "triangle", "Page 36: The triangle has 3 sides."],
      ["The ______ has 4 sides. ▬", "rectangle", "Page 36: The rectangle has 4 sides."],
      ["What color is the ______? The square is blue. 🟦", "square", "Page 36."]
    ],
    facts: [
      ["The grass is green.", true, "Page 34."],
      ["The sky is blue.", true, "Page 34."],
      ["The sun is yellow.", true, "Page 34."],
      ["The flower is red.", true, "Page 34."],
      ["The triangle has 3 sides.", true, "Page 36."],
      ["The rectangle has 4 sides.", true, "Page 36."],
      ["The triangle has 4 sides.", false, "The triangle has 3 sides."],
      ["A circle has sides.", false, "A circle has no sides."],
      ["This is a circle: ⭕", true, "Page 36."],
      ["The square is blue in the book.", true, "Page 36."],
      ["The triangle is yellow in the book.", true, "Page 36."],
      ["red and blue are colors.", true, "Page 34."]
    ],
    terms: [{ t: "shape", d: "the form of a thing, like a circle" }, { t: "sides", d: "the lines that make a shape" }, { t: "color", d: "red, blue, green, yellow" }],
    extra: [
      ["Which one is a color?", "green", ["circle", "square", "triangle"], "Green is a color."],
      ["Which one is a shape?", "square", ["red", "blue", "yellow"], "Square is a shape."],
      ["How many sides does a triangle have?", "3", ["4", "2", "5"], "The triangle has 3 sides."],
      ["How many sides does a rectangle have?", "4", ["3", "5", "2"], "The rectangle has 4 sides."],
      ["Which shape has no sides?", "circle", ["triangle", "square", "rectangle"], "A circle has no sides."],
      ["What color is the sky?", "blue", ["red", "green", "yellow"], "The sky is blue."],
      ["What color is the sun?", "yellow", ["blue", "red", "green"], "The sun is yellow."],
      ["What color is the grass?", "green", ["red", "blue", "yellow"], "The grass is green."],
      ["What color is the flower?", "red", ["blue", "green", "yellow"], "The flower is red."],
      ["Which word starts with Y?", "yellow", ["red", "blue", "green"], "yellow starts with Y."],
      ["Which word starts with T?", "triangle", ["circle", "square", "red"], "triangle starts with T."],
      ["How many letters are in \"red\"?", "3", ["2", "4", "5"], "r-e-d."],
      ["\"blue\" starts with B.", true, "b-l-u-e."],
      ["\"circle\" starts with S.", false, "It starts with C."]
    ]
  });

  /* 8) Phonics: Aa — pages 38-41 */
  CFG.push({
    id: "p1-en-2-4", unit: U2, title: "Phonics: Aa",
    intro: "Listen to the a sound: apple, arrow, axe, ant. 🍎",
    cards: [
      { icon: "🔤", h: "The letter Aa (pages 38-41)", html: "<p style='font-size:1.6em;font-weight:800'>A a</p><p>Trace the capital A and the small a.</p>" },
      { icon: "🍎", h: "Words that start with Aa", html: "<p>🍎 apple · 🏹 arrow · 🪓 axe · 🐜 ant</p>" },
      { icon: "✏️", h: "What the page asks (page 41)", html: "<p>Match the picture with the correct word, then trace the letter. Look at the picture, then circle the beginning letter.</p>" }
    ],
    words: [["apple", "🍎"], ["arrow", "🏹"], ["axe", "🪓"], ["ant", "🐜"]],
    letters: ["A"],
    sentences: [
      ["I eat an ______ every day. 🍎", "apple", "Apple starts with a."],
      ["The ______ points the way. 🏹", "arrow", "Arrow starts with a."],
      ["We cut wood with an ______. 🪓", "axe", "Axe starts with a."],
      ["A small ______ is on the ground. 🐜", "ant", "Ant starts with a."]
    ],
    facts: [
      ["Aa is the letter on this page.", true, "Pages 38-41."],
      ["apple starts with A.", true, "a-p-p-l-e."],
      ["arrow starts with A.", true, "a-r-r-o-w."],
      ["axe starts with A.", true, "a-x-e."],
      ["ant starts with A.", true, "a-n-t."],
      ["The small letter of A is a.", true, "A a."],
      ["ant starts with the letter N.", false, "It starts with A."],
      ["The page asks us to trace the letter Aa.", true, "Page 38."],
      ["An apple is a fruit.", true, "We eat apples."],
      ["An ant is a big animal.", false, "An ant is a very small animal."],
      ["\"ant\" has 3 letters.", true, "a-n-t."],
      ["\"apple\" has 5 letters.", true, "a-p-p-l-e."]
    ],
    terms: [{ t: "A a", d: "the letter of this lesson" }, { t: "ant", d: "a very small animal that lives in the ground" }, { t: "arrow", d: "a stick with a point that flies" }],
    extra: [
      ["Which word starts with A?", "ant", ["sun", "dog", "cat"], "Ant starts with A."],
      ["Which word starts with A?", "arrow", ["ball", "egg", "fish"], "Arrow starts with A."],
      ["Which word does NOT start with A?", "egg", ["apple", "axe", "ant"], "Egg starts with E."],
      ["What is the first letter of \"apple\"?", "A", ["P", "L", "E"], "apple starts with A."],
      ["What is the last letter of \"ant\"?", "T", ["A", "N", "E"], "ant ends with t."],
      ["How many letters are in \"ant\"?", "3", ["2", "4", "5"], "a-n-t."],
      ["How many letters are in \"apple\"?", "5", ["4", "6", "3"], "a-p-p-l-e."],
      ["Which is the small letter of A?", "a", ["e", "o", "u"], "A a."],
      ["Which is the capital letter?", "A", ["a", "e", "t"], "The capital letter is A."]
      ["How many of these words start with A: apple, arrow, axe, ant?", "4", ["3", "2", "1"], "All four start with A."],
      ["Which word can we eat?", "apple", ["arrow", "axe", "ant"], "We eat apples."],
      ["Which word is a small animal?", "ant", ["apple", "arrow", "axe"], "An ant is a small animal."],
      ["Which word flies from a bow?", "arrow", ["apple", "axe", "ant"], "An arrow flies from a bow."],
      ["Which word do we use to cut wood?", "axe", ["apple", "arrow", "ant"], "An axe cuts wood."],
      ["\"apple\" and \"ant\" start with the same letter.", true, "Both start with A."],
      ["Which word does NOT start with A?", "sun", ["apple", "arrow", "axe"], "sun starts with S."],
      ["What is the beginning letter of \"axe\"?", "A", ["X", "E", "S"], "axe starts with A."],
      ["\"axe\" has 3 letters.", true, "a-x-e."],
      ["Which word has 5 letters?", "apple", ["ant", "axe", "sun"], "apple has 5 letters."],
      ["Put the letters a-n-t in order. Which word is it?", "ant", ["apple", "arrow", "axe"], "a-n-t makes ant."],
      ["Which word is NOT an animal?", "apple", ["ant", "tiger", "dog"], "Apple is a fruit."]
      ["Trace the beginning letter: ___pple", "a", ["p", "l", "e"], "The word is apple; it starts with a."],
      ["Which word is the name of a fruit?", "apple", ["ant", "arrow", "axe"], "An apple is a fruit."],
      ["Which word is the name of a small insect?", "ant", ["apple", "arrow", "axe"], "An ant is a small insect."],
      ["Which word has 3 letters?", "axe", ["apple", "arrow", "sun"], "axe has 3 letters."],
      ["Which word do we use with a bow?", "arrow", ["apple", "axe", "ant"], "An arrow goes with a bow."]
      ["Which word is the name of an animal?", "ant", ["apple", "arrow", "axe"], "An ant is an animal."],
      ["Which word is the name of a tool?", "axe", ["apple", "arrow", "ant"], "An axe is a tool."],
      ["Which word has 5 letters?", "arrow", ["ant", "axe", "sun"], "arrow has 5 letters."],
      ["\"ant\" and \"axe\" start with the same letter.", true, "Both start with A."]
    ]
  });

  /* 9) Who's in My Family? — pages 43-46 */
  CFG.push({
    id: "p1-en-3-1", unit: U3, title: "Who's in My Family?",
    intro: "This is my father. This is my mother. They are my parents. 👨‍👩‍👧",
    cards: [
      { icon: "💬", h: "The dialog (page 43)", html: "<p>Maya: Hi, Sara!<br>Sara: Hi, Maya!<br>Maya: Who is this?<br>Sara: This is my father. And this is my mother. They are my parents.<br>Maya: Oh, nice! Do you have any brothers?<br>Sara: Yes! I have 1 brother.<br>Maya: Cool! I have 2 sisters.<br>Sara: Can you show me their pictures?<br>Maya: Sure, I will show you pictures of my whole family.</p>" },
      { icon: "👨‍👩‍👧", h: "Family words (pages 44-46)", html: "<p>👨 father · 👩 mother · 👨‍👩‍👧 parents · 👦 brother · 👧 sister · 👴 grandfather · 👵 grandmother</p><p>Who's this? This is my father.</p>" }
    ],
    words: [["father", "👨"], ["mother", "👩"], ["parents", "👨‍👩‍👧"], ["brother", "👦"], ["sister", "👧"], ["grandfather", "👴"], ["grandmother", "👵"], ["family", "👪"]],
    sentences: [
      ["This is my ______. 👨", "father", "Page 43: This is my father."],
      ["This is my ______. 👩", "mother", "Page 43: And this is my mother."],
      ["They are my ______. 👨‍👩‍👧", "parents", "Page 43: They are my parents."],
      ["I have 1 ______. 👦", "brother", "Page 43: I have 1 brother."],
      ["I have 2 ______. 👧", "sisters", "Page 43: I have 2 sisters."],
      ["My father's father is my ______. 👴", "grandfather", "Grandfather is on page 44."],
      ["My mother's mother is my ______. 👵", "grandmother", "Grandmother is on page 44."],
      ["Who's ______? This is my father.", "this", "Page 45: Who's this?"]
    ],
    facts: [
      ["Sara has 1 brother.", true, "Page 43."],
      ["Maya has 2 sisters.", true, "Page 43."],
      ["Maya shows Sara pictures of her whole family.", true, "Page 43."],
      ["Father and mother are parents.", true, "Page 43: They are my parents."],
      ["Grandfather is in the family.", true, "Page 44."],
      ["Grandmother is in the family.", true, "Page 44."],
      ["Sara has 2 brothers.", false, "She has 1 brother."],
      ["Maya has 1 sister.", false, "She has 2 sisters."],
      ["\"father\" starts with F.", true, "f-a-t-h-e-r."],
      ["\"mother\" starts with M.", true, "m-o-t-h-e-r."],
      ["\"sister\" starts with S.", true, "s-i-s-t-e-r."],
      ["A brother is a girl.", false, "A brother is a boy."]
    ],
    terms: [{ t: "parents", d: "father and mother" }, { t: "brother", d: "a boy in the family" }, { t: "sister", d: "a girl in the family" }],
    extra: [
      ["Who is the mother of your father?", "grandmother", ["sister", "brother", "father"], "Your father's mother is your grandmother."],
      ["Who is the father of your mother?", "grandfather", ["brother", "sister", "mother"], "Your mother's father is your grandfather."],
      ["A boy in the family is a ______.", "brother", ["sister", "mother", "aunt"], "A boy in the family is a brother."],
      ["A girl in the family is a ______.", "sister", ["brother", "father", "uncle"], "A girl in the family is a sister."],
      ["Father and mother are my ______.", "parents", ["brothers", "sisters", "teachers"], "They are my parents."],
      ["Which word starts with F?", "father", ["mother", "sister", "brother"], "father starts with F."],
      ["Which word starts with B?", "brother", ["father", "mother", "sister"], "brother starts with B."],
      ["Which word starts with G?", "grandmother", ["father", "brother", "sister"], "grandmother starts with G."],
      ["How many letters are in \"family\"?", "6", ["5", "7", "4"], "f-a-m-i-l-y."],
      ["How many letters are in \"mother\"?", "6", ["5", "7", "4"], "m-o-t-h-e-r."],
      ["\"sister\" starts with C.", false, "It starts with S."],
      ["\"parents\" starts with P.", true, "p-a-r-e-n-t-s."],
      ["Which word does NOT start with S?", "father", ["sister", "sun", "spoon"], "father starts with F."],
      ["Sara says: This is my ______. (a woman)", "mother", ["brother", "grandfather", "sister"], "Page 43: this is my mother."]
    ]
  });

  /* 10) Phonics: Nn and Pp — pages 47-51 */
  CFG.push({
    id: "p1-en-3-2", unit: U3, title: "Phonics: Nn and Pp",
    intro: "n for nose, p for pencil. 🐼",
    cards: [
      { icon: "🔤", h: "The letters Nn and Pp (pages 47-51)", html: "<p style='font-size:1.6em;font-weight:800'>N n · P p</p>" },
      { icon: "👃", h: "Words that start with Nn", html: "<p>👃 nose · 🔨 nail · 🥅 net · 🧣 neck · 👩‍⚕️ nurse</p>" },
      { icon: "✏️", h: "Words that start with Pp", html: "<p>✏️ pencil · 🥔 potato · 🦜 parrot · 🐼 panda · 🍕 pizza</p>" }
    ],
    words: [["nose", "👃"], ["nail", "🔨"], ["net", "🥅"], ["neck", "🧣"], ["nurse", "👩‍⚕️"], ["pencil", "✏️"], ["potato", "🥔"], ["parrot", "🦜"], ["panda", "🐼"], ["pizza", "🍕"]],
    letters: ["N", "P"],
    sentences: [
      ["I smell with my ______. 👃", "nose", "Nose starts with n."],
      ["The ______ helps the doctor. 👩‍⚕️", "nurse", "Nurse starts with n."],
      ["I write with a ______. ✏️", "pencil", "Pencil starts with p."],
      ["The ______ is a big black and white animal. 🐼", "panda", "Panda starts with p."],
      ["We eat ______. 🍕", "pizza", "Pizza starts with p."],
      ["The ______ can talk. 🦜", "parrot", "Parrot starts with p."]
    ],
    facts: [
      ["Nn and Pp are the letters on this page.", true, "Pages 47-51."],
      ["nose starts with N.", true, "n-o-s-e."],
      ["nurse starts with N.", true, "n-u-r-s-e."],
      ["pencil starts with P.", true, "p-e-n-c-i-l."],
      ["panda starts with P.", true, "p-a-n-d-a."],
      ["pizza starts with P.", true, "p-i-z-z-a."],
      ["net starts with P.", false, "It starts with N."],
      ["The small letter of N is n.", true, "N n."],
      ["The small letter of P is p.", true, "P p."],
      ["A nurse works with a doctor.", true, "A nurse helps people."],
      ["\"potato\" has 6 letters.", true, "p-o-t-a-t-o."],
      ["\"nose\" has 5 letters.", false, "n-o-s-e has 4 letters."]
    ],
    terms: [{ t: "N n", d: "the first letter of this lesson" }, { t: "P p", d: "the second letter of this lesson" }, { t: "nurse", d: "a person who helps sick people" }],
    extra: [
      ["Which word starts with N?", "nose", ["pencil", "pizza", "apple"], "Nose starts with N."],
      ["Which word starts with P?", "pizza", ["nose", "net", "ant"], "Pizza starts with P."],
      ["Which word does NOT start with N?", "panda", ["nose", "net", "nurse"], "Panda starts with P."],
      ["Which word does NOT start with P?", "neck", ["pencil", "panda", "parrot"], "Neck starts with N."],
      ["What is the first letter of \"panda\"?", "P", ["N", "A", "D"], "panda starts with P."],
      ["What is the last letter of \"nose\"?", "E", ["N", "O", "S"], "nose ends with e."],
      ["How many letters are in \"net\"?", "3", ["2", "4", "5"], "n-e-t."],
      ["How many letters are in \"pizza\"?", "5", ["4", "6", "3"], "p-i-z-z-a."],
      ["Which is the small letter of N?", "n", ["p", "m", "h"], "N n."],
      ["Which is the capital letter of p?", "P", ["p", "q", "b"], "P p."]
    ]
  });

  /* 11) Numbers from 1 to 5 — pages 52-55 */
  CFG.push({
    id: "p1-en-3-3", unit: U3, title: "Numbers From 1 to 5",
    intro: "Count with Omar and Aly: 1, 2, 3, 4, 5. 🔢",
    cards: [
      { icon: "💬", h: "The dialog (page 52)", html: "<p>Omar: How many books do you have?<br>Aly: Let's see... 1, 2, 3. There are 3 books.<br>Omar: Can you count the flowers?<br>Aly: Okay! 1, 2, 3, 4. There are 4 flowers!<br>Omar: What else can you see?<br>Aly: There is 1 sun.<br>Omar: Aly, look! I have 5 apples. Do you want one?<br>Aly: Yes, please! I have 1 apple now.</p>" },
      { icon: "🔢", h: "Numbers and values (page 53)", html: "<p>How many books are there? <b>There are 4 books.</b><br>How many butterflies are there? <b>There is 1 butterfly.</b><br>I have 1 brother. · I have 2 sisters. · I see 5 birds.</p>" }
    ],
    words: [["one", "1️⃣"], ["two", "2️⃣"], ["three", "3️⃣"], ["four", "4️⃣"], ["five", "5️⃣"], ["books", "📚"], ["flowers", "🌸"], ["apples", "🍎"]],
    sentences: [
      ["There is ______ butterfly. 🦋", "1", "Page 53: There is 1 butterfly."],
      ["There are ______ books. 📚", "4", "Page 53: There are 4 books."],
      ["I have ______ brother. 👦", "1", "Page 53: I have 1 brother."],
      ["I have ______ sisters. 👧", "2", "Page 53: I have 2 sisters."],
      ["I see ______ birds. 🐦", "5", "Page 53: I see 5 birds."],
      ["Aly has ______ apples now. 🍎", "1", "Page 52: I have 1 apple now."],
      ["There are ______ flowers. 🌸", "4", "Page 52: There are 4 flowers."],
      ["There are ______ books for Aly. 📚", "3", "Page 52: There are 3 books."]
    ],
    facts: [
      ["There are 3 books in the dialog.", true, "Page 52."],
      ["There are 4 flowers in the dialog.", true, "Page 52."],
      ["There is 1 sun in the dialog.", true, "Page 52."],
      ["Omar has 5 apples.", true, "Page 52."],
      ["Aly has 1 brother.", true, "Page 53."],
      ["Aly has 2 sisters.", true, "Page 53."],
      ["There are 5 birds.", true, "Page 53."],
      ["There are 3 butterflies.", false, "There is 1 butterfly."],
      ["The numbers in this lesson are 1, 2, 3, 4, 5.", true, "Pages 52-55."],
      ["\"one\" is the number 1.", true, "1 = one."],
      ["\"five\" is the number 4.", false, "Five is 5."],
      ["We count: one, two, three, four, five.", true, "Counting order."]
    ],
    terms: [{ t: "one", d: "the number 1" }, { t: "three", d: "the number 3" }, { t: "five", d: "the number 5" }],
    extra: [
      ["How many is 🍎🍎🍎?", "3", ["2", "4", "5"], "Three apples."],
      ["How many is 📚📚📚📚?", "4", ["3", "5", "2"], "Four books."],
      ["How many is ⭐⭐?", "2", ["1", "3", "4"], "Two stars."],
      ["How many is 🌸?", "1", ["2", "3", "4"], "One flower."],
      ["How many is 🐦🐦🐦🐦🐦?", "5", ["4", "3", "6"], "Five birds."],
      ["Which word is the number 3?", "three", ["two", "four", "five"], "3 is three."],
      ["Which word is the number 5?", "five", ["one", "two", "four"], "5 is five."],
      ["Which word is the number 1?", "one", ["two", "three", "four"], "1 is one."],
      ["What comes after 2?", "3", ["1", "4", "5"], "1, 2, 3."],
      ["What comes after 4?", "5", ["3", "2", "1"], "4, 5."],
      ["What comes before 2?", "1", ["3", "4", "5"], "1, 2."],
      ["\"two\" starts with T.", true, "t-w-o."],
      ["\"four\" starts with F.", true, "f-o-u-r."],
      ["\"one\" starts with W.", false, "It starts with O."]
    ]
  });

  /* 12) Phonics: Hh and Dd — pages 56-59 */
  CFG.push({
    id: "p1-en-3-4", unit: U3, title: "Phonics: Hh and Dd",
    intro: "h for hat, d for dog. 🐶",
    cards: [
      { icon: "🔤", h: "The letters Hh and Dd (pages 56-59)", html: "<p style='font-size:1.6em;font-weight:800'>H h · D d</p>" },
      { icon: "👒", h: "Words that start with Hh", html: "<p>💇 hair · 👒 hat · ✋ hands · 🏠 house · 🐎 horse</p>" },
      { icon: "🐶", h: "Words that start with Dd", html: "<p>🐶 dog · 🦆 duck · 🥁 drum · 🪆 doll · 🚪 door</p>" }
    ],
    words: [["hair", "💇"], ["hat", "👒"], ["hands", "✋"], ["house", "🏠"], ["horse", "🐎"], ["dog", "🐶"], ["duck", "🦆"], ["drum", "🥁"], ["doll", "🪆"], ["door", "🚪"]],
    letters: ["H", "D"],
    sentences: [
      ["I wash my ______. ✋", "hands", "Hands starts with h."],
      ["I wear a ______ on my head. 👒", "hat", "Hat starts with h."],
      ["We live in a ______. 🏠", "house", "House starts with h."],
      ["The ______ runs fast. 🐎", "horse", "Horse starts with h."],
      ["The ______ says woof. 🐶", "dog", "Dog starts with d."],
      ["The ______ can swim. 🦆", "duck", "Duck starts with d."],
      ["We play the ______. 🥁", "drum", "Drum starts with d."],
      ["Please close the ______. 🚪", "door", "Door starts with d."]
    ],
    facts: [
      ["Hh and Dd are the letters on this page.", true, "Pages 56-59."],
      ["hat starts with H.", true, "h-a-t."],
      ["horse starts with H.", true, "h-o-r-s-e."],
      ["dog starts with D.", true, "d-o-g."],
      ["door starts with D.", true, "d-o-o-r."],
      ["duck starts with D.", true, "d-u-c-k."],
      ["house starts with H.", true, "h-o-u-s-e."],
      ["dog starts with H.", false, "It starts with D."],
      ["The small letter of H is h.", true, "H h."],
      ["The small letter of D is d.", true, "D d."],
      ["A doll is a toy.", true, "Children play with dolls."],
      ["\"hair\" has 4 letters.", true, "h-a-i-r."]
    ],
    terms: [{ t: "H h", d: "the first letter of this lesson" }, { t: "D d", d: "the second letter of this lesson" }, { t: "drum", d: "a musical instrument we hit" }],
    extra: [
      ["Which word starts with H?", "house", ["dog", "duck", "door"], "House starts with H."],
      ["Which word starts with D?", "duck", ["hat", "horse", "house"], "Duck starts with D."],
      ["Which word does NOT start with H?", "doll", ["hat", "house", "horse"], "Doll starts with D."],
      ["Which word does NOT start with D?", "hair", ["dog", "door", "drum"], "Hair starts with H."],
      ["What is the first letter of \"hands\"?", "H", ["D", "A", "N"], "hands starts with H."],
      ["What is the last letter of \"dog\"?", "G", ["D", "O", "T"], "dog ends with g."],
      ["How many letters are in \"hat\"?", "3", ["2", "4", "5"], "h-a-t."],
      ["How many letters are in \"house\"?", "5", ["4", "6", "3"], "h-o-u-s-e."],
      ["Which is the small letter of H?", "h", ["d", "b", "n"], "H h."],
      ["Which is the capital letter of d?", "D", ["d", "b", "p"], "D d."]
    ]
  });

  /* 13) Review 1 — pages 61-64 */
  CFG.push({
    id: "p1-en-3-5", unit: U3, title: "Review 1",
    intro: "Review of Units 1 to 3: words, colors, shapes, counting and letters. 🏆",
    cards: [
      { icon: "🏆", h: "Review 1 (pages 61-64)", html: "<p>1) Match the picture with the correct word.<br>2) Put ✔ or ✘: The grass is green. The sun is blue. The sky is yellow. The flower is red.<br>3) Count and match.<br>4) Match the picture with the shape.<br>5) Look at the picture, name it, then circle the beginning letter.<br>6) Circle the pictures that start with the given letter.<br>7) Find the odd one out, then circle it.<br>8) Draw a picture of your family.<br>9) Color the items that you can see in a garden.</p>" },
      { icon: "🔤", h: "Letters in the review", html: "<p>Aa · Hh · Pp · Ss · Tt</p>" }
    ],
    words: [["pencil", "✏️"], ["play", "🎈"], ["hello", "😀"], ["book", "📖"], ["shake hands", "🤝"], ["desk", "🖥️"], ["grass", "🌿"], ["shape", "🔷"]],
    sentences: [
      ["The grass is ______.", "green", "Page 62: The grass is green."],
      ["The flower is ______.", "red", "Page 62: The flower is red."],
      ["The sun is ______.", "blue", "Page 62: The sun is blue is wrong; the sun is yellow."],
      ["The sky is ______.", "yellow", "Page 62: The sky is yellow is wrong; the sky is blue."]
    ],
    facts: [
      ["The grass is green.", true, "Page 62."],
      ["The flower is red.", true, "Page 62."],
      ["The sun is blue.", false, "The sun is yellow."],
      ["The sky is yellow.", false, "The sky is blue."],
      ["The review has the letters Aa, Hh, Pp, Ss, Tt.", true, "Pages 61-63."],
      ["We match the picture with the shape in the review.", true, "Page 62."],
      ["The review asks us to draw a picture of our family.", true, "Page 64."],
      ["The review asks us to color the items in a garden.", true, "Page 64."],
      ["\"pencil\" starts with P.", true, "p-e-n-c-i-l."],
      ["\"hello\" starts with H.", true, "h-e-l-l-o."],
      ["\"book\" starts with B.", true, "b-o-o-k."],
      ["\"play\" starts with B.", false, "It starts with P."]
    ],
    terms: [{ t: "review", d: "we look again at what we learned" }, { t: "odd one out", d: "the one that is different" }],
    extra: [
      ["Which word starts with T?", "table", ["apple", "dog", "sun"], "Table starts with T."],
      ["Which word starts with S?", "sun", ["tiger", "panda", "house"], "Sun starts with S."],
      ["Which word starts with A?", "apple", ["pencil", "dog", "cat"], "Apple starts with A."],
      ["Which word starts with P?", "pencil", ["table", "apple", "sun"], "Pencil starts with P."],
      ["Which word starts with H?", "hat", ["dog", "sun", "apple"], "Hat starts with H."],
      ["What color is the grass?", "green", ["blue", "red", "yellow"], "The grass is green."],
      ["What color is the sky?", "blue", ["green", "yellow", "red"], "The sky is blue."],
      ["How many sides does a square have?", "4", ["3", "5", "2"], "A square has 4 sides."],
      ["How many sides does a triangle have?", "3", ["4", "5", "2"], "A triangle has 3 sides."],
      ["Count: ⭐⭐⭐⭐", "4", ["3", "5", "2"], "Four stars."],
      ["Which is the odd one out: apple, banana, dog?", "dog", ["apple", "banana", "mango"], "Dog is an animal, the others are fruit."],
      ["Which is the odd one out: circle, square, cat?", "cat", ["circle", "square", "triangle"], "Cat is an animal, the others are shapes."],
      ["\"sun\" starts with S.", true, "s-u-n."],
      ["\"tiger\" starts with D.", false, "It starts with T."]
    ]
  });

  /* 14) Head to Toe — pages 66-69 */
  CFG.push({
    id: "p1-en-4-1", unit: U4, title: "Head to Toe",
    intro: "I have 2 eyes. I have 1 nose. Head to toe! 🧍",
    cards: [
      { icon: "🧍", h: "Body parts (pages 66-68)", html: "<p>✋ hand · 🦵 legs · 🦶 foot / feet · 🦶 toes · 👀 eyes · 👂 ears · 👅 tongue · 💪 arms · 🧑 head · 👄 mouth · 👃 nose</p>" },
      { icon: "🔢", h: "Sentences on the page (page 67)", html: "<p>I have 2 eyes. · I have 1 nose. · I have 2 legs. · I have 1 mouth. · I have 2 feet. · I have 5 toes. · I have 1 head. · I have 2 hands.</p>" }
    ],
    words: [["head", "🧑"], ["hand", "✋"], ["leg", "🦵"], ["foot", "🦶"], ["feet", "👣"], ["arms", "💪"], ["eyes", "👀"], ["ears", "👂"], ["tongue", "👅"], ["mouth", "👄"]],
    sentences: [
      ["I have 2 ______. 👀", "eyes", "Page 67: I have 2 eyes."],
      ["I have 1 ______. 👃", "nose", "Page 67: I have 1 nose."],
      ["I have 2 ______. 🦵", "legs", "Page 67: I have 2 legs."],
      ["I have 1 ______. 👄", "mouth", "Page 67: I have 1 mouth."],
      ["I have 2 ______. 👣", "feet", "Page 67: I have 2 feet."],
      ["I have 5 ______. 🦶", "toes", "Page 67: I have 5 toes."],
      ["I have 1 ______. 🧑", "head", "Page 67: I have 1 head."],
      ["I have 2 ______. ✋", "hands", "Page 67: I have 2 hands."]
    ],
    facts: [
      ["I have 2 eyes.", true, "Page 67."],
      ["I have 1 nose.", true, "Page 67."],
      ["I have 2 legs.", true, "Page 67."],
      ["I have 1 mouth.", true, "Page 67."],
      ["I have 2 feet.", true, "Page 67."],
      ["I have 5 toes.", true, "Page 67."],
      ["I have 1 head.", true, "Page 67."],
      ["I have 2 hands.", true, "Page 67."],
      ["I have 3 eyes.", false, "I have 2 eyes."],
      ["I have 2 noses.", false, "I have 1 nose."],
      ["We see with our eyes.", true, "Eyes are for seeing."],
      ["We hear with our ears.", true, "Ears are for hearing."]
    ],
    terms: [{ t: "toes", d: "the small parts at the end of your foot" }, { t: "tongue", d: "the part in your mouth you taste with" }, { t: "head", d: "the top part of your body" }],
    extra: [
      ["How many eyes do you have?", "2", ["1", "3", "5"], "I have 2 eyes."],
      ["How many noses do you have?", "1", ["2", "3", "5"], "I have 1 nose."],
      ["How many hands do you have?", "2", ["1", "3", "5"], "I have 2 hands."],
      ["How many toes do you have?", "5", ["2", "3", "4"], "I have 5 toes on each foot."],
      ["How many mouths do you have?", "1", ["2", "3", "4"], "I have 1 mouth."],
      ["What do we see with?", "eyes", ["ears", "hands", "toes"], "We see with our eyes."],
      ["What do we hear with?", "ears", ["eyes", "legs", "head"], "We hear with our ears."],
      ["What do we taste with?", "tongue", ["hands", "ears", "eyes"], "We taste with our tongue."],
      ["What do we walk with?", "legs", ["ears", "eyes", "mouth"], "We walk with our legs."],
      ["Which word starts with H?", "head", ["eyes", "ears", "mouth"], "head starts with H."],
      ["Which word starts with M?", "mouth", ["head", "hand", "leg"], "mouth starts with M."],
      ["How many letters are in \"hand\"?", "4", ["3", "5", "6"], "h-a-n-d."],
      ["\"eyes\" starts with E.", true, "e-y-e-s."],
      ["\"nose\" starts with M.", false, "It starts with N."]
    ]
  });

  /* 15) Phonics: Rr and Ee — pages 70-74 */
  CFG.push({
    id: "p1-en-4-2", unit: U4, title: "Phonics: Rr and Ee",
    intro: "r for rabbit, e for egg. 🐰",
    cards: [
      { icon: "🔤", h: "The letters Rr and Ee (pages 70-74)", html: "<p style='font-size:1.6em;font-weight:800'>R r · E e</p>" },
      { icon: "🐰", h: "Words that start with Rr", html: "<p>🐰 rabbit · 🤖 robot · 🚀 rocket</p>" },
      { icon: "🥚", h: "Words that start with Ee", html: "<p>🍆 eggplant · 🥚 egg · 🐘 elephant · 💪 elbow · 🚪 enter</p>" }
    ],
    words: [["rabbit", "🐰"], ["robot", "🤖"], ["rocket", "🚀"], ["eggplant", "🍆"], ["egg", "🥚"], ["elephant", "🐘"], ["elbow", "💪"], ["enter", "🚪"]],
    letters: ["R", "E"],
    sentences: [
      ["The ______ can jump. 🐰", "rabbit", "Rabbit starts with r."],
      ["A ______ can fly to space. 🚀", "rocket", "Rocket starts with r."],
      ["A ______ is a machine. 🤖", "robot", "Robot starts with r."],
      ["I eat an ______ for breakfast. 🥚", "egg", "Egg starts with e."],
      ["The ______ is a very big animal. 🐘", "elephant", "Elephant starts with e."],
      ["My ______ bends my arm. 💪", "elbow", "Elbow starts with e."],
      ["The ______ is a purple vegetable. 🍆", "eggplant", "Eggplant starts with e."],
      ["Please ______ the room. 🚪", "enter", "Enter starts with e."]
    ],
    facts: [
      ["Rr and Ee are the letters on this page.", true, "Pages 70-74."],
      ["rabbit starts with R.", true, "r-a-b-b-i-t."],
      ["robot starts with R.", true, "r-o-b-o-t."],
      ["rocket starts with R.", true, "r-o-c-k-e-t."],
      ["egg starts with E.", true, "e-g-g."],
      ["elephant starts with E.", true, "e-l-e-p-h-a-n-t."],
      ["elbow starts with E.", true, "e-l-b-o-w."],
      ["rabbit starts with E.", false, "It starts with R."],
      ["The small letter of R is r.", true, "R r."],
      ["The small letter of E is e.", true, "E e."],
      ["An elephant is a small animal.", false, "An elephant is a big animal."],
      ["\"egg\" has 3 letters.", true, "e-g-g."]
    ],
    terms: [{ t: "R r", d: "the first letter of this lesson" }, { t: "E e", d: "the second letter of this lesson" }, { t: "elbow", d: "the part that bends your arm" }],
    extra: [
      ["Which word starts with R?", "rabbit", ["egg", "apple", "dog"], "Rabbit starts with R."],
      ["Which word starts with E?", "egg", ["rabbit", "sun", "cat"], "Egg starts with E."],
      ["Which word does NOT start with R?", "egg", ["rabbit", "robot", "rocket"], "Egg starts with E."],
      ["Which word does NOT start with E?", "rabbit", ["egg", "elephant", "elbow"], "Rabbit starts with R."],
      ["What is the first letter of \"rocket\"?", "R", ["E", "O", "C"], "rocket starts with R."],
      ["What is the last letter of \"egg\"?", "G", ["E", "A", "T"], "egg ends with g."],
      ["How many letters are in \"egg\"?", "3", ["2", "4", "5"], "e-g-g."],
      ["How many letters are in \"robot\"?", "5", ["4", "6", "3"], "r-o-b-o-t."],
      ["Which is the small letter of R?", "r", ["e", "n", "h"], "R r."],
      ["Which is the capital letter of e?", "E", ["e", "r", "c"], "E e."]
    ]
  });

  /* 16) My 5 Senses — pages 75-78 */
  CFG.push({
    id: "p1-en-4-3", unit: U4, title: "My 5 senses",
    intro: "I can see with my eyes. I can hear with my ears. 👀",
    cards: [
      { icon: "💬", h: "The dialog (page 75)", html: "<p>Aly: Hi, Omar!<br>Omar: Hi, Aly. Let's talk about our senses.<br>Aly: Great idea. Tell me — what can you see?<br>Omar: I can see the teacher and the desk.<br>Aly: Look! A flower!<br>Omar: Wow! I can see it with my eyes.<br>Aly: I can smell it with my nose. It smells nice!<br>Omar: I can hear the teacher with my ears.<br>Aly: I can touch the desk with my hands.</p>" },
      { icon: "👁️", h: "The five senses (page 76)", html: "<p>I can see with my eyes. · I can hear with my ears. · I can smell with my nose. · I can taste with my tongue. · I can touch with my hands.</p>" }
    ],
    words: [["eyes", "👀"], ["ears", "👂"], ["nose", "👃"], ["tongue", "👅"], ["hands", "🤲"], ["flower", "🌸"], ["desk", "🖥️"]],
    sentences: [
      ["I can ______ with my eyes. 👁️", "see", "Page 76: I can see with my eyes."],
      ["I can ______ with my ears. 👂", "hear", "Page 76: I can hear with my ears."],
      ["I can ______ with my nose. 👃", "smell", "Page 76: I can smell with my nose."],
      ["I can ______ with my tongue. 👅", "taste", "Page 76: I can taste with my tongue."],
      ["I can ______ with my hands. ✋", "touch", "Page 76: I can touch with my hands."],
      ["I see with my ______. 👀", "eyes", "Page 76."],
      ["I hear with my ______. 👂", "ears", "Page 76."],
      ["I smell with my ______. 👃", "nose", "Page 76."]
    ],
    facts: [
      ["I can see with my eyes.", true, "Page 76."],
      ["I can hear with my ears.", true, "Page 76."],
      ["I can smell with my nose.", true, "Page 76."],
      ["I can taste with my tongue.", true, "Page 76."],
      ["I can touch with my hands.", true, "Page 76."],
      ["I can see with my ears.", false, "We see with our eyes."],
      ["I can taste with my nose.", false, "We taste with our tongue."],
      ["The flower smells nice.", true, "Page 75."],
      ["Omar can see the teacher and the desk.", true, "Page 75."],
      ["Aly can touch the desk with his hands.", true, "Page 75."],
      ["We have five senses.", true, "See, hear, smell, taste, touch."],
      ["\"see\" starts with S.", true, "s-e-e."]
    ],
    terms: [{ t: "senses", d: "seeing, hearing, smelling, tasting, touching" }, { t: "smell", d: "to know a thing with your nose" }, { t: "taste", d: "to know a thing with your tongue" }],
    extra: [
      ["What do we use to see?", "eyes", ["ears", "nose", "hands"], "We see with our eyes."],
      ["What do we use to hear?", "ears", ["eyes", "tongue", "hands"], "We hear with our ears."],
      ["What do we use to smell?", "nose", ["eyes", "ears", "hands"], "We smell with our nose."],
      ["What do we use to taste?", "tongue", ["nose", "ears", "eyes"], "We taste with our tongue."],
      ["What do we use to touch?", "hands", ["eyes", "nose", "ears"], "We touch with our hands."],
      ["How many senses do we have?", "5", ["2", "3", "4"], "We have five senses."],
      ["Which word starts with S?", "see", ["hear", "touch", "nose"], "see starts with S."],
      ["Which word starts with T?", "touch", ["see", "hear", "smell"], "touch starts with T."],
      ["Which word starts with H?", "hear", ["see", "smell", "taste"], "hear starts with H."],
      ["How many letters are in \"see\"?", "3", ["2", "4", "5"], "s-e-e."],
      ["How many letters are in \"touch\"?", "5", ["4", "6", "3"], "t-o-u-c-h."],
      ["\"nose\" starts with N.", true, "n-o-s-e."],
      ["\"taste\" starts with D.", false, "It starts with T."],
      ["We smell a flower with our ______.", "nose", ["ears", "eyes", "feet"], "We smell with our nose."]
    ]
  });

  /* 17) Phonics: Cc and Kk — pages 79-83 */
  CFG.push({
    id: "p1-en-4-4", unit: U4, title: "Phonics: Cc and Kk",
    intro: "c for cake, k for kite. 🎂",
    cards: [
      { icon: "🔤", h: "The letters Cc and Kk (pages 79-83)", html: "<p style='font-size:1.6em;font-weight:800'>C c · K k</p>" },
      { icon: "🎂", h: "Words that start with Cc", html: "<p>🎂 cake · 🥕 carrot · 🥤 cup · 🚗 car</p>" },
      { icon: "🪁", h: "Words that start with Kk", html: "<p>🦘 kangaroo · 🍳 kitchen · 🪁 kite</p>" }
    ],
    words: [["cake", "🎂"], ["carrot", "🥕"], ["cup", "🥤"], ["car", "🚗"], ["kangaroo", "🦘"], ["kitchen", "🍳"], ["kite", "🪁"]],
    letters: ["C", "K"],
    sentences: [
      ["I eat ______ on my birthday. 🎂", "cake", "Cake starts with c."],
      ["A ______ is orange. 🥕", "carrot", "Carrot starts with c."],
      ["I drink milk from a ______. 🥤", "cup", "Cup starts with c."],
      ["My father drives a ______. 🚗", "car", "Car starts with c."],
      ["A ______ jumps high. 🦘", "kangaroo", "Kangaroo starts with k."],
      ["My mother cooks in the ______. 🍳", "kitchen", "Kitchen starts with k."],
      ["I fly a ______ in the wind. 🪁", "kite", "Kite starts with k."]
    ],
    facts: [
      ["Cc and Kk are the letters on this page.", true, "Pages 79-83."],
      ["cake starts with C.", true, "c-a-k-e."],
      ["carrot starts with C.", true, "c-a-r-r-o-t."],
      ["cup starts with C.", true, "c-u-p."],
      ["kite starts with K.", true, "k-i-t-e."],
      ["kangaroo starts with K.", true, "k-a-n-g-a-r-o-o."],
      ["cake starts with K.", false, "It starts with C."],
      ["The small letter of C is c.", true, "C c."],
      ["The small letter of K is k.", true, "K k."],
      ["A kangaroo can jump.", true, "Kangaroos jump."],
      ["We cook in the kitchen.", true, "The kitchen is for cooking."],
      ["\"car\" has 3 letters.", true, "c-a-r."]
    ],
    terms: [{ t: "C c", d: "the first letter of this lesson" }, { t: "K k", d: "the second letter of this lesson" }, { t: "kitchen", d: "the room where we cook" }],
    extra: [
      ["Which word starts with C?", "cake", ["kite", "apple", "dog"], "Cake starts with C."],
      ["Which word starts with K?", "kite", ["cake", "car", "cup"], "Kite starts with K."],
      ["Which word does NOT start with C?", "kangaroo", ["cake", "carrot", "cup"], "Kangaroo starts with K."],
      ["Which word does NOT start with K?", "car", ["kite", "kitchen", "kangaroo"], "Car starts with C."],
      ["What is the first letter of \"carrot\"?", "C", ["K", "A", "R"], "carrot starts with C."],
      ["What is the last letter of \"cake\"?", "E", ["C", "A", "K"], "cake ends with e."],
      ["How many letters are in \"cup\"?", "3", ["2", "4", "5"], "c-u-p."],
      ["How many letters are in \"kite\"?", "4", ["3", "5", "6"], "k-i-t-e."],
      ["Which is the small letter of C?", "c", ["k", "e", "a"], "C c."],
      ["Which is the capital letter of k?", "K", ["k", "c", "x"], "K k."]
    ]
  });

  /* 18) Welcome to the Farm — pages 86-88 */
  CFG.push({
    id: "p1-en-5-1", unit: U5, title: "Welcome to the Farm",
    intro: "The cow is big. The duck is small. 🐄",
    cards: [
      { icon: "💬", h: "The dialog (page 85)", html: "<p>Look at the cow! Wow! The cow is big! And look at the duck! The duck is small.<br>Do you see the horse? Yes! The horse is big, too.<br>What about the chicken? The chicken is small.<br>I love farm animals!</p>" },
      { icon: "🐄", h: "Farm animals (page 86)", html: "<p>🐄 cow · 🦆 duck · 🐎 horse · 🐔 chicken</p><p>The chicken is small.</p>" }
    ],
    words: [["cow", "🐄"], ["duck", "🦆"], ["horse", "🐎"], ["chicken", "🐔"], ["big", "🐘"], ["small", "🐜"], ["farm", "🏡"], ["animals", "🐾"]],
    sentences: [
      ["The cow is ______. 🐄", "big", "Page 88: The cow is big."],
      ["The duck is ______. 🦆", "small", "Page 88: The duck is small."],
      ["The horse is ______. 🐎", "big", "Page 88: The horse is big."],
      ["The chicken is ______. 🐔", "small", "Page 88: The chicken is small."],
      ["We see animals on the ______. 🏡", "farm", "The lesson is Welcome to the Farm."],
      ["I love farm ______. 🐾", "animals", "Page 85: I love farm animals!"]
    ],
    facts: [
      ["The cow is big.", true, "Page 85."],
      ["The duck is small.", true, "Page 85."],
      ["The horse is big.", true, "Page 85."],
      ["The chicken is small.", true, "Page 85."],
      ["The cow is small.", false, "The cow is big."],
      ["The chicken is big.", false, "The chicken is small."],
      ["A cow lives on a farm.", true, "Farm animals."],
      ["A duck lives on a farm.", true, "Farm animals."],
      ["\"cow\" starts with C.", true, "c-o-w."],
      ["\"duck\" starts with D.", true, "d-u-c-k."],
      ["\"horse\" starts with H.", true, "h-o-r-s-e."],
      ["\"chicken\" starts with S.", false, "It starts with C."]
    ],
    terms: [{ t: "big", d: "not small" }, { t: "small", d: "not big" }, { t: "farm", d: "a place with animals and plants" }],
    extra: [
      ["Which animal is big?", "cow", ["duck", "chicken", "cat"], "The cow is big."],
      ["Which animal is small?", "duck", ["cow", "horse", "elephant"], "The duck is small."],
      ["Which animal says moo?", "cow", ["duck", "chicken", "horse"], "A cow says moo."],
      ["Which animal says quack?", "duck", ["cow", "horse", "chicken"], "A duck says quack."],
      ["Which word starts with C?", "cow", ["duck", "horse", "farm"], "cow starts with C."],
      ["Which word starts with H?", "horse", ["cow", "duck", "chicken"], "horse starts with H."],
      ["Which word starts with F?", "farm", ["cow", "duck", "horse"], "farm starts with F."],
      ["How many letters are in \"cow\"?", "3", ["2", "4", "5"], "c-o-w."],
      ["How many letters are in \"duck\"?", "4", ["3", "5", "6"], "d-u-c-k."],
      ["\"chicken\" starts with C.", true, "c-h-i-c-k-e-n."],
      ["\"small\" starts with S.", true, "s-m-a-l-l."],
      ["\"big\" starts with P.", false, "It starts with B."],
      ["The opposite of big is ______.", "small", ["tall", "long", "fast"], "Big and small are opposites."],
      ["Which animal gives us milk?", "cow", ["duck", "chicken", "cat"], "A cow gives us milk."]
    ]
  });

  /* 19) Phonics: Mm and Gg — pages 89-93 */
  CFG.push({
    id: "p1-en-5-2", unit: U5, title: "Phonics: Mm and Gg",
    intro: "m for moon, g for goat. 🌙",
    cards: [
      { icon: "🔤", h: "The letters Mm and Gg (pages 89-93)", html: "<p style='font-size:1.6em;font-weight:800'>M m · G g</p>" },
      { icon: "🌙", h: "Words that start with Mm", html: "<p>🌙 moon · 🐒 monkey · 🥛 milk · 🥭 mango · 🐭 mouse</p>" },
      { icon: "🐐", h: "Words that start with Gg", html: "<p>🎸 guitar · 🍇 grapes · 🐐 goat · 👧 girl · 🧤 gloves</p>" }
    ],
    words: [["moon", "🌙"], ["monkey", "🐒"], ["milk", "🥛"], ["mango", "🥭"], ["mouse", "🐭"], ["guitar", "🎸"], ["grapes", "🍇"], ["goat", "🐐"], ["girl", "👧"], ["gloves", "🧤"]],
    letters: ["M", "G"],
    sentences: [
      ["The ______ is in the sky at night. 🌙", "moon", "Moon starts with m."],
      ["I drink ______. 🥛", "milk", "Milk starts with m."],
      ["A ______ likes bananas. 🐒", "monkey", "Monkey starts with m."],
      ["A ______ is a small animal. 🐭", "mouse", "Mouse starts with m."],
      ["I play the ______. 🎸", "guitar", "Guitar starts with g."],
      ["A ______ eats grass. 🐐", "goat", "Goat starts with g."],
      ["I eat ______. 🍇", "grapes", "Grapes start with g."],
      ["My hands are warm in my ______. 🧤", "gloves", "Gloves start with g."]
    ],
    facts: [
      ["Mm and Gg are the letters on this page.", true, "Pages 89-93."],
      ["moon starts with M.", true, "m-o-o-n."],
      ["milk starts with M.", true, "m-i-l-k."],
      ["monkey starts with M.", true, "m-o-n-k-e-y."],
      ["guitar starts with G.", true, "g-u-i-t-a-r."],
      ["goat starts with G.", true, "g-o-a-t."],
      ["grapes start with G.", true, "g-r-a-p-e-s."],
      ["moon starts with G.", false, "It starts with M."],
      ["The small letter of M is m.", true, "M m."],
      ["The small letter of G is g.", true, "G g."],
      ["A monkey likes bananas.", true, "Monkeys eat fruit."],
      ["\"milk\" has 4 letters.", true, "m-i-l-k."]
    ],
    terms: [{ t: "M m", d: "the first letter of this lesson" }, { t: "G g", d: "the second letter of this lesson" }, { t: "goat", d: "a farm animal with horns" }],
    extra: [
      ["Which word starts with M?", "moon", ["goat", "apple", "sun"], "Moon starts with M."],
      ["Which word starts with G?", "goat", ["moon", "milk", "mouse"], "Goat starts with G."],
      ["Which word does NOT start with M?", "grapes", ["moon", "milk", "mouse"], "Grapes start with G."],
      ["Which word does NOT start with G?", "monkey", ["guitar", "goat", "gloves"], "Monkey starts with M."],
      ["What is the first letter of \"mango\"?", "M", ["G", "A", "N"], "mango starts with M."],
      ["What is the last letter of \"moon\"?", "N", ["M", "O", "E"], "moon ends with n."],
      ["How many letters are in \"milk\"?", "4", ["3", "5", "6"], "m-i-l-k."],
      ["How many letters are in \"goat\"?", "4", ["3", "5", "6"], "g-o-a-t."],
      ["Which is the small letter of M?", "m", ["g", "n", "w"], "M m."],
      ["Which is the capital letter of g?", "G", ["g", "q", "j"], "G g."]
    ]
  });

  /* 20) Numbers from 6 to 10 — pages 94-97 */
  CFG.push({
    id: "p1-en-5-3", unit: U5, title: "Numbers From 6 to 10",
    intro: "Count the farm animals: 6, 7, 8, 9, 10. 🔢",
    cards: [
      { icon: "💬", h: "The dialog (page 94)", html: "<p>Sara: Hi, Tamer!<br>Tamer: Hi, Sara!<br>Sara: How many horses can you see?<br>Tamer: I can see 7 horses!<br>Sara: Let's count the ducks.<br>Tamer: Okay! 1, 2, 3, 4, 5, 6, 7, 8, and 9. There are 9 ducks!<br>Sara: That's a lot of animals!<br>Tamer: Counting farm animals is fun.</p>" },
      { icon: "🔢", h: "Numbers on the page (page 95)", html: "<p>6 · 7 · 8 · 9 · 10</p><p>I can see 6 ducks. · I can see 7 birds. · I can see 8 pens. · I can see 10 stars.</p>" }
    ],
    words: [["six", "6️⃣"], ["seven", "7️⃣"], ["eight", "8️⃣"], ["nine", "9️⃣"], ["ten", "🔟"], ["horses", "🐎"], ["ducks", "🦆"], ["stars", "⭐"]],
    sentences: [
      ["I can see ______ horses. 🐎", "7", "Page 94: I can see 7 horses!"],
      ["There are ______ ducks. 🦆", "9", "Page 94: There are 9 ducks!"],
      ["I can see ______ ducks. 🦆", "6", "Page 96: I can see 6 ducks."],
      ["I can see ______ birds. 🐦", "7", "Page 96: I can see 7 birds."],
      ["I can see ______ stars. ⭐", "10", "Page 96: I can see 10 stars."],
      ["I can see ______ pens. ✏️", "8", "Page 96: I can see 8 pens."]
    ],
    facts: [
      ["Tamer can see 7 horses.", true, "Page 94."],
      ["There are 9 ducks.", true, "Page 94."],
      ["The numbers in this lesson are 6, 7, 8, 9, 10.", true, "Pages 94-97."],
      ["Counting farm animals is fun.", true, "Page 94."],
      ["There are 6 ducks on page 96.", true, "Page 96."],
      ["There are 10 stars on page 96.", true, "Page 96."],
      ["There are 9 horses.", false, "There are 7 horses."],
      ["\"six\" is the number 6.", true, "6 = six."],
      ["\"ten\" is the number 9.", false, "Ten is 10."],
      ["After 7 comes 8.", true, "7, 8."],
      ["After 9 comes 10.", true, "9, 10."],
      ["\"eight\" has 5 letters.", true, "e-i-g-h-t."]
    ],
    terms: [{ t: "six", d: "the number 6" }, { t: "eight", d: "the number 8" }, { t: "ten", d: "the number 10" }],
    extra: [
      ["How many is 🐎🐎🐎🐎🐎🐎?", "6", ["5", "7", "8"], "Six horses."],
      ["How many is ⭐⭐⭐⭐⭐⭐⭐?", "7", ["6", "8", "9"], "Seven stars."],
      ["How many is 🦆🦆🦆🦆🦆🦆🦆🦆?", "8", ["7", "9", "10"], "Eight ducks."],
      ["How many is 🔟?", "10", ["9", "8", "6"], "Ten."],
      ["What comes after 6?", "7", ["5", "8", "9"], "6, 7."],
      ["What comes after 8?", "9", ["7", "10", "6"], "8, 9."],
      ["What comes before 10?", "9", ["8", "7", "6"], "9, 10."],
      ["Which word is the number 7?", "seven", ["six", "eight", "nine"], "7 is seven."],
      ["Which word is the number 9?", "nine", ["seven", "ten", "six"], "9 is nine."],
      ["Which word is the number 10?", "ten", ["nine", "eight", "seven"], "10 is ten."],
      ["\"six\" starts with S.", true, "s-i-x."],
      ["\"ten\" starts with T.", true, "t-e-n."],
      ["\"seven\" starts with S.", true, "s-e-v-e-n."],
      ["\"nine\" starts with M.", false, "It starts with N."]
    ]
  });

  /* 21) Phonics: Oo and Ff — pages 98-102 */
  CFG.push({
    id: "p1-en-5-4", unit: U5, title: "Phonics: Oo and Ff",
    intro: "o for octopus, f for fish. 🐙",
    cards: [
      { icon: "🔤", h: "The letters Oo and Ff (pages 98-102)", html: "<p style='font-size:1.6em;font-weight:800'>O o · F f</p>" },
      { icon: "🐙", h: "Words that start with Oo", html: "<p>🐙 octopus · ⬆️ on · 🦩 ostrich · 🫒 olive</p>" },
      { icon: "🦊", h: "Words that start with Ff", html: "<p>🦊 fox · 🐟 fish · 🍴 fork · 🐸 frog</p>" }
    ],
    words: [["octopus", "🐙"], ["on", "⬆️"], ["ostrich", "🦩"], ["olive", "🫒"], ["fox", "🦊"], ["fish", "🐟"], ["fork", "🍴"], ["frog", "🐸"]],
    letters: ["O", "F"],
    sentences: [
      ["The ______ has eight arms. 🐙", "octopus", "Octopus starts with o."],
      ["The book is ______ the table. ⬆️", "on", "On starts with o."],
      ["The ______ is a big bird. 🦩", "ostrich", "Ostrich starts with o."],
      ["An ______ is a small green fruit. 🫒", "olive", "Olive starts with o."],
      ["The ______ is orange. 🦊", "fox", "Fox starts with f."],
      ["The ______ can swim. 🐟", "fish", "Fish starts with f."],
      ["I eat with a ______. 🍴", "fork", "Fork starts with f."],
      ["The ______ can jump. 🐸", "frog", "Frog starts with f."]
    ],
    facts: [
      ["Oo and Ff are the letters on this page.", true, "Pages 98-102."],
      ["octopus starts with O.", true, "o-c-t-o-p-u-s."],
      ["on starts with O.", true, "o-n."],
      ["ostrich starts with O.", true, "o-s-t-r-i-c-h."],
      ["fox starts with F.", true, "f-o-x."],
      ["fish starts with F.", true, "f-i-s-h."],
      ["fork starts with F.", true, "f-o-r-k."],
      ["frog starts with O.", false, "It starts with F."],
      ["The small letter of O is o.", true, "O o."],
      ["The small letter of F is f.", true, "F f."],
      ["An octopus has eight arms.", true, "An octopus has 8 arms."],
      ["\"fish\" has 4 letters.", true, "f-i-s-h."]
    ],
    terms: [{ t: "O o", d: "the first letter of this lesson" }, { t: "F f", d: "the second letter of this lesson" }, { t: "octopus", d: "a sea animal with eight arms" }],
    extra: [
      ["Which word starts with O?", "octopus", ["fish", "apple", "dog"], "Octopus starts with O."],
      ["Which word starts with F?", "fish", ["octopus", "on", "olive"], "Fish starts with F."],
      ["Which word does NOT start with O?", "fox", ["octopus", "on", "olive"], "Fox starts with F."],
      ["Which word does NOT start with F?", "ostrich", ["fox", "fish", "fork"], "Ostrich starts with O."],
      ["What is the first letter of \"frog\"?", "F", ["O", "R", "G"], "frog starts with F."],
      ["What is the last letter of \"fish\"?", "H", ["F", "I", "S"], "fish ends with h."],
      ["How many letters are in \"fox\"?", "3", ["2", "4", "5"], "f-o-x."],
      ["How many letters are in \"octopus\"?", "7", ["6", "8", "5"], "o-c-t-o-p-u-s."],
      ["Which is the small letter of O?", "o", ["f", "a", "e"], "O o."],
      ["Which is the capital letter of f?", "F", ["f", "e", "t"], "F f."]
    ]
  });

  /* 22) Welcome to the Jungle — pages 104-107 */
  CFG.push({
    id: "p1-en-6-1", unit: U6, title: "Welcome to the Jungle",
    intro: "Look! A lion! A tiger has 4 legs. 🦁",
    cards: [
      { icon: "💬", h: "The dialog (page 104)", html: "<p>Omar: Look! What's this?<br>Leila: It's a lion!<br>Omar: How many lions can you see?<br>Leila: I can see 2 lions!<br>Omar: How many legs does a tiger have?<br>Leila: A tiger has 4 legs.<br>Omar: Where is the monkey?<br>Leila: The monkey is in the tree!<br>Omar: I see an elephant and a giraffe too!<br>Leila: And look! There is a snake on the ground!<br>Both: We love the jungle!</p>" },
      { icon: "🦁", h: "Jungle animals (page 105)", html: "<p>🦁 lion · 🐯 tiger · 🐒 monkey · 🐘 elephant · 🦒 giraffe · 🐍 snake</p>" }
    ],
    words: [["lion", "🦁"], ["tiger", "🐯"], ["monkey", "🐒"], ["elephant", "🐘"], ["giraffe", "🦒"], ["snake", "🐍"], ["jungle", "🌴"], ["legs", "🦵"]],
    sentences: [
      ["What's this? It's a ______! 🦁", "lion", "Page 104."],
      ["I can see 2 ______. 🦁", "lions", "Page 104: I can see 2 lions!"],
      ["A ______ has 4 legs. 🐯", "tiger", "Page 104: A tiger has 4 legs."],
      ["The ______ is in the tree. 🐒", "monkey", "Page 104: The monkey is in the tree!"],
      ["There is a ______ on the ground. 🐍", "snake", "Page 104."],
      ["I see an ______ and a giraffe. 🐘", "elephant", "Page 104."],
      ["The ______ has a long neck. 🦒", "giraffe", "A giraffe has a long neck."],
      ["We love the ______. 🌴", "jungle", "Page 104: We love the jungle!"]
    ],
    facts: [
      ["A tiger has 4 legs.", true, "Page 104."],
      ["The monkey is in the tree.", true, "Page 104."],
      ["There is a snake on the ground.", true, "Page 104."],
      ["Leila can see 2 lions.", true, "Page 104."],
      ["A tiger has 2 legs.", false, "A tiger has 4 legs."],
      ["The monkey is under the table.", false, "The monkey is in the tree."],
      ["An elephant is a jungle animal.", true, "Page 105."],
      ["A giraffe has a long neck.", true, "Giraffes have long necks."],
      ["\"lion\" starts with L.", true, "l-i-o-n."],
      ["\"tiger\" starts with T.", true, "t-i-g-e-r."],
      ["\"monkey\" starts with M.", true, "m-o-n-k-e-y."],
      ["\"snake\" starts with N.", false, "It starts with S."]
    ],
    terms: [{ t: "jungle", d: "a big forest with many animals" }, { t: "giraffe", d: "a tall animal with a long neck" }, { t: "ground", d: "the floor of the earth" }],
    extra: [
      ["Which animal has a long neck?", "giraffe", ["lion", "tiger", "snake"], "A giraffe has a long neck."],
      ["Which animal is very big and grey?", "elephant", ["monkey", "snake", "tiger"], "An elephant is big and grey."],
      ["Which animal is in the tree?", "monkey", ["lion", "elephant", "snake"], "The monkey is in the tree."],
      ["How many legs does a tiger have?", "4", ["2", "3", "6"], "A tiger has 4 legs."],
      ["Which word starts with L?", "lion", ["tiger", "monkey", "snake"], "lion starts with L."],
      ["Which word starts with G?", "giraffe", ["lion", "tiger", "snake"], "giraffe starts with G."],
      ["Which word starts with E?", "elephant", ["lion", "monkey", "tiger"], "elephant starts with E."],
      ["How many letters are in \"lion\"?", "4", ["3", "5", "6"], "l-i-o-n."],
      ["How many letters are in \"tiger\"?", "5", ["4", "6", "7"], "t-i-g-e-r."],
      ["\"monkey\" starts with M.", true, "m-o-n-k-e-y."],
      ["\"snake\" starts with S.", true, "s-n-a-k-e."],
      ["\"lion\" starts with T.", false, "It starts with L."],
      ["Which animal is the king of the jungle?", "lion", ["frog", "duck", "hen"], "The lion is called the king of the jungle."],
      ["The snake is on the ______.", "ground", ["tree", "desk", "board"], "Page 104: a snake on the ground."]
    ]
  });

  /* 23) Phonics: Bb and Ll — pages 108-112 */
  CFG.push({
    id: "p1-en-6-2", unit: U6, title: "Phonics: Bb and Ll",
    intro: "b for ball, l for lion. ⚽",
    cards: [
      { icon: "🔤", h: "The letters Bb and Ll (pages 108-112)", html: "<p style='font-size:1.6em;font-weight:800'>B b · L l</p>" },
      { icon: "⚽", h: "Words that start with Bb", html: "<p>🐦 bird · 👦 boy · ⚽ ball · 🍌 banana · 🚲 bike</p>" },
      { icon: "🦁", h: "Words that start with Ll", html: "<p>💡 lamp · 🍋 lemon · 🦁 lion · 🍃 leaf · 🍱 lunch</p>" }
    ],
    words: [["bird", "🐦"], ["boy", "👦"], ["ball", "⚽"], ["banana", "🍌"], ["bike", "🚲"], ["lamp", "💡"], ["lemon", "🍋"], ["lion", "🦁"], ["leaf", "🍃"], ["lunch", "🍱"]],
    letters: ["B", "L"],
    sentences: [
      ["The ______ can fly. 🐦", "bird", "Bird starts with b."],
      ["The ______ plays with a ball. 👦", "boy", "Boy starts with b."],
      ["I play with a ______. ⚽", "ball", "Ball starts with b."],
      ["A ______ is yellow. 🍌", "banana", "Banana starts with b."],
      ["I ride my ______. 🚲", "bike", "Bike starts with b."],
      ["The ______ gives light. 💡", "lamp", "Lamp starts with l."],
      ["A ______ is yellow and sour. 🍋", "lemon", "Lemon starts with l."],
      ["The ______ is in the jungle. 🦁", "lion", "Lion starts with l."]
    ],
    facts: [
      ["Bb and Ll are the letters on this page.", true, "Pages 108-112."],
      ["bird starts with B.", true, "b-i-r-d."],
      ["ball starts with B.", true, "b-a-l-l."],
      ["banana starts with B.", true, "b-a-n-a-n-a."],
      ["lamp starts with L.", true, "l-a-m-p."],
      ["lemon starts with L.", true, "l-e-m-o-n."],
      ["lion starts with L.", true, "l-i-o-n."],
      ["bird starts with L.", false, "It starts with B."],
      ["The small letter of B is b.", true, "B b."],
      ["The small letter of L is l.", true, "L l."],
      ["A lemon is sweet like sugar.", false, "A lemon is sour."],
      ["\"ball\" has 4 letters.", true, "b-a-l-l."]
    ],
    terms: [{ t: "B b", d: "the first letter of this lesson" }, { t: "L l", d: "the second letter of this lesson" }, { t: "lunch", d: "the meal we eat in the middle of the day" }],
    extra: [
      ["Which word starts with B?", "banana", ["lamp", "lion", "apple"], "Banana starts with B."],
      ["Which word starts with L?", "lemon", ["bird", "ball", "boy"], "Lemon starts with L."],
      ["Which word does NOT start with B?", "lion", ["bird", "ball", "bike"], "Lion starts with L."],
      ["Which word does NOT start with L?", "ball", ["lamp", "lemon", "leaf"], "Ball starts with B."],
      ["What is the first letter of \"bike\"?", "B", ["L", "I", "K"], "bike starts with B."],
      ["What is the last letter of \"ball\"?", "L", ["B", "A", "T"], "ball ends with l."],
      ["How many letters are in \"bird\"?", "4", ["3", "5", "6"], "b-i-r-d."],
      ["How many letters are in \"lemon\"?", "5", ["4", "6", "3"], "l-e-m-o-n."],
      ["Which is the small letter of B?", "b", ["l", "d", "p"], "B b."],
      ["Which is the capital letter of l?", "L", ["l", "i", "t"], "L l."]
    ]
  });

  /* 24) My Pets — pages 113-116 */
  CFG.push({
    id: "p1-en-6-3", unit: U6, title: "My Pets",
    intro: "Where is the cat? The cat is under the chair. 🐈",
    cards: [
      { icon: "💬", h: "The dialog (page 113)", html: "<p>Ali: Look! The cat is on my leg!<br>Ali: Where is the dog?<br>Ali: The dog is on the couch.<br>Ali: What about the bird?<br>Ali: The bird is in the cage.<br>Ali: And the turtle?<br>Ali: Hmm... The turtle is under the table!<br>Ali: I love pets!<br>Friend: Me too!</p>" },
      { icon: "🐢", h: "Pets and where they are (page 114)", html: "<p>🐈 cat · 🐶 dog · 🐦 bird · 🐢 turtle</p><p><b>in · on · under</b><br>Where is the dog? The dog is on the couch.<br>Where is the cat? The cat is under the chair.<br>Where is the bird? The bird is in the cage.</p>" }
    ],
    words: [["cat", "🐈"], ["dog", "🐶"], ["bird", "🐦"], ["turtle", "🐢"], ["in", "📥"], ["on", "⬆️"], ["under", "⬇️"], ["pets", "🐾"]],
    sentences: [
      ["The ______ is on my leg. 🐈", "cat", "Page 113."],
      ["The ______ is on the couch. 🐶", "dog", "Page 113."],
      ["The ______ is in the cage. 🐦", "bird", "Page 113."],
      ["The ______ is under the table. 🐢", "turtle", "Page 113."],
      ["The cat is ______ the chair.", "under", "Page 114: The cat is under the chair."],
      ["The dog is ______ the couch.", "on", "Page 114."],
      ["The bird is ______ the cage.", "in", "Page 114."],
      ["I love ______. 🐾", "pets", "Page 113: I love pets!"]
    ],
    facts: [
      ["The cat is under the chair.", true, "Page 114."],
      ["The dog is on the couch.", true, "Page 114."],
      ["The bird is in the cage.", true, "Page 114."],
      ["The turtle is under the table.", true, "Page 113."],
      ["The dog is under the chair.", false, "The dog is on the couch."],
      ["The bird is under the cage.", false, "The bird is in the cage."],
      ["A cat is a pet.", true, "Page 116: pets."],
      ["A dog is a pet.", true, "Page 116."],
      ["A turtle is a pet.", true, "Page 116."],
      ["\"cat\" starts with C.", true, "c-a-t."],
      ["\"dog\" starts with D.", true, "d-o-g."],
      ["\"bird\" starts with B.", true, "b-i-r-d."]
    ],
    terms: [{ t: "on", d: "above and touching" }, { t: "under", d: "below something" }, { t: "in", d: "inside something" }],
    extra: [
      ["Where is the bird?", "in the cage", ["on the couch", "under the table", "on the chair"], "Page 114: The bird is in the cage."],
      ["Where is the dog?", "on the couch", ["in the cage", "under the table", "in the box"], "Page 114: The dog is on the couch."],
      ["Where is the cat?", "under the chair", ["on the couch", "in the cage", "on the table"], "Page 114: The cat is under the chair."],
      ["Where is the turtle?", "under the table", ["in the cage", "on the couch", "on the chair"], "Page 113: The turtle is under the table."],
      ["Which one is a pet?", "cat", ["lion", "tiger", "elephant"], "A cat is a pet."],
      ["Which word starts with T?", "turtle", ["cat", "dog", "bird"], "turtle starts with T."],
      ["Which word starts with B?", "bird", ["cat", "dog", "turtle"], "bird starts with B."],
      ["How many letters are in \"cat\"?", "3", ["2", "4", "5"], "c-a-t."],
      ["How many letters are in \"turtle\"?", "6", ["5", "7", "4"], "t-u-r-t-l-e."],
      ["\"dog\" starts with D.", true, "d-o-g."],
      ["\"bird\" starts with P.", false, "It starts with B."],
      ["Which word is a place for a bird?", "cage", ["table", "chair", "couch"], "The bird is in the cage."],
      ["The cat is ______ the chair (below it).", "under", ["on", "in", "over"], "Under means below."],
      ["The dog is ______ the couch (on top of it).", "on", ["under", "in", "behind"], "On means on top of."]
    ]
  });

  /* 25) Phonics: Uu and Jj — pages 117-121 */
  CFG.push({
    id: "p1-en-6-4", unit: U6, title: "Phonics: Uu and Jj",
    intro: "u for umbrella, j for jam. ☂️",
    cards: [
      { icon: "🔤", h: "The letters Uu and Jj (pages 117-121)", html: "<p style='font-size:1.6em;font-weight:800'>U u · J j</p>" },
      { icon: "☂️", h: "Words that start with Uu", html: "<p>⤴️ up · 🔓 unlock · ☂️ umbrella · ⬇️ under</p>" },
      { icon: "🍓", h: "Words that start with Jj", html: "<p>🍓 jam · 🧥 jacket · 🫙 jar · 🪼 jellyfish · 👖 jeans</p>" }
    ],
    words: [["up", "⤴️"], ["unlock", "🔓"], ["umbrella", "☂️"], ["under", "⬇️"], ["jam", "🍓"], ["jacket", "🧥"], ["jar", "🫙"], ["jellyfish", "🪼"], ["jeans", "👖"]],
    letters: ["U", "J"],
    sentences: [
      ["I go ______ the stairs. ⤴️", "up", "Up starts with u."],
      ["Please ______ the door. 🔓", "unlock", "Unlock starts with u."],
      ["I take my ______ when it rains. ☂️", "umbrella", "Umbrella starts with u."],
      ["The cat is ______ the table. ⬇️", "under", "Under starts with u."],
      ["I like ______ on my bread. 🍓", "jam", "Jam starts with j."],
      ["I wear a ______ when it is cold. 🧥", "jacket", "Jacket starts with j."],
      ["The ______ is in the sea. 🪼", "jellyfish", "Jellyfish starts with j."],
      ["I wear ______. 👖", "jeans", "Jeans start with j."]
    ],
    facts: [
      ["Uu and Jj are the letters on this page.", true, "Pages 117-121."],
      ["up starts with U.", true, "u-p."],
      ["unlock starts with U.", true, "u-n-l-o-c-k."],
      ["umbrella starts with U.", true, "u-m-b-r-e-l-l-a."],
      ["jam starts with J.", true, "j-a-m."],
      ["jacket starts with J.", true, "j-a-c-k-e-t."],
      ["jar starts with J.", true, "j-a-r."],
      ["jam starts with U.", false, "It starts with J."],
      ["The small letter of U is u.", true, "U u."],
      ["The small letter of J is j.", true, "J j."],
      ["We use an umbrella in the rain.", true, "An umbrella keeps us dry."],
      ["\"jar\" has 3 letters.", true, "j-a-r."]
    ],
    terms: [{ t: "U u", d: "the first letter of this lesson" }, { t: "J j", d: "the second letter of this lesson" }, { t: "unlock", d: "to open a lock" }],
    extra: [
      ["Which word starts with U?", "umbrella", ["jam", "apple", "dog"], "Umbrella starts with U."],
      ["Which word starts with J?", "jam", ["up", "under", "unlock"], "Jam starts with J."],
      ["Which word does NOT start with U?", "jar", ["up", "unlock", "under"], "Jar starts with J."],
      ["Which word does NOT start with J?", "up", ["jam", "jacket", "jar"], "Up starts with U."],
      ["What is the first letter of \"jeans\"?", "J", ["U", "E", "N"], "jeans starts with J."],
      ["What is the last letter of \"jam\"?", "M", ["J", "A", "N"], "jam ends with m."],
      ["How many letters are in \"up\"?", "2", ["1", "3", "4"], "u-p."],
      ["How many letters are in \"jar\"?", "3", ["2", "4", "5"], "j-a-r."],
      ["Which is the small letter of U?", "u", ["j", "n", "v"], "U u."],
      ["Which is the capital letter of j?", "J", ["j", "g", "i"], "J j."]
    ]
  });

  /* 26) Review 2 — pages 122-125 */
  CFG.push({
    id: "p1-en-6-5", unit: U6, title: "Review 2",
    intro: "Review of Units 4 to 6: senses, animals, counting and letters. 🏆",
    cards: [
      { icon: "🏆", h: "Review 2 (pages 122-125)", html: "<p>1 Check ✔ the correct beginning letter.<br>2 Look at the picture, name it, then write its beginning letter.<br>3 Match each sense to its body part.<br>4 Color the squares red if it's a jungle animal and green if it's a pet.<br>5 Circle what we get from these farm animals.<br>6 Count the fruits and match them to the correct number.<br>7 Count and circle the correct number.<br>8 Match the picture to its beginning letter.<br>9 Write the beginning letter.</p>" },
      { icon: "🔤", h: "Letters in the review", html: "<p>Aa · Bb · Cc · Ee · Ff · Gg · Jj · Kk · Ll · Mm · Oo · Rr · Uu</p>" },
      { icon: "🧩", h: "The pictures in the review (pages 122-125)", html: "<p>🧥 sweater · ☂️ umbrella · 🍋 lemons · 🚲 bike · 🐸 frog · 🦩 ostrich · 🫒 olive · 👦 boy · 🐟 fish · 🪑 desk · 💡 bulb · 🪼 jellyfish · 🐐 goat · 🌙 moon · 🎂 cake · 🤴 king · 🥚 egg · 🚀 rocket · 🐜 ant · 🤖 robot · 🥭 mango · 🥕 carrot · 🧤 gloves · 🦘 kangaroo</p>" }
    ],
    words: [["umbrella", "☂️"], ["boy", "👦"], ["fish", "🐟"], ["egg", "🥚"], ["cake", "🎂"], ["moon", "🌙"], ["goat", "🐐"], ["rocket", "🚀"], ["jellyfish", "🪼"], ["king", "🤴"]],
    sentences: [
      ["The hen gives us an ______. 🥚", "egg", "Page 123: we get eggs from a hen."],
      ["The cow gives us ______. 🥛", "milk", "Page 123: we get milk from a cow."],
      ["Count the apples: 🍎🍎🍎🍎🍎🍎 → ______", "6", "Page 124: there are 6 apples."],
      ["Count the bananas: 🍌🍌🍌🍌🍌🍌🍌🍌 → ______", "8", "Page 124: there are 8 bananas."],
      ["Count the oranges: 🍊🍊🍊🍊🍊🍊🍊🍊🍊🍊 → ______", "10", "Page 124: there are 10 oranges."],
      ["The ______ is a pet. 🐢", "turtle", "Page 123: a turtle is a pet."],
      ["The ______ is a jungle animal. 🦁", "lion", "Page 123: a lion is a jungle animal."],
      ["A flower is for the ______.", "nose", "Page 123: we smell a flower with our nose."]
    ],
    facts: [
      ["We match each sense to its body part.", true, "Page 123."],
      ["A flower is for the nose.", true, "We smell with our nose."],
      ["Ice cream is for the tongue.", true, "We taste with our tongue."],
      ["A bell is for the ears.", true, "We hear with our ears."],
      ["The sun is for the eyes.", true, "We see with our eyes."],
      ["A teddy bear is for the hands.", true, "We touch with our hands."],
      ["A turtle is a pet.", true, "Page 123."],
      ["A cat is a pet.", true, "Page 123."],
      ["A lion is a pet.", false, "A lion is a jungle animal."],
      ["An elephant is a pet.", false, "An elephant is a jungle animal."],
      ["The hen gives us milk.", false, "The hen gives us eggs; the cow gives us milk."],
      ["The cow gives us milk.", true, "Page 123."],
      ["There are 6 apples on page 124.", true, "Page 124."],
      ["There are 10 bananas on page 124.", false, "There are 8 bananas."],
      ["The review asks us to write the beginning letter.", true, "Page 125."]
    ],
    terms: [{ t: "beginning letter", d: "the first letter of a word" }, { t: "sense", d: "seeing, hearing, smelling, tasting or touching" }, { t: "pet", d: "an animal we keep at home" }],
    extra: [
      ["What is the beginning letter of \"umbrella\"?", "U", ["B", "M", "E"], "umbrella starts with U."],
      ["What is the beginning letter of \"boy\"?", "B", ["D", "P", "G"], "boy starts with B."],
      ["What is the beginning letter of \"fish\"?", "F", ["V", "S", "H"], "fish starts with F."],
      ["What is the beginning letter of \"desk\"?", "D", ["B", "S", "K"], "desk starts with D."],
      ["What is the beginning letter of \"jellyfish\"?", "J", ["G", "F", "Y"], "jellyfish starts with J."],
      ["What is the beginning letter of \"goat\"?", "G", ["J", "C", "T"], "goat starts with G."],
      ["What is the beginning letter of \"moon\"?", "M", ["N", "O", "W"], "moon starts with M."],
      ["What is the beginning letter of \"cake\"?", "C", ["K", "A", "E"], "cake starts with C."],
      ["What is the beginning letter of \"king\"?", "K", ["C", "G", "N"], "king starts with K."],
      ["What is the beginning letter of \"egg\"?", "E", ["A", "G", "I"], "egg starts with E."],
      ["What is the beginning letter of \"rocket\"?", "R", ["P", "B", "K"], "rocket starts with R."],
      ["Which animal is a pet?", "turtle", ["lion", "elephant", "giraffe"], "Page 123: the turtle is a pet."],
      ["Which animal lives in the jungle?", "elephant", ["cat", "dog", "turtle"], "Page 123: the elephant is a jungle animal."],
      ["Count the rabbits: 🐰🐰🐰🐰🐰🐰🐰", "7", ["6", "8", "5"], "Page 124: there are 7 rabbits."],
      ["Count the leaves: 🍃🍃🍃🍃🍃🍃🍃🍃🍃", "9", ["8", "10", "7"], "Page 124: there are 9 leaves."],
      ["Count the frogs: 🐸🐸", "2", ["3", "4", "1"], "Page 124: there are 2 frogs."],
      ["How many girls are on page 124?", "3", ["4", "5", "2"], "Page 124: there are 3 girls."],
      ["Which letter do we hear at the start of \"ostrich\"?", "O", ["J", "S", "T"], "Page 122: ostrich starts with Oo."],
      ["Which letter do we hear at the start of \"frog\"?", "F", ["U", "R", "G"], "Page 122: frog starts with Ff."]
    ]
  });

  /* ---------- run ---------- */
  CFG.forEach(c => { (c.words || []).forEach(([w, e]) => { ALLWORDS.push(w); ALLEMOJI.push(e); if (!EMOJI_OF[w]) EMOJI_OF[w] = e; }); });
  CFG.forEach(mk);
  if (typeof window !== "undefined") {
    window.__P1EN = REG;
    if (window.__P1EN_DEBUG) window.__P1EN_SHORT = SHORT;
  }
})();
