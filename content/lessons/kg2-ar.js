/* كي جي 2 – اللغة العربية: الحركات وحروف الفصل الدراسي الأول (ملف واحد لكل الدروس) */
(() => {
  const FA = "َ", KA = "ِ", DA = "ُ", SU = "ْ";

  // بيانات الحروف: الاسم، النقط، مكان النقط، هل يتصل بما بعده، كلمات تبدأ به
  const LET = {
    "أ": { n: "ألف",  d: 0, p: "",     c: false, w: [["أسد","🦁"],["أرنب","🐰"],["أناناس","🍍"],["أذن","👂"],["أم","👩"]] },
    "ب": { n: "باء",  d: 1, p: "تحت",  c: true,  w: [["بطة","🦆"],["باب","🚪"],["بيت","🏠"],["بقرة","🐄"],["برتقالة","🍊"]] },
    "م": { n: "ميم",  d: 0, p: "",     c: true,  w: [["موز","🍌"],["مفتاح","🔑"],["مظلة","☂️"],["ماء","💧"],["مسجد","🕌"]] },
    "ح": { n: "حاء",  d: 0, p: "",     c: true,  w: [["حصان","🐎"],["حوت","🐋"],["حذاء","👞"],["حليب","🥛"],["حقيبة","🎒"]] },
    "ج": { n: "جيم",  d: 1, p: "وسط",  c: true,  w: [["جمل","🐪"],["جزر","🥕"],["جبل","⛰️"],["جرس","🔔"],["جورب","🧦"]] },
    "د": { n: "دال",  d: 0, p: "",     c: false, w: [["دب","🐻"],["ديك","🐓"],["دجاجة","🐔"],["دراجة","🚲"],["دلفين","🐬"]] },
    "خ": { n: "خاء",  d: 1, p: "فوق",  c: true,  w: [["خروف","🐑"],["خيار","🥒"],["خبز","🍞"],["خيمة","⛺"],["خاتم","💍"]] },
    "ت": { n: "تاء",  d: 2, p: "فوق",  c: true,  w: [["تفاح","🍎"],["تمساح","🐊"],["تاج","👑"],["تلفاز","📺"],["ترس","🛡️"]] },
    "ل": { n: "لام",  d: 0, p: "",     c: true,  w: [["ليمون","🍋"],["لسان","👅"],["لمبة","💡"],["لحم","🥩"],["لعبة","🧸"]] },
    "س": { n: "سين",  d: 0, p: "",     c: true,  w: [["سمكة","🐟"],["سيارة","🚗"],["ساعة","⌚"],["سرير","🛏️"],["سلحفاة","🐢"]] },
    "ن": { n: "نون",  d: 1, p: "فوق",  c: true,  w: [["نجمة","⭐"],["نحلة","🐝"],["نمر","🐯"],["نار","🔥"],["نخلة","🌴"]] },
    "ر": { n: "راء",  d: 0, p: "",     c: false, w: [["روبوت","🤖"],["رسالة","✉️"],["رجل","👨"],["راديو","📻"],["رمانة","🔴"]] },
    "ف": { n: "فاء",  d: 1, p: "فوق",  c: true,  w: [["فيل","🐘"],["فراشة","🦋"],["فأر","🐭"],["فراولة","🍓"],["فطيرة","🥧"]] },
    "ك": { n: "كاف",  d: 0, p: "",     c: true,  w: [["كلب","🐶"],["كتاب","📖"],["كرة","⚽"],["كعكة","🎂"],["كرسي","🪑"]] },
    "ق": { n: "قاف",  d: 2, p: "فوق",  c: true,  w: [["قرد","🐒"],["قمر","🌙"],["قطة","🐱"],["قلم","✏️"],["قارب","⛵"]] },
    "ي": { n: "ياء",  d: 2, p: "تحت",  c: true,  w: [["يد","✋"],["يمامة","🕊️"],["يقطين","🎃"],["يخت","🛥️"],["ياسمين","🌼"]] },
    "ع": { n: "عين",  d: 0, p: "",     c: true,  w: [["عنب","🍇"],["عين","👁️"],["عصفور","🐦"],["عسل","🍯"],["علم","🚩"]] }
  };
  const ALL = Object.keys(LET);
  // حروف إضافية تُستخدم كاختيارات خاطئة فقط
  const XN = { "ث": ["ثاء", true], "ذ": ["ذال", false], "ز": ["زاي", false], "ش": ["شين", true], "ص": ["صاد", true], "غ": ["غين", true] };
  const nameOf = l => LET[l] ? LET[l].n : XN[l][0];
  const SIM = { "ب":"تني", "ت":"بنيث", "ن":"بتي", "ي":"بتن", "ح":"جخ", "ج":"حخ", "خ":"حج", "د":"رذ", "ر":"دز", "ف":"قع", "ق":"فك", "ع":"غح", "س":"شص", "م":"نف", "ل":"ك", "ك":"لق", "أ":"ل" };

  // مولّد أرقام ثابت حتى تبقى الأسئلة واحدة في كل مرة
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  // 3 حروف مشتتة: المتشابهة أولًا ثم حروف الدرس ثم أي حرف
  function lettersBut(x, pref) {
    const out = [];
    const add = c => { if (c && c !== x && !out.includes(c) && out.length < 3) out.push(c); };
    shuf((SIM[x] || "").split("")).forEach(add);
    shuf(pref || []).forEach(add);
    shuf(ALL).forEach(add);
    return out;
  }
  const ini = x => (LET[x] ? LET[x].c : XN[x][1]) ? x + "ـ" : x;
  const wd = w => w[1] + " " + w[0];
  const har = (x, h) => x === "أ" ? ({ [FA]: "أَ", [KA]: "إِ", [DA]: "أُ", [SU]: "أْ" })[h] : x + h;
  const madd = (x, k) => x === "أ" ? ["آ", "أُو", "إِي"][k] : [x + FA + "ا", x + DA + "و", x + KA + "ي"][k];
  const HN = { [FA]: "الفتحة", [KA]: "الكسرة", [DA]: "الضمة", [SU]: "السكون" };
  const dotsTxt = n => ["ليس فيه نقط", "نقطة واحدة", "نقطتان", "ثلاث نقط"][n];
  const posTxt = p => ({ "تحت": "تحت الحرف", "فوق": "فوق الحرف", "وسط": "في وسط الحرف", "": "ليس له نقط" })[p];
  const wordsNot = x => ALL.filter(l => l !== x).flatMap(l => LET[l].w);

  // ===== أنواع الأسئلة لكل حرف =====
  const POOLS = [
    ["نتعرّف على الحرف", (x, ls) => {
      const L = LET[x];
      const names = lettersBut(x, ls).map(nameOf);
      return [
        C(`ما اسم هذا الحرف: ( ${x} )؟`, [L.n, ...names], `اسمه «${L.n}».`),
        C(`أين حرف «${L.n}»؟`, [x, ...lettersBut(x, ls)], `حرف ${L.n} شكله ( ${x} ).`),
        C(`كم نقطة في حرف ( ${x} )؟`, [0, 1, 2, 3].map(dotsTxt).sort((a, b) => (a === dotsTxt(L.d) ? -1 : b === dotsTxt(L.d) ? 1 : 0)), `حرف ${L.n}: ${dotsTxt(L.d)}.`),
        C(`أين مكان نقط حرف ( ${x} )؟`, ["تحت", "فوق", "وسط", ""].map(posTxt).sort((a, b) => (a === posTxt(L.p) ? -1 : b === posTxt(L.p) ? 1 : 0)), L.d ? `نقط حرف ${L.n} ${posTxt(L.p)}.` : `حرف ${L.n} ليس له نقط.`),
        C(`كيف نكتب حرف ${L.n} في أول الكلمة؟`, [ini(x), ...lettersBut(x, ls).map(ini)], `في أول الكلمة نكتبه هكذا: ${ini(x)} مثل «${L.w[0][0]}».`)
      ];
    }],
    ["أول حرف في الكلمة", (x, ls) => LET[x].w.map(w =>
      C(`ما الحرف الأول في كلمة «${w[0]}» ${w[1]}؟`, [x, ...lettersBut(x, ls)], `«${w[0]}» تبدأ بحرف ${LET[x].n} ( ${x} ).`))],
    ["أين الصورة؟", (x, ls) => {
      const st = [`أيّ صورة تبدأ بحرف ( ${x} )؟`, `اختر الكلمة التي أولها حرف ( ${x} ):`, `أيّ هذه الأشياء يبدأ اسمه بحرف ${LET[x].n}؟`, `ابحث عن كلمة تبدأ بصوت ( ${har(x, FA)} ):`, `أيّ كلمة أولها ( ${x} )؟`];
      return LET[x].w.map((w, i) => C(st[i], [wd(w), ...shuf(wordsNot(x)).slice(0, 3).map(wd)], `«${w[0]}» تبدأ بحرف ( ${x} ).`));
    }],
    ["أكمل الحرف الناقص", (x, ls) => LET[x].w.map(w =>
      C(`أكمل بالحرف الناقص: (…)${w[0].slice(1)} ${w[1]}`, [x, ...lettersBut(x, ls)], `الكلمة «${w[0]}» أولها ( ${x} ).`))],
    ["الحرف مع الحركات", (x) => [FA, KA, DA, SU].map(h =>
      C(`اختر ( ${LET[x].n} ) عليه ${HN[h]}:`, [har(x, h), ...[FA, KA, DA, SU].filter(k => k !== h).map(k => har(x, k))], `${har(x, h)} عليه ${HN[h]}.`))],
    ["ما اسم الحركة؟", (x) => [FA, KA, DA, SU].map(h =>
      C(`ما الحركة على الحرف في ( ${har(x, h)} )؟`, [HN[h], ...[FA, KA, DA, SU].filter(k => k !== h).map(k => HN[k])], `( ${har(x, h)} ) عليه ${HN[h]}.`))],
    ["المدود", (x) => {
      const nm = ["الألف", "الواو", "الياء"], out = [];
      [0, 1, 2].forEach(k => {
        out.push(C(`أيّ مقطع فيه مدّ ب${nm[k]}؟ (حرف ${LET[x].n})`, [madd(x, k), ...[0, 1, 2].filter(j => j !== k).map(j => madd(x, j)), har(x, [FA, DA, KA][k])], `( ${madd(x, k)} ) فيه مدّ ب${nm[k]}.`));
        out.push(C(`ما حرف المدّ في ( ${madd(x, k)} )؟`, [nm[k], ...nm.filter(j => j !== nm[k]), "لا يوجد مد"], `حرف المدّ هنا هو ${nm[k]}.`));
      });
      return out;
    }],
    ["صح أم خطأ؟", (x, ls) => LET[x].w.flatMap(w => {
      const y = lettersBut(x, ls)[0];
      return [T(`كلمة «${w[0]}» ${w[1]} تبدأ بحرف ( ${x} ).`, true, `صح: أولها ${LET[x].n}.`),
              T(`كلمة «${w[0]}» ${w[1]} تبدأ بحرف ( ${y} ).`, false, `خطأ: أولها ( ${x} ) وليس ( ${y} ).`)];
    })],
    ["أين الكلمة المختلفة؟", (x, ls) => {
      const own = LET[x].w;
      return [
        C(`أيّ كلمة لا تبدأ بحرف ( ${x} )؟`, [wd(shuf(wordsNot(x))[0]), ...shuf(own).slice(0, 3).map(wd)], `كل الكلمات الأخرى تبدأ بحرف ${LET[x].n}.`),
        C(`ثلاث صور تبدأ بحرف ${LET[x].n} وواحدة لا. أين المختلفة؟`, [wd(shuf(wordsNot(x))[0]), ...shuf(own).slice(0, 3).map(wd)], `المختلفة لا تبدأ بحرف ( ${x} ).`),
        ...own.map(w => {
          const other = ls.filter(l => l !== x);
          const y = other.length ? other[Math.floor(rnd() * other.length)] : lettersBut(x)[0];
          const opts = [x, y, ...lettersBut(x, ls).filter(l => l !== y)].slice(0, 4);
          return C(`«${w[0]}» ${w[1]}: أولها ( ${x} ) أم ( ${y} )؟`, opts, `«${w[0]}» أولها ( ${x} ).`);
        })
      ];
    }]
  ];

  function review(prev) {
    return prev.flatMap(x => LET[x].w.slice(0, 3).map(w =>
      C(`مراجعة: بأيّ حرف تبدأ كلمة «${w[0]}» ${w[1]}؟`, [x, ...lettersBut(x, prev)], `«${w[0]}» تبدأ بحرف ${LET[x].n}.`)));
  }

  // يبني 10 مستويات × 10 أسئلة، وما ينقص من نوع يُكمَل من الأنواع التالية
  function build(pools, extra) {
    const seen = new Set();
    const uniq = arr => arr.filter(q => !seen.has(q.q) && seen.add(q.q));
    const lists = pools.map(p => ({ name: p[0], qs: uniq(p[1]) }));
    lists.push({ name: "مراجعة", qs: uniq(extra) });
    const levels = [];
    for (let i = 0; i < 10; i++) {
      const own = lists[Math.min(i, lists.length - 1)];
      const qs = [];
      for (let j = Math.min(i, lists.length - 1); j < lists.length && qs.length < 10; j++) {
        while (lists[j].qs.length && qs.length < 10) qs.push(lists[j].qs.shift());
      }
      for (let j = 0; j < lists.length && qs.length < 10; j++) {
        while (lists[j].qs.length && qs.length < 10) qs.push(lists[j].qs.shift());
      }
      levels.push({ name: i === 9 ? "التحدي الكبير" : own.name, questions: qs });
    }
    return levels;
  }

  function letterSection(x) {
    const L = LET[x];
    return {
      icon: "🔤", h: `حرف ${L.n} ( ${x} )`,
      html: `<p style="font-size:2.6em;text-align:center;margin:.2em 0">${x}</p>
        <p>اسمه <b>${L.n}</b>، و${L.d ? `فيه ${dotsTxt(L.d)} ${posTxt(L.p)}` : "ليس فيه نقط"}. في أول الكلمة نكتبه هكذا: <b>${ini(x)}</b></p>
        <p>بالحركات: <b>${[FA, KA, DA, SU].map(h => har(x, h)).join(" – ")}</b><br>بالمدود: <b>${[0, 1, 2].map(k => madd(x, k)).join(" – ")}</b></p>
        <p>كلمات تبدأ بحرف ${L.n}:</p>
        <ul>${L.w.map(w => `<li>${w[1]} ${w[0]}</li>`).join("")}</ul>`
    };
  }

  function letterLesson(id, title, ls, prev) {
    seed = 7 + id.length * 31 + ls.join("").charCodeAt(0);
    const pools = POOLS.map(([name, gen]) => [name, shuf(ls.flatMap(x => gen(x, ls)))]);
    registerLesson({
      id, title,
      intro: `هيا نتعرّف على ${ls.length === 2 ? "حرفين جديدين" : "حروف جديدة"}: ${ls.map(x => `${LET[x].n} ( ${x} )`).join(" و")}. سنرى شكل كل حرف ونقطه، ونقرؤه بالحركات والمدود، ونعرف كلمات تبدأ به. 🌟`,
      sections: [
        ...ls.map(letterSection),
        { icon: "💡", h: "نصيحة للبطل", html: `<p>قل اسم الصورة بصوت عالٍ، واسمع أول صوت فيها: هو الحرف الأول! مثل: «${LET[ls[0]].w[0][0]}» تبدأ بـ ( ${ls[0]} ).</p>` }
      ],
      terms: ls.map(x => ({ t: `${x} (${LET[x].n})`, d: LET[x].w.slice(0, 3).map(w => w[0]).join("، ") })),
      levels: build(pools, review(prev))
    });
  }

  // ===== الدرس 1: الحركات القصيرة والطويلة =====
  (() => {
    seed = 99;
    const ls = shuf(ALL);
    const H = [FA, KA, DA, SU];
    const lv = [];
    const findH = h => ls.map(x => C(`أين الحرف الذي عليه ${HN[h]}؟ (${LET[x].n})`, [har(x, h), ...H.filter(k => k !== h).map(k => har(x, k))], `${HN[h]} ${({ [FA]: "خط صغير فوق الحرف", [KA]: "خط صغير تحت الحرف", [DA]: "واو صغيرة فوق الحرف", [SU]: "دائرة صغيرة فوق الحرف" })[h]}.`));
    lv.push({ name: "الفتحة", questions: findH(FA).slice(0, 10) });
    lv.push({ name: "الكسرة", questions: findH(KA).slice(2, 12) });
    lv.push({ name: "الضمة", questions: findH(DA).slice(4, 14) });
    lv.push({ name: "السكون", questions: findH(SU).slice(6, 16) });
    lv.push({ name: "ما اسم الحركة؟", questions: ls.slice(0, 10).map((x, i) => { const h = H[i % 4]; return C(`ما اسم الحركة في ( ${har(x, h)} )؟`, [HN[h], ...H.filter(k => k !== h).map(k => HN[k])], `عليه ${HN[h]}.`); }) });
    const nm = ["الألف", "الواو", "الياء"];
    lv.push({ name: "المدّ بالألف", questions: ls.slice(1, 11).map(x => C(`أين المدّ بالألف مع حرف ${LET[x].n}؟`, [madd(x, 0), madd(x, 1), madd(x, 2), har(x, FA)], `المدّ بالألف: فتحة ثم ألف ( ${madd(x, 0)} ).`)) });
    lv.push({ name: "المدّ بالواو", questions: ls.slice(3, 13).map(x => C(`أين المدّ بالواو مع حرف ${LET[x].n}؟`, [madd(x, 1), madd(x, 0), madd(x, 2), har(x, DA)], `المدّ بالواو: ضمة ثم واو ( ${madd(x, 1)} ).`)) });
    lv.push({ name: "المدّ بالياء", questions: ls.slice(5, 15).map(x => C(`أين المدّ بالياء مع حرف ${LET[x].n}؟`, [madd(x, 2), madd(x, 0), madd(x, 1), har(x, KA)], `المدّ بالياء: كسرة ثم ياء ( ${madd(x, 2)} ).`)) });
    lv.push({ name: "حرف المدّ", questions: ls.slice(7, 17).map((x, i) => { const k = i % 3; return C(`ما حرف المدّ في ( ${madd(x, k)} )؟`, [nm[k], ...nm.filter(n => n !== nm[k]), "لا يوجد مد"], `حرف المدّ هو ${nm[k]}.`); }) });
    lv.push({ name: "صح أم خطأ؟", questions: ls.slice(0, 10).map((x, i) => {
      const h = H[i % 4], w = H[(i + 1) % 4];
      return i % 2 ? T(`على الحرف في ( ${har(x, h)} ) ${HN[h]}.`, true, `صح.`)
                   : T(`على الحرف في ( ${har(x, h)} ) ${HN[w]}.`, false, `خطأ: عليه ${HN[h]}.`);
    }) });
    registerLesson({
      id: "kg2-ar-1", title: "الحركات القصيرة والطويلة",
      intro: "الحروف تحب أن تلبس قبعات صغيرة اسمها الحركات! كل حركة تغيّر صوت الحرف. هيا نتعرّف عليها. 🎩",
      sections: [
        { icon: "🎩", h: "الحركات القصيرة", html: `<ul>
          <li><b>الفتحة</b> ( بَ ): خط صغير <b>فوق</b> الحرف، نفتح فمنا: بَ – مَ – دَ.</li>
          <li><b>الكسرة</b> ( بِ ): خط صغير <b>تحت</b> الحرف: بِ – مِ – دِ.</li>
          <li><b>الضمة</b> ( بُ ): واو صغيرة فوق الحرف، نضم شفتينا: بُ – مُ – دُ.</li>
          <li><b>السكون</b> ( بْ ): دائرة صغيرة فوق الحرف، الحرف ساكن هادئ: بْ – مْ – دْ.</li></ul>` },
        { icon: "🎵", h: "الحركات الطويلة (المدود)", html: `<ul>
          <li><b>المدّ بالألف</b>: فتحة + ألف ← بَا – مَا – دَا (نمدّ الصوت: باااا).</li>
          <li><b>المدّ بالواو</b>: ضمة + واو ← بُو – مُو – دُو.</li>
          <li><b>المدّ بالياء</b>: كسرة + ياء ← بِي – مِي – دِي.</li></ul>
          <p>المدّ يجعل صوت الحرف أطول، مثل: بَ ← بَا.</p>` }
      ],
      terms: [{ t: "الفتحة", d: "خط فوق الحرف ( َ )" }, { t: "الكسرة", d: "خط تحت الحرف ( ِ )" }, { t: "الضمة", d: "واو صغيرة فوق الحرف ( ُ )" }, { t: "السكون", d: "دائرة صغيرة فوق الحرف ( ْ )" }, { t: "المدّ", d: "صوت طويل بالألف أو الواو أو الياء" }],
      levels: lv
    });
  })();

  letterLesson("kg2-ar-2", "حرفا الألف والباء (أ – ب)", ["أ", "ب"], []);
  letterLesson("kg2-ar-3", "حرفا الميم والحاء (م – ح)", ["م", "ح"], ["أ", "ب"]);
  letterLesson("kg2-ar-4", "حرفا الجيم والدال (ج – د)", ["ج", "د"], ["أ", "ب", "م", "ح"]);
  letterLesson("kg2-ar-5", "حرفا الخاء والتاء (خ – ت)", ["خ", "ت"], ["م", "ح", "ج", "د"]);
  letterLesson("kg2-ar-6", "حرفا اللام والسين (ل – س)", ["ل", "س"], ["ج", "د", "خ", "ت"]);
  letterLesson("kg2-ar-7", "حرفا النون والراء (ن – ر)", ["ن", "ر"], ["خ", "ت", "ل", "س"]);
  letterLesson("kg2-ar-8", "حرفا الفاء والكاف (ف – ك)", ["ف", "ك"], ["ل", "س", "ن", "ر"]);
  letterLesson("kg2-ar-9", "حروف القاف والياء والعين (ق – ي – ع)", ["ق", "ي", "ع"], ["ن", "ر", "ف", "ك"]);

  // ===== الدرس 10: مراجعة كل الحروف =====
  (() => {
    seed = 4242;
    const ls = ALL;
    const pools = POOLS.map(([name, gen]) => [name, shuf(ls.flatMap(x => gen(x, ls)))]);
    registerLesson({
      id: "kg2-ar-10", title: "مراجعة الحروف",
      intro: "أحسنت! تعلّمت ١٧ حرفًا. هيا نراجعها كلها ونلعب معها. 🏆",
      sections: [
        { icon: "🔤", h: "حروفنا في هذا الترم", html: `<p style="font-size:1.8em;text-align:center;letter-spacing:.3em">${ALL.join(" ")}</p>
          <ul>${ALL.map(x => `<li><b>${x}</b> (${LET[x].n}): ${LET[x].w.slice(0, 2).map(w => w[1] + " " + w[0]).join("، ")}</li>`).join("")}</ul>` },
        { icon: "🔵", h: "حروف لها نقط", html: `<ul>${ALL.filter(x => LET[x].d).map(x => `<li>${x}: ${dotsTxt(LET[x].d)} ${posTxt(LET[x].p)}</li>`).join("")}</ul><p>وحروف بلا نقط: ${ALL.filter(x => !LET[x].d).join(" – ")}</p>` },
        { icon: "🔗", h: "حروف لا تمسك يد ما بعدها", html: "<p>الألف ( أ ) والدال ( د ) والراء ( ر ) لا تتصل بالحرف الذي بعدها، مثل: دب – رجل – أرنب.</p>" }
      ],
      terms: ALL.map(x => ({ t: x, d: LET[x].n })),
      levels: build(pools, [])
    });
  })();
})();
