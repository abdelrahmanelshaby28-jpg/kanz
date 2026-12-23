/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"p4-sci-7-1":"صفحة ٨٤"};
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
/* p4 science + science_en - chapter 7 (built by tools/sciasm.ps1) */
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
  const CH = 7;
  // ===== 7-1 قوة المطاط والمركبات المطاطية =====
  lesson(1, {
    ar: { title: "قوة المطاط والمركبات المطاطية", intro: "اشدّ الأستك ثم اتركه… ينطلق بسرعة! المطاط المشدود يخزن طاقة نستطيع بها تحريك سيارة صغيرة. 🚗💨",
      sections: [{ icon: "🎯", h: "المرونة", html: "<p>المطاط <b>مرن</b>: يتمدد عند شدّه ثم يعود إلى شكله الأصلي عند تركه. وعند شدّه يخزن <b>طاقة</b>، وعند تركه تتحول إلى حركة.</p>" },
        { icon: "🚗", h: "السيارة المطاطية", html: "<p>كلما <b>شددنا</b> الأستك أكثر (أو لففناه لفات أكثر) خزّن طاقة أكبر فقطعت السيارة <b>مسافة أطول</b>. وإذا شددناه أكثر من اللازم قد ينقطع!</p>" },
        { icon: "🏹", h: "في حياتنا", html: "<p>النبلة، والقوس والسهم، وحبل القفز المطاطي، وأحزمة الملابس المطاطية، والكرة المطاطية التي ترتد.</p>" }] },
    en: { title: "Rubber force and rubber-band vehicles", intro: "Stretch a rubber band, then let go… it shoots off! A stretched rubber band stores energy that can move a toy car. 🚗💨",
      sections: [{ icon: "🎯", h: "Elasticity", html: "<p>Rubber is <b>elastic</b>: it stretches when pulled and goes back to its shape when released. When stretched it stores <b>energy</b>, which turns into motion when released.</p>" },
        { icon: "🚗", h: "The rubber-band car", html: "<p>The <b>more we stretch</b> (or wind) the rubber band, the more energy it stores, so the car travels a <b>longer distance</b>. Stretch it too much and it may snap!</p>" },
        { icon: "🏹", h: "In our lives", html: "<p>Slingshots, bows and arrows, bungee cords, elastic waistbands and bouncing rubber balls.</p>" }] }
  }, [
    [["المطاط مادة:", "مرنة", "صلبة لا تتمدد|سائلة|غازية", "المطاط مادة {}."], ["Rubber is:", "elastic", "rigid and unstretchable|a liquid|a gas", "Rubber is {}."]],
    [["المادة المرنة عند شدّها ثم تركها:", "تعود لشكلها الأصلي", "تبقى مشدودة|تذوب|تتحول لغاز", "المادة المرنة عند تركها {}."], ["When an elastic material is stretched and released, it:", "goes back to its shape", "stays stretched|melts|turns into gas", "When released, an elastic material {}."]],
    [["الأستك المشدود يخزن:", "طاقة", "ماء|ضوء|صوتًا فقط", "الأستك المشدود يخزن {}."], ["A stretched rubber band stores:", "energy", "water|light|only sound", "A stretched rubber band stores {}."]],
    [["عند ترك الأستك المشدود تتحول طاقته إلى:", "حركة", "ثلج|تربة|ظل", "عند ترك الأستك تتحول طاقته إلى {}."], ["When a stretched band is released, its energy becomes:", "motion", "ice|soil|a shadow", "When released, the band's energy becomes {}."]],
    [["كلما شددنا الأستك أكثر فإن السيارة المطاطية:", "تقطع مسافة أطول", "تقطع مسافة أقصر|لا تتحرك|ترجع للخلف دائمًا", "كلما شددنا الأستك أكثر {}."], ["The more we stretch the band, the rubber-band car:", "travels farther", "travels less|doesn't move|always goes backward", "The more we stretch the band, the car {}."]],
    [["كلما زاد عدد لفات الأستك حول المحور:", "زادت المسافة", "قلت المسافة|توقفت السيارة|تغيّر لونها", "كلما زاد عدد اللفات {}."], ["The more turns we wind the band around the axle:", "the farther the car goes", "the less it goes|the car stops|its color changes", "More turns means {}."]],
    [["إذا شددنا الأستك أكثر من اللازم فإنه:", "قد ينقطع", "يصبح أقوى|يتحول لحديد|يطول للأبد", "إذا شددنا الأستك أكثر من اللازم {}."], ["If we stretch a rubber band too much, it:", "may snap", "gets stronger|turns to iron|stays long forever", "Stretching too much means it {}."]],
    [["من أدوات تستخدم قوة المطاط:", "النبلة", "الملعقة|المسطرة الخشبية|الكوب الزجاجي", "من أدوات المطاط {}."], ["A tool that uses rubber force:", "a slingshot", "a spoon|a wooden ruler|a glass cup", "A tool that uses rubber force is {}."]],
    [["الكرة المطاطية عند سقوطها على الأرض:", "ترتد لأعلى", "تلتصق بالأرض|تنكسر|تذوب", "الكرة المطاطية عند سقوطها {}."], ["When a rubber ball hits the floor, it:", "bounces up", "sticks to the floor|breaks|melts", "A rubber ball {} when it hits the floor."]],
    [["المادة غير المرنة مثل:", "الطباشير", "الأستك|البالون|الإسفنج", "المادة غير المرنة مثل {}."], ["A material that is not elastic:", "chalk", "a rubber band|a balloon|a sponge", "A non-elastic material is {}."]],
    [["نحصل على المطاط الطبيعي من:", "عصارة شجرة المطاط", "الصخور|ماء البحر|الرمال", "نحصل على المطاط الطبيعي من {}."], ["Natural rubber comes from:", "the sap of the rubber tree", "rocks|sea water|sand", "Natural rubber comes from {}."]],
    [["إطارات السيارات تُصنع من:", "المطاط", "الزجاج|الورق|الخشب", "تُصنع إطارات السيارات من {}."], ["Car tires are made of:", "rubber", "glass|paper|wood", "Car tires are made of {}."]],
    [["القوس يطلق السهم عندما:", "يعود الوتر المشدود لوضعه", "نكسر القوس|نبلل الوتر|نسخّن السهم", "القوس يطلق السهم عندما {}."], ["A bow shoots an arrow when:", "the stretched string springs back", "we break the bow|we wet the string|we heat the arrow", "A bow shoots an arrow when {}."]],
    [["في تجربة السيارة المطاطية نقيس:", "المسافة التي تقطعها السيارة", "لون السيارة|درجة حرارة الغرفة|صوت الأستك", "في التجربة نقيس {}."], ["In the rubber-band car test we measure:", "the distance the car travels", "the car's color|the room temperature|the band's sound", "In the test we measure {}."]],
    [["لكي تكون مقارنة الأستك عادلة نجعل:", "نفس السيارة ونفس الأرضية", "سيارات مختلفة|أرضيات مختلفة|كل مرة شخص مختلف يدفعها", "في المقارنة العادلة نستخدم {}."], ["For a fair rubber-band test we keep:", "the same car and the same floor", "different cars|different floors|a different person pushing", "For a fair test we keep {}."]],
    [["الأستك السميك يخزن عند شدّه طاقة:", "أكبر من الرفيع", "أقل من الرفيع|تساوي صفرًا|مثل الماء", "الأستك السميك يخزن طاقة {}."], ["A thick rubber band stores energy that is:", "more than a thin one", "less than a thin one|zero|like water", "A thick band stores energy {}."]],
    [["السيارة المطاطية على أرض خشنة تقطع مسافة:", "أقصر بسبب الاحتكاك", "أطول دائمًا|بلا حركة|مثل الأرض الملساء", "على الأرض الخشنة تقطع السيارة مسافة {}."], ["On a rough floor a rubber-band car travels:", "less, because of friction", "always farther|not at all|the same as smooth floor", "On a rough floor the car travels {}."]],
    [["البالون المنفوخ إذا تركناه ينطلق لأن:", "الهواء المضغوط يندفع منه", "يحب الطيران|الضوء يدفعه|الصوت يحمله", "ينطلق البالون لأن {}."], ["A blown-up balloon zooms away when released because:", "the squeezed air rushes out", "it likes flying|light pushes it|sound carries it", "The balloon zooms because {}."]],
    [["الطاقة المخزنة في الجسم المشدود تسمى طاقة:", "مخزنة (كامنة)", "ضوئية|صوتية|حرارية", "الطاقة في الجسم المشدود طاقة {}."], ["Energy stored in a stretched object is:", "stored (potential) energy", "light energy|sound energy|heat energy", "Energy in a stretched object is {}."]],
    [["طاقة الحركة تظهر عندما:", "تتحرك السيارة", "تقف السيارة|تُطفأ الأنوار|نغلق الباب", "تظهر طاقة الحركة عندما {}."], ["Motion energy appears when:", "the car moves", "the car stops|the lights go off|we close a door", "Motion energy appears when {}."]],
    [["من الاستخدامات الآمنة للمطاط:", "قفازات العمل في الكهرباء", "إشعال النار|شرب العصارة|اللعب بالنبلة على الناس", "من الاستخدامات الآمنة للمطاط {}."], ["A safe use of rubber:", "electricians' gloves", "starting fires|drinking the sap|aiming slingshots at people", "A safe use of rubber is {}."]],
    [["لا نوجّه النبلة أو الأستك نحو:", "وجوه الأشخاص", "الهدف الورقي|الأرض|العلبة الفارغة", "لا نوجّه النبلة نحو {}."], ["We never aim a slingshot or band at:", "people's faces", "a paper target|the ground|an empty can", "We never aim a slingshot at {}."]]
  ], [
    [["المرونة", "قدرة المادة على العودة لشكلها بعد شدّها"], ["elasticity", "a material's ability to return to its shape"]],
    [["الطاقة المخزنة", "طاقة في جسم مشدود أو مرفوع"], ["stored energy", "energy in a stretched or raised object"]],
    [["طاقة الحركة", "طاقة الجسم المتحرك"], ["motion energy", "the energy of a moving object"]],
    [["المطاط", "مادة مرنة من شجرة المطاط"], ["rubber", "an elastic material from the rubber tree"]],
    [["التجربة العادلة", "نغيّر شيئًا واحدًا فقط"], ["fair test", "changing only one thing"]]
  ]);
})();
