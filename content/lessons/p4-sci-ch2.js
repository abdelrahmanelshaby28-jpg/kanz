/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-2-1":"صفحة ٢٦","p4-sci-2-2":"صفحة ٢٩"};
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
/* p4 science + science_en - chapter 2 (built by tools/sciasm.ps1) */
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
  const CH = 2;
  // ===== 2-1 تركيب جسم الحشرة =====
  lesson(1, {
    ar: { title: "تركيب جسم الحشرة", intro: "النملة والنحلة والفراشة والجرادة كلها حشرات! لكل حشرة جسم من ثلاثة أجزاء وست أرجل. 🐜",
      sections: [{ icon: "🐜", h: "أجزاء جسم الحشرة البالغة", html: "<ol><li><b>الرأس</b>: فيه العينان وقرنا الاستشعار وأجزاء الفم.</li><li><b>الصدر</b>: تتصل به 3 أزواج من الأرجل (6 أرجل) والأجنحة إن وُجدت.</li><li><b>البطن</b>: الجزء الأخير، وفيه فتحات التنفس.</li></ol>" },
        { icon: "📡", h: "قرنا الاستشعار والعيون", html: "<p>قرنا الاستشعار تشمّ بهما الحشرة وتتحسس ما حولها. وكثير من الحشرات لها <b>عيون مركبة</b> من عدسات كثيرة. والحشرة ليس لها عمود فقري، ويغطي جسمها هيكل خارجي صلب.</p>" },
        { icon: "🕷️", h: "هل العنكبوت حشرة؟", html: "<p>لا! العنكبوت جسمه جزءان وله <b>8 أرجل</b> وليس له قرنا استشعار، لذلك ليس حشرة.</p>" }] },
    en: { title: "Body structure of insects", intro: "Ants, bees, butterflies and locusts are all insects! Every insect has a body with three parts and six legs. 🐜",
      sections: [{ icon: "🐜", h: "Parts of an adult insect", html: "<ol><li><b>Head</b>: eyes, antennae and mouthparts.</li><li><b>Thorax</b>: 3 pairs of legs (6 legs) and wings if it has them.</li><li><b>Abdomen</b>: the last part, with breathing holes.</li></ol>" },
        { icon: "📡", h: "Antennae and eyes", html: "<p>Insects smell and feel with their antennae. Many insects have <b>compound eyes</b> made of many lenses. Insects have no backbone; a hard outer skeleton covers the body.</p>" },
        { icon: "🕷️", h: "Is a spider an insect?", html: "<p>No! A spider has 2 body parts, <b>8 legs</b> and no antennae, so it is not an insect.</p>" }] }
  }, [
    [["عدد أجزاء جسم الحشرة:", "ثلاثة", "اثنان|أربعة|خمسة", "جسم الحشرة يتكون من {} أجزاء."], ["An insect's body has how many parts?", "three", "two|four|five", "An insect's body has {} parts."]],
    [["أجزاء جسم الحشرة بالترتيب:", "الرأس والصدر والبطن", "الرأس والذيل والأجنحة|الصدر والذيل فقط|الرأس والبطن فقط", "أجزاء جسم الحشرة: {}."], ["The parts of an insect in order:", "head, thorax and abdomen", "head, tail and wings|thorax and tail only|head and abdomen only", "The parts of an insect are {}."]],
    [["عدد أرجل الحشرة:", "ست أرجل", "ثماني أرجل|أربع أرجل|عشر أرجل", "للحشرة {}."], ["How many legs does an insect have?", "six", "eight|four|ten", "An insect has {} legs."]],
    [["تتصل الأرجل في الحشرة بـ:", "الصدر", "الرأس|البطن|قرني الاستشعار", "تتصل أرجل الحشرة ب{}."], ["An insect's legs are attached to the:", "thorax", "head|abdomen|antennae", "An insect's legs are attached to the {}."]],
    [["تتصل الأجنحة في الحشرة بـ:", "الصدر", "البطن|الرأس|الأرجل", "تتصل أجنحة الحشرة ب{}."], ["An insect's wings are attached to the:", "thorax", "abdomen|head|legs", "An insect's wings are attached to the {}."]],
    [["توجد العينان وقرنا الاستشعار في:", "الرأس", "الصدر|البطن|الأجنحة", "توجد العينان وقرنا الاستشعار في {}."], ["Eyes and antennae are on the:", "head", "thorax|abdomen|wings", "Eyes and antennae are on the {}."]],
    [["تستخدم الحشرة قرني الاستشعار في:", "الشم والإحساس بما حولها", "الطيران|المشي|حمل الطعام", "تستخدم الحشرة قرني الاستشعار في {}."], ["Insects use antennae to:", "smell and feel around them", "fly|walk|carry food", "Insects use antennae to {}."]],
    [["العين المكونة من عدسات كثيرة تسمى:", "العين المركبة", "العين البسيطة|المنظار|العدسة المكبرة", "العين المكونة من عدسات كثيرة تسمى {}."], ["An eye made of many lenses is called:", "a compound eye", "a simple eye|a telescope|a hand lens", "An eye made of many lenses is called {}."]],
    [["يغطي جسم الحشرة:", "هيكل خارجي صلب", "ريش|فرو|قشور سمك", "يغطي جسم الحشرة {}."], ["An insect's body is covered by:", "a hard outer skeleton", "feathers|fur|fish scales", "An insect's body is covered by {}."]],
    [["الحشرات:", "ليس لها عمود فقري", "لها عمود فقري|لها عظام كبيرة|لها ريش", "الحشرات {}."], ["Insects:", "have no backbone", "have a backbone|have big bones|have feathers", "Insects {}."]],
    [["أي هذه حشرة؟", "النحلة", "العنكبوت|الدودة|القطة", "{} حشرة."], ["Which is an insect?", "a bee", "a spider|a worm|a cat", "{} is an insect."]],
    [["العنكبوت ليس حشرة لأن له:", "ثماني أرجل وجزأين", "ست أرجل|ثلاثة أجزاء|جناحين", "العنكبوت ليس حشرة لأن له {}."], ["A spider is not an insect because it has:", "eight legs and two body parts", "six legs|three body parts|two wings", "A spider is not an insect because it has {}."]],
    [["عدد أزواج أرجل الحشرة:", "ثلاثة أزواج", "زوجان|أربعة أزواج|خمسة أزواج", "للحشرة {} من الأرجل."], ["How many pairs of legs does an insect have?", "three pairs", "two pairs|four pairs|five pairs", "An insect has {} of legs."]],
    [["تتنفس الحشرة من خلال فتحات في:", "البطن", "الرأس فقط|الأجنحة|قرني الاستشعار", "تتنفس الحشرة من فتحات في {}."], ["Insects breathe through small holes in the:", "abdomen", "head only|wings|antennae", "Insects breathe through holes in the {}."]],
    [["الحشرة التي تصنع العسل:", "النحلة", "الذبابة|البعوضة|الجرادة", "{} تصنع العسل."], ["The insect that makes honey:", "the bee", "the fly|the mosquito|the locust", "{} makes honey."]],
    [["الحشرة التي تنقل الأمراض وتحطّ على الطعام:", "الذبابة", "الفراشة|النحلة|الخنفساء الملونة", "{} تنقل الأمراض."], ["The insect that lands on food and spreads germs:", "the housefly", "the butterfly|the bee|the ladybird", "{} spreads germs."]],
    [["تعيش النمل في مجموعات داخل:", "مستعمرة", "عش طائر|بحيرة|خلية نحل", "يعيش النمل في {}."], ["Ants live together in a:", "colony", "bird's nest|lake|beehive", "Ants live together in a {}."]],
    [["الحشرة التي تهاجم المحاصيل في أسراب كبيرة:", "الجراد", "النحل|الفراش|اليعسوب", "{} يهاجم المحاصيل في أسراب."], ["The insect that attacks crops in huge swarms:", "the locust", "the bee|the butterfly|the dragonfly", "{} attacks crops in swarms."]],
    [["من الحشرات النافعة:", "النحلة لأنها تنقل حبوب اللقاح", "البعوضة|الذبابة|الجراد", "من الحشرات النافعة {}."], ["A useful insect is:", "the bee, because it carries pollen", "the mosquito|the housefly|the locust", "A useful insect is {}."]],
    [["أجزاء فم الفراشة على شكل:", "خرطوم لامتصاص الرحيق", "أسنان حادة|منقار|مخالب", "فم الفراشة على شكل {}."], ["A butterfly's mouthpart is a:", "tube to suck nectar", "set of sharp teeth|beak|claw", "A butterfly's mouthpart is a {}."]],
    [["عدد أجنحة النحلة:", "أربعة أجنحة", "جناحان|ستة أجنحة|ليس لها أجنحة", "للنحلة {}."], ["How many wings does a bee have?", "four", "two|six|none", "A bee has {} wings."]],
    [["الخنفساء:", "حشرة لها ست أرجل", "عنكبوت|دودة|طائر صغير", "الخنفساء {}."], ["A beetle is:", "an insect with six legs", "a spider|a worm|a small bird", "A beetle is {}."]]
  ], [
    [["الرأس", "الجزء الأول من جسم الحشرة"], ["head", "the first part of an insect's body"]],
    [["الصدر", "الجزء الأوسط الذي تتصل به الأرجل والأجنحة"], ["thorax", "the middle part with the legs and wings"]],
    [["البطن", "الجزء الأخير من جسم الحشرة"], ["abdomen", "the last part of an insect's body"]],
    [["قرنا الاستشعار", "عضوان للشم والإحساس"], ["antennae", "feelers for smelling and touching"]],
    [["العين المركبة", "عين من عدسات كثيرة"], ["compound eye", "an eye made of many lenses"]]
  ]);

  // ===== 2-2 نمو الحشرات والتحول =====
  lesson(2, {
    ar: { title: "نمو الحشرات والتحول", intro: "هل تصدق أن الدودة الصغيرة تصبح فراشة جميلة؟ هذا هو التحول! 🐛➡️🦋",
      sections: [{ icon: "🦋", h: "التحول الكامل (الفراشة)", html: "<p>4 أطوار: <b>البيضة</b> ← <b>اليرقة</b> (دودة تأكل كثيرًا) ← <b>العذراء</b> (داخل شرنقة) ← <b>الحشرة الكاملة</b>.</p><p>مثل: الفراشة، النحلة، الذبابة، الخنفساء.</p>" },
        { icon: "🦗", h: "التحول الناقص (الجرادة)", html: "<p>3 أطوار: <b>البيضة</b> ← <b>الحورية</b> (تشبه الحشرة الكاملة لكن بلا أجنحة كاملة) ← <b>الحشرة الكاملة</b>.</p><p>مثل: الجرادة، الصرصور.</p>" },
        { icon: "🔁", h: "دورة الحياة", html: "<p>دورة الحياة هي المراحل التي يمر بها الكائن من بداية حياته حتى يكبر ويتكاثر، ثم تتكرر من جديد. والحشرة تنسلخ (تغيّر جلدها) لتكبر.</p>" }] },
    en: { title: "Growth and metamorphosis of insects", intro: "Can you believe a small caterpillar becomes a beautiful butterfly? That is metamorphosis! 🐛➡️🦋",
      sections: [{ icon: "🦋", h: "Complete metamorphosis (butterfly)", html: "<p>4 stages: <b>egg</b> → <b>larva</b> (a caterpillar that eats a lot) → <b>pupa</b> (inside a cocoon/chrysalis) → <b>adult</b>.</p><p>Examples: butterfly, bee, housefly, beetle.</p>" },
        { icon: "🦗", h: "Incomplete metamorphosis (locust)", html: "<p>3 stages: <b>egg</b> → <b>nymph</b> (looks like the adult but without full wings) → <b>adult</b>.</p><p>Examples: locust, cockroach.</p>" },
        { icon: "🔁", h: "Life cycle", html: "<p>A life cycle is the stages an organism goes through from the start of its life until it grows up and reproduces, and then it repeats. Insects molt (shed their skin) to grow.</p>" }] }
  }, [
    [["أطوار التحول الكامل:", "بيضة، يرقة، عذراء، حشرة كاملة", "بيضة، حورية، حشرة كاملة|يرقة، بيضة، حشرة|عذراء، بيضة، يرقة", "أطوار التحول الكامل: {}."], ["The stages of complete metamorphosis:", "egg, larva, pupa, adult", "egg, nymph, adult|larva, egg, adult|pupa, egg, larva", "Complete metamorphosis: {}."]],
    [["أطوار التحول الناقص:", "بيضة، حورية، حشرة كاملة", "بيضة، يرقة، عذراء، حشرة كاملة|يرقة، عذراء|بيضة، عذراء", "أطوار التحول الناقص: {}."], ["The stages of incomplete metamorphosis:", "egg, nymph, adult", "egg, larva, pupa, adult|larva, pupa|egg, pupa", "Incomplete metamorphosis: {}."]],
    [["عدد أطوار التحول الكامل:", "أربعة", "ثلاثة|اثنان|خمسة", "للتحول الكامل {} أطوار."], ["How many stages in complete metamorphosis?", "four", "three|two|five", "Complete metamorphosis has {} stages."]],
    [["عدد أطوار التحول الناقص:", "ثلاثة", "أربعة|اثنان|ستة", "للتحول الناقص {} أطوار."], ["How many stages in incomplete metamorphosis?", "three", "four|two|six", "Incomplete metamorphosis has {} stages."]],
    [["الطور الذي يشبه الدودة ويأكل كثيرًا:", "اليرقة", "العذراء|البيضة|الحورية", "الطور الذي يشبه الدودة هو {}."], ["The worm-like stage that eats a lot:", "the larva", "the pupa|the egg|the nymph", "The worm-like stage is {}."]],
    [["الطور الذي لا يتغذى ويكون داخل شرنقة:", "العذراء", "اليرقة|الحورية|الحشرة الكاملة", "الطور الذي يكون داخل الشرنقة هو {}."], ["The stage inside a cocoon that does not eat:", "the pupa", "the larva|the nymph|the adult", "The stage inside a cocoon is {}."]],
    [["الحورية تشبه الحشرة الكاملة لكن:", "بدون أجنحة كاملة", "لها ثماني أرجل|تعيش في البحر|ليس لها رأس", "الحورية تشبه الحشرة الكاملة لكن {}."], ["A nymph looks like the adult but:", "without full wings", "with eight legs|lives in the sea|has no head", "A nymph looks like the adult but {}."]],
    [["تمر الفراشة بتحول:", "كامل", "ناقص|بدون تحول|نصفي", "تمر الفراشة بتحول {}."], ["A butterfly goes through:", "complete metamorphosis", "incomplete metamorphosis|no change|half change", "A butterfly goes through {}."]],
    [["تمر الجرادة بتحول:", "ناقص", "كامل|بدون أطوار|من أربعة أطوار", "تمر الجرادة بتحول {}."], ["A locust goes through:", "incomplete metamorphosis", "complete metamorphosis|no stages|four stages", "A locust goes through {}."]],
    [["أول طور في حياة الحشرة:", "البيضة", "الحشرة الكاملة|العذراء|اليرقة", "أول طور في حياة الحشرة {}."], ["The first stage of an insect's life:", "the egg", "the adult|the pupa|the larva", "The first stage of an insect's life is {}."]],
    [["تضع الفراشة بيضها عادة على:", "أوراق النبات", "الصخور الجافة|الماء المالح|الرمال الحارة", "تضع الفراشة بيضها على {}."], ["A butterfly usually lays eggs on:", "plant leaves", "dry rocks|salt water|hot sand", "A butterfly lays eggs on {}."]],
    [["تغيير الحشرة لجلدها الخارجي لتكبر يسمى:", "الانسلاخ", "التكاثر|التنفس|التمويه", "تغيير الحشرة لجلدها لتكبر يسمى {}."], ["When an insect sheds its outer skin to grow, it is:", "molting", "reproducing|breathing|camouflage", "Shedding skin to grow is called {}."]],
    [["المراحل التي يمر بها الكائن من البيضة حتى يكبر ويتكاثر تسمى:", "دورة الحياة", "سلسلة الغذاء|التصنيف|الموطن", "المراحل من البيضة حتى التكاثر تسمى {}."], ["The stages from egg to adult that repeat are a:", "life cycle", "food chain|classification|habitat", "The stages from egg to adult form a {}."]],
    [["يرقة الفراشة تسمى أيضًا:", "دودة الفراشة (اليسروع)", "الحورية|العذراء|البالغة", "يرقة الفراشة تسمى {}."], ["A butterfly larva is also called a:", "caterpillar", "nymph|pupa|adult", "A butterfly larva is called a {}."]],
    [["دودة القز تصنع خيوط:", "الحرير", "القطن|الصوف|الكتان", "تصنع دودة القز خيوط {}."], ["The silkworm makes threads of:", "silk", "cotton|wool|linen", "The silkworm makes threads of {}."]],
    [["الطور الذي يخرج من الشرنقة:", "الحشرة الكاملة", "البيضة|اليرقة|الحورية", "يخرج من الشرنقة {}."], ["What comes out of the cocoon?", "the adult insect", "the egg|the larva|the nymph", "{} comes out of the cocoon."]],
    [["الصرصور يمر بتحول:", "ناقص", "كامل|من خمسة أطوار|لا يتغير", "الصرصور يمر بتحول {}."], ["A cockroach goes through:", "incomplete metamorphosis", "complete metamorphosis|five stages|no change", "A cockroach goes through {}."]],
    [["النحلة تمر بتحول:", "كامل", "ناقص|بدون أطوار|من طورين", "تمر النحلة بتحول {}."], ["A bee goes through:", "complete metamorphosis", "incomplete metamorphosis|no stages|two stages", "A bee goes through {}."]],
    [["يرقة البعوض تعيش في:", "الماء الراكد", "الصحراء|الثلج|الهواء", "تعيش يرقة البعوض في {}."], ["Mosquito larvae live in:", "still water", "the desert|snow|the air", "Mosquito larvae live in {}."]],
    [["نقلل البعوض بـ:", "التخلص من الماء الراكد", "زيادة البرك|ترك القمامة|فتح النوافذ ليلًا", "نقلل البعوض ب{}."], ["We reduce mosquitoes by:", "removing still water", "making more ponds|leaving trash|opening windows at night", "We reduce mosquitoes by {}."]],
    [["الطور الأكثر أكلًا في التحول الكامل:", "اليرقة", "العذراء|البيضة|لا يوجد", "أكثر الأطوار أكلًا {}."], ["The stage that eats the most in complete metamorphosis:", "the larva", "the pupa|the egg|none", "The stage that eats the most is {}."]],
    [["بعد أن تكبر الحشرة الكاملة:", "تضع البيض فتبدأ دورة جديدة", "تعود يرقة|تصبح عنكبوتًا|تتوقف الحياة", "بعد أن تكبر الحشرة الكاملة {}."], ["After the adult insect grows up, it:", "lays eggs and a new cycle starts", "turns back into a larva|becomes a spider|stops living", "After it grows up, the adult insect {}."]]
  ], [
    [["التحول", "تغيّر شكل الحشرة أثناء نموها"], ["metamorphosis", "the change in an insect's form as it grows"]],
    [["اليرقة", "طور يشبه الدودة يأكل كثيرًا"], ["larva", "a worm-like stage that eats a lot"]],
    [["العذراء", "طور ساكن داخل شرنقة"], ["pupa", "a resting stage inside a cocoon"]],
    [["الحورية", "صغير يشبه الحشرة الكاملة بلا أجنحة"], ["nymph", "a young insect like the adult without wings"]],
    [["الانسلاخ", "تغيير الجلد الخارجي للنمو"], ["molting", "shedding the outer skin to grow"]]
  ]);
})();
