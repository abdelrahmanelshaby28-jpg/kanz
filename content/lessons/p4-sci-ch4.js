/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-4-1":"صفحة ٥٠","p4-sci-4-2":"صفحة ٥٢"};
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
/* p4 science + science_en - chapter 4 (built by tools/sciasm.ps1) */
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
    [1].forEach(L => {
      const id = (L ? "p4-scie-" : "p4-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 4;
  // ===== 4-1 كيف ينتقل ضوء الشمس وتجميعه =====
  lesson(1, {
    ar: { title: "كيف ينتقل ضوء الشمس وتجميعه", intro: "الشمس مصدر طبيعي للضوء والحرارة. ضوؤها ينتقل في خطوط مستقيمة، ويمكن تجميعه بالعدسة! ☀️🔍",
      sections: [{ icon: "☀️", h: "مصادر الضوء", html: "<ul><li><b>مصادر طبيعية</b>: الشمس والنجوم والبرق.</li><li><b>مصادر صناعية</b>: المصباح الكهربائي والشمعة والكشاف.</li></ul><p>القمر ليس مصدرًا للضوء؛ هو يعكس ضوء الشمس.</p>" },
        { icon: "➡️", h: "الضوء ينتقل في خطوط مستقيمة", html: "<p>تجربة: ثلاث بطاقات مثقوبة؛ نرى ضوء الشمعة فقط إذا كانت الثقوب على <b>خط مستقيم</b> واحد.</p>" },
        { icon: "🔍", h: "تجميع الضوء", html: "<p>العدسة المكبرة تجمع أشعة الشمس في <b>نقطة</b> صغيرة فتصبح ساخنة جدًا وقد تحرق الورق. لذلك لا نلعب بها ولا ننظر إلى الشمس أبدًا.</p>" }] },
    en: { title: "How sunlight travels and focusing light", intro: "The Sun is a natural source of light and heat. Its light travels in straight lines and can be focused with a lens! ☀️🔍",
      sections: [{ icon: "☀️", h: "Light sources", html: "<ul><li><b>Natural sources</b>: the Sun, stars and lightning.</li><li><b>Artificial sources</b>: a light bulb, a candle and a flashlight.</li></ul><p>The Moon is not a light source; it reflects sunlight.</p>" },
        { icon: "➡️", h: "Light travels in straight lines", html: "<p>Experiment: three cards with holes; we see the candle only when the holes are in one <b>straight line</b>.</p>" },
        { icon: "🔍", h: "Focusing light", html: "<p>A magnifying glass focuses sunlight into a small <b>point</b> that becomes very hot and can burn paper. Never play with it or look at the Sun.</p>" }] }
  }, [
    [["المصدر الطبيعي الرئيسي للضوء والحرارة:", "الشمس", "القمر|المصباح|الشمعة", "المصدر الطبيعي الرئيسي للضوء {}."], ["The main natural source of light and heat:", "the Sun", "the Moon|a lamp|a candle", "The main natural source of light is {}."]],
    [["من المصادر الصناعية للضوء:", "المصباح الكهربائي", "الشمس|النجوم|البرق", "من المصادر الصناعية للضوء {}."], ["An artificial light source:", "a light bulb", "the Sun|stars|lightning", "An artificial light source is {}."]],
    [["القمر:", "يعكس ضوء الشمس", "مصدر للضوء|يصنع الحرارة|نجم مشتعل", "القمر {}."], ["The Moon:", "reflects sunlight", "makes its own light|makes heat|is a burning star", "The Moon {}."]],
    [["ينتقل الضوء في:", "خطوط مستقيمة", "خطوط منحنية دائمًا|دوائر|خطوط متعرجة", "ينتقل الضوء في {}."], ["Light travels in:", "straight lines", "always curved lines|circles|zigzags", "Light travels in {}."]],
    [["في تجربة البطاقات المثقوبة نرى الضوء عندما تكون الثقوب:", "على خط مستقيم", "متباعدة|مغطاة|متعرجة", "نرى الضوء عندما تكون الثقوب {}."], ["In the card experiment we see the light when the holes are:", "in a straight line", "far apart|covered|zigzagged", "We see the light when the holes are {}."]],
    [["العدسة المكبرة تجمع أشعة الشمس في:", "نقطة صغيرة", "مربع كبير|ظل|خط طويل", "تجمع العدسة أشعة الشمس في {}."], ["A magnifying glass focuses sunlight into a:", "small point", "big square|shadow|long line", "A magnifying glass focuses sunlight into a {}."]],
    [["عند تجميع أشعة الشمس على ورقة لفترة:", "قد تحترق الورقة", "تبتل الورقة|تتجمد|تختفي فورًا", "عند تجميع أشعة الشمس على ورقة {}."], ["When sunlight is focused on paper for a while:", "the paper may burn", "the paper gets wet|it freezes|it disappears", "When sunlight is focused on paper {}."]],
    [["تجميع الضوء ينتج عنه:", "حرارة عالية", "برودة شديدة|صوت|ظلام", "تجميع الضوء ينتج عنه {}."], ["Focusing light produces:", "great heat", "great cold|sound|darkness", "Focusing light produces {}."]],
    [["لا يجب أبدًا أن:", "ننظر إلى الشمس مباشرة", "نقرأ في الضوء|نلبس قبعة|نشرب الماء", "لا يجب أبدًا أن {}."], ["We must never:", "look straight at the Sun", "read in light|wear a hat|drink water", "We must never {}."]],
    [["ضوء الشمس يصل إلينا:", "في خطوط مستقيمة عبر الفضاء", "عبر الأسلاك|في أنابيب|مع المطر فقط", "ضوء الشمس يصل إلينا {}."], ["Sunlight reaches us:", "in straight lines through space", "through wires|in pipes|only with rain", "Sunlight reaches us {}."]],
    [["الشمس:", "نجم", "كوكب|قمر|مصباح", "الشمس {}."], ["The Sun is a:", "star", "planet|moon|lamp", "The Sun is a {}."]],
    [["نستفيد من حرارة الشمس في:", "تجفيف الملابس", "تجميد الماء|إطفاء النار|صنع الثلج", "نستفيد من حرارة الشمس في {}."], ["We use the Sun's heat to:", "dry clothes", "freeze water|put out fires|make ice", "We use the Sun's heat to {}."]],
    [["الأجهزة التي تحوّل ضوء الشمس إلى كهرباء:", "الخلايا الشمسية", "المراوح|الثلاجات|الأفران الغازية", "تحوّل {} ضوء الشمس إلى كهرباء."], ["Devices that turn sunlight into electricity:", "solar cells", "fans|fridges|gas ovens", "{} turn sunlight into electricity."]],
    [["الطاقة الشمسية طاقة:", "نظيفة لا تنفد", "ملوثة|تنفد بسرعة|خطيرة دائمًا", "الطاقة الشمسية طاقة {}."], ["Solar energy is:", "clean and never runs out", "polluting|quickly used up|always dangerous", "Solar energy is {}."]],
    [["الشمعة مصدر للضوء:", "صناعي", "طبيعي|منعكس|مثل القمر", "الشمعة مصدر للضوء {}."], ["A candle is an ____ light source:", "artificial", "natural|reflected|lunar", "A candle is an {} light source."]],
    [["البرق مصدر للضوء:", "طبيعي", "صناعي|منعكس|كهربائي منزلي", "البرق مصدر للضوء {}."], ["Lightning is a ____ light source:", "natural", "artificial|reflected|home electric", "Lightning is a {} light source."]],
    [["نرى الأشياء عندما:", "يسقط عليها الضوء ويصل إلى أعيننا", "نغلق أعيننا|يكون المكان مظلمًا تمامًا|نسمعها", "نرى الأشياء عندما {}."], ["We see objects when:", "light falls on them and reaches our eyes", "we close our eyes|it is totally dark|we hear them", "We see objects when {}."]],
    [["في الغرفة المظلمة تمامًا:", "لا نرى شيئًا", "نرى كل الألوان|نرى بوضوح|نرى ظلالًا ملونة", "في الغرفة المظلمة تمامًا {}."], ["In a totally dark room:", "we see nothing", "we see all colors|we see clearly|we see colored shadows", "In a totally dark room {}."]],
    [["العدسة المكبرة سطحها:", "محدّب (منتفخ)", "مستوٍ تمامًا|مثقوب|مربع", "سطح العدسة المكبرة {}."], ["A magnifying lens is:", "convex (curved outward)", "completely flat|full of holes|square", "A magnifying lens is {}."]],
    [["أشعة الشمس المجمّعة تكون عند النقطة:", "أشد سطوعًا وحرارة", "أبرد|أظلم|بلا ضوء", "أشعة الشمس المجمّعة تكون {}."], ["At the focus point, sunlight is:", "brighter and hotter", "colder|darker|without light", "At the focus point sunlight is {}."]],
    [["النجوم مصادر ضوء:", "طبيعية", "صناعية|منعكسة|كهربائية", "النجوم مصادر ضوء {}."], ["Stars are ____ light sources:", "natural", "artificial|reflected|electric", "Stars are {} light sources."]],
    [["نحمي أعيننا من شمس الصيف القوية بـ:", "النظارة الشمسية والقبعة", "النظر للشمس|العدسة المكبرة|المرآة", "نحمي أعيننا ب{}."], ["We protect our eyes from strong sun with:", "sunglasses and a hat", "looking at the Sun|a magnifying glass|a mirror", "We protect our eyes with {}."]]
  ], [
    [["مصدر الضوء", "شيء يُصدر الضوء بنفسه"], ["light source", "something that gives off its own light"]],
    [["الضوء المنعكس", "ضوء يرتد عن سطح مثل القمر"], ["reflected light", "light that bounces off a surface, like the Moon"]],
    [["العدسة المكبرة", "عدسة محدّبة تجمع الضوء"], ["magnifying glass", "a convex lens that focuses light"]],
    [["تجميع الضوء", "تركيز الأشعة في نقطة"], ["focusing light", "bringing rays together at one point"]],
    [["الطاقة الشمسية", "طاقة نظيفة من الشمس"], ["solar energy", "clean energy from the Sun"]]
  ]);

  // ===== 4-2 الظلال والشمس =====
  lesson(2, {
    ar: { title: "الظلال والشمس", intro: "لماذا يتغيّر طول ظلك خلال اليوم؟ ولماذا يتكوّن الظل أصلًا؟ هيا نكتشف! 🌞👤",
      sections: [{ icon: "👤", h: "كيف يتكوّن الظل؟", html: "<p>الظل منطقة مظلمة تتكوّن خلف <b>جسم معتم</b> يعترض الضوء، لأن الضوء ينتقل في خطوط مستقيمة ولا ينحني حول الجسم.</p><ul><li><b>معتم</b>: لا يمر منه الضوء (خشب، حجر) ← ظل واضح.</li><li><b>شفاف</b>: يمر منه الضوء (زجاج نظيف) ← لا ظل تقريبًا.</li><li><b>شبه شفاف</b>: يمر منه بعض الضوء (ورق زبدة) ← ظل باهت.</li></ul>" },
        { icon: "🕛", h: "الظل خلال اليوم", html: "<ul><li>الصباح: الشمس منخفضة في الشرق ← الظل <b>طويل</b> نحو الغرب.</li><li>الظهر: الشمس عالية ← الظل <b>أقصر ما يمكن</b>.</li><li>المساء: الشمس منخفضة في الغرب ← الظل طويل نحو الشرق.</li></ul><p>الظل دائمًا في <b>الجهة المعاكسة</b> لمصدر الضوء. وكلما اقترب الجسم من المصباح كبر ظله.</p>" }] },
    en: { title: "Shadows and the Sun", intro: "Why does your shadow change length during the day? And why does a shadow form at all? Let's find out! 🌞👤",
      sections: [{ icon: "👤", h: "How is a shadow made?", html: "<p>A shadow is a dark area behind an <b>opaque object</b> that blocks light, because light travels in straight lines and doesn't bend around the object.</p><ul><li><b>Opaque</b>: no light passes (wood, stone) → a clear shadow.</li><li><b>Transparent</b>: light passes (clear glass) → almost no shadow.</li><li><b>Translucent</b>: some light passes (baking paper) → a faint shadow.</li></ul>" },
        { icon: "🕛", h: "Shadows during the day", html: "<ul><li>Morning: the Sun is low in the east → a <b>long</b> shadow toward the west.</li><li>Noon: the Sun is high → the <b>shortest</b> shadow.</li><li>Evening: the Sun is low in the west → a long shadow toward the east.</li></ul><p>A shadow is always on the <b>opposite side</b> from the light source. The closer an object is to a lamp, the bigger its shadow.</p>" }] }
  }, [
    [["يتكوّن الظل عندما:", "يعترض جسم معتم الضوء", "يمر الضوء من الزجاج|ينطفئ كل ضوء|نسمع صوتًا", "يتكوّن الظل عندما {}."], ["A shadow forms when:", "an opaque object blocks light", "light passes through glass|all lights go out|we hear a sound", "A shadow forms when {}."]],
    [["الجسم الذي لا يمر منه الضوء:", "معتم", "شفاف|شبه شفاف|لامع دائمًا", "الجسم الذي لا يمر منه الضوء {}."], ["An object that lets no light through is:", "opaque", "transparent|translucent|always shiny", "An object that lets no light through is {}."]],
    [["الزجاج النظيف جسم:", "شفاف", "معتم|شبه شفاف|مظلم", "الزجاج النظيف جسم {}."], ["Clear glass is:", "transparent", "opaque|translucent|dark", "Clear glass is {}."]],
    [["ورق الزبدة جسم:", "شبه شفاف", "شفاف تمامًا|معتم تمامًا|مضيء", "ورق الزبدة جسم {}."], ["Baking paper is:", "translucent", "fully transparent|fully opaque|glowing", "Baking paper is {}."]],
    [["أوضح ظل يكوّنه جسم:", "معتم", "شفاف|شبه شفاف|زجاجي نظيف", "أوضح ظل يكوّنه جسم {}."], ["The clearest shadow is made by an object that is:", "opaque", "transparent|translucent|clear glass", "The clearest shadow is made by an {} object."]],
    [["يكون الظل أقصر ما يمكن وقت:", "الظهر", "الصباح الباكر|الغروب|الفجر", "يكون الظل أقصر وقت {}."], ["A shadow is shortest at:", "noon", "early morning|sunset|dawn", "A shadow is shortest at {}."]],
    [["يكون الظل طويلًا في:", "الصباح الباكر والمساء", "الظهر فقط|منتصف الليل|كل الأوقات بالتساوي", "يكون الظل طويلًا في {}."], ["Shadows are long in the:", "early morning and evening", "noon only|middle of the night|same all day", "Shadows are long in the {}."]],
    [["في الصباح تكون الشمس في الشرق فيتجه الظل نحو:", "الغرب", "الشرق|الشمال دائمًا|الأعلى", "في الصباح يتجه الظل نحو {}."], ["In the morning the Sun is in the east, so shadows point:", "west", "east|always north|up", "In the morning shadows point {}."]],
    [["في المساء تكون الشمس في الغرب فيتجه الظل نحو:", "الشرق", "الغرب|الجنوب دائمًا|الأسفل", "في المساء يتجه الظل نحو {}."], ["In the evening the Sun is in the west, so shadows point:", "east", "west|always south|down", "In the evening shadows point {}."]],
    [["يكون الظل دائمًا في الجهة:", "المعاكسة لمصدر الضوء", "نفس جهة مصدر الضوء|فوق الجسم|داخل الجسم", "يكون الظل دائمًا في الجهة {}."], ["A shadow is always on the side:", "opposite the light source", "same as the light source|above the object|inside the object", "A shadow is always on the side {}."]],
    [["إذا قرّبنا الجسم من المصباح فإن ظله:", "يكبر", "يصغر|يختفي|لا يتغير", "إذا قرّبنا الجسم من المصباح فإن ظله {}."], ["If we move an object closer to a lamp, its shadow:", "gets bigger", "gets smaller|disappears|stays the same", "Moving an object closer to a lamp makes its shadow {}."]],
    [["إذا أبعدنا الجسم عن المصباح فإن ظله:", "يصغر", "يكبر|يصبح ملونًا|يختفي دائمًا", "إذا أبعدنا الجسم عن المصباح فإن ظله {}."], ["If we move an object away from a lamp, its shadow:", "gets smaller", "gets bigger|becomes colored|always disappears", "Moving an object away from a lamp makes its shadow {}."]],
    [["يتغيّر طول الظل خلال اليوم بسبب:", "تغيّر موضع الشمس في السماء", "تغيّر لون الجسم|الرياح|صوت الطيور", "يتغيّر طول الظل بسبب {}."], ["Shadow length changes during the day because:", "the Sun's position in the sky changes", "the object's color changes|of the wind|of bird songs", "Shadow length changes because {}."]],
    [["الساعة الشمسية تعرّفنا الوقت باستخدام:", "الظل", "الصوت|المطر|الرياح", "تعرّفنا الساعة الشمسية الوقت باستخدام {}."], ["A sundial tells the time using a:", "shadow", "sound|rain|wind", "A sundial tells the time using a {}."]],
    [["الظل يتكوّن لأن الضوء:", "ينتقل في خطوط مستقيمة", "ينحني حول الأجسام|يتحول لصوت|يمر من كل شيء", "يتكوّن الظل لأن الضوء {}."], ["Shadows form because light:", "travels in straight lines", "bends around objects|turns into sound|passes through everything", "Shadows form because light {}."]],
    [["شكل الظل يشبه:", "شكل الجسم المعتم", "شكل المصباح|دائرة دائمًا|مربعًا دائمًا", "شكل الظل يشبه {}."], ["A shadow's shape looks like:", "the shape of the opaque object", "the lamp's shape|always a circle|always a square", "A shadow's shape looks like {}."]],
    [["لون الظل:", "داكن (مظلم)", "مثل لون الجسم|أبيض لامع|متعدد الألوان", "لون الظل {}."], ["A shadow is:", "dark", "the same color as the object|shiny white|rainbow colored", "A shadow is {}."]],
    [["الشمس تشرق من:", "الشرق", "الغرب|الشمال|الجنوب", "تشرق الشمس من {}."], ["The Sun rises in the:", "east", "west|north|south", "The Sun rises in the {}."]],
    [["الشمس تغرب في:", "الغرب", "الشرق|الشمال|الجنوب", "تغرب الشمس في {}."], ["The Sun sets in the:", "west", "east|north|south", "The Sun sets in the {}."]],
    [["في يوم غائم بلا شمس:", "لا تظهر ظلال واضحة", "تكون الظلال أوضح|تصبح الظلال ملونة|يطول الظل جدًا", "في يوم غائم {}."], ["On a cloudy day without sun:", "there are no clear shadows", "shadows are clearer|shadows are colored|shadows are very long", "On a cloudy day {}."]],
    [["مسرح خيال الظل يستخدم:", "دمى معتمة أمام مصدر ضوء", "مرايا فقط|زجاجًا شفافًا|ماء", "مسرح خيال الظل يستخدم {}."], ["Shadow puppet theater uses:", "opaque puppets in front of a light", "only mirrors|clear glass|water", "Shadow puppet theater uses {}."]],
    [["المظلة تحمينا من الشمس لأنها:", "معتمة وتصنع ظلًا", "شفافة|تصدر ضوءًا|تجمع الحرارة", "المظلة تحمينا لأنها {}."], ["An umbrella protects us from the Sun because it:", "is opaque and makes shade", "is transparent|gives off light|collects heat", "An umbrella protects us because it {}."]]
  ], [
    [["الظل", "منطقة مظلمة خلف جسم معتم"], ["shadow", "a dark area behind an opaque object"]],
    [["معتم", "لا يمر منه الضوء"], ["opaque", "lets no light through"]],
    [["شفاف", "يمر منه الضوء"], ["transparent", "lets light through"]],
    [["شبه شفاف", "يمر منه بعض الضوء"], ["translucent", "lets some light through"]],
    [["الساعة الشمسية", "أداة تعرف الوقت من الظل"], ["sundial", "a tool that tells time by a shadow"]]
  ]);
})();
