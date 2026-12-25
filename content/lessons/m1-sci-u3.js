/* m1 (prep 1) science + science_en - unit 3 (built by tools/sciasm7.ps1) */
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
      const id = (L ? "m1-scie-" : "m1-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 3;
  // ===== 3-1 الخلايا والحياة =====
  lesson(1, {
    ar: { title: "الخلايا والحياة", intro: "الخلية هي وحدة البناء والوظيفة في كل كائن حي، مثل الطوب في المبنى! 🧫",
      sections: [{ icon: "🧫", h: "مكونات الخلية", html: "<ul><li><b>الغشاء الخلوي</b>: يحيط بالخلية وينظم دخول المواد وخروجها.</li><li><b>السيتوبلازم</b>: سائل هلامي توجد فيه العضيات.</li><li><b>النواة</b>: مركز التحكم وتحمل المادة الوراثية.</li><li><b>الميتوكوندريا</b>: تنتج الطاقة.</li></ul>" },
        { icon: "🌱", h: "الخلية النباتية والحيوانية", html: "<p>الخلية النباتية بها <b>جدار خلوي</b> و<b>بلاستيدات خضراء</b> و<b>فجوة عصارية كبيرة</b>، ولا توجد في الخلية الحيوانية. مجموعة خلايا متشابهة = <b>نسيج</b>، ومجموعة أنسجة = <b>عضو</b>، ومجموعة أعضاء = <b>جهاز</b>. نرى الخلايا بـ<b>الميكروسكوب</b>.</p><p class=\"pg\">📄 صفحة ٥٦</p>" }] },
    en: { title: "Cells and life", intro: "The cell is the unit of structure and function in every living thing, like bricks in a building! 🧫",
      sections: [{ icon: "🧫", h: "Cell parts", html: "<ul><li><b>Cell membrane</b>: surrounds the cell and controls what goes in and out.</li><li><b>Cytoplasm</b>: a jelly-like fluid holding the organelles.</li><li><b>Nucleus</b>: the control centre carrying genetic material.</li><li><b>Mitochondria</b>: release energy.</li></ul>" },
        { icon: "🌱", h: "Plant and animal cells", html: "<p>Plant cells have a <b>cell wall</b>, <b>chloroplasts</b> and a <b>large vacuole</b>; animal cells don't. Similar cells form a <b>tissue</b>, tissues form an <b>organ</b>, organs form a <b>system</b>. We see cells with a <b>microscope</b>.</p><p class=\"pg\">📄 Page 56</p>" }] }
  }, [
    [["وحدة البناء والوظيفة في الكائن الحي:", "الخلية", "النسيج|العضو|الجهاز", "{} وحدة البناء في الكائن الحي."], ["The unit of structure and function in living things:", "the cell", "the tissue|the organ|the system", "{} is the basic unit."]],
    [["الجزء الذي يحيط بالخلية وينظم دخول المواد:", "الغشاء الخلوي", "النواة|الفجوة|البلاستيدة", "{} ينظم دخول المواد."], ["The part around the cell that controls what enters:", "the cell membrane", "the nucleus|the vacuole|the chloroplast", "{} controls what enters."]],
    [["مركز التحكم في الخلية:", "النواة", "السيتوبلازم|الغشاء|الجدار", "{} مركز التحكم."], ["The control centre of the cell:", "the nucleus", "the cytoplasm|the membrane|the wall", "{} is the control centre."]],
    [["سائل هلامي توجد فيه مكونات الخلية:", "السيتوبلازم", "النواة|الجدار الخلوي|البلاستيدة", "{} سائل هلامي."], ["The jelly-like fluid holding the cell parts:", "cytoplasm", "nucleus|cell wall|chloroplast", "{} is jelly-like."]],
    [["العضية التي تنتج الطاقة:", "الميتوكوندريا", "البلاستيدة|الفجوة|الجدار", "تنتج {} الطاقة."], ["The organelle that releases energy:", "mitochondria", "chloroplast|vacuole|wall", "{} release energy."]],
    [["توجد في الخلية النباتية فقط:", "البلاستيدات الخضراء", "النواة|الغشاء الخلوي|السيتوبلازم", "{} في الخلية النباتية فقط."], ["Found only in plant cells:", "chloroplasts", "a nucleus|a membrane|cytoplasm", "{} are only in plant cells."]],
    [["يعطي الخلية النباتية شكلًا ثابتًا:", "الجدار الخلوي", "الغشاء الخلوي فقط|النواة|الميتوكوندريا", "{} يعطي شكلًا ثابتًا."], ["Gives a plant cell its fixed shape:", "the cell wall", "only the membrane|the nucleus|mitochondria", "{} gives a fixed shape."]],
    [["مجموعة خلايا متشابهة تؤدي وظيفة واحدة:", "النسيج", "العضو|الجهاز|الكائن", "{} مجموعة خلايا متشابهة."], ["A group of similar cells doing one job:", "a tissue", "an organ|a system|an organism", "{} is a group of similar cells."]],
    [["مجموعة أنسجة تعمل معًا:", "العضو", "الخلية|الجهاز فقط|النواة", "{} مجموعة أنسجة."], ["A group of tissues working together:", "an organ", "a cell|only a system|a nucleus", "{} is a group of tissues."]],
    [["مجموعة أعضاء تعمل معًا:", "الجهاز", "النسيج|الخلية|العضية", "{} مجموعة أعضاء."], ["A group of organs working together:", "a system", "a tissue|a cell|an organelle", "{} is a group of organs."]],
    [["القلب مثال على:", "عضو", "خلية|نسيج فقط|جهاز كامل", "القلب {}."], ["The heart is an example of:", "an organ", "a cell|only a tissue|a whole system", "The heart is {}."]],
    [["نرى الخلايا باستخدام:", "الميكروسكوب", "التلسكوب|العدسة اللاصقة|المرآة", "نرى الخلايا ب{}."], ["We see cells using a:", "microscope", "telescope|contact lens|mirror", "We see cells with a {}."]],
    [["العالم الذي رأى الخلايا لأول مرة في الفلين:", "روبرت هوك", "نيوتن|داروين|باستير", "رأى {} الخلايا أولًا."], ["The scientist who first saw cells in cork:", "Robert Hooke", "Newton|Darwin|Pasteur", "{} first saw cells."]],
    [["تحمل النواة:", "المادة الوراثية", "الطعام|الماء فقط|الهواء", "تحمل النواة {}."], ["The nucleus carries:", "genetic material", "food|only water|air", "The nucleus carries {}."]],
    [["الفجوة العصارية في الخلية النباتية:", "كبيرة", "صغيرة جدًا|غير موجودة|متعددة صغيرة دائمًا", "الفجوة في الخلية النباتية {}."], ["The vacuole in a plant cell is:", "large", "tiny|absent|always many small ones", "The vacuole is {}."]],
    [["البكتيريا كائن:", "وحيد الخلية", "عديد الخلايا|بلا خلايا|نباتي كبير", "البكتيريا {}."], ["Bacteria are:", "single-celled", "many-celled|without cells|large plants", "Bacteria are {}."]],
    [["الإنسان كائن:", "عديد الخلايا", "وحيد الخلية|بلا خلايا|خلية واحدة كبيرة", "الإنسان {}."], ["Humans are:", "multicellular", "single-celled|without cells|one big cell", "Humans are {}."]],
    [["تقوم البلاستيدات الخضراء بعملية:", "البناء الضوئي", "الهضم|التنفس فقط|الإخراج", "تقوم البلاستيدات ب{}."], ["Chloroplasts carry out:", "photosynthesis", "digestion|only respiration|excretion", "Chloroplasts carry out {}."]],
    [["الترتيب الصحيح من الأصغر للأكبر:", "خلية ← نسيج ← عضو ← جهاز", "عضو ← خلية ← جهاز ← نسيج|جهاز ← عضو ← نسيج ← خلية|نسيج ← خلية ← عضو ← جهاز", "الترتيب: {}."], ["The correct order from smallest:", "cell → tissue → organ → system", "organ → cell → system → tissue|system → organ → tissue → cell|tissue → cell → organ → system", "The order is {}."]],
    [["الخلية العصبية متخصصة في:", "نقل الإشارات", "نقل الأكسجين|البناء الضوئي|إفراز الإنزيمات فقط", "الخلية العصبية تنقل {}."], ["A nerve cell is specialised for:", "carrying signals", "carrying oxygen|photosynthesis|only making enzymes", "A nerve cell carries {}."]],
    [["خلايا الدم الحمراء تنقل:", "الأكسجين", "الإشارات العصبية|الطعام المهضوم فقط|الصوت", "تنقل خلايا الدم الحمراء {}."], ["Red blood cells carry:", "oxygen", "nerve signals|only digested food|sound", "Red blood cells carry {}."]],
    [["توجد في الخلية الحيوانية والنباتية معًا:", "النواة والغشاء الخلوي", "الجدار الخلوي|البلاستيدات|الفجوة الكبيرة", "في الخليتين {}."], ["Found in both plant and animal cells:", "the nucleus and membrane", "a cell wall|chloroplasts|a large vacuole", "Both have {}."]]
  ], [
    [["الخلية", "وحدة البناء والوظيفة في الكائن الحي"], ["cell", "the basic unit of living things"]],
    [["النواة", "مركز التحكم في الخلية"], ["nucleus", "the control centre of the cell"]],
    [["النسيج", "مجموعة خلايا متشابهة"], ["tissue", "a group of similar cells"]],
    [["العضو", "مجموعة أنسجة تعمل معًا"], ["organ", "a group of tissues working together"]],
    [["البلاستيدة الخضراء", "عضية البناء الضوئي"], ["chloroplast", "the organelle for photosynthesis"]]
  ]);

  // ===== 3-2 الصفات العامة للكائنات الحية =====
  lesson(2, {
    ar: { title: "الصفات العامة للكائنات الحية", intro: "كيف نفرق بين الكائن الحي والشيء غير الحي؟ هناك صفات مشتركة بين كل الكائنات الحية! 🌿🐞",
      sections: [{ icon: "🌿", h: "الصفات المشتركة", html: "<ol><li><b>التغذية</b>: ذاتية (النبات) أو غير ذاتية (الحيوان).</li><li><b>التنفس</b>: إطلاق الطاقة من الغذاء.</li><li><b>الإخراج</b>: التخلص من الفضلات.</li><li><b>النمو</b>: الزيادة في الحجم.</li><li><b>الحركة</b>.</li><li><b>الإحساس والاستجابة</b> للمؤثرات.</li><li><b>التكاثر</b>: إنتاج أفراد جديدة.</li></ol>" },
        { icon: "🔬", h: "التصنيف", html: "<p>تتكون كل الكائنات الحية من خلايا. يصنف العلماء الكائنات إلى ممالك مثل: <b>النباتات</b> و<b>الحيوانات</b> و<b>الفطريات</b> (مثل عيش الغراب وفطر الخبز) و<b>البكتيريا</b> و<b>الطلائعيات</b> (مثل البراميسيوم والأميبا).</p><p class=\"pg\">📄 صفحة ٦٤</p>" }] },
    en: { title: "Characteristics of living things", intro: "How do we tell living from non-living things? All living things share some characteristics! 🌿🐞",
      sections: [{ icon: "🌿", h: "Shared characteristics", html: "<ol><li><b>Nutrition</b>: making food (plants) or eating it (animals).</li><li><b>Respiration</b>: releasing energy from food.</li><li><b>Excretion</b>: getting rid of waste.</li><li><b>Growth</b>: getting bigger.</li><li><b>Movement</b>.</li><li><b>Sensitivity</b>: responding to stimuli.</li><li><b>Reproduction</b>: making new individuals.</li></ol>" },
        { icon: "🔬", h: "Classification", html: "<p>All living things are made of cells. Scientists group them into kingdoms such as <b>plants</b>, <b>animals</b>, <b>fungi</b> (mushrooms, bread mould), <b>bacteria</b> and <b>protists</b> (paramecium, amoeba).</p><p class=\"pg\">📄 Page 64</p>" }] }
  }, [
    [["إنتاج أفراد جديدة من نفس النوع:", "التكاثر", "النمو|الإخراج|التنفس", "إنتاج أفراد جديدة يسمى {}."], ["Making new individuals of the same kind:", "reproduction", "growth|excretion|respiration", "Making new individuals is {}."]],
    [["التخلص من الفضلات:", "الإخراج", "التغذية|التكاثر|الحركة", "التخلص من الفضلات يسمى {}."], ["Getting rid of waste:", "excretion", "nutrition|reproduction|movement", "Getting rid of waste is {}."]],
    [["إطلاق الطاقة من الغذاء:", "التنفس", "الإخراج|النمو|الإحساس", "إطلاق الطاقة يسمى {}."], ["Releasing energy from food:", "respiration", "excretion|growth|sensitivity", "Releasing energy is {}."]],
    [["الزيادة في حجم الكائن:", "النمو", "التكاثر|الحركة|الإخراج", "الزيادة في الحجم تسمى {}."], ["Getting bigger:", "growth", "reproduction|movement|excretion", "Getting bigger is {}."]],
    [["الاستجابة للمؤثرات مثل الضوء والصوت:", "الإحساس", "الإخراج|التغذية|التكاثر", "الاستجابة للمؤثرات تسمى {}."], ["Responding to things like light and sound:", "sensitivity", "excretion|nutrition|reproduction", "Responding is {}."]],
    [["النبات تغذيته:", "ذاتية", "غير ذاتية|معدومة|من الحيوانات فقط", "تغذية النبات {}."], ["Plants' nutrition is:", "autotrophic (they make food)", "heterotrophic|none|only from animals", "Plant nutrition is {}."]],
    [["الحيوان تغذيته:", "غير ذاتية", "ذاتية|بالبناء الضوئي|معدومة", "تغذية الحيوان {}."], ["Animals' nutrition is:", "heterotrophic (they eat food)", "autotrophic|by photosynthesis|none", "Animal nutrition is {}."]],
    [["تتكون كل الكائنات الحية من:", "خلايا", "حجارة|معادن فقط|ماء فقط", "تتكون الكائنات الحية من {}."], ["All living things are made of:", "cells", "stones|only metals|only water", "Living things are made of {}."]],
    [["من الفطريات:", "عيش الغراب", "البراميسيوم|النخيل|السمك", "{} من الفطريات."], ["A fungus:", "a mushroom", "paramecium|a palm tree|a fish", "{} is a fungus."]],
    [["من الطلائعيات:", "البراميسيوم", "عيش الغراب|القطة|الصنوبر", "{} من الطلائعيات."], ["A protist:", "paramecium", "a mushroom|a cat|a pine", "{} is a protist."]],
    [["انحناء النبات نحو الضوء مثال على:", "الإحساس والاستجابة", "الإخراج|التكاثر فقط|التنفس فقط", "انحناء النبات نحو الضوء {}."], ["A plant bending towards light shows:", "sensitivity", "excretion|only reproduction|only respiration", "Bending to light shows {}."]],
    [["السيارة تتحرك وتستهلك وقودًا لكنها ليست كائنًا حيًا لأنها:", "لا تنمو ولا تتكاثر", "لا تتحرك|ليس لها لون|ثقيلة", "السيارة ليست حية لأنها {}."], ["A car moves and uses fuel but isn't alive because it:", "doesn't grow or reproduce", "doesn't move|has no colour|is heavy", "A car isn't alive because it {}."]],
    [["يتخلص النبات من الأكسجين الزائد عبر:", "الثغور", "الجذور|الأزهار|الثمار", "يخرج الأكسجين من {}."], ["A plant gives off extra oxygen through its:", "stomata", "roots|flowers|fruits", "Oxygen leaves through the {}."]],
    [["الحيوان الذي ينمو من صغير إلى كبير يدل على صفة:", "النمو", "الإخراج|الإحساس|التنفس", "يدل ذلك على {}."], ["An animal growing from young to adult shows:", "growth", "excretion|sensitivity|respiration", "This shows {}."]],
    [["من أمثلة الإخراج في الإنسان:", "العرق والبول", "الأكل|المشي|النوم", "من الإخراج {}."], ["An example of excretion in humans:", "sweat and urine", "eating|walking|sleeping", "Excretion includes {}."]],
    [["البكتيريا كائنات:", "دقيقة وحيدة الخلية", "عملاقة|بلا خلايا|نباتات زهرية", "البكتيريا {}."], ["Bacteria are:", "tiny single-celled organisms", "giants|cell-less|flowering plants", "Bacteria are {}."]],
    [["تقسيم الكائنات الحية إلى مجموعات يسمى:", "التصنيف", "التكاثر|التنفس|الهضم", "تقسيم الكائنات يسمى {}."], ["Grouping living things is called:", "classification", "reproduction|respiration|digestion", "Grouping living things is {}."]],
    [["تقوم النباتات بالحركة عن طريق:", "نمو أجزائها نحو المؤثر", "المشي|الطيران|السباحة", "تتحرك النباتات ب{}."], ["Plants move by:", "growing parts towards a stimulus", "walking|flying|swimming", "Plants move by {}."]],
    [["الأميبا تتحرك بواسطة:", "الأقدام الكاذبة", "الأجنحة|الأرجل الحقيقية|الزعانف", "تتحرك الأميبا ب{}."], ["An amoeba moves using:", "false feet", "wings|real legs|fins", "An amoeba uses {}."]],
    [["البراميسيوم يتحرك بواسطة:", "الأهداب", "الأقدام الكاذبة|الأجنحة|العجلات", "يتحرك البراميسيوم ب{}."], ["Paramecium moves using:", "cilia", "false feet|wings|wheels", "Paramecium uses {}."]],
    [["الصفة التي تحافظ على نوع الكائن من الانقراض:", "التكاثر", "الإخراج|النمو|الإحساس", "يحافظ {} على النوع."], ["The characteristic that stops a species dying out:", "reproduction", "excretion|growth|sensitivity", "{} keeps a species going."]],
    [["الحجر ليس كائنًا حيًا لأنه:", "لا يتغذى ولا يتنفس ولا يتكاثر", "صلب|ثقيل|لونه رمادي", "الحجر ليس حيًا لأنه {}."], ["A rock isn't living because it:", "doesn't feed, respire or reproduce", "is hard|is heavy|is grey", "A rock isn't living because it {}."]]
  ], [
    [["التغذية", "حصول الكائن على الغذاء"], ["nutrition", "getting food"]],
    [["التنفس", "إطلاق الطاقة من الغذاء"], ["respiration", "releasing energy from food"]],
    [["الإخراج", "التخلص من الفضلات"], ["excretion", "getting rid of waste"]],
    [["التكاثر", "إنتاج أفراد جديدة"], ["reproduction", "making new individuals"]],
    [["التصنيف", "تقسيم الكائنات إلى مجموعات"], ["classification", "grouping living things"]]
  ]);

  // ===== 3-3 الميكروبات =====
  lesson(3, {
    ar: { title: "الميكروبات", intro: "كائنات لا نراها إلا بالميكروسكوب، بعضها مفيد وبعضها يسبب الأمراض! 🦠",
      sections: [{ icon: "🦠", h: "أنواع الميكروبات", html: "<ul><li><b>البكتيريا</b>: وحيدة الخلية، منها النافع (الزبادي، تثبيت النيتروجين) والضار (الكوليرا، التيفود).</li><li><b>الفطريات الدقيقة</b>: مثل الخميرة (الخبز) وفطر البنسيليوم (المضاد الحيوي البنسلين).</li><li><b>الفيروسات</b>: أصغر الميكروبات، لا تتكاثر إلا داخل خلية حية، تسبب الإنفلونزا ونزلات البرد.</li></ul>" },
        { icon: "🧼", h: "الوقاية", html: "<p>نتقي الميكروبات الضارة بـ: غسل اليدين بالماء والصابون، طهي الطعام جيدًا، حفظه في الثلاجة، والتطعيم. اكتشف <b>ألكسندر فلمنج</b> البنسلين، واخترع <b>لويس باستير</b> طريقة البسترة.</p><p class=\"pg\">📄 صفحة ٧٢</p>" }] },
    en: { title: "Microbes", intro: "Living things we can only see with a microscope: some help us and some cause disease! 🦠",
      sections: [{ icon: "🦠", h: "Kinds of microbes", html: "<ul><li><b>Bacteria</b>: single-celled; some are useful (yoghurt, fixing nitrogen) and some harmful (cholera, typhoid).</li><li><b>Microscopic fungi</b>: yeast (bread) and Penicillium (the antibiotic penicillin).</li><li><b>Viruses</b>: the smallest microbes; they reproduce only inside living cells and cause flu and colds.</li></ul>" },
        { icon: "🧼", h: "Prevention", html: "<p>Protect yourself by washing hands with soap, cooking food well, keeping it in the fridge and getting vaccinated. <b>Alexander Fleming</b> discovered penicillin; <b>Louis Pasteur</b> invented pasteurisation.</p><p class=\"pg\">📄 Page 72</p>" }] }
  }, [
    [["كائنات دقيقة لا ترى إلا بالميكروسكوب:", "الميكروبات", "الطيور|الأسماك|الأشجار", "{} لا ترى إلا بالميكروسكوب."], ["Tiny living things seen only with a microscope:", "microbes", "birds|fish|trees", "{} need a microscope to be seen."]],
    [["أصغر الميكروبات:", "الفيروسات", "البكتيريا|الفطريات|الطحالب", "أصغر الميكروبات {}."], ["The smallest microbes:", "viruses", "bacteria|fungi|algae", "The smallest microbes are {}."]],
    [["الفيروس لا يتكاثر إلا:", "داخل خلية حية", "في الهواء|في الماء النقي|على الحجارة", "يتكاثر الفيروس {}."], ["A virus can only reproduce:", "inside a living cell", "in the air|in pure water|on stones", "A virus reproduces {}."]],
    [["بكتيريا مفيدة تستخدم في صناعة:", "الزبادي", "البلاستيك|الحديد|الزجاج", "تستخدم البكتيريا في صناعة {}."], ["Useful bacteria are used to make:", "yoghurt", "plastic|iron|glass", "Bacteria are used to make {}."]],
    [["فطر يستخدم في صناعة الخبز:", "الخميرة", "البنسيليوم|عيش الغراب السام|العفن الأسود", "{} تستخدم في الخبز."], ["A fungus used in bread making:", "yeast", "Penicillium|poisonous mushroom|black mould", "{} is used in bread."]],
    [["المضاد الحيوي المستخرج من فطر البنسيليوم:", "البنسلين", "الأسبرين|الإنسولين|الفيتامين", "يستخرج {} من البنسيليوم."], ["The antibiotic from the Penicillium fungus:", "penicillin", "aspirin|insulin|a vitamin", "{} comes from Penicillium."]],
    [["العالم الذي اكتشف البنسلين:", "ألكسندر فلمنج", "لويس باستير|نيوتن|داروين", "اكتشف {} البنسلين."], ["The scientist who discovered penicillin:", "Alexander Fleming", "Louis Pasteur|Newton|Darwin", "{} discovered penicillin."]],
    [["العالم الذي اخترع البسترة:", "لويس باستير", "فلمنج|روبرت هوك|أديسون", "اخترع {} البسترة."], ["The scientist who invented pasteurisation:", "Louis Pasteur", "Fleming|Robert Hooke|Edison", "{} invented pasteurisation."]],
    [["مرض تسببه البكتيريا:", "الكوليرا", "الإنفلونزا|نزلة البرد|الحصبة", "{} مرض بكتيري."], ["A disease caused by bacteria:", "cholera", "flu|a cold|measles", "{} is caused by bacteria."]],
    [["مرض يسببه الفيروس:", "الإنفلونزا", "الكوليرا|التيفود|السل", "{} مرض فيروسي."], ["A disease caused by a virus:", "flu", "cholera|typhoid|tuberculosis", "{} is caused by a virus."]],
    [["المضادات الحيوية تقضي على:", "البكتيريا", "الفيروسات|الفيتامينات|الخلايا السليمة", "المضادات الحيوية تقضي على {}."], ["Antibiotics kill:", "bacteria", "viruses|vitamins|healthy cells", "Antibiotics kill {}."]],
    [["من طرق الوقاية من الميكروبات:", "غسل اليدين بالماء والصابون", "ترك الطعام مكشوفًا|شرب ماء غير نظيف|السعال دون تغطية الفم", "من الوقاية {}."], ["A way to protect against microbes:", "washing hands with soap", "leaving food uncovered|drinking dirty water|coughing without covering", "One way is {}."]],
    [["حفظ الطعام في الثلاجة يبطئ:", "نمو الميكروبات", "نضج الفاكهة فقط|تبريد الهواء|ذوبان الثلج", "الثلاجة تبطئ {}."], ["Keeping food in the fridge slows down:", "microbe growth", "only fruit ripening|cooling air|ice melting", "The fridge slows {}."]],
    [["التطعيم يحمي الجسم من:", "الأمراض المعدية", "النمو|الطعام|الرياضة", "التطعيم يحمي من {}."], ["Vaccination protects us from:", "infectious diseases", "growing|food|exercise", "Vaccines protect from {}."]],
    [["بكتيريا العقد الجذرية في البقوليات تفيد في:", "تثبيت النيتروجين في التربة", "قتل النبات|تلوين الأزهار|إنتاج الملح", "تفيد في {}."], ["Root-nodule bacteria in beans help by:", "fixing nitrogen in the soil", "killing the plant|colouring flowers|making salt", "They help by {}."]],
    [["الميكروبات المحللة تفيد البيئة لأنها:", "تحلل بقايا الكائنات وتعيدها للتربة", "تلوث الماء|تقتل النباتات|تصنع البلاستيك", "المحللات {}."], ["Decomposer microbes help the environment because they:", "break down dead remains back into the soil", "pollute water|kill plants|make plastic", "Decomposers {}."]],
    [["تعفن الخبز سببه:", "فطر عفن الخبز", "البكتيريا النافعة فقط|الفيروسات|الملح", "تعفن الخبز سببه {}."], ["Bread going mouldy is caused by:", "bread mould fungus", "only useful bacteria|viruses|salt", "Mouldy bread is caused by {}."]],
    [["البسترة هي تسخين اللبن ثم:", "تبريده سريعًا لقتل الميكروبات", "تركه في الشمس|إضافة سكر فقط|تجميده سنة", "البسترة تسخين ثم {}."], ["Pasteurisation heats milk then:", "cools it quickly to kill microbes", "leaves it in the sun|only adds sugar|freezes it for a year", "Pasteurisation heats then {}."]],
    [["تغطية الفم عند السعال يمنع:", "انتشار الميكروبات", "التنفس|الكلام|النوم", "تغطية الفم تمنع {}."], ["Covering your mouth when you cough stops:", "microbes spreading", "breathing|talking|sleeping", "It stops {}."]],
    [["المضادات الحيوية لا تعالج:", "الأمراض الفيروسية", "الأمراض البكتيرية|الالتهابات البكتيرية|الكوليرا", "المضادات الحيوية لا تعالج {}."], ["Antibiotics do not cure:", "viral diseases", "bacterial diseases|bacterial infections|cholera", "Antibiotics don't cure {}."]],
    [["البكتيريا تتكاثر بسرعة في:", "الدفء والرطوبة", "البرودة الشديدة|الجفاف التام|الملح الكثير", "تتكاثر البكتيريا في {}."], ["Bacteria multiply fast in:", "warm, damp conditions", "freezing cold|complete dryness|lots of salt", "Bacteria multiply in {}."]],
    [["الميكروبات:", "منها النافع ومنها الضار", "كلها ضارة|كلها نافعة|غير موجودة", "الميكروبات {}."], ["Microbes are:", "some useful, some harmful", "all harmful|all useful|not real", "Microbes are {}."]]
  ], [
    [["الميكروب", "كائن دقيق لا يرى إلا بالميكروسكوب"], ["microbe", "a tiny living thing seen with a microscope"]],
    [["الفيروس", "أصغر الميكروبات ويتكاثر داخل الخلايا"], ["virus", "the smallest microbe; reproduces inside cells"]],
    [["المضاد الحيوي", "دواء يقضي على البكتيريا"], ["antibiotic", "a medicine that kills bacteria"]],
    [["البسترة", "تسخين ثم تبريد سريع لقتل الميكروبات"], ["pasteurisation", "heating then cooling fast to kill microbes"]],
    [["التطعيم", "وقاية من الأمراض المعدية"], ["vaccination", "protection against infectious disease"]]
  ]);
})();
