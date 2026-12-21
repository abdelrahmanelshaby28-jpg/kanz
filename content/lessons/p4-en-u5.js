/* p4-en-u5 (built by tools/monoasm.ps1) */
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
  const PRE = "p4-en-5", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Different jobs =====
  lesson(1, { title: "Different jobs", intro: "Doctors, teachers, farmers, pilots… Every job is important. Let's learn about jobs and their tools! 👩‍⚕️👨‍🌾✈️",
    sections: [{ icon: "🧰", h: "Jobs and tools", html: "<ul><li>👨‍🍳 A <b>chef</b> cooks food – uses a pan and a knife.</li><li>👩‍🔧 A <b>mechanic</b> fixes cars – uses a spanner.</li><li>👨‍🌾 A <b>farmer</b> grows crops – uses a hoe and a tractor.</li><li>✈️ A <b>pilot</b> flies planes.</li><li>👨‍🚒 A <b>firefighter</b> wears a <b>helmet</b> and <b>protective</b> clothes.</li><li>🦷 A <b>dentist</b> looks after our teeth.</li><li>👩‍💻 A <b>programmer</b> writes computer programs.</li></ul>" },
      { icon: "🗣️", h: "Language", html: "<p>What does he do? – He's a pilot. Where does she work? – She works in a hospital.</p>" }] }, [
    ["A chef:", "cooks food", "flies planes|fixes cars|teaches", "A chef {}."],
    ["A mechanic:", "fixes cars", "cooks food|grows crops|draws pictures", "A mechanic {}."],
    ["A farmer:", "grows crops", "flies planes|fixes teeth|writes programs", "A farmer {}."],
    ["A pilot:", "flies planes", "fixes cars|cooks|cuts hair", "A pilot {}."],
    ["A dentist looks after our:", "teeth", "cars|plants|hair", "A dentist looks after our {}."],
    ["A firefighter wears a:", "helmet", "chef's hat|crown|swimsuit", "A firefighter wears a {}."],
    ["A firefighter's clothes are:", "protective", "colorful only|wet|paper", "A firefighter's clothes are {}."],
    ["A programmer works with:", "computers", "cows|bread|bricks", "A programmer works with {}."],
    ["A mechanic uses a:", "spanner", "stethoscope|paintbrush|whistle", "A mechanic uses a {}."],
    ["A doctor uses a:", "stethoscope", "spanner|hoe|oven", "A doctor uses a {}."],
    ["A farmer drives a:", "tractor", "plane|ambulance|fire engine", "A farmer drives a {}."],
    ["\"What does he do?\" – \"He ____ a teacher.\"", "is", "are|am|do", "He {} a teacher."],
    ["\"Where ____ she work?\"", "does", "do|is|are", "Where {} she work?"],
    ["\"She ____ in a hospital.\"", "works", "work|working|is work", "She {} in a hospital."],
    ["A nurse works in a:", "hospital", "farm|bakery|garage", "A nurse works in a {}."],
    ["A mechanic works in a:", "garage", "school|hospital|library", "A mechanic works in a {}."],
    ["A teacher works in a:", "school", "garage|field|kitchen", "A teacher works in a {}."],
    ["A person who drives a bus is a:", "bus driver", "pilot|chef|vet", "A person who drives a bus is a {}."],
    ["A person who builds houses is a:", "builder", "baker|banker|barber", "A person who builds houses is a {}."],
    ["A person who cuts hair is a:", "barber / hairdresser", "builder|dentist|farmer", "A person who cuts hair is a {}."],
    ["A job that helps sick animals:", "vet", "pilot|chef|tailor", "A {} helps sick animals."],
    ["Every job is:", "important", "useless|easy|boring", "Every job is {}."]
  ], [["chef", "a person who cooks food"], ["mechanic", "a person who fixes cars"], ["protective", "keeping you safe"], ["helmet", "a hard hat that protects your head"], ["programmer", "a person who writes computer programs"]]);

  // ===== 2) Jobs I love =====
  lesson(2, { title: "Jobs I love", intro: "What do you want to be when you grow up? Let's talk about our dream jobs and why! 🌟",
    sections: [{ icon: "🌟", h: "Talking about the future", html: "<p>I <b>want to be</b> a doctor <b>because</b> I want to help sick people.<br>I <b>would like to be</b> an engineer because I love building things.<br>When I grow up, I <b>will</b> be a scientist.</p>" },
      { icon: "🎯", h: "Skills", html: "<p>A doctor needs to be <b>caring</b>. An engineer needs to be good at <b>math</b>. An artist needs to be <b>creative</b>. A pilot needs to be <b>brave</b> and <b>careful</b>.</p>" }] }, [
    ["\"I want to ____ a doctor.\"", "be", "is|am|being", "I want to {} a doctor."],
    ["\"I want to be a vet ____ I love animals.\"", "because", "but|or|so that never", "I want to be a vet {} I love animals."],
    ["\"When I grow up, I ____ be a pilot.\"", "will", "am|was|did", "When I grow up, I {} be a pilot."],
    ["A doctor needs to be:", "caring", "lazy|rude|careless", "A doctor needs to be {}."],
    ["An engineer needs to be good at:", "math", "sleeping|shouting|cooking only", "An engineer needs to be good at {}."],
    ["An artist needs to be:", "creative", "bored|angry|slow", "An artist needs to be {}."],
    ["A firefighter needs to be:", "brave", "afraid of everything|lazy|careless", "A firefighter needs to be {}."],
    ["\"Creative\" means:", "good at making new ideas", "very tired|very rich|very loud", "Creative means {}."],
    ["\"Brave\" means:", "not afraid", "scared|weak|lazy", "Brave means {}."],
    ["\"Caring\" means:", "kind and helpful to others", "rude|angry|lazy", "Caring means {}."],
    ["If you love animals, a good job is:", "vet", "pilot|banker|mechanic", "If you love animals, a good job is {}."],
    ["If you love cooking, a good job is:", "chef", "dentist|pilot|police officer", "If you love cooking, a good job is {}."],
    ["If you love space, a good job is:", "astronaut", "baker|farmer|tailor", "If you love space, a good job is {}."],
    ["If you love computers, a good job is:", "programmer", "farmer|vet|chef", "If you love computers, a good job is {}."],
    ["An astronaut travels to:", "space", "the sea bottom|the market|the farm", "An astronaut travels to {}."],
    ["\"I would like to be\" means:", "I want to be", "I was|I am not|I hate being", "\"I would like to be\" means {}."],
    ["To reach your dream job you should:", "study hard", "stop learning|sleep in class|give up", "To reach your dream job you should {}."],
    ["The opposite of \"brave\" is:", "scared", "strong|bold|clever", "The opposite of brave is {}."],
    ["The opposite of \"careful\" is:", "careless", "careful|safe|slow", "The opposite of careful is {}."],
    ["\"What do you want to be?\" asks about your:", "future job", "age|address|lunch", "It asks about your {}."],
    ["A teacher needs to be:", "patient", "angry|lazy|rude", "A teacher needs to be {}."],
    ["\"Patient\" means:", "able to wait calmly", "always in a hurry|angry|sleepy", "Patient means {}."]
  ], [["dream job", "the job you hope to do"], ["creative", "good at new ideas"], ["brave", "not afraid"], ["caring", "kind to others"], ["patient", "calm when waiting"]]);

  // ===== 3) Story time: The Lost House =====
  lesson(3, { title: "Story time: The Lost House", intro: "A little snail loses its way home. Who helps it? (A story written for practice.) 🐌🏠",
    sections: [story("The Lost House (a practice story)", [
      "Sami the snail went for a walk after the rain. He looked at flowers and talked to ants. When the sun went down, he wanted to go home, but he didn't know the way!",
      "\"I've lost my house!\" he cried. \"Silly Sami,\" laughed a frog. \"Your house is on your back!\" But Sami meant his favorite place: a big green leaf under the old tree.",
      "A kind bee flew high and looked around. \"I can see the old tree!\" she said. \"Follow me. Go straight, then turn left at the red flower.\"",
      "Sami followed the bee slowly. Finally he saw his big green leaf. \"Thank you, Bee!\" he said. \"Next time I'll remember the way: the red flower, then the old tree.\""]),
      { icon: "💡", h: "The lesson", html: "<p>Friends help each other. And it's smart to remember landmarks so you don't get lost.</p>" }] }, [
    ["Who is the main character?", "Sami the snail", "a frog|an ant|a bird", "The main character is {}."],
    ["When did Sami go for a walk?", "after the rain", "at midnight|in the snow|before breakfast", "Sami went for a walk {}."],
    ["What was Sami's problem?", "he didn't know the way home", "he was hungry|he lost his shell|he was sick", "Sami's problem: {}."],
    ["Who laughed at Sami?", "a frog", "a bee|an ant|a tree", "{} laughed at Sami."],
    ["The frog said Sami's house is:", "on his back", "under the sea|in the sky|in a box", "The frog said Sami's house is {}."],
    ["Sami's favorite place was:", "a big green leaf under the old tree", "a red car|a school|a river", "Sami's favorite place was {}."],
    ["Who helped Sami?", "a kind bee", "a frog|a cat|a fish", "{} helped Sami."],
    ["How did the bee find the tree?", "she flew high and looked around", "she dug a hole|she asked a fish|she slept", "The bee found the tree because {}."],
    ["The bee said: turn left at the:", "red flower", "blue car|big rock|small pond", "Turn left at the {}."],
    ["How did Sami follow the bee?", "slowly", "very fast|by flying|by swimming", "Sami followed the bee {}."],
    ["At the end Sami said:", "Thank you, Bee!", "Go away!|I'm hungry!|Where am I?", "Sami said \"{}\""],
    ["The lesson of the story:", "friends help each other", "never go outside|frogs are kind|rain is bad", "The lesson: {}."],
    ["\"Lost\" means:", "not able to find the way", "very happy|very fast|full", "Lost means {}."],
    ["A \"landmark\" is:", "a place you remember to find your way", "a kind of food|a toy|a song", "A landmark is {}."],
    ["The past of \"fly\" is:", "flew", "flied|flown|flying", "The past of fly is {}."],
    ["The past of \"cry\" is:", "cried", "cryed|crys|crying", "The past of cry is {}."],
    ["The opposite of \"lost\" is:", "found", "missing|gone|left", "The opposite of lost is {}."],
    ["The opposite of \"slowly\" is:", "quickly", "slow|softly|sadly", "The opposite of slowly is {}."],
    ["Snails carry a ____ on their backs.", "shell", "bag|leaf|stone", "Snails carry a {} on their backs."],
    ["\"Go straight, then turn left\" are:", "directions", "colors|feelings|numbers", "They are {}."],
    ["The bee was:", "kind and helpful", "rude|lazy|angry", "The bee was {}."],
    ["A good new title for the story:", "Sami Finds His Way", "The Angry Frog|A Day at School|The Big Rain Cloud", "A good title is {}."]
  ], [["lost", "unable to find the way"], ["landmark", "a place that helps you find your way"], ["shell", "the hard home on a snail's back"], ["directions", "instructions for going somewhere"], ["follow", "go after someone"]]);

  // ===== 4) Writing non-fiction =====
  lesson(4, { title: "Writing non-fiction", intro: "Non-fiction tells true things: facts about real jobs, places and animals. Let's learn how to write it! 📰",
    sections: [{ icon: "📰", h: "Fiction or non-fiction?", html: "<ul><li><b>Fiction</b>: made-up stories (a talking snail, a magic coat).</li><li><b>Non-fiction</b>: true information (how bees make honey, what a firefighter does).</li></ul>" },
      { icon: "🧱", h: "Features of non-fiction", html: "<p>title – headings – facts – pictures with captions – sometimes a glossary (word list) – no characters' feelings or magic.</p><p>Example: <b>Firefighters</b> — Firefighters put out fires and save people. They wear helmets and protective clothes. They use hoses to spray water.</p>" }] }, [
    ["Non-fiction gives:", "true information", "made-up stories|only jokes|magic", "Non-fiction gives {}."],
    ["Fiction is:", "made-up stories", "only facts|a dictionary|a map", "Fiction is {}."],
    ["Which is non-fiction?", "How Bees Make Honey", "The Magic Flying Coat|The Talking Snail|The Dragon's Castle", "\"{}\" is non-fiction."],
    ["Which is fiction?", "The Talking Snail", "Firefighters at Work|The Nile River|Facts About Camels", "\"{}\" is fiction."],
    ["A caption is:", "words under a picture", "the last page|a kind of hat|a question", "A caption is {}."],
    ["A glossary is:", "a list of words and their meanings", "a picture|a title|a story ending", "A glossary is {}."],
    ["Headings help to:", "organize information", "hide facts|make the text longer|confuse readers", "Headings help to {}."],
    ["Firefighters use ____ to spray water.", "hoses", "spoons|pencils|brooms", "Firefighters use {} to spray water."],
    ["A non-fiction text about jobs might tell us:", "what tools a worker uses", "a dragon's favorite food|a magic spell|a ghost story", "It might tell us {}."],
    ["Non-fiction writing uses:", "facts", "magic|talking animals|made-up places", "Non-fiction writing uses {}."],
    ["\"Non\" in \"non-fiction\" means:", "not", "very|again|before", "\"Non\" means {}."],
    ["An encyclopedia is:", "a non-fiction book", "a fairy tale|a comic only|a song book", "An encyclopedia is {}."],
    ["A recipe is a non-fiction text that tells you how to:", "cook something", "fly|sing|sleep", "A recipe tells you how to {}."],
    ["Present simple is used for facts, like:", "Bees make honey.", "Bees made honey yesterday only.|Bees will make cake.|Bees are making a castle.", "\"{}\" is a fact."],
    ["\"Firefighters ____ people.\"", "save", "saves|saving|saved tomorrow", "Firefighters {} people."],
    ["\"A pilot ____ planes.\"", "flies", "fly|flying|flied", "A pilot {} planes."],
    ["Before writing non-fiction we should:", "research the facts", "make up facts|copy without reading|guess everything", "Before writing we should {}."],
    ["A good non-fiction title:", "Doctors and Their Tools", "The Doctor Who Became a Bird|Once Upon a Time|The Magic Pen", "A good title is \"{}\"."],
    ["Pictures in non-fiction help us:", "understand the facts", "forget the facts|laugh only|skip reading", "Pictures help us {}."],
    ["\"Real\" means:", "true, not made up", "magic|imaginary|fake", "Real means {}."],
    ["The opposite of \"true\" is:", "false", "real|right|correct", "The opposite of true is {}."],
    ["A newspaper report is:", "non-fiction", "a fairy tale|a poem only|a riddle", "A newspaper report is {}."]
  ], [["non-fiction", "writing with true information"], ["fiction", "made-up stories"], ["caption", "words under a picture"], ["glossary", "a list of words and meanings"], ["heading", "a title for a part of a text"]]);
})();
