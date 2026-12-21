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
  const CH = 4;
  // ===== 4-1 السجل الحفري والزمن الجيولوجي =====
  lesson(1, {
    ar: { title: "السجل الحفري والزمن الجيولوجي", intro: "الحفريات رسائل من الماضي تحكي لنا تاريخ الحياة على الأرض. 🦴🐚",
      sections: [{ icon: "🦴", h: "الحفريات", html: "<ul><li><b>الحفرية</b>: بقايا أو آثار كائن حي قديم محفوظة في الصخور الرسوبية.</li><li>أنواعها: <b>التحجر</b> (استبدال المادة العضوية بمعادن مثل السيليكا وكربونات الكالسيوم، كالأخشاب المتحجرة)، <b>القالب والطابع</b>، <b>الأثر</b> (آثار الأقدام)، و<b>الكائن الكامل</b> المحفوظ في الجليد أو الكهرمان.</li><li>شروط التحفر: الدفن السريع بعد الموت، ووجود أجزاء صلبة.</li></ul>" },
        { icon: "⏳", h: "الزمن الجيولوجي", html: "<p>قسم العلماء عمر الأرض إلى <b>أحقاب</b> ثم <b>عصور</b>: حقب ما قبل الكمبري، الحياة القديمة، الحياة المتوسطة (عصر الديناصورات)، الحياة الحديثة. <b>الانقراض الجماعي</b>: اختفاء أكثر من 75% من الأنواع في فترة قصيرة. الصخرة السفلى في الطبقات الرسوبية هي <b>الأقدم</b> عادة.</p>" }] },
    en: { title: "The fossil record and geological time", intro: "Fossils are messages from the past that tell us the history of life on Earth. 🦴🐚",
      sections: [{ icon: "🦴", h: "Fossils", html: "<ul><li><b>Fossil</b>: the remains or traces of an ancient organism preserved in sedimentary rock.</li><li>Types: <b>petrification</b> (organic matter replaced by minerals such as silica or calcium carbonate, like petrified wood), <b>mould and cast</b>, <b>trace fossils</b> (footprints) and <b>whole organisms</b> preserved in ice or amber.</li><li>Conditions: quick burial after death and hard parts.</li></ul>" },
        { icon: "⏳", h: "Geological time", html: "<p>Scientists divide Earth's age into <b>eras</b> and then <b>periods</b>: Precambrian, Palaeozoic, Mesozoic (age of dinosaurs), Cenozoic. A <b>mass extinction</b> is the loss of more than 75% of species in a short time. In sedimentary layers the bottom rock is usually the <b>oldest</b>.</p>" }] }
  }, [
    [["بقايا أو آثار كائن قديم محفوظة في الصخور:", "الحفرية", "المعدن|البلورة|الرمل", "{} بقايا كائن قديم."], ["The remains or traces of an ancient organism in rock:", "a fossil", "a mineral|a crystal|sand", "{} is preserved in rock."]],
    [["توجد الحفريات غالبًا في الصخور:", "الرسوبية", "النارية|البركانية فقط|الجرانيتية", "توجد الحفريات في الصخور {}."], ["Fossils are usually found in:", "sedimentary rocks", "igneous rocks|only volcanic rocks|granite", "Fossils are found in {}."]],
    [["استبدال المادة العضوية بمعادن يسمى:", "التحجر", "التبخر|الذوبان|الانصهار", "{} استبدال المادة العضوية بمعادن."], ["Replacing organic matter with minerals is:", "petrification", "evaporation|dissolving|melting", "{} replaces organic matter with minerals."]],
    [["من المعادن التي تحل محل المادة العضوية في التحجر:", "السيليكا وكربونات الكالسيوم", "الذهب والفضة|الملح والسكر|الحديد النقي فقط", "تحل محلها {}."], ["Minerals that replace organic matter in petrification:", "silica and calcium carbonate", "gold and silver|salt and sugar|only pure iron", "They are replaced by {}."]],
    [["الأخشاب المتحجرة مثال على:", "التحجر", "الأثر|القالب فقط|الحفظ في الجليد", "الأخشاب المتحجرة مثال على {}."], ["Petrified wood is an example of:", "petrification", "a trace fossil|only a mould|preservation in ice", "Petrified wood shows {}."]],
    [["آثار أقدام الديناصورات في الصخور تعد:", "حفرية أثر", "حفرية متحجرة كاملة|قالبًا داخليًا|بلورة", "آثار الأقدام {}."], ["Dinosaur footprints in rock are:", "trace fossils", "whole petrified fossils|internal moulds|crystals", "Footprints are {}."]],
    [["الفراغ الذي يتركه الكائن بعد تحلله في الصخر:", "القالب", "الطابع|الأثر|الكهرمان", "الفراغ يسمى {}."], ["The hollow left in rock after an organism decays:", "a mould", "a cast|a trace|amber", "The hollow is {}."]],
    [["امتلاء القالب بالرواسب يكون:", "الطابع", "الأثر|التحجر الكامل|الجليد", "امتلاء القالب يكون {}."], ["When a mould fills with sediment it forms a:", "cast", "trace|whole fossil|ice", "A filled mould forms a {}."]],
    [["من أوساط حفظ الكائن كاملًا:", "الجليد والكهرمان", "الماء الساخن|الهواء الطلق|الرمل المتحرك", "يحفظ الكائن كاملًا في {}."], ["Media that preserve whole organisms:", "ice and amber", "hot water|open air|shifting sand", "Whole organisms are kept in {}."]],
    [["الكهرمان هو:", "صمغ أشجار متحجر", "صخر بركاني|ملح بحري|جليد قديم", "الكهرمان {}."], ["Amber is:", "fossilised tree resin", "volcanic rock|sea salt|old ice", "Amber is {}."]],
    [["من شروط تكون الحفرية:", "الدفن السريع بعد الموت", "التعرض للهواء طويلًا|التحلل الكامل|التعرض للشمس", "من شروط التحفر {}."], ["A condition for fossil formation:", "quick burial after death", "long exposure to air|complete decay|exposure to sun", "Fossils need {}."]],
    [["الكائنات ذات الأجزاء الصلبة:", "أكثر قابلية للتحفر", "لا تتحفر أبدًا|تتحلل أسرع|لا تترك أثرًا", "الأجزاء الصلبة {}."], ["Organisms with hard parts are:", "more likely to fossilise", "never fossilised|faster to decay|traceless", "Hard parts are {}."]],
    [["الصخرة الأقدم في الطبقات الرسوبية غير المضطربة:", "السفلى", "العليا|الوسطى دائمًا|لا يمكن معرفتها", "الأقدم هي {}."], ["The oldest layer in undisturbed sedimentary rock is the:", "bottom one", "top one|always the middle|impossible to tell", "The oldest is the {}."]],
    [["اختفاء أكثر من 75% من الأنواع في فترة قصيرة:", "الانقراض الجماعي", "التكيف|التكاثر|الهجرة", "{} اختفاء معظم الأنواع."], ["The loss of over 75% of species in a short time:", "mass extinction", "adaptation|reproduction|migration", "{} wipes out most species."]],
    [["الحقب الذي عاشت فيه الديناصورات:", "حقب الحياة المتوسطة", "حقب الحياة الحديثة|ما قبل الكمبري|الحقب الرباعي فقط", "عاشت الديناصورات في {}."], ["The era of the dinosaurs:", "the Mesozoic era", "the Cenozoic era|the Precambrian|only the Quaternary", "Dinosaurs lived in {}."]],
    [["أقدم الأحقاب الجيولوجية:", "ما قبل الكمبري", "الحياة الحديثة|الحياة المتوسطة|الحياة القديمة", "أقدم الأحقاب {}."], ["The oldest geological era:", "the Precambrian", "the Cenozoic|the Mesozoic|the Palaeozoic", "The oldest era is {}."]],
    [["الحقب الذي نعيش فيه:", "حقب الحياة الحديثة", "حقب الحياة المتوسطة|حقب الحياة القديمة|ما قبل الكمبري", "نعيش في {}."], ["The era we live in:", "the Cenozoic era", "the Mesozoic|the Palaeozoic|the Precambrian", "We live in {}."]],
    [["يقسم الزمن الجيولوجي إلى أحقاب، والأحقاب إلى:", "عصور", "أيام|سنوات فقط|ساعات", "تقسم الأحقاب إلى {}."], ["Geological eras are divided into:", "periods", "days|only years|hours", "Eras are divided into {}."]],
    [["تفيد الحفريات في:", "معرفة البيئات القديمة وتاريخ الحياة", "توليد الكهرباء|صناعة البلاستيك|قياس الحرارة", "تفيد الحفريات في {}."], ["Fossils help us:", "learn about ancient environments and life's history", "generate electricity|make plastic|measure temperature", "Fossils help us {}."]],
    [["وجود حفريات بحرية في الصحراء يدل على أن المنطقة:", "كانت مغطاة بالبحر قديمًا", "كانت غابة دائمًا|كانت جليدًا|لم تتغير أبدًا", "يدل ذلك على أن المنطقة {}."], ["Sea fossils in a desert show the area:", "was once covered by sea", "was always a forest|was ice|never changed", "It shows the area {}."]],
    [["حفريات النيموليت الموجودة في أحجار الأهرام تدل على بيئة:", "بحرية دافئة قديمة", "جليدية|صحراوية حارة|نهرية باردة", "النيموليت تدل على بيئة {}."], ["Nummulite fossils in pyramid stones indicate an ancient:", "warm sea", "icy region|hot desert|cold river", "Nummulites indicate a {}."]],
    [["العالم الذي يدرس الحفريات:", "عالم الحفريات", "عالم الفلك|عالم الكيمياء فقط|عالم الأرصاد", "يدرس الحفريات {}."], ["A scientist who studies fossils:", "a palaeontologist", "an astronomer|only a chemist|a meteorologist", "Fossils are studied by {}."]]
  ], [
    [["الحفرية", "بقايا أو آثار كائن قديم في الصخر"], ["fossil", "remains or traces of an ancient organism in rock"]],
    [["التحجر", "استبدال المادة العضوية بمعادن"], ["petrification", "replacing organic matter with minerals"]],
    [["الانقراض الجماعي", "اختفاء معظم الأنواع في وقت قصير"], ["mass extinction", "most species dying out in a short time"]],
    [["الزمن الجيولوجي", "تقسيم عمر الأرض إلى أحقاب وعصور"], ["geological time scale", "Earth's history in eras and periods"]],
    [["الكهرمان", "صمغ أشجار متحجر"], ["amber", "fossilised tree resin"]]
  ]);
})();
