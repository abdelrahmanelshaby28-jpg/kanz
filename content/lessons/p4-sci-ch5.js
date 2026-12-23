/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-5-1":"صفحة ٦٨","p4-sci-5-2":"صفحة ٧٠"};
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
/* p4 science + science_en - chapter 5 (built by tools/sciasm.ps1) */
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
  const CH = 5;
  // ===== 5-1 كيف يحدث الصوت؟ =====
  lesson(1, {
    ar: { title: "كيف يحدث الصوت؟", intro: "ضع يدك على حلقك وتكلّم… هل تشعر بالاهتزاز؟ الصوت يحدث عندما تهتز الأجسام! 🔊",
      sections: [{ icon: "〰️", h: "الاهتزاز", html: "<p>الصوت ينتج عن <b>اهتزاز</b> الأجسام: وتر الجيتار، جلد الطبلة، الأحبال الصوتية في حلقنا. إذا توقف الاهتزاز توقف الصوت.</p><p>تجربة: نضع حبات أرز على طبلة ونطرقها ← تقفز الحبات لأن الطبلة تهتز.</p>" },
        { icon: "🔉", h: "شدة الصوت ودرجته", html: "<ul><li><b>شدة الصوت</b> (عالٍ/منخفض): تزيد كلما طرقنا بقوة أكبر.</li><li><b>درجة الصوت</b> (حاد/غليظ): الوتر القصير أو المشدود يعطي صوتًا <b>حادًا</b>، والطويل أو المرتخي يعطي صوتًا <b>غليظًا</b>.</li></ul>" }] },
    en: { title: "How is sound produced?", intro: "Put your hand on your throat and talk… do you feel it shaking? Sound happens when things vibrate! 🔊",
      sections: [{ icon: "〰️", h: "Vibration", html: "<p>Sound is made by <b>vibrating</b> objects: a guitar string, a drum skin, the vocal cords in our throat. When the vibration stops, the sound stops.</p><p>Experiment: put rice on a drum and hit it → the rice jumps because the drum vibrates.</p>" },
        { icon: "🔉", h: "Loudness and pitch", html: "<ul><li><b>Loudness</b> (loud/soft): gets louder when we hit harder.</li><li><b>Pitch</b> (high/low): a short or tight string gives a <b>high</b> pitch; a long or loose string gives a <b>low</b> pitch.</li></ul>" }] }
  }, [
    [["يحدث الصوت نتيجة:", "اهتزاز الأجسام", "سكون الأجسام|الضوء|الظلام", "يحدث الصوت نتيجة {}."], ["Sound is produced by:", "vibrating objects", "still objects|light|darkness", "Sound is produced by {}."]],
    [["الحركة السريعة للأمام والخلف تسمى:", "الاهتزاز", "الانعكاس|الظل|التبخر", "الحركة السريعة للأمام والخلف تسمى {}."], ["A quick back-and-forth movement is called:", "vibration", "reflection|shadow|evaporation", "A quick back-and-forth movement is called {}."]],
    [["نتكلم بسبب اهتزاز:", "الأحبال الصوتية", "الأسنان|الشعر|الأظافر", "نتكلم بسبب اهتزاز {}."], ["We speak because of vibrating:", "vocal cords", "teeth|hair|nails", "We speak because of vibrating {}."]],
    [["عند طرق الطبلة وعليها حبات أرز:", "تقفز الحبات", "تذوب الحبات|تختفي الطبلة|يتوقف الصوت", "عند طرق الطبلة {}."], ["When we hit a drum with rice on it:", "the rice jumps", "the rice melts|the drum disappears|the sound stops", "When we hit the drum, {}."]],
    [["إذا أمسكنا وتر الجيتار وهو يهتز:", "يتوقف الصوت", "يعلو الصوت|يصبح حادًا|يتكرر", "إذا أمسكنا الوتر المهتز {}."], ["If we hold a vibrating guitar string:", "the sound stops", "it gets louder|it gets higher|it repeats", "If we hold a vibrating string, {}."]],
    [["كلما طرقنا الطبلة بقوة أكبر يصبح الصوت:", "أعلى (أشد)", "أضعف|أحد فقط|صامتًا", "كلما طرقنا بقوة أكبر يصبح الصوت {}."], ["The harder we hit a drum, the sound is:", "louder", "softer|only higher|silent", "Hitting harder makes the sound {}."]],
    [["الوتر القصير المشدود يعطي صوتًا:", "حادًا", "غليظًا|صامتًا|ضعيفًا دائمًا", "الوتر القصير المشدود يعطي صوتًا {}."], ["A short tight string gives a:", "high pitch", "low pitch|silence|always soft sound", "A short tight string gives a {}."]],
    [["الوتر الطويل المرتخي يعطي صوتًا:", "غليظًا", "حادًا|صامتًا|مرتفعًا دائمًا", "الوتر الطويل المرتخي يعطي صوتًا {}."], ["A long loose string gives a:", "low pitch", "high pitch|silence|always loud sound", "A long loose string gives a {}."]],
    [["صوت العصفور:", "حاد", "غليظ|بلا صوت|مثل صوت الأسد", "صوت العصفور {}."], ["A bird's chirp is:", "high-pitched", "low-pitched|silent|like a lion's roar", "A bird's chirp is {}."]],
    [["صوت الأسد:", "غليظ", "حاد|ضعيف جدًا|مثل العصفور", "صوت الأسد {}."], ["A lion's roar is:", "low-pitched", "high-pitched|very weak|like a bird", "A lion's roar is {}."]],
    [["الآلة الموسيقية التي يهتز فيها الوتر:", "الجيتار", "الطبلة|المزمار|الجرس", "{} آلة يهتز فيها الوتر."], ["The instrument with a vibrating string:", "guitar", "drum|flute|bell", "The {} has a vibrating string."]],
    [["في المزمار والناي يهتز:", "الهواء داخله", "جلد مشدود|وتر معدني|خشب صلب", "في المزمار يهتز {}."], ["In a flute, what vibrates is the:", "air inside it", "tight skin|metal string|solid wood", "In a flute, the {} vibrates."]],
    [["الأذن هي عضو حاسة:", "السمع", "البصر|الشم|التذوق", "الأذن عضو حاسة {}."], ["The ear is the organ of:", "hearing", "sight|smell|taste", "The ear is the organ of {}."]],
    [["الضوضاء العالية جدًا:", "تضر الأذن", "تفيد الأذن|تقوي السمع|لا تؤثر", "الضوضاء العالية جدًا {}."], ["Very loud noise:", "can harm our ears", "is good for ears|makes hearing stronger|has no effect", "Very loud noise {}."]],
    [["من مصادر الضوضاء:", "أبواق السيارات", "همس الصديق|حفيف الأوراق|تنفس النائم", "من مصادر الضوضاء {}."], ["A source of noise pollution:", "car horns", "a friend's whisper|rustling leaves|sleeping breath", "A source of noise is {}."]],
    [["نحمي أذننا من الضوضاء بـ:", "سدادات الأذن والابتعاد عن مصدرها", "رفع صوت السماعات|الصراخ|وضع رأسنا بجوار السماعة", "نحمي أذننا ب{}."], ["We protect our ears from noise with:", "earplugs and moving away", "louder headphones|shouting|putting our head by the speaker", "We protect our ears with {}."]],
    [["ملء زجاجات بكميات ماء مختلفة والنفخ فيها يعطي أصواتًا:", "بدرجات مختلفة", "متطابقة تمامًا|صامتة|ضوءًا", "الزجاجات بكميات ماء مختلفة تعطي أصواتًا {}."], ["Blowing over bottles with different water levels gives sounds:", "of different pitches", "exactly the same|silent|light", "Bottles with different water levels give sounds {}."]],
    [["الصوت الذي يرتد عن جدار بعيد يسمى:", "الصدى", "الظل|الاهتزاز|الضوء", "الصوت المرتد يسمى {}."], ["A sound that bounces back from a far wall is an:", "echo", "shadow|vibration|light", "A sound that bounces back is an {}."]],
    [["الخفاش يستخدم الصدى لـ:", "معرفة مكان الأشياء في الظلام", "صنع الضوء|السباحة|التخفي باللون", "يستخدم الخفاش الصدى ل{}."], ["Bats use echoes to:", "find things in the dark", "make light|swim|hide by color", "Bats use echoes to {}."]],
    [["المسطرة المهتزة على حافة الطاولة: كلما قصر الجزء المهتز يصبح الصوت:", "أحد", "أغلظ|أضعف دائمًا|صامتًا", "كلما قصر الجزء المهتز يصبح الصوت {}."], ["A ruler twanged on a table: the shorter the vibrating part, the sound is:", "higher", "lower|always softer|silent", "A shorter vibrating part gives a {} sound."]],
    [["جرس المدرسة يصدر صوتًا عندما:", "يهتز المعدن", "يسكن|يبرد|يضيء", "يصدر الجرس صوتًا عندما {}."], ["A school bell rings when:", "the metal vibrates", "it stays still|it cools|it lights up", "A bell rings when {}."]],
    [["الصوت الضعيف جدًا مثل:", "الهمس", "صوت الطائرة|صوت الرعد|صوت الانفجار", "الصوت الضعيف مثل {}."], ["A very soft sound is like:", "a whisper", "a plane|thunder|an explosion", "A very soft sound is like {}."]]
  ], [
    [["الاهتزاز", "حركة سريعة للأمام والخلف"], ["vibration", "a quick back-and-forth movement"]],
    [["شدة الصوت", "كون الصوت عاليًا أو منخفضًا"], ["loudness", "how loud or soft a sound is"]],
    [["درجة الصوت", "كون الصوت حادًا أو غليظًا"], ["pitch", "how high or low a sound is"]],
    [["الصدى", "صوت يرتد عن سطح بعيد"], ["echo", "a sound that bounces back"]],
    [["الضوضاء", "أصوات مزعجة تضر الأذن"], ["noise", "unpleasant sounds that can harm ears"]]
  ]);

  // ===== 5-2 انتقال الصوت وتطبيقاته =====
  lesson(2, {
    ar: { title: "انتقال الصوت وتطبيقاته", intro: "كيف يصل صوت المعلمة إلى أذنك؟ الصوت يحتاج إلى وسط ينتقل فيه: هواء أو ماء أو مادة صلبة. 📞",
      sections: [{ icon: "🧱", h: "أوساط انتقال الصوت", html: "<ul><li>ينتقل الصوت في <b>الغازات</b> (الهواء) و<b>السوائل</b> (الماء) و<b>المواد الصلبة</b> (الخشب والحديد).</li><li>ينتقل في المواد الصلبة <b>أسرع وأوضح</b>: ضع أذنك على الطاولة واطرقها برفق.</li><li>لا ينتقل الصوت في <b>الفراغ</b> (الفضاء)، لذلك يتكلم رواد الفضاء بأجهزة لاسلكية.</li></ul>" },
        { icon: "📞", h: "تطبيقات", html: "<p>هاتف الأكواب والخيط: الصوت ينتقل في الخيط المشدود. السماعة الطبية تنقل صوت القلب. والأسماك والدلافين تسمع الأصوات في الماء.</p>" }] },
    en: { title: "How sound travels and its applications", intro: "How does your teacher's voice reach your ear? Sound needs a medium to travel through: air, water or a solid. 📞",
      sections: [{ icon: "🧱", h: "Mediums for sound", html: "<ul><li>Sound travels through <b>gases</b> (air), <b>liquids</b> (water) and <b>solids</b> (wood, iron).</li><li>It travels <b>faster and clearer</b> through solids: put your ear on a table and tap it gently.</li><li>Sound cannot travel through a <b>vacuum</b> (space), so astronauts talk by radio.</li></ul>" },
        { icon: "📞", h: "Applications", html: "<p>A cup-and-string phone: sound travels along the tight string. A stethoscope carries the sound of the heart. Fish and dolphins hear sounds in water.</p>" }] }
  }, [
    [["المادة التي ينتقل فيها الصوت تسمى:", "الوسط", "الفراغ|الظل|المصدر", "المادة التي ينتقل فيها الصوت تسمى {}."], ["The material sound travels through is a:", "medium", "vacuum|shadow|source", "The material sound travels through is a {}."]],
    [["ينتقل صوت المعلمة إلينا عبر:", "الهواء", "الفراغ|الضوء|الظل", "ينتقل صوت المعلمة عبر {}."], ["The teacher's voice reaches us through:", "the air", "a vacuum|light|a shadow", "The teacher's voice reaches us through {}."]],
    [["ينتقل الصوت بشكل أسرع في:", "المواد الصلبة", "الهواء|الفراغ|الدخان", "ينتقل الصوت أسرع في {}."], ["Sound travels fastest through:", "solids", "air|a vacuum|smoke", "Sound travels fastest through {}."]],
    [["لا ينتقل الصوت في:", "الفراغ", "الماء|الخشب|الهواء", "لا ينتقل الصوت في {}."], ["Sound cannot travel through:", "a vacuum", "water|wood|air", "Sound cannot travel through {}."]],
    [["يتكلم رواد الفضاء مع بعضهم بـ:", "أجهزة لاسلكية", "الصراخ|الهمس|التصفيق", "يتكلم رواد الفضاء ب{}."], ["Astronauts talk to each other using:", "radios", "shouting|whispering|clapping", "Astronauts talk using {}."]],
    [["الماء وسط:", "ينتقل فيه الصوت", "لا ينتقل فيه الصوت|يوقف كل صوت|يحوّل الصوت لضوء", "الماء وسط {}."], ["Water is a medium that:", "carries sound", "stops all sound|blocks sound completely|turns sound into light", "Water is a medium that {}."]],
    [["في هاتف الأكواب ينتقل الصوت عبر:", "الخيط المشدود", "الهواء فقط|الفراغ|الضوء", "في هاتف الأكواب ينتقل الصوت عبر {}."], ["In a cup phone, sound travels along the:", "tight string", "air only|vacuum|light", "In a cup phone sound travels along the {}."]],
    [["إذا كان خيط هاتف الأكواب مرتخيًا فإن الصوت:", "يضعف أو لا يصل", "يقوى|يصبح ضوءًا|يصل أسرع", "إذا ارتخى الخيط فإن الصوت {}."], ["If the cup phone string is loose, the sound:", "is weak or doesn't arrive", "gets stronger|turns into light|arrives faster", "If the string is loose the sound {}."]],
    [["يستخدم الطبيب لسماع دقات القلب:", "السماعة الطبية", "العدسة المكبرة|المسطرة|الترمومتر", "يستخدم الطبيب {} لسماع القلب."], ["A doctor listens to the heart with a:", "stethoscope", "magnifying glass|ruler|thermometer", "A doctor listens to the heart with a {}."]],
    [["عند وضع الأذن على الطاولة وطرقها برفق نسمع الصوت:", "أوضح", "أضعف|لا نسمع|كضوء", "نسمع صوت الطاولة {} عند وضع الأذن عليها."], ["With an ear on the table, a gentle tap sounds:", "clearer", "weaker|silent|like light", "With an ear on the table, a tap sounds {}."]],
    [["الأوساط الثلاثة لانتقال الصوت:", "الصلب والسائل والغاز", "الفراغ والضوء والظل|الحرارة والبرودة|اللون والشكل", "أوساط انتقال الصوت: {}."], ["The three mediums for sound:", "solid, liquid and gas", "vacuum, light and shadow|heat and cold|color and shape", "The mediums for sound are {}."]],
    [["الدلافين تتواصل بالأصوات في:", "الماء", "الفضاء|الفراغ|الرمال الجافة", "تتواصل الدلافين بالأصوات في {}."], ["Dolphins communicate with sounds in:", "water", "space|a vacuum|dry sand", "Dolphins communicate with sounds in {}."]],
    [["نرى البرق قبل أن نسمع الرعد لأن:", "الضوء أسرع من الصوت", "الصوت أسرع من الضوء|الرعد لا صوت له|البرق صامت", "نرى البرق قبل الرعد لأن {}."], ["We see lightning before we hear thunder because:", "light is faster than sound", "sound is faster than light|thunder has no sound|lightning is silent", "We see lightning first because {}."]],
    [["المواد التي تمتص الصوت مثل:", "الستائر السميكة والسجاد", "الزجاج|الحديد|البلاط اللامع", "تمتص الصوت {}."], ["Materials that absorb sound include:", "thick curtains and carpets", "glass|iron|shiny tiles", "Sound is absorbed by {}."]],
    [["نستخدم مكبر الصوت (الميكروفون والسماعات) لـ:", "جعل الصوت أعلى", "جعل الصوت أضعف|إضاءة المكان|تبريد الهواء", "نستخدم مكبر الصوت ل{}."], ["A loudspeaker is used to:", "make sound louder", "make sound softer|light a room|cool the air", "A loudspeaker is used to {}."]],
    [["الصوت يحتاج إلى وسط لأنه:", "ينتقل باهتزاز جزيئات المادة", "ضوء|يطير وحده|لا يتحرك", "يحتاج الصوت إلى وسط لأنه {}."], ["Sound needs a medium because it:", "travels by making particles vibrate", "is light|flies by itself|doesn't move", "Sound needs a medium because it {}."]],
    [["على سطح القمر لا هواء، لذلك:", "لا نسمع أي صوت عبره", "نسمع أصواتًا أعلى|نسمع الصدى فقط|نرى الأصوات", "على القمر {}."], ["The Moon has no air, so:", "no sound travels through it", "sounds are louder|we hear only echoes|we can see sounds", "On the Moon {}."]],
    [["سماعة الأذن تنقل الصوت إلى:", "الأذن مباشرة", "العين|الأنف|اليد", "تنقل سماعة الأذن الصوت إلى {}."], ["Earphones carry sound to:", "the ear directly", "the eye|the nose|the hand", "Earphones carry sound to {}."]],
    [["يسمع السبّاح تحت الماء الأصوات لأن:", "الماء وسط ينقل الصوت", "الماء فراغ|الصوت لا ينتقل في الماء|أذنه مغلقة", "يسمع السبّاح الأصوات لأن {}."], ["A swimmer hears sounds underwater because:", "water carries sound", "water is a vacuum|sound can't travel in water|their ears are closed", "A swimmer hears underwater because {}."]],
    [["القطار القادم يُسمع من القضبان قبل الهواء لأن:", "الصوت أسرع في الصلب", "الهواء أسرع|القضبان صامتة|الصوت لا ينتقل في الحديد", "يُسمع القطار من القضبان أولًا لأن {}."], ["A coming train is heard through the rails first because:", "sound is faster in solids", "air is faster|rails are silent|sound can't move in iron", "A train is heard through the rails first because {}."]],
    [["الوسط الأبطأ في نقل الصوت من هذه:", "الهواء", "الحديد|الخشب|الماء", "أبطأ وسط لنقل الصوت هنا {}."], ["The slowest medium for sound here:", "air", "iron|wood|water", "The slowest medium here is {}."]],
    [["الطرق على باب خشبي نسمعه في الغرفة المجاورة لأن الصوت:", "ينتقل في الخشب والهواء", "يتوقف عند الباب|ينتقل في الفراغ فقط|يتحول لضوء", "نسمع الطرق لأن الصوت {}."], ["We hear knocking on a wooden door in the next room because sound:", "travels through wood and air", "stops at the door|only travels in a vacuum|turns into light", "We hear the knocking because sound {}."]]
  ], [
    [["الوسط", "مادة ينتقل فيها الصوت"], ["medium", "a material sound travels through"]],
    [["الفراغ", "مكان خالٍ من المادة لا ينتقل فيه الصوت"], ["vacuum", "empty space where sound can't travel"]],
    [["السماعة الطبية", "أداة لسماع دقات القلب"], ["stethoscope", "a tool to hear the heartbeat"]],
    [["مادة صلبة", "مثل الخشب والحديد وتنقل الصوت بسرعة"], ["solid", "like wood or iron; carries sound fast"]],
    [["امتصاص الصوت", "تقليل الصوت بالستائر والسجاد"], ["sound absorption", "reducing sound with curtains and carpets"]]
  ]);
})();
