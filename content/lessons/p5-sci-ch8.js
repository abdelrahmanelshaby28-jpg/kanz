/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-8-1":"صفحة ٨١","p5-scie-8-1":"Page 81","p5-sci-8-2":"صفحة ٨٧","p5-scie-8-2":"Page 87"};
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
/* p5 science + science_en - chapter 8 (built by tools/sciasm5.ps1) */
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
  const CH = 8;
  // ===== 8-1 السحب والطقس =====
  lesson(1, {
    ar: { title: "السحب والطقس", intro: "انظر إلى السماء: هل السحب بيضاء منتفشة أم رمادية منخفضة؟ السحب تخبرنا الكثير عن الطقس! ☁️🌦️",
      sections: [{ icon: "☁️", h: "ما الطقس؟", html: "<p><b>الطقس</b> هو حالة الجو في مكان ما خلال وقت قصير (يوم أو أسبوع): الحرارة، الرياح، السحب، الأمطار. أما <b>المناخ</b> فهو حالة الجو لسنوات طويلة.</p><p>تتكون <b>السحب</b> من قطرات ماء صغيرة أو بلورات ثلج معلقة في الهواء.</p>" },
        { icon: "🌧️", h: "أنواع السحب", html: "<ul><li><b>السحب الركامية</b>: بيضاء منتفشة كالقطن، تدل على جو صحو.</li><li><b>السحب الطبقية</b>: رمادية منخفضة تغطي السماء، قد تسبب رذاذًا.</li><li><b>السحب الريشية</b>: رقيقة عالية جدًا كالريش، من بلورات ثلج.</li><li><b>السحب الركامية المزنية</b>: ضخمة داكنة، تسبب العواصف والرعد والبرق.</li></ul>" }] },
    en: { title: "Clouds and weather", intro: "Look at the sky: are the clouds white and puffy, or grey and low? Clouds tell us a lot about the weather! ☁️🌦️",
      sections: [{ icon: "☁️", h: "What is weather?", html: "<p><b>Weather</b> is the state of the air in a place over a short time (a day or a week): temperature, wind, clouds, rain. <b>Climate</b> is the usual weather over many years.</p><p><b>Clouds</b> are made of tiny water droplets or ice crystals floating in the air.</p>" },
        { icon: "🌧️", h: "Kinds of clouds", html: "<ul><li><b>Cumulus</b>: white and puffy like cotton; fair weather.</li><li><b>Stratus</b>: low grey layers covering the sky; may bring drizzle.</li><li><b>Cirrus</b>: thin, very high and feathery; made of ice crystals.</li><li><b>Cumulonimbus</b>: huge and dark; bring storms, thunder and lightning.</li></ul>" }] }
  }, [
    [["حالة الجو في مكان ما خلال وقت قصير:", "الطقس", "المناخ|التضاريس|الفصول", "حالة الجو خلال وقت قصير تسمى {}."], ["The state of the air in a place over a short time:", "weather", "climate|landforms|seasons", "The state of the air over a short time is {}."]],
    [["حالة الجو المعتادة لسنوات طويلة:", "المناخ", "الطقس|السحابة|العاصفة", "حالة الجو لسنوات طويلة تسمى {}."], ["The usual weather over many years:", "climate", "weather|a cloud|a storm", "The usual weather over many years is {}."]],
    [["تتكون السحب من:", "قطرات ماء صغيرة أو بلورات ثلج", "دخان فقط|قطن|غبار فقط", "تتكون السحب من {}."], ["Clouds are made of:", "tiny water droplets or ice crystals", "only smoke|cotton|only dust", "Clouds are made of {}."]],
    [["السحب البيضاء المنتفشة كالقطن:", "الركامية", "الطبقية|الريشية|المزنية", "السحب المنتفشة كالقطن تسمى {}."], ["White puffy clouds like cotton:", "cumulus", "stratus|cirrus|nimbus", "White puffy clouds are {}."]],
    [["السحب الركامية البيضاء تدل غالبًا على:", "جو صحو", "عاصفة شديدة|ثلوج كثيفة|زلزال", "السحب الركامية البيضاء تدل على {}."], ["White cumulus clouds usually mean:", "fair weather", "a big storm|heavy snow|an earthquake", "White cumulus clouds mean {}."]],
    [["السحب الرمادية المنخفضة التي تغطي السماء كالغطاء:", "الطبقية", "الركامية|الريشية|البيضاء المنتفشة", "السحب الرمادية المنخفضة تسمى {}."], ["Low grey clouds that cover the sky like a blanket:", "stratus", "cumulus|cirrus|white puffy clouds", "Low grey blanket clouds are {}."]],
    [["السحب الرقيقة العالية جدًا التي تشبه الريش:", "الريشية", "الطبقية|الركامية|المزنية", "السحب التي تشبه الريش تسمى {}."], ["Thin, very high feathery clouds:", "cirrus", "stratus|cumulus|nimbus", "Feathery clouds are {}."]],
    [["السحب الريشية تتكون من:", "بلورات ثلج", "قطرات مطر كبيرة|دخان|رمال", "تتكون السحب الريشية من {}."], ["Cirrus clouds are made of:", "ice crystals", "big raindrops|smoke|sand", "Cirrus clouds are made of {}."]],
    [["السحب الضخمة الداكنة التي تسبب الرعد والبرق:", "الركامية المزنية", "الريشية|الطبقية الرقيقة|الركامية البيضاء", "السحب التي تسبب الرعد تسمى {}."], ["Huge dark clouds that bring thunder and lightning:", "cumulonimbus", "cirrus|thin stratus|white cumulus", "Thunder clouds are {}."]],
    [["الضوء القوي الذي يظهر في السماء أثناء العاصفة:", "البرق", "الرعد|قوس قزح|الضباب", "الضوء القوي أثناء العاصفة يسمى {}."], ["The bright flash in the sky during a storm:", "lightning", "thunder|a rainbow|fog", "The bright flash is {}."]],
    [["الصوت العالي الذي يحدث بعد البرق:", "الرعد", "الرياح|المطر|الصدى", "الصوت العالي بعد البرق يسمى {}."], ["The loud sound after lightning:", "thunder", "wind|rain|an echo", "The loud sound after lightning is {}."]],
    [["نرى البرق قبل سماع الرعد لأن:", "الضوء أسرع من الصوت", "الصوت أسرع من الضوء|الرعد يحدث أولًا|آذاننا مغلقة", "نرى البرق أولًا لأن {}."], ["We see lightning before hearing thunder because:", "light travels faster than sound", "sound is faster than light|thunder happens first|our ears are closed", "We see lightning first because {}."]],
    [["السحب القريبة جدًا من سطح الأرض تسمى:", "الضباب", "الثلج|البَرَد|الندى", "السحب القريبة من الأرض تسمى {}."], ["A cloud very close to the ground is:", "fog", "snow|hail|dew", "A cloud near the ground is {}."]],
    [["الضباب يجعل قيادة السيارات:", "خطرة لأن الرؤية تقل", "أسهل|أسرع|بلا تأثير", "الضباب يجعل القيادة {}."], ["Fog makes driving:", "dangerous because it is hard to see", "easier|faster|no different", "Fog makes driving {}."]],
    [["قطع الثلج الصغيرة التي تسقط أثناء العواصف:", "البَرَد", "الندى|الرذاذ|الضباب", "قطع الثلج التي تسقط في العواصف تسمى {}."], ["Small balls of ice that fall in storms:", "hail", "dew|drizzle|fog", "Balls of ice in storms are {}."]],
    [["المطر الخفيف جدًا ذو القطرات الصغيرة:", "الرذاذ", "البَرَد|العاصفة|الإعصار", "المطر الخفيف جدًا يسمى {}."], ["Very light rain with tiny drops:", "drizzle", "hail|a storm|a hurricane", "Very light rain is {}."]],
    [["الهواء المتحرك يسمى:", "الرياح", "السحب|الندى|الضباب", "الهواء المتحرك يسمى {}."], ["Moving air is called:", "wind", "clouds|dew|fog", "Moving air is {}."]],
    [["الأقواس الملونة التي تظهر بعد المطر والشمس:", "قوس قزح", "البرق|الضباب|الندى", "تظهر الألوان بعد المطر في {}."], ["The colored arc after rain and sun:", "a rainbow", "lightning|fog|dew", "The colored arc is {}."]],
    [["أثناء البرق والرعد يجب أن:", "نبقى داخل المنزل بعيدًا عن الأشجار", "نقف تحت شجرة عالية|نسبح في البحر|نصعد إلى السطح", "أثناء البرق يجب أن {}."], ["During thunder and lightning we should:", "stay indoors, away from trees", "stand under a tall tree|swim in the sea|go up on the roof", "During lightning we should {}."]],
    [["طقس مصر في الصيف غالبًا:", "حار جاف", "بارد ممطر|ثلجي|عاصف دائمًا", "طقس مصر في الصيف {}."], ["Egypt's weather in summer is usually:", "hot and dry", "cold and rainy|snowy|always stormy", "Egypt's summer weather is {}."]],
    [["قطرات الماء التي نراها على العشب صباحًا:", "الندى", "البَرَد|الثلج|الرذاذ", "قطرات الماء على العشب صباحًا تسمى {}."], ["Water drops on grass in the morning:", "dew", "hail|snow|drizzle", "Morning drops on grass are {}."]],
    [["السحب الداكنة الكثيفة تدل غالبًا على:", "قرب سقوط المطر", "جو صحو تمامًا|حرارة شديدة|زلزال", "السحب الداكنة تدل على {}."], ["Thick dark clouds usually mean:", "rain is coming", "perfectly clear weather|great heat|an earthquake", "Thick dark clouds mean {}."]]
  ], [
    [["الطقس", "حالة الجو لفترة قصيرة"], ["weather", "the state of the air for a short time"]],
    [["المناخ", "حالة الجو المعتادة لسنوات طويلة"], ["climate", "the usual weather over many years"]],
    [["السحابة", "قطرات ماء أو بلورات ثلج معلقة في الهواء"], ["cloud", "water droplets or ice crystals floating in air"]],
    [["الضباب", "سحاب قريب من سطح الأرض"], ["fog", "a cloud close to the ground"]],
    [["البَرَد", "قطع ثلج تسقط أثناء العواصف"], ["hail", "balls of ice that fall in storms"]]
  ]);

  // ===== 8-2 التنبؤ بالطقس =====
  lesson(2, {
    ar: { title: "التنبؤ بالطقس", intro: "كيف يعرف خبراء الأرصاد أن الغد سيكون ممطرًا؟ إنهم يستخدمون أدوات دقيقة! 🌡️🌬️",
      sections: [{ icon: "🌡️", h: "أدوات الأرصاد الجوية", html: "<ul><li><b>الترمومتر</b>: يقيس درجة الحرارة بالدرجات السيليزية (°س).</li><li><b>البارومتر</b>: يقيس الضغط الجوي.</li><li><b>دوارة الرياح</b>: تحدد اتجاه الرياح.</li><li><b>الأنيمومتر</b>: يقيس سرعة الرياح.</li><li><b>مقياس المطر</b>: يقيس كمية الأمطار.</li><li><b>الهيجرومتر</b>: يقيس الرطوبة.</li></ul>" },
        { icon: "🛰️", h: "التنبؤ", html: "<p>يجمع العلماء القياسات من محطات الأرصاد و<b>الأقمار الصناعية</b>، ويرسمونها على <b>خرائط الطقس</b>. انخفاض الضغط الجوي غالبًا يعني جوًا ممطرًا، وارتفاعه يعني جوًا صحوًا.</p>" }] },
    en: { title: "Weather forecasting", intro: "How do weather experts know tomorrow will be rainy? They use accurate instruments! 🌡️🌬️",
      sections: [{ icon: "🌡️", h: "Weather instruments", html: "<ul><li><b>Thermometer</b>: measures temperature in degrees Celsius (°C).</li><li><b>Barometer</b>: measures air pressure.</li><li><b>Wind vane</b>: shows wind direction.</li><li><b>Anemometer</b>: measures wind speed.</li><li><b>Rain gauge</b>: measures rainfall.</li><li><b>Hygrometer</b>: measures humidity.</li></ul>" },
        { icon: "🛰️", h: "Forecasting", html: "<p>Scientists collect readings from weather stations and <b>satellites</b> and plot them on <b>weather maps</b>. Falling air pressure usually means rain; rising pressure means fair weather.</p>" }] }
  }, [
    [["الأداة التي تقيس درجة الحرارة:", "الترمومتر", "البارومتر|الأنيمومتر|مقياس المطر", "يقيس {} درجة الحرارة."], ["The instrument that measures temperature:", "thermometer", "barometer|anemometer|rain gauge", "A {} measures temperature."]],
    [["الأداة التي تقيس الضغط الجوي:", "البارومتر", "الترمومتر|دوارة الرياح|الهيجرومتر", "يقيس {} الضغط الجوي."], ["The instrument that measures air pressure:", "barometer", "thermometer|wind vane|hygrometer", "A {} measures air pressure."]],
    [["الأداة التي تحدد اتجاه الرياح:", "دوارة الرياح", "الأنيمومتر|الترمومتر|مقياس المطر", "تحدد {} اتجاه الرياح."], ["The instrument that shows wind direction:", "wind vane", "anemometer|thermometer|rain gauge", "A {} shows wind direction."]],
    [["الأداة التي تقيس سرعة الرياح:", "الأنيمومتر", "دوارة الرياح|البارومتر|الترمومتر", "يقيس {} سرعة الرياح."], ["The instrument that measures wind speed:", "anemometer", "wind vane|barometer|thermometer", "An {} measures wind speed."]],
    [["الأداة التي تقيس كمية الأمطار:", "مقياس المطر", "البارومتر|الأنيمومتر|الهيجرومتر", "يقيس {} كمية الأمطار."], ["The instrument that measures rainfall:", "rain gauge", "barometer|anemometer|hygrometer", "A {} measures rainfall."]],
    [["الأداة التي تقيس الرطوبة (بخار الماء في الهواء):", "الهيجرومتر", "الترمومتر|دوارة الرياح|البارومتر", "يقيس {} الرطوبة."], ["The instrument that measures humidity:", "hygrometer", "thermometer|wind vane|barometer", "A {} measures humidity."]],
    [["وحدة قياس درجة الحرارة:", "الدرجة السيليزية", "الكيلوجرام|المتر|اللتر", "تقاس الحرارة ب{}."], ["The unit for temperature:", "degree Celsius", "kilogram|meter|liter", "Temperature is measured in {}."]],
    [["كمية بخار الماء في الهواء تسمى:", "الرطوبة", "الضغط|السرعة|الحرارة", "كمية بخار الماء في الهواء تسمى {}."], ["The amount of water vapor in the air is:", "humidity", "pressure|speed|temperature", "Water vapor in the air is {}."]],
    [["وزن الهواء الضاغط على سطح الأرض:", "الضغط الجوي", "الرطوبة|الرياح|الندى", "وزن الهواء على الأرض يسمى {}."], ["The weight of air pressing on Earth is:", "air pressure", "humidity|wind|dew", "The weight of air is {}."]],
    [["انخفاض الضغط الجوي يدل غالبًا على:", "طقس ممطر أو عاصف", "طقس صحو|حرارة ثابتة|عدم وجود سحب", "انخفاض الضغط يدل على {}."], ["Falling air pressure usually means:", "rainy or stormy weather", "fair weather|steady heat|no clouds", "Falling pressure means {}."]],
    [["ارتفاع الضغط الجوي يدل غالبًا على:", "طقس صحو", "عاصفة قوية|أمطار غزيرة|ثلوج", "ارتفاع الضغط يدل على {}."], ["Rising air pressure usually means:", "fair weather", "a strong storm|heavy rain|snow", "Rising pressure means {}."]],
    [["تصوّر السحب من الفضاء لمتابعة الطقس:", "الأقمار الصناعية", "الطائرات الورقية|المجهر|السفن", "تصوّر {} السحب من الفضاء."], ["These photograph clouds from space:", "satellites", "kites|microscopes|ships", "{} photograph clouds from space."]],
    [["المتخصص في دراسة الطقس والتنبؤ به:", "خبير الأرصاد الجوية", "الطبيب|المهندس الزراعي|الطيار", "يدرس الطقس {}."], ["The expert who studies and forecasts weather:", "a meteorologist", "a doctor|a farmer|a pilot", "{} forecasts the weather."]],
    [["توقع حالة الطقس في الأيام القادمة يسمى:", "التنبؤ بالطقس", "المناخ|التبخر|الإنبات", "توقع الطقس يسمى {}."], ["Predicting the weather for coming days is:", "weather forecasting", "climate|evaporation|germination", "Predicting the weather is {}."]],
    [["يستفيد الصياد من التنبؤ بالطقس في:", "معرفة أمان الخروج للبحر", "شراء الملابس فقط|تعلم السباحة|طهي السمك", "يستفيد الصياد من التنبؤ في {}."], ["A fisherman uses forecasts to:", "know if the sea is safe", "only buy clothes|learn to swim|cook fish", "A fisherman uses forecasts to {}."]],
    [["يستفيد المزارع من التنبؤ بالطقس في:", "تحديد مواعيد الري والحصاد", "اختيار لون الجرار|بيع الأرض|بناء بيت", "يستفيد المزارع من التنبؤ في {}."], ["A farmer uses forecasts to:", "plan watering and harvest", "choose a tractor color|sell the land|build a house", "A farmer uses forecasts to {}."]],
    [["رأس سهم دوارة الرياح يشير إلى:", "الاتجاه الذي تأتي منه الرياح", "مكان الشمس|اتجاه المطر|الشمال دائمًا", "يشير سهم الدوارة إلى {}."], ["The arrow of a wind vane points to:", "the direction the wind comes from", "the Sun|the rain|always north", "A wind vane points to {}."]],
    [["الأنيمومتر يحتوي على أكواب صغيرة:", "تدور مع الرياح", "تمتلئ بالماء|تقيس الحرارة|تضيء ليلًا", "أكواب الأنيمومتر {}."], ["An anemometer has small cups that:", "spin in the wind", "fill with water|measure heat|glow at night", "The anemometer's cups {}."]],
    [["خريطة الطقس تبين:", "الحرارة والرياح والأمطار في الأماكن", "أسماء الشوارع فقط|أماكن المطاعم|الحدود فقط", "تبين خريطة الطقس {}."], ["A weather map shows:", "temperature, wind and rain in places", "only street names|restaurants|only borders", "A weather map shows {}."]],
    [["الترمومتر يحتوي غالبًا على سائل:", "يتمدد بالحرارة ويرتفع", "يتجمد دائمًا|لا يتأثر بالحرارة|يغير لونه فقط", "سائل الترمومتر {}."], ["A thermometer's liquid:", "expands and rises when heated", "always freezes|ignores heat|only changes color", "A thermometer's liquid {}."]],
    [["نستمع لنشرة الطقس لكي:", "نستعد بالملابس والخطط المناسبة", "نضيع الوقت|نعرف الأخبار الرياضية|نتعلم الطبخ", "نستمع لنشرة الطقس لكي {}."], ["We check the weather forecast so we can:", "prepare the right clothes and plans", "waste time|hear sports news|learn cooking", "We check the forecast so we can {}."]],
    [["محطة الأرصاد الجوية هي مكان:", "تجمع فيه قياسات الطقس", "لبيع الوقود|لركوب القطار|لزراعة النخيل", "محطة الأرصاد مكان {}."], ["A weather station is a place where:", "weather readings are collected", "fuel is sold|trains stop|palms are grown", "A weather station is where {}."]]
  ], [
    [["الترمومتر", "أداة لقياس درجة الحرارة"], ["thermometer", "a tool for measuring temperature"]],
    [["البارومتر", "أداة لقياس الضغط الجوي"], ["barometer", "a tool for measuring air pressure"]],
    [["الأنيمومتر", "أداة لقياس سرعة الرياح"], ["anemometer", "a tool for measuring wind speed"]],
    [["الرطوبة", "كمية بخار الماء في الهواء"], ["humidity", "the amount of water vapor in the air"]],
    [["التنبؤ بالطقس", "توقع حالة الجو في الأيام القادمة"], ["forecast", "predicting the weather for coming days"]]
  ]);
})();
