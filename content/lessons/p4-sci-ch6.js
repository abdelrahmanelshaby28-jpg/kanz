/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-6-1":"صفحة ٧٨","p4-sci-6-2":"صفحة ٨٠"};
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
/* p4 science + science_en - chapter 6 (built by tools/sciasm.ps1) */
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
  const CH = 6;
  // ===== 6-1 الرياح والأشرعة =====
  lesson(1, {
    ar: { title: "الرياح والأشرعة", intro: "الرياح هواء متحرك يحمل طاقة تستطيع أن تدفع المراكب الشراعية وتدير طواحين الهواء! 🌬️⛵",
      sections: [{ icon: "🌬️", h: "طاقة الرياح", html: "<p>الرياح هواء متحرك، وللهواء المتحرك <b>طاقة</b> تدفع الأشياء. استخدم المصريون القدماء الأشرعة لتسيير مراكبهم في النيل.</p>" },
        { icon: "⛵", h: "حجم الشراع", html: "<p>في تجربة السيارة الشراعية: كلما <b>كبر الشراع</b> استقبل رياحًا أكثر فتحركت السيارة <b>مسافة أطول</b>. وكلما زادت سرعة الرياح زادت المسافة.</p>" },
        { icon: "⚡", h: "توربينات الرياح", html: "<p>توربينات (مراوح) الرياح تحوّل طاقة الرياح إلى كهرباء، مثل مزرعة رياح الزعفرانة بمصر. طاقة الرياح نظيفة ومتجددة.</p>" }] },
    en: { title: "Wind and sails", intro: "Wind is moving air that carries energy. It can push sailboats and turn windmills! 🌬️⛵",
      sections: [{ icon: "🌬️", h: "Wind energy", html: "<p>Wind is moving air, and moving air has <b>energy</b> that can push things. Ancient Egyptians used sails to move their boats on the Nile.</p>" },
        { icon: "⛵", h: "Sail size", html: "<p>In the sail-car experiment: the <b>bigger the sail</b>, the more wind it catches, so the car moves a <b>longer distance</b>. Stronger wind also moves it farther.</p>" },
        { icon: "⚡", h: "Wind turbines", html: "<p>Wind turbines turn wind energy into electricity, like the Zafarana wind farm in Egypt. Wind energy is clean and renewable.</p>" }] }
  }, [
    [["الرياح هي:", "هواء متحرك", "ماء متجمد|ضوء|تربة", "الرياح {}."], ["Wind is:", "moving air", "frozen water|light|soil", "Wind is {}."]],
    [["للرياح طاقة تستطيع:", "دفع الأشياء وتحريكها", "تجميد الماء|إضاءة الغرفة|إنبات البذور فقط", "للرياح طاقة تستطيع {}."], ["Wind has energy that can:", "push and move things", "freeze water|light a room|only grow seeds", "Wind has energy that can {}."]],
    [["المركب الشراعي يتحرك بقوة:", "الرياح", "البنزين|الكهرباء|المغناطيس", "يتحرك المركب الشراعي بقوة {}."], ["A sailboat moves by the force of the:", "wind", "petrol|electricity|magnet", "A sailboat moves by the force of the {}."]],
    [["كلما كبر حجم الشراع فإن السيارة الشراعية:", "تقطع مسافة أطول", "تقف|تتحرك للخلف|تقطع مسافة أقصر", "كلما كبر الشراع {}."], ["The bigger the sail, the sail car:", "travels farther", "stops|moves backward|travels less", "With a bigger sail the car {}."]],
    [["الشراع الكبير:", "يستقبل رياحًا أكثر", "يستقبل رياحًا أقل|يمنع الرياح|يصنع الرياح", "الشراع الكبير {}."], ["A big sail:", "catches more wind", "catches less wind|blocks wind|makes wind", "A big sail {}."]],
    [["كلما زادت سرعة الرياح فإن المسافة التي يقطعها المركب:", "تزيد", "تقل|تصبح صفرًا|لا تتغير", "كلما زادت سرعة الرياح فإن المسافة {}."], ["The stronger the wind, the distance a boat travels:", "increases", "decreases|becomes zero|stays the same", "With stronger wind the distance {}."]],
    [["استخدم المصريون القدماء الأشرعة في:", "تسيير المراكب في النيل", "بناء الأهرامات فقط|الزراعة|صنع الخبز", "استخدم القدماء الأشرعة في {}."], ["Ancient Egyptians used sails to:", "move boats on the Nile", "only build pyramids|farm|bake bread", "Ancient Egyptians used sails to {}."]],
    [["توربينات الرياح تحوّل طاقة الرياح إلى:", "كهرباء", "ماء|طعام|تربة", "تحوّل التوربينات طاقة الرياح إلى {}."], ["Wind turbines turn wind energy into:", "electricity", "water|food|soil", "Wind turbines turn wind energy into {}."]],
    [["من مزارع الرياح في مصر:", "الزعفرانة", "الأقصر|الفيوم|طنطا", "من مزارع الرياح في مصر {}."], ["A wind farm in Egypt is at:", "Zafarana", "Luxor|Fayoum|Tanta", "A wind farm in Egypt is at {}."]],
    [["طاقة الرياح طاقة:", "نظيفة ومتجددة", "ملوثة|تنفد بسرعة|تسبب الدخان", "طاقة الرياح طاقة {}."], ["Wind energy is:", "clean and renewable", "polluting|quickly used up|smoky", "Wind energy is {}."]],
    [["الطاحونة الهوائية كانت تستخدم قديمًا في:", "طحن الحبوب", "صنع الثلج|الطهي|الإضاءة", "استخدمت الطاحونة الهوائية في {}."], ["Old windmills were used to:", "grind grain", "make ice|cook|give light", "Old windmills were used to {}."]],
    [["نعرف اتجاه الرياح باستخدام:", "دوّارة الرياح", "الميزان|المسطرة|العدسة", "نعرف اتجاه الرياح باستخدام {}."], ["We find wind direction using a:", "wind vane", "balance|ruler|lens", "We find wind direction using a {}."]],
    [["الطائرة الورقية تطير بفضل:", "الرياح", "الماء|الظل|المغناطيس", "تطير الطائرة الورقية بفضل {}."], ["A kite flies thanks to the:", "wind", "water|shadow|magnet", "A kite flies thanks to the {}."]],
    [["لكي تكون التجربة عادلة عند مقارنة الأشرعة نغيّر:", "حجم الشراع فقط", "كل شيء معًا|نوع السيارة وسرعة الرياح|لا شيء", "في التجربة العادلة نغيّر {}."], ["For a fair test comparing sails, we change:", "only the sail size", "everything at once|the car and the wind|nothing", "In a fair test we change {}."]],
    [["نقيس المسافة التي تقطعها السيارة الشراعية بـ:", "شريط القياس (المتر)", "الترمومتر|الميزان|الساعة فقط", "نقيس المسافة ب{}."], ["We measure the distance a sail car travels with a:", "tape measure", "thermometer|balance|clock only", "We measure the distance with a {}."]],
    [["الشراع يُصنع من مادة:", "خفيفة تستقبل الهواء مثل القماش", "ثقيلة مثل الحجر|مثقوبة كثيرًا|سائلة", "يُصنع الشراع من مادة {}."], ["A sail is made of a material that is:", "light and catches air, like cloth", "heavy like stone|full of holes|liquid", "A sail is made of a material that is {}."]],
    [["المروحة الكهربائية:", "تصنع تيار هواء", "تصنع ماء|تجمد الهواء|توقف الهواء", "المروحة الكهربائية {}."], ["An electric fan:", "makes a stream of air", "makes water|freezes air|stops air", "An electric fan {}."]],
    [["الرياح الشديدة جدًا قد:", "تقتلع الأشجار", "تجعل الأشجار تنمو|تطفئ الشمس|تصنع المطر الملون", "الرياح الشديدة قد {}."], ["Very strong winds can:", "pull up trees", "make trees grow|turn off the Sun|make colored rain", "Very strong winds can {}."]],
    [["الهواء:", "يشغل حيزًا وله وزن", "لا شيء|سائل|صلب", "الهواء {}."], ["Air:", "takes up space and has weight", "is nothing|is a liquid|is a solid", "Air {}."]],
    [["الطاقة المتجددة هي طاقة:", "لا تنفد", "تنفد بسرعة|من الفحم فقط|ملوثة", "الطاقة المتجددة طاقة {}."], ["Renewable energy is energy that:", "does not run out", "runs out fast|comes only from coal|pollutes", "Renewable energy is energy that {}."]],
    [["القارب الشراعي بلا رياح:", "لا يتحرك بالشراع", "يطير|يغرق دائمًا|يتحرك أسرع", "القارب الشراعي بلا رياح {}."], ["A sailboat with no wind:", "can't move by its sail", "flies|always sinks|goes faster", "A sailboat with no wind {}."]],
    [["المراكب الشراعية في النيل تسمى:", "الفلوكة", "الغواصة|الطائرة|القطار", "المراكب الشراعية في النيل تسمى {}."], ["Small sailboats on the Nile are called:", "feluccas", "submarines|planes|trains", "Small Nile sailboats are called {}."]]
  ], [
    [["الرياح", "هواء متحرك"], ["wind", "moving air"]],
    [["الشراع", "قماش يستقبل الرياح ليدفع المركب"], ["sail", "cloth that catches wind to push a boat"]],
    [["توربين الرياح", "مروحة تحوّل الرياح إلى كهرباء"], ["wind turbine", "a machine that turns wind into electricity"]],
    [["دوّارة الرياح", "أداة تبيّن اتجاه الرياح"], ["wind vane", "a tool showing wind direction"]],
    [["طاقة متجددة", "طاقة لا تنفد"], ["renewable energy", "energy that does not run out"]]
  ]);

  // ===== 6-2 القوى المتزنة وغير المتزنة =====
  lesson(2, {
    ar: { title: "القوى المتزنة وغير المتزنة", intro: "القوة دفع أو سحب. عندما تتساوى قوتان متعاكستان يبقى الجسم ساكنًا، وعندما تختلفان يتحرك! 🪢",
      sections: [{ icon: "🪢", h: "القوة", html: "<p>القوة <b>دفع</b> أو <b>سحب</b>، تستطيع أن تحرّك الجسم أو توقفه أو تغيّر اتجاهه أو شكله.</p>" },
        { icon: "⚖️", h: "متزنة أم غير متزنة؟", html: "<ul><li><b>قوى متزنة</b>: قوتان متساويتان في اتجاهين متعاكسين ← لا تتغير حركة الجسم (يبقى ساكنًا). مثل شد الحبل بين فريقين متساويين.</li><li><b>قوى غير متزنة</b>: قوة أكبر من الأخرى ← يتحرك الجسم في اتجاه القوة الأكبر.</li></ul>" }] },
    en: { title: "Balanced and unbalanced forces", intro: "A force is a push or a pull. When two opposite forces are equal, an object stays still; when they differ, it moves! 🪢",
      sections: [{ icon: "🪢", h: "Force", html: "<p>A force is a <b>push</b> or a <b>pull</b>. It can start, stop or change the direction or shape of an object.</p>" },
        { icon: "⚖️", h: "Balanced or unbalanced?", html: "<ul><li><b>Balanced forces</b>: two equal forces in opposite directions → the motion doesn't change (it stays still). Like a tug of war between equal teams.</li><li><b>Unbalanced forces</b>: one force is bigger → the object moves in the direction of the bigger force.</li></ul>" }] }
  }, [
    [["القوة هي:", "دفع أو سحب", "لون أو شكل|صوت فقط|ضوء فقط", "القوة {}."], ["A force is a:", "push or a pull", "color or shape|only a sound|only light", "A force is a {}."]],
    [["فتح الباب بجذبه نحوك قوة:", "سحب", "دفع|ضوء|صوت", "جذب الباب نحوك قوة {}."], ["Pulling a door toward you is a:", "pull", "push|light|sound", "Pulling a door toward you is a {}."]],
    [["ركل الكرة قوة:", "دفع", "سحب|ضوء|حرارة", "ركل الكرة قوة {}."], ["Kicking a ball is a:", "push", "pull|light|heat", "Kicking a ball is a {}."]],
    [["القوتان المتساويتان في اتجاهين متعاكسين:", "قوى متزنة", "قوى غير متزنة|قوة واحدة|لا قوى", "القوتان المتساويتان المتعاكستان {}."], ["Two equal forces in opposite directions are:", "balanced forces", "unbalanced forces|one force|no forces", "Two equal opposite forces are {}."]],
    [["عندما تكون القوى متزنة فإن الجسم الساكن:", "يبقى ساكنًا", "يتحرك بسرعة|يطير|ينكسر دائمًا", "عندما تكون القوى متزنة فإن الجسم الساكن {}."], ["With balanced forces, a still object:", "stays still", "moves fast|flies|always breaks", "With balanced forces a still object {}."]],
    [["عندما تكون القوى غير متزنة فإن الجسم:", "يتحرك في اتجاه القوة الأكبر", "يبقى ساكنًا دائمًا|يتحرك نحو القوة الأصغر|يختفي", "مع القوى غير المتزنة يتحرك الجسم {}."], ["With unbalanced forces, the object:", "moves toward the bigger force", "always stays still|moves toward the smaller force|disappears", "With unbalanced forces the object {}."]],
    [["في لعبة شد الحبل يفوز الفريق:", "الذي يشد بقوة أكبر", "الأقل قوة|الذي يترك الحبل|الأبطأ", "في شد الحبل يفوز الفريق {}."], ["In tug of war, the winner is the team that:", "pulls with a bigger force", "is weaker|lets go of the rope|is slowest", "In tug of war the winner is the team that {}."]],
    [["إذا شد فريقان الحبل بقوتين متساويتين فإن الحبل:", "لا يتحرك", "يتحرك لليمين|يتحرك لليسار|يطير", "إذا تساوت القوتان فإن الحبل {}."], ["If two teams pull a rope with equal force, the rope:", "doesn't move", "moves right|moves left|flies", "With equal pulls the rope {}."]],
    [["الكتاب الموضوع على الطاولة ساكن لأن القوى عليه:", "متزنة", "غير متزنة|غير موجودة|كبيرة جدًا", "الكتاب ساكن لأن القوى عليه {}."], ["A book resting on a table stays still because the forces on it are:", "balanced", "unbalanced|missing|very big", "The book stays still because the forces are {}."]],
    [["القوة تستطيع أن:", "تغيّر اتجاه الجسم أو شكله", "تغيّر لونه فقط|تجعله غير موجود|تصنع ضوءًا فقط", "القوة تستطيع أن {}."], ["A force can:", "change an object's direction or shape", "only change its color|make it vanish|only make light", "A force can {}."]],
    [["الضغط على صلصال يغيّر:", "شكله", "لونه|وزنه|نوعه", "الضغط على الصلصال يغيّر {}."], ["Squeezing clay changes its:", "shape", "color|weight|type", "Squeezing clay changes its {}."]],
    [["القوة التي تجذب الأشياء نحو الأرض:", "الجاذبية", "الرياح|المطاط|الصوت", "القوة التي تجذب الأشياء للأرض {}."], ["The force that pulls things toward Earth:", "gravity", "wind|rubber|sound", "The force that pulls things toward Earth is {}."]],
    [["القوة التي تبطئ الكرة المتدحرجة على الأرض:", "الاحتكاك", "الرياح الدافعة|الضوء|المغناطيس", "تبطئ الكرة المتدحرجة قوة {}."], ["The force that slows a rolling ball on the ground:", "friction", "pushing wind|light|magnetism", "A rolling ball is slowed by {}."]],
    [["رياح تدفع مركبًا للأمام أقوى من الماء الذي يعيقه، فالقوى:", "غير متزنة ويتحرك المركب", "متزنة ويقف المركب|غير موجودة|متساوية", "القوى {}."], ["Wind pushes a boat harder than the water holds it back, so the forces are:", "unbalanced and the boat moves", "balanced and it stops|missing|equal", "The forces are {}."]],
    [["لتحريك صندوق ثقيل نحتاج إلى قوة:", "أكبر", "أصغر|تساوي صفرًا|ضوئية", "لتحريك صندوق ثقيل نحتاج قوة {}."], ["To move a heavy box we need a:", "bigger force", "smaller force|zero force|light force", "To move a heavy box we need a {}."]],
    [["نقيس القوة بوحدة:", "النيوتن", "المتر|اللتر|الجرام", "نقيس القوة بوحدة {}."], ["Force is measured in:", "newtons", "meters|liters|grams", "Force is measured in {}."]],
    [["الأداة التي تقيس القوة:", "الميزان الزنبركي", "الترمومتر|المسطرة|الساعة", "{} يقيس القوة."], ["The tool that measures force:", "a spring scale", "a thermometer|a ruler|a clock", "{} measures force."]],
    [["إذا دفع طفلان صندوقًا من جهتين متعاكستين بالقوة نفسها:", "لا يتحرك الصندوق", "يطير الصندوق|يتحرك بسرعة|ينقسم", "إذا تساوت القوتان المتعاكستان {}."], ["Two children push a box from opposite sides with the same force:", "the box doesn't move", "the box flies|it moves fast|it splits", "With equal opposite pushes {}."]],
    [["الكرة المقذوفة لأعلى تعود للأرض بسبب:", "الجاذبية", "الرياح فقط|الضوء|الصوت", "تعود الكرة للأرض بسبب {}."], ["A ball thrown up comes back down because of:", "gravity", "only wind|light|sound", "A ball comes back down because of {}."]],
    [["الأرض الخشنة تجعل الاحتكاك:", "أكبر", "أصغر|صفرًا|مثل الضوء", "الأرض الخشنة تجعل الاحتكاك {}."], ["A rough floor makes friction:", "bigger", "smaller|zero|like light", "A rough floor makes friction {}."]],
    [["الأرض الملساء (مثل الجليد) تجعل الاحتكاك:", "أصغر", "أكبر|لا يتغير|صوتًا", "الأرض الملساء تجعل الاحتكاك {}."], ["A smooth floor like ice makes friction:", "smaller", "bigger|unchanged|a sound", "A smooth floor makes friction {}."]],
    [["الجسم المتحرك يتوقف عندما تؤثر عليه:", "قوة في عكس اتجاه حركته", "قوة في نفس اتجاهه فقط|لا قوى|ضوء", "يتوقف الجسم المتحرك عندما تؤثر عليه {}."], ["A moving object stops when there is a:", "force opposite to its motion", "force only in its direction|no force|light", "A moving object stops when there is a {}."]]
  ], [
    [["القوة", "دفع أو سحب"], ["force", "a push or a pull"]],
    [["قوى متزنة", "قوتان متساويتان متعاكستان"], ["balanced forces", "equal forces in opposite directions"]],
    [["قوى غير متزنة", "قوة أكبر من الأخرى فيتحرك الجسم"], ["unbalanced forces", "one force is bigger, so the object moves"]],
    [["الجاذبية", "قوة تجذب الأشياء نحو الأرض"], ["gravity", "a force pulling things toward Earth"]],
    [["الاحتكاك", "قوة تبطئ الأجسام المتحركة"], ["friction", "a force that slows moving things"]]
  ]);
})();
