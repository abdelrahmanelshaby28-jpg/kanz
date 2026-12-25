/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-9-1":"صفحة ٩٣","p5-scie-9-1":"Page 93","p5-sci-9-2":"صفحة ٩٦","p5-scie-9-2":"Page 96"};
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
/* p5 science + science_en - chapter 9 (built by tools/sciasm5.ps1) */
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
  const CH = 9;
  // ===== 9-1 دورة الماء في الطبيعة =====
  lesson(1, {
    ar: { title: "دورة الماء في الطبيعة", intro: "الماء الذي تشربه اليوم ربما كان يومًا جزءًا من سحابة فوق المحيط! الماء يتحرك في دورة لا تنتهي. 💧🔄",
      sections: [{ icon: "🔄", h: "مراحل دورة الماء", html: "<ol><li><b>التبخر</b>: حرارة الشمس تحوّل ماء البحار والأنهار إلى بخار يصعد للأعلى.</li><li><b>التكاثف</b>: يبرد البخار في الأعلى ويتحول إلى قطرات صغيرة تكوّن السحب.</li><li><b>الهطول</b>: تتجمع القطرات وتثقل فتسقط مطرًا أو ثلجًا أو بَرَدًا.</li><li><b>التجمع</b>: يجري الماء في الأنهار ويتسرب في التربة ويعود إلى البحار.</li></ol>" },
        { icon: "☀️", h: "محرك الدورة", html: "<p><b>الشمس</b> هي مصدر الطاقة لدورة الماء. كمية الماء على الأرض ثابتة تقريبًا، لكنها تتغير من حالة إلى أخرى: صلبة (ثلج) وسائلة (ماء) وغازية (بخار).</p>" }] },
    en: { title: "The water cycle", intro: "The water you drink today may once have been part of a cloud over the ocean! Water moves in a never-ending cycle. 💧🔄",
      sections: [{ icon: "🔄", h: "Stages of the water cycle", html: "<ol><li><b>Evaporation</b>: the Sun's heat turns water in seas and rivers into vapor that rises.</li><li><b>Condensation</b>: high up, the vapor cools into tiny droplets that form clouds.</li><li><b>Precipitation</b>: droplets join, get heavy and fall as rain, snow or hail.</li><li><b>Collection</b>: water runs into rivers, soaks into the ground and returns to the seas.</li></ol>" },
        { icon: "☀️", h: "The cycle's engine", html: "<p>The <b>Sun</b> powers the water cycle. The amount of water on Earth stays about the same, but it changes between solid (ice), liquid (water) and gas (vapor).</p>" }] }
  }, [
    [["تحول الماء السائل إلى بخار بالحرارة:", "التبخر", "التكاثف|التجمد|الهطول", "تحول الماء إلى بخار يسمى {}."], ["Liquid water turning into vapor with heat is:", "evaporation", "condensation|freezing|precipitation", "Water turning into vapor is {}."]],
    [["تحول بخار الماء إلى قطرات عند التبريد:", "التكاثف", "التبخر|الانصهار|الغليان", "تحول البخار إلى قطرات يسمى {}."], ["Water vapor turning into droplets when cooled is:", "condensation", "evaporation|melting|boiling", "Vapor turning into droplets is {}."]],
    [["سقوط الماء من السحب على هيئة مطر أو ثلج:", "الهطول", "التبخر|التكاثف|التسرب", "سقوط الماء من السحب يسمى {}."], ["Water falling from clouds as rain or snow is:", "precipitation", "evaporation|condensation|seeping", "Water falling from clouds is {}."]],
    [["مصدر الطاقة لدورة الماء:", "الشمس", "القمر|الرياح فقط|النجوم", "مصدر الطاقة لدورة الماء هو {}."], ["The energy source of the water cycle:", "the Sun", "the Moon|only wind|the stars", "The water cycle is powered by {}."]],
    [["تتكون السحب نتيجة:", "تكاثف بخار الماء", "تبخر الثلج مباشرة|احتراق الهواء|الدخان فقط", "تتكون السحب نتيجة {}."], ["Clouds form because of:", "condensation of water vapor", "ice evaporating directly|burning air|only smoke", "Clouds form because of {}."]],
    [["تسقط قطرات الماء من السحب عندما:", "تتجمع وتصبح ثقيلة", "تصبح خفيفة جدًا|تسخن|تتبخر", "تسقط القطرات عندما {}."], ["Droplets fall from clouds when they:", "join together and get heavy", "become very light|heat up|evaporate", "Droplets fall when they {}."]],
    [["يتبخر الماء أسرع عندما يكون الجو:", "حارًا مشمسًا", "باردًا جدًا|مظلمًا|ثلجيًا", "يتبخر الماء أسرع في الجو {}."], ["Water evaporates faster when it is:", "hot and sunny", "very cold|dark|snowy", "Water evaporates faster when it is {}."]],
    [["قطرات الماء على كوب ماء مثلج من الخارج سببها:", "التكاثف", "التبخر|تسرب الماء من الكوب|الغليان", "قطرات الماء على الكوب المثلج سببها {}."], ["Water drops outside a glass of ice water come from:", "condensation", "evaporation|leaking glass|boiling", "Drops outside a cold glass come from {}."]],
    [["جفاف الملابس المغسولة على الحبل سببه:", "التبخر", "التكاثف|التجمد|الهطول", "جفاف الملابس سببه {}."], ["Wet clothes drying on a line is due to:", "evaporation", "condensation|freezing|precipitation", "Clothes dry because of {}."]],
    [["حالات الماء الثلاث:", "صلبة وسائلة وغازية", "حارة وباردة ودافئة|مالحة وعذبة ومرة|صغيرة وكبيرة ومتوسطة", "حالات الماء هي {}."], ["The three states of water:", "solid, liquid and gas", "hot, cold and warm|salty, fresh and bitter|small, big and medium", "The states of water are {}."]],
    [["الماء في الحالة الصلبة يسمى:", "الثلج", "البخار|المطر|الندى", "الماء الصلب يسمى {}."], ["Water in the solid state is:", "ice", "vapor|rain|dew", "Solid water is {}."]],
    [["الماء في الحالة الغازية يسمى:", "بخار الماء", "الثلج|البَرَد|الصقيع", "الماء الغازي يسمى {}."], ["Water in the gas state is:", "water vapor", "ice|hail|frost", "Water as a gas is {}."]],
    [["تحول الثلج إلى ماء سائل يسمى:", "الانصهار", "التجمد|التكاثف|الهطول", "تحول الثلج إلى ماء يسمى {}."], ["Ice turning into liquid water is:", "melting", "freezing|condensation|precipitation", "Ice turning to water is {}."]],
    [["تحول الماء إلى ثلج يسمى:", "التجمد", "الانصهار|التبخر|الغليان", "تحول الماء إلى ثلج يسمى {}."], ["Water turning into ice is:", "freezing", "melting|evaporation|boiling", "Water turning to ice is {}."]],
    [["يتجمد الماء عند درجة:", "صفر سيليزية", "100 سيليزية|50 سيليزية|37 سيليزية", "يتجمد الماء عند {}."], ["Water freezes at:", "0 °C", "100 °C|50 °C|37 °C", "Water freezes at {}."]],
    [["يغلي الماء عند درجة:", "100 سيليزية", "صفر سيليزية|10 سيليزية|37 سيليزية", "يغلي الماء عند {}."], ["Water boils at:", "100 °C", "0 °C|10 °C|37 °C", "Water boils at {}."]],
    [["كمية الماء على الأرض:", "ثابتة تقريبًا", "تزيد كل يوم كثيرًا|تختفي تدريجيًا|تتضاعف كل سنة", "كمية الماء على الأرض {}."], ["The amount of water on Earth:", "stays about the same", "grows a lot every day|slowly vanishes|doubles every year", "The amount of water on Earth {}."]],
    [["معظم الماء الذي يتبخر يأتي من:", "البحار والمحيطات", "الصحراء|الجبال الصخرية|الكهوف", "معظم الماء المتبخر يأتي من {}."], ["Most evaporated water comes from:", "seas and oceans", "deserts|rocky mountains|caves", "Most evaporated water comes from {}."]],
    [["يطلق النبات بخار الماء من أوراقه في عملية:", "النتح", "الهضم|الإنبات|التلقيح", "يطلق النبات بخار الماء في {}."], ["Plants release water vapor from leaves by:", "transpiration", "digestion|germination|pollination", "Plants release vapor by {}."]],
    [["ماء البحر مالح، لكن ماء المطر:", "عذب", "مالح أيضًا|حمضي جدًا|زيتي", "ماء المطر {}."], ["Sea water is salty, but rain water is:", "fresh", "salty too|very acidic|oily", "Rain water is {}."]],
    [["ماء المطر عذب لأن الملح:", "لا يتبخر مع الماء", "يتبخر أولًا|يذوب في الهواء|يتحول لسحاب", "ماء المطر عذب لأن الملح {}."], ["Rain is fresh because salt:", "does not evaporate with water", "evaporates first|dissolves in air|turns into clouds", "Rain is fresh because salt {}."]],
    [["ترتيب دورة الماء:", "تبخر ← تكاثف ← هطول ← تجمع", "هطول ← تبخر ← تجمد|تكاثف ← هطول ← تبخر ← انصهار|تجمع ← تكاثف ← تبخر", "ترتيب دورة الماء: {}."], ["The order of the water cycle:", "evaporation → condensation → precipitation → collection", "precipitation → evaporation → freezing|condensation → precipitation → evaporation → melting|collection → condensation → evaporation", "The water cycle order: {}."]]
  ], [
    [["التبخر", "تحول الماء السائل إلى بخار"], ["evaporation", "liquid water turning into vapor"]],
    [["التكاثف", "تحول البخار إلى قطرات ماء"], ["condensation", "vapor turning into water droplets"]],
    [["الهطول", "سقوط الماء من السحب"], ["precipitation", "water falling from clouds"]],
    [["الانصهار", "تحول الثلج إلى ماء"], ["melting", "ice turning into water"]],
    [["النتح", "خروج بخار الماء من أوراق النبات"], ["transpiration", "water vapor leaving plant leaves"]]
  ]);

  // ===== 9-2 أين يذهب الماء؟ =====
  lesson(2, {
    ar: { title: "أين يذهب الماء؟", intro: "بعد أن يسقط المطر، أين يذهب؟ بعضه يجري في الأنهار، وبعضه يختبئ تحت الأرض! 🏞️💧",
      sections: [{ icon: "🏞️", h: "رحلة ماء المطر", html: "<ul><li><b>الجريان السطحي</b>: يجري الماء على سطح الأرض إلى الأنهار والبحيرات.</li><li><b>التسرب</b>: يتسرب الماء خلال التربة ليكوّن <b>المياه الجوفية</b>.</li><li>نحصل على المياه الجوفية من <b>الآبار</b> و<b>العيون</b>.</li></ul><p>الماء العذب قليل جدًا: معظم ماء الأرض مالح في المحيطات، وجزء كبير من العذب متجمد في القطبين.</p>" },
        { icon: "🚰", h: "نحافظ على الماء", html: "<p>نهر <b>النيل</b> هو المصدر الرئيسي للماء العذب في مصر. نحافظ عليه بعدم تلويثه، وبترشيد الاستهلاك: نغلق الصنبور أثناء غسل الأسنان، ونصلح التسريبات، ونستخدم الري بالتنقيط.</p>" }] },
    en: { title: "Where does water go?", intro: "After rain falls, where does it go? Some runs into rivers, and some hides underground! 🏞️💧",
      sections: [{ icon: "🏞️", h: "The journey of rain", html: "<ul><li><b>Runoff</b>: water flows over the ground into rivers and lakes.</li><li><b>Infiltration</b>: water soaks through soil to form <b>groundwater</b>.</li><li>We get groundwater from <b>wells</b> and <b>springs</b>.</li></ul><p>Fresh water is very scarce: most of Earth's water is salty ocean water, and much of the fresh water is frozen at the poles.</p>" },
        { icon: "🚰", h: "Saving water", html: "<p>The <b>Nile</b> is Egypt's main source of fresh water. We protect it by not polluting it and by saving water: turn off the tap while brushing, fix leaks and use drip irrigation.</p>" }] }
  }, [
    [["الماء الذي يجري على سطح الأرض بعد المطر:", "الجريان السطحي", "المياه الجوفية|بخار الماء|الثلج", "الماء الجاري على السطح يسمى {}."], ["Rain water flowing over the ground is:", "runoff", "groundwater|water vapor|ice", "Water flowing over the ground is {}."]],
    [["الماء الذي يتسرب ويتجمع تحت الأرض:", "المياه الجوفية", "الجريان السطحي|السحب|الندى", "الماء المتجمع تحت الأرض يسمى {}."], ["Water that soaks in and collects underground is:", "groundwater", "runoff|clouds|dew", "Water collected underground is {}."]],
    [["نحصل على المياه الجوفية عن طريق:", "الآبار", "السحب|الأقمار الصناعية|المظلات", "نحصل على المياه الجوفية من {}."], ["We get groundwater from:", "wells", "clouds|satellites|umbrellas", "We get groundwater from {}."]],
    [["معظم ماء الأرض يوجد في:", "المحيطات", "الأنهار|الآبار|البحيرات العذبة", "معظم ماء الأرض في {}."], ["Most of Earth's water is in the:", "oceans", "rivers|wells|freshwater lakes", "Most of Earth's water is in the {}."]],
    [["ماء المحيطات:", "مالح", "عذب|حلو|بلا طعم دائمًا", "ماء المحيطات {}."], ["Ocean water is:", "salty", "fresh|sweet|always tasteless", "Ocean water is {}."]],
    [["جزء كبير من الماء العذب على الأرض:", "متجمد في القطبين", "في الصحراء|في الهواء فقط|داخل البراكين", "جزء كبير من الماء العذب {}."], ["Much of Earth's fresh water is:", "frozen at the poles", "in deserts|only in the air|inside volcanoes", "Much fresh water is {}."]],
    [["المصدر الرئيسي للماء العذب في مصر:", "نهر النيل", "البحر الأحمر|البحر المتوسط|بحيرة قارون المالحة", "المصدر الرئيسي للماء في مصر {}."], ["Egypt's main source of fresh water:", "the Nile", "the Red Sea|the Mediterranean|salty Lake Qarun", "Egypt's main fresh water source is {}."]],
    [["تسرب الماء خلال مسام التربة يسمى:", "التسرب", "التبخر|التكاثف|الجريان", "مرور الماء خلال التربة يسمى {}."], ["Water soaking through soil is:", "infiltration", "evaporation|condensation|runoff", "Water soaking into soil is {}."]],
    [["الماء يتسرب أسرع في التربة:", "الرملية", "الطينية الكثيفة|الصخرية الصلبة|الأسفلت", "يتسرب الماء أسرع في التربة {}."], ["Water soaks fastest through:", "sandy soil", "thick clay|solid rock|asphalt", "Water soaks fastest through {}."]],
    [["المكان الذي يخرج فيه الماء الجوفي إلى السطح طبيعيًا:", "العين", "البئر المحفور|السد|الخزان", "يخرج الماء الجوفي طبيعيًا من {}."], ["A place where groundwater flows out naturally:", "a spring", "a dug well|a dam|a tank", "Groundwater flows out naturally at {}."]],
    [["نحافظ على الماء عندما:", "نغلق الصنبور أثناء غسل الأسنان", "نترك الصنبور مفتوحًا|نرش الشارع يوميًا|نغسل السيارة بالخرطوم", "نحافظ على الماء عندما {}."], ["We save water when we:", "turn off the tap while brushing", "leave the tap running|spray the street daily|wash the car with a hose", "We save water when we {}."]],
    [["طريقة ري توفر الماء:", "الري بالتنقيط", "الري بالغمر|ترك الماء يجري|رش الطرق", "توفر {} الماء."], ["An irrigation method that saves water:", "drip irrigation", "flood irrigation|letting water run|spraying roads", "{} saves water."]],
    [["إلقاء القمامة في النهر يؤدي إلى:", "تلوث الماء", "تنقية الماء|زيادة الأسماك|تحلية الماء", "إلقاء القمامة في النهر يؤدي إلى {}."], ["Throwing trash into a river causes:", "water pollution", "water cleaning|more fish|sweeter water", "Trash in a river causes {}."]],
    [["الماء الملوث قد يسبب:", "الأمراض", "الصحة الجيدة|النمو السريع|قوة الأسنان", "الماء الملوث قد يسبب {}."], ["Polluted water can cause:", "diseases", "good health|fast growth|strong teeth", "Polluted water can cause {}."]],
    [["محطات تنقية المياه تجعل الماء:", "صالحًا للشرب", "أكثر تلوثًا|مالحًا|ملونًا", "تجعل محطات التنقية الماء {}."], ["Water treatment plants make water:", "safe to drink", "more polluted|salty|colored", "Treatment plants make water {}."]],
    [["تحويل ماء البحر المالح إلى ماء عذب يسمى:", "تحلية المياه", "تلوث المياه|تبخير الملح|تجميد الماء", "تحويل ماء البحر إلى عذب يسمى {}."], ["Turning salty sea water into fresh water is:", "desalination", "pollution|salt evaporating|freezing", "Turning sea water into fresh water is {}."]],
    [["السد العالي في مصر يساعد على:", "تخزين ماء النيل", "تلويث النهر|تحويل الماء لملح|منع المطر", "يساعد السد العالي على {}."], ["Egypt's High Dam helps by:", "storing Nile water", "polluting the river|making water salty|stopping rain", "The High Dam helps by {}."]],
    [["الأسطح الصلبة مثل الأسفلت تزيد من:", "الجريان السطحي", "التسرب|المياه الجوفية|النتح", "الأسفلت يزيد {}."], ["Hard surfaces like asphalt increase:", "runoff", "infiltration|groundwater|transpiration", "Asphalt increases {}."]],
    [["تصب مياه الأنهار في النهاية في:", "البحار والمحيطات", "الصحراء|السحب مباشرة|الجبال", "تصب الأنهار في {}."], ["Rivers finally flow into:", "seas and oceans", "deserts|clouds directly|mountains", "Rivers flow into {}."]],
    [["إصلاح الصنبور الذي يقطر:", "يوفر كمية كبيرة من الماء", "لا يفيد|يضيع الماء|يلوث الماء", "إصلاح الصنبور الذي يقطر {}."], ["Fixing a dripping tap:", "saves a lot of water", "is useless|wastes water|pollutes water", "Fixing a dripping tap {}."]],
    [["الماء العذب الصالح للشرب على الأرض:", "قليل جدًا", "كثير جدًا ولا ينفد|أكثر من المالح|غير موجود", "الماء العذب على الأرض {}."], ["Fresh drinkable water on Earth is:", "very scarce", "endless|more than salt water|missing", "Fresh water on Earth is {}."]],
    [["الحفاظ على الماء مسؤولية:", "كل الناس", "الحكومة فقط|الأطفال فقط|لا أحد", "الحفاظ على الماء مسؤولية {}."], ["Saving water is the duty of:", "everyone", "only the government|only children|no one", "Saving water is the duty of {}."]]
  ], [
    [["الجريان السطحي", "ماء يجري على سطح الأرض"], ["runoff", "water flowing over the ground"]],
    [["المياه الجوفية", "ماء متجمع تحت سطح الأرض"], ["groundwater", "water collected underground"]],
    [["التسرب", "مرور الماء خلال التربة"], ["infiltration", "water soaking through soil"]],
    [["تحلية المياه", "تحويل الماء المالح إلى عذب"], ["desalination", "turning salt water into fresh water"]],
    [["الترشيد", "استخدام الماء بقدر الحاجة دون إسراف"], ["conservation", "using only the water we need"]]
  ]);
})();
