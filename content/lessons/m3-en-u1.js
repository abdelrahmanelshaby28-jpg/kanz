/* m3-en-u1 (built by tools/monoasm.ps1) */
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
  const PRE = "m3-en-1", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Who am I? =====
  lesson(1, { title: "Who am I?", intro: "Your identity is made of your name, family, culture, interests and values. Let's explore it! 🪞",
    sections: [story("Text (written by Kanz): Layers of identity", [
      "Personal identity is the set of things that make you who you are. Some parts are given to you, like your name, your family and your nationality. Other parts you choose, like your hobbies, your friends and your goals.",
      "Yara, a 15-year-old from Ismailia, describes herself like this: \"I'm Egyptian, I'm a daughter and a big sister, I'm a basketball player and I want to be an engineer. Most of all, I value honesty.\"",
      "Our identity can change and grow as we learn new things, but our core values usually stay with us."]),
      { icon: "🔤", h: "Grammar: present simple vs present continuous", html: "<p><b>Present simple</b> for facts and habits: <i>I live in Ismailia. She plays basketball.</i> <b>Present continuous</b> for actions happening now or temporary situations: <i>I'm learning Spanish this year.</i> Stative verbs (know, like, believe, belong) are not usually used in the continuous.</p><p class=\"pg\">📄 Page 14</p>" }] }, [
    ["Personal identity is the set of things that make you:", "who you are", "rich|famous|tired", "Identity is what makes you {}."],
    ["Parts of identity that are given to you include your:", "name and nationality", "hobbies only|goals only|friends only", "Given parts include your {}."],
    ["Parts of identity you choose include your:", "hobbies and goals", "nationality|date of birth|parents", "You choose your {}."],
    ["Yara is from:", "Ismailia", "Aswan|Luxor|Tanta", "Yara is from {}."],
    ["Yara is ___ years old.", "15", "12|18|20", "Yara is {} years old."],
    ["Yara plays:", "basketball", "tennis|football|volleyball", "Yara plays {}."],
    ["Yara wants to be an:", "engineer", "actor|artist|astronaut", "Yara wants to be an {}."],
    ["The value Yara cares about most is:", "honesty", "money|fame|power", "Yara values {} most."],
    ["Our identity can ___ as we learn.", "change and grow", "never change|disappear|stop", "Identity can {}."],
    ["The things you believe are important in life are your:", "values", "vehicles|vitamins|videos", "What you believe is important are your {}."],
    ["Belonging to a country is your:", "nationality", "personality|hobby|habit", "Belonging to a country is your {}."],
    ["\"She ___ in Ismailia.\" (live, fact)", "lives", "is living always|live|living", "She {} in Ismailia."],
    ["\"I ___ Spanish this year.\" (learn, temporary)", "am learning", "learn always|learns|learned tomorrow", "I {} Spanish this year."],
    ["\"Look! They ___ basketball now.\" (play)", "are playing", "play|plays|played", "Look! They {} basketball now."],
    ["\"I ___ the answer.\" (know, stative)", "know", "am knowing|knowing|knows", "I {} the answer."],
    ["\"He usually ___ to school by bus.\" (go)", "goes", "is going usually|go|going", "He usually {} to school by bus."],
    ["A verb that describes a state, not an action, like \"believe\":", "stative verb", "action verb|phrasal verb only|modal verb", "\"Believe\" is a {}."],
    ["The most important, central part of something is its:", "core", "corner|cover|course", "The central part is its {}."],
    ["The opposite of \"honest\" is:", "dishonest", "truthful|sincere|fair", "The opposite of honest is {}."],
    ["\"Big sister\" describes Yara's role in her:", "family", "school team|city|job", "\"Big sister\" is her role in her {}."],
    ["A person's typical character, like being shy or outgoing, is their:", "personality", "nationality|address|age", "Being shy or outgoing is your {}."],
    ["The main idea of the text:", "the different parts of personal identity", "how to play basketball|a trip to Ismailia|learning Spanish", "The main idea is {}."]
  ], [
    ["identity", "the things that make you who you are"],
    ["values", "beliefs about what is important"],
    ["nationality", "belonging to a country"],
    ["personality", "a person's typical character"],
    ["stative verb", "a verb describing a state, not an action"]
  ]);

  // ===== 2) Self-confidence =====
  lesson(2, { title: "Self-confidence", intro: "Believing in yourself helps you try new things and face challenges. 💪",
    sections: [story("Text (written by Kanz): Omar's first speech", [
      "Omar used to be very shy. He was afraid of speaking in front of his class because he thought people would laugh at him.",
      "His teacher gave him some tips: prepare well, practise in front of a mirror, focus on your message and remember that mistakes are part of learning. Omar started with short talks to his family, then to a few friends.",
      "Last month he gave a five-minute speech about recycling at the school assembly. His hands were shaking at first, but he kept going and everyone clapped. Now Omar says, \"Confidence is not about being perfect; it's about trying.\"",
      "People who lack self-confidence may miss opportunities, avoid new experiences and feel stressed."]),
      { icon: "🔤", h: "Grammar: used to", html: "<p><b>used to + verb</b> for past habits or states that are no longer true: <i>Omar used to be shy.</i> Negative: <i>He didn't use to speak in class.</i> Question: <i>Did you use to …?</i></p><p class=\"pg\">📄 Page 16</p>" }] }, [
    ["Omar used to be very:", "shy", "loud|rude|lazy", "Omar used to be {}."],
    ["Omar was afraid people would:", "laugh at him", "clap for him|ignore the teacher|leave school", "He feared people would {}."],
    ["One tip was to practise in front of a:", "mirror", "TV|window|door", "Practise in front of a {}."],
    ["The teacher said mistakes are part of:", "learning", "losing|failing forever|shame", "Mistakes are part of {}."],
    ["Omar first gave short talks to his:", "family", "whole school|TV channel|teachers' meeting", "He first talked to his {}."],
    ["Omar's speech was about:", "recycling", "football|cooking|space travel", "His speech was about {}."],
    ["Omar's speech lasted ___ minutes.", "five", "fifty|one|thirty", "His speech lasted {} minutes."],
    ["Omar gave his speech at the school:", "assembly", "canteen|library|playground game", "He spoke at the school {}."],
    ["At the end of the speech everyone:", "clapped", "laughed|left|slept", "At the end everyone {}."],
    ["Omar says confidence is about:", "trying", "being perfect|being rich|winning always", "Confidence is about {}."],
    ["People who lack self-confidence may:", "miss opportunities", "always win|never feel stress|make more friends easily", "They may {}."],
    ["\"Omar ___ be shy.\" (past habit)", "used to", "use to|is used|uses to", "Omar {} be shy."],
    ["\"He didn't ___ speak in class.\"", "use to", "used to|using to|uses", "He didn't {} speak in class."],
    ["\"Did you ___ play outside?\"", "use to", "used to|used|using", "Did you {} play outside?"],
    ["Feeling sure about your own abilities is:", "self-confidence", "selfishness|self-pity|shyness", "Feeling sure of yourself is {}."],
    ["Feeling nervous and uncomfortable with other people is being:", "shy", "brave|proud|bold", "Nervous with people means {}."],
    ["A formal talk to an audience is a:", "speech", "speed|spell|sheet", "A formal talk is a {}."],
    ["A chance to do something good is an:", "opportunity", "obstacle|operation|opinion", "A chance is an {}."],
    ["The opposite of \"confident\" is:", "insecure", "sure|bold|certain", "The opposite of confident is {}."],
    ["\"His hands were shaking\" shows that he was:", "nervous", "bored|angry|sleepy", "Shaking hands show he was {}."],
    ["To prepare well and practise helps you:", "feel more confident", "forget everything|become shy|fail", "Practice helps you {}."],
    ["The main idea of the text:", "building self-confidence step by step", "how to recycle|a school trip|a football match", "The main idea is {}."]
  ], [
    ["self-confidence", "believing in your abilities"],
    ["shy", "nervous with other people"],
    ["speech", "a formal talk to an audience"],
    ["opportunity", "a chance to do something"],
    ["used to", "describes past habits no longer true"]
  ]);

  // ===== 3) Writing about myself =====
  lesson(3, { title: "Writing about myself", intro: "How do you write a good personal profile? Let's learn the structure and useful phrases. 📝",
    sections: [story("Model profile (written by Kanz)", [
      "My name is Karim Adel and I'm fourteen years old. I live in Mansoura with my parents and my younger brother.",
      "I'm a curious and hard-working person. I'm interested in robotics and I'm a member of my school's science club. In my free time I enjoy reading adventure stories and cycling with my friends.",
      "My biggest strength is that I never give up, but I need to improve my time management. In the future, I hope to study computer engineering and design robots that help people with disabilities."]),
      { icon: "🧩", h: "Structure", html: "<ol><li>Introduction: name, age, where you live.</li><li>Personality and interests.</li><li>Strengths and things to improve.</li><li>Future goals.</li></ol><p>Useful phrases: <i>I'm interested in…, I'm good at…, In my free time…, I hope to…, My biggest strength is…</i></p><p class=\"pg\">📄 Page 18</p>" }] }, [
    ["Karim is ___ years old.", "fourteen", "twelve|sixteen|ten", "Karim is {} years old."],
    ["Karim lives in:", "Mansoura", "Cairo|Aswan|Suez", "Karim lives in {}."],
    ["Karim has a younger:", "brother", "sister|cousin|uncle", "Karim has a younger {}."],
    ["Karim describes himself as curious and:", "hard-working", "lazy|shy|careless", "Karim is curious and {}."],
    ["Karim is interested in:", "robotics", "cooking|fashion|music", "Karim is interested in {}."],
    ["Karim is a member of the school's ___ club.", "science", "drama|chess|art", "He is in the {} club."],
    ["In his free time Karim enjoys reading ___ stories.", "adventure", "horror|love|history", "He reads {} stories."],
    ["Karim's biggest strength is that he:", "never gives up", "is always late|forgets things|hates reading", "His strength is that he {}."],
    ["Karim needs to improve his:", "time management", "handwriting only|height|cooking", "He needs to improve his {}."],
    ["Karim hopes to study:", "computer engineering", "medicine|law|history", "He hopes to study {}."],
    ["Karim wants to design robots that help people with:", "disabilities", "homework only|shopping|games", "His robots will help people with {}."],
    ["The first paragraph of a profile usually gives your:", "name, age and where you live", "future job only|weaknesses|favourite food", "The first paragraph gives your {}."],
    ["\"I'm interested ___ robotics.\"", "in", "on|at|for", "I'm interested {} robotics."],
    ["\"I'm good ___ maths.\"", "at", "in|on|with", "I'm good {} maths."],
    ["\"I hope ___ computer engineering.\"", "to study", "studying|study|studied", "I hope {} computer engineering."],
    ["\"I enjoy ___ with my friends.\" (cycle)", "cycling", "cycle|to cycle|cycled", "I enjoy {} with my friends."],
    ["Something you do well is a:", "strength", "weakness|stranger|struggle", "Something you do well is a {}."],
    ["Organising your time well is good:", "time management", "time travel|time out|time zone", "Organising your time is good {}."],
    ["The opposite of \"strength\" is:", "weakness", "power|ability|skill", "The opposite of strength is {}."],
    ["The last paragraph of a profile is usually about:", "future goals", "your address|your age|the weather", "The last paragraph is about {}."],
    ["\"Curious\" means:", "wanting to learn and know", "afraid of new things|very tired|not interested", "Curious means {}."],
    ["The purpose of the text:", "to introduce the writer", "to sell robots|to tell a fairy tale|to give a recipe", "The purpose is {}."]
  ], [
    ["profile", "a short description of a person"],
    ["strength", "something you do well"],
    ["weakness", "something you need to improve"],
    ["curious", "wanting to learn and know"],
    ["time management", "organising your time well"]
  ]);
})();
