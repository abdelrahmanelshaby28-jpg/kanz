/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-6-1":"صفحة ٦٥","p5-scie-6-1":"Page 65","p5-sci-6-2":"صفحة ٦٨","p5-scie-6-2":"Page 68"};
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
/* p5 science + science_en - chapter 6 (built by tools/sciasm5.ps1) */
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
  const CH = 6;
  // ===== 6-1 مراحل نمو الإنسان =====
  lesson(1, {
    ar: { title: "مراحل نمو الإنسان", intro: "كنت يومًا رضيعًا صغيرًا، وأنت الآن تلميذ في الصف الخامس! يمر الإنسان بمراحل نمو مختلفة. 👶🧒🧑👴",
      sections: [{ icon: "👶", h: "المراحل", html: "<ol><li><b>الرضاعة</b> (من الولادة حتى سنتين): يعتمد على أمه، ويتعلم الجلوس والمشي.</li><li><b>الطفولة</b> (2 – 12 سنة): يتعلم الكلام والقراءة واللعب، وتظهر الأسنان الدائمة.</li><li><b>المراهقة</b> (13 – 19 سنة): نمو سريع في الطول وتغيرات في الجسم والصوت.</li><li><b>البلوغ والرشد</b>: يكتمل النمو ويعمل ويكوّن أسرة.</li><li><b>الشيخوخة</b>: يضعف الجسم ويظهر الشيب.</li></ol>" },
        { icon: "🦷", h: "الأسنان", html: "<p>للطفل <b>20 سنًا لبنية</b> تسقط تدريجيًا، ويحل محلها <b>32 سنًا دائمة</b> عند الكبار.</p>" }] },
    en: { title: "Stages of human growth", intro: "You were once a tiny baby, and now you're in Grade 5! People pass through different stages of growth. 👶🧒🧑👴",
      sections: [{ icon: "👶", h: "The stages", html: "<ol><li><b>Infancy</b> (birth to 2 years): depends on the mother; learns to sit and walk.</li><li><b>Childhood</b> (2–12 years): learns to talk, read and play; permanent teeth appear.</li><li><b>Adolescence</b> (13–19 years): fast growth in height, body and voice changes.</li><li><b>Adulthood</b>: growth is complete; works and starts a family.</li><li><b>Old age</b>: the body grows weaker and hair turns grey.</li></ol>" },
        { icon: "🦷", h: "Teeth", html: "<p>A child has <b>20 baby (milk) teeth</b> that fall out one by one and are replaced by <b>32 permanent teeth</b> in adults.</p>" }] }
  }, [
    [["المرحلة الأولى من حياة الإنسان:", "الرضاعة", "الشيخوخة|المراهقة|الرشد", "المرحلة الأولى من حياة الإنسان هي {}."], ["The first stage of human life:", "infancy", "old age|adolescence|adulthood", "The first stage of life is {}."]],
    [["الرضيع يعتمد في غذائه على:", "لبن الأم", "اللحم المشوي|الوجبات السريعة|الخبز الجاف", "يعتمد الرضيع على {}."], ["A baby feeds mainly on:", "mother's milk", "grilled meat|fast food|dry bread", "A baby feeds on {}."]],
    [["مرحلة الطفولة تكون تقريبًا من:", "2 إلى 12 سنة", "40 إلى 60 سنة|يوم إلى أسبوع|20 إلى 30 سنة", "الطفولة تقريبًا من {}."], ["Childhood is roughly from:", "2 to 12 years", "40 to 60 years|a day to a week|20 to 30 years", "Childhood is roughly from {}."]],
    [["المرحلة التي يزيد فيها الطول بسرعة ويتغير الصوت:", "المراهقة", "الرضاعة|الشيخوخة|الطفولة المبكرة", "يزيد الطول بسرعة في {}."], ["The stage of fast growth and voice changes:", "adolescence", "infancy|old age|early childhood", "Fast growth and voice changes happen in {}."]],
    [["المرحلة التي يكتمل فيها النمو ويعمل الإنسان:", "الرشد (البلوغ)", "الرضاعة|الطفولة|المراهقة المبكرة", "يكتمل النمو في مرحلة {}."], ["The stage when growth is complete and people work:", "adulthood", "infancy|childhood|early adolescence", "Growth is complete in {}."]],
    [["في مرحلة الشيخوخة:", "يضعف الجسم ويظهر الشيب", "يزيد الطول بسرعة|تظهر الأسنان اللبنية|يتعلم المشي لأول مرة", "في الشيخوخة {}."], ["In old age:", "the body weakens and hair turns grey", "height grows fast|baby teeth appear|one learns to walk", "In old age {}."]],
    [["عدد الأسنان اللبنية:", "20 سنًا", "32 سنًا|10 أسنان|50 سنًا", "عدد الأسنان اللبنية {}."], ["How many baby teeth are there?", "20", "32|10|50", "There are {} baby teeth."]],
    [["عدد الأسنان الدائمة عند الكبار:", "32 سنًا", "20 سنًا|12 سنًا|64 سنًا", "عدد الأسنان الدائمة {}."], ["How many permanent teeth do adults have?", "32", "20|12|64", "Adults have {} permanent teeth."]],
    [["تبدأ الأسنان اللبنية في السقوط في مرحلة:", "الطفولة", "الشيخوخة|الرشد|الرضاعة المبكرة", "تسقط الأسنان اللبنية في {}."], ["Baby teeth start falling out during:", "childhood", "old age|adulthood|early infancy", "Baby teeth fall out in {}."]],
    [["يتعلم الطفل المشي غالبًا في عمر:", "سنة تقريبًا", "عشر سنوات|يوم واحد|عشرين سنة", "يتعلم الطفل المشي في عمر {}."], ["A baby usually learns to walk at about:", "one year", "ten years|one day|twenty years", "A baby learns to walk at about {}."]],
    [["الرضيع يحتاج إلى نوم:", "ساعات طويلة", "ساعة واحدة يوميًا|لا ينام|في الأسبوع مرة", "يحتاج الرضيع إلى نوم {}."], ["A baby needs to sleep for:", "many hours", "one hour a day|never|once a week", "A baby sleeps for {}."]],
    [["الإنسان في كل مراحل حياته يحتاج إلى:", "الغذاء الصحي والرعاية", "الحلوى فقط|السهر الدائم|الجلوس بلا حركة", "يحتاج الإنسان في كل مراحله إلى {}."], ["At every stage people need:", "healthy food and care", "only sweets|staying up late|sitting still", "At every stage people need {}."]],
    [["يمر الإنسان بمراحل النمو بالترتيب:", "رضاعة ← طفولة ← مراهقة ← رشد ← شيخوخة", "طفولة ← رضاعة ← شيخوخة ← رشد|شيخوخة ← رشد ← رضاعة|مراهقة ← رضاعة ← رشد ← طفولة", "ترتيب مراحل النمو: {}."], ["The order of growth stages:", "infancy → childhood → adolescence → adulthood → old age", "childhood → infancy → old age → adulthood|old age → adulthood → infancy|adolescence → infancy → adulthood → childhood", "The order is {}."]],
    [["يشبه الأبناء آباءهم لأنهم:", "يرثون الصفات منهم", "يأكلون نفس الطعام فقط|يسكنون معهم فقط|يلبسون مثلهم", "يشبه الأبناء آباءهم لأنهم {}."], ["Children look like their parents because they:", "inherit traits from them", "only eat the same food|only live with them|dress like them", "Children look like their parents because they {}."]],
    [["من الصفات الوراثية:", "لون العينين", "اللغة التي نتكلمها|الملابس|الهوايات", "من الصفات الوراثية {}."], ["An inherited trait:", "eye color", "the language we speak|our clothes|our hobbies", "{} is an inherited trait."]],
    [["من الصفات المكتسبة (المتعلَّمة):", "ركوب الدراجة", "لون الشعر|شكل الأنف|فصيلة الدم", "من الصفات المكتسبة {}."], ["A learned (acquired) skill:", "riding a bike", "hair color|nose shape|blood type", "{} is a learned skill."]],
    [["يتعلم الطفل في مرحلة الطفولة:", "القراءة والكتابة", "قيادة الطائرة|الزواج|التقاعد", "يتعلم الطفل {}."], ["In childhood a child learns:", "reading and writing", "flying planes|getting married|retiring", "In childhood a child learns {}."]],
    [["نتابع نمو الطفل بقياس:", "الطول والوزن", "لون الملابس|عدد الألعاب|سرعة الكلام فقط", "نتابع نمو الطفل بقياس {}."], ["We follow a child's growth by measuring:", "height and weight", "clothes color|number of toys|only talking speed", "We follow growth by measuring {}."]],
    [["الجهاز الذي نقيس به الوزن:", "الميزان", "المسطرة|الترمومتر|الساعة", "نقيس الوزن ب{}."], ["We measure weight with a:", "scale", "ruler|thermometer|clock", "We measure weight with a {}."]],
    [["كبار السن يحتاجون منا إلى:", "الاحترام والمساعدة", "السخرية|التجاهل|الإزعاج", "يحتاج كبار السن إلى {}."], ["Elderly people need from us:", "respect and help", "mockery|being ignored|being bothered", "Elderly people need {}."]],
    [["يبدأ نمو الإنسان من:", "خلية واحدة", "شجرة|بيضة طائر|حجر", "يبدأ نمو الإنسان من {}."], ["A human life begins as:", "a single cell", "a tree|a bird egg|a stone", "A human life begins as {}."]],
    [["الأسنان الدائمة إذا سقطت:", "لا تنبت مرة أخرى", "تنبت أسبوعيًا|تتحول لبنية|تكبر أكثر", "الأسنان الدائمة إذا سقطت {}."], ["If a permanent tooth falls out it:", "does not grow back", "grows back weekly|turns into a baby tooth|grows bigger", "If a permanent tooth falls out it {}."]]
  ], [
    [["الرضاعة", "مرحلة من الولادة حتى سنتين"], ["infancy", "the stage from birth to two years"]],
    [["المراهقة", "مرحلة النمو السريع وتغير الصوت"], ["adolescence", "the stage of fast growth and voice change"]],
    [["الشيخوخة", "آخر مراحل العمر"], ["old age", "the last stage of life"]],
    [["الصفة الوراثية", "صفة تنتقل من الآباء إلى الأبناء"], ["inherited trait", "a feature passed from parents to children"]],
    [["الأسنان اللبنية", "أسنان الطفل التي تسقط"], ["baby teeth", "a child's teeth that fall out"]]
  ]);

  // ===== 6-2 النمو الصحي =====
  lesson(2, {
    ar: { title: "النمو الصحي", intro: "لكي تنمو بشكل صحي تحتاج إلى غذاء متوازن ورياضة ونوم ونظافة. 🥗🏃😴🧼",
      sections: [{ icon: "🥗", h: "الغذاء المتوازن", html: "<ul><li><b>البروتينات</b> (لحم، بيض، فول، عدس): لبناء الجسم ونموه.</li><li><b>الكربوهيدرات</b> (خبز، أرز، مكرونة): تعطي الطاقة.</li><li><b>الدهون</b> باعتدال: طاقة مخزنة.</li><li><b>الفيتامينات والأملاح</b> (خضروات وفواكه): للوقاية من الأمراض.</li><li><b>الماء</b>: 6 – 8 أكواب يوميًا.</li></ul>" },
        { icon: "😴", h: "عادات صحية", html: "<p>النوم من 9 إلى 11 ساعة للأطفال، والرياضة يوميًا، وغسل اليدين والأسنان، والتقليل من الحلوى والمياه الغازية، و<b>التطعيمات</b> للوقاية من الأمراض.</p>" }] },
    en: { title: "Healthy growth", intro: "To grow up healthy you need a balanced diet, exercise, sleep and cleanliness. 🥗🏃😴🧼",
      sections: [{ icon: "🥗", h: "A balanced diet", html: "<ul><li><b>Proteins</b> (meat, eggs, beans, lentils): build the body.</li><li><b>Carbohydrates</b> (bread, rice, pasta): give energy.</li><li><b>Fats</b> in moderation: stored energy.</li><li><b>Vitamins and minerals</b> (vegetables and fruit): protect from disease.</li><li><b>Water</b>: 6–8 glasses a day.</li></ul>" },
        { icon: "😴", h: "Healthy habits", html: "<p>Children need 9–11 hours of sleep, daily exercise, washing hands and brushing teeth, less candy and soda, and <b>vaccinations</b> to prevent disease.</p>" }] }
  }, [
    [["الغذاء الذي يحتوي على كل العناصر بنسب مناسبة:", "الغذاء المتوازن", "الوجبات السريعة|الحلوى فقط|الخبز فقط", "يسمى {} الغذاء الذي فيه كل العناصر."], ["Food with all nutrients in the right amounts:", "a balanced diet", "fast food|only sweets|only bread", "{} has all nutrients in the right amounts."]],
    [["العناصر التي تبني الجسم وتساعد على النمو:", "البروتينات", "السكريات فقط|الدهون فقط|المياه الغازية", "تبني {} الجسم."], ["Nutrients that build the body:", "proteins", "only sugars|only fats|soda", "{} build the body."]],
    [["من مصادر البروتين:", "البيض والعدس", "الحلوى|الزيت|السكر", "من مصادر البروتين {}."], ["A source of protein:", "eggs and lentils", "candy|oil|sugar", "{} are a source of protein."]],
    [["العناصر التي تمد الجسم بالطاقة:", "الكربوهيدرات", "الفيتامينات فقط|الماء فقط|الأملاح", "تمد {} الجسم بالطاقة."], ["Nutrients that give the body energy:", "carbohydrates", "only vitamins|only water|minerals", "{} give the body energy."]],
    [["من مصادر الكربوهيدرات:", "الخبز والأرز", "السمك|البيض|الجبن", "من مصادر الكربوهيدرات {}."], ["A source of carbohydrates:", "bread and rice", "fish|eggs|cheese", "{} are a source of carbohydrates."]],
    [["تقي الجسم من الأمراض:", "الفيتامينات والأملاح", "الحلوى|المياه الغازية|الشيبسي", "تقي {} الجسم من الأمراض."], ["These protect the body from disease:", "vitamins and minerals", "candy|soda|chips", "{} protect the body from disease."]],
    [["أفضل مصدر للفيتامينات:", "الخضروات والفواكه", "المقليات|الحلويات|المشروبات الغازية", "أفضل مصدر للفيتامينات {}."], ["The best source of vitamins:", "vegetables and fruit", "fried food|sweets|soft drinks", "The best source of vitamins is {}."]],
    [["عدد أكواب الماء المناسبة يوميًا تقريبًا:", "6 إلى 8 أكواب", "كوب واحد|20 كوبًا|لا نشرب ماء", "نشرب يوميًا {}."], ["About how much water should we drink daily?", "6 to 8 glasses", "one glass|20 glasses|no water", "We should drink {} daily."]],
    [["يحتاج الطفل إلى النوم يوميًا حوالي:", "9 إلى 11 ساعة", "ساعتين|4 ساعات|18 ساعة", "يحتاج الطفل إلى النوم {}."], ["A child needs to sleep about:", "9 to 11 hours", "2 hours|4 hours|18 hours", "A child needs {} of sleep."]],
    [["الرياضة اليومية تفيد في:", "تقوية القلب والعضلات", "إضعاف العظام|زيادة الكسل|إفساد الأسنان", "تفيد الرياضة في {}."], ["Daily exercise helps by:", "making the heart and muscles strong", "weakening bones|causing laziness|ruining teeth", "Exercise helps by {}."]],
    [["الإكثار من الحلوى يسبب:", "تسوس الأسنان والسمنة", "قوة العظام|طول القامة|نظرًا حادًا", "الإكثار من الحلوى يسبب {}."], ["Eating too many sweets causes:", "tooth decay and obesity", "strong bones|tall height|sharp eyesight", "Too many sweets cause {}."]],
    [["نغسل أيدينا قبل الأكل لكي:", "نتخلص من الميكروبات", "تصبح أيدينا ملونة|نأكل أسرع|نشبع", "نغسل أيدينا قبل الأكل لكي {}."], ["We wash our hands before eating to:", "remove germs", "color our hands|eat faster|feel full", "We wash our hands to {}."]],
    [["نغسل أسناننا بالفرشاة والمعجون:", "مرتين يوميًا على الأقل", "مرة في الشهر|مرة في السنة|لا داعي", "نغسل أسناننا {}."], ["We brush our teeth:", "at least twice a day", "once a month|once a year|never", "We brush our teeth {}."]],
    [["التطعيمات تحمي الطفل من:", "الأمراض المعدية", "النمو|النوم|اللعب", "تحمي التطعيمات من {}."], ["Vaccinations protect a child from:", "infectious diseases", "growing|sleeping|playing", "Vaccinations protect from {}."]],
    [["وجبة الإفطار مهمة لأنها:", "تمد الجسم بالطاقة لبداية اليوم", "تسبب النعاس|غير مفيدة|تضعف التركيز", "الإفطار مهم لأنه {}."], ["Breakfast is important because it:", "gives energy to start the day", "makes you sleepy|is useless|weakens focus", "Breakfast is important because it {}."]],
    [["الجلوس أمام الشاشات لساعات طويلة:", "يضر العينين ويقلل الحركة", "يقوي النظر|يزيد الطول|مفيد دائمًا", "الجلوس أمام الشاشات طويلًا {}."], ["Sitting in front of screens for hours:", "hurts the eyes and reduces movement", "improves eyesight|makes you taller|is always good", "Long screen time {}."]],
    [["نقص الحديد في الغذاء يسبب:", "الأنيميا (فقر الدم)", "قوة العضلات|زيادة الطول|السعادة", "نقص الحديد يسبب {}."], ["Too little iron in food causes:", "anemia", "strong muscles|tallness|happiness", "Too little iron causes {}."]],
    [["من مصادر الحديد:", "السبانخ والكبدة", "السكر|الماء الغازي|الحلوى", "من مصادر الحديد {}."], ["A source of iron:", "spinach and liver", "sugar|soda|candy", "{} are a source of iron."]],
    [["الدهون يجب أن نأكلها:", "باعتدال", "بكثرة شديدة|في كل وجبة بكميات كبيرة|بدلًا من الماء", "نأكل الدهون {}."], ["We should eat fats:", "in moderation", "in huge amounts|in large amounts every meal|instead of water", "We should eat fats {}."]],
    [["الطعام المكشوف في الشارع قد يسبب:", "التسمم والأمراض", "النمو الصحي|قوة الأسنان|النوم الجيد", "الطعام المكشوف قد يسبب {}."], ["Uncovered street food can cause:", "food poisoning and illness", "healthy growth|strong teeth|good sleep", "Uncovered food can cause {}."]],
    [["الهرم الغذائي يبين لنا:", "كميات الأطعمة المناسبة", "مواعيد النوم|أسماء الأطباء|طريقة الرياضة", "يبين الهرم الغذائي {}."], ["The food pyramid shows us:", "the right amounts of foods", "sleep times|doctors' names|how to exercise", "The food pyramid shows {}."]],
    [["نحافظ على صحة النفس أيضًا بـ:", "اللعب مع الأصدقاء والتحدث عن مشاعرنا", "العزلة الدائمة|الغضب|السهر", "نحافظ على صحة النفس ب{}."], ["We also keep our minds healthy by:", "playing with friends and sharing feelings", "always being alone|anger|staying up late", "We keep our minds healthy by {}."]]
  ], [
    [["الغذاء المتوازن", "غذاء فيه كل العناصر بنسب مناسبة"], ["balanced diet", "food with all nutrients in the right amounts"]],
    [["البروتينات", "عناصر تبني الجسم"], ["proteins", "nutrients that build the body"]],
    [["الكربوهيدرات", "عناصر تمد الجسم بالطاقة"], ["carbohydrates", "nutrients that give energy"]],
    [["الفيتامينات", "عناصر تقي من الأمراض"], ["vitamins", "nutrients that protect from disease"]],
    [["التطعيم", "وسيلة للوقاية من الأمراض المعدية"], ["vaccination", "a way to prevent infectious diseases"]]
  ]);
})();
