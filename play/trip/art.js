/* Kanz — drawn pictures for words the photo library does not hold.
 * Every drawing is original, 200 x 200, transparent, no text inside.
 * KANZ_ART[key] is a data: address, so it is used exactly like a photo. */
(function (g) {
  var K = '#3a2b4f', SK = '#f2c29b', SK2 = '#e0a77d';
  function el(n, a, c) { var s = '<' + n; for (var k in a) s += ' ' + k.replace('_', '-') + '="' + a[k] + '"'; return s + (c == null ? '/>' : '>' + c + '</' + n + '>'); }
  function p(d, f, x) { return el('path', Object.assign({ d: d, fill: f || 'none' }, x || {})); }
  function c(x, y, r, f, o) { return el('circle', Object.assign({ cx: x, cy: y, r: r, fill: f }, o || {})); }
  function e(x, y, a, b, f, o) { return el('ellipse', Object.assign({ cx: x, cy: y, rx: a, ry: b, fill: f }, o || {})); }
  function r(x, y, w, h, q, f, o) { return el('rect', Object.assign({ x: x, y: y, width: w, height: h, rx: q, fill: f }, o || {})); }
  function l(d, s, w) { return p(d, 'none', { stroke: s || K, stroke_width: w || 5, stroke_linecap: 'round', stroke_linejoin: 'round' }); }
  function grp(t, s) { return '<g transform="' + t + '">' + s + '</g>'; }

  /* ---- a person from the shoulders up ---- */
  var MOUTH = {
    smile: l('M82 112q18 16 36 0', '#8a3b3b', 5), big: p('M78 108h44q-4 24-22 24t-22-24z', '#8a3b3b') + p('M88 124q12-7 24 0-4 8-12 8t-12-8z', '#ee7f86'),
    sad: l('M84 122q16-14 32 0', '#8a3b3b', 5), angry: l('M84 120h32', '#8a3b3b', 6), scared: e(100, 119, 9, 12, '#8a3b3b')
  };
  function face(o) {
    var br = { sad: 'M72 74l16-7M128 74l-16-7', angry: 'M70 66l19 9M130 66l-19 9', scared: 'M70 66q8-9 18-4M130 66q-8-9-18-4' }[o.mood];
    var ey = o.mood === 'scared' ? c(80, 88, 10, '#fff') + c(120, 88, 10, '#fff') + c(80, 88, 4.5, K) + c(120, 88, 4.5, K) : c(80, 88, 6, K) + c(120, 88, 6, K) + c(82, 86, 2, '#fff') + c(122, 86, 2, '#fff');
    return e(54, 92, 8, 11, SK2) + e(146, 92, 8, 11, SK2) + c(100, 90, 47, o.skin || SK) + ey + (br ? l(br, K, 5) : '') + c(68, 106, 8, '#f39a8f', { opacity: .55 }) + c(132, 106, 8, '#f39a8f', { opacity: .55 }) +
      MOUTH[{ happy: 'big', sad: 'sad', angry: 'angry', scared: 'scared' }[o.mood] || 'smile'] + (o.mood === 'sad' ? p('M74 98q-7 11 0 14 7-3 0-14z', '#6ec1ee') : '');
  }
  function body(col) { return p('M30 200q2-52 48-56h44q46 4 48 56z', col); }
  var HAIR = {
    short: function (h) { return p('M52 88q-6-52 48-52t48 52q-8-24-28-28-34 8-56-2-8 10-12 30z', h); },
    long: function (h) { return p('M46 144q-14-108 54-108t54 108q-14 4-22-2 12-52-4-80-34 4-56-4-20 36-6 84-10 6-20 2z', h); },
    tails: function (h) { return c(40, 86, 19, h) + c(160, 86, 19, h) + p('M52 84q-2-48 48-48t48 48q-20-26-48-26t-48 26z', h) + c(50, 74, 6, '#ff6f91') + c(150, 74, 6, '#ff6f91'); },
    bald: function (h) { return p('M54 100q-14-26 2-42 2 14-2 42zM146 100q14-26-2-42-2 14 2 42z', h); },
    scarf: function (h) { return p('M100 28q62 0 58 74 0 40-30 58H72q-30-18-30-58-4-74 58-74zM100 48q-42 0-42 44t42 46 42-46-42-44z', h, { fill_rule: 'evenodd' }); }
  };
  function person(o) {
    var back = o.hairStyle === 'long' ? HAIR.long(o.hair) : '';
    return back + body(o.top) + r(86, 126, 28, 26, 8, SK2) + (o.under || '') + face(o) + (o.hairStyle && o.hairStyle !== 'long' ? HAIR[o.hairStyle](o.hair) : o.hairStyle === 'long' ? p('M52 84q-2-48 48-48t48 48q-14-24-34-26-24 14-62 26z', o.hair) : '') + (o.over || '');
  }
  var stubble = p('M56 104q4 38 44 38t44-38q-6 14-18 12-12-10-26-4-14-6-26 4-12 2-18-12z', '#ececec') + MOUTH.smile;
  var glasses = l('M66 88h0M94 88h12', K, 4) + c(80, 88, 13, 'none', { stroke: K, stroke_width: 4 }) + c(120, 88, 13, 'none', { stroke: K, stroke_width: 4 });

  /* ---- a whole child for wudu and prayer steps ---- */
  var W = '#7cc8f0';
  function drops(list) { return list.map(function (q) { return p('M' + q[0] + ' ' + q[1] + 'q-7 11 0 14 7-3 0-14z', W); }).join(''); }
  function head(x, y, s) { return grp('translate(' + (x - 100 * s) + ' ' + (y - 90 * s) + ') scale(' + s + ')', face({}) + HAIR.short('#4a2f22')); }
  function hand(x, y, rot) { return grp('translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')', r(-12, 0, 24, 50, 10, '#4fa3e0') + e(0, -8, 14, 16, SK) + e(-15, -6, 5, 9, SK)); }
  var tap = r(20, 30, 22, 24, 5, '#b8c2cc') + r(20, 40, 70, 14, 7, '#cfd8df') + r(76, 40, 16, 30, 6, '#b8c2cc') + r(24, 18, 14, 16, 4, '#ff7a6b');
  var stream = r(80, 72, 9, 44, 4, W);
  var mat = p('M14 176h172l8 14H6z', '#c0503f') + p('M30 180h140', 'none', { stroke: '#f4c86a', stroke_width: 3 });

  /* ---- a tree dressed for each season ---- */
  function tree(col, extra) { return p('M90 190q6-40 2-74h18q-4 34 4 74z', '#8a5a3b') + c(70, 86, 34, col) + c(130, 86, 34, col) + c(100, 58, 38, col) + c(100, 96, 34, col) + (extra || ''); }
  function dots(col, rad) { return [[66, 70], [92, 44], [118, 60], [140, 88], [84, 96], [110, 104], [58, 96]].map(function (q) { return c(q[0], q[1], rad, col); }).join(''); }
  function flake(x, y) { return l('M' + (x - 7) + ' ' + y + 'h14M' + x + ' ' + (y - 7) + 'v14M' + (x - 5) + ' ' + (y - 5) + 'l10 10M' + (x + 5) + ' ' + (y - 5) + 'l-10 10', '#8fc9ef', 3); }
  var sunny = c(162, 34, 20, '#ffc93c') + l('M162 4v-2M190 34h4M142 14l-3-3M182 14l3-3M162 62v4', '#ffc93c', 5);
  function blob(col, light) { return p('M100 22c34-6 40 22 62 38s10 44 14 66-30 22-50 40-44 4-62-6-46-6-42-36-8-42 14-62 32-34 64-40z', col) + e(76, 66, 16, 9, light, { transform: 'rotate(-32 76 66)' }); }
  function coin(t) { return c(100, 100, 74, '#d9a32b') + c(100, 100, 66, '#f7cf5c') + c(100, 100, 54, 'none', { stroke: '#d9a32b', stroke_width: 5 }) + p('M100 62l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z', '#d9a32b'); }

  var A = {
    mother: person({ top: '#e0608a', hairStyle: 'scarf', hair: '#c94f7c' }),
    father: person({ top: '#3f7fbf', hairStyle: 'short', hair: '#3b2a20', over: p('M80 104q20-12 40 0-8 7-20 2-12 5-20-2z', '#3b2a20') }),
    boy: person({ top: '#35a77c', hairStyle: 'short', hair: '#4a2f22', mood: '' }),
    girl: person({ top: '#ffb23f', hairStyle: 'tails', hair: '#5a3424' }),
    baby: person({ top: '#a9dcf5', over: l('M96 40q-6-16 8-16 8 4 0 10', '#5a3424', 5) + c(100, 114, 13, '#ff8fab') + c(100, 114, 6, '#fff') }),
    grandpa: person({ top: '#7b8a99', hairStyle: 'bald', hair: '#ececec', over: stubble + glasses }),
    grandma: person({ top: '#8d6cc0', hairStyle: 'scarf', hair: '#f1ead9', over: glasses }),
    happy: person({ top: '#ffc23d', hairStyle: 'short', hair: '#4a2f22', mood: 'happy' }),
    sad: person({ top: '#6ea8dc', hairStyle: 'short', hair: '#4a2f22', mood: 'sad' }),
    angry: person({ top: '#e2574c', hairStyle: 'short', hair: '#4a2f22', mood: 'angry', skin: '#f3a98d' }),
    scared: person({ top: '#9a86d6', hairStyle: 'short', hair: '#4a2f22', mood: 'scared' }),
    doctor: person({ top: '#ffffff', hairStyle: 'short', hair: '#3b2a20', under: p('M78 146l22 34 22-34z', '#7fc4e8'), over: l('M72 150q-2 34 20 34M128 150q2 20-6 26', '#4a5568', 5) + c(94, 184, 8, '#4a5568') + r(88, 30, 24, 24, 6, '#fff') + p('M97 34h6v6h6v6h-6v6h-6v-6h-6v-6h6z', '#e2574c') }).replace('fill="#ffffff"', 'fill="#eef4f8"'),
    teacher: person({ top: '#2f9e8f', hairStyle: 'scarf', hair: '#f0b84a', over: glasses + r(140, 146, 44, 34, 4, '#c0503f') + r(145, 150, 34, 26, 2, '#fff') }),
    farmer: person({ top: '#5a9e4b', over: e(100, 50, 70, 13, '#e3b45c') + p('M64 50q4-34 36-34t36 34z', '#edc777') + r(64, 42, 72, 8, 3, '#b5752e') + l('M176 196V120M164 122v18q12 10 24 0v-18M176 120v18', '#8a5a3b', 6) }),
    police: person({ top: '#2c4a7c', over: p('M48 56q8-30 52-30t52 30q-50-12-104 0z', '#223a63') + p('M54 60q46-14 92 0l-6 9q-40-10-80 0z', '#111d33') + p('M100 32l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z', '#f7cf5c') + c(64, 168, 7, '#f7cf5c') }),
    firefighter: person({ top: '#d8452e', over: p('M44 64q-4-46 56-46t56 46l10 8q-66-14-132 0z', '#e2574c') + p('M100 22q18 10 14 32h-28q-4-22 14-32z', '#f7cf5c') + r(30, 172, 140, 9, 0, '#f7e25c') }),
    chef: person({ top: '#f4f7fa', over: r(62, 34, 76, 26, 4, '#fff', { stroke: '#d5dee6', stroke_width: 3 }) + p('M62 40q-22-10-10-26 12-10 22-2 8-14 26-14t26 14q10-8 22 2 12 16-10 26z', '#fff', { stroke: '#d5dee6', stroke_width: 3 }) + p('M84 150l16 12 16-12v20l-16-8-16 8z', '#e2574c') }),
    pilot: person({ top: '#27456f', over: p('M50 56q4-32 50-32t50 32z', '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + p('M50 54h100l-6 14q-44-10-88 0z', '#14233c') + p('M74 44q26-8 52 0-12 8-26 6-14 2-26-6z', '#f7cf5c') + p('M92 150h16l-4 34h-8z', '#111') }),

    eye: p('M12 100q88-84 176 0-88 84-176 0z', '#fff', { stroke: K, stroke_width: 6 }) + c(100, 100, 36, '#7a4b2b') + c(100, 100, 18, '#1d1420') + c(112, 86, 9, '#fff') + l('M30 62l-12-14M62 40l-7-17M100 32V13M138 40l7-17M170 62l12-14', K, 6),
    nose: p('M104 24q-8 60-40 98-14 26 12 32 12 14 28 8 18 6 30-8 26-8 8-34-30-34-26-96z', SK) + l('M104 24q-8 60-40 98-14 26 12 32 12 14 28 8 18 6 30-8 26-8 8-34', SK2, 6) + e(86, 146, 8, 5, '#8d5a43') + e(120, 146, 8, 5, '#8d5a43'),
    mouth: p('M16 92q44-44 84-20 40-24 84 20-34 70-84 70T16 92z', '#d9505f') + p('M34 94q66-20 132 0-24 44-66 44T34 94z', '#7a1f2d') + p('M46 91q54-12 108 0-4 16-54 16T46 91z', '#fff') + e(100, 130, 30, 11, '#f0838c'),
    hand: r(58, 34, 22, 80, 11, SK) + r(82, 20, 22, 92, 11, SK) + r(106, 28, 22, 84, 11, SK) + r(130, 48, 20, 66, 10, SK) + p('M58 92h92v44q0 46-46 46-30 0-46-34L28 112q-6-16 10-16 8 0 20 16z', SK) + l('M80 92v14M105 92v14M129 92v14', SK2, 4),
    foot: p('M64 12h48v76q6 26 44 38 26 10 22 34H70q-16-6-12-40z', SK) + [[172, 146, 13], [154, 134, 9], [140, 127, 8], [128, 121, 7]].map(function (q) { return c(q[0], q[1], q[2], SK); }).join('') + r(66, 158, 114, 10, 5, SK2) + p('M64 12h48v18H64z', '#4fa3e0'),
    molar: p('M100 44q40-26 58 4 14 34-10 66-6 60-24 58-12-4-12-40-12-10-24 0 0 36-12 40-18 2-24-58-24-32-10-66 18-30 58-4z', '#fff', { stroke: '#cfd8e6', stroke_width: 6 }) + c(80, 84, 5, K) + c(120, 84, 5, K) + l('M86 100q14 12 28 0', K, 5),

    shirt: p('M66 26l34 14 34-14 50 34-22 36-16-9v91H54V87l-16 9-22-36z', '#3f9fdc') + p('M78 30q22 26 44 0l-10-6q-12 8-24 0z', '#fff') + r(54, 108, 92, 16, 0, '#fff', { opacity: .85 }) + r(54, 136, 92, 16, 0, '#fff', { opacity: .85 }),
    trousers: p('M52 18h96l12 164h-44l-16-104-16 104H40z', '#3f5f9e') + r(52, 18, 96, 16, 3, '#2c447a') + c(100, 26, 5, '#f7cf5c') + l('M100 34v26M66 40q-2 14-10 18M134 40q2 14 10 18', '#2c447a', 4),
    dress: p('M74 18l10 14q16 10 32 0l10-14 14 8-8 52 36 98q-68 24-136 0l36-98-8-52z', '#ee5f92') + r(64, 76, 72, 12, 5, '#ffd1e0') + [[70, 130], [100, 118], [130, 130], [84, 158], [118, 158]].map(function (q) { return c(q[0], q[1], 7, '#fff'); }).join(''),

    toothbrush: grp('rotate(-38 100 100)', r(4, 92, 192, 17, 8, '#38a9d6') + r(134, 64, 52, 30, 4, '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + r(134, 64, 17, 30, 3, '#8fd6f2') + r(168, 64, 18, 30, 3, '#8fd6f2') + p('M136 66q8-22 26-12 20-10 22 10z', '#7be0c0')),
    towel: r(24, 26, 152, 12, 6, '#a9784f') + p('M46 30h108v136H46z', '#ff9d6c') + r(46, 126, 108, 10, 0, '#fff') + r(46, 144, 108, 7, 0, '#fff') + l('M54 168v12M72 168v12M90 168v12M108 168v12M126 168v12M144 168v12', '#ff9d6c', 6),
    comb: r(16, 56, 168, 34, 12, '#9a5fd0') + Array.apply(0, Array(11)).map(function (_, i) { return r(22 + i * 14.6, 82, 8, 62, 4, '#9a5fd0'); }).join(''),
    broom: grp('rotate(28 100 100)', r(94, 0, 12, 124, 6, '#a9784f') + p('M74 116h52l18 74H56z', '#edc05c') + r(72, 112, 56, 16, 5, '#e2574c') + l('M78 136l-6 48M92 136l-2 50M108 136l2 50M122 136l6 48', '#c9973a', 4)),
    bin: p('M46 58h108l-12 126H58z', '#48b07a') + r(36, 40, 128, 20, 8, '#2f8f5e') + r(82, 26, 36, 16, 7, '#2f8f5e') + l('M76 82l5 78M100 82v78M124 82l-5 78', '#2f8f5e', 7),
    tap: grp('translate(8 14)', tap.replace(/#ff7a6b/g, '#ff7a6b')) + grp('translate(8 14)', stream) + drops([[92, 144], [112, 136], [76, 138]]) + p('M40 164h120q-6 26-30 26H70q-24 0-30-26z', '#fff', { stroke: '#cfd8df', stroke_width: 4 }),
    spoon: grp('rotate(38 100 100)', e(100, 44, 27, 38, '#cfd6de') + e(100, 42, 18, 27, '#e8edf2') + r(93, 78, 14, 114, 7, '#cfd6de')),
    plate: e(100, 108, 92, 66, '#dfe7ee') + e(100, 102, 92, 64, '#fff', { stroke: '#cfd8df', stroke_width: 4 }) + e(100, 102, 60, 40, '#f3f7fa', { stroke: '#7cc8f0', stroke_width: 5 }),

    rainbow: ['#e8504a', '#ff9f3f', '#ffd84a', '#5fbf5b', '#4aa3e0', '#9068cf'].map(function (q, i) { return p('M' + (20 + i * 11) + ' 146a' + (80 - i * 11) + ' ' + (80 - i * 11) + ' 0 0 1 ' + (160 - i * 22) + ' 0', 'none', { stroke: q, stroke_width: 12 }); }).join('') + [[38, 150], [162, 150]].map(function (q) { return c(q[0] - 16, q[1] + 4, 16, '#dcebf5') + c(q[0] + 14, q[1] + 4, 16, '#dcebf5') + c(q[0], q[1] - 6, 19, '#e9f3fa'); }).join(''),
    rain: c(62, 74, 32, '#a9bccb') + c(138, 78, 30, '#a9bccb') + c(100, 58, 40, '#bccbd8') + r(36, 72, 128, 34, 17, '#a9bccb') + drops([[52, 118], [84, 122], [116, 118], [148, 122], [68, 154], [100, 158], [132, 154]].map(function (q) { return q; })),
    earth: c(100, 100, 82, '#4aa3e0') + p('M52 44q28-18 44 4-4 24-26 26-8 22-26 16-16-24 8-46zM112 74q34-10 52 12 2 34-22 58-24-10-20-34-22-12-10-36zM66 128q24 0 26 22-10 20-22 12-14-16-4-34z', '#62b866') + p('M40 60q20-34 58-36', 'none', { stroke: '#fff', stroke_width: 6, opacity: .5, stroke_linecap: 'round' }),
    spring: tree('#74c465', dots('#ff8fb4', 8) + dots('#fff', 3)), summer: tree('#3f9b4c', dots('#f08a24', 9) + sunny),
    autumn: tree('#e08a35', dots('#c4552b', 8) + p('M30 176q10-12 18 0-8 10-18 0zM144 182q10-12 18 0-8 10-18 0zM58 188q8-10 16 0-8 8-16 0z', '#d5702e')),
    winter: p('M90 190q6-40 2-74h18q-4 34 4 74z', '#8a6a55') + l('M100 124V44M98 112L58 70M102 104l42-38M100 78L78 46M100 74l22-32M74 86H50M130 78l26 4', '#8a6a55', 8) + flake(34, 40) + flake(164, 40) + flake(40, 130) + flake(160, 126) + flake(100, 22) + e(100, 190, 74, 9, '#dcebf5'),

    guitar: grp('rotate(36 100 100)', p('M100 92q34-4 34 22-4 12 6 22 6 48-40 48t-40-48q10-10 6-22 0-26 34-22z', '#d9843b') + c(100, 126, 13, '#5b341c') + r(93, 6, 14, 116, 3, '#6e4224') + r(88, 0, 24, 22, 5, '#5b341c') + r(82, 150, 36, 7, 3, '#5b341c') + l('M97 20v132M103 20v132', '#f3e6cf', 1.6)),
    flute: grp('rotate(-32 100 100)', r(2, 88, 196, 24, 12, '#c98a48') + r(14, 88, 9, 24, 0, '#8a5a2b') + r(176, 88, 9, 24, 0, '#8a5a2b') + [54, 80, 104, 126, 148].map(function (x) { return c(x, 98, 6, '#4a2c14'); }).join('')) + l('M150 158q-2-18 14-22v30', K, 5) + c(146, 160, 8, K) + c(158, 166, 8, K),
    piano: r(12, 34, 176, 126, 10, '#33303f') + r(24, 84, 152, 64, 3, '#fff') + l('M43 86v60M62 86v60M81 86v60M100 86v60M119 86v60M138 86v60M157 86v60', '#c4c9d1', 2.5) + [37, 56, 94, 113, 132].map(function (x) { return r(x, 84, 12, 38, 2, '#33303f'); }).join('') + r(30, 48, 140, 20, 4, '#4b475c') + r(24, 158, 12, 28, 3, '#33303f') + r(164, 158, 12, 28, 3, '#33303f'),
    sandcastle: p('M10 184q90-26 180 0z', '#e6bf77') + r(48, 96, 104, 82, 0, '#f0cf8e') + r(30, 78, 36, 100, 0, '#e8c27a') + r(134, 78, 36, 100, 0, '#e8c27a') + p('M26 78l22-34 22 34zM130 78l22-34 22 34z', '#d8a85a') + p('M48 96V82h14v8h12v-8h14v8h24v-8h14v8h12v-8h14v14z', '#f0cf8e') + p('M84 178v-34q16-22 32 0v34z', '#a9783c') + l('M48 44V22', '#8a5a2b', 4) + p('M50 20l24 9-24 9z', '#e2574c'),
    shell: p('M100 178q-22 0-24-16Q14 132 20 78 40 26 100 24q60 2 80 54 6 54-56 84-2 16-24 16z', '#ffb8a0') + l('M100 164V34M92 160Q60 96 66 40M108 160q32-64 26-120M84 158Q36 108 36 62M116 158q48-50 48-96', '#ef8a72', 5),
    coin: coin(),
    balloon: p('M100 144q-56-34-52-78Q54 14 100 14t52 52q4 44-52 78z', '#ec4b5c') + p('M92 142h16l6 12H86z', '#c93a4a') + e(78, 52, 10, 18, '#fff', { opacity: .55, transform: 'rotate(24 78 52)' }) + l('M100 154q14 12 0 22t2 20', '#8b93a0', 3),
    potato: p('M48 56Q92 14 144 48t26 84q-22 44-78 38T30 122q-6-40 18-66z', '#d3a266') + [[76, 76], [118, 66], [140, 104], [94, 118], [62, 112], [118, 142]].map(function (q) { return e(q[0], q[1], 6, 3.5, '#a87840'); }).join(''),
    pepper: p('M100 56q18-18 40-6 32 18 20 74-10 50-34 54-14-2-26-2t-26 2q-24-4-34-54-12-56 20-74 22-12 40 6z', '#e8443c') + l('M100 58v112M72 58q-14 54 2 112M128 58q14 54-2 112', '#c22f2c', 4) + p('M92 58q0-26-14-34l14-10q18 14 18 44z', '#4c9a48') + e(66, 86, 7, 18, '#fff', { opacity: .45 }),
    lettuce: c(60, 110, 38, '#6fbf4d') + c(140, 110, 38, '#6fbf4d') + c(100, 72, 44, '#7fcf58') + c(76, 144, 34, '#7fcf58') + c(126, 144, 34, '#6fbf4d') + c(100, 112, 46, '#a4e07a') + l('M100 156V84M100 122l-24-18M100 110l22-20M100 138l28-14M100 146l-30-10', '#e4f7cf', 5),
    eggplant: p('M118 58q36 22 40 66-2 58-56 62-54-2-58-54 2-36 36-48 14-6 20-22z', '#5d3a86') + p('M96 64q10-26 30-30l8-20 14 6-6 20q8 14-2 30-22-10-44-6z', '#4c9a48') + e(70, 126, 9, 22, '#fff', { opacity: .35, transform: 'rotate(14 70 126)' }),
    yogurt: p('M44 66h112l-14 116H58z', '#fff', { stroke: '#cfd8df', stroke_width: 4 }) + e(100, 64, 60, 15, '#eef4f8', { stroke: '#cfd8df', stroke_width: 4 }) + p('M56 62q18-26 44-12 30-18 44 12-44 16-88 0z', '#fff') + p('M50 104h100l-6 44H56z', '#4aa3e0') + c(100, 126, 14, '#ec4b5c') + p('M92 114q8-12 16 0z', '#4c9a48'),
    bus: r(10, 46, 180, 104, 18, '#ffc23d') + r(10, 110, 180, 12, 0, '#33303f') + [24, 62, 100].map(function (x) { return r(x, 62, 32, 34, 6, '#bfe6f7'); }).join('') + r(140, 62, 40, 78, 6, '#bfe6f7') + l('M160 62v78', '#ffc23d', 5) + c(52, 152, 22, '#33303f') + c(52, 152, 9, '#cfd8df') + c(146, 152, 22, '#33303f') + c(146, 152, 9, '#cfd8df') + r(182, 122, 10, 14, 4, '#ff7a6b'),
    lantern: c(100, 20, 11, 'none', { stroke: '#c9973a', stroke_width: 6 }) + p('M100 30q32 8 38 36H62q6-28 38-36z', '#d9a32b') + p('M58 66h84l-12 84H70z', '#e2574c') + p('M86 66h28l-4 84H90z', '#ffd84a') + p('M58 66l12 84h7l-8-84zM142 66l-12 84h-7l8-84z', '#4aa3e0') + r(52, 60, 96, 11, 5, '#c9973a') + r(62, 146, 76, 12, 5, '#c9973a') + p('M72 158h56l12 24H60z', '#d9a32b') + c(100, 112, 12, '#fff', { opacity: .8 }),
    rug: p('M50 14h100v172H50z', '#2f8f7a') + r(60, 24, 80, 152, 0, 'none', { stroke: '#f4c86a', stroke_width: 5 }) + p('M72 164V84q0-26 28-42 28 16 28 42v80z', '#c0503f', { stroke: '#f4c86a', stroke_width: 4 }) + p('M100 74l9 12-9 12-9-12z', '#f4c86a') + l('M54 8v6M70 8v6M86 8v6M102 8v6M118 8v6M134 8v6M146 8v6M54 186v7M70 186v7M86 186v7M102 186v7M118 186v7M134 186v7M146 186v7', '#f4c86a', 4),

    w_hands: tap + stream + hand(74, 138, 22) + hand(108, 138, -22) + drops([[70, 96], [104, 94], [90, 100]]),
    w_mouth: head(112, 88, .95) + p('M36 128q18 26 44 4l12-10-6-8q-26 14-50 14z', SK) + r(8, 126, 38, 24, 10, '#4fa3e0') + drops([[92, 116], [104, 126], [80, 130]]),
    w_nose: head(108, 96, .95) + grp('translate(0 -14)', p('M34 128q18 26 48 0l22-16-6-9q-30 20-64 25z', SK) + r(6, 126, 38, 24, 10, '#4fa3e0')) + drops([[116, 104], [98, 112]]) + e(108, 101, 6, 5, SK2),
    w_face: head(100, 88, 1) + e(50, 104, 15, 24, SK, { stroke: SK2, stroke_width: 3 }) + e(150, 104, 15, 24, SK, { stroke: SK2, stroke_width: 3 }) + r(30, 122, 28, 66, 12, '#4fa3e0') + r(142, 122, 28, 66, 12, '#4fa3e0') + drops([[72, 60], [100, 46], [128, 60], [84, 132], [116, 132], [100, 142]]),
    w_arms: tap + stream + grp('rotate(-14 100 140)', r(60, 116, 128, 30, 15, SK) + e(56, 131, 20, 17, SK) + r(160, 110, 40, 42, 8, '#4fa3e0')) + grp('rotate(26 120 160)', e(112, 152, 22, 13, SK, { stroke: SK2, stroke_width: 3 }) + r(112, 158, 26, 40, 10, '#4fa3e0')) + drops([[84, 158], [104, 172], [72, 168]]),
    w_head: head(100, 104, .95) + e(76, 60, 24, 12, SK, { transform: 'rotate(-20 76 60)', stroke: SK2, stroke_width: 3 }) + e(124, 60, 24, 12, SK, { transform: 'rotate(20 124 60)', stroke: SK2, stroke_width: 3 }) + l('M52 68Q18 96 30 150', '#4fa3e0', 22) + l('M148 68q34 28 22 82', '#4fa3e0', 22) + drops([[62, 30], [100, 24], [138, 30]]),
    w_feet: tap + stream + grp('translate(18 74) scale(.62)', p('M64 12h48v76q6 26 44 38 26 10 22 34H70q-16-6-12-40z', SK) + c(172, 146, 13, SK) + c(154, 134, 9, SK) + c(140, 127, 8, SK) + p('M64 0h48v30H64z', '#4fa3e0')) + drops([[92, 120], [112, 130], [132, 142]]),
    p_takbir: mat + r(74, 88, 52, 92, 18, '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + l('M78 104L56 74M122 104l22-30', '#fff', 17) + c(54, 66, 9, SK) + c(146, 66, 9, SK) + head(100, 56, .52) + e(88, 180, 12, 6, SK2) + e(112, 180, 12, 6, SK2),
    p_stand: mat + r(74, 88, 52, 92, 18, '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + l('M80 106q4 18 20 18t20-18', '#e6edf2', 15) + c(96, 123, 9, SK) + c(107, 121, 9, SK) + head(100, 56, .52) + e(88, 180, 12, 6, SK2) + e(112, 180, 12, 6, SK2),
    p_ruku: mat + p('M128 92h22v88h-26z', '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + r(56, 74, 94, 34, 16, '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + l('M72 100l44 34', '#e6edf2', 13) + c(120, 138, 8, SK) + grp('translate(38 92) rotate(-62)', head(0, 0, .46)) + e(136, 180, 14, 6, SK2),
    p_sujud: mat + p('M70 168q8-44 58-58 32 0 32 58z', '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + l('M88 142l-24 30', '#e6edf2', 14) + c(60, 174, 8, SK) + grp('translate(46 148) rotate(-118)', head(0, 0, .44)) + e(158, 172, 15, 7, SK2),
    p_sit: mat + p('M62 176q-4-26 28-30h34q30 6 24 30z', '#e6edf2') + r(74, 84, 50, 76, 18, '#fff', { stroke: '#cfd8df', stroke_width: 3 }) + l('M82 102l-6 44M118 102l6 44', '#e6edf2', 13) + c(78, 152, 8, SK) + c(124, 152, 8, SK) + head(99, 54, .52) + e(146, 172, 13, 7, SK2),

    red: blob('#e23b3b', '#f58a8a'), blue: blob('#2f74d6', '#86b4f2'), yellow: blob('#ffcf2e', '#ffeb9c'), green: blob('#35a853', '#8fdca3'), orange_c: blob('#f5872a', '#ffc18a'), pink: blob('#f473a5', '#fdc3d9'), purple: blob('#8450c9', '#c2a2ec'), brown: blob('#8a5a34', '#c79c78'), black: blob('#2b2832', '#6d6879'),
    s_circle: c(100, 100, 80, '#ff7a59'), s_square: r(26, 26, 148, 148, 10, '#4aa3e0'), s_triangle: p('M100 24l84 146H16z', '#48b07a', { stroke: '#48b07a', stroke_width: 10, stroke_linejoin: 'round' }), s_rect: r(12, 48, 176, 104, 10, '#9068cf'),
    s_star: p('M100 14l26 56 60 7-45 41 12 60-53-30-53 30 12-60-45-41 60-7z', '#ffc23d', { stroke: '#ffc23d', stroke_width: 8, stroke_linejoin: 'round' }), s_heart: p('M100 178Q12 118 22 64 34 20 74 26q18 4 26 26 8-22 26-26 40-6 52 38 10 54-78 114z', '#ec4b7a'), s_oval: e(100, 100, 88, 58, '#2fb3a5'), s_diamond: p('M100 14l66 86-66 86-66-86z', '#f08a24')
  };
  var out = {};
  for (var k in A) out[k] = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' + A[k] + '</svg>');
  g.KANZ_ART = out;
})(typeof window !== 'undefined' ? window : globalThis);
