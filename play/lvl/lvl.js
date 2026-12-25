/* Kanz — sample of the new question pattern, level 1 of kg1-ar-17.
 *
 * PROOF OF SHAPE ONLY. Six of the lesson's eight level-1 questions, in the
 * lesson's own order; q1 and q3 need a balloon picture the library does not
 * hold yet, so they are left out and go back in when the picture exists.
 *
 * The pattern: one big prompt (picture, letter or word), three cards below
 * (pictures or letters), the answer's word or name appears after any answer,
 * one big next button, no red cross, and the cards are shuffled at runtime.
 */
(function () {
  var LIB = '/kanz/play/img/lib/', LET = '/kanz/play/img/letters/';
  /* the letter body with its dot cut out, made from beh-big.png: the dot question
     shows the bare letter above and one dot per card below, never two dots. */
  var NODOT = '/kanz/play/lvl/beh-nodot.png';

  function pic(word, file) { return { kind: 'pic', word: word, src: LIB + file }; }
  function let_(name, file) { return { kind: 'let', word: name, src: LET + file }; }

  /* the six questions, in the lesson's own order (1 and 3 wait for the balloon) */
  var Q = [
    { n: 2, ask: 'أين نقط حرف ( ب )؟',
      prompt: { kind: 'letter', src: NODOT },
      cards: [
        { kind: 'dot', word: 'تحت الحرف', src: NODOT, dot: 'under', ok: true },
        { kind: 'dot', word: 'فوق الحرف', src: NODOT, dot: 'over' },
        { kind: 'dot', word: 'في وسط الحرف', src: NODOT, dot: 'mid' }
      ] },
    { n: 4, ask: 'أين صورة بطيخ؟',
      prompt: { kind: 'speak', text: 'بطيخ' },
      cards: [ pic('بطيخ', 'watermelon.png'), pic('جبن', 'cheese.png'), pic('برتقال', 'orange.png') ],
      answerWord: 'بطيخ' },
    { n: 5, ask: 'ما اسم هذا الحرف؟',
      prompt: { kind: 'letter', src: LET + 'beh-big.png' },
      cards: [ let_('باء', 'beh-big.png'), let_('ظاء', 'zah-big.png'), let_('قاف', 'qaf-big.png') ],
      answerWord: 'باء' },
    { n: 6, ask: 'ماذا نفتح لدخول البيت؟',
      prompt: { kind: 'pic', src: LIB + 'house.png' },
      cards: [ pic('الباب', 'door.png'), pic('البطيخ', 'watermelon.png'), pic('الجبن', 'cheese.png') ],
      answerWord: 'الباب' },
    { n: 7, ask: 'أيّ كلمة من درسنا تنتهي بحرف ( خ )؟',
      prompt: { kind: 'letter', src: LET + 'khah-big.png' },
      cards: [ pic('بطيخ', 'watermelon.png'), pic('بيت', 'house.png'), pic('برتقالة', 'orange.png') ],
      answerWord: 'بطيخ' },
    { n: 8, ask: 'صح ولا خطأ؟',
      prompt: { kind: 'statement', text: 'حرف ( ب ) اسمه «باء».' },
      cards: [ { kind: 'tf', word: 'صح', mark: '✓', ok: true }, { kind: 'tf', word: 'خطأ', mark: '✗' } ],
      answerWord: 'صح' }
  ];

  var view = document.getElementById('view');
  var next = document.getElementById('next');
  var stars = document.getElementById('stars');
  /* a sample needs to be opened at a chosen question: ?q=7 jumps to the question
     whose original number in the lesson is 7 (the letter خ over picture cards) */
  var want = parseInt((location.search.match(/[?&]q=(\d+)/) || [])[1], 10);
  var i = 0;
  if (want) { for (var k = 0; k < Q.length; k++) if (Q[k].n === want) i = k; }

  /* the right answer is the card whose word equals the lesson's answer; mark it
     once here so the data above stays readable. */
  Q.forEach(function (q) {
    if (q.answerWord) q.cards.forEach(function (c) { if (c.word === q.answerWord) c.ok = true; });
    else if (!q.cards.some(function (c) { return c.ok; })) q.cards[0].ok = true;
  });

  var VOICE = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    var vs = speechSynthesis.getVoices() || [];
    var ar = vs.filter(function (v) { return /^ar/i.test(v.lang); });
    return ar.filter(function (v) { return /ar[-_]EG/i.test(v.lang); })[0] || ar[0] || null;
  }
  /* the question text above the cards already carries the word, so a device with
     no Arabic voice simply stays silent; nothing is written twice. */
  function speak(word) {
    if (!('speechSynthesis' in window)) return;
    if (!VOICE) VOICE = pickVoice();
    if (!VOICE) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(word);
      u.voice = VOICE; u.lang = VOICE.lang; u.rate = 0.85;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* SHUFFLE RULE: a question without `a` has its right answer at index 0 and must
     not be shuffled - shuffling it turns the answer into a wrong one silently.
     (s3-nahw unit 2 has 1,324 such questions; app.js grades by position too.) */
  function answerIndex(q) { return (typeof q.a === 'number') ? q.a : 0; }
  function mayShuffle(q) { return typeof q.a === 'number'; }

  function shuffle(a) {
    a = a.slice();
    for (var k = a.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t;
    }
    return a;
  }

  function drawStars() {
    stars.innerHTML = '';
    for (var k = 0; k < Q.length; k++) {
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
    } else if (p.kind === 'pic') {
      var im2 = document.createElement('img'); im2.className = 'bigimg'; im2.src = p.src; im2.alt = '';
      d.appendChild(im2);
    } else if (p.kind === 'speak') {
      /* the child cannot read yet: a big speaker is the prompt, the word is only
         written when the device has no Arabic voice at all (the English fallback). */
      var sp = document.createElement('button');
      sp.type = 'button'; sp.className = 'speaker'; sp.setAttribute('aria-label', 'اسمع الكلمة');
      sp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a9 9 0 0 1 0 12"/></svg>';
      sp.addEventListener('click', function () { speak(p.text); });
      d.appendChild(sp);
    } else if (p.kind === 'statement') {
      var c = document.createElement('div'); c.className = 'statement'; c.textContent = p.text;
      d.appendChild(c);
    } else {
      var t = document.createElement('div'); t.className = 'bigtext'; t.textContent = p.text;
      d.appendChild(t);
    }
    return d;
  }

  function cardEl(c, q) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'card';
    if (c.kind === 'dot') {
      var g = document.createElement('span'); g.className = 'glyph';
      var im = document.createElement('img'); im.src = c.src; im.alt = '';
      var dot = document.createElement('i'); dot.className = 'dot ' + c.dot;
      g.appendChild(im); g.appendChild(dot); b.appendChild(g);
    } else if (c.kind === 'tf') {
      var tf = document.createElement('span'); tf.className = 'tfmark'; tf.textContent = c.mark;
      var lbl = document.createElement('span'); lbl.className = 'tflabel'; lbl.textContent = c.word;
      b.appendChild(tf); b.appendChild(lbl);
    } else {
      var im2 = document.createElement('img'); im2.src = c.src; im2.alt = c.word;
      b.appendChild(im2);
    }
    b.setAttribute('aria-label', c.word);
    b.addEventListener('click', function () { pick(b, c, q); });
    return b;
  }

  function pick(btn, c, q) {
    if (q.answered) return;
    q.answered = true;
    var cards = view.querySelectorAll('.card');
    Array.prototype.forEach.call(cards, function (el) {
      el.classList.add('done');
      if (el !== btn) el.classList.add('miss');
    });
    if (c.ok) btn.classList.add('ok');
    else {
      Array.prototype.forEach.call(cards, function (el, idx) {
        if (q.shuffled[idx].ok) el.classList.add('ok');
      });
    }
    var w = view.querySelector('.word');
    w.textContent = q.answerWord || c.word;
    w.classList.add('show');
    var ask = view.querySelector('.ask');
    if (ask) ask.classList.add('said');
    next.disabled = false;
  }

  function render() {
    if (i >= Q.length) {
      view.innerHTML = '<div class="done-note">خلص المستوى 🎉<br><span style="font-size:15px;color:#6b5f85">٦ أسئلة من ٨ — سؤالا «البالون» مستنيين الصورة</span></div>';
      next.disabled = true;
      drawStars();
      return;
    }
    var q = Q[i];
    q.answered = false;
    q.shuffled = shuffle(q.cards);
    view.innerHTML = '';
    var p = promptEl(q.prompt);
    var ask = document.createElement('div'); ask.className = 'ask'; ask.textContent = q.ask;
    p.appendChild(ask);
    view.appendChild(p);
    var wrap = document.createElement('div'); wrap.className = 'cards' + (q.shuffled.length === 2 ? ' two' : '');
    q.shuffled.forEach(function (c) { wrap.appendChild(cardEl(c, q)); });
    view.appendChild(wrap);
    var w = document.createElement('div'); w.className = 'word'; w.textContent = '';
    view.appendChild(w);
    next.disabled = true;
    drawStars();
  }

  next.addEventListener('click', function () { i++; render(); });
  render();
})();
