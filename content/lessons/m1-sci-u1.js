/* m1 (prep 1) science + science_en - unit 1 (built by tools/sciasm7.ps1) */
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
  const CH = 1;
  // ===== 1-1 تركيب الذرة =====
  lesson(1, {
    ar: { title: "تركيب الذرة", intro: "كل المواد تتكون من ذرات صغيرة جدًا، والذرة نفسها تتكون من جسيمات أصغر! ⚛️",
      sections: [{ icon: "⚛️", h: "مكونات الذرة", html: "<ul><li><b>النواة</b> في المركز، وتحتوي على <b>البروتونات</b> (موجبة الشحنة) و<b>النيوترونات</b> (متعادلة).</li><li><b>الإلكترونات</b> (سالبة الشحنة) تدور حول النواة في <b>مستويات الطاقة</b>.</li><li>الذرة متعادلة كهربيًا: عدد البروتونات = عدد الإلكترونات.</li></ul>" },
        { icon: "🔢", h: "العدد الذري والعدد الكتلي", html: "<p><b>العدد الذري</b> = عدد البروتونات. <b>العدد الكتلي</b> = البروتونات + النيوترونات.</p><p>مثال: الصوديوم ₁₁Na²³ ← 11 بروتونًا و 11 إلكترونًا و 12 نيوترونًا.</p><p>تتسع مستويات الطاقة: الأول 2، الثاني 8، الثالث 18 إلكترونًا.</p><p class=\"pg\">📄 صفحة ٢</p>" }] },
    en: { title: "The structure of the atom", intro: "All matter is made of tiny atoms, and each atom is made of even smaller particles! ⚛️",
      sections: [{ icon: "⚛️", h: "Parts of the atom", html: "<ul><li>The <b>nucleus</b> is in the centre and contains <b>protons</b> (positive) and <b>neutrons</b> (neutral).</li><li><b>Electrons</b> (negative) move around the nucleus in <b>energy levels</b>.</li><li>An atom is electrically neutral: protons = electrons.</li></ul>" },
        { icon: "🔢", h: "Atomic number and mass number", html: "<p><b>Atomic number</b> = number of protons. <b>Mass number</b> = protons + neutrons.</p><p>Example: sodium ₁₁Na²³ → 11 protons, 11 electrons and 12 neutrons.</p><p>Energy levels hold: 1st 2, 2nd 8, 3rd 18 electrons.</p><p class=\"pg\">📄 Page 2</p>" }] }
  }, [
    [["الجزء الموجود في مركز الذرة:", "النواة", "الإلكترون|مستوى الطاقة|الغلاف", "يوجد في مركز الذرة {}."], ["The part at the centre of the atom:", "the nucleus", "an electron|an energy level|the shell", "At the centre of the atom is {}."]],
    [["جسيم موجب الشحنة في النواة:", "البروتون", "الإلكترون|النيوترون|الفوتون", "{} موجب الشحنة."], ["A positive particle in the nucleus:", "proton", "electron|neutron|photon", "A {} is positive."]],
    [["جسيم متعادل الشحنة في النواة:", "النيوترون", "البروتون|الإلكترون|الأيون", "{} متعادل الشحنة."], ["A neutral particle in the nucleus:", "neutron", "proton|electron|ion", "A {} is neutral."]],
    [["جسيم سالب الشحنة يدور حول النواة:", "الإلكترون", "البروتون|النيوترون|النواة", "{} سالب الشحنة."], ["A negative particle moving around the nucleus:", "electron", "proton|neutron|nucleus", "An {} is negative."]],
    [["تدور الإلكترونات حول النواة في:", "مستويات الطاقة", "داخل البروتونات|خارج المادة|النواة نفسها", "تدور الإلكترونات في {}."], ["Electrons move around the nucleus in:", "energy levels", "inside protons|outside matter|the nucleus itself", "Electrons move in {}."]],
    [["العدد الذري يساوي عدد:", "البروتونات", "النيوترونات|البروتونات والنيوترونات|المستويات", "العدد الذري = عدد {}."], ["The atomic number equals the number of:", "protons", "neutrons|protons and neutrons|levels", "Atomic number = number of {}."]],
    [["العدد الكتلي يساوي:", "البروتونات + النيوترونات", "البروتونات فقط|الإلكترونات فقط|النيوترونات فقط", "العدد الكتلي = {}."], ["The mass number equals:", "protons + neutrons", "protons only|electrons only|neutrons only", "Mass number = {}."]],
    [["الذرة متعادلة كهربيًا لأن عدد البروتونات يساوي عدد:", "الإلكترونات", "النيوترونات|المستويات|الذرات", "الذرة متعادلة لأن البروتونات = {}."], ["An atom is neutral because the number of protons equals the number of:", "electrons", "neutrons|levels|atoms", "An atom is neutral because protons = {}."]],
    [["أقصى عدد إلكترونات في المستوى الأول:", "2", "8|18|32", "يتسع المستوى الأول لـ {} إلكترون."], ["The most electrons the first level holds:", "2", "8|18|32", "The first level holds {} electrons."]],
    [["أقصى عدد إلكترونات في المستوى الثاني:", "8", "2|18|10", "يتسع المستوى الثاني لـ {} إلكترونات."], ["The most electrons the second level holds:", "8", "2|18|10", "The second level holds {} electrons."]],
    [["عدد النيوترونات في ذرة صوديوم ₁₁Na²³:", "12", "11|23|34", "في الصوديوم {} نيوترونًا."], ["The number of neutrons in ₁₁Na²³:", "12", "11|23|34", "Sodium has {} neutrons."]],
    [["ذرة عددها الذري 8 تحتوي على إلكترونات عددها:", "8", "16|4|2", "ذرة عددها الذري 8 بها {} إلكترونات."], ["An atom with atomic number 8 has this many electrons:", "8", "16|4|2", "Atomic number 8 means {} electrons."]],
    [["توزيع إلكترونات ذرة عددها الذري 11:", "2 ، 8 ، 1", "2 ، 9|8 ، 3|1 ، 8 ، 2", "توزيع إلكترونات الصوديوم {}."], ["The electron arrangement of atomic number 11:", "2, 8, 1", "2, 9|8, 3|1, 8, 2", "Atomic number 11: {}."]],
    [["توزيع إلكترونات ذرة عددها الذري 6:", "2 ، 4", "6|4 ، 2|2 ، 2 ، 2", "توزيع إلكترونات الكربون {}."], ["The electron arrangement of atomic number 6:", "2, 4", "6|4, 2|2, 2, 2", "Atomic number 6: {}."]],
    [["معظم كتلة الذرة تتركز في:", "النواة", "الإلكترونات|المستويات الخارجية|الفراغ", "تتركز كتلة الذرة في {}."], ["Most of an atom's mass is in the:", "nucleus", "electrons|outer levels|empty space", "Most of the mass is in the {}."]],
    [["معظم حجم الذرة:", "فراغ", "نواة|بروتونات|نيوترونات", "معظم حجم الذرة {}."], ["Most of an atom's volume is:", "empty space", "nucleus|protons|neutrons", "Most of an atom is {}."]],
    [["المادة تتكون من دقائق صغيرة جدًا تسمى:", "الذرات", "الخلايا|البلورات الكبيرة|القطرات", "تتكون المادة من {}."], ["Matter is made of tiny particles called:", "atoms", "cells|large crystals|drops", "Matter is made of {}."]],
    [["العالم الذي قال إن المادة تتكون من أجزاء صغيرة لا تتجزأ سماها «ذرات»:", "ديموقريطس", "نيوتن|أينشتاين|أرخميدس", "قال {} إن المادة تتكون من ذرات."], ["The thinker who first said matter is made of tiny uncuttable parts called atoms:", "Democritus", "Newton|Einstein|Archimedes", "{} first named atoms."]],
    [["العالم الذي اكتشف الإلكترون:", "طومسون", "رذرفورد|بور|دالتون", "اكتشف {} الإلكترون."], ["The scientist who discovered the electron:", "Thomson", "Rutherford|Bohr|Dalton", "{} discovered the electron."]],
    [["العالم الذي اكتشف النواة بتجربة رقائق الذهب:", "رذرفورد", "طومسون|بور|ديموقريطس", "اكتشف {} النواة."], ["The scientist who discovered the nucleus with gold foil:", "Rutherford", "Thomson|Bohr|Democritus", "{} discovered the nucleus."]],
    [["العالم الذي اقترح مستويات الطاقة للإلكترونات:", "بور", "طومسون|دالتون|نيوتن", "اقترح {} مستويات الطاقة."], ["The scientist who suggested electron energy levels:", "Bohr", "Thomson|Dalton|Newton", "{} suggested energy levels."]],
    [["ذرة بها 17 بروتونًا و 18 نيوترونًا، عددها الكتلي:", "35", "17|18|1", "العدد الكتلي {}."], ["An atom with 17 protons and 18 neutrons has mass number:", "35", "17|18|1", "The mass number is {}."]]
  ], [
    [["الذرة", "أصغر جزء من العنصر"], ["atom", "the smallest part of an element"]],
    [["النواة", "مركز الذرة وبها البروتونات والنيوترونات"], ["nucleus", "the centre of the atom with protons and neutrons"]],
    [["الإلكترون", "جسيم سالب يدور حول النواة"], ["electron", "a negative particle around the nucleus"]],
    [["العدد الذري", "عدد البروتونات في النواة"], ["atomic number", "the number of protons"]],
    [["العدد الكتلي", "مجموع البروتونات والنيوترونات"], ["mass number", "protons + neutrons"]]
  ]);

  // ===== 1-2 الجدول الدوري =====
  lesson(2, {
    ar: { title: "الجدول الدوري لتصنيف العناصر", intro: "رتّب العلماء العناصر في جدول ذكي يساعدنا على معرفة خواصها: الجدول الدوري! 🧪",
      sections: [{ icon: "🧪", h: "تنظيم الجدول", html: "<ul><li>رتب <b>مندليف</b> العناصر حسب الكتلة الذرية، ثم رُتبت حديثًا حسب <b>العدد الذري</b> (موزلي).</li><li><b>الدورات</b>: صفوف أفقية (7 دورات)، رقم الدورة = عدد مستويات الطاقة.</li><li><b>المجموعات</b>: أعمدة رأسية (18 مجموعة)، العناصر في المجموعة الواحدة لها خواص متشابهة.</li></ul>" },
        { icon: "🔤", h: "أنواع العناصر", html: "<p><b>الفلزات</b> (يسار الجدول): لامعة موصلة للحرارة والكهرباء مثل الحديد والنحاس. <b>اللافلزات</b> (يمين الجدول) مثل الأكسجين والكربون. <b>أشباه الفلزات</b> مثل السيليكون. <b>الغازات النبيلة</b> (المجموعة 18) خاملة مثل الهيليوم والنيون.</p><p>رمز العنصر: H هيدروجين، O أكسجين، C كربون، N نيتروجين، Na صوديوم، Fe حديد.</p><p class=\"pg\">📄 صفحة ١٠</p>" }] },
    en: { title: "The periodic table", intro: "Scientists arranged the elements in a clever table that helps us know their properties: the periodic table! 🧪",
      sections: [{ icon: "🧪", h: "How it is organised", html: "<ul><li><b>Mendeleev</b> arranged elements by atomic mass; today they are arranged by <b>atomic number</b> (Moseley).</li><li><b>Periods</b>: horizontal rows (7); the period number = the number of energy levels.</li><li><b>Groups</b>: vertical columns (18); elements in a group have similar properties.</li></ul>" },
        { icon: "🔤", h: "Kinds of elements", html: "<p><b>Metals</b> (left side): shiny, conduct heat and electricity, e.g. iron and copper. <b>Non-metals</b> (right side), e.g. oxygen and carbon. <b>Metalloids</b>, e.g. silicon. <b>Noble gases</b> (group 18) are unreactive, e.g. helium and neon.</p><p>Symbols: H hydrogen, O oxygen, C carbon, N nitrogen, Na sodium, Fe iron.</p><p class=\"pg\">📄 Page 10</p>" }] }
  }, [
    [["العالم الذي رتب العناصر حسب الكتلة الذرية:", "مندليف", "موزلي|نيوتن|بور", "رتب {} العناصر حسب الكتلة الذرية."], ["The scientist who arranged elements by atomic mass:", "Mendeleev", "Moseley|Newton|Bohr", "{} arranged elements by mass."]],
    [["الجدول الدوري الحديث مرتب حسب:", "العدد الذري", "الكتلة|اللون|الحالة", "الجدول الحديث مرتب حسب {}."], ["The modern periodic table is arranged by:", "atomic number", "mass|colour|state", "The modern table is arranged by {}."]],
    [["الصفوف الأفقية في الجدول الدوري:", "الدورات", "المجموعات|الفئات|الأعمدة", "الصفوف الأفقية تسمى {}."], ["The horizontal rows of the periodic table are:", "periods", "groups|blocks|columns", "Horizontal rows are {}."]],
    [["الأعمدة الرأسية في الجدول الدوري:", "المجموعات", "الدورات|الصفوف|السلاسل", "الأعمدة الرأسية تسمى {}."], ["The vertical columns are:", "groups", "periods|rows|chains", "Vertical columns are {}."]],
    [["عدد الدورات في الجدول الدوري:", "7", "18|8|10", "عدد الدورات {}."], ["The number of periods:", "7", "18|8|10", "There are {} periods."]],
    [["عدد المجموعات في الجدول الدوري:", "18", "7|8|12", "عدد المجموعات {}."], ["The number of groups:", "18", "7|8|12", "There are {} groups."]],
    [["رقم الدورة يساوي عدد:", "مستويات الطاقة", "البروتونات|النيوترونات|إلكترونات المستوى الأخير", "رقم الدورة = عدد {}."], ["The period number equals the number of:", "energy levels", "protons|neutrons|outer electrons", "Period number = number of {}."]],
    [["العناصر في المجموعة الواحدة لها خواص:", "متشابهة", "متضادة|لا علاقة بينها|عشوائية", "عناصر المجموعة لها خواص {}."], ["Elements in the same group have properties that are:", "similar", "opposite|unrelated|random", "Group elements have {} properties."]],
    [["تقع الفلزات في الجدول الدوري على:", "اليسار", "اليمين|الأعلى فقط|خارج الجدول", "تقع الفلزات على {}."], ["Metals are on the ___ of the table:", "left", "right|top only|outside", "Metals are on the {}."]],
    [["تقع اللافلزات في الجدول الدوري على:", "اليمين", "اليسار|المنتصف فقط|الأسفل فقط", "تقع اللافلزات على {}."], ["Non-metals are on the ___ of the table:", "right", "left|middle only|bottom only", "Non-metals are on the {}."]],
    [["من صفات الفلزات:", "جيدة التوصيل للكهرباء", "رديئة التوصيل دائمًا|هشة دائمًا|غازية دائمًا", "الفلزات {}."], ["A property of metals:", "good conductors of electricity", "always poor conductors|always brittle|always gases", "Metals are {}."]],
    [["الغازات النبيلة توجد في المجموعة:", "18", "1|2|17", "الغازات النبيلة في المجموعة {}."], ["Noble gases are in group:", "18", "1|2|17", "Noble gases are in group {}."]],
    [["من الغازات النبيلة:", "الهيليوم", "الأكسجين|الهيدروجين|النيتروجين", "{} من الغازات النبيلة."], ["A noble gas:", "helium", "oxygen|hydrogen|nitrogen", "{} is a noble gas."]],
    [["رمز عنصر الأكسجين:", "O", "Ox|Og|K", "رمز الأكسجين {}."], ["The symbol of oxygen:", "O", "Ox|Og|K", "Oxygen's symbol is {}."]],
    [["رمز عنصر الصوديوم:", "Na", "S|So|N", "رمز الصوديوم {}."], ["The symbol of sodium:", "Na", "S|So|N", "Sodium's symbol is {}."]],
    [["رمز عنصر الحديد:", "Fe", "I|Ir|F", "رمز الحديد {}."], ["The symbol of iron:", "Fe", "I|Ir|F", "Iron's symbol is {}."]],
    [["رمز عنصر الكربون:", "C", "Ca|Co|K", "رمز الكربون {}."], ["The symbol of carbon:", "C", "Ca|Co|K", "Carbon's symbol is {}."]],
    [["رمز عنصر النيتروجين:", "N", "Ni|Na|Ne", "رمز النيتروجين {}."], ["The symbol of nitrogen:", "N", "Ni|Na|Ne", "Nitrogen's symbol is {}."]],
    [["من أشباه الفلزات:", "السيليكون", "الحديد|الأكسجين|النحاس", "{} من أشباه الفلزات."], ["A metalloid:", "silicon", "iron|oxygen|copper", "{} is a metalloid."]],
    [["عنصر عدده الذري 11 يقع في الدورة:", "الثالثة", "الأولى|الثانية|الرابعة", "العنصر 11 في الدورة {}."], ["An element with atomic number 11 is in period:", "3", "1|2|4", "Element 11 is in period {}."]],
    [["العالم الذي رتب العناصر حسب العدد الذري:", "موزلي", "مندليف|دالتون|رذرفورد", "رتب {} العناصر حسب العدد الذري."], ["The scientist who arranged elements by atomic number:", "Moseley", "Mendeleev|Dalton|Rutherford", "{} used atomic number."]],
    [["الغازات النبيلة عناصر:", "خاملة لا تتفاعل بسهولة", "نشيطة جدًا|فلزية لامعة|صلبة دائمًا", "الغازات النبيلة {}."], ["Noble gases are:", "unreactive", "very reactive|shiny metals|always solid", "Noble gases are {}."]]
  ], [
    [["الجدول الدوري", "جدول ترتيب العناصر حسب العدد الذري"], ["periodic table", "a table of elements ordered by atomic number"]],
    [["الدورة", "صف أفقي في الجدول الدوري"], ["period", "a horizontal row"]],
    [["المجموعة", "عمود رأسي في الجدول الدوري"], ["group", "a vertical column"]],
    [["الفلزات", "عناصر لامعة موصلة للكهرباء"], ["metals", "shiny elements that conduct electricity"]],
    [["الغازات النبيلة", "عناصر خاملة في المجموعة 18"], ["noble gases", "unreactive elements in group 18"]]
  ]);

  // ===== 1-3 المادة وخصائصها =====
  lesson(3, {
    ar: { title: "المادة وخصائصها", intro: "المادة هي كل ما له كتلة ويشغل حيزًا، وقد تكون عنصرًا أو مركبًا أو مخلوطًا. 🧊💧",
      sections: [{ icon: "🧊", h: "تصنيف المادة", html: "<ul><li><b>العنصر</b>: مادة نقية تتكون من نوع واحد من الذرات، مثل الحديد والأكسجين.</li><li><b>المركب</b>: مادة نقية من عنصرين أو أكثر متحدين كيميائيًا بنسب ثابتة، مثل الماء H₂O.</li><li><b>المخلوط</b>: مادتان أو أكثر مختلطتان دون اتحاد كيميائي، مثل الماء والملح أو الرمل والحديد.</li></ul>" },
        { icon: "⚖️", h: "الخواص", html: "<p><b>الخواص الفيزيائية</b>: اللون، الكثافة، درجة الانصهار والغليان، التوصيل للكهرباء. <b>الخواص الكيميائية</b>: قدرة المادة على التفاعل، مثل الاحتراق والصدأ.</p><p><b>الكثافة</b> = الكتلة ÷ الحجم.</p><p class=\"pg\">📄 صفحة ١٨</p>" }] },
    en: { title: "Matter and its properties", intro: "Matter is anything that has mass and takes up space; it can be an element, a compound or a mixture. 🧊💧",
      sections: [{ icon: "🧊", h: "Classifying matter", html: "<ul><li><b>Element</b>: a pure substance made of one kind of atom, e.g. iron, oxygen.</li><li><b>Compound</b>: a pure substance of two or more elements chemically joined in fixed amounts, e.g. water H₂O.</li><li><b>Mixture</b>: two or more substances mixed without chemical joining, e.g. salt water, sand and iron filings.</li></ul>" },
        { icon: "⚖️", h: "Properties", html: "<p><b>Physical properties</b>: colour, density, melting and boiling points, conductivity. <b>Chemical properties</b>: how a substance reacts, e.g. burning, rusting.</p><p><b>Density</b> = mass ÷ volume.</p><p class=\"pg\">📄 Page 18</p>" }] }
  }, [
    [["كل ما له كتلة ويشغل حيزًا:", "المادة", "الطاقة|الضوء|الصوت", "{} هي كل ما له كتلة ويشغل حيزًا."], ["Anything that has mass and takes up space:", "matter", "energy|light|sound", "{} has mass and takes up space."]],
    [["مادة نقية من نوع واحد من الذرات:", "العنصر", "المخلوط|المركب|المحلول", "{} مادة من نوع واحد من الذرات."], ["A pure substance made of one kind of atom:", "an element", "a mixture|a compound|a solution", "{} has one kind of atom."]],
    [["مادة من عنصرين أو أكثر متحدين كيميائيًا:", "المركب", "العنصر|المخلوط|الذرة", "{} من عناصر متحدة كيميائيًا."], ["Two or more elements chemically joined:", "a compound", "an element|a mixture|an atom", "{} has elements chemically joined."]],
    [["مادتان أو أكثر مختلطتان دون اتحاد كيميائي:", "المخلوط", "المركب|العنصر|الجزيء", "{} مواد مختلطة دون اتحاد."], ["Substances mixed without chemical joining:", "a mixture", "a compound|an element|a molecule", "{} is substances mixed without joining."]],
    [["الماء H₂O مثال على:", "مركب", "عنصر|مخلوط|فلز", "الماء {}."], ["Water H₂O is an example of:", "a compound", "an element|a mixture|a metal", "Water is {}."]],
    [["الحديد مثال على:", "عنصر", "مركب|مخلوط|محلول", "الحديد {}."], ["Iron is an example of:", "an element", "a compound|a mixture|a solution", "Iron is {}."]],
    [["الماء والملح معًا مثال على:", "مخلوط", "عنصر|مركب|ذرة", "الماء والملح {}."], ["Salt water is an example of:", "a mixture", "an element|a compound|an atom", "Salt water is {}."]],
    [["نفصل برادة الحديد عن الرمل باستخدام:", "المغناطيس", "الترشيح|التبخير|الماء", "نفصل الحديد عن الرمل ب{}."], ["We separate iron filings from sand with:", "a magnet", "filtering|evaporation|water", "We separate iron from sand with {}."]],
    [["نحصل على الملح من ماء البحر بـ:", "التبخير", "المغناطيس|الترشيح|التجميد", "نحصل على الملح ب{}."], ["We get salt from sea water by:", "evaporation", "a magnet|filtering|freezing", "We get salt by {}."]],
    [["نفصل الرمل عن الماء بـ:", "الترشيح", "التبخير فقط|المغناطيس|التسخين الشديد", "نفصل الرمل عن الماء ب{}."], ["We separate sand from water by:", "filtering", "only evaporation|a magnet|strong heating", "We separate sand from water by {}."]],
    [["الكثافة تساوي:", "الكتلة ÷ الحجم", "الحجم ÷ الكتلة|الكتلة × الحجم|الكتلة + الحجم", "الكثافة = {}."], ["Density equals:", "mass ÷ volume", "volume ÷ mass|mass × volume|mass + volume", "Density = {}."]],
    [["جسم كتلته 20 جم وحجمه 4 سم³، كثافته:", "5 جم/سم³", "80 جم/سم³|24 جم/سم³|0.2 جم/سم³", "كثافته {}."], ["An object of mass 20 g and volume 4 cm³ has density:", "5 g/cm³", "80 g/cm³|24 g/cm³|0.2 g/cm³", "Its density is {}."]],
    [["الجسم الأقل كثافة من الماء:", "يطفو", "يغوص|يذوب دائمًا|ينفجر", "الجسم الأقل كثافة من الماء {}."], ["An object less dense than water:", "floats", "sinks|always dissolves|explodes", "Something less dense than water {}."]],
    [["الجسم الأكبر كثافة من الماء:", "يغوص", "يطفو|يتبخر|يختفي", "الجسم الأكثر كثافة {}."], ["An object denser than water:", "sinks", "floats|evaporates|disappears", "Something denser than water {}."]],
    [["من الخواص الفيزيائية:", "اللون ودرجة الغليان", "الاحتراق|الصدأ|التفاعل مع الحمض", "من الخواص الفيزيائية {}."], ["A physical property:", "colour and boiling point", "burning|rusting|reacting with acid", "A physical property is {}."]],
    [["من الخواص الكيميائية:", "القابلية للاحتراق", "اللون|الكثافة|الطول", "من الخواص الكيميائية {}."], ["A chemical property:", "flammability", "colour|density|length", "A chemical property is {}."]],
    [["خواص المركب تكون:", "مختلفة عن خواص عناصره", "مثل خواص عناصره تمامًا|مثل المخلوط|بلا خواص", "خواص المركب {}."], ["A compound's properties are:", "different from its elements", "exactly like its elements|like a mixture|none at all", "A compound's properties are {}."]],
    [["المخلوط يمكن فصل مكوناته بـ:", "طرق فيزيائية", "طرق كيميائية فقط|لا يمكن فصلها|التفجير", "نفصل المخلوط ب{}."], ["A mixture can be separated by:", "physical methods", "only chemical methods|it can't be separated|explosions", "A mixture is separated by {}."]],
    [["الهواء الجوي مثال على:", "مخلوط", "عنصر|مركب|فلز", "الهواء {}."], ["Air is an example of:", "a mixture", "an element|a compound|a metal", "Air is {}."]],
    [["ثاني أكسيد الكربون CO₂ مثال على:", "مركب", "عنصر|مخلوط|غاز نبيل", "ثاني أكسيد الكربون {}."], ["Carbon dioxide CO₂ is:", "a compound", "an element|a mixture|a noble gas", "CO₂ is {}."]],
    [["يتحد الهيدروجين والأكسجين في الماء بنسبة:", "2 : 1", "1 : 1|1 : 2|3 : 1", "الماء H₂O بنسبة {}."], ["In water, hydrogen and oxygen join in the ratio:", "2 : 1", "1 : 1|1 : 2|3 : 1", "Water H₂O has the ratio {}."]],
    [["الذهب مثال على:", "عنصر فلزي", "مركب|مخلوط|لافلز غازي", "الذهب {}."], ["Gold is:", "a metal element", "a compound|a mixture|a gaseous non-metal", "Gold is {}."]]
  ], [
    [["العنصر", "مادة من نوع واحد من الذرات"], ["element", "a substance with one kind of atom"]],
    [["المركب", "عناصر متحدة كيميائيًا بنسب ثابتة"], ["compound", "elements chemically joined in fixed amounts"]],
    [["المخلوط", "مواد مختلطة دون اتحاد كيميائي"], ["mixture", "substances mixed without joining"]],
    [["الكثافة", "الكتلة ÷ الحجم"], ["density", "mass ÷ volume"]],
    [["الترشيح", "فصل مادة صلبة عن سائل بورقة ترشيح"], ["filtering", "separating a solid from a liquid with filter paper"]]
  ]);

  // ===== 1-4 الروابط الكيميائية =====
  lesson(4, {
    ar: { title: "الروابط الكيميائية", intro: "لماذا تتحد الذرات؟ لتصل إلى التركيب الإلكتروني المستقر مثل الغازات النبيلة! 🔗",
      sections: [{ icon: "🔗", h: "أنواع الروابط", html: "<ul><li><b>الرابطة الأيونية</b>: تنشأ بفقد إلكترونات من فلز واكتسابها بلافلز، فيتكون أيون موجب وأيون سالب يتجاذبان، مثل كلوريد الصوديوم NaCl.</li><li><b>الرابطة التساهمية</b>: تنشأ بمشاركة الإلكترونات بين ذرات اللافلزات، مثل الماء H₂O والأكسجين O₂.</li></ul>" },
        { icon: "⚛️", h: "الأيونات", html: "<p>الذرة التي تفقد إلكترونًا تصبح <b>أيونًا موجبًا</b> (Na⁺)، والتي تكتسب تصبح <b>أيونًا سالبًا</b> (Cl⁻). تسعى الذرات لأن يكون مستواها الأخير مكتملًا (ثمانية إلكترونات غالبًا).</p><p class=\"pg\">📄 صفحة ٢٦</p>" }] },
    en: { title: "Chemical bonds", intro: "Why do atoms join? To reach a stable electron arrangement like the noble gases! 🔗",
      sections: [{ icon: "🔗", h: "Kinds of bond", html: "<ul><li><b>Ionic bond</b>: a metal loses electrons and a non-metal gains them, making a positive and a negative ion that attract, e.g. sodium chloride NaCl.</li><li><b>Covalent bond</b>: non-metal atoms share electrons, e.g. water H₂O and oxygen O₂.</li></ul>" },
        { icon: "⚛️", h: "Ions", html: "<p>An atom that loses an electron becomes a <b>positive ion</b> (Na⁺); one that gains becomes a <b>negative ion</b> (Cl⁻). Atoms try to complete their outer level (usually eight electrons).</p><p class=\"pg\">📄 Page 26</p>" }] }
  }, [
    [["تتحد الذرات لتصل إلى:", "تركيب إلكتروني مستقر", "حجم أكبر|لون أجمل|كتلة أقل", "تتحد الذرات لتصل إلى {}."], ["Atoms bond to reach:", "a stable electron arrangement", "a bigger size|a nicer colour|less mass", "Atoms bond to reach {}."]],
    [["الرابطة التي تنشأ بانتقال الإلكترونات:", "الأيونية", "التساهمية|الهيدروجينية|المعدنية فقط", "الرابطة {} تنشأ بانتقال الإلكترونات."], ["The bond formed by transferring electrons:", "ionic", "covalent|hydrogen|only metallic", "The {} bond transfers electrons."]],
    [["الرابطة التي تنشأ بمشاركة الإلكترونات:", "التساهمية", "الأيونية|المغناطيسية|الجاذبية", "الرابطة {} تنشأ بالمشاركة."], ["The bond formed by sharing electrons:", "covalent", "ionic|magnetic|gravitational", "The {} bond shares electrons."]],
    [["الذرة التي تفقد إلكترونًا تصبح:", "أيونًا موجبًا", "أيونًا سالبًا|متعادلة|غازًا نبيلًا", "الذرة التي تفقد إلكترونًا تصبح {}."], ["An atom that loses an electron becomes:", "a positive ion", "a negative ion|neutral|a noble gas", "Losing an electron makes {}."]],
    [["الذرة التي تكتسب إلكترونًا تصبح:", "أيونًا سالبًا", "أيونًا موجبًا|نواة|بروتونًا", "الذرة التي تكتسب إلكترونًا تصبح {}."], ["An atom that gains an electron becomes:", "a negative ion", "a positive ion|a nucleus|a proton", "Gaining an electron makes {}."]],
    [["كلوريد الصوديوم NaCl مركب:", "أيوني", "تساهمي|عنصر|غاز نبيل", "NaCl مركب {}."], ["Sodium chloride NaCl is:", "ionic", "covalent|an element|a noble gas", "NaCl is {}."]],
    [["الماء H₂O مركب:", "تساهمي", "أيوني|فلزي|عنصر", "الماء مركب {}."], ["Water H₂O is:", "covalent", "ionic|metallic|an element", "Water is {}."]],
    [["الفلزات تميل إلى:", "فقد الإلكترونات", "اكتساب الإلكترونات|مشاركة البروتونات|فقد البروتونات", "الفلزات تميل إلى {}."], ["Metals tend to:", "lose electrons", "gain electrons|share protons|lose protons", "Metals tend to {}."]],
    [["اللافلزات في الرابطة الأيونية تميل إلى:", "اكتساب الإلكترونات", "فقد الإلكترونات|فقد البروتونات|عدم التفاعل", "اللافلزات تميل إلى {}."], ["In ionic bonding non-metals tend to:", "gain electrons", "lose electrons|lose protons|not react", "Non-metals tend to {}."]],
    [["أيون الصوديوم يُكتب:", "Na⁺", "Na⁻|Na²⁻|Na", "أيون الصوديوم {}."], ["The sodium ion is written:", "Na⁺", "Na⁻|Na²⁻|Na", "The sodium ion is {}."]],
    [["أيون الكلوريد يُكتب:", "Cl⁻", "Cl⁺|Cl²⁺|Cl", "أيون الكلوريد {}."], ["The chloride ion is written:", "Cl⁻", "Cl⁺|Cl²⁺|Cl", "The chloride ion is {}."]],
    [["المستوى الأخير المكتمل يحتوي غالبًا على:", "8 إلكترونات", "3 إلكترونات|5 إلكترونات|10 إلكترونات", "المستوى المكتمل به {}."], ["A full outer level usually has:", "8 electrons", "3 electrons|5 electrons|10 electrons", "A full outer level has {}."]],
    [["تنشأ الرابطة الأيونية عادة بين:", "فلز ولافلز", "لافلزين|غازين نبيلين|فلزين متشابهين", "الرابطة الأيونية بين {}."], ["An ionic bond usually forms between:", "a metal and a non-metal", "two non-metals|two noble gases|two identical metals", "Ionic bonds form between {}."]],
    [["تنشأ الرابطة التساهمية عادة بين:", "لافلزين", "فلز ولافلز|غاز نبيل وفلز|فلزين", "الرابطة التساهمية بين {}."], ["A covalent bond usually forms between:", "two non-metals", "a metal and a non-metal|a noble gas and a metal|two metals", "Covalent bonds form between {}."]],
    [["جزيء الأكسجين O₂ يحتوي على رابطة:", "تساهمية", "أيونية|فلزية|مغناطيسية", "O₂ به رابطة {}."], ["An oxygen molecule O₂ has a ___ bond:", "covalent", "ionic|metallic|magnetic", "O₂ has a {} bond."]],
    [["الغازات النبيلة لا تكوّن روابط بسهولة لأن مستواها الأخير:", "مكتمل", "فارغ|ناقص بإلكترون|به بروتونات", "الغازات النبيلة مستواها الأخير {}."], ["Noble gases rarely bond because their outer level is:", "full", "empty|one short|full of protons", "Noble gases have a {} outer level."]],
    [["المركبات الأيونية غالبًا في درجة حرارة الغرفة:", "صلبة", "غازية|سائلة دائمًا|بلازما", "المركبات الأيونية غالبًا {}."], ["At room temperature ionic compounds are usually:", "solid", "gases|always liquid|plasma", "Ionic compounds are usually {}."]],
    [["محلول المركب الأيوني في الماء:", "يوصل الكهرباء", "لا يوصل أبدًا|يتجمد فورًا|يشتعل", "محلول المركب الأيوني {}."], ["A solution of an ionic compound in water:", "conducts electricity", "never conducts|freezes at once|catches fire", "An ionic solution {}."]],
    [["ذرة المغنيسيوم (2 ، 8 ، 2) تفقد إلكترونين لتصبح:", "Mg²⁺", "Mg²⁻|Mg⁺|Mg⁻", "تصبح ذرة المغنيسيوم {}."], ["A magnesium atom (2, 8, 2) loses two electrons to become:", "Mg²⁺", "Mg²⁻|Mg⁺|Mg⁻", "It becomes {}."]],
    [["في جزيء الماء ترتبط ذرة الأكسجين بـ:", "ذرتي هيدروجين", "ذرة هيدروجين واحدة|ثلاث ذرات|ذرة صوديوم", "في الماء الأكسجين مرتبط ب{}."], ["In a water molecule oxygen is bonded to:", "two hydrogen atoms", "one hydrogen atom|three atoms|a sodium atom", "In water, oxygen bonds to {}."]],
    [["القوة التي تربط الأيونات الموجبة والسالبة:", "قوة التجاذب الكهربي", "قوة الجاذبية الأرضية|قوة الاحتكاك|قوة الطفو", "تربط الأيونات {}."], ["The force holding positive and negative ions together:", "electric attraction", "gravity|friction|buoyancy", "Ions are held by {}."]],
    [["الرابطة الكيميائية هي:", "قوة تربط الذرات في المركب", "مسافة بين المركبات|نوع من الطاقة الضوئية|غاز", "الرابطة الكيميائية {}."], ["A chemical bond is:", "a force holding atoms together", "a gap between compounds|a kind of light energy|a gas", "A chemical bond is {}."]]
  ], [
    [["الرابطة الأيونية", "رابطة بانتقال الإلكترونات"], ["ionic bond", "a bond made by transferring electrons"]],
    [["الرابطة التساهمية", "رابطة بمشاركة الإلكترونات"], ["covalent bond", "a bond made by sharing electrons"]],
    [["الأيون الموجب", "ذرة فقدت إلكترونًا أو أكثر"], ["positive ion", "an atom that lost electrons"]],
    [["الأيون السالب", "ذرة اكتسبت إلكترونًا أو أكثر"], ["negative ion", "an atom that gained electrons"]],
    [["الجزيء", "ذرتان أو أكثر مترابطة"], ["molecule", "two or more atoms bonded together"]]
  ]);
})();
