/* m3-en-u4 (built by tools/monoasm.ps1) */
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
  const PRE = "m3-en-4", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) How much screen time? =====
  lesson(1, { title: "How much screen time?", intro: "Teenagers spend hours every day on screens. How much is too much? 📱⏱️",
    sections: [story("Text (written by Kanz): A class survey", [
      "Mr Sherif's Grade 9 class did a survey about screen time. They found that the average student spends about six hours a day on screens, including two hours for schoolwork.",
      "Most of the time was spent on social media and video games. Students who used screens late at night said they felt tired in the morning and found it hard to concentrate.",
      "Health experts advise teenagers to have no more than two hours of free screen time a day, to take a break every 30 minutes, and to stop using screens an hour before bed."]),
      { icon: "🔤", h: "Grammar: quantifiers and comparatives with time", html: "<p><i>too much</i> screen time, <i>too many</i> hours, <i>not enough</i> sleep. <i>More than / less than / no more than</i> two hours.</p><p class=\"pg\">📄 Page 60</p>" }] }, [
    ["The class did a survey about:", "screen time", "school meals|sports|homework only", "The survey was about {}."],
    ["The class is in Grade:", "9", "5|7|11", "The class is in Grade {}."],
    ["The average student spends about ___ hours a day on screens.", "six", "two|ten|one", "Students spend about {} hours."],
    ["Of that time, about ___ hours are for schoolwork.", "two", "six|five|none", "About {} hours are for schoolwork."],
    ["Most screen time was spent on social media and:", "video games", "reading e-books|online lessons|maps", "Most time went on social media and {}."],
    ["Students who used screens late at night felt ___ in the morning.", "tired", "energetic|hungry|excited", "They felt {} in the morning."],
    ["Experts advise no more than ___ hours of free screen time a day.", "two", "six|eight|ten", "Experts advise no more than {} hours."],
    ["Experts advise taking a break every:", "30 minutes", "5 hours|day|week", "Take a break every {}."],
    ["Stop using screens ___ before bed.", "an hour", "a minute|a day|a week", "Stop screens {} before bed."],
    ["A study where people answer questions to collect information is a:", "survey", "surface|surgery|supply", "Collecting answers is a {}."],
    ["The usual amount, found by adding and dividing, is the:", "average", "maximum|minimum|total only", "The usual amount is the {}."],
    ["Websites and apps for sharing posts with others are:", "social media", "social studies|mass production|science labs", "Sharing apps are {}."],
    ["\"I spend ___ time on my phone.\" (more than I should)", "too much", "too many|enough|few", "I spend {} time on my phone."],
    ["\"There are ___ hours of homework.\" (more than I can do)", "too many", "too much|a little|much", "There are {} hours."],
    ["\"I don't get ___ sleep.\" (less than I need)", "enough", "too much|many|plenty of too", "I don't get {} sleep."],
    ["\"No more than two hours\" means:", "two hours at most", "at least two hours|exactly ten hours|never", "It means {}."],
    ["To focus your mind on one thing is to:", "concentrate", "celebrate|calculate|complain", "To focus is to {}."],
    ["People with special knowledge in a subject are:", "experts", "beginners|visitors|strangers", "People with special knowledge are {}."],
    ["The opposite of \"tired\" is:", "energetic", "sleepy|exhausted|weak", "The opposite of tired is {}."],
    ["Using screens late at night can affect your:", "sleep", "height|eye colour|name", "Late screens affect your {}."],
    ["The survey results suggest teenagers should:", "reduce free screen time", "use screens all night|stop studying|buy more phones", "Teenagers should {}."],
    ["The main idea of the text:", "teenagers' screen time and expert advice", "how to play video games|a class trip|buying a phone", "The main idea is {}."]
  ], [
    ["screen time", "time spent looking at screens"],
    ["survey", "a set of questions to collect information"],
    ["average", "the usual or middle amount"],
    ["social media", "apps for sharing posts with others"],
    ["concentrate", "to focus your mind"]
  ]);

  // ===== 2) Healthy digital habits =====
  lesson(2, { title: "Healthy digital habits", intro: "We can enjoy technology and still stay healthy and safe online. 🧘‍♀️💻",
    sections: [story("Text (written by Kanz): The 20-20-20 rule and more", [
      "Looking at screens for a long time can cause eye strain, headaches and neck pain. Eye doctors recommend the 20-20-20 rule: every 20 minutes, look at something 20 feet (about 6 metres) away for 20 seconds.",
      "Good posture is also important. Sit up straight, keep the screen at eye level and don't hold your phone too close to your face.",
      "Online, be kind and careful: never share your password, think before you post, and tell an adult if someone bullies you. Remember that once something is online, it can be very difficult to delete."]),
      { icon: "🔤", h: "Grammar: imperatives and must / mustn't", html: "<p>Imperatives give instructions: <i>Sit up straight. Don't share your password.</i> <b>must</b> = necessary: <i>You must protect your data.</i> <b>mustn't</b> = not allowed: <i>You mustn't bully others.</i></p><p class=\"pg\">📄 Page 62</p>" }] }, [
    ["Looking at screens for a long time can cause eye:", "strain", "colour change|growth|sight improvement", "It can cause eye {}."],
    ["Long screen use can also cause headaches and ___ pain.", "neck", "tooth|foot|ear", "It can cause {} pain."],
    ["In the 20-20-20 rule, every 20 minutes you look at something:", "20 feet away", "20 cm away|on your phone|on the ceiling only", "You look at something {}."],
    ["In the 20-20-20 rule, you look away for:", "20 seconds", "20 minutes|2 hours|2 seconds", "You look away for {}."],
    ["20 feet is about:", "6 metres", "20 metres|2 metres|60 metres", "20 feet is about {}."],
    ["Good posture means you should sit:", "up straight", "lying down|bent forward|on the floor always", "Sit {}."],
    ["The screen should be at ___ level.", "eye", "knee|floor|chest", "Keep the screen at {} level."],
    ["You should never share your:", "password", "good ideas|homework tips|hobbies", "Never share your {}."],
    ["If someone bullies you online you should:", "tell an adult", "bully them back|keep it secret|delete your friends", "You should {}."],
    ["Once something is online it can be difficult to:", "delete", "see|share|find", "It is hard to {} it."],
    ["\"___ up straight.\" (imperative, sit)", "Sit", "Sitting|To sit|Sits", "{} up straight."],
    ["\"___ share your password.\" (negative imperative)", "Don't", "Not|No|Doesn't", "{} share your password."],
    ["\"You ___ protect your data.\" (necessary)", "must", "mustn't|don't have|can't to", "You {} protect your data."],
    ["\"You ___ bully others.\" (not allowed)", "mustn't", "must|have to|should to", "You {} bully others."],
    ["The way you hold your body when sitting or standing is your:", "posture", "poster|position only|postcard", "How you hold your body is your {}."],
    ["Tiredness or pain in the eyes is eye:", "strain", "train|stain|string", "Tired eyes have {}."],
    ["Hurting or frightening someone again and again is:", "bullying", "building|bubbling|booking", "Repeatedly hurting someone is {}."],
    ["A secret word you use to log in is a:", "password", "passport|passage|pastime", "A secret login word is a {}."],
    ["To put a message or photo online is to:", "post", "paste|print|pause", "Putting something online is to {}."],
    ["The opposite of \"careful\" is:", "careless", "cautious|safe|thoughtful", "The opposite of careful is {}."],
    ["\"Think before you post\" means:", "consider the effects before sharing", "post as fast as possible|never think|copy others", "It means {}."],
    ["The main idea of the text:", "staying healthy and safe with technology", "how to fix a phone|a football match|buying glasses", "The main idea is {}."]
  ], [
    ["eye strain", "tiredness or pain in the eyes"],
    ["posture", "how you hold your body"],
    ["cyberbullying", "bullying someone online"],
    ["password", "a secret word to log in"],
    ["digital footprint", "the trace you leave online"]
  ]);

  // ===== 3) Better ways to spend free time =====
  lesson(3, { title: "Better ways to spend free time", intro: "Free time can be fun AND useful. Let's find great alternatives to endless scrolling! 🚴📚",
    sections: [story("Text (written by Kanz): Ali's challenge", [
      "Ali decided to take a one-week challenge: only one hour of free screen time a day. At first he felt bored and didn't know what to do.",
      "Then he started reading a mystery novel, joined his cousins for football in the evenings and helped his grandmother in her small garden. He even learnt to cook a simple dish.",
      "By the end of the week Ali felt more relaxed, slept better and had more interesting things to talk about. \"Spare time is precious,\" he said. \"I want to use it in ways that make me grow.\""]),
      { icon: "🔤", h: "Grammar: adjectives with -ed and -ing", html: "<p><b>-ed</b> adjectives describe feelings: <i>I was bored / interested / relaxed.</i> <b>-ing</b> adjectives describe the thing that causes the feeling: <i>The film was boring / interesting / relaxing.</i></p><p class=\"pg\">📄 Page 64</p>" }] }, [
    ["Ali's challenge lasted:", "one week", "one day|one month|one year", "The challenge lasted {}."],
    ["During the challenge Ali allowed himself ___ of free screen time a day.", "one hour", "five hours|no time at all|ten minutes", "He allowed {} a day."],
    ["At first Ali felt:", "bored", "excited|angry|sick", "At first he felt {}."],
    ["Ali started reading a ___ novel.", "mystery", "romance|cookery|science fiction comic", "He read a {} novel."],
    ["In the evenings Ali played football with his:", "cousins", "teachers|neighbours' dogs|classmates only", "He played with his {}."],
    ["Ali helped his grandmother in her:", "garden", "shop|kitchen only|office", "He helped in her {}."],
    ["Ali even learnt to:", "cook a simple dish", "drive a car|fly a plane|build a house", "He learnt to {}."],
    ["By the end of the week Ali:", "slept better", "slept less|felt worse|stopped reading", "By the end he {}."],
    ["Ali says spare time is:", "precious", "useless|boring|cheap", "Spare time is {}."],
    ["Ali wants to use his time in ways that make him:", "grow", "lazy|tired|bored", "He wants to {}."],
    ["\"The film was very ___.\" (bore, describes the film)", "boring", "bored|bore|bores", "The film was very {}."],
    ["\"I was ___ during the film.\" (bore, feeling)", "bored", "boring|bore|boredom", "I was {} during the film."],
    ["\"Gardening is ___.\" (relax, describes the activity)", "relaxing", "relaxed|relax|relaxes", "Gardening is {}."],
    ["\"Ali felt ___ after the week.\" (relax, feeling)", "relaxed", "relaxing|relax|relaxation", "Ali felt {}."],
    ["\"The novel was so ___!\" (interest)", "interesting", "interested|interest|interests", "The novel was so {}!"],
    ["Free time is also called:", "spare time", "spare parts|part time|full time", "Free time is {}."],
    ["Very valuable is:", "precious", "previous|pretty|practical", "Very valuable means {}."],
    ["Moving through content on a screen with your finger is:", "scrolling", "strolling|scoring|scrubbing", "Moving through content is {}."],
    ["A story with a puzzle or crime to solve is a:", "mystery", "mastery|ministry|misery", "A puzzle story is a {}."],
    ["The opposite of \"bored\" is:", "interested", "tired|sleepy|uninterested", "The opposite of bored is {}."],
    ["A difficult task that tests your ability is a:", "challenge", "change|charge|channel", "A testing task is a {}."],
    ["The main idea of the text:", "finding useful and fun ways to spend free time", "how to play football|a cookery lesson|a mystery story", "The main idea is {}."]
  ], [
    ["spare time", "free time"],
    ["precious", "very valuable"],
    ["challenge", "a difficult task that tests you"],
    ["scrolling", "moving through content on a screen"],
    ["hobby", "an activity you enjoy in your free time"]
  ]);
})();
