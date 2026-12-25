/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p5-sci-1-1":"صفحة ٦","p5-scie-1-1":"Page 6"};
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
/* p5 science + science_en - chapter 1 (built by tools/sciasm5.ps1) */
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
  const CH = 1;
  // ===== 1-1 الهيكل العظمي ووظائفه =====
  lesson(1, {
    ar: { title: "الهيكل العظمي ووظائفه", intro: "داخل جسمك أكثر من 200 عظمة تكوّن معًا الهيكل العظمي، وهو الذي يعطيك شكلك ويحمي أعضاءك! 🦴",
      sections: [{ icon: "🦴", h: "وظائف الهيكل العظمي", html: "<ul><li><b>يدعم الجسم</b> ويعطيه شكله.</li><li><b>يحمي الأعضاء</b>: الجمجمة تحمي المخ، والقفص الصدري يحمي القلب والرئتين، والعمود الفقري يحمي الحبل الشوكي.</li><li><b>يساعد على الحركة</b> مع العضلات.</li><li>يصنع <b>خلايا الدم</b> داخل نخاع العظم.</li></ul>" },
        { icon: "🔗", h: "المفاصل", html: "<p>المفصل مكان التقاء عظمتين. منها <b>مفصل الكرة والحق</b> في الكتف والفخذ (يتحرك في كل الاتجاهات)، و<b>المفصل الرزّي</b> في الكوع والركبة (يتحرك كالباب)، و<b>مفاصل ثابتة</b> بين عظام الجمجمة.</p><p>العظام تحتاج إلى <b>الكالسيوم</b> (من اللبن والجبن) وإلى <b>فيتامين د</b> (من أشعة الشمس) لتكون قوية.</p>" }] },
    en: { title: "The skeleton and its functions", intro: "Inside your body there are more than 200 bones that together form your skeleton. It gives you shape and protects your organs! 🦴",
      sections: [{ icon: "🦴", h: "Jobs of the skeleton", html: "<ul><li>It <b>supports the body</b> and gives it shape.</li><li>It <b>protects organs</b>: the skull protects the brain, the rib cage protects the heart and lungs, and the backbone protects the spinal cord.</li><li>It helps us <b>move</b>, together with muscles.</li><li>It makes <b>blood cells</b> inside the bone marrow.</li></ul>" },
        { icon: "🔗", h: "Joints", html: "<p>A joint is where two bones meet. There are <b>ball-and-socket joints</b> in the shoulder and hip (move in all directions), <b>hinge joints</b> in the elbow and knee (move like a door), and <b>fixed joints</b> between the skull bones.</p><p>Bones need <b>calcium</b> (from milk and cheese) and <b>vitamin D</b> (from sunlight) to stay strong.</p>" }] }
  }, [
    [["عدد عظام جسم الإنسان البالغ تقريبًا:", "206 عظمات", "50 عظمة|1000 عظمة|12 عظمة", "في جسم الإنسان البالغ تقريبًا {}."], ["About how many bones does an adult have?", "206 bones", "50 bones|1000 bones|12 bones", "An adult has about {}."]],
    [["العظام التي تحمي المخ:", "الجمجمة", "القفص الصدري|عظمة الفخذ|الحوض", "تحمي {} المخ."], ["The bones that protect the brain:", "the skull", "the rib cage|the thigh bone|the pelvis", "The brain is protected by {}."]],
    [["يحمي القلب والرئتين:", "القفص الصدري", "الجمجمة|عظام القدم|الفك", "يحمي {} القلب والرئتين."], ["The heart and lungs are protected by:", "the rib cage", "the skull|the foot bones|the jaw", "The heart and lungs are protected by {}."]],
    [["يحمي العمود الفقري:", "الحبل الشوكي", "المعدة|العينين|الأذنين", "يحمي العمود الفقري {}."], ["The backbone protects:", "the spinal cord", "the stomach|the eyes|the ears", "The backbone protects {}."]],
    [["أطول عظمة في جسم الإنسان:", "عظمة الفخذ", "عظمة الأذن|الضلع|عظمة الإصبع", "أطول عظمة في الجسم هي {}."], ["The longest bone in the body:", "the thigh bone (femur)", "an ear bone|a rib|a finger bone", "The longest bone in the body is {}."]],
    [["أصغر عظمة في جسم الإنسان توجد في:", "الأذن", "القدم|الظهر|الصدر", "أصغر عظمة في الجسم توجد في {}."], ["The smallest bone in the body is in the:", "ear", "foot|back|chest", "The smallest bone in the body is in the {}."]],
    [["مكان التقاء عظمتين يسمى:", "المفصل", "العضلة|الوتر|الجلد", "مكان التقاء عظمتين يسمى {}."], ["The place where two bones meet is a:", "joint", "muscle|tendon|skin", "The place where two bones meet is a {}."]],
    [["مفصل الكتف من نوع:", "الكرة والحق", "الرزّي|الثابت|المنزلق فقط", "مفصل الكتف من نوع {}."], ["The shoulder joint is a:", "ball-and-socket joint", "hinge joint|fixed joint|gliding joint only", "The shoulder joint is a {}."]],
    [["مفصل الكوع والركبة من نوع:", "الرزّي", "الكرة والحق|الثابت|الدوار", "مفصل الكوع من النوع {}."], ["The elbow and knee are:", "hinge joints", "ball-and-socket joints|fixed joints|pivot joints", "The elbow and knee are {}."]],
    [["المفاصل بين عظام الجمجمة:", "ثابتة لا تتحرك", "تتحرك في كل اتجاه|تتحرك كالباب|تدور", "المفاصل بين عظام الجمجمة {}."], ["The joints between skull bones are:", "fixed and do not move", "moving in all directions|moving like a door|turning", "The joints between skull bones are {}."]],
    [["يتحرك مفصل الركبة مثل:", "الباب", "الكرة|العجلة|المروحة", "يتحرك مفصل الركبة مثل {}."], ["The knee joint moves like a:", "door", "ball|wheel|fan", "The knee joint moves like a {}."]],
    [["تُصنع خلايا الدم داخل:", "نخاع العظم", "الجلد|الشعر|الأظافر", "تُصنع خلايا الدم داخل {}."], ["Blood cells are made inside the:", "bone marrow", "skin|hair|nails", "Blood cells are made inside the {}."]],
    [["معدن يقوّي العظام ونجده في اللبن:", "الكالسيوم", "الحديد|الذهب|الألومنيوم", "يقوّي {} العظام ونجده في اللبن."], ["A mineral in milk that makes bones strong:", "calcium", "iron|gold|aluminum", "{} in milk makes bones strong."]],
    [["فيتامين نحصل عليه من أشعة الشمس ويفيد العظام:", "فيتامين د", "فيتامين ج|فيتامين أ|فيتامين ب", "نحصل على {} من أشعة الشمس."], ["A vitamin we get from sunlight that helps bones:", "vitamin D", "vitamin C|vitamin A|vitamin B", "We get {} from sunlight."]],
    [["من وظائف الهيكل العظمي:", "إعطاء الجسم شكله", "هضم الطعام|تنقية الدم|التنفس", "من وظائف الهيكل العظمي {}."], ["One job of the skeleton is:", "giving the body its shape", "digesting food|cleaning blood|breathing", "One job of the skeleton is {}."]],
    [["يتكون العمود الفقري من عظام صغيرة تسمى:", "الفقرات", "الضلوع|المفاصل|الأوتار", "يتكون العمود الفقري من {}."], ["The backbone is made of small bones called:", "vertebrae", "ribs|joints|tendons", "The backbone is made of {}."]],
    [["الجلوس بطريقة صحيحة يحافظ على:", "استقامة العمود الفقري", "لون العينين|طول الشعر|حجم الأذن", "الجلوس الصحيح يحافظ على {}."], ["Sitting properly keeps your:", "backbone straight", "eye color|hair long|ears big", "Sitting properly keeps your {}."]],
    [["عظام الطفل مقارنة بعظام الكبار:", "أكثر مرونة", "أكثر صلابة دائمًا|غير موجودة|من الحديد", "عظام الطفل {}."], ["Compared to adults, a child's bones are:", "more flexible", "always harder|missing|made of iron", "A child's bones are {}."]],
    [["الصورة التي يستخدمها الطبيب لرؤية العظام:", "صورة الأشعة السينية", "صورة فوتوغرافية عادية|رسم بالألوان|خريطة", "يرى الطبيب العظام في {}."], ["To see bones, a doctor uses:", "an X-ray", "an ordinary photo|a color drawing|a map", "A doctor sees bones in {}."]],
    [["مفصل يسمح بالحركة في كل الاتجاهات يوجد في:", "الفخذ", "الكوع|الجمجمة|الركبة", "يوجد مفصل الكرة والحق في {}."], ["A joint that moves in all directions is in the:", "hip", "elbow|skull|knee", "A ball-and-socket joint is in the {}."]],
    [["إذا انكسرت عظمة يضعها الطبيب في:", "جبيرة", "ثلاجة|ماء ساخن|كيس بلاستيك", "توضع العظمة المكسورة في {}."], ["A broken bone is held still in a:", "cast", "fridge|hot water|plastic bag", "A broken bone is held still in a {}."]],
    [["لحماية العظام عند ركوب الدراجة نلبس:", "خوذة", "نظارة شمس|ساعة|قبعة صوف", "نلبس {} عند ركوب الدراجة."], ["To protect bones when cycling we wear a:", "helmet", "pair of sunglasses|watch|wool hat", "We wear a {} when cycling."]]
  ], [
    [["الهيكل العظمي", "مجموعة عظام الجسم التي تدعمه وتحميه"], ["skeleton", "all the bones that support and protect the body"]],
    [["المفصل", "مكان التقاء عظمتين"], ["joint", "where two bones meet"]],
    [["الجمجمة", "عظام تحمي المخ"], ["skull", "bones that protect the brain"]],
    [["القفص الصدري", "ضلوع تحمي القلب والرئتين"], ["rib cage", "ribs that protect the heart and lungs"]],
    [["نخاع العظم", "مادة داخل العظام تصنع خلايا الدم"], ["bone marrow", "material inside bones that makes blood cells"]]
  ]);

  // ===== 1-2 العضلات والحركة =====
  lesson(2, {
    ar: { title: "العضلات والحركة", intro: "كل حركة تقوم بها — من الجري إلى الابتسام — تقوم بها عضلاتك! 💪",
      sections: [{ icon: "💪", h: "أنواع العضلات", html: "<ul><li><b>عضلات إرادية (هيكلية)</b>: متصلة بالعظام ونحركها بإرادتنا، مثل عضلات الذراع والساق.</li><li><b>عضلات لا إرادية (ملساء)</b>: في جدار المعدة والأمعاء، تعمل دون أن نتحكم فيها.</li><li><b>عضلة القلب</b>: تنقبض باستمرار طوال الحياة لتضخ الدم.</li></ul>" },
        { icon: "🔁", h: "كيف تتحرك العظام؟", html: "<p>العضلة <b>تنقبض</b> (تقصر) فتسحب العظمة، ولا تستطيع أن تدفعها، لذلك تعمل العضلات <b>في أزواج</b>: عند ثني الذراع تنقبض العضلة <b>ذات الرأسين</b> وتنبسط <b>ذات الثلاثة رؤوس</b>، والعكس عند فرد الذراع.</p><p>تتصل العضلة بالعظمة عن طريق <b>الوتر</b>.</p>" }] },
    en: { title: "Muscles and movement", intro: "Every move you make — from running to smiling — is done by your muscles! 💪",
      sections: [{ icon: "💪", h: "Kinds of muscles", html: "<ul><li><b>Voluntary (skeletal) muscles</b>: attached to bones and moved when we choose, like arm and leg muscles.</li><li><b>Involuntary (smooth) muscles</b>: in the walls of the stomach and intestines; they work without our control.</li><li><b>Heart muscle</b>: contracts all life long to pump blood.</li></ul>" },
        { icon: "🔁", h: "How do bones move?", html: "<p>A muscle <b>contracts</b> (gets shorter) and pulls a bone; it cannot push. So muscles work <b>in pairs</b>: when you bend your arm the <b>biceps</b> contracts and the <b>triceps</b> relaxes, and the opposite when you straighten it.</p><p>A muscle is joined to a bone by a <b>tendon</b>.</p>" }] }
  }, [
    [["عضلات الذراع والساق عضلات:", "إرادية", "لا إرادية|قلبية|غير موجودة", "عضلات الذراع والساق {}."], ["Arm and leg muscles are:", "voluntary", "involuntary|heart muscles|missing", "Arm and leg muscles are {}."]],
    [["عضلات المعدة والأمعاء عضلات:", "لا إرادية", "إرادية|عظمية|هيكلية", "عضلات المعدة {}."], ["Stomach and intestine muscles are:", "involuntary", "voluntary|bony|skeletal", "Stomach muscles are {}."]],
    [["العضلة التي تضخ الدم طوال الحياة:", "عضلة القلب", "عضلة الذراع|عضلة الساق|عضلة الوجه", "تضخ {} الدم طوال الحياة."], ["The muscle that pumps blood all life long:", "the heart muscle", "an arm muscle|a leg muscle|a face muscle", "{} pumps blood all life long."]],
    [["عندما تنقبض العضلة فإنها:", "تقصر وتسحب العظمة", "تطول وتدفع العظمة|تختفي|تتحول إلى عظمة", "عندما تنقبض العضلة {}."], ["When a muscle contracts it:", "gets shorter and pulls the bone", "gets longer and pushes the bone|disappears|turns into bone", "When a muscle contracts it {}."]],
    [["العضلة تستطيع أن:", "تسحب فقط", "تدفع فقط|تسحب وتدفع|لا تسحب ولا تدفع", "العضلة تستطيع أن {}."], ["A muscle can only:", "pull", "push|push and pull|do nothing", "A muscle can only {}."]],
    [["لذلك تعمل العضلات الهيكلية في:", "أزواج", "مجموعات من عشرة|وحدها دائمًا|الليل فقط", "تعمل العضلات الهيكلية في {}."], ["So skeletal muscles work in:", "pairs", "groups of ten|alone always|the night only", "Skeletal muscles work in {}."]],
    [["عند ثني الذراع تنقبض العضلة:", "ذات الرأسين", "ذات الثلاثة رؤوس|عضلة الساق|عضلة البطن", "عند ثني الذراع تنقبض العضلة {}."], ["When you bend your arm, this contracts:", "the biceps", "the triceps|the calf|the stomach muscle", "When you bend your arm {} contracts."]],
    [["عند فرد الذراع تنقبض العضلة:", "ذات الثلاثة رؤوس", "ذات الرأسين|عضلة القلب|عضلة الرقبة", "عند فرد الذراع تنقبض العضلة {}."], ["When you straighten your arm, this contracts:", "the triceps", "the biceps|the heart|the neck muscle", "When you straighten your arm {} contracts."]],
    [["يربط العضلة بالعظمة:", "الوتر", "المفصل|الجلد|العصب", "يربط {} العضلة بالعظمة."], ["A muscle is joined to a bone by a:", "tendon", "joint|skin|nerve", "A muscle is joined to a bone by a {}."]],
    [["الوتر الكبير خلف كعب القدم يسمى:", "وتر أخيل", "وتر الكتف|وتر الأذن|وتر الأنف", "الوتر خلف الكعب يسمى {}."], ["The big tendon behind the heel is the:", "Achilles tendon", "shoulder tendon|ear tendon|nose tendon", "The tendon behind the heel is the {}."]],
    [["العضلات الإرادية تتصل بـ:", "العظام", "المعدة|القلب|الأمعاء", "تتصل العضلات الإرادية ب{}."], ["Voluntary muscles are attached to:", "bones", "the stomach|the heart|the intestines", "Voluntary muscles are attached to {}."]],
    [["نحتاج للعضلات أيضًا عندما:", "نبتسم ونتكلم", "ننام فقط|نتوقف عن كل شيء|نغمض أعيننا فقط", "نحتاج للعضلات عندما {}."], ["We also use muscles when we:", "smile and talk", "only sleep|stop everything|only shut our eyes", "We use muscles when we {}."]],
    [["الرياضة المنتظمة تجعل العضلات:", "أقوى", "أضعف|تختفي|تتحول لدهون", "الرياضة المنتظمة تجعل العضلات {}."], ["Regular exercise makes muscles:", "stronger", "weaker|vanish|turn into fat", "Regular exercise makes muscles {}."]],
    [["غذاء يبني العضلات:", "البروتين مثل البيض والفول", "الحلوى فقط|المياه الغازية|الشيبسي", "يبني {} العضلات."], ["Food that builds muscles:", "protein like eggs and beans", "only sweets|soda|chips", "{} builds muscles."]],
    [["قبل ممارسة الرياضة يجب:", "عمل الإحماء", "النوم مباشرة|الأكل الكثير|الجري بأقصى سرعة فورًا", "قبل الرياضة يجب {}."], ["Before exercise we should:", "warm up", "go to sleep|eat a lot|sprint right away", "Before exercise we should {}."]],
    [["الألم الذي يصيب العضلة فجأة ويجعلها مشدودة:", "التقلص (الشد العضلي)", "الكسر|البرد|الحساسية", "الشد المفاجئ في العضلة يسمى {}."], ["A sudden painful tightening of a muscle is a:", "cramp", "fracture|cold|allergy", "A sudden painful tightening is a {}."]],
    [["الجهاز الذي يتعاون مع العضلات للحركة:", "الجهاز الهيكلي", "الجهاز الهضمي|جهاز التبول|الجلد فقط", "يتعاون {} مع العضلات للحركة."], ["The system that works with muscles to move:", "the skeletal system", "the digestive system|the urinary system|only the skin", "{} works with muscles to move."]],
    [["العضلة التي تعمل دون توقف حتى أثناء النوم:", "القلب", "الذراع|الساق|الأصابع", "يعمل {} حتى أثناء النوم."], ["The muscle that keeps working even in sleep:", "the heart", "the arm|the leg|the fingers", "{} keeps working even in sleep."]],
    [["عندما تنقبض العضلة ذات الرأسين فإن ذات الثلاثة رؤوس:", "تنبسط", "تنقبض أيضًا|تنكسر|تختفي", "عند انقباض ذات الرأسين، ذات الثلاثة رؤوس {}."], ["When the biceps contracts, the triceps:", "relaxes", "contracts too|breaks|disappears", "When the biceps contracts, the triceps {}."]],
    [["عدد عضلات جسم الإنسان تقريبًا:", "أكثر من 600 عضلة", "10 عضلات|50 عضلة|عضلة واحدة", "في جسم الإنسان {}."], ["About how many muscles are in the human body?", "more than 600", "10|50|one", "The human body has {} muscles."]],
    [["نحمي العضلات من الإصابة بـ:", "الإحماء وعدم الإجهاد", "حمل أشياء ثقيلة جدًا|السهر|الجلوس طوال اليوم", "نحمي العضلات ب{}."], ["We protect muscles from injury by:", "warming up and not overdoing it", "lifting very heavy things|staying up late|sitting all day", "We protect muscles by {}."]],
    [["عضلات الوجه تساعدنا على:", "التعبير عن مشاعرنا", "هضم الطعام|ضخ الدم|تنقية الهواء", "تساعدنا عضلات الوجه على {}."], ["Face muscles help us:", "show our feelings", "digest food|pump blood|clean the air", "Face muscles help us {}."]]
  ], [
    [["العضلة الإرادية", "عضلة نحركها بإرادتنا"], ["voluntary muscle", "a muscle we move when we choose"]],
    [["العضلة اللاإرادية", "عضلة تعمل دون تحكمنا"], ["involuntary muscle", "a muscle that works without our control"]],
    [["الانقباض", "قصر العضلة لتسحب العظمة"], ["contraction", "a muscle getting shorter to pull a bone"]],
    [["الوتر", "نسيج قوي يربط العضلة بالعظمة"], ["tendon", "strong tissue joining a muscle to a bone"]],
    [["عضلة القلب", "عضلة تضخ الدم باستمرار"], ["heart muscle", "a muscle that pumps blood all the time"]]
  ]);
})();
