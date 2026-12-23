/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-1-1":"صفحة ٦","p4-sci-1-2":"صفحة ٨","p4-sci-1-3":"صفحة ١٢","p4-sci-1-4":"صفحة ١٦"};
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
/* p4 science + science_en - chapter 1 (built by tools/sciasm.ps1) */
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
  const CH = 1;
  // ===== 1-1 الكائنات الحية من حولنا والملاحظة =====
  lesson(1, {
    ar: { title: "الكائنات الحية من حولنا والملاحظة", intro: "حولنا كائنات حية كثيرة: نباتات وحيوانات وإنسان. العالِم الصغير يلاحظها بحواسه وأدواته ويسجّل ما يراه. 🔎",
      sections: [{ icon: "🌱", h: "صفات الكائن الحي", html: "<ul><li>يتغذى ويحتاج إلى الماء والهواء.</li><li>ينمو ويكبر.</li><li>يتحرك أو يستجيب لما حوله.</li><li>يتكاثر (ينتج كائنات تشبهه).</li></ul><p>الحجر والكرسي والسيارة <b>أشياء غير حية</b>.</p>" },
        { icon: "🔎", h: "الملاحظة العلمية", html: "<p>نلاحظ باستخدام <b>الحواس</b> (النظر واللمس والسمع والشم) وبأدوات مثل <b>العدسة المكبرة</b> و<b>المسطرة</b>، ثم نسجّل الملاحظات في <b>بطاقة ملاحظة</b> بالرسم والكتابة. لا نتذوق ولا نلمس الكائنات المجهولة حفاظًا على سلامتنا.</p>" }] },
    en: { title: "Living organisms and observation", intro: "There are many living organisms around us: plants, animals and people. A little scientist observes them with senses and tools and records what they see. 🔎",
      sections: [{ icon: "🌱", h: "Features of living things", html: "<ul><li>They need food, water and air.</li><li>They grow.</li><li>They move or respond to their surroundings.</li><li>They reproduce (make young like themselves).</li></ul><p>A stone, a chair and a car are <b>non-living things</b>.</p>" },
        { icon: "🔎", h: "Scientific observation", html: "<p>We observe with our <b>senses</b> (sight, touch, hearing, smell) and tools like a <b>hand lens</b> and a <b>ruler</b>, then record observations on an <b>observation card</b> with drawings and words. We never taste or touch unknown organisms, for safety.</p>" }] }
  }, [
    [["أي هذه كائن حي؟", "الشجرة", "الحجر|الكرسي|السيارة", "{} كائن حي."], ["Which is a living thing?", "a tree", "a stone|a chair|a car", "{} is a living thing."]],
    [["أي هذه شيء غير حي؟", "الحجر", "القطة|الوردة|العصفور", "{} شيء غير حي."], ["Which is a non-living thing?", "a stone", "a cat|a rose|a bird", "{} is a non-living thing."]],
    [["يحتاج الكائن الحي إلى:", "الغذاء والماء والهواء", "الحديد والبلاستيك|الكهرباء فقط|الصوت فقط", "يحتاج الكائن الحي إلى {}."], ["Living things need:", "food, water and air", "iron and plastic|electricity only|sound only", "Living things need {}."]],
    [["إنتاج الكائن الحي لكائنات تشبهه يسمى:", "التكاثر", "الحركة|الملاحظة|التنفس", "إنتاج كائنات تشبه الكائن الحي يسمى {}."], ["Making young like itself is called:", "reproduction", "movement|observation|breathing", "Making young like itself is called {}."]],
    [["الكائن الحي يكبر في الحجم، وهذا يسمى:", "النمو", "التكاثر|الذوبان|التبخر", "زيادة حجم الكائن الحي تسمى {}."], ["When a living thing gets bigger it is:", "growing", "reproducing|melting|evaporating", "Getting bigger is called {}."]],
    [["نلاحظ الكائنات الحية باستخدام:", "الحواس والأدوات", "التخمين فقط|التذوق دائمًا|الأحلام", "نلاحظ الكائنات الحية باستخدام {}."], ["We observe organisms using:", "our senses and tools", "guessing only|tasting always|dreams", "We observe organisms using {}."]],
    [["الأداة التي تكبّر الأشياء الصغيرة:", "العدسة المكبرة", "المسطرة|الميزان|الترمومتر", "الأداة التي تكبّر الأشياء الصغيرة هي {}."], ["The tool that makes small things look bigger:", "a hand lens", "a ruler|a balance|a thermometer", "The tool that makes small things look bigger is {}."]],
    [["نقيس طول ورقة نبات باستخدام:", "المسطرة", "العدسة|الترمومتر|المخبار", "نقيس طول ورقة النبات باستخدام {}."], ["We measure the length of a leaf with:", "a ruler", "a hand lens|a thermometer|a cylinder", "We measure the length of a leaf with {}."]],
    [["نسجّل ما نلاحظه في:", "بطاقة الملاحظة", "سلة المهملات|الهواء|الماء", "نسجّل ما نلاحظه في {}."], ["We record what we observe on:", "an observation card", "the trash bin|the air|the water", "We record what we observe on {}."]],
    [["لا يجب أن نفعل هذا مع كائن مجهول:", "نتذوقه أو نلمسه", "نرسمه|ننظر إليه|نكتب عنه", "لا يجب أن {} الكائن المجهول."], ["We must never do this with an unknown organism:", "taste or touch it", "draw it|look at it|write about it", "We must never {} an unknown organism."]],
    [["الحاسة التي نرى بها ألوان الكائنات:", "البصر", "الشم|السمع|التذوق", "نرى ألوان الكائنات بحاسة {}."], ["The sense we use to see colors:", "sight", "smell|hearing|taste", "We see colors with our sense of {}."]],
    [["نسمع تغريد العصفور بحاسة:", "السمع", "البصر|اللمس|الشم", "نسمع تغريد العصفور بحاسة {}."], ["We hear a bird sing with our sense of:", "hearing", "sight|touch|smell", "We hear a bird with our sense of {}."]],
    [["نعرف رائحة الوردة بحاسة:", "الشم", "السمع|البصر|التذوق", "نعرف رائحة الوردة بحاسة {}."], ["We know a rose's scent with our sense of:", "smell", "hearing|sight|taste", "We know a rose's scent with our sense of {}."]],
    [["نعرف ملمس جذع الشجرة الخشن بحاسة:", "اللمس", "السمع|الشم|البصر", "نعرف ملمس الجذع بحاسة {}."], ["We feel the rough bark of a tree with our sense of:", "touch", "hearing|smell|sight", "We feel rough bark with our sense of {}."]],
    [["النباتات تصنع غذاءها بنفسها، أما الحيوانات فـ:", "تتغذى على غيرها", "لا تتغذى أبدًا|تأكل الحجارة|تصنع غذاءها", "النباتات تصنع غذاءها، والحيوانات {}."], ["Plants make their own food, but animals:", "eat other living things", "never eat|eat stones|make their own food", "Plants make their own food, but animals {}."]],
    [["من الكائنات الحية الدقيقة التي لا نراها بالعين المجردة:", "البكتيريا", "الفيل|الشجرة|الحصان", "من الكائنات الدقيقة {}."], ["A tiny living thing we can't see with our eyes alone:", "bacteria", "an elephant|a tree|a horse", "A tiny living thing is {}."]],
    [["الإنسان:", "كائن حي", "شيء غير حي|نبات|حجر", "الإنسان {}."], ["A human is:", "a living thing", "a non-living thing|a plant|a rock", "A human is {}."]],
    [["البذرة الجافة:", "كائن حي في حالة سكون", "شيء غير حي|حجر صغير|بلاستيك", "البذرة الجافة {}."], ["A dry seed is:", "alive but resting", "non-living|a small stone|plastic", "A dry seed is {}."]],
    [["رتّب خطوات البحث: أولها:", "الملاحظة", "كتابة النتيجة|نشر البحث|النوم", "أول خطوة في البحث العلمي {}."], ["The first step of investigating is:", "observing", "writing the result|publishing|sleeping", "The first step of investigating is {}."]],
    [["البيئة التي تعيش فيها الكائنات الحية تسمى:", "الموطن", "المصنع|السوق|الملعب", "المكان الذي يعيش فيه الكائن يسمى {}."], ["The place where an organism lives is its:", "habitat", "factory|market|playground", "The place where an organism lives is its {}."]],
    [["نحمي الكائنات الحية من حولنا بأن:", "نحافظ على البيئة نظيفة", "نقطع الأشجار|نصطاد الطيور|نلوث الماء", "نحمي الكائنات الحية بأن {}."], ["We protect organisms by:", "keeping the environment clean", "cutting trees|hunting birds|polluting water", "We protect organisms by {}."]],
    [["الحيوانات تتحرك من مكان لآخر، والنبات:", "يستجيب للضوء وينمو نحوه", "يمشي على جذوره|يطير|يجري", "النبات {}."], ["Animals move from place to place, while plants:", "respond to light and grow toward it", "walk on roots|fly|run", "Plants {}."]]
  ], [
    [["الكائن الحي", "ينمو ويتغذى ويتكاثر"], ["living thing", "grows, feeds and reproduces"]],
    [["الشيء غير الحي", "لا ينمو ولا يتغذى ولا يتكاثر"], ["non-living thing", "does not grow, feed or reproduce"]],
    [["الملاحظة", "جمع معلومات بالحواس والأدوات"], ["observation", "collecting information with senses and tools"]],
    [["العدسة المكبرة", "أداة تكبّر الأشياء الصغيرة"], ["hand lens", "a tool that makes small things look bigger"]],
    [["الموطن", "المكان الذي يعيش فيه الكائن الحي"], ["habitat", "the place where an organism lives"]]
  ]);

  // ===== 1-2 ألوان الكائنات الحية وأشكالها =====
  lesson(2, {
    ar: { title: "ألوان الكائنات الحية وأشكالها", intro: "لماذا الدب القطبي أبيض؟ ولماذا الحرباء تغيّر لونها؟ ألوان الكائنات وأشكالها تساعدها على الحياة! 🦎",
      sections: [{ icon: "🎨", h: "التمويه (التخفي)", html: "<p>بعض الكائنات لها ألوان تشبه بيئتها فتختفي عن أعدائها أو فريستها: الدب القطبي أبيض مثل الثلج، والجندب أخضر مثل العشب، والحرباء تغيّر لونها.</p>" },
        { icon: "🐝", h: "ألوان للتحذير والجذب", html: "<p>ألوان زاهية تحذّر الأعداء مثل الدبور الأصفر والأسود، وأزهار ملونة تجذب النحل والفراشات لنقل حبوب اللقاح.</p>" },
        { icon: "📐", h: "تصنيف الكائنات", html: "<p>نصنّف الكائنات حسب اللون والشكل والحجم وعدد الأرجل ونوع الغطاء (ريش، فرو، قشور).</p>" }] },
    en: { title: "Colors and shapes of living organisms", intro: "Why is the polar bear white? Why does a chameleon change color? Colors and shapes help organisms survive! 🦎",
      sections: [{ icon: "🎨", h: "Camouflage", html: "<p>Some organisms have colors like their surroundings so they hide from enemies or prey: the polar bear is white like snow, the grasshopper is green like grass, and the chameleon changes color.</p>" },
        { icon: "🐝", h: "Warning and attracting colors", html: "<p>Bright colors warn enemies, like a yellow-and-black wasp. Colorful flowers attract bees and butterflies to carry pollen.</p>" },
        { icon: "📐", h: "Classifying organisms", html: "<p>We classify organisms by color, shape, size, number of legs and body covering (feathers, fur, scales).</p>" }] }
  }, [
    [["لون الدب القطبي أبيض ليساعده على:", "التخفي في الثلج", "الطيران|السباحة أسرع|الأكل", "لون الدب القطبي الأبيض يساعده على {}."], ["The polar bear is white to help it:", "hide in the snow", "fly|swim faster|eat", "The polar bear's white color helps it {}."]],
    [["الكائن الذي يغيّر لونه حسب المكان:", "الحرباء", "القطة|البقرة|الحمامة", "{} تغيّر لونها حسب المكان."], ["The animal that changes its color:", "the chameleon", "the cat|the cow|the pigeon", "{} changes its color."]],
    [["التخفي بلون يشبه البيئة يسمى:", "التمويه", "التكاثر|الهجرة|التنفس", "التخفي بلون يشبه البيئة يسمى {}."], ["Hiding with colors like the surroundings is called:", "camouflage", "reproduction|migration|breathing", "Hiding with colors like the surroundings is called {}."]],
    [["لون الجندب الأخضر يساعده على الاختفاء بين:", "العشب", "الرمال|الثلج|الصخور السوداء", "يختفي الجندب الأخضر بين {}."], ["The green grasshopper hides among:", "grass", "sand|snow|black rocks", "The green grasshopper hides among {}."]],
    [["الألوان الزاهية في الدبور تستخدم لـ:", "تحذير الأعداء", "التخفي|جذب الفريسة للأكل|التدفئة", "ألوان الدبور الزاهية تستخدم ل{}."], ["A wasp's bright colors are used to:", "warn enemies", "hide|attract food|keep warm", "A wasp's bright colors are used to {}."]],
    [["الأزهار الملونة تجذب:", "النحل والفراشات", "الأسماك|الثعابين|الفئران", "الأزهار الملونة تجذب {}."], ["Colorful flowers attract:", "bees and butterflies", "fish|snakes|mice", "Colorful flowers attract {}."]],
    [["الحشرة التي تشبه العود الجاف:", "الحشرة العصوية", "النحلة|الذبابة|البعوضة", "{} تشبه العود الجاف."], ["The insect that looks like a dry twig:", "the stick insect", "the bee|the fly|the mosquito", "{} looks like a dry twig."]],
    [["لون الجمل يشبه لون:", "رمال الصحراء", "الثلج|العشب الأخضر|البحر", "لون الجمل يشبه لون {}."], ["The camel's color is like:", "desert sand", "snow|green grass|the sea", "The camel's color is like {}."]],
    [["الطيور يغطي جسمها:", "الريش", "القشور|الفرو|الأشواك", "يغطي جسم الطيور {}."], ["Birds' bodies are covered with:", "feathers", "scales|fur|spines", "Birds' bodies are covered with {}."]],
    [["الأسماك يغطي جسمها:", "القشور", "الريش|الفرو|الصوف", "يغطي جسم الأسماك {}."], ["Fish bodies are covered with:", "scales", "feathers|fur|wool", "Fish bodies are covered with {}."]],
    [["القطط والأرانب يغطي جسمها:", "الفرو (الشعر)", "القشور|الريش|الأشواك فقط", "يغطي جسم القطط والأرانب {}."], ["Cats and rabbits are covered with:", "fur", "scales|feathers|only spines", "Cats and rabbits are covered with {}."]],
    [["شكل جسم السمكة الانسيابي يساعدها على:", "السباحة بسهولة", "الطيران|الحفر|التسلق", "شكل السمكة الانسيابي يساعدها على {}."], ["A fish's streamlined shape helps it:", "swim easily", "fly|dig|climb", "A fish's streamlined shape helps it {}."]],
    [["الأجنحة في الطيور تساعدها على:", "الطيران", "السباحة تحت الماء فقط|الحفر|الأكل", "الأجنحة تساعد الطيور على {}."], ["Wings help birds to:", "fly", "only swim underwater|dig|eat", "Wings help birds to {}."]],
    [["نصنّف الكائنات الحية حسب:", "اللون والشكل والحجم", "اسم صاحبها|سعرها|يوم ميلادها", "نصنّف الكائنات حسب {}."], ["We classify organisms by:", "color, shape and size", "their owner's name|their price|their birthday", "We classify organisms by {}."]],
    [["عدد أرجل الحشرة:", "ست أرجل", "أربع أرجل|ثماني أرجل|رجلان", "للحشرة {}."], ["An insect has:", "six legs", "four legs|eight legs|two legs", "An insect has {}."]],
    [["العنكبوت له:", "ثماني أرجل", "ست أرجل|أربع أرجل|رجلان", "للعنكبوت {}."], ["A spider has:", "eight legs", "six legs|four legs|two legs", "A spider has {}."]],
    [["أوراق الصبار تحوّلت إلى:", "أشواك", "أزهار|ريش|قشور", "أوراق الصبار تحوّلت إلى {}."], ["Cactus leaves are changed into:", "spines", "flowers|feathers|scales", "Cactus leaves are changed into {}."]],
    [["البومة لها عينان كبيرتان تساعدانها على:", "الرؤية في الظلام", "السباحة|الحفر|الجري", "عينا البومة الكبيرتان تساعدانها على {}."], ["An owl's big eyes help it:", "see in the dark", "swim|dig|run", "An owl's big eyes help it {}."]],
    [["الحمار الوحشي جسمه:", "مخطط بالأبيض والأسود", "أخضر|منقّط بالأحمر|أزرق", "الحمار الوحشي جسمه {}."], ["A zebra's body is:", "striped black and white", "green|red-spotted|blue", "A zebra's body is {}."]],
    [["تختلف الكائنات الحية في ألوانها وأشكالها لكي:", "تتكيف مع بيئتها", "تتشابه كلها|تتعب|تمرض", "تختلف الكائنات في ألوانها لكي {}."], ["Organisms have different colors and shapes to:", "adapt to their environment", "all look the same|get tired|get sick", "Organisms differ in color and shape to {}."]],
    [["الفراشة تشبه أجنحتها أحيانًا:", "عيونًا كبيرة تخيف الأعداء", "حجرًا ثقيلًا|سمكة|ثلجًا", "قد تشبه أجنحة الفراشة {}."], ["Some butterfly wings look like:", "big eyes that scare enemies", "a heavy stone|a fish|snow", "Some butterfly wings look like {}."]],
    [["الأخطبوط يهرب من أعدائه بإطلاق:", "حبر أسود", "نار|ريش|عسل", "يهرب الأخطبوط بإطلاق {}."], ["An octopus escapes by squirting:", "black ink", "fire|feathers|honey", "An octopus escapes by squirting {}."]]
  ], [
    [["التمويه", "تخفي الكائن بلون أو شكل يشبه بيئته"], ["camouflage", "hiding with a color or shape like the surroundings"]],
    [["ألوان التحذير", "ألوان زاهية تبعد الأعداء"], ["warning colors", "bright colors that keep enemies away"]],
    [["التصنيف", "تقسيم الكائنات إلى مجموعات متشابهة"], ["classifying", "sorting organisms into similar groups"]],
    [["الريش", "غطاء جسم الطيور"], ["feathers", "the body covering of birds"]],
    [["القشور", "غطاء جسم الأسماك والزواحف"], ["scales", "the body covering of fish and reptiles"]]
  ]);

  // ===== 1-3 أماكن مختلفة وكائنات مختلفة =====
  lesson(3, {
    ar: { title: "أماكن مختلفة وكائنات مختلفة", intro: "الصحراء والبحر والغابة والقطب… لكل بيئة كائنات تناسبها. هيا نتعرّف على المواطن المختلفة! 🌍",
      sections: [{ icon: "🌍", h: "المواطن", html: "<ul><li><b>البحر</b>: أسماك، دلافين، شعاب مرجانية، نجم البحر.</li><li><b>الغابة</b>: أشجار كثيفة، قرود، طيور ملونة.</li><li><b>الصحراء</b>: جمال، صبار، ثعلب الفنك، ضب.</li><li><b>القطب</b>: دب قطبي، بطريق، فقمة.</li><li><b>الأرض الزراعية</b>: قمح، بقر، دجاج.</li></ul>" },
        { icon: "🔑", h: "التكيف", html: "<p>التكيف صفة في جسم الكائن أو سلوكه تساعده على العيش في موطنه، مثل الخياشيم في السمك للتنفس في الماء، والدهن السميك تحت جلد الدب القطبي للتدفئة.</p>" }] },
    en: { title: "Different places, different organisms", intro: "Deserts, seas, forests and polar lands… each habitat has organisms that suit it. Let's explore habitats! 🌍",
      sections: [{ icon: "🌍", h: "Habitats", html: "<ul><li><b>Sea</b>: fish, dolphins, coral reefs, starfish.</li><li><b>Forest</b>: thick trees, monkeys, colorful birds.</li><li><b>Desert</b>: camels, cacti, fennec foxes, lizards.</li><li><b>Polar</b>: polar bears, penguins, seals.</li><li><b>Farmland</b>: wheat, cows, chickens.</li></ul>" },
        { icon: "🔑", h: "Adaptation", html: "<p>An adaptation is a body part or behavior that helps an organism live in its habitat, like gills for breathing in water, and thick fat under a polar bear's skin to keep warm.</p>" }] }
  }, [
    [["موطن الدلفين:", "البحر", "الصحراء|الغابة|القطب الجاف", "موطن الدلفين {}."], ["The dolphin's habitat is:", "the sea", "the desert|the forest|dry polar land", "The dolphin's habitat is {}."]],
    [["موطن الجمل:", "الصحراء", "البحر|القطب|النهر", "موطن الجمل {}."], ["The camel's habitat is:", "the desert", "the sea|the polar region|the river", "The camel's habitat is {}."]],
    [["موطن الدب القطبي:", "القطب المتجمد", "الصحراء|الغابة الاستوائية|البحر الدافئ", "موطن الدب القطبي {}."], ["The polar bear's habitat is:", "the frozen polar region", "the desert|the rainforest|the warm sea", "The polar bear's habitat is {}."]],
    [["يعيش القرد في:", "الغابة", "البحر|القطب|الصحراء الجافة", "يعيش القرد في {}."], ["A monkey lives in:", "the forest", "the sea|the polar region|the dry desert", "A monkey lives in {}."]],
    [["تتنفس الأسماك في الماء باستخدام:", "الخياشيم", "الرئتين|الجلد فقط|الأنف", "تتنفس الأسماك في الماء باستخدام {}."], ["Fish breathe in water using:", "gills", "lungs|only skin|a nose", "Fish breathe in water using {}."]],
    [["الصفة التي تساعد الكائن على العيش في موطنه تسمى:", "التكيف", "التلوث|التصنيف|التبخر", "الصفة التي تساعد الكائن على العيش في موطنه تسمى {}."], ["A feature that helps an organism live in its habitat is:", "an adaptation", "pollution|classification|evaporation", "A feature that helps an organism live in its habitat is {}."]],
    [["الطبقة الدهنية السميكة تحت جلد الدب القطبي تحميه من:", "البرد", "الحر|المطر|الضوء", "الدهن السميك يحمي الدب القطبي من {}."], ["Thick fat under a polar bear's skin protects it from:", "cold", "heat|rain|light", "Thick fat protects a polar bear from {}."]],
    [["البطريق يعيش في:", "القطب الجنوبي", "الصحراء الكبرى|الغابة|النيل", "يعيش البطريق في {}."], ["Penguins live in:", "Antarctica", "the Sahara|the forest|the Nile", "Penguins live in {}."]],
    [["البطريق لا يطير لكنه:", "يسبح بمهارة", "يحفر الأنفاق|يتسلق الأشجار|يجري بسرعة كبيرة", "البطريق لا يطير لكنه {}."], ["A penguin can't fly but it:", "swims very well", "digs tunnels|climbs trees|runs very fast", "A penguin can't fly but it {}."]],
    [["الشعاب المرجانية توجد في:", "البحر الأحمر", "الصحراء الغربية|نهر النيل فقط|جبال سيناء", "توجد الشعاب المرجانية في {}."], ["Coral reefs are found in:", "the Red Sea", "the Western Desert|only the Nile|the Sinai mountains", "Coral reefs are found in {}."]],
    [["لا يستطيع السمك العيش في:", "الصحراء", "البحر|النهر|البحيرة", "لا يستطيع السمك العيش في {}."], ["A fish cannot live in:", "the desert", "the sea|a river|a lake", "A fish cannot live in {}."]],
    [["البقرة والدجاج من حيوانات:", "المزرعة", "القطب|أعماق البحر|الغابة الكثيفة", "البقرة والدجاج من حيوانات {}."], ["Cows and chickens are:", "farm animals", "polar animals|deep sea animals|jungle animals", "Cows and chickens are {}."]],
    [["الضفدع يعيش في:", "الماء واليابس معًا", "الهواء فقط|الصخور الجافة فقط|الثلج فقط", "يعيش الضفدع في {}."], ["A frog lives:", "in water and on land", "only in the air|only on dry rock|only on ice", "A frog lives {}."]],
    [["أقدام البطة بينها غشاء يساعدها على:", "السباحة", "الطيران العالي|الحفر|التسلق", "غشاء أقدام البطة يساعدها على {}."], ["Webbed feet help a duck to:", "swim", "fly high|dig|climb", "Webbed feet help a duck to {}."]],
    [["ذيل القرد الطويل يساعده على:", "التعلق بالأغصان", "السباحة|الحفر|الطيران", "ذيل القرد يساعده على {}."], ["A monkey's long tail helps it:", "hold on to branches", "swim|dig|fly", "A monkey's tail helps it {}."]],
    [["إذا نُقل كائن إلى موطن لا يناسبه فإنه:", "قد يموت", "يكبر بسرعة|يصبح أقوى|يغيّر نوعه", "إذا نُقل كائن إلى موطن لا يناسبه {}."], ["If an organism is moved to a habitat that doesn't suit it, it:", "may die", "grows fast|becomes stronger|changes species", "An organism in an unsuitable habitat {}."]],
    [["نخيل البلح ينمو جيدًا في:", "الواحات والمناطق الحارة", "القطب|أعماق البحر|الثلج", "ينمو النخيل جيدًا في {}."], ["Date palms grow well in:", "oases and hot places", "polar lands|the deep sea|snow", "Date palms grow well in {}."]],
    [["الفقمة تعيش في:", "المناطق القطبية الباردة", "الصحراء الحارة|الغابة|الحقول", "تعيش الفقمة في {}."], ["Seals live in:", "cold polar areas", "hot deserts|forests|fields", "Seals live in {}."]],
    [["كل كائن يحصل من موطنه على:", "الغذاء والماء والمأوى", "الألعاب|الملابس|النقود", "يحصل الكائن من موطنه على {}."], ["Every organism gets from its habitat:", "food, water and shelter", "toys|clothes|money", "Every organism gets {} from its habitat."]],
    [["الأشجار في الغابة توفر للطيور:", "أماكن لبناء الأعشاش", "الثلج|الملح|الرمال", "توفر الأشجار للطيور {}."], ["Forest trees give birds:", "places to build nests", "snow|salt|sand", "Forest trees give birds {}."]],
    [["الحوت يتنفس الهواء من خلال:", "فتحة أعلى رأسه", "الخياشيم|زعانفه|ذيله", "يتنفس الحوت من خلال {}."], ["A whale breathes air through:", "a blowhole on top of its head", "gills|its fins|its tail", "A whale breathes through {}."]],
    [["نجم البحر من كائنات:", "البحر", "الصحراء|الغابة|القطب الجاف", "نجم البحر من كائنات {}."], ["A starfish lives in:", "the sea", "the desert|the forest|dry polar land", "A starfish lives in {}."]]
  ], [
    [["الموطن", "المكان الطبيعي الذي يعيش فيه الكائن"], ["habitat", "the natural home of an organism"]],
    [["التكيف", "صفة تساعد الكائن على العيش في موطنه"], ["adaptation", "a feature that helps an organism survive in its habitat"]],
    [["الخياشيم", "أعضاء تتنفس بها الأسماك في الماء"], ["gills", "organs fish use to breathe in water"]],
    [["المأوى", "مكان يحتمي فيه الكائن"], ["shelter", "a place where an organism stays safe"]],
    [["الشعاب المرجانية", "كائنات بحرية ملونة تعيش في البحر الأحمر"], ["coral reef", "colorful sea organisms living in the Red Sea"]]
  ]);

  // ===== 1-4 كائنات الصحراء وتكيفها =====
  lesson(4, {
    ar: { title: "كائنات الصحراء وتكيفها", intro: "الصحراء حارة نهارًا، باردة ليلًا، وقليلة الماء. ومع ذلك تعيش فيها كائنات رائعة بفضل التكيف! 🐪🌵",
      sections: [{ icon: "🐪", h: "الجمل سفينة الصحراء", html: "<ul><li>السنام يخزن الدهن ليستخدمه عند قلة الطعام.</li><li>أقدام عريضة مفلطحة لا تغوص في الرمال.</li><li>رموش طويلة وأنف يُغلق لحمايته من الرمال.</li><li>يتحمل العطش أيامًا طويلة.</li></ul>" },
        { icon: "🌵", h: "الصبار ونباتات الصحراء", html: "<p>الصبار يخزن الماء في سيقانه السميكة، وأوراقه أشواك تقلل فقد الماء وتحميه، وجذوره طويلة أو منتشرة لتجمع الماء.</p>" },
        { icon: "🦊", h: "حيوانات أخرى", html: "<p>ثعلب الفنك له أذنان كبيرتان تطردان الحرارة، واليربوع يختبئ في جحره نهارًا ويخرج ليلًا، والضب يحتمي بالجحور.</p>" }] },
    en: { title: "Desert organisms and adaptations", intro: "The desert is hot by day, cold at night, and has little water. Yet amazing organisms live there thanks to adaptations! 🐪🌵",
      sections: [{ icon: "🐪", h: "The camel, ship of the desert", html: "<ul><li>Its hump stores fat to use when food is scarce.</li><li>Wide flat feet don't sink in sand.</li><li>Long eyelashes and closable nostrils keep sand out.</li><li>It can go without water for many days.</li></ul>" },
        { icon: "🌵", h: "Cactus and desert plants", html: "<p>A cactus stores water in its thick stem, its leaves are spines that reduce water loss and protect it, and its roots are long or spread out to collect water.</p>" },
        { icon: "🦊", h: "Other animals", html: "<p>The fennec fox has big ears that lose heat, the jerboa hides in its burrow by day and comes out at night, and lizards shelter in burrows.</p>" }] }
  }, [
    [["سنام الجمل يخزن:", "الدهن", "الماء فقط|الرمال|الهواء", "سنام الجمل يخزن {}."], ["A camel's hump stores:", "fat", "only water|sand|air", "A camel's hump stores {}."]],
    [["أقدام الجمل العريضة تمنعه من:", "الغوص في الرمال", "السباحة|الطيران|النوم", "أقدام الجمل العريضة تمنعه من {}."], ["A camel's wide feet stop it from:", "sinking in the sand", "swimming|flying|sleeping", "A camel's wide feet stop it from {}."]],
    [["رموش الجمل الطويلة تحمي عينيه من:", "الرمال", "الماء|الثلج|الظلام", "رموش الجمل تحمي عينيه من {}."], ["A camel's long eyelashes protect its eyes from:", "sand", "water|snow|darkness", "A camel's eyelashes protect its eyes from {}."]],
    [["يُلقّب الجمل بـ:", "سفينة الصحراء", "ملك الغابة|سيد البحار|طائر الليل", "يُلقّب الجمل ب{}."], ["The camel is called:", "the ship of the desert", "the king of the jungle|the lord of the seas|the night bird", "The camel is called {}."]],
    [["يخزن الصبار الماء في:", "ساقه السميكة", "أزهاره|أشواكه|الهواء", "يخزن الصبار الماء في {}."], ["A cactus stores water in its:", "thick stem", "flowers|spines|air", "A cactus stores water in its {}."]],
    [["أوراق الصبار تحوّلت إلى أشواك لـ:", "تقليل فقد الماء وحمايته", "جذب الأمطار|الطيران|إنتاج العسل", "تحوّلت أوراق الصبار إلى أشواك ل{}."], ["Cactus leaves became spines to:", "reduce water loss and protect it", "attract rain|fly|make honey", "Cactus leaves became spines to {}."]],
    [["جذور نباتات الصحراء طويلة لكي:", "تصل إلى الماء العميق", "تطير|تمشي|تصدر صوتًا", "جذور نباتات الصحراء طويلة لكي {}."], ["Desert plant roots are long to:", "reach deep water", "fly|walk|make sounds", "Desert plant roots are long to {}."]],
    [["أذنا ثعلب الفنك الكبيرتان تساعدانه على:", "التخلص من الحرارة", "السباحة|الطيران|حمل الطعام", "أذنا ثعلب الفنك تساعدانه على {}."], ["The fennec fox's big ears help it:", "lose heat", "swim|fly|carry food", "The fennec fox's big ears help it {}."]],
    [["اليربوع يخرج من جحره:", "ليلًا", "ظهرًا|في الحر الشديد|أبدًا", "يخرج اليربوع من جحره {}."], ["The jerboa comes out of its burrow:", "at night", "at noon|in the hottest time|never", "The jerboa comes out {}."]],
    [["الحيوانات التي تنشط ليلًا تسمى:", "حيوانات ليلية", "حيوانات بحرية|حيوانات قطبية|حيوانات أليفة", "الحيوانات التي تنشط ليلًا تسمى {}."], ["Animals active at night are called:", "nocturnal animals", "sea animals|polar animals|pets", "Animals active at night are called {}."]],
    [["تختبئ بعض حيوانات الصحراء في الجحور نهارًا هربًا من:", "الحرارة الشديدة", "المطر|الثلج|الظلام", "تختبئ حيوانات الصحراء نهارًا هربًا من {}."], ["Some desert animals hide in burrows by day to escape:", "the great heat", "rain|snow|darkness", "Desert animals hide by day to escape {}."]],
    [["الصحراء تتميز بـ:", "قلة الماء وارتفاع الحرارة نهارًا", "كثرة الأمطار|الثلوج طوال العام|الأشجار الكثيفة", "تتميز الصحراء ب{}."], ["The desert has:", "little water and hot days", "lots of rain|snow all year|thick trees", "The desert has {}."]],
    [["في الليل تصبح الصحراء:", "باردة", "حارة جدًا|ممطرة دائمًا|مضيئة", "في الليل تصبح الصحراء {}."], ["At night the desert becomes:", "cold", "very hot|always rainy|bright", "At night the desert becomes {}."]],
    [["يستطيع الجمل أن يُغلق:", "أنفه لمنع دخول الرمال", "أذنيه للأبد|فمه أسبوعًا|عينيه أثناء الجري", "يستطيع الجمل أن يُغلق {}."], ["A camel can close:", "its nostrils to keep sand out", "its ears forever|its mouth for a week|its eyes while running", "A camel can close {}."]],
    [["من نباتات الصحراء:", "الصبار", "زهرة اللوتس|الأرز|الطحالب البحرية", "من نباتات الصحراء {}."], ["A desert plant is:", "the cactus", "the lotus|rice|seaweed", "A desert plant is {}."]],
    [["لون كثير من حيوانات الصحراء يشبه لون:", "الرمال", "العشب الأخضر|الثلج|البحر", "لون حيوانات الصحراء يشبه لون {}."], ["Many desert animals are the color of:", "sand", "green grass|snow|the sea", "Many desert animals are the color of {}."]],
    [["تحصل بعض حيوانات الصحراء على الماء من:", "طعامها", "الثلج|البحر|المطر اليومي", "تحصل بعض حيوانات الصحراء على الماء من {}."], ["Some desert animals get water from:", "their food", "snow|the sea|daily rain", "Some desert animals get water from {}."]],
    [["الضب يحتمي من الحر في:", "الجحور", "الماء|الأشجار العالية|الثلج", "يحتمي الضب من الحر في {}."], ["A lizard escapes the heat in:", "burrows", "water|tall trees|snow", "A lizard escapes the heat in {}."]],
    [["الواحة مكان في الصحراء فيه:", "ماء ونخيل", "ثلج وجليد|بحر كبير|غابة كثيفة", "الواحة مكان في الصحراء فيه {}."], ["An oasis is a desert place with:", "water and palm trees", "snow and ice|a big sea|a thick forest", "An oasis is a desert place with {}."]],
    [["من الواحات المصرية:", "سيوة", "الإسكندرية|بورسعيد|دمياط", "من الواحات المصرية {}."], ["An Egyptian oasis is:", "Siwa", "Alexandria|Port Said|Damietta", "An Egyptian oasis is {}."]],
    [["التكيف الذي يجعل الحيوان ينشط ليلًا هو تكيف:", "سلوكي", "في لون الجلد|في شكل الأقدام|في عدد الأرجل", "النشاط ليلًا تكيف {}."], ["Being active at night is a:", "behavioral adaptation", "skin-color adaptation|foot-shape adaptation|leg-number adaptation", "Being active at night is a {}."]],
    [["السنام والأقدام العريضة تكيفات:", "تركيبية (في الجسم)", "سلوكية|غذائية فقط|موسمية", "السنام والأقدام العريضة تكيفات {}."], ["The hump and wide feet are:", "physical (body) adaptations", "behavioral adaptations|only food adaptations|seasonal", "The hump and wide feet are {}."]]
  ], [
    [["الصحراء", "مكان حار جاف قليل الماء"], ["desert", "a hot, dry place with little water"]],
    [["السنام", "جزء في ظهر الجمل يخزن الدهن"], ["hump", "the part on a camel's back that stores fat"]],
    [["الحيوان الليلي", "حيوان ينشط في الليل"], ["nocturnal animal", "an animal active at night"]],
    [["الجحر", "حفرة يختبئ فيها الحيوان"], ["burrow", "a hole an animal hides in"]],
    [["الواحة", "مكان في الصحراء فيه ماء ونخيل"], ["oasis", "a desert place with water and palms"]]
  ]);
})();
