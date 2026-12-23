/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-3-1":"صفحة ٣٦","p4-sci-3-2":"صفحة ٣٨"};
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
/* p4 science + science_en - chapter 3 (built by tools/sciasm.ps1) */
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
  const CH = 3;
  // ===== 3-1 إنبات البذور =====
  lesson(1, {
    ar: { title: "إنبات البذور", intro: "البذرة الصغيرة فيها نبات صغير نائم! إذا وجد الماء والهواء والدفء استيقظ وبدأ ينمو. 🌱",
      sections: [{ icon: "🫘", h: "تركيب البذرة", html: "<ul><li><b>القصرة</b>: الغلاف الخارجي الذي يحمي البذرة.</li><li><b>الفلقتان</b> (أو الفلقة): مخزن الغذاء.</li><li><b>الجنين</b>: النبات الصغير، ومنه الجذير والريشة.</li></ul>" },
        { icon: "💧", h: "شروط الإنبات", html: "<p>تحتاج البذرة إلى: <b>الماء</b> و<b>الهواء</b> و<b>درجة حرارة مناسبة</b>. أما الضوء فتحتاجه البادرة بعد خروج الأوراق لتصنع غذاءها.</p>" },
        { icon: "🌱", h: "مراحل الإنبات", html: "<p>تنتفخ البذرة بالماء ← تتشقق القصرة ← يخرج <b>الجذير</b> إلى أسفل (يصبح الجذر) ← تخرج <b>الريشة</b> إلى أعلى (تصبح الساق والأوراق) ← <b>بادرة</b> ← نبات.</p>" }] },
    en: { title: "Germination of seeds", intro: "A small seed has a tiny sleeping plant inside! With water, air and warmth it wakes up and starts to grow. 🌱",
      sections: [{ icon: "🫘", h: "Parts of a seed", html: "<ul><li><b>Seed coat</b>: the outer cover that protects the seed.</li><li><b>Cotyledons</b>: the food store.</li><li><b>Embryo</b>: the tiny plant, with the radicle and plumule.</li></ul>" },
        { icon: "💧", h: "What seeds need", html: "<p>A seed needs <b>water</b>, <b>air</b> and a <b>suitable temperature</b> to germinate. Light is needed later by the seedling's leaves to make food.</p>" },
        { icon: "🌱", h: "Stages of germination", html: "<p>The seed swells with water → the seed coat splits → the <b>radicle</b> grows down (becomes the root) → the <b>plumule</b> grows up (becomes stem and leaves) → a <b>seedling</b> → a plant.</p>" }] }
  }, [
    [["بدء نمو البذرة وتحولها إلى نبات صغير يسمى:", "الإنبات", "التلقيح|التبخر|الانسلاخ", "بدء نمو البذرة يسمى {}."], ["When a seed starts to grow into a plant it is:", "germination", "pollination|evaporation|molting", "When a seed starts to grow it is called {}."]],
    [["الغلاف الخارجي للبذرة يسمى:", "القصرة", "الفلقة|الجذير|الريشة", "الغلاف الخارجي للبذرة يسمى {}."], ["The outer cover of a seed is the:", "seed coat", "cotyledon|radicle|plumule", "The outer cover of a seed is the {}."]],
    [["مخزن الغذاء في البذرة:", "الفلقة", "القصرة|الجذير|الزهرة", "مخزن الغذاء في البذرة هو {}."], ["The food store in a seed is the:", "cotyledon", "seed coat|radicle|flower", "The food store in a seed is the {}."]],
    [["الجزء الذي يخرج أولًا ويتجه لأسفل:", "الجذير", "الريشة|الورقة|الزهرة", "يخرج أولًا ويتجه لأسفل {}."], ["The part that comes out first and grows down:", "the radicle", "the plumule|the leaf|the flower", "{} comes out first and grows down."]],
    [["الريشة تنمو لتصبح:", "الساق والأوراق", "الجذر|البذرة|الثمرة فقط", "الريشة تنمو لتصبح {}."], ["The plumule grows into the:", "stem and leaves", "root|seed|fruit only", "The plumule grows into the {}."]],
    [["الجذير ينمو ليصبح:", "الجذر", "الساق|الورقة|الزهرة", "الجذير ينمو ليصبح {}."], ["The radicle grows into the:", "root", "stem|leaf|flower", "The radicle grows into the {}."]],
    [["تحتاج البذرة لتنبت إلى:", "الماء والهواء والدفء", "الملح والحجارة|الثلج فقط|الظلام فقط", "تحتاج البذرة لتنبت إلى {}."], ["To germinate, a seed needs:", "water, air and warmth", "salt and stones|only ice|only darkness", "To germinate, a seed needs {}."]],
    [["بذرة وُضعت في قطن جاف:", "لا تنبت", "تنبت بسرعة|تصبح شجرة|تذوب", "البذرة في القطن الجاف {}."], ["A seed on dry cotton:", "does not germinate", "germinates fast|becomes a tree|melts", "A seed on dry cotton {}."]],
    [["بذرة وُضعت في الثلاجة الباردة جدًا:", "لا تنبت جيدًا", "تنبت أسرع|تثمر فورًا|تكبر جدًا", "البذرة في البرد الشديد {}."], ["A seed kept in a very cold fridge:", "does not germinate well", "germinates faster|fruits at once|grows huge", "A seed kept very cold {}."]],
    [["عندما تمتص البذرة الماء فإنها:", "تنتفخ وتتشقق قصرتها", "تجف|تختفي|تصبح حجرًا", "عندما تمتص البذرة الماء {}."], ["When a seed soaks up water it:", "swells and its coat splits", "dries up|disappears|turns to stone", "When a seed soaks up water it {}."]],
    [["النبات الصغير الخارج من البذرة يسمى:", "البادرة", "الثمرة|الزهرة|الشرنقة", "النبات الصغير يسمى {}."], ["The young plant that comes from a seed is a:", "seedling", "fruit|flower|cocoon", "The young plant is a {}."]],
    [["الجنين في البذرة هو:", "النبات الصغير", "الغلاف|الغذاء|التربة", "الجنين في البذرة هو {}."], ["The embryo in a seed is the:", "tiny plant", "cover|food|soil", "The embryo in a seed is the {}."]],
    [["تحتاج البادرة إلى الضوء لكي:", "تصنع غذاءها", "تشرب الماء|تتنفس فقط|تنام", "تحتاج البادرة إلى الضوء لكي {}."], ["A seedling needs light to:", "make its food", "drink water|only breathe|sleep", "A seedling needs light to {}."]],
    [["بذرة الفول لها:", "فلقتان", "فلقة واحدة|ثلاث فلقات|بدون فلقات", "بذرة الفول لها {}."], ["A bean seed has:", "two cotyledons", "one cotyledon|three cotyledons|no cotyledons", "A bean seed has {}."]],
    [["حبة القمح والذرة لها:", "فلقة واحدة", "فلقتان|أربع فلقات|بدون فلقة", "حبة القمح لها {}."], ["A wheat or corn grain has:", "one cotyledon", "two cotyledons|four cotyledons|no cotyledon", "A wheat grain has {}."]],
    [["لتجربة الإنبات نضع البذور على قطن:", "مبلل", "جاف|محروق|مغطى بالملح", "في تجربة الإنبات نضع البذور على قطن {}."], ["In a germination experiment we put seeds on:", "wet cotton", "dry cotton|burnt cotton|salty cotton", "We put seeds on {} in the experiment."]],
    [["الجذر ينمو دائمًا نحو:", "الأسفل (التربة)", "الأعلى|الشمس فقط|اليمين", "ينمو الجذر نحو {}."], ["Roots always grow:", "downward into the soil", "upward|only toward the sun|to the right", "Roots grow {}."]],
    [["الساق تنمو نحو:", "الضوء (لأعلى)", "التربة|الظلام|الأسفل", "تنمو الساق نحو {}."], ["Stems grow:", "toward the light (upward)", "into the soil|toward darkness|downward", "Stems grow {}."]],
    [["الغذاء المخزن في الفلقتين يستخدمه:", "الجنين حتى تخرج أوراقه", "الإنسان فقط|التربة|الحشرات فقط", "غذاء الفلقتين يستخدمه {}."], ["The food in the cotyledons is used by:", "the embryo until leaves grow", "only people|the soil|only insects", "The food in the cotyledons is used by {}."]],
    [["الهواء ضروري للإنبات لأن البذرة:", "تتنفس", "تطير|تحتاج الصوت|تجف", "الهواء ضروري لأن البذرة {}."], ["Air is needed for germination because the seed:", "breathes", "flies|needs sound|dries", "Air is needed because the seed {}."]],
    [["من البذور التي نأكلها:", "الفول والعدس", "الحجارة|الرمل|البلاستيك", "من البذور التي نأكلها {}."], ["Seeds we eat include:", "beans and lentils", "stones|sand|plastic", "Seeds we eat include {}."]],
    [["البذرة تحمي جنينها بـ:", "القصرة", "الجذير|الريشة|الأوراق", "تحمي البذرة جنينها ب{}."], ["A seed protects its embryo with the:", "seed coat", "radicle|plumule|leaves", "A seed protects its embryo with the {}."]]
  ], [
    [["الإنبات", "بدء نمو البذرة"], ["germination", "when a seed starts to grow"]],
    [["القصرة", "غلاف البذرة الخارجي"], ["seed coat", "the outer cover of a seed"]],
    [["الفلقة", "مخزن غذاء البذرة"], ["cotyledon", "the seed's food store"]],
    [["الجذير", "أول جزء يخرج ويصبح الجذر"], ["radicle", "the first part out; becomes the root"]],
    [["الريشة", "جزء يصبح الساق والأوراق"], ["plumule", "the part that becomes stem and leaves"]]
  ]);

  // ===== 3-2 أجزاء النبات ووظائفها =====
  lesson(2, {
    ar: { title: "أجزاء النبات ووظائفها", intro: "للنبات أجزاء تعمل معًا مثل فريق: الجذر والساق والأوراق والزهرة والثمرة. 🌻",
      sections: [{ icon: "🌿", h: "الأجزاء ووظائفها", html: "<ul><li><b>الجذر</b>: يثبّت النبات في التربة ويمتص الماء والأملاح.</li><li><b>الساق</b>: تحمل الأوراق والأزهار وتنقل الماء والغذاء.</li><li><b>الأوراق</b>: تصنع الغذاء باستخدام ضوء الشمس والماء وثاني أكسيد الكربون.</li><li><b>الزهرة</b>: عضو التكاثر الذي يكوّن البذور.</li><li><b>الثمرة</b>: تحمي البذور وتساعد على نشرها.</li></ul>" },
        { icon: "☀️", h: "صنع الغذاء", html: "<p>اللون الأخضر في الأوراق يمتص ضوء الشمس ليصنع النبات غذاءه ويطلق الأكسجين الذي نتنفسه.</p>" }] },
    en: { title: "Plant parts and their functions", intro: "A plant has parts that work together like a team: root, stem, leaves, flower and fruit. 🌻",
      sections: [{ icon: "🌿", h: "Parts and functions", html: "<ul><li><b>Root</b>: holds the plant in the soil and absorbs water and minerals.</li><li><b>Stem</b>: holds up leaves and flowers and carries water and food.</li><li><b>Leaves</b>: make food using sunlight, water and carbon dioxide.</li><li><b>Flower</b>: the part for reproduction that makes seeds.</li><li><b>Fruit</b>: protects the seeds and helps spread them.</li></ul>" },
        { icon: "☀️", h: "Making food", html: "<p>The green color in leaves absorbs sunlight so the plant can make food, and it gives off oxygen that we breathe.</p>" }] }
  }, [
    [["الجزء الذي يثبّت النبات في التربة:", "الجذر", "الورقة|الزهرة|الثمرة", "{} يثبّت النبات في التربة."], ["The part that holds a plant in the soil:", "the root", "the leaf|the flower|the fruit", "{} holds the plant in the soil."]],
    [["يمتص النبات الماء والأملاح بواسطة:", "الجذر", "الزهرة|الورقة|الثمرة", "يمتص النبات الماء بواسطة {}."], ["A plant absorbs water and minerals through its:", "root", "flower|leaf|fruit", "A plant absorbs water through its {}."]],
    [["الجزء الذي ينقل الماء من الجذر إلى الأوراق:", "الساق", "الزهرة|البذرة|الثمرة", "{} تنقل الماء إلى الأوراق."], ["The part that carries water from the root to the leaves:", "the stem", "the flower|the seed|the fruit", "{} carries water to the leaves."]],
    [["الجزء الذي يصنع الغذاء للنبات:", "الورقة", "الجذر|الساق فقط|البذرة", "{} تصنع الغذاء للنبات."], ["The part that makes food for the plant:", "the leaf", "the root|only the stem|the seed", "{} makes food for the plant."]],
    [["تحتاج الورقة لصنع الغذاء إلى:", "ضوء الشمس والماء وثاني أكسيد الكربون", "الملح والسكر|الظلام والثلج|الرمل فقط", "تحتاج الورقة لصنع الغذاء إلى {}."], ["To make food, a leaf needs:", "sunlight, water and carbon dioxide", "salt and sugar|darkness and ice|only sand", "To make food a leaf needs {}."]],
    [["الغاز الذي تطلقه النباتات ونتنفسه:", "الأكسجين", "ثاني أكسيد الكربون|الدخان|بخار الحديد", "تطلق النباتات غاز {}."], ["The gas plants give off that we breathe:", "oxygen", "carbon dioxide|smoke|iron vapor", "Plants give off {}."]],
    [["عضو التكاثر في النبات الزهري:", "الزهرة", "الجذر|الساق|الشوكة", "عضو التكاثر في النبات هو {}."], ["The reproductive part of a flowering plant:", "the flower", "the root|the stem|the thorn", "The reproductive part of a plant is {}."]],
    [["الجزء الذي يحمي البذور بداخله:", "الثمرة", "الجذر|الورقة|الساق", "{} تحمي البذور."], ["The part that protects seeds inside it:", "the fruit", "the root|the leaf|the stem", "{} protects the seeds."]],
    [["الجزر الذي نأكله هو:", "جذر", "ساق|ورقة|زهرة", "الجزر {}."], ["The carrot we eat is a:", "root", "stem|leaf|flower", "The carrot is a {}."]],
    [["البطاطس التي نأكلها:", "ساق تحت الأرض", "جذر|ورقة|زهرة", "البطاطس {}."], ["The potato we eat is a:", "stem under the ground", "root|leaf|flower", "The potato is a {}."]],
    [["الخس والجرجير نأكل منهما:", "الأوراق", "الجذور|الأزهار|البذور", "نأكل من الخس والجرجير {}."], ["From lettuce we eat the:", "leaves", "roots|flowers|seeds", "From lettuce we eat the {}."]],
    [["القرنبيط نأكل منه:", "الأزهار", "الجذور|السيقان الأرضية|البذور الجافة", "نأكل من القرنبيط {}."], ["From cauliflower we eat the:", "flowers", "roots|underground stems|dry seeds", "From cauliflower we eat the {}."]],
    [["الطماطم والتفاح من:", "الثمار", "الجذور|الأوراق|السيقان", "الطماطم والتفاح من {}."], ["Tomatoes and apples are:", "fruits", "roots|leaves|stems", "Tomatoes and apples are {}."]],
    [["اللون الأخضر في الأوراق يمتص:", "ضوء الشمس", "الماء المالح|الصوت|الحرارة من التربة", "يمتص اللون الأخضر {}."], ["The green color in leaves absorbs:", "sunlight", "salt water|sound|heat from soil", "The green color in leaves absorbs {}."]],
    [["الحشرات تساعد الزهرة في نقل:", "حبوب اللقاح", "الماء|الجذور|الأوراق", "تنقل الحشرات {}."], ["Insects help flowers by carrying:", "pollen", "water|roots|leaves", "Insects carry {}."]],
    [["الساق تحمل:", "الأوراق والأزهار", "التربة|الجذور فقط|البذور تحت الأرض", "الساق تحمل {}."], ["The stem holds up the:", "leaves and flowers", "soil|only roots|underground seeds", "The stem holds up the {}."]],
    [["إذا قُطعت جذور النبات فإنه:", "يذبل ويموت", "ينمو أسرع|يزهر أكثر|لا يتأثر", "إذا قُطعت جذور النبات {}."], ["If a plant's roots are cut, it:", "wilts and dies", "grows faster|flowers more|is not affected", "If a plant's roots are cut, it {}."]],
    [["نبات بدون ضوء لفترة طويلة:", "يضعف ويصفرّ", "يصبح أكثر خضرة|يكبر جدًا|يثمر أكثر", "النبات بدون ضوء {}."], ["A plant kept in the dark for long:", "gets weak and yellow", "gets greener|grows huge|makes more fruit", "A plant without light {}."]],
    [["تتكوّن البذور داخل:", "الثمرة", "الجذر|الورقة|التربة", "تتكوّن البذور داخل {}."], ["Seeds form inside the:", "fruit", "root|leaf|soil", "Seeds form inside the {}."]],
    [["قصب السكر نأكل منه:", "الساق", "الجذر|الزهرة|الورقة", "نأكل من قصب السكر {}."], ["From sugarcane we eat the:", "stem", "root|flower|leaf", "From sugarcane we eat the {}."]],
    [["الأوراق تخرج منها:", "بخار الماء الزائد", "الجذور|البذور|التربة", "تخرج من الأوراق {}."], ["Leaves give off:", "extra water vapor", "roots|seeds|soil", "Leaves give off {}."]],
    [["أجزاء النبات تعمل معًا مثل:", "الفريق", "الأعداء|الآلات المعطلة|الحجارة", "أجزاء النبات تعمل معًا مثل {}."], ["Plant parts work together like a:", "team", "group of enemies|broken machine|pile of stones", "Plant parts work together like a {}."]]
  ], [
    [["الجذر", "يثبّت النبات ويمتص الماء"], ["root", "holds the plant and absorbs water"]],
    [["الساق", "تحمل الأوراق وتنقل الماء"], ["stem", "holds leaves and carries water"]],
    [["الورقة", "تصنع غذاء النبات"], ["leaf", "makes the plant's food"]],
    [["الزهرة", "عضو التكاثر"], ["flower", "the part for reproduction"]],
    [["الثمرة", "تحمي البذور وتنشرها"], ["fruit", "protects and spreads seeds"]]
  ]);
})();
