/* p4-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "p4-en-2", EN = true;

  // ===== 1) Helping the community =====
  lesson(1, { title: "Helping the community", intro: "A community is the people who live and work together in one place. How can we help it? 🏘️🤝",
    sections: [{ icon: "🏘️", h: "Community helpers", html: "<ul><li>👩‍⚕️ A <b>doctor</b> helps sick people.</li><li>👮 A <b>police officer</b> keeps us safe.</li><li>👨‍🚒 A <b>firefighter</b> puts out fires.</li><li>👩‍🏫 A <b>teacher</b> helps us learn.</li><li>🧹 A <b>street cleaner</b> keeps the streets clean.</li></ul>" },
      { icon: "🤝", h: "How can children help?", html: "<p>We can <b>collect</b> old clothes and give them to people who need them, <b>plant</b> trees, <b>clean</b> the park, <b>help</b> old neighbors and <b>recycle</b>.</p>" }] }, [
    ["A community is:", "people who live and work together", "only one house|a kind of food|a game", "A community is {}."],
    ["Who helps sick people?", "a doctor", "a firefighter|a farmer|a pilot", "{} helps sick people."],
    ["Who puts out fires?", "a firefighter", "a teacher|a baker|a doctor", "{} puts out fires."],
    ["Who keeps us safe?", "a police officer", "a chef|a painter|a singer", "{} keeps us safe."],
    ["Who helps us learn at school?", "a teacher", "a mechanic|a driver|a vet", "{} helps us learn."],
    ["Who keeps the streets clean?", "a street cleaner", "a pilot|a dentist|a writer", "{} keeps the streets clean."],
    ["We can ____ old clothes and give them to people who need them.", "collect", "throw|burn|hide", "We can {} old clothes for people in need."],
    ["Planting trees helps the community because trees:", "give clean air and shade", "make noise|make trash|cause fires", "Planting trees helps because trees {}."],
    ["\"Volunteer\" means to:", "help without getting money", "sell things|sleep|buy toys", "To volunteer means to {}."],
    ["A good way to help old neighbors:", "carry their shopping bags", "shout at them|ignore them|take their things", "A good way to help old neighbors is to {}."],
    ["\"Recycle\" means:", "use old things again in a new way", "throw everything away|break things|hide trash", "Recycle means {}."],
    ["We put old paper in the:", "recycling bin", "river|street|garden", "We put old paper in the {}."],
    ["\"I ____ my neighbor yesterday.\"", "helped", "help|helping|helps", "I {} my neighbor yesterday."],
    ["\"We ____ the park every Friday.\"", "clean", "cleans|cleaning|cleaned tomorrow", "We {} the park every Friday."],
    ["A vet helps:", "sick animals", "sick cars|broken phones|lost books", "A vet helps {}."],
    ["A farmer gives the community:", "food", "medicine|clothes only|electricity", "A farmer gives the community {}."],
    ["A baker makes:", "bread", "shoes|houses|cars", "A baker makes {}."],
    ["When we help others, we feel:", "happy", "angry|bored|lonely", "When we help others we feel {}."],
    ["The opposite of \"clean\" is:", "dirty", "tidy|neat|fresh", "The opposite of clean is {}."],
    ["\"Together\" means:", "with other people", "alone|never|quickly", "Together means {}."],
    ["A place where sick people go:", "a hospital", "a bakery|a stadium|a cinema", "Sick people go to {}."],
    ["A place where we borrow books:", "a library", "a hospital|a bank|a police station", "We borrow books from {}."]
  ], [["community", "people living and working in one place"], ["volunteer", "to help without pay"], ["recycle", "to use old things again"], ["collect", "to gather things together"], ["neighbor", "a person who lives near you"]]);

  // ===== 2) Community problems and solutions =====
  lesson(2, { title: "Community problems and solutions", intro: "Every community has problems. Good citizens look for solutions! 🧩💡",
    sections: [{ icon: "⚠️", h: "Problems", html: "<ul><li>🗑️ trash in the streets</li><li>🚗 traffic jams</li><li>💧 wasting water</li><li>🔊 noise</li><li>🏭 air pollution</li></ul>" },
      { icon: "💡", h: "Solutions", html: "<ul><li>Put trash in the bin and recycle.</li><li>Walk, ride a bike or take the bus.</li><li>Turn off the tap.</li><li>Speak quietly and don't use car horns a lot.</li><li>Plant trees.</li></ul><p>Language: <b>We put</b> trash in bins. <b>Don't throw</b> trash in the street!</p>" }] }, [
    ["A problem in many streets is:", "trash on the ground", "too many flowers|clean air|quiet roads", "A problem in many streets is {}."],
    ["A solution for trash in the street:", "put trash in the bin", "throw more trash|burn it in the street|hide it under cars", "A solution for trash is to {}."],
    ["A solution for traffic jams:", "take the bus or ride a bike", "everyone drives a big car|close all roads|park in the middle", "A solution for traffic jams is to {}."],
    ["To save water we should:", "turn off the tap", "leave the tap on|wash the car every day|play with water", "To save water we should {}."],
    ["Too many car horns cause:", "noise", "clean air|silence|rain", "Too many car horns cause {}."],
    ["Smoke from factories causes:", "air pollution", "fresh air|rainbows|clean rivers", "Smoke from factories causes {}."],
    ["Trees help to:", "clean the air", "make noise|make traffic|waste water", "Trees help to {}."],
    ["\"Don't ____ trash in the river.\"", "throw", "throws|threw|throwing", "Don't {} trash in the river."],
    ["\"We put trash ____ bins.\"", "in", "on top|under|behind", "We put trash {} bins."],
    ["\"Pollution\" means:", "making air, water or land dirty", "making things clean|planting trees|saving water", "Pollution means {}."],
    ["A \"solution\" is:", "a way to fix a problem", "a new problem|a kind of food|a toy", "A solution is {}."],
    ["The opposite of \"problem\" here is:", "solution", "trouble|mistake|danger", "The opposite of problem is {}."],
    ["Riding a bike is good because it:", "doesn't make pollution", "makes smoke|uses petrol|is very loud", "Riding a bike is good because it {}."],
    ["We can reduce plastic bags by using:", "cloth bags", "more plastic bags|paper towels only|no bags and throwing things", "We can use {} instead of plastic bags."],
    ["\"Waste\" means:", "use more than you need", "save|share|recycle", "Waste means to {}."],
    ["A good citizen:", "follows the rules and helps others", "breaks things|throws trash|is rude", "A good citizen {}."],
    ["When we see a broken water pipe, we should:", "tell an adult", "play with the water|break it more|ignore it", "When we see a broken pipe we should {}."],
    ["\"Traffic jam\" means:", "too many cars stuck on the road", "a sweet food|a music band|an empty road", "A traffic jam is {}."],
    ["Turning off lights saves:", "electricity", "water|food|money only for shops", "Turning off lights saves {}."],
    ["Which is a solution, not a problem?", "planting trees", "noise|traffic jams|dirty streets", "{} is a solution."],
    ["Which is a problem, not a solution?", "wasting water", "recycling|walking to school|planting trees", "{} is a problem."],
    ["We can share ideas to solve problems by:", "talking and working together", "fighting|shouting|doing nothing", "We solve problems by {}."]
  ], [["problem", "something difficult that needs fixing"], ["solution", "a way to fix a problem"], ["pollution", "making air, water or land dirty"], ["traffic jam", "many cars stuck on a road"], ["citizen", "a person who belongs to a country or community"]]);

  // ===== 3) Egypt: my culture =====
  lesson(3, { title: "Egypt: my culture", intro: "Our culture is our food, clothes, music, celebrations and history. Let's be proud of Egyptian culture! 🇪🇬",
    sections: [{ icon: "🇪🇬", h: "Egyptian culture", html: "<ul><li><b>Flag</b>: red, white and black with a golden eagle.</li><li><b>Food</b>: koshari, ful, ta'meya (falafel), molokhia.</li><li><b>Celebrations</b>: Eid, Sham El-Nessim, Ramadan lanterns (fanoos).</li><li><b>History</b>: the pyramids, the Sphinx, ancient temples.</li><li><b>Crafts</b>: pottery, carpets, khayamiya (tent fabric).</li></ul>" }] }, [
    ["Egypt's flag is:", "red, white and black", "green and white|blue and yellow|red and blue", "Egypt's flag is {}."],
    ["In the middle of the flag there is:", "a golden eagle", "a star|a moon|a tree", "In the middle there is {}."],
    ["A famous Egyptian dish made of rice, pasta and lentils:", "koshari", "pizza|sushi|burger", "{} is made of rice, pasta and lentils."],
    ["Ta'meya is made from:", "beans", "meat|fish|apples", "Ta'meya is made from {}."],
    ["A green soup Egyptians love:", "molokhia", "tomato soup|ice cream|cereal", "Egyptians love {}."],
    ["We use colorful lanterns called fanoos in:", "Ramadan", "summer holidays only|exam time|winter only", "We use fanoos in {}."],
    ["On Sham El-Nessim families:", "go to parks and eat colored eggs", "stay home and sleep|go to school|clean the car", "On Sham El-Nessim families {}."],
    ["The pyramids are in:", "Giza", "Aswan|Alexandria|Port Said", "The pyramids are in {}."],
    ["The Sphinx has the body of a:", "lion", "horse|camel|cat", "The Sphinx has the body of a {}."],
    ["Pottery is made from:", "clay", "plastic|glass|paper", "Pottery is made from {}."],
    ["Khayamiya is:", "colorful tent fabric", "a kind of bread|a dance|a song", "Khayamiya is {}."],
    ["\"Culture\" means:", "the way of life of a group of people", "only the weather|a kind of car|a school subject only", "Culture means {}."],
    ["The capital of Egypt is:", "Cairo", "Giza|Luxor|Aswan", "The capital of Egypt is {}."],
    ["The longest river in Egypt is:", "the Nile", "the Amazon|the Thames|the Danube", "The longest river in Egypt is {}."],
    ["Egyptians are ____ of their history.", "proud", "afraid|bored|angry", "Egyptians are {} of their history."],
    ["Ancient Egyptians wrote on:", "papyrus", "computers|plastic|phones", "Ancient Egyptians wrote on {}."],
    ["Ancient Egyptian writing is called:", "hieroglyphics", "English|emojis|numbers", "Ancient Egyptian writing is {}."],
    ["\"Ancient\" means:", "very old", "very new|very small|very fast", "Ancient means {}."],
    ["A famous temple in Luxor:", "Karnak Temple", "the Eiffel Tower|Big Ben|the Colosseum", "{} is in Luxor."],
    ["Abu Simbel temples are in:", "Aswan", "Cairo|Alexandria|Tanta", "Abu Simbel temples are in {}."],
    ["\"Celebrate\" means:", "do something happy for a special day", "be sad|sleep|work hard", "Celebrate means {}."],
    ["Many tourists visit Egypt to see:", "its monuments", "snow|jungles|volcanoes", "Tourists visit Egypt to see {}."]
  ], [["culture", "the way of life of a people"], ["ancient", "very old"], ["papyrus", "a plant ancient Egyptians wrote on"], ["pottery", "pots made from clay"], ["celebrate", "do happy things on a special day"]]);

  // ===== 4) A diary entry and a poster =====
  lesson(4, { title: "A diary entry and a poster", intro: "A diary is where we write about our day and feelings. A poster tells many people about an idea. 📔🖼️",
    sections: [{ icon: "📔", h: "A diary entry", html: "<ul><li>Start with the <b>date</b> and <b>Dear Diary,</b></li><li>Write what happened in the <b>past simple</b>: I <b>went</b>, I <b>saw</b>, I <b>helped</b>.</li><li>Say how you <b>felt</b>: I felt happy / tired / proud.</li></ul><p><i>Friday, 10 October — Dear Diary, today I cleaned the park with my class. We collected a lot of plastic bottles. I felt proud!</i></p>" },
      { icon: "🖼️", h: "A poster", html: "<p>A poster has a <b>big title</b>, <b>pictures</b>, <b>short sentences</b> and bright colors. Example: <b>\"Keep Our Street Clean!\"</b></p>" }] }, [
    ["A diary is where we write about:", "our day and feelings", "math answers only|shopping lists only|maps", "A diary is where we write about {}."],
    ["We start a diary entry with:", "the date and \"Dear Diary\"", "\"The End\"|a question|our address", "We start with {}."],
    ["In a diary we usually use the:", "past simple", "future only|no verbs|questions only", "In a diary we use the {}."],
    ["The past of \"go\":", "went", "goed|goes|going", "The past of go is {}."],
    ["The past of \"see\":", "saw", "seed|seen|sees", "The past of see is {}."],
    ["The past of \"clean\":", "cleaned", "cleant|cleaning|clean", "The past of clean is {}."],
    ["The past of \"collect\":", "collected", "collectted|collects|collecting", "The past of collect is {}."],
    ["The past of \"feel\":", "felt", "feeled|feels|feeling", "The past of feel is {}."],
    ["\"Yesterday I ____ my grandma.\"", "visited", "visit|visits|visiting", "Yesterday I {} my grandma."],
    ["A diary is usually:", "private", "a public sign|a newspaper|a map", "A diary is usually {}."],
    ["A poster should have:", "a big title and pictures", "tiny words only|no title|a long story", "A poster should have {}."],
    ["The purpose of a poster is to:", "share an idea with many people", "hide information|write a secret|do homework", "A poster's purpose is to {}."],
    ["A good poster title:", "Keep Our Street Clean!", "the|and then maybe|blue", "A good poster title is \"{}\"."],
    ["Posters use ____ colors.", "bright", "invisible|no|grey only", "Posters use {} colors."],
    ["\"I felt ____ after helping my friend.\"", "proud", "pride|prouded|proudly feel", "I felt {} after helping my friend."],
    ["\"Dear Diary\" is followed by a:", "comma", "question mark|full stop only|nothing", "\"Dear Diary\" is followed by a {}."],
    ["A sentence must start with a:", "capital letter", "small letter|number|comma", "A sentence starts with a {}."],
    ["A sentence must end with a:", "full stop", "comma|capital letter|hyphen", "A sentence ends with a {}."],
    ["\"Today\" in a diary entry means:", "the day you write", "next year|last century|never", "\"Today\" means {}."],
    ["A word that shows feelings:", "happy", "table|bus|window", "{} shows a feeling."],
    ["Where do we hang a poster?", "on a wall", "in the fridge|under the bed|in a shoe", "We hang a poster {}."],
    ["\"Entry\" in \"diary entry\" means:", "one piece of writing in a diary", "a door|a ticket|an exam", "A diary entry is {}."]
  ], [["diary", "a book where you write about your day"], ["entry", "one piece of writing in a diary"], ["poster", "a big paper with a title and pictures"], ["past simple", "verbs for things that already happened"], ["proud", "happy about something good you did"]]);
})();
