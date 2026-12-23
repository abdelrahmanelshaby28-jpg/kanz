/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-ar-1":"٧"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { s[i].html += '<p class="pg">📄 صفحة ' + PG[o.id] + '</p>'; break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* كي جي 1 – اللغة العربية: مهارات الاستعداد والتعرّف على الحروف الهجائية (ملف واحد لكل الدروس) */
(() => {

  /* تفسير لكل سؤال: جملة قصيرة تقول لماذا الإجابة صحيحة، مشتقة من نص السؤال وإجابته */
  (() => {
    const g = (typeof window !== "undefined") ? window : globalThis;
    const inner = g.registerLesson;
    const SHAPE = { "دائرة": "الدائرة شكل مستدير ليس له أركان.", "مربع": "المربع له أربعة أضلاع متساوية.", "مستطيل": "المستطيل له أربعة أضلاع، ضلعان منها أطول.", "مثلث": "المثلث له ثلاثة أضلاع.", "circle": "A circle is round and has no corners.", "square": "A square has four equal sides.", "rectangle": "A rectangle has four sides, two longer than the other two.", "triangle": "A triangle has three sides." };
    const COL = { "أحمر": "الأحمر|الحمراء", "أزرق": "الأزرق|الزرقاء", "أصفر": "الأصفر|الصفراء", "أخضر": "الأخضر|الخضراء", "برتقالي": "البرتقالي|البرتقالية", "بنفسجي": "البنفسجي|البنفسجية", "وردي": "الوردي|الوردية", "بني": "البني|البنية", "أسود": "الأسود|السوداء", "أبيض": "الأبيض|البيضاء" };
    const COLE = { red: "red", blue: "blue", yellow: "yellow", green: "green", orange: "orange", purple: "purple", pink: "pink", brown: "brown", black: "black", white: "white" };
    const fem = w => /[ةه]$/.test(String(w).trim());
    const explain = q => {
      const t = String(q.q || ""), a = String((q.o && q.o[0]) || ""), en = /[a-z]/i.test(t);
      if (q.t !== undefined) return q.t ? "المقارنة صحيحة." : "المقارنة غير صحيحة، والعكس هو الصحيح.";
      if (/أول آية/.test(t)) return `${a} هي أول آية في السورة.`;
      if (/آخر آية/.test(t)) return `${a} هي آخر آية في السورة.`;
      if (!/<svg/i.test(a)) { for (const k in SHAPE) if (a.indexOf(k) >= 0) return SHAPE[k]; }
      if (/لون|color/i.test(t) && !/<svg/i.test(a)) return en ? `Its color is ${a}.` : `لون هذا الشكل ${a}.`;
      if (/أين |where|^Find the/i.test(t)) {
        for (const k in SHAPE) {
          const q2 = t.toLowerCase();
          if (k.length > 2 && q2.indexOf(k.toLowerCase()) >= 0) {
            let col = "", cole = "";
            for (const c in COL) if (q2.indexOf(c) >= 0) { col = " " + COL[c].split("|")[fem(k) ? 1 : 0]; break; }
            for (const c in COLE) if (q2.indexOf(c) >= 0) { cole = " " + COLE[c]; break; }
            const head = en ? `This is the${cole} ${k}. ` : `${fem(k) ? "هذه هي" : "هذا هو"} ال${k}${col}. `;
            return head + SHAPE[k];
          }
        }
      }
      const named = /<svg/i.test(a) ? "" : a;
      const cmp = (ar, en2) => en ? (named ? `${named} is the ${en2}.` : `This is the ${en2} one.`) : (named ? `${named} ${fem(named) ? "هي" : "هو"} ${ar}.` : `هذا هو ${ar} بين المعروض.`);
      if (/أثقل|heaviest|heavier/i.test(t)) return cmp("الأثقل", "heaviest");
      if (/أخفّ|أخف|lightest|lighter/i.test(t)) return cmp("الأخفّ", "lightest");
      if (/أصغر|smaller|smallest/i.test(t)) return cmp("الأصغر", "smallest");
      if (/أكبر|bigger|biggest|largest/i.test(t)) return cmp("الأكبر", "biggest");
      if (/أطول|tallest|longest/i.test(t)) return en ? "This is the tallest one." : "هذا هو الأطول بين المعروض.";
      if (/أقصر|shortest/i.test(t)) return en ? "This is the shortest one." : "هذا هو الأقصر بين المعروض.";
      if (/مختلف|different/i.test(t)) return en ? "The others are the same kind; this one is different." : "بقية الأشكال من نوع واحد، وهذا هو المختلف.";
      if (/أكثر|أقل|more|fewer/i.test(t)) return en ? "This group has the number the question asks for." : "هذه هي المجموعة التي فيها العدد المطلوب في السؤال.";
      if (/يتكرر|repeats/i.test(t)) return en ? `The repeating part is ${a}.` : `الجزء الذي يتكرر هو ${a}.`;
      if (/يأتي بعد|comes next/i.test(t)) return en ? "The pattern repeats in order, so this one comes next." : "النمط يتكرر بالترتيب، فهذا هو التالي.";
      if (/صوت|sound/i.test(t)) return en ? `${a} makes this sound.` : `هذا الصوت يصدره ${a}.`;
      if (/في هذا الصف/.test(t)) return `نبدأ من اليمين، وهذه هي الصورة ${/الأخيرة/.test(t) ? "الأخيرة" : "الأولى"} في الصف.`;
      if (/نستيقظ|wake/i.test(t)) return "في الصباح نستيقظ ونبدأ يومنا.";
      if (/ننام|sleep/i.test(t)) return "في الليل ننام ونستريح.";
      if (/﴿/.test(a)) return `${a} هي الآية التي يسأل عنها السؤال.`;
      return "";
    };
    g.registerLesson = d => {
      (d.levels || []).forEach(lv => (lv.questions || []).forEach(q => {
        if (q && !q.e) q.e = explain(q);
      }));
      inner(d);
    };
  })();

  // بيانات الحروف: الاسم، عدد النقط، مكانها، هل يتصل بما بعده، كلمات تبدأ به
  const LET = {
    "أ": { n: "ألف", d: 0, p: "", c: false, w: [["أسد","🦁"],["أرنب","🐰"],["أناناس","🍍"],["أذن","👂"],["أم","👩"]] },
    "ب": { n: "باء", d: 1, p: "تحت", c: true, w: [["بطة","🦆"],["باب","🚪"],["بيت","🏠"],["بقرة","🐄"],["برتقالة","🍊"]] },
    "ت": { n: "تاء", d: 2, p: "فوق", c: true, w: [["تفاح","🍎"],["تمساح","🐊"],["تاج","👑"],["تلفاز","📺"],["توت","🍓"]] },
    "ث": { n: "ثاء", d: 3, p: "فوق", c: true, w: [["ثعلب","🦊"],["ثعبان","🐍"],["ثلج","❄️"],["ثوم","🧄"],["ثور","🐂"]] },
    "ج": { n: "جيم", d: 1, p: "وسط", c: true, w: [["جمل","🐪"],["جزر","🥕"],["جبل","⛰️"],["جرس","🔔"],["جورب","🧦"]] },
    "ح": { n: "حاء", d: 0, p: "", c: true, w: [["حصان","🐎"],["حوت","🐋"],["حذاء","👞"],["حليب","🥛"],["حقيبة","🎒"]] },
    "خ": { n: "خاء", d: 1, p: "فوق", c: true, w: [["خروف","🐑"],["خيار","🥒"],["خبز","🍞"],["خيمة","⛺"],["خاتم","💍"]] },
    "د": { n: "دال", d: 0, p: "", c: false, w: [["دب","🐻"],["ديك","🐓"],["دجاجة","🐔"],["دراجة","🚲"],["دلفين","🐬"]] },
    "ذ": { n: "ذال", d: 1, p: "فوق", c: false, w: [["ذئب","🐺"],["ذرة","🌽"],["ذبابة","🪰"],["ذراع","💪"],["ذقن","🧔"]] },
    "ر": { n: "راء", d: 0, p: "", c: false, w: [["روبوت","🤖"],["رسالة","✉️"],["رجل","👨"],["راديو","📻"],["رمانة","🔴"]] },
    "ز": { n: "زاي", d: 1, p: "فوق", c: false, w: [["زرافة","🦒"],["زهرة","🌸"],["زيتون","🫒"],["زبدة","🧈"],["زجاجة","🍾"]] },
    "س": { n: "سين", d: 0, p: "", c: true, w: [["سمكة","🐟"],["سيارة","🚗"],["ساعة","⌚"],["سرير","🛏️"],["سلحفاة","🐢"]] },
    "ش": { n: "شين", d: 3, p: "فوق", c: true, w: [["شمس","☀️"],["شجرة","🌳"],["شمعة","🕯️"],["شاي","🍵"],["شوكة","🍴"]] },
    "ص": { n: "صاد", d: 0, p: "", c: true, w: [["صقر","🦅"],["صاروخ","🚀"],["صندوق","📦"],["صابون","🧼"],["صوص","🐥"]] },
    "ض": { n: "ضاد", d: 1, p: "فوق", c: true, w: [["ضفدع","🐸"],["ضوء","💡"],["ضابط","👮"],["ضرس","🦷"],["ضب","🦎"]] },
    "ط": { n: "طاء", d: 0, p: "", c: true, w: [["طائرة","✈️"],["طماطم","🍅"],["طبل","🥁"],["طاووس","🦚"],["طفل","👶"]] },
    "ظ": { n: "ظاء", d: 1, p: "فوق", c: true, w: [["ظرف","✉️"],["ظفر","💅"],["ظلام","🌑"],["ظل","⛱️"]] },
    "ع": { n: "عين", d: 0, p: "", c: true, w: [["عنب","🍇"],["عين","👁️"],["عصفور","🐦"],["عسل","🍯"],["علم","🚩"]] },
    "غ": { n: "غين", d: 1, p: "فوق", c: true, w: [["غزال","🦌"],["غيمة","☁️"],["غوريلا","🦍"],["غابة","🌲"],["غسيل","🧺"]] },
    "ف": { n: "فاء", d: 1, p: "فوق", c: true, w: [["فيل","🐘"],["فراشة","🦋"],["فأر","🐭"],["فراولة","🍓"],["فطيرة","🥧"]] },
    "ق": { n: "قاف", d: 2, p: "فوق", c: true, w: [["قرد","🐒"],["قمر","🌙"],["قطة","🐱"],["قلم","✏️"],["قارب","⛵"]] },
    "ك": { n: "كاف", d: 0, p: "", c: true, w: [["كلب","🐶"],["كتاب","📖"],["كرة","⚽"],["كعكة","🎂"],["كرسي","🪑"]] },
    "ل": { n: "لام", d: 0, p: "", c: true, w: [["ليمون","🍋"],["لسان","👅"],["لمبة","💡"],["لحم","🥩"],["لعبة","🧸"]] },
    "م": { n: "ميم", d: 0, p: "", c: true, w: [["موز","🍌"],["مفتاح","🔑"],["مظلة","☂️"],["ماء","💧"],["مسجد","🕌"]] },
    "ن": { n: "نون", d: 1, p: "فوق", c: true, w: [["نجمة","⭐"],["نحلة","🐝"],["نمر","🐯"],["نار","🔥"],["نخلة","🌴"]] },
    "هـ": { n: "هاء", d: 0, p: "", c: true, w: [["هاتف","📱"],["هدية","🎁"],["هلال","🌙"],["هرم","🔺"],["هامستر","🐹"]] },
    "و": { n: "واو", d: 0, p: "", c: false, w: [["وردة","🌹"],["ورقة","🍃"],["وجه","🙂"],["وطواط","🦇"],["وحيد القرن","🦏"]] },
    "ي": { n: "ياء", d: 2, p: "تحت", c: true, w: [["يد","✋"],["يمامة","🕊️"],["يقطين","🎃"],["يخت","🛥️"],["ياسمين","🌼"]] }
  };
  const ALL = Object.keys(LET);
  const SIM = { "ب":"تثني", "ت":"بثن", "ث":"تبن", "ن":"بتي", "ي":"بتن", "ح":"جخ", "ج":"حخ", "خ":"حج", "د":"ذر", "ذ":"دز", "ر":"زد", "ز":"رذ", "س":"شص", "ش":"سص", "ص":"ضس", "ض":"صط", "ط":"ظض", "ظ":"طض", "ع":"غح", "غ":"عف", "ف":"قغ", "ق":"فك", "ك":"لق", "ل":"ك", "م":"نف", "و":"رز", "أ":"ل" };
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  function lettersBut(x, pref) {
    const out = [];
    const add = c => { if (c && c !== x && LET[c] && !out.includes(c) && out.length < 3) out.push(c); };
    shuf((SIM[x] || "").split("")).forEach(add);
    shuf(pref || []).forEach(add);
    shuf(ALL).forEach(add);
    return out;
  }
  const base = x => x.replace("ـ", "");
  const ini = x => LET[x].c ? base(x) + "ـ" : x;
  const wd = w => w[1] + " " + w[0];
  const dotsTxt = n => ["ليس فيه نقط", "نقطة واحدة", "نقطتان", "ثلاث نقط"][n];
  const posTxt = p => ({ "تحت": "تحت الحرف", "فوق": "فوق الحرف", "وسط": "في وسط الحرف", "": "ليس له نقط" })[p];
  const wordsNot = x => ALL.filter(l => l !== x).flatMap(l => LET[l].w);
  const first = w => w[0].slice(0, 1);

  // ===== أنواع الأسئلة لكل حرف =====
  const POOLS = [
    ["نتعرّف على الحرف", (x, ls) => {
      const L = LET[x];
      return [
        C(`ما اسم هذا الحرف: ( ${x} )؟`, [L.n, ...lettersBut(x, ls).map(l => LET[l].n)], `اسمه «${L.n}».`),
        C(`أين حرف «${L.n}»؟`, [x, ...lettersBut(x, ls)], `حرف ${L.n} شكله ( ${x} ).`),
        C(`كم نقطة في حرف ( ${x} )؟`, [0, 1, 2, 3].map(dotsTxt).sort((a, b) => (a === dotsTxt(L.d) ? -1 : b === dotsTxt(L.d) ? 1 : 0)), `حرف ${L.n}: ${dotsTxt(L.d)}.`),
        C(`أين مكان نقط حرف ( ${x} )؟`, ["تحت", "فوق", "وسط", ""].map(posTxt).sort((a, b) => (a === posTxt(L.p) ? -1 : b === posTxt(L.p) ? 1 : 0)), L.d ? `نقط حرف ${L.n} ${posTxt(L.p)}.` : `حرف ${L.n} ليس له نقط.`),
        C(`كيف نكتب حرف ${L.n} في أول الكلمة؟`, [ini(x), ...lettersBut(x, ls).map(ini)], `في أول الكلمة نكتبه هكذا: ${ini(x)} مثل «${L.w[0][0]}».`)
      ];
    }],
    ["أول حرف في الكلمة", (x, ls) => LET[x].w.map(w =>
      C(`ما الحرف الأول في كلمة «${w[0]}» ${w[1]}؟`, [x, ...lettersBut(x, ls)], `«${w[0]}» تبدأ بحرف ${LET[x].n} ( ${x} ).`))],
    ["أين الصورة؟", (x) => {
      const st = [`أيّ صورة تبدأ بحرف ( ${x} )؟`, `اختر الكلمة التي أولها حرف ( ${x} ):`, `أيّ هذه الأشياء يبدأ اسمه بحرف ${LET[x].n}؟`, `ابحث عن صورة تبدأ بصوت حرف ${LET[x].n}:`, `أيّ كلمة أولها ( ${x} )؟`];
      return LET[x].w.map((w, i) => C(st[i], [wd(w), ...shuf(wordsNot(x)).slice(0, 3).map(wd)], `«${w[0]}» تبدأ بحرف ( ${x} ).`));
    }],
    ["أكمل الحرف الناقص", (x, ls) => LET[x].w.map(w =>
      C(`أكمل بالحرف الناقص: (…)${w[0].slice(1)} ${w[1]}`, [x, ...lettersBut(x, ls)], `الكلمة «${w[0]}» أولها ( ${x} ).`))],
    ["ترتيب الحروف", (x) => {
      const i = ALL.indexOf(x), out = [];
      if (i < ALL.length - 1) out.push(C(`ما الحرف الذي يأتي بعد ( ${x} ) في الحروف الهجائية؟`, [ALL[i + 1], ...shuf(ALL.filter(l => l !== ALL[i + 1] && l !== x)).slice(0, 3)], `${x} ثم ${ALL[i + 1]}`));
      if (i > 0) out.push(C(`ما الحرف الذي يأتي قبل ( ${x} ) في الحروف الهجائية؟`, [ALL[i - 1], ...shuf(ALL.filter(l => l !== ALL[i - 1] && l !== x)).slice(0, 3)], `${ALL[i - 1]} ثم ${x}`));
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

  function build(pools) {
    const seen = new Set();
    const lists = pools.map(p => ({ name: p[0], qs: p[1].filter(q => !seen.has(q.q) && seen.add(q.q)) }));
    const levels = [];
    for (let i = 0; i < 10; i++) {
      const k = Math.min(i, lists.length - 1), qs = [];
      for (let j = k; j < lists.length && qs.length < 10; j++) while (lists[j].qs.length && qs.length < 10) qs.push(lists[j].qs.shift());
      for (let j = 0; j < lists.length && qs.length < 10; j++) while (lists[j].qs.length && qs.length < 10) qs.push(lists[j].qs.shift());
      levels.push({ name: i === 9 ? "التحدي الكبير" : i >= lists.length ? "مراجعة" : lists[k].name, questions: qs });
    }
    return levels;
  }

  function letterSection(x) {
    const L = LET[x];
    return { icon: "🔤", h: `حرف ${L.n} ( ${x} )`,
      html: `<p style="font-size:2.6em;text-align:center;margin:.2em 0">${x}</p>
        <p>اسمه <b>${L.n}</b>، و${L.d ? `فيه ${dotsTxt(L.d)} ${posTxt(L.p)}` : "ليس فيه نقط"}. في أول الكلمة نكتبه هكذا: <b>${ini(x)}</b></p>
        <p>كلمات تبدأ بحرف ${L.n}:</p><ul>${L.w.map(w => `<li>${w[1]} ${w[0]}</li>`).join("")}</ul>` };
  }

  function letterLesson(id, title, ls, extraSec) {
    seed = 11 + id.length * 37 + ls.join("").charCodeAt(0);
    const pools = POOLS.map(([name, gen]) => [name, shuf(ls.flatMap(x => gen(x, ls)))]);
    registerLesson({ id, title,
      intro: `هيا نتعرّف على حروف جديدة: ${ls.map(x => `${LET[x].n} ( ${x} )`).join(" و")}. سنرى شكل كل حرف ونقطه، ونعرف كلمات تبدأ به. 🌟`,
      sections: [...(extraSec || []), ...ls.map(letterSection),
        { icon: "💡", h: "نصيحة للبطل", html: `<p>قل اسم الصورة بصوت عالٍ، واسمع أول صوت فيها: هو الحرف الأول! مثل: «${LET[ls[0]].w[0][0]}» تبدأ بـ ( ${ls[0]} ).</p>` }],
      terms: ls.map(x => ({ t: `${x} (${LET[x].n})`, d: LET[x].w.slice(0, 3).map(w => w[0]).join("، ") })),
      levels: build(pools) });
  }

  // ===== الدرس 1: مهارات الاستعداد =====
  (() => {
    seed = 1001;
    const CAT = {
      "فاكهة": [["تفاحة","🍎"],["موزة","🍌"],["عنب","🍇"],["برتقالة","🍊"],["فراولة","🍓"],["بطيخة","🍉"],["ليمونة","🍋"],["كمثرى","🍐"]],
      "حيوانات": [["قطة","🐱"],["كلب","🐶"],["أسد","🦁"],["فيل","🐘"],["أرنب","🐰"],["بقرة","🐄"],["حصان","🐎"],["قرد","🐒"]],
      "مواصلات": [["سيارة","🚗"],["حافلة","🚌"],["طائرة","✈️"],["قطار","🚆"],["دراجة","🚲"],["سفينة","🚢"],["تاكسي","🚕"],["إسعاف","🚑"]],
      "ملابس": [["قميص","👕"],["فستان","👗"],["بنطلون","👖"],["حذاء","👞"],["قبعة","🧢"],["جورب","🧦"],["معطف","🧥"],["وشاح","🧣"]],
      "أدوات مدرسية": [["قلم","✏️"],["كتاب","📖"],["حقيبة","🎒"],["مقص","✂️"],["مسطرة","📏"],["ألوان","🖍️"],["كراسة","📒"],["ممحاة","🧽"]]
    };
    const cats = Object.keys(CAT);
    const SOUND = [["القطة","🐱","مياو"],["الكلب","🐶","هو هو"],["البقرة","🐄","مووو"],["الخروف","🐑","ماااء"],["الديك","🐓","كوكو كوكو"],["البطة","🦆","كواك كواك"],["الأسد","🦁","زئير"],["الحمار","🐴","نهيق"],["العصفور","🐦","زقزقة"],["الحصان","🐎","صهيل"]];
    const COLOR = [["الموزة","🍌","أصفر"],["الطماطم","🍅","أحمر"],["الضفدع","🐸","أخضر"],["الغيمة","☁️","أبيض"],["البرتقالة","🍊","برتقالي"],["العنب","🍇","بنفسجي"],["التفاحة الخضراء","🍏","أخضر"],["الفراولة","🍓","أحمر"],["الليمونة","🍋","أصفر"],["البطريق","🐧","أسود وأبيض"],["الدب","🐻","بني"],["الشمس","☀️","أصفر"],["الحوت","🐳","أزرق"],["الخيار","🥒","أخضر"]];
    const colors = ["أحمر","أصفر","أخضر","أزرق","أبيض","برتقالي","بنفسجي","بني","أسود وأبيض"];
    const P = [[], [], [], [], [], [], []];
    // 1 الصورة المختلفة
    cats.forEach(c => { for (let k = 0; k < 4; k++) { const own = shuf(CAT[c]).slice(0, 3), oc = shuf(cats.filter(x => x !== c))[0], odd = shuf(CAT[oc])[0];
      P[0].push(C(`أيّ صورة مختلفة عن الباقي؟ ${own.map(x => x[1]).join(" ")} … (${k + 1})`.replace(` … (${k + 1})`, k ? ` (${k + 1})` : ""), [wd(odd), ...own.map(wd)], `${odd[0]} ليس من ${c}، والباقي من ${c}.`)); } });
    // 2 الصورة المطابقة
    cats.forEach(c => CAT[c].slice(0, 5).forEach(x => P[1].push(C(`أيّ صورة تشبه هذه تمامًا؟ <span style="font-size:1.6em">${x[1]}</span>`, [x[1], ...shuf(CAT[c].filter(y => y !== x)).slice(0, 3).map(y => y[1])], `${x[0]} = ${x[0]}`))));
    // 3 إلى أي مجموعة؟
    cats.forEach(c => CAT[c].slice(2, 7).forEach(x => P[2].push(C(`إلى أيّ مجموعة تنتمي ${x[0]} ${x[1]}؟`, [c, ...cats.filter(y => y !== c).slice(0, 3)], `${x[0]} من ${c}.`))));
    // 4 الأصوات
    SOUND.forEach(([n, e, s]) => { P[3].push(C(`ماذا يقول ${n} ${e}؟`, [s, ...shuf(SOUND.filter(x => x[2] !== s)).slice(0, 3).map(x => x[2])], `${n} يقول «${s}».`)); P[3].push(C(`من يصدر صوت «${s}»؟`, [`${e} ${n}`, ...shuf(SOUND.filter(x => x[2] !== s)).slice(0, 3).map(x => `${x[1]} ${x[0]}`)], "")); });
    // 5 الألوان
    COLOR.forEach(([n, e, c]) => P[4].push(C(`ما لون ${n} ${e}؟`, [c, ...shuf(colors.filter(x => x !== c)).slice(0, 3)], `${n} لونها ${c}.`)));
    // 6 صح أم خطأ
    cats.forEach(c => CAT[c].slice(0, 4).forEach((x, i) => { const oc = cats[(cats.indexOf(c) + 1 + i % 3) % cats.length]; P[5].push(i % 2 ? T(`${x[0]} ${x[1]} من ${c}.`, true, "صح.") : T(`${x[0]} ${x[1]} من ${oc}.`, false, `خطأ: ${x[0]} من ${c}.`)); }));
    // 7 الأول والأخير
    for (let k = 0; k < 14; k++) { const c = cats[k % cats.length], row = shuf(CAT[c]).slice(0, 4); const last = k % 2; P[6].push(C(`في هذا الصف: ${row.map(x => x[1]).join(" ← ")}  ما الصورة ${last ? "الأخيرة" : "الأولى"}؟ (نبدأ من اليمين)`, (last ? [row[3], row[0], row[1], row[2]] : row).map(wd), "")); }
    registerLesson({ id: "kg1-ar-1", title: "الوعي البصري والصوتي ومهارات الإدراك",
      intro: "قبل أن نتعلّم الحروف، ندرّب عيوننا وآذاننا: نلاحظ المتشابه والمختلف، ونسمع الأصوات، ونعرف الألوان والمجموعات. 👀👂",
      sections: [{ icon: "👀", h: "الوعي البصري", html: "<p>نلاحظ الصور جيدًا: ما المتشابه؟ ما المختلف؟ إلى أي مجموعة ينتمي كل شيء (فاكهة – حيوانات – مواصلات – ملابس – أدوات مدرسية)؟</p>" },
        { icon: "👂", h: "الوعي السمعي", html: "<p>نستمع للأصوات حولنا: القطة تقول مياو، والبقرة تقول مووو، والديك يقول كوكو كوكو.</p>" },
        { icon: "✏️", h: "الاستعداد للكتابة", html: "<p>نمسك القلم جيدًا، ونتتبع الخطوط من <b>اليمين إلى اليسار</b>، لأن اللغة العربية تُكتب من اليمين.</p>" }],
      terms: [{ t: "متشابه", d: "يشبه بعضه" }, { t: "مختلف", d: "لا يشبه الباقي" }, { t: "مجموعة", d: "أشياء من نوع واحد" }],
      levels: build([["الصورة المختلفة", shuf(P[0])], ["الصورة المطابقة", shuf(P[1])], ["إلى أيّ مجموعة؟", shuf(P[2])], ["أصوات الحيوانات", shuf(P[3])], ["الألوان", shuf(P[4])], ["صح أم خطأ؟", shuf(P[5])], ["الأول والأخير", shuf(P[6])]]) });
  })();

  letterLesson("kg1-ar-2", "الحروف (أ – ب – ت – ث)", ["أ", "ب", "ت", "ث"]);
  letterLesson("kg1-ar-3", "الحروف (ج – ح – خ)", ["ج", "ح", "خ"]);
  letterLesson("kg1-ar-4", "الحروف (د – ذ – ر – ز)", ["د", "ذ", "ر", "ز"]);
  letterLesson("kg1-ar-5", "الحروف (س – ش – ص – ض)", ["س", "ش", "ص", "ض"]);
  letterLesson("kg1-ar-6", "الحروف (ط – ظ – ع – غ)", ["ط", "ظ", "ع", "غ"]);
  letterLesson("kg1-ar-7", "الحروف (ف – ق – ك – ل)", ["ف", "ق", "ك", "ل"]);
  letterLesson("kg1-ar-8", "الحروف (م – ن – هـ – و – ي)", ["م", "ن", "هـ", "و", "ي"]);
  letterLesson("kg1-ar-9", "الحروف المتشابهة (ب – ت – ث – ن – ي)", ["ب", "ت", "ث", "ن", "ي"],
    [{ icon: "🔍", h: "النقط تفرّق بينها", html: "<p>الحروف ب ت ث ن ي تتشابه في الشكل، ونفرّق بينها بالنقط: <b>ب</b> نقطة تحت، <b>ت</b> نقطتان فوق، <b>ث</b> ثلاث نقط فوق، <b>ن</b> نقطة فوق، <b>ي</b> نقطتان تحت.</p>" }]);

  // ===== الدرس 10: مراجعة كل الحروف وترتيبها =====
  (() => {
    seed = 4343;
    const pools = POOLS.map(([name, gen]) => [name, shuf(ALL.flatMap(x => gen(x, ALL)))]);
    registerLesson({ id: "kg1-ar-10", title: "مراجعة الحروف وترتيبها",
      intro: "تعرّفنا على ٢٨ حرفًا! هيا نراجعها ونحفظ ترتيبها: أ ب ت ث ج ح خ … 🏆",
      sections: [{ icon: "🔤", h: "الحروف الهجائية بالترتيب", html: `<p style="font-size:1.7em;text-align:center;letter-spacing:.25em;line-height:1.8">${ALL.join(" ")}</p>` },
        { icon: "🖼️", h: "حرف وصورة", html: `<ul>${ALL.map(x => `<li><b>${x}</b> (${LET[x].n}): ${LET[x].w[0][1]} ${LET[x].w[0][0]}</li>`).join("")}</ul>` }],
      terms: ALL.map(x => ({ t: x, d: LET[x].n })),
      levels: build(pools) });
  })();
})();
