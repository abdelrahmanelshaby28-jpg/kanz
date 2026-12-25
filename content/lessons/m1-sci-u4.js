/* m1 (prep 1) science + science_en - unit 4 (built by tools/sciasm7.ps1) */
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
  const CH = 4;
  // ===== 4-1 الأرض والنظام الشمسي =====
  lesson(1, {
    ar: { title: "الأرض والنظام الشمسي", intro: "تدور الأرض حول نفسها فيتعاقب الليل والنهار، وحول الشمس فتتعاقب الفصول. 🌍☀️",
      sections: [{ icon: "☀️", h: "النظام الشمسي", html: "<p>يتكون من <b>الشمس</b> (نجم) و<b>ثمانية كواكب</b> بالترتيب: عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون، بالإضافة إلى الأقمار والكويكبات والمذنبات. أكبر الكواكب <b>المشتري</b>، وأقربها للشمس <b>عطارد</b>.</p>" },
        { icon: "🌍", h: "حركات الأرض", html: "<ul><li><b>حول نفسها</b> (محورية) كل 24 ساعة ← تعاقب الليل والنهار.</li><li><b>حول الشمس</b> (مدارية) كل 365¼ يوم ← تعاقب الفصول الأربعة بسبب ميل محور الأرض (23.5°).</li></ul><p class=\"pg\">📄 صفحة ٨٠</p>" }] },
    en: { title: "Earth and the solar system", intro: "Earth spins on its axis, giving day and night, and goes around the Sun, giving the seasons. 🌍☀️",
      sections: [{ icon: "☀️", h: "The solar system", html: "<p>It is made of the <b>Sun</b> (a star) and <b>eight planets</b> in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, plus moons, asteroids and comets. The biggest planet is <b>Jupiter</b>; the closest to the Sun is <b>Mercury</b>.</p>" },
        { icon: "🌍", h: "Earth's movements", html: "<ul><li><b>Rotation</b> on its axis every 24 hours → day and night.</li><li><b>Revolution</b> around the Sun every 365¼ days → the four seasons, because Earth's axis is tilted (23.5°).</li></ul><p class=\"pg\">📄 Page 80</p>" }] }
  }, [
    [["مركز النظام الشمسي:", "الشمس", "الأرض|القمر|المشتري", "مركز النظام الشمسي هو {}."], ["The centre of the solar system:", "the Sun", "Earth|the Moon|Jupiter", "The centre is {}."]],
    [["الشمس عبارة عن:", "نجم", "كوكب|قمر|مذنب", "الشمس {}."], ["The Sun is a:", "star", "planet|moon|comet", "The Sun is a {}."]],
    [["عدد كواكب المجموعة الشمسية:", "8", "9|7|10", "عدد الكواكب {}."], ["The number of planets in the solar system:", "8", "9|7|10", "There are {} planets."]],
    [["أقرب الكواكب إلى الشمس:", "عطارد", "الزهرة|الأرض|المريخ", "أقرب الكواكب {}."], ["The planet closest to the Sun:", "Mercury", "Venus|Earth|Mars", "The closest planet is {}."]],
    [["أكبر كواكب المجموعة الشمسية:", "المشتري", "زحل|الأرض|نبتون", "أكبر الكواكب {}."], ["The biggest planet:", "Jupiter", "Saturn|Earth|Neptune", "The biggest planet is {}."]],
    [["الكوكب الثالث في البعد عن الشمس:", "الأرض", "المريخ|الزهرة|المشتري", "الكوكب الثالث {}."], ["The third planet from the Sun:", "Earth", "Mars|Venus|Jupiter", "The third planet is {}."]],
    [["الكوكب الأحمر:", "المريخ", "الزهرة|عطارد|نبتون", "الكوكب الأحمر {}."], ["The red planet:", "Mars", "Venus|Mercury|Neptune", "The red planet is {}."]],
    [["الكوكب المشهور بحلقاته الجميلة:", "زحل", "المريخ|الأرض|عطارد", "{} مشهور بحلقاته."], ["The planet famous for its rings:", "Saturn", "Mars|Earth|Mercury", "{} is famous for its rings."]],
    [["أبعد الكواكب عن الشمس:", "نبتون", "أورانوس|زحل|المشتري", "أبعد الكواكب {}."], ["The farthest planet from the Sun:", "Neptune", "Uranus|Saturn|Jupiter", "The farthest planet is {}."]],
    [["تدور الأرض حول نفسها دورة كاملة في:", "24 ساعة", "365 يومًا|29.5 يومًا|12 ساعة", "تدور الأرض حول نفسها في {}."], ["Earth spins once on its axis in:", "24 hours", "365 days|29.5 days|12 hours", "Earth spins once in {}."]],
    [["دوران الأرض حول نفسها يسبب:", "تعاقب الليل والنهار", "الفصول الأربعة|الخسوف|المد فقط", "دوران الأرض حول نفسها يسبب {}."], ["Earth spinning on its axis causes:", "day and night", "the seasons|eclipses|only tides", "Spinning causes {}."]],
    [["تدور الأرض حول الشمس دورة كاملة في:", "365¼ يومًا", "24 ساعة|30 يومًا|7 أيام", "تدور الأرض حول الشمس في {}."], ["Earth goes around the Sun once in:", "365¼ days", "24 hours|30 days|7 days", "One orbit takes {}."]],
    [["تعاقب الفصول الأربعة سببه دوران الأرض حول الشمس و:", "ميل محورها", "دوران القمر|حرارة باطن الأرض|الرياح", "الفصول سببها الدوران و{}."], ["The seasons are caused by Earth's orbit and:", "the tilt of its axis", "the Moon's spin|Earth's inner heat|winds", "Seasons are caused by the orbit and {}."]],
    [["زاوية ميل محور الأرض تقريبًا:", "23.5°", "45°|90°|0°", "يميل محور الأرض {}."], ["Earth's axis is tilted about:", "23.5°", "45°|90°|0°", "Earth's axis tilts {}."]],
    [["الكوكب الأشد حرارة رغم أنه ليس الأقرب للشمس:", "الزهرة", "عطارد|المريخ|زحل", "{} أشد الكواكب حرارة."], ["The hottest planet, though not the closest:", "Venus", "Mercury|Mars|Saturn", "{} is the hottest planet."]],
    [["الأجسام الصخرية الصغيرة التي تدور بين المريخ والمشتري:", "الكويكبات", "المذنبات|الأقمار|النجوم", "تدور {} بين المريخ والمشتري."], ["Small rocky bodies orbiting between Mars and Jupiter:", "asteroids", "comets|moons|stars", "{} orbit between Mars and Jupiter."]],
    [["جسم جليدي له ذيل لامع عند اقترابه من الشمس:", "المذنب", "الكويكب|القمر|الكوكب", "{} له ذيل لامع."], ["An icy body with a bright tail near the Sun:", "a comet", "an asteroid|a moon|a planet", "{} has a bright tail."]],
    [["القمر هو التابع الطبيعي لـ:", "الأرض", "الشمس|المريخ|المشتري فقط", "القمر تابع {}."], ["The Moon is the natural satellite of:", "Earth", "the Sun|Mars|only Jupiter", "The Moon orbits {}."]],
    [["الكوكب الوحيد المعروف بوجود حياة عليه:", "الأرض", "المريخ|الزهرة|المشتري", "الكوكب الوحيد بحياة {}."], ["The only planet known to have life:", "Earth", "Mars|Venus|Jupiter", "The only planet with life is {}."]],
    [["الكواكب الداخلية الصخرية هي عطارد والزهرة والأرض و:", "المريخ", "المشتري|زحل|نبتون", "الكواكب الصخرية: عطارد والزهرة والأرض و{}."], ["The rocky inner planets are Mercury, Venus, Earth and:", "Mars", "Jupiter|Saturn|Neptune", "The rocky planets are Mercury, Venus, Earth and {}."]],
    [["تبدو الشمس كبيرة مقارنة بالنجوم الأخرى لأنها:", "أقرب النجوم إلينا", "أكبر نجم في الكون|ليست نجمًا|باردة", "تبدو الشمس كبيرة لأنها {}."], ["The Sun looks bigger than other stars because it is:", "the closest star to us", "the biggest star in the universe|not a star|cold", "The Sun looks big because it is {}."]],
    [["الأداة التي نرصد بها الكواكب البعيدة:", "التلسكوب", "الميكروسكوب|البوصلة|الترمومتر", "نرصد الكواكب ب{}."], ["The instrument for observing distant planets:", "telescope", "microscope|compass|thermometer", "We observe planets with a {}."]]
  ], [
    [["النظام الشمسي", "الشمس وما يدور حولها"], ["solar system", "the Sun and everything orbiting it"]],
    [["الكوكب", "جسم كبير يدور حول نجم"], ["planet", "a large body orbiting a star"]],
    [["الدوران المحوري", "دوران الأرض حول نفسها"], ["rotation", "Earth spinning on its axis"]],
    [["الدوران المداري", "دوران الأرض حول الشمس"], ["revolution", "Earth going around the Sun"]],
    [["المذنب", "جسم جليدي له ذيل"], ["comet", "an icy body with a tail"]]
  ]);

  // ===== 4-2 أطوار القمر =====
  lesson(2, {
    ar: { title: "أطوار القمر", intro: "لماذا يبدو القمر هلالًا مرة وبدرًا مرة؟ إنها أطوار القمر! 🌒🌕",
      sections: [{ icon: "🌕", h: "لماذا تتغير أشكال القمر؟", html: "<p>القمر <b>جسم معتم</b> لا يضيء بنفسه، بل يعكس ضوء الشمس. أثناء دورانه حول الأرض (حوالي 29.5 يومًا) نرى أجزاء مختلفة من نصفه المضيء.</p>" },
        { icon: "🌒", h: "الأطوار", html: "<p><b>المحاق</b> (لا نراه) ← <b>الهلال المتزايد</b> ← <b>التربيع الأول</b> ← <b>الأحدب المتزايد</b> ← <b>البدر</b> (منتصف الشهر القمري، اليوم 14–15) ← <b>الأحدب المتناقص</b> ← <b>التربيع الأخير</b> ← <b>الهلال المتناقص</b> ← المحاق.</p><p>نرى دائمًا <b>نفس الوجه</b> من القمر. يعتمد <b>التقويم الهجري</b> على دورة القمر.</p><p class=\"pg\">📄 صفحة ٨٩</p>" }] },
    en: { title: "Phases of the Moon", intro: "Why does the Moon look like a crescent sometimes and a full circle at other times? These are its phases! 🌒🌕",
      sections: [{ icon: "🌕", h: "Why does the Moon change?", html: "<p>The Moon is <b>not a light source</b>; it reflects sunlight. As it orbits Earth (about 29.5 days) we see different amounts of its lit half.</p>" },
        { icon: "🌒", h: "The phases", html: "<p><b>New moon</b> (not seen) → <b>waxing crescent</b> → <b>first quarter</b> → <b>waxing gibbous</b> → <b>full moon</b> (middle of the lunar month, day 14–15) → <b>waning gibbous</b> → <b>last quarter</b> → <b>waning crescent</b> → new moon.</p><p>We always see the <b>same face</b> of the Moon. The <b>Hijri calendar</b> is based on the Moon's cycle.</p><p class=\"pg\">📄 Page 89</p>" }] }
  }, [
    [["القمر يضيء لأنه:", "يعكس ضوء الشمس", "يصنع الضوء بنفسه|مصنوع من النار|نجم صغير", "يضيء القمر لأنه {}."], ["The Moon shines because it:", "reflects sunlight", "makes its own light|is made of fire|is a small star", "The Moon shines because it {}."]],
    [["يدور القمر حول الأرض دورة كاملة في حوالي:", "29.5 يومًا", "24 ساعة|365 يومًا|7 أيام", "يدور القمر حول الأرض في {}."], ["The Moon orbits Earth in about:", "29.5 days", "24 hours|365 days|7 days", "The Moon's orbit takes {}."]],
    [["الطور الذي لا نرى فيه القمر:", "المحاق", "البدر|التربيع الأول|الأحدب", "لا نرى القمر في {}."], ["The phase when we can't see the Moon:", "new moon", "full moon|first quarter|gibbous", "We can't see the Moon at {}."]],
    [["الطور الذي يظهر فيه القمر دائرة كاملة مضيئة:", "البدر", "المحاق|الهلال|التربيع الأخير", "يظهر القمر دائرة كاملة في {}."], ["The phase when the Moon is a full bright circle:", "full moon", "new moon|crescent|last quarter", "A full circle is a {}."]],
    [["يظهر البدر تقريبًا في اليوم:", "14–15 من الشهر الهجري", "الأول|الثلاثين|السابع فقط", "يظهر البدر في {}."], ["The full moon appears around day:", "14–15 of the Hijri month", "1|30|7 only", "The full moon appears on {}."]],
    [["أول طور بعد المحاق:", "الهلال المتزايد", "البدر|الأحدب المتناقص|التربيع الأخير", "بعد المحاق يأتي {}."], ["The first phase after the new moon:", "waxing crescent", "full moon|waning gibbous|last quarter", "After the new moon comes the {}."]],
    [["يظهر نصف قرص القمر مضيئًا في:", "التربيع الأول والأخير", "المحاق|البدر|الهلال فقط", "يظهر نصف القرص في {}."], ["Half of the Moon's disc is lit at the:", "first and last quarter", "new moon|full moon|crescent only", "Half is lit at the {}."]],
    [["الطور بين التربيع الأول والبدر:", "الأحدب المتزايد", "الهلال المتزايد|المحاق|الأحدب المتناقص", "بين التربيع الأول والبدر {}."], ["The phase between first quarter and full moon:", "waxing gibbous", "waxing crescent|new moon|waning gibbous", "Between them is the {}."]],
    [["الطور الأخير قبل المحاق:", "الهلال المتناقص", "الهلال المتزايد|البدر|التربيع الأول", "قبل المحاق {}."], ["The last phase before the new moon:", "waning crescent", "waxing crescent|full moon|first quarter", "Before the new moon is the {}."]],
    [["المتزايد يعني أن الجزء المضيء:", "يكبر", "يصغر|ثابت|يختفي فجأة", "المتزايد يعني أن الجزء المضيء {}."], ["Waxing means the lit part is:", "growing", "shrinking|fixed|suddenly gone", "Waxing means the lit part is {}."]],
    [["المتناقص يعني أن الجزء المضيء:", "يصغر", "يكبر|ثابت|يتضاعف", "المتناقص يعني أن الجزء المضيء {}."], ["Waning means the lit part is:", "shrinking", "growing|fixed|doubling", "Waning means the lit part is {}."]],
    [["نرى دائمًا من القمر:", "نفس الوجه", "وجهين بالتناوب|كل أجزائه|لا شيء نهارًا", "نرى دائمًا {}."], ["From Earth we always see:", "the same face of the Moon", "two faces in turn|all of it|nothing in daytime", "We always see {}."]],
    [["التقويم الذي يعتمد على دورة القمر:", "التقويم الهجري", "التقويم الميلادي|التقويم القبطي فقط|تقويم الفصول", "{} يعتمد على القمر."], ["The calendar based on the Moon's cycle:", "the Hijri calendar", "the Gregorian calendar|only the Coptic calendar|the seasons calendar", "{} is based on the Moon."]],
    [["يبدأ الشهر الهجري برؤية:", "الهلال", "البدر|التربيع الأول|الأحدب", "يبدأ الشهر الهجري برؤية {}."], ["A Hijri month begins when we see the:", "new crescent", "full moon|first quarter|gibbous moon", "A Hijri month begins with the {}."]],
    [["القمر جسم:", "معتم", "مضيء بذاته|نجمي|غازي", "القمر جسم {}."], ["The Moon is:", "not a light source", "self-luminous|a star|made of gas", "The Moon is {}."]],
    [["المحاق يحدث عندما يكون القمر:", "بين الأرض والشمس", "خلف الأرض تمامًا|بعيدًا جدًا|فوق القطب", "يحدث المحاق والقمر {}."], ["A new moon happens when the Moon is:", "between Earth and the Sun", "right behind Earth|very far away|over the pole", "New moon: the Moon is {}."]],
    [["البدر يحدث عندما تكون الأرض:", "بين الشمس والقمر", "خلف الشمس|بين القمر والمريخ|بعيدة عن الشمس", "البدر يحدث والأرض {}."], ["A full moon happens when Earth is:", "between the Sun and the Moon", "behind the Sun|between the Moon and Mars|far from the Sun", "Full moon: Earth is {}."]],
    [["عدد أطوار القمر الرئيسية:", "8", "4|12|2", "عدد أطوار القمر {}."], ["The number of main Moon phases:", "8", "4|12|2", "There are {} phases."]],
    [["القمر يدور حول نفسه وحول الأرض في:", "نفس المدة", "مدتين مختلفتين جدًا|يوم واحد|سنة", "يدور القمر حول نفسه وحول الأرض في {}."], ["The Moon spins on its axis and orbits Earth in:", "the same amount of time", "very different times|one day|a year", "It spins and orbits in {}."]],
    [["الشهر الهجري عدد أيامه:", "29 أو 30 يومًا", "31 يومًا دائمًا|28 يومًا دائمًا|35 يومًا", "الشهر الهجري {}."], ["A Hijri month has:", "29 or 30 days", "always 31 days|always 28 days|35 days", "A Hijri month has {}."]],
    [["عدد أشهر السنة الهجرية:", "12", "10|13|11", "السنة الهجرية {} شهرًا."], ["The number of months in a Hijri year:", "12", "10|13|11", "A Hijri year has {} months."]],
    [["أول شهر في السنة الهجرية:", "المحرم", "رمضان|ذو الحجة|شعبان", "أول الشهور الهجرية {}."], ["The first month of the Hijri year:", "Muharram", "Ramadan|Dhul-Hijjah|Shaaban", "The first Hijri month is {}."]]
  ], [
    [["أطوار القمر", "الأشكال التي يظهر بها القمر"], ["phases of the Moon", "the shapes the Moon seems to have"]],
    [["المحاق", "طور لا يظهر فيه القمر"], ["new moon", "the phase when the Moon can't be seen"]],
    [["البدر", "القمر دائرة مضيئة كاملة"], ["full moon", "the Moon as a full bright circle"]],
    [["الهلال", "جزء صغير مضيء من القمر"], ["crescent", "a thin lit part of the Moon"]],
    [["التقويم الهجري", "تقويم يعتمد على دورة القمر"], ["Hijri calendar", "a calendar based on the Moon"]]
  ]);

  // ===== 4-3 خسوف القمر وكسوف الشمس =====
  lesson(3, {
    ar: { title: "خسوف القمر وكسوف الشمس", intro: "أحيانًا يختفي القمر في ظل الأرض، وأحيانًا يحجب القمر الشمس! 🌑🌒",
      sections: [{ icon: "🌑", h: "خسوف القمر", html: "<p>يحدث عندما تقع <b>الأرض بين الشمس والقمر</b> على خط مستقيم، فيدخل القمر في <b>ظل الأرض</b>. يحدث في طور <b>البدر</b> ليلًا. منطقة <b>الظل</b> مظلمة تمامًا، و<b>شبه الظل</b> مظلمة جزئيًا.</p>" },
        { icon: "🌒", h: "كسوف الشمس", html: "<p>يحدث عندما يقع <b>القمر بين الشمس والأرض</b>، فيحجب ضوء الشمس عن جزء من الأرض. يحدث في طور <b>المحاق</b> نهارًا. <b>لا ننظر إلى الشمس مباشرة</b> أثناء الكسوف حتى لا تتأذى أعيننا، بل نستخدم نظارات خاصة.</p><p class=\"pg\">📄 صفحة ٩٠</p>" }] },
    en: { title: "Eclipses", intro: "Sometimes the Moon slips into Earth's shadow, and sometimes the Moon blocks the Sun! 🌑🌒",
      sections: [{ icon: "🌑", h: "Lunar eclipse", html: "<p>It happens when <b>Earth is between the Sun and the Moon</b> in a straight line, so the Moon enters <b>Earth's shadow</b>. It happens at <b>full moon</b>, at night. The <b>umbra</b> is completely dark; the <b>penumbra</b> is partly dark.</p>" },
        { icon: "🌒", h: "Solar eclipse", html: "<p>It happens when <b>the Moon is between the Sun and Earth</b>, blocking sunlight from part of Earth. It happens at <b>new moon</b>, in the daytime. <b>Never look straight at the Sun</b> during an eclipse; use special glasses.</p><p class=\"pg\">📄 Page 90</p>" }] }
  }, [
    [["يحدث خسوف القمر عندما تكون:", "الأرض بين الشمس والقمر", "القمر بين الشمس والأرض|الشمس بين الأرض والقمر|الكواكب متفرقة", "يحدث الخسوف عندما تكون {}."], ["A lunar eclipse happens when:", "Earth is between the Sun and the Moon", "the Moon is between the Sun and Earth|the Sun is between Earth and the Moon|the planets are scattered", "A lunar eclipse happens when {}."]],
    [["يحدث كسوف الشمس عندما يكون:", "القمر بين الشمس والأرض", "الأرض بين الشمس والقمر|الشمس خلف القمر والأرض|المريخ بين الأرض والشمس", "يحدث الكسوف عندما يكون {}."], ["A solar eclipse happens when:", "the Moon is between the Sun and Earth", "Earth is between the Sun and the Moon|the Sun is behind both|Mars is between Earth and the Sun", "A solar eclipse happens when {}."]],
    [["يحدث خسوف القمر في طور:", "البدر", "المحاق|الهلال|التربيع الأول", "يحدث الخسوف في طور {}."], ["A lunar eclipse happens at:", "full moon", "new moon|crescent|first quarter", "A lunar eclipse happens at {}."]],
    [["يحدث كسوف الشمس في طور:", "المحاق", "البدر|الأحدب|التربيع الأخير", "يحدث الكسوف في طور {}."], ["A solar eclipse happens at:", "new moon", "full moon|gibbous|last quarter", "A solar eclipse happens at {}."]],
    [["يحدث خسوف القمر:", "ليلًا", "نهارًا فقط|عند الظهر|عند الشروق دائمًا", "يحدث الخسوف {}."], ["A lunar eclipse happens:", "at night", "only in the day|at noon|always at sunrise", "A lunar eclipse happens {}."]],
    [["يحدث كسوف الشمس:", "نهارًا", "ليلًا|عند منتصف الليل|بعد الغروب", "يحدث الكسوف {}."], ["A solar eclipse happens:", "in the daytime", "at night|at midnight|after sunset", "A solar eclipse happens {}."]],
    [["أثناء الخسوف يدخل القمر في:", "ظل الأرض", "ظل الشمس|ظل المريخ|ضوء أقوى", "يدخل القمر في {}."], ["During a lunar eclipse the Moon enters:", "Earth's shadow", "the Sun's shadow|Mars's shadow|brighter light", "The Moon enters {}."]],
    [["المنطقة المظلمة تمامًا من الظل:", "الظل", "شبه الظل|الضوء|الهالة", "المنطقة المظلمة تمامًا {}."], ["The completely dark part of a shadow:", "umbra", "penumbra|light|halo", "The completely dark part is the {}."]],
    [["المنطقة المظلمة جزئيًا:", "شبه الظل", "الظل الكامل|المحاق|البدر", "المنطقة المظلمة جزئيًا {}."], ["The partly dark part of a shadow:", "penumbra", "umbra|new moon|full moon", "The partly dark part is the {}."]],
    [["تتكون الظلال لأن الضوء:", "يسير في خطوط مستقيمة", "ينحني دائمًا|يمر خلال الأجسام المعتمة|لا يتحرك", "تتكون الظلال لأن الضوء {}."], ["Shadows form because light:", "travels in straight lines", "always bends|passes through opaque objects|doesn't move", "Shadows form because light {}."]],
    [["لا ننظر إلى الشمس أثناء الكسوف لأن ذلك:", "يؤذي العينين", "يسبب البرد|ممتع جدًا|لا يؤثر", "النظر للشمس {}."], ["We don't look at the Sun during an eclipse because it:", "harms our eyes", "causes a cold|is great fun|has no effect", "Looking at the Sun {}."]],
    [["نشاهد كسوف الشمس بأمان بـ:", "نظارات خاصة", "النظارات الشمسية العادية|العين المجردة|التلسكوب بدون مرشح", "نشاهد الكسوف ب{}."], ["We watch a solar eclipse safely with:", "special eclipse glasses", "ordinary sunglasses|the naked eye|a telescope without a filter", "We use {}."]],
    [["أثناء الخسوف الكلي يبدو القمر غالبًا:", "أحمر نحاسيًا", "أخضر|أزرق لامع|أبيض ساطع جدًا", "يبدو القمر أثناء الخسوف {}."], ["During a total lunar eclipse the Moon often looks:", "copper-red", "green|bright blue|very bright white", "The Moon looks {}."]],
    [["الخسوف لا يحدث كل شهر لأن مدار القمر:", "مائل قليلًا عن مدار الأرض", "دائري تمامًا|متوقف|في نفس مستوى الأرض تمامًا", "لا يحدث كل شهر لأن المدار {}."], ["Eclipses don't happen every month because the Moon's orbit is:", "slightly tilted", "perfectly round|stopped|exactly level with Earth's", "Not every month because the orbit is {}."]],
    [["في الكسوف الكلي:", "يحجب القمر قرص الشمس كله", "يحجب جزءًا صغيرًا فقط|تختفي الأرض|يظهر البدر", "في الكسوف الكلي {}."], ["In a total solar eclipse:", "the Moon covers the whole Sun", "only a small part is covered|Earth disappears|a full moon appears", "In a total eclipse {}."]],
    [["في الكسوف الجزئي:", "يحجب القمر جزءًا من الشمس", "تختفي الشمس كلها|يختفي القمر|لا يحدث شيء", "في الكسوف الجزئي {}."], ["In a partial solar eclipse:", "the Moon covers part of the Sun", "the whole Sun vanishes|the Moon vanishes|nothing happens", "In a partial eclipse {}."]],
    [["الأجسام التي تمنع مرور الضوء:", "المعتمة", "الشفافة|شبه الشفافة|المضيئة", "{} تمنع مرور الضوء."], ["Objects that block light completely:", "opaque", "transparent|translucent|luminous", "{} objects block light."]],
    [["يرى خسوف القمر:", "كل من يكون في جانب الليل من الأرض", "منطقة صغيرة فقط|من في النهار|لا أحد", "يرى الخسوف {}."], ["A lunar eclipse can be seen by:", "everyone on Earth's night side", "only a small area|people in daylight|no one", "It is seen by {}."]],
    [["يرى الكسوف الكلي للشمس:", "منطقة محدودة من الأرض", "كل الأرض|سكان القمر فقط|لا أحد", "يرى الكسوف الكلي {}."], ["A total solar eclipse is seen from:", "a limited area of Earth", "the whole Earth|only the Moon|nowhere", "It is seen from {}."]],
    [["في الخسوف والكسوف تقع الشمس والأرض والقمر على:", "خط مستقيم", "شكل مثلث|دائرة|أماكن عشوائية", "تقع الأجرام على {}."], ["In eclipses the Sun, Earth and Moon lie in a:", "straight line", "triangle|circle|random places", "They lie in a {}."]],
    [["صلاة الخسوف والكسوف:", "سنة يصليها المسلمون عند حدوثهما", "فرض كل يوم|لا وجود لها|تصلى في رمضان فقط", "صلاة الخسوف والكسوف {}."], ["The eclipse prayer is:", "a sunnah prayer Muslims pray during eclipses", "a daily duty|non-existent|only in Ramadan", "The eclipse prayer is {}."]],
    [["الخسوف والكسوف ظاهرتان:", "طبيعيتان يمكن حسابهما مسبقًا", "مخيفتان لا تفسير لهما|تحدثان كل يوم|من صنع الإنسان", "الخسوف والكسوف ظاهرتان {}."], ["Eclipses are:", "natural events we can predict", "scary and unexplained|daily events|man-made", "Eclipses are {}."]]
  ], [
    [["خسوف القمر", "دخول القمر في ظل الأرض"], ["lunar eclipse", "the Moon passing into Earth's shadow"]],
    [["كسوف الشمس", "حجب القمر لضوء الشمس"], ["solar eclipse", "the Moon blocking the Sun's light"]],
    [["الظل", "منطقة مظلمة تمامًا"], ["umbra", "the fully dark shadow"]],
    [["شبه الظل", "منطقة مظلمة جزئيًا"], ["penumbra", "the partly dark shadow"]],
    [["الجسم المعتم", "جسم لا يمر خلاله الضوء"], ["opaque object", "an object light can't pass through"]]
  ]);
})();
