/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"m3-sci-4-1":"صفحة ٨٥","m3-sci-4-2":"صفحة ٩٥","m3-scie-4-1":"Page 85","m3-scie-4-2":"Page 95"};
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
/* m3 (prep 3) science + science_en - unit 4 (built by tools/sciasm9.ps1) */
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
      tr.push(T(`${t}: ${d}`, true, `${t}: ${d}`));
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
  const CH = 4;
  // ===== 4-1 السجل الحفري (ص 85-94) =====
  lesson(1, {
    ar: { title: "السجل الحفري", intro: "الحفريات رسائل من الماضي تحكي لنا تاريخ الحياة على الأرض. 🦴🐚",
      sections: [
        { icon: "🦴", h: "ما هي الحفرية؟", html: "<ul><li><b>الحفرية</b>: بقايا أو آثار كائن حي قديم محفوظة في الصخور، وأكثرها في <b>الصخور الرسوبية</b>.</li><li>الصخور الرسوبية تتكون من طبقات متراكمة فوق بعضها، وكل طبقة أحدث من التي تحتها.</li><li>الصخور النارية (البركانية) لا تحتوي حفريات عادة لأنها تتكون من صهر شديد الحرارة.</li><li>الحفريات التي تحفظ بقايا الجسم نفسه تسمى <b>حفريات حقيقية</b>.</li></ul>" },
        { icon: "🔍", h: "أنواع الحفريات", html: "<ul><li><b>التحجر</b>: استبدال المادة العضوية بمعادن مثل السيليكا وكربونات الكالسيوم، كالأخشاب المتحجرة.</li><li><b>القالب</b>: الفراغ الذي يتركه الكائن بعد تحلله في الصخر، و<b>الطابع</b>: امتلاء هذا الفراغ بالرواسب.</li><li><b>حفرية الأثر</b>: تسجل نشاط الكائن لا جسمه، مثل آثار الأقدام.</li><li><b>الكائن الكامل</b>: يُحفظ في وسط يمنع التحلل، كالجليد والكهرمان (صمغ أشجار متحجر)، وغالبًا تكون حشرات صغيرة.</li></ul>" },
        { icon: "📋", h: "شروط التحفر", html: "<p>لكي تتكون حفرية يجب أن يُدفن الكائن <b>سريعًا بعد موته</b> قبل أن تفتك به البكتيريا والفطريات، وأن تكون له <b>أجزاء صلبة</b> كالعظام والأصداف والأسنان. لذلك الأجزاء الرخوة تتحلل أولًا، والحفريات نادرة نسبيًا.</p>" },
        { icon: "🌍", h: "أهمية الحفريات", html: "<ul><li>معرفة <b>البيئات القديمة</b> وتاريخ الحياة وتطورها وانقراضاتها.</li><li>الحفريات البحرية في صحراء مصر تدل على أن المنطقة كانت مغطاة بالبحر قديمًا.</li><li><b>النيموليت</b> في أحجار الأهرام حفريات كائنات بحرية دقيقة تدل على بيئة بحرية دافئة قديمة.</li><li>يدرسها <b>عالم الحفريات</b>، وعلم دراسة الحفريات يسمى <b>علم الحفريات</b>.</li></ul>" }
      ] },
    en: { title: "The fossil record", intro: "Fossils are messages from the past that tell us the history of life on Earth. 🦴🐚",
      sections: [
        { icon: "🦴", h: "What is a fossil?", html: "<ul><li>A <b>fossil</b>: the remains or traces of an ancient organism preserved in rock, mostly in <b>sedimentary rock</b>.</li><li>Sedimentary rock forms in layers stacked on each other, and each layer is newer than the one below it.</li><li>Igneous (volcanic) rock usually holds no fossils because it forms from very hot melt.</li><li>Fossils that keep the body itself are called <b>body fossils</b>.</li></ul>" },
        { icon: "🔍", h: "Types of fossils", html: "<ul><li><b>Petrification</b>: organic matter replaced by minerals such as silica and calcium carbonate, like petrified wood.</li><li>A <b>mould</b> is the hollow an organism leaves in rock after it decays; a <b>cast</b> forms when that hollow fills with sediment.</li><li>A <b>trace fossil</b> records what the organism did, not its body, such as footprints.</li><li><b>Whole organisms</b> are kept where decay is blocked, such as ice and amber (fossilised tree resin), usually small insects.</li></ul>" },
        { icon: "📋", h: "Conditions for fossilisation", html: "<p>To become a fossil an organism must be <b>buried quickly after death</b> before bacteria and fungi break it down, and it needs <b>hard parts</b> such as bones, shells and teeth. Soft parts decay first, so fossils are fairly rare.</p>" },
        { icon: "🌍", h: "Why fossils matter", html: "<ul><li>They tell us about <b>ancient environments</b> and the history and evolution of life, including extinctions.</li><li>Sea fossils in Egypt's desert show the area was once covered by sea.</li><li><b>Nummulites</b> in the stones of the pyramids are fossils of tiny sea organisms, showing an ancient warm sea.</li><li>They are studied by a <b>palaeontologist</b>, and the science itself is <b>palaeontology</b>.</li></ul>" }
      ] }
  }, [
    [["بقايا أو آثار كائن قديم محفوظة في الصخور:", "الحفرية", "المعدن|البلورة|الرمل", "{} بقايا كائن قديم."], ["The remains or traces of an ancient organism in rock:", "a fossil", "a mineral|a crystal|sand", "{} is preserved in rock."]],
    [["توجد الحفريات غالبًا في الصخور:", "الرسوبية", "النارية|البركانية فقط|الجرانيتية", "توجد الحفريات في الصخور {}."], ["Fossils are usually found in:", "sedimentary rocks", "igneous rocks|only volcanic rocks|granite", "Fossils are found in {}."]],
    [["الصخور التي لا تحتوي حفريات عادة:", "النارية", "الرسوبية|الطينية|الجيرية", "لا تحتوي الحفريات صخور {} عادة."], ["Rock that usually holds no fossils:", "igneous rock", "sedimentary rock|clay rock|limestone", "{} usually holds no fossils."]],
    [["الصخور الرسوبية تتكون على هيئة:", "طبقات متراكمة", "بلورات كبيرة|صهارة سائلة|كتلة واحدة", "تتكون الرسوبية في {}."], ["Sedimentary rock forms in:", "stacked layers", "large crystals|molten melt|one single mass", "Sedimentary rock forms {}."]],
    [["استبدال المادة العضوية بمعادن يسمى:", "التحجر", "التبخر|الذوبان|الانصهار", "{} استبدال المادة العضوية بمعادن."], ["Replacing organic matter with minerals is:", "petrification", "evaporation|dissolving|melting", "{} replaces organic matter with minerals."]],
    [["من المعادن التي تحل محل المادة العضوية في التحجر:", "السيليكا وكربونات الكالسيوم", "الذهب والفضة|الملح والسكر|الحديد النقي فقط", "تحل محلها {}."], ["Minerals that replace organic matter in petrification:", "silica and calcium carbonate", "gold and silver|salt and sugar|only pure iron", "They are replaced by {}."]],
    [["الأخشاب المتحجرة مثال على:", "التحجر", "الأثر|القالب فقط|الحفظ في الجليد", "الأخشاب المتحجرة مثال على {}."], ["Petrified wood is an example of:", "petrification", "a trace fossil|only a mould|preservation in ice", "Petrified wood shows {}."]],
    [["آثار أقدام الديناصورات في الصخور تعد:", "حفرية أثر", "حفرية متحجرة كاملة|قالبًا داخليًا|بلورة", "آثار الأقدام {}."], ["Dinosaur footprints in rock are:", "trace fossils", "whole petrified fossils|internal moulds|crystals", "Footprints are {}."]],
    [["الفراغ الذي يتركه الكائن بعد تحلله في الصخر:", "القالب", "الطابع|الأثر|الكهرمان", "الفراغ يسمى {}."], ["The hollow left in rock after an organism decays:", "a mould", "a cast|a trace|amber", "The hollow is {}."]],
    [["امتلاء القالب بالرواسب يكون:", "الطابع", "الأثر|التحجر الكامل|الجليد", "امتلاء القالب يكون {}."], ["When a mould fills with sediment it forms a:", "cast", "trace|whole fossil|ice", "A filled mould forms a {}."]],
    [["من أوساط حفظ الكائن كاملًا:", "الجليد والكهرمان", "الماء الساخن|الهواء الطلق|الرمل المتحرك", "يحفظ الكائن كاملًا في {}."], ["Media that preserve whole organisms:", "ice and amber", "hot water|open air|shifting sand", "Whole organisms are kept in {}."]],
    [["الكهرمان هو:", "صمغ أشجار متحجر", "صخر بركاني|ملح بحري|جليد قديم", "الكهرمان {}."], ["Amber is:", "fossilised tree resin", "volcanic rock|sea salt|old ice", "Amber is {}."]],
    [["بقايا الجسم نفسه تسمى:", "حفرية حقيقية", "حفرية أثر|قالبًا|طابعًا", "بقايا الجسم نفسه {}."], ["Remains of the body itself are called:", "a body fossil", "a trace fossil|a mould|a cast", "The body itself is {}."]],
    [["الأجزاء الرخوة تتحلل أولًا بفعل:", "البكتيريا والفطريات", "المعادن الثقيلة|الأملاح فقط|السيليكا", "تتحلل الأجزاء الرخوة بفعل {}."], ["Soft parts decay first because of:", "bacteria and fungi", "heavy metals|salts alone|silica", "Soft parts are broken down by {}."]],
    [["تكون الحشرات الصغيرة محفوظة غالبًا في:", "الكهرمان", "الجرانيت|الملح الصخري|الرخام", "تحفظ الحشرات الصغيرة في {}."], ["Small insects are often preserved in:", "amber", "granite|rock salt|marble", "Small insects are kept in {}."]],
    [["من شروط تكون الحفرية:", "الدفن السريع بعد الموت", "التعرض للهواء طويلًا|التحلل الكامل|التعرض للشمس", "من شروط التحفر {}."], ["A condition for fossil formation:", "quick burial after death", "long exposure to air|complete decay|exposure to sun", "Fossils need {}."]],
    [["الكائنات ذات الأجزاء الصلبة:", "أكثر قابلية للتحفر", "لا تتحفر أبدًا|تتحلل أسرع|لا تترك أثرًا", "الأجزاء الصلبة {}."], ["Organisms with hard parts are:", "more likely to fossilise", "never fossilised|faster to decay|traceless", "Hard parts are {}."]],
    [["الكائن المحفوظ في الجليد يكون عادة:", "كاملًا بأنسجته اللينة", "عظامًا فقط|قالبًا فارغًا|بلورة", "يحفظ الجليد الكائن {}."], ["An organism kept in ice is usually:", "whole, with soft tissue", "only bones|an empty mould|a crystal", "Ice keeps the organism {}."]],
    [["تفيد الحفريات في:", "معرفة البيئات القديمة وتاريخ الحياة", "توليد الكهرباء|صناعة البلاستيك|قياس الحرارة", "تفيد الحفريات في {}."], ["Fossils help us:", "learn about ancient environments and life's history", "generate electricity|make plastic|measure temperature", "Fossils help us {}."]],
    [["وجود حفريات بحرية في الصحراء يدل على أن المنطقة:", "كانت مغطاة بالبحر قديمًا", "كانت غابة دائمًا|كانت جليدًا|لم تتغير أبدًا", "يدل ذلك على أن المنطقة {}."], ["Sea fossils in a desert show the area:", "was once covered by sea", "was always a forest|was ice|never changed", "It shows the area {}."]],
    [["حفريات النيموليت الموجودة في أحجار الأهرام تدل على بيئة:", "بحرية دافئة قديمة", "جليدية|صحراوية حارة|نهرية باردة", "النيموليت تدل على بيئة {}."], ["Nummulite fossils in pyramid stones indicate an ancient:", "warm sea", "icy region|hot desert|cold river", "Nummulites indicate a {}."]],
    [["العالم الذي يدرس الحفريات:", "عالم الحفريات", "عالم الفلك|عالم الكيمياء فقط|عالم الأرصاد", "يدرس الحفريات {}."], ["A scientist who studies fossils:", "a palaeontologist", "an astronomer|only a chemist|a meteorologist", "Fossils are studied by {}."]],
    [["العلم الذي يدرس الحفريات وتاريخ الحياة يسمى:", "علم الحفريات", "علم الفلك|علم الأرصاد|علم النبات", "يسمى {}."], ["The science that studies fossils and the history of life:", "palaeontology", "astronomy|meteorology|botany", "It is called {}."]],
    [["من أسباب ندرة الحفريات:", "تحلل الكائن قبل أن يُدفن", "كثرة العظام|صلابة الصخور|برودة الجو", "من أسباب الندرة {}."], ["One reason fossils are rare:", "the organism decays before burial", "too many bones|hard rocks|cold weather", "Fossils are rare because {}."]]
  ], [
    [["الحفرية", "بقايا أو آثار كائن قديم في الصخر"], ["fossil", "remains or traces of an ancient organism in rock"]],
    [["التحجر", "استبدال المادة العضوية بمعادن"], ["petrification", "replacing organic matter with minerals"]],
    [["الكهرمان", "صمغ أشجار متحجر"], ["amber", "fossilised tree resin"]],
    [["حفرية الأثر", "حفرية تسجل نشاط الكائن مثل آثار الأقدام"], ["trace fossil", "a fossil of what an organism did, like footprints"]],
    [["القالب والطابع", "فراغ يتركه الكائن، ثم يمتلئ بالرواسب"], ["mould and cast", "a hollow left by an organism, then filled with sediment"]]
  ]);
  // ===== 4-2 الأزمنة الجيولوجية (ص 95-102) =====
  lesson(2, {
    ar: { title: "الأزمنة الجيولوجية", intro: "عمر الأرض ٤٫٦ مليار سنة… إزاي نقيسه من غير شاهد؟ ⏳🪨",
      sections: [
        { icon: "⏳", h: "مقياس الزمن الجيولوجي", html: "<p>قسّم العلماء عمر الأرض إلى <b>دهور</b>، ثم <b>أحقاب</b>، ثم <b>عصور</b>. <b>ما قبل الكمبري</b> أطول الأحقاب (بدأ بتكوّن الأرض وحتى ظهور الحياة الواضحة)، ثم حقب <b>الحياة القديمة</b>، فحقب <b>الحياة المتوسطة</b> (عصر الديناصورات)، ثم حقب <b>الحياة الحديثة</b> التي نعيش فيها.</p>" },
        { icon: "🪨", h: "العمر النسبي والعمر المطلق", html: "<ul><li><b>العمر النسبي</b>: ترتيب الأحداث بالنسبة لبعضها بدون رقم، ويعتمد على <b>تعاقب الطبقات</b>: الطبقة السفلى في الطبقات غير المضطربة هي الأقدم.</li><li><b>العمر المطلق</b>: رقم بالسنوات، ويعتمد على <b>التأريخ الإشعاعي</b>.</li><li><b>الأحفورة المرشدة</b>: حفرية تحدد عمر الطبقة التي توجد فيها (مثل النيموليت والأمونيت).</li></ul>" },
        { icon: "🧪", h: "التأريخ الإشعاعي", html: "<p>تعتمد على تحلل العناصر المشعة داخل الصخر. <b>نصف العمر</b>: الزمن اللازم لتحلل نصف كمية العنصر. الكربون-١٤ لتأريخ بقايا عضوية حديثة نسبيًا، واليورانيوم-٢٣٨ للصخور القديمة جدًا.</p>" },
        { icon: "☄️", h: "الانقراض الجماعي", html: "<p><b>الانقراض الجماعي</b>: اختفاء أكثر من ٧٥٪ من الأنواع في فترة قصيرة. أشهرها انقراض الديناصورات في نهاية حقب الحياة المتوسطة (حوالي ٦٦ مليون سنة)، والسبب المرجح ارتطام كويكب كبير بالأرض.</p>" }
      ] },
    en: { title: "Geological time", intro: "Earth is about 4.6 billion years old. How do we measure that with no witness? ⏳🪨",
      sections: [
        { icon: "⏳", h: "The geological time scale", html: "<p>Scientists divide Earth's history into <b>eons</b>, then <b>eras</b>, then <b>periods</b>. The <b>Precambrian</b> is the longest era (from Earth's formation until clear life appeared), then the <b>Palaeozoic</b>, the <b>Mesozoic</b> (age of dinosaurs), then the <b>Cenozoic</b>, the era we live in.</p>" },
        { icon: "🪨", h: "Relative and absolute age", html: "<ul><li><b>Relative age</b>: putting events in order without numbers, using <b>superposition</b>: in undisturbed layers the bottom layer is the oldest.</li><li><b>Absolute age</b>: a number in years, based on <b>radioactive dating</b>.</li><li>An <b>index fossil</b> is a fossil that dates the layer it lies in (like nummulites and ammonites).</li></ul>" },
        { icon: "🧪", h: "Radioactive dating", html: "<p>It relies on the decay of radioactive elements inside rock. A <b>half-life</b> is the time needed for half the amount of an element to decay. Carbon-14 dates fairly recent organic remains; uranium-238 dates very old rocks.</p>" },
        { icon: "☄️", h: "Mass extinction", html: "<p>A <b>mass extinction</b> is the loss of more than 75% of species in a short time. The best known is the extinction of the dinosaurs at the end of the Mesozoic, about 66 million years ago, most likely caused by a large asteroid impact.</p>" }
      ] }
  }, [
    [["عمر الأرض يقدر بحوالي:", "٤٫٦ مليار سنة", "٤٦٠٠ سنة|٤٦ مليون سنة|٤٫٦ ألف سنة", "عمر الأرض {}."], ["Earth's age is about:", "4.6 billion years", "4,600 years|46 million years|4,600 thousand years", "Earth is {} old."]],
    [["أطول الأحقاب الجيولوجية:", "ما قبل الكمبري", "الحياة المتوسطة|الحياة الحديثة|الحياة القديمة", "أطول الأحقاب {}."], ["The longest geological era:", "the Precambrian", "the Mesozoic|the Cenozoic|the Palaeozoic", "The longest era is {}."]],
    [["بدأ حقب ما قبل الكمبري بـ:", "تكوّن الأرض", "ظهور الديناصورات|ظهور الإنسان|انقراض الديناصورات", "بدأ ما قبل الكمبري بـ{}."], ["The Precambrian began with:", "the formation of Earth", "the rise of dinosaurs|the rise of humans|the dinosaurs' extinction", "The Precambrian began with {}."]],
    [["الحقب الذي عاشت فيه الديناصورات:", "حقب الحياة المتوسطة", "حقب الحياة الحديثة|ما قبل الكمبري|الحقب الرباعي فقط", "عاشت الديناصورات في {}."], ["The era of the dinosaurs:", "the Mesozoic era", "the Cenozoic era|the Precambrian|only the Quaternary", "Dinosaurs lived in {}."]],
    [["الحقب الذي نعيش فيه:", "حقب الحياة الحديثة", "حقب الحياة المتوسطة|حقب الحياة القديمة|ما قبل الكمبري", "نعيش في {}."], ["The era we live in:", "the Cenozoic era", "the Mesozoic|the Palaeozoic|the Precambrian", "We live in {}."]],
    [["يقسم الزمن الجيولوجي إلى أحقاب، والأحقاب إلى:", "عصور", "أيام|سنوات فقط|ساعات", "تقسم الأحقاب إلى {}."], ["Geological eras are divided into:", "periods", "days|only years|hours", "Eras are divided into {}."]],
    [["أكبر وحدات الزمن الجيولوجي:", "الدهور", "الأيام|العصور فقط|الحقب", "أكبر الوحدات {}."], ["The largest divisions of geological time:", "eons", "days|periods only|eras", "The largest units are {}."],],
    [["اختفاء أكثر من ٧٥٪ من الأنواع في فترة قصيرة:", "الانقراض الجماعي", "التكيف|التكاثر|الهجرة", "{} اختفاء معظم الأنواع."], ["The loss of over 75% of species in a short time:", "mass extinction", "adaptation|reproduction|migration", "{} wipes out most species."]],
    [["الصخرة الأقدم في الطبقات الرسوبية غير المضطربة:", "السفلى", "العليا|الوسطى دائمًا|لا يمكن معرفتها", "الأقدم هي {}."], ["The oldest layer in undisturbed sedimentary rock is the:", "bottom one", "top one|always the middle|impossible to tell", "The oldest is the {}."]],
    [["ترتيب الأحداث الجيولوجية بالنسبة لبعضها بدون رقم يسمى:", "العمر النسبي", "العمر المطلق|التأريخ الإشعاعي|نصف العمر", "هذا هو {}."], ["Ordering geological events without numbers is called:", "relative age", "absolute age|radioactive dating|half-life", "This is {}."]],
    [["تحديد عمر الصخر برقم بالسنوات يسمى:", "العمر المطلق", "العمر النسبي|تعاقب الطبقات|الأحفورة المرشدة", "هذا هو {}."], ["Giving a rock's age as a number of years is called:", "absolute age", "relative age|superposition|an index fossil", "This is {}."]],
    [["العمر المطلق يعتمد على:", "التأريخ الإشعاعي", "ترتيب الطبقات فقط|لون الصخر|حجم البلورات", "يعتمد على {}."], ["Absolute age relies on:", "radioactive dating", "layer order alone|rock colour|crystal size", "It relies on {}."]],
    [["الزمن اللازم لتحلل نصف كمية العنصر المشع:", "نصف العمر", "العمر النسبي|الدهر|العصر", "يسمى {}."], ["The time for half an element's amount to decay:", "half-life", "relative age|eon|period", "It is called {}."]],
    [["العنصر المستخدم في تأريخ البقايا العضوية الحديثة نسبيًا:", "الكربون-١٤", "اليورانيوم-٢٣٨|الحديد|السيليكا", "يستخدم {}."], ["The element used to date fairly recent organic remains:", "carbon-14", "uranium-238|iron|silica", "{} is used."]],
    [["العنصر المستخدم في تأريخ الصخور القديمة جدًا:", "اليورانيوم-٢٣٨", "الكربون-١٤|الملح|الكوارتز", "يستخدم {}."], ["The element used to date very old rocks:", "uranium-238", "carbon-14|salt|quartz", "{} is used."]],
    [["الحفرية التي تحدد عمر الطبقة التي توجد فيها:", "الأحفورة المرشدة", "القالب|الطابع|الكهرمان", "هذه هي {}."], ["A fossil that dates the layer it lies in:", "an index fossil", "a mould|a cast|amber", "This is {}."]],
    [["ظهرت الأسماك وأول حياة على اليابسة في حقب:", "الحياة القديمة", "الحياة الحديثة|ما قبل الكمبري|الحياة المتوسطة", "ظهرت في حقب {}."], ["Fish and the first life on land appeared in the:", "Palaeozoic era", "Cenozoic era|Precambrian|Mesozoic era", "They appeared in the {}."]],
    [["أول كائنات حية على الأرض كانت:", "بسيطة وحيدة الخلية في الماء", "ديناصورات ضخمة|طيورًا|ثدييات كبيرة", "كانت {}."], ["The first living things on Earth were:", "simple single-celled organisms in water", "huge dinosaurs|birds|large mammals", "They were {}."]],
    [["انقراض الديناصورات حدث في نهاية حقب:", "الحياة المتوسطة", "الحياة الحديثة|الحياة القديمة|ما قبل الكمبري", "حدث في نهاية {}."], ["The dinosaurs died out at the end of the:", "Mesozoic era", "Cenozoic era|Palaeozoic era|Precambrian", "It happened at the end of the {}."]],
    [["السبب المرجح لانقراض الديناصورات:", "ارتطام كويكب كبير بالأرض", "زيادة الأكسجين|انخفاض الحرارة فقط|ظهور الإنسان", "السبب المرجح {}."], ["The likely cause of the dinosaurs' extinction:", "a large asteroid hitting Earth", "more oxygen|only falling temperature|the rise of humans", "The likely cause was {}."]],
    [["ظهر الإنسان في حقب:", "الحياة الحديثة", "الحياة المتوسطة|الحياة القديمة|ما قبل الكمبري", "ظهر الإنسان في حقب {}."], ["Humans appeared in the:", "Cenozoic era", "Mesozoic era|Palaeozoic era|Precambrian", "Humans appeared in the {}."]],
    [["الطبقة التي تقطع طبقة أخرى تكون:", "أحدث منها", "أقدم منها|بنفس عمرها|غير معروفة العمر", "الطبقة القاطعة {}."], ["A layer that cuts across another layer is:", "newer than it", "older than it|the same age|of unknown age", "The cutting layer is {}."]],
    [["يجب أن تكون الأحفورة المرشدة:", "واسعة الانتشار وقصيرة المدى الزمني", "نادرة جدًا|موجودة في كل العصور|كبيرة الحجم", "تكون {}."], ["An index fossil should be:", "widespread and short-lived in time", "very rare|present in every age|very large", "It should be {}."]],
    [["العلم الذي يدرس تعاقب الطبقات الصخرية:", "علم الطبقات", "علم الفلك|علم الأرصاد|علم الوراثة", "هذا هو {}."], ["The science that studies the order of rock layers:", "stratigraphy", "astronomy|meteorology|genetics", "This is {}."]]
  ], [
    [["الزمن الجيولوجي", "تقسيم عمر الأرض إلى دهور وأحقاب وعصور"], ["geological time", "Earth's history divided into eons, eras and periods"]],
    [["العمر النسبي", "ترتيب الأحداث بالنسبة لبعضها بدون رقم"], ["relative age", "ordering events against each other without numbers"]],
    [["العمر المطلق", "عمر الصخر برقم بالسنوات"], ["absolute age", "a rock's age as a number of years"]],
    [["الأحفورة المرشدة", "حفرية تحدد عمر الطبقة التي توجد فيها"], ["index fossil", "a fossil that dates the layer it lies in"]],
    [["نصف العمر", "زمن تحلل نصف كمية العنصر المشع"], ["half-life", "the time for half a radioactive element to decay"]],
    [["الانقراض الجماعي", "اختفاء أكثر من ٧٥٪ من الأنواع في وقت قصير"], ["mass extinction", "over 75% of species dying out in a short time"]]
  ]);
})();
