/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-2-1":"صفحة ٢١","p5-scie-2-1":"Page 21","p5-sci-2-2":"صفحة ٢٣","p5-scie-2-2":"Page 23"};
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
/* p5 science + science_en - chapter 2 (built by tools/sciasm5.ps1) */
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
  const CH = 2;
  // ===== 2-1 الفصول الأربعة =====
  lesson(1, {
    ar: { title: "الفصول الأربعة", intro: "لماذا يكون الصيف حارًا والشتاء باردًا؟ السر في ميل محور الأرض أثناء دورانها حول الشمس! 🌍☀️",
      sections: [{ icon: "🌍", h: "سبب الفصول", html: "<p>تدور الأرض حول <b>الشمس</b> دورة كاملة في <b>سنة</b> (حوالي 365 يومًا)، ومحورها <b>مائل</b>. لذلك يميل نصف الأرض نحو الشمس في جزء من السنة فيكون فيه <b>الصيف</b>، ويبتعد في جزء آخر فيكون <b>الشتاء</b>.</p><p>دوران الأرض حول <b>نفسها</b> (كل 24 ساعة) يسبب <b>الليل والنهار</b>.</p>" },
        { icon: "🍂", h: "صفات الفصول في مصر", html: "<ul><li><b>الصيف</b>: حار، النهار طويل والليل قصير.</li><li><b>الخريف</b>: معتدل، تتساقط أوراق بعض الأشجار.</li><li><b>الشتاء</b>: بارد، النهار قصير والليل طويل، وقد تسقط الأمطار.</li><li><b>الربيع</b>: معتدل، تتفتح الأزهار.</li></ul>" }] },
    en: { title: "The four seasons", intro: "Why is summer hot and winter cold? The secret is the tilt of Earth's axis as it travels around the Sun! 🌍☀️",
      sections: [{ icon: "🌍", h: "What causes seasons", html: "<p>Earth goes around the <b>Sun</b> once a <b>year</b> (about 365 days), and its axis is <b>tilted</b>. So for part of the year one half of Earth leans toward the Sun and has <b>summer</b>; later it leans away and has <b>winter</b>.</p><p>Earth spinning on its <b>own axis</b> (every 24 hours) causes <b>day and night</b>.</p>" },
        { icon: "🍂", h: "Seasons in Egypt", html: "<ul><li><b>Summer</b>: hot, long days and short nights.</li><li><b>Autumn</b>: mild; some trees drop their leaves.</li><li><b>Winter</b>: cold, short days and long nights; it may rain.</li><li><b>Spring</b>: mild; flowers bloom.</li></ul>" }] }
  }, [
    [["تدور الأرض حول الشمس دورة كاملة في:", "سنة", "يوم|أسبوع|ساعة", "تدور الأرض حول الشمس دورة كاملة في {}."], ["Earth goes around the Sun once every:", "year", "day|week|hour", "Earth goes around the Sun once every {}."]],
    [["تدور الأرض حول نفسها دورة كاملة في:", "24 ساعة", "سنة|شهر|12 ساعة", "تدور الأرض حول نفسها في {}."], ["Earth spins once on its axis every:", "24 hours", "year|month|12 hours", "Earth spins once every {}."]],
    [["يحدث الليل والنهار بسبب:", "دوران الأرض حول نفسها", "دوران القمر|ميل الشمس|حركة السحب", "يحدث الليل والنهار بسبب {}."], ["Day and night happen because of:", "Earth spinning on its axis", "the Moon turning|the Sun tilting|moving clouds", "Day and night happen because of {}."]],
    [["تحدث الفصول الأربعة بسبب ميل محور الأرض و:", "دورانها حول الشمس", "دورانها حول القمر|حركة الرياح|الزلازل", "تحدث الفصول بسبب ميل المحور و{}."], ["Seasons happen because of Earth's tilt and:", "its orbit around the Sun", "its orbit around the Moon|the wind|earthquakes", "Seasons happen because of the tilt and {}."]],
    [["عدد أيام السنة تقريبًا:", "365 يومًا", "100 يوم|30 يومًا|7 أيام", "عدد أيام السنة {}."], ["About how many days are in a year?", "365", "100|30|7", "A year has about {} days."]],
    [["الفصل الذي يكون فيه النهار أطول والجو حارًا:", "الصيف", "الشتاء|الخريف|الربيع", "في {} يكون النهار أطول والجو حارًا."], ["The season with the longest days and hot weather:", "summer", "winter|autumn|spring", "In {} days are longest and hot."]],
    [["الفصل الذي يكون فيه الليل أطول والجو باردًا:", "الشتاء", "الصيف|الربيع|الخريف", "في {} يكون الليل أطول والجو باردًا."], ["The season with the longest nights and cold weather:", "winter", "summer|spring|autumn", "In {} nights are longest and cold."]],
    [["الفصل الذي تتفتح فيه الأزهار:", "الربيع", "الشتاء|الخريف|الصيف", "تتفتح الأزهار في {}."], ["The season when flowers bloom:", "spring", "winter|autumn|summer", "Flowers bloom in {}."]],
    [["الفصل الذي تتساقط فيه أوراق بعض الأشجار:", "الخريف", "الربيع|الصيف|لا يوجد", "تتساقط أوراق بعض الأشجار في {}."], ["The season when some trees drop their leaves:", "autumn", "spring|summer|none", "Some trees drop leaves in {}."]],
    [["عندما يميل نصف الأرض نحو الشمس يكون فيه:", "الصيف", "الشتاء|الليل الدائم|الخريف دائمًا", "عندما يميل نصف الأرض نحو الشمس يكون فيه {}."], ["When half of Earth leans toward the Sun it has:", "summer", "winter|endless night|always autumn", "When half of Earth leans toward the Sun it has {}."]],
    [["عندما يميل نصف الأرض بعيدًا عن الشمس يكون فيه:", "الشتاء", "الصيف|الربيع دائمًا|نهار دائم", "عندما يبتعد نصف الأرض عن الشمس يكون فيه {}."], ["When half of Earth leans away from the Sun it has:", "winter", "summer|always spring|endless day", "When half of Earth leans away it has {}."]],
    [["الأشعة التي تسقط عمودية على الأرض تكون:", "أكثر حرارة", "أبرد|بلا حرارة|مظلمة", "الأشعة العمودية {}."], ["Sunlight hitting the ground straight on is:", "hotter", "colder|without heat|dark", "Direct sunlight is {}."]],
    [["محور الأرض:", "مائل", "مستقيم تمامًا|غير موجود|يتحرك عشوائيًا", "محور الأرض {}."], ["Earth's axis is:", "tilted", "perfectly upright|missing|moving randomly", "Earth's axis is {}."]],
    [["عندما يكون الصيف في نصف الأرض الشمالي يكون في النصف الجنوبي:", "الشتاء", "الصيف أيضًا|الربيع دائمًا|لا شيء", "عندما يكون الصيف في الشمال يكون في الجنوب {}."], ["When it is summer in the northern half, the southern half has:", "winter", "summer too|always spring|nothing", "When it is summer in the north, the south has {}."]],
    [["الشمس هي:", "نجم", "كوكب|قمر|سحابة", "الشمس {}."], ["The Sun is a:", "star", "planet|moon|cloud", "The Sun is a {}."]],
    [["الأرض هي:", "كوكب", "نجم|قمر|مذنب", "الأرض {}."], ["Earth is a:", "planet", "star|moon|comet", "Earth is a {}."]],
    [["في فصل الشتاء نلبس:", "ملابس ثقيلة", "ملابس خفيفة جدًا|ملابس البحر|لا شيء", "في الشتاء نلبس {}."], ["In winter we wear:", "warm clothes", "very light clothes|swimsuits|nothing", "In winter we wear {}."]],
    [["في فصل الصيف نلبس:", "ملابس قطنية خفيفة", "معاطف صوف|قفازات|ملابس ثقيلة", "في الصيف نلبس {}."], ["In summer we wear:", "light cotton clothes", "wool coats|gloves|heavy clothes", "In summer we wear {}."]],
    [["المسار الذي تدور فيه الأرض حول الشمس يسمى:", "المدار", "المحور|الخط|الدائرة القطبية", "يسمى مسار الأرض حول الشمس {}."], ["The path of Earth around the Sun is its:", "orbit", "axis|line|polar circle", "The path of Earth around the Sun is its {}."]],
    [["الخط الوهمي الذي تدور حوله الأرض حول نفسها:", "المحور", "المدار|خط الاستواء|خط الطول", "تدور الأرض حول {} الوهمي."], ["The imaginary line Earth spins around:", "its axis", "its orbit|the equator|a meridian", "Earth spins around {}."]],
    [["الفصول التي يكون الجو فيها معتدلًا:", "الربيع والخريف", "الصيف والشتاء|الصيف فقط|الشتاء فقط", "يكون الجو معتدلًا في {}."], ["The mild seasons are:", "spring and autumn", "summer and winter|only summer|only winter", "The mild seasons are {}."]],
    [["نحتاج إلى شرب ماء أكثر في:", "الصيف", "الشتاء فقط|لا نحتاج|الليل فقط", "نحتاج إلى ماء أكثر في {}."], ["We need to drink more water in:", "summer", "only winter|never|only at night", "We need more water in {}."]]
  ], [
    [["الفصول", "أجزاء السنة الأربعة المختلفة في الجو"], ["seasons", "the four parts of the year with different weather"]],
    [["المحور", "خط وهمي مائل تدور حوله الأرض"], ["axis", "a tilted imaginary line Earth spins around"]],
    [["المدار", "مسار الأرض حول الشمس"], ["orbit", "Earth's path around the Sun"]],
    [["السنة", "مدة دوران الأرض حول الشمس"], ["year", "the time for Earth to go around the Sun"]],
    [["اليوم", "مدة دوران الأرض حول نفسها"], ["day", "the time for Earth to spin once"]]
  ]);

  // ===== 2-2 تكيف الكائنات مع الفصول =====
  lesson(2, {
    ar: { title: "تكيف الكائنات مع الفصول", intro: "كيف تعيش الحيوانات والنباتات عندما يشتد البرد أو الحر؟ لكل كائن حيلته! 🐻🐦🍁",
      sections: [{ icon: "🐻", h: "الحيوانات والفصول", html: "<ul><li><b>البيات الشتوي</b>: بعض الحيوانات تنام طوال الشتاء مثل الدب والضفدع والقنفذ.</li><li><b>الهجرة</b>: طيور تسافر إلى أماكن دافئة مثل طائر السنونو واللقلق.</li><li><b>تغيير الفراء</b>: يصبح فراء الثعلب القطبي أبيض في الشتاء.</li><li><b>تخزين الطعام</b>: السنجاب يخزّن البندق.</li></ul>" },
        { icon: "🍁", h: "النباتات والفصول", html: "<p>الأشجار <b>متساقطة الأوراق</b> تفقد أوراقها في الخريف لتحافظ على الماء، أما الأشجار <b>دائمة الخضرة</b> مثل الصنوبر فتحتفظ بأوراقها الإبرية. بعض النباتات تبقى <b>بذورًا</b> في الشتاء وتنبت في الربيع.</p>" }] },
    en: { title: "How living things adapt to the seasons", intro: "How do animals and plants survive very cold or hot seasons? Every living thing has a trick! 🐻🐦🍁",
      sections: [{ icon: "🐻", h: "Animals and seasons", html: "<ul><li><b>Hibernation</b>: some animals sleep through winter, like bears, frogs and hedgehogs.</li><li><b>Migration</b>: birds travel to warmer places, like swallows and storks.</li><li><b>Changing fur</b>: the Arctic fox turns white in winter.</li><li><b>Storing food</b>: squirrels store nuts.</li></ul>" },
        { icon: "🍁", h: "Plants and seasons", html: "<p><b>Deciduous</b> trees lose their leaves in autumn to save water, while <b>evergreen</b> trees like pines keep their needle leaves. Some plants stay as <b>seeds</b> in winter and sprout in spring.</p>" }] }
  }, [
    [["نوم بعض الحيوانات طوال فصل الشتاء يسمى:", "البيات الشتوي", "الهجرة|التمويه|التكاثر", "نوم الحيوانات طوال الشتاء يسمى {}."], ["Sleeping through the whole winter is called:", "hibernation", "migration|camouflage|reproduction", "Sleeping through winter is called {}."]],
    [["انتقال الطيور إلى أماكن أدفأ يسمى:", "الهجرة", "البيات الشتوي|النمو|الانقباض", "انتقال الطيور إلى أماكن دافئة يسمى {}."], ["Birds travelling to warmer places is called:", "migration", "hibernation|growth|contraction", "Birds travelling to warm places is called {}."]],
    [["من الحيوانات التي تدخل في بيات شتوي:", "الدب", "الجمل|الحصان|البقرة", "من الحيوانات التي تدخل في بيات شتوي {}."], ["An animal that hibernates:", "a bear", "a camel|a horse|a cow", "{} hibernates."]],
    [["من الطيور المهاجرة:", "طائر السنونو", "الدجاجة|البطريق|النعامة", "من الطيور المهاجرة {}."], ["A migrating bird:", "the swallow", "the hen|the penguin|the ostrich", "{} is a migrating bird."]],
    [["يصبح فراء الثعلب القطبي في الشتاء:", "أبيض", "أسود|أحمر|أخضر", "يصبح فراء الثعلب القطبي في الشتاء {}."], ["In winter the Arctic fox's fur turns:", "white", "black|red|green", "In winter the Arctic fox turns {}."]],
    [["يصبح الفراء الأبيض مفيدًا في الشتاء لأنه:", "يخفي الحيوان في الثلج", "يجذب الأعداء|يسخن الثلج|يجعله يطير", "الفراء الأبيض {}."], ["White winter fur helps because it:", "hides the animal in snow", "attracts enemies|warms the snow|lets it fly", "White fur {}."]],
    [["يخزّن السنجاب للشتاء:", "البندق والحبوب", "الحجارة|الماء المثلج|الأوراق الجافة فقط", "يخزّن السنجاب {}."], ["For winter the squirrel stores:", "nuts and seeds", "stones|ice water|only dry leaves", "The squirrel stores {}."]],
    [["الأشجار التي تفقد أوراقها في الخريف تسمى:", "متساقطة الأوراق", "دائمة الخضرة|صحراوية|مائية", "الأشجار التي تفقد أوراقها تسمى {}."], ["Trees that lose their leaves in autumn are:", "deciduous", "evergreen|desert|water", "Trees that lose their leaves are {}."]],
    [["تفقد الأشجار أوراقها في الخريف لكي:", "تحافظ على الماء", "تصبح أجمل|تجذب الطيور|تكبر بسرعة", "تفقد الأشجار أوراقها لكي {}."], ["Trees drop leaves in autumn to:", "save water", "look prettier|attract birds|grow fast", "Trees drop leaves to {}."]],
    [["من الأشجار دائمة الخضرة:", "الصنوبر", "التوت|المشمش|التين", "من الأشجار دائمة الخضرة {}."], ["An evergreen tree:", "the pine", "the mulberry|the apricot|the fig", "{} is an evergreen tree."]],
    [["أوراق الصنوبر شكلها:", "إبري", "عريض جدًا|دائري|قلبي", "أوراق الصنوبر {}."], ["Pine leaves are shaped like:", "needles", "very wide plates|circles|hearts", "Pine leaves are like {}."]],
    [["تقضي بعض النباتات الشتاء في صورة:", "بذور", "أزهار مفتوحة|ثمار ناضجة|أوراق كبيرة", "تقضي بعض النباتات الشتاء في صورة {}."], ["Some plants spend winter as:", "seeds", "open flowers|ripe fruit|big leaves", "Some plants spend winter as {}."]],
    [["الحيوان الذي يدخل البيات الشتوي:", "يقل نشاطه وتتباطأ دقات قلبه", "يجري كثيرًا|يأكل باستمرار|يطير بعيدًا", "الحيوان في البيات الشتوي {}."], ["During hibernation an animal:", "slows down and its heart beats slowly", "runs a lot|eats all the time|flies away", "During hibernation an animal {}."]],
    [["قبل البيات الشتوي يأكل الدب كثيرًا ليخزن:", "الدهون", "الماء فقط|الحجارة|العظام", "يخزن الدب {} قبل البيات."], ["Before hibernating, a bear eats a lot to store:", "fat", "only water|stones|bones", "A bear stores {} before hibernating."]],
    [["تنمو للحيوانات في الشتاء:", "فراء أكثف", "ريش أقل|جلد أرق|أشواك فقط", "تنمو للحيوانات في الشتاء {}."], ["In winter many animals grow:", "thicker fur", "fewer feathers|thinner skin|only spines", "In winter animals grow {}."]],
    [["تتكيف حيوانات الصحراء مع حر الصيف بأن:", "تختبئ نهارًا وتنشط ليلًا", "تنام في الشمس|تشرب البنزين|تلبس الصوف", "حيوانات الصحراء {}."], ["Desert animals adapt to summer heat by:", "hiding by day and coming out at night", "sleeping in the sun|drinking fuel|wearing wool", "Desert animals adapt by {}."]],
    [["من الحيوانات التي تنام في الشتاء أيضًا:", "الضفدع", "الأسد|الزرافة|الفيل", "{} ينام في الشتاء."], ["Another animal that sleeps through winter:", "the frog", "the lion|the giraffe|the elephant", "{} sleeps through winter."]],
    [["تعود الطيور المهاجرة إلى موطنها في:", "الربيع", "منتصف الشتاء|لا تعود|كل ليلة", "تعود الطيور المهاجرة في {}."], ["Migrating birds return home in:", "spring", "mid-winter|never|every night", "Migrating birds return in {}."]],
    [["التكيف هو:", "صفة تساعد الكائن على العيش في بيئته", "مرض يصيب الكائن|نوع من الطعام|اسم فصل", "التكيف {}."], ["An adaptation is:", "a feature that helps a living thing survive", "a disease|a kind of food|the name of a season", "An adaptation is {}."]],
    [["يظهر فرخ الطيور وصغار كثير من الحيوانات غالبًا في:", "الربيع", "منتصف الشتاء البارد|لا تظهر|الخريف فقط", "يولد كثير من الصغار في {}."], ["Many baby animals are born in:", "spring", "cold mid-winter|never|only autumn", "Many baby animals are born in {}."]],
    [["لون أوراق كثير من الأشجار في الخريف:", "أصفر وبرتقالي", "أزرق|بنفسجي دائمًا|أبيض", "تصبح أوراق الخريف {}."], ["In autumn many leaves turn:", "yellow and orange", "blue|always purple|white", "Autumn leaves turn {}."]],
    [["يحتمي الإنسان من برد الشتاء بـ:", "الملابس الصوفية والتدفئة", "الثلج|المروحة|السباحة", "يحتمي الإنسان من البرد ب{}."], ["People keep warm in winter with:", "wool clothes and heaters", "ice|a fan|swimming", "People keep warm with {}."]]
  ], [
    [["البيات الشتوي", "نوم طويل لبعض الحيوانات في الشتاء"], ["hibernation", "a long winter sleep of some animals"]],
    [["الهجرة", "انتقال الحيوان إلى مكان آخر في فصل معين"], ["migration", "moving to another place in a certain season"]],
    [["التكيف", "صفة تساعد الكائن على البقاء"], ["adaptation", "a feature that helps a living thing survive"]],
    [["متساقطة الأوراق", "أشجار تفقد أوراقها في الخريف"], ["deciduous", "trees that lose leaves in autumn"]],
    [["دائمة الخضرة", "أشجار تحتفظ بأوراقها طوال العام"], ["evergreen", "trees that keep leaves all year"]]
  ]);
})();
