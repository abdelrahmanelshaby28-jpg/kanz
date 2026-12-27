/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-5-4":"صفحة ٥٣","p5-scie-5-1":"Page 53","p5-sci-5-5":"صفحة ٦٠","p5-scie-5-2":"Page 60"};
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
/* p5 science + science_en - chapter 5 (built by tools/sciasm5.ps1) */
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
      tr.push(T(`${t}: ${d}`, true, (en ? "The lesson defines " : "الدرس يعرّف ") + t + (en ? " as " : " بأنه ") + d + "."));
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
    [0, 1].forEach(L => {
      const base = (L ? "p5-scie-" : "p5-sci-") + CH + "-" + n;
      const id = L ? base : "p5-sci-" + CH + "-" + (n + 3), d = L ? D.en : D.ar;
      seed = hash(base);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 5;
  // ===== 5-1 أجزاء الزهرة =====
  lesson(1, {
    ar: { title: "أجزاء الزهرة", intro: "الزهرة ليست للجمال فقط؛ إنها عضو التكاثر في النبات الزهري! 🌸",
      sections: [{ icon: "🌸", h: "أجزاء الزهرة", html: "<ul><li><b>الكأس</b>: أوراق خضراء (السبلات) تحمي الزهرة وهي برعم.</li><li><b>التويج</b>: البتلات الملونة التي تجذب الحشرات.</li><li><b>الطلع</b> (عضو التذكير): الأسدية، وكل سداة فيها <b>متك</b> يحمل <b>حبوب اللقاح</b> و<b>خيط</b>.</li><li><b>المتاع</b> (عضو التأنيث): <b>الميسم</b> اللزج، و<b>القلم</b>، و<b>المبيض</b> الذي فيه <b>البويضات</b>.</li></ul>" },
        { icon: "🐝", h: "لماذا الألوان والرائحة؟", html: "<p>البتلات الملونة والرائحة و<b>الرحيق</b> الحلو تجذب النحل والفراشات، فتنقل حبوب اللقاح من زهرة لأخرى.</p>" }] },
    en: { title: "Parts of a flower", intro: "A flower isn't just pretty — it is the part a flowering plant uses to reproduce! 🌸",
      sections: [{ icon: "🌸", h: "Flower parts", html: "<ul><li><b>Sepals</b>: green leaves that protect the flower as a bud.</li><li><b>Petals</b>: colored parts that attract insects.</li><li><b>Stamens</b> (male part): each has an <b>anther</b> holding <b>pollen</b> and a <b>filament</b>.</li><li><b>Pistil</b> (female part): the sticky <b>stigma</b>, the <b>style</b>, and the <b>ovary</b> holding <b>ovules</b>.</li></ul>" },
        { icon: "🐝", h: "Why color and scent?", html: "<p>Colored petals, scent and sweet <b>nectar</b> attract bees and butterflies, which carry pollen from flower to flower.</p>" }] }
  }, [
    [["عضو التكاثر في النبات الزهري:", "الزهرة", "الجذر|الساق|الورقة", "عضو التكاثر في النبات الزهري هو {}."], ["The reproductive part of a flowering plant:", "the flower", "the root|the stem|the leaf", "The reproductive part of a flowering plant is {}."]],
    [["الأوراق الخضراء التي تحمي البرعم:", "السبلات (الكأس)", "البتلات|الأسدية|المبيض", "تحمي {} البرعم."], ["Green leaves that protect the bud:", "sepals", "petals|stamens|the ovary", "{} protect the bud."]],
    [["الأجزاء الملونة في الزهرة:", "البتلات (التويج)", "السبلات|الجذور|البويضات", "الأجزاء الملونة في الزهرة هي {}."], ["The colored parts of a flower:", "petals", "sepals|roots|ovules", "The colored parts are {}."]],
    [["وظيفة البتلات الملونة:", "جذب الحشرات", "امتصاص الماء|تثبيت النبات|صنع البذور مباشرة", "وظيفة البتلات {}."], ["The job of colored petals:", "attracting insects", "taking in water|holding the plant|making seeds directly", "The job of petals is {}."]],
    [["عضو التذكير في الزهرة:", "الطلع (الأسدية)", "المتاع|الكأس|التويج", "عضو التذكير هو {}."], ["The male part of a flower:", "the stamens", "the pistil|the sepals|the petals", "The male part is {}."]],
    [["عضو التأنيث في الزهرة:", "المتاع", "الطلع|الكأس|المتك", "عضو التأنيث هو {}."], ["The female part of a flower:", "the pistil", "the stamens|the sepals|the anther", "The female part is {}."]],
    [["تتكون حبوب اللقاح في:", "المتك", "المبيض|الميسم|البتلة", "تتكون حبوب اللقاح في {}."], ["Pollen is made in the:", "anther", "ovary|stigma|petal", "Pollen is made in the {}."]],
    [["الجزء الذي يحمل المتك:", "الخيط", "القلم|الميسم|السبلة", "يحمل {} المتك."], ["The part that holds up the anther:", "the filament", "the style|the stigma|the sepal", "{} holds up the anther."]],
    [["الجزء اللزج في أعلى المتاع:", "الميسم", "المبيض|المتك|الخيط", "الجزء اللزج في أعلى المتاع هو {}."], ["The sticky top of the pistil:", "the stigma", "the ovary|the anther|the filament", "The sticky top of the pistil is {}."]],
    [["الأنبوب الذي يصل الميسم بالمبيض:", "القلم", "الخيط|المتك|السبلة", "يصل {} الميسم بالمبيض."], ["The tube joining the stigma to the ovary:", "the style", "the filament|the anther|the sepal", "{} joins the stigma to the ovary."]],
    [["توجد البويضات داخل:", "المبيض", "المتك|الميسم|البتلة", "توجد البويضات داخل {}."], ["Ovules are found inside the:", "ovary", "anther|stigma|petal", "Ovules are inside the {}."]],
    [["السائل الحلو الذي تجمعه النحلة:", "الرحيق", "حبوب اللقاح|الماء المالح|الصمغ", "تجمع النحلة {} الحلو."], ["The sweet liquid bees collect:", "nectar", "pollen|salt water|gum", "Bees collect sweet {}."]],
    [["ميسم الزهرة لزج لكي:", "تلتصق به حبوب اللقاح", "يطرد الحشرات|يمتص الماء|يصنع الغذاء", "الميسم لزج لكي {}."], ["The stigma is sticky so that:", "pollen sticks to it", "it scares insects|it soaks water|it makes food", "The stigma is sticky so that {}."]],
    [["حبوب اللقاح تشبه:", "مسحوقًا أصفر ناعمًا", "قطعًا كبيرة من الحجر|سائلًا أحمر|أوراقًا خضراء", "حبوب اللقاح تشبه {}."], ["Pollen looks like:", "a fine yellow powder", "big stones|a red liquid|green leaves", "Pollen looks like {}."]],
    [["الزهرة التي فيها عضوا التذكير والتأنيث معًا تسمى:", "زهرة خنثى", "زهرة مذكرة فقط|زهرة مؤنثة فقط|زهرة صناعية", "الزهرة التي فيها العضوان تسمى {}."], ["A flower with both male and female parts is:", "a complete (perfect) flower", "only male|only female|artificial", "A flower with both parts is {}."]],
    [["الحشرة الأشهر في زيارة الأزهار:", "النحلة", "الصرصور|البعوضة|النملة الحمراء", "{} أشهر زائر للأزهار."], ["The best-known insect that visits flowers:", "the bee", "the cockroach|the mosquito|the red ant", "{} is the best-known flower visitor."]],
    [["الأزهار التي ينقل الهواء حبوب لقاحها غالبًا:", "صغيرة وبلا رائحة", "كبيرة وملونة جدًا|مليئة بالرحيق|معطرة", "الأزهار التي ينقل الهواء لقاحها {}."], ["Flowers whose pollen is carried by wind are usually:", "small without scent", "big and colorful|full of nectar|perfumed", "Wind-pollinated flowers are {}."]],
    [["من النباتات الزهرية:", "الورد", "الطحالب|السرخس|عيش الغراب", "من النباتات الزهرية {}."], ["A flowering plant:", "the rose", "moss|fern|mushroom", "{} is a flowering plant."]],
    [["الجزء الذي يتحول إلى ثمرة بعد الإخصاب:", "المبيض", "البتلة|السبلة|المتك", "يتحول {} إلى ثمرة."], ["The part that becomes the fruit after fertilization:", "the ovary", "the petal|the sepal|the anther", "{} becomes the fruit."]],
    [["الجزء الذي يتحول إلى بذرة:", "البويضة", "الميسم|الخيط|البتلة", "تتحول {} إلى بذرة."], ["The part that becomes a seed:", "the ovule", "the stigma|the filament|the petal", "{} becomes a seed."]],
    [["رائحة الأزهار العطرة تفيدها في:", "جذب الحشرات", "طرد الماء|صنع الجذور|مقاومة الشمس", "تفيد الرائحة الزهرة في {}."], ["A flower's sweet scent helps it:", "attract insects", "push away water|make roots|resist the Sun", "Scent helps a flower {}."]],
    [["قبل أن تتفتح الزهرة تكون على هيئة:", "برعم", "ثمرة|بذرة|جذر", "قبل أن تتفتح الزهرة تكون {}."], ["Before a flower opens it is a:", "bud", "fruit|seed|root", "Before it opens a flower is a {}."]]
  ], [
    [["البتلات", "أجزاء الزهرة الملونة"], ["petals", "the colored parts of a flower"]],
    [["السبلات", "أوراق خضراء تحمي البرعم"], ["sepals", "green leaves that protect the bud"]],
    [["المتك", "جزء من السداة يكوّن حبوب اللقاح"], ["anther", "the part of the stamen that makes pollen"]],
    [["الميسم", "الجزء اللزج أعلى المتاع"], ["stigma", "the sticky top of the pistil"]],
    [["المبيض", "جزء المتاع الذي فيه البويضات"], ["ovary", "the part of the pistil that holds ovules"]]
  ]);

  // ===== 5-2 التلقيح وتكوين الثمرة =====
  lesson(2, {
    ar: { title: "التلقيح وتكوين الثمرة", intro: "كيف تتحول الزهرة الجميلة إلى تفاحة أو برتقالة؟ رحلة تبدأ بحبة لقاح صغيرة! 🍎",
      sections: [{ icon: "🐝", h: "التلقيح والإخصاب", html: "<p><b>التلقيح</b>: انتقال حبوب اللقاح من المتك إلى الميسم، بواسطة <b>الحشرات</b> أو <b>الهواء</b> أو <b>الماء</b> أو الإنسان.</p><p><b>الإخصاب</b>: اتحاد حبة اللقاح بالبويضة داخل المبيض.</p>" },
        { icon: "🍎", h: "بعد الإخصاب", html: "<ul><li>يتحول <b>المبيض</b> إلى <b>ثمرة</b>.</li><li>تتحول <b>البويضات</b> إلى <b>بذور</b>.</li><li>تذبل البتلات وتسقط.</li></ul><p>تنتشر البذور بالهواء (مثل بذور الهندباء) أو بالحيوانات أو بالماء (مثل جوز الهند)، لتنبت في أماكن جديدة.</p>" }] },
    en: { title: "Pollination and fruit", intro: "How does a pretty flower become an apple or an orange? The journey starts with a tiny grain of pollen! 🍎",
      sections: [{ icon: "🐝", h: "Pollination and fertilization", html: "<p><b>Pollination</b>: pollen moves from the anther to the stigma, carried by <b>insects</b>, <b>wind</b>, <b>water</b> or people.</p><p><b>Fertilization</b>: pollen joins with an ovule inside the ovary.</p>" },
        { icon: "🍎", h: "After fertilization", html: "<ul><li>The <b>ovary</b> becomes the <b>fruit</b>.</li><li>The <b>ovules</b> become <b>seeds</b>.</li><li>The petals wilt and fall.</li></ul><p>Seeds spread by wind (like dandelion seeds), by animals, or by water (like coconuts) to grow in new places.</p>" }] }
  }, [
    [["انتقال حبوب اللقاح من المتك إلى الميسم يسمى:", "التلقيح", "الإخصاب|الإنبات|البناء الضوئي", "انتقال حبوب اللقاح إلى الميسم يسمى {}."], ["Moving pollen from anther to stigma is:", "pollination", "fertilization|germination|photosynthesis", "Moving pollen to the stigma is {}."]],
    [["اتحاد حبة اللقاح بالبويضة يسمى:", "الإخصاب", "التلقيح|الذبول|التبخر", "اتحاد حبة اللقاح بالبويضة يسمى {}."], ["Pollen joining with an ovule is:", "fertilization", "pollination|wilting|evaporation", "Pollen joining an ovule is {}."]],
    [["يتحول المبيض بعد الإخصاب إلى:", "ثمرة", "زهرة جديدة|جذر|ورقة", "يتحول المبيض إلى {}."], ["After fertilization the ovary becomes a:", "fruit", "new flower|root|leaf", "The ovary becomes a {}."]],
    [["تتحول البويضات بعد الإخصاب إلى:", "بذور", "بتلات|سبلات|أشواك", "تتحول البويضات إلى {}."], ["After fertilization ovules become:", "seeds", "petals|sepals|thorns", "Ovules become {}."]],
    [["بعد الإخصاب تذبل وتسقط:", "البتلات", "الجذور|الساق|البذور", "بعد الإخصاب تسقط {}."], ["After fertilization these wilt and fall:", "the petals", "the roots|the stem|the seeds", "After fertilization {} fall."]],
    [["تنقل حبوب اللقاح وهي تبحث عن الرحيق:", "النحلة", "السمكة|الدودة|القطة", "تنقل {} حبوب اللقاح."], ["While looking for nectar this carries pollen:", "the bee", "the fish|the worm|the cat", "{} carries pollen."]],
    [["من عوامل التلقيح غير الحشرات:", "الهواء", "الظلام|الصوت|الحجارة", "من عوامل التلقيح {}."], ["Besides insects, pollen can be carried by:", "wind", "darkness|sound|stones", "Pollen can be carried by {}."]],
    [["نبات تلقحه الرياح:", "الذرة", "الورد|عباد الشمس|الياسمين", "تلقح الرياح نبات {}."], ["A plant pollinated by wind:", "corn", "rose|sunflower|jasmine", "{} is pollinated by wind."]],
    [["يلقّح المزارع نخيل البلح:", "يدويًا", "بالمغناطيس|بالكهرباء|لا يلقّح أبدًا", "يلقّح المزارع النخيل {}."], ["Farmers pollinate date palms:", "by hand", "with magnets|with electricity|never", "Farmers pollinate date palms {}."]],
    [["البذور التي ينشرها الهواء تكون:", "خفيفة ولها أجنحة أو شعيرات", "ثقيلة جدًا|داخل الطين|بلا شكل", "البذور التي ينشرها الهواء {}."], ["Seeds spread by wind are:", "light, with wings or hairs", "very heavy|inside mud|shapeless", "Wind-spread seeds are {}."]],
    [["ثمرة ينشرها الماء:", "جوز الهند", "الفراولة|التفاح|العنب", "ينشر الماء {}."], ["A fruit spread by water:", "the coconut", "the strawberry|the apple|the grape", "Water spreads {}."]],
    [["تنشر الحيوانات البذور عندما:", "تأكل الثمار وتلقي البذور بعيدًا", "تنام|تشرب الماء|تحفر جحورًا فقط", "تنشر الحيوانات البذور عندما {}."], ["Animals spread seeds when they:", "eat fruit and drop seeds far away", "sleep|drink water|only dig holes", "Animals spread seeds when they {}."]],
    [["بعض البذور لها أشواك صغيرة لكي:", "تلتصق بفراء الحيوانات", "تجرح الإنسان|تطفو على الماء|تطير", "بعض البذور لها أشواك لكي {}."], ["Some seeds have hooks so they can:", "stick to animal fur", "hurt people|float|fly", "Some seeds have hooks so they can {}."]],
    [["فائدة انتشار البذور:", "تنبت في أماكن جديدة بعيدة", "تموت بسرعة|تتزاحم حول الأم|تصبح حجارة", "فائدة انتشار البذور أنها {}."], ["Seeds spread so they can:", "grow in new places far away", "die quickly|crowd around the parent|become stones", "Seeds spread so they can {}."]],
    [["البرتقالة هي:", "ثمرة بداخلها بذور", "جذر|ساق|زهرة", "البرتقالة {}."], ["An orange is a:", "fruit with seeds inside", "root|stem|flower", "An orange is a {}."]],
    [["الطماطم والخيار من الناحية العلمية:", "ثمار", "جذور|أوراق|سيقان", "الطماطم والخيار علميًا {}."], ["Scientifically, tomatoes and cucumbers are:", "fruits", "roots|leaves|stems", "Tomatoes and cucumbers are {}."]],
    [["لو اختفى النحل من العالم:", "قلّت الثمار كثيرًا", "زادت الثمار|لم يتغير شيء|زادت الأزهار", "لو اختفى النحل {}."], ["If bees disappeared:", "there would be far less fruit", "fruit would increase|nothing would change|flowers would increase", "If bees disappeared {}."]],
    [["يحدث الإخصاب داخل:", "المبيض", "المتك|البتلة|السبلة", "يحدث الإخصاب داخل {}."], ["Fertilization happens inside the:", "ovary", "anther|petal|sepal", "Fertilization happens inside the {}."]],
    [["الترتيب الصحيح:", "زهرة ← تلقيح ← إخصاب ← ثمرة", "ثمرة ← زهرة ← بذرة ← تلقيح|إخصاب ← زهرة ← تلقيح|بذرة ← ثمرة ← زهرة ← تلقيح", "الترتيب الصحيح: {}."], ["The correct order:", "flower → pollination → fertilization → fruit", "fruit → flower → seed → pollination|fertilization → flower → pollination|seed → fruit → flower → pollination", "The correct order: {}."]],
    [["بذرة الثمرة إذا زرعناها:", "تنبت نباتًا جديدًا", "تتحول إلى حجر|تذوب|تصبح زهرة فورًا", "بذرة الثمرة إذا زرعناها {}."], ["If we plant a fruit's seed it:", "grows into a new plant", "turns to stone|melts|becomes a flower at once", "If we plant a seed it {}."]],
    [["دورة حياة النبات الزهري تبدأ بـ:", "البذرة", "الثمرة الناضجة|الزهرة الذابلة|الورقة الجافة", "تبدأ دورة حياة النبات ب{}."], ["A flowering plant's life cycle starts with a:", "seed", "ripe fruit|wilted flower|dry leaf", "A plant's life cycle starts with a {}."]],
    [["حبة اللقاح تنتقل إلى ميسم زهرة أخرى من نفس النوع في:", "التلقيح الخلطي", "التلقيح الذاتي|الإنبات|التنفس", "انتقال اللقاح لزهرة أخرى يسمى {}."], ["Pollen moving to another flower of the same kind is:", "cross-pollination", "self-pollination|germination|breathing", "Pollen moving to another flower is {}."]]
  ], [
    [["التلقيح", "انتقال حبوب اللقاح إلى الميسم"], ["pollination", "moving pollen to the stigma"]],
    [["الإخصاب", "اتحاد حبة اللقاح بالبويضة"], ["fertilization", "pollen joining with an ovule"]],
    [["الثمرة", "مبيض الزهرة بعد نضجه"], ["fruit", "the ripened ovary of a flower"]],
    [["البذرة", "بويضة مخصبة تنمو إلى نبات"], ["seed", "a fertilized ovule that grows into a plant"]],
    [["انتشار البذور", "انتقال البذور بعيدًا عن النبات الأم"], ["seed dispersal", "seeds moving away from the parent plant"]]
  ]);
})();
