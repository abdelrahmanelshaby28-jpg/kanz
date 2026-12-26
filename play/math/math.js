/* Kanz — وضع اللعب للرياضيات: العدّ بالصور.
 *
 * One big numeral in the card on top. Under it three cards, each holding that
 * many copies of the same picture. The child taps the card whose count is the
 * numeral. Before the answer the cards are pictures only; on ANY tap all three
 * counts appear complete, right or wrong. No red X, one big next button.
 *
 * The three choices are shuffled at run time on every round (data.js stores the
 * answer first), so the child cannot learn the position instead of the count.
 */
(function () {
  'use strict';

  var D = window.KANZ_MATH || { lessons: [] };
  var ROUND = 5;
  var STAR_PATH = 'M12 2.6l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9z';
  var DIG = '٠١٢٣٤٥٦٧٨٩';
  /* the number's name up to twenty: the counting lessons stop at ten, but the
     addition, subtraction and whole-and-part lessons go to twenty, and a card
     that says "undefined" under ٢٠ is a bug a child would see */
  var WORD = {
    ar: ['صفر', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة',
         'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر',
         'ثمانية عشر', 'تسعة عشر', 'عشرون'],
    en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
         'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen',
         'eighteen', 'nineteen', 'twenty']
  };

  var params = new URLSearchParams(location.search);
  var lesson = D.lessons.filter(function (l) { return l.id === params.get('lesson'); })[0] || D.lessons[0];
  if (!lesson) return;
  var LANG = lesson.lang === 'en' ? 'en' : 'ar';
  var WORDS = WORD[LANG];
  function digit(n) { return LANG === 'ar' ? String(n).replace(/\d/g, function (d) { return DIG[+d]; }) : String(n); }

  var view = document.getElementById('view');
  var starsEl = document.getElementById('stars');
  var mascotEl = document.getElementById('mascot');
  var nextBtn = document.getElementById('next');
  var confettiEl = document.getElementById('confetti');
  var exitEl = document.getElementById('exit');
  var bottomEl = document.querySelector('.bottom');
  var stageEl = document.querySelector('.stage');
  var STILL = params.get('anim') === 'off';
  if (STILL) document.documentElement.classList.add('still');

  exitEl.href = '../../l/' + lesson.id + '/';
  document.title = 'كنز — ' + lesson.title;

  var rounds = lesson.rounds.slice(0, ROUND);
  var order = [];          /* the shuffled three counts, one array per round */
  var state = { i: 0, total: rounds.length, stars: 0, solved: false, done: false };
  var locked = false;

  /* ---- shuffle: the three choices, every round, at run time ---- */
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function orderFor(i) {
    if (!order[i]) order[i] = shuffle(rounds[i].opts);
    return order[i];
  }

  /* ================= art ================= */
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

  /* ================= the counting card ================= */
  /* N copies of one picture, laid out in rows of five (the ten-frame the KG
     book uses), filled from the top row. The count is literally the number of
     <img> in the card, so it cannot drift from what the child sees. */
  function gridHTML(objKey, count, cut) {
    var o = D.objects[objKey];
    if (!o) throw new Error('math play: unknown picture ' + objKey);
    /* zero is an empty card on purpose: a dotted frame says "nothing here", so
       the child never reads it as a picture that failed to load */
    if (count === 0) return '<span class="cnt-grid empty" aria-hidden="true"></span>';
    /* rows of at most five, and every row full: 6 is 3+3, 7 is 4+3, 10 is 5+5.
       A half-empty row (5+1) leaves one picture stranded at the edge of the
       card and makes the child recount the row to see whether it counts. */
    var rows = Math.max(1, Math.ceil(count / 5));
    var cols = Math.max(1, Math.ceil(count / rows));
    var cells = '';
    for (var i = 0; i < count; i++) {
      var img = '<img src="' + o.file + '" alt="" draggable="false">';
      /* a subtraction draws the ones taken away struck through, so the child
         counts what is left instead of working a numeral sum in the head */
      cells += (cut && i >= count - cut)
        ? '<span class="it cut">' + img + '</span>'
        : '<span class="it">' + img + '</span>';
    }
    return '<span class="cnt-grid" style="--cols:' + cols + ';--rows:' + rows + '">' + cells + '</span>';
  }
  /* the strip reads in the lesson's own language: Arabic puts the numeral on
     the right and the word on its left, English the other way round */
  /* inside a number like ٢٠ the zero is one digit of several, so it is scaled
     about its own centre instead of being blown up to a whole card */
  function digitsHTML(n) {
    return digit(n).split('').map(function (ch) {
      return ch === DIG[0] ? '<b class="z0">' + ch + '</b>' : ch;
    }).join('');
  }

  function countHTML(c) {
    /* ٠ in Naskh is a small dot by design, so on a big card it reads as a speck
       next to ١. It gets its own class and a much larger size: same glyph, same
       shape, only big enough to see from across the room. */
    /* dir=ltr: each digit is its own run now, and an RTL box would put them in
       the wrong order, so ٢٠ would read as ٠٢ */
    var num = '<b' + (c === 0 ? ' class="zero"' : ' dir="ltr"') + '>' + digitsHTML(c) + '</b>', word = '<span>' + (WORDS[c] || '') + '</span>';
    return LANG === 'en' ? word + num : num + word;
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

  function renderQuestion() {
    starsEl.style.visibility = '';
    heroMode(false);
    if (nextBtn.parentNode !== bottomEl) bottomEl.appendChild(nextBtn);
    nextBtn.classList.remove('play', 'on', 'show');
    nextBtn.setAttribute('aria-label', 'السؤال التالي');
    setIcon('next');
    var r = rounds[state.i];
    var ord = orderFor(state.i);
    /* two shapes of the same question:
       group - a numeral on top, three cards of pictures, the child finds the card
               that holds that many. This is the original round and stays as it is.
       count - the pictures on top, three numeral cards, the child counts them.
               Same numbers, same pictures, the question turned the other way. */
    var counting = r.kind === 'count';
    var patterning = r.kind === 'pattern';
    var lining = r.kind === 'seq';
    var summing = r.kind === 'sum';
    var parting = r.kind === 'part';
    var shaping = r.kind === 'shape';
  var tensing = r.kind === 'tens';
    var NUMWORD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
    if (window.KanzSpeech) window.KanzSpeech.speak('');
    var hopping = r.kind === 'hop';
    if (hopping) {
      /* the number line drawn: the start has a dot, every hop is a coloured arc,
         and the landing place carries the question mark. The child counts the
         arcs and picks the number they land on - no words anywhere. */
      var W = 360, H = 104, pad = 22, step = (W - 2 * pad) / 10;
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">';
      svg += '<line x1="' + pad + '" y1="68" x2="' + (pad + 10 * step) + '" y2="68" stroke="#6c3ce9" stroke-width="3" stroke-linecap="round"/>';
      for (var ti = 0; ti <= 10; ti++) {
        var tx = pad + ti * step;
        svg += '<line x1="' + tx + '" y1="64" x2="' + tx + '" y2="76" stroke="#6c3ce9" stroke-width="2"/>';
        svg += '<text x="' + tx + '" y="96" text-anchor="middle" font-size="17" font-weight="700" fill="#2b2140">' + ti + '</text>';
      }
      for (var hk = 0; hk < r.steps; hk++) {
        var ax = pad + (r.from + hk) * step, bx = pad + (r.from + hk + 1) * step;
        svg += '<path d="M' + ax + ' 70 Q' + ((ax + bx) / 2) + ' 34 ' + bx + ' 70" fill="none" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round"/>';
      }
      svg += '<circle cx="' + (pad + r.from * step) + '" cy="68" r="6" fill="#6c3ce9"/>';
      svg += '<text x="' + (pad + r.n * step) + '" y="18" text-anchor="middle" font-size="24" font-weight="700" fill="#6c3ce9">؟</text>';
      svg += '</svg>';
      view.innerHTML =
        '<div class="prompt" id="prompt"><span class="plate hop-plate">' + svg + '</span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card num-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="count">' + countHTML(c) + '</span></button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      /* the line and the arcs are the question; the sentence says it out loud */
      if (window.KanzSpeech) {
        window.KanzSpeech.speak('Start at ' + NUMWORD[r.from] + ' and hop ' + NUMWORD[r.steps] +
          (r.steps === 1 ? ' step.' : ' steps.'), 'en-US');
      }
      locked = false;
      return;
    }
    var filling = r.kind === 'fill';
    if (filling) {
      /* "معك ٣، كم تحتاج ليكمل ١٠؟" drawn: the frame holds ten places, some
         filled and the rest still empty. The child counts the empty places -
         they are the answer, and nothing on screen says it. */
      /* the empty places carry a question mark of their own, and one big "؟"
         sits above the frame: the child can see which places are being asked
         about without a single word on screen */
      var places = '';
      for (var pi = 0; pi < 10; pi++) places += pi < r.k ? '<i></i>' : '<i class="off">؟</i>';
      view.innerHTML =
        '<div class="prompt" id="prompt"><span class="plate fill-plate">' +
          '<b class="ask" aria-hidden="true">؟</b>' +
          '<span class="ten-frame fill-frame">' + places + '</span>' +
        '</span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card num-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="count">' + countHTML(c) + '</span></button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    if (tensing) {
      /* "العدد ١١ يساوي عشرة و ... ؟" drawn: a full ten in its frame, and the
         units beside it. The ten is never counted one by one - that is the
         point of the frame - so the child counts the units and picks that
         number. The answer is the units, exactly as the lesson asks. */
      var dotsOf = function (k, cls) {
        var out = '';
        for (var i = 0; i < k; i++) out += '<i></i>';
        return '<span class="' + cls + '">' + out + '</span>';
      };
      view.innerHTML =
        '<div class="prompt" id="prompt"><span class="plate tens-plate">' +
          dotsOf(10, 'ten-frame') + dotsOf(r.unit, 'unit-dots') +
        '</span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card num-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="count">' + countHTML(c) + '</span></button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    if (shaping) {
      /* a shape round: the lesson's own drawing on top, and three drawings to
         choose from. The child matches the shape; no name is written on screen. */
      var svgOf = function (name) {
        var g = (D.shapes || {})[name];
        if (!g) throw new Error('math play: no drawing for shape ' + name);
        return g;
      };
      view.innerHTML =
        '<div class="prompt" id="prompt"><span class="plate shape-plate">' + svgOf(r.ans) + '</span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card shape-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            svgOf(c) + '</button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    if (parting) {
      /* the whole and its two parts: one frame, a divider, the child counts the
         whole. The answer cards are groups of the same picture, so nothing is
         read on screen. */
      view.innerHTML =
        '<div class="prompt" id="prompt"><span class="plate part-plate">' +
          '<span class="grp">' + gridHTML(r.obj, r.a) + '</span>' +
          '<span class="split" aria-hidden="true"></span>' +
          '<span class="grp">' + gridHTML(r.obj, r.b) + '</span>' +
        '</span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card num-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="count">' + countHTML(c) + '</span>' +
          '</button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    if (summing) {
      /* a sum round: the lesson's own numbers and operator, then an empty cell
         for the answer. Nothing on screen names the operation in words. */
      var cell = function (html, cls) { return '<span class="cell' + (cls || '') + '">' + html + '</span>'; };
      /* a zero anywhere in the question gets the same treatment as a zero on a
         card: its own class and a larger size, so it is not a speck next to ١ */
      /* the sum drawn with pictures: two groups for an addition, and for a
         subtraction the whole group with the ones taken away struck through in
         red. The numbers are on the cards, not in the question. */
      var promptHTML;
      if (r.op === '+') {
        promptHTML = '<span class="plate sum-plate">' +
          '<span class="grp">' + gridHTML(r.obj, r.a) + '</span>' +
          '<span class="op">+</span>' +
          '<span class="grp">' + gridHTML(r.obj, r.b) + '</span>' +
        '</span>';
      } else {
        promptHTML = '<span class="plate sum-plate strike-plate">' +
          '<span class="grp">' + gridHTML(r.obj, r.a, r.b) + '</span>' +
        '</span>';
      }
      view.innerHTML =
        '<div class="prompt" id="prompt">' + promptHTML + '</div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card num-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="count">' + countHTML(c) + '</span></button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    if (lining) {
      /* before/after as a two-cell number line: one cell holds the lesson's own
         number, the other is empty. Reading right to left, "after" puts the
         number first and the gap second, "before" the other way round. */
      var numCell = function (v) { return '<span class="cell">' + digit(v) + '</span>'; };
      var gapCell = '<span class="cell gap">؟</span>';
      var line = r.dir === 'after' ? numCell(r.from) + gapCell : gapCell + numCell(r.from);
      view.innerHTML =
        '<div class="prompt" id="prompt"><span class="plate line-plate">' + line + '</span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card num-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="count">' + countHTML(c) + '</span></button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    if (patterning) {
      /* the pattern round: the lesson's own sequence, then a gap, and the three
         pictures to choose from. The answer is the picture the sequence itself
         asks for; nothing on screen says which one it is. */
      /* the sequence is drawn: each element is a shape in a colour from a fixed
         palette (data.js carries the drawings), so it looks the same on every
         device and never depends on an emoji font */
      var symOf = function (k) {
        var g = (D.syms || {})[k];
        if (!g) throw new Error('math play: no drawing for symbol ' + k);
        return g;
      };
      view.innerHTML =
        '<div class="prompt seq" id="prompt"><span class="plate seq-plate">' +
          r.seq.map(function (e) { return '<span class="sym">' + symOf(e) + '</span>'; }).join('') +
          '<span class="sym gap">؟</span></span></div>' +
        '<div class="choices" id="choices">' + ord.map(function (c, k) {
          return '<button class="card sym-card" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
            '<span class="sym">' + symOf(c) + '</span></button>';
        }).join('') + '</div>';
      mascotEl.className = 'mascot idle';
      mascotEl.innerHTML = mascotSVG();
      paintStars();
      locked = false;
      return;
    }
    view.innerHTML =
      (counting
        ? '<div class="prompt" id="prompt"><span class="plate count-plate">' +
            gridHTML(r.obj, r.n) + '</span></div>'
        : '<div class="prompt" id="prompt"><span class="plate">' +
            '<span class="big">' + digit(r.n) + '</span></span></div>') +
      '<div class="choices" id="choices">' + ord.map(function (c, k) {
        return '<button class="card' + (counting ? ' num-card' : '') + '" type="button" data-i="' + k + '" data-n="' + c + '" aria-label="اختيار ' + (k + 1) + '">' +
          (counting
            ? '<span class="count">' + countHTML(c) + '</span>'
            : '<span class="art">' + gridHTML(r.obj, c) + '</span><span class="count">' + countHTML(c) + '</span>') +
          '</button>';
      }).join('') + '</div>';
    mascotEl.className = 'mascot idle';
    mascotEl.innerHTML = mascotSVG();
    paintStars();
    locked = false;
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
    for (var i = 0; i < (n || 20); i++) {
      var el = document.createElement('i');
      var ang = Math.random() * Math.PI * 2;
      var dist = 60 + Math.random() * 140;
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.background = colors[i % colors.length];
      el.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      el.style.setProperty('--dy', (Math.sin(ang) * dist + 80) + 'px');
      el.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      el.style.animationDelay = (Math.random() * 90) + 'ms';
      confettiEl.appendChild(el);
      (function (node) { setTimeout(function () { node.remove(); }, 1300); })(el);
    }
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
  function markCorrect(card) {
    card.classList.remove('wrong');
    card.classList.add('correct', 'revealed');
    card.style.opacity = '';
    if (!card.querySelector('.badge')) {
      var b = document.createElement('span');
      b.className = 'badge';
      b.innerHTML = ICONS.check;
      card.appendChild(b);
    }
  }

  /* ================= the one interaction ================= */
  function pick(e) {
    var card = e.target.closest('.card');
    if (!card || locked) return;
    var r = rounds[state.i];
    var correct = (r.kind === 'pattern' || r.kind === 'shape') ? (card.dataset.n === r.ans)
      : (r.kind === 'tens') ? (Number(card.dataset.n) === r.unit)
      : (r.kind === 'fill') ? (Number(card.dataset.n) === r.ans)
      : (r.kind === 'hop') ? (Number(card.dataset.n) === r.n)
      : (Number(card.dataset.n) === r.n);

    /* Every count appears the moment the child answers, right or wrong: the
       point is that the child sees all three numbers, not that it learns it was
       wrong. */
    Array.prototype.forEach.call(view.querySelectorAll('.card'), function (c) {
      c.classList.add('revealed');
      c.setAttribute('aria-label', c.dataset.n);
    });
    var prompt = document.getElementById('prompt');
    if (prompt) prompt.classList.add('solved');

    if (correct) {
      locked = true;
      var idx = state.stars;
      state.solved = true;
      state.stars = idx + 1;
      markCorrect(card);
      Array.prototype.forEach.call(view.querySelectorAll('.card'), function (c) {
        c.classList.add('done');
      });
      var rc = card.getBoundingClientRect();
      burst(rc.left + rc.width / 2, rc.top + rc.height / 2);
      mascotEl.className = 'mascot happy';
      flyStar(card, idx, function () { lightStar(idx); });
      setTimeout(function () { nextBtn.classList.add('show'); }, 340);
    } else {
      /* gentle: the card wobbles, dims, and comes back so it can be counted
         again. No red, no X, nothing taken away. */
      Array.prototype.forEach.call(view.querySelectorAll('.card.wrong'), function (c) {
        c.classList.remove('wrong');
      });
      void card.offsetWidth;
      card.classList.add('wrong');
      setTimeout(function () { card.classList.remove('wrong'); }, 950);
      mascotEl.classList.remove('encourage');
      mascotEl.innerHTML = mascotSVG();
      void mascotEl.offsetWidth;
      mascotEl.className = 'mascot encourage';
    }
  }

  function advance() {
    if (state.done) {
      state = { i: 0, total: rounds.length, stars: 0, solved: false, done: false };
      order = [];
      renderStart();
      return;
    }
    state.solved = false;
    if (state.i + 1 >= state.total) {
      state.done = true;
      renderFinish();
      var r = view.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * 0.42, 24);
      setTimeout(function () { burst(r.left + r.width * 0.2, r.top + r.height * 0.3, 16); }, 420);
      setTimeout(function () { burst(r.left + r.width * 0.8, r.top + r.height * 0.34, 16); }, 780);
    } else {
      state.i += 1;
      renderQuestion();
    }
  }

  /* ================= boot ================= */
  function preload() {
    var seen = {};
    rounds.forEach(function (r) {
      var o = D.objects[r.obj];
      if (o && !seen[o.file]) { seen[o.file] = 1; var im = new Image(); im.src = o.file; }
    });
  }

  view.addEventListener('click', function (e) {
    if (e.target.closest('.card')) { pick(e); return; }
  });
  nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (stageEl.classList.contains('hero-mode') && !state.done) {
      /* the start button: into the first question */
      nextBtn.classList.remove('on', 'play');
      renderQuestion();
      return;
    }
    advance();
  });

  preload();
  renderStart();
})();
