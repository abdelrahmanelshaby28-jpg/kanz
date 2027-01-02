(() => {
  const CAT = window.CATALOG;
  const app = document.getElementById("app");
  const KEY = "faheem-progress";

  /* ---------- التخزين (تقدّم الطالب على جهازه) ---------- */
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };
  const best = (lid, lvl) => (load()[lid] || {})[lvl];
  function record(lid, lvl, score) {
    const p = load();
    p[lid] = p[lid] || {};
    if (!(p[lid][lvl] >= score)) p[lid][lvl] = score;
    save(p);
    paintPoints();
  }
  function paintPoints() {
    let t = 0;
    Object.values(load()).forEach(l => Object.values(l).forEach(s => (t += s * 10)));
    document.getElementById("points").textContent = t;
  }
  // عدد أسئلة كل مستوى في الدروس اللي اتفتحت، عشان صفحة المادة تحسب النجوم صح (مش كل المستويات 10)
  const TOTALS = "faheem-totals";
  const totals = () => { try { return JSON.parse(localStorage.getItem(TOTALS)) || {}; } catch { return {}; } };
  function noteTotals(lid, d) {
    const t = totals();
    t[lid] = d.levels.map(l => (l.questions || []).filter(playable).length);
    try { localStorage.setItem(TOTALS, JSON.stringify(t)); } catch {}
  }
  const readKey = (k, empty) => { try { return JSON.parse(localStorage.getItem(k)) || empty; } catch { return empty; } };
  const writeKey = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const MISTAKES = "faheem-mistakes", LAST = "faheem-last", EXAM = "faheem-exam", EXAM_LOG = "faheem-exam-log";
  // رقم واتساب استقبال بلاغات الأخطاء، بصيغة دولية من غير + (مثال: 2010XXXXXXXX). فاضي = زرار البلاغ مخفي
  const REPORT_WA = "201111251122";
  const SITE = "https://abdelrahmanelshaby28-jpg.github.io/kanz/";

  /* ---------- أخطاء الطالب: السؤال يفضل في القايمة لحد ما يتجاوب صح مرتين ---------- */
  const MASTER = 2, MAX_MISTAKES = 500;
  // بصمة نص السؤال: لو ترتيب الأسئلة اتغيّر بعد تحديث الدرس نلاقي نفس السؤال، ولو اتشال نستبعده
  const sign = q => { let h = 5381; for (const c of String(q.q)) h = (h * 33 + c.codePointAt(0)) >>> 0; return h; };
  const mistakes = () => { const m = readKey(MISTAKES, []); return Array.isArray(m) ? m.filter(x => x && findLesson(x.l)) : []; };
  function noteAnswer(it, ok) {
    const list = mistakes(), h = sign(it.q), k = list.findIndex(x => x.l === it.lid && x.h === h);
    if (ok) {
      if (k < 0) return;
      list[k].n = (list[k].n || 0) + 1;
      if (list[k].n >= MASTER) list.splice(k, 1);
    } else {
      if (k >= 0) list.splice(k, 1);
      list.push({ l: it.lid, v: it.lvl, q: it.qi, h, n: 0 });
    }
    writeKey(MISTAKES, list.slice(-MAX_MISTAKES));
  }
  const starCount = (score, total) => {
    const r = score / total;
    return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0;
  };
  const stars = n => `<span class="stars">${[0, 1, 2].map(i => `<span class="${i < n ? "" : "off"}">⭐</span>`).join("")}</span>`;

  // عدد الدروس الجاهزة (التي لها ملف) في المادة
  const ready = s => s.lessons.filter(l => l.file).length;

  /* ---------- نصوص الواجهة حسب لغة الدرس (lang: "en" للدروس الإنجليزية) ---------- */
  const AR = {
    terms: "كلمات مهمة", quiz: n => `🎯 تحدّي الـ ${n} سؤال`,
    hint: (lo, hi) => lo === 10 && hi === 10 ? "كل مستوى 10 أسئلة. جاوب صح على 9 أو أكثر عشان تاخد 3 نجوم!"
      : `${lo === hi ? `كل مستوى فيه ${lo}` : `كل مستوى فيه من ${lo} إلى ${hi}`} ${hi > 10 ? "سؤال" : "أسئلة"}. جاوب صح على 90% أو أكثر عشان تاخد 3 نجوم!`,
    answerIs: "الإجابة الصحيحة:", yours: "إجابتك:", share: "شارك على واتساب", report: "🚩 بلّغ عن غلطة", level: i => `المستوى ${i}`, notStarted: "لم يبدأ", best: (b, n) => `أفضل نتيجة ${b} / ${n}`,
    qOf: (i, n) => `سؤال ${i} من ${n}`, yes: "✔️ صح", no: "✖️ خطأ",
    right: "🎉 إجابة صحيحة!", wrong: "💡 مش دي… خلّينا نفهمها",
    next: "السؤال التالي ←", result: "النتيجة ←", nextLevel: "المستوى التالي ←", again: "إعادة المستوى", back: "رجوع للدرس",
    msgs: ["حاول تاني، إنت قدّها 💪", "بداية كويسة! راجع الشرح وجرّب تاني", "شاطر! قرّبت من القمة", "ممتاز! إنت بطل 🏆"]
  };
  const EN = {
    terms: "Key words", quiz: n => `🎯 The ${n}-Question Challenge`,
    hint: (lo, hi) => lo === 10 && hi === 10 ? "Each level has 10 questions. Get 9 or more right to earn 3 stars!"
      : `Each level has ${lo === hi ? lo : `${lo} to ${hi}`} questions. Get 90% or more right to earn 3 stars!`,
    answerIs: "Correct answer:", yours: "Your answer:", share: "Share on WhatsApp", report: "🚩 Report a mistake", level: i => `Level ${i}`, notStarted: "Not started", best: (b, n) => `Best score ${b} / ${n}`,
    qOf: (i, n) => `Question ${i} of ${n}`, yes: "✔️ True", no: "✖️ False",
    right: "🎉 Correct!", wrong: "💡 Not quite… here is why",
    next: "Next question →", result: "See result →", nextLevel: "Next level →", again: "Try again", back: "Back to lesson",
    msgs: ["Try again, you can do it 💪", "Good start! Review the lesson and try again", "Well done! Almost at the top", "Excellent! You are a champion 🏆"]
  };
  const FR = {
    terms: "Mots clés", quiz: n => `🎯 Le défi des ${n} questions`,
    hint: (lo, hi) => lo === 10 && hi === 10 ? "Chaque niveau compte 10 questions. 9 bonnes réponses ou plus pour gagner 3 étoiles !"
      : `Chaque niveau compte ${lo === hi ? lo : `${lo} à ${hi}`} questions. 90 % de bonnes réponses ou plus pour gagner 3 étoiles !`,
    answerIs: "Bonne réponse :", yours: "Ta réponse :", share: "Partager sur WhatsApp", report: "🚩 Signaler une erreur", level: i => `Niveau ${i}`, notStarted: "Pas commencé", best: (b, n) => `Meilleur score ${b} / ${n}`,
    qOf: (i, n) => `Question ${i} sur ${n}`, yes: "✔️ Vrai", no: "✖️ Faux",
    right: "🎉 Bonne réponse !", wrong: "💡 Pas tout à fait… voici pourquoi",
    next: "Question suivante →", result: "Voir le résultat →", nextLevel: "Niveau suivant →", again: "Recommencer", back: "Retour à la leçon",
    msgs: ["Essaie encore, tu peux le faire 💪", "Bon début ! Relis la leçon et réessaie", "Bravo ! Tu y es presque", "Excellent ! Tu es un champion 🏆"]
  };
  const L = d => (d.lang === "en" ? EN : d.lang === "fr" ? FR : AR);
  /* every lesson that has a level renderer under play/lvl/ (the play data's own ids) */
  const PLAY_LEVEL = new Set("kg1-ar-1 kg1-ar-10 kg1-ar-11 kg1-ar-12 kg1-ar-13 kg1-ar-14 kg1-ar-15 kg1-ar-16 kg1-ar-17 kg1-ar-18 kg1-ar-19 kg1-ar-2 kg1-ar-20 kg1-ar-21 kg1-ar-22 kg1-ar-23 kg1-ar-24 kg1-ar-25 kg1-ar-26 kg1-ar-27 kg1-ar-28 kg1-ar-29 kg1-ar-3 kg1-ar-30 kg1-ar-31 kg1-ar-32 kg1-ar-33 kg1-ar-34 kg1-ar-35 kg1-ar-36 kg1-ar-37 kg1-ar-38 kg1-ar-39 kg1-ar-4 kg1-ar-40 kg1-ar-42 kg1-ar-43 kg1-ar-44 kg1-ar-45 kg1-ar-46 kg1-ar-47 kg1-ar-48 kg1-ar-49 kg1-ar-5 kg1-ar-50 kg1-ar-51 kg1-ar-52 kg1-ar-53 kg1-ar-54 kg1-ar-55 kg1-ar-56 kg1-ar-57 kg1-ar-58 kg1-ar-59 kg1-ar-6 kg1-ar-60 kg1-ar-61 kg1-ar-62 kg1-ar-63 kg1-ar-64 kg1-ar-65 kg1-ar-66 kg1-ar-67 kg1-ar-68 kg1-ar-69 kg1-ar-7 kg1-ar-70 kg1-ar-71 kg1-ar-72 kg1-ar-73 kg1-ar-74 kg1-ar-75 kg1-ar-76 kg1-ar-77 kg1-ar-8 kg1-ar-9 kg1-dis-1 kg1-dis-10 kg1-dis-11 kg1-dis-12 kg1-dis-2 kg1-dis-3 kg1-dis-4 kg1-dis-5 kg1-dis-6 kg1-dis-7 kg1-dis-8 kg1-dis-9 kg1-en-1 kg1-en-10 kg1-en-11 kg1-en-12 kg1-en-13 kg1-en-14 kg1-en-15 kg1-en-16 kg1-en-17 kg1-en-18 kg1-en-19 kg1-en-2 kg1-en-20 kg1-en-21 kg1-en-22 kg1-en-3 kg1-en-4 kg1-en-5 kg1-en-6 kg1-en-7 kg1-en-8 kg1-en-9 kg1-ma-1 kg1-ma-10 kg1-ma-11 kg1-ma-12 kg1-ma-13 kg1-ma-14 kg1-ma-15 kg1-ma-2 kg1-ma-3 kg1-ma-4 kg1-ma-5 kg1-ma-6 kg1-ma-7 kg1-ma-8 kg1-ma-9 kg1-me-1 kg1-me-10 kg1-me-11 kg1-me-12 kg1-me-13 kg1-me-14 kg1-me-15 kg1-me-2 kg1-me-3 kg1-me-4 kg1-me-5 kg1-me-6 kg1-me-7 kg1-me-8 kg1-me-9 kg1-rel-1 kg1-rel-2 kg1-rel-3 kg1-rel-4 kg1-rel-5 kg1-rel-6 kg1-rel-7 kg1-rel-8 kg2-ar-1 kg2-ar-10 kg2-ar-2 kg2-ar-3 kg2-ar-4 kg2-ar-5 kg2-ar-6 kg2-ar-7 kg2-ar-8 kg2-ar-9 kg2-ar-adab kg2-ar-exp1 kg2-ar-exp2 kg2-ar-exp3 kg2-ar-rev105 kg2-ar-song1 kg2-ar-song2 kg2-ar-song3 kg2-ar-story1 kg2-ar-story2 kg2-ar-story3 kg2-ar-t2song1 kg2-ar-t2song2 kg2-ar-t2song3 kg2-ar-t2story1 kg2-ar-t2story2 kg2-ar-t2story3 kg2-ar-u1l1 kg2-ar-u1l2 kg2-ar-u1l3 kg2-ar-u1l4 kg2-ar-u1l5 kg2-ar-u2l1 kg2-ar-u2l2 kg2-ar-u2l3 kg2-ar-u2l4 kg2-ar-u2l5 kg2-ar-u3l1 kg2-ar-u3l2 kg2-ar-u3l3 kg2-ar-u3l4 kg2-ar-u3l5 kg2-dis-1 kg2-dis-10 kg2-dis-11 kg2-dis-2 kg2-dis-3 kg2-dis-4 kg2-dis-5 kg2-dis-6 kg2-dis-7 kg2-dis-8 kg2-dis-9 kg2-en-1 kg2-en-2 kg2-en-3 kg2-en-4 kg2-en-5 kg2-en-6 kg2-en-bm1 kg2-en-bm10 kg2-en-bm2 kg2-en-bm3 kg2-en-bm4 kg2-en-bm5 kg2-en-bm6 kg2-en-bm7 kg2-en-bm8 kg2-en-bm9 kg2-en-fm1 kg2-en-fm2 kg2-en-fm3 kg2-en-fm4 kg2-en-fm5 kg2-en-fm6 kg2-en-manners1 kg2-en-manners2 kg2-en-manners3 kg2-en-manners4 kg2-en-num1 kg2-en-num2 kg2-en-r1 kg2-en-r2 kg2-en-r3 kg2-en-r4 kg2-en-review kg2-en-t2ask1 kg2-en-t2end1 kg2-en-t2end2 kg2-en-t2end3 kg2-en-t2end4 kg2-en-t2rev1 kg2-en-t2review kg2-en-t2song1 kg2-en-t2story1 kg2-en-t2u1 kg2-en-t2u1lesson3 kg2-en-t2u1numbers kg2-en-t2u1practice kg2-en-t2u2 kg2-en-t2u2ask kg2-en-t2u2lesson3 kg2-en-t2u2practice kg2-en-t2u2rev kg2-en-t2u2song kg2-en-t2u2story kg2-en-t2u3 kg2-en-t2u3ask kg2-en-t2u3lesson3 kg2-en-t2u3practice kg2-en-t2u3rev kg2-en-t2u3song kg2-en-t2u3story kg2-en-t2u4 kg2-en-t2u4ask kg2-en-t2u4lesson3 kg2-en-t2u4practice kg2-en-t2u4rev kg2-en-t2u4song kg2-en-t2u4story kg2-en-u1 kg2-en-u1story kg2-en-u2 kg2-en-u2story kg2-en-u3 kg2-en-u3story kg2-en-u4 kg2-en-u4story kg2-ma-1 kg2-ma-10 kg2-ma-11 kg2-ma-12 kg2-ma-13 kg2-ma-14 kg2-ma-15 kg2-ma-16 kg2-ma-17 kg2-ma-18 kg2-ma-19 kg2-ma-2 kg2-ma-20 kg2-ma-3 kg2-ma-4 kg2-ma-5 kg2-ma-6 kg2-ma-7 kg2-ma-8 kg2-ma-9 kg2-me-1 kg2-me-10 kg2-me-11 kg2-me-12 kg2-me-2 kg2-me-3 kg2-me-4 kg2-me-5 kg2-me-6 kg2-me-7 kg2-me-8 kg2-me-9 kg2-rel-1 kg2-rel-10 kg2-rel-2 kg2-rel-3 kg2-rel-4 kg2-rel-5 kg2-rel-6 kg2-rel-7 kg2-rel-8 kg2-rel-9".split(" "));
  const dirAttr = d => (!d.lang || d.lang === "ar" ? "" : `dir="ltr" lang="${d.lang}"`);

  // في الدروس العربية: التعبيرات الرياضية (مثل 12 + 18 = 6 × (2 + 3)) تُعرض من اليسار لليمين
  // يشمل الأعداد السالبة، الكسور 3/4، القيمة المطلقة |−3|، المتغير x، ورموز المقارنة المنفردة
  // (يشمل أيضًا الجذور √ ∛ و± وπ و∞ ورموز المجموعات والفترات المفتوحة مثل ]2, 5[ )
  // (وأيضًا الحروف الكبيرة A-Z ورموز الهندسة Δ ∠ ≡ ° والأسهم ⟹ والأرقام السفلية في الصيغ الكيميائية مثل H₂O)
  // التعبير الرياضي كوحدة واحدة: حروف لاتينية وأرقام ورموز ومسافات بينها،
  // ثم يُعزل بـ<bdi dir="ltr"> حتى لا يقلب اتجاه السطر العربي ترتيبه.
  const MATH = /[A-Za-z0-9\u0660-\u0669\u00B2\u00B3\u00B9\u02B0-\u02FF\u1D00-\u1DBF\u2070-\u209F\u0370-\u03FF\u2190-\u21FF+\-−–×÷*/^=<>≤≥().,:%|°′\[\]{}!?'" ]+/g;
  const HAS_MATH = /[A-Za-z0-9\u0660-\u0669\u00B2\u00B3\u00B9\u2070-\u207F\u2090-\u209C\u1D00-\u1DBF\u0370-\u03FF]/;
  const count = (s, c) => s.split(c).length - 1;
  function terms(d) {
    const list = Array.isArray(d && d.terms) ? d.terms : [];
    return list.map(t => {
      if (Array.isArray(t)) return [t[0] == null ? "" : t[0], t[1] == null ? "" : t[1]];
      if (t && typeof t === "object") return [t.t || t.w || t.word || t.term || "", t.d || t.m || t.def || t.definition || ""];
      return [t == null ? "" : String(t), ""];
    }).filter(pair => pair[0] || pair[1]).map(([w, m]) => {
      // رمز مقارنة وحده (>, <, ≥ …) داخل بطاقة كلمة مهمة ينقلب في السياق العربي،
      // فيُعزل داخل bdi ltr حتى يظهر كما هو مع اسمه.
      const bare = w && !/<(span|bdi)/i.test(w) && !/[\u0621-\u064A\u066E-\u06D3\u06FA-\u06FF]/.test(w) &&
        !/\s/.test(w) && /[<>=≠≤≥±]/.test(w);
      return [bare ? `<bdi dir="ltr">${w}</bdi>` : w, m];
    });
  }

  // الأس المكتوب بعلامة ^ (س^٢ ، 10^-3 ، a^(m+n)) يظهر أسًّا مرفوعًا. دروس الكمبيوتر مستثناة: العلامة فيها جزء من الكود
  const POWER = /\^(?:\(((?:[^()]|\([^()]*\))+)\)|\{([^{}]+)\}|([−\-+±]?(?:\d+(?:\.\d+)?(?![A-Za-z\d])|[٠-٩]+(?:٫[٠-٩]+)?|[A-Za-zα-ω](?![A-Za-z])|[ء-ي]ـ?(?![ء-ي]))))/g;
  function raisePowers(root, lid) {
    if (!root) return;
    if (!/-ict-/.test(lid)) caretPowers(root);
    // مكان الأس: على شمال الأساس العربي (س²)، وعلى يمين الأساس اللاتيني (10²³ ، eˢ)
    root.querySelectorAll("sup, sub").forEach(s => {
      if (!s.previousSibling || s.closest("svg") || getComputedStyle(s.parentNode).direction !== "rtl") return;
      const p = s.previousSibling, t = p.textContent, ar = /[\u0621-\u064A\u0660-\u0669]/.test(s.textContent);
      if (/[\u0621-\u064A\u0660-\u0669]$/.test(t)) { if (ar) s.dir = "rtl"; return; }
      if (!/[A-Za-z0-9)\]]$/.test(t)) return;
      if (p.nodeName === "BDI" && p.dir === "ltr") { if (ar) s.dir = "rtl"; p.append(s); return; }
      if (p.nodeType === 3) wrapFormula(p, s, ar);
    });
  }
  // صيغة لاتينية لوحدها وسط كلام عربي (CO₃²⁻ ، 10⁻¹⁵ ، eˢ) تتعزل كقطعة واحدة. لو جزء من معادلة أطول بنسيبها للمتصفح
  function wrapFormula(p, s, ar) {
    const t = p.data;
    const base = t.match(ar ? /(?<![A-Za-z])[A-Za-z]$/ : /(?:\(?\d+(?:\.\d+)?\s*[×x]\s*10|[A-Za-z0-9.]+)$/);
    if (!base) return;
    const lead = t.slice(0, base.index).replace(/[\s(]+$/, ""), prev = p.previousSibling;
    // جزء من معادلة بدأت قبله (H₂O ، Mg(HCO₃)₂): العزل هنا يقطع المعادلة ويلخبط ترتيبها
    if (!ar && (/[A-Za-z0-9+=→⇌×<>≈\-−\/^\])]$/.test(lead) || (!lead && prev && /^(?:SU[BP]|BDI)$/.test(prev.nodeName)))) return;
    const open = base[0].startsWith("(") ? 1 : 0, start = base.index + open, parts = [];
    let n = s, depth = 0, cut = 0;
    if (ar) { parts.push(s); n = null; }
    while (n) {
      if (/^SU[BP]$/.test(n.nodeName)) { parts.push(n); n = n.nextSibling; continue; }
      if (n.nodeType !== 3) break;
      cut = 0;
      for (const c of n.data) {
        if (c === "(" && /[A-Za-z0-9]/.test(n.data[cut + 1] || "")) depth++;
        else if (c === ")" && depth) depth--;
        else if (!/[A-Za-z0-9]/.test(c)) break;
        cut++;
      }
      if (cut < n.data.length) break;
      parts.push(n); cut = 0; n = n.nextSibling;
    }
    const rest = n ? n.textContent.slice(n.nodeType === 3 ? cut : 0) : "";
    if (!ar && (depth || !/^\s*(?:$|[\u0600-\u06FF).,:؟«»])/.test(rest))) return;
    const b = document.createElement("bdi");
    b.dir = "ltr";
    b.append(t.slice(start));
    p.data = t.slice(0, start);
    p.after(b);
    parts.forEach(x => { if (x.nodeType !== 3 && ar) x.dir = "rtl"; b.append(x); });
    if (n && n.nodeType === 3 && cut) { b.append(n.data.slice(0, cut)); n.data = n.data.slice(cut); }
  }
  function caretPowers(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) if (w.currentNode.nodeValue.includes("^") && !w.currentNode.parentNode.closest("svg, code, script, style")) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const t = n.nodeValue, rtl = getComputedStyle(n.parentNode).direction === "rtl", frag = document.createDocumentFragment();
      let last = 0;
      for (const m of t.matchAll(POWER)) {
        const s = document.createElement("sup"), before = t.slice(last, m.index), arabic = /[ء-ي٠-٩]/.test(m[0]);
        s.textContent = m[1] || m[2] || m[3];
        if (!m.index) continue;
        const latin = rtl && /[A-Za-z0-9\]]/.test(t[m.index - 1]);
        if (latin && !(arabic && /(?:\]|(?<![A-Za-z])[A-Za-z])$/.test(before))) {
          // الصيغة العلمية (6.02 × 10^23) وسط سطر عربي تتعزل كقطعة واحدة، وأي أساس لاتيني تاني يفضل زي ما هو
          const base = before.match(/\d+(?:\.\d+)?\s*[×x]\s*10$/);
          if (!base) continue;
          const b = document.createElement("bdi");
          b.dir = "ltr";
          b.append(base[0], s);
          frag.append(before.slice(0, base.index), b);
        } else frag.append(before, s);
        last = m.index + m[0].length;
      }
      if (last) { frag.append(t.slice(last)); n.replaceWith(frag); }
    });
  }

  function fixMath(root) {
    if (!root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (w.nextNode()) if (!w.currentNode.parentNode.closest("svg, bdi, script, style, code, [dir=\"ltr\"], [style*=\"isolate\"]")) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const t = n.nodeValue;
      if (!HAS_MATH.test(t)) return;
      // العزل غرضه النص العربي المخلوط برياضيات؛ نص لاتيني خالص (دروس الإنجليزي) ما يتلمسش
      if (!/[\u0600-\u06FF]/.test(t)) return;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      MATH.lastIndex = 0;
      while ((m = MATH.exec(t))) {
        let s = m[0], start = m.index;
        // قوس زائد في آخر التعبير يخص النص العربي المحيط، لا التعبير
        while (s.endsWith(")") && count(s, ")") > count(s, "(")) s = s.slice(0, -1);
        // نقطتان أو فاصلة أو قوس زائد أو مسافة في أول التعبير تخص النص العربي المحيط
        for (let g = 0; g < 60 && s; g++) {
          const c0 = s[0];
          if (c0 === " " || c0 === ":" || c0 === ";" || c0 === "،" || c0 === "؛" ||
              (c0 === "(" && count(s, "(") > count(s, ")"))) { s = s.slice(1); start++; continue; }
          break;
        }
        // المسافة في آخر التعبير تفضل في النص العربي (وإلا التصقت الكلمة اللي بعده)
        s = s.replace(/ +$/, "");
        // لا نعزل كلامًا لاتينيًا عاديًا: لازم رقم أو علامة حسابية، وإلا انفرطت الجملة الإنجليزية
        if (!s || !HAS_MATH.test(s) || !/[0-9\u0660-\u0669=+\u00D7\u00F7\u221A^%\u2264\u2265\u2212]/.test(s)) continue;
        if (start > last) frag.append(t.slice(last, start));
        const b = document.createElement("bdi");
        b.dir = "ltr";
        b.textContent = s;
        frag.append(b);
        last = start + s.length;
        MATH.lastIndex = last;
      }
      if (last < t.length) frag.append(t.slice(last));
      n.replaceWith(frag);
    });
  }

  // رسم سلسلة خانات بينها أسهم، تستخدمه ملفات الدروس: chainSVG([{t, s, c}], ltr, label)
  // رسم خط أعداد من min إلى max مع نقاط مميزة: numLineSVG(-5, 5, [{v: -3, t: "−3", c: "#e5484d"}], label)
  window.numLineSVG = (min, max, pts, label) => {
    const x = v => 30 + (v - min) * 460 / (max - min);
    let ticks = "";
    for (let v = min; v <= max; v++) {
      ticks += `<path d="M${x(v)} 52V68" stroke="#6f6787" stroke-width="3"/>
        <text x="${x(v)}" y="92" font-size="15" direction="ltr">${v < 0 ? "−" + -v : v}</text>`;
    }
    const dots = (pts || []).map(p => `<circle cx="${x(p.v)}" cy="60" r="8" fill="${p.c || "#e5484d"}"/>
      <text x="${x(p.v)}" y="36" font-size="15" direction="ltr" style="fill:${p.c || "#e5484d"}">${p.t}</text>`).join("");
    return `<div class="diagram"><svg viewBox="0 0 520 104" role="img" aria-label="${label}">
      <path d="M12 60H508" stroke="#6f6787" stroke-width="4"/>
      <path d="M12 60l10-7v14zM508 60l-10-7v14z" fill="#6f6787"/>
      <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">${ticks}${dots}</g></svg></div>`;
  };

  // نص بلا حروف عربية (تعبير رياضي) يُرسم من اليسار لليمين داخل الرسم
  const ltrAttr = t => (/[؀-ۿ]/.test(t) ? "" : ' direction="ltr" style="unicode-bidi:isolate"');
  window.chainSVG = (items, ltr, label) => {
    const n = items.length, gap = 24, w = (500 - gap * (n - 1)) / n;
    const x = i => 10 + (ltr ? i : n - 1 - i) * (w + gap);
    const boxes = items.map((it, i) => `<rect x="${x(i)}" y="12" width="${w}" height="70" rx="14" fill="${it.c || "#fff0c2"}"/>
      <text x="${x(i) + w / 2}" y="${it.s ? 42 : 53}" font-size="15"${ltrAttr(it.t)}>${it.t}</text>${it.s ? `<text x="${x(i) + w / 2}" y="64" font-size="12"${ltrAttr(it.s)}>${it.s}</text>` : ""}`).join("");
    const arrows = items.slice(1).map((_, i) => {
      const a = ltr ? x(i) + w + 3 : x(i) - 3, b = ltr ? x(i + 1) - 5 : x(i + 1) + w + 5;
      return `<path d="M${a} 47H${b}" marker-end="url(#chm)"/>`;
    }).join("");
    return `<div class="diagram"><svg viewBox="0 0 520 94" role="img" aria-label="${label}">
      <defs><marker id="chm" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" viewBox="0 0 10 10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6f6787"/></marker></defs>
      <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">${boxes}</g>
      <g fill="none" stroke="#6f6787" stroke-width="4">${arrows}</g></svg></div>`;
  };

  // خيارات رقمية: الإجابة أولًا ثم 3 مشتتات مختلفة (لأسئلة الرياضيات المولّدة)
  // numOpts(12) → ["12","13","11","24"] ؛ يمكن تمرير مشتتات مقترحة: numOpts(12, [6, 21])
  window.numOpts = (ans, sugg) => {
    const fmt = v => (typeof v === "number" ? (v < 0 ? "−" + -v : String(Math.round(v * 1000) / 1000)) : String(v));
    const out = [fmt(ans)];
    const cand = (sugg || []).concat(typeof ans === "number" ? [ans + 1, ans - 1, ans * 2, ans + 2, ans - 2, ans + 10, -ans, ans + 3] : []);
    for (const c of cand) { const f = fmt(c); if (out.length < 4 && !out.includes(f)) out.push(f); }
    return out;
  };

  /* ---------- البحث في الفهرس ---------- */
  const findGrade = gid => CAT.flatMap(s => s.grades).find(g => g.id === gid);
  function findLesson(lid) {
    for (const st of CAT) for (const g of st.grades) for (const s of g.subjects) {
      const l = s.lessons.find(x => x.id === lid);
      if (l) return { g, s, l };
    }
  }

  /* ---------- تحميل ملفات الدروس عند الحاجة ---------- */
  const cache = {};
  window.registerLesson = d => { cache[d.id] = d; };
  function loadLesson(meta) {
    return new Promise((ok, fail) => {
      if (cache[meta.id]) return ok(cache[meta.id]);
      const s = document.createElement("script");
      s.src = "content/lessons/" + meta.file + "?v=" + (window.BUILD || "1");
      s.onload = () => (cache[meta.id] ? ok(cache[meta.id]) : fail());
      s.onerror = fail;
      document.head.append(s);
    });
  }

  // كل جزء من المسار معزول، عشان عنوان لاتيني زي «Unité 1 … comment ?» ميقفزش علامته للبداية
  const crumbs = parts => `<div class="crumbs">${parts.map(([t, h]) => (h ? `<a href="${h}"><bdi>${t}</bdi></a>` : `<bdi>${t}</bdi>`)).join(" ‹ ")}</div>`;
  const notFound = () => { app.innerHTML = `<div class="empty"><div class="big">🧭</div><p>الصفحة غير موجودة.</p><a class="btn" href="#/">الرئيسية</a></div>`; };

  /* ---------- البحث عن درس ---------- */
  const plain = s => String(s).replace(/<[^>]*>/g, "");
  let index = null;
  function searchIndex() {
    return index || (index = CAT.flatMap(st => st.grades).flatMap(g => g.subjects.filter(s => !s.hidden).flatMap(s =>
      s.lessons.filter(l => l.file).map(l => ({ l, g, s, title: normAns(plain(l.title)).toLowerCase(),
        all: normAns(plain(`${l.title} ${l.unit || ""} ${s.name} ${g.name}`)).toLowerCase() })))));
  }
  function findLessons(text) {
    const words = normAns(text).toLowerCase().split(" ").filter(Boolean);
    if (words.join("").length < 2) return null;
    const inTitle = x => words.filter(w => x.title.includes(w)).length;
    return searchIndex().filter(x => words.every(w => x.all.includes(w)))
      .map(x => [inTitle(x), x]).sort((a, b) => b[0] - a[0]).map(p => p[1]);
  }
  function wireSearch() {
    const box = document.getElementById("find"), out = document.getElementById("found");
    box.oninput = () => {
      const r = findLessons(box.value);
      out.innerHTML = !r ? "" : !r.length ? `<p class="lead">مفيش درس بالاسم ده. جرّب كلمة تانية.</p>` : `
        <p class="lead">${r.length > 30 ? `أول 30 نتيجة من ${r.length}. اكتب اسم الصف أو المادة عشان تضيّق البحث.` : `عدد النتائج: ${r.length}`}</p>
        ${r.slice(0, 30).map(x => `<a class="card lesson-row" href="#/l/${x.l.id}">
          <div class="grow"><h3>${x.l.title}</h3><small>${x.g.name} · ${x.s.name}</small></div></a>`).join("")}`;
    };
  }

  /* ---------- نقل التقدّم لجهاز تاني (كود يتنسخ ويتلصق، من غير حساب) ---------- */
  const LID = /^[a-z0-9-]{1,40}$/i;
  const makeCode = () => "KANZ1." + btoa(JSON.stringify({ p: load(), t: totals(), m: mistakes(), l: readKey(LAST, null) }));
  function useCode(code) {
    const text = code.replace(/\s+/g, "");
    if (!text.startsWith("KANZ1.")) throw new Error("bad code");
    const got = JSON.parse(atob(text.slice(6))), p = load(), t = totals();
    let n = 0;
    for (const [lid, lv] of Object.entries(got.p || {})) {
      if (!LID.test(lid) || !lv || typeof lv !== "object") continue;
      for (const [k, v] of Object.entries(lv)) {
        if (!/^\d{1,2}$/.test(k) || !Number.isInteger(v) || v < 0 || v > 50) continue;
        p[lid] = p[lid] || {};
        if (!(p[lid][k] >= v)) p[lid][k] = v;       // الأعلى بين الجهازين هو اللي يفضل
        n++;
      }
    }
    for (const [lid, a] of Object.entries(got.t || {}))
      if (LID.test(lid) && !t[lid] && Array.isArray(a) && a.every(Number.isInteger)) t[lid] = a.slice(0, 30);
    save(p);
    writeKey(TOTALS, t);
    const mine = mistakes();
    for (const x of Array.isArray(got.m) ? got.m : [])
      if (x && LID.test(x.l) && [x.v, x.q, x.h, x.n].every(Number.isInteger) && !mine.some(y => y.l === x.l && y.h === x.h))
        mine.push({ l: x.l, v: x.v, q: x.q, h: x.h, n: x.n });
    writeKey(MISTAKES, mine.slice(-MAX_MISTAKES));
    if (!readKey(LAST, null) && got.l && LID.test(got.l.l) && Number.isInteger(got.l.v)) writeKey(LAST, { l: got.l.l, v: got.l.v });
    paintPoints();
    return n;
  }
  function wireBackup() {
    const box = document.getElementById("code"), say = m => (document.getElementById("code-msg").textContent = m);
    document.getElementById("code-make").onclick = async () => {
      if (!Object.keys(load()).length) return say("لسه مفيش تقدّم على الجهاز ده. حلّ أول مستوى وارجع.");
      box.value = makeCode();
      box.select();
      try { await navigator.clipboard.writeText(box.value); say("الكود اتنسخ. ابعته لنفسك والصقه هنا على الجهاز التاني."); }
      catch { say("انسخ الكود من الخانة، والصقه هنا على الجهاز التاني."); }
    };
    document.getElementById("code-use").onclick = () => {
      if (!box.value.trim()) return say("الصق الكود في الخانة الأول.");
      try { say(`تمام، رجّعنا ${useCode(box.value)} مستوى.`); }
      catch { say("الكود ناقص أو مش مظبوط. انسخه كله وجرّب تاني."); }
    };
  }

  /* ---------- الصفحات ---------- */
  /* شريط الصفوف: الصف على بعد لمسة واحدة من أول ما الصفحة تفتح */
  function gradeStrip() {
    const gs = CAT.flatMap(st => st.grades);
    return `<nav class="gradestrip" aria-label="الصفوف">${gs.map(g =>
      `<a class="gchip" href="#/g/${g.id}">${g.name}</a>`).join("")}</nav>`;
  }

  function home() {
    const total = CAT.flatMap(s => s.grades).flatMap(g => g.subjects).filter(s => !s.hidden).reduce((n, s) => n + ready(s), 0);
    app.innerHTML = `
      ${gradeStrip()}
      <section class="hero">
        <h1>اتعلّم، العب، وجمّع نجوم!</h1>
        <p>شرح بسيط وممتع لكل درس، وبعده أسئلة وإجابة على مستويات تثبّت المعلومة.</p>
        <div class="chips">
          <span class="chip">📘 ${total} درس متاح</span>
          <span class="chip">🎯 أسئلة بعد كل درس</span>
          <span class="chip">🆕 دروس جديدة باستمرار</span>
        </div>
      </section>
      <label class="find-label" for="find">🔎 دوّر على درس</label>
      <input id="find" class="field" type="search" autocomplete="off" placeholder="مثال: ذات الحدين">
      <div id="found" aria-live="polite"></div>
      ${homeCards()}
      ${CAT.map(st => `
        <h2 class="sec">${st.icon} ${st.name}</h2>
        <div class="grid">
          ${st.grades.map(g => `
            <a class="card" href="#/g/${g.id}">
              <div class="num">${g.n}</div>
              <h3>${g.name}</h3>
              <small>${g.subjects.filter(s => !s.hidden).reduce((n, s) => n + ready(s), 0)} درس</small>
            </a>`).join("")}
        </div>`).join("")}
      <details class="block backup">
        <summary>📲 انقل تقدّمك لجهاز تاني</summary>
        <p>نجومك محفوظة على الجهاز ده بس. اعمل كود، وبعدين الصقه هنا على الجهاز التاني.</p>
        <textarea id="code" class="field" dir="ltr" rows="3" aria-label="كود التقدّم"></textarea>
        <div class="row"><button class="btn" id="code-make">اعمل كود وانسخه</button><button class="btn ghost" id="code-use">رجّع تقدّمي من الكود</button></div>
        <p id="code-msg" role="status"></p>
      </details>`;
    wireSearch();
    wireBackup();
  }

  const levelHref = (lid, i) => PLAY_LEVEL.has(lid) ? `/kanz/play/lvl/?lesson=${lid}&level=${i + 1}` : `#/l/${lid}/q/${i}`;
  // كي جي: كل درس رحلة ألعاب بالصور في play/trip/، والشرح والأسئلة للأهل
  const isKg = id => /^kg[12]-/.test(id);
  const tripHref = lid => `/kanz/play/trip/?lesson=${lid}`;
  const KG_PIC = { arabic: "book", english: "cat", math: "blocks", math_en: "ball", discovery: "tree", religion: "mosque" };
  const stickers = () => readKey("faheem-stickers", {});
  function homeCards() {
    const out = [], last = readKey(LAST, null), f = last && findLesson(last.l), ex = readKey(EXAM, null), bad = mistakes().length;
    const card = (href, icon, title, text) => `<a class="card go-card" href="${href}"><span class="go-icon" aria-hidden="true">${icon}</span><span class="grow"><b>${title}</b><small>${text}</small></span></a>`;
    if (ex && ex.items && ex.end > Date.now()) out.push(card("#/exam/run", "⏱️", "عندك امتحان شغال", "الوقت ماشي. ارجع كمّله."));
    if (f && Number.isInteger(last.v)) out.push(last.t && isKg(last.l) ? card(tripHref(last.l), "🎈", "كمّل اللعب", `<bdi>${f.l.title}</bdi>`) : card(levelHref(last.l, last.v), "▶️", "كمّل من حيث وقفت", `<bdi>${f.l.title}</bdi> · المستوى ${last.v + 1}`));
    if (bad) out.push(card("#/review", "🔁", "راجع أخطاءك", bad === 1 ? "سؤال واحد مستنيك" : bad === 2 ? "سؤالين مستنيينك" : `${bad} ${bad <= 10 ? "أسئلة مستنيينك" : "سؤال مستنيك"}`));
    return out.length ? `<div class="go-cards">${out.join("")}</div>` : "";
  }

  function gradeView(gid) {
    const g = findGrade(gid);
    if (!g) return notFound();
    app.innerHTML = `
      ${crumbs([["الرئيسية", "#/"], [g.name]])}
      <h1 class="page-title">${g.name}</h1>
      ${/^kg/.test(g.id) ? `<p class="lead">كل درس رحلة ألعاب بالصور، وفي آخرها ملصق.</p>
      <a class="card go-card exam-entry" href="/kanz/play/trip/?album=${g.id}"><img class="go-pic" src="/kanz/play/img/small/gift.webp" alt=""><span class="grow"><b>ألبوم الملصقات</b><small>معاك ${Object.keys(stickers()).filter(x => x.startsWith(g.id)).length} من ${g.subjects.filter(s => !s.hidden).reduce((n, s) => n + ready(s), 0)}</small></span></a>` : `<p class="lead">اختر المادة اللي عايز تذاكرها.</p>`}
      <div class="grid">
        ${g.subjects.filter(s => !s.hidden).map(s => `
          <a class="card ${ready(s) ? "" : "soon"}" href="#/g/${g.id}/${s.id}">
            ${/^kg/.test(g.id) && KG_PIC[s.id] ? `<img class="go-pic" src="/kanz/play/img/small/${KG_PIC[s.id]}.webp" alt="">` : `<div class="big">${s.icon}</div>`}
            <h3>${s.name}</h3>
            <small>${ready(s) ? ready(s) + " درس" : "قريبًا"}</small>
            ${s.label ? `<small class="own">${s.label}</small>` : ""}
          </a>`).join("")}
      </div>`;
  }


  /* ---------- ربط المناهج: السلسلة من KG لثانوي ---------- */
  const LINKS = () => (window.KANZ_LINKS && window.KANZ_LINKS.links) || {};
  const CHAIN = sid => (window.KANZ_LINKS && window.KANZ_LINKS.subj && window.KANZ_LINKS.subj[sid]) || null;
  const lessonTitle = id => { const f = findLesson(id); return f ? f.l.title : id; };
  const lessonGrade = id => { const f = findLesson(id); return f ? f.g.name : ""; };
  // شريط السلسلة: كل صفوف المادة في سطر واحد، والصف الحالي معلّم
  function chainStrip(gid, sid) {
    const S = CHAIN(sid);
    if (!S) return "";
    const cur = S.chain.findIndex(x => x.g === gid);
    return `<nav class="chainbar" aria-label="سلسلة ${S.name}">
      ${S.chain.map((x, i) => `<a class="cchip${i === cur ? " now" : ""}" href="#/g/${x.g}/${sid}" title="${x.name}">${x.short}${i === cur ? "" : `<small>${x.n}</small>`}</a>`).join('<span class="carrow">‹</span>')}
      <a class="cchip all" href="#/chain/${sid}">السلسلة كاملة</a></nav>`;
  }
  // بلوك الدرس: بيبني على إيه وبيوصل لإيه
  function linkBlock(lid) {
    const L = LINKS()[lid];
    if (!L) return "";
    const row = x => {
      const why = String(x[1] || "").split("|").filter(Boolean).slice(0, 2);
      return `<li><a href="#/l/${x[0]}"><bdi>${lessonTitle(x[0])}</bdi></a> <small>${lessonGrade(x[0])}</small>${why.length ? `<span class="why">${why.map(t => `<span class="ct">${t}</span>`).join("")}</span>` : ""}</li>`;
    };
    const b = (L.b || []), n = (L.n || []);
    return `<article class="block linkblock">
      <h2><span>🧵</span>مكان الدرس في السلسلة</h2>
      <div class="linkcols">
        <div><b class="linkhead">⬅️ بيبني على</b>${b.length ? `<ul class="linklist">${b.map(row).join("")}</ul>` : `<p class="lead">${isKg(lid) ? "بداية السلسلة: مفيش صف قبله." : "أول درس في مساره، مفيش درس قبله في الصفوف اللي فاتت."}</p>`}</div>
        <div><b class="linkhead">➡️ بيوصل لإيه</b>${n.length ? `<ul class="linklist">${n.map(row).join("")}</ul>` : `<p class="lead">آخر السلسلة لحد دلوقتي: مفيش درس بعده بيبني عليه.</p>`}</div>
      </div>
    </article>`;
  }
  // صفحة السلسلة الكاملة لمادة واحدة
  function chainView(sid) {
    const S = CHAIN(sid);
    if (!S) return notFound();
    app.innerHTML = `
      ${crumbs([["الرئيسية", "#/"], ["سلسلة " + S.name]])}
      <h1 class="page-title">🧵 ${S.name}: ${S.chain.length > 1 ? `من ${S.chain[0].name} إلى ${S.chain[S.chain.length - 1].name}` : S.chain[0].name}</h1>
      <p class="lead">${S.chain.length} صف ورا بعض في سلسلة واحدة. افتح أي صف تشوف دروسه بالترتيب، وكل درس بيقول بيبني على إيه وبيوصل لإيه.</p>
      ${S.chain.map((g, i) => `<details class="block chain-grade" ${i === 0 ? "open" : ""}>
        <summary><b>${g.name}</b> <small>${g.n} درس</small></summary>
        <p><a class="pill" href="#/g/${g.g}/${sid}">صفحة الصف كاملة</a></p>
        <ol class="chain-lessons">${(findGrade(g.g).subjects.find(x => x.id === sid).lessons).map(l => `<li><a href="#/l/${l.id}"><bdi>${l.title}</bdi></a></li>`).join("")}</ol>
      </details>`).join("")}`;
  }

  function subjectView(gid, sid) {
    const g = findGrade(gid);
    const s = g && g.subjects.find(x => x.id === sid);
    if (!s) return notFound();
    const p = load(), tot = totals(), st = stickers();
    app.innerHTML = `
      ${crumbs([["الرئيسية", "#/"], [g.name, "#/g/" + g.id], [s.name]])}
      <h1 class="page-title">${s.icon} ${s.name}</h1>
      <p class="lead">${g.name}</p>
      ${s.label ? `<p class="lead">${s.label}</p>` : ""}
      ${chainStrip(gid, sid)}
      ${examOpen(g, s) ? `<a class="card go-card exam-entry" href="#/exam/${gid}/${sid}"><span class="go-icon" aria-hidden="true">📝</span><span class="grow"><b>امتحان شامل بوقت</b><small>اختار الدروس اللي ذاكرتها، والأسئلة بتتغيّر كل مرة</small></span></a>` : ""}
      ${s.lessons.length ? s.lessons.map((l, i) => {
        const got = Object.entries(p[l.id] || {}).reduce((n, [k, sc]) => n + starCount(sc, (tot[l.id] || [])[k] || 10), 0);
        const head = l.unit && l.unit !== (s.lessons[i - 1] || {}).unit ? `<h2 class="unit">${l.unit}</h2>` : "";
        if (!l.file) return `${head}
        <div class="card lesson-row soon">
          <div class="num">${i + 1}</div>
          <div class="grow"><h3>${l.title}</h3></div>
          <span class="pill">قريبًا</span>
        </div>`;
        return `${head}
        <a class="card lesson-row" href="${isKg(l.id) ? tripHref(l.id) : `#/l/${l.id}`}">
          <div class="num">${i + 1}</div>
          <div class="grow"><h3>${l.title}</h3></div>
          <span class="pill">${isKg(l.id) ? (st[l.id] ? "معاك الملصق" : "العب") : `⭐ ${got} / ${((tot[l.id] || []).length || 10) * 3}`}</span>
        </a>`;
      }).join("") : `<div class="empty"><div class="big">🚧</div><p>دروس المادة دي بتتجهز… ارجع قريب!</p></div>`}`;
  }

  async function lessonView(lid) {
    const f = findLesson(lid);
    if (!f) return notFound();
    let d;
    try { d = await loadLesson(f.l); } catch { return notFound(); }
    // اسم الدرس من الفهرس (مطابق للكتاب)؛ عنوان الملف احتياطي فقط
    const title = (f.l && f.l.title) || d.title;
    noteTotals(lid, d);
    const sizes = d.levels.map(l => (l.questions || []).filter(playable).length).filter(Boolean);
    app.innerHTML = `
      ${crumbs([["الرئيسية", "#/"], [f.g.name, "#/g/" + f.g.id], [f.s.name, `#/g/${f.g.id}/${f.s.id}`], [title]])}
      <div ${dirAttr(d)}>
      <h1 class="page-title">${title}</h1>
      ${linkBlock(lid)}
      ${isKg(lid) ? `<a class="card go-card exam-entry" dir="rtl" href="${tripHref(lid)}"><img class="go-pic" src="/kanz/play/img/small/ball.webp" alt=""><span class="grow"><b>العب رحلة الدرس</b><small>5 ألعاب بالصور. الشرح والأسئلة اللي تحت للأهل.</small></span></a>` : ""}
      <p class="lead">${d.intro}</p>
      ${(d.sections || []).map(s => {
        if (typeof s === "string") return `<article class="block"><h2>${s}</h2></article>`;
        if (Array.isArray(s)) return `<article class="block"><h2>${s[0] || ""}</h2>${s.slice(1).filter(Boolean).join("")}</article>`;
        return `<article class="block"><h2><span>${s.icon || ""}</span>${s.h || ""}</h2>${s.html || ""}</article>`;
      }).join("")}
      ${terms(d).length ? `<article class="block">
        <h2><span>🗝️</span>${L(d).terms}</h2>
        <div class="terms">${terms(d).map(([w, m]) => `<div class="term"><b>${w}</b>${m ? `<span>${m}</span>` : ""}</div>`).join("")}</div>
      </article>` : ""}
      <div class="ks-mount" data-lesson="${lid}" data-grade="${f.g.id}" data-subject="${f.s.id}"></div>
      <h2 class="sec" id="quiz">${L(d).quiz(d.levels.reduce((n, l) => n + (l.questions || []).filter(playable).length, 0))}</h2>
      <p class="lead">${L(d).hint(Math.min(...sizes), Math.max(...sizes))}</p>
      <div class="levels">
        ${d.levels.map((lv, i) => {
          if (!lv.questions || !lv.questions.length) return "";   /* مستوى فاضي ما بيتعرضش */
          const b = best(lid, i);
          return `
          <a class="card level" href="${levelHref(lid, i)}">
            <div class="n">${L(d).level(i + 1)}</div>
            ${lv.name ? `<h3>${lv.name}</h3>` : ""}
            ${stars(b == null ? 0 : starCount(b, lv.questions.length))}
            <div><small>${b == null ? L(d).notStarted : L(d).best(b, lv.questions.length)}</small></div>
          </a>`;
        }).join("")}
      </div>
      </div>`;
    wrapTables(app);
    if (d.lang !== "en") fixMath(app);
    raisePowers(app, lid);
    const ks = app.querySelector(".ks-mount");
    if (ks && window.KanzSummaries) window.KanzSummaries.mount(ks, lid, ks.dataset.grade, ks.dataset.subject);
  }

  // جداول الشرح تُلفّ بحاوية تتمرر أفقيًا بدل ما تخرج عن الصفحة على الموبايل
  function wrapTables(root) {
    root.querySelectorAll(".block table").forEach(t => {
      if (t.closest(".table-wrap")) return;
      const w = document.createElement("div");
      w.className = "table-wrap";
      t.replaceWith(w);
      w.append(t);
    });
  }

  // الإجابة الصح: فهرس رقم لو q.a رقم، أو مكان النص في الخيارات لو q.a نص،
  // وإلا الخيار الأول زي السلوك القديم بالظبط (الأسئلة اللي ملهاش a)
  const normAns = s => String(s)
    .replace(/[\u064B-\u0652\u0670\u0640\u200c\u200d]/g, "")
    .replace(/[\u0660-\u0669]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
    .replace(/[^\p{L}\p{N}.]+/gu, " ").replace(/\s+/g, " ").trim();
  function answerIndex(q) {
    const o = (q.o || []).map(x => String(x));
    if (Number.isInteger(q.a)) return (q.a >= 0 && q.a < o.length) ? q.a : -1;
    if (typeof q.a === "string" && q.a.trim()) {
      const t = q.a.trim();
      let k = o.findIndex(x => x.trim() === t);            // المطابقة الحرفية الأول
      if (k < 0) k = o.findIndex(x => normAns(x) === normAns(t));  // وبعدين بعد التوحيد
      if (k >= 0) return k;
    }
    return -1;
  }
  // سؤال قابل للعب: صح/خطأ، أو له إجابة صح معروفة. غيره ما بيتعرضش في الاختبار.
  const playable = q => ("t" in q) || answerIndex(q) >= 0;

  // سؤال من غير شرح مكتوب: نعرض الإجابة الصح بدل ما المكان يفضل فاضي أو يظهر فيه undefined
  function explain(q, opts, d) {
    if (q.e != null && String(q.e).trim()) return q.e;
    const right = (opts.find(o => o.ok) || {}).t || "";
    return `${L(d).answerIs} ${right}`;
  }

  async function quizView(lid, lvl) {
    const f = findLesson(lid);
    if (!f) return notFound();
    let d;
    try { d = await loadLesson(f.l); } catch { return notFound(); }
    const level = d.levels[lvl];
    if (!level) return notFound();
    if (!level.questions || !level.questions.length) { location.hash = "#/l/" + lid; return; }   /* مستوى فاضي: نرجع لصفحة الدرس */
    const title = (f.l && f.l.title) || d.title;
    const qs = level.questions;
    noteTotals(lid, d);
    writeKey(LAST, { l: lid, v: lvl });
    const items = qs.map((q, qi) => ({ q, qi, d, lid, lvl })).filter(it => playable(it.q));
    if (!items.length) { location.hash = "#/l/" + lid; return; }
    const start = () => runQuiz({
      items, crumb: crumbs([[title, "#/l/" + lid], [level.name ? `${L(d).level(lvl + 1)}: ${level.name}` : L(d).level(lvl + 1)]]),
      done(score) {
        record(lid, lvl, score);
        const n = starCount(score, items.length), hasNext = lvl + 1 < d.levels.length && (d.levels[lvl + 1].questions || []).length;
        const after = hasNext ? { l: lid, v: lvl + 1 } : nextLesson(f);
        if (after) writeKey(LAST, after);
        app.innerHTML = `
        <div class="quiz result block" ${dirAttr(d)}>
          ${stars(n)}
          <h2><bdi dir="ltr">${score} / ${qs.length}</bdi></h2>
          <p>${L(d).msgs[n]}</p>
          <div class="row">
            ${hasNext ? `<a class="btn" href="#/l/${lid}/q/${lvl + 1}">${L(d).nextLevel}</a>` : ""}
            <button class="btn ghost" id="again">${L(d).again}</button>
            ${n && shareLink(`جبت ${score} من ${qs.length} في «${plain(title)}» على كنز ⭐ تقدر تجيب أعلى مني؟`, `${SITE}l/${lid}/`, L(d).share) || ""}
            <a class="btn ghost" href="#/l/${lid}">${L(d).back}</a>
          </div>
        </div>`;
        document.getElementById("again").onclick = start;
      }
    });
    start();
  }
  function nextLesson(f) {
    const list = f.s.lessons.filter(l => l.file), k = list.findIndex(l => l.id === f.l.id);
    return k >= 0 && list[k + 1] ? { l: list[k + 1].id, v: 0 } : null;
  }

  const shareLink = (text, url, label) => `<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}">${label}</a>`;
  function reportLink(it) {
    if (!REPORT_WA) return "";
    const f = findLesson(it.lid), text = `بلاغ عن سؤال في كنز\nالدرس: ${plain(f ? f.l.title : it.lid)} (${it.lid})\nالمستوى ${it.lvl + 1}، السؤال ${it.qi + 1}\nنص السؤال: ${plain(it.q.q).slice(0, 300)}\n\nالغلطة إيه؟ `;
    return `<a class="report" target="_blank" rel="noopener" href="https://wa.me/${REPORT_WA}?text=${encodeURIComponent(text)}">${L(it.d).report}</a>`;
  }
  const shuffle = a => { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  // خيارات السؤال بترتيبها الأصلي. أسئلة صح/خطأ لها الحقل t، والاختيار من متعدد إجابته من answerIndex
  function choices(q, d) {
    if ("t" in q) return [{ t: L(d).yes, ok: q.t === true }, { t: L(d).no, ok: q.t === false }];
    const ai = answerIndex(q);
    return q.o.map((t, k) => ({ t, ok: k === ai }));
  }
  function polish(root, it) {
    if (it.d.lang !== "en") fixMath(root);
    raisePowers(root, it.lid);
  }

  // محرك الأسئلة: items = [{ q, qi, d, lid, lvl }]، وdone(score) بعد آخر سؤال
  function runQuiz({ items, crumb, done }) {
    let i = 0, score = 0;
    function ask() {
      const it = items[i], { q, d } = it;
      const opts = shuffle(choices(q, d));
      app.innerHTML = `
        <div class="quiz" ${dirAttr(d)}>
          ${crumb}
          <div class="row" style="justify-content:space-between"><b>${L(d).qOf(i + 1, items.length)}</b><b id="score">✅ ${score}</b></div>
          <div class="bar"><i style="width:${(i / items.length) * 100}%"></i></div>
          ${it.from ? `<p class="from">${it.from}</p>` : ""}
          <p class="qtext">${q.q}</p>
          <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}">${o.t}</button>`).join("")}</div>
          <div id="fb"></div>
        </div>`;
      polish(app, it);
      const btns = [...app.querySelectorAll(".opt")];
      btns.forEach(b => b.onclick = () => {
        const pick = opts[+b.dataset.k];
        btns.forEach((x, k) => { x.disabled = true; if (opts[k].ok) x.classList.add("right"); });
        if (pick.ok) score++; else b.classList.add("wrong");
        noteAnswer(it, pick.ok);
        const scoreEl = document.getElementById("score");
        if (scoreEl) scoreEl.textContent = "✅ " + score;
        const last = i === items.length - 1;
        const fb = document.getElementById("fb");
        fb.innerHTML = `
          <div class="fb ${pick.ok ? "ok" : "no"}">
            <b>${pick.ok ? L(d).right : L(d).wrong}</b>${explain(q, opts, d)}
          </div>
          <button class="btn" id="next">${last ? L(d).result : L(d).next}</button>${reportLink(it)}`;
        polish(fb, it);
        const nx = document.getElementById("next");
        nx.onclick = () => { i++; last ? done(score) : ask(); };
        nx.focus();
      });
    }
    ask();
  }

  /* ---------- راجع أخطاءك ---------- */
  async function fetchItems(refs) {
    const got = await Promise.all(refs.map(async r => {
      const f = findLesson(r.l);
      if (!f) return null;
      let d;
      try { d = await loadLesson(f.l); } catch { return null; }
      const at = (v, q) => ((d.levels[v] || {}).questions || [])[q];
      let v = r.v, qi = r.q, q = at(v, qi);
      if (r.h != null && !(q && sign(q) === r.h)) {
        q = null;
        d.levels.forEach((lv, a) => (lv.questions || []).forEach((x, b) => { if (!q && sign(x) === r.h) { q = x; v = a; qi = b; } }));
      }
      return q ? { q, qi, d, lid: r.l, lvl: v, from: `<bdi>${f.g.name}</bdi> · <bdi>${f.l.title}</bdi>` } : { gone: r };
    }));
    return got;
  }
  function reviewView() {
    const list = mistakes(), groups = {};
    list.forEach(x => { const f = findLesson(x.l), k = `${f.g.id}/${f.s.id}`; (groups[k] = groups[k] || { f, n: 0 }).n++; });
    const keys = Object.keys(groups);
    app.innerHTML = `
      ${crumbs([["الرئيسية", "#/"], ["راجع أخطاءك"]])}
      <h1 class="page-title">🔁 راجع أخطاءك</h1>
      ${!keys.length ? `<div class="empty"><div class="big">🎉</div><p>مفيش أخطاء محتاجة مراجعة. أي سؤال تغلط فيه هيستناك هنا.</p><a class="btn" href="#/">الرئيسية</a></div>` : `
      <p class="lead">جاوب السؤال صح مرتين عشان يخرج من القايمة. كل جولة 10 أسئلة بالكتير.</p>
      ${keys.length > 1 ? `<a class="card lesson-row" href="#/review/all"><div class="grow"><h3>كل المواد</h3></div><span class="pill">${list.length}</span></a>` : ""}
      ${keys.map(k => `<a class="card lesson-row" href="#/review/${k}"><div class="grow"><h3>${groups[k].f.s.icon} ${groups[k].f.s.name}</h3><small>${groups[k].f.g.name}</small></div><span class="pill">${groups[k].n}</span></a>`).join("")}`}`;
  }
  async function reviewRun(gid, sid) {
    const here = location.hash;
    const pick = mistakes().filter(x => gid === "all" || (f => f.g.id === gid && f.s.id === sid)(findLesson(x.l)));
    const got = await fetchItems(shuffle(pick).slice(0, 10));
    if (location.hash !== here) return;
    // سؤال اتشال من الدرس بعد تحديثه: يخرج من القايمة
    const gone = got.filter(x => x && x.gone).map(x => x.gone);
    if (gone.length) writeKey(MISTAKES, mistakes().filter(x => !gone.some(y => y.l === x.l && y.h === x.h)));
    const items = got.filter(x => x && x.q && playable(x.q));
    if (!items.length) { location.hash = "#/review"; if (here === "#/review") reviewView(); return; }
    const before = mistakes().length;
    runQuiz({
      items, crumb: crumbs([["راجع أخطاءك", "#/review"], ["جولة مراجعة"]]),
      done(score) {
        const left = mistakes().length, out = Math.max(0, before - left);
        app.innerHTML = `
        <div class="quiz result block">
          <h2><bdi dir="ltr">${score} / ${items.length}</bdi></h2>
          <p>${out ? `خرج من القايمة: ${out}. ` : ""}${left ? `فاضل للمراجعة: ${left}.` : "خلّصت كل أخطاءك. برافو عليك! 🎉"}</p>
          <div class="row">
            ${left ? `<button class="btn" id="more">جولة كمان</button>` : ""}
            <a class="btn ghost" href="#/">الرئيسية</a>
          </div>
        </div>`;
        const more = document.getElementById("more");
        if (more) more.onclick = () => reviewRun(gid, sid);
      }
    });
  }

  /* ---------- امتحان شامل بوقت (إعدادي وثانوي) ---------- */
  const MIN_PER_Q = 1.5;
  function examOpen(g, s) { return /^[ms]\d$/.test(g.id) && ready(s) >= 2; }
  let tick = null;
  const clock = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };
  function examSetup(gid, sid) {
    const g = findGrade(gid), s = g && g.subjects.find(x => x.id === sid);
    if (!s || !examOpen(g, s)) return notFound();
    const list = s.lessons.filter(l => l.file), log = readKey(EXAM_LOG, {})[`${gid}/${sid}`] || [], run = readKey(EXAM, null);
    const opt = sel => list.map((l, k) => `<option value="${k}" ${k === sel ? "selected" : ""}>${k + 1}. ${plain(l.title)}</option>`).join("");
    app.innerHTML = `
      ${crumbs([["الرئيسية", "#/"], [g.name, "#/g/" + gid], [s.name, `#/g/${gid}/${sid}`], ["امتحان شامل"]])}
      <h1 class="page-title">📝 امتحان ${s.name}</h1>
      <p class="lead">الإجابات بتظهر بعد التسليم بس، زي الامتحان الحقيقي. والأسئلة بتتغيّر كل مرة.</p>
      ${run && run.end > Date.now() ? `<p class="tip">عندك امتحان شغال. لو بدأت واحد جديد، القديم هيتلغي. <a class="foot-link" href="#/exam/run">ارجع للقديم</a></p>` : ""}
      <form class="block exam-form" id="exam-form">
        <label for="ex-from">من درس</label><select id="ex-from" class="field">${opt(0)}</select>
        <label for="ex-to">لحد درس</label><select id="ex-to" class="field">${opt(list.length - 1)}</select>
        <fieldset><legend>عدد الأسئلة</legend><div class="seg">
          ${[10, 20, 40].map(n => `<label><input type="radio" name="n" value="${n}" ${n === 20 ? "checked" : ""}><span><b>${n}</b> سؤال<small>${n * MIN_PER_Q} دقيقة</small></span></label>`).join("")}
        </div></fieldset>
        <button class="btn" id="ex-go">ابدأ الامتحان</button>
        <p id="ex-msg" role="status"></p>
      </form>
      ${log.length ? `<div class="block"><h2>آخر نتايجك</h2><ul>${log.slice(-5).reverse().map(x => `<li>${Math.round(100 * x.s / x.n)}% (${x.s} من ${x.n})، يوم ${new Date(x.t).toLocaleDateString("ar-EG")}</li>`).join("")}</ul></div>` : ""}`;
    const from = document.getElementById("ex-from"), to = document.getElementById("ex-to"), msg = document.getElementById("ex-msg"), go = document.getElementById("ex-go");
    from.onchange = () => { if (+to.value < +from.value) to.value = from.value; };
    to.onchange = () => { if (+to.value < +from.value) from.value = to.value; };
    document.getElementById("exam-form").onsubmit = async e => {
      e.preventDefault();
      go.disabled = true; msg.textContent = "بنجهّز الأسئلة…";
      const here = location.hash, n = +new FormData(e.target).get("n");
      const items = await drawExam(list.slice(+from.value, +to.value + 1), n);
      if (location.hash !== here) return;
      if (items.length < 5) { go.disabled = false; msg.textContent = "ماقدرناش نحمّل أسئلة كفاية. اتأكد من النت وجرّب تاني."; return; }
      writeKey(EXAM, { g: gid, s: sid, items, start: Date.now(), end: Date.now() + items.length * MIN_PER_Q * 60000, at: 0 });
      if (!readKey(EXAM, null)) { go.disabled = false; msg.textContent = "المتصفح مانع الحفظ على الجهاز، فالامتحان مش هيشتغل. جرّب من غير وضع التصفح الخفي."; return; }
      location.hash = "#/exam/run";
    };
  }
  // توزيع عادل: سؤال من كل درس بالدور، من دروس مترتبة عشوائي، من غير سؤال متكرر
  async function drawExam(lessons, n) {
    const some = shuffle(lessons.slice()).slice(0, n), seen = new Set(), out = [];
    const pools = (await Promise.all(some.map(async l => {
      try {
        const d = await loadLesson(l);
        return shuffle(d.levels.flatMap((lv, v) => (lv.questions || []).filter(playable).map((q, qi) => ({ l: l.id, v, q: qi, h: sign(q), a: null, o: shuffle("t" in q ? [0, 1] : q.o.map((_, k) => k)) }))));
      } catch { return []; }
    }))).filter(p => p.length);
    while (out.length < n && pools.some(p => p.length)) for (const p of pools) {
      let x;
      while ((x = p.pop()) && seen.has(x.h));
      if (x && out.length < n) { seen.add(x.h); out.push(x); }
    }
    return shuffle(out);
  }
  async function examRun() {
    const ex = readKey(EXAM, null);
    if (!ex || !Array.isArray(ex.items)) { location.replace("#/"); return; }
    app.innerHTML = `<p class="lead">بنحمّل الامتحان…</p>`;
    const got = await fetchItems(ex.items);
    if (location.hash !== "#/exam/run") return;
    if (got.some(x => !x)) { app.innerHTML = `<div class="empty"><p>النت فصل والامتحان ماتحمّلش. الوقت لسه ماشي.</p><button class="btn" id="retry">جرّب تاني</button></div>`; document.getElementById("retry").onclick = examRun; return; }
    const rows = ex.items.map((x, k) => ({ x, it: got[k] })).filter(r => r.it.q), g = findGrade(ex.g), s = g.subjects.find(z => z.id === ex.s);
    if (!rows.length) { writeKey(EXAM, null); location.replace("#/"); return; }
    let at = Math.min(ex.at || 0, rows.length - 1), sure = false, over = false;
    const keep = () => { ex.at = at; writeKey(EXAM, ex); };
    const finish = () => { if (over) return; over = true; clearInterval(tick); examResult(ex, rows, g, s); };
    function paint() {
      const { x, it } = rows[at], opts = choices(it.q, it.d), empty = rows.filter(r => r.x.a == null).length;
      app.innerHTML = `
        <div class="quiz exam">
          <div class="exam-top"><b>سؤال ${at + 1} من ${rows.length}</b><b id="clock" role="timer" aria-label="الوقت الباقي"></b></div>
          <div ${dirAttr(it.d)}>
            <p class="qtext">${it.q.q}</p>
            <div class="opts">${x.o.map(k => `<button class="opt ${x.a === k ? "picked" : ""}" aria-pressed="${x.a === k}" data-k="${k}">${opts[k].t}</button>`).join("")}</div>
          </div>
          <div class="row">
            <button class="btn ghost" id="prev" ${at ? "" : "disabled"}>السابق</button>
            ${at < rows.length - 1 ? `<button class="btn" id="fwd">التالي</button>` : ""}
          </div>
          <div class="exam-map" aria-label="أسئلة الامتحان">${rows.map((r, k) => `<button data-at="${k}" class="${r.x.a != null ? "done" : ""} ${k === at ? "now" : ""}" aria-label="سؤال ${k + 1}${r.x.a != null ? "، متجاوب" : ""}">${k + 1}</button>`).join("")}</div>
          <p id="send-msg" role="status">${sure && empty ? `فاضل ${empty} من غير إجابة. دوس «سلّم» تاني لو متأكد.` : ""}</p>
          <div class="row"><button class="btn ${empty ? "ghost" : ""}" id="send">سلّم الامتحان</button></div>
        </div>`;
      polish(app, it);
      beat();
      app.querySelectorAll(".opt").forEach(b => b.onclick = () => { x.a = +b.dataset.k; sure = false; keep(); paint(); });
      app.querySelectorAll("[data-at]").forEach(b => b.onclick = () => move(+b.dataset.at));
      document.getElementById("prev").onclick = () => move(at - 1);
      const fwd = document.getElementById("fwd");
      if (fwd) fwd.onclick = () => move(at + 1);
      document.getElementById("send").onclick = () => { if (empty && !sure) { sure = true; paint(); } else finish(); };
    }
    const move = k => { at = k; sure = false; keep(); paint(); window.scrollTo(0, 0); };
    function beat() {
      const left = ex.end - Date.now(), c = document.getElementById("clock");
      if (left <= 0) return finish();
      if (c) { c.textContent = "⏱️ " + clock(left); c.classList.toggle("hurry", left < 120000); }
    }
    clearInterval(tick);
    tick = setInterval(beat, 500);
    paint();
  }
  function examResult(ex, rows, g, s) {
    const weak = {}, wrong = [];
    let score = 0;
    rows.forEach(({ x, it }) => {
      const ok = x.a != null && choices(it.q, it.d)[x.a].ok;
      if (ok) score++; else { wrong.push({ x, it }); weak[it.lid] = (weak[it.lid] || 0) + 1; }
      noteAnswer(it, ok);
    });
    writeKey(EXAM, null);
    const log = readKey(EXAM_LOG, {}), key = `${g.id}/${s.id}`, late = Date.now() >= ex.end;
    log[key] = (log[key] || []).concat({ s: score, n: rows.length, t: Date.now() }).slice(-10);
    writeKey(EXAM_LOG, log);
    const pct = Math.round(100 * score / rows.length), n = starCount(score, rows.length);
    app.innerHTML = `
      <div class="quiz">
        <div class="result block">
          ${stars(n)}
          <h2>${pct}%</h2>
          <p>${late ? "الوقت خلص. " : ""}جاوبت صح على ${score} من ${rows.length} في ${clock(Math.min(Date.now(), ex.end) - ex.start)} دقيقة.</p>
          <div class="row">
            <a class="btn" href="#/exam/${key}">امتحان جديد</a>
            ${n && shareLink(`جبت ${pct}% في امتحان ${s.name} (${g.name}) على كنز 📝 جرّب تجيب أعلى مني`, SITE, AR.share) || ""}
          </div>
        </div>
        ${wrong.length ? `
        <div class="block"><h2>ذاكر دي تاني</h2>
          ${Object.entries(weak).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([lid, c]) => `<p><a class="foot-link" href="#/l/${lid}"><bdi>${findLesson(lid).l.title}</bdi></a> · غلطات: ${c}</p>`).join("")}
        </div>
        <h2 class="sec">الأسئلة الغلط</h2>
        ${wrong.map(({ x, it }, k) => { const o = choices(it.q, it.d); return `
        <div class="block miss" data-k="${k}" ${dirAttr(it.d)}>
          <p class="qtext">${it.q.q}</p>
          <p class="mine">${L(it.d).yours} ${x.a == null ? "—" : o[x.a].t}</p>
          <p class="right-one">${L(it.d).answerIs} ${(o.find(z => z.ok) || {}).t || ""}</p>
          ${it.q.e != null && String(it.q.e).trim() ? `<p>${it.q.e}</p>` : ""}${reportLink(it)}
        </div>`; }).join("")}
        <p class="lead">الأسئلة دي اتضافت لـ<a class="foot-link" href="#/review">راجع أخطاءك</a>.</p>` : ""}
      </div>`;
    app.querySelectorAll(".miss").forEach(b => polish(b, wrong[+b.dataset.k].it));
    window.scrollTo(0, 0);
  }

  /* ---------- التنقل ---------- */
  function route() {
    const p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    window.scrollTo(0, 0);
    clearInterval(tick);
    if (p[0] === "review") return p[1] ? reviewRun(p[1], p[2]) : reviewView();
    if (p[0] === "exam") return p[1] === "run" ? examRun() : examSetup(p[1], p[2]);
    if (p[0] === "g" && p[2]) return subjectView(p[1], p[2]);
    if (p[0] === "g") return gradeView(p[1]);
    if (p[0] === "l" && p[2] === "q") return quizView(p[1], +p[3]);
    if (p[0] === "l") return lessonView(p[1]);
    if (p[0] === "chain") return chainView(p[1]);
    home();
  }
  window.addEventListener("hashchange", route);
  paintPoints();
  route();
})();
