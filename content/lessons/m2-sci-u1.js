/* m2 (prep 2) science + science_en - unit 1 (built by tools/sciasm8.ps1) */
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
  const CH = 1;
  // ===== 1-1 حالات المادة =====
  lesson(1, {
    ar: { title: "حالات المادة", intro: "كل ما حولنا مادة تتكون من جسيمات صغيرة جدًا في حركة مستمرة. ترتيب هذه الجسيمات يحدد حالة المادة! 🧊💧💨",
      sections: [{ icon: "⚛️", h: "النظرية الجسيمية (الحركية) للمادة", html: "<ul><li>تتكون المادة من جسيمات (ذرات أو جزيئات) صغيرة جدًا.</li><li>الجسيمات في حركة مستمرة، وتزداد سرعتها بارتفاع درجة الحرارة.</li><li>بين الجسيمات مسافات بينية وقوى تجاذب.</li></ul>" },
        { icon: "🧊", h: "الحالات الثلاث", html: "<ul><li><b>الصلبة</b>: الجسيمات متقاربة جدًا ومرتبة، تهتز في أماكنها، قوى التجاذب كبيرة، لها شكل وحجم ثابتان.</li><li><b>السائلة</b>: الجسيمات متقاربة لكنها تنزلق فوق بعضها، لها حجم ثابت وتأخذ شكل الإناء.</li><li><b>الغازية</b>: الجسيمات متباعدة جدًا وتتحرك بحرية وسرعة، قوى التجاذب ضعيفة جدًا، ليس لها شكل ولا حجم ثابت ويمكن ضغطها.</li></ul><p class=\"pg\">📄 صفحة ٢</p>" }] },
    en: { title: "States of matter", intro: "Everything around us is matter, made of tiny particles that are always moving. How the particles are arranged decides the state of matter! 🧊💧💨",
      sections: [{ icon: "⚛️", h: "The particle (kinetic) theory", html: "<ul><li>Matter is made of very tiny particles (atoms or molecules).</li><li>The particles are always moving, and they move faster when the temperature rises.</li><li>There are spaces and attractive forces between the particles.</li></ul>" },
        { icon: "🧊", h: "The three states", html: "<ul><li><b>Solid</b>: particles very close and ordered, they vibrate in place, strong attraction, fixed shape and volume.</li><li><b>Liquid</b>: particles close but slide over each other, fixed volume, takes the shape of its container.</li><li><b>Gas</b>: particles far apart and moving fast and freely, very weak attraction, no fixed shape or volume, can be compressed.</li></ul><p class=\"pg\">📄 Page 2</p>" }] }
  }, [
    [["تتكون المادة من:", "جسيمات صغيرة جدًا", "قطعة واحدة متصلة|فراغ فقط|ضوء", "تتكون المادة من {}."], ["Matter is made of:", "very tiny particles", "one solid piece|empty space only|light", "Matter is made of {}."]],
    [["جسيمات المادة دائمًا في حالة:", "حركة مستمرة", "سكون تام|اختفاء|ذوبان", "جسيمات المادة في {}."], ["The particles of matter are always:", "moving", "completely still|disappearing|melting", "The particles of matter are always {}."]],
    [["بارتفاع درجة الحرارة تصبح حركة الجسيمات:", "أسرع", "أبطأ|متوقفة|كما هي", "بارتفاع الحرارة تصبح حركة الجسيمات {}."], ["When temperature rises, the particles move:", "faster", "slower|not at all|the same", "When temperature rises, particles move {}."]],
    [["حالة المادة التي لها شكل وحجم ثابتان:", "الصلبة", "السائلة|الغازية|البلازما", "المادة {} لها شكل وحجم ثابتان."], ["The state with fixed shape and volume:", "solid", "liquid|gas|plasma", "A {} has a fixed shape and volume."]],
    [["حالة المادة التي لها حجم ثابت وتأخذ شكل الإناء:", "السائلة", "الصلبة|الغازية|المتجمدة", "المادة {} تأخذ شكل الإناء."], ["The state with fixed volume that takes the container's shape:", "liquid", "solid|gas|frozen", "A {} takes the shape of its container."]],
    [["حالة المادة التي ليس لها شكل ولا حجم ثابت:", "الغازية", "الصلبة|السائلة|البلورية", "المادة {} ليس لها شكل ولا حجم ثابت."], ["The state with no fixed shape or volume:", "gas", "solid|liquid|crystal", "A {} has no fixed shape or volume."]],
    [["جسيمات المادة الصلبة:", "تهتز في أماكنها", "تتحرك بحرية تامة|تنزلق فوق بعضها|متباعدة جدًا", "جسيمات الصلب {}."], ["The particles of a solid:", "vibrate in place", "move completely freely|slide over each other|are far apart", "The particles of a solid {}."]],
    [["جسيمات السائل:", "تنزلق فوق بعضها", "ثابتة لا تتحرك|متباعدة جدًا|مرتبة في صفوف ثابتة", "جسيمات السائل {}."], ["The particles of a liquid:", "slide over each other", "do not move|are very far apart|stay in fixed rows", "The particles of a liquid {}."]],
    [["قوى التجاذب بين الجسيمات أكبر ما يمكن في الحالة:", "الصلبة", "الغازية|السائلة|لا فرق", "قوى التجاذب أكبر في الحالة {}."], ["Attractive forces are strongest in a:", "solid", "gas|liquid|no difference", "Attraction is strongest in a {}."]],
    [["قوى التجاذب بين الجسيمات أضعف ما يمكن في الحالة:", "الغازية", "الصلبة|السائلة|البلورية", "قوى التجاذب أضعف في الحالة {}."], ["Attractive forces are weakest in a:", "gas", "solid|liquid|crystal", "Attraction is weakest in a {}."]],
    [["المسافات البينية أكبر ما يمكن في:", "الغازات", "الصلبة|السوائل|المعادن", "المسافات البينية أكبر في {}."], ["The spaces between particles are largest in:", "gases", "solids|liquids|metals", "Spaces are largest in {}."]],
    [["الحالة التي يمكن ضغطها بسهولة:", "الغازية", "الصلبة|السائلة|لا شيء", "يمكن ضغط المادة {} بسهولة."], ["The state that can be compressed easily:", "gas", "solid|liquid|none", "A {} can be compressed easily."]],
    [["الهواء داخل البالون مثال على مادة:", "غازية", "صلبة|سائلة|بلورية", "الهواء مادة {}."], ["The air inside a balloon is a:", "gas", "solid|liquid|crystal", "Air is a {}."]],
    [["الزيت مثال على مادة:", "سائلة", "صلبة|غازية|متجمدة", "الزيت مادة {}."], ["Cooking oil is a:", "liquid", "solid|gas|frozen solid", "Oil is a {}."]],
    [["الحديد في درجة حرارة الغرفة مادة:", "صلبة", "سائلة|غازية|غير مادية", "الحديد في درجة حرارة الغرفة مادة {}."], ["At room temperature iron is a:", "solid", "liquid|gas|non-material", "At room temperature iron is a {}."]],
    [["انتشار رائحة العطر في الغرفة دليل على أن جسيمات الغاز:", "تتحرك وبينها مسافات", "ثابتة|ليس بينها مسافات|تتحول إلى صلب", "انتشار العطر دليل على أن جسيمات الغاز {}."], ["A perfume smell spreading in a room shows that gas particles:", "move and have spaces between them", "are still|have no spaces|turn solid", "Perfume spreading shows gas particles {}."]],
    [["ذوبان السكر في الماء دليل على وجود:", "مسافات بينية بين جزيئات الماء", "قوى تنافر فقط|جسيمات ثابتة|مادة صلبة واحدة", "ذوبان السكر دليل على وجود {}."], ["Sugar dissolving in water shows there are:", "spaces between water molecules", "only repelling forces|still particles|one solid piece", "Sugar dissolving shows there are {}."]],
    [["أصغر جزء من المادة يحمل خواصها:", "الجزيء", "الخلية|البلورة الكبيرة|القطرة", "أصغر جزء يحمل خواص المادة هو {}."], ["The smallest part of a substance with its properties:", "a molecule", "a cell|a big crystal|a drop", "The smallest part with the substance's properties is {}."]],
    [["الماء يوجد في الطبيعة في:", "الحالات الثلاث", "حالة واحدة فقط|حالتين فقط|ولا حالة", "يوجد الماء في {}."], ["In nature water exists in:", "all three states", "one state only|two states only|no state", "Water exists in {}."]],
    [["الصورة الصلبة للماء:", "الثلج", "البخار|الندى|المطر", "الصورة الصلبة للماء هي {}."], ["The solid form of water is:", "ice", "steam|dew|rain", "The solid form of water is {}."]],
    [["النظرية التي تفسر سلوك المادة بحركة جسيماتها:", "النظرية الحركية (الجسيمية)", "نظرية فيثاغورث|نظرية التطور|نظرية الانفجار", "تفسر {} سلوك المادة."], ["The theory that explains matter by moving particles:", "the kinetic (particle) theory", "Pythagoras' theorem|evolution theory|the explosion theory", "{} explains how matter behaves."]],
    [["يمكن ملء أسطوانة غاز بكمية كبيرة من الغاز لأن الغاز:", "قابل للانضغاط", "له حجم ثابت|صلب|لا يتحرك", "يمكن ملء الأسطوانة لأن الغاز {}."], ["A gas cylinder can hold a lot of gas because gas:", "can be compressed", "has a fixed volume|is solid|does not move", "A cylinder holds lots of gas because gas {}."]]
  ], [
    [["المادة", "كل ما له كتلة ويشغل حيزًا"], ["matter", "anything that has mass and takes up space"]],
    [["الجزيء", "أصغر جزء من المادة يحمل خواصها"], ["molecule", "the smallest part of a substance with its properties"]],
    [["المسافات البينية", "المسافات بين جسيمات المادة"], ["intermolecular spaces", "the spaces between particles"]],
    [["قوى التجاذب", "قوى تربط الجسيمات ببعضها"], ["attractive forces", "forces that hold particles together"]],
    [["الانضغاط", "تقليل حجم المادة بالضغط"], ["compression", "making something take less space by pressing"]]
  ]);

  // ===== 1-2 تغير حالات المادة =====
  lesson(2, {
    ar: { title: "تغير حالات المادة", intro: "يذوب الثلج ويغلي الماء ويتكاثف البخار... كلها تغيرات فيزيائية في حالة المادة! 🔄",
      sections: [{ icon: "🔄", h: "التحولات", html: "<ul><li><b>الانصهار</b>: صلب ← سائل (بالتسخين). <b>درجة الانصهار</b> للثلج 0°س.</li><li><b>التجمد</b>: سائل ← صلب (بالتبريد).</li><li><b>التبخر/الغليان</b>: سائل ← غاز. <b>درجة غليان</b> الماء النقي 100°س عند الضغط الجوي المعتاد.</li><li><b>التكاثف</b>: غاز ← سائل.</li><li><b>التسامي</b>: صلب ← غاز مباشرة، مثل اليود والنفثالين والثلج الجاف.</li></ul>" },
        { icon: "🌡️", h: "ملاحظات", html: "<p>التبخر يحدث عند سطح السائل في أي درجة حرارة، أما الغليان فيحدث في كل السائل عند درجة الغليان. تغير الحالة <b>تغير فيزيائي</b> لا تتكون فيه مادة جديدة. أثناء الانصهار أو الغليان تظل درجة الحرارة <b>ثابتة</b>.</p><p class=\"pg\">📄 صفحة ١٠</p>" }] },
    en: { title: "Changes of state", intro: "Ice melts, water boils, steam condenses… all physical changes in the state of matter! 🔄",
      sections: [{ icon: "🔄", h: "The changes", html: "<ul><li><b>Melting</b>: solid → liquid (heating). The <b>melting point</b> of ice is 0 °C.</li><li><b>Freezing</b>: liquid → solid (cooling).</li><li><b>Evaporation/boiling</b>: liquid → gas. Pure water <b>boils</b> at 100 °C at normal pressure.</li><li><b>Condensation</b>: gas → liquid.</li><li><b>Sublimation</b>: solid → gas directly, e.g. iodine, naphthalene and dry ice.</li></ul>" },
        { icon: "🌡️", h: "Notes", html: "<p>Evaporation happens at the surface at any temperature; boiling happens throughout the liquid at the boiling point. A change of state is a <b>physical change</b>: no new substance forms. During melting or boiling the temperature stays <b>constant</b>.</p><p class=\"pg\">📄 Page 10</p>" }] }
  }, [
    [["تحول المادة من الحالة الصلبة إلى السائلة:", "الانصهار", "التجمد|التكاثف|التسامي", "تحول الصلب إلى سائل يسمى {}."], ["Solid turning into liquid is:", "melting", "freezing|condensation|sublimation", "Solid to liquid is called {}."]],
    [["تحول المادة من السائلة إلى الصلبة:", "التجمد", "الانصهار|الغليان|التبخر", "تحول السائل إلى صلب يسمى {}."], ["Liquid turning into solid is:", "freezing", "melting|boiling|evaporation", "Liquid to solid is called {}."]],
    [["تحول المادة من الغازية إلى السائلة:", "التكاثف", "التبخر|الانصهار|التسامي", "تحول الغاز إلى سائل يسمى {}."], ["Gas turning into liquid is:", "condensation", "evaporation|melting|sublimation", "Gas to liquid is called {}."]],
    [["تحول المادة من الصلبة إلى الغازية مباشرة:", "التسامي", "الانصهار|التكاثف|التجمد", "تحول الصلب إلى غاز مباشرة يسمى {}."], ["Solid turning straight into gas is:", "sublimation", "melting|condensation|freezing", "Solid straight to gas is called {}."]],
    [["درجة انصهار الثلج:", "0°س", "100°س|50°س|−10°س", "درجة انصهار الثلج {}."], ["The melting point of ice is:", "0 °C", "100 °C|50 °C|−10 °C", "Ice melts at {}."]],
    [["درجة غليان الماء النقي عند الضغط الجوي المعتاد:", "100°س", "0°س|50°س|200°س", "يغلي الماء النقي عند {}."], ["Pure water boils at normal pressure at:", "100 °C", "0 °C|50 °C|200 °C", "Pure water boils at {}."]],
    [["من المواد التي تتسامى:", "اليود", "الماء|الحديد|الزيت", "من المواد التي تتسامى {}."], ["A substance that sublimes:", "iodine", "water|iron|oil", "{} sublimes."]],
    [["كرات النفثالين تصغر في الدولاب بسبب:", "التسامي", "الانصهار|التكاثف|التجمد", "تصغر كرات النفثالين بسبب {}."], ["Mothballs get smaller in a wardrobe because of:", "sublimation", "melting|condensation|freezing", "Mothballs shrink because of {}."]],
    [["تغير حالة المادة يعتبر تغيرًا:", "فيزيائيًا", "كيميائيًا|نوويًا|حيويًا", "تغير الحالة تغير {}."], ["A change of state is a:", "physical change", "chemical change|nuclear change|biological change", "A change of state is a {}."]],
    [["أثناء انصهار الثلج تظل درجة الحرارة:", "ثابتة", "تزداد بسرعة|تقل|تتذبذب", "أثناء الانصهار تظل الحرارة {}."], ["While ice melts, the temperature:", "stays constant", "rises fast|drops|keeps jumping", "While ice melts the temperature {}."]],
    [["التبخر يحدث عند:", "سطح السائل وفي أي درجة حرارة", "درجة 100°س فقط|داخل الصلب|القطبين فقط", "التبخر يحدث عند {}."], ["Evaporation happens:", "at the liquid's surface at any temperature", "only at 100 °C|inside solids|only at the poles", "Evaporation happens {}."]],
    [["الغليان يحدث:", "في جميع أجزاء السائل عند درجة الغليان", "على السطح فقط في أي درجة|في الصلب فقط|في الثلاجة", "الغليان يحدث {}."], ["Boiling happens:", "throughout the liquid at the boiling point", "only at the surface at any temperature|only in solids|in the fridge", "Boiling happens {}."]],
    [["تكون قطرات الماء على السطح الخارجي لكوب ماء مثلج سببه:", "التكاثف", "التبخر|الانصهار|التسامي", "تتكون قطرات على الكوب المثلج بسبب {}."], ["Drops forming outside a glass of iced water are due to:", "condensation", "evaporation|melting|sublimation", "Drops outside a cold glass are due to {}."]],
    [["جفاف الملابس المبللة على الحبل سببه:", "التبخر", "التكاثف|التجمد|التسامي", "جفاف الملابس سببه {}."], ["Wet clothes drying on a line is due to:", "evaporation", "condensation|freezing|sublimation", "Clothes dry because of {}."]],
    [["عند تسخين الصلب تزداد طاقة جسيماته فـ:", "تتباعد وتتحرر من أماكنها", "تتوقف عن الحركة|تتلاصق أكثر|تختفي", "عند تسخين الصلب جسيماته {}."], ["When a solid is heated its particles gain energy and:", "move apart and break free", "stop moving|stick closer|vanish", "Heated particles {}."]],
    [["الثلج الجاف هو:", "ثاني أكسيد الكربون الصلب", "ماء متجمد عادي|ملح|سكر", "الثلج الجاف هو {}."], ["Dry ice is:", "solid carbon dioxide", "ordinary frozen water|salt|sugar", "Dry ice is {}."]],
    [["إضافة الملح إلى الماء تجعل درجة غليانه:", "أعلى من 100°س", "أقل من 100°س|صفرًا|لا يغلي", "إضافة الملح تجعل درجة الغليان {}."], ["Adding salt to water makes its boiling point:", "higher than 100 °C", "lower than 100 °C|zero|it never boils", "Salt makes the boiling point {}."]],
    [["في المرتفعات العالية يغلي الماء عند درجة:", "أقل من 100°س", "أعلى من 100°س|100°س بالضبط|لا يغلي", "في المرتفعات يغلي الماء عند {}."], ["On high mountains water boils at:", "less than 100 °C", "more than 100 °C|exactly 100 °C|never", "On high mountains water boils at {}."]],
    [["التجمد عكس:", "الانصهار", "التكاثف|التسامي|الغليان", "التجمد عكس {}."], ["Freezing is the opposite of:", "melting", "condensation|sublimation|boiling", "Freezing is the opposite of {}."]],
    [["التكاثف عكس:", "التبخر", "الانصهار|التجمد|التسامي", "التكاثف عكس {}."], ["Condensation is the opposite of:", "evaporation", "melting|freezing|sublimation", "Condensation is the opposite of {}."]],
    [["تكون الندى على أوراق النبات صباحًا مثال على:", "التكاثف", "التبخر|الانصهار|الغليان", "تكون الندى مثال على {}."], ["Dew on leaves in the morning is an example of:", "condensation", "evaporation|melting|boiling", "Dew is an example of {}."]],
    [["الشمعة عندما تنصهر ثم تتجمد يحدث لها تغير:", "فيزيائي", "كيميائي فقط|نووي|لا يحدث تغير", "انصهار الشمع وتجمده تغير {}."], ["Wax melting then solidifying again is a:", "physical change", "only chemical change|nuclear change|no change", "Wax melting and setting is a {}."]]
  ], [
    [["الانصهار", "تحول الصلب إلى سائل"], ["melting", "solid turning into liquid"]],
    [["التكاثف", "تحول الغاز إلى سائل"], ["condensation", "gas turning into liquid"]],
    [["التسامي", "تحول الصلب إلى غاز مباشرة"], ["sublimation", "solid turning straight into gas"]],
    [["درجة الغليان", "درجة يتحول عندها السائل كله إلى غاز"], ["boiling point", "the temperature at which a liquid boils"]],
    [["التغير الفيزيائي", "تغير لا تتكون فيه مادة جديدة"], ["physical change", "a change in which no new substance forms"]]
  ]);

  // ===== 1-3 الطاقة الداخلية ودرجة الحرارة =====
  lesson(3, {
    ar: { title: "الطاقة الداخلية ودرجة الحرارة", intro: "ما الفرق بين الحرارة ودرجة الحرارة؟ ولماذا يحتاج حوض الاستحمام وقتًا أطول من الكوب ليسخن؟ 🌡️🔥",
      sections: [{ icon: "🔥", h: "المفاهيم", html: "<ul><li><b>الطاقة الحركية للجسيمات</b>: تزداد بارتفاع درجة الحرارة.</li><li><b>درجة الحرارة</b>: مقياس لمتوسط الطاقة الحركية لجسيمات المادة، وتُقاس بـ<b>الترمومتر</b> بوحدة السيليزية (°س) أو الكلفن (K).</li><li><b>الطاقة الداخلية</b>: مجموع طاقات جميع جسيمات المادة، وتعتمد على درجة الحرارة <b>وكمية المادة</b>.</li><li><b>الحرارة</b>: طاقة تنتقل من الجسم الأسخن إلى الأبرد، وتُقاس بـ<b>الجول</b>.</li></ul>" },
        { icon: "⚖️", h: "الاتزان الحراري", html: "<p>عند تلامس جسمين مختلفين في درجة الحرارة تنتقل الحرارة من الساخن إلى البارد حتى تتساوى درجتا حرارتهما (<b>الاتزان الحراري</b>).</p><p>حوض ماء دافئ قد تكون طاقته الداخلية أكبر من كوب شاي ساخن لأن كمية الماء فيه أكبر.</p><p class=\"pg\">📄 صفحة ٢١</p>" }] },
    en: { title: "Internal energy and temperature", intro: "What is the difference between heat and temperature? And why does a bathtub take longer to warm up than a cup? 🌡️🔥",
      sections: [{ icon: "🔥", h: "The ideas", html: "<ul><li><b>Kinetic energy of particles</b>: increases as temperature rises.</li><li><b>Temperature</b>: a measure of the average kinetic energy of the particles, measured with a <b>thermometer</b> in degrees Celsius (°C) or kelvin (K).</li><li><b>Internal energy</b>: the total energy of all the particles; it depends on temperature <b>and the amount of matter</b>.</li><li><b>Heat</b>: energy moving from a hotter object to a colder one, measured in <b>joules</b>.</li></ul>" },
        { icon: "⚖️", h: "Thermal equilibrium", html: "<p>When two objects at different temperatures touch, heat flows from the hot one to the cold one until their temperatures are equal (<b>thermal equilibrium</b>).</p><p>A tub of warm water can have more internal energy than a cup of hot tea because it has much more water.</p><p class=\"pg\">📄 Page 21</p>" }] }
  }, [
    [["مقياس لمتوسط الطاقة الحركية لجسيمات المادة:", "درجة الحرارة", "الحرارة|الكتلة|الحجم", "{} مقياس لمتوسط الطاقة الحركية."], ["A measure of the average kinetic energy of particles:", "temperature", "heat|mass|volume", "{} measures average kinetic energy."]],
    [["مجموع طاقات جميع جسيمات المادة:", "الطاقة الداخلية", "درجة الحرارة|الكثافة|الوزن", "مجموع طاقات الجسيمات يسمى {}."], ["The total energy of all the particles:", "internal energy", "temperature|density|weight", "The total energy of the particles is {}."]],
    [["الطاقة التي تنتقل من الجسم الأسخن إلى الأبرد:", "الحرارة", "درجة الحرارة|الضوء فقط|الصوت", "تسمى الطاقة المنتقلة من الساخن للبارد {}."], ["Energy moving from a hotter object to a colder one:", "heat", "temperature|only light|sound", "Energy flowing from hot to cold is {}."]],
    [["أداة قياس درجة الحرارة:", "الترمومتر", "الميزان|المسطرة|البارومتر", "نقيس درجة الحرارة ب{}."], ["The instrument for measuring temperature:", "a thermometer", "a balance|a ruler|a barometer", "We measure temperature with {}."]],
    [["وحدة قياس الحرارة (كمية الطاقة):", "الجول", "السيليزية|المتر|الكيلوجرام", "تقاس كمية الحرارة ب{}."], ["The unit of heat (energy):", "the joule", "degree Celsius|the metre|the kilogram", "Heat is measured in {}."]],
    [["من وحدات قياس درجة الحرارة:", "السيليزية والكلفن", "الجول والواط|المتر والسنتيمتر|اللتر والملليلتر", "تقاس درجة الحرارة ب{}."], ["Units of temperature are:", "degrees Celsius and kelvin", "joules and watts|metres and centimetres|litres and millilitres", "Temperature is measured in {}."]],
    [["تعتمد الطاقة الداخلية على درجة الحرارة و:", "كمية المادة", "لون المادة|شكل الإناء|اسم المادة", "تعتمد الطاقة الداخلية على الحرارة و{}."], ["Internal energy depends on temperature and:", "the amount of matter", "the colour|the container shape|the name", "Internal energy depends on temperature and {}."]],
    [["عند ارتفاع درجة حرارة المادة فإن طاقة جسيماتها الحركية:", "تزداد", "تقل|تنعدم|لا تتغير", "عند ارتفاع الحرارة طاقة الجسيمات {}."], ["When a substance gets hotter, its particles' kinetic energy:", "increases", "decreases|becomes zero|stays the same", "When it gets hotter, kinetic energy {}."]],
    [["تنتقل الحرارة دائمًا من الجسم:", "الأعلى في درجة الحرارة إلى الأقل", "الأقل إلى الأعلى|الأكبر حجمًا إلى الأصغر|الأثقل إلى الأخف", "تنتقل الحرارة من الجسم {}."], ["Heat always flows from the object:", "at higher temperature to lower", "at lower to higher|bigger to smaller|heavier to lighter", "Heat flows from the object {}."]],
    [["تساوي درجتي حرارة جسمين متلامسين يسمى:", "الاتزان الحراري", "التسامي|التكاثف|الانصهار", "تساوي درجتي الحرارة يسمى {}."], ["When two touching objects reach the same temperature it is:", "thermal equilibrium", "sublimation|condensation|melting", "Equal temperatures is called {}."]],
    [["حوض ماء دافئ وكوب ماء ساخن، الطاقة الداخلية الأكبر غالبًا في:", "الحوض لأن كمية الماء أكبر", "الكوب دائمًا|متساويتان دائمًا|لا يوجد طاقة", "الطاقة الداخلية الأكبر في {}."], ["A tub of warm water and a cup of hot water: more internal energy is usually in:", "the tub, because it has more water", "the cup always|they are always equal|neither", "More internal energy is in {}."]],
    [["إذا وضعت ملعقة باردة في شاي ساخن فإن الحرارة تنتقل:", "من الشاي إلى الملعقة", "من الملعقة إلى الشاي|لا تنتقل|إلى الهواء فقط", "تنتقل الحرارة {}."], ["A cold spoon in hot tea: heat moves:", "from the tea to the spoon", "from the spoon to the tea|not at all|only to the air", "Heat moves {}."]],
    [["الصفر المطلق على تدريج كلفن:", "0 K", "100 K|273 K|−273 K", "الصفر المطلق هو {}."], ["Absolute zero on the kelvin scale is:", "0 K", "100 K|273 K|−273 K", "Absolute zero is {}."]],
    [["درجة 0°س تساوي على تدريج كلفن:", "273 K", "0 K|100 K|373 K", "0°س تساوي {}."], ["0 °C on the kelvin scale is:", "273 K", "0 K|100 K|373 K", "0 °C equals {}."]],
    [["الإحساس باللمس لتقدير درجة الحرارة:", "غير دقيق", "دقيق جدًا|أفضل من الترمومتر|مستحيل", "الإحساس باللمس {}."], ["Using touch to judge temperature is:", "not accurate", "very accurate|better than a thermometer|impossible", "Touch is {}."]],
    [["يحتوي الترمومتر الطبي غالبًا على سائل يتمدد بالحرارة مثل:", "الكحول الملون أو الزئبق", "الماء المالح|الزيت|العسل", "يحتوي الترمومتر على {}."], ["A thermometer usually contains a liquid that expands, such as:", "coloured alcohol or mercury", "salt water|oil|honey", "A thermometer contains {}."]],
    [["عند تبريد المادة فإن حركة جسيماتها:", "تبطؤ", "تزداد|لا تتغير|تتسارع جدًا", "عند التبريد حركة الجسيمات {}."], ["When a substance cools, its particles:", "slow down", "speed up|stay the same|race faster", "When it cools, particles {}."]],
    [["إذا تساوت درجتا حرارة جسمين متلامسين فإن الحرارة:", "لا تنتقل بينهما", "تنتقل من الأكبر حجمًا|تنتقل للأثقل|تتضاعف", "إذا تساوت درجتا الحرارة فالحرارة {}."], ["If two touching objects have the same temperature, heat:", "does not flow between them", "flows from the bigger one|flows to the heavier one|doubles", "At equal temperature heat {}."]],
    [["درجة حرارة جسم الإنسان الطبيعية تقريبًا:", "37°س", "100°س|0°س|50°س", "درجة حرارة الإنسان الطبيعية {}."], ["Normal human body temperature is about:", "37 °C", "100 °C|0 °C|50 °C", "Normal body temperature is {}."]],
    [["كوبان من الماء في نفس درجة الحرارة، أحدهما ضعف الآخر في الكمية. الأكبر طاقة داخلية:", "الكوب ذو الكمية الأكبر", "الكوب الأصغر|متساويان|لا يمكن التحديد أبدًا", "الأكبر طاقة داخلية هو {}."], ["Two cups of water at the same temperature, one with twice as much water. More internal energy:", "the cup with more water", "the smaller cup|they are equal|can never be known", "More internal energy is in {}."]],
    [["الحرارة والدرجة الحرارية:", "مفهومان مختلفان", "شيء واحد|لا علاقة بينهما أبدًا|يقاسان بنفس الوحدة", "الحرارة ودرجة الحرارة {}."], ["Heat and temperature are:", "two different ideas", "the same thing|never related|measured in the same unit", "Heat and temperature are {}."]],
    [["عند تسخين الماء تنتقل الطاقة إلى جزيئاته فتزداد:", "طاقته الداخلية", "كتلته|كثافته دائمًا|عدد جزيئاته", "عند التسخين تزداد {}."], ["When water is heated, energy goes to its molecules and its ___ increases.", "internal energy", "mass|density always|number of molecules", "Heating increases its {}."]]
  ], [
    [["درجة الحرارة", "مقياس لمتوسط طاقة حركة الجسيمات"], ["temperature", "a measure of the particles' average kinetic energy"]],
    [["الطاقة الداخلية", "مجموع طاقات جسيمات المادة"], ["internal energy", "the total energy of a substance's particles"]],
    [["الحرارة", "طاقة تنتقل من الساخن إلى البارد"], ["heat", "energy flowing from hot to cold"]],
    [["الاتزان الحراري", "تساوي درجتي حرارة جسمين متلامسين"], ["thermal equilibrium", "two touching objects reaching the same temperature"]],
    [["الجول", "وحدة قياس الطاقة والحرارة"], ["joule", "the unit of energy and heat"]]
  ]);

  // ===== 1-4 طرق انتقال الحرارة =====
  lesson(4, {
    ar: { title: "طرق انتقال الحرارة", intro: "كيف تصل حرارة الشمس إلينا عبر الفضاء؟ ولماذا يسخن مقبض الملعقة المعدنية؟ 🔥➡️",
      sections: [{ icon: "🥄", h: "التوصيل", html: "<p>انتقال الحرارة خلال <b>المواد الصلبة</b> من جسيم لآخر دون انتقال الجسيمات نفسها. <b>المعادن</b> موصلات جيدة للحرارة (النحاس، الألومنيوم)، أما <b>الخشب والبلاستيك والهواء</b> فعوازل.</p>" },
        { icon: "♨️", h: "الحمل", html: "<p>انتقال الحرارة في <b>السوائل والغازات</b> بحركة جسيماتها: الجزء الساخن يصعد لأعلى (كثافته أقل) والبارد يهبط، فتتكون <b>تيارات الحمل</b>. مثل غليان الماء ونسيم البحر.</p>" },
        { icon: "☀️", h: "الإشعاع", html: "<p>انتقال الحرارة على هيئة <b>موجات كهرومغناطيسية</b> لا تحتاج إلى وسط، مثل وصول حرارة الشمس إلى الأرض عبر الفضاء. الأسطح <b>السوداء</b> تمتص الإشعاع أكثر، والأسطح <b>اللامعة والبيضاء</b> تعكسه.</p><p class=\"pg\">📄 صفحة ٣٠</p>" }] },
    en: { title: "Methods of heat transfer", intro: "How does the Sun's heat reach us through space? And why does a metal spoon's handle get hot? 🔥➡️",
      sections: [{ icon: "🥄", h: "Conduction", html: "<p>Heat moving through <b>solids</b> from particle to particle without the particles themselves moving along. <b>Metals</b> are good conductors (copper, aluminium); <b>wood, plastic and air</b> are insulators.</p>" },
        { icon: "♨️", h: "Convection", html: "<p>Heat moving in <b>liquids and gases</b> by the movement of particles: the warm part rises (less dense) and the cold part sinks, making <b>convection currents</b>, as in boiling water and sea breezes.</p>" },
        { icon: "☀️", h: "Radiation", html: "<p>Heat moving as <b>electromagnetic waves</b> that need no medium, like the Sun's heat reaching Earth through space. <b>Black</b> surfaces absorb radiation more; <b>shiny and white</b> surfaces reflect it.</p><p class=\"pg\">📄 Page 30</p>" }] }
  }, [
    [["انتقال الحرارة خلال المواد الصلبة من جسيم لآخر:", "التوصيل", "الحمل|الإشعاع|التبخر", "انتقال الحرارة في الصلب يسمى {}."], ["Heat moving through solids particle to particle:", "conduction", "convection|radiation|evaporation", "Heat through solids is {}."]],
    [["انتقال الحرارة في السوائل والغازات بحركة جسيماتها:", "الحمل", "التوصيل|الإشعاع|التسامي", "انتقال الحرارة في الموائع يسمى {}."], ["Heat moving in liquids and gases by moving particles:", "convection", "conduction|radiation|sublimation", "Heat in fluids is moved by {}."]],
    [["انتقال الحرارة على هيئة موجات لا تحتاج إلى وسط:", "الإشعاع", "التوصيل|الحمل|الانصهار", "انتقال الحرارة بالموجات يسمى {}."], ["Heat moving as waves that need no medium:", "radiation", "conduction|convection|melting", "Heat as waves is {}."]],
    [["تصل حرارة الشمس إلى الأرض بطريقة:", "الإشعاع", "التوصيل|الحمل|التكاثف", "تصل حرارة الشمس ب{}."], ["The Sun's heat reaches Earth by:", "radiation", "conduction|convection|condensation", "The Sun's heat arrives by {}."]],
    [["من المواد الجيدة التوصيل للحرارة:", "النحاس", "الخشب|البلاستيك|الهواء", "{} موصل جيد للحرارة."], ["A good conductor of heat:", "copper", "wood|plastic|air", "{} is a good conductor."]],
    [["من المواد العازلة للحرارة:", "الخشب", "الألومنيوم|النحاس|الحديد", "{} عازل للحرارة."], ["A heat insulator:", "wood", "aluminium|copper|iron", "{} is an insulator."]],
    [["تصنع أواني الطهي من المعادن لأنها:", "جيدة التوصيل للحرارة", "عازلة للحرارة|خفيفة فقط|ملونة", "تصنع الأواني من المعادن لأنها {}."], ["Cooking pots are made of metal because metal is:", "a good conductor of heat", "a heat insulator|only light|colourful", "Pots are metal because metal is {}."]],
    [["تصنع مقابض الأواني من البلاستيك أو الخشب لأنها:", "عازلة للحرارة", "موصلة جيدة|لامعة|ثقيلة", "تصنع المقابض من الخشب لأنه {}."], ["Pan handles are made of plastic or wood because they are:", "heat insulators", "good conductors|shiny|heavy", "Handles are plastic because it is {}."]],
    [["في تيارات الحمل يصعد الجزء الساخن لأعلى لأن:", "كثافته أقل", "كثافته أكبر|وزنه أكبر|لونه أفتح", "يصعد الجزء الساخن لأن {}."], ["In convection currents the warm part rises because it is:", "less dense", "more dense|heavier|lighter in colour", "Warm fluid rises because it is {}."]],
    [["نسيم البحر مثال على انتقال الحرارة بـ:", "الحمل", "التوصيل|الإشعاع فقط|التسامي", "نسيم البحر مثال على {}."], ["A sea breeze is an example of:", "convection", "conduction|only radiation|sublimation", "A sea breeze is an example of {}."]],
    [["الأسطح السوداء:", "تمتص الإشعاع الحراري أكثر", "تعكس الإشعاع أكثر|لا تتأثر|تبرد في الشمس", "الأسطح السوداء {}."], ["Black surfaces:", "absorb heat radiation more", "reflect radiation more|are not affected|cool in the sun", "Black surfaces {}."]],
    [["نرتدي ملابس فاتحة في الصيف لأنها:", "تعكس الإشعاع الحراري", "تمتص الإشعاع أكثر|أثقل|أرخص فقط", "نرتدي الملابس الفاتحة صيفًا لأنها {}."], ["We wear light colours in summer because they:", "reflect heat radiation", "absorb more radiation|are heavier|are only cheaper", "Light clothes {}."]],
    [["توضع أجهزة التكييف في أعلى الغرفة لأن الهواء البارد:", "يهبط لأسفل", "يصعد لأعلى|لا يتحرك|يختفي", "يوضع التكييف أعلى الغرفة لأن الهواء البارد {}."], ["Air conditioners are placed high because cool air:", "sinks", "rises|does not move|disappears", "Air conditioners go high because cool air {}."]],
    [["توضع المدفأة في أسفل الغرفة لأن الهواء الساخن:", "يصعد لأعلى", "يهبط لأسفل|لا يتحرك|يتجمد", "توضع المدفأة أسفل لأن الهواء الساخن {}."], ["Heaters are placed low because warm air:", "rises", "sinks|does not move|freezes", "Heaters go low because warm air {}."]],
    [["الطريقة الوحيدة لانتقال الحرارة في الفراغ:", "الإشعاع", "التوصيل|الحمل|لا يوجد", "في الفراغ تنتقل الحرارة ب{}."], ["The only way heat travels through a vacuum:", "radiation", "conduction|convection|none", "In a vacuum heat travels by {}."]],
    [["الترمس (الدورق الحافظ) يقلل انتقال الحرارة لأنه به:", "فراغ بين جدارين وسطح لامع", "ثقوب كثيرة|ماء مالح|جدار واحد رفيع", "يقلل الترمس انتقال الحرارة لأنه به {}."], ["A vacuum flask keeps heat because it has:", "a vacuum between two walls and shiny surfaces", "many holes|salt water|one thin wall", "A flask has {}."]],
    [["الهواء المحبوس بين طبقات الملابس الصوفية يعمل كـ:", "عازل للحرارة", "موصل جيد|مصدر حرارة|مبرد", "الهواء المحبوس يعمل كـ{}."], ["Air trapped in wool clothes acts as a:", "heat insulator", "good conductor|heat source|cooler", "Trapped air acts as a {}."]],
    [["سخونة مقبض ملعقة معدنية موضوعة في شاي ساخن سببها:", "التوصيل", "الإشعاع|الحمل|التكاثف", "سخونة المقبض بسبب {}."], ["A metal spoon's handle getting hot in hot tea is due to:", "conduction", "radiation|convection|condensation", "The handle gets hot by {}."]],
    [["الإحساس بالدفء عند الجلوس قرب نار المخيم سببه أساسًا:", "الإشعاع", "التوصيل|التكاثف|التجمد", "الدفء قرب النار سببه {}."], ["Feeling warm near a campfire is mainly due to:", "radiation", "conduction|condensation|freezing", "Warmth near a fire is mainly {}."]],
    [["حركة الماء في إناء يغلي على النار مثال على:", "تيارات الحمل", "التوصيل فقط|التسامي|الانصهار", "حركة الماء في الإناء مثال على {}."], ["Water circulating in a boiling pot shows:", "convection currents", "only conduction|sublimation|melting", "Water moving in a boiling pot shows {}."]],
    [["تُطلى خزانات المياه فوق الأسطح باللون الأبيض لكي:", "تعكس أشعة الشمس فيبقى الماء أبرد", "تمتص الحرارة أكثر|تصبح أثقل|تجذب الطيور", "تطلى الخزانات بالأبيض لكي {}."], ["Rooftop water tanks are painted white so that they:", "reflect sunlight and keep the water cooler", "absorb more heat|become heavier|attract birds", "Tanks are white so they {}."]],
    [["السخان الشمسي ألواحه سوداء لكي:", "تمتص أكبر قدر من الإشعاع", "تعكس الضوء|تبدو جميلة فقط|تبرد الماء", "ألواح السخان سوداء لكي {}."], ["Solar heater panels are black so that they:", "absorb as much radiation as possible", "reflect light|only look nice|cool the water", "Solar panels are black to {}."]]
  ], [
    [["التوصيل", "انتقال الحرارة في الصلب من جسيم لآخر"], ["conduction", "heat moving through a solid from particle to particle"]],
    [["الحمل", "انتقال الحرارة بحركة السوائل والغازات"], ["convection", "heat moving by the flow of liquids and gases"]],
    [["الإشعاع", "انتقال الحرارة بموجات لا تحتاج وسطًا"], ["radiation", "heat moving as waves that need no medium"]],
    [["العازل الحراري", "مادة رديئة التوصيل للحرارة"], ["insulator", "a material that conducts heat poorly"]],
    [["تيارات الحمل", "دوران الموائع بصعود الساخن وهبوط البارد"], ["convection current", "a flow where warm fluid rises and cool fluid sinks"]]
  ]);
})();
