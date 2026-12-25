/* m2 (prep 2) science + science_en - unit 2 (built by tools/sciasm8.ps1) */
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
  const CH = 2;
  // ===== 2-1 التفاعلات الكيميائية =====
  lesson(1, {
    ar: { title: "التفاعلات الكيميائية", intro: "عندما يحترق الخشب أو يصدأ الحديد تتكون مواد جديدة لم تكن موجودة من قبل. هذا هو التغير الكيميائي! ⚗️",
      sections: [{ icon: "⚗️", h: "التغير الفيزيائي والكيميائي", html: "<ul><li><b>التغير الفيزيائي</b>: تتغير صورة المادة أو حالتها دون تكوين مادة جديدة، مثل انصهار الثلج وتقطيع الورق وذوبان السكر.</li><li><b>التغير الكيميائي (التفاعل الكيميائي)</b>: تتكون مواد جديدة لها خواص مختلفة، مثل احتراق الخشب وصدأ الحديد وطهي البيض وتعفن الطعام.</li></ul>" },
        { icon: "🔍", h: "دلائل حدوث التفاعل", html: "<ul><li>تغير اللون.</li><li>تصاعد غاز (فقاعات).</li><li>تكوّن راسب.</li><li>انطلاق أو امتصاص حرارة أو ضوء.</li><li>تغير الرائحة.</li></ul><p>المواد التي تتفاعل تسمى <b>المتفاعلات</b>، والمواد الجديدة الناتجة تسمى <b>النواتج</b>. في التفاعل تتكسر روابط وتتكون روابط جديدة بين الذرات.</p><p class=\"pg\">📄 صفحة ٤٠</p>" }] },
    en: { title: "Chemical reactions", intro: "When wood burns or iron rusts, new substances form that were not there before. That is a chemical change! ⚗️",
      sections: [{ icon: "⚗️", h: "Physical and chemical changes", html: "<ul><li><b>Physical change</b>: the form or state changes but no new substance forms, e.g. ice melting, cutting paper, sugar dissolving.</li><li><b>Chemical change (chemical reaction)</b>: new substances with different properties form, e.g. wood burning, iron rusting, cooking an egg, food rotting.</li></ul>" },
        { icon: "🔍", h: "Signs of a reaction", html: "<ul><li>A colour change.</li><li>A gas is given off (bubbles).</li><li>A precipitate forms.</li><li>Heat or light is given out or taken in.</li><li>A change in smell.</li></ul><p>The substances that react are the <b>reactants</b>; the new substances are the <b>products</b>. In a reaction, bonds between atoms break and new bonds form.</p><p class=\"pg\">📄 Page 40</p>" }] }
  }, [
    [["التغير الذي تتكون فيه مواد جديدة:", "التغير الكيميائي", "التغير الفيزيائي|الانصهار|التبخر", "التغير الذي تتكون فيه مواد جديدة هو {}."], ["A change in which new substances form:", "a chemical change", "a physical change|melting|evaporation", "A change that forms new substances is {}."]],
    [["التغير الذي لا تتكون فيه مادة جديدة:", "التغير الفيزيائي", "التغير الكيميائي|الاحتراق|الصدأ", "التغير الذي لا تتكون فيه مادة جديدة هو {}."], ["A change in which no new substance forms:", "a physical change", "a chemical change|burning|rusting", "A change with no new substance is {}."]],
    [["احتراق الخشب تغير:", "كيميائي", "فيزيائي|في الحالة فقط|في الشكل فقط", "احتراق الخشب تغير {}."], ["Wood burning is a:", "chemical change", "physical change|change of state only|change of shape only", "Wood burning is a {}."]],
    [["انصهار الثلج تغير:", "فيزيائي", "كيميائي|نووي|حيوي", "انصهار الثلج تغير {}."], ["Ice melting is a:", "physical change", "chemical change|nuclear change|biological change", "Ice melting is a {}."]],
    [["صدأ الحديد تغير:", "كيميائي", "فيزيائي|مؤقت|شكلي", "صدأ الحديد تغير {}."], ["Iron rusting is a:", "chemical change", "physical change|temporary change|change of shape", "Rusting is a {}."]],
    [["ذوبان السكر في الماء تغير:", "فيزيائي", "كيميائي|نووي|احتراق", "ذوبان السكر تغير {}."], ["Sugar dissolving in water is a:", "physical change", "chemical change|nuclear change|burning", "Sugar dissolving is a {}."]],
    [["طهي البيض تغير:", "كيميائي", "فيزيائي|عكسي|في الحالة فقط", "طهي البيض تغير {}."], ["Cooking an egg is a:", "chemical change", "physical change|reversible change|state change only", "Cooking an egg is a {}."]],
    [["المواد التي تدخل التفاعل تسمى:", "المتفاعلات", "النواتج|المحفزات|الرواسب", "المواد الداخلة في التفاعل تسمى {}."], ["The substances that react are the:", "reactants", "products|catalysts|precipitates", "Substances that react are the {}."]],
    [["المواد الجديدة الناتجة من التفاعل تسمى:", "النواتج", "المتفاعلات|العناصر الأصلية|المذيبات", "المواد الناتجة تسمى {}."], ["The new substances made in a reaction are the:", "products", "reactants|original elements|solvents", "The new substances are the {}."]],
    [["من دلائل حدوث التفاعل الكيميائي:", "تصاعد غاز", "تغير الشكل فقط|تقطيع المادة|تحريك الإناء", "من دلائل التفاعل {}."], ["A sign that a chemical reaction happened:", "a gas is given off", "only a change of shape|cutting the substance|stirring", "A sign of a reaction is that {}."]],
    [["المادة الصلبة غير الذائبة التي تتكون في التفاعل:", "الراسب", "المذيب|المحلول|البخار", "المادة الصلبة المتكونة تسمى {}."], ["A solid that forms in a solution during a reaction is a:", "precipitate", "solvent|solution|vapour", "A solid that forms is a {}."]],
    [["في التفاعل الكيميائي تتكسر روابط بين الذرات و:", "تتكون روابط جديدة", "تختفي الذرات|تتولد ذرات جديدة|لا يحدث شيء", "في التفاعل تتكسر روابط و{}."], ["In a chemical reaction bonds break and:", "new bonds form", "atoms vanish|new atoms are made|nothing happens", "In a reaction bonds break and {}."]],
    [["تعفن الخبز تغير:", "كيميائي", "فيزيائي|مؤقت|عكسي بسهولة", "تعفن الخبز تغير {}."], ["Bread going mouldy is a:", "chemical change", "physical change|temporary change|easily reversible change", "Mouldy bread is a {}."]],
    [["تقطيع الورق تغير:", "فيزيائي", "كيميائي|احتراق|تحلل", "تقطيع الورق تغير {}."], ["Cutting paper is a:", "physical change", "chemical change|burning|decomposition", "Cutting paper is a {}."]],
    [["تفاعل يطلق حرارة مثل الاحتراق يسمى تفاعلًا:", "طاردًا للحرارة", "ماصًا للحرارة|باردًا|محايدًا", "التفاعل الذي يطلق حرارة {}."], ["A reaction that gives out heat, like burning, is:", "exothermic", "endothermic|cold|neutral", "A reaction giving out heat is {}."]],
    [["تفاعل يمتص حرارة من الوسط المحيط يسمى تفاعلًا:", "ماصًا للحرارة", "طاردًا للحرارة|انفجاريًا|ضوئيًا فقط", "التفاعل الذي يمتص حرارة {}."], ["A reaction that takes in heat from its surroundings is:", "endothermic", "exothermic|explosive|light-only", "A reaction taking in heat is {}."]],
    [["إضافة الخل إلى بيكربونات الصوديوم ينتج عنه:", "فوران وتصاعد غاز", "تجمد الخليط|اختفاء المادتين دون أثر|تكون معدن", "الخل مع البيكربونات ينتج {}."], ["Adding vinegar to baking soda causes:", "fizzing and a gas", "the mixture to freeze|both to vanish with no sign|a metal to form", "Vinegar and baking soda cause {}."]],
    [["الغاز المتصاعد من تفاعل الخل والبيكربونات:", "ثاني أكسيد الكربون", "الأكسجين|الهيدروجين|النيتروجين", "الغاز المتصاعد هو {}."], ["The gas from vinegar and baking soda is:", "carbon dioxide", "oxygen|hydrogen|nitrogen", "The gas given off is {}."]],
    [["تغير لون التفاحة المقطوعة إلى البني دليل على:", "حدوث تغير كيميائي", "تغير فيزيائي فقط|انصهار|تبخر", "تغير لون التفاحة دليل على {}."], ["A cut apple turning brown shows:", "a chemical change", "only a physical change|melting|evaporation", "A browning apple shows {}."]],
    [["الصدأ يتكون من تفاعل الحديد مع:", "الأكسجين والرطوبة", "الملح فقط|الضوء فقط|الخشب", "يتكون الصدأ من تفاعل الحديد مع {}."], ["Rust forms when iron reacts with:", "oxygen and moisture", "only salt|only light|wood", "Rust forms when iron reacts with {}."]],
    [["نحمي الحديد من الصدأ بـ:", "الطلاء", "تركه في الماء|تسخينه|كسره", "نحمي الحديد من الصدأ ب{}."], ["We protect iron from rust by:", "painting it", "leaving it in water|heating it|breaking it", "We protect iron from rust by {}."]],
    [["التغيرات الكيميائية غالبًا:", "يصعب عكسها", "تُعكس بسهولة دائمًا|لا تحدث في الطبيعة|لا تحتاج طاقة", "التغيرات الكيميائية غالبًا {}."], ["Chemical changes are usually:", "hard to reverse", "always easy to reverse|never in nature|need no energy", "Chemical changes are usually {}."]]
  ], [
    [["التفاعل الكيميائي", "تغير ينتج عنه مواد جديدة"], ["chemical reaction", "a change that makes new substances"]],
    [["المتفاعلات", "المواد الداخلة في التفاعل"], ["reactants", "the substances that react"]],
    [["النواتج", "المواد الجديدة الناتجة من التفاعل"], ["products", "the new substances formed"]],
    [["الراسب", "مادة صلبة غير ذائبة تتكون في التفاعل"], ["precipitate", "an insoluble solid formed in a reaction"]],
    [["الطارد للحرارة", "تفاعل يطلق حرارة"], ["exothermic", "a reaction that gives out heat"]]
  ]);

  // ===== 2-2 المعادلة الكيميائية =====
  lesson(2, {
    ar: { title: "المعادلة الكيميائية", intro: "المعادلة الكيميائية طريقة مختصرة لكتابة التفاعل بالرموز والصيغ. ✍️⚗️",
      sections: [{ icon: "✍️", h: "كتابة المعادلة", html: "<p>المتفاعلات ← النواتج. مثال: <b>C + O₂ → CO₂</b> (احتراق الكربون).</p><p>نكتب <b>حالة المادة</b>: (s) صلب، (l) سائل، (g) غاز، (aq) محلول مائي. مثال: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g).</p>" },
        { icon: "⚖️", h: "قانون بقاء الكتلة والموازنة", html: "<p><b>قانون بقاء الكتلة</b>: المادة لا تفنى ولا تُستحدث في التفاعل، فكتلة المتفاعلات = كتلة النواتج.</p><p>لذلك نوازن المعادلة بوضع <b>معاملات</b> أمام الصيغ (لا نغيّر الصيغ) حتى يتساوى عدد ذرات كل عنصر في الطرفين: 2H₂ + O₂ → 2H₂O.</p><p class=\"pg\">📄 صفحة ٤٩</p>" }] },
    en: { title: "The chemical equation", intro: "A chemical equation is a short way of writing a reaction with symbols and formulas. ✍️⚗️",
      sections: [{ icon: "✍️", h: "Writing an equation", html: "<p>Reactants → products. Example: <b>C + O₂ → CO₂</b> (burning carbon).</p><p>We write the <b>state</b>: (s) solid, (l) liquid, (g) gas, (aq) aqueous solution. Example: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g).</p>" },
        { icon: "⚖️", h: "Conservation of mass and balancing", html: "<p><b>Law of conservation of mass</b>: matter is neither created nor destroyed in a reaction, so the mass of the reactants = the mass of the products.</p><p>So we balance equations by putting <b>coefficients</b> in front of formulas (never changing the formulas) until each element has the same number of atoms on both sides: 2H₂ + O₂ → 2H₂O.</p><p class=\"pg\">📄 Page 49</p>" }] }
  }, [
    [["الرمز (g) في المعادلة يعني:", "غاز", "صلب|سائل|محلول مائي", "الرمز (g) يعني {}."], ["The symbol (g) in an equation means:", "gas", "solid|liquid|aqueous solution", "(g) means {}."]],
    [["الرمز (s) في المعادلة يعني:", "صلب", "غاز|سائل|محلول", "الرمز (s) يعني {}."], ["The symbol (s) means:", "solid", "gas|liquid|solution", "(s) means {}."]],
    [["الرمز (aq) في المعادلة يعني:", "محلول مائي", "غاز|صلب|سائل نقي", "الرمز (aq) يعني {}."], ["The symbol (aq) means:", "aqueous solution", "gas|solid|pure liquid", "(aq) means {}."]],
    [["الرمز (l) في المعادلة يعني:", "سائل", "صلب|غاز|محلول مائي", "الرمز (l) يعني {}."], ["The symbol (l) means:", "liquid", "solid|gas|aqueous solution", "(l) means {}."]],
    [["ينص قانون بقاء الكتلة على أن كتلة المتفاعلات:", "تساوي كتلة النواتج", "أكبر من كتلة النواتج|أصغر من كتلة النواتج|تتلاشى", "كتلة المتفاعلات {}."], ["The law of conservation of mass says the mass of reactants:", "equals the mass of products", "is more than the products|is less than the products|disappears", "The mass of reactants {}."]],
    [["المادة في التفاعل الكيميائي:", "لا تفنى ولا تُستحدث", "تفنى تمامًا|تُستحدث من العدم|تتضاعف", "المادة في التفاعل {}."], ["In a chemical reaction matter is:", "neither created nor destroyed", "completely destroyed|made from nothing|doubled", "In a reaction matter is {}."]],
    [["لموازنة المعادلة نغيّر:", "المعاملات أمام الصيغ", "الصيغ الكيميائية|رموز العناصر|نوع السهم", "لموازنة المعادلة نغير {}."], ["To balance an equation we change:", "the coefficients in front of formulas", "the chemical formulas|element symbols|the arrow", "To balance we change {}."]],
    [["المعادلة الموزونة لتكوين الماء:", "2H₂ + O₂ → 2H₂O", "H₂ + O₂ → H₂O|H₂ + O₂ → 2H₂O|2H₂ + 2O₂ → H₂O", "المعادلة الموزونة: {}."], ["The balanced equation for making water:", "2H₂ + O₂ → 2H₂O", "H₂ + O₂ → H₂O|H₂ + O₂ → 2H₂O|2H₂ + 2O₂ → H₂O", "The balanced equation is {}."]],
    [["نواتج احتراق الكربون في الأكسجين (C + O₂ →):", "CO₂", "H₂O|O₃|C₂", "C + O₂ → {}."], ["Carbon burning in oxygen (C + O₂ →) gives:", "CO₂", "H₂O|O₃|C₂", "C + O₂ → {}."]],
    [["تفاعل المغنيسيوم مع حمض الهيدروكلوريك ينتج غاز:", "الهيدروجين", "الأكسجين|ثاني أكسيد الكربون|الكلور", "ينتج تفاعل المغنيسيوم مع الحمض غاز {}."], ["Magnesium with hydrochloric acid gives off:", "hydrogen gas", "oxygen|carbon dioxide|chlorine", "Magnesium and acid give off {}."]],
    [["عدد ذرات الأكسجين في 2H₂O:", "2", "1|4|3", "عدد ذرات الأكسجين في 2H₂O هو {}."], ["The number of oxygen atoms in 2H₂O:", "2", "1|4|3", "2H₂O has {} oxygen atoms."]],
    [["عدد ذرات الهيدروجين في 2H₂O:", "4", "2|1|6", "عدد ذرات الهيدروجين في 2H₂O هو {}."], ["The number of hydrogen atoms in 2H₂O:", "4", "2|1|6", "2H₂O has {} hydrogen atoms."]],
    [["العدد 2 في 2H₂O يسمى:", "معاملًا", "رقمًا سفليًا|رمز عنصر|حالة المادة", "العدد 2 في 2H₂O يسمى {}."], ["The 2 in 2H₂O is called a:", "coefficient", "subscript|element symbol|state symbol", "The 2 in 2H₂O is a {}."]],
    [["السهم في المعادلة الكيميائية يعني:", "ينتج", "يساوي تمامًا|يضرب|يطرح", "السهم في المعادلة يعني {}."], ["The arrow in an equation means:", "gives / produces", "is exactly equal|times|minus", "The arrow means {}."]],
    [["إذا تفاعل 10 جم من مادة مع 6 جم من أخرى فإن كتلة النواتج:", "16 جم", "4 جم|60 جم|10 جم", "كتلة النواتج {}."], ["If 10 g reacts with 6 g, the mass of the products is:", "16 g", "4 g|60 g|10 g", "The products weigh {}."]],
    [["المعادلة الموزونة: Mg + 2HCl → ...:", "MgCl₂ + H₂", "MgCl + H|MgCl₂ + 2H₂|Mg₂Cl + H₂", "Mg + 2HCl → {}."], ["The balanced products of Mg + 2HCl → :", "MgCl₂ + H₂", "MgCl + H|MgCl₂ + 2H₂|Mg₂Cl + H₂", "Mg + 2HCl → {}."]],
    [["المعادلة N₂ + 3H₂ → 2NH₃ تكون:", "موزونة", "غير موزونة|خاطئة الصيغ|بلا نواتج", "المعادلة N₂ + 3H₂ → 2NH₃ {}."], ["The equation N₂ + 3H₂ → 2NH₃ is:", "balanced", "unbalanced|wrong formulas|without products", "N₂ + 3H₂ → 2NH₃ is {}."]],
    [["المعادلة H₂ + Cl₂ → HCl تحتاج إلى:", "وضع 2 أمام HCl", "تغيير Cl₂ إلى Cl|حذف H₂|لا تحتاج شيئًا", "المعادلة تحتاج إلى {}."], ["H₂ + Cl₂ → HCl needs:", "a 2 in front of HCl", "Cl₂ changed to Cl|H₂ removed|nothing", "The equation needs {}."]],
    [["عند موازنة المعادلة يجب أن يتساوى في الطرفين:", "عدد ذرات كل عنصر", "عدد الجزيئات دائمًا|ألوان المواد|حالات المواد", "عند الموازنة يتساوى {}."], ["A balanced equation has equal numbers of ___ on both sides.", "atoms of each element", "molecules always|colours|states", "Both sides have the same {}."]],
    [["الصيغة الكيميائية لثاني أكسيد الكربون:", "CO₂", "CO|C₂O|O₂C₂", "صيغة ثاني أكسيد الكربون {}."], ["The formula of carbon dioxide is:", "CO₂", "CO|C₂O|O₂C₂", "Carbon dioxide is {}."]],
    [["المعادلة الكيميائية تعبر عن التفاعل بـ:", "الرموز والصيغ", "الرسوم فقط|الألوان|الأصوات", "المعادلة تعبر عن التفاعل ب{}."], ["A chemical equation shows a reaction using:", "symbols and formulas", "only drawings|colours|sounds", "An equation uses {}."]],
    [["احتراق الميثان CH₄ + 2O₂ → CO₂ + ...:", "2H₂O", "H₂O|H₂|4H₂O", "CH₄ + 2O₂ → CO₂ + {}."], ["Methane burning: CH₄ + 2O₂ → CO₂ + ...", "2H₂O", "H₂O|H₂|4H₂O", "CH₄ + 2O₂ → CO₂ + {}."]]
  ], [
    [["المعادلة الكيميائية", "تعبير بالرموز عن التفاعل"], ["chemical equation", "a reaction written with symbols"]],
    [["قانون بقاء الكتلة", "كتلة المتفاعلات = كتلة النواتج"], ["conservation of mass", "mass of reactants = mass of products"]],
    [["المعامل", "عدد يكتب أمام الصيغة لموازنة المعادلة"], ["coefficient", "a number in front of a formula for balancing"]],
    [["المعادلة الموزونة", "معادلة تتساوى فيها ذرات كل عنصر في الطرفين"], ["balanced equation", "an equation with equal atoms of each element on both sides"]],
    [["(aq)", "رمز المحلول المائي"], ["(aq)", "symbol for an aqueous solution"]]
  ]);

  // ===== 2-3 كيمياء التغذية =====
  lesson(3, {
    ar: { title: "كيمياء التغذية", intro: "الطعام مواد كيميائية! الكربوهيدرات والبروتينات والدهون تمد جسمك بالطاقة وتبني خلاياه. 🍞🥩🧈",
      sections: [{ icon: "🍞", h: "المغذيات الكبرى", html: "<ul><li><b>الكربوهيدرات</b> (سكريات ونشويات): المصدر الرئيسي للطاقة. السكريات الأحادية مثل الجلوكوز، والثنائية مثل السكروز، والعديدة مثل النشا. نكشف عن النشا بمحلول <b>اليود</b> (لون أزرق داكن).</li><li><b>البروتينات</b>: لبناء الجسم ونموه وتجديد الخلايا، وتتكون من <b>أحماض أمينية</b>.</li><li><b>الدهون</b>: مخزن للطاقة، وتترك بقعة شفافة على الورق.</li></ul>" },
        { icon: "🏷️", h: "بطاقة القيمة الغذائية", html: "<p>توضح كمية الطاقة (بالسعرات أو الكيلوجول) والكربوهيدرات والبروتينات والدهون والسكر والملح في الحصة. الإكثار من السكريات والدهون يؤدي إلى السمنة.</p><p>تتكون الكربوهيدرات والدهون من C و H و O ، وتحتوي البروتينات أيضًا على <b>النيتروجين</b>.</p><p class=\"pg\">📄 صفحة ٥٧</p>" }] },
    en: { title: "The chemistry of nutrition", intro: "Food is chemicals! Carbohydrates, proteins and fats give your body energy and build its cells. 🍞🥩🧈",
      sections: [{ icon: "🍞", h: "The main nutrients", html: "<ul><li><b>Carbohydrates</b> (sugars and starches): the main energy source. Simple sugars like glucose, double sugars like sucrose, complex ones like starch. We test for starch with <b>iodine</b> (dark blue).</li><li><b>Proteins</b>: for building and growth and renewing cells; made of <b>amino acids</b>.</li><li><b>Fats</b>: stored energy; leave a see-through spot on paper.</li></ul>" },
        { icon: "🏷️", h: "Nutrition labels", html: "<p>They show the energy (in calories or kilojoules) and the carbohydrates, proteins, fats, sugar and salt per serving. Too much sugar and fat leads to obesity.</p><p>Carbohydrates and fats are made of C, H and O; proteins also contain <b>nitrogen</b>.</p><p class=\"pg\">📄 Page 57</p>" }] }
  }, [
    [["المصدر الرئيسي للطاقة في الجسم:", "الكربوهيدرات", "الفيتامينات|الماء|الأملاح", "المصدر الرئيسي للطاقة هو {}."], ["The body's main energy source:", "carbohydrates", "vitamins|water|minerals", "The main energy source is {}."]],
    [["العناصر الغذائية التي تبني الجسم وتجدد خلاياه:", "البروتينات", "السكريات|الدهون فقط|الألياف", "تبني {} الجسم."], ["Nutrients that build the body and renew cells:", "proteins", "sugars|only fats|fibre", "{} build the body."]],
    [["تتكون البروتينات من وحدات تسمى:", "الأحماض الأمينية", "الجلوكوز|الأحماض الدهنية فقط|النشا", "تتكون البروتينات من {}."], ["Proteins are made of units called:", "amino acids", "glucose|only fatty acids|starch", "Proteins are made of {}."]],
    [["نكشف عن النشا باستخدام محلول:", "اليود", "الملح|الخل|الصودا", "نكشف عن النشا ب{}."], ["We test for starch with:", "iodine solution", "salt water|vinegar|soda", "We test for starch with {}."]],
    [["لون النشا مع محلول اليود:", "أزرق داكن", "أحمر|أصفر|أخضر فاتح", "يصبح النشا مع اليود {}."], ["Starch with iodine turns:", "dark blue", "red|yellow|light green", "Starch with iodine turns {}."]],
    [["الدهون تترك على الورق:", "بقعة شفافة", "بقعة زرقاء|ثقبًا|لونًا أحمر", "تترك الدهون على الورق {}."], ["Fats leave on paper a:", "see-through spot", "blue spot|hole|red colour", "Fats leave a {} on paper."]],
    [["من السكريات الأحادية:", "الجلوكوز", "النشا|السكروز|السليلوز", "من السكريات الأحادية {}."], ["A simple sugar:", "glucose", "starch|sucrose|cellulose", "{} is a simple sugar."]],
    [["سكر المائدة (سكر القصب) هو:", "السكروز", "الجلوكوز|النشا|الجليكوجين", "سكر المائدة هو {}."], ["Table sugar is:", "sucrose", "glucose|starch|glycogen", "Table sugar is {}."]],
    [["من الكربوهيدرات العديدة (المعقدة):", "النشا", "الجلوكوز|الفركتوز|السكروز", "من الكربوهيدرات المعقدة {}."], ["A complex carbohydrate:", "starch", "glucose|fructose|sucrose", "{} is a complex carbohydrate."]],
    [["العنصر الموجود في البروتينات وغير موجود في الكربوهيدرات:", "النيتروجين", "الكربون|الهيدروجين|الأكسجين", "تحتوي البروتينات على {}."], ["The element in proteins but not in carbohydrates:", "nitrogen", "carbon|hydrogen|oxygen", "Proteins contain {}."]],
    [["تتكون الكربوهيدرات من العناصر:", "الكربون والهيدروجين والأكسجين", "الحديد والكالسيوم|النيتروجين فقط|الصوديوم والكلور", "تتكون الكربوهيدرات من {}."], ["Carbohydrates are made of:", "carbon, hydrogen and oxygen", "iron and calcium|only nitrogen|sodium and chlorine", "Carbohydrates are made of {}."]],
    [["الدهون في الجسم تعمل كـ:", "مخزن للطاقة", "مصدر للبروتين|ناقل للأكسجين|عظام", "تعمل الدهون كـ{}."], ["In the body, fats act as:", "an energy store", "a protein source|an oxygen carrier|bones", "Fats act as {}."]],
    [["من مصادر البروتين:", "البيض والعدس واللحوم", "السكر والحلوى|الزيت فقط|المشروبات الغازية", "من مصادر البروتين {}."], ["A source of protein:", "eggs, lentils and meat", "sugar and sweets|only oil|soft drinks", "{} are protein sources."]],
    [["من مصادر الكربوهيدرات:", "الخبز والأرز والبطاطس", "اللحم والسمك|الزبد فقط|الملح", "من مصادر الكربوهيدرات {}."], ["A source of carbohydrates:", "bread, rice and potatoes", "meat and fish|only butter|salt", "{} are carbohydrate sources."]],
    [["من مصادر الدهون:", "الزبد والزيوت", "الخبز|التفاح|الماء", "من مصادر الدهون {}."], ["A source of fats:", "butter and oils", "bread|apples|water", "{} are sources of fat."]],
    [["بطاقة القيمة الغذائية توضح:", "مكونات الطعام وطاقته", "سعر المنتج فقط|اسم البائع|لون العبوة", "توضح بطاقة القيمة الغذائية {}."], ["A nutrition label shows:", "what the food contains and its energy", "only the price|the seller's name|the pack colour", "A nutrition label shows {}."]],
    [["تقاس الطاقة في الطعام بـ:", "السعرات الحرارية أو الكيلوجول", "الجرام فقط|المتر|اللتر", "تقاس طاقة الطعام ب{}."], ["Food energy is measured in:", "calories or kilojoules", "only grams|metres|litres", "Food energy is measured in {}."]],
    [["الإكثار من السكريات والدهون قد يسبب:", "السمنة", "النحافة الشديدة دائمًا|قوة العظام|تحسن النظر", "الإكثار من السكريات قد يسبب {}."], ["Eating too much sugar and fat can cause:", "obesity", "always extreme thinness|strong bones|better eyesight", "Too much sugar and fat can cause {}."]],
    [["يُخزَّن الجلوكوز الزائد في الكبد والعضلات على صورة:", "الجليكوجين", "النشا النباتي|البروتين|الماء", "يخزن الجلوكوز الزائد على صورة {}."], ["Extra glucose is stored in the liver and muscles as:", "glycogen", "plant starch|protein|water", "Extra glucose is stored as {}."]],
    [["يخزن النبات الغذاء الزائد على صورة:", "النشا", "الجليكوجين|البروتين الحيواني|الدهون الحيوانية", "يخزن النبات الغذاء على صورة {}."], ["Plants store extra food as:", "starch", "glycogen|animal protein|animal fat", "Plants store food as {}."]],
    [["الغذاء المتوازن يحتوي على:", "جميع العناصر الغذائية بنسب مناسبة", "الدهون فقط|السكريات فقط|البروتين فقط", "الغذاء المتوازن يحتوي على {}."], ["A balanced diet contains:", "all nutrients in the right amounts", "only fats|only sugars|only protein", "A balanced diet contains {}."]],
    [["جرام الدهون يعطي طاقة:", "أكبر من جرام الكربوهيدرات", "أقل من جرام الكربوهيدرات|صفرًا|مساوية للماء", "جرام الدهون يعطي طاقة {}."], ["A gram of fat gives energy that is:", "more than a gram of carbohydrate", "less than a gram of carbohydrate|zero|the same as water", "A gram of fat gives {}."]]
  ], [
    [["الكربوهيدرات", "مركبات تمد الجسم بالطاقة"], ["carbohydrates", "compounds that give the body energy"]],
    [["البروتينات", "مركبات تبني الجسم من أحماض أمينية"], ["proteins", "body-building compounds made of amino acids"]],
    [["الدهون", "مخزن للطاقة في الجسم"], ["fats", "the body's energy store"]],
    [["محلول اليود", "كاشف يحول النشا للأزرق الداكن"], ["iodine solution", "a test that turns starch dark blue"]],
    [["السعر الحراري", "وحدة لقياس طاقة الغذاء"], ["calorie", "a unit for food energy"]]
  ]);
})();
