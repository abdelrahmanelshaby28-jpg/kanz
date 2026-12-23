/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-8-1":"صفحة ٩٢"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { if (s[i].html.indexOf('class="pg"') < 0) { s[i].html += '<p class="pg">📄 ' + PG[o.id] + '</p>'; } break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* p4 science + science_en - chapter 8 (built by tools/sciasm.ps1) */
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
      const [q, a, w, s] = p[L], ws = w.split("|"), o = [a, ...ws], line = s.replace("{}", a);
      mc.push(C(q, o, line));
      fill.push(C((en ? "Complete: " : "أكمل: ") + s.replace("{}", "....."), o, line));
      tr.push(T(line, true, line));
      fa.push(T(s.replace("{}", ws[0]), false, (en ? "False. Correct: " : "خطأ، والصواب: ") + line));
    });
    const ks = K.map(k => k[L]);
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
  // lesson(n, {ar:{title,intro,sections}, en:{...}}, facts, terms) → p4-sci-CH-n و p4-scie-CH-n
  function lesson(n, D, F, K) {
    [1].forEach(L => {
      const id = (L ? "p4-scie-" : "p4-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 8;
  // ===== 8-1 التربة والماء في مصر =====
  lesson(1, {
    ar: { title: "التربة والماء في مصر", intro: "مصر هبة النيل! التربة والماء سر الزراعة والحياة. هيا نقارن بين التربة الطينية والرملية. 🌾💧",
      sections: [{ icon: "🟫", h: "أنواع التربة", html: "<ul><li><b>التربة الطينية</b>: حبيباتها ناعمة جدًا ومتقاربة، تحتفظ بالماء طويلًا، خصبة. توجد في وادي النيل والدلتا.</li><li><b>التربة الرملية</b>: حبيباتها كبيرة بينها فراغات، يمر منها الماء بسرعة ولا تحتفظ به. توجد في الصحراء.</li></ul>" },
        { icon: "🧪", h: "سباق الماء", html: "<p>نصب كمية ماء متساوية على قمعين: واحد فيه طين والآخر رمل. يمر الماء من <b>الرمل أسرع</b>، ويحتفظ <b>الطين بالماء أكثر</b>.</p>" },
        { icon: "🌊", h: "الماء في مصر", html: "<p>نهر النيل المصدر الرئيسي للماء العذب في مصر. نحافظ عليه بعدم تلويثه وعدم الإسراف، ونستخدم طرق ري حديثة مثل <b>الري بالتنقيط</b> في الأراضي الرملية.</p>" }] },
    en: { title: "Soil and water in Egypt", intro: "Egypt is the gift of the Nile! Soil and water are the secret of farming and life. Let's compare clay soil and sandy soil. 🌾💧",
      sections: [{ icon: "🟫", h: "Types of soil", html: "<ul><li><b>Clay soil</b>: very fine, close particles; holds water for a long time; fertile. Found in the Nile Valley and Delta.</li><li><b>Sandy soil</b>: large particles with spaces; water drains through fast and isn't held. Found in the desert.</li></ul>" },
        { icon: "🧪", h: "Water race", html: "<p>Pour equal water into two funnels, one with clay and one with sand. Water passes through <b>sand faster</b>, and <b>clay holds more water</b>.</p>" },
        { icon: "🌊", h: "Water in Egypt", html: "<p>The Nile is Egypt's main source of fresh water. We protect it by not polluting or wasting it, and we use modern irrigation like <b>drip irrigation</b> in sandy land.</p>" }] }
  }, [
    [["التربة التي تحتفظ بالماء مدة طويلة:", "الطينية", "الرملية|الصخرية الجافة|الحصوية", "التربة {} تحتفظ بالماء مدة طويلة."], ["The soil that holds water for a long time:", "clay soil", "sandy soil|dry rocky soil|gravel", "{} holds water for a long time."]],
    [["التربة التي يمر منها الماء بسرعة:", "الرملية", "الطينية|السوداء الخصبة|المبتلة دائمًا", "يمر الماء بسرعة من التربة {}."], ["Water drains fastest through:", "sandy soil", "clay soil|black fertile soil|always-wet soil", "Water drains fastest through {}."]],
    [["حبيبات التربة الرملية:", "كبيرة بينها فراغات", "ناعمة جدًا ومتلاصقة|سائلة|غير موجودة", "حبيبات التربة الرملية {}."], ["Sandy soil particles are:", "large with spaces between them", "very fine and packed|liquid|missing", "Sandy soil particles are {}."]],
    [["حبيبات التربة الطينية:", "ناعمة جدًا ومتقاربة", "كبيرة جدًا|بينها فراغات كبيرة|مثل الحصى", "حبيبات التربة الطينية {}."], ["Clay soil particles are:", "very fine and close together", "very large|far apart|like gravel", "Clay soil particles are {}."]],
    [["توجد التربة الطينية الخصبة في:", "وادي النيل والدلتا", "الصحراء الغربية|قمم الجبال|البحر", "توجد التربة الطينية في {}."], ["Fertile clay soil is found in:", "the Nile Valley and Delta", "the Western Desert|mountain tops|the sea", "Clay soil is found in {}."]],
    [["توجد التربة الرملية في:", "الصحراء", "الدلتا|قاع النيل|الغابات الاستوائية", "توجد التربة الرملية في {}."], ["Sandy soil is found in:", "the desert", "the Delta|the Nile bed|rainforests", "Sandy soil is found in {}."]],
    [["في سباق الماء يمر الماء أولًا من:", "الرمل", "الطين|لا يمر من أي منهما|الاثنين في وقت واحد دائمًا", "في سباق الماء يمر الماء أولًا من {}."], ["In the water race, water passes first through:", "the sand", "the clay|neither|both at exactly the same time", "In the water race, water passes first through {}."]],
    [["لكي يكون سباق الماء عادلًا نصب:", "كمية ماء متساوية", "كميات مختلفة|ماء في قمع واحد فقط|عصيرًا", "لكي يكون السباق عادلًا نصب {}."], ["For a fair water race we pour:", "equal amounts of water", "different amounts|water in one funnel only|juice", "For a fair race we pour {}."]],
    [["المصدر الرئيسي للماء العذب في مصر:", "نهر النيل", "البحر الأحمر|البحر المتوسط|المطر الغزير", "المصدر الرئيسي للماء العذب في مصر {}."], ["Egypt's main source of fresh water is:", "the Nile", "the Red Sea|the Mediterranean|heavy rain", "Egypt's main source of fresh water is {}."]],
    [["يُقال إن مصر هبة:", "النيل", "البحر|الصحراء|الجبال", "مصر هبة {}."], ["Egypt is called the gift of the:", "Nile", "sea|desert|mountains", "Egypt is the gift of the {}."]],
    [["طريقة ري مناسبة للأراضي الرملية وتوفر الماء:", "الري بالتنقيط", "الري بالغمر|ترك الصنبور مفتوحًا|عدم الري", "{} مناسب للأراضي الرملية."], ["A water-saving irrigation method for sandy land:", "drip irrigation", "flood irrigation|leaving the tap open|no irrigation", "{} suits sandy land."]],
    [["نحافظ على مياه النيل بـ:", "عدم إلقاء المخلفات فيه", "رمي القمامة فيه|غسل السيارات فيه|الإسراف", "نحافظ على النيل ب{}."], ["We protect the Nile by:", "not throwing waste into it", "throwing trash in it|washing cars in it|wasting water", "We protect the Nile by {}."]],
    [["التربة الخصبة تحتوي على:", "مواد غذائية للنبات", "بلاستيك|زجاج مكسور|ملح كثير", "التربة الخصبة تحتوي على {}."], ["Fertile soil contains:", "nutrients for plants", "plastic|broken glass|lots of salt", "Fertile soil contains {}."]],
    [["النبات في التربة الرملية يحتاج إلى ري:", "أكثر تكرارًا", "أقل|مرة في السنة|لا يحتاج", "النبات في التربة الرملية يحتاج ريًا {}."], ["Plants in sandy soil need watering:", "more often", "less often|once a year|never", "Plants in sandy soil need watering {}."]],
    [["الماء الزائد جدًا في التربة الطينية قد:", "يجعل الجذور لا تتنفس", "يجعل النبات يطير|يجفف التربة|يحوّلها لرمل", "الماء الزائد في الطين قد {}."], ["Too much water in clay soil may:", "stop roots from breathing", "make the plant fly|dry the soil|turn it into sand", "Too much water in clay may {}."]],
    [["من المحاصيل التي تُزرع في وادي النيل:", "القمح والأرز", "الصبار فقط|الطحالب البحرية|المرجان", "من محاصيل وادي النيل {}."], ["Crops grown in the Nile Valley include:", "wheat and rice", "only cactus|seaweed|coral", "Crops in the Nile Valley include {}."]],
    [["التربة تتكوّن من:", "فتات الصخور وبقايا الكائنات الحية", "بلاستيك|حديد فقط|ماء فقط", "تتكوّن التربة من {}."], ["Soil is made of:", "bits of rock and remains of living things", "plastic|only iron|only water", "Soil is made of {}."]],
    [["بقايا النباتات والحيوانات المتحللة في التربة تسمى:", "الدبال", "الرمل|الحصى|الملح", "البقايا المتحللة في التربة تسمى {}."], ["Rotting plant and animal remains in soil are called:", "humus", "sand|gravel|salt", "Rotting remains in soil are called {}."]],
    [["دودة الأرض مفيدة للتربة لأنها:", "تهويها وتخصبها", "تلوثها|تجففها|تأكل الجذور كلها", "دودة الأرض مفيدة لأنها {}."], ["Earthworms help soil because they:", "loosen and enrich it", "pollute it|dry it|eat all the roots", "Earthworms help because they {}."]],
    [["السد العالي يساعد مصر على:", "تخزين مياه النيل", "تجفيف النيل|زيادة الفيضانات المدمرة|ملء البحر", "يساعد السد العالي على {}."], ["The High Dam helps Egypt to:", "store Nile water", "dry the Nile|cause floods|fill the sea", "The High Dam helps Egypt {}."]],
    [["التصحر يعني:", "تحوّل الأرض الزراعية إلى صحراء", "زيادة الأشجار|كثرة المطر|نمو الغابات", "التصحر يعني {}."], ["Desertification means:", "farmland turning into desert", "more trees|more rain|forests growing", "Desertification means {}."]],
    [["نحمي التربة من التلوث بـ:", "عدم دفن البلاستيك والقمامة فيها", "رش المبيدات بكثرة|إلقاء الزيوت عليها|البناء على الأرض الزراعية", "نحمي التربة ب{}."], ["We protect soil from pollution by:", "not burying plastic and trash in it", "spraying lots of pesticide|pouring oil on it|building on farmland", "We protect soil by {}."]]
  ], [
    [["التربة الطينية", "حبيبات ناعمة تحتفظ بالماء"], ["clay soil", "fine particles that hold water"]],
    [["التربة الرملية", "حبيبات كبيرة يمر منها الماء بسرعة"], ["sandy soil", "large particles water drains through"]],
    [["الدبال", "بقايا كائنات متحللة تخصب التربة"], ["humus", "rotted remains that enrich soil"]],
    [["الري بالتنقيط", "ري يوفر الماء قطرة قطرة"], ["drip irrigation", "watering drop by drop to save water"]],
    [["التصحر", "تحوّل الأرض الخصبة إلى صحراء"], ["desertification", "fertile land turning into desert"]]
  ]);
})();
