/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"m3-sci-2-4":"صفحة ٤٦","m3-scie-2-4":"Page 46"};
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
/* m3 (prep 3) science + science_en - unit 2 addition: electric circuits */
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
  // ===== 2-2 الدوائر الكهربية =====
  lesson(4, {
    ar: { title: "الدوائر الكهربية", intro: "الدائرة الكهربية مسار مغلق للتيار، وتوصيل مكوناتها على التوالي أو على التوازي يغيّر النتيجة كلها. 🔌💡",
      sections: [{ icon: "🔌", h: "مكونات الدائرة", html: "<ul><li><b>مصدر</b> للطاقة (بطارية أو عمود).</li><li><b>أسلاك</b> موصلة.</li><li><b>مفتاح</b> يتحكم في مرور التيار.</li><li><b>مستهلك</b> (مصباح أو مقاومة).</li></ul><p>الدائرة <b>المغلقة</b> يمر فيها التيار، و<b>المفتوحة</b> لا يمر فيها تيار.</p>" },
        { icon: "➖", h: "التوصيل على التوالي", html: "<ul><li>المكونات في <b>مسار واحد</b>.</li><li>شدة التيار <b>واحدة</b> في جميع الأجزاء.</li><li>فرق الجهد الكلي = <b>مجموع</b> فروق الجهد.</li><li>المقاومة المكافئة = <b>مجموع</b> المقاومات: م = م١ + م٢ + …</li><li>إذا انقطع أحد المصابيح <b>انطفأ الجميع</b>.</li></ul>" },
        { icon: "🔀", h: "التوصيل على التوازي", html: "<ul><li>المكونات في <b>أكثر من مسار</b>.</li><li>فرق الجهد <b>واحد</b> على كل مسار.</li><li>شدة التيار الكلي = <b>مجموع</b> شدات التيار في المسارات.</li><li>المقاومة المكافئة <b>أقل من أصغر مقاومة</b>، ولمقاومتين: م = (م١ × م٢) ÷ (م١ + م٢).</li><li>إذا انقطع أحد المصابيح <b>يعمل الباقي</b>.</li></ul>" },
        { icon: "🏠", h: "تطبيقات وأجهزة القياس", html: "<p>تُوصل <b>مصابيح المنازل على التوازي</b> حتى يعمل كل مصباح وحده. ويوصل <b>الأميتر على التوالي</b> لقياس شدة التيار، و<b>الفولتميتر على التوازي</b> لقياس فرق الجهد.</p>" }] },
    en: { title: "Electric circuits", intro: "A circuit is a closed path for current. Connecting its parts in series or in parallel changes everything. 🔌💡",
      sections: [{ icon: "🔌", h: "Parts of a circuit", html: "<ul><li>A <b>source</b> of energy (a battery or cell).</li><li>Connecting <b>wires</b>.</li><li>A <b>switch</b> that controls the current.</li><li>A <b>load</b> (a lamp or a resistor).</li></ul><p>A <b>closed</b> circuit carries current; an <b>open</b> circuit does not.</p>" },
        { icon: "➖", h: "Series connection", html: "<ul><li>The parts are in <b>one path</b>.</li><li>The current is <b>the same</b> everywhere.</li><li>The total p.d. is the <b>sum</b> of the p.d.s.</li><li>Total resistance is the <b>sum</b>: R = R₁ + R₂ + …</li><li>If one lamp breaks, <b>all go out</b>.</li></ul>" },
        { icon: "🔀", h: "Parallel connection", html: "<ul><li>The parts are in <b>more than one branch</b>.</li><li>The p.d. is <b>the same</b> across each branch.</li><li>The total current is the <b>sum</b> of the branch currents.</li><li>Total resistance is <b>less than the smallest resistor</b>; for two: R = (R₁ × R₂) ÷ (R₁ + R₂).</li><li>If one lamp breaks, <b>the others keep working</b>.</li></ul>" },
        { icon: "🏠", h: "Uses and meters", html: "<p><b>House lamps are connected in parallel</b> so each works on its own. The <b>ammeter</b> is connected in <b>series</b> to measure current, and the <b>voltmeter</b> in <b>parallel</b> to measure p.d.</p>" }] }
  }, [
    [["الدائرة الكهربية هي:", "مسار مغلق يمر فيه التيار", "مسار مفتوح|سلك منفصل|بطارية فقط", "الدائرة {}."], ["An electric circuit is:", "a closed path for current", "an open path|a single wire|only a battery", "A circuit is {}."]],
    [["من مكونات الدائرة الكهربية:", "المصدر والأسلاك والمفتاح والمستهلك", "الماء والهواء|العدسة والمرآة|المغناطيس فقط", "من مكوناتها {}."], ["The parts of a circuit include:", "a source, wires, a switch and a load", "water and air|a lens and a mirror|only a magnet", "They include {}."]],
    [["الدائرة المفتوحة:", "لا يمر فيها تيار", "يمر فيها تيار|تعمل دائمًا|لا تحتاج مصدرًا", "الدائرة المفتوحة {}."], ["An open circuit:", "carries no current", "carries current|always works|needs no source", "An open circuit {}."]],
    [["وظيفة المفتاح في الدائرة:", "التحكم في مرور التيار", "زيادة الجهد|قياس التيار|تبريد الأسلاك", "وظيفة المفتاح {}."], ["The job of a switch:", "to control the current", "to raise the voltage|to measure current|to cool the wires", "A switch is used {}."]],
    [["في التوصيل على التوالي تكون المكونات في:", "مسار واحد", "مسارين|عدة مسارات|دائرة مفتوحة", "في التوالي {}."], ["In a series connection the parts are in:", "one path", "two paths|several branches|an open circuit", "In series there is {}."]],
    [["في التوصيل على التوازي تكون المكونات في:", "أكثر من مسار", "مسار واحد|مسار مغلق واحد|خط مستقيم", "في التوازي {}."], ["In a parallel connection the parts are in:", "more than one branch", "one path|one closed path|a straight line", "In parallel there is/are {}."]],
    [["المقاومة المكافئة في التوالي تساوي:", "مجموع المقاومات", "حاصل ضربها|أصغر مقاومة|متوسطها", "المكافئة في التوالي {}."], ["The total resistance in series equals:", "the sum of the resistances", "their product|the smallest resistance|their average", "In series the total is {}."]],
    [["المقاومة المكافئة في التوازي تكون:", "أقل من أصغر مقاومة", "أكبر من أكبر مقاومة|مجموع المقاومات|مساوية لأكبر مقاومة", "المكافئة في التوازي {}."], ["The total resistance in parallel is:", "less than the smallest resistance", "greater than the largest|the sum of them|equal to the largest", "In parallel the total is {}."]],
    [["شدة التيار في التوالي:", "واحدة في جميع الأجزاء", "تتوزع على المسارات|تقل بعد كل مقاومة|تزيد بعد كل مقاومة", "التيار في التوالي {}."], ["The current in a series circuit is:", "the same in all parts", "shared between branches|smaller after each resistor|larger after each resistor", "In series the current is {}."]],
    [["فرق الجهد الكلي في التوالي يساوي:", "مجموع فروق الجهد", "فرق الجهد الأصغر|فرق جهد واحد|حاصل ضربها", "الجهد الكلي في التوالي {}."], ["The total p.d. in series equals:", "the sum of the p.d.s", "the smallest p.d.|one single p.d.|their product", "In series the total p.d. is {}."]],
    [["فرق الجهد في التوازي على المسارات:", "واحد متساوٍ", "مختلف دائمًا|مجموع الفروق|صفر", "الجهد في التوازي {}."], ["The p.d. across parallel branches is:", "the same", "always different|the sum of them|zero", "In parallel the p.d. is {}."]],
    [["شدة التيار الكلي في التوازي تساوي:", "مجموع شدات التيار في المسارات", "تيار مسار واحد|الفرق بينها|حاصل ضربها", "التيار الكلي في التوازي {}."], ["The total current in parallel equals:", "the sum of the branch currents", "one branch current|the difference between them|their product", "In parallel the total current is {}."]],
    [["إذا انقطع أحد المصابيح في التوالي:", "انطفأ جميع المصابيح", "عمل الباقي|زاد ضوء الباقي|لا يتأثر شيء", "إذا انقطع في التوالي {}."], ["If one lamp breaks in a series circuit:", "all the lamps go out", "the rest keep working|the rest shine brighter|nothing changes", "In series, if one breaks {}."]],
    [["إذا انقطع أحد المصابيح في التوازي:", "يعمل الباقي", "تنطفئ كلها|تحترق البطارية|تزيد المقاومة الكلية", "إذا انقطع في التوازي {}."], ["If one lamp breaks in a parallel circuit:", "the others keep working", "all go out|the battery burns|the total resistance rises", "In parallel, if one breaks {}."]],
    [["مصابيح المنازل توصل على:", "التوازي", "التوالي|مسار واحد|دائرة مفتوحة", "مصابيح المنازل {}."], ["House lamps are connected in:", "parallel", "series|one path|an open circuit", "House lamps are connected in {}."]],
    [["يوصل الأميتر في الدائرة على:", "التوالي", "التوازي|مع المصباح فقط|خارج الدائرة", "الأميتر على {}."], ["An ammeter is connected in:", "series", "parallel|with the lamp only|outside the circuit", "An ammeter goes in {}."]],
    [["يوصل الفولتميتر في الدائرة على:", "التوازي", "التوالي|مسار المفتاح فقط|الأرض", "الفولتميتر على {}."], ["A voltmeter is connected in:", "parallel", "series|only in the switch branch|to earth", "A voltmeter goes in {}."]],
    [["مقاومتان 2 أوم و3 أوم على التوالي. المقاومة المكافئة:", "5 أوم", "1.2 أوم|6 أوم|2.5 أوم", "المكافئة {}."], ["Resistors of 2 Ω and 3 Ω in series. Total resistance:", "5 Ω", "1.2 Ω|6 Ω|2.5 Ω", "The total is {}."]],
    [["مقاومتان 6 أوم و3 أوم على التوازي. المقاومة المكافئة:", "2 أوم", "9 أوم|4.5 أوم|18 أوم", "المكافئة {}."], ["Resistors of 6 Ω and 3 Ω in parallel. Total resistance:", "2 Ω", "9 Ω|4.5 Ω|18 Ω", "The total is {}."]],
    [["مقاومتان 4 أوم و4 أوم على التوازي. المقاومة المكافئة:", "2 أوم", "8 أوم|4 أوم|16 أوم", "المكافئة {}."], ["Two 4 Ω resistors in parallel. Total resistance:", "2 Ω", "8 Ω|4 Ω|16 Ω", "The total is {}."]],
    [["ثلاث مقاومات 1 و2 و3 أوم على التوالي. المقاومة المكافئة:", "6 أوم", "1.6 أوم|3 أوم|12 أوم", "المكافئة {}."], ["Resistors of 1, 2 and 3 Ω in series. Total resistance:", "6 Ω", "1.6 Ω|3 Ω|12 Ω", "The total is {}."]],
    [["مقاومتان متساويتان كل منهما 10 أوم على التوازي. المقاومة المكافئة:", "5 أوم", "20 أوم|10 أوم|100 أوم", "المكافئة {}."], ["Two equal 10 Ω resistors in parallel. Total resistance:", "5 Ω", "20 Ω|10 Ω|100 Ω", "The total is {}."]],
    [["بطارية 12 فولت ومقاومتان 2 و4 أوم على التوالي. شدة التيار:", "2 أمبير", "6 أمبير|4 أمبير|12 أمبير", "شدة التيار {}."], ["A 12 V battery with 2 Ω and 4 Ω in series. The current is:", "2 A", "6 A|4 A|12 A", "The current is {}."]],
    [["في المثال السابق (12 فولت، 2 و4 أوم تواليًا) فرق الجهد على المقاومة 4 أوم:", "8 فولت", "4 فولت|12 فولت|2 فولت", "فرق الجهد {}."], ["In the same circuit (12 V, 2 Ω and 4 Ω in series) the p.d. across the 4 Ω resistor is:", "8 V", "4 V|12 V|2 V", "The p.d. is {}."]],
    [["بطارية 6 فولت ومقاومتان 3 و6 أوم على التوازي. شدة التيار الكلي:", "3 أمبير", "2 أمبير|9 أمبير|0.5 أمبير", "التيار الكلي {}."], ["A 6 V battery with 3 Ω and 6 Ω in parallel. The total current is:", "3 A", "2 A|9 A|0.5 A", "The total current is {}."]],
    [["العلاقة بين فرق الجهد والتيار والمقاومة:", "ج = ت × م", "ت = ج × م|م = ت ÷ ج|ج = ت ÷ م", "القانون {}."], ["The relation between p.d., current and resistance:", "V = I × R", "I = V × R|R = I ÷ V|V = I ÷ R", "The relation is {}."]],
    [["زيادة عدد المقاومات على التوالي يؤدي إلى:", "زيادة المقاومة الكلية ونقص التيار", "نقص المقاومة وزيادة التيار|لا تغيير|انقطاع التيار دائمًا", "زيادة المقاومات تواليًا {}."], ["Adding more resistors in series makes:", "the total resistance rise and the current fall", "the resistance fall and the current rise|no change|the current always stop", "More resistors in series {}."]],
    [["إضافة مسار آخر على التوازي يؤدي إلى:", "نقص المقاومة الكلية وزيادة التيار الكلي", "زيادة المقاومة|توقف التيار|نقص التيار الكلي", "إضافة مسار توازي {}."], ["Adding another parallel branch makes:", "the total resistance fall and the total current rise", "the resistance rise|the current stop|the total current fall", "Another parallel branch {}."]],
    [["رمز المقاومة في الرسم الكهربي:", "مستطيل", "دائرة بها صليب|خط منقّط|مثلث", "المقاومة تُرسم {}."], ["The symbol of a resistor is:", "a rectangle", "a circle with a cross|a dotted line|a triangle", "A resistor is drawn as {}."]],
    [["رمز المصباح في الرسم الكهربي:", "دائرة بها صليب", "مستطيل|مثلث|مربع", "المصباح يُرسم {}."], ["The symbol of a lamp is:", "a circle with a cross", "a rectangle|a triangle|a square", "A lamp is drawn as {}."]]
  ], [
    [["الدائرة الكهربية", "مسار مغلق يمر فيه التيار الكهربي"], ["electric circuit", "a closed path through which current flows"]],
    [["التوصيل على التوالي", "توصيل المكونات في مسار واحد"], ["series connection", "connecting the parts in one path"]],
    [["التوصيل على التوازي", "توصيل المكونات في أكثر من مسار"], ["parallel connection", "connecting the parts in more than one branch"]],
    [["المقاومة المكافئة", "مقاومة واحدة تقوم مقام مجموعة مقاومات"], ["equivalent resistance", "a single resistance that replaces a group of resistors"]],
    [["المفتاح", "أداة تتحكم في فتح الدائرة وغلقها"], ["switch", "a device that opens or closes a circuit"]]
  ]);
})();
