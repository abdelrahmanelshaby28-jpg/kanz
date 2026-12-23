/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"m3-sci-3-1":"صفحة ٦٥","m3-sci-3-2":"صفحة ٧٥","m3-scie-3-1":"Page 65","m3-scie-3-2":"Page 75"};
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
/* m3 (prep 3) science + science_en - unit 3 (built by tools/sciasm9.ps1) */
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
    [0, 1].forEach(L => {
      const id = (L ? "m3-scie-" : "m3-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 3;
  // ===== 3-1 الوراثة وتنوع الصفات =====
  lesson(1, {
    ar: { title: "الوراثة وتنوع الصفات", intro: "لماذا يشبه الأبناء آباءهم ولا يطابقونهم تمامًا؟ إنها الوراثة! 🧬",
      sections: [{ icon: "🧬", h: "المفاهيم الأساسية", html: "<ul><li><b>الوراثة</b>: انتقال الصفات من الآباء إلى الأبناء.</li><li><b>الجين</b>: جزء من DNA يحمل صفة، ويوجد على <b>الكروموسومات</b> داخل النواة.</li><li>لكل صفة <b>جينان</b> (واحد من كل أب).</li><li><b>الصفة السائدة</b> تظهر إذا وجد جين واحد منها (حرف كبير T)، و<b>المتنحية</b> لا تظهر إلا مع جينين متنحيين (tt).</li></ul>" },
        { icon: "🌱", h: "تجارب مندل", html: "<p>أجرى <b>مندل</b> تجاربه على نبات <b>البازلاء</b>. عند تلقيح نبات طويل نقي (TT) مع قصير (tt) ظهر الجيل الأول كله طويلًا (Tt). وعند تلقيح أفراد الجيل الأول معًا ظهرت النسبة <b>3 : 1</b> (طويل : قصير).</p>" }] },
    en: { title: "Heredity and variation of traits", intro: "Why do children look like their parents but not exactly the same? That's heredity! 🧬",
      sections: [{ icon: "🧬", h: "Key ideas", html: "<ul><li><b>Heredity</b>: passing traits from parents to offspring.</li><li><b>Gene</b>: a part of DNA that carries a trait, found on <b>chromosomes</b> in the nucleus.</li><li>Each trait has <b>two genes</b> (one from each parent).</li><li>A <b>dominant</b> trait shows with one gene (capital T); a <b>recessive</b> trait shows only with two recessive genes (tt).</li></ul>" },
        { icon: "🌱", h: "Mendel's experiments", html: "<p><b>Mendel</b> worked with <b>pea plants</b>. Crossing a pure tall plant (TT) with a short one (tt) gave all tall offspring (Tt). Crossing the first generation together gave a <b>3 : 1</b> ratio (tall : short).</p>" }] }
  }, [
    [["انتقال الصفات من الآباء إلى الأبناء:", "الوراثة", "التكاثر فقط|النمو|الهضم", "{} انتقال الصفات."], ["Passing traits from parents to offspring:", "heredity", "only reproduction|growth|digestion", "{} is passing on traits."]],
    [["الوحدة التي تحمل الصفة الوراثية:", "الجين", "الخلية كاملة|العضو|النسيج", "{} يحمل الصفة."], ["The unit that carries a trait:", "gene", "whole cell|organ|tissue", "A {} carries a trait."]],
    [["توجد الجينات على:", "الكروموسومات", "جدار الخلية|الفجوة|الغشاء الخارجي فقط", "توجد الجينات على {}."], ["Genes are found on:", "chromosomes", "the cell wall|the vacuole|only the outer membrane", "Genes are on {}."]],
    [["توجد الكروموسومات في:", "النواة", "السيتوبلازم فقط|الجدار الخلوي|البلاستيدات", "توجد الكروموسومات في {}."], ["Chromosomes are found in the:", "nucleus", "only cytoplasm|cell wall|chloroplasts", "Chromosomes are in the {}."]],
    [["العالم الملقب بأبي الوراثة:", "مندل", "داروين|نيوتن|باستير", "أبو الوراثة {}."], ["The scientist called the father of genetics:", "Mendel", "Darwin|Newton|Pasteur", "The father of genetics is {}."]],
    [["أجرى مندل تجاربه على نبات:", "البازلاء", "القمح|الفول السوداني|الصبار", "أجرى مندل تجاربه على {}."], ["Mendel did his experiments on:", "pea plants", "wheat|peanuts|cactus", "Mendel used {}."]],
    [["الصفة التي تظهر في وجود جين واحد منها:", "السائدة", "المتنحية|المكتسبة|المنقرضة", "الصفة {} تظهر بجين واحد."], ["The trait that shows with just one gene:", "dominant", "recessive|acquired|extinct", "The {} trait shows with one gene."]],
    [["الصفة التي لا تظهر إلا مع جينين متماثلين منها:", "المتنحية", "السائدة|المكتسبة|المختلطة", "الصفة {} تحتاج جينين."], ["The trait that shows only with two matching genes:", "recessive", "dominant|acquired|mixed", "The {} trait needs two genes."]],
    [["يرمز مندل للصفة السائدة بحرف:", "كبير", "صغير|رقم|شكل هندسي", "الصفة السائدة بحرف {}."], ["Mendel wrote the dominant gene with a:", "capital letter", "small letter|number|shape", "Dominant genes use a {}."]],
    [["عدد الجينات المسؤولة عن الصفة الواحدة:", "جينان", "جين واحد|ثلاثة جينات|عشرة جينات", "لكل صفة {}."], ["The number of genes for one trait:", "two", "one|three|ten", "Each trait has {} genes."]],
    [["التركيب Tt يعني أن الفرد:", "هجين", "نقي سائد|نقي متنح|لا يحمل الصفة", "Tt يعني أن الفرد {}."], ["Tt means the individual is:", "hybrid (heterozygous)", "pure dominant|pure recessive|without the trait", "Tt means {}."]],
    [["التركيب TT يعني أن الفرد:", "نقي سائد", "هجين|نقي متنح|ناقص", "TT يعني أن الفرد {}."], ["TT means the individual is:", "pure dominant", "hybrid|pure recessive|incomplete", "TT means {}."]],
    [["عند تلقيح TT مع tt يكون الجيل الأول:", "كله Tt طويل", "كله tt قصير|نصفه طويل ونصفه قصير|كله TT", "الجيل الأول {}."], ["Crossing TT with tt gives a first generation that is:", "all Tt and tall", "all tt and short|half tall, half short|all TT", "The first generation is {}."]],
    [["نسبة الصفة السائدة إلى المتنحية في الجيل الثاني:", "3 : 1", "1 : 1|1 : 3|4 : 0", "النسبة {}."], ["The dominant to recessive ratio in the second generation:", "3 : 1", "1 : 1|1 : 3|4 : 0", "The ratio is {}."]],
    [["تلقيح Tt مع tt ينتج نسبة:", "1 : 1", "3 : 1|4 : 0|0 : 4", "تلقيح Tt مع tt ينتج {}."], ["Crossing Tt with tt gives a ratio of:", "1 : 1", "3 : 1|4 : 0|0 : 4", "Tt × tt gives {}."]],
    [["الشكل الخارجي للصفة يسمى:", "الطراز المظهري", "الطراز الجيني|الكروموسوم|DNA", "الشكل الظاهر {}."], ["The visible form of a trait is the:", "phenotype", "genotype|chromosome|DNA", "The visible form is the {}."]],
    [["التركيب الجيني للصفة يسمى:", "الطراز الجيني", "الطراز المظهري|الشكل|اللون", "التركيب الجيني {}."], ["The gene makeup of a trait is the:", "genotype", "phenotype|shape|colour", "The gene makeup is the {}."]],
    [["الاختلاف في الصفات بين أفراد النوع الواحد:", "التنوع", "التطابق|الانقراض|الهجرة", "الاختلاف في الصفات {}."], ["Differences in traits within a species:", "variation", "identity|extinction|migration", "Differences in traits are {}."]],
    [["من الصفات المكتسبة غير الموروثة:", "إتقان لغة أجنبية", "لون العين|فصيلة الدم|لون الشعر الطبيعي", "{} صفة مكتسبة."], ["An acquired (not inherited) trait:", "speaking a foreign language", "eye colour|blood group|natural hair colour", "{} is acquired."]],
    [["من الصفات الوراثية:", "لون العين", "قيادة الدراجة|ندبة جرح|إتقان السباحة", "{} صفة وراثية."], ["An inherited trait:", "eye colour", "riding a bike|a scar|swimming skill", "{} is inherited."]],
    [["المادة الوراثية في الخلية:", "DNA", "النشا|الدهون|الماء", "المادة الوراثية {}."], ["The genetic material in a cell:", "DNA", "starch|fat|water", "The genetic material is {}."]],
    [["عدد الكروموسومات في خلية الإنسان الجسدية:", "46", "23|48|12", "عدد الكروموسومات {}."], ["The number of chromosomes in a human body cell:", "46", "23|48|12", "Human body cells have {} chromosomes."]]
  ], [
    [["الوراثة", "انتقال الصفات من الآباء للأبناء"], ["heredity", "passing traits from parents to offspring"]],
    [["الجين", "جزء من DNA يحمل صفة"], ["gene", "a piece of DNA carrying a trait"]],
    [["الصفة السائدة", "تظهر بجين واحد"], ["dominant trait", "shows with one gene"]],
    [["الصفة المتنحية", "تظهر بجينين متنحيين فقط"], ["recessive trait", "shows only with two recessive genes"]],
    [["الهجين", "فرد يحمل جينين مختلفين للصفة"], ["hybrid", "carrying two different genes for a trait"]]
  ]);

  // ===== 3-2 الانتخاب الطبيعي والانتخاب الصناعي =====
  lesson(2, {
    ar: { title: "الانتخاب الطبيعي والانتخاب الصناعي", intro: "الطبيعة تختار الأصلح للبقاء، والإنسان يختار الصفات التي يريدها. 🦒🌾",
      sections: [{ icon: "🦒", h: "الانتخاب الطبيعي", html: "<p>فكرة <b>داروين</b>: الأفراد تختلف في صفاتها، وتنتج أعدادًا كبيرة، وتتنافس على الغذاء والمكان. الفرد الذي يحمل صفة تناسب بيئته <b>يبقى ويتكاثر</b> وينقل صفته للأبناء، ويسمى ذلك <b>البقاء للأصلح</b>. مثال: الثعلب الصحراوي له أذنان كبيرتان لطرد الحرارة، والقطبي أذناه صغيرتان لحفظ الحرارة.</p>" },
        { icon: "🌾", h: "الانتخاب الصناعي", html: "<p>يختار <b>الإنسان</b> الأفراد ذات الصفات المرغوبة للتكاثر، مثل: أبقار تنتج لبنًا أكثر، قمح مقاوم للجفاف، سلالات الكلاب المختلفة. وهو أسرع من الانتخاب الطبيعي.</p>" }] },
    en: { title: "Natural and artificial selection", intro: "Nature selects the fittest to survive, while humans select the traits they want. 🦒🌾",
      sections: [{ icon: "🦒", h: "Natural selection", html: "<p><b>Darwin</b>'s idea: individuals vary, produce many offspring and compete for food and space. An individual with a trait that suits its environment <b>survives and reproduces</b>, passing the trait on: <b>survival of the fittest</b>. Example: desert foxes have big ears to lose heat; Arctic foxes have small ears to keep heat.</p>" },
        { icon: "🌾", h: "Artificial selection", html: "<p><b>Humans</b> choose individuals with desired traits to breed, e.g. cows that give more milk, drought-resistant wheat, different dog breeds. It is faster than natural selection.</p>" }] }
  }, [
    [["صاحب نظرية الانتخاب الطبيعي:", "داروين", "مندل|أورستد|فاراداي", "صاحب الانتخاب الطبيعي {}."], ["The scientist behind natural selection:", "Darwin", "Mendel|Oersted|Faraday", "Natural selection is {}'s idea."]],
    [["في الانتخاب الطبيعي يبقى:", "الأصلح لبيئته", "الأكبر حجمًا دائمًا|الأضعف|الأسرع دائمًا", "يبقى {}."], ["In natural selection, the one that survives is:", "the best suited to its environment", "always the biggest|the weakest|always the fastest", "{} survives."]],
    [["تعبير البقاء للأصلح يعني:", "بقاء الأفراد الأكثر تكيفًا مع البيئة", "بقاء الأقوى جسديًا فقط|موت كل الأفراد|بقاء الأكبر عمرًا", "البقاء للأصلح {}."], ["\"Survival of the fittest\" means:", "the best-adapted individuals survive", "only the physically strongest survive|all die|the oldest survive", "It means {}."]],
    [["يتنافس الأفراد في الطبيعة على:", "الغذاء والمكان", "الألوان|الأسماء|الألعاب", "يتنافس الأفراد على {}."], ["Individuals in nature compete for:", "food and space", "colours|names|games", "They compete for {}."]],
    [["أذنا الثعلب الصحراوي كبيرتان لـ:", "التخلص من الحرارة", "حفظ الحرارة|الطيران|السباحة", "أذناه كبيرتان ل{}."], ["A desert fox has big ears to:", "lose heat", "keep heat|fly|swim", "Big ears help it {}."]],
    [["أذنا الثعلب القطبي صغيرتان لـ:", "حفظ حرارة الجسم", "طرد الحرارة|السمع الأفضل|جذب الفريسة", "أذناه صغيرتان ل{}."], ["An Arctic fox has small ears to:", "keep body heat", "lose heat|hear better|attract prey", "Small ears help it {}."]],
    [["الصفة التي تساعد الكائن على البقاء في بيئته:", "التكيف", "الانقراض|المرض|الهجرة فقط", "{} يساعد على البقاء."], ["A feature that helps an organism survive in its habitat:", "adaptation", "extinction|disease|only migration", "{} helps survival."]],
    [["الانتخاب الذي يقوم به الإنسان:", "الانتخاب الصناعي", "الانتخاب الطبيعي|الانقراض|الطفرة فقط", "يقوم الإنسان ب{}."], ["Selection carried out by humans:", "artificial selection", "natural selection|extinction|only mutation", "Humans carry out {}."]],
    [["من أمثلة الانتخاب الصناعي:", "إنتاج أبقار تدر لبنًا أكثر", "تكيف الجمل مع الصحراء|بياض الدب القطبي|ألوان الحرباء", "من الانتخاب الصناعي {}."], ["An example of artificial selection:", "breeding cows that give more milk", "a camel adapting to desert|a polar bear's white fur|a chameleon's colours", "{} is artificial selection."]],
    [["سلالات الكلاب المختلفة نتجت عن:", "الانتخاب الصناعي", "الانتخاب الطبيعي فقط|الصدفة|الانقراض", "سلالات الكلاب نتجت عن {}."], ["Different dog breeds came from:", "artificial selection", "only natural selection|chance|extinction", "Dog breeds came from {}."]],
    [["الانتخاب الصناعي مقارنة بالطبيعي:", "أسرع", "أبطأ|مستحيل|لا يغير الصفات", "الانتخاب الصناعي {}."], ["Compared with natural selection, artificial selection is:", "faster", "slower|impossible|unable to change traits", "Artificial selection is {}."]],
    [["الهدف من الانتخاب الصناعي:", "الحصول على صفات مرغوبة للإنسان", "إفادة الحيوان فقط|إضعاف النوع|الانقراض", "الهدف {}."], ["The aim of artificial selection:", "getting traits that humans want", "only helping the animal|weakening the species|extinction", "The aim is {}."]],
    [["القمح المقاوم للجفاف مثال على:", "الانتخاب الصناعي", "الانتخاب الطبيعي|التلوث|التحلل", "القمح المقاوم مثال على {}."], ["Drought-resistant wheat is an example of:", "artificial selection", "natural selection|pollution|decomposition", "It is an example of {}."]],
    [["عند توفر غذاء غير محدود ومساحة واسعة وعدم وجود مفترسات فإن عدد الأفراد:", "يزداد بسرعة", "يقل|يبقى ثابتًا|ينعدم", "عدد الأفراد {}."], ["With unlimited food, space and no predators, a population:", "grows rapidly", "shrinks|stays the same|dies out", "The population {}."]],
    [["بعد فترة من النمو السريع يتباطأ نمو العشيرة بسبب:", "قلة الموارد وزيادة التنافس", "زيادة الغذاء|اختفاء التنافس|زيادة المساحة", "يتباطأ النمو بسبب {}."], ["After rapid growth, a population slows down because of:", "limited resources and more competition", "more food|no competition|more space", "Growth slows due to {}."]],
    [["الطيور ذات المناقير القوية تفضل:", "البذور الكبيرة الصلبة", "البذور الصغيرة الطرية فقط|الماء|الرمل", "المناقير القوية تناسب {}."], ["Birds with strong beaks are suited to:", "large hard seeds", "only small soft seeds|water|sand", "Strong beaks suit {}."]],
    [["الأفراد غير المتكيفة مع بيئتها:", "تقل فرص بقائها", "تزيد فرص بقائها|لا تتأثر|تصبح أقوى", "الأفراد غير المتكيفة {}."], ["Individuals not suited to their environment:", "have less chance of surviving", "survive better|are unaffected|become stronger", "Poorly suited individuals {}."]],
    [["تنتقل الصفة المفيدة إلى الأبناء عن طريق:", "التكاثر", "الهجرة|الصدفة فقط|التعلم", "تنتقل الصفة المفيدة عن طريق {}."], ["A useful trait passes to offspring through:", "reproduction", "migration|only chance|learning", "It passes on through {}."]],
    [["لون فراء الدب القطبي الأبيض يساعده على:", "التخفي في الثلج", "الطيران|جذب الشمس فقط|السباحة السريعة", "اللون الأبيض يساعده على {}."], ["A polar bear's white fur helps it:", "hide in the snow", "fly|attract only sunlight|swim fast", "White fur helps it {}."]],
    [["ينتج الكائن الحي أعدادًا من الأبناء:", "أكثر مما تستطيع البيئة إعالته", "أقل من حاجة البيئة دائمًا|مساوية تمامًا لعدد الآباء|لا ينتج", "ينتج الكائن أعدادًا {}."], ["Organisms produce offspring:", "more than the environment can support", "always fewer than needed|exactly equal to parents|none", "They produce {}."]],
    [["رحلة داروين الشهيرة كانت على سفينة:", "البيجل", "تيتانيك|الفلك|النيل", "رحلة داروين على سفينة {}."], ["Darwin's famous voyage was on the ship:", "HMS Beagle", "Titanic|the Ark|the Nile", "Darwin sailed on {}."]],
    [["الجزر التي درس داروين طيورها:", "جالاباجوس", "قبرص|مالطا|هاواي فقط", "درس داروين طيور جزر {}."], ["The islands where Darwin studied finches:", "the Galápagos", "Cyprus|Malta|only Hawaii", "Darwin studied finches on {}."]]
  ], [
    [["الانتخاب الطبيعي", "بقاء الأفراد الأكثر تكيفًا"], ["natural selection", "survival of the best-adapted individuals"]],
    [["الانتخاب الصناعي", "اختيار الإنسان لصفات مرغوبة"], ["artificial selection", "humans choosing desired traits"]],
    [["التكيف", "صفة تساعد على البقاء في البيئة"], ["adaptation", "a feature that helps survival"]],
    [["البقاء للأصلح", "بقاء الأنسب لبيئته"], ["survival of the fittest", "the best-suited survive"]],
    [["التنافس", "الصراع على الغذاء والمكان"], ["competition", "struggle for food and space"]]
  ]);
})();
