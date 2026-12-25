/* m2 (prep 2) science + science_en - unit 3 (built by tools/sciasm8.ps1) */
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
      const id = (L ? "m2-scie-" : "m2-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 3;
  // ===== 3-1 البناء الضوئي =====
  lesson(1, {
    ar: { title: "عملية البناء الضوئي", intro: "النبات الأخضر مصنع صغير يحوّل طاقة الشمس إلى غذاء مخزون في الجلوكوز! 🌿☀️",
      sections: [{ icon: "🌿", h: "المعادلة", html: "<p>ثاني أكسيد الكربون + ماء ← (ضوء + كلوروفيل) ← جلوكوز + أكسجين</p><p>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</p><p>تحدث في <b>البلاستيدات الخضراء</b> التي تحتوي على صبغة <b>الكلوروفيل</b> في خلايا الأوراق.</p>" },
        { icon: "🔋", h: "تحول الطاقة", html: "<p>تتحول <b>الطاقة الضوئية</b> إلى <b>طاقة كيميائية</b> مختزنة في الجلوكوز. يأخذ النبات ثاني أكسيد الكربون من الهواء عبر <b>الثغور</b>، والماء من التربة عبر <b>الجذور</b>. يُخزَّن الجلوكوز الزائد على صورة <b>نشا</b>.</p><p>البناء الضوئي مصدر الأكسجين في الهواء والغذاء لكل الكائنات.</p><p class=\"pg\">📄 صفحة ٦٥</p>" }] },
    en: { title: "Photosynthesis", intro: "A green plant is a small factory that turns sunlight into food stored in glucose! 🌿☀️",
      sections: [{ icon: "🌿", h: "The equation", html: "<p>carbon dioxide + water → (light + chlorophyll) → glucose + oxygen</p><p>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</p><p>It happens in <b>chloroplasts</b>, which contain the green pigment <b>chlorophyll</b>, in leaf cells.</p>" },
        { icon: "🔋", h: "Energy change", html: "<p><b>Light energy</b> becomes <b>chemical energy</b> stored in glucose. The plant takes carbon dioxide from the air through <b>stomata</b> and water from the soil through its <b>roots</b>. Extra glucose is stored as <b>starch</b>.</p><p>Photosynthesis is the source of the oxygen in the air and of food for all living things.</p><p class=\"pg\">📄 Page 65</p>" }] }
  }, [
    [["العملية التي يصنع بها النبات غذاءه:", "البناء الضوئي", "التنفس الخلوي|الهضم|النتح", "يصنع النبات غذاءه بعملية {}."], ["The process by which plants make food:", "photosynthesis", "cellular respiration|digestion|transpiration", "Plants make food by {}."]],
    [["تحدث عملية البناء الضوئي في:", "البلاستيدات الخضراء", "الميتوكوندريا|النواة فقط|الجذور", "يحدث البناء الضوئي في {}."], ["Photosynthesis happens in the:", "chloroplasts", "mitochondria|nucleus only|roots", "Photosynthesis takes place in the {}."]],
    [["الصبغة الخضراء التي تمتص الضوء:", "الكلوروفيل", "الهيموجلوبين|الميلانين|الكاروتين فقط", "الصبغة الخضراء هي {}."], ["The green pigment that absorbs light:", "chlorophyll", "haemoglobin|melanin|only carotene", "The green pigment is {}."]],
    [["من المواد الداخلة في البناء الضوئي:", "ثاني أكسيد الكربون والماء", "الأكسجين والجلوكوز|النشا والبروتين|النيتروجين والملح", "يدخل في البناء الضوئي {}."], ["Raw materials of photosynthesis:", "carbon dioxide and water", "oxygen and glucose|starch and protein|nitrogen and salt", "Photosynthesis uses {}."]],
    [["من نواتج البناء الضوئي:", "الجلوكوز والأكسجين", "ثاني أكسيد الكربون والماء|النيتروجين|الدهون فقط", "ينتج البناء الضوئي {}."], ["Products of photosynthesis:", "glucose and oxygen", "carbon dioxide and water|nitrogen|only fats", "Photosynthesis makes {}."]],
    [["الطاقة اللازمة للبناء الضوئي:", "الطاقة الضوئية", "الطاقة الكهربية|الطاقة الصوتية|الطاقة النووية", "يحتاج البناء الضوئي إلى {}."], ["The energy needed for photosynthesis:", "light energy", "electrical energy|sound energy|nuclear energy", "Photosynthesis needs {}."]],
    [["في البناء الضوئي تتحول الطاقة الضوئية إلى طاقة:", "كيميائية", "حركية|صوتية|مغناطيسية", "تتحول الطاقة الضوئية إلى طاقة {}."], ["In photosynthesis light energy becomes:", "chemical energy", "kinetic energy|sound energy|magnetic energy", "Light energy becomes {}."]],
    [["يدخل ثاني أكسيد الكربون إلى الورقة عن طريق:", "الثغور", "الجذور|الأزهار|الساق فقط", "يدخل ثاني أكسيد الكربون عبر {}."], ["Carbon dioxide enters the leaf through the:", "stomata", "roots|flowers|stem only", "CO₂ enters through the {}."]],
    [["يمتص النبات الماء من التربة عن طريق:", "الجذور", "الأوراق|الثغور|الأزهار", "يمتص النبات الماء عبر {}."], ["A plant takes water from the soil through its:", "roots", "leaves|stomata|flowers", "Water enters through the {}."]],
    [["الصيغة الكيميائية للجلوكوز:", "C₆H₁₂O₆", "CO₂|H₂O|O₂", "صيغة الجلوكوز {}."], ["The formula of glucose:", "C₆H₁₂O₆", "CO₂|H₂O|O₂", "Glucose is {}."]],
    [["يخزن النبات الجلوكوز الزائد على صورة:", "نشا", "جليكوجين|بروتين|دهون حيوانية", "يخزن النبات الجلوكوز على صورة {}."], ["Plants store extra glucose as:", "starch", "glycogen|protein|animal fat", "Extra glucose is stored as {}."]],
    [["الغاز الذي ينطلق في البناء الضوئي:", "الأكسجين", "ثاني أكسيد الكربون|النيتروجين|الهيدروجين", "ينطلق في البناء الضوئي غاز {}."], ["The gas released in photosynthesis:", "oxygen", "carbon dioxide|nitrogen|hydrogen", "Photosynthesis releases {}."]],
    [["ورقة نبات محجوبة عن الضوء يومين ثم كُشف عنها باليود:", "لا يتكون اللون الأزرق", "يتكون لون أزرق داكن|تتحول للون الأحمر|تحترق", "الورقة المحجوبة عن الضوء {}."], ["A leaf kept in the dark for two days, then tested with iodine:", "does not turn blue-black", "turns dark blue|turns red|catches fire", "A leaf kept in the dark {}."]],
    [["الكائنات التي تصنع غذاءها بنفسها تسمى:", "ذاتية التغذية", "غير ذاتية التغذية|مفترسة|محللة", "الكائنات التي تصنع غذاءها تسمى {}."], ["Living things that make their own food are:", "autotrophs (producers)", "heterotrophs|predators|decomposers", "Things that make their own food are {}."]],
    [["يعتبر البناء الضوئي المصدر الرئيسي لـ:", "الأكسجين في الهواء", "ثاني أكسيد الكربون|الضباب|الأمطار الحمضية", "البناء الضوئي مصدر {}."], ["Photosynthesis is the main source of:", "oxygen in the air", "carbon dioxide|fog|acid rain", "Photosynthesis is the source of {}."]],
    [["معظم البلاستيدات الخضراء توجد في:", "خلايا الورقة", "خلايا الجذر|البذور الجافة|الأزهار فقط", "توجد معظم البلاستيدات في {}."], ["Most chloroplasts are found in:", "leaf cells", "root cells|dry seeds|only flowers", "Most chloroplasts are in {}."]],
    [["يزداد معدل البناء الضوئي بزيادة شدة:", "الضوء (إلى حد معين)", "الظلام|الضوضاء|البرودة الشديدة", "يزداد البناء الضوئي بزيادة {}."], ["The rate of photosynthesis increases with more:", "light (up to a limit)", "darkness|noise|extreme cold", "Photosynthesis increases with more {}."]],
    [["نبات مائي في الضوء تخرج منه فقاعات من غاز:", "الأكسجين", "ثاني أكسيد الكربون|بخار الماء فقط|الهيليوم", "تخرج من النبات المائي فقاعات {}."], ["A water plant in light gives off bubbles of:", "oxygen", "carbon dioxide|only water vapour|helium", "A water plant gives off {}."]],
    [["عدد جزيئات الأكسجين الناتجة في معادلة البناء الضوئي الموزونة:", "6", "1|2|12", "تنتج المعادلة {} جزيئات أكسجين."], ["The number of O₂ molecules in the balanced photosynthesis equation:", "6", "1|2|12", "The equation makes {} O₂ molecules."]],
    [["الحيوانات تعتمد في غذائها على البناء الضوئي:", "بطريقة مباشرة أو غير مباشرة", "لا تعتمد أبدًا|فقط في الشتاء|فقط في البحر", "تعتمد الحيوانات على البناء الضوئي {}."], ["Animals depend on photosynthesis for food:", "directly or indirectly", "never|only in winter|only in the sea", "Animals depend on it {}."]],
    [["الأجزاء غير الخضراء من النبات:", "لا تقوم بالبناء الضوئي", "تقوم به أكثر|تنتج كلوروفيل أكثر|تمتص الضوء فقط", "الأجزاء غير الخضراء {}."], ["Non-green parts of a plant:", "do not photosynthesise", "photosynthesise more|make more chlorophyll|only absorb light", "Non-green parts {}."]],
    [["البناء الضوئي عملية:", "بناء تخزن الطاقة", "هدم تطلق الطاقة|لا علاقة لها بالطاقة|تحدث في الحيوانات فقط", "البناء الضوئي عملية {}."], ["Photosynthesis is a process that:", "builds up and stores energy", "breaks down and releases energy|has nothing to do with energy|happens only in animals", "Photosynthesis {}."]]
  ], [
    [["البناء الضوئي", "صنع النبات للجلوكوز باستخدام الضوء"], ["photosynthesis", "a plant making glucose using light"]],
    [["الكلوروفيل", "صبغة خضراء تمتص الضوء"], ["chlorophyll", "a green pigment that absorbs light"]],
    [["البلاستيدات الخضراء", "عضيات يحدث فيها البناء الضوئي"], ["chloroplasts", "organelles where photosynthesis happens"]],
    [["الثغور", "فتحات في الورقة لتبادل الغازات"], ["stomata", "tiny pores in leaves for gas exchange"]],
    [["ذاتي التغذية", "كائن يصنع غذاءه بنفسه"], ["autotroph", "a living thing that makes its own food"]]
  ]);

  // ===== 3-2 التنفس الخلوي =====
  lesson(2, {
    ar: { title: "عملية التنفس الخلوي", intro: "كيف تحصل خلاياك على الطاقة التي تجري بها وتفكر؟ من تكسير الجلوكوز في التنفس الخلوي! 🔋🏃",
      sections: [{ icon: "🔋", h: "التنفس الهوائي", html: "<p>جلوكوز + أكسجين ← ثاني أكسيد الكربون + ماء + <b>طاقة</b></p><p>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + طاقة</p><p>يحدث في <b>الميتوكوندريا</b> (بيت الطاقة في الخلية) في كل الكائنات الحية: النبات والحيوان والإنسان، ليلًا ونهارًا.</p>" },
        { icon: "🍞", h: "التنفس اللاهوائي", html: "<p>يحدث بدون أكسجين ويعطي طاقة أقل:</p><ul><li><b>في الخميرة</b> (التخمر الكحولي): جلوكوز ← كحول إيثيلي + ثاني أكسيد الكربون + طاقة، ويستخدم في صناعة الخبز.</li><li><b>في العضلات</b> عند المجهود الشديد: جلوكوز ← حمض اللاكتيك + طاقة، ويسبب الإجهاد والتقلصات.</li></ul><p>التنفس الخلوي عكس البناء الضوئي في المواد الداخلة والناتجة.</p><p class=\"pg\">📄 صفحة ٧٥</p>" }] },
    en: { title: "Cellular respiration", intro: "How do your cells get the energy to run and think? By breaking down glucose in cellular respiration! 🔋🏃",
      sections: [{ icon: "🔋", h: "Aerobic respiration", html: "<p>glucose + oxygen → carbon dioxide + water + <b>energy</b></p><p>C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy</p><p>It happens in the <b>mitochondria</b> (the cell's powerhouse) in all living things — plants, animals and people — day and night.</p>" },
        { icon: "🍞", h: "Anaerobic respiration", html: "<p>It happens without oxygen and releases less energy:</p><ul><li><b>In yeast</b> (alcoholic fermentation): glucose → ethanol + carbon dioxide + energy; used in bread making.</li><li><b>In muscles</b> during hard exercise: glucose → lactic acid + energy, causing tiredness and cramps.</li></ul><p>Respiration is the reverse of photosynthesis in its inputs and outputs.</p><p class=\"pg\">📄 Page 75</p>" }] }
  }, [
    [["العملية التي تطلق الطاقة من الجلوكوز في الخلايا:", "التنفس الخلوي", "البناء الضوئي|النتح|الإنبات", "تطلق الطاقة من الجلوكوز بعملية {}."], ["The process that releases energy from glucose in cells:", "cellular respiration", "photosynthesis|transpiration|germination", "Energy is released from glucose by {}."]],
    [["يحدث التنفس الخلوي الهوائي في:", "الميتوكوندريا", "البلاستيدات الخضراء|الجدار الخلوي|الفجوة العصارية", "يحدث التنفس الهوائي في {}."], ["Aerobic respiration takes place in the:", "mitochondria", "chloroplasts|cell wall|vacuole", "Aerobic respiration happens in the {}."]],
    [["تسمى الميتوكوندريا:", "بيت الطاقة في الخلية", "مصنع الغذاء|غرفة التحكم|سلة المهملات", "تسمى الميتوكوندريا {}."], ["The mitochondria are called:", "the powerhouse of the cell", "the food factory|the control room|the trash bin", "Mitochondria are {}."]],
    [["من المواد الداخلة في التنفس الهوائي:", "الجلوكوز والأكسجين", "ثاني أكسيد الكربون والماء|النشا والضوء|النيتروجين", "يدخل في التنفس الهوائي {}."], ["The inputs of aerobic respiration:", "glucose and oxygen", "carbon dioxide and water|starch and light|nitrogen", "Aerobic respiration uses {}."]],
    [["من نواتج التنفس الهوائي:", "ثاني أكسيد الكربون والماء والطاقة", "الأكسجين والجلوكوز|الكحول فقط|حمض اللاكتيك فقط", "ينتج التنفس الهوائي {}."], ["The products of aerobic respiration:", "carbon dioxide, water and energy", "oxygen and glucose|only alcohol|only lactic acid", "Aerobic respiration makes {}."]],
    [["تقوم بالتنفس الخلوي:", "جميع الكائنات الحية", "النباتات فقط|الحيوانات فقط|الإنسان فقط", "تقوم بالتنفس الخلوي {}."], ["Cellular respiration happens in:", "all living things", "only plants|only animals|only humans", "Respiration happens in {}."]],
    [["يحدث التنفس في النبات:", "ليلًا ونهارًا", "نهارًا فقط|ليلًا فقط|في الشتاء فقط", "يتنفس النبات {}."], ["Plants respire:", "day and night", "only by day|only at night|only in winter", "Plants respire {}."]],
    [["التنفس الذي يحدث في غياب الأكسجين:", "التنفس اللاهوائي", "التنفس الهوائي|البناء الضوئي|الهضم", "التنفس بدون أكسجين يسمى {}."], ["Respiration without oxygen is:", "anaerobic respiration", "aerobic respiration|photosynthesis|digestion", "Respiration without oxygen is {}."]],
    [["الطاقة الناتجة من التنفس اللاهوائي مقارنة بالهوائي:", "أقل", "أكبر|متساوية|منعدمة", "طاقة التنفس اللاهوائي {}."], ["Compared with aerobic, anaerobic respiration releases:", "less energy", "more energy|the same energy|no energy", "Anaerobic respiration releases {}."]],
    [["تقوم الخميرة بالتخمر الكحولي فينتج:", "كحول إيثيلي وثاني أكسيد الكربون", "حمض اللاكتيك فقط|أكسجين وجلوكوز|نشا", "التخمر الكحولي ينتج {}."], ["Yeast fermentation produces:", "ethanol and carbon dioxide", "only lactic acid|oxygen and glucose|starch", "Yeast fermentation makes {}."]],
    [["انتفاخ عجين الخبز سببه غاز:", "ثاني أكسيد الكربون", "الأكسجين|الهيدروجين|النيتروجين", "ينتفخ العجين بسبب {}."], ["Bread dough rises because of:", "carbon dioxide gas", "oxygen|hydrogen|nitrogen", "Dough rises because of {}."]],
    [["في العضلات عند المجهود الشديد يتكون:", "حمض اللاكتيك", "الكحول الإيثيلي|النشا|الأكسجين", "يتكون في العضلات المجهدة {}."], ["During hard exercise muscles make:", "lactic acid", "ethanol|starch|oxygen", "Hard-working muscles make {}."]],
    [["تراكم حمض اللاكتيك في العضلات يسبب:", "الإجهاد والتقلصات", "قوة دائمة|نومًا عميقًا|زيادة الطول", "تراكم حمض اللاكتيك يسبب {}."], ["Lactic acid build-up in muscles causes:", "tiredness and cramps", "lasting strength|deep sleep|growing taller", "Lactic acid causes {}."]],
    [["التنفس الخلوي عملية:", "هدم تطلق الطاقة", "بناء تخزن الطاقة|تحدث في النبات فقط|تحتاج إلى ضوء", "التنفس الخلوي عملية {}."], ["Cellular respiration is a process that:", "breaks down and releases energy", "builds up and stores energy|happens only in plants|needs light", "Respiration {}."]],
    [["الماء الجيري يتعكر عند إضافة غاز:", "ثاني أكسيد الكربون", "الأكسجين|الهيدروجين|النيتروجين", "يتعكر الماء الجيري ب{}."], ["Limewater turns milky with:", "carbon dioxide", "oxygen|hydrogen|nitrogen", "Limewater turns milky with {}."]],
    [["الطاقة الناتجة من التنفس تستخدم في:", "الحركة والنمو وتدفئة الجسم", "صنع الضوء للنبات|إطفاء النار|تبريد الشمس", "تستخدم طاقة التنفس في {}."], ["Energy from respiration is used for:", "moving, growing and keeping warm", "making light for plants|putting out fires|cooling the Sun", "Respiration energy is used for {}."]],
    [["مواد البناء الضوئي الداخلة هي نفسها:", "نواتج التنفس الخلوي", "مواد التنفس الداخلة|نواتج الهضم|مواد الإنبات", "مواد البناء الضوئي الداخلة هي {}."], ["The inputs of photosynthesis are the same as the:", "outputs of respiration", "inputs of respiration|outputs of digestion|inputs of germination", "Photosynthesis inputs are {}."]],
    [["الخلية العضلية تحتوي على عدد كبير من الميتوكوندريا لأنها:", "تحتاج طاقة كبيرة", "لا تحتاج طاقة|تصنع الغذاء|تخزن الماء فقط", "الخلية العضلية بها ميتوكوندريا كثيرة لأنها {}."], ["Muscle cells have many mitochondria because they:", "need a lot of energy", "need no energy|make food|only store water", "Muscle cells have many mitochondria because they {}."]],
    [["عند الجري السريع يزداد معدل التنفس لكي:", "يحصل الجسم على أكسجين أكثر", "يقل الأكسجين|يتوقف القلب|تبرد العضلات فقط", "يزداد معدل التنفس لكي {}."], ["When we run fast, breathing speeds up so that:", "the body gets more oxygen", "oxygen drops|the heart stops|only muscles cool", "Breathing speeds up so {}."]],
    [["صناعة الزبادي تعتمد على:", "تنفس لاهوائي لبكتيريا", "البناء الضوئي|التنفس الهوائي للإنسان|الانصهار", "صناعة الزبادي تعتمد على {}."], ["Making yoghurt depends on:", "anaerobic respiration by bacteria", "photosynthesis|human aerobic respiration|melting", "Yoghurt making depends on {}."]],
    [["معادلة التنفس الهوائي:", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂|C₆H₁₂O₆ → 2CO₂|CO₂ + O₂ → H₂O", "معادلة التنفس الهوائي {}."], ["The aerobic respiration equation:", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂|C₆H₁₂O₆ → 2CO₂|CO₂ + O₂ → H₂O", "Aerobic respiration: {}."]],
    [["نبات في غرفة مغلقة مظلمة طوال الليل:", "يستهلك أكسجين ويطلق ثاني أكسيد الكربون", "يطلق أكسجين فقط|يتوقف عن التنفس|يصنع جلوكوز كثيرًا", "النبات في الظلام {}."], ["A plant in a closed dark room overnight:", "uses oxygen and gives out carbon dioxide", "gives out only oxygen|stops respiring|makes lots of glucose", "In the dark a plant {}."]]
  ], [
    [["التنفس الخلوي", "تكسير الجلوكوز لإطلاق الطاقة"], ["cellular respiration", "breaking down glucose to release energy"]],
    [["الميتوكوندريا", "عضية يحدث فيها التنفس الهوائي"], ["mitochondria", "organelles where aerobic respiration happens"]],
    [["التنفس اللاهوائي", "تنفس بدون أكسجين يعطي طاقة أقل"], ["anaerobic respiration", "respiration without oxygen that releases less energy"]],
    [["التخمر", "تنفس لاهوائي في الخميرة ينتج كحولًا"], ["fermentation", "anaerobic respiration in yeast that makes alcohol"]],
    [["حمض اللاكتيك", "ناتج التنفس اللاهوائي في العضلات"], ["lactic acid", "the product of anaerobic respiration in muscles"]]
  ]);
})();
