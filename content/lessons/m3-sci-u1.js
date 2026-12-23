/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"m3-sci-1-1":"صفحة ٢","m3-sci-1-2":"صفحة ١٥","m3-sci-1-3":"صفحة ٢٥","m3-scie-1-1":"Page 2","m3-scie-1-2":"Page 15","m3-scie-1-3":"Page 25"};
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
/* m3 (prep 3) science + science_en - unit 1 (built by tools/sciasm9.ps1) */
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
  const CH = 1;
  // ===== 1-1 أنواع التفاعلات الكيميائية =====
  lesson(1, {
    ar: { title: "أنواع التفاعلات الكيميائية", intro: "التفاعل الكيميائي كسر روابط في المتفاعلات وتكوين روابط جديدة في النواتج. ⚗️",
      sections: [{ icon: "⚗️", h: "أنواع التفاعلات", html: "<ul><li><b>التحلل الحراري</b>: تفكك مركب بالحرارة إلى مواد أبسط، مثل: CuCO₃ ← CuO + CO₂.</li><li><b>الإحلال البسيط</b>: عنصر نشط يحل محل عنصر أقل نشاطًا في محلول مركبه، مثل: Zn + CuSO₄ ← ZnSO₄ + Cu.</li><li><b>الإحلال المزدوج</b>: تبادل أيونين بين مركبين، ومنه <b>التعادل</b>: حمض + قاعدة ← ملح + ماء.</li><li><b>الأكسدة والاختزال</b>: الأكسدة فقد إلكترونات (أو اكتساب أكسجين)، والاختزال اكتساب إلكترونات.</li></ul>" },
        { icon: "📋", h: "متسلسلة النشاط الكيميائي", html: "<p><span class=\"m\" dir=\"ltr\">K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; Zn &gt; Fe &gt; (H) &gt; Cu &gt; Ag &gt; Au</span>. العنصر الأعلى يحل محل الأقل.</p>" }] },
    en: { title: "Types of chemical reactions", intro: "A chemical reaction breaks bonds in the reactants and forms new bonds in the products. ⚗️",
      sections: [{ icon: "⚗️", h: "Reaction types", html: "<ul><li><b>Thermal decomposition</b>: a compound breaks down by heat, e.g. CuCO₃ → CuO + CO₂.</li><li><b>Single displacement</b>: a more reactive element replaces a less reactive one, e.g. Zn + CuSO₄ → ZnSO₄ + Cu.</li><li><b>Double displacement</b>: two compounds exchange ions; <b>neutralisation</b>: acid + base → salt + water.</li><li><b>Oxidation–reduction</b>: oxidation is losing electrons (or gaining oxygen); reduction is gaining electrons.</li></ul>" },
        { icon: "📋", h: "Reactivity series", html: "<p><span class=\"m\" dir=\"ltr\">K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; Zn &gt; Fe &gt; (H) &gt; Cu &gt; Ag &gt; Au</span>. A higher element replaces a lower one.</p>" }] }
  }, [
    [["كسر روابط وتكوين روابط جديدة:", "التفاعل الكيميائي", "التغير الفيزيائي|الذوبان فقط|التبخر", "{} كسر روابط وتكوين أخرى."], ["Breaking bonds and forming new ones is a:", "chemical reaction", "physical change|just dissolving|evaporation", "A {} breaks and forms bonds."]],
    [["تفكك مركب بالحرارة إلى مواد أبسط:", "التحلل الحراري", "الإحلال البسيط|التعادل|الاحتراق فقط", "{} تفكك بالحرارة."], ["A compound breaking down by heat:", "thermal decomposition", "single displacement|neutralisation|only combustion", "{} uses heat to break a compound."]],
    [["تسخين كربونات النحاس الخضراء ينتج أكسيد النحاس الأسود و:", "ثاني أكسيد الكربون", "الأكسجين|الهيدروجين|الماء فقط", "ينتج أكسيد النحاس و{}."], ["Heating green copper carbonate gives black copper oxide and:", "carbon dioxide", "oxygen|hydrogen|only water", "It gives copper oxide and {}."]],
    [["عنصر نشط يحل محل عنصر أقل نشاطًا:", "الإحلال البسيط", "الإحلال المزدوج|التحلل الحراري|التعادل", "{} يحل فيه عنصر محل آخر."], ["A more reactive element replacing a less reactive one:", "single displacement", "double displacement|thermal decomposition|neutralisation", "{} means one element replaces another."]],
    [["عند وضع الخارصين في كبريتات النحاس يترسب:", "النحاس", "الخارصين|الكبريت|الأكسجين", "يترسب {}."], ["Putting zinc in copper sulphate solution deposits:", "copper", "zinc|sulphur|oxygen", "{} is deposited."]],
    [["أنشط العناصر في متسلسلة النشاط:", "البوتاسيوم", "الذهب|النحاس|الفضة", "أنشط العناصر {}."], ["The most reactive element in the reactivity series:", "potassium", "gold|copper|silver", "The most reactive is {}."]],
    [["أقل العناصر نشاطًا في المتسلسلة:", "الذهب", "الصوديوم|الماغنسيوم|الحديد", "أقل العناصر نشاطًا {}."], ["The least reactive element in the series:", "gold", "sodium|magnesium|iron", "The least reactive is {}."]],
    [["لا يحل النحاس محل هيدروجين الأحماض لأنه:", "أقل نشاطًا من الهيدروجين", "أنشط من الهيدروجين|غاز|لا فلز", "لا يحل النحاس محل الهيدروجين لأنه {}."], ["Copper does not replace hydrogen in acids because it is:", "less reactive than hydrogen", "more reactive than hydrogen|a gas|a non-metal", "Copper can't replace hydrogen because it is {}."]],
    [["تبادل أيونين بين مركبين:", "الإحلال المزدوج", "الإحلال البسيط|التحلل الحراري|الاختزال فقط", "{} تبادل أيونات."], ["Two compounds exchanging ions:", "double displacement", "single displacement|thermal decomposition|only reduction", "{} is an exchange of ions."]],
    [["حمض + قاعدة ← ملح + ماء يسمى:", "التعادل", "التحلل|الاحتراق|التبخير", "تفاعل الحمض والقاعدة {}."], ["Acid + base → salt + water is called:", "neutralisation", "decomposition|combustion|evaporation", "Acid with base is {}."]],
    [["ناتج تفاعل HCl مع NaOH:", "كلوريد الصوديوم والماء", "الهيدروجين والأكسجين|ثاني أكسيد الكربون|النحاس", "ينتج {}."], ["HCl reacting with NaOH gives:", "sodium chloride and water", "hydrogen and oxygen|carbon dioxide|copper", "It gives {}."]],
    [["الأكسدة هي:", "فقد إلكترونات", "اكتساب إلكترونات|فقد بروتونات|اكتساب نيوترونات", "الأكسدة {}."], ["Oxidation is:", "losing electrons", "gaining electrons|losing protons|gaining neutrons", "Oxidation is {}."]],
    [["الاختزال هو:", "اكتساب إلكترونات", "فقد إلكترونات|فقد أكسجين فقط دائمًا بلا إلكترونات|اكتساب بروتونات", "الاختزال {}."], ["Reduction is:", "gaining electrons", "losing electrons|only losing oxygen with no electrons|gaining protons", "Reduction is {}."]],
    [["المادة التي تفقد الإلكترونات تسمى:", "عاملًا مختزلًا", "عاملًا مؤكسدًا|محفزًا|ملحًا", "المادة التي تفقد إلكترونات {}."], ["A substance that loses electrons is a:", "reducing agent", "oxidising agent|catalyst|salt", "A substance losing electrons is a {}."]],
    [["تحدث الأكسدة والاختزال:", "معًا في نفس الوقت", "كل منهما وحده|في أيام مختلفة|في الأجسام الصلبة فقط", "الأكسدة والاختزال يحدثان {}."], ["Oxidation and reduction happen:", "together at the same time", "separately|on different days|only in solids", "They happen {}."]],
    [["صدأ الحديد مثال على:", "الأكسدة", "الاختزال فقط|التعادل|التحلل الحراري", "صدأ الحديد {}."], ["Rusting of iron is an example of:", "oxidation", "only reduction|neutralisation|thermal decomposition", "Rusting is {}."]],
    [["الغاز الذي يعكر ماء الجير:", "ثاني أكسيد الكربون", "الأكسجين|الهيدروجين|النيتروجين", "يعكر ماء الجير {}."], ["The gas that turns limewater milky:", "carbon dioxide", "oxygen|hydrogen|nitrogen", "{} turns limewater milky."]],
    [["تفاعل الماغنسيوم مع حمض الهيدروكلوريك ينتج غاز:", "الهيدروجين", "الأكسجين|الكلور|ثاني أكسيد الكربون", "ينتج غاز {}."], ["Magnesium with hydrochloric acid gives:", "hydrogen gas", "oxygen gas|chlorine gas|carbon dioxide", "It gives {}."]],
    [["يشتعل غاز الهيدروجين بفرقعة عند تقريب:", "شظية مشتعلة", "ماء بارد|ورقة مبللة|ملح", "يفرقع الهيدروجين مع {}."], ["Hydrogen burns with a pop near a:", "lit splint", "cold water|wet paper|salt", "Hydrogen pops near a {}."]],
    [["المواد الداخلة في التفاعل تسمى:", "المتفاعلات", "النواتج|المحفزات|الأملاح فقط", "المواد الداخلة {}."], ["The starting substances are called:", "reactants", "products|catalysts|only salts", "Starting substances are {}."]],
    [["المواد الناتجة من التفاعل تسمى:", "النواتج", "المتفاعلات|العناصر فقط|المذيبات", "المواد الناتجة {}."], ["The substances formed are called:", "products", "reactants|only elements|solvents", "Substances formed are {}."]],
    [["العنصر الذي يحل محل الهيدروجين في الأحماض:", "الماغنسيوم", "النحاس|الفضة|الذهب", "{} يحل محل الهيدروجين."], ["An element that replaces hydrogen in acids:", "magnesium", "copper|silver|gold", "{} replaces hydrogen."]]
  ], [
    [["التحلل الحراري", "تفكك مركب بالحرارة"], ["thermal decomposition", "breaking a compound by heat"]],
    [["الإحلال البسيط", "عنصر يحل محل آخر أقل نشاطًا"], ["single displacement", "an element replaces a less reactive one"]],
    [["التعادل", "حمض وقاعدة يعطيان ملحًا وماء"], ["neutralisation", "acid + base gives salt + water"]],
    [["الأكسدة", "فقد إلكترونات"], ["oxidation", "losing electrons"]],
    [["متسلسلة النشاط", "ترتيب العناصر حسب نشاطها"], ["reactivity series", "elements ordered by reactivity"]]
  ]);

  // ===== 1-2 تفاعلات الاحتراق والتلوث البيئي =====
  lesson(2, {
    ar: { title: "تفاعلات الاحتراق والتلوث البيئي", intro: "الاحتراق يمنحنا الطاقة، لكن نواتجه قد تلوث الهواء. 🔥🏭",
      sections: [{ icon: "🔥", h: "الاحتراق", html: "<ul><li><b>مثلث الاحتراق</b>: وقود + أكسجين + حرارة (درجة الاشتعال). إزالة أي ضلع تطفئ النار.</li><li><b>الاحتراق الكامل</b> (أكسجين وفير): ثاني أكسيد الكربون + ماء + طاقة، واللهب أزرق.</li><li><b>الاحتراق غير الكامل</b> (أكسجين قليل): أول أكسيد الكربون السام وسناج (كربون)، واللهب أصفر مدخن.</li></ul>" },
        { icon: "🏭", h: "التلوث", html: "<ul><li>ثاني أكسيد الكربون يزيد <b>الاحتباس الحراري</b>.</li><li>أكاسيد الكبريت والنيتروجين تسبب <b>الأمطار الحمضية</b>.</li><li>حرق المخلفات الزراعية يسبب <b>السحابة السوداء</b>.</li><li>الحلول: الطاقة المتجددة، تدوير المخلفات، المرشحات في المصانع.</li></ul>" }] },
    en: { title: "Combustion reactions and pollution", intro: "Combustion gives us energy, but its products can pollute the air. 🔥🏭",
      sections: [{ icon: "🔥", h: "Combustion", html: "<ul><li><b>Fire triangle</b>: fuel + oxygen + heat (ignition temperature). Removing any side puts the fire out.</li><li><b>Complete combustion</b> (plenty of oxygen): carbon dioxide + water + energy, blue flame.</li><li><b>Incomplete combustion</b> (little oxygen): poisonous carbon monoxide and soot, yellow smoky flame.</li></ul>" },
        { icon: "🏭", h: "Pollution", html: "<ul><li>Carbon dioxide increases the <b>greenhouse effect</b>.</li><li>Sulphur and nitrogen oxides cause <b>acid rain</b>.</li><li>Burning crop waste causes the <b>black cloud</b>.</li><li>Solutions: renewable energy, recycling waste, filters in factories.</li></ul>" }] }
  }, [
    [["أضلاع مثلث الاحتراق:", "الوقود والأكسجين والحرارة", "الماء والملح والهواء|النيتروجين والوقود والماء|الضوء والصوت والحرارة", "مثلث الاحتراق {}."], ["The sides of the fire triangle:", "fuel, oxygen and heat", "water, salt and air|nitrogen, fuel and water|light, sound and heat", "The fire triangle is {}."]],
    [["الغاز اللازم للاحتراق:", "الأكسجين", "النيتروجين|الهيليوم|ثاني أكسيد الكربون", "يلزم للاحتراق غاز {}."], ["The gas needed for burning:", "oxygen", "nitrogen|helium|carbon dioxide", "Burning needs {}."]],
    [["أقل درجة حرارة يشتعل عندها الوقود:", "درجة الاشتعال", "درجة الغليان|درجة الانصهار|درجة التجمد", "{} أقل درجة لاشتعال الوقود."], ["The lowest temperature at which a fuel catches fire:", "ignition temperature", "boiling point|melting point|freezing point", "{} is when fuel ignites."]],
    [["نواتج الاحتراق الكامل للوقود:", "ثاني أكسيد الكربون وماء وطاقة", "أول أكسيد الكربون وسناج|أكسجين وهيدروجين|نيتروجين فقط", "الاحتراق الكامل ينتج {}."], ["Products of complete combustion:", "carbon dioxide, water and energy", "carbon monoxide and soot|oxygen and hydrogen|only nitrogen", "Complete combustion gives {}."]],
    [["لون لهب الاحتراق الكامل:", "أزرق", "أصفر مدخن|أسود|أحمر داكن دائمًا", "لهب الاحتراق الكامل {}."], ["The flame colour of complete combustion:", "blue", "smoky yellow|black|always dark red", "Complete combustion has a {} flame."]],
    [["الغاز السام الناتج عن الاحتراق غير الكامل:", "أول أكسيد الكربون", "الأكسجين|بخار الماء|النيتروجين", "الاحتراق غير الكامل ينتج {}."], ["The poisonous gas from incomplete combustion:", "carbon monoxide", "oxygen|water vapour|nitrogen", "Incomplete combustion makes {}."]],
    [["يحدث الاحتراق غير الكامل عند:", "نقص الأكسجين", "زيادة الأكسجين|وجود الماء|انخفاض الضغط فقط", "يحدث غير الكامل عند {}."], ["Incomplete combustion happens when there is:", "too little oxygen", "too much oxygen|water present|only low pressure", "It happens when there is {}."]],
    [["المادة السوداء الناتجة عن الاحتراق غير الكامل:", "السناج (الكربون)", "الملح|الرماد الأبيض|الثلج", "ينتج الاحتراق غير الكامل {}."], ["The black substance from incomplete combustion:", "soot (carbon)", "salt|white ash|ice", "Incomplete combustion makes {}."]],
    [["أول أكسيد الكربون خطير لأنه:", "يتحد مع هيموجلوبين الدم ويمنع نقل الأكسجين", "يزيد الأكسجين في الدم|مفيد للتنفس|يبرد الجسم", "أول أكسيد الكربون خطير لأنه {}."], ["Carbon monoxide is dangerous because it:", "binds to haemoglobin and blocks oxygen transport", "adds oxygen to blood|helps breathing|cools the body", "CO is dangerous because it {}."]],
    [["لإطفاء الحريق نزيل:", "أحد أضلاع مثلث الاحتراق", "الماء فقط دائمًا|الضوء|الصوت", "نطفئ الحريق بإزالة {}."], ["To put out a fire we remove:", "one side of the fire triangle", "only water always|light|sound", "We put out fires by removing {}."]],
    [["زيادة ثاني أكسيد الكربون في الجو تسبب:", "الاحتباس الحراري", "ثقب الأوزون فقط|الزلازل|المد والجزر", "زيادة CO₂ تسبب {}."], ["Too much carbon dioxide in the air causes:", "global warming (greenhouse effect)", "only the ozone hole|earthquakes|tides", "Too much CO₂ causes {}."]],
    [["أكاسيد الكبريت والنيتروجين تسبب:", "الأمطار الحمضية", "الأمطار العذبة|الرياح الموسمية|الثلوج", "أكاسيد الكبريت والنيتروجين تسبب {}."], ["Sulphur and nitrogen oxides cause:", "acid rain", "fresh rain|monsoon winds|snow", "These oxides cause {}."]],
    [["من أضرار الأمطار الحمضية:", "تآكل المباني وتلف النباتات", "زيادة خصوبة التربة|تنظيف الهواء|تحسين المحاصيل", "من أضرارها {}."], ["Damage caused by acid rain:", "corroding buildings and harming plants", "making soil richer|cleaning air|improving crops", "Acid rain causes {}."]],
    [["حرق قش الأرز في الحقول يسبب:", "السحابة السوداء", "الأمطار الغزيرة|الرياح الباردة|المد", "حرق قش الأرز يسبب {}."], ["Burning rice straw in fields causes:", "the black cloud", "heavy rain|cold winds|tides", "Burning rice straw causes {}."]],
    [["بديل صحي لحرق المخلفات الزراعية:", "تحويلها إلى سماد أو علف", "حرقها ليلًا|إلقاؤها في النيل|دفنها في المنازل", "البديل الصحي {}."], ["A healthy alternative to burning crop waste:", "turning it into compost or feed", "burning it at night|throwing it in the Nile|burying it at home", "A better option is {}."]],
    [["من مصادر الطاقة النظيفة:", "الطاقة الشمسية", "الفحم|البنزين|السولار", "من الطاقة النظيفة {}."], ["A clean energy source:", "solar energy", "coal|petrol|diesel", "{} is clean energy."]],
    [["تركب في مداخن المصانع لتقليل التلوث:", "المرشحات", "المراوح فقط|المصابيح|المرايا", "تركب في المداخن {}."], ["Fitted to factory chimneys to reduce pollution:", "filters", "only fans|lamps|mirrors", "Chimneys are fitted with {}."]],
    [["الوقود الحفري مثل:", "الفحم والبترول والغاز الطبيعي", "الشمس والرياح|الماء والملح|الخشب الأخضر فقط", "الوقود الحفري مثل {}."], ["Fossil fuels include:", "coal, oil and natural gas", "sun and wind|water and salt|only green wood", "Fossil fuels are {}."]],
    [["الاحتراق تفاعل:", "طارد للحرارة", "ماص للحرارة|لا يغير الحرارة|يبرد المكان دائمًا", "الاحتراق تفاعل {}."], ["Combustion is a reaction that is:", "exothermic (gives out heat)", "endothermic|heat-neutral|always cooling", "Combustion is {}."]],
    [["البطانية المبللة تطفئ الحريق الصغير لأنها:", "تعزل الأكسجين", "تزيد الوقود|ترفع الحرارة|تولد الكهرباء", "البطانية تطفئ الحريق لأنها {}."], ["A wet blanket puts out a small fire because it:", "cuts off the oxygen", "adds fuel|raises heat|makes electricity", "The blanket works because it {}."]],
    [["لا نطفئ حريق الزيت بالماء لأن:", "الزيت يطفو وينتشر اللهب", "الماء يزيد الأكسجين فقط|الزيت يذوب في الماء|الماء يتحول إلى وقود", "لا نستخدم الماء لأن {}."], ["We don't use water on an oil fire because:", "the oil floats and the fire spreads", "water only adds oxygen|oil dissolves in water|water turns into fuel", "Water is unsafe because {}."]],
    [["الاحتباس الحراري يؤدي إلى:", "ارتفاع درجة حرارة الأرض", "انخفاض حرارة الأرض|زيادة الجليد|توقف المطر تمامًا", "الاحتباس الحراري يؤدي إلى {}."], ["The greenhouse effect leads to:", "a rise in Earth's temperature", "cooling of the Earth|more ice|rain stopping completely", "It leads to {}."]]
  ], [
    [["مثلث الاحتراق", "الوقود والأكسجين والحرارة"], ["fire triangle", "fuel, oxygen and heat"]],
    [["الاحتراق الكامل", "احتراق في أكسجين وفير"], ["complete combustion", "burning with plenty of oxygen"]],
    [["أول أكسيد الكربون", "غاز سام من الاحتراق غير الكامل"], ["carbon monoxide", "poisonous gas from incomplete burning"]],
    [["الأمطار الحمضية", "أمطار تحمل أحماضًا من أكاسيد الكبريت والنيتروجين"], ["acid rain", "rain carrying acids from sulphur and nitrogen oxides"]],
    [["الاحتباس الحراري", "ارتفاع حرارة الأرض بسبب غازات الدفيئة"], ["greenhouse effect", "Earth warming due to greenhouse gases"]]
  ]);

  // ===== 1-3 التدخين وأضراره =====
  lesson(3, {
    ar: { title: "التدخين وأضراره", intro: "التدخين احتراق غير كامل للتبغ ينتج مئات المواد الضارة. 🚭",
      sections: [{ icon: "🚭", h: "مكونات دخان التبغ", html: "<ul><li><b>النيكوتين</b>: مادة تسبب الإدمان وترفع ضغط الدم.</li><li><b>القطران</b>: مادة لزجة تترسب في الرئتين وتسبب السرطان.</li><li><b>أول أكسيد الكربون</b>: يقلل الأكسجين في الدم.</li><li><b>فلزات ثقيلة</b> مثل الرصاص والكادميوم.</li></ul>" },
        { icon: "🫁", h: "الأضرار والوقاية", html: "<p>يسبب التدخين أمراض القلب والرئة وسرطان الرئة، ويؤذي <b>المدخن السلبي</b> الذي يستنشق الدخان. السجائر الإلكترونية ليست آمنة لاحتوائها على النيكوتين. الوقاية: الامتناع عن التدخين وعدم الجلوس في أماكن المدخنين.</p>" }] },
    en: { title: "Smoking and its hazards", intro: "Smoking is incomplete combustion of tobacco that produces hundreds of harmful substances. 🚭",
      sections: [{ icon: "🚭", h: "What tobacco smoke contains", html: "<ul><li><b>Nicotine</b>: addictive and raises blood pressure.</li><li><b>Tar</b>: a sticky substance that coats the lungs and causes cancer.</li><li><b>Carbon monoxide</b>: lowers oxygen in the blood.</li><li><b>Heavy metals</b> such as lead and cadmium.</li></ul>" },
        { icon: "🫁", h: "Harm and prevention", html: "<p>Smoking causes heart and lung disease and lung cancer, and harms <b>passive smokers</b> who breathe the smoke. E-cigarettes are not safe because they contain nicotine. Prevention: don't smoke and avoid smoky places.</p>" }] }
  }, [
    [["التدخين يعد احتراقًا:", "غير كامل للتبغ", "كاملًا للتبغ|للماء|للأكسجين فقط", "التدخين احتراق {}."], ["Smoking is:", "incomplete combustion of tobacco", "complete combustion of tobacco|burning water|only oxygen", "Smoking is {}."]],
    [["المادة المسببة للإدمان في التبغ:", "النيكوتين", "القطران|الأكسجين|الماء", "{} تسبب الإدمان."], ["The addictive substance in tobacco:", "nicotine", "tar|oxygen|water", "{} is addictive."]],
    [["مادة لزجة تترسب في الرئتين وتسبب السرطان:", "القطران", "النيكوتين|الأكسجين|الجلوكوز", "{} يترسب في الرئتين."], ["A sticky substance that coats the lungs and causes cancer:", "tar", "nicotine|oxygen|glucose", "{} coats the lungs."]],
    [["الغاز في الدخان الذي يقلل الأكسجين في الدم:", "أول أكسيد الكربون", "النيتروجين|الهيليوم|الأوزون", "{} يقلل الأكسجين في الدم."], ["The gas in smoke that lowers blood oxygen:", "carbon monoxide", "nitrogen|helium|ozone", "{} lowers blood oxygen."]],
    [["من الفلزات الثقيلة في دخان التبغ:", "الرصاص والكادميوم", "الذهب والفضة|الصوديوم والبوتاسيوم|الحديد النقي فقط", "من الفلزات الثقيلة {}."], ["Heavy metals in tobacco smoke include:", "lead and cadmium", "gold and silver|sodium and potassium|only pure iron", "Heavy metals include {}."]],
    [["النيكوتين يرفع:", "ضغط الدم وسرعة القلب", "مستوى الأكسجين|المناعة|التركيز الدائم", "النيكوتين يرفع {}."], ["Nicotine raises:", "blood pressure and heart rate", "oxygen levels|immunity|permanent focus", "Nicotine raises {}."]],
    [["من أمراض التدخين:", "سرطان الرئة", "قصر النظر|تسوس العظام فقط|الزكام فقط", "من أمراض التدخين {}."], ["A disease caused by smoking:", "lung cancer", "short sight|only bone decay|only a cold", "Smoking causes {}."]],
    [["الشخص الذي يستنشق دخان غيره:", "المدخن السلبي", "المدخن الإيجابي|الطبيب|الرياضي", "{} يستنشق دخان غيره."], ["A person who breathes in other people's smoke:", "a passive smoker", "an active smoker|a doctor|an athlete", "{} breathes others' smoke."]],
    [["المدخن السلبي:", "يتعرض لنفس أضرار التدخين تقريبًا", "لا يتأثر أبدًا|يستفيد من الدخان|يصبح أقوى", "المدخن السلبي {}."], ["A passive smoker:", "faces similar harm to smokers", "is never affected|benefits from smoke|becomes stronger", "A passive smoker {}."]],
    [["السجائر الإلكترونية:", "ليست آمنة لاحتوائها على النيكوتين", "آمنة تمامًا|علاج للرئة|خالية من المواد الكيميائية", "السجائر الإلكترونية {}."], ["E-cigarettes are:", "not safe because they contain nicotine", "completely safe|a lung treatment|chemical-free", "E-cigarettes are {}."]],
    [["القطران يتلف في الرئتين:", "الحويصلات الهوائية والأهداب", "العظام|العضلات فقط|الشعر", "القطران يتلف {}."], ["Tar damages the lungs':", "air sacs and cilia", "bones|only muscles|hair", "Tar damages the {}."]],
    [["الحويصلات الهوائية رقيقة الجدار لتسهيل:", "تبادل الغازات", "هضم الطعام|نقل الصوت|تخزين الدهون", "الحويصلات تسهل {}."], ["Air sacs are thin-walled to make easier:", "gas exchange", "digestion|sound transmission|fat storage", "Thin air sacs help {}."]],
    [["أفضل طريقة لتجنب أضرار التدخين:", "الامتناع عنه تمامًا", "التدخين قليلًا|التدخين بعد الأكل|السجائر الإلكترونية", "أفضل طريقة {}."], ["The best way to avoid smoking harm:", "never smoking at all", "smoking a little|smoking after meals|e-cigarettes", "The best way is {}."]],
    [["التدخين في الأماكن المغلقة:", "يضر الموجودين جميعًا", "مفيد للصحة|لا يضر أحدًا|يعقم الهواء", "التدخين في الأماكن المغلقة {}."], ["Smoking indoors:", "harms everyone present", "is healthy|harms nobody|cleans the air", "Smoking indoors {}."]],
    [["يتحد أول أكسيد الكربون مع:", "هيموجلوبين الدم", "الدهون|العظام|الجلد", "يتحد CO مع {}."], ["Carbon monoxide combines with:", "haemoglobin in the blood", "fat|bones|skin", "CO combines with {}."]],
    [["الإدمان يعني:", "صعوبة التوقف عن الشيء", "سهولة تركه|كرهه|عدم معرفته", "الإدمان {}."], ["Addiction means:", "finding it hard to stop", "finding it easy to quit|hating it|not knowing it", "Addiction means {}."]],
    [["تدخين الأم الحامل يضر:", "الجنين", "لا أحد|الأب فقط|الجيران فقط", "تدخين الأم الحامل يضر {}."], ["A pregnant mother smoking harms:", "the unborn baby", "nobody|only the father|only the neighbours", "It harms {}."]],
    [["يحتوي دخان التبغ على مواد كيميائية بالـ:", "آلاف", "عشرات فقط|مادة واحدة|لا شيء", "يحتوي الدخان على {} المواد."], ["Tobacco smoke contains chemicals numbering in the:", "thousands", "only tens|one|none", "Smoke contains {} of chemicals."]],
    [["التدخين يسبب اصفرار:", "الأسنان والأصابع", "العيون فقط|الشعر|الملابس الجديدة فقط", "التدخين يسبب اصفرار {}."], ["Smoking stains yellow the:", "teeth and fingers", "only eyes|hair|only new clothes", "Smoking stains the {}."]],
    [["من فوائد الإقلاع عن التدخين:", "تحسن التنفس والدورة الدموية", "زيادة السعال|ضعف القلب|فقد الشهية دائمًا", "من فوائد الإقلاع {}."], ["A benefit of quitting smoking:", "better breathing and circulation", "more coughing|a weaker heart|permanent loss of appetite", "Quitting gives {}."]],
    [["يعد التدخين من أسباب:", "تلوث الهواء", "تنقية الهواء|زيادة الأكسجين|نمو النبات", "التدخين من أسباب {}."], ["Smoking is a cause of:", "air pollution", "air purification|more oxygen|plant growth", "Smoking causes {}."]],
    [["رسالة نوجهها لزملائنا:", "لا تبدأ التدخين أبدًا", "جرب التدخين مرة|التدخين يقوي العضلات|التدخين يساعد على المذاكرة", "رسالتنا: {}."], ["A message for our classmates:", "never start smoking", "try smoking once|smoking builds muscles|smoking helps you study", "Our message: {}."]]
  ], [
    [["النيكوتين", "مادة في التبغ تسبب الإدمان"], ["nicotine", "an addictive substance in tobacco"]],
    [["القطران", "مادة لزجة مسرطنة تترسب في الرئتين"], ["tar", "a sticky cancer-causing substance in the lungs"]],
    [["المدخن السلبي", "من يستنشق دخان غيره"], ["passive smoker", "someone who breathes others' smoke"]],
    [["الإدمان", "صعوبة التوقف عن عادة ضارة"], ["addiction", "difficulty stopping a harmful habit"]],
    [["الحويصلات الهوائية", "أكياس دقيقة لتبادل الغازات في الرئتين"], ["air sacs (alveoli)", "tiny sacs for gas exchange in the lungs"]]
  ]);
})();
