/* p5-en-u4 (built by tools/monoasm.ps1) */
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
  const PRE = "p5-en-4", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) City and village life =====
  lesson(1, { title: "City and village life", intro: "Do you live in a busy city or a quiet village? Let's compare them! 🏙️🌾",
    sections: [{ icon: "🏙️", h: "City life", html: "<p>Cities are <b>busy</b> and <b>noisy</b>. There are tall <b>buildings</b>, many <b>cars</b>, <b>shopping malls</b>, <b>hospitals</b> and the <b>metro</b>.</p>" },
      { icon: "🌾", h: "Village life", html: "<p>Villages are <b>quiet</b> and <b>green</b>. There are <b>fields</b>, <b>farms</b>, <b>animals</b> and fresh air. People are often farmers.</p><p><b>Comparatives</b>: <i>The city is <b>busier</b> than the village. The village is <b>quieter</b> than the city. The air in the village is <b>cleaner</b>.</i> For long adjectives: <i><b>more</b> beautiful, <b>more</b> crowded</i>.</p>" }] }, [
    ["A place with tall buildings and many cars is a:", "city", "village|farm|desert", "A place with tall buildings is a {}."],
    ["A small quiet place with fields and farms is a:", "village", "city|mall|stadium", "A quiet place with fields is a {}."],
    ["Cities are usually:", "busy and noisy", "quiet and empty|green and calm|small and silent", "Cities are usually {}."],
    ["Villages are usually:", "quiet and green", "noisy and crowded|full of skyscrapers|busy with traffic", "Villages are usually {}."],
    ["An underground train in a city is the:", "metro", "tractor|camel|boat", "An underground train is the {}."],
    ["A big building with many shops is a:", "shopping mall", "farm|field|barn", "A big building with many shops is a {}."],
    ["Many people in villages work as:", "farmers", "pilots|astronauts|bankers only", "Many villagers work as {}."],
    ["A machine farmers use in the fields:", "tractor", "metro|elevator|plane", "Farmers use a {}."],
    ["\"The city is ___ than the village.\" (busy)", "busier", "busy|busiest|more busy", "The city is {} than the village."],
    ["\"The village is ___ than the city.\" (quiet)", "quieter", "quiet|quietest|more quieter", "The village is {} than the city."],
    ["\"The air in the village is ___.\" (clean, comparative)", "cleaner", "clean|cleanest|more clean", "The air in the village is {}."],
    ["\"The city is ___ than the village.\" (crowded)", "more crowded", "crowdeder|crowdedest|most crowded", "The city is {} than the village."],
    ["\"A village is ___ than a city.\" (small)", "smaller", "small|smallest|more small", "A village is {} than a city."],
    ["\"Cairo is ___ than Luxor.\" (big)", "bigger", "biger|bigest|more big", "Cairo is {} than Luxor."],
    ["The opposite of \"noisy\" is:", "quiet", "loud|busy|crowded", "The opposite of noisy is {}."],
    ["Lots of cars in the street is called:", "traffic", "harvest|silence|weather", "Lots of cars is called {}."],
    ["A very tall city building is a:", "skyscraper", "hut|tent|barn", "A very tall building is a {}."],
    ["Farmers keep cows and sheep on a:", "farm", "mall|metro|bank", "Farmers keep animals on a {}."],
    ["In the village, you can breathe fresh:", "air", "smoke|traffic|noise", "In the village you can breathe fresh {}."],
    ["\"There ___ a lot of cars in the city.\"", "are", "is|am|be", "There {} a lot of cars in the city."],
    ["\"Life in the village is ___ than life in the city.\" (calm)", "calmer", "calm|calmest|more calmer", "Village life is {} than city life."],
    ["The capital city of Egypt is:", "Cairo", "Aswan|Siwa|Luxor", "The capital of Egypt is {}."]
  ], [
    ["city", "a big town with many people and buildings"],
    ["village", "a small place in the countryside"],
    ["traffic", "cars and buses moving in the streets"],
    ["skyscraper", "a very tall building"],
    ["crowded", "full of people"]
  ]);

  // ===== 2) Egyptian villages =====
  lesson(2, { title: "Egyptian villages", intro: "Egyptian villages are full of life, from Nubian villages in the south to farming villages in the Delta! 🏡🐫",
    sections: [story("Text (written by Kanz): A visit to a Nubian village", [
      "Last winter, Salma visited a Nubian village near Aswan with her family. The houses were painted in bright colors: blue, yellow and pink!",
      "The Nubian people were very friendly. They welcomed Salma with a cup of hibiscus tea, called karkade. She saw beautiful handmade baskets and colorful necklaces.",
      "In the afternoon, they took a felucca, a small boat with a white sail, on the Nile. Salma saw palm trees and golden sand dunes.",
      "\"I love Nubia!\" said Salma. \"The people are kind, and the village is so colorful.\""]),
      { icon: "🏡", h: "Life in Egyptian villages", html: "<p>In Delta villages, farmers grow <b>cotton, wheat and rice</b>. They use <b>water buffaloes</b> and <b>tractors</b>. Village people are known for their <b>hospitality</b> (welcoming guests).</p>" }] }, [
    ["Where did Salma go?", "a Nubian village", "a big city|the Red Sea|Siwa Oasis", "Salma went to {}."],
    ["The Nubian village is near:", "Aswan", "Alexandria|Port Said|Cairo", "The Nubian village is near {}."],
    ["When did Salma visit the village?", "last winter", "last summer|next year|yesterday", "Salma visited {}."],
    ["The houses were painted in:", "bright colors", "black only|grey only|no colors", "The houses were painted in {}."],
    ["How were the Nubian people?", "very friendly", "angry|unkind|scary", "The Nubian people were {}."],
    ["The Nubians welcomed Salma with:", "hibiscus tea", "coffee|soda|milk", "They welcomed Salma with {}."],
    ["Hibiscus tea in Egypt is called:", "karkade", "koshary|basbousa|ful", "Hibiscus tea is called {}."],
    ["Salma saw handmade baskets and colorful:", "necklaces", "cars|computers|phones", "Salma saw colorful {}."],
    ["A felucca is a:", "small boat with a white sail", "camel|kind of tea|house", "A felucca is a {}."],
    ["Salma took a felucca on the:", "Nile", "Red Sea|Mediterranean|lake", "Salma took a felucca on the {}."],
    ["Hills of sand are called sand:", "dunes", "rivers|trees|lakes", "Hills of sand are sand {}."],
    ["How did Salma feel about Nubia?", "She loved it.", "She hated it.|She was bored.|She was scared.", "About Nubia, {}"],
    ["Farmers in Delta villages grow cotton, wheat and:", "rice", "bananas only|coffee|cocoa", "Delta farmers grow cotton, wheat and {}."],
    ["A large animal farmers use in Egyptian villages:", "water buffalo", "penguin|kangaroo|polar bear", "Farmers use a {}."],
    ["Welcoming guests warmly is called:", "hospitality", "traffic|pollution|silence", "Welcoming guests is {}."],
    ["\"Salma ___ a Nubian village.\" (past of visit)", "visited", "visit|visits|visiting", "Salma {} a Nubian village."],
    ["\"They ___ a felucca.\" (past of take)", "took", "taked|takes|taken", "They {} a felucca."],
    ["\"She ___ palm trees.\" (past of see)", "saw", "seed|sees|seen", "She {} palm trees."],
    ["Things made by hand are:", "handmade", "machine-made|frozen|electric", "Things made by hand are {}."],
    ["The opposite of \"friendly\" is:", "unfriendly", "kind|nice|helpful", "The opposite of friendly is {}."],
    ["Nubian houses are famous for their:", "colorful walls", "glass towers|metal roofs only|grey walls", "Nubian houses are famous for their {}."],
    ["Palm trees give us:", "dates", "apples|grapes|oranges", "Palm trees give us {}."]
  ], [
    ["Nubia", "an area in the south of Egypt near Aswan"],
    ["felucca", "a small boat with a white sail"],
    ["hospitality", "welcoming guests in a kind way"],
    ["handmade", "made by hand, not by a machine"],
    ["sand dunes", "hills of sand in the desert"]
  ]);

  // ===== 3) The New Administrative Capital =====
  lesson(3, { title: "The New Administrative Capital", intro: "Egypt is building a smart, modern city east of Cairo: the New Administrative Capital! 🏗️🌆",
    sections: [{ icon: "🌆", h: "A modern city", html: "<p>The <b>New Administrative Capital</b> is about 45 km <b>east</b> of Cairo. It has the <b>government</b> buildings and ministries, the <b>Iconic Tower</b> (the tallest building in Africa), a huge <b>green river park</b>, mosques, churches and modern schools.</p>" },
      { icon: "💡", h: "A smart city", html: "<p>It is a <b>smart city</b>: it uses technology, solar energy and electric transport like the <b>monorail</b> and the electric train. It helps to reduce <b>crowding</b> in Cairo.</p><p><b>Superlatives</b>: <i>the tallest, the biggest, the most modern</i>.</p>" }] }, [
    ["The New Administrative Capital is ___ of Cairo.", "east", "west|south of Aswan|north of Alexandria", "The new capital is {} of Cairo."],
    ["About how far is it from Cairo?", "45 km", "500 km|5 km|1000 km", "It is about {} from Cairo."],
    ["The tallest building in Africa is the:", "Iconic Tower", "Cairo Tower|Great Pyramid|Eiffel Tower", "The tallest building in Africa is the {}."],
    ["The new capital has the ___ buildings and ministries.", "government", "farm|desert|fishing", "It has the {} buildings."],
    ["A city that uses technology to make life easier is a:", "smart city", "ghost town|small village|desert camp", "A city using technology is a {}."],
    ["An electric train that runs on one rail is a:", "monorail", "felucca|tractor|bicycle", "An electric train on one rail is a {}."],
    ["The new capital uses clean ___ energy.", "solar", "coal|smoke|oil only", "The new capital uses {} energy."],
    ["The new capital helps reduce ___ in Cairo.", "crowding", "parks|schools|hospitals", "It helps reduce {} in Cairo."],
    ["A big area of grass and trees in the city is a:", "park", "factory|parking lot|highway", "A green area in a city is a {}."],
    ["\"The Iconic Tower is ___ building in Africa.\" (tall)", "the tallest", "taller|tall|the most tall", "The Iconic Tower is {} building in Africa."],
    ["\"It is ___ city in Egypt.\" (modern, superlative)", "the most modern", "the modernest|more modern|modern", "It is {} city in Egypt."],
    ["\"Cairo is ___ city in Egypt.\" (big, superlative)", "the biggest", "the bigest|bigger|the most big", "Cairo is {} city in Egypt."],
    ["\"The new capital is ___ than the old city.\" (new)", "newer", "newest|more new|new", "The new capital is {} than the old city."],
    ["Places of worship in the new capital include mosques and:", "churches", "malls only|stadiums|factories", "There are mosques and {}."],
    ["A person who designs buildings is an:", "architect", "astronaut|athlete|actor", "A person who designs buildings is an {}."],
    ["\"They ___ building the city now.\" (present continuous)", "are", "is|am|be", "They {} building the city now."],
    ["Electric transport is good for the environment because it makes less:", "pollution", "electricity|money|noise of birds", "Electric transport makes less {}."],
    ["The opposite of \"old\" is:", "new", "ancient|tired|slow", "The opposite of old is {}."],
    ["Workers who build houses are:", "builders", "bakers|drivers|singers", "Workers who build houses are {}."],
    ["A government department is a:", "ministry", "museum|market|mall", "A government department is a {}."],
    ["A national project is good for:", "the whole country", "one person only|nobody|aliens", "A national project is good for {}."],
    ["\"The capital ___ a big green river.\" (have, he/she/it)", "has", "have|having|haved", "The capital {} a big green river."]
  ], [
    ["capital", "the main city where the government is"],
    ["smart city", "a city that uses technology to make life better"],
    ["monorail", "a train that runs on one rail"],
    ["architect", "a person who designs buildings"],
    ["ministry", "a government department"]
  ]);
})();
