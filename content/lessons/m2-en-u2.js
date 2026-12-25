/* m2-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "m2-en-2", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Protecting your privacy online =====
  lesson(1, { title: "Protecting your privacy online", intro: "Everything you do online leaves a trace — your digital footprint. Learn how to keep your information safe! 🔐👣",
    sections: [story("Text (written by Kanz): Your digital footprint", [
      "The internet is a big part of our lives. Every post, comment, photo and search leaves a digital footprint that can stay online for years.",
      "Some information is private: your full address, phone number, school name and passwords. Never share it with strangers online.",
      "Use strong passwords with letters, numbers and symbols, and don't use the same password everywhere. Think before you click on links or download files.",
      "Remember: be kind online. A good digital footprint can help you in the future, but a bad one can hurt you."]),
      { icon: "🛡️", h: "Online safety tips", html: "<ul><li>Keep personal information <b>private</b>.</li><li>Use <b>strong passwords</b> and keep them secret.</li><li>Check <b>privacy settings</b>.</li><li>Tell a trusted adult if something online worries you.</li><li>Be respectful — no <b>cyberbullying</b>.</li></ul><p class=\"pg\">📄 Page 28</p>" }] }, [
    ["The trace you leave online is your:", "digital footprint", "fingerprint|shoe size|email address only", "The trace you leave online is your {}."],
    ["A digital footprint can stay online for:", "years", "a minute|one day only|never", "A digital footprint can stay online for {}."],
    ["Information you should keep private:", "your password", "your favourite colour|the weather|a book title", "You should keep {} private."],
    ["A strong password has:", "letters, numbers and symbols", "only your name|only 1234|your birthday only", "A strong password has {}."],
    ["You shouldn't use the same password:", "everywhere", "once|for one site|ever again", "Don't use the same password {}."],
    ["Before clicking on links you should:", "think carefully", "click quickly|share them|ignore safety", "Before clicking links you should {}."],
    ["If something online worries you, tell:", "a trusted adult", "a stranger|nobody|everyone online", "Tell {} if something worries you."],
    ["Being unkind to people online is called:", "cyberbullying", "chatting|blogging|gaming", "Being unkind online is {}."],
    ["Settings that control who sees your information are:", "privacy settings", "sound settings|display settings|time settings", "{} control who sees your information."],
    ["The opposite of \"private\" is:", "public", "secret|personal|hidden", "The opposite of private is {}."],
    ["The opposite of \"safe\" is:", "dangerous", "secure|protected|careful", "The opposite of safe is {}."],
    ["The opposite of \"strong\" is:", "weak", "powerful|tough|hard", "The opposite of strong is {}."],
    ["A good digital footprint can ___ you in the future.", "help", "hurt|delete|stop", "A good footprint can {} you."],
    ["People you don't know are:", "strangers", "relatives|classmates|teachers", "People you don't know are {}."],
    ["\"Personal information\" includes your:", "home address", "favourite film genre|the capital of Egypt|a maths rule", "Personal information includes your {}."],
    ["\"Download\" means to:", "copy a file from the internet to your device", "delete a file|print a file|send a letter", "To download means to {}."],
    ["\"Be kind online\" means:", "be respectful to others", "post mean comments|share secrets|ignore rules", "\"Be kind online\" means {}."],
    ["A fake message that tries to steal your password is:", "phishing", "fishing for fish|gaming|streaming", "A fake message stealing passwords is {}."],
    ["You should check a website is ___ before buying.", "secure", "colourful|old|slow", "Check a website is {} before buying."],
    ["\"Think before you post\" because posts can be:", "hard to delete", "invisible|free|always private", "Posts can be {}."],
    ["\"The internet is a big part of our lives\" — this is the writer's:", "opinion and observation", "joke|recipe|address", "This sentence is the writer's {}."],
    ["Online safety is important for:", "everyone", "only adults|only teachers|nobody", "Online safety is important for {}."]
  ], [
    ["digital footprint", "the trace of everything you do online"],
    ["privacy", "keeping personal information to yourself"],
    ["password", "a secret word or code to enter an account"],
    ["cyberbullying", "being unkind to someone online"],
    ["phishing", "fake messages that try to steal information"]
  ]);

  // ===== 2) The passive voice =====
  lesson(2, { title: "The passive voice", intro: "Sometimes the action is more important than who did it. Then we use the passive voice! 🔄",
    sections: [{ icon: "🔄", h: "Present simple passive", html: "<p>am / is / are + <b>past participle</b>.</p><p>Active: <i>Teachers <b>explain</b> the lessons.</i> → Passive: <i>The lessons <b>are explained</b> (by teachers).</i></p><p>Active: <i>People <b>speak</b> English in many countries.</i> → Passive: <i>English <b>is spoken</b> in many countries.</i></p>" },
      { icon: "⏪", h: "Past simple passive", html: "<p>was / were + past participle: <i>The phone <b>was invented</b> in 1876. The pyramids <b>were built</b> thousands of years ago.</i></p><p>We use <b>by</b> only when the doer is important.</p><p class=\"pg\">📄 Page 30</p>" }, { icon: "📘", h: "Language in Use — page 31", html: "<p><b>Language in Use</b> — page 31:</p><p>6) Study the following examples: People create a digital trail. (Active) / A digital trail is created by people. (Passive). You should limit the use of social media. (Active) / The use of social media should be limited. (Passive).</p><p>7) Change the sentences from active to passive: 1. People upload videos on social media. 2. You should protect your privacy on the internet. 3. Teachers explain the rules of behavior in the classroom. 4. We use strong passwords to protect our data. 5. Students should follow the school rules.</p><p><b>Tip</b> — Present Simple Passive: object + am, is, are + p.p. People share photos online. (Active) / Photos are shared online. (Passive). Modal Passive: object + Modal + be + p.p. You should keep your passwords secret. (Active) / Your passwords should be kept secret. (Passive).</p><p>8) Choose the correct answer from a, b, c or d: 1. Passwords should be changed by users often. 2. Important data is saved by the system every hour. 3. Online profiles should be designed carefully. 4. Personal photos should not be shared without permission.</p>" }] }, [
    ["Present simple passive = am/is/are + :", "past participle", "verb-ing|infinitive|past simple only", "The present passive is am/is/are + {}."],
    ["Past simple passive = was/were + :", "past participle", "verb-ing|infinitive|base form", "The past passive is was/were + {}."],
    ["\"Strong passwords ___ to protect our information.\" (use)", "are used", "is used|use|are using", "Strong passwords {} to protect our information."],
    ["\"Passwords ___ by users often.\" (should change)", "should be changed", "should change|are changing|should changed", "Passwords {} by users often."],
    ["\"Your passwords ___ secret.\" (should keep)", "should be kept", "should keep|are kept|should kept", "Your passwords {} secret."],
    ["\"Photos ___ online.\" (share)", "are shared", "is shared|are share|shares", "Photos {} online."],
    ["Passive of \"Teachers explain lessons using smartboards.\":", "Lessons are explained using smartboards.", "Lessons explain using smartboards.|Lessons is explained using smartboards.|Lessons are explain using smartboards.", "Passive: {}"],
    ["Passive of \"People upload videos on social media.\":", "Videos are uploaded on social media.", "Videos upload on social media.|Videos is uploaded on social media.|Videos are upload by social media.", "Passive: {}"],
    ["\"Personal photos ___ without permission.\" (should not share)", "should not be shared", "should not share|are not sharing|should not shared", "Personal photos {} without permission."],
    ["\"The pyramids ___ thousands of years ago.\" (build)", "were built", "was built|are built|built", "The pyramids {} thousands of years ago."],
    ["\"The rules of behavior ___ by teachers.\" (explain)", "are explained", "is explained|are explain|explains", "The rules of behavior {} by teachers."],
    ["\"Videos ___ on social media.\" (upload)", "are uploaded", "is uploaded|are upload|uploads", "Videos {} on social media."],
    ["We use \"by\" in the passive when:", "the doer is important", "the doer is not important|always|never", "We use by when {}."],
    ["The past participle of \"write\" is:", "written", "wrote|writed|writing", "The past participle of write is {}."],
    ["The past participle of \"see\" is:", "seen", "saw|seed|seeing", "The past participle of see is {}."],
    ["The past participle of \"build\" is:", "built", "builded|build|building", "The past participle of build is {}."],
    ["\"Important data ___ by the system every hour.\" (save)", "is saved", "are saved|is save|saves", "Important data {} by the system every hour."],
    ["\"Emails ___ every day by millions of people.\" (send)", "are sent", "is sent|are send|send", "Emails {} every day."],
    ["\"Our data ___ online.\" (store)", "is stored", "are stored|is store|stores", "Our data {} online."],
    ["\"The use of social media ___ .\" (should limit)", "should be limited", "should limit|is limited by|should limited", "The use of social media {}."],
    ["In \"A digital trail is created by people\" the doer is:", "people", "the digital trail|nobody|the tense", "The doer is {}."],
    ["\"Students should follow the school rules.\" → \"The school rules should ___.\"", "be followed", "followed|be follow|being followed", "The school rules should {}."]
  ], [
    ["passive voice", "a form where the object becomes the subject"],
    ["active voice", "a form where the subject does the action"],
    ["past participle", "the 3rd verb form, like written"],
    ["doer", "the person or thing that does the action"],
    ["by", "word used to show the doer in the passive"]
  ]);

  // ===== 3) Story time and summaries =====
  lesson(3, { title: "Story time and summaries", intro: "Read an original Kanz story about a clever young inventor and practise summarising it. 📚🤖",
    sections: [story("Story (written by Kanz): Salma's Smart Lamp", [
      "Salma lived in a village where the electricity often went off at night. Her little brother couldn't do his homework in the dark.",
      "Salma loved science. She collected an old solar panel, a battery and some LED lights from broken toys, and she started to build a lamp.",
      "Her first two tries failed — the light was too weak. Some neighbours laughed, but her grandmother said, \"Every mistake teaches you something.\"",
      "On the third try, the lamp shone brightly all night. Soon Salma was helped by her teacher to make ten more lamps for families in the village. She learned that patience and creativity can solve real problems."]),
      { icon: "✍️", h: "Summary tips", html: "<p>Who? Where? What was the problem? What happened? How did it end? Answer these in about five sentences, using your own words.</p><p class=\"pg\">📄 Page 32</p>" }] }, [
    ["Where did Salma live?", "in a village", "in a big city|on a ship|in a desert camp", "Salma lived {}."],
    ["What was the problem in the village?", "The electricity often went off at night.", "There was no school.|There were no children.|It never got dark.", "The problem: {}"],
    ["Who couldn't do his homework in the dark?", "her little brother", "her father|her teacher|her neighbour", "{} couldn't do his homework in the dark."],
    ["What did Salma love?", "science", "football|cooking|painting only", "Salma loved {}."],
    ["Salma built a:", "lamp", "car|robot dog|radio", "Salma built a {}."],
    ["Salma used an old:", "solar panel", "television|fridge|washing machine", "Salma used an old {}."],
    ["How many times did Salma fail?", "twice", "once|five times|never", "Salma failed {}."],
    ["Why did the first lamps fail?", "The light was too weak.", "They were too big.|They were stolen.|They were too hot.", "They failed because {}"],
    ["What did her grandmother say?", "Every mistake teaches you something.", "Buy a new lamp.|Science is useless.|Stop trying.", "Her grandmother said: \"{}\""],
    ["On which try did the lamp work?", "the third", "the first|the second|the tenth", "The lamp worked on {} try."],
    ["Who helped Salma make more lamps?", "her teacher", "the neighbours who laughed|a stranger|nobody", "Salma was helped by {}."],
    ["How many more lamps did they make?", "ten", "two|a hundred|one", "They made {} more lamps."],
    ["The lesson of the story is that ___ can solve real problems.", "patience and creativity", "luck and money|anger|giving up", "The lesson: {} can solve real problems."],
    ["Salma is a good example of a young:", "inventor", "singer|footballer|pilot", "Salma is a young {}."],
    ["\"Salma was helped by her teacher\" is in the:", "passive voice", "present continuous|future|imperative", "This sentence is in the {}."],
    ["The neighbours laughed, which shows they:", "didn't believe in her at first", "helped her|were scientists|built the lamp", "The neighbours {}."],
    ["A summary of a story should answer:", "who, where, what happened and how it ended", "only the title|only the author's age|the page numbers", "A summary answers {}."],
    ["\"Patience\" means:", "keeping calm and trying again", "giving up quickly|getting angry|running fast", "Patience means {}."],
    ["The opposite of \"weak\" is:", "strong", "dim|soft|small", "The opposite of weak is {}."],
    ["\"Shone\" is the past of:", "shine", "show|share|shout", "Shone is the past of {}."],
    ["The story is told in the:", "past simple", "present continuous|future simple|imperative", "The story is told in the {}."],
    ["This story was written by:", "Kanz", "a famous novelist|Salma|the grandmother", "This story was written by {}."]
  ], [
    ["inventor", "a person who creates something new"],
    ["solar panel", "a device that turns sunlight into electricity"],
    ["patience", "staying calm and trying again"],
    ["creativity", "the ability to make new ideas"],
    ["summary", "a short retelling in your own words"]
  ]);
})();
