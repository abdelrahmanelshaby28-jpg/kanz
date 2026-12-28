/* m1-en-u3 (built by tools/monoasm.ps1) */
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
  const PRE = "m1-en-3", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) An Egyptian hero =====
  lesson(1, { title: "An Egyptian hero", intro: "Heroes are people who do brave or great things for others. Let's read about an Egyptian hero of science! 🇪🇬🏅",
    sections: [story("Text (written by Kanz): Dr Ahmed Zewail", [
      "Ahmed Zewail was born in Damanhour in 1946. As a boy he loved science and spent hours doing small experiments at home.",
      "He studied chemistry at Alexandria University and then travelled to the USA to continue his studies. He worked very hard and discovered a way to watch chemical reactions in tiny parts of a second called femtoseconds.",
      "In 1999 he won the Nobel Prize in Chemistry. He never forgot Egypt and wanted young Egyptians to have a modern place to study science."]),
      { icon: "🔤", h: "Grammar: past simple", html: "<p>Regular verbs add <b>-ed</b>: study → <b>studied</b>, travel → <b>travelled</b>, discover → <b>discovered</b>. Irregular verbs: be → <b>was/were</b>, win → <b>won</b>, spend → <b>spent</b>, forget → <b>forgot</b>.</p><p class=\"pg\">📄 Page 42</p>" }, { icon: "📖", h: "From the book", html: "<p>When and where was Dr.</p><p>Hemdan won many awards, including the State Appreciation Award in 1986 and a top medal in science and arts.</p><p>Malak for working hard and never giving up on her goals.</p><p>Who is your role model?</p>" }] }, [
    ["Ahmed Zewail was born in:", "Damanhour", "Aswan|Suez|Minya", "Zewail was born in {}."],
    ["Zewail was born in:", "1946", "1999|1973|1920", "He was born in {}."],
    ["As a boy Zewail loved:", "science", "football only|painting only|cooking", "As a boy he loved {}."],
    ["Zewail studied ___ at Alexandria University.", "chemistry", "history|art|music", "He studied {} at university."],
    ["Zewail travelled to ___ to continue his studies.", "the USA", "Japan|Brazil|Kenya", "He travelled to {}."],
    ["He discovered a way to watch:", "chemical reactions", "stars at night|fish in the sea|football matches", "He found a way to watch {}."],
    ["Tiny parts of a second are called:", "femtoseconds", "centuries|kilometres|kilograms", "Tiny parts of a second are {}."],
    ["Zewail won the Nobel Prize in:", "1999", "1946|2010|1980", "He won the Nobel Prize in {}."],
    ["He wanted young Egyptians to have:", "a modern place to study science", "more holidays|new games|bigger cars", "He wanted them to have {}."],
    ["\"He ___ chemistry.\" (study, past)", "studied", "studyed|studies|study", "He {} chemistry."],
    ["\"He ___ to the USA.\" (travel, past)", "travelled", "travel|travelling|travels", "He {} to the USA."],
    ["\"He ___ the Nobel Prize.\" (win, past)", "won", "winned|wins|win", "He {} the Nobel Prize."],
    ["\"He never ___ Egypt.\" (forget, past)", "forgot", "forgetted|forgets|forget", "He never {} Egypt."],
    ["\"He ___ hours doing experiments.\" (spend, past)", "spent", "spended|spends|spend", "He {} hours on experiments."],
    ["\"Where ___ he born?\"", "was", "did|is being|were", "Where {} he born?"],
    ["Someone who does brave or great things is a:", "hero", "thief|stranger|customer", "Someone brave and great is a {}."],
    ["A famous international award for science is the:", "Nobel Prize", "World Cup|Oscar for films|Gold Medal for running", "The {} is a science award."],
    ["To find something new for the first time is to:", "discover", "destroy|delay|describe", "To find something new is to {}."],
    ["A scientific test to learn something is an:", "experiment", "excuse|exercise book|example only", "A scientific test is an {}."],
    ["The opposite of \"hard-working\" is:", "lazy", "busy|active|careful", "The opposite of hard-working is {}."],
    ["Zewail is a good role model because he:", "worked hard and loved his country", "was lucky only|was rich|never studied", "He is a role model because he {}."],
    ["The main idea of the text:", "the life and success of Ahmed Zewail", "how to cook in Damanhour|a trip to the USA|a football star", "The main idea is {}."]
  ], [
    ["hero", "someone who does brave or great things"],
    ["discover", "to find something new"],
    ["experiment", "a scientific test"],
    ["award", "a prize for doing something well"],
    ["role model", "a person others want to copy"]
  ]);

  // ===== 2) Heroes and great thinkers =====
  lesson(2, { title: "Heroes and great thinkers", intro: "Some heroes save lives; others change the world with ideas. Let's compare them! 💭🦸",
    sections: [story("Text (written by Kanz): Ideas that changed the world", [
      "Ibn al-Haytham was a great Arab thinker who lived about a thousand years ago. He studied light and explained how our eyes see. Many people call him the father of optics.",
      "Hypatia of Alexandria was a teacher of mathematics and astronomy. Students came from far away to listen to her.",
      "Today, firefighters and doctors are everyday heroes. They are brave, kind and ready to help others, even when it is dangerous."]),
      { icon: "🔤", h: "Grammar: adjectives of character", html: "<p>We describe people with adjectives: <b>brave, kind, clever, patient, generous, determined, honest</b>. Pattern: <i>He was very clever.</i> / <i>She is a patient teacher.</i></p><p class=\"pg\">📄 Page 44</p>" }] }, [
    ["Ibn al-Haytham studied:", "light", "animals|music|money", "Ibn al-Haytham studied {}."],
    ["Ibn al-Haytham lived about ___ years ago.", "a thousand", "ten|fifty|a million", "He lived about {} years ago."],
    ["Ibn al-Haytham explained how our ___ see.", "eyes", "ears|hands|feet", "He explained how our {} see."],
    ["Ibn al-Haytham is called the father of:", "optics", "music|football|cooking", "He is called the father of {}."],
    ["Hypatia taught mathematics and:", "astronomy", "cooking|swimming|farming", "Hypatia taught mathematics and {}."],
    ["Hypatia lived in:", "Alexandria", "Rome only|Paris|Tokyo", "Hypatia lived in {}."],
    ["Students came from ___ to listen to Hypatia.", "far away", "next door only|nowhere|the moon", "Students came from {}."],
    ["Everyday heroes in the text are firefighters and:", "doctors", "actors|singers|gamers", "Everyday heroes include firefighters and {}."],
    ["Everyday heroes help others even when it is:", "dangerous", "boring|funny|easy", "They help even when it is {}."],
    ["The science of light and seeing is:", "optics", "geology|botany|zoology", "The science of light is {}."],
    ["The study of stars and planets is:", "astronomy", "astrology|anatomy|archaeology", "The study of stars is {}."],
    ["Someone who is not afraid is:", "brave", "shy|lazy|rude", "Someone not afraid is {}."],
    ["Someone who waits calmly without getting angry is:", "patient", "impatient|noisy|greedy", "Someone who waits calmly is {}."],
    ["Someone who likes giving to others is:", "generous", "selfish|mean|jealous", "Someone who gives is {}."],
    ["Someone who always tells the truth is:", "honest", "dishonest|careless|cruel", "Someone truthful is {}."],
    ["Someone who never gives up is:", "determined", "weak|bored|confused", "Someone who never gives up is {}."],
    ["The opposite of \"kind\" is:", "unkind", "nice|gentle|friendly", "The opposite of kind is {}."],
    ["\"She was a ___ teacher.\" (adjective before noun)", "patient", "patiently|patience|patients", "She was a {} teacher."],
    ["\"He explained it ___.\" (adverb of clear)", "clearly", "clear|clearer|clearness", "He explained it {}."],
    ["A person who thinks deeply and has new ideas is a:", "thinker", "tinker|thief|tailor", "A person with deep ideas is a {}."],
    ["Firefighters are brave because they:", "go into danger to save people", "stay at home|run away|sleep at work", "They are brave because they {}."],
    ["The main idea of the text:", "thinkers and everyday heroes help the world", "how to build a fire|a story about the sea|a shopping list", "The main idea is that {}."]
  ], [
    ["thinker", "a person with deep and new ideas"],
    ["optics", "the science of light and seeing"],
    ["astronomy", "the study of stars and planets"],
    ["generous", "happy to give to others"],
    ["determined", "not giving up"]
  ]);

  // ===== 3) A hero who made a difference: Dr Mohamed Ghoneim =====
  lesson(3, { title: "A hero who made a difference: Dr. Mohamed Ghoneim", intro: "A doctor who built a world-famous hospital in Mansoura and helped thousands of patients. 🏥",
    sections: [story("Text (written by Kanz): A doctor with a dream", [
      "Dr Mohamed Ghoneim is an Egyptian doctor who specialised in kidney diseases. He studied medicine and then worked at Mansoura University.",
      "He had a dream: to build a specialised centre for urology and kidneys in Egypt. With hard work and help from the community, the Urology and Nephrology Center in Mansoura opened in 1983.",
      "The center became famous around the world. It treats patients for free or at low cost, and it has trained many young doctors. Dr Ghoneim showed that one person's dream can make a big difference."]),
      { icon: "🔤", h: "Grammar: so / because / but", html: "<p><b>because</b> gives a reason: <i>He worked hard because he had a dream.</i> <b>so</b> gives a result: <i>He had a dream, so he worked hard.</i> <b>but</b> shows contrast: <i>It was difficult, but he didn't give up.</i></p><p class=\"pg\">📄 Page 50</p>" }, { icon: "📖", h: "From the book", html: "<p>Patients feel better after taking the ..................</p>" }] }, [
    ["Dr Ghoneim specialised in ___ diseases.", "kidney", "eye|skin|tooth", "He specialised in {} diseases."],
    ["Dr Ghoneim worked at ___ University.", "Mansoura", "Cairo|Assiut|Helwan", "He worked at {} University."],
    ["His dream was to build a specialised:", "centre for urology and kidneys", "football stadium|shopping mall|hotel", "He dreamed of building a {}."],
    ["The center opened in:", "1983", "1946|2000|1999", "The center opened in {}."],
    ["The center is in:", "Mansoura", "Giza|Alexandria|Aswan", "The center is in {}."],
    ["The center became famous:", "around the world", "only in one street|nowhere|only online", "It became famous {}."],
    ["The center treats patients:", "for free or at low cost", "at very high prices only|never|only on holidays", "It treats patients {}."],
    ["The center has trained many young:", "doctors", "footballers|pilots|chefs", "It has trained many young {}."],
    ["The center was built with hard work and help from:", "the community", "nobody|robots|a film studio", "It was built with help from {}."],
    ["Dr Ghoneim showed that one person's dream can:", "make a big difference", "change nothing|cause problems|be forgotten", "One dream can {}."],
    ["\"He had a dream, ___ he worked hard.\" (result)", "so", "because|but|or", "He had a dream, {} he worked hard."],
    ["\"He worked hard ___ he had a dream.\" (reason)", "because", "so|but|and then", "He worked hard {} he had a dream."],
    ["\"It was difficult, ___ he didn't give up.\" (contrast)", "but", "so|because|or", "It was difficult, {} he didn't give up."],
    ["A person who is ill and treated by a doctor is a:", "patient", "pilot|partner|painter", "An ill person treated by a doctor is a {}."],
    ["To give medical care to someone is to:", "treat them", "trick them|teach them only|tease them", "Giving medical care is to {}."],
    ["The people who live in an area together are the:", "community", "committee|company|competition", "People living together form the {}."],
    ["\"Specialised\" means:", "focused on one area", "general for everything|very cheap|very old", "Specialised means {}."],
    ["To make a difference means to:", "have a good effect", "do nothing|be different in colour|change your clothes", "To make a difference is to {}."],
    ["The opposite of \"famous\" is:", "unknown", "well-known|popular|celebrated", "The opposite of famous is {}."],
    ["\"The center ___ in 1983.\" (open, past)", "opened", "opens|open|opening", "The center {} in 1983."],
    ["Treating poor patients at low cost shows Dr Ghoneim is:", "generous and caring", "selfish|greedy|careless", "This shows he is {}."],
    ["The main idea of the text:", "Dr Ghoneim's dream helped many people", "a trip to Mansoura|how kidneys work only|a football match", "The main idea is that {}."]
  ], [
    ["patient", "a person treated by a doctor"],
    ["treat", "to give medical care"],
    ["community", "people living in the same area"],
    ["specialised", "focused on one area"],
    ["make a difference", "to have a good effect"]
  ]);
})();
