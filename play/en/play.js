/* Kanz — English picture-only play mode (play/en/)
 *
 * The same board as the Arabic play mode: one prompt card, three picture
 * tiles, no red X, one big next button, nothing to scroll. This copy is left
 * to right and its words are Latin.
 *
 * Three kinds of round:
 *   word    the prompt is the English word, the three choices are pictures
 *   letter  the prompt is a capital letter, the choices are pictures; the
 *           answer's word starts with that letter and no other choice does
 *   colour  the prompt is the colour itself, the choices are three colours
 *
 * Before a tap the choices are pictures only. On any tap every choice shows
 * its whole word, because the point is that the child sees the word spelled.
 *
 * The order of the three choices is shuffled on every load, and nothing ever
 * decides right or wrong from a position: the choice itself carries `ok`.
 */
(function () {
  'use strict';

  var LESSONS = window.KANZ_PLAY_LESSONS || [];
  var ROUND = 5;
  var STAR_PATH = 'M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9z';

  var params = new URLSearchParams(location.search);
  var lesson = LESSONS.filter(function (l) { return l.id === params.get('lesson'); })[0] || LESSONS[0];

  var view = document.getElementById('view');
  var starsEl = document.getElementById('stars');
  var mascotEl = document.getElementById('mascot');
  var nextBtn = document.getElementById('next');
  var confettiEl = document.getElementById('confetti');
  var exitEl = document.getElementById('exit');
  var bottomEl = document.querySelector('.bottom');
  var stageEl = document.querySelector('.stage');

  if (!lesson) { view.innerHTML = ''; return; }
  exitEl.href = lesson.lesson || '../../';

  /* ---- shuffle, at runtime ----
     A fixed rotation was not enough: the child who plays the same lesson twice
     would learn the slot instead of the word. `?shuffle=off` exists only so a
     screenshot can be reproduced. */
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  var FIXED = params.get('shuffle') === 'off';
  var questions = lesson.questions.slice(0, ROUND).map(function (q) {
    return Object.assign({}, q, { choices: FIXED ? q.choices.slice() : shuffle(q.choices) });
  });

  /* ---- the word is spoken, not read ----
     KG1 English in Egypt is a listening course: the round asks "hear cow, pick
     the cow", and the printed word stays on the card only for the grown-up.
     No audio files: the browser's own speech, English voice only. If the device
     has no English voice the board stays silent, which is not an error and
     never blocks a round. */
  var TTS = (function () {
    var api = window.speechSynthesis;
    var voice = null;
    function pickVoice() {
      if (!api) return;
      var vs = api.getVoices() || [];
      for (var i = 0; i < vs.length; i++) {
        if (/^en([-_]|$)/i.test(vs[i].lang || '')) { voice = vs[i]; return; }
      }
      voice = null;
    }
    if (api) {
      pickVoice();
      if (api.addEventListener) api.addEventListener('voiceschanged', pickVoice);
      else api.onvoiceschanged = pickVoice;
    }
    function say(text) {
      if (!api || !text || !voice) return;
      try {
        api.cancel();
        var u = new SpeechSynthesisUtterance(String(text));
        u.voice = voice;
        u.lang = voice.lang || 'en-US';
        u.rate = 0.82;
        u.pitch = 1;
        api.speak(u);
      } catch (e) {}
    }
    return { say: say, ready: function () { return !!voice; } };
  })();

  function img(word) { return window.KANZ_WORD(word).file; }

  function sayPrompt(q) {
    if (!q) return;
    var text = q.word || q.colour || q.letter || '';
    /* one voice for the whole play mode: the shared module, English voice */
    if (window.KanzSpeech) window.KanzSpeech.speak(text, 'en-US');
    else TTS.say(text);
  }

  var STILL = params.get('anim') === 'off';
  if (STILL) document.documentElement.classList.add('still');
  var state = window.PlayLogic.create(questions, ROUND);
  var locked = false;

  /* ================= art ================= */
  var COLORS = {
    red: '#e5484d', blue: '#3b82f6', yellow: '#ffd93b', green: '#17a673',
    orange: '#f97316', purple: '#8b5cf6', black: '#2b2140', white: '#ffffff',
    brown: '#8b5e34', pink: '#ff7a9c'
  };
  function colourOf(name) { return COLORS[name] || COLORS.red; }

  function mascotSVG(party) {
    return '' +
      '<svg viewBox="0 0 100 100" aria-hidden="true">' +
        '<ellipse cx="50" cy="95" rx="24" ry="4.5" fill="rgba(43,33,64,.10)"/>' +
        (party ? '<path d="M38 24 L50 1 L62 24 Z" fill="#6c3ce9"/><path d="M38 24 L50 1 L50 24 Z" fill="#8b5cf6"/>' +
                 '<circle cx="50" cy="2" r="4.5" fill="#ffc23d"/>' : '') +
        '<circle cx="32" cy="26" r="8.5" fill="#57c2b3"/><circle cx="68" cy="26" r="8.5" fill="#57c2b3"/>' +
        '<circle cx="32" cy="26" r="4" fill="#7ad3c9"/><circle cx="68" cy="26" r="4" fill="#7ad3c9"/>' +
        '<circle cx="50" cy="56" r="31" fill="#7ad3c9"/>' +
        '<circle cx="50" cy="56" r="31" fill="none" stroke="#57c2b3" stroke-width="2"/>' +
        '<circle cx="40" cy="52" r="8.6" fill="#fff"/><circle cx="60" cy="52" r="8.6" fill="#fff"/>' +
        '<circle cx="40.5" cy="53" r="4.2" fill="#2b2140"/><circle cx="59.5" cy="53" r="4.2" fill="#2b2140"/>' +
        '<circle cx="42" cy="51" r="1.5" fill="#fff"/><circle cx="61" cy="51" r="1.5" fill="#fff"/>' +
        '<circle cx="31" cy="63" r="4.6" fill="#ffb3c1" opacity=".85"/><circle cx="69" cy="63" r="4.6" fill="#ffb3c1" opacity=".85"/>' +
        '<path class="mouth-idle" d="M43 66 Q50 72 57 66" fill="none" stroke="#2b2140" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path class="mouth-happy" d="M41 64 Q50 78 59 64 Z" fill="#2b2140"/>' +
        '<ellipse class="mouth-soft" cx="50" cy="69" rx="6.5" ry="7.5" fill="#2b2140"/>' +
        '<rect class="arm-l" x="7" y="61" width="11" height="7" rx="3.5" fill="#57c2b3"/>' +
        '<rect class="arm-r" x="82" y="61" width="11" height="7" rx="3.5" fill="#57c2b3"/>' +
      '</svg>';
  }

  function starSVG(on) {
    return '<svg viewBox="0 0 24 24"><path class="st' + (on ? ' on' : '') + '" d="' + STAR_PATH + '"/></svg>';
  }

  var ICONS = {
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
    again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V10h-5.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7"/></svg>'
  };
  function setIcon(name) { nextBtn.innerHTML = ICONS[name]; }

  function paintStars() {
    var html = '';
    for (var i = 0; i < state.total; i++) html += starSVG(i < state.stars);
    starsEl.innerHTML = html;
  }
  function lightStar(i) {
    var p = starsEl.children[i] && starsEl.children[i].querySelector('.st');
    if (p) p.classList.add('on');
  }

  function heroMode(on) {
    stageEl.classList.toggle('hero-mode', !!on);
    if (on) bottomEl.classList.add('no-mascot');
    else bottomEl.classList.remove('no-mascot');
  }
  function partyBits(n) {
    var out = '';
    var spots = [[8,12],[22,6],[38,18],[54,7],[70,15],[86,9],[13,44],[30,62],[88,40],[78,66],[6,72],[46,84],[64,80],[92,78]];
    var cols = ['#ffc23d','#6c3ce9','#17a673','#ff7a9c','#3b82f6','#f97316'];
    for (var i = 0; i < (n || spots.length); i++) {
      var sp = spots[i % spots.length];
      out += '<i style="left:' + sp[0] + '%;top:' + sp[1] + '%;background:' + cols[i % cols.length] +
        ';transform:rotate(' + (i * 47 % 180) + 'deg)"></i>';
    }
    return out;
  }

  /* ================= screens ================= */
  function renderStart() {
    bottomEl.classList.add('no-mascot');
    starsEl.style.visibility = 'hidden';
    nextBtn.classList.remove('show');
    nextBtn.classList.add('play', 'on');
    nextBtn.setAttribute('aria-label', 'Start');
    setIcon('play');
    heroMode(true);
    view.innerHTML = '<div class="hero"><div class="sunburst"></div><div class="hero-mascot">' + mascotSVG() + '</div></div>';
    view.querySelector('.hero').appendChild(nextBtn);
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();
  }

  function promptHTML(q) {
    if (q.kind === 'colour') {
      return '<div class="prompt"><span class="swatch" style="background:' + colourOf(q.colour) + '"></span></div>';
    }
    if (q.kind === 'letter') {
      return '<div class="prompt"><span class="bigletter">' + (q.letter || '') + '</span></div>';
    }
    if (q.kind === 'initial') {
      return '<div class="prompt"><img src="' + (q.promptImg || img(q.word)) + '" alt=""></div>';
    }
    /* a count round: the same picture repeated as many times as the child has
       to count. The number itself is never written above; it is the answer. */
    if (q.kind === 'count') {
      var n = q.n || 0;
      /* the pictures are laid out to fit the card: two columns while there are
         few, three when the child has to count further, and every cell is sized
         from the number of rows so nothing spills out of the box */
      var cols = n <= 4 ? 2 : (n <= 6 ? 3 : 5);
      var rows = Math.ceil(n / cols) || 1;
      var st = 'width:calc((100% - ' + (cols - 1) * 4 + 'px)/' + cols + ');height:calc((100% - ' + (rows - 1) * 4 + 'px)/' + rows + ')';
      var cells = '';
      for (var k = 0; k < n; k++) cells += '<img style="' + st + '" src="' + img(q.word) + '" alt="">';
      return '<div class="prompt count" data-n="' + n + '">' + cells + '</div>';
    }
    var w = q.word || '';
    /* a long word must not spill out of the card: the size follows the length.
       A days question is a whole sentence, so it shrinks further and still
       stays on one line. */
    var fs = q.kind === 'text'
      ? Math.max(15, Math.min(30, Math.floor(640 / Math.max(1, w.length))))
      : Math.max(30, Math.min(104, Math.floor(700 / Math.max(1, w.length))));
    /* a days question is a sentence: it may take two lines rather than run off
       the card, and the last word is never cut */
    if (q.kind === 'text') {
      return '<div class="prompt"><span class="qtext" style="font-size:' + fs + 'px">' + w + '</span></div>';
    }
    return '<div class="prompt"><span class="bigword" style="font-size:' + fs + 'px">' + w + '</span></div>';
  }

  function wordHTML(c, q) {
    /* a letter round: the word is the answer's own word, and it is written under
       the letter only once the child has found it */
    if (q.kind === 'initial') {
      if (!c.ok) return '';
      return '<span class="word" style="font-size:18px"><span class="w">' + (q.word || '') + '</span></span>';
    }
    var label = c.label || c.word || '';
    if (!label) return '';
    /* the word sits in a tile 130px wide: a long word shrinks, it never spills */
    var fs = Math.max(13, Math.min(25, Math.floor(120 / (label.length * 0.55))));
    if (q.kind === 'letter') {
      return '<span class="word" style="font-size:' + fs + 'px"><span class="w"><b>' +
        label.charAt(0) + '</b>' + label.slice(1) + '</span></span>';
    }
    return '<span class="word" style="font-size:' + fs + 'px"><span class="w">' + label + '</span></span>';
  }

  function choiceHTML(c, i, q) {
    var inner;
    /* a word tile: the choice is a word to read, with no picture of its own.
       Days of the week have nothing to photograph, so the card is the word. */
    if (c.text) {
      return '<button class="tile txt" type="button" data-i="' + i + '" aria-label="' + c.text + '">' +
        '<span class="art"><span class="textword">' + c.text + '</span></span></button>';
    }
    /* a number tile: the numeral is the whole card, nothing is written under it */
    if (c.n != null) {
      return '<button class="tile num" type="button" data-i="' + i + '" aria-label="' + c.n + '">' +
        '<span class="art"><span class="bignum">' + c.n + '</span></span></button>';
    }
    if (c.img) inner = '<img src="' + c.img + '" alt="">';
    else if (c.colour) inner = '<span class="swatch" style="background:' + colourOf(c.colour) + '"></span>';
    else if (c.letter) inner = '<span class="big-letter">' + c.letter + '</span>';
    else inner = '';
    var label = c.label || c.word || '';
    return '<button class="tile" type="button" data-i="' + i + '" aria-label="' + label + '">' +
      '<span class="art">' + inner + '</span>' + wordHTML(c, q) + '</button>';
  }

  /* A word that does not fit its card is a clipped word, and a clipped word is
     a wrong word ("chicker"). The size is chosen by length first, then measured
     once the node is in the page and shrunk until it really fits. */
  /* the painted width of the text, not the box it was given: a box clamped by
     its parent reports the parent's width and would hide the overflow */
  function textWidth(el) {
    try {
      var r = document.createRange();
      r.selectNodeContents(el);
      var b = r.getBoundingClientRect();
      if (b && b.width > 0) return b.width;
    } catch (e) {}
    return el.scrollWidth || 0;
  }

  function fitTexts() {
    var card = view.querySelector('.prompt');
    var big = view.querySelector('.bigword');
    if (card && big) {
      var avail = card.clientWidth - 30;
      var w = textWidth(big);
      if (w > avail && avail > 0) {
        var fs = parseFloat(window.getComputedStyle(big).fontSize);
        big.style.fontSize = Math.max(22, Math.floor(fs * avail / w)) + 'px';
      }
    }
    Array.prototype.forEach.call(view.querySelectorAll('.tile'), function (t) {
      var wEl = t.querySelector('.word .w');
      if (!wEl) return;
      var room = t.clientWidth - 12;
      var ww = textWidth(wEl);
      if (ww > room && room > 0) {
        var f2 = parseFloat(window.getComputedStyle(wEl.parentNode).fontSize);
        wEl.parentNode.style.fontSize = Math.max(11, Math.floor(f2 * room / ww)) + 'px';
      }
    });
  }

  function renderQuestion(opts) {
    opts = opts || {};
    starsEl.style.visibility = '';
    heroMode(false);
    if (nextBtn.parentNode !== bottomEl) bottomEl.appendChild(nextBtn);
    var q = questions[state.i];
    nextBtn.classList.remove('play', 'on');
    nextBtn.classList.toggle('show', !!opts.solved);
    nextBtn.setAttribute('aria-label', 'Next');
    setIcon('next');
    view.innerHTML = promptHTML(q) +
      '<div class="choices">' + q.choices.map(function (c, i) { return choiceHTML(c, i, q); }).join('') + '</div>';
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();
    fitTexts();
    sayPrompt(q);

    if (opts.solved) {
      var okIdx = q.choices.findIndex(function (c) { return c.ok; });
      var tile = view.querySelector('.tile[data-i="' + okIdx + '"]');
      if (tile) markCorrect(tile, false);
      mascotEl.className = 'mascot happy';
    }
    if (opts.wrongIndex !== undefined && opts.wrongIndex >= 0) {
      var wt = view.querySelector('.tile[data-i="' + opts.wrongIndex + '"]');
      if (wt) wt.classList.add('wrong');
      mascotEl.className = 'mascot encourage';
    }
    locked = !!opts.solved;
  }

  function renderFinish() {
    bottomEl.classList.add('no-mascot');
    starsEl.style.visibility = 'hidden';
    nextBtn.classList.remove('play', 'show');
    nextBtn.classList.add('on');
    nextBtn.setAttribute('aria-label', 'Play again');
    setIcon('again');
    heroMode(true);
    var html = '<div class="hero"><div class="sunburst"></div><div class="party">' + partyBits(14) + '</div>' +
      '<div class="hero-mascot cheer">' + mascotSVG(true) + '</div><div class="finish-stars">';
    for (var i = 0; i < state.total; i++) html += starSVG(true);
    html += '</div></div>';
    view.innerHTML = html;
    view.querySelector('.hero').appendChild(nextBtn);
    mascotEl.className = 'mascot happy';
    mascotEl.innerHTML = mascotSVG(true);
    paintStars();
  }

  /* ================= feedback ================= */
  function burst(x, y, n) {
    var colors = ['#ffc23d', '#6c3ce9', '#17a673', '#ff7a9c', '#3b82f6', '#f97316'];
    for (var i = 0; i < (n || 22); i++) {
      var el = document.createElement('i');
      var ang = Math.random() * Math.PI * 2;
      var dist = 70 + Math.random() * 150;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.background = colors[i % colors.length];
      el.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      el.style.setProperty('--dy', (Math.sin(ang) * dist + 90) + 'px');
      el.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      el.style.animationDelay = (Math.random() * 90) + 'ms';
      confettiEl.appendChild(el);
      (function (node) { setTimeout(function () { node.remove(); }, 1300); })(el);
    }
  }

  function markCorrect(tile, animate) {
    tile.classList.remove('wrong');
    tile.classList.add('correct', 'revealed');
    tile.disabled = true;
    if (tile.querySelector('.badge')) return;
    var b = document.createElement('span');
    b.className = 'badge';
    b.innerHTML = ICONS.check;
    if (!animate) b.style.animation = 'none';
    tile.appendChild(b);
  }

  function flyStar(fromEl, idx, done) {
    var target = starsEl.children[idx];
    if (!target || !fromEl.animate || STILL) { done(); return; }
    var a = fromEl.getBoundingClientRect();
    var b = target.getBoundingClientRect();
    var x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
    var dx = (b.left + b.width / 2) - x0, dy = (b.top + b.height / 2) - y0;
    var el = document.createElement('div');
    el.className = 'fly-star';
    el.innerHTML = '<svg viewBox="0 0 24 24"><path class="st" d="' + STAR_PATH + '"/></svg>';
    el.style.left = x0 + 'px';
    el.style.top = y0 + 'px';
    document.body.appendChild(el);
    var anim = el.animate([
      { transform: 'translate(0,0) scale(.6) rotate(-30deg)', opacity: .9 },
      { transform: 'translate(' + dx * 0.55 + 'px,' + (dy * 0.55 - 70) + 'px) scale(1.45) rotate(160deg)', opacity: 1, offset: .55 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.7) rotate(330deg)', opacity: 1 }
    ], { duration: 520, easing: 'cubic-bezier(.35,.7,.3,1)' });
    anim.onfinish = function () { el.remove(); done(); };
  }

  function pick(e) {
    var btn = e.target.closest('.tile');
    if (!btn || locked) return;
    var i = Number(btn.dataset.i);
    var q = questions[state.i];
    var correct = !!q.choices[i].ok;
    /* every word completes the moment the child answers, right or wrong */
    Array.prototype.forEach.call(view.querySelectorAll('.tile'), function (t) {
      t.classList.add('revealed');
    });
    if (correct) {
      locked = true;
      var idx = state.stars;
      state = window.PlayLogic.answer(state, true);
      markCorrect(btn, true);
      var r = btn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      mascotEl.className = 'mascot happy';
      flyStar(btn, idx, function () { lightStar(idx); });
      setTimeout(function () { nextBtn.classList.add('show'); }, 340);
    } else {
      state = window.PlayLogic.answer(state, false);
      Array.prototype.forEach.call(view.querySelectorAll('.tile.wrong'), function (t) { t.classList.remove('wrong'); });
      void btn.offsetWidth;
      btn.classList.add('wrong');
      mascotEl.classList.remove('encourage');
      mascotEl.innerHTML = mascotSVG();
      void mascotEl.offsetWidth;
      mascotEl.className = 'mascot encourage';
    }
  }

  function advance() {
    if (state.done) {
      state = window.PlayLogic.create(questions, ROUND);
      renderStart();
      return;
    }
    state = window.PlayLogic.next(state);
    if (state.done) {
      renderFinish();
      var r = view.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * 0.42, 26);
      setTimeout(function () { burst(r.left + r.width * 0.2, r.top + r.height * 0.3, 18); }, 420);
      setTimeout(function () { burst(r.left + r.width * 0.8, r.top + r.height * 0.34, 18); }, 780);
    } else {
      renderQuestion();
    }
  }

  /* ================= boot ================= */
  function preload() {
    questions.forEach(function (q) {
      if (q.kind === 'initial') { var p = new Image(); p.src = q.promptImg || img(q.word); }
      q.choices.forEach(function (c) { if (c.img) { var im = new Image(); im.src = c.img; } });
    });
  }

  view.addEventListener('click', pick);
  /* a tap on the word card says it again, for the child who wants it twice */
  view.addEventListener('click', function (e) {
    if (e.target.closest('.prompt')) sayPrompt(questions[state.i]);
  });
  nextBtn.addEventListener('click', function () {
    if (nextBtn.classList.contains('play')) {
      nextBtn.classList.remove('play', 'on', 'show');
      renderQuestion();
      return;
    }
    advance();
  });

  preload();

  /* screenshot / QA hooks: ?screen=start|q|done&q=N&fb=ok|bad&shuffle=off */
  var screen = params.get('screen') || 'start';
  if (screen === 'q') {
    state = window.PlayLogic.create(questions, ROUND);
    state.i = Math.min(Number(params.get('q') || 0), questions.length - 1);
    var fb = params.get('fb');
    state.stars = state.i;
    renderQuestion();
    if (fb === 'ok' || fb === 'bad') {
      var want = fb === 'ok';
      var idx2 = questions[state.i].choices.findIndex(function (c) { return !!c.ok === want; });
      setTimeout(function () {
        var t = view.querySelector('.tile[data-i="' + idx2 + '"]');
        if (t) t.click();
      }, 30);
    }
  } else if (screen === 'done') {
    state = window.PlayLogic.create(questions, ROUND);
    state.stars = state.total; state.done = true;
    renderFinish();
  } else {
    renderStart();
  }

  if (params.get('dbg')) {
    setTimeout(function () {
      var big = view.querySelector('.bigword');
      var card = view.querySelector('.prompt');
      var o = { screen: screen, iw: window.innerWidth, dw: document.documentElement.clientWidth, stage: stageEl.clientWidth };
      if (big) {
        o.fs = window.getComputedStyle(big).fontSize;
        o.range = Math.round(textWidth(big));
        o.rect = Math.round(big.getBoundingClientRect().width);
        o.scroll = big.scrollWidth;
        o.inline = big.getAttribute('style');
        o.card = card.clientWidth;
      }
      document.title = JSON.stringify(o);
    }, 250);
  }
})();
