/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"m3-sci-2-1":"صفحة ٣٥","m3-sci-2-3":"صفحة ٥٤","m3-scie-2-1":"Page 35","m3-scie-2-3":"Page 54"};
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
/* m3 (prep 3) science + science_en - unit 2 (built by tools/sciasm9.ps1) */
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
  const CH = 2;
  // ===== 2-1 التيار الكهربي =====
  lesson(1, {
    ar: { title: "التيار الكهربي", intro: "التيار الكهربي سيل من الإلكترونات يسري في موصل مغلق. ⚡",
      sections: [{ icon: "⚡", h: "المفاهيم", html: "<ul><li><b>شدة التيار</b> I: كمية الشحنة المارة في مقطع موصل في الثانية: I = Q ÷ t، ووحدتها <b>الأمبير</b>، وتقاس بـ<b>الأميتر</b> الذي يوصل على التوالي.</li><li><b>فرق الجهد</b> V: الشغل المبذول لنقل وحدة الشحنات، ووحدته <b>الفولت</b>، ويقاس بـ<b>الفولتميتر</b> الذي يوصل على التوازي.</li><li>وحدة الشحنة: <b>الكولوم</b>.</li></ul>" },
        { icon: "🔌", h: "الدائرة الكهربية", html: "<p>تتكون من: مصدر (بطارية)، أسلاك، مفتاح، ومستهلك (مصباح). تسري الإلكترونات من القطب السالب إلى الموجب، والاتجاه الاصطلاحي للتيار من الموجب إلى السالب.</p>" }] },
    en: { title: "The electric current", intro: "An electric current is a flow of electrons through a closed conductor. ⚡",
      sections: [{ icon: "⚡", h: "Key ideas", html: "<ul><li><b>Current</b> I: charge passing a point per second: I = Q ÷ t, measured in <b>amperes</b> with an <b>ammeter</b> connected in series.</li><li><b>Potential difference</b> V: work done to move a unit charge, measured in <b>volts</b> with a <b>voltmeter</b> connected in parallel.</li><li>The unit of charge is the <b>coulomb</b>.</li></ul>" },
        { icon: "🔌", h: "The circuit", html: "<p>A circuit has a source (battery), wires, a switch and a load (lamp). Electrons flow from negative to positive; conventional current flows from positive to negative.</p>" }] }
  }, [
    [["التيار الكهربي سيل من:", "الإلكترونات", "البروتونات|النيوترونات|الذرات الكاملة", "التيار سيل من {}."], ["An electric current is a flow of:", "electrons", "protons|neutrons|whole atoms", "Current is a flow of {}."]],
    [["وحدة قياس شدة التيار:", "الأمبير", "الفولت|الأوم|الكولوم", "تقاس شدة التيار ب{}."], ["The unit of current:", "ampere", "volt|ohm|coulomb", "Current is measured in {}."]],
    [["الجهاز الذي يقيس شدة التيار:", "الأميتر", "الفولتميتر|الأوميتر|الترمومتر", "يقيس شدة التيار {}."], ["The device that measures current:", "ammeter", "voltmeter|ohmmeter|thermometer", "Current is measured by an {}."]],
    [["يوصل الأميتر في الدائرة على:", "التوالي", "التوازي|خارج الدائرة|الأرض", "يوصل الأميتر على {}."], ["An ammeter is connected in:", "series", "parallel|outside the circuit|to earth", "An ammeter goes in {}."]],
    [["وحدة قياس فرق الجهد:", "الفولت", "الأمبير|الأوم|الوات", "يقاس فرق الجهد ب{}."], ["The unit of potential difference:", "volt", "ampere|ohm|watt", "p.d. is measured in {}."]],
    [["الجهاز الذي يقيس فرق الجهد:", "الفولتميتر", "الأميتر|الريوستات|البوصلة", "يقيس فرق الجهد {}."], ["The device that measures potential difference:", "voltmeter", "ammeter|rheostat|compass", "p.d. is measured by a {}."]],
    [["يوصل الفولتميتر على:", "التوازي", "التوالي|خارج الدائرة|مع البطارية فقط", "يوصل الفولتميتر على {}."], ["A voltmeter is connected in:", "parallel", "series|outside the circuit|only with the battery", "A voltmeter goes in {}."]],
    [["وحدة قياس الشحنة الكهربية:", "الكولوم", "الأمبير|الفولت|الجول", "تقاس الشحنة ب{}."], ["The unit of electric charge:", "coulomb", "ampere|volt|joule", "Charge is measured in {}."]],
    [["العلاقة بين الشحنة وشدة التيار والزمن:", "I = Q ÷ t", "I = Q × t|I = t ÷ Q|I = Q + t", "العلاقة {}."], ["The relation between charge, current and time:", "I = Q ÷ t", "I = Q × t|I = t ÷ Q|I = Q + t", "The relation is {}."]],
    [["إذا مرت شحنة 20 كولوم في 4 ثوانٍ فإن شدة التيار:", "5 أمبير", "80 أمبير|24 أمبير|16 أمبير", "شدة التيار {}."], ["If 20 C passes in 4 s, the current is:", "5 A", "80 A|24 A|16 A", "The current is {}."]],
    [["إذا كانت شدة التيار 2 أمبير لمدة 10 ثوانٍ فإن الشحنة:", "20 كولوم", "5 كولوم|12 كولوم|8 كولوم", "الشحنة {}."], ["A current of 2 A for 10 s carries a charge of:", "20 C", "5 C|12 C|8 C", "The charge is {}."]],
    [["تسري الإلكترونات في الدائرة الخارجية من:", "القطب السالب إلى الموجب", "الموجب إلى السالب|المفتاح إلى المصباح فقط|لا تتحرك", "تسري الإلكترونات من {}."], ["Electrons in the external circuit flow from:", "negative to positive", "positive to negative|switch to lamp only|they don't move", "Electrons flow from {}."]],
    [["الاتجاه الاصطلاحي للتيار من:", "القطب الموجب إلى السالب", "السالب إلى الموجب|الأرض إلى السماء|المصباح إلى البطارية دائمًا", "الاتجاه الاصطلاحي من {}."], ["Conventional current flows from:", "positive to negative", "negative to positive|ground to sky|always lamp to battery", "Conventional current flows {}."]],
    [["الشغل المبذول لنقل وحدة الشحنات بين نقطتين:", "فرق الجهد", "شدة التيار|المقاومة|القدرة", "{} هو الشغل لنقل وحدة الشحنات."], ["Work done to move a unit charge between two points:", "potential difference", "current|resistance|power", "{} is work per unit charge."]],
    [["المادة التي تسمح بمرور التيار:", "موصل", "عازل|مطاط|خشب جاف", "المادة التي توصل التيار {}."], ["A material that lets current pass:", "conductor", "insulator|rubber|dry wood", "A material that carries current is a {}."]],
    [["من أمثلة المواد العازلة:", "البلاستيك", "النحاس|الألومنيوم|الحديد", "من العوازل {}."], ["An example of an insulator:", "plastic", "copper|aluminium|iron", "{} is an insulator."]],
    [["يستخدم النحاس في الأسلاك لأنه:", "جيد التوصيل للكهرباء", "عازل|ثقيل جدًا|لا يوصل", "النحاس يستخدم لأنه {}."], ["Copper is used in wires because it:", "conducts electricity well", "is an insulator|is very heavy|doesn't conduct", "Copper is used because it {}."]],
    [["لا يضيء المصباح إذا كانت الدائرة:", "مفتوحة", "مغلقة|بها بطارية جديدة|بها أسلاك نحاسية", "لا يضيء المصباح إذا كانت الدائرة {}."], ["A lamp does not light if the circuit is:", "open", "closed|fitted with a new battery|using copper wires", "The lamp won't light in an {} circuit."]],
    [["الجزء الذي يفتح الدائرة ويغلقها:", "المفتاح", "المصباح|البطارية|الأميتر", "{} يفتح الدائرة ويغلقها."], ["The part that opens and closes the circuit:", "switch", "lamp|battery|ammeter", "The {} opens and closes the circuit."]],
    [["مصدر الطاقة الكهربية في الدائرة البسيطة:", "البطارية", "المصباح|المفتاح|السلك", "مصدر الطاقة {}."], ["The energy source in a simple circuit:", "battery", "lamp|switch|wire", "The source is the {}."]],
    [["الملي أمبير يساوي:", "جزءًا من ألف من الأمبير", "ألف أمبير|مليون أمبير|عشرة أمبير", "الملي أمبير {}."], ["One milliampere equals:", "one thousandth of an ampere", "a thousand amperes|a million amperes|ten amperes", "1 mA is {}."]],
    [["البطارية تحول الطاقة:", "الكيميائية إلى كهربية", "الكهربية إلى كيميائية فقط|الضوئية إلى صوتية|الحرارية إلى حركية", "البطارية تحول الطاقة {}."], ["A battery converts:", "chemical energy into electrical energy", "only electrical into chemical|light into sound|heat into motion", "A battery converts {}."]]
  ], [
    [["شدة التيار", "الشحنة المارة في الثانية"], ["current", "charge passing per second"]],
    [["فرق الجهد", "الشغل لنقل وحدة الشحنات"], ["potential difference", "work per unit charge"]],
    [["الأميتر", "جهاز قياس شدة التيار"], ["ammeter", "a device that measures current"]],
    [["الفولتميتر", "جهاز قياس فرق الجهد"], ["voltmeter", "a device that measures p.d."]],
    [["الكولوم", "وحدة قياس الشحنة"], ["coulomb", "the unit of charge"]]
  ]);

  // ===== 2-2 المقاومة الكهربية وقانون أوم =====
  lesson(2, {
    ar: { title: "المقاومة الكهربية وقانون أوم", intro: "المقاومة هي ممانعة الموصل لمرور التيار، وقانون أوم يربط الجهد بالتيار. Ω",
      sections: [{ icon: "Ω", h: "قانون أوم", html: "<p>V = I × R، حيث R المقاومة بوحدة <b>الأوم</b>. تتوقف المقاومة على: <b>نوع المادة</b>، <b>طول السلك</b> (طردي)، <b>مساحة المقطع</b> (عكسي)، و<b>درجة الحرارة</b>.</p>" },
        { icon: "🔗", h: "توصيل المقاومات", html: "<ul><li><b>على التوالي</b>: R = R₁ + R₂ + …، وشدة التيار واحدة.</li><li><b>على التوازي</b>: 1/R = 1/R₁ + 1/R₂ + …، وفرق الجهد واحد. لمقاومتين متساويتين R = R₁ ÷ 2.</li><li><b>الريوستات</b>: مقاومة متغيرة للتحكم في شدة التيار.</li></ul>" }] },
    en: { title: "Electrical resistance and Ohm's law", intro: "Resistance is how much a conductor opposes the current; Ohm's law links voltage and current. Ω",
      sections: [{ icon: "Ω", h: "Ohm's law", html: "<p>V = I × R, where R is resistance in <b>ohms</b>. Resistance depends on <b>the material</b>, <b>length</b> (directly), <b>cross-section area</b> (inversely) and <b>temperature</b>.</p>" },
        { icon: "🔗", h: "Connecting resistors", html: "<ul><li><b>Series</b>: R = R₁ + R₂ + …; the current is the same.</li><li><b>Parallel</b>: 1/R = 1/R₁ + 1/R₂ + …; the voltage is the same. Two equal resistors: R = R₁ ÷ 2.</li><li><b>Rheostat</b>: a variable resistor that controls the current.</li></ul>" }] }
  }, [
    [["ممانعة الموصل لمرور التيار:", "المقاومة الكهربية", "شدة التيار|فرق الجهد|الشحنة", "{} ممانعة الموصل للتيار."], ["A conductor's opposition to current:", "electrical resistance", "current|potential difference|charge", "{} opposes current."]],
    [["وحدة قياس المقاومة:", "الأوم", "الأمبير|الفولت|الكولوم", "تقاس المقاومة ب{}."], ["The unit of resistance:", "ohm", "ampere|volt|coulomb", "Resistance is measured in {}."]],
    [["قانون أوم:", "V = I × R", "V = I + R|V = R ÷ I|I = V × R", "قانون أوم {}."], ["Ohm's law:", "V = I × R", "V = I + R|V = R ÷ I|I = V × R", "Ohm's law is {}."]],
    [["إذا كان I = 2 أمبير و R = 3 أوم فإن V =", "6 فولت", "1.5 فولت|5 فولت|0.6 فولت", "فرق الجهد {}."], ["If I = 2 A and R = 3 Ω, then V =", "6 V", "1.5 V|5 V|0.6 V", "V = {}."]],
    [["إذا كان V = 12 فولت و R = 4 أوم فإن I =", "3 أمبير", "48 أمبير|16 أمبير|8 أمبير", "شدة التيار {}."], ["If V = 12 V and R = 4 Ω, then I =", "3 A", "48 A|16 A|8 A", "I = {}."]],
    [["إذا كان V = 10 فولت و I = 2 أمبير فإن R =", "5 أوم", "20 أوم|12 أوم|8 أوم", "المقاومة {}."], ["If V = 10 V and I = 2 A, then R =", "5 Ω", "20 Ω|12 Ω|8 Ω", "R = {}."]],
    [["تزداد مقاومة السلك بزيادة:", "طوله", "مساحة مقطعه|سمكه|عدد البطاريات", "تزداد المقاومة بزيادة {}."], ["A wire's resistance increases as its:", "length increases", "cross-section increases|thickness increases|battery count rises", "Resistance rises as {}."]],
    [["تقل مقاومة السلك بزيادة:", "مساحة مقطعه", "طوله|درجة حرارته عادة|نوع العازل", "تقل المقاومة بزيادة {}."], ["A wire's resistance decreases as its:", "cross-section area increases", "length increases|temperature rises usually|insulation changes", "Resistance falls as {}."]],
    [["المقاومة الكلية لمقاومتين 3 و 5 أوم على التوالي:", "8 أوم", "15 أوم|2 أوم|1.875 أوم", "المقاومة الكلية {}."], ["Total resistance of 3 Ω and 5 Ω in series:", "8 Ω", "15 Ω|2 Ω|1.875 Ω", "The total is {}."]],
    [["المقاومة الكلية لمقاومتين 6 و 6 أوم على التوازي:", "3 أوم", "12 أوم|36 أوم|6 أوم", "المقاومة الكلية {}."], ["Total resistance of 6 Ω and 6 Ω in parallel:", "3 Ω", "12 Ω|36 Ω|6 Ω", "The total is {}."]],
    [["في التوصيل على التوالي تكون ثابتة:", "شدة التيار", "فرق الجهد على كل مقاومة|المقاومة الكلية تقل|عدد المسارات", "في التوالي {} ثابتة."], ["In a series circuit the same value is:", "the current", "the voltage across each resistor|a smaller total resistance|the number of paths", "In series {} is the same."]],
    [["في التوصيل على التوازي يكون ثابتًا:", "فرق الجهد", "شدة التيار في كل فرع|المقاومة الكلية تزيد|طول الأسلاك", "في التوازي {} ثابت."], ["In a parallel circuit the same value is:", "the voltage", "the current in each branch|a bigger total resistance|wire length", "In parallel {} is the same."]],
    [["المقاومة الكلية على التوازي تكون:", "أصغر من أصغر مقاومة", "أكبر من أكبر مقاومة|مجموع المقاومات|صفرًا دائمًا", "المقاومة على التوازي {}."], ["Total resistance in parallel is:", "smaller than the smallest resistor", "bigger than the biggest|the sum|always zero", "Parallel resistance is {}."]],
    [["توصل الأجهزة في المنازل على:", "التوازي", "التوالي|عشوائيًا|بدون أسلاك", "توصل الأجهزة المنزلية على {}."], ["Home appliances are connected in:", "parallel", "series|randomly|without wires", "Home appliances are in {}."]],
    [["توصل الأجهزة المنزلية على التوازي حتى:", "يعمل كل جهاز مستقلًا بنفس الجهد", "تتوقف كلها معًا|يقل الجهد|يزيد التيار في جهاز واحد فقط", "التوازي حتى {}."], ["Home appliances are in parallel so that:", "each works independently at the same voltage", "they all stop together|the voltage drops|only one gets more current", "Parallel lets {}."]],
    [["المقاومة المتغيرة التي تتحكم في شدة التيار:", "الريوستات", "الأميتر|الفولتميتر|المصهر", "{} يتحكم في شدة التيار."], ["A variable resistor that controls current:", "rheostat", "ammeter|voltmeter|fuse", "A {} controls current."]],
    [["من استخدامات الريوستات:", "التحكم في شدة إضاءة المصباح", "قياس الجهد|تخزين الشحنة|توليد الكهرباء", "من استخدامات الريوستات {}."], ["A use of a rheostat:", "controlling a lamp's brightness", "measuring voltage|storing charge|generating electricity", "A rheostat is used for {}."]],
    [["العلاقة بين V و I عند ثبوت R:", "طردية", "عكسية|لا علاقة|تربيعية", "العلاقة بين V و I {}."], ["The relationship between V and I at constant R is:", "direct (proportional)", "inverse|none|square", "V and I are {}."]],
    [["عند زيادة المقاومة مع ثبوت الجهد فإن شدة التيار:", "تقل", "تزيد|لا تتغير|تنعدم دائمًا", "عند زيادة R فإن I {}."], ["If resistance increases at constant voltage, the current:", "decreases", "increases|stays the same|always becomes zero", "With more R, I {}."]],
    [["تختلف مقاومة سلكين متساويين في الطول والسمك بسبب:", "نوع المادة", "اللون|الوزن فقط|شكل البطارية", "تختلف المقاومة بسبب {}."], ["Two wires of equal length and thickness differ in resistance because of:", "the material", "colour|weight only|battery shape", "They differ because of {}."]],
    [["مقاومة المعادن تزداد عادة بارتفاع:", "درجة الحرارة", "الضغط الجوي فقط|الرطوبة|الضوء", "تزداد مقاومة المعادن بارتفاع {}."], ["The resistance of metals usually rises with:", "temperature", "only air pressure|humidity|light", "Metal resistance rises with {}."]],
    [["ثلاث مقاومات 2 و 3 و 5 أوم على التوالي مع بطارية 20 فولت. شدة التيار:", "2 أمبير", "10 أمبير|4 أمبير|200 أمبير", "شدة التيار {}."], ["Resistors of 2, 3 and 5 Ω in series with a 20 V battery. The current is:", "2 A", "10 A|4 A|200 A", "The current is {}."]]
  ], [
    [["المقاومة الكهربية", "ممانعة الموصل لمرور التيار"], ["resistance", "a conductor's opposition to current"]],
    [["قانون أوم", "V = I × R"], ["Ohm's law", "V = I × R"]],
    [["التوصيل على التوالي", "المقاومات في مسار واحد"], ["series connection", "resistors in one path"]],
    [["التوصيل على التوازي", "المقاومات في مسارات متعددة"], ["parallel connection", "resistors in several branches"]],
    [["الريوستات", "مقاومة متغيرة"], ["rheostat", "a variable resistor"]]
  ]);

  // ===== 2-3 القوى الكهربية والمغناطيسية =====
  lesson(3, {
    ar: { title: "القوى الكهربية والمغناطيسية", intro: "التيار الكهربي يولد مجالًا مغناطيسيًا، والمغناطيس المتحرك يولد تيارًا! 🧲⚡",
      sections: [{ icon: "🧲", h: "الأثر المغناطيسي للتيار", html: "<ul><li>اكتشف <b>أورستد</b> أن مرور التيار في سلك يحرف إبرة البوصلة، أي يولد مجالًا مغناطيسيًا.</li><li><b>المغناطيس الكهربي</b>: ملف حول قلب من الحديد المطاوع يمر به تيار، وتزداد قوته بزيادة شدة التيار وعدد اللفات.</li><li>من استخداماته: الأوناش لرفع الخردة، الجرس الكهربي، السماعات.</li></ul>" },
        { icon: "⚙️", h: "المحرك والمولد", html: "<p><b>المحرك الكهربي</b> يحول الطاقة الكهربية إلى حركية. <b>المولد الكهربي</b> يحول الطاقة الحركية إلى كهربية بتحريك ملف داخل مجال مغناطيسي (الحث الكهرومغناطيسي) وقد اكتشفه <b>فاراداي</b>.</p>" }] },
    en: { title: "Electric and magnetic forces", intro: "An electric current makes a magnetic field, and a moving magnet makes a current! 🧲⚡",
      sections: [{ icon: "🧲", h: "Magnetic effect of current", html: "<ul><li><b>Oersted</b> found that a current in a wire deflects a compass needle, so it makes a magnetic field.</li><li><b>Electromagnet</b>: a coil around a soft-iron core carrying a current; it gets stronger with more current and more turns.</li><li>Uses: cranes lifting scrap metal, electric bells, loudspeakers.</li></ul>" },
        { icon: "⚙️", h: "Motor and generator", html: "<p>An <b>electric motor</b> changes electrical energy into kinetic energy. A <b>generator</b> changes kinetic energy into electrical energy by moving a coil in a magnetic field (electromagnetic induction), discovered by <b>Faraday</b>.</p>" }] }
  }, [
    [["العالم الذي اكتشف أن التيار يحرف إبرة البوصلة:", "أورستد", "نيوتن|أوم|داروين", "اكتشف {} الأثر المغناطيسي للتيار."], ["The scientist who found a current deflects a compass:", "Oersted", "Newton|Ohm|Darwin", "{} discovered it."]],
    [["مرور تيار في سلك يولد حوله:", "مجالًا مغناطيسيًا", "ضوءًا فقط|صوتًا|ماء", "التيار يولد {}."], ["A current in a wire produces around it:", "a magnetic field", "only light|sound|water", "Current produces {}."]],
    [["ملف حول قلب حديد يمر به تيار:", "المغناطيس الكهربي", "المغناطيس الدائم|البطارية|المصباح", "{} ملف حول قلب حديد."], ["A coil around an iron core carrying current:", "an electromagnet", "a permanent magnet|a battery|a lamp", "It is {}."]],
    [["القلب المستخدم في المغناطيس الكهربي من:", "الحديد المطاوع", "النحاس|الخشب|البلاستيك", "القلب من {}."], ["The core of an electromagnet is made of:", "soft iron", "copper|wood|plastic", "The core is {}."]],
    [["تزداد قوة المغناطيس الكهربي بزيادة:", "شدة التيار وعدد اللفات", "طول الأسلاك الخارجية فقط|لون السلك|درجة الحرارة فقط", "تزداد القوة بزيادة {}."], ["An electromagnet gets stronger with more:", "current and turns", "outside wire only|wire colour|only temperature", "It gets stronger with more {}."]],
    [["يفقد المغناطيس الكهربي مغناطيسيته عند:", "قطع التيار", "زيادة التيار|زيادة اللفات|تبريده", "يفقد مغناطيسيته عند {}."], ["An electromagnet loses its magnetism when:", "the current is switched off", "current increases|turns increase|it is cooled", "It loses magnetism when {}."]],
    [["تستخدم الأوناش الكهرومغناطيسية في:", "رفع الخردة الحديدية", "رفع الخشب|حمل الزجاج|نقل الماء", "تستخدم الأوناش في {}."], ["Electromagnetic cranes are used for:", "lifting scrap iron", "lifting wood|carrying glass|moving water", "They are used for {}."]],
    [["الونش الكهرومغناطيسي يترك الخردة عند:", "فصل التيار", "زيادة التيار|تشغيل المحرك|إضافة لفات", "يترك الخردة عند {}."], ["A magnetic crane drops the scrap when:", "the current is cut", "current increases|the motor starts|turns are added", "It drops scrap when {}."]],
    [["المحرك الكهربي يحول الطاقة:", "الكهربية إلى حركية", "الحركية إلى كهربية|الضوئية إلى كهربية|الكيميائية إلى صوتية", "المحرك يحول {}."], ["An electric motor converts:", "electrical energy into kinetic energy", "kinetic into electrical|light into electrical|chemical into sound", "A motor converts {}."]],
    [["المولد الكهربي يحول الطاقة:", "الحركية إلى كهربية", "الكهربية إلى حركية|الكهربية إلى ضوئية|الحرارية إلى كيميائية", "المولد يحول {}."], ["A generator converts:", "kinetic energy into electrical energy", "electrical into kinetic|electrical into light|heat into chemical", "A generator converts {}."]],
    [["توليد تيار بتحريك ملف في مجال مغناطيسي:", "الحث الكهرومغناطيسي", "التعادل|الاحتراق|التحلل", "{} توليد تيار بالحركة."], ["Making a current by moving a coil in a magnetic field:", "electromagnetic induction", "neutralisation|combustion|decomposition", "{} makes current by motion."]],
    [["العالم الذي اكتشف الحث الكهرومغناطيسي:", "فاراداي", "أورستد|نيوتن|باستير", "اكتشف {} الحث."], ["The scientist who discovered induction:", "Faraday", "Oersted|Newton|Pasteur", "{} discovered induction."]],
    [["من الأجهزة التي تعتمد على المغناطيس الكهربي:", "الجرس الكهربي", "المصباح العادي|الكتاب|الكرسي", "يعتمد {} على المغناطيس الكهربي."], ["A device that uses an electromagnet:", "an electric bell", "an ordinary lamp|a book|a chair", "{} uses an electromagnet."]],
    [["الأقطاب المتشابهة:", "تتنافر", "تتجاذب|لا تتأثر|تلتصق دائمًا", "الأقطاب المتشابهة {}."], ["Like poles:", "repel", "attract|don't interact|always stick", "Like poles {}."]],
    [["الأقطاب المختلفة:", "تتجاذب", "تتنافر|لا تتأثر|تختفي", "الأقطاب المختلفة {}."], ["Unlike poles:", "attract", "repel|don't interact|disappear", "Unlike poles {}."]],
    [["الشحنات الكهربية المتشابهة:", "تتنافر", "تتجاذب|تتعادل دائمًا|تختفي", "الشحنات المتشابهة {}."], ["Like electric charges:", "repel", "attract|always cancel|vanish", "Like charges {}."]],
    [["المنطقة المحيطة بالمغناطيس التي تظهر فيها آثاره:", "المجال المغناطيسي", "المجال الكهربي فقط|الفراغ|الظل", "{} حول المغناطيس."], ["The region around a magnet where its effect is felt:", "magnetic field", "only electric field|vacuum|shadow", "The {} surrounds a magnet."]],
    [["تزداد كمية التيار المتولد في المولد بزيادة:", "سرعة دوران الملف", "لون الملف|وزن المولد فقط|عدد البطاريات", "يزداد التيار المتولد بزيادة {}."], ["A generator produces more current with greater:", "coil rotation speed", "coil colour|generator weight|battery count", "More current comes with greater {}."]],
    [["البوصلة تشير إلى:", "الشمال الجغرافي تقريبًا", "الشرق دائمًا|الأرض|القمر", "البوصلة تشير إلى {}."], ["A compass points roughly to:", "geographic north", "always east|the ground|the Moon", "A compass points to {}."]],
    [["السماعة تحول الطاقة:", "الكهربية إلى صوتية", "الصوتية إلى كهربية|الضوئية إلى حرارية|الحركية إلى كيميائية", "السماعة تحول {}."], ["A loudspeaker converts:", "electrical energy into sound", "sound into electrical|light into heat|motion into chemical", "A loudspeaker converts {}."]],
    [["محطات الكهرباء تستخدم:", "المولدات", "المحركات فقط|البطاريات الصغيرة|المصابيح", "محطات الكهرباء تستخدم {}."], ["Power stations use:", "generators", "only motors|small batteries|lamps", "Power stations use {}."]],
    [["المروحة الكهربية تحتوي على:", "محرك كهربي", "مولد فقط|بطارية شمسية دائمًا|مغناطيس بلا تيار", "المروحة تحتوي على {}."], ["An electric fan contains:", "an electric motor", "only a generator|always a solar battery|a magnet with no current", "A fan contains {}."]]
  ], [
    [["المغناطيس الكهربي", "ملف حول قلب حديد يمر به تيار"], ["electromagnet", "a current-carrying coil around an iron core"]],
    [["المجال المغناطيسي", "المنطقة التي تظهر فيها آثار المغناطيس"], ["magnetic field", "the region where a magnet acts"]],
    [["المحرك الكهربي", "يحول الطاقة الكهربية إلى حركية"], ["electric motor", "turns electrical energy into motion"]],
    [["المولد الكهربي", "يحول الطاقة الحركية إلى كهربية"], ["generator", "turns motion into electrical energy"]],
    [["الحث الكهرومغناطيسي", "توليد تيار بحركة ملف في مجال مغناطيسي"], ["electromagnetic induction", "making current by moving a coil in a field"]]
  ]);
})();
