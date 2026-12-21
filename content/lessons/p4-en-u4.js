/* p4-en-u4 (built by tools/monoasm.ps1) */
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
  const PRE = "p4-en-4", EN = true;

  // ===== 1) Places in Egypt =====
  lesson(1, { title: "Places in Egypt", intro: "Egypt has amazing places: the pyramids, the Nile, beaches and oases. Let's visit them! 🏜️🌊🏛️",
    sections: [{ icon: "🗺️", h: "Famous places", html: "<ul><li><b>The Pyramids</b> and the <b>Sphinx</b> – Giza</li><li><b>The Cairo Tower</b> – Cairo</li><li><b>Karnak Temple</b> – Luxor</li><li><b>Abu Simbel</b> and the <b>High Dam</b> – Aswan</li><li><b>Qaitbay Citadel</b> and the <b>Library of Alexandria</b> – Alexandria</li><li><b>Sharm El-Sheikh</b> and <b>Hurghada</b> – Red Sea beaches</li><li><b>Siwa Oasis</b> – the Western Desert</li></ul>" },
      { icon: "📍", h: "Prepositions of place", html: "<p>in – on – next to – between – near – in front of – behind</p><p>The chair is <b>between</b> the two beds. The bank is <b>next to</b> the school.</p>" }] }, [
    ["The pyramids are in:", "Giza", "Aswan|Luxor|Hurghada", "The pyramids are in {}."],
    ["The Cairo Tower is in:", "Cairo", "Alexandria|Aswan|Siwa", "The Cairo Tower is in {}."],
    ["Karnak Temple is in:", "Luxor", "Alexandria|Port Said|Giza", "Karnak Temple is in {}."],
    ["Abu Simbel is in:", "Aswan", "Cairo|Alexandria|Tanta", "Abu Simbel is in {}."],
    ["Qaitbay Citadel is in:", "Alexandria", "Luxor|Aswan|Sharm El-Sheikh", "Qaitbay Citadel is in {}."],
    ["Hurghada is famous for its:", "beaches", "snow|jungles|volcanoes", "Hurghada is famous for its {}."],
    ["Siwa is an:", "oasis", "island|ocean|volcano", "Siwa is an {}."],
    ["The High Dam is in:", "Aswan", "Cairo|Alexandria|Giza", "The High Dam is in {}."],
    ["The Library of Alexandria is a big:", "library", "stadium|hospital|airport", "The Library of Alexandria is a big {}."],
    ["The Red Sea is good for:", "diving and swimming", "skiing on snow|climbing volcanoes|hunting lions", "The Red Sea is good for {}."],
    ["\"The chair is ____ the two beds.\"", "between", "on|in|under", "The chair is {} the two beds."],
    ["\"The bank is ____ the school.\" (beside)", "next to", "between|under|inside", "The bank is {} the school."],
    ["\"The cat is ____ the table.\" (above, touching)", "on", "in|between|behind", "The cat is {} the table."],
    ["\"The car is ____ the house.\" (at the front)", "in front of", "behind|on|between", "The car is {} the house."],
    ["\"I took a photo ____ front of the Cairo Tower.\"", "in", "on|at|under", "I took a photo {} front of the Cairo Tower."],
    ["An oasis is a place in the desert with:", "water and palm trees", "snow and ice|tall buildings|a big sea", "An oasis has {}."],
    ["A \"monument\" is:", "an old famous building or statue", "a kind of food|a car|a toy", "A monument is {}."],
    ["Tourists come to Egypt to see:", "its monuments", "snow|kangaroos|volcanoes", "Tourists come to see {}."],
    ["The Sphinx is near the:", "pyramids", "Red Sea|High Dam|Siwa Oasis", "The Sphinx is near the {}."],
    ["Egypt is in the continent of:", "Africa", "Europe|Australia|South America", "Egypt is in {}."],
    ["The Nile flows from the south to the:", "north", "south|east|west", "The Nile flows to the {}."],
    ["Sharm El-Sheikh is in:", "South Sinai", "Upper Egypt|the Delta|Cairo", "Sharm El-Sheikh is in {}."]
  ], [["monument", "a famous old building or statue"], ["oasis", "a green place with water in the desert"], ["between", "in the middle of two things"], ["next to", "beside"], ["tourist", "a person who visits a place for fun"]]);

  // ===== 2) My city =====
  lesson(2, { title: "My city", intro: "What is in your city? Shops, a hospital, a park, a library… Let's talk about places in a city! 🏙️",
    sections: [{ icon: "🏙️", h: "Places in a city", html: "<p>hospital 🏥 – library 📚 – bank 🏦 – park 🌳 – museum 🏛️ – supermarket 🛒 – police station 🚓 – post office 📮 – bakery 🥖 – stadium 🏟️</p>" },
      { icon: "❓", h: "What can people do there?", html: "<p>At the library people can <b>read or borrow books</b>. At the museum people can <b>see old things</b>. At the park children can <b>play</b>.</p><p>Asking for directions: <b>Where is the bank?</b> – Go straight, then turn left. It's next to the bakery.</p>" }] }, [
    ["What can people do at the library?", "read or borrow books", "buy bread|swim|see a doctor", "At the library people can {}."],
    ["What can people do at the museum?", "see old things", "buy medicine|post letters|play football", "At the museum people can {}."],
    ["Where do people buy bread?", "at the bakery", "at the bank|at the museum|at the post office", "People buy bread {}."],
    ["Where do people keep their money?", "at the bank", "at the park|at the bakery|at the stadium", "People keep money {}."],
    ["Where do people send letters?", "at the post office", "at the hospital|at the library|at the zoo", "People send letters {}."],
    ["Where do people watch football matches?", "at the stadium", "at the bank|at the bakery|at the post office", "People watch matches {}."],
    ["Where do sick people go?", "to the hospital", "to the bank|to the stadium|to the bakery", "Sick people go {}."],
    ["Where do children play outside?", "at the park", "at the bank|at the post office|at the hospital", "Children play {}."],
    ["Where do people buy food and drinks?", "at the supermarket", "at the museum|at the library|at the police station", "People buy food {}."],
    ["\"Where ____ the bank?\"", "is", "are|am|be", "Where {} the bank?"],
    ["\"Go straight, then turn ____.\"", "left", "up|down|in", "Go straight, then turn {}."],
    ["\"Can I borrow this book?\" We ask this at the:", "library", "bakery|bank|stadium", "We ask this at the {}."],
    ["A \"city\" is:", "a big town with many people", "a small farm|a forest|a river", "A city is {}."],
    ["The opposite of \"crowded\" is:", "quiet / empty", "busy|full|noisy", "The opposite of crowded is {}."],
    ["A city has more ____ than a village.", "buildings and cars", "fields|cows|trees only", "A city has more {} than a village."],
    ["\"Borrow\" means:", "take something and give it back later", "buy|steal|break", "Borrow means to {}."],
    ["\"There ____ a big park in my city.\"", "is", "are|am|be", "There {} a big park in my city."],
    ["\"There ____ two hospitals in my city.\"", "are", "is|am|be", "There {} two hospitals in my city."],
    ["Police officers work at the:", "police station", "bakery|museum|library", "Police officers work at the {}."],
    ["The metro is a train that runs:", "under the ground", "in the sky|on the sea|in the desert only", "The metro runs {}."],
    ["To cross the street we use the:", "zebra crossing", "roof|river|tunnel for trains", "To cross the street we use the {}."],
    ["\"I live ____ Cairo.\"", "in", "on|at the|under", "I live {} Cairo."]
  ], [["library", "a place to read and borrow books"], ["museum", "a place to see old things"], ["bakery", "a shop that makes bread"], ["stadium", "a place for sports matches"], ["borrow", "take and give back later"]]);

  // ===== 3) The world of big numbers =====
  lesson(3, { title: "The world of big numbers", intro: "How many people live in Egypt? How tall is the Cairo Tower? Big numbers are everywhere! 🔢",
    sections: [{ icon: "🔢", h: "Big numbers", html: "<ul><li>100 – one hundred</li><li>1,000 – one thousand</li><li>10,000 – ten thousand</li><li>100,000 – one hundred thousand</li><li>1,000,000 – one million</li></ul><p>Egypt has more than <b>100 million</b> people. The Cairo Tower is about <b>187 meters</b> tall.</p>" },
      { icon: "❓", h: "Asking about numbers", html: "<p><b>How many</b> people? <b>How much</b> does it cost? <b>How tall</b> is it? <b>How long</b> is the Nile? (about 6,650 km)</p>" }] }, [
    ["\"One thousand\" is:", "1,000", "100|10,000|1,000,000", "One thousand is {}."],
    ["\"One million\" is:", "1,000,000", "100,000|10,000|1,000", "One million is {}."],
    ["\"Ten thousand\" is:", "10,000", "1,000|100,000|100", "Ten thousand is {}."],
    ["\"One hundred thousand\" is:", "100,000", "10,000|1,000,000|1,000", "One hundred thousand is {}."],
    ["500 is:", "five hundred", "fifty|five thousand|five million", "500 is {}."],
    ["2,000 is:", "two thousand", "two hundred|twenty thousand|two million", "2,000 is {}."],
    ["How many people live in Egypt?", "more than 100 million", "about 1,000|about 10,000|about 100", "Egypt has {} people."],
    ["The Cairo Tower is about ____ tall.", "187 meters", "18 meters|1,870 meters|7 meters", "The Cairo Tower is about {} tall."],
    ["The Nile is about ____ long.", "6,650 km", "66 km|650 m|66,500 km", "The Nile is about {} long."],
    ["We ask about the number of things with:", "How many", "How much money only|What color|Where", "We ask about the number of things with \"{}\"."],
    ["We ask about price with:", "How much", "How many|How tall|When", "We ask about price with \"{}\"."],
    ["We ask about height with:", "How tall", "How much|How many|Who", "We ask about height with \"{}\"."],
    ["\"____ students are in your class?\"", "How many", "How much|How tall|What time", "{} students are in your class?"],
    ["\"____ is this bag?\" – \"It's 200 pounds.\"", "How much", "How many|How long|Who", "{} is this bag?"],
    ["\"The Great Pyramid is about 4,500 years old\" – 4,500 is:", "four thousand five hundred", "forty-five|four hundred fifty|forty-five thousand", "4,500 is {}."],
    ["Which number is bigger?", "1,000,000", "100,000|10,000|999", "{} is the biggest."],
    ["Which number is smaller?", "999", "1,000|10,000|100,000", "{} is the smallest."],
    ["\"A stadium can hold 75,000 fans.\" 75,000 is:", "seventy-five thousand", "seven thousand five|seven hundred fifty|seventy-five hundred", "75,000 is {}."],
    ["We write big numbers with ____ between groups of three digits.", "commas", "full stops only|question marks|dashes", "We write big numbers with {}."],
    ["\"Million\" comes after:", "hundred thousand", "ten|hundred|thousand only", "Million comes after {}."],
    ["\"Twenty-five\" is:", "25", "205|250|2,500", "Twenty-five is {}."],
    ["\"Three hundred and ten\" is:", "310", "3,010|31|301", "Three hundred and ten is {}."]
  ], [["hundred", "100"], ["thousand", "1,000"], ["million", "1,000,000"], ["How many", "asks about number"], ["How much", "asks about price or amount"]]);

  // ===== 4) Writing a blog and a leaflet =====
  lesson(4, { title: "Writing a blog and a leaflet", intro: "A blog is writing we share online. A leaflet is a small paper that gives information. Let's write about a place in Egypt! 💻📄",
    sections: [{ icon: "💻", h: "A blog post", html: "<ul><li>A catchy <b>title</b>: \"My Amazing Day at the Pyramids!\"</li><li>Write in the <b>first person</b> (I, we).</li><li>Tell what you did and how you felt.</li><li>Add <b>photos</b> and ask readers a question.</li></ul>" },
      { icon: "📄", h: "A leaflet", html: "<p>A leaflet about a place has: a <b>title</b>, <b>where</b> it is, <b>what to see / do</b>, <b>opening hours</b>, <b>ticket price</b> and <b>pictures</b>.</p>" }] }, [
    ["A blog is:", "writing shared online", "a kind of food|a sport|a song only", "A blog is {}."],
    ["A leaflet is:", "a small paper that gives information", "a big book|a TV show|a phone", "A leaflet is {}."],
    ["A blog post is usually written in the:", "first person (I, we)", "third person only|no person|future only", "A blog post uses {}."],
    ["A good blog title:", "My Amazing Day at the Pyramids!", "the and of|blue pen|page 3", "A good blog title is \"{}\"."],
    ["A leaflet about a museum should tell us its:", "opening hours and ticket price", "favorite color|pet's name|birthday", "A leaflet should tell us its {}."],
    ["Blogs often end with:", "a question for readers", "a math problem|nothing|a recipe always", "Blogs often end with {}."],
    ["Pictures in a leaflet make it:", "attractive and clear", "boring|confusing|longer only", "Pictures make a leaflet {}."],
    ["\"Opening hours\" means:", "the times a place is open", "the price|the address|the phone number", "Opening hours means {}."],
    ["\"Last week I ____ the Egyptian Museum.\"", "visited", "visit|visits|visiting", "Last week I {} the Egyptian Museum."],
    ["\"We ____ a lot of statues.\"", "saw", "see tomorrow|seeing|sees", "We {} a lot of statues."],
    ["\"It ____ amazing!\" (past)", "was", "is going|were|be", "It {} amazing!"],
    ["We share a blog on:", "the internet", "a wall|a plate|a ball", "We share a blog on {}."],
    ["A leaflet is usually:", "folded paper", "a video|a song|a statue", "A leaflet is usually {}."],
    ["Short sentences in a leaflet help readers:", "understand quickly", "get bored|stop reading|forget", "Short sentences help readers {}."],
    ["A word to make readers excited:", "amazing", "boring|terrible|sad", "\"{}\" makes readers excited."],
    ["Online, we should never share our:", "home address and passwords", "favorite color|drawings|opinion about a book", "Online we should never share our {}."],
    ["The writer of a blog is a:", "blogger", "baker|banker|builder", "The writer of a blog is a {}."],
    ["A \"comment\" on a blog is:", "a reader's reply", "the title|the photo|the date", "A comment is {}."],
    ["\"Ticket price: 50 pounds\" belongs in a:", "leaflet", "diary only|poem|song", "This belongs in a {}."],
    ["\"Come and visit us!\" is an:", "invitation", "apology|complaint|question", "It is an {}."],
    ["We check our writing for:", "spelling and capital letters", "pictures only|colors only|nothing", "We check our writing for {}."],
    ["Bullet points (•) help to:", "list information clearly", "hide information|make it longer|confuse readers", "Bullet points help to {}."]
  ], [["blog", "writing shared online"], ["leaflet", "a small folded paper with information"], ["blogger", "a person who writes a blog"], ["opening hours", "times a place is open"], ["invitation", "asking someone to come"]]);
})();
