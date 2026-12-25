/* m2 (prep 2) science + science_en - unit 4 (built by tools/sciasm8.ps1) */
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
  const CH = 4;
  // ===== 4-1 تغير سطح الأرض =====
  lesson(1, {
    ar: { title: "تغير سطح الأرض", intro: "سطح الأرض يتغير باستمرار: جبال ترتفع وصخور تتفتت ووديان تُحفر. بعض التغيرات بطيئة جدًا وبعضها مفاجئ! 🌋🏔️",
      sections: [{ icon: "🌍", h: "تركيب الأرض", html: "<p>تتكون الأرض من <b>القشرة</b> ثم <b>الوشاح</b> ثم <b>اللب</b> (الخارجي سائل والداخلي صلب). القشرة مقسمة إلى <b>ألواح تكتونية</b> تتحرك ببطء فوق الوشاح.</p>" },
        { icon: "🌋", h: "عوامل داخلية (بناء)", html: "<p><b>الزلازل</b>: اهتزازات مفاجئة للقشرة، تُقاس بمقياس <b>ريختر</b>. <b>البراكين</b>: خروج <b>الصهارة (الماجما)</b> من باطن الأرض، وتسمى <b>لافا</b> عند خروجها. حركة الألواح تكوّن <b>الجبال الالتوائية</b>.</p>" },
        { icon: "🌬️", h: "عوامل خارجية (هدم)", html: "<p><b>التجوية</b>: تفتت الصخور في مكانها بالحرارة والماء والرياح والكائنات الحية. <b>التعرية</b>: نقل الفتات بالرياح والمياه والجليد. <b>الترسيب</b>: استقرار الفتات في مكان جديد، مثل تكوّن <b>الدلتا</b>.</p><p class=\"pg\">📄 صفحة ٨٣</p>" }] },
    en: { title: "Changes to Earth's surface", intro: "Earth's surface keeps changing: mountains rise, rocks break down and valleys are carved. Some changes are very slow and some are sudden! 🌋🏔️",
      sections: [{ icon: "🌍", h: "Earth's structure", html: "<p>Earth is made of the <b>crust</b>, the <b>mantle</b> and the <b>core</b> (liquid outer core, solid inner core). The crust is broken into <b>tectonic plates</b> that move slowly on the mantle.</p>" },
        { icon: "🌋", h: "Inside forces (building)", html: "<p><b>Earthquakes</b>: sudden shaking of the crust, measured on the <b>Richter scale</b>. <b>Volcanoes</b>: <b>magma</b> coming out from inside Earth; it is called <b>lava</b> once it comes out. Moving plates build <b>fold mountains</b>.</p>" },
        { icon: "🌬️", h: "Outside forces (wearing down)", html: "<p><b>Weathering</b>: rocks breaking up where they are, by heat, water, wind and living things. <b>Erosion</b>: wind, water and ice carrying the pieces away. <b>Deposition</b>: the pieces settling in a new place, like a <b>delta</b> forming.</p><p class=\"pg\">📄 Page 83</p>" }] }
  }, [
    [["الطبقة الخارجية الصلبة للأرض:", "القشرة", "الوشاح|اللب الداخلي|اللب الخارجي", "الطبقة الخارجية للأرض هي {}."], ["The outer solid layer of Earth:", "the crust", "the mantle|the inner core|the outer core", "Earth's outer layer is {}."]],
    [["الطبقة التي تقع أسفل القشرة مباشرة:", "الوشاح", "اللب|الغلاف الجوي|المحيط", "أسفل القشرة يقع {}."], ["The layer just below the crust:", "the mantle", "the core|the atmosphere|the ocean", "Below the crust is {}."]],
    [["مركز الأرض يسمى:", "اللب", "القشرة|الوشاح|السطح", "مركز الأرض يسمى {}."], ["The centre of Earth is the:", "core", "crust|mantle|surface", "Earth's centre is the {}."]],
    [["القطع الكبيرة التي تنقسم إليها القشرة:", "الألواح التكتونية", "الطبقات الرسوبية|الحبيبات|البلورات", "تنقسم القشرة إلى {}."], ["The crust is broken into large pieces called:", "tectonic plates", "sedimentary layers|grains|crystals", "The crust is made of {}."]],
    [["اهتزازات مفاجئة للقشرة الأرضية:", "الزلازل", "البراكين|التعرية|الترسيب", "الاهتزازات المفاجئة تسمى {}."], ["Sudden shaking of the crust:", "earthquakes", "volcanoes|erosion|deposition", "Sudden shaking is called {}."]],
    [["تقاس قوة الزلزال بمقياس:", "ريختر", "سيلزيوس|الباروميتر|الأنيمومتر", "تقاس قوة الزلزال بمقياس {}."], ["Earthquake strength is measured on the:", "Richter scale", "Celsius scale|barometer|anemometer", "Earthquakes are measured on the {}."]],
    [["الصخور المنصهرة داخل الأرض:", "الصهارة (الماجما)", "اللافا|الرمال|الطين", "الصخور المنصهرة داخل الأرض تسمى {}."], ["Melted rock inside Earth is:", "magma", "lava|sand|clay", "Melted rock underground is {}."]],
    [["الصهارة بعد خروجها على سطح الأرض تسمى:", "اللافا", "الماجما|الرسوبيات|الجرانيت", "الصهارة على السطح تسمى {}."], ["Magma that reaches the surface is called:", "lava", "magma|sediment|granite", "Magma on the surface is {}."]],
    [["تفتت الصخور في مكانها:", "التجوية", "التعرية|الترسيب|الانصهار", "تفتت الصخور في مكانها يسمى {}."], ["Rocks breaking up where they are is:", "weathering", "erosion|deposition|melting", "Rocks breaking up in place is {}."]],
    [["نقل فتات الصخور من مكان لآخر:", "التعرية", "التجوية|الترسيب|التبلور", "نقل فتات الصخور يسمى {}."], ["Carrying rock pieces away is:", "erosion", "weathering|deposition|crystallisation", "Carrying rock pieces away is {}."]],
    [["استقرار الفتات في مكان جديد:", "الترسيب", "التجوية|التعرية|الزلزال", "استقرار الفتات يسمى {}."], ["Rock pieces settling in a new place is:", "deposition", "weathering|erosion|an earthquake", "Settling in a new place is {}."]],
    [["تكونت دلتا النيل بفعل:", "الترسيب", "البراكين|الزلازل|التجوية فقط", "تكونت الدلتا بفعل {}."], ["The Nile Delta was formed by:", "deposition", "volcanoes|earthquakes|only weathering", "The Nile Delta formed by {}."]],
    [["من عوامل التعرية:", "الرياح والمياه الجارية والجليد", "الزلازل فقط|البراكين فقط|الألواح التكتونية", "من عوامل التعرية {}."], ["Agents of erosion are:", "wind, running water and ice", "only earthquakes|only volcanoes|tectonic plates", "Agents of erosion are {}."]],
    [["تفتت الصخور بسبب تجمد الماء في شقوقها مثال على:", "التجوية الميكانيكية", "التجوية الكيميائية|الترسيب|البراكين", "تجمد الماء في الشقوق مثال على {}."], ["Rocks splitting when water freezes in cracks is:", "mechanical weathering", "chemical weathering|deposition|volcanoes", "Water freezing in cracks is {}."]],
    [["ذوبان الحجر الجيري بمياه الأمطار الحمضية مثال على:", "التجوية الكيميائية", "التجوية الميكانيكية|التعرية بالرياح|الزلزال", "ذوبان الحجر الجيري مثال على {}."], ["Limestone dissolving in acid rain is:", "chemical weathering", "mechanical weathering|wind erosion|an earthquake", "Limestone dissolving is {}."]],
    [["حركة الألواح التكتونية نحو بعضها تكوّن:", "الجبال الالتوائية", "الدلتا|الكثبان الرملية|الواحات", "تصادم الألواح يكون {}."], ["Plates pushing together form:", "fold mountains", "deltas|sand dunes|oases", "Colliding plates form {}."]],
    [["من العوامل الداخلية التي تبني سطح الأرض:", "البراكين والزلازل", "الرياح والأمطار|الأنهار|الجليد", "من العوامل الداخلية {}."], ["Internal forces that build Earth's surface:", "volcanoes and earthquakes", "wind and rain|rivers|ice", "Internal forces are {}."]],
    [["الكثبان الرملية في الصحراء تتكون بفعل:", "الرياح", "الزلازل|البراكين|الأنهار الجليدية", "تتكون الكثبان الرملية بفعل {}."], ["Desert sand dunes are formed by:", "wind", "earthquakes|volcanoes|glaciers", "Sand dunes are formed by {}."]],
    [["تشقق الصخور في الصحراء بسبب الفرق بين حرارة الليل والنهار مثال على:", "التجوية الميكانيكية", "التجوية الكيميائية|الترسيب|البركان", "تشقق الصخور بالحرارة مثال على {}."], ["Desert rocks cracking from day–night temperature changes is:", "mechanical weathering", "chemical weathering|deposition|a volcano", "Rocks cracking from heat changes is {}."]],
    [["جذور النباتات التي تشق الصخور مثال على تجوية بفعل:", "الكائنات الحية", "البراكين|الزلازل|الأقمار الصناعية", "تشق الجذور الصخور كمثال على تجوية بفعل {}."], ["Plant roots splitting rocks is weathering by:", "living things", "volcanoes|earthquakes|satellites", "Roots splitting rocks is weathering by {}."]],
    [["الموجة البحرية العملاقة التي يسببها زلزال تحت البحر:", "تسونامي", "إعصار|كثيب|دلتا", "الموجة العملاقة تسمى {}."], ["A giant sea wave caused by an undersea earthquake is a:", "tsunami", "hurricane|dune|delta", "A giant earthquake wave is a {}."]],
    [["معظم التغيرات بفعل التجوية والتعرية:", "بطيئة جدًا", "مفاجئة دائمًا|تحدث في ثانية|لا تحدث", "تغيرات التجوية والتعرية {}."], ["Most changes by weathering and erosion are:", "very slow", "always sudden|over in a second|never happening", "Weathering and erosion changes are {}."]]
  ], [
    [["القشرة الأرضية", "الطبقة الخارجية الصلبة للأرض"], ["crust", "Earth's outer solid layer"]],
    [["الألواح التكتونية", "قطع كبيرة من القشرة تتحرك ببطء"], ["tectonic plates", "large slowly moving pieces of the crust"]],
    [["التجوية", "تفتت الصخور في مكانها"], ["weathering", "rocks breaking up where they are"]],
    [["التعرية", "نقل فتات الصخور"], ["erosion", "carrying rock pieces away"]],
    [["الماجما", "صخور منصهرة داخل الأرض"], ["magma", "melted rock inside Earth"]]
  ]);

  // ===== 4-2 تكوين المعادن والتربة =====
  lesson(2, {
    ar: { title: "تكوين المعادن والتربة", intro: "التربة التي تنمو فيها نباتاتنا كانت يومًا صخورًا صلبة! كيف تكونت؟ وما المعادن التي تتكون منها الصخور؟ 🪨🌱",
      sections: [{ icon: "💎", h: "المعادن", html: "<p><b>المعدن</b>: مادة صلبة طبيعية غير عضوية، لها تركيب كيميائي محدد وشكل <b>بلوري</b> منتظم، مثل الكوارتز والفلسبار والملح الصخري. تتكون المعادن من <b>تبلور الصهارة</b> عند تبريدها، أو من تبخر المحاليل المائية.</p><p>التبريد البطيء يعطي بلورات كبيرة، والسريع يعطي بلورات صغيرة. يُميَّز المعدن بـ<b>الصلادة</b> (مقياس موس) واللون والبريق.</p>" },
        { icon: "🌱", h: "التربة", html: "<p>تتكون التربة من <b>تجوية الصخور</b> مع <b>الدبال</b> (بقايا الكائنات المتحللة) والماء والهواء. أنواعها:</p><ul><li><b>الطينية</b>: حبيبات دقيقة، تحتفظ بالماء، خصبة (دلتا ووادي النيل).</li><li><b>الرملية</b>: حبيبات كبيرة، تسمح بنفاذ الماء بسرعة، فقيرة.</li><li><b>الجيرية</b>: بها كربونات الكالسيوم.</li><li><b>الطفلية</b>: خليط مناسب لمعظم النباتات.</li></ul><p class=\"pg\">📄 صفحة ٩١</p>" }] },
    en: { title: "Formation of minerals and soil", intro: "The soil our plants grow in was once solid rock! How did it form? And what minerals make up rocks? 🪨🌱",
      sections: [{ icon: "💎", h: "Minerals", html: "<p>A <b>mineral</b> is a natural, non-living solid with a fixed chemical make-up and a regular <b>crystal</b> shape, e.g. quartz, feldspar and rock salt. Minerals form when <b>magma crystallises</b> as it cools, or when water solutions evaporate.</p><p>Slow cooling makes large crystals; fast cooling makes small ones. Minerals are identified by <b>hardness</b> (the Mohs scale), colour and lustre.</p>" },
        { icon: "🌱", h: "Soil", html: "<p>Soil forms from <b>weathered rock</b> mixed with <b>humus</b> (decayed remains of living things), water and air. Types:</p><ul><li><b>Clay</b>: tiny grains, holds water, fertile (the Nile Delta and Valley).</li><li><b>Sandy</b>: large grains, water drains fast, poor.</li><li><b>Limy (chalky)</b>: contains calcium carbonate.</li><li><b>Loam</b>: a good mixture for most plants.</li></ul><p class=\"pg\">📄 Page 91</p>" }] }
  }, [
    [["مادة صلبة طبيعية غير عضوية لها تركيب كيميائي محدد وشكل بلوري:", "المعدن", "التربة|الدبال|الصهارة", "المادة الصلبة الطبيعية ذات الشكل البلوري هي {}."], ["A natural non-living solid with a fixed make-up and crystal shape:", "a mineral", "soil|humus|magma", "A natural crystal solid is {}."]],
    [["تتكون المعادن من تبلور:", "الصهارة عند تبريدها", "الهواء|الضوء|النباتات", "تتكون المعادن من تبلور {}."], ["Minerals form when ___ crystallises.", "cooling magma", "air|light|plants", "Minerals form from crystallising {}."]],
    [["التبريد البطيء للصهارة يعطي بلورات:", "كبيرة", "صغيرة جدًا|بلا بلورات|سائلة", "التبريد البطيء يعطي بلورات {}."], ["Slow cooling of magma gives:", "large crystals", "very small crystals|no crystals|liquid", "Slow cooling gives {}."]],
    [["التبريد السريع للصهارة يعطي بلورات:", "صغيرة", "كبيرة جدًا|ملونة دائمًا|سائلة", "التبريد السريع يعطي بلورات {}."], ["Fast cooling of magma gives:", "small crystals", "very large crystals|always coloured crystals|liquid", "Fast cooling gives {}."]],
    [["يقاس مدى مقاومة المعدن للخدش بـ:", "الصلادة", "اللون|البريق|الكتلة", "مقاومة المعدن للخدش تسمى {}."], ["How well a mineral resists scratching is its:", "hardness", "colour|lustre|mass", "Resistance to scratching is {}."]],
    [["المقياس المستخدم لصلادة المعادن:", "مقياس موس", "مقياس ريختر|الترمومتر|الأنيمومتر", "تقاس الصلادة ب{}."], ["The scale for mineral hardness:", "the Mohs scale", "the Richter scale|a thermometer|an anemometer", "Hardness uses {}."]],
    [["أصلد المعادن على مقياس موس:", "الماس", "التلك|الجبس|الكوارتز", "أصلد المعادن هو {}."], ["The hardest mineral on the Mohs scale:", "diamond", "talc|gypsum|quartz", "The hardest mineral is {}."]],
    [["أقل المعادن صلادة على مقياس موس:", "التلك", "الماس|الكوارتز|الكوراندوم", "أقل المعادن صلادة {}."], ["The softest mineral on the Mohs scale:", "talc", "diamond|quartz|corundum", "The softest mineral is {}."]],
    [["من أمثلة المعادن:", "الكوارتز", "الخشب|الفحم النباتي|الصوف", "من أمثلة المعادن {}."], ["An example of a mineral:", "quartz", "wood|charcoal|wool", "{} is a mineral."]],
    [["الملح الصخري يمكن أن يتكون من:", "تبخر المحاليل المائية", "تبريد الماجما فقط|نمو النباتات|الرياح", "يتكون الملح الصخري من {}."], ["Rock salt can form from:", "evaporating water solutions", "only cooling magma|plant growth|wind", "Rock salt forms from {}."]],
    [["تتكون التربة أساسًا من:", "تجوية الصخور", "ذوبان الحديد|تبخر المحيطات|انصهار الجليد", "تتكون التربة من {}."], ["Soil forms mainly from:", "weathered rocks", "melting iron|evaporating oceans|melting ice", "Soil forms from {}."]],
    [["بقايا الكائنات الحية المتحللة في التربة:", "الدبال", "الرمل|الحصى|المعادن", "بقايا الكائنات المتحللة تسمى {}."], ["Decayed remains of living things in soil:", "humus", "sand|gravel|minerals", "Decayed remains are {}."]],
    [["التربة ذات الحبيبات الدقيقة التي تحتفظ بالماء:", "الطينية", "الرملية|الحصوية|الصخرية", "التربة التي تحتفظ بالماء هي {}."], ["Soil with tiny grains that holds water:", "clay soil", "sandy soil|gravel soil|rocky soil", "Soil that holds water is {}."]],
    [["التربة ذات الحبيبات الكبيرة التي ينفذ منها الماء بسرعة:", "الرملية", "الطينية|الطفلية|الجيرية", "التربة التي ينفذ منها الماء بسرعة هي {}."], ["Soil with large grains that drains fast:", "sandy soil", "clay soil|loam|limy soil", "Fast-draining soil is {}."]],
    [["التربة في دلتا ووادي النيل غالبًا:", "طينية خصبة", "رملية فقيرة|صخرية|ملحية تمامًا", "تربة الدلتا {}."], ["The soil of the Nile Delta and Valley is mostly:", "fertile clay", "poor sand|rocky|completely salty", "Delta soil is {}."]],
    [["التربة الجيرية تحتوي على:", "كربونات الكالسيوم", "الذهب|النحاس|الماس", "التربة الجيرية بها {}."], ["Limy soil contains:", "calcium carbonate", "gold|copper|diamond", "Limy soil contains {}."]],
    [["التربة المناسبة لمعظم النباتات:", "الطفلية", "الرملية الخالصة|الصخرية|الملحية", "التربة المناسبة لمعظم النباتات {}."], ["The soil best for most plants:", "loam", "pure sand|rocky soil|salty soil", "Most plants grow best in {}."]],
    [["الدبال يزيد التربة:", "خصوبة", "ملوحة|جفافًا|صلابة", "يزيد الدبال التربة {}."], ["Humus makes soil more:", "fertile", "salty|dry|hard", "Humus makes soil more {}."]],
    [["تحتاج التربة إلى الماء و:", "الهواء", "البلاستيك|الزجاج|الحديد الخام", "تحتوي التربة على الماء و{}."], ["Soil contains water and:", "air", "plastic|glass|raw iron", "Soil contains water and {}."]],
    [["لمعان سطح المعدن عند سقوط الضوء عليه:", "البريق", "الصلادة|الكثافة|الملمس", "لمعان سطح المعدن يسمى {}."], ["The way a mineral's surface shines in light is its:", "lustre", "hardness|density|texture", "A mineral's shine is its {}."]],
    [["تكوين التربة من الصخور يستغرق:", "آلاف السنين", "يومًا واحدًا|ساعة|أسبوعًا", "تكوين التربة يستغرق {}."], ["Forming soil from rock takes:", "thousands of years", "one day|an hour|a week", "Soil forming takes {}."]],
    [["نحافظ على التربة من التعرية بـ:", "زراعة الأشجار والنباتات", "قطع الأشجار|ترك الأرض جرداء|حرق الحقول", "نحافظ على التربة ب{}."], ["We protect soil from erosion by:", "planting trees and plants", "cutting trees|leaving land bare|burning fields", "We protect soil by {}."]]
  ], [
    [["المعدن", "مادة صلبة طبيعية لها شكل بلوري"], ["mineral", "a natural solid with a crystal shape"]],
    [["الصلادة", "مقاومة المعدن للخدش"], ["hardness", "a mineral's resistance to scratching"]],
    [["الدبال", "بقايا الكائنات المتحللة في التربة"], ["humus", "decayed remains of living things in soil"]],
    [["التربة الطينية", "تربة دقيقة الحبيبات تحتفظ بالماء"], ["clay soil", "fine-grained soil that holds water"]],
    [["التبلور", "تكوّن البلورات من الصهارة أو المحاليل"], ["crystallisation", "crystals forming from magma or solutions"]]
  ]);
})();
