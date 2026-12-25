/* m2-en-u3b — Review 1: Units 1-3 (mixed practice) */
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
  const PRE = "m2-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  // ===== 4) Review 1: Units 1-3 =====
  lesson(4, { title: "Review 1: Units 1-3", intro: "Mixed practice on Units 1, 2 and 3: tenses, the passive, the past continuous, linkers and the vocabulary of those units. 📝",
    sections: [{ icon: "📝", h: "What this review covers", html: "<ul><li><b>Unit 1</b>: present simple and present continuous, summary writing, vocabulary of Gen Alpha and digital life.</li><li><b>Unit 2</b>: present simple passive, past simple passive, online safety vocabulary.</li><li><b>Unit 3</b>: past continuous, linkers (while, when, as, during), vocabulary of challenges.</li></ul><p>This is consolidation practice, not new material.</p>" },
      { icon: "🔤", h: "Quick reminder: four forms from Units 1-3", html: "<table><tr><td><b>Present simple</b></td><td><i>She posts a video every week.</i></td></tr><tr><td><b>Present continuous</b></td><td><i>She is posting a video now.</i></td></tr><tr><td><b>Past continuous</b></td><td><i>She was posting a video when the phone rang.</i></td></tr><tr><td><b>Passive</b></td><td><i>The video was posted yesterday. / Videos are posted every week.</i></td></tr></table>" },
      { icon: "🔗", h: "Linkers", html: "<p><b>while</b> + past continuous for a longer action, <b>when</b> + past simple for the action that interrupts, <b>as</b> like while, <b>during</b> + noun: <i>During the storm, we stayed inside.</i></p><p class=\"pg\">📄 Page 55</p>" }] }, [
    ["\"He ___ his phone every evening.\" (habit)", "checks", "is checking|checked|checking", "He {} his phone every evening."],
    ["\"She ___ a video at the moment.\" (now)", "is recording", "records|recorded|record", "She {} a video at the moment."],
    ["\"They ___ online when the power went off.\" (past continuous)", "were chatting", "chatted|are chatting|chat", "They {} online when the power went off."],
    ["\"The app ___ by millions of people every day.\" (present passive)", "is used", "uses|is using|used", "The app {} by millions of people every day."],
    ["\"The photo ___ on social media yesterday.\" (past passive)", "was posted", "posted|is posting|posts", "The photo {} on social media yesterday."],
    ["The passive is formed with:", "be + past participle", "have + past participle|be + -ing|do + verb", "The passive is formed with {}."],
    ["\"English ___ in many countries.\" (present passive)", "is spoken", "speaks|is speaking|spoke", "English {} in many countries."],
    ["\"The bridge ___ in 1990.\" (past passive)", "was built", "built|is building|builds", "The bridge {} in 1990."],
    ["In \"The letter was written by Ali\", the doer is:", "Ali", "the letter|the writer|nobody", "The doer is {}."],
    ["\"___ she playing tennis when you called?\"", "Was", "Did|Is|Does", "{} she playing tennis when you called?"],
    ["\"I was walking home ___ it started to rain.\"", "when", "during|while raining|as well", "I was walking home {} it started to rain."],
    ["\"___ the lesson, the lights went out.\" (noun follows)", "During", "While|When|As", "{} the lesson, the lights went out."],
    ["\"While I ___ , the phone rang.\"", "was studying", "studied|study|am studying", "While I {}, the phone rang."],
    ["\"As he ___ the door, he heard a noise.\"", "was opening", "opened|opens|open", "As he {} the door, he heard a noise."],
    ["Past continuous describes:", "a longer action in progress in the past", "a finished action|a habit|a future plan", "It describes {}."],
    ["\"Gen Alpha\" refers to the generation that:", "grew up with the internet", "lived before phones|invented the wheel|wrote letters only", "Gen Alpha {}."],
    ["Your digital footprint is:", "the traces you leave online", "a shoe print|a phone case|a password", "A digital footprint is {}."],
    ["Something you keep private online is your:", "privacy", "publicity|profile picture|username", "It is your {}."],
    ["A strong secret word for an account is a:", "password", "postcode|nickname|bookmark", "It is a {}."],
    ["Someone who tricks people online to steal data is a:", "scammer", "follower|subscriber|blogger", "This person is a {}."],
    ["A summary should be:", "short and in your own words", "as long as the text|a copy of the text|a list of new words", "A summary is {}."],
    ["A challenge is:", "a difficult thing you must deal with", "an easy game|a holiday|a reward", "A challenge is {}."],
    ["To deal successfully with a problem is to:", "overcome it", "avoid it forever|ignore it|copy it", "It is to {}."],
    ["A person who never gives up is:", "determined", "lazy|careless|rude", "That person is {}."],
    ["\"She ___ to music while she was studying.\" (past continuous)", "was listening", "listened|listens|is listening", "She {} to music while she was studying."],
    ["\"Millions of photos ___ every day.\" (present passive)", "are uploaded", "upload|is uploaded|uploading", "Millions of photos {} every day."],
    ["\"The email ___ to the wrong person.\" (past passive)", "was sent", "sent|is sending|sends", "The email {} to the wrong person."],
    ["\"He ___ his homework, so he went out.\" (past simple)", "finished", "was finishing|finishes|is finishing", "He {} his homework, so he went out."],
    ["\"While they ___ football, it started to snow.\"", "were playing", "played|play|are playing", "While they {} football, it started to snow."],
    ["\"___ you ever posted something you regretted?\" (past reference)", "Have", "Do|Are|Were", "{} you ever posted something you regretted?"],
    ["A short piece of writing that gives the main points is a:", "summary", "story|poem|list", "It is a {}."]
  ], [
    ["present simple passive", "am/is/are + past participle"],
    ["past simple passive", "was/were + past participle"],
    ["past continuous", "was/were + verb-ing for a longer past action"],
    ["linker", "a word that joins ideas, such as while or during"],
    ["digital footprint", "the traces you leave behind online"],
    ["summary", "a short account of the main points of a text"]
  ]);
})();
