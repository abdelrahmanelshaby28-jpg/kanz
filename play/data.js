/* Kanz — وضع اللعب (picture-only play mode) pilot data.
 *
 * Three KG1 Arabic lessons. Every picture on screen is a crop of the printed
 * KG1 Arabic book page that the lesson's own page label cites, stored under
 * play/img/<folder>/. Nothing is drawn or borrowed from another printing.
 *
 * Folder map (printed page -> folder):
 *   kg1-ar-17 (حرف الباء, printed p.38-39) -> img/kg1-ar-17, img/kg1-ar-17b
 *   kg1-ar-19 (حرف الميم, printed p.43-44) -> img/kg1-ar-19, img/kg1-ar-19b
 *   kg1-ar-21 (حرف الحاء, printed p.48-49) -> img/kg1-ar-21, img/kg1-ar-21b
 *   letters                                -> img/letters (the lesson's own big letter)
 *   pool: printed p.20 (kg1-ar-12 رابعًا الاستعداد للكتابة) -> img/pool
 *
 * Round rule: one big symbol as the question, three picture choices below, one
 * right answer, two wrong ones. Inside a letter lesson every picture starts
 * with the same letter, so the wrong choices are always pictures from other
 * lessons' pages. Every question is answerable from a picture printed on a
 * lesson page; there is no off-lesson filler, so the round is exactly as long
 * as the lesson's honest questions and the star bar follows it (four stars
 * here, not five).
 */
(function (g) {
  var L = (g.KANZ_PLAY_LESSONS = g.KANZ_PLAY_LESSONS || []);

  /* ---------- shared pool pictures (printed page 20) ---------- */
  var P = 'img/pool/';
  var pool = {
    moz: P + 'bananas.webp',      /* موز      */
    qird: P + 'monkey.webp',      /* قرد      */
    nahl: P + 'bee.webp',         /* نحلة     */
    jubn: P + 'cheese.webp',      /* جبن      */
    fa2r: P + 'mouse.webp',       /* فأر      */
    qamh: P + 'wheat.webp',       /* قمح      */
    batta: P + 'duck.webp'        /* بطة      */
  };
  var cow = 'img/kg1-ar-21/cow.webp';        /* بقرة  */
  var dove = 'img/kg1-ar-21b/dove.webp';     /* حمامة */
  var horse = 'img/kg1-ar-21b/horse.webp';   /* حصان  */

  /* ---------- kg1-ar-17  حرف الباء ---------- */
  var B = 'img/kg1-ar-17/', B2 = 'img/kg1-ar-17b/';
  L.push({
    id: 'kg1-ar-17',
    title: 'حرف الباء ( ب )',
    lesson: '../l/kg1-ar-17/',
    questions: [
      { kind: 'letter', glyphImg: 'img/letters/ba.webp', glyphH: 50, choices: [
        { img: B + 'orange.webp', ok: true, label: 'برتقال' },
        { img: pool.moz, label: 'موز' },
        { img: pool.qird, label: 'قرد' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ba.webp', glyphH: 50, choices: [
        { img: B + 'watermelon.webp', ok: true, label: 'بطيخ' },
        { img: pool.nahl, label: 'نحلة' },
        { img: pool.jubn, label: 'جبن' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ba.webp', glyphH: 50, choices: [
        { img: B + 'door.webp', ok: true, label: 'باب' },
        { img: pool.fa2r, label: 'فأر' },
        { img: pool.qamh, label: 'قمح' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ba.webp', glyphH: 50, choices: [
        { img: B2 + 'duck.webp', ok: true, label: 'بطة' },
        { img: dove, label: 'حمامة' },
        { img: horse, label: 'حصان' }
      ]}
    ]
  });

  /* ---------- kg1-ar-19  حرف الميم ---------- */
  var M = 'img/kg1-ar-19/', M2 = 'img/kg1-ar-19b/';
  L.push({
    id: 'kg1-ar-19',
    title: 'حرف الميم ( م )',
    lesson: '../l/kg1-ar-19/',
    questions: [
      { kind: 'letter', glyphImg: 'img/letters/mim.webp', glyphH: 58, choices: [
        { img: M + 'key.webp', ok: true, label: 'مفتاح' },
        { img: pool.nahl, label: 'نحلة' },
        { img: pool.batta, label: 'بطة' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/mim.webp', glyphH: 58, choices: [
        { img: M + 'boat.webp', ok: true, label: 'مركب' },
        { img: pool.jubn, label: 'جبن' },
        { img: dove, label: 'حمامة' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/mim.webp', glyphH: 58, choices: [
        { img: M2 + 'goat.webp', ok: true, label: 'ماعز' },
        { img: B + 'orange.webp', label: 'برتقال' },
        { img: horse, label: 'حصان' }
      ]},
      /* موز: the bananas printed on the م lesson's own second page (p.44) */
      { kind: 'letter', glyphImg: 'img/letters/mim.webp', glyphH: 58, choices: [
        { img: M2 + 'bananas.webp', ok: true, label: 'موز' },
        { img: pool.fa2r, label: 'فأر' },
        { img: cow, label: 'بقرة' }
      ]}
    ]
  });

  /* ---------- kg1-ar-21  حرف الحاء ---------- */
  var H = 'img/kg1-ar-21/';
  L.push({
    id: 'kg1-ar-21',
    title: 'حرف الحاء ( ح )',
    lesson: '../l/kg1-ar-21/',
    questions: [
      { kind: 'letter', glyphImg: 'img/letters/ha.webp', glyphH: 58, choices: [
        { img: dove, ok: true, label: 'حمامة' },
        { img: pool.nahl, label: 'نحلة' },
        { img: pool.batta, label: 'بطة' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ha.webp', glyphH: 58, choices: [
        { img: H + 'whale.webp', ok: true, label: 'حوت' },
        { img: pool.jubn, label: 'جبن' },
        { img: pool.qamh, label: 'قمح' }
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ha.webp', glyphH: 58, choices: [
        { img: horse, ok: true, label: 'حصان' },
        { img: pool.fa2r, label: 'فأر' },
        { img: B + 'orange.webp', label: 'برتقال' }
      ]},
      /* ح has only three clean printed words on its own pages, so the fourth
         question is a picture-matching one (same picture, no letter needed),
         using a picture printed on the pool page whose word does not start
         with ح. A fifth would need another picture printed on p48-49 that is
         not one of the three; بقرة is printed there, so that option stays open. */
      { kind: 'match', promptImg: pool.qird, choices: [
        { img: pool.qird, ok: true, label: 'قرد' },
        { img: cow, label: 'بقرة' },
        { img: M + 'boat.webp', label: 'مركب' }
      ]}
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
