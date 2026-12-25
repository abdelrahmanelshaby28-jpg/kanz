/* m1 (prep 1) science + science_en - unit 2 (built by tools/sciasm7.ps1) */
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
      const id = (L ? "m1-scie-" : "m1-sci-") + CH + "-" + n, d = L ? D.en : D.ar;
      seed = hash(id);
      registerLesson({ id, lang: L ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
        terms: K.map(k => ({ t: k[L][0], d: k[L][1] })), levels: build(F, K, L) });
    });
  }
  const CH = 2;
  // ===== 2-1 القوة الكهربية =====
  lesson(1, {
    ar: { title: "القوة الكهربية", intro: "لماذا يجذب البالون المدلوك شعرك؟ إنها القوة الكهربية بين الشحنات! ⚡🎈",
      sections: [{ icon: "⚡", h: "الشحنات", html: "<ul><li>توجد شحنات <b>موجبة</b> و<b>سالبة</b>.</li><li>الشحنات <b>المتشابهة تتنافر</b>، و<b>المختلفة تتجاذب</b>.</li><li>عند دلك ساق بلاستيكية بقطعة صوف تنتقل الإلكترونات فتصبح إحداهما سالبة والأخرى موجبة (التكهرب بالدلك).</li></ul>" },
        { icon: "🌩️", h: "الكهربية الساكنة", html: "<p>تراكم الشحنات على سطح الجسم يسمى <b>الكهربية الساكنة</b>، ومن أمثلتها <b>البرق</b>. نكشف عن الشحنة بـ<b>الكشاف الكهربي</b>. تزداد القوة الكهربية بزيادة الشحنات وتقل بزيادة المسافة بينها. نحمي المباني من البرق بـ<b>مانعة الصواعق</b>.</p><p class=\"pg\">📄 صفحة ٣٣</p>" }] },
    en: { title: "Electric force", intro: "Why does a rubbed balloon pull your hair? It's the electric force between charges! ⚡🎈",
      sections: [{ icon: "⚡", h: "Charges", html: "<ul><li>There are <b>positive</b> and <b>negative</b> charges.</li><li><b>Like charges repel</b>; <b>unlike charges attract</b>.</li><li>Rubbing a plastic rod with wool moves electrons, so one becomes negative and the other positive (charging by friction).</li></ul>" },
        { icon: "🌩️", h: "Static electricity", html: "<p>Charge building up on a surface is <b>static electricity</b>; <b>lightning</b> is an example. We detect charge with an <b>electroscope</b>. The force gets stronger with more charge and weaker with more distance. A <b>lightning conductor</b> protects buildings.</p><p class=\"pg\">📄 Page 33</p>" }] }
  }, [
    [["الشحنات المتشابهة:", "تتنافر", "تتجاذب|لا تتأثر|تختفي", "الشحنات المتشابهة {}."], ["Like charges:", "repel", "attract|are not affected|vanish", "Like charges {}."]],
    [["الشحنات المختلفة:", "تتجاذب", "تتنافر|تتعادل دائمًا|تختفي", "الشحنات المختلفة {}."], ["Unlike charges:", "attract", "repel|always cancel|vanish", "Unlike charges {}."]],
    [["الجسيمات التي تنتقل عند دلك جسمين:", "الإلكترونات", "البروتونات|النيوترونات|الأنوية", "تنتقل {} عند الدلك."], ["The particles that move when two objects are rubbed:", "electrons", "protons|neutrons|nuclei", "{} move when rubbing."]],
    [["الجسم الذي يكتسب إلكترونات يصبح:", "سالب الشحنة", "موجب الشحنة|متعادلًا|مغناطيسًا", "الجسم الذي يكتسب إلكترونات {}."], ["An object that gains electrons becomes:", "negatively charged", "positively charged|neutral|a magnet", "Gaining electrons makes it {}."]],
    [["الجسم الذي يفقد إلكترونات يصبح:", "موجب الشحنة", "سالب الشحنة|متعادلًا|أثقل", "الجسم الذي يفقد إلكترونات {}."], ["An object that loses electrons becomes:", "positively charged", "negatively charged|neutral|heavier", "Losing electrons makes it {}."]],
    [["تراكم الشحنات على سطح الجسم يسمى:", "الكهربية الساكنة", "التيار الكهربي|المغناطيسية|الجاذبية", "تراكم الشحنات يسمى {}."], ["Charge building up on a surface is:", "static electricity", "electric current|magnetism|gravity", "Charge building up is {}."]],
    [["من أمثلة الكهربية الساكنة في الطبيعة:", "البرق", "قوس قزح|المد والجزر|الزلازل", "{} من أمثلة الكهربية الساكنة."], ["A natural example of static electricity:", "lightning", "a rainbow|tides|earthquakes", "{} is static electricity."]],
    [["الأداة التي نكشف بها عن الشحنة:", "الكشاف الكهربي", "البوصلة|الترمومتر|الميزان", "نكشف عن الشحنة ب{}."], ["The device that detects electric charge:", "electroscope", "compass|thermometer|balance", "An {} detects charge."]],
    [["نحمي المباني العالية من البرق بـ:", "مانعة الصواعق", "المغناطيس|الزجاج|المروحة", "نحمي المباني ب{}."], ["Tall buildings are protected from lightning by a:", "lightning conductor", "magnet|glass sheet|fan", "Buildings are protected by a {}."]],
    [["كلما زادت المسافة بين شحنتين فإن القوة الكهربية:", "تقل", "تزيد|لا تتغير|تنعدم فورًا", "بزيادة المسافة القوة الكهربية {}."], ["As the distance between two charges increases, the force:", "decreases", "increases|stays the same|vanishes at once", "More distance means the force {}."]],
    [["كلما زادت كمية الشحنة فإن القوة الكهربية:", "تزيد", "تقل|لا تتغير|تنعدم", "بزيادة الشحنة القوة {}."], ["With more charge the electric force:", "increases", "decreases|stays the same|vanishes", "More charge means the force {}."]],
    [["البالون المدلوك يجذب قصاصات الورق لأنه:", "مشحون", "مغناطيسي|ثقيل|ساخن", "البالون يجذب الورق لأنه {}."], ["A rubbed balloon picks up paper because it is:", "charged", "magnetic|heavy|hot", "The balloon is {}."]],
    [["الشحنة الكهربية للإلكترون:", "سالبة", "موجبة|متعادلة|متغيرة", "شحنة الإلكترون {}."], ["The charge of an electron is:", "negative", "positive|neutral|changing", "An electron's charge is {}."]],
    [["الشحنة الكهربية للبروتون:", "موجبة", "سالبة|متعادلة|لا شيء", "شحنة البروتون {}."], ["The charge of a proton is:", "positive", "negative|neutral|nothing", "A proton's charge is {}."]],
    [["الجسم المتعادل كهربيًا يكون فيه:", "البروتونات = الإلكترونات", "الإلكترونات أكثر|البروتونات أكثر|لا إلكترونات", "الجسم المتعادل {}."], ["A neutral object has:", "protons = electrons", "more electrons|more protons|no electrons", "A neutral object has {}."]],
    [["الشرارة التي نشعر بها عند لمس مقبض باب معدني بعد المشي على سجادة سببها:", "تفريغ الكهربية الساكنة", "المغناطيسية|الجاذبية|الحرارة", "الشرارة سببها {}."], ["The spark you feel touching a metal handle after walking on carpet is caused by:", "static discharge", "magnetism|gravity|heat", "The spark is {}."]],
    [["القوة الكهربية من القوى التي تؤثر:", "عن بعد", "باللمس فقط|في الفضاء فقط|بلا تأثير", "القوة الكهربية تؤثر {}."], ["The electric force acts:", "at a distance", "only by touching|only in space|not at all", "The electric force acts {}."]],
    [["المواد التي تسمح بمرور الكهرباء:", "الموصلات", "العوازل|الأخشاب|البلاستيك", "{} تسمح بمرور الكهرباء."], ["Materials that let electricity flow:", "conductors", "insulators|woods|plastics", "{} let electricity flow."]],
    [["المواد التي لا تسمح بمرور الكهرباء:", "العوازل", "الموصلات|النحاس|الحديد", "{} لا تسمح بمرور الكهرباء."], ["Materials that do not let electricity flow:", "insulators", "conductors|copper|iron", "{} block electricity."]],
    [["من المواد الموصلة للكهرباء:", "النحاس", "المطاط|الخشب الجاف|الزجاج", "{} موصل للكهرباء."], ["A good conductor of electricity:", "copper", "rubber|dry wood|glass", "{} conducts electricity."]],
    [["يحدث البرق بسبب:", "تفريغ الشحنات بين السحب والأرض", "حرارة الشمس|اصطدام الطيور|حركة الرياح فقط", "يحدث البرق بسبب {}."], ["Lightning happens because of:", "charges discharging between clouds and ground", "the Sun's heat|birds crashing|only wind", "Lightning is caused by {}."]],
    [["أثناء العاصفة الرعدية يجب:", "الابتعاد عن الأشجار العالية", "الوقوف تحت شجرة|السباحة|الصعود فوق السطح", "أثناء العاصفة يجب {}."], ["During a thunderstorm you should:", "stay away from tall trees", "stand under a tree|go swimming|climb onto the roof", "In a storm you should {}."]]
  ], [
    [["الشحنة الكهربية", "خاصية للمادة تكون موجبة أو سالبة"], ["electric charge", "a property of matter, positive or negative"]],
    [["الكهربية الساكنة", "تراكم الشحنات على سطح جسم"], ["static electricity", "charge built up on a surface"]],
    [["الكشاف الكهربي", "أداة للكشف عن الشحنة"], ["electroscope", "a device that detects charge"]],
    [["الموصل", "مادة تسمح بمرور الكهرباء"], ["conductor", "a material that lets electricity flow"]],
    [["العازل", "مادة لا تسمح بمرور الكهرباء"], ["insulator", "a material that blocks electricity"]]
  ]);

  // ===== 2-2 القوة المغناطيسية =====
  lesson(2, {
    ar: { title: "القوة المغناطيسية", intro: "المغناطيس يجذب الحديد ويشير إلى الشمال! هيا نكتشف القوة المغناطيسية. 🧲🧭",
      sections: [{ icon: "🧲", h: "المغناطيس", html: "<ul><li>لكل مغناطيس قطبان: <b>شمالي</b> و<b>جنوبي</b>، وتتركز قوة الجذب عندهما.</li><li>الأقطاب المتشابهة تتنافر، والمختلفة تتجاذب.</li><li>يجذب المغناطيس المواد <b>المغناطيسية</b> مثل الحديد والنيكل والكوبالت، ولا يجذب الخشب والبلاستيك والنحاس.</li></ul>" },
        { icon: "🧭", h: "المجال المغناطيسي", html: "<p>المنطقة حول المغناطيس التي تظهر فيها قوته تسمى <b>المجال المغناطيسي</b>، ونراها بـ<b>برادة الحديد</b>. الأرض مغناطيس كبير، لذلك تشير <b>البوصلة</b> إلى الشمال. يمكن صنع مغناطيس كهربي بلف سلك حول مسمار حديد وتوصيله ببطارية.</p><p class=\"pg\">📄 صفحة ٤١</p>" }] },
    en: { title: "Magnetic force", intro: "A magnet pulls iron and points north! Let's explore magnetic force. 🧲🧭",
      sections: [{ icon: "🧲", h: "Magnets", html: "<ul><li>Every magnet has two poles: <b>north</b> and <b>south</b>, where its pull is strongest.</li><li>Like poles repel; unlike poles attract.</li><li>Magnets attract <b>magnetic</b> materials like iron, nickel and cobalt, but not wood, plastic or copper.</li></ul>" },
        { icon: "🧭", h: "The magnetic field", html: "<p>The area around a magnet where its force acts is the <b>magnetic field</b>; iron filings show it. Earth is a giant magnet, so a <b>compass</b> points north. Wrapping wire around an iron nail and connecting a battery makes an electromagnet.</p><p class=\"pg\">📄 Page 41</p>" }] }
  }, [
    [["عدد أقطاب المغناطيس:", "قطبان", "قطب واحد|ثلاثة أقطاب|أربعة أقطاب", "للمغناطيس {}."], ["The number of poles on a magnet:", "two", "one|three|four", "A magnet has {} poles."]],
    [["القطبان المتشابهان:", "يتنافران", "يتجاذبان|لا يتأثران|يندمجان", "القطبان المتشابهان {}."], ["Like poles:", "repel", "attract|are not affected|merge", "Like poles {}."]],
    [["القطبان المختلفان:", "يتجاذبان", "يتنافران|يختفيان|لا يتأثران", "القطبان المختلفان {}."], ["Unlike poles:", "attract", "repel|vanish|are not affected", "Unlike poles {}."]],
    [["تتركز قوة المغناطيس عند:", "القطبين", "المنتصف|كل الأماكن بالتساوي|لا مكان", "تتركز قوة المغناطيس عند {}."], ["A magnet's force is strongest at its:", "poles", "middle|everywhere equally|nowhere", "The force is strongest at the {}."]],
    [["من المواد المغناطيسية:", "الحديد", "الخشب|البلاستيك|النحاس", "{} مادة مغناطيسية."], ["A magnetic material:", "iron", "wood|plastic|copper", "{} is magnetic."]],
    [["من المواد غير المغناطيسية:", "النحاس", "الحديد|النيكل|الكوبالت", "{} مادة غير مغناطيسية."], ["A non-magnetic material:", "copper", "iron|nickel|cobalt", "{} is not magnetic."]],
    [["المنطقة حول المغناطيس التي تظهر فيها قوته:", "المجال المغناطيسي", "المجال الكهربي|الغلاف الجوي|النواة", "المنطقة حول المغناطيس تسمى {}."], ["The area around a magnet where its force acts:", "the magnetic field", "the electric field|the atmosphere|the nucleus", "This area is {}."]],
    [["نرى خطوط المجال المغناطيسي باستخدام:", "برادة الحديد", "الملح|الرمل|السكر", "نرى خطوط المجال ب{}."], ["We can see magnetic field lines with:", "iron filings", "salt|sand|sugar", "We see field lines with {}."]],
    [["تشير البوصلة إلى الشمال لأن:", "الأرض مغناطيس كبير", "الشمس تجذبها|الرياح تحركها|القمر يجذبها", "تشير البوصلة للشمال لأن {}."], ["A compass points north because:", "Earth is a giant magnet", "the Sun pulls it|the wind moves it|the Moon pulls it", "A compass points north because {}."]],
    [["الأداة التي تحدد الاتجاهات بالمغناطيس:", "البوصلة", "الترمومتر|الميكروسكوب|الكشاف الكهربي", "{} تحدد الاتجاهات."], ["The device that finds directions with a magnet:", "compass", "thermometer|microscope|electroscope", "A {} finds directions."]],
    [["نصنع مغناطيسًا كهربيًا بلف سلك حول:", "مسمار حديد ثم توصيله ببطارية", "قطعة خشب|كوب بلاستيك|ورقة", "نصنع المغناطيس الكهربي بلف سلك حول {}."], ["An electromagnet is made by wrapping wire around:", "an iron nail connected to a battery", "a piece of wood|a plastic cup|paper", "Wrap wire around {}."]],
    [["تزداد قوة المغناطيس الكهربي بزيادة:", "عدد لفات السلك", "طول المسمار الخشبي|لون السلك|الرطوبة", "تزداد القوة بزيادة {}."], ["An electromagnet gets stronger with more:", "turns of wire", "wooden length|wire colour|humidity", "It gets stronger with more {}."]],
    [["يفقد المغناطيس الكهربي مغناطيسيته عند:", "فصل التيار", "زيادة اللفات|زيادة التيار|تبريده", "يفقد مغناطيسيته عند {}."], ["An electromagnet loses its magnetism when:", "the current is switched off", "more turns are added|the current increases|it is cooled", "It loses magnetism when {}."]],
    [["من استخدامات المغناطيس:", "رفع الخردة الحديدية", "تبريد الطعام|الإضاءة فقط|تنقية الماء", "من استخدامات المغناطيس {}."], ["A use of magnets:", "lifting scrap iron", "cooling food|only lighting|cleaning water", "Magnets are used for {}."]],
    [["القطب الشمالي للبوصلة يتجه نحو:", "الشمال الجغرافي", "الجنوب|الشرق|الغرب", "قطب البوصلة الشمالي يتجه نحو {}."], ["A compass's north pole points to:", "geographic north", "south|east|west", "It points to {}."]],
    [["المغناطيس يجذب مسمار الحديد:", "عن بعد دون لمس", "باللمس فقط|في الماء فقط|ليلًا فقط", "يجذب المغناطيس المسمار {}."], ["A magnet pulls an iron nail:", "from a distance without touching", "only by touching|only in water|only at night", "A magnet pulls a nail {}."]],
    [["عند كسر مغناطيس إلى نصفين نحصل على:", "مغناطيسين كل منهما بقطبين", "قطب شمالي فقط|قطب جنوبي فقط|حديد عادي", "عند كسر المغناطيس نحصل على {}."], ["Breaking a magnet in half gives:", "two magnets, each with two poles", "a north pole only|a south pole only|ordinary iron", "Breaking a magnet gives {}."]],
    [["المغناطيس الذي يفقد مغناطيسيته بسرعة:", "المغناطيس المؤقت", "المغناطيس الدائم|الأرض|القمر", "{} يفقد مغناطيسيته بسرعة."], ["A magnet that soon loses its magnetism:", "a temporary magnet", "a permanent magnet|Earth|the Moon", "{} soon loses magnetism."]],
    [["خطوط المجال المغناطيسي تخرج من:", "القطب الشمالي إلى الجنوبي", "الجنوبي إلى الشمالي|المنتصف|لا تخرج", "خطوط المجال تخرج من {}."], ["Magnetic field lines go from:", "the north pole to the south pole", "south to north|the middle|nowhere", "Field lines go from {}."]],
    [["تزداد قوة المغناطيس الكهربي بزيادة:", "شدة التيار", "طول السلك البلاستيكي|عدد الألوان|حجم البطارية الخارجي فقط", "تزداد قوته بزيادة {}."], ["An electromagnet gets stronger with a bigger:", "current", "plastic wire length|number of colours|outside battery size", "A bigger {} makes it stronger."]],
    [["القطار المغناطيسي يطفو فوق القضبان بسبب:", "التنافر المغناطيسي", "الجاذبية|الرياح|البخار", "يطفو القطار بسبب {}."], ["A maglev train floats above its track because of:", "magnetic repulsion", "gravity|wind|steam", "It floats because of {}."]],
    [["الطيور المهاجرة تستعين بـ:", "المجال المغناطيسي للأرض", "خرائط ورقية|الهواتف|إشارات المرور", "تستعين الطيور ب{}."], ["Migrating birds use:", "Earth's magnetic field", "paper maps|phones|traffic lights", "Birds use {}."]]
  ], [
    [["المغناطيس", "جسم يجذب المواد المغناطيسية"], ["magnet", "an object that attracts magnetic materials"]],
    [["القطب", "طرف المغناطيس حيث تتركز قوته"], ["pole", "the end of a magnet where force is strongest"]],
    [["المجال المغناطيسي", "المنطقة التي تظهر فيها قوة المغناطيس"], ["magnetic field", "the area where a magnet's force acts"]],
    [["البوصلة", "أداة لتحديد الاتجاهات"], ["compass", "a device for finding directions"]],
    [["المغناطيس الكهربي", "مغناطيس يعمل بالتيار الكهربي"], ["electromagnet", "a magnet that works with electric current"]]
  ]);

  // ===== 2-3 قوى الجاذبية =====
  lesson(3, {
    ar: { title: "قوى الجاذبية", intro: "لماذا تسقط التفاحة على الأرض؟ ولماذا يدور القمر حول الأرض؟ إنها الجاذبية! 🍎🌍",
      sections: [{ icon: "🍎", h: "الجاذبية", html: "<ul><li>كل جسمين في الكون يجذب كل منهما الآخر، وهي <b>قوة الجاذبية</b> (نيوتن).</li><li>تزداد بزيادة <b>الكتلة</b> وتقل بزيادة <b>المسافة</b>.</li><li>الجاذبية تجعل الأجسام تسقط نحو الأرض، وتبقي القمر في مداره حول الأرض والكواكب حول الشمس.</li></ul>" },
        { icon: "⚖️", h: "الكتلة والوزن", html: "<p><b>الكتلة</b>: كمية المادة في الجسم، لا تتغير بتغير المكان (بالكيلوجرام). <b>الوزن</b>: قوة جذب الأرض للجسم، يتغير بتغير المكان (بالنيوتن). جاذبية القمر = سدس جاذبية الأرض تقريبًا، لذلك وزنك على القمر أقل.</p><p class=\"pg\">📄 صفحة ٤٧</p>" }] },
    en: { title: "Gravity", intro: "Why does an apple fall to the ground? Why does the Moon go around Earth? It's gravity! 🍎🌍",
      sections: [{ icon: "🍎", h: "Gravity", html: "<ul><li>Every two objects in the universe pull on each other: this is <b>gravity</b> (Newton).</li><li>It increases with more <b>mass</b> and decreases with more <b>distance</b>.</li><li>Gravity makes things fall to Earth, keeps the Moon in orbit around Earth and the planets around the Sun.</li></ul>" },
        { icon: "⚖️", h: "Mass and weight", html: "<p><b>Mass</b>: the amount of matter in an object; it stays the same anywhere (kilograms). <b>Weight</b>: the pull of gravity on an object; it changes from place to place (newtons). The Moon's gravity is about one sixth of Earth's, so you weigh less there.</p><p class=\"pg\">📄 Page 47</p>" }] }
  }, [
    [["القوة التي تجعل الأجسام تسقط نحو الأرض:", "الجاذبية", "الاحتكاك|المغناطيسية|الطفو", "{} تجعل الأجسام تسقط."], ["The force that makes things fall to Earth:", "gravity", "friction|magnetism|buoyancy", "{} makes things fall."]],
    [["العالم الذي وضع قانون الجاذبية:", "نيوتن", "أينشتاين|جاليليو|بور", "وضع {} قانون الجاذبية."], ["The scientist who described the law of gravity:", "Newton", "Einstein|Galileo|Bohr", "{} described gravity."]],
    [["تزداد قوة الجاذبية بزيادة:", "الكتلة", "المسافة|اللون|الحرارة", "تزداد الجاذبية بزيادة {}."], ["Gravity increases with more:", "mass", "distance|colour|heat", "Gravity increases with more {}."]],
    [["تقل قوة الجاذبية بزيادة:", "المسافة", "الكتلة|الحجم|الكثافة", "تقل الجاذبية بزيادة {}."], ["Gravity decreases with more:", "distance", "mass|size|density", "Gravity decreases with more {}."]],
    [["كمية المادة في الجسم:", "الكتلة", "الوزن|الحجم|الكثافة", "كمية المادة تسمى {}."], ["The amount of matter in an object:", "mass", "weight|volume|density", "The amount of matter is {}."]],
    [["قوة جذب الأرض للجسم:", "الوزن", "الكتلة|الحجم|الطول", "قوة جذب الأرض للجسم تسمى {}."], ["The pull of Earth's gravity on an object:", "weight", "mass|volume|length", "Earth's pull is {}."]],
    [["تقاس الكتلة بوحدة:", "الكيلوجرام", "النيوتن|المتر|اللتر", "تقاس الكتلة ب{}."], ["Mass is measured in:", "kilograms", "newtons|metres|litres", "Mass is measured in {}."]],
    [["يقاس الوزن بوحدة:", "النيوتن", "الكيلوجرام|الثانية|المتر", "يقاس الوزن ب{}."], ["Weight is measured in:", "newtons", "kilograms|seconds|metres", "Weight is measured in {}."]],
    [["الشيء الذي لا يتغير إذا سافرت إلى القمر:", "كتلتك", "وزنك|قوة جذبك|سرعة سقوطك", "لا تتغير {} على القمر."], ["What stays the same if you travel to the Moon:", "your mass", "your weight|the pull on you|your falling speed", "{} stays the same."]],
    [["جاذبية القمر تساوي تقريبًا:", "سدس جاذبية الأرض", "ضعف جاذبية الأرض|مثل جاذبية الأرض|صفر", "جاذبية القمر {}."], ["The Moon's gravity is about:", "one sixth of Earth's", "twice Earth's|the same as Earth's|zero", "The Moon's gravity is {}."]],
    [["رائد فضاء وزنه على الأرض 600 نيوتن، وزنه على القمر تقريبًا:", "100 نيوتن", "600 نيوتن|3600 نيوتن|0 نيوتن", "وزنه على القمر {}."], ["An astronaut weighs 600 N on Earth. On the Moon he weighs about:", "100 N", "600 N|3600 N|0 N", "On the Moon he weighs {}."]],
    [["القوة التي تبقي القمر في مداره حول الأرض:", "الجاذبية", "المغناطيسية|الرياح|الاحتكاك", "تبقي {} القمر في مداره."], ["The force keeping the Moon in orbit around Earth:", "gravity", "magnetism|wind|friction", "{} keeps the Moon in orbit."]],
    [["تدور الكواكب حول الشمس بسبب:", "جاذبية الشمس", "حرارة الشمس فقط|ضوء القمر|الرياح الشمسية فقط", "تدور الكواكب بسبب {}."], ["Planets go around the Sun because of:", "the Sun's gravity", "only the Sun's heat|moonlight|only solar wind", "Planets orbit because of {}."]],
    [["المد والجزر في البحار سببه جاذبية:", "القمر", "المريخ|النجوم البعيدة|الرياح", "المد والجزر بسبب جاذبية {}."], ["Ocean tides are caused mainly by the gravity of the:", "Moon", "Mars|distant stars|wind", "Tides are caused by the {}."]],
    [["الجاذبية قوة تؤثر:", "عن بعد", "باللمس فقط|في الماء فقط|على الحديد فقط", "الجاذبية تؤثر {}."], ["Gravity acts:", "at a distance", "only by touch|only in water|only on iron", "Gravity acts {}."]],
    [["الأداة التي نقيس بها الوزن:", "الميزان الزنبركي", "المسطرة|الترمومتر|البوصلة", "نقيس الوزن ب{}."], ["We measure weight with a:", "spring balance", "ruler|thermometer|compass", "We measure weight with a {}."]],
    [["في الفضاء بعيدًا عن الكواكب يشعر رواد الفضاء بـ:", "انعدام الوزن", "زيادة الوزن|الحرارة الشديدة|الجاذبية القوية", "يشعر الرواد ب{}."], ["Far out in space astronauts feel:", "weightless", "heavier|very hot|strong gravity", "Astronauts feel {}."]],
    [["الكوكب الذي جاذبيته أكبر من جاذبية الأرض:", "المشتري", "القمر|عطارد|المريخ", "جاذبية {} أكبر من الأرض."], ["A planet with stronger gravity than Earth:", "Jupiter", "the Moon|Mercury|Mars", "{} has stronger gravity."]],
    [["الوزن = الكتلة × :", "عجلة الجاذبية", "الحجم|الطول|السرعة الثابتة", "الوزن = الكتلة × {}."], ["Weight = mass × :", "gravitational acceleration", "volume|length|constant speed", "Weight = mass × {}."]],
    [["عجلة الجاذبية الأرضية تقريبًا:", "10 م/ث²", "1 م/ث²|100 م/ث²|0 م/ث²", "عجلة الجاذبية الأرضية {}."], ["Earth's gravitational acceleration is about:", "10 m/s²", "1 m/s²|100 m/s²|0 m/s²", "It is about {}."]],
    [["جسم كتلته 5 كجم، وزنه على الأرض تقريبًا:", "50 نيوتن", "5 نيوتن|0.5 نيوتن|500 نيوتن", "وزنه {}."], ["A 5 kg object weighs about ___ on Earth:", "50 N", "5 N|0.5 N|500 N", "It weighs {}."]],
    [["لولا الجاذبية:", "لطفت الأجسام في الفضاء", "لسقطت الأجسام أسرع|لزاد وزننا|لتوقف الضوء", "لولا الجاذبية {}."], ["Without gravity:", "objects would float away", "things would fall faster|we would weigh more|light would stop", "Without gravity {}."]]
  ], [
    [["الجاذبية", "قوة تجاذب بين الأجسام"], ["gravity", "the pull between objects"]],
    [["الكتلة", "كمية المادة في الجسم"], ["mass", "the amount of matter in an object"]],
    [["الوزن", "قوة جذب الأرض للجسم"], ["weight", "the pull of gravity on an object"]],
    [["النيوتن", "وحدة قياس القوة والوزن"], ["newton", "the unit of force and weight"]],
    [["المدار", "مسار جسم حول جسم آخر"], ["orbit", "the path of one body around another"]]
  ]);
})();
