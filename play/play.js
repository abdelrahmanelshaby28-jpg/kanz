/* Kanz — وضع اللعب (picture-only play mode) pilot
   No text on screen, no audio, no scrolling. Five questions per round. */
(function () {
  'use strict';

  var LESSONS = window.KANZ_PLAY_LESSONS || [];
  var maskSeq = 0;   /* unique id per letter gap mask */
  var ROUND = 5;
  var STAR_PATH = 'M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9z';

  /* ---- which lesson: ?lesson=kg1-ar-17 (defaults to the first) ---- */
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

  /* hero screens (start, finish) put the one button right under the character */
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

  if (!lesson) { view.innerHTML = ''; return; }
  exitEl.href = lesson.lesson || '../';

  var STILL = params.get('anim') === 'off';
  if (STILL) document.documentElement.classList.add('still');

  /* The right picture must not sit in the same slot every time, or a child learns
     the position instead of the letter. So the answer slot walks a shuffled cycle
     of the slots: within any three questions it lands on each slot exactly once,
     and the cycle starts somewhere new on every play. The choice objects carry
     their own ok flag, so the picture that is right before the shuffle is the one
     that is right after it - the slot moves, the answer never does. */
  var seed = STILL ? 20261225 : (Date.now() % 2147483647);
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  function shuffledCycle(n) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }
  function place(choices, slot) {
    var ok = null, rest = [];
    choices.forEach(function (c) { if (c.ok && !ok) { ok = c; } else { rest.push(c); } });
    for (var j = rest.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)); var t = rest[j]; rest[j] = rest[k]; rest[k] = t; }
    var out = [];
    for (var i = 0; i < choices.length; i++) out.push(i === slot ? ok : rest.shift());
    return out;
  }
  var cycle = shuffledCycle(3);
  var questions = lesson.questions.slice(0, ROUND).map(function (q, i) {
    var slot = cycle[i % cycle.length] % q.choices.length;
    return Object.assign({}, q, { choices: place(q.choices, slot) });
  });
  var state = window.PlayLogic.create(questions, ROUND);
  var locked = false;

  /* ================= art ================= */
  var COLORS = {
    red: '#e5484d', blue: '#3b82f6', yellow: '#ffc23d',
    green: '#17a673', orange: '#f97316', purple: '#8b5cf6'
  };

  function shapeBody(shape, color) {
    var c = COLORS[color] || COLORS.red;
    switch (shape) {
      case 'circle': return '<circle cx="50" cy="50" r="40" fill="' + c + '"/>';
      case 'square': return '<rect x="12" y="12" width="76" height="76" rx="8" fill="' + c + '"/>';
      case 'triangle': return '<path d="M50 10 L93 88 L7 88 Z" fill="' + c + '"/>';
      case 'rectangle': return '<rect x="5" y="26" width="90" height="48" rx="8" fill="' + c + '"/>';
      case 'star': return '<path d="M50 8 L61 38 L93 38 L67 57 L77 88 L50 69 L23 88 L33 57 L7 38 L39 38 Z" fill="' + c + '"/>';
      default: return '<circle cx="50" cy="50" r="40" fill="' + c + '"/>';
    }
  }
  function shapeSVG(shape, color) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + shapeBody(shape, color) + '</svg>';
  }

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
    next: '<span class="lbl">التالي</span>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
    again: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V10h-5.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7"/></svg>'
  };

  function setIcon(name) {
    nextBtn.innerHTML = ICONS[name];
    /* only the "next question" button is a word; start and again stay round icons,
       and the back arrow above stays the one and only arrow on the screen */
    nextBtn.classList.toggle('wide', name === 'next');
  }

  function paintStars() {
    var html = '';
    for (var i = 0; i < state.total; i++) html += starSVG(i < state.stars);
    starsEl.innerHTML = html;
  }
  function lightStar(i) {
    var p = starsEl.children[i] && starsEl.children[i].querySelector('.st');
    if (p) { p.classList.add('on'); }
  }

  /* ================= screens ================= */
  function renderStart() {
    bottomEl.classList.add('no-mascot');
    starsEl.style.visibility = 'hidden';
    nextBtn.classList.remove('show');
    nextBtn.classList.add('play', 'on');
    nextBtn.setAttribute('aria-label', 'ابدأ اللعب');
    setIcon('play');
    heroMode(true);
    view.innerHTML =
      '<div class="hero">' +
        '<div class="sunburst"></div>' +
        '<div class="hero-mascot">' + mascotSVG() + '</div>' +
      '</div>';
    view.querySelector('.hero').appendChild(nextBtn);
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();
  }

  function sayLetter(q) {
    if (!window.KanzSpeech || !q) return;
    var ch = q.letter || lesson.letter || '';
    if (ch) window.KanzSpeech.speak(ch, 'ar-EG');
  }

  function promptHTML(q) {
    if (q.kind === 'pickword') {
      return '<div class="prompt initial"><img src="' + window.KANZ_WORD(q.word).file + '" alt=""></div>';
    }
    /* an initial round: the picture is the question - which letter does its
       word start with? Nothing is written and nothing is read. */
    if (q.kind === 'initial') {
      return '<div class="prompt initial"><img src="' + window.KANZ_WORD(q.word).file + '" alt=""></div>';
    }
    /* a haraka round: the mark itself, drawn on a bare stroke, is the question.
       The child looks for the letter that carries the same mark. No words. */
    if (q.kind === 'haraka') {
      return '<div class="prompt haraka"><span class="mark-big"><i class="mark-base">' + String.fromCharCode(0x640) + '</i><b class="mark-glyph">' + q.mark + '</b></span></div>';
    }
    if (q.kind === 'shape') {
      return '<div class="prompt shape">' + shapeSVG(q.promptShape.shape, q.promptShape.color) + '</div>';
    }
    if (q.kind === 'letter') {
      var ok = q.choices.filter(function (c) { return c.ok; })[0];
      var tw = ok ? (ok.word || ok.label || '') : '';
      var target = tw
        ? '<div class="target" data-letter="' + (q.letter || lesson.letter || '') + '">' +
            '<span class="word" data-letter="' + (q.letter || lesson.letter || '') + '">' +
              '<svg class="word-svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
                '<g class="glow"><rect class="glow-ring" rx="7" y="1" height="28"/>' +
                '<rect class="glow-fill" rx="6" y="2" height="26"/></g>' +
                '<rect class="slot" rx="12"/>' +
                '<text class="word-t full" direction="rtl" text-anchor="start" dominant-baseline="central" x="50%" y="50%">' + tw + '</text>' +
                '<text class="word-t cut" direction="rtl" text-anchor="start" dominant-baseline="central" x="50%" y="50%">' + tw.slice(1) + '</text>' +
              '</svg></span></div>'
        : '';
      return '<div class="prompt"><img class="letter" src="' + q.glyphImg + '" alt=""></div>' + target;
    }
    /* a match question names a word, not a file: the library owns the picture */
    var pImg = q.promptImg || (q.promptWord ? window.KANZ_WORD(q.promptWord).file : '');
    return '<div class="prompt"><img src="' + pImg + '" alt=""></div>';
  }

  function choiceHTML(c, i, qLetter) {
    if (c.text) {
      return '<button class="tile word-tile" type="button" data-i="' + i + '" aria-label="' + c.text + '">' +
        '<span class="word-label">' + c.text + '</span></button>';
    }
    /* an initial tile: one letter glyph */
    if (c.glyph) {
      return '<button class="tile glyph-tile" type="button" data-i="' + i + '" aria-label="">' +
        '<img src="' + c.glyph + '" alt=""></button>';
    }
    /* a haraka tile: the letter with its mark, nothing else */
    if (c.mark) {
      return '<button class="tile mark-tile" type="button" data-i="' + i + '" aria-label="">' +
        '<span class="letter-mark">' + c.label + '</span></button>';
    }
    var inner = c.img
      ? '<img src="' + c.img + '" alt="">'
      : shapeSVG(c.shape, c.color);
    var label = c.label || '';
    /* the book's word, whole, with the lesson's letter covered until the child
       gets it. Never cut the letter out of the string: Arabic joins, and a
       cut string stops being the word. */
    var word = label ? '<span class="word" data-letter="' + (qLetter || lesson.letter || '') + '">' +
      '<svg class="word-svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<g class="glow"><rect class="glow-ring" rx="7" y="1" height="28"/>' +
        '<rect class="glow-fill" rx="6" y="2" height="26"/></g>' +
        '<text class="word-t full" direction="rtl" text-anchor="start" dominant-baseline="central" x="50%" y="50%">' + label + '</text>' +
        '<text class="word-t cut" direction="rtl" text-anchor="start" dominant-baseline="central" x="50%" y="50%">' + label.slice(1) + '</text>' +
      '</svg></span>' : '';
    var snd = (c.sound || (c.word ? (window.KANZ_WORDLIB[c.word] || {}).sound : '') || '');
    return '<button class="tile" type="button" data-i="' + i + '"' +
      (snd ? ' data-sound="' + snd + '"' : '') + ' aria-label="' + label + '">' +
      '<span class="art">' + inner + '</span>' + word + '</button>';
  }

  /* cover exactly the target letter's box. Measured from the rendered word by
     width difference, not by cutting the string: the word keeps its joined
     shape and only a blank is laid over the letter. In RTL the first letter is
     the rightmost glyph, so the blank sits at the right edge. */
  /* Draw the word into a canvas and keep the canvas as what you see, so the
     glow and the letters share one coordinate space. The letter's box comes
     from the drawn pixels: the word is drawn whole and again without the
     letter, both right-anchored, and the difference in the ink's left edge is
     the letter's advance. In a right-anchored Arabic run the target letter then
     occupies the rightmost advance of the ink. */
  /* Letter highlight, SVG route: the word is SVG <text>, so the renderer owns
     the shaping and the bidi, and getExtentOfChar(i) hands back the exact box of
     character i. The glow rects sit in the same SVG, under the text, placed on
     that box. Nothing is measured by arithmetic and nothing can drift. */
  var HELD_WORDS = [];   /* words whose letter box the renderer would not give */
  function placeGlow(tile) {
    var w = tile.querySelector('.word');
    if (!w) return;
    var svg = w.querySelector('.word-svg');
    var t = w.querySelector('.word-t');
    var g = w.querySelector('.glow');
    if (!svg || !t || !g) return;
    var letter = w.getAttribute('data-letter') || '';
    var full = w.querySelector('.word-t.full');
    var text = (full || t).textContent;
    var idx = letter ? text.indexOf(letter) : -1;
    /* Anchor the run by hand, in px: percentages and text-anchor were letting
       the painted run and the reported boxes disagree. With direction rtl the
       "start" anchor is the right edge, so x = centre + half the advance. */
    var r0 = svg.getBoundingClientRect();
    var W = r0.width, H = r0.height;
    var L = 0;
    try { L = (full || t).getComputedTextLength(); } catch (e) { L = 0; }
    if (!(W > 0) || !(L > 0)) { tile.setAttribute('data-glow', 'held'); return; }
    /* pin the user space to the element's own px box, so what is measured and
       what is painted cannot use two different coordinate systems */
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    var anchor = (W + L) / 2;
    (full || t).setAttribute('x', anchor);
    var pad = 3;
    /* the painted box of character i, in the svg's own px space */
    function extent(i) {
      var b, right = anchor;
      try { b = t.getExtentOfChar(i); } catch (e) { return null; }
      if (!b || !(b.width > 1)) return null;
      try { for (var j = 0; j < i; j++) right -= t.getExtentOfChar(j).width; } catch (e) { return null; }
      return { x: right - b.width, w: b.width, y: b.y, h: b.height };
    }
    /* 1. Before the answer the word is drawn WITHOUT its first letter as its own
       run, so what the child reads is exactly the word minus its first letter -
       not the full word with a shape laid over it. The two runs swap on reveal. */
    /* 2. The glow marks the lesson's own letter, only where the word carries it. */
    if (idx < 0) { tile.setAttribute('data-letterbox', 'none'); return; }
    /* The empty slot: the child must see WHERE the letter will land. The cut run
       is pushed left by exactly the slot's width and the slot is drawn in the gap,
       so the group is centred as a whole and, on reveal, the full word's first
       letter lands on the slot's own box. */
    var slot = svg.querySelector('.slot');
    if (slot) {
      var cut = w.querySelector('.word-t.cut');
      var Lcut = 0;
      try { Lcut = cut.getComputedTextLength(); } catch (e) { Lcut = 0; }
      /* the box is the size of a letter, not of the whole word's ink box: it sits
         inside the word card and never spills below it */
      var slotH = Math.round(H * 0.68);
      var slotY = Math.round((H - slotH) / 2);
      var slotW = Math.max(34, Math.min(Math.round(L - Lcut + 10), Math.round(slotH * 1.15)));
      var total = Lcut + slotW;
      var rightEdge = (W + total) / 2;
      if (Lcut > 0) cut.setAttribute('x', rightEdge - slotW);
      slot.setAttribute('x', rightEdge - slotW);
      slot.setAttribute('width', slotW);
      slot.setAttribute('y', slotY);
      slot.setAttribute('height', slotH);
      tile.setAttribute('data-slot', slotW);
    }
    var box = extent(idx);
    if (!box) {
      tile.setAttribute('data-letterbox', 'empty');
      tile.setAttribute('data-glow', 'held');
      if (letter && HELD_WORDS.indexOf(text + ':' + letter) < 0) HELD_WORDS.push(text + ':' + letter);
      return;
    }
    Array.prototype.forEach.call(g.children, function (r) {
      r.setAttribute('x', box.x - pad);
      r.setAttribute('width', box.w + pad * 2);
      r.setAttribute('y', box.y - pad);
      r.setAttribute('height', box.h + pad * 2);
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
    nextBtn.setAttribute('aria-label', 'السؤال التالي');
    setIcon('next');
    view.innerHTML = promptHTML(q) +
      '<div class="choices">' + q.choices.map(function (c, i) {
        return choiceHTML(c, i, q.letter || lesson.letter || '');
      }).join('') + '</div>';
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();
    sayLetter(q);
    Array.prototype.forEach.call(view.querySelectorAll('.tile, .target'), function (t) { placeGlow(t); });

    if (opts.solved) {
      var okIdx = q.choices.findIndex(function (c) { return c.ok; });
      var tile = view.querySelector('.tile[data-i="' + okIdx + '"]');
      if (tile) markCorrect(tile, false);
      var tg2 = view.querySelector('.target');
      if (tg2) tg2.classList.add('done');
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
    var html = '<div class="hero">' +
      '<div class="sunburst"></div>' +
      '<div class="party">' + partyBits(14) + '</div>' +
      '<div class="hero-mascot cheer">' + mascotSVG(true) + '</div>' +
      '<div class="finish-stars">';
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
    placeGlow(tile);
    if (tile.querySelector('.badge')) return;
    var b = document.createElement('span');
    b.className = 'badge';
    b.innerHTML = ICONS.check;
    if (!animate) b.style.animation = 'none';
    tile.appendChild(b);
  }

  /* the star flies out of the tapped tile and lands in the bar */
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

  /* ---- animal sounds ----
     Tapping a picture plays its animal's sound, right answer or wrong: the sound
     belongs to the animal, not to the answer. Nothing is fetched until a tap, so
     a slow connection downloads only the sounds the child actually touches, and
     the sound never starts before the picture is on screen: if the image is not
     decoded yet the play waits for its load event. A word with no recording is
     silent, never a wrong sound. */
  var SND = {};
  function playSound(tile) {
    var src = tile.getAttribute('data-sound');
    if (!src) return;
    var go = function () {
      var a = SND[src];
      if (!a) {
        a = SND[src] = new Audio();
        a.preload = 'auto';
        a.src = src;
      }
      try { a.currentTime = 0; } catch (err) {}
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});
    };
    var img = tile.querySelector('.art img');
    if (img && !(img.complete && img.naturalWidth > 0)) {
      img.addEventListener('load', go, { once: true });
    } else {
      go();
    }
  }

  function pick(e) {
    var btn = e.target.closest('.tile');
    if (!btn || locked) return;
    var i = Number(btn.dataset.i);
    var q = questions[state.i];
    var correct = !!q.choices[i].ok;
    playSound(btn);
    /* Every word completes the moment the child answers, right or wrong: the point
       is that the child sees the whole word spelled, not that it learns it was wrong.
       The right tile also gets its glow; the wrong ones have no glow to show. */
    Array.prototype.forEach.call(view.querySelectorAll('.tile'), function (t) {
      t.classList.add('revealed');
    });
    var tg0 = view.querySelector('.target');
    if (tg0) tg0.classList.add('done');

    if (correct) {
      locked = true;
      var idx = state.stars;
      state = window.PlayLogic.answer(state, true);
      markCorrect(btn, true);
      var tg = view.querySelector('.target');
      if (tg) tg.classList.add('done');
      var r = btn.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      mascotEl.className = 'mascot happy';
      flyStar(btn, idx, function () { lightStar(idx); });
      setTimeout(function () { nextBtn.classList.add('show'); }, 340);
    } else {
      state = window.PlayLogic.answer(state, false);
      Array.prototype.forEach.call(view.querySelectorAll('.tile.wrong'), function (t) {
        t.classList.remove('wrong');
      });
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
    lesson.questions.forEach(function (q) {
      var pImg = q.promptImg || (q.promptWord ? window.KANZ_WORD(q.promptWord).file : '');
      [pImg, q.glyphImg, q.cover].forEach(function (src) { if (src) { var im = new Image(); im.src = src; } });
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

  /* screenshot / QA hooks: ?screen=start|q|done&q=N&fb=ok|bad */
  var screen = params.get('screen') || 'start';
  if (screen === 'q') {
    state = window.PlayLogic.create(questions, ROUND);
    state.i = Math.min(Number(params.get('q') || 0), questions.length - 1);
    var fb = params.get('fb');
    state.stars = state.i;               /* the stars already earned before this one */
    renderQuestion();
    if (fb === 'ok' || fb === 'bad') {   /* drive the real tap path, not a painted state */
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
      var ch = view.querySelector('.choices');
      var o = { vw: innerWidth, vh: innerHeight, stage: stageEl.getBoundingClientRect().width };
      if (ch) { var c = ch.getBoundingClientRect(); o.ch = [Math.round(c.left), Math.round(c.right), Math.round(c.width)]; }
      o.tiles = Array.prototype.map.call(view.querySelectorAll('.tile'), function (t) {
        var r = t.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), Math.round(r.width)];
      });
      var pr = view.querySelector('.prompt');
      if (pr) { var q = pr.getBoundingClientRect(); o.prompt = [Math.round(q.top), Math.round(q.height)];
        var im = pr.querySelector('img,svg'); if (im) { var r2 = im.getBoundingClientRect(); o.art = [Math.round(r2.width), Math.round(r2.height)]; } }
      var b = document.querySelector('.bottom').getBoundingClientRect();
      o.bottom = [Math.round(b.top), Math.round(b.height)];
      document.title = JSON.stringify(o);
    }, 120);
  }
})();
