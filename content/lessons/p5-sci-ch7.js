/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-7-1":"صفحة ٧٣","p5-scie-7-1":"Page 73","p5-sci-7-2":"صفحة ٧٤","p5-scie-7-2":"Page 74"};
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
/* p5 science + science_en - chapter 7 (built by tools/sciasm5.ps1) */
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
  const CH = 7;
  // ===== 7-1 حيوانات تلد وحيوانات تبيض =====
  lesson(1, {
    ar: { title: "حيوانات تلد وحيوانات تبيض", intro: "كل الحيوانات تتكاثر لتحافظ على نوعها، لكن بعضها يلد صغارًا وبعضها يضع بيضًا! 🐄🐔",
      sections: [{ icon: "🐄", h: "حيوانات تلد", html: "<p>تلد صغارًا تشبهها وترضعها اللبن، وهي <b>الثدييات</b>: القطة، البقرة، الأرنب، الحوت، الدلفين، الخفاش والإنسان.</p>" },
        { icon: "🥚", h: "حيوانات تبيض", html: "<ul><li><b>الطيور</b>: الدجاجة والحمامة والنعامة، تحضن البيض حتى يفقس.</li><li><b>الزواحف</b>: السلحفاة والتمساح والثعبان.</li><li><b>الأسماك</b> و<b>البرمائيات</b> مثل الضفدع: تضع بيضًا كثيرًا في الماء.</li><li><b>الحشرات</b>: الفراشة والنحلة والذبابة.</li></ul><p>بيض الطيور له <b>قشرة صلبة</b>، وبيض الضفادع والأسماك <b>هلامي</b>.</p>" }] },
    en: { title: "Animals that give birth and animals that lay eggs", intro: "All animals reproduce to keep their kind going — but some give birth to babies and some lay eggs! 🐄🐔",
      sections: [{ icon: "🐄", h: "Animals that give birth", html: "<p>They give birth to young that look like them and feed them milk. These are <b>mammals</b>: cats, cows, rabbits, whales, dolphins, bats and people.</p>" },
        { icon: "🥚", h: "Animals that lay eggs", html: "<ul><li><b>Birds</b>: hens, pigeons and ostriches sit on their eggs until they hatch.</li><li><b>Reptiles</b>: turtles, crocodiles and snakes.</li><li><b>Fish</b> and <b>amphibians</b> like frogs lay many eggs in water.</li><li><b>Insects</b>: butterflies, bees and flies.</li></ul><p>Bird eggs have a <b>hard shell</b>; frog and fish eggs are <b>jelly-like</b>.</p>" }] }
  }, [
    [["الحيوانات التي تلد وترضع صغارها تسمى:", "الثدييات", "الطيور|الزواحف|الحشرات", "الحيوانات التي ترضع صغارها تسمى {}."], ["Animals that give birth and feed their young milk are:", "mammals", "birds|reptiles|insects", "Animals that feed their young milk are {}."]],
    [["حيوان يلد:", "البقرة", "الدجاجة|السلحفاة|الفراشة", "{} تلد صغارها."], ["An animal that gives birth:", "the cow", "the hen|the turtle|the butterfly", "{} gives birth to its young."]],
    [["حيوان يبيض:", "الدجاجة", "القطة|الحصان|الأرنب", "{} تبيض."], ["An animal that lays eggs:", "the hen", "the cat|the horse|the rabbit", "{} lays eggs."]],
    [["حيوان يعيش في الماء لكنه يلد ويرضع:", "الحوت", "سمكة البلطي|السلطعون|قنديل البحر", "{} يعيش في الماء لكنه يلد."], ["A sea animal that gives birth and feeds milk:", "the whale", "the tilapia fish|the crab|the jellyfish", "{} lives in water but gives birth."]],
    [["حيوان يطير لكنه يلد ويرضع:", "الخفاش", "الحمامة|النسر|العصفور", "{} يطير لكنه يلد."], ["A flying animal that gives birth:", "the bat", "the pigeon|the eagle|the sparrow", "{} flies but gives birth."]],
    [["تحتضن الدجاجة بيضها حتى:", "يفقس", "يتجمد|يذوب|يكبر حجمه", "تحتضن الدجاجة بيضها حتى {}."], ["A hen sits on her eggs until they:", "hatch", "freeze|melt|get bigger", "A hen sits on her eggs until they {}."]],
    [["خروج الصغير من البيضة يسمى:", "الفقس", "الولادة|الإنبات|التلقيح", "خروج الصغير من البيضة يسمى {}."], ["A baby coming out of an egg is called:", "hatching", "birth|germination|pollination", "A baby coming out of an egg is {}."]],
    [["بيض الطيور له:", "قشرة صلبة", "غلاف هلامي|لا غلاف|غلاف من الشعر", "بيض الطيور له {}."], ["Bird eggs have a:", "hard shell", "jelly coat|no covering|hairy coat", "Bird eggs have a {}."]],
    [["بيض الضفادع:", "هلامي في الماء", "له قشرة صلبة|في عش على شجرة|في الرمل الساخن فقط", "بيض الضفادع {}."], ["Frog eggs are:", "jelly-like in water", "hard-shelled|in a tree nest|only in hot sand", "Frog eggs are {}."]],
    [["تضع السلحفاة البحرية بيضها في:", "الرمل على الشاطئ", "عش على شجرة|داخل الماء العميق|جحر في الجبل", "تضع السلحفاة بيضها في {}."], ["A sea turtle lays her eggs in:", "the sand on the beach", "a tree nest|deep water|a mountain hole", "A sea turtle lays eggs in {}."]],
    [["التمساح من الحيوانات التي:", "تبيض", "تلد|ترضع|لا تتكاثر", "التمساح من الحيوانات التي {}."], ["A crocodile is an animal that:", "lays eggs", "gives birth|feeds milk|does not reproduce", "A crocodile {}."]],
    [["الأسماك تضع بيضًا كثيرًا لأن:", "كثيرًا منه يؤكل أو يضيع", "البيض كبير جدًا|لا تحب صغارها|الماء يصنع البيض", "تضع الأسماك بيضًا كثيرًا لأن {}."], ["Fish lay many eggs because:", "many get eaten or lost", "eggs are very big|they don't like young|water makes eggs", "Fish lay many eggs because {}."]],
    [["الثدييات تتغذى صغارها على:", "لبن الأم", "الحشرات فقط|البذور|الرحيق", "تتغذى صغار الثدييات على {}."], ["Young mammals feed on:", "mother's milk", "only insects|seeds|nectar", "Young mammals feed on {}."]],
    [["جسم الثدييات غالبًا مغطى بـ:", "الشعر أو الفرو", "الريش|الحراشف|الأصداف", "جسم الثدييات مغطى ب{}."], ["A mammal's body is usually covered in:", "hair or fur", "feathers|scales|shells", "A mammal's body is covered in {}."]],
    [["جسم الطيور مغطى بـ:", "الريش", "الفرو|الحراشف|الجلد العاري", "جسم الطيور مغطى ب{}."], ["A bird's body is covered in:", "feathers", "fur|scales|bare skin", "A bird's body is covered in {}."]],
    [["تبني الطيور لبيضها:", "عشًا", "جحرًا تحت الماء|قوقعة|خلية شمع", "تبني الطيور لبيضها {}."], ["Birds build this for their eggs:", "a nest", "an underwater burrow|a shell|a wax hive", "Birds build {} for their eggs."]],
    [["أكبر بيضة طائر في العالم بيضة:", "النعامة", "الحمامة|العصفور|البطة", "أكبر بيضة طائر هي بيضة {}."], ["The biggest bird egg in the world is the egg of the:", "ostrich", "pigeon|sparrow|duck", "The biggest bird egg is from the {}."]],
    [["الإنسان من:", "الثدييات", "الطيور|الزواحف|البرمائيات", "الإنسان من {}."], ["Humans are:", "mammals", "birds|reptiles|amphibians", "Humans are {}."]],
    [["الدلفين:", "يلد ويرضع صغيره", "يبيض في الماء|يبيض على الشاطئ|لا يتكاثر", "الدلفين {}."], ["A dolphin:", "gives birth and feeds milk", "lays eggs in water|lays eggs on the beach|does not reproduce", "A dolphin {}."]],
    [["الثعبان من الحيوانات التي غالبًا:", "تبيض", "ترضع|تلد صغارًا بفرو|تطير", "الثعبان غالبًا {}."], ["A snake usually:", "lays eggs", "feeds milk|gives birth to furry young|flies", "A snake usually {}."]],
    [["يتكاثر الحيوان لكي:", "يحافظ على نوعه من الانقراض", "يغير لونه|يهاجر|ينام", "يتكاثر الحيوان لكي {}."], ["Animals reproduce to:", "keep their kind from dying out", "change color|migrate|sleep", "Animals reproduce to {}."]],
    [["الفراشة والنحلة من الحشرات، وهي:", "تبيض", "تلد|ترضع|لا تتكاثر", "الحشرات {}."], ["Butterflies and bees are insects, and they:", "lay eggs", "give birth|feed milk|do not reproduce", "Insects {}."]]
  ], [
    [["الثدييات", "حيوانات تلد وترضع صغارها"], ["mammals", "animals that give birth and feed milk"]],
    [["الفقس", "خروج الصغير من البيضة"], ["hatching", "a baby coming out of an egg"]],
    [["التكاثر", "إنتاج كائنات جديدة من النوع نفسه"], ["reproduction", "making new living things of the same kind"]],
    [["الحضانة", "تدفئة البيض حتى يفقس"], ["incubation", "keeping eggs warm until they hatch"]],
    [["الزواحف", "حيوانات تزحف وجلدها حراشف وأغلبها يبيض"], ["reptiles", "scaly crawling animals that mostly lay eggs"]]
  ]);

  // ===== 7-2 دورات حياة الحيوانات =====
  lesson(2, {
    ar: { title: "دورات حياة الحيوانات", intro: "هل تعلم أن الفراشة الجميلة كانت يومًا يرقة زاحفة؟ هذه هي دورة الحياة! 🐛🦋",
      sections: [{ icon: "🦋", h: "التحول الكامل", html: "<p>دورة حياة الفراشة: <b>بيضة ← يرقة ← عذراء (شرنقة) ← حشرة كاملة</b>. الصغير لا يشبه أبويه. ومثلها الذبابة والنحلة.</p>" },
        { icon: "🐸", h: "دورات أخرى", html: "<ul><li><b>الضفدع</b>: بيضة ← أبو ذنيبة (يتنفس بالخياشيم) ← ضفدع صغير بأرجل ← ضفدع بالغ (يتنفس بالرئتين).</li><li><b>الجراد والصرصور</b> (تحول ناقص): بيضة ← حورية ← حشرة كاملة.</li><li><b>الدجاجة</b>: بيضة ← كتكوت ← دجاجة.</li><li><b>الثدييات</b>: مولود ← صغير ← بالغ، والصغير يشبه أبويه.</li></ul>" }] },
    en: { title: "Animal life cycles", intro: "Did you know a beautiful butterfly was once a crawling caterpillar? That's a life cycle! 🐛🦋",
      sections: [{ icon: "🦋", h: "Complete metamorphosis", html: "<p>A butterfly's life cycle: <b>egg → larva (caterpillar) → pupa (chrysalis) → adult</b>. The young do not look like the parents. Flies and bees are similar.</p>" },
        { icon: "🐸", h: "Other cycles", html: "<ul><li><b>Frog</b>: egg → tadpole (breathes with gills) → froglet with legs → adult frog (breathes with lungs).</li><li><b>Grasshopper and cockroach</b> (incomplete metamorphosis): egg → nymph → adult.</li><li><b>Hen</b>: egg → chick → hen.</li><li><b>Mammals</b>: newborn → young → adult; the young look like the parents.</li></ul>" }] }
  }, [
    [["المراحل التي يمر بها الكائن من بدايته حتى يصبح بالغًا تسمى:", "دورة الحياة", "دورة الماء|السلسلة الغذائية|الهجرة", "المراحل من البداية حتى البلوغ تسمى {}."], ["The stages from birth to adult are the:", "life cycle", "water cycle|food chain|migration", "The stages from birth to adult are the {}."]],
    [["أول مرحلة في دورة حياة الفراشة:", "البيضة", "اليرقة|العذراء|الفراشة", "أول مرحلة في حياة الفراشة {}."], ["The first stage of a butterfly's life:", "the egg", "the larva|the pupa|the adult", "The first stage of a butterfly is {}."]],
    [["المرحلة التي تخرج من بيضة الفراشة:", "اليرقة", "العذراء|الحورية|أبو ذنيبة", "يخرج من بيضة الفراشة {}."], ["What hatches from a butterfly egg:", "a larva (caterpillar)", "a pupa|a nymph|a tadpole", "{} hatches from a butterfly egg."]],
    [["اليرقة تقضي معظم وقتها في:", "الأكل والنمو", "الطيران|وضع البيض|النوم داخل الماء", "اليرقة تقضي وقتها في {}."], ["A caterpillar spends most of its time:", "eating and growing", "flying|laying eggs|sleeping underwater", "A caterpillar spends its time {}."]],
    [["المرحلة التي تكون فيها الفراشة داخل شرنقة:", "العذراء", "اليرقة|البيضة|الحورية", "داخل الشرنقة تكون {}."], ["The stage inside a chrysalis:", "the pupa", "the larva|the egg|the nymph", "Inside the chrysalis is {}."]],
    [["دورة حياة الفراشة تسمى:", "تحولًا كاملًا", "تحولًا ناقصًا|بدون تحول|دورة الماء", "دورة حياة الفراشة {}."], ["A butterfly's life cycle is called:", "complete metamorphosis", "incomplete metamorphosis|no change|the water cycle", "A butterfly's life cycle is {}."]],
    [["دورة حياة الجراد تسمى:", "تحولًا ناقصًا", "تحولًا كاملًا|دورة الماء|ولادة مباشرة", "دورة حياة الجراد {}."], ["A grasshopper's life cycle is:", "incomplete metamorphosis", "complete metamorphosis|the water cycle|live birth", "A grasshopper's life cycle is {}."]],
    [["صغير الجراد الذي يشبه أبويه لكن بلا أجنحة كاملة:", "الحورية", "اليرقة|العذراء|أبو ذنيبة", "يسمى صغير الجراد {}."], ["A young grasshopper without full wings is a:", "nymph", "larva|pupa|tadpole", "A young grasshopper is a {}."]],
    [["صغير الضفدع يسمى:", "أبو ذنيبة", "اليرقة|الكتكوت|الحورية", "صغير الضفدع يسمى {}."], ["A young frog is called a:", "tadpole", "larva|chick|nymph", "A young frog is a {}."]],
    [["يتنفس أبو ذنيبة بـ:", "الخياشيم", "الرئتين|الجلد فقط|الأنف", "يتنفس أبو ذنيبة ب{}."], ["A tadpole breathes with:", "gills", "lungs|only skin|a nose", "A tadpole breathes with {}."]],
    [["يتنفس الضفدع البالغ بـ:", "الرئتين والجلد", "الخياشيم فقط|الريش|الذيل", "يتنفس الضفدع البالغ ب{}."], ["An adult frog breathes with:", "lungs and skin", "only gills|feathers|its tail", "An adult frog breathes with {}."]],
    [["أثناء نمو أبي ذنيبة:", "تظهر الأرجل ويختفي الذيل", "تظهر الأجنحة|يكبر الذيل فقط|يصبح سمكة", "أثناء نمو أبي ذنيبة {}."], ["As a tadpole grows:", "legs appear and the tail disappears", "wings appear|only the tail grows|it becomes a fish", "As a tadpole grows {}."]],
    [["يخرج من بيضة الدجاجة:", "كتكوت", "يرقة|أبو ذنيبة|حورية", "يخرج من بيضة الدجاجة {}."], ["What hatches from a hen's egg:", "a chick", "a larva|a tadpole|a nymph", "{} hatches from a hen's egg."]],
    [["تستغرق بيضة الدجاجة حتى تفقس حوالي:", "21 يومًا", "يومين|سنة|ساعة واحدة", "تفقس بيضة الدجاجة بعد {}."], ["A hen's egg takes about this long to hatch:", "21 days", "2 days|a year|1 hour", "A hen's egg hatches after about {}."]],
    [["صغار الثدييات:", "تشبه آباءها", "لا تشبه آباءها أبدًا|تمر بمرحلة عذراء|تتنفس بالخياشيم", "صغار الثدييات {}."], ["Young mammals:", "look like their parents", "never look like parents|have a pupa stage|breathe with gills", "Young mammals {}."]],
    [["الحشرة التي تمر بتحول كامل مثل الفراشة:", "الذبابة", "الجراد|الصرصور|الإنسان", "تمر {} بتحول كامل."], ["An insect with complete metamorphosis like the butterfly:", "the fly", "the grasshopper|the cockroach|a human", "{} has complete metamorphosis."]],
    [["الحشرة التي تمر بتحول ناقص:", "الصرصور", "الفراشة|النحلة|البعوضة", "يمر {} بتحول ناقص."], ["An insect with incomplete metamorphosis:", "the cockroach", "the butterfly|the bee|the mosquito", "{} has incomplete metamorphosis."]],
    [["تضع الفراشة بيضها على:", "أوراق النبات", "الصخور الساخنة|الماء المالح|ظهور الحيوانات", "تضع الفراشة بيضها على {}."], ["A butterfly lays its eggs on:", "plant leaves", "hot rocks|salt water|animals' backs", "A butterfly lays eggs on {}."]],
    [["تُسمى دورة حياة لأنها:", "تتكرر من جيل إلى جيل", "تحدث مرة واحدة فقط|ليس لها بداية|تحدث للنبات فقط", "تسمى دورة لأنها {}."], ["It is called a cycle because it:", "repeats from generation to generation", "happens only once|has no start|is only for plants", "It is called a cycle because it {}."]],
    [["الضفدع من:", "البرمائيات", "الثدييات|الطيور|الحشرات", "الضفدع من {}."], ["A frog is an:", "amphibian", "mammal|bird|insect", "A frog is an {}."]],
    [["البرمائيات تعيش:", "في الماء وعلى اليابسة", "في الماء فقط دائمًا|في الهواء|تحت الأرض فقط", "تعيش البرمائيات {}."], ["Amphibians live:", "in water and on land", "only in water always|in the air|only underground", "Amphibians live {}."]],
    [["ترتيب دورة حياة الضفدع:", "بيضة ← أبو ذنيبة ← ضفدع صغير ← ضفدع بالغ", "بيضة ← يرقة ← عذراء ← ضفدع|ضفدع ← كتكوت ← بيضة|أبو ذنيبة ← بيضة ← ضفدع بالغ ← يرقة", "ترتيب حياة الضفدع: {}."], ["The order of a frog's life cycle:", "egg → tadpole → froglet → adult frog", "egg → larva → pupa → frog|frog → chick → egg|tadpole → egg → adult → larva", "A frog's life cycle: {}."]]
  ], [
    [["دورة الحياة", "مراحل نمو الكائن من البداية حتى البلوغ"], ["life cycle", "the stages of growth from start to adult"]],
    [["اليرقة", "المرحلة الثانية في حياة الفراشة"], ["larva", "the second stage of a butterfly's life"]],
    [["العذراء", "مرحلة داخل الشرنقة"], ["pupa", "the stage inside a chrysalis"]],
    [["أبو ذنيبة", "صغير الضفدع"], ["tadpole", "a young frog"]],
    [["الحورية", "صغير الحشرة في التحول الناقص"], ["nymph", "a young insect in incomplete metamorphosis"]]
  ]);
})();
