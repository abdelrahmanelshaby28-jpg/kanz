/* p5-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "p5-en-2", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Healthy habits =====
  lesson(1, { title: "Healthy habits", intro: "Small habits every day keep our bodies strong and happy! 🍎🦷😴",
    sections: [{ icon: "✅", h: "Good habits", html: "<ul><li>Eat fruit and vegetables every day.</li><li>Drink plenty of water.</li><li>Brush your teeth twice a day.</li><li>Wash your hands before eating.</li><li>Sleep 9–11 hours every night.</li><li>Exercise for 60 minutes a day.</li></ul>" },
      { icon: "🔤", h: "Language focus", html: "<p><b>should / shouldn't</b> for advice: <i>You should drink water. You shouldn't eat too many sweets.</i></p><p>Adverbs of frequency: <b>always, usually, often, sometimes, never</b>. <i>I always brush my teeth.</i></p>" }] }, [
    ["How many times a day should we brush our teeth?", "twice", "never|once a week|ten times", "We should brush our teeth {} a day."],
    ["We should wash our hands before:", "eating", "sleeping only|reading a book only|nothing", "We wash our hands before {}."],
    ["Children need about ___ hours of sleep.", "9 to 11", "2 to 3|15 to 20|1", "Children need {} hours of sleep."],
    ["Children should exercise for about ___ a day.", "60 minutes", "5 minutes|5 hours|1 minute", "Children should exercise {} a day."],
    ["The best drink for your body is:", "water", "soda|energy drinks|sugary juice", "The best drink is {}."],
    ["Too many sweets can hurt your:", "teeth", "hair|shoes|books", "Too many sweets can hurt your {}."],
    ["\"You ___ eat vegetables.\" (advice)", "should", "shouldn't|mustn't never|don't should", "You {} eat vegetables."],
    ["\"You ___ stay up very late.\" (advice)", "shouldn't", "should|always|must", "You {} stay up very late."],
    ["\"I ___ brush my teeth.\" (100%)", "always", "never|sometimes|rarely", "I {} brush my teeth."],
    ["\"I ___ eat junk food.\" (0%)", "never", "always|usually|often", "I {} eat junk food."],
    ["The word for \"not every time, but some times\":", "sometimes", "always|never|forever", "\"Some times\" is {}."],
    ["Food like chips and burgers every day is:", "junk food", "healthy food|vitamins|fruit", "Chips and burgers every day are {}."],
    ["A healthy snack is:", "an apple", "a bag of candy|a can of soda|a chocolate bar", "A healthy snack is {}."],
    ["Germs on our hands can make us:", "sick", "strong|tall|happy", "Germs can make us {}."],
    ["We need sleep to give our body:", "rest", "sugar|noise|stress", "Sleep gives our body {}."],
    ["Too much screen time is bad for our:", "eyes", "teeth only|hair|nails", "Too much screen time is bad for our {}."],
    ["A doctor who looks after teeth is a:", "dentist", "baker|pilot|farmer", "A doctor for teeth is a {}."],
    ["Eating breakfast gives you ___ for the day.", "energy", "sleepiness|sadness|pain", "Breakfast gives you {}."],
    ["\"He ___ drinks eight glasses of water.\" (usually)", "usually", "never|unusual|use", "He {} drinks eight glasses of water."],
    ["The opposite of \"healthy\" is:", "unhealthy", "fit|strong|well", "The opposite of healthy is {}."],
    ["Fruit and vegetables have lots of:", "vitamins", "plastic|oil only|sugar only", "Fruit and vegetables have lots of {}."],
    ["A habit is something you do:", "again and again", "only once|never|by accident", "A habit is something you do {}."]
  ], [
    ["habit", "something you do often"],
    ["germs", "tiny living things that can make us ill"],
    ["junk food", "food that is not healthy, like chips"],
    ["vitamins", "things in food that keep us healthy"],
    ["dentist", "a doctor who looks after teeth"]
  ]);

  // ===== 2) Sports and exercise =====
  lesson(2, { title: "Sports and exercise", intro: "Sports make us strong, happy and teach us teamwork! ⚽🏊🏃",
    sections: [{ icon: "⚽", h: "Sports words", html: "<p>We <b>play</b> ball games: <i>play football, basketball, tennis, volleyball</i>.</p><p>We <b>go</b> + -ing: <i>go swimming, go cycling, go running</i>.</p><p>We <b>do</b>: <i>do karate, do gymnastics, do yoga</i>.</p>" },
      { icon: "🏅", h: "Why exercise?", html: "<p>Exercise makes our <b>heart</b> and <b>muscles</b> strong, helps us sleep well and makes us feel happy. Team sports teach <b>teamwork</b> and <b>fair play</b>. Mohamed Salah is a famous Egyptian <b>footballer</b>.</p><p><b>can / can't</b>: <i>I can swim. I can't play tennis.</i></p>" }] }, [
    ["\"I ___ football every Friday.\"", "play", "go|do|make", "I {} football every Friday."],
    ["\"We ___ swimming in summer.\"", "go", "play|do|make", "We {} swimming in summer."],
    ["\"She ___ karate.\"", "does", "plays|goes|makes", "She {} karate."],
    ["\"They go ___ in the park.\" (bike)", "cycling", "cycle|cycles|cycled", "They go {} in the park."],
    ["A sport played with a racket:", "tennis", "football|swimming|running", "{} is played with a racket."],
    ["A sport in the water:", "swimming", "cycling|basketball|karate", "{} is a sport in the water."],
    ["In basketball we throw the ball into a:", "basket", "goal net on the ground|pool|box", "In basketball the ball goes into a {}."],
    ["A famous Egyptian footballer:", "Mohamed Salah", "a famous tennis racket|the Nile|the pyramids", "{} is a famous Egyptian footballer."],
    ["Exercise makes our heart:", "strong", "weak|tired forever|small", "Exercise makes our heart {}."],
    ["Team sports teach us:", "teamwork", "selfishness|laziness|cheating", "Team sports teach us {}."],
    ["Playing by the rules is called:", "fair play", "cheating|bad luck|losing", "Playing by the rules is {}."],
    ["Before sport we should:", "warm up", "eat a huge meal|sleep|run as fast as possible at once", "Before sport we should {}."],
    ["\"I ___ swim. I learned last year.\"", "can", "can't|am|does", "I {} swim."],
    ["\"Fish ___ fly.\"", "can't", "can|does|is", "Fish {} fly."],
    ["A person who plays football is a:", "footballer", "swimmer|cyclist|singer", "A person who plays football is a {}."],
    ["A person who swims is a:", "swimmer", "runner|driver|teacher", "A person who swims is a {}."],
    ["The place where we watch a big football match:", "stadium", "kitchen|library|bathroom", "We watch big matches in a {}."],
    ["The person who makes sure players follow the rules:", "referee", "fan|cook|pilot", "The {} makes sure players follow the rules."],
    ["A football team has ___ players on the field.", "eleven", "five|twenty|two", "A football team has {} players on the field."],
    ["After sport we should drink:", "water", "soda|coffee|nothing", "After sport we should drink {}."],
    ["\"Ahmed runs ___ than Ali.\" (fast)", "faster", "fast|fastest|more fast", "Ahmed runs {} than Ali."],
    ["The opposite of \"win\" is:", "lose", "play|score|kick", "The opposite of win is {}."]
  ], [
    ["exercise", "moving your body to stay fit"],
    ["teamwork", "working together as a group"],
    ["referee", "the person who controls a match"],
    ["warm up", "do gentle exercise before sport"],
    ["stadium", "a big place for watching sports"]
  ]);

  // ===== 3) Life savers in action =====
  lesson(3, { title: "Life savers in action", intro: "Doctors, paramedics and firefighters save lives every day. What can YOU do in an emergency? 🚑🚒",
    sections: [story("Story (written by Kanz): Quick-thinking Mariam", [
      "Mariam was playing in the garden when her little brother Omar fell and cut his knee. It was bleeding.",
      "Mariam stayed calm. First, she washed her hands. Then she cleaned the cut with clean water and pressed a clean cloth on it. After that, she put on a bandage.",
      "Next, she called their mother. Mum said, \"Well done, Mariam! You are a real life saver!\"",
      "In Egypt, we call <b>123</b> for an ambulance and <b>180</b> for the fire brigade."]),
      { icon: "🚑", h: "Life savers", html: "<ul><li><b>Paramedics</b> drive ambulances and help injured people.</li><li><b>Firefighters</b> put out fires.</li><li><b>Doctors and nurses</b> treat patients in hospitals.</li><li>A <b>first aid kit</b> has bandages, plasters and cream.</li></ul>" }] }, [
    ["Who fell in the story?", "Omar", "Mariam|Mum|the doctor", "{} fell in the story."],
    ["Omar cut his:", "knee", "hand|nose|ear", "Omar cut his {}."],
    ["Mariam was playing in the:", "garden", "kitchen|school|street", "Mariam was playing in the {}."],
    ["What did Mariam do first?", "She washed her hands.", "She cried.|She ran away.|She called the police.", "First, {}"],
    ["Mariam cleaned the cut with:", "clean water", "dirty water|juice|soap only", "Mariam cleaned the cut with {}."],
    ["Mariam put a ___ on the cut.", "bandage", "sticker|book|hat", "Mariam put a {} on the cut."],
    ["Who did Mariam call?", "her mother", "her teacher|a friend|nobody", "Mariam called {}."],
    ["Mum said Mariam was a real:", "life saver", "troublemaker|footballer|chef", "Mum said Mariam was a real {}."],
    ["Mariam stayed ___ in the emergency.", "calm", "scared and screaming|angry|asleep", "Mariam stayed {}."],
    ["In Egypt, the number for an ambulance is:", "123", "180|122|999", "The ambulance number is {}."],
    ["In Egypt, the number for the fire brigade is:", "180", "123|100|911", "The fire brigade number is {}."],
    ["People who put out fires are:", "firefighters", "paramedics|teachers|farmers", "{} put out fires."],
    ["People who drive ambulances and help injured people:", "paramedics", "firefighters|pilots|bakers", "{} drive ambulances."],
    ["Doctors and nurses work in a:", "hospital", "bakery|stadium|farm", "Doctors and nurses work in a {}."],
    ["A box with bandages and plasters is a:", "first aid kit", "toolbox|lunch box|pencil case", "A box with bandages is a {}."],
    ["A person who is ill in hospital is a:", "patient", "firefighter|visitor only|driver", "A person ill in hospital is a {}."],
    ["\"Mariam ___ calm.\" (past of stay)", "stayed", "stay|stays|staying", "Mariam {} calm."],
    ["\"She ___ her mother.\" (past of call)", "called", "call|calls|calling", "She {} her mother."],
    ["\"Omar ___ and cut his knee.\" (past of fall)", "fell", "falled|falls|fall", "Omar {} and cut his knee."],
    ["A sudden dangerous situation is an:", "emergency", "holiday|party|lesson", "A sudden dangerous situation is an {}."],
    ["If you see a fire, you should:", "leave and call 180", "hide under the bed|open all windows and stay|ignore it", "If you see a fire, you should {}."],
    ["Help given at once to an injured person is:", "first aid", "homework|dessert|a game", "Quick help for an injured person is {}."]
  ], [
    ["paramedic", "a person who gives emergency medical help"],
    ["firefighter", "a person who puts out fires"],
    ["first aid", "quick help for someone who is hurt"],
    ["bandage", "a strip of cloth to cover a cut"],
    ["emergency", "a sudden dangerous situation"]
  ]);
})();
