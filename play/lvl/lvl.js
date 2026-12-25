/* Kanz — the new question pattern inside a lesson's levels.
 *
 * ?lesson=<id>&level=<n> renders one level of one lesson in the play pattern:
 * one big prompt, three cards below, the answer's word appears after any answer,
 * one big next button, no red cross, cards shuffled at runtime.
 *
 * SHUFFLE RULE: a question with no numeric `a` has its first option as the answer
 * (assets/app.js grades the same way). build() marks that card `ok` BEFORE anything
 * moves; cards are shuffled on screen after that, so the answer is never always the
 * first card. Never work out the answer from the order on screen.
 *
 * A question is only rendered when every one of its options can be drawn with
 * something the repo already has: a number, a letter glyph, a colour swatch, an
 * emoji, a library picture, or the two true/false marks. Anything else is skipped
 * and counted, never replaced with an invented picture.
 */
(function () {
  var LIB = '/kanz/play/img/lib/', LET = '/kanz/play/img/letters/';
  var NODOT = '/kanz/play/lvl/beh-nodot.png';
  var COL = {
    'أحمر': '#d92b2b', 'احمر': '#d92b2b', 'أزرق': '#1f5fd0', 'ازرق': '#1f5fd0',
    'أصفر': '#f2c200', 'اصفر': '#f2c200', 'أبيض': '#ffffff', 'ابيض': '#ffffff',
    'أسود': '#222222', 'اسود': '#222222', 'أخضر': '#2f9e44', 'اخضر': '#2f9e44',
    'برتقالي': '#f07b1d', 'بني': '#7b4b1f', 'وردي': '#f06292', 'بنفسجي': '#7b3fbf',
    'رمادي': '#9aa0a6', 'ذهبي': '#c9a227', 'فضي': '#b8bcc2',
    /* the same colours as the lessons write them, with the article, and in English */
    'الأحمر': '#d92b2b', 'الاحمر': '#d92b2b', 'الأزرق': '#1f5fd0', 'الازرق': '#1f5fd0',
    'الأصفر': '#f2c200', 'الاصفر': '#f2c200', 'الأبيض': '#ffffff', 'الابيض': '#ffffff',
    'الأسود': '#222222', 'الاسود': '#222222', 'الأخضر': '#2f9e44', 'الاخضر': '#2f9e44',
    'البرتقالي': '#f07b1d', 'البني': '#7b4b1f', 'الوردي': '#f06292', 'البنفسجي': '#7b3fbf',
    'الرمادي': '#9aa0a6',
    'red': '#d92b2b', 'blue': '#1f5fd0', 'yellow': '#f2c200', 'white': '#ffffff',
    'black': '#222222', 'green': '#2f9e44', 'orange': '#f07b1d', 'brown': '#7b4b1f',
    'pink': '#f06292', 'purple': '#7b3fbf', 'grey': '#9aa0a6', 'gray': '#9aa0a6'
  };
  /* shapes are drawn, not pictured: no image, no quota */
  var SHAPE = {
    'دائرة': 'circle', 'circle': 'circle', 'مربع': 'square', 'square': 'square',
    'مثلث': 'triangle', 'triangle': 'triangle', 'مستطيل': 'rect', 'rectangle': 'rect',
    'معين': 'diamond', 'diamond': 'diamond', 'بيضاوي': 'oval', 'oval': 'oval',
    'نجمة': 'star', 'star': 'star', 'قلب': 'heart', 'heart': 'heart'
  };
  /* one Arabic letter to the file that draws it */
  var GLYPH = {
    'ا': 'alef', 'أ': 'alef_hamza', 'إ': 'alef_hamza', 'آ': 'alef', 'ب': 'beh', 'ت': 'teh',
    'ث': 'theh', 'ج': 'jeem', 'ح': 'hah', 'خ': 'khah', 'د': 'dal', 'ذ': 'thal', 'ر': 'reh',
    'ز': 'zain', 'س': 'seen', 'ش': 'sheen', 'ص': 'sad', 'ض': 'dad', 'ط': 'tah', 'ظ': 'zah',
    'ع': 'ain', 'غ': 'ghain', 'ف': 'feh', 'ق': 'qaf', 'ك': 'kaf', 'ل': 'lam', 'م': 'meem',
    'ن': 'noon', 'ه': 'heh', 'و': 'waw', 'ي': 'yeh', 'ى': 'alef_maksura', 'ة': 'teh_marbuta',
    'ء': 'hamza', 'ؤ': 'waw', 'ئ': 'yeh'
  };

  var view = document.getElementById('view');
  var next = document.getElementById('next');
  var stars = document.getElementById('stars');
  var i = 0, right = 0, items = [], skipped = [], lesson = null;

  function param(n) { var m = location.search.match(new RegExp('[?&]' + n + '=([^&]+)')); return m ? decodeURIComponent(m[1]) : ''; }

  /* The right answer: `a` when the builder set it, otherwise the counting rule for
     "كم <emoji> هنا؟" questions, otherwise the first option (the builders' own
     convention). A counting question whose answer is not among its options is
     broken and gets skipped, never shown with an answer that cannot be tapped. */
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function emojiCount(text) {
    var m = String(text).match(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/gu);
    return m ? m.length : 0;
  }
  function toNum(s) {
    s = String(s).trim();
    if (/^[0-9]+$/.test(s)) return parseInt(s, 10);
    var v = 0, any = false;
    for (var i = 0; i < s.length; i++) { var k = AR_DIGITS.indexOf(s[i]); if (k < 0) return null; v = v * 10 + k; any = true; }
    return any ? v : null;
  }
  function resolveAnswer(q) {
    var o = (q.o || []).map(function (x) { return String(x).trim(); });
    if (typeof q.a === 'number') return { i: q.a, how: 'a' };
    if (emojiCount(q.q) > 0) {
      var n = emojiCount(q.q), hit = -1;
      for (var k = 0; k < o.length; k++) if (toNum(o[k]) === n) { hit = k; break; }
      if (hit < 0) return { i: -1, how: 'counted ' + n + ' but no option matches' };
      return { i: hit, how: 'counted ' + n };
    }
    return { i: 0, how: 'first option' };
  }
  function answerIndex(q) { return resolveAnswer(q).i; }
  function mayShuffle(q) { return typeof q.a === 'number'; }

  function shuffle(a) {
    a = a.slice();
    for (var k = a.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t;
    }
    return a;
  }

  function norm(s) { return String(s).trim().replace(/^ال/, '').replace(/[أإآ]/g, 'ا'); }
  function isNum(s) { return /^[0-9٠-٩]+$/.test(s); }
  function isArLetter(s) { return s.length === 1 && !!GLYPH[s]; }
  function isEnLetter(s) { return /^[A-Za-z]$/.test(s); }
  function isEmoji(s) { return /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/u.test(s); }

  /* the word library, loaded from play/wordlib.js */
  var WORD = {};
  function loadWordlib() {
    return new Promise(function (res) {
      var s = document.createElement('script');
      s.src = '../wordlib.js?v=' + (window.BUILD || '1');
      s.onload = function () {
        var e = document.createElement('script');
        e.src = 'emoji.js?v=' + (window.BUILD || '1');
        e.onload = function () { res(); }; e.onerror = function () { res(); };
        document.head.appendChild(e);
        ['art', 'words', 'talk', 'voice'].forEach(function (n) { var x = document.createElement('script'); x.src = '../trip/' + n + '.js?v=2'; x.async = false; x.onload = x.onerror = function () { if (n === 'voice') tripReady(); }; document.head.appendChild(x); });
      };
      s.onerror = function () { res(); };
      document.head.appendChild(s);
    });
  }
  /* the trip's pictures (photos cut out, and drawings) replace emoji and bare words here too.
     عين is left out: in these lessons it is as often the letter as the eye. */
  var TRIP = null, tripReady, tripDone = new Promise(function (res) { tripReady = function () {
    var K = window.KANZ_TRIP; TRIP = {};
    if (K) for (var k in K.W) { var w = K.W[k]; if (/^(p_|w_|s_)/.test(k) || w.ar === 'عين') continue; [w.ar, w.en, w.def].forEach(function (n) { if (!TRIP[n]) TRIP[n] = (window.KANZ_ART || {})[w.pic || k] || '/kanz/play/img/small/' + (w.pic || k) + '.webp'; }); }
    res();
  }; });
  function tripPic(t) {
    if (!TRIP) return null;
    var bare = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '').trim();
    if (!bare) { var E = window.KANZ_WORD_EMOJI || {}; for (var w in E) if (E[w] === t && TRIP[w]) return { word: w, src: TRIP[w] }; return null; }
    var src = TRIP[bare] || TRIP[bare.toLowerCase()];
    return src ? { word: bare, src: src } : null;
  }
  function wordFile(w) {
    var e = (window.KANZ_WORD && (function () { try { return KANZ_WORD(w); } catch (e) { return null; } })());
    if (e) return e.file;
    var k = norm(w);
    for (var key in (window.KANZ_WORDLIB || {})) { if (norm(key) === k) return window.KANZ_WORDLIB[key].file; }
    return null;
  }

  /* how a single option is drawn, or null when the repo has nothing for it */
  /* broken option text: the placeholders the builders left behind. A run of emoji
     like ⭐⭐⭐ or ⚫⬜⬜ is NOT broken - it is how these lessons draw a count, and a
     five-year-old reads it faster than a numeral. */
  function brokenText(t) {
    if (/^[?؟]\s*\d+$/.test(t)) return true;
    return false;
  }
  function isEmojiRun(t) { return /^[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{20E3}\s]+$/u.test(t); }

  function card(c) {
    var t = String(c).trim();
    if (!t) return null;
    if (isNum(t)) return { kind: 'num', word: t, text: digits(t) };
    if (isArLetter(t)) return { kind: 'let', word: t, src: LET + GLYPH[t] + '-big.png' };
    if (isEnLetter(t)) return { kind: 'en', word: t, text: t };
    if (COL[t]) return { kind: 'col', word: t, color: COL[t] };
    if (SHAPE[t]) return { kind: 'shape', word: t, shape: SHAPE[t] };
    /* a real picture in the library always wins over an emoji: the emoji is the
       fallback for a word the library has no picture for, never the first choice */
    var f = wordFile(t);
    if (f) return { kind: 'pic', word: t, src: LIB + f.replace('img/lib/', '') };
    var tp = tripPic(t);
    if (tp) return { kind: 'pic', word: tp.word, src: tp.src };
    if (isEmoji(t) || isEmojiRun(t)) {
      var em = (window.KANZ_EMOJI || {})[t];
      if (em && em[1]) return { kind: 'pic', word: em[0], src: LIB + em[1] };
      return { kind: 'emo', word: t, text: t, seq: t.length > 2 };
    }
    if (brokenText(t)) return { kind: 'broken', word: t };
    /* a word with no picture may still have an emoji that IS the word */
    var we = (window.KANZ_WORD_EMOJI || {})[t];
    if (we) return { kind: 'emo', word: t, text: we };
    /* everything else is a word or a short sentence: a big text card, which is
       what these questions ask for - they are word questions, not picture ones */
    return { kind: 'txt', word: t, text: t };
  }

  /* An emoji that stands for two different words in the same level makes a
     question unanswerable: the child sees the same picture on two cards. An
     emoji stays only when one word in this level owns it; every card that used
     a shared emoji falls back to its library picture, else to plain text. */
  function dedupeEmoji(list) {
    var owners = {};
    list.forEach(function (q) {
      (q.cards || []).forEach(function (c) {
        if (c.kind !== 'emo') return;
        (owners[c.text] = owners[c.text] || {})[c.word] = true;
      });
    });
    var clash = {}, any = false;
    for (var e in owners) { if (Object.keys(owners[e]).length > 1) { clash[e] = true; any = true; } }
    if (!any) return 0;
    var n = 0;
    list.forEach(function (q) {
      (q.cards || []).forEach(function (c) {
        if (c.kind !== 'emo' || !clash[c.text]) return;
        var f = wordFile(c.word);
        if (f) { c.kind = 'pic'; c.src = LIB + f.replace('img/lib/', ''); }
        else { c.kind = 'txt'; c.text = c.word; }
        n++;
      });
    });
    return n;
  }

  function build(q) {
    if (q.t !== undefined) {
      return { ask: String(q.q), prompt: { kind: 'statement', text: String(q.q) },
               cards: [{ kind: 'tf', word: 'صح', mark: '✓', ok: !!q.t }, { kind: 'tf', word: 'خطأ', mark: '✗', ok: !q.t }],
               answerWord: q.t ? 'صح' : 'خطأ', shuffle: false };
    }
    var o = (q.o || []).map(function (x) { return String(x).trim(); }).filter(Boolean);
    if (!o.length) return null;
    var cs = o.map(card);
    if (cs.some(function (c) { return !c || c.kind === 'broken'; })) return null;   /* content error */
    var ra = resolveAnswer(q);
    if (ra.i < 0 || !cs[ra.i]) return null;      /* no answer in the options: never shown */
    var ai = ra.i;
    /* the pattern is three cards: keep the right one and two wrong ones */
    if (cs.length > 3) {
      /* drop one wrong option and keep the rest in the lesson's own order; a
         question without `a` is never reordered, per the shuffle rule */
      var right = cs[ai], wrong = cs.filter(function (c, k) { return k !== ai; });
      wrong = wrong.slice(0, 2);
      cs = mayShuffle(q) ? shuffle([right].concat(wrong)) : [right].concat(wrong);
      ai = cs.indexOf(right);
    }
    cs[ai].ok = true;
    /* the big top card: a letter named in the question, or the question itself */
    var m = String(q.q).match(/\(\s*([\u0621-\u064A])\s*\)/);
    var prompt = (m && GLYPH[m[1]]) ? { kind: 'letter', src: LET + GLYPH[m[1]] + '-big.png' }
                                    : { kind: 'text', text: digits(String(q.q)) };
    return { ask: digits(String(q.q)), prompt: prompt, cards: cs, answerWord: digits(cs[ai].word), shuffle: mayShuffle(q) };
  }

  /* the lesson files call registerLesson(); on this page nothing else defines it,
     so the renderer collects them itself. content/lessons/catalog.js keeps its
     index in a top-level `const LESSONS` object keyed by "grade/subject". */
  function findMeta(id) {
    var G = (typeof LESSONS !== 'undefined' && LESSONS) || (window.LESSONS || null);
    if (!G) return null;
    for (var k in G) {
      var arr = G[k] || [];
      for (var j = 0; j < arr.length; j++) if (arr[j] && arr[j].id === id) return arr[j];
    }
    return null;
  }

  function loadLesson(id) {
    return new Promise(function (res, rej) {
      window.KANZ_LESSONS = window.KANZ_LESSONS || [];
      window.registerLesson = function (o) { window.KANZ_LESSONS.push(o); return o; };
      var cat = document.createElement('script');
      cat.src = '../../content/lessons/catalog.js?v=' + Date.now();
      cat.onload = function () {
        var meta = findMeta(id);
        if (!meta) { rej('الدرس مش موجود في الفهرس'); return; }
        if (!meta.file) { rej('الدرس ملوش ملف محتوى'); return; }
        var s = document.createElement('script');
        s.src = '../../content/lessons/' + meta.file + '?v=' + Date.now();
        s.onload = function () {
          var found = (window.KANZ_LESSONS || []).filter(function (l) { return l.id === id; })[0];
          if (!found) { rej('الملف مافيهوش الدرس'); return; }
          res(found);
        };
        s.onerror = function () { rej('ملف الدرس مش راضي يتحمل'); };
        document.head.appendChild(s);
      };
      cat.onerror = function () { rej('فهرس الدروس مش راضي يتحمل'); };
      document.head.appendChild(cat);
    });
  }

  function drawStars() {
    stars.innerHTML = '';
    var n = Math.max(items.length, 1);
    for (var k = 0; k < n; k++) {
      var s = document.createElement('i');
      s.className = 'star' + (k < i ? ' on' : '');
      stars.appendChild(s);
    }
  }

  function promptEl(p) {
    var d = document.createElement('div');
    d.className = 'prompt';
    if (p.kind === 'letter') {
      var im = document.createElement('img'); im.className = 'bigletter'; im.src = p.src; im.alt = '';
      d.appendChild(im);
    } else if (p.kind === 'text') {
      var t = document.createElement('div'); t.className = 'bigtext'; t.dir = 'auto'; t.textContent = p.text;
      d.appendChild(t);
    } else if (p.kind === 'statement') {
      var c = document.createElement('div'); c.className = 'statement'; c.dir = 'auto'; c.textContent = p.text;
      d.appendChild(c);
    }
    return d;
  }

  function cardEl(c, q) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'card';
    if (c.kind === 'pic') {
      var im = document.createElement('img'); im.src = c.src; im.alt = c.word; b.appendChild(im);
      var cap = document.createElement('span'); cap.className = 'cap'; cap.dir = 'auto'; cap.textContent = digits(c.word); b.appendChild(cap);
    }
    else if (c.kind === 'let') { var g = document.createElement('span'); g.className = 'glyph'; var i2 = document.createElement('img'); i2.src = c.src; i2.alt = c.word; g.appendChild(i2); b.appendChild(g); }
    else if (c.kind === 'num') { var n = document.createElement('span'); n.className = 'bigcard'; n.textContent = c.text; b.appendChild(n); }
    else if (c.kind === 'en') { var e = document.createElement('span'); e.className = 'bigcard en'; e.dir = 'ltr'; e.textContent = c.text; b.appendChild(e); }
    else if (c.kind === 'emo') {
      var m = document.createElement('span'); m.className = 'emoji' + (c.seq ? ' seq' : ''); m.textContent = c.text; b.appendChild(m);
      var cap2 = document.createElement('span'); cap2.className = 'cap'; cap2.dir = 'auto'; cap2.textContent = digits(c.word); b.appendChild(cap2);
    }
    else if (c.kind === 'shape') { var sh = document.createElement('span'); sh.className = 'shape ' + c.shape; b.appendChild(sh); }
    else if (c.kind === 'txt') {
      var tx = document.createElement('span'); tx.className = 'txtcard' + (c.text.length > 14 ? ' long' : c.text.length > 8 ? ' mid' : '');
      tx.dir = 'auto'; tx.textContent = digits(c.text); b.appendChild(tx);
    }
    else if (c.kind === 'broken') { var br = document.createElement('span'); br.className = 'txtcard'; br.textContent = c.word; b.appendChild(br); }
    else if (c.kind === 'col') { var sw = document.createElement('span'); sw.className = 'swatch'; sw.style.background = c.color; b.appendChild(sw); }
    else if (c.kind === 'tf') { var t = document.createElement('span'); t.className = 'tfmark'; t.textContent = c.mark; var l = document.createElement('span'); l.className = 'tflabel'; l.textContent = c.word; b.appendChild(t); b.appendChild(l); }
    b.setAttribute('aria-label', c.word);
    b.addEventListener('click', function () { pick(b, c, q); });
    return b;
  }

  /* ---- voice: the phone's own reader, no files to download ----
     The child taps the speaker once; from then on every question is read by itself
     (a page may not speak before the first tap). Tapping while it speaks silences it
     and turns the automatic reading off. Qur'an is never read by a machine voice. */
  var synth = window.speechSynthesis, auto = false, turn = 0;
  var LETTER = { 'ا': 'ألف', 'أ': 'ألف', 'إ': 'ألف', 'آ': 'ألف مد', 'ب': 'باء', 'ت': 'تاء', 'ث': 'ثاء', 'ج': 'جيم', 'ح': 'حاء', 'خ': 'خاء',
    'د': 'دال', 'ذ': 'ذال', 'ر': 'راء', 'ز': 'زاي', 'س': 'سين', 'ش': 'شين', 'ص': 'صاد', 'ض': 'ضاد', 'ط': 'طاء', 'ظ': 'ظاء', 'ع': 'عين', 'غ': 'غين',
    'ف': 'فاء', 'ق': 'قاف', 'ك': 'كاف', 'ل': 'لام', 'م': 'ميم', 'ن': 'نون', 'ه': 'هاء', 'و': 'واو', 'ي': 'ياء', 'ى': 'ألف مقصورة', 'ة': 'تاء مربوطة', 'ء': 'همزة' };
  function speech(t) {
    var V = window.KANZ_SAY, out = String(t).replace(/<[^>]*>/g, ' ')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, ' ')
      .replace(/[.…_]{2,}/g, '، ').replace(/[()«»\[\]"]/g, ' ')
      .replace(/(^|[\s،:])([\u0621-\u064A])(?=$|[\s،:؟?.!])/g, function (m, p, c) { return c === 'و' && p ? m : p + (LETTER[c] || c); })
      .replace(/\s+/g, ' ').trim();
    return V ? V.fix(out) : out;          /* vowels on the words we know: the reader stops guessing them */
  }
  function langOf(t) { return /[\u0621-\u064A\u0660-\u0669]/.test(t) || !/[A-Za-z]/.test(t) && !/-(en|me)-/.test(lid) ? 'ar' : 'en'; }
  function voiceFor(lang) {
    var vs = synth.getVoices() || [];
    return vs.filter(function (v) { return v.lang.toLowerCase().replace('_', '-').indexOf(lang) === 0; })[0] || null;
  }
  /* some phones list no voices at all and still speak, so only a list without ours means "no" */
  function canSay(t) { return !!synth && !!window.SpeechSynthesisUtterance && !(synth.getVoices().length && !voiceFor(langOf(t))); }
  function hush() { turn++; if (synth) synth.cancel(); if (window.KANZ_TALK) KANZ_TALK.stop(); Array.prototype.forEach.call(view.querySelectorAll('.saying'), function (e) { e.classList.remove('saying'); }); }
  function say(parts) {
    hush();
    var mine = turn, k = 0;
    (function go() {
      if (mine !== turn) return;
      if (k) parts[k - 1].el && parts[k - 1].el.classList.remove('saying');
      if (k >= parts.length) return;
      var p = parts[k++], T = window.KANZ_TALK;
      if (p.el) p.el.classList.add('saying');
      if (T && T.has(p.text)) return T.play(p.text, go, function () { if (mine === turn) go(); });      /* recorded in the child's voice */
      var u = new SpeechSynthesisUtterance(p.text), lang = langOf(p.text), v = voiceFor(lang);
      u.lang = lang === 'ar' ? 'ar-SA' : 'en-US'; if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = .8; u.pitch = 1.6;
      u.onend = go; u.onerror = go;
      window.__kanzUtter = u;            /* Safari drops an utterance nobody holds, and its onend with it */
      synth.speak(u);
    })();
  }
  function readable(q) { return !/[\uFD3E\uFD3F۝]/.test(q.ask + q.shown.map(function (c) { return c.word; }).join('')) && !!speech(q.ask); }
  function readQuestion(q) {
    var els = view.querySelectorAll('.card'), parts = [{ text: speech(q.ask), el: view.querySelector('.prompt') }];
    q.shown.forEach(function (c, k) {
      if (c.kind === 'tf' || c.kind === 'col' || c.kind === 'shape') return;   /* naming a colour or a shape gives the answer away */
      var t = speech(c.kind === 'let' ? LETTER[c.word] || c.word : c.word);
      if (c.kind === 'txt' && t) parts.push({ text: t, el: els[k] });
    });
    say(parts);
  }
  function speakerEl(q) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'speaker mini'; b.setAttribute('aria-label', 'اسمع السؤال');
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/></svg>';
    b.addEventListener('click', function () {
      if (synth.speaking) { auto = false; hush(); return; }
      auto = true; readQuestion(q);
    });
    return b;
  }
  window.addEventListener('pagehide', hush);
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', function () {
    var b = view.querySelector('.speaker'); if (b && items[i]) b.hidden = !canSay(items[i].ask);
  });

  /* ---- progress, in the same place the site keeps it ---- */
  function readKey(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function writeKey(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function finishLevel() {
    /* the site grades out of the whole level; a level with undrawable questions is graded on the ones shown */
    var total = (lesson.levels[lvl - 1].questions || []).length, best = Math.round(right / items.length * total);
    var p = readKey('faheem-progress'), t = readKey('faheem-totals');
    p[lid] = p[lid] || {};
    if (!(p[lid][lvl - 1] >= best)) p[lid][lvl - 1] = best;
    t[lid] = lesson.levels.map(function (l) { return (l.questions || []).length; });
    writeKey('faheem-progress', p); writeKey('faheem-totals', t);
    var more = lesson.levels[lvl] && (lesson.levels[lvl].questions || []).length;
    if (more) writeKey('faheem-last', { l: lid, v: lvl });
    var r = right / items.length, n = r >= .9 ? 3 : r >= .7 ? 2 : r >= .5 ? 1 : 0;
    view.innerHTML = '<div class="done-note"><div class="won" role="img" aria-label="' + n + ' من 3 نجوم">' +
      [0, 1, 2].map(function (k) { return '<span class="' + (k < n ? '' : 'off') + '">⭐</span>'; }).join('') + '</div>خلص المستوى 🎉<br>' +
      '<span class="count">' + right + ' من ' + items.length + '</span><div class="after">' +
      (more ? '<a class="go" href="?lesson=' + encodeURIComponent(lid) + '&level=' + (lvl + 1) + '">المستوى التالي</a>' : '') +
      '<a class="go plain" href="' + HOME + '">رجوع للدرس</a></div></div>';
  }

  function pick(btn, c, q) {
    if (q.answered) return;
    q.answered = true;
    if (c.ok) right++;
    var cards = view.querySelectorAll('.card');
    Array.prototype.forEach.call(cards, function (el) { el.classList.add('done'); if (el !== btn) el.classList.add('miss'); });
    if (c.ok) btn.classList.add('ok');
    else Array.prototype.forEach.call(cards, function (el, idx) { if (q.shown[idx].ok) el.classList.add('ok'); });
    var w = view.querySelector('.word');
    w.textContent = q.answerWord; w.classList.add('show');
    if (auto && readable(q) && speech(q.answerWord)) say([{ text: speech(LETTER[q.answerWord] || q.answerWord) }]);
    next.disabled = false;
  }

  function render() {
    if (items.length < 5) {
      /* a level whose questions all wait on pictures says so plainly, instead of
         opening an empty screen */
      view.innerHTML = '<div class="done-note">المستوى ده لسه مش جاهز للعب<br>' +
        '<span class="count">العب رحلة الدرس بالصور</span><div class="after"><a class="go" href="/kanz/play/trip/?lesson=' + encodeURIComponent(lid) + '">يلا نلعب</a><a class="go plain" href="' + HOME + '">رجوع للدرس</a></div></div>';
      return;
    }
    if (i >= items.length) {
      finishLevel();
      next.disabled = true; drawStars(); return;
    }
    var q = items[i];
    q.answered = false;
    /* the right card carries its own `ok` mark from build(), so moving cards on screen is safe
       even when the question has no `a`. Only the true/false pair keeps its place. */
    q.shown = q.cards[0].kind === 'tf' ? q.cards.slice() : shuffle(q.cards);
    view.innerHTML = '';
    var p = promptEl(q.prompt);
    if (q.prompt.kind === 'letter') {
      var ask = document.createElement('div'); ask.className = 'ask'; ask.textContent = q.ask;
      p.appendChild(ask);
    }
    view.appendChild(p);
    var wrap = document.createElement('div');
    wrap.className = 'cards' + (q.shown.length === 2 ? ' two' : '') + (q.shown.length > 3 ? ' many' : '');
    q.shown.forEach(function (c) { wrap.appendChild(cardEl(c, q)); });
    view.appendChild(wrap);
    var w = document.createElement('div'); w.className = 'word'; w.dir = 'auto'; view.appendChild(w);
    next.disabled = true; drawStars();
    hush();
    if (synth && readable(q)) {
      var sp = speakerEl(q); sp.hidden = !canSay(q.ask); p.insertBefore(sp, p.firstChild);
      if (auto && !sp.hidden) readQuestion(q);
    }
  }

  next.addEventListener('click', function () { i++; render(); });

  var lid = param('lesson') || 'kg1-ar-17';
  /* Arabic subjects print Arabic-Indic digits; maths and English print Latin ones */
  var ARABIC_DIGITS = !/-(ma|me|en)-/.test(lid);
  function digits(t) {
    if (!ARABIC_DIGITS) return t;
    return String(t).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  var lvl = parseInt(param('level') || '1', 10);
  var HOME = '/kanz/#/l/' + encodeURIComponent(lid);
  document.querySelector('.exit').href = HOME;
  Promise.all([loadWordlib(), loadLesson(lid), Promise.race([tripDone, new Promise(function (r) { setTimeout(r, 4000); })])]).then(function (r) {
    lesson = r[1];
    var L = (lesson.levels || [])[lvl - 1];
    if (!L) { view.innerHTML = '<div class="done-note">المستوى مش موجود.</div>'; return; }
    (L.questions || []).forEach(function (q) {
      var b = build(q);
      if (b) items.push(b); else skipped.push(String(q.q).slice(0, 60));
    });
    window.__kanzEmojiDemoted = dedupeEmoji(items);
    document.title = 'كنز — ' + (lesson.title || '') + ' — المستوى ' + lvl;
    if (items.length >= 5) writeKey('faheem-last', { l: lid, v: lvl - 1 });
    render();
  }).catch(function (e) {
    view.innerHTML = '<div class="done-note">تعذّر تحميل الدرس: ' + e + '</div>';
  });
})();
