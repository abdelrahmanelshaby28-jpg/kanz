/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-4-1":"صفحة ٤٥","p5-scie-4-1":"Page 45","p5-sci-4-2":"صفحة ٥٧","p5-scie-4-2":"Page 57"};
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
/* p5 science + science_en - chapter 4 (built by tools/sciasm5.ps1) */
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
      const id = (L ? "p5-scie-" : "p5-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 4;
  // ===== 4-1 ظروف نمو النبات =====
  lesson(1, {
    ar: { title: "ظروف نمو النبات", intro: "بعد الإنبات يحتاج النبات الصغير إلى أشياء أخرى ليكبر ويصبح قويًا. ما هي؟ ☀️💧🌱",
      sections: [{ icon: "☀️", h: "ما يحتاجه النبات لينمو", html: "<ul><li><b>الضوء</b>: لتصنع الأوراق الخضراء الغذاء (البناء الضوئي).</li><li><b>الماء</b>: يمتصه الجذر من التربة.</li><li><b>الهواء</b>: يأخذ منه النبات ثاني أكسيد الكربون.</li><li><b>التربة والأملاح المعدنية</b>: تثبت النبات وتغذيه.</li><li><b>درجة حرارة مناسبة</b> و<b>مساحة كافية</b>.</li></ul>" },
        { icon: "🌻", h: "النبات يستجيب", html: "<p>تتجه الساق نحو <b>الضوء</b>، ويتجه الجذر نحو <b>الماء</b> والأسفل. النبات المحروم من الضوء يصبح <b>أصفر طويلًا ضعيفًا</b>، والنبات بلا ماء <b>يذبل</b>.</p>" }] },
    en: { title: "What plants need to grow", intro: "After germination, a young plant needs other things to grow big and strong. What are they? ☀️💧🌱",
      sections: [{ icon: "☀️", h: "What a plant needs", html: "<ul><li><b>Light</b>: green leaves use it to make food (photosynthesis).</li><li><b>Water</b>: the root takes it from the soil.</li><li><b>Air</b>: the plant takes carbon dioxide from it.</li><li><b>Soil and minerals</b>: hold the plant and feed it.</li><li>A <b>suitable temperature</b> and <b>enough space</b>.</li></ul>" },
        { icon: "🌻", h: "Plants respond", html: "<p>The stem grows toward <b>light</b>; the root grows down toward <b>water</b>. A plant kept from light turns <b>yellow, tall and weak</b>; a plant without water <b>wilts</b>.</p>" }] }
  }, [
    [["يصنع النبات غذاءه في:", "الأوراق الخضراء", "الجذور|الأزهار|البذور الجافة", "يصنع النبات غذاءه في {}."], ["A plant makes its food in its:", "green leaves", "roots|flowers|dry seeds", "A plant makes its food in its {}."]],
    [["عملية صنع النبات لغذائه تسمى:", "البناء الضوئي", "الإنبات|التلقيح|الهضم", "صنع النبات لغذائه يسمى {}."], ["The way a plant makes its food is called:", "photosynthesis", "germination|pollination|digestion", "A plant making food is called {}."]],
    [["يحتاج النبات لصنع غذائه إلى:", "الضوء", "الظلام|الصوت|الثلج", "يحتاج النبات لصنع غذائه إلى {}."], ["To make food a plant needs:", "light", "darkness|sound|ice", "To make food a plant needs {}."]],
    [["يأخذ النبات من الهواء غاز:", "ثاني أكسيد الكربون", "الهيليوم|غاز الطهي|الأوزون فقط", "يأخذ النبات من الهواء {}."], ["From the air a plant takes in:", "carbon dioxide", "helium|cooking gas|only ozone", "A plant takes in {} from the air."]],
    [["يطلق النبات أثناء البناء الضوئي غاز:", "الأكسجين", "ثاني أكسيد الكربون|الدخان|النيتروجين فقط", "يطلق النبات أثناء البناء الضوئي {}."], ["During photosynthesis a plant gives out:", "oxygen", "carbon dioxide|smoke|only nitrogen", "During photosynthesis a plant gives out {}."]],
    [["يمتص النبات الماء من التربة عن طريق:", "الجذور", "الأزهار|الأوراق فقط|الثمار", "يمتص النبات الماء عن طريق {}."], ["A plant takes in water through its:", "roots", "flowers|leaves only|fruits", "A plant takes in water through its {}."]],
    [["الجزء الذي ينقل الماء من الجذر إلى الأوراق:", "الساق", "الزهرة|البذرة|الثمرة", "ينقل {} الماء إلى الأوراق."], ["The part that carries water from root to leaves:", "the stem", "the flower|the seed|the fruit", "{} carries water to the leaves."]],
    [["النبات الذي لا يحصل على ماء:", "يذبل", "يكبر بسرعة|يزهر أكثر|يصبح أخضر داكنًا", "النبات بلا ماء {}."], ["A plant that gets no water:", "wilts", "grows fast|flowers more|turns dark green", "A plant with no water {}."]],
    [["النبات المحروم من الضوء يصبح:", "أصفر وضعيفًا", "أخضر قويًا|أحمر|مليئًا بالثمار", "النبات المحروم من الضوء يصبح {}."], ["A plant kept in the dark becomes:", "yellow and weak", "green and strong|red|full of fruit", "A plant kept in the dark becomes {}."]],
    [["تتجه ساق النبات نحو:", "الضوء", "الظلام|الأسفل|الجدار", "تتجه ساق النبات نحو {}."], ["A plant's stem grows toward:", "light", "darkness|downward|the wall", "A plant's stem grows toward {}."]],
    [["يتجه جذر النبات نحو:", "الماء والأسفل", "الضوء والأعلى|الهواء فقط|الشمس", "يتجه الجذر نحو {}."], ["A plant's root grows toward:", "water and downward", "light and upward|only the air|the Sun", "A root grows toward {}."]],
    [["تثبّت النبات في الأرض:", "الجذور", "الأوراق|الأزهار|الثمار", "تثبّت {} النبات في الأرض."], ["The part that holds a plant in the ground:", "the roots", "the leaves|the flowers|the fruits", "{} hold a plant in the ground."]],
    [["تحصل الجذور من التربة على الماء و:", "الأملاح المعدنية", "السكر الجاهز|البلاستيك|الضوء", "تحصل الجذور من التربة على الماء و{}."], ["From the soil, roots take water and:", "minerals", "ready sugar|plastic|light", "From the soil roots take water and {}."]],
    [["المادة الخضراء في الأوراق التي تمتص الضوء:", "الكلوروفيل (اليخضور)", "الكالسيوم|الملح|النشا", "تمتص {} الضوء في الورقة."], ["The green substance in leaves that absorbs light:", "chlorophyll", "calcium|salt|starch", "{} absorbs light in the leaf."]],
    [["الغذاء الذي يصنعه النبات ويخزنه:", "السكر والنشا", "اللحم|البروتين الحيواني|الملح فقط", "يصنع النبات ويخزن {}."], ["The food a plant makes and stores:", "sugar and starch", "meat|animal protein|only salt", "A plant makes and stores {}."]],
    [["الماء الزائد يخرج من الورقة على هيئة:", "بخار ماء", "ثلج|حجارة|زيت", "يخرج الماء الزائد من الورقة على هيئة {}."], ["Extra water leaves a leaf as:", "water vapor", "ice|stones|oil", "Extra water leaves a leaf as {}."]],
    [["النباتات المزروعة متلاصقة جدًا:", "تنمو بشكل ضعيف لعدم وجود مساحة", "تنمو أفضل دائمًا|لا تحتاج ماء|تصبح أشجارًا كبيرة", "النباتات المتلاصقة جدًا {}."], ["Plants planted too close together:", "grow poorly with no space", "always grow better|need no water|become huge trees", "Plants too close together {}."]],
    [["يضيف المزارع للتربة لتزيد خصوبتها:", "السماد", "الرمل الساخن|البنزين|الملح الكثير", "يضيف المزارع {} للتربة."], ["A farmer adds this to make soil richer:", "fertilizer", "hot sand|fuel|lots of salt", "A farmer adds {} to the soil."]],
    [["لقياس طول النبات أثناء نموه نستخدم:", "المسطرة", "الترمومتر|الميزان|البوصلة", "نقيس طول النبات ب{}."], ["To measure a plant's height as it grows we use a:", "ruler", "thermometer|balance|compass", "We measure a plant's height with a {}."]],
    [["تحتاج نباتات الزينة داخل البيت إلى أن نضعها:", "قرب نافذة مضيئة", "في خزانة مظلمة|في الثلاجة|في الفرن", "نضع نباتات الزينة {}."], ["House plants should be placed:", "near a bright window", "in a dark cupboard|in the fridge|in the oven", "House plants should be placed {}."]],
    [["الحيوانات والإنسان يعتمدون على النبات في:", "الغذاء والأكسجين", "الضوء فقط|الحرارة فقط|لا شيء", "نعتمد على النبات في {}."], ["Animals and people depend on plants for:", "food and oxygen", "only light|only heat|nothing", "We depend on plants for {}."]],
    [["الماء الكثير جدًا قد يؤدي إلى:", "تعفن الجذور", "نمو أسرع دائمًا|ظهور الذهب|تحول النبات لحجر", "الماء الكثير جدًا يؤدي إلى {}."], ["Too much water can cause:", "root rot", "always faster growth|gold to appear|the plant to turn to stone", "Too much water can cause {}."]]
  ], [
    [["البناء الضوئي", "صنع النبات لغذائه باستخدام الضوء"], ["photosynthesis", "a plant making food using light"]],
    [["الكلوروفيل", "مادة خضراء في الأوراق تمتص الضوء"], ["chlorophyll", "the green substance in leaves that absorbs light"]],
    [["الذبول", "ارتخاء النبات لنقص الماء"], ["wilting", "a plant drooping from lack of water"]],
    [["الأملاح المعدنية", "مواد في التربة يحتاجها النبات"], ["minerals", "substances in soil that plants need"]],
    [["السماد", "مادة تزيد خصوبة التربة"], ["fertilizer", "something that makes soil richer"]]
  ]);

  // ===== 4-2 المجهر =====
  lesson(2, {
    ar: { title: "المجهر", intro: "هناك عالم كامل لا نراه بأعيننا! المجهر يكبّر الأشياء الدقيقة مئات المرات. 🔬",
      sections: [{ icon: "🔬", h: "أجزاء المجهر الضوئي", html: "<ul><li><b>العدسة العينية</b>: ننظر من خلالها.</li><li><b>العدسات الشيئية</b>: قريبة من العينة وتكبّرها.</li><li><b>المنضدة</b>: نضع عليها الشريحة.</li><li><b>المرآة أو المصباح</b>: يوجّه الضوء إلى العينة.</li><li><b>الضابط الكبير والصغير</b>: لتوضيح الصورة.</li></ul>" },
        { icon: "🧫", h: "الخلية", html: "<p>بالمجهر اكتشف العلماء أن كل الكائنات الحية تتكون من وحدات صغيرة جدًا اسمها <b>الخلايا</b>. نضع العينة على <b>شريحة زجاجية</b> ونغطيها بـ<b>غطاء الشريحة</b>.</p><p>قوة التكبير = تكبير العدسة العينية × تكبير العدسة الشيئية (مثال: 10 × 40 = 400 مرة).</p>" }] },
    en: { title: "The microscope", intro: "There is a whole world our eyes cannot see! A microscope makes tiny things look hundreds of times bigger. 🔬",
      sections: [{ icon: "🔬", h: "Parts of a light microscope", html: "<ul><li><b>Eyepiece lens</b>: we look through it.</li><li><b>Objective lenses</b>: close to the sample; they magnify it.</li><li><b>Stage</b>: where we put the slide.</li><li><b>Mirror or lamp</b>: sends light to the sample.</li><li><b>Coarse and fine focus knobs</b>: make the image clear.</li></ul>" },
        { icon: "🧫", h: "The cell", html: "<p>With microscopes scientists found that all living things are made of very tiny units called <b>cells</b>. We put the sample on a <b>glass slide</b> and cover it with a <b>cover slip</b>.</p><p>Magnification = eyepiece × objective (example: 10 × 40 = 400 times).</p>" }] }
  }, [
    [["الجهاز الذي يكبّر الأشياء الدقيقة جدًا:", "المجهر", "الترمومتر|الميزان|المغناطيس", "يكبّر {} الأشياء الدقيقة جدًا."], ["The instrument that magnifies very tiny things:", "the microscope", "the thermometer|the balance|the magnet", "{} magnifies very tiny things."]],
    [["العدسة التي ننظر من خلالها في المجهر:", "العدسة العينية", "العدسة الشيئية|المرآة|المنضدة", "ننظر في المجهر من خلال {}."], ["The lens we look through:", "the eyepiece", "the objective|the mirror|the stage", "We look through {}."]],
    [["العدسة القريبة من العينة:", "العدسة الشيئية", "العدسة العينية|الضابط|القاعدة", "العدسة القريبة من العينة هي {}."], ["The lens close to the sample:", "the objective lens", "the eyepiece|the focus knob|the base", "The lens close to the sample is {}."]],
    [["نضع الشريحة على:", "المنضدة", "العدسة العينية|الذراع|الضابط", "نضع الشريحة على {}."], ["We place the slide on the:", "stage", "eyepiece|arm|focus knob", "We place the slide on the {}."]],
    [["توجّه الضوء إلى العينة:", "المرآة أو المصباح", "القاعدة|الذراع|العدسة العينية", "توجّه {} الضوء إلى العينة."], ["Light is sent to the sample by the:", "mirror or lamp", "base|arm|eyepiece", "Light is sent by the {}."]],
    [["لتوضيح الصورة في المجهر نستخدم:", "الضابط", "المنضدة|القاعدة|الشريحة", "نوضح الصورة باستخدام {}."], ["To make the image clear we turn the:", "focus knob", "stage|base|slide", "We make the image clear with the {}."]],
    [["نحمل المجهر من:", "الذراع والقاعدة", "العدسة العينية|المرآة فقط|المنضدة", "نحمل المجهر من {}."], ["We carry a microscope by its:", "arm and base", "eyepiece|mirror only|stage", "We carry a microscope by its {}."]],
    [["تتكون كل الكائنات الحية من:", "خلايا", "حجارة صغيرة|بلاستيك|معادن فقط", "تتكون الكائنات الحية من {}."], ["All living things are made of:", "cells", "tiny stones|plastic|only metals", "All living things are made of {}."]],
    [["وحدة بناء الكائن الحي:", "الخلية", "العظمة|الورقة|الدم", "وحدة بناء الكائن الحي هي {}."], ["The building unit of living things:", "the cell", "the bone|the leaf|the blood", "The building unit of living things is {}."]],
    [["نضع العينة على:", "شريحة زجاجية", "ورقة كرتون|قطعة خشب|طبق معدني", "نضع العينة على {}."], ["We put the sample on a:", "glass slide", "piece of cardboard|wooden block|metal plate", "We put the sample on a {}."]],
    [["نغطي العينة بـ:", "غطاء الشريحة", "قطعة قماش|ورق ألومنيوم|يدنا", "نغطي العينة ب{}."], ["We cover the sample with a:", "cover slip", "piece of cloth|foil|our hand", "We cover the sample with a {}."]],
    [["العينة يجب أن تكون:", "رقيقة جدًا", "سميكة جدًا|كبيرة الحجم|ملونة دائمًا", "العينة يجب أن تكون {}."], ["The sample must be:", "very thin", "very thick|very big|always colored", "The sample must be {}."]],
    [["عدسة عينية 10× وعدسة شيئية 40× تعطي تكبيرًا:", "400 مرة", "50 مرة|30 مرة|4 مرات", "تكبير 10× مع 40× يساوي {}."], ["A 10× eyepiece with a 40× objective magnifies:", "400 times", "50 times|30 times|4 times", "10× with 40× magnifies {}."]],
    [["عدسة عينية 10× وعدسة شيئية 10× تعطي تكبيرًا:", "100 مرة", "20 مرة|10 مرات|1000 مرة", "تكبير 10× مع 10× يساوي {}."], ["A 10× eyepiece with a 10× objective magnifies:", "100 times", "20 times|10 times|1000 times", "10× with 10× magnifies {}."]],
    [["العدسة المكبرة اليدوية تكبّر:", "أقل من المجهر", "أكثر من المجهر|مثل التلسكوب|لا تكبّر", "العدسة المكبرة تكبّر {}."], ["A hand lens magnifies:", "less than a microscope", "more than a microscope|like a telescope|not at all", "A hand lens magnifies {}."]],
    [["الكائنات التي لا نراها إلا بالمجهر تسمى:", "الكائنات الدقيقة", "الكائنات العملاقة|الزواحف|الطيور", "الكائنات التي نراها بالمجهر فقط تسمى {}."], ["Living things seen only with a microscope are:", "microorganisms", "giants|reptiles|birds", "Living things seen only with a microscope are {}."]],
    [["من الكائنات الدقيقة:", "البكتيريا", "القطة|الشجرة|السمكة الكبيرة", "من الكائنات الدقيقة {}."], ["An example of a microorganism:", "bacteria", "a cat|a tree|a big fish", "An example of a microorganism is {}."]],
    [["الجهاز الذي نرى به الكواكب البعيدة (وليس المجهر):", "التلسكوب", "المجهر|الترمومتر|الميزان", "نرى الكواكب البعيدة ب{}."], ["The instrument for seeing faraway planets (not a microscope):", "the telescope", "the microscope|the thermometer|the balance", "We see faraway planets with {}."]],
    [["عند استخدام المجهر نبدأ دائمًا بالعدسة:", "الأقل تكبيرًا", "الأكثر تكبيرًا|المكسورة|بدون عدسة", "نبدأ دائمًا بالعدسة {}."], ["When using a microscope we start with the:", "lowest magnification", "highest magnification|broken lens|no lens", "We always start with the {}."]],
    [["يجب أن نتعامل مع المجهر:", "بحرص لأنه جهاز دقيق", "بعنف|برميه|بغسله بالماء", "نتعامل مع المجهر {}."], ["We should handle a microscope:", "carefully, as it is delicate", "roughly|by throwing it|by washing it in water", "We handle a microscope {}."]],
    [["تبدو خلايا قشرة البصل تحت المجهر مثل:", "مستطيلات متراصة", "دوائر ملونة متحركة|نجوم|خطوط متعرجة فقط", "تبدو خلايا البصل مثل {}."], ["Onion skin cells look like:", "rows of rectangles", "moving colored circles|stars|only zigzag lines", "Onion cells look like {}."]],
    [["المجهر ساعد الأطباء على:", "اكتشاف أسباب الأمراض", "صنع السيارات|قياس الحرارة|وزن الأشياء", "ساعد المجهر الأطباء على {}."], ["The microscope helped doctors:", "discover the causes of diseases", "build cars|measure heat|weigh things", "The microscope helped doctors {}."]]
  ], [
    [["المجهر", "جهاز يكبّر الأشياء الدقيقة"], ["microscope", "an instrument that magnifies tiny things"]],
    [["الخلية", "وحدة بناء الكائن الحي"], ["cell", "the building unit of living things"]],
    [["العدسة العينية", "العدسة التي ننظر من خلالها"], ["eyepiece", "the lens we look through"]],
    [["الشريحة", "قطعة زجاج نضع عليها العينة"], ["slide", "a piece of glass that holds the sample"]],
    [["الكائنات الدقيقة", "كائنات لا تُرى إلا بالمجهر"], ["microorganisms", "living things seen only with a microscope"]]
  ]);
})();
