/* Kanz — وضع اللعب المصور لمادة اكتشف (play/dis)
 *
 * نفس اللوحة العربية بالحرف: بطاقة سؤال، ثلاث صور، من غير X أحمر، وزرار واحد
 * كبير. الفرق الوحيد إن السؤال هنا **صورة**، وتحتها سطر صغير بالعربي بيقراه
 * الأب أو الأم، لأن طفل كي جي ١ مش بيقرا والصوت مش مضمون على كل موبايل.
 *
 * قبل الإجابة الاختيارات صور من غير كلام. بعد أي إجابة الكلمة بتظهر كاملة تحت
 * كل صورة، والصح بياخد الإطار الأخضر.
 *
 * ترتيب الاختيارات بيتخلط على كل تحميل، ومفيش حاجة بتقرر صح ولا غلط من المكان:
 * الاختيار نفسه شايل `ok`.
 *
 * الصور من مكتبة العربي (play/img/lib) قراءة بس، والكلمات من play/wordlib.js
 * اللي بيتحمّل زي ما هو — مفيش نسخة تانية تتفرّع وتختلف.
 */
(function () {
  'use strict';

  var LESSONS = window.KANZ_PLAY_LESSONS || [];
  var ROUND = 5;
  var LIBBASE = '../';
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

  var STILL = params.get('anim') === 'off';
  if (STILL) document.documentElement.classList.add('still');
  var state = window.PlayLogic.create(questions, ROUND);
  var locked = false;

  function img(word) { return LIBBASE + window.KANZ_WORD(word).file; }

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
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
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

  function renderStart() {
    bottomEl.classList.add('no-mascot');
    starsEl.style.visibility = 'hidden';
    nextBtn.classList.remove('show');
    nextBtn.classList.add('play', 'on');
    nextBtn.setAttribute('aria-label', 'ابدأ اللعب');
    setIcon('play');
    heroMode(true);
    view.innerHTML = '<div class="hero"><div class="sunburst"></div><div class="hero-mascot">' + mascotSVG() + '</div></div>';
    view.querySelector('.hero').appendChild(nextBtn);
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();
  }

  /* the question is a picture; the caption under it is for the grown-up to read */
  function promptHTML(q) {
    var p = q.promptImg ? (LIBBASE + q.promptImg) : (q.promptWord ? img(q.promptWord) : '');
    return '<div class="prompt">' + (p ? '<img src="' + p + '" alt="">' : '') + '</div>' +
      (q.caption ? '<p class="caption">' + q.caption + '</p>' : '');
  }

  function wordHTML(c) {
    var label = c.label || c.word || '';
    if (!label) return '';
    var fs = Math.max(13, Math.min(23, Math.floor(120 / (label.length * 0.62))));
    return '<span class="word" style="font-size:' + fs + 'px"><span class="w">' + label + '</span></span>';
  }

  function choiceHTML(c, i) {
    var inner = c.img ? '<img src="' + c.img + '" alt="">' : '';
    var label = c.label || c.word || '';
    return '<button class="tile" type="button" data-i="' + i + '" aria-label="' + label + '">' +
      '<span class="art">' + inner + '</span>' + wordHTML(c) + '</button>';
  }

  function renderQuestion(opts) {
    opts = opts || {};
    starsEl.style.visibility = '';
    heroMode(false);
    if (nextBtn.parentNode !== bottomEl) bottomEl.appendChild(nextBtn);
    var q = questions[state.i];
    nextBtn.classList.remove('play', 'on');
    nextBtn.classList.toggle('show', !!opts.solved);
    nextBtn.setAttribute('aria-label', 'السؤال التالي');
    setIcon('next');
    view.innerHTML = promptHTML(q) +
      '<div class="choices">' + q.choices.map(function (c, i) { return choiceHTML(c, i); }).join('') + '</div>';
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();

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
    nextBtn.setAttribute('aria-label', 'العب من جديد');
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

  function preload() {
    questions.forEach(function (q) {
      if (q.promptImg) { var p = new Image(); p.src = LIBBASE + q.promptImg; }
      if (q.promptWord) { var p2 = new Image(); p2.src = img(q.promptWord); }
      q.choices.forEach(function (c) { if (c.img) { var im = new Image(); im.src = c.img; } });
    });
  }

  view.addEventListener('click', pick);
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
})();
