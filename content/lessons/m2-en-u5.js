/* m2-en-u5 (built by tools/monoasm.ps1) */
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
  const PRE = "m2-en-5", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Have you ever explored the world? (present perfect) =====
  lesson(1, { title: "Have you ever explored the world?", intro: "Talk about your experiences with the present perfect: Have you ever been to Japan? 🌍✈️",
    sections: [{ icon: "✈️", h: "Present perfect", html: "<p>have / has + <b>past participle</b>.</p><ul><li>Experiences: <i>I <b>have visited</b> Luxor. Have you <b>ever</b> been to Morocco? I have <b>never</b> seen snow.</i></li><li>Recent actions: <i>She <b>has just</b> arrived. I <b>have already</b> packed. Have you finished <b>yet</b>?</i></li><li><b>for</b> + period (for two years), <b>since</b> + start point (since 2020).</li></ul>" },
      { icon: "🗾", h: "Countries and cultures", html: "<p><b>Japan</b>: Mount Fuji, sushi, bullet trains. <b>Morocco</b>: Marrakesh markets, tagine, the Atlas Mountains. <b>Italy</b>: Rome, pizza, the Colosseum. Travelling helps us learn about <b>cultures</b> and <b>traditions</b>.</p><p class=\"pg\">📄 Page 73</p>" }, { icon: "🌍", h: "Reading — page 73", html: "<p><b>A Blogger's Journey (Japan and Morocco)</b> — By Rokaya: Travel Blogger</p><p>Last year, I traveled across two amazing countries in two different continents, Asia and Africa. I visited Japan and Morocco, and both were full of rich culture and unforgettable experiences.</p><p>In Japan, I explored Tokyo, the capital city. It's one of the most organized places I've ever seen. The population is large, and the people are polite and respectful. I joined a tea ceremony, a beautiful tradition that shows calmness and kindness.</p><p>Then I went to Morocco. I stayed in Marrakech, a colorful city full of life. The population is smaller than Tokyo's, but the energy in the streets was stronger. People speak Arabic and French. I visited old markets and ate traditional food like tagine. Each country has a special landmark. In Japan, I saw Mount Fuji: quiet, powerful, and more impressive than any mountain I've visited before. In Morocco, I visited the Koutoubia Mosque, a tall and beautiful building in the city center.</p><p>Have you ever explored two countries with such different cultures? This travel experience taught me how big and interesting our world is, and how much we can learn when we're curious and open to new traditions.</p>" }] }, [
    ["Present perfect = have/has + :", "past participle", "verb-ing|base verb|past simple", "The present perfect is have/has + {}."],
    ["\"Rokaya has visited ___ continents.\"", "two", "three|four|one", "Rokaya has visited {} continents."],
    ["\"___ you ever been to Morocco?\"", "Have", "Has|Did|Are", "{} you ever been to Morocco?"],
    ["\"She has ___ seen snow.\" (0 times)", "never", "ever|yet|since", "She has {} seen snow."],
    ["\"He has ___ arrived. He's still taking off his coat.\"", "just", "yet|ever|since", "He has {} arrived."],
    ["\"Have you ever ___ Japan?\" (visit)", "visited", "visit|visiting|visits", "Have you ever {} Japan?"],
    ["\"I have never ___ Mount Fuji before.\" (see)", "seen", "saw|see|seeing", "I have never {} Mount Fuji before."],
    ["\"I have visited Japan ___ ten years.\"", "for", "since|ago|yet", "I have visited Japan {} ten years."],
    ["\"I have visited Japan ___ 2015.\"", "since", "for|ago|during", "I have visited Japan {} 2015."],
    ["\"Rokaya ___ to Japan and Morocco.\" (travel)", "has travelled", "have travelled|has travel|is travelling", "Rokaya {} to Japan and Morocco."],
    ["The past participle of \"eat\" is:", "eaten", "ate|eated|eating", "The past participle of eat is {}."],
    ["The past participle of \"fly\" is:", "flown", "flew|flied|flying", "The past participle of fly is {}."],
    ["The past participle of \"go\" is:", "gone", "went|goed|going", "The past participle of go is {}."],
    ["A famous mountain in Japan:", "Mount Fuji", "the Atlas Mountains|Mount Sinai|the Alps", "{} is in Japan."],
    ["Fast trains in Japan are called:", "bullet trains", "camel trains|steam trains|toy trains", "Fast trains in Japan are {}."],
    ["A famous dish from Morocco:", "tagine", "sushi|pizza|koshary", "{} is from Morocco."],
    ["The Colosseum is in:", "Italy", "Japan|Morocco|Egypt", "The Colosseum is in {}."],
    ["The ways of life and beliefs of a group of people are their:", "culture", "climate|currency|capital", "Ways of life and beliefs are a people's {}."],
    ["Customs passed down for a long time are:", "traditions", "inventions|accidents|predictions", "Old customs are {}."],
    ["\"Has he ever ___ sushi?\" (try)", "tried", "try|tries|trying", "Has he ever {} sushi?"],
    ["\"I ___ two amazing countries.\" (visit)", "have visited", "has visited|visited yesterday|am visiting", "I {} two amazing countries."],
    ["To travel to discover new places is to:", "explore", "ignore|stay|forget", "To discover new places is to {}."]
  ], [
    ["present perfect", "have/has + past participle"],
    ["experience", "something you have done in your life"],
    ["culture", "the way of life of a group of people"],
    ["tradition", "a custom passed down over time"],
    ["explore", "travel to discover new places"]
  ]);

  // ===== 2) A tour around Cairo: comparing places =====
  lesson(2, { title: "A tour around Cairo: comparing places", intro: "Cairo is one of the biggest and oldest cities in Africa. Let's compare places using comparatives and superlatives! 🕌🏙️",
    sections: [story("Text (written by Kanz): One day in Cairo", [
      "Our tour started at the Cairo Tower, where we enjoyed the best view of the city. Then we went to the Grand Egyptian Museum, the largest archaeological museum in the world.",
      "In the afternoon, we walked through Khan el-Khalili, one of the oldest markets in the Middle East. It was busier and noisier than the museum, but it was more colourful too.",
      "We ended the day with a felucca ride on the Nile. It was the most relaxing part of the trip."]),
      { icon: "📏", h: "Comparatives and superlatives", html: "<ul><li>Short adjectives: big → <b>bigger</b> → <b>the biggest</b>; hot → hotter → the hottest; busy → busier → the busiest.</li><li>Long adjectives: <b>more</b> beautiful → <b>the most</b> beautiful.</li><li>Irregular: good → better → <b>the best</b>; bad → worse → <b>the worst</b>; far → farther → the farthest.</li><li><b>as … as</b> for equality: <i>Alexandria is not as big as Cairo.</i></li></ul><p class=\"pg\">📄 Page 75</p>" }] }, [
    ["Where did the tour start?", "at the Cairo Tower", "at the museum|at the market|on a felucca", "The tour started {}."],
    ["The Grand Egyptian Museum is the ___ archaeological museum in the world.", "largest", "smallest|oldest|newest only", "It is the {} archaeological museum."],
    ["Khan el-Khalili is one of the ___ markets in the Middle East.", "oldest", "newest|smallest|quietest", "Khan el-Khalili is one of the {} markets."],
    ["The market was ___ than the museum.", "busier and noisier", "quieter and emptier|smaller and darker|colder", "The market was {} than the museum."],
    ["The most relaxing part of the trip was:", "the felucca ride", "the market|the tower stairs|the traffic", "The most relaxing part was {}."],
    ["The comparative of \"big\" is:", "bigger", "biger|more big|biggest", "The comparative of big is {}."],
    ["The superlative of \"hot\" is:", "the hottest", "the hotest|the most hot|hotter", "The superlative of hot is {}."],
    ["The comparative of \"busy\" is:", "busier", "busyer|more busy|busiest", "The comparative of busy is {}."],
    ["The superlative of \"good\" is:", "the best", "the goodest|the better|the most good", "The superlative of good is {}."],
    ["The comparative of \"bad\" is:", "worse", "badder|worst|more bad", "The comparative of bad is {}."],
    ["The superlative of \"beautiful\" is:", "the most beautiful", "the beautifullest|more beautiful|the beautifulest", "The superlative of beautiful is {}."],
    ["\"The market is ___ than the museum.\" (noisy)", "noisier", "noisiest|more noisy|noisy", "The market is {} than the museum."],
    ["\"Everest is the ___ mountain in the world.\" (high)", "highest", "higher|most high|high", "Everest is the {} mountain in the world."],
    ["Rewrite: \"Khan el-Khalili is busier than the museum.\" (quieter)", "The museum is quieter than Khan el-Khalili.", "Khan el-Khalili is quieter than the museum.|The museum is quietest than Khan el-Khalili.|The museum is more quiet than Khan el-Khalili.", "Rewrite: {}"],
    ["Rewrite: \"No museum is bigger than the Grand Egyptian Museum.\" (biggest)", "The Grand Egyptian Museum is the biggest museum.", "The Grand Egyptian Museum is bigger museum.|The Grand Egyptian Museum is the most big museum.|No museum is the biggest Grand Egyptian Museum.", "Rewrite: {}"],
    ["Rewrite: \"I haven't read a more interesting book than this.\" (the most)", "This is the most interesting book I have read.", "This is more interesting book I read.|This is the interestingest book.|This book is most interesting than all.", "Rewrite: {}"],
    ["\"Alexandria is not ___ big as Cairo.\"", "as", "so as|than|more", "Alexandria is not {} big as Cairo."],
    ["\"Khan el-Khalili is ___ than the museum.\" (busy)", "busier", "busiest|more busy|busy", "Khan el-Khalili is {} than the museum."],
    ["\"Khan el-Khalili is ___ colourful than the museum.\"", "more", "most|much more than|the more", "It is {} colourful than the museum."],
    ["The superlative of \"far\" is:", "the farthest", "the farest|the most far|farther", "The superlative of far is {}."],
    ["A traditional Egyptian sailing boat:", "felucca", "gondola|canoe|yacht", "A traditional Egyptian boat is a {}."],
    ["\"Cairo is one of the ___ cities in Africa.\" (large)", "largest", "larger|most large|large", "Cairo is one of the {} cities in Africa."]
  ], [
    ["comparative", "adjective form for comparing two things"],
    ["superlative", "adjective form for the most of a group"],
    ["archaeological", "related to the study of old objects and places"],
    ["market", "a place where people buy and sell"],
    ["tour", "a trip to visit several places"]
  ]);

  // ===== 3) Travel writing =====
  lesson(3, { title: "Travel writing", intro: "Write a travel blog post or postcard about a place you visited! ✍️🧳",
    sections: [story("Model postcard (written by Kanz)", [
      "Dear Grandma,",
      "Greetings from Siwa Oasis! We arrived yesterday after a long drive through the Western Desert. The oasis is greener than I expected, with thousands of palm trees and salty lakes where you can float like a cork.",
      "This morning we visited the old Shali fortress, which is made of mud and salt. Tomorrow we are going to watch the sunset at Fatnas Island. I have already tasted the sweetest dates of my life!",
      "See you soon,<br>Laila"]),
      { icon: "🧳", h: "Tips for travel writing", html: "<ul><li>Start with a greeting and where you are.</li><li>Describe places with <b>adjectives</b> and the five senses.</li><li>Mix tenses: past (what you did), present perfect (experiences so far), future (plans).</li><li>Add a feeling or opinion.</li><li>End with a closing: <i>See you soon / Best wishes</i>.</li></ul><p class=\"pg\">📄 Page 77</p>" }] }, [
    ["Who is the postcard to?", "Grandma", "a teacher|a friend called Siwa|a hotel", "The postcard is to {}."],
    ["Where is Laila?", "Siwa Oasis", "Aswan|Alexandria|Sharm el-Sheikh", "Laila is in {}."],
    ["They drove through the:", "Western Desert", "Sinai mountains|Nile Delta|Eastern Desert", "They drove through the {}."],
    ["The oasis was ___ than Laila expected.", "greener", "smaller|colder|darker", "The oasis was {} than expected."],
    ["In the salty lakes you can:", "float like a cork", "sink quickly|ski|see whales", "In the salty lakes you can {}."],
    ["The Shali fortress is made of:", "mud and salt", "steel and glass|marble|wood only", "Shali is made of {}."],
    ["Tomorrow they are going to watch the sunset at:", "Fatnas Island", "the Pyramids|Cairo Tower|the Red Sea", "They will watch the sunset at {}."],
    ["Laila tasted the sweetest:", "dates", "oranges|grapes|chocolate", "Laila tasted the sweetest {}."],
    ["\"We arrived yesterday\" is in the:", "past simple", "present perfect|future|present continuous", "\"We arrived yesterday\" is in the {}."],
    ["\"I have already tasted…\" is in the:", "present perfect", "past continuous|future|present simple", "\"I have already tasted\" is in the {}."],
    ["\"We are going to watch the sunset\" talks about the:", "future", "past|present habit|imaginary past", "This sentence talks about the {}."],
    ["A good closing for a postcard:", "See you soon", "Dear Sir|Once upon a time|Ingredients", "A good closing is \"{}\"."],
    ["A postcard usually starts with:", "a greeting", "a recipe|a list of prices|the ending", "A postcard starts with {}."],
    ["Travel writing should describe places with:", "adjectives and the senses", "only numbers|no details|codes", "Travel writing uses {}."],
    ["An online travel diary is a:", "blog", "bill|brochure for food|bus ticket", "An online travel diary is a {}."],
    ["A strong old building for defence is a:", "fortress", "farm|fountain|factory", "A strong defensive building is a {}."],
    ["Trees that grow in oases and give dates:", "palm trees", "pine trees|oak trees|maple trees", "{} grow in oases."],
    ["\"Float\" means to:", "stay on the surface of water", "sink to the bottom|fly high|run fast", "To float means to {}."],
    ["Siwa is famous for its:", "salt lakes and palm trees", "snow and ice|skyscrapers|rainforests", "Siwa is famous for its {}."],
    ["Adding feelings and opinions makes travel writing:", "more personal and interesting", "boring|shorter only|impossible", "Feelings make writing {}."],
    ["\"Greetings from…\" is a way to:", "start a postcard", "end a letter|give directions|order food", "\"Greetings from\" is a way to {}."],
    ["The model postcard was written by:", "Kanz", "Laila's teacher|a travel company|Grandma", "The model was written by {}."]
  ], [
    ["postcard", "a card with a picture sent from a trip"],
    ["blog", "an online diary"],
    ["oasis", "a green place with water in the desert"],
    ["fortress", "a strong building used for defence"],
    ["greeting", "words used to say hello"]
  ]);
})();
