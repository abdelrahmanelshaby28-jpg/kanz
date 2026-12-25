/* m1-en-u2b — Grammar: Present Continuous (book Unit 2) */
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
  const PRE = "m1-en-2", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Present Continuous (book Unit 2) =====
  lesson(4, { title: "Grammar: Present Continuous", intro: "What are you doing right now? Learn the present continuous and how it differs from the present simple. 🏃‍♀️⏰",
    sections: [{ icon: "🔤", h: "Form: am / is / are + verb-ing", html: "<p><b>I am</b> working. <b>He / She / It is</b> working. <b>We / You / They are</b> working.</p><p>Negative: <i>She isn't working.</i> Question: <i>Are they working?</i> Short answers: <i>Yes, they are. / No, they aren't.</i></p>" },
      { icon: "✏️", h: "Spelling of -ing", html: "<ul><li>Most verbs add <b>-ing</b>: play → playing, study → studying, read → reading.</li><li>Verbs ending in <b>e</b> drop it: write → writing, make → making, dance → dancing.</li><li>Short verbs with one vowel + one consonant double the consonant: run → running, sit → sitting, swim → swimming, stop → stopping.</li><li>Verbs ending in <b>ie</b> change to <b>y</b>: lie → lying, die → dying.</li></ul>" },
      { icon: "⏰", h: "When do we use it?", html: "<ul><li>An action happening <b>now</b>: <i>Look! It is raining.</i></li><li>Around now, these days: <i>I'm reading a good book this week.</i></li><li>With time words: <b>now, right now, at the moment, today, these days, Look!, Listen!</b></li></ul><p>Present simple = habits and routines (<i>I go to school every day</i>). Present continuous = now (<i>I am going to school now</i>).</p>" },
      { icon: "🚫", h: "Verbs we usually do not use in the continuous", html: "<p>Verbs of feeling and thinking are usually used in the present simple: <b>like, love, hate, want, know, understand, believe, need, remember</b>. We say <i>I know the answer</i>, not <i>I am knowing the answer</i>.</p>" },
      { icon: "💬", h: "Dialogue (written by Kanz)", html: "<p><b>Mona:</b> Hi Omar! What are you doing?<br><b>Omar:</b> I'm doing my homework. My sister is helping me.<br><b>Mona:</b> Is your brother studying too?<br><b>Omar:</b> No, he isn't. He's playing football in the garden with his friends.<br><b>Mona:</b> We're going to the library at four. Are you coming?<br><b>Omar:</b> Yes, I am! I'm finishing my homework now.</p><p class=\"pg\">📄 Page 31</p>" }] }, [
    ["The present continuous is formed with am/is/are +:", "verb-ing", "verb|to verb|verb-ed", "We use am/is/are + {}."],
    ["\"I ___ reading a book now.\"", "am", "is|are|be", "I {} reading a book now."],
    ["\"She ___ playing tennis at the moment.\"", "is", "am|are|be", "She {} playing tennis at the moment."],
    ["\"They ___ watching a film now.\"", "are", "is|am|be", "They {} watching a film now."],
    ["Negative of \"He is working\":", "He isn't working", "He doesn't working|He not working|He isn't work", "The negative is {}."],
    ["Question form of \"They are playing\":", "Are they playing?", "Do they playing?|They are playing?|Is they playing?", "The question is {}."],
    ["\"___ you listening to me?\"", "Are", "Do|Is|Does", "{} you listening to me?"],
    ["Short answer to \"Is she cooking?\" (yes):", "Yes, she is", "Yes, she does|Yes, she is cooking|Yes, she do", "The short answer is {}."],
    ["The -ing form of \"write\":", "writing", "writeing|writting|writes", "write → {}."],
    ["The -ing form of \"run\":", "running", "runing|runeing|runs", "run → {}."],
    ["The -ing form of \"sit\":", "sitting", "siting|siteing|sits", "sit → {}."],
    ["The -ing form of \"make\":", "making", "makeing|makking|makes", "make → {}."],
    ["The -ing form of \"swim\":", "swimming", "swiming|swimeing|swims", "swim → {}."],
    ["The -ing form of \"study\":", "studying", "studing|studyng|studies", "study → {}."],
    ["The -ing form of \"lie\":", "lying", "lieing|lying down|lies", "lie → {}."],
    ["The -ing form of \"play\":", "playing", "plaing|playying|plays", "play → {}."],
    ["Present continuous describes an action happening:", "now", "every day|last year|never", "It describes an action happening {}."],
    ["Present simple describes:", "habits and routines", "actions now|actions yesterday|future plans only", "Present simple describes {}."],
    ["\"I go to school every day\" is in the:", "present simple", "present continuous|past simple|future", "The sentence is in the {}."],
    ["\"I am going to school now\" is in the:", "present continuous", "present simple|past simple|imperative", "The sentence is in the {}."],
    ["Time word that goes with the present continuous:", "at the moment", "every day|last week|yesterday", "We use {} with the present continuous."],
    ["\"Look! It ___ raining.\"", "is", "are|am|be", "Look! It {} raining."],
    ["\"Listen! The birds ___ singing.\"", "are", "is|am|be", "Listen! The birds {} singing."],
    ["\"I ___ knowing the answer\" is:", "wrong", "correct|formal|past", "The sentence is {}."],
    ["Which verb is usually NOT used in the continuous?", "know", "run|play|write", "{} is usually not used in the continuous."],
    ["\"She ___ her homework at the moment.\"", "is doing", "does|do|did", "She {} her homework at the moment."],
    ["\"We ___ football every Friday.\"", "play", "are playing|plays|played", "We {} football every Friday."],
    ["\"Be quiet! The baby ___.\"", "is sleeping", "sleeps|sleep|slept", "Be quiet! The baby {}."],
    ["\"He usually ___ up at six, but today he ___ up at eight.\"", "gets / is getting", "is getting / gets|get / got|getting / get", "He usually {} up at six, but today he {} up at eight."],
    ["After \"can\" we use the verb:", "without \"to\" and without -ing", "with -ing|with \"to\"|in the past", "After can we use the verb {}."],
    ["\"She can ___ the piano.\"", "play", "playing|to play|plays", "She can {} the piano."],
    ["Negative of \"I can swim\":", "I can't swim", "I don't can swim|I can not swimming|I not can swim", "The negative is {}."],
    ["In the dialogue, Omar is:", "doing his homework", "playing football|sleeping|reading a book", "Omar is {}."],
    ["In the dialogue, Omar's brother is:", "playing football", "doing homework|studying|cooking", "His brother is {}."],
    ["In the dialogue, Mona and Omar are going to the:", "library", "cinema|market|station", "They are going to the {}."],
    ["The question \"What are you doing?\" asks about:", "an action now", "a habit|a past event|an address", "It asks about {}."]
  ], [
    ["present continuous", "am/is/are + verb-ing for an action happening now"],
    ["present simple", "the verb form used for habits and routines"],
    ["-ing form", "the form of a verb ending in -ing"],
    ["time expression", "words like now or every day that show when an action happens"],
    ["stative verb", "a verb of feeling or thinking usually used in the simple form"]
  ]);
})();
