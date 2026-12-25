/* Kanz — a kindergarten lesson as a short trip of five games.
 * ?lesson=<id>   plays it            ?album=kg1|kg2   the sticker album
 * No reading is needed, nothing is timed and nothing is ever called wrong: a miss shakes and waits.
 * Everything a lesson plays comes from its one line in words.js. */
(function () {
  'use strict';
  var D = window.KANZ_TRIP, W = D.W, ART = window.KANZ_ART;
  var stage = document.getElementById('stage'), top = document.getElementById('top'), over = document.getElementById('over');
  var q = new URLSearchParams(location.search), HOME = '/kanz/';
  var lid = /^kg[12]-[a-z]+-[a-z0-9]+$/.test(q.get('lesson') || '') ? q.get('lesson') : D.ORDER[0];
  var kg = lid.slice(0, 3), sub = lid.split('-')[1], EN = sub === 'en' || sub === 'me';
  var tx = function (ar, en) { return EN ? en : ar; };
  document.documentElement.lang = EN && !q.get('album') ? 'en' : 'ar';
  if (EN && !q.get('album')) document.documentElement.dir = 'ltr';

  /* ---------- small tools ---------- */
  function h(tag, cls, kids) { var e = document.createElement(tag); if (cls) e.className = cls; (kids || []).forEach(function (k) { if (k != null) e.append(k); }); if (tag === 'button') e.type = 'button'; return e; }
  function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var src = function (w) { var k = w.pic || w.k; return ART[k] || '../img/small/' + k + '.webp'; };
  function img(w, alt) { var i = new Image(); i.src = src(w); i.alt = alt === false ? '' : name(w); i.draggable = false; return i; }
  var name = function (w) { return EN ? w.en : w.ar; }, the = function (w) { return EN ? w.den : V.the(w.k); }, spk = function (w) { return EN ? w.en : V.word(w.k); };
  var card = function (w, tag, cls) { var c = h(tag || 'div', 'pic ' + (cls || ''), [img(w)]); if (tag === 'button') c.setAttribute('aria-label', name(w)); return c; };
  var V = window.KANZ_SAY;
  var num = function (n) { return EN ? String(n) : String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }, numWord = function (n) { return EN ? String(n) : V.number(n); };
  var letName = function (l) { return EN ? l : V.letter(l); };
  var first = function (w) { return EN ? w.en[0].toUpperCase() : w.ar[0].replace(/[إآا]/, 'أ'); };
  function read(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- voice and little sounds ---------- */
  var synth = window.speechSynthesis, turn = 0, last = null;
  function voice(lang) {
    var v = (synth && synth.getVoices() || []).filter(function (x) { return x.lang.toLowerCase().replace('_', '-').indexOf(lang) === 0; });
    var best = function (x) { return (/natural|enhanced|premium|neural|google/i.test(x.name || '') ? 2 : 0) + (/ar[-_](SA|EG|001)|en[-_]US/i.test(x.lang) ? 1 : 0); };
    return v.sort(function (a, b) { return best(b) - best(a); })[0] || null;
  }
  /* The recorded child's voice comes first (talk.js); the phone's own reader is only for what has no recording. */
  var T = EN ? null : window.KANZ_TALK;
  function reader() { return !!synth && !!window.SpeechSynthesisUtterance && !(synth.getVoices().length && !voice(EN ? 'en' : 'ar')); }
  function canSay() { return !!T || reader(); }
  function hush() { turn++; if (synth) synth.cancel(); if (T) T.stop(); }
  function say(list, keep) {
    list = [].concat(list); if (keep !== false) last = list;
    if (!canSay()) return;
    hush(); var mine = turn, i = 0; if (T) T.ready(list);
    (function go() {
      if (mine !== turn || i >= list.length) return;
      var t = list[i++];
      if (typeof t === 'number') return void setTimeout(go, t);      /* a silence: the child's turn */
      if (T && T.has(t)) return T.play(t, go, function () { if (mine === turn) read1(t, go); });
      read1(t, go);
    })();
  }
  function read1(t, go) {
    if (!reader()) return go();
    var u = new SpeechSynthesisUtterance(t), v = voice(EN ? 'en' : 'ar');
    u.lang = v ? v.lang : EN ? 'en-US' : 'ar-SA'; if (v) u.voice = v; u.rate = .8; u.pitch = 1.6; u.onend = go; u.onerror = go;
    window.__kanzUtter = u; synth.speak(u);          /* held here: Safari forgets an utterance nobody keeps */
  }
  window.addEventListener('pagehide', hush);
  if (synth && synth.getVoices) synth.getVoices();
  var ctx = null;
  function tone(notes) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
      notes.forEach(function (n, i) { var o = ctx.createOscillator(), a = ctx.createGain(), t = ctx.currentTime + i * .11; o.frequency.value = n; o.type = 'triangle'; a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.16, t + .02); a.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(a).connect(ctx.destination); o.start(t); o.stop(t + .26); });
    } catch (e) {}
  }
  var ding = function () { tone([660, 880]); }, soft = function () { tone([300, 260]); }, pop = function () { tone([520]); }, cheer = function () { tone([523, 659, 784, 1047]); };
  var SOUND = { bee: 1, cow: 1, dove: 1, duck: 1, goat: 1, horse: 1, monkey: 1, mouse: 1, whale: 1 }, clip = null;
  function quiet() { if (clip) { clip.pause(); clip = null; } }
  function sayWord(w, along) {      /* along: the word, a silence for the child to say it, and the word again */
    quiet(); say(along ? [tx('قُلْ مَعِي', 'Say it with me'), spk(w), 1500, spk(w)] : spk(w));
    if (SOUND[w.k] && !along) { var c = clip = new Audio('../audio/' + w.k + '.m4a'), t = turn; setTimeout(function () { if (clip === c && (t === turn)) c.play().catch(function () {}); }, 1300); }
  }
  function nope(e) { soft(); e.classList.remove('no'); void e.offsetWidth; e.classList.add('no'); }
  var praise = function () { return mix(EN ? ['Well done!', 'Great!', 'Super!'] : ['أَحْسَنْت!', 'رَائِع!', 'مُمْتَاز!'])[0]; };

  /* ---------- drawings used by the page itself ---------- */
  var ico = { home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', say: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>', next: '<path d="M9 5l7 7-7 7"/>', prev: '<path d="M15 5l-7 7 7 7"/>' };
  function svg(d) { var s = h('span'); s.style.display = 'contents'; s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; return s; }
  function round(i, label, fn, cls) { var b = h('button', 'round ' + (cls || ''), [svg(ico[i])]); b.setAttribute('aria-label', label); b.onclick = fn; return b; }
  function mascot() { var d = h('div', 'mascot'); d.innerHTML = '<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 10l27 57 62 8-46 43 12 62-55-31-55 31 12-62L11 75l62-8z" fill="#ffc93c" stroke="#ffc93c" stroke-width="14" stroke-linejoin="round"/><circle cx="80" cy="92" r="9" fill="#3a2b4f"/><circle cx="120" cy="92" r="9" fill="#3a2b4f"/><circle cx="83" cy="89" r="3" fill="#fff"/><circle cx="123" cy="89" r="3" fill="#fff"/><circle cx="64" cy="110" r="9" fill="#ff9d6c" opacity=".7"/><circle cx="136" cy="110" r="9" fill="#ff9d6c" opacity=".7"/><path d="M82 110q18 26 36 0z" fill="#8a3b3b"/></svg>'; return d; }

  /* ---------- what this lesson plays ---------- */
  var seed = 7; lid.split('').forEach(function (c) { seed = (seed * 31 + c.charCodeAt(0)) % 2147483647; });
  function steady(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { seed = seed * 16807 % 2147483647; var j = seed % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }   /* same lesson, same words */
  var words = function (s) { return s.split(' ').map(function (k) { return W[k]; }); };
  function uniq(a) { var s = {}, n = {}; return a.filter(function (w) { if (!w || s[w.k] || n[name(w)]) return false; s[w.k] = n[name(w)] = 1; return true; }); }
  var LETTERABLE = Object.keys(W).filter(function (k) { return !/^(w_|p_|s_|happy|sad|angry|scared|street|ice$|stem|face|clay|burrow)/.test(k); }).map(function (k) { return W[k]; });
  function startsWith(ls, n) { var out = []; ls.forEach(function (l) { out = out.concat(steady(LETTERABLE.filter(function (w) { return first(w) === l && !(w.k === 'zaby' && EN); })).slice(0, n)); }); return uniq(out); }
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function plan() {
    var line = D.line(lid), kind = line[0], big = kg === 'kg2', pairs = big ? 4 : 3;
    var get = function (re) { var m = line.match(re); return m && m[1].trim().split(' '); };
    if (kind === 'N' || kind === 'A' || kind === 'B') {
      var n = line.slice(2).split(' ').map(Number), a = kind === 'N' ? n[0] : 1, b = kind === 'N' ? n[1] : n[0], all = range(a, b);
      var three = all.length > 3 ? steady(all.filter(function (x) { return x > 0; })).slice(0, 3).sort(function (x, y) { return x - y; }) : all, near = uniqNums(three.concat([b - 1, a + 1, a + 2, b + 1])).filter(function (x) { return x > 0; }).slice(0, pairs), up = three.filter(function (x) { return x > 0; });
      var mid = kind === 'N' ? ['count', { n: three }] : [kind === 'A' ? 'add' : 'take', { max: b }];
      return { cover: W.balloon, stops: [mid, ['pop', { n: up.slice(-2) }], ['fill', { n: up.slice(-2).reverse() }], ['pairs', { n: near }], ['trace', { t: three.map(num), say: three.map(numWord) }]] };
    }
    if (kind === 'H') { var sh = words(D.T[big ? 'shapes' : 'shapes1'] + ' s_star s_heart'); sh = uniq(sh).slice(0, 6); return { cover: W.s_star, stops: [['look', { w: sh }], ['find', { w: sh }], ['shade', { w: sh }], ['memory', { w: sh.slice(0, pairs) }], ['pattern', { w: sh }]] }; }
    if (kind === 'P') { var co = words(D.T.colours1), s2 = words(D.T.shapes1 + ' s_star'), fr = words(D.T.fruit).slice(0, 5); return { cover: W.rainbow, stops: [['pattern', { w: co }], ['find', { w: co }], ['pattern', { w: s2 }], ['memory', { w: co.slice(0, pairs) }], ['pattern', { w: fr, hard: true }]] }; }
    var L = kind === 'E' ? line.slice(2).split(' ') : get(/L ([^~>]+)/), V = get(/V ([a-z0-9 ]+)/), sorts = (line.match(/~\w+/g) || []).map(function (x) { return x.slice(1); }), ord = (line.match(/>(\w+)/) || [])[1];
    var pool = V ? uniq(steady(uniq([].concat.apply([], V.map(function (t) { return words(D.T[t]); }))))) : startsWith(L, L.length === 1 ? 6 : L.length === 2 ? 3 : 2);
    if (V && ord) { var must = words(D.O[ord]); if (/wudu|prayer/.test(ord)) pool = must; }
    var few = pool.slice(0, 6), others = pool.length < 4 ? uniq(few.concat(words(D.T.animals))) : few, stops = [['look', { w: few.slice(0, 5) }], ['find', { w: others }]], tail = [];
    if (L) { stops.push(['letters', { l: steady(L).slice(0, 2) }]); tail = [['trace', { t: L.slice(0, 3), say: L.slice(0, 3).map(letName) }]]; }
    sorts.forEach(function (s) { (stops.length < 3 ? stops : tail).push(['sort', { s: D.S[s] }]); });
    if (ord) (stops.length < 3 ? stops : tail).push(['order', { w: words(D.O[ord]) }]);
    if (stops.length < 3) stops.push(['shade', { w: others }]);
    stops.push(['memory', { w: others.slice(0, Math.min(pairs, others.length)) }]);
    if (!tail.length) tail.push(['puzzle', { w: others }]);
    return { cover: few[0], stops: stops.concat(tail.slice(0, 1)) };
  }
  function uniqNums(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  /* ---------- the five games ---------- */
  function ask(text, spoken) { var p = h('p', 'ask', [text]); stage.append(p); say(spoken || text); return p; }
  var wait = function (ms, fn) { var t = turnId; setTimeout(function () { if (t === turnId) fn(); }, ms); }, turnId = 0;
  function rounds(list, one, done) { var i = 0; (function go() { stage.replaceChildren(); if (i >= list.length) return done(); one(list[i++], go); })(); }

  /* drag with a finger, or tap the thing and then the place, or use the keyboard */
  function drags(items, places, fits, good) {
    var sel = null;
    function choose(e) { items.forEach(function (x) { x.classList.toggle('sel', x === e && sel !== e); }); sel = sel === e ? null : e; }
    function put(e, pl) { e.style.transform = ''; e.classList.remove('sel'); sel = null; if (!pl) return; if (fits(e, pl)) { ding(); good(e, pl); } else { nope(pl); nope(e); } }
    items.forEach(function (e) {
      var sx, sy, on = false, moved = false;
      e.addEventListener('pointerdown', function (ev) { if (ev.button) return; on = true; moved = false; sx = ev.clientX; sy = ev.clientY; try { e.setPointerCapture(ev.pointerId); } catch (x) {} });
      e.addEventListener('pointermove', function (ev) { if (!on) return; var dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.hypot(dx, dy) < 8) return; moved = true; e.classList.add('lift'); e.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)'; });
      function end(ev) {
        if (!on) return; on = false; e.classList.remove('lift'); if (!moved) { e.style.transform = ''; return; }
        var best = null, bd = 1e9; places.forEach(function (pl) { if (pl.dataset.full) return; var r = pl.getBoundingClientRect(), dx = Math.max(r.left - ev.clientX, 0, ev.clientX - r.right), dy = Math.max(r.top - ev.clientY, 0, ev.clientY - r.bottom), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = pl; } });
        put(e, bd < 46 ? best : null);
      }
      e.addEventListener('pointerup', end);
      e.addEventListener('pointercancel', function () { on = false; e.classList.remove('lift'); e.style.transform = ''; });
      e.addEventListener('click', function () { if (moved) { moved = false; return; } choose(e); if (sel && e.word) say(spk(e.word), false); if (sel && places.length === 1) put(e, places[0]); });
    });
    places.forEach(function (pl) { pl.addEventListener('click', function () { if (sel && !pl.dataset.full) put(sel, pl); }); });
  }

  var G = {
    look: function (c, done) {
      var i = 0, seen = 0, pic = h('button', 'pic look'), wd = h('div', 'word');
      var prev = round(EN ? 'prev' : 'next', tx('السابق', 'Back'), function () { show(i - 1); }), next = round(EN ? 'next' : 'prev', tx('التالي', 'Next'), function () { i < c.w.length - 1 ? show(i + 1) : done(); }, 'say');
      function show(k) { i = k; seen = Math.max(seen, k); pic.replaceChildren(img(c.w[k])); pic.setAttribute('aria-label', name(c.w[k])); wd.textContent = spk(c.w[k]); prev.disabled = !k; sayWord(c.w[k], true); pic.classList.remove('hop'); void pic.offsetWidth; pic.classList.add('hop'); }
      pic.onclick = function () { sayWord(c.w[i]); pic.classList.remove('hop'); void pic.offsetWidth; pic.classList.add('hop'); };
      stage.append(pic, wd, h('div', 'nav', [prev, next])); show(0);
    },
    find: function (c, done) {
      rounds(mix(c.w).slice(0, 4), function (w, go) {
        var t = tx('أَيْنَ ' + the(w) + '؟', 'Where is ' + the(w) + '?'), said = EN ? [t] : ['أَيْنَ الصُّورَة؟', spk(w)]; ask(t, said);
        if (!canSay()) { var hint = card(w, 'div', 'hint'); stage.append(hint); }       /* a phone with no voice shows what to look for */
        var opts = mix([w].concat(mix(c.w.filter(function (x) { return x !== w; })).slice(0, kg === 'kg2' ? 3 : 2))), g = h('div', 'pickbig'), ok = false;
        opts.forEach(function (o) { var b = card(o, 'button'); b.onclick = function () { if (ok) return; if (o !== w) { nope(b); say([spk(o), 250].concat(said), false); return; } ok = true; ding(); b.classList.add('yes', 'hop'); sayWord(o); wait(1500, go); }; g.append(b); });
        stage.append(g);
      }, done);
    },
    shade: function (c, done) {
      rounds([0, 1], function (r, go) {
        ask(tx('صِلْ كُلَّ صُورَةٍ بِظِلِّهَا', 'Match each picture to its shadow'));
        var w = mix(c.w).slice(0, 3), left = w.length;
        var pl = mix(w).map(function (x) { var p = card(x, 'button', 'drop shade'); p.word = x; p.setAttribute('aria-label', tx('ظل', 'shadow')); return p; }), it = w.map(function (x) { var d = card(x, 'button', 'drag'); d.word = x; return d; });
        stage.append(h('div', 'row', pl), h('div', 'row', it));
        drags(it, pl, function (e, p) { return e.word === p.word; }, function (e, p) { e.classList.add('gone'); p.classList.remove('shade'); p.classList.add('full', 'hop'); p.dataset.full = 1; say(spk(e.word), false); if (!--left) wait(1200, go); });
      }, done);
    },
    memory: function (c, done) {
      ask(tx('أَيْنَ الصُّورَتَانِ الْمُتَشَابِهَتَان؟', 'Find the two that match'));
      board(mix(c.w.concat(c.w)).map(function (w) { return { id: w.k, el: function () { return card(w, 'div', 'face'); }, said: spk(w) }; }), done);
    },
    pairs: function (c, done) {
      ask(tx('صِلِ الرَّقْمَ بِعَدَدِ التُّفَّاح', 'Match the number to the apples'));
      var list = []; c.n.forEach(function (n) { list.push({ id: n, said: numWord(n), el: function () { return h('div', 'pic face', [h('span', 'numeral', [num(n)])]); } }, { id: n, said: numWord(n), el: function () { return h('div', 'pic face', [heap(W.apple, n)]); } }); });
      board(mix(list), done);
    },
    puzzle: function (c, done) {
      rounds(mix(c.w).slice(0, 2), function (w, go) {
        ask(tx('رَكِّبِ الصُّورَة: ' + the(w), 'Put ' + the(w) + ' together'), EN ? 0 : ['رَكِّبِ الصُّورَة', spk(w)]);
        function part(i, cls) { var m = img(w, false); m.style.left = i % 2 ? '-100%' : '0'; m.style.top = i > 1 ? '-100%' : '0'; if (cls) m.className = cls; return m; }
        var cells = [0, 1, 2, 3].map(function (i) { var x = h('button', 'cell', [part(i, 'ghost')]); x.i = i; x.setAttribute('aria-label', tx('مكان', 'place') + ' ' + num(i + 1)); return x; }), left = 4;
        var ps = mix([0, 1, 2, 3]).map(function (i) { var x = h('button', 'piece drag', [part(i)]); x.i = i; x.setAttribute('aria-label', tx('قطعة', 'piece') + ' ' + num(i + 1)); return x; });
        stage.append(h('div', 'board', cells), h('div', 'pool', ps));
        drags(ps, cells, function (e, p) { return e.i === p.i; }, function (e, p) { e.classList.add('gone'); p.firstChild.classList.remove('ghost'); p.style.borderStyle = 'solid'; p.dataset.full = 1; if (!--left) { sayWord(w); wait(1500, go); } });
      }, done);
    },
    sort: function (c, done) {
      var a = c.s[0], b = c.s[1], nm = function (x) { return EN ? x[2] : x[1]; };
      baskets([a, b].map(function (x) { return { tag: [img(W[x[0]]), h('span', '', [nm(x)])], label: nm(x), w: mix(words(x[3])).slice(0, 3) }; }), tx('ضَعْ كُلَّ صُورَةٍ فِي مَكَانِهَا', 'Put each picture in its place'), [nm(a), nm(b)], done);
    },
    letters: function (c, done) {
      var two = c.l.length > 1, mk = function (l) { return { tag: [h('b', '', [l])], label: letName(l), w: startsWith([l], 9) }; }, A = mk(c.l[0]), B;
      A.w = mix(A.w).slice(0, 3);
      if (two) { B = mk(c.l[1]); B.w = mix(B.w).slice(0, 3); } else B = { tag: [img(W.box), h('span', '', [tx('حَرْفٌ آخَر', 'other')])], label: tx('حَرْفٌ آخَر', 'another letter'), w: mix(LETTERABLE.filter(function (w) { return first(w) !== c.l[0]; })).slice(0, 3) };
      var t = two ? tx('بِأَيِّ حَرْفٍ تَبْدَأُ الْكَلِمَة؟', 'Which letter does it start with?') : tx('مَا الَّذِي يَبْدَأُ بِحَرْفِ ' + (EN ? '' : V.theLetter(c.l[0])) + '؟', 'What starts with ' + c.l[0] + '?');
      baskets([A, B], t, two || EN ? [t] : ['أَيُّ صُورَةٍ تَبْدَأُ بِهَذَا الْحَرْف؟', letName(c.l[0])], done, true);
    },
    order: function (c, done) {
      var w = c.w, at = 0; ask(tx('رَتِّبِ الصُّوَر. مَا الْأَوَّل؟', 'What comes first?'));
      var slots = w.map(function (x, i) { return h('div', 'pic drop', [h('span', 'numtag', [num(i + 1)])]); });
      var ps = mix(w).map(function (x) { var b = card(x, 'button'); b.onclick = function () { if (b.classList.contains('gone')) return; if (x !== w[at]) { nope(b); return; } ding(); b.classList.add('gone'); slots[at].append(img(x)); slots[at].classList.add('full', 'hop'); at++; if (at < w.length) say([spk(x), tx('وَمَاذَا بَعْدَ ذَلِك؟', 'What next?')], false); else { say(spk(x), false); wait(1600, done); } }; return b; });
      stage.append(h('div', 'slots', slots), h('div', 'pool', ps));
    },
    trace: function (c, done) { rounds(c.t.map(function (t, i) { return [t, c.say[i]]; }), function (x, go) { ask(tx('اُكْتُبْ بِإِصْبَعِك: ' + x[0], 'Trace it: ' + x[0]), EN ? 'Trace ' + x[1] : ['اُكْتُبْ بِإِصْبَعِك', x[1]]); tracer(x[0], function () { ding(); say(x[1], false); wait(1300, go); }); }, done); },
    count: function (c, done) {
      rounds(c.n, function (n, go) {
        var tally = h('div', 'tally', [num(0)]);
        if (!n) { ask(tx('الطَّبَقُ فَارِغ. هَذَا صِفْر', 'The plate is empty. This is zero')); var z = card(W.plate, 'button', 'one'); z.onclick = function () { ding(); say(numWord(0), false); wait(1100, go); }; stage.append(tally, z); return; }
        ask(tx('هَيَّا نَعُدّ. اِلْمِسْ كُلَّ وَاحِدَة', 'Tap each one and count'), EN ? 0 : 'هَيَّا نَعُدُّ مَعًا'); var k = 0, w = mix(words('apple ball star duck strawberry fish'))[0];
        var g = h('div', 'tray' + (n < 6 ? ' few' : ''), range(1, n).map(function () { var b = h('button', 'drag', [img(w)]); b.setAttribute('aria-label', name(w)); b.onclick = function () { if (b.disabled) return; b.disabled = true; b.style.opacity = .35; k++; pop(); tally.textContent = num(k); say(numWord(k), false); if (k === n) { ding(); wait(1500, go); } }; return b; }));
        stage.append(tally, g);
      }, done);
    },
    pop: function (c, done) {
      rounds(c.n, function (n, go) {
        ask(tx('فَرْقِعْ ' + V.some(n, 'balloon') + ' (' + num(n) + ')', 'Pop ' + n + (n > 1 ? ' balloons' : ' balloon')), EN ? 0 : ['فَرْقِعِ الْبَالُونَات', numWord(n)]);
        var tally = h('div', 'tally', [num(0)]), air = h('div', 'air'), k = 0, tot = n + 2, cols = tot > 12 ? 5 : tot > 6 ? 4 : 3, rows = Math.ceil(tot / cols);
        range(0, tot - 1).forEach(function (i) {
          var b = h('button', 'bal', [img(W.balloon)]); b.setAttribute('aria-label', name(W.balloon)); b.style.left = (i % cols + .5) / cols * 100 - (rows > 3 ? 7 : 12) + '%'; b.style.top = Math.floor(i / cols) / rows * 92 + (i % 2 ? 4 : 0) + '%'; b.style.animationDelay = -i * .4 + 's'; if (rows > 3) b.style.width = '15%';
          b.onclick = function () { if (k >= n || b.disabled) return; b.disabled = true; b.classList.add('pop'); k++; pop(); tally.textContent = num(k); say(numWord(k), false); if (k === n) { ding(); air.querySelectorAll('.bal:not(.pop)').forEach(function (x) { x.classList.add('fly'); }); wait(1700, go); } };
          air.append(b);
        });
        stage.append(tally, air);
      }, done);
    },
    fill: function (c, done) {
      rounds(c.n, function (n, go) {
        ask(tx('ضَعْ ' + V.some(n, 'apple') + ' فِي السَّلَّة (' + num(n) + ')', 'Put ' + n + (n > 1 ? ' apples' : ' apple') + ' in the basket'), EN ? 0 : ['ضَعِ التُّفَّاحَ فِي السَّلَّة', numWord(n)]);
        var k = 0, tally = h('div', 'tally', [num(0)]), box = h('button', 'crate'), it = range(1, n + 2).map(function () { var b = h('button', 'drag', [img(W.apple)]); b.setAttribute('aria-label', name(W.apple)); return b; });
        box.setAttribute('aria-label', tx('السلة', 'basket')); stage.append(tally, box, h('div', 'tray', it));
        drags(it, [box], function () { return k < n; }, function (e) { e.remove(); box.append(img(W.apple, false)); k++; tally.textContent = num(k); say(numWord(k), false); if (k === n) { box.dataset.full = 1; wait(1500, go); } });
      }, done);
    },
    add: function (c, done) {
      rounds([0, 1, 2], function (r, go) {
        var s = 2 + Math.floor(Math.random() * (c.max - 1)), a = 1 + Math.floor(Math.random() * (s - 1)), b = s - a, w = mix(words('apple strawberry orange ball star'))[0];
        ask(tx('كَمِ الْمَجْمُوع؟', 'How many altogether?'), (EN ? [numWord(a), 'and ' + b] : [numWord(a), 'زَائِد', numWord(b)]).concat([tx('كَمِ الْمَجْمُوع؟', 'How many altogether?')]));
        stage.append(h('div', 'heap', [heap(w, a), h('b', '', ['+']), heap(w, b)])); choose(s, c.max, go);
      }, done);
    },
    take: function (c, done) {
      rounds([0, 1, 2], function (r, go) {
        var a = 2 + Math.floor(Math.random() * (c.max - 1)), b = 1 + Math.floor(Math.random() * (a - 1)), k = 0;
        ask(tx('طَيِّرْ ' + V.some(b, 'sparrow') + ' (' + num(b) + ')', 'Let ' + b + (b > 1 ? ' birds' : ' bird') + ' fly away'), EN ? 0 : ['طَيِّرِ الْعَصَافِير', numWord(b)]);
        var g = h('div', 'in', range(1, a).map(function () { var x = h('button', '', [img(W.sparrow)]); x.setAttribute('aria-label', name(W.sparrow)); x.onclick = function () { if (k >= b || x.disabled) return; x.disabled = true; x.className = 'away'; k++; pop(); say(numWord(k), false); if (k === b) wait(1000, function () { stage.querySelector('.ask').textContent = tx('كَمْ بَقِيَ؟', 'How many are left?'); say(tx('كَمْ بَقِيَ؟', 'How many are left?')); choose(a - b, c.max, go); }); }; return x; }));
        g.classList.add('birds'); stage.append(h('div', 'heap', [g]));
      }, done);
    },
    pattern: function (c, done) {
      rounds([0, 1, 2], function (r, go) {
        var p = mix(c.w).slice(0, 3), form = c.hard || r === 2 ? mix([[0, 1, 2], [0, 0, 1], [0, 1, 1]])[0] : [0, 1], seq = range(0, c.hard ? 5 : 4).map(function (i) { return p[form[i % form.length]]; }), ans = p[form[seq.length % form.length]];
        ask(tx('مَاذَا يَأْتِي بَعْدَ ذَلِك؟', 'What comes next?')); var hole = h('div', 'pic drop'), ok = false;
        stage.append(h('div', 'strip', seq.map(function (w) { return card(w); }).concat([hole])));
        stage.append(h('div', 'grid g3', mix(p).map(function (w) { var b = card(w, 'button'); b.onclick = function () { if (ok) return; if (w !== ans) return nope(b); ok = true; ding(); hole.append(img(w)); hole.classList.add('full', 'hop'); say(spk(w), false); wait(1400, go); }; return b; })));
      }, done);
    }
  };
  function heap(w, n) { var d = h('div', 'in dots' + (n > 9 ? ' many' : '')); for (var i = 0; i < n; i++) d.append(img(w, false)); d.setAttribute('role', 'img'); d.setAttribute('aria-label', num(n)); return d; }
  function choose(right, max, go) {
    var near = mix(uniqNums([right - 1, right + 1, right + 2, right - 2]).filter(function (x) { return x >= 0 && x <= Math.max(max, 3); })).slice(0, 2), ok = false;
    stage.append(h('div', 'nums', mix([right].concat(near)).map(function (n) { var b = h('button', 'pic', [h('span', 'numeral', [num(n)])]); b.setAttribute('aria-label', numWord(n)); b.onclick = function () { if (ok) return; if (n !== right) { nope(b); say(numWord(n), false); return; } ok = true; ding(); b.classList.add('yes', 'hop'); say(numWord(n), false); wait(1400, go); }; return b; })));
  }
  function baskets(two, text, spoken, done, byLetter) {
    ask(text, byLetter ? spoken : [text].concat(spoken));
    var list = mix(two[0].w.map(function (w) { return [w, 0]; }).concat(two[1].w.map(function (w) { return [w, 1]; }))), i = 0, hold = h('div', 'one');
    var bs = two.map(function (b, n) { var x = h('button', 'basket', [h('span', 'tag', b.tag), h('span', 'in')]); x.n = n; x.setAttribute('aria-label', b.label); return x; });
    stage.append(hold, h('div', 'baskets', bs));
    (function next() {
      if (i >= list.length) return wait(700, done);
      var w = list[i][0], n = list[i][1], d = card(w, 'button', 'drag'); i++; d.word = w; hold.replaceChildren(d); if (i > 1) say(spk(w), false);
      drags([d], bs, function (e, p) { return p.n === n; }, function (e, p) { p.lastChild.append(img(w, false)); say(byLetter ? [spk(w), two[n].label] : spk(w), false); hold.replaceChildren(); wait(750, next); });
    })();
  }
  function board(list, done) {
    var open = [], left = list.length / 2, busy = false, g = h('div', 'grid g3');
    if (list.length > 6) { g.className = 'grid'; g.style.gridTemplateColumns = 'repeat(' + (innerWidth > innerHeight ? 4 : 3) + ',minmax(0,1fr))'; g.style.maxWidth = '560px'; }
    list.forEach(function (o, i) {
      var b = h('button', 'flip', [h('span', '', [h('div', 'pic back', [img(W.gift, false)]), o.el()])]); b.setAttribute('aria-label', tx('كارت', 'card') + ' ' + num(i + 1));
      b.onclick = function () {
        if (busy || b.classList.contains('up')) return; b.classList.add('up'); pop(); say(o.said, false); open.push([o, b]);
        if (open.length < 2) return; busy = true; var a = open[0], z = open[1]; open = [];
        if (a[0].id === z[0].id) wait(500, function () { ding(); [a, z].forEach(function (x) { x[1].querySelector('.face').classList.add('yes'); }); busy = false; if (!--left) wait(1100, done); });
        else wait(1100, function () { a[1].classList.remove('up'); z[1].classList.remove('up'); busy = false; });
      };
      g.append(b);
    });
    stage.append(g);
  }
  /* paint inside the letter; it is done when nearly all of it is coloured */
  function tracer(text, done) {
    var c = h('canvas', 'trace'), S = 480, ok = false; c.width = c.height = S; c.setAttribute('role', 'img'); c.setAttribute('aria-label', text); stage.append(c);
    var x = c.getContext('2d'), mask = document.createElement('canvas'), ink = document.createElement('canvas'); [mask, ink].forEach(function (k) { k.width = k.height = S; });
    var font = function (z) { return '700 ' + z + 'px ' + (/[A-Za-z]/.test(text) || EN ? 'Arial, sans-serif' : '"Kanz Naskh", "Noto Naskh Arabic", serif'); }, pts = [], total = 0, R = 30, pen = null;
    function prep() {
      var m = mask.getContext('2d'); m.clearRect(0, 0, S, S); m.font = font(300); var b = m.measureText(text), w = b.actualBoundingBoxLeft + b.actualBoundingBoxRight, hh = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent, z = 300 * Math.min(350 / w, 350 / hh);
      m.font = font(z); b = m.measureText(text); m.textAlign = 'left'; m.direction = 'ltr'; b = m.measureText(text);
      var ox = S / 2 - (b.actualBoundingBoxRight - b.actualBoundingBoxLeft) / 2, oy = S / 2 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2;
      m.fillStyle = m.strokeStyle = '#000'; m.lineJoin = m.lineCap = 'round'; m.lineWidth = 26; m.fillText(text, ox, oy); m.strokeText(text, ox, oy);
      var d = m.getImageData(0, 0, S, S).data; pts = []; for (var py = 4; py < S; py += 8) for (var px = 4; px < S; px += 8) if (d[(py * S + px) * 4 + 3] > 128) pts.push([px, py, 0]); total = pts.length; draw();
    }
    function draw() { x.clearRect(0, 0, S, S); x.globalAlpha = .16; x.drawImage(mask, 0, 0); x.globalAlpha = 1; var t = document.createElement('canvas'); t.width = t.height = S; var k = t.getContext('2d'); k.drawImage(ink, 0, 0); k.globalCompositeOperation = 'destination-in'; k.drawImage(mask, 0, 0); x.drawImage(t, 0, 0); }
    function dab(a, b) { var k = ink.getContext('2d'); k.strokeStyle = '#ff7a6b'; k.lineWidth = R * 2; k.lineCap = 'round'; k.beginPath(); k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); k.stroke(); var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10)); for (var i = 0; i <= n; i++) { var cx = a[0] + (b[0] - a[0]) * i / n, cy = a[1] + (b[1] - a[1]) * i / n; pts.forEach(function (p) { if (!p[2] && Math.hypot(p[0] - cx, p[1] - cy) < R) p[2] = 1; }); } draw(); }
    function at(ev) { var r = c.getBoundingClientRect(); return [(ev.clientX - r.left) * S / r.width, (ev.clientY - r.top) * S / r.height]; }
    c.onpointerdown = function (ev) { if (ok) return; try { c.setPointerCapture(ev.pointerId); } catch (e) {} pen = at(ev); dab(pen, pen); check(); };
    c.onpointermove = function (ev) { if (!pen || ok) return; var p = at(ev); dab(pen, p); pen = p; check(); };
    c.onpointerup = c.onpointercancel = function () { pen = null; };
    function check() { if (ok || pts.filter(function (p) { return p[2]; }).length < total * .86) return; ok = true; pen = null; var k = ink.getContext('2d'); k.fillStyle = '#2f9e5b'; k.fillRect(0, 0, S, S); draw(); done(); }
    prep(); if (document.fonts && document.fonts.load) document.fonts.load(font(40), text).then(function () { if (!pen && !pts.some(function (p) { return p[2]; })) prep(); }, function () {});
  }

  /* ---------- the trip itself ---------- */
  function party() { for (var i = 0; i < 26; i++) { var b = h('i', 'bit'); b.style.left = Math.random() * 100 + '%'; b.style.background = ['#ffc93c', '#ff7a6b', '#4aa3e0', '#48b07a', '#9068cf'][i % 5]; b.style.animationDelay = Math.random() * .7 + 's'; over.append(b); } }
  function curtain(kids) { over.replaceChildren.apply(over, kids); over.hidden = false; party(); }
  function bar(at, n) {
    top.replaceChildren(round('home', tx('خروج', 'Home'), leave), h('div', 'steps', range(0, n - 1).map(function (i) { return h('i', i < at ? 'on' : i === at ? 'now' : ''); })), round('say', tx('اسمع تاني', 'Say it again'), function () { quiet(); if (last) say(last); }, 'say'));
    top.lastChild.hidden = !canSay();
  }
  var SUBJ = { ar: 'arabic', en: 'english', ma: 'math', me: 'math_en', dis: 'discovery', rel: 'religion' };
  function leave() { location.href = HOME + '#/g/' + kg + '/' + SUBJ[sub]; }
  var trip = null;
  function play(i) {
    turnId++; quiet(); over.hidden = true; stage.className = ''; stage.replaceChildren(); scrollTo(0, 0);
    if (i >= trip.stops.length) return finish();
    bar(i, trip.stops.length); var s = trip.stops[i];
    G[s[0]](s[1], function () {
      turnId++; stage.replaceChildren(); bar(i + 1, trip.stops.length); cheer(); var p = praise(), n = h('button', 'big pulse', [tx('هَيَّا نُكْمِل', 'Next game')]); n.onclick = function () { play(i + 1); };
      curtain([mascot(), h('h2', '', [p]), n]); say(p, false); n.focus({ preventScroll: true });
    });
  }
  function finish() {
    var st = read('faheem-stickers', {}); st[lid] = trip.cover.pic || trip.cover.k; write('faheem-stickers', st);
    var same = D.ORDER.filter(function (x) { return x.indexOf(kg + '-' + sub + '-') === 0; }), nx = same[same.indexOf(lid) + 1]; write('faheem-last', { l: nx || lid, v: 0, t: 1 });
    bar(trip.stops.length, trip.stops.length); var gift = card(W.gift, 'button', 'stk'); gift.style.background = 'none'; gift.style.boxShadow = 'none'; gift.classList.add('hop');
    var t = h('h2', '', [tx('اِفْتَحِ الْهَدِيَّة!', 'Open the gift!')]);
    gift.onclick = function () {
      gift.onclick = null; cheer(); party(); t.textContent = tx('مُلْصَقٌ جَدِيدٌ فِي أَلْبُومِك', 'A new sticker for your album'); say([spk(trip.cover), t.textContent], false); gift.replaceChildren(img(trip.cover));
      var a = h('a', 'big plain', [tx('ألبومي', 'My album')]); a.href = '?album=' + kg; var links = [a]; if (nx) { var n = h('a', 'big', [tx('الرحلة الجاية', 'Next trip')]); n.href = '?lesson=' + nx; links.unshift(n); } var b = h('button', 'big plain', [tx('العب تاني', 'Play again')]); b.onclick = function () { play(0); }; links.push(b); over.append(h('div', 'links', links));
    };
    curtain([t, gift]); say(t.textContent);
  }
  function title(id, then) {     /* the lesson's name for the grown-up, from the site's own index */
    var s = document.createElement('script'); s.src = '../../content/catalog.js'; s.onload = function () { try { window.CATALOG.forEach(function (st) { st.grades.forEach(function (g) { g.subjects.forEach(function (sb) { sb.lessons.forEach(function (l) { if (l.id === id) then(l.title.replace(/<[^>]*>/g, '')); }); }); }); }); } catch (e) {} }; document.head.append(s);
  }
  function start() {
    trip = plan(); window.__trip = trip; stage.className = 'start'; write('faheem-last', { l: lid, v: 0, t: 1 });
    top.replaceChildren(round('home', tx('خروج', 'Home'), leave));
    var ICON = { look: 'eye', find: 'glasses', shade: 'umbrella', memory: 'star', puzzle: 'blocks', sort: 'box', letters: 'book', order: 'train', trace: 'pen', count: 'apple', pop: 'balloon', fill: 'bucket', add: 'gift', take: 'sparrow', pairs: 'star', pattern: 'rainbow' };
    var t = h('h1', ''), g = h('button', 'go', [svg('<path d="M7 4l13 8-13 8z"/>')]); g.setAttribute('aria-label', tx('ابدأ اللعب', 'Start')); g.onclick = function () { tone([523, 784]); play(0); };
    var grown = h('a', 'big plain', ['للأهل: الشرح والأسئلة']), al = h('a', 'big plain', [tx('ألبومي', 'My album')]); grown.href = HOME + '#/l/' + lid; al.href = '?album=' + kg; grown.dir = 'rtl';
    var pic = card(trip.cover, 'div', 'kid'); stage.append(t, pic, h('div', 'road', trip.stops.map(function (s) { return h('span', '', [img(W[ICON[s[0]]], false)]); })), g, h('div', 'links', [al, grown]));
    title(lid, function (x) { t.textContent = x; document.title = 'كنز — ' + x; });
  }
  function album(k) {
    k = k === 'kg2' ? 'kg2' : 'kg1'; kg = k; document.title = 'كنز — ألبوم الملصقات'; var st = read('faheem-stickers', {}), got = D.ORDER.filter(function (x) { return x.indexOf(k) === 0 && st[x]; }).length; stage.className = 'album';
    top.replaceChildren(round('home', 'خروج', function () { location.href = HOME + '#/g/' + k; }));
    stage.append(h('h1', '', ['ألبوم الملصقات']), h('div', 'tabs', [['kg1', 'كي جي ١'], ['kg2', 'كي جي ٢']].map(function (x) { var a = h('a', x[0] === k ? 'on' : '', [x[1]]); a.href = '?album=' + x[0]; return a; })), h('p', 'ask', [got ? 'معاك ' + String(got).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) + (got > 2 && got < 11 ? ' ملصقات' : ' ملصق') : 'العب رحلة عشان تاخد أول ملصق']));
    [['ar', 'العربي'], ['ma', 'الحساب'], ['dis', 'اكتشف'], ['en', 'English'], ['me', 'Math'], ['rel', 'الدين']].forEach(function (s) {
      var ids = D.ORDER.filter(function (x) { return x.indexOf(k + '-' + s[0] + '-') === 0; });
      stage.append(h('h2', '', [s[1]]), h('div', 'page', ids.map(function (id) { var a = h('a', 'slot' + (st[id] ? ' got' : ''), [st[id] && (W[st[id]] || st[id] === 'gazelle') ? img(W[st[id]], false) : '?']); a.href = '?lesson=' + id; a.setAttribute('aria-label', st[id] ? 'ملصق' : 'رحلة لسه'); return a; })));
    });
  }
  if (q.get('album')) album(q.get('album')); else start();
})();
