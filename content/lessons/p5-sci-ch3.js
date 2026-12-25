/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-3-1":"صفحة ٢٩","p5-scie-3-1":"Page 29"};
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
/* p5 science + science_en - chapter 3 (built by tools/sciasm5.ps1) */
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
  const CH = 3;
  // ===== 3-1 شروط إنبات البذور =====
  lesson(1, {
    ar: { title: "شروط إنبات البذور", intro: "البذرة الصغيرة تخبئ بداخلها نباتًا كاملًا! متى يخرج؟ عندما تتوفر له شروط الإنبات. 🌱",
      sections: [{ icon: "🫘", h: "أجزاء البذرة", html: "<ul><li><b>القصرة</b>: غلاف خارجي يحمي البذرة.</li><li><b>الجنين</b>: النبات الصغير، وفيه <b>الجذير</b> (يكوّن الجذر) و<b>الريشة</b> (تكوّن الساق والأوراق).</li><li><b>الفلقتان</b>: تخزنان الغذاء للجنين، مثل بذرة الفول.</li></ul>" },
        { icon: "💧", h: "شروط الإنبات", html: "<p>تحتاج البذرة لكي تنبت إلى: <b>الماء</b> و<b>الهواء (الأكسجين)</b> و<b>درجة حرارة مناسبة</b>. أما <b>الضوء والتربة</b> فلا تحتاجهما البذرة للإنبات، لكن النبات يحتاجهما بعد ذلك لينمو.</p><p>تجربة: بذور فول على قطن مبلل تنبت، وعلى قطن جاف لا تنبت، وفي الثلاجة لا تنبت.</p>" }] },
    en: { title: "What seeds need to germinate", intro: "A tiny seed hides a whole plant inside! When does it come out? When the conditions for germination are right. 🌱",
      sections: [{ icon: "🫘", h: "Parts of a seed", html: "<ul><li><b>Seed coat</b>: an outer cover that protects the seed.</li><li><b>Embryo</b>: the baby plant, with the <b>radicle</b> (becomes the root) and the <b>plumule</b> (becomes the stem and leaves).</li><li><b>Cotyledons</b>: store food for the embryo, as in a bean seed.</li></ul>" },
        { icon: "💧", h: "Conditions for germination", html: "<p>To germinate a seed needs <b>water</b>, <b>air (oxygen)</b> and a <b>suitable temperature</b>. A seed does <b>not</b> need <b>light or soil</b> to germinate, though the plant needs them later to grow.</p><p>Experiment: beans on wet cotton sprout; on dry cotton they don't; in the fridge they don't.</p>" }] }
  }, [
    [["خروج النبات الصغير من البذرة يسمى:", "الإنبات", "التلقيح|الإزهار|التبخر", "خروج النبات من البذرة يسمى {}."], ["When a baby plant starts to grow from a seed it is:", "germination", "pollination|flowering|evaporation", "When a plant starts to grow from a seed it is {}."]],
    [["الغلاف الخارجي الذي يحمي البذرة:", "القصرة", "الجنين|الفلقة|الجذير", "يحمي البذرة غلاف يسمى {}."], ["The outer cover that protects a seed:", "the seed coat", "the embryo|the cotyledon|the radicle", "A seed is protected by {}."]],
    [["النبات الصغير داخل البذرة:", "الجنين", "القصرة|التربة|الثمرة", "النبات الصغير داخل البذرة يسمى {}."], ["The baby plant inside a seed:", "the embryo", "the seed coat|the soil|the fruit", "The baby plant inside a seed is {}."]],
    [["الجزء الذي يكوّن الجذر:", "الجذير", "الريشة|القصرة|الفلقة", "يكوّن {} الجذر."], ["The part that becomes the root:", "the radicle", "the plumule|the seed coat|the cotyledon", "{} becomes the root."]],
    [["الجزء الذي يكوّن الساق والأوراق:", "الريشة", "الجذير|القصرة|الفلقة", "تكوّن {} الساق والأوراق."], ["The part that becomes the stem and leaves:", "the plumule", "the radicle|the seed coat|the cotyledon", "{} becomes the stem and leaves."]],
    [["تخزن الغذاء للجنين في بذرة الفول:", "الفلقتان", "الجذير|القصرة|الريشة", "يخزَّن غذاء الجنين في {}."], ["In a bean seed, food for the embryo is stored in:", "the cotyledons", "the radicle|the seed coat|the plumule", "Food for the embryo is stored in {}."]],
    [["من شروط الإنبات:", "الماء", "الضوء|التربة|السماد", "من شروط الإنبات {}."], ["Seeds need this to germinate:", "water", "light|soil|fertilizer", "Seeds need {} to germinate."]],
    [["تحتاج البذرة للإنبات إلى غاز:", "الأكسجين", "ثاني أكسيد الكربون فقط|الهيليوم|النيتروجين فقط", "تحتاج البذرة للإنبات إلى {}."], ["To germinate, a seed needs the gas:", "oxygen", "only carbon dioxide|helium|only nitrogen", "A seed needs {} to germinate."]],
    [["تحتاج البذرة للإنبات إلى درجة حرارة:", "مناسبة", "شديدة البرودة|شديدة الحرارة|تحت الصفر", "تحتاج البذرة إلى درجة حرارة {}."], ["To germinate, a seed needs a temperature that is:", "suitable", "freezing|boiling|below zero", "A seed needs a {} temperature."]],
    [["البذرة لا تحتاج للإنبات إلى:", "الضوء", "الماء|الهواء|الحرارة المناسبة", "لا تحتاج البذرة للإنبات إلى {}."], ["A seed does NOT need this to germinate:", "light", "water|air|warmth", "A seed does not need {} to germinate."]],
    [["بذور فول على قطن جاف:", "لا تنبت", "تنبت بسرعة|تتحول لثمار|تزهر", "بذور الفول على قطن جاف {}."], ["Bean seeds on dry cotton:", "do not sprout", "sprout fast|turn into fruit|flower", "Bean seeds on dry cotton {}."]],
    [["بذور فول على قطن مبلل في مكان دافئ:", "تنبت", "لا تنبت أبدًا|تتعفن فورًا|تذوب", "بذور الفول على قطن مبلل {}."], ["Bean seeds on wet cotton in a warm place:", "sprout", "never sprout|rot at once|melt", "Bean seeds on wet cotton {}."]],
    [["بذور مبللة داخل الثلاجة:", "لا تنبت لأن الحرارة منخفضة", "تنبت أسرع|تصبح أشجارًا|تنمو لها أزهار", "البذور داخل الثلاجة {}."], ["Wet seeds inside a fridge:", "do not sprout because it is too cold", "sprout faster|become trees|grow flowers", "Seeds in a fridge {}."]],
    [["بذور مغمورة تمامًا في الماء المغلي ثم المبرد:", "لا تنبت لعدم وجود هواء", "تنبت جيدًا|تطير|تتحول إلى ملح", "البذور المغمورة في الماء المغلي {}."], ["Seeds under boiled, cooled water:", "do not sprout because there is no air", "sprout well|fly|turn into salt", "Seeds under boiled water {}."]],
    [["أول ما يخرج من البذرة عند الإنبات:", "الجذير", "الريشة|الثمرة|الزهرة", "أول ما يخرج من البذرة هو {}."], ["The first part to come out of a germinating seed:", "the radicle", "the plumule|the fruit|the flower", "The first part to come out is {}."]],
    [["يتجه الجذير دائمًا نحو:", "الأسفل (التربة)", "الأعلى|اليمين|الشمس", "يتجه الجذير نحو {}."], ["The radicle always grows:", "downward into the soil", "upward|to the right|toward the Sun", "The radicle grows {}."]],
    [["تتجه الريشة نحو:", "الأعلى (الضوء)", "الأسفل|داخل البذرة|الماء", "تتجه الريشة نحو {}."], ["The plumule grows:", "upward toward light", "downward|into the seed|into the water", "The plumule grows {}."]],
    [["تنتفخ البذرة قبل الإنبات لأنها:", "تمتص الماء", "تأكل التربة|تتنفس الضوء|تجف", "تنتفخ البذرة لأنها {}."], ["A seed swells before sprouting because it:", "soaks up water", "eats soil|breathes light|dries out", "A seed swells because it {}."]],
    [["بذرة الفول بها:", "فلقتان", "فلقة واحدة|ثلاث فلقات|لا فلقات", "بذرة الفول بها {}."], ["A bean seed has:", "two cotyledons", "one cotyledon|three cotyledons|no cotyledons", "A bean seed has {}."]],
    [["حبة القمح والذرة بها:", "فلقة واحدة", "فلقتان|أربع فلقات|لا شيء", "حبة القمح بها {}."], ["A wheat or corn grain has:", "one cotyledon", "two cotyledons|four cotyledons|nothing", "A wheat grain has {}."]],
    [["بعد أن تخرج الأوراق الخضراء يحتاج النبات إلى:", "الضوء ليصنع غذاءه", "الظلام الدائم|الثلج|الملح", "بعد ظهور الأوراق يحتاج النبات إلى {}."], ["After green leaves appear the plant needs:", "light to make its food", "constant darkness|ice|salt", "After leaves appear the plant needs {}."]],
    [["في تجربة شروط الإنبات نغيّر عاملًا واحدًا فقط لكي:", "نعرف أثره بدقة", "تفشل التجربة|ننتهي بسرعة|نحصل على ثمار", "نغيّر عاملًا واحدًا لكي {}."], ["In a fair test we change only one thing so we can:", "see its effect clearly", "make it fail|finish quickly|get fruit", "We change one thing so we can {}."]]
  ], [
    [["الإنبات", "بداية نمو الجنين وخروجه من البذرة"], ["germination", "when the embryo starts to grow out of the seed"]],
    [["القصرة", "الغلاف الخارجي للبذرة"], ["seed coat", "the outer cover of a seed"]],
    [["الجذير", "جزء من الجنين يكوّن الجذر"], ["radicle", "the part of the embryo that becomes the root"]],
    [["الريشة", "جزء من الجنين يكوّن الساق والأوراق"], ["plumule", "the part that becomes the stem and leaves"]],
    [["الفلقة", "جزء يخزّن الغذاء للجنين"], ["cotyledon", "a part that stores food for the embryo"]]
  ]);
})();
