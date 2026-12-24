/* Kanz — وضع اللعب (picture-only play mode) pilot data.
 *
 * A lesson names WORDS, never picture files. Every picture comes from the word
 * library in wordlib.js, keyed by the word itself, so a word is generated once
 * and every lesson that needs it shows the same picture. A word the library
 * does not hold is a hard error at load (see KANZ_WORD), never a blank tile,
 * never a substitute.
 *
 * Round rule: one big letter as the question, three picture choices below, one
 * right answer, two wrong ones. Inside a letter lesson every picture starts
 * with the same letter, so the wrong choices are words from other lessons.
 * There is no off-lesson filler, so the round is exactly as long as the
 * lesson's honest questions and the star bar follows it.
 *
 * Words per lesson come from the lesson's own printed pages; the letter above
 * the grid is the book's own letterform (img/letters/).
 */
(function (g) {
  var L = (g.KANZ_PLAY_LESSONS = g.KANZ_PLAY_LESSONS || []);

  /* a choice: the word, and whether it is the answer. The picture and the
     label both come from the library entry for that word. */
  function W(word, ok) {
    var e = g.KANZ_WORD(word);
    return { word: word, label: word, img: e.file, ok: !!ok };
  }

  /* ---------- kg1-ar-17  حرف الباء ---------- */
  L.push({
    id: 'kg1-ar-17',
    letter: 'ب',
    title: 'حرف الباء ( ب )',
    lesson: '../l/kg1-ar-17/',
    questions: [
      { kind: 'letter', glyphImg: 'img/letters/ba-big.png', glyphH: 50, choices: [
        W('برتقال', true), W('موز'), W('قرد')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ba-big.png', glyphH: 50, choices: [
        W('بطيخ', true), W('نحلة'), W('فأر')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ba-big.png', glyphH: 50, choices: [
        W('باب', true), W('حوت'), W('ماعز')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ba-big.png', glyphH: 50, choices: [
        W('بطة', true), W('حمامة'), W('حصان')
      ]}
    ]
  });

  /* ---------- kg1-ar-19  حرف الميم ---------- */
  L.push({
    id: 'kg1-ar-19',
    letter: 'م',
    title: 'حرف الميم ( م )',
    lesson: '../l/kg1-ar-19/',
    questions: [
      { kind: 'letter', glyphImg: 'img/letters/mim-big.png', glyphH: 58, choices: [
        W('مفتاح', true), W('نحلة'), W('بطة')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/mim-big.png', glyphH: 58, choices: [
        W('مركب', true), W('جبن'), W('قرد')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/mim-big.png', glyphH: 58, choices: [
        W('ماعز', true), W('برتقال'), W('حصان')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/mim-big.png', glyphH: 58, choices: [
        W('موز', true), W('فأر'), W('بقرة')
      ]}
    ]
  });

  /* ---------- kg1-ar-21  حرف الحاء ---------- */
  L.push({
    id: 'kg1-ar-21',
    letter: 'ح',
    title: 'حرف الحاء ( ح )',
    lesson: '../l/kg1-ar-21/',
    questions: [
      { kind: 'letter', glyphImg: 'img/letters/ha-big.png', glyphH: 58, choices: [
        W('حمامة', true), W('بطة'), W('فأر')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ha-big.png', glyphH: 58, choices: [
        W('حوت', true), W('جبن'), W('موز')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/ha-big.png', glyphH: 58, choices: [
        W('حصان', true), W('برتقال'), W('مركب')
      ]},
      /* ح has only three clean printed words on its own pages, so the fourth
         question matches a picture instead of using the letter. The prompt is
         the library picture of قرد, a word the pool page prints. */
      { kind: 'match', promptWord: 'قرد', choices: [
        W('قرد', true), W('بقرة'), W('مركب')
      ]}
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
