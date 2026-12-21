/* p5-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "p5-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Weather and seasons =====
  lesson(1, { title: "Weather and seasons", intro: "Is it sunny, rainy or windy today? Let's talk about the weather and the four seasons! ☀️🌧️❄️🍂",
    sections: [{ icon: "🌦️", h: "Weather words", html: "<p><b>sunny ☀️, cloudy ☁️, rainy 🌧️, windy 💨, stormy ⛈️, foggy 🌫️, snowy ❄️</b></p><p><b>hot, warm, cool, cold</b></p><p><i>What's the weather like today? — It's sunny and hot.</i></p>" },
      { icon: "🍂", h: "The four seasons", html: "<ul><li><b>Spring</b>: warm; flowers bloom.</li><li><b>Summer</b>: hot and sunny; we go to the beach.</li><li><b>Autumn (fall)</b>: cool; leaves fall.</li><li><b>Winter</b>: cold; it may rain.</li></ul><p>We wear <i>a coat, a scarf and gloves</i> in winter, and <i>a T-shirt, shorts and a cap</i> in summer.</p>" }] }, [
    ["When the sun is shining, it is:", "sunny", "rainy|snowy|foggy", "When the sun is shining, it is {}."],
    ["When there are many clouds, it is:", "cloudy", "sunny|dry|hot", "When there are many clouds, it is {}."],
    ["When water falls from clouds, it is:", "rainy", "sunny|windy only|dry", "When water falls from clouds, it is {}."],
    ["When the air moves strongly, it is:", "windy", "foggy|sunny|snowy", "When the air moves strongly, it is {}."],
    ["When we can't see far because of thick cloud near the ground, it is:", "foggy", "sunny|clear|hot", "When thick cloud is near the ground, it is {}."],
    ["Thunder and lightning come with ___ weather.", "stormy", "sunny|calm|clear", "Thunder comes with {} weather."],
    ["The hottest season is:", "summer", "winter|autumn|spring", "The hottest season is {}."],
    ["The coldest season is:", "winter", "summer|spring|autumn", "The coldest season is {}."],
    ["Flowers bloom in:", "spring", "winter|autumn|no season", "Flowers bloom in {}."],
    ["Leaves fall from trees in:", "autumn", "spring|summer|no season", "Leaves fall in {}."],
    ["Another word for autumn is:", "fall", "spring|rain|snow", "Another word for autumn is {}."],
    ["In winter we wear a:", "coat", "swimsuit|T-shirt only|pair of sandals", "In winter we wear a {}."],
    ["We wear ___ on our hands when it is cold.", "gloves", "socks|a cap|shorts", "We wear {} on our hands."],
    ["We wear a ___ around our neck in winter.", "scarf", "belt|ring|watch", "We wear a {} around our neck."],
    ["In summer we often go to the:", "beach", "snow mountain|ice rink|fireplace", "In summer we go to the {}."],
    ["\"What's the weather ___ today?\"", "like", "likes|liking|love", "What's the weather {} today?"],
    ["\"It ___ raining now.\" (present continuous)", "is", "are|am|be", "It {} raining now."],
    ["The opposite of hot is:", "cold", "warm|sunny|dry", "The opposite of hot is {}."],
    ["Between hot and cold is:", "warm", "freezing|boiling|icy", "Between hot and cold is {}."],
    ["Frozen water falling from the sky is:", "snow", "rain|fog|wind", "Frozen water falling from the sky is {}."],
    ["To stay dry in the rain we use an:", "umbrella", "fan|sunglasses|ice cream", "To stay dry we use an {}."],
    ["In Egypt, summer is usually:", "hot and dry", "snowy|freezing|very foggy every day", "In Egypt, summer is usually {}."]
  ], [
    ["weather", "how hot, cold, wet or windy it is outside"],
    ["season", "one of the four parts of the year"],
    ["foggy", "with thick cloud near the ground"],
    ["umbrella", "a thing that keeps you dry in the rain"],
    ["autumn", "the season when leaves fall"]
  ]);

  // ===== 2) Natural events =====
  lesson(2, { title: "Natural events", intro: "Nature can be powerful! Earthquakes, floods and storms are natural events. How can we stay safe? 🌋🌊",
    sections: [{ icon: "🌋", h: "Natural events", html: "<ul><li><b>Earthquake</b>: the ground shakes.</li><li><b>Volcano</b>: hot melted rock (<b>lava</b>) comes out of a mountain.</li><li><b>Flood</b>: a lot of water covers the land.</li><li><b>Sandstorm</b>: strong wind carries sand (like the <b>Khamaseen</b> in Egypt).</li><li><b>Hurricane</b>: a very strong storm with wind and rain.</li></ul>" },
      { icon: "🛡️", h: "Staying safe", html: "<p>In an earthquake: <b>Drop, Cover, Hold on</b> under a strong table. In a sandstorm: stay inside and close the windows. Always listen to the news and follow instructions.</p><p><b>must / mustn't</b>: <i>You must stay calm. You mustn't use the lift.</i></p>" }] }, [
    ["When the ground shakes, it is an:", "earthquake", "flood|volcano|rainbow", "When the ground shakes, it is an {}."],
    ["A mountain that sends out hot melted rock is a:", "volcano", "hill|desert|river", "A mountain with hot melted rock is a {}."],
    ["Hot melted rock from a volcano is:", "lava", "ice|sand|mud only", "Hot melted rock is {}."],
    ["When a lot of water covers the land, it is a:", "flood", "drought|sandstorm|earthquake", "When water covers the land, it is a {}."],
    ["Strong wind that carries sand is a:", "sandstorm", "snowstorm|flood|rainbow", "Strong wind carrying sand is a {}."],
    ["The hot dusty wind in Egypt in spring is the:", "Khamaseen", "monsoon|blizzard|tsunami", "The hot dusty spring wind is the {}."],
    ["A very strong storm with wind and rain is a:", "hurricane", "breeze|drizzle|sunny day", "A very strong storm is a {}."],
    ["In an earthquake we should:", "drop, cover and hold on", "run into the street|use the lift|stand near windows", "In an earthquake we should {}."],
    ["In a sandstorm we should:", "stay inside and close the windows", "go to the desert|open the windows|play outside", "In a sandstorm we should {}."],
    ["\"You ___ stay calm.\" (it is necessary)", "must", "mustn't|can't|don't", "You {} stay calm."],
    ["\"You ___ use the lift in an earthquake.\" (it is not allowed)", "mustn't", "must|should|can", "You {} use the lift."],
    ["A long time with no rain is a:", "drought", "flood|hurricane|fog", "A long time with no rain is a {}."],
    ["A giant sea wave caused by an earthquake is a:", "tsunami", "ripple|puddle|stream", "A giant sea wave is a {}."],
    ["We should listen to the ___ to know about storms.", "news", "music only|jokes|games", "We listen to the {} to know about storms."],
    ["The opposite of \"safe\" is:", "dangerous", "careful|calm|secure", "The opposite of safe is {}."],
    ["To protect your nose and mouth in a sandstorm, wear a:", "mask", "crown|ring|tie", "In a sandstorm, wear a {}."],
    ["\"The ground ___ yesterday.\" (past of shake)", "shook", "shaked|shakes|shaking", "The ground {} yesterday."],
    ["\"The river ___ the village last year.\" (past of flood)", "flooded", "floods|flooding|flood", "The river {} the village."],
    ["Scientists who study earthquakes use machines to ___ them.", "measure", "cook|paint|sing", "Scientists {} earthquakes."],
    ["During a flood we should go to:", "higher ground", "the river bank|the basement|the beach", "During a flood we go to {}."],
    ["A strong table protects us from falling:", "objects", "rain|sunlight|music", "A strong table protects us from falling {}."],
    ["Natural events are caused by:", "nature", "people playing|homework|television", "Natural events are caused by {}."]
  ], [
    ["earthquake", "a sudden shaking of the ground"],
    ["volcano", "a mountain that sends out lava"],
    ["flood", "a lot of water covering dry land"],
    ["drought", "a long time without rain"],
    ["sandstorm", "a strong wind full of sand"]
  ]);

  // ===== 3) Once upon my imagination =====
  lesson(3, { title: "Once upon my imagination", intro: "Every great story starts with imagination! Learn how to write your own story. ✨📚",
    sections: [story("Story (written by Kanz): The Cloud That Could Not Rain", [
      "Once upon a time, there was a little cloud called Fluffy. All the other clouds could rain, but Fluffy couldn't.",
      "One hot summer, the farmers' fields were dry and the flowers were sad. Fluffy felt terrible. \"I want to help!\" she said.",
      "The Wind laughed kindly. \"Come with me to the sea, Fluffy.\" Over the sea, the Sun warmed the water, and Fluffy drank the water vapor until she was big and grey.",
      "Then Fluffy flew back to the fields and finally… it rained! The plants drank, the flowers smiled and the farmers cheered. From that day on, Fluffy was never sad again."]),
      { icon: "🧩", h: "Parts of a story", html: "<ul><li><b>Beginning</b>: <i>Once upon a time…</i> — the characters and the setting.</li><li><b>Middle</b>: the <b>problem</b>.</li><li><b>End</b>: the <b>solution</b> — <i>…and they lived happily ever after.</i></li></ul><p>A story has <b>characters</b> (who), a <b>setting</b> (where and when) and a <b>plot</b> (what happens). Stories are usually told in the <b>past simple</b>.</p>" }] }, [
    ["What is the cloud's name?", "Fluffy", "Stormy|Sunny|Windy", "The cloud's name is {}."],
    ["What was Fluffy's problem?", "She couldn't rain.", "She was too big.|She was afraid of the Sun.|She couldn't fly.", "Fluffy's problem: {}"],
    ["In which season does the story happen?", "summer", "winter|spring|autumn", "The story happens in {}."],
    ["The farmers' fields were:", "dry", "flooded|snowy|frozen", "The fields were {}."],
    ["Who helped Fluffy?", "the Wind", "the Moon|a bird|a farmer", "{} helped Fluffy."],
    ["Where did Fluffy go to get water?", "the sea", "the desert|the mountains|a city", "Fluffy went to {}."],
    ["Fluffy drank water ___ from the sea.", "vapor", "ice|sand|juice", "Fluffy drank water {}."],
    ["After drinking, Fluffy became big and:", "grey", "pink|tiny|white and thin", "Fluffy became big and {}."],
    ["At the end of the story, it:", "rained", "snowed|stopped|got darker", "At the end, it {}."],
    ["How did the farmers feel at the end?", "They cheered.", "They cried.|They got angry.|They left.", "At the end, {}"],
    ["Most stories begin with:", "Once upon a time", "The end|Goodbye|Dear Sir", "Most stories begin with \"{}\"."],
    ["The people or animals in a story are the:", "characters", "settings|titles|endings", "The people in a story are the {}."],
    ["Where and when a story happens is the:", "setting", "character|title|problem", "Where and when a story happens is the {}."],
    ["What happens in a story is the:", "plot", "author|cover|page", "What happens in a story is the {}."],
    ["The problem in a story usually comes in the:", "middle", "title|cover|first word", "The problem comes in the {}."],
    ["The solution comes at the:", "end", "beginning|title|cover", "The solution comes at the {}."],
    ["Stories are usually told in the:", "past simple", "future|imperative|present continuous", "Stories are usually told in the {}."],
    ["\"Fluffy ___ sad.\" (past of feel)", "felt", "feeled|feels|feeling", "Fluffy {} sad."],
    ["\"She ___ back to the fields.\" (past of fly)", "flew", "flied|flown|flys", "She {} back to the fields."],
    ["\"The Wind ___ kindly.\" (past of laugh)", "laughed", "laugh|laughs|laughing", "The Wind {} kindly."],
    ["A common story ending:", "…and they lived happily ever after.", "Once upon a time…|Dear friend,|Ingredients:", "A common ending is \"{}\""],
    ["The person who writes a story is the:", "author", "reader|character|setting", "The person who writes a story is the {}."]
  ], [
    ["character", "a person or animal in a story"],
    ["setting", "where and when a story happens"],
    ["plot", "what happens in a story"],
    ["imagination", "the ability to make pictures and ideas in your mind"],
    ["author", "the person who writes a story"]
  ]);
})();
