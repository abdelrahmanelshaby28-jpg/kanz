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
      { kind: 'letter', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('برتقال', true), W('موز'), W('قرد')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطيخ', true), W('نحلة'), W('فأر')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('باب', true), W('حوت'), W('ماعز')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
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
      { kind: 'letter', glyphImg: 'img/letters/meem-big.png', glyphH: 58, choices: [
        W('مفتاح', true), W('نحلة'), W('بطة')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/meem-big.png', glyphH: 58, choices: [
        W('مركب', true), W('جبن'), W('قرد')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/meem-big.png', glyphH: 58, choices: [
        W('ماعز', true), W('برتقال'), W('حصان')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/meem-big.png', glyphH: 58, choices: [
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
      { kind: 'letter', glyphImg: 'img/letters/hah-big.png', glyphH: 58, choices: [
        W('حمامة', true), W('بطة'), W('فأر')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/hah-big.png', glyphH: 58, choices: [
        W('حوت', true), W('جبن'), W('موز')
      ]},
      { kind: 'letter', glyphImg: 'img/letters/hah-big.png', glyphH: 58, choices: [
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

  /* ---------- kg1-ar-1  الوعي البصري والصوتي ومهارات الإدراك ---------- */
  L.push({
    id: 'kg1-ar-1',
    letter: '',
    title: 'الوعي البصري والصوتي ومهارات الإدراك',
    lesson: '../l/kg1-ar-1/',
    questions: [
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فيل', true), W('تفاحة'), W('قطة')
      ]},
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تفاحة', true), W('أسد'), W('قلم')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('عصفور'), W('فراولة')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسد', true), W('قبعة'), W('مسطرة')
      ]}
    ]
  });


  /* ---------- kg1-ar-12  الاستعداد للكتابة والتمهيد لتعلم الحروف ---------- */
  L.push({
    id: 'kg1-ar-12',
    letter: '',
    title: 'الاستعداد للكتابة والتمهيد لتعلم الحروف',
    lesson: '../l/kg1-ar-12/',
    questions: [
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فأر', true), W('موز'), W('جبن')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نحلة', true), W('قرد'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('جبن'), W('فأر')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جبن', true), W('نحلة'), W('قرد')
      ]}
    ]
  });


  /* ---------- kg1-ar-14  الدرس الأول: هذا أنا ---------- */
  L.push({
    id: 'kg1-ar-14',
    letter: '',
    title: 'الدرس الأول: هذا أنا',
    lesson: '../l/kg1-ar-14/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مفتاح', true), W('كرة'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كرة', true), W('لوحة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ل', glyphImg: 'img/letters/lam-big.png', glyphH: 50, choices: [
        W('لوحة', true), W('سرير'), W('كتب')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثلاجة', true), W('مفتاح'), W('كرة')
      ]}
    ]
  });


  /* ---------- kg1-ar-15  حرف الألف ( أ ) ---------- */
  L.push({
    id: 'kg1-ar-15',
    letter: '',
    title: 'حرف الألف ( أ )',
    lesson: '../l/kg1-ar-15/',
    questions: [
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أذن', true), W('فأس'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'إ', glyphImg: 'img/letters/alef_hamza-big.png', glyphH: 50, choices: [
        W('إبريق', true), W('دراجة'), W('قطار')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أناناس', true), W('سيارة'), W('فأس')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسد', true), W('قطار'), W('دراجة')
      ]}
    ]
  });


  /* ---------- kg1-ar-18  الدرس الثالث: إخوتي وألعابي ---------- */
  L.push({
    id: 'kg1-ar-18',
    letter: '',
    title: 'الدرس الثالث: إخوتي وألعابي',
    lesson: '../l/kg1-ar-18/',
    questions: [
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كرة', true), W('قبعة'), W('مرآة')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كعكة', true), W('قبعة'), W('قلم')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كتاب', true), W('مرآة'), W('قلم')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('مكعبات'), W('مرآة')
      ]}
    ]
  });


  /* ---------- kg1-ar-13  قصة الاستماع: أسرتي الحبيبة ----------
     Only three of this lesson's words can be pictured (حليب، سرير، تفاحة), so it
     gets one honest round instead of three padded ones. */
  L.push({
    id: 'kg1-ar-13',
    letter: '',
    title: 'قصة الاستماع: أسرتي الحبيبة',
    lesson: '../l/kg1-ar-13/',
    questions: [
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حليب', true), W('سرير'), W('تفاحة')
      ]}
    ]
  });


  /* ---------- kg1-ar-23  حرف الجيم ( ج ) ---------- */
  L.push({
    id: 'kg1-ar-23',
    letter: '',
    title: 'حرف الجيم ( ج )',
    lesson: '../l/kg1-ar-23/',
    questions: [
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جمل', true), W('غزال'), W('حمار')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جزر', true), W('برج'), W('نجم')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جرس', true), W('ثلج'), W('دلو')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جبل', true), W('غزال'), W('دلو')
      ]}
    ]
  });


  /* ---------- kg1-ar-25  حرف الدال ( د ) ---------- */
  L.push({
    id: 'kg1-ar-25',
    letter: '',
    title: 'حرف الدال ( د )',
    lesson: '../l/kg1-ar-25/',
    questions: [
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دلو', true), W('ورد'), W('جرس')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('ديك', true), W('ورد'), W('حمار')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دب', true), W('جرس'), W('نجم')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دجاجة', true), W('ورد'), W('جمل')
      ]}
    ]
  });


  /* ---------- kg1-ar-27  قصة الاستماع: رحلة أرنوب في الطبيعة ---------- */
  L.push({
    id: 'kg1-ar-27',
    letter: '',
    title: 'قصة الاستماع: رحلة أرنوب في الطبيعة',
    lesson: '../l/kg1-ar-27/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قمر', true), W('شمس'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('زهرة'), W('حمامة')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زهرة', true), W('قمر'), W('شمس')
      ]}
    ]
  });


  /* ---------- kg1-ar-28  الزهور والألوان ---------- */
  L.push({
    id: 'kg1-ar-28',
    letter: '',
    title: 'الزهور والألوان',
    lesson: '../l/kg1-ar-28/',
    questions: [
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زهرة', true), W('شجرة'), W('نخلة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('نخلة'), W('بذرة')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نخلة', true), W('زهرة'), W('شجرة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بذرة', true), W('زهرة'), W('نخلة')
      ]}
    ]
  });


  /* ---------- kg1-ar-29  حرف الخاء ( خ ) ---------- */
  L.push({
    id: 'kg1-ar-29',
    letter: '',
    title: 'حرف الخاء ( خ )',
    lesson: '../l/kg1-ar-29/',
    questions: [
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خروف', true), W('نجم'), W('ورد')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('جرس'), W('حمار')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خوخ', true), W('دلو'), W('برج')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خبز', true), W('غزال'), W('ثلج')
      ]}
    ]
  });


  /* ---------- kg1-ar-30  الدرس الثاني: أشجار خضراء ---------- */
  L.push({
    id: 'kg1-ar-30',
    letter: '',
    title: 'الدرس الثاني: أشجار خضراء',
    lesson: '../l/kg1-ar-30/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('ساق'), W('جذر')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('ساق', true), W('جذر'), W('بذرة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جذر', true), W('شجرة'), W('ساق')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بذرة', true), W('جذر'), W('شجرة')
      ]}
    ]
  });


  /* ---------- kg1-ar-31  حرف التاء ( ت ) ---------- */
  L.push({
    id: 'kg1-ar-31',
    letter: '',
    title: 'حرف التاء ( ت )',
    lesson: '../l/kg1-ar-31/',
    questions: [
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تاج', true), W('نجم'), W('ورد')
      ]},
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تمر', true), W('جرس'), W('حمار')
      ]},
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تمساح', true), W('دلو'), W('برج')
      ]}
    ]
  });


  /* ---------- kg1-ar-33  حرف اللام ( ل ) ---------- */
  L.push({
    id: 'kg1-ar-33',
    letter: '',
    title: 'حرف اللام ( ل )',
    lesson: '../l/kg1-ar-33/',
    questions: [
      { kind: 'letter', letter: 'ل', glyphImg: 'img/letters/lam-big.png', glyphH: 50, choices: [
        W('لوز', true), W('كوب'), W('ثلج')
      ]},
      { kind: 'letter', letter: 'ل', glyphImg: 'img/letters/lam-big.png', glyphH: 50, choices: [
        W('ليمون', true), W('جبل'), W('كوب')
      ]}
    
    ]
  });

  /* ---------- kg1-ar-45  حرف الفاء ( ف ) ---------- */
  L.push({
    id: 'kg1-ar-45',
    letter: '',
    title: 'حرف الفاء ( ف )',
    lesson: '../l/kg1-ar-45/',
    questions: [
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فيل', true), W('جمل'), W('موز')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فراولة', true), W('قطة'), W('باب')
      ]}
    ]
  });


  /* ---------- kg1-ar-47  حرف الكاف ( ك ) ---------- */
  L.push({
    id: 'kg1-ar-47',
    letter: '',
    title: 'حرف الكاف ( ك )',
    lesson: '../l/kg1-ar-47/',
    questions: [
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كتاب', true), W('شمس'), W('تاج')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كرة', true), W('حوت'), W('دلو')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كوب', true), W('نحلة'), W('جبل')
      ]}
    ]
  });


  /* ---------- kg1-ar-49  حرف القاف ( ق ) ---------- */
  L.push({
    id: 'kg1-ar-49',
    letter: '',
    title: 'حرف القاف ( ق )',
    lesson: '../l/kg1-ar-49/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('تفاحة'), W('حمار')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قبعة', true), W('سرير'), W('نجم')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قرد', true), W('خبز'), W('دب')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قمر', true), W('فيل'), W('لوز')
      ]}
    ]
  });


  /* ---------- kg1-ar-55  حرف الشين ( ش ) ---------- */
  L.push({
    id: 'kg1-ar-55',
    letter: '',
    title: 'حرف الشين ( ش )',
    lesson: '../l/kg1-ar-55/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('كوب'), W('قمر')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('خروف'), W('برتقال')
      ]}
    ]
  });


  /* ---------- kg1-ar-20  الدرس الرابع: بيتي الجميل ---------- */
  L.push({
    id: 'kg1-ar-20',
    letter: '',
    title: 'الدرس الرابع: بيتي الجميل',
    lesson: '../l/kg1-ar-20/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سرير', true), W('ثلاجة'), W('مفتاح')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سيارة', true), W('مفتاح'), W('ثلاجة')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثلاجة', true), W('سرير'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مفتاح', true), W('سيارة'), W('سرير')
      ]}
    ]
  });


  /* ---------- kg1-ar-40  أنا أعبر وأنا تعلمت (الوحدة الثالثة) ---------- */
  L.push({
    id: 'kg1-ar-40',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت (الوحدة الثالثة)',
    lesson: '../l/kg1-ar-40/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('زهرة'), W('نخلة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('خبز'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زهرة', true), W('شمس'), W('خبز')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نخلة', true), W('شجرة'), W('خبز')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خبز', true), W('شمس'), W('شجرة')
      ]}
    ]
  });


  /* ---------- kg1-ar-43  حرف الراء ( ر ) ---------- */
  L.push({
    id: 'kg1-ar-43',
    letter: '',
    title: 'حرف الراء ( ر )',
    lesson: '../l/kg1-ar-43/',
    questions: [
      { kind: 'letter', letter: 'ر', glyphImg: 'img/letters/reh-big.png', glyphH: 50, choices: [
        W('رمانة', true), W('جزر'), W('شجرة')
      ]},
      { kind: 'letter', letter: 'ر', glyphImg: 'img/letters/reh-big.png', glyphH: 50, choices: [
        W('ريشة', true), W('برج'), W('جزر')
      ]}
    ]
  });


  /* ---------- kg1-ar-64  حرف الزاي ( ز ) ---------- */
  L.push({
    id: 'kg1-ar-64',
    letter: '',
    title: 'حرف الزاي ( ز )',
    lesson: '../l/kg1-ar-64/',
    questions: [
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زهرة', true), W('جزر'), W('خبز')
      ]}
    ]
  });


  /* ---------- kg1-ar-2  الحروف (أ – ب – ت – ث) ---------- */
  L.push({
    id: 'kg1-ar-2',
    letter: '',
    title: 'الحروف (أ – ب – ت – ث)',
    lesson: '../l/kg1-ar-2/',
    questions: [
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أناناس', true), W('فيل'), W('كرة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('باب', true), W('كرة'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بقرة', true), W('إبريق'), W('جمل')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسد', true), W('حليب'), W('ديك')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطة', true), W('ديك'), W('تمر')
      ]}
    ]
  });

  /* ---------- kg1-ar-3  الحروف (ج – ح – خ) ---------- */
  L.push({
    id: 'kg1-ar-3',
    letter: '',
    title: 'الحروف (ج – ح – خ)',
    lesson: '../l/kg1-ar-3/',
    questions: [
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جمل', true), W('فيل'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حصان', true), W('مسطرة'), W('أذن')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('ثلاجة'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خروف', true), W('قطار'), W('ثلج')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جرس', true), W('نجم'), W('تاج')
      ]}
    ]
  });

  /* ---------- kg1-ar-4  الحروف (د – ذ – ر – ز) ---------- */
  L.push({
    id: 'kg1-ar-4',
    letter: '',
    title: 'الحروف (د – ذ – ر – ز)',
    lesson: '../l/kg1-ar-4/',
    questions: [
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دجاجة', true), W('فيل'), W('كرة')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دراجة', true), W('مسطرة'), W('فأس')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زهرة', true), W('أذن'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ر', glyphImg: 'img/letters/reh-big.png', glyphH: 50, choices: [
        W('رمانة', true), W('مرآة'), W('نجم')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('ديك', true), W('برج'), W('تاج')
      ]}
    ]
  });

  /* ---------- kg1-ar-5  الحروف (س – ش – ص – ض) ---------- */
  L.push({
    id: 'kg1-ar-5',
    letter: '',
    title: 'الحروف (س – ش – ص – ض)',
    lesson: '../l/kg1-ar-5/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سيارة', true), W('فيل'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('مسطرة'), W('فأس')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سرير', true), W('أذن'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('مرآة'), W('نجم')
      ]}
    ]
  });

  /* ---------- kg1-ar-6  الحروف (ط – ظ – ع – غ) ---------- */
  L.push({
    id: 'kg1-ar-6',
    letter: '',
    title: 'الحروف (ط – ظ – ع – غ)',
    lesson: '../l/kg1-ar-6/',
    questions: [
      { kind: 'letter', letter: 'غ', glyphImg: 'img/letters/ghain-big.png', glyphH: 50, choices: [
        W('غزال', true), W('فيل'), W('كرة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عصفور', true), W('زهرة'), W('فأس')
      ]}
    ]
  });

  /* ---------- kg1-ar-7  الحروف (ف – ق – ك – ل) ---------- */
  L.push({
    id: 'kg1-ar-7',
    letter: '',
    title: 'الحروف (ف – ق – ك – ل)',
    lesson: '../l/kg1-ar-7/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطة', true), W('أسد'), W('ثلاجة')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فأر', true), W('مكعبات'), W('قطار')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قرد', true), W('دراجة'), W('نجم')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كرة', true), W('جزر'), W('ورد')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فراولة', true), W('دجاجة'), W('تمساح')
      ]}
    ]
  });

  /* ---------- kg1-ar-8  الحروف (م – ن – هـ – و – ي) ---------- */
  L.push({
    id: 'kg1-ar-8',
    letter: '',
    title: 'الحروف (م – ن – هـ – و – ي)',
    lesson: '../l/kg1-ar-8/',
    questions: [
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نحلة', true), W('قطة'), W('كرة')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نخلة', true), W('زهرة'), W('فأس')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('إبريق'), W('جمل')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مفتاح', true), W('حليب'), W('دلو')
      ]}
    ]
  });

  /* ---------- kg1-ar-9  الحروف المتشابهة (ب – ت – ث – ن – ي) ---------- */
  L.push({
    id: 'kg1-ar-9',
    letter: '',
    title: 'الحروف المتشابهة (ب – ت – ث – ن – ي)',
    lesson: '../l/kg1-ar-9/',
    questions: [
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نحلة', true), W('فيل'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نخلة', true), W('مسطرة'), W('أذن')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('باب', true), W('أذن'), W('مرآة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بقرة', true), W('كعكة'), W('نجم')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطة', true), W('جزر'), W('خيار')
      ]}
    ]
  });

  /* ---------- kg1-ar-10  مراجعة الحروف وترتيبها ---------- */
  L.push({
    id: 'kg1-ar-10',
    letter: '',
    title: 'مراجعة الحروف وترتيبها',
    lesson: '../l/kg1-ar-10/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قرد', true), W('فراولة'), W('ثلاجة')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('لوحة'), W('دراجة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جمل', true), W('إبريق'), W('حليب')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حصان', true), W('كتاب'), W('دجاجة')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خروف', true), W('دلو'), W('لوز')
      ]}
    ]
  });

  /* ---------- kg1-ar-42  أنا أغسل يدي ---------- */
  L.push({
    id: 'kg1-ar-42',
    letter: '',
    title: 'أنا أغسل يدي',
    lesson: '../l/kg1-ar-42/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('برج', true), W('قطة'), W('كرة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جزر', true), W('مسطرة'), W('أذن')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('ثلاجة'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'ر', glyphImg: 'img/letters/reh-big.png', glyphH: 50, choices: [
        W('ريشة', true), W('قطار'), W('نجم')
      ]}
    ]
  });

  /* ---------- kg1-ar-44  أسناني نظيفة ---------- */
  L.push({
    id: 'kg1-ar-44',
    letter: '',
    title: 'أسناني نظيفة',
    lesson: '../l/kg1-ar-44/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('فيل'), W('كتب')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فراولة', true), W('لوحة'), W('دراجة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عصفور', true), W('إبريق'), W('حليب')
      ]}
    ]
  });

  /* ---------- kg1-ar-46  ملابسي نظيفة ومرتبة ---------- */
  L.push({
    id: 'kg1-ar-46',
    letter: '',
    title: 'ملابسي نظيفة ومرتبة',
    lesson: '../l/kg1-ar-46/',
    questions: [
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('ديك', true), W('فيل'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كتاب', true), W('مسطرة'), W('إبريق')
      ]}
    ]
  });

  /* ---------- kg1-ar-48  حجرتي نظيفة ---------- */
  L.push({
    id: 'kg1-ar-48',
    letter: '',
    title: 'حجرتي نظيفة',
    lesson: '../l/kg1-ar-48/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('فيل'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قبعة', true), W('سرير'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'إ', glyphImg: 'img/letters/alef_hamza-big.png', glyphH: 50, choices: [
        W('إبريق', true), W('دراجة'), W('حمار')
      ]}
    ]
  });

  /* ---------- kg1-ar-60  الطيور ---------- */
  L.push({
    id: 'kg1-ar-60',
    letter: '',
    title: 'الطيور',
    lesson: '../l/kg1-ar-60/',
    questions: [
            { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطة', true), W('قطة'), W('سرير')
      ]},
            { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دجاجة', true), W('أذن'), W('كتاب')
      ]},
            { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حمامة', true), W('كعكة'), W('ثلج')
      ]}
    
    ]
  });

  /* ---------- kg1-ar-66  أسمع ---------- */
  L.push({
    id: 'kg1-ar-66',
    letter: '',
    title: 'أسمع',
    lesson: '../l/kg1-ar-66/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('باب', true), W('قطة'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جرس', true), W('زهرة'), W('إبريق')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عصفور', true), W('فأس'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أذن', true), W('جمل'), W('ديك')
      ]}
    ]
  });


  /* ---------- kg1-ar-61  حرف الذال ( ذ ) ---------- */
  L.push({
    id: 'kg1-ar-61',
    letter: '',
    title: 'حرف الذال ( ذ )',
    lesson: '../l/kg1-ar-61/',
    questions: [
      { kind: 'letter', letter: 'ذ', glyphImg: 'img/letters/thal-big.png', glyphH: 50, choices: [
        W('ذئب', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ذ', glyphImg: 'img/letters/thal-big.png', glyphH: 50, choices: [
        W('ذرة', true), W('فراولة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg1-ar-69  حرف الصاد ( ص ) ---------- */
  L.push({
    id: 'kg1-ar-69',
    letter: '',
    title: 'حرف الصاد ( ص )',
    lesson: '../l/kg1-ar-69/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صقر', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صاروخ', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صندوق', true), W('سرير'), W('فأس')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صابون', true), W('أذن'), W('قطار')
      ]}
    ]
  });


  /* ---------- kg1-ar-71  حرف الضاد ( ض ) ---------- */
  L.push({
    id: 'kg1-ar-71',
    letter: '',
    title: 'حرف الضاد ( ض )',
    lesson: '../l/kg1-ar-71/',
    questions: [
      { kind: 'letter', letter: 'ض', glyphImg: 'img/letters/dad-big.png', glyphH: 50, choices: [
        W('ضفدع', true), W('فيل'), W('قبعة')
      ]}
    ]
  });



  /* ---------- kg1-ar-22  جدي وجدتي ---------- */
  L.push({
    id: 'kg1-ar-22',
    letter: '',
    title: 'جدي وجدتي',
    lesson: '../l/kg1-ar-22/',
    questions: [
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هدية', true), W('فيل'), W('قبعة')
      ]}
    ]
  });


  /* ---------- kg1-ar-34  البحر ---------- */
  L.push({
    id: 'kg1-ar-34',
    letter: '',
    title: 'البحر',
    lesson: '../l/kg1-ar-34/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('ماء', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سلحفاة', true), W('فراولة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سفينة', true), W('لوحة'), W('إبريق')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دلفين', true), W('أذن'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سمكة', true), W('كعكة'), W('حمار')
      ]}
    ]
  });


  /* ---------- kg1-ar-35  حرف السين ( س ) ---------- */
  L.push({
    id: 'kg1-ar-35',
    letter: '',
    title: 'حرف السين ( س )',
    lesson: '../l/kg1-ar-35/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سمكة', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سكر', true), W('فراولة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سنجاب', true), W('لوحة'), W('إبريق')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('ساعة', true), W('فأس'), W('مرآة')
      ]}
    ]
  });


  /* ---------- kg1-ar-36  أنا أزرع ---------- */
  L.push({
    id: 'kg1-ar-36',
    letter: '',
    title: 'أنا أزرع',
    lesson: '../l/kg1-ar-36/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بذرة', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('ماء', true), W('كتب'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تراب', true), W('فأس'), W('كعكة')
      ]}
    ]
  });


  /* ---------- kg1-ar-37  حرف النون ( ن ) ---------- */
  L.push({
    id: 'kg1-ar-37',
    letter: '',
    title: 'حرف النون ( ن )',
    lesson: '../l/kg1-ar-37/',
    questions: [
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نملة', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نعامة', true), W('فراولة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg1-ar-38  انظر حولك ---------- */
  L.push({
    id: 'kg1-ar-38',
    letter: '',
    title: 'انظر حولك',
    lesson: '../l/kg1-ar-38/',
    questions: [
      { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('ورد', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ر', glyphImg: 'img/letters/reh-big.png', glyphH: 50, choices: [
        W('رمل', true), W('فراولة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg1-ar-77  رحلة أرنوب في الطبيعة ---------- */
  L.push({
    id: 'kg1-ar-77',
    letter: '',
    title: 'رحلة أرنوب في الطبيعة',
    lesson: '../l/kg1-ar-77/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بذرة', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قبعة', true), W('زهرة'), W('ثلاجة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جحر', true), W('لوحة'), W('إبريق')
      ]}
    ]
  });


  /* ---------- kg1-ar-50  قاعتي نظيفة ---------- */
  L.push({
    id: 'kg1-ar-50',
    letter: '',
    title: 'قاعتي نظيفة',
    lesson: '../l/kg1-ar-50/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بيض', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('يوسفي', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('يمامة', true), W('سرير'), W('فأس')
      ]}
    ]
  });


  /* ---------- kg1-ar-52  حرف العين ( ع ) ---------- */
  L.push({
    id: 'kg1-ar-52',
    letter: '',
    title: 'حرف العين ( ع )',
    lesson: '../l/kg1-ar-52/',
    questions: [
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عربة', true), W('فيل'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عسل', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عنب', true), W('لوحة'), W('إبريق')
      ]}
    ]
  });


  /* ---------- kg1-ar-73  حرف الثاء ( ث ) ---------- */
  L.push({
    id: 'kg1-ar-73',
    letter: '',
    title: 'حرف الثاء ( ث )',
    lesson: '../l/kg1-ar-73/',
    questions: [
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثلج', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثعلب', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثوم', true), W('لوحة'), W('أناناس')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثور', true), W('إبريق'), W('مرآة')
      ]}
    ]
  });



  /* ---------- kg1-ar-51  حرف الياء ( ي ) ---------- */
  L.push({
    id: 'kg1-ar-51',
    letter: '',
    title: 'حرف الياء ( ي )',
    lesson: '../l/kg1-ar-51/',
    questions: [
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('ياسمين', true), W('مركب'), W('كلب')
      ]},
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('يقطين', true), W('ثوم'), W('غوريلا')
      ]},
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('يوسفي', true), W('مرآة'), W('كرسي')
      ]},
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('ياقوت', true), W('سرير'), W('ماعز')
      ]},
      { kind: 'letter', letter: 'ي', glyphImg: 'img/letters/yeh-big.png', glyphH: 50, choices: [
        W('يمامة', true), W('ماء'), W('وطواط')
      ]}
    ]
  });


  /* ---------- kg1-ar-54  حيوانات المزرعة ---------- */
  L.push({
    id: 'kg1-ar-54',
    letter: '',
    title: 'حيوانات المزرعة',
    lesson: '../l/kg1-ar-54/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شجرة', true), W('مركب'), W('كلب')
      ]},
      { kind: 'letter', letter: 'ر', glyphImg: 'img/letters/reh-big.png', glyphH: 50, choices: [
        W('ريشة', true), W('ثوم'), W('غوريلا')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('بطة'), W('فراولة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قرش', true), W('سرير'), W('ماعز')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مشمش', true), W('وطواط'), W('تراب')
      ]}
    ]
  });


  /* ---------- kg1-ar-56  حيوانات الغابة ---------- */
  L.push({
    id: 'kg1-ar-56',
    letter: '',
    title: 'حيوانات الغابة',
    lesson: '../l/kg1-ar-56/',
    questions: [
            { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دلو', true), W('مركب'), W('نجمة')
      ]},
            { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('فهد'), W('كرسي')
      ]},
            { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وردة', true), W('كرسي'), W('فراولة')
      ]},
            { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طاووس', true), W('فراولة'), W('زرافة')
      ]}
    
    ]
  });


  /* ---------- kg1-ar-57  حرف الواو ( و ) ---------- */
  L.push({
    id: 'kg1-ar-57',
    letter: '',
    title: 'حرف الواو ( و )',
    lesson: '../l/kg1-ar-57/',
    questions: [
      { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وسادة', true), W('مركب'), W('نجمة')
      ]},
      { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وردة', true), W('كلب'), W('محراث')
      ]},
      { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وجه', true), W('مسطرة'), W('أذن')
      ]}
    ]
  });


  /* ---------- kg1-ar-58  الكائنات البحرية ---------- */
  L.push({
    id: 'kg1-ar-58',
    letter: '',
    title: 'الكائنات البحرية',
    lesson: '../l/kg1-ar-58/',
    questions: [
            { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فهد', true), W('محراث'), W('لوحة')
      ]},
            { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هلال', true), W('لوحة'), W('شباك')
      ]},
            { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وجه', true), W('بطيخ'), W('جمل')
      ]}
    
    ]
  });


  /* ---------- kg1-ar-59  حرف الهاء ( ه ) ---------- */
  L.push({
    id: 'kg1-ar-59',
    letter: '',
    title: 'حرف الهاء ( ه )',
    lesson: '../l/kg1-ar-59/',
    questions: [
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هدية', true), W('ثلاجة'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هدهد', true), W('قطار'), W('جزر')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هرم', true), W('ليمون'), W('خوخ')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هلال', true), W('جزر'), W('ورد')
      ]}
    ]
  });


  /* ---------- kg1-ar-62  الحشرات ---------- */
  L.push({
    id: 'kg1-ar-62',
    letter: '',
    title: 'الحشرات',
    lesson: '../l/kg1-ar-62/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطيخ', true), W('مركب'), W('كلب')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نظارة', true), W('ثوم'), W('محراث')
      ]},
      { kind: 'letter', letter: 'ظ', glyphImg: 'img/letters/zah-big.png', glyphH: 50, choices: [
        W('ظرف', true), W('سرير'), W('ماعز')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عظم', true), W('ماء'), W('ياسمين')
      ]}
    ]
  });


  /* ---------- kg1-ar-63  حرف الظاء ( ظ ) ---------- */
  L.push({
    id: 'kg1-ar-63',
    letter: '',
    title: 'حرف الظاء ( ظ )',
    lesson: '../l/kg1-ar-63/',
    questions: [
      { kind: 'letter', letter: 'ظ', glyphImg: 'img/letters/zah-big.png', glyphH: 50, choices: [
        W('ظرف', true), W('مركب'), W('كلب')
      ]},
      { kind: 'letter', letter: 'ظ', glyphImg: 'img/letters/zah-big.png', glyphH: 50, choices: [
        W('ظبي', true), W('ثوم'), W('غوريلا')
      ]}
    ]
  });


  /* ---------- kg1-ar-65  أنا أعبر وأنا تعلمت (الوحدة الثانية) ---------- */
  L.push({
    id: 'kg1-ar-65',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت (الوحدة الثانية)',
    lesson: '../l/kg1-ar-65/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وردة', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هلال', true), W('سرير'), W('فأس')
      ]},
      { kind: 'letter', letter: 'ذ', glyphImg: 'img/letters/thal-big.png', glyphH: 50, choices: [
        W('ذئب', true), W('أذن'), W('قطار')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زرافة', true), W('قطار'), W('غزال')
      ]}
    ]
  });


  /* ---------- kg1-ar-67  حرف الطاء ( ط ) ---------- */
  L.push({
    id: 'kg1-ar-67',
    letter: '',
    title: 'حرف الطاء ( ط )',
    lesson: '../l/kg1-ar-67/',
    questions: [
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طاووس', true), W('هدهد'), W('نجمة')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طماطم', true), W('كلب'), W('محراث')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طائرة', true), W('غوريلا'), W('دماغ')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طين', true), W('كرسي'), W('فراولة')
      ]}
    ]
  });


  /* ---------- kg1-ar-68  أرى ---------- */
  L.push({
    id: 'kg1-ar-68',
    letter: '',
    title: 'أرى',
    lesson: '../l/kg1-ar-68/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صقر', true), W('هدهد'), W('نجمة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عصير', true), W('كلب'), W('محراث')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صندوق', true), W('غوريلا'), W('دماغ')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مقص', true), W('خوخ'), W('ياسمين')
      ]}
    ]
  });


  /* ---------- kg1-ar-70  أشم ---------- */
  L.push({
    id: 'kg1-ar-70',
    letter: '',
    title: 'أشم',
    lesson: '../l/kg1-ar-70/',
    questions: [
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زهرة', true), W('هدهد'), W('نجمة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عطر', true), W('ثوم'), W('غوريلا')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بصل', true), W('مرآة'), W('دماغ')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صابون', true), W('سرير'), W('ماعز')
      ]}
    ]
  });


  /* ---------- kg1-ar-72  أتذوق ---------- */
  L.push({
    id: 'kg1-ar-72',
    letter: '',
    title: 'أتذوق',
    lesson: '../l/kg1-ar-72/',
    questions: [
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثلج', true), W('مركب'), W('نجمة')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('نجمة'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كمثرى', true), W('غوريلا'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثور', true), W('كرسي'), W('فراولة')
      ]}
    ]
  });


  /* ---------- kg1-ar-74  ألمس ---------- */
  L.push({
    id: 'kg1-ar-74',
    letter: '',
    title: 'ألمس',
    lesson: '../l/kg1-ar-74/',
    questions: [
            { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دماغ', true), W('مرآة'), W('كرسي')
      ]},
            { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صمغ', true), W('سرير'), W('فراولة')
      ]},
            { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('ببغاء', true), W('فراولة'), W('كوب')
      ]}
    
    ]
  });


  /* ---------- kg1-ar-75  حرف الغين ( غ ) ---------- */
  L.push({
    id: 'kg1-ar-75',
    letter: '',
    title: 'حرف الغين ( غ )',
    lesson: '../l/kg1-ar-75/',
    questions: [
      { kind: 'letter', letter: 'غ', glyphImg: 'img/letters/ghain-big.png', glyphH: 50, choices: [
        W('غزال', true), W('دجاجة'), W('تمساح')
      ]},
      { kind: 'letter', letter: 'غ', glyphImg: 'img/letters/ghain-big.png', glyphH: 50, choices: [
        W('غراب', true), W('تمر'), W('شجرة')
      ]},
      { kind: 'letter', letter: 'غ', glyphImg: 'img/letters/ghain-big.png', glyphH: 50, choices: [
        W('غيمة', true), W('مرآة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'غ', glyphImg: 'img/letters/ghain-big.png', glyphH: 50, choices: [
        W('غواصة', true), W('كرسي'), W('بطيخ')
      ]}
    ]
  });



  /* ---------- kg2-ar-2  حرفا الألف والباء (أ – ب) ---------- */
  L.push({
    id: 'kg2-ar-2',
    letter: '',
    title: 'حرفا الألف والباء (أ – ب)',
    lesson: '../l/kg2-ar-2/',
    questions: [
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أذن', true), W('فيل'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فأس', true), W('مسطرة'), W('كتب')
      ]},
      { kind: 'letter', letter: 'إ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('إبريق', true), W('لوحة'), W('قطار')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('باب', true), W('سيارة'), W('حليب')
      ]}
    ]
  });


  /* ---------- kg2-ar-3  حرفا الميم والحاء (م – ح) ---------- */
  L.push({
    id: 'kg2-ar-3',
    letter: '',
    title: 'حرفا الميم والحاء (م – ح)',
    lesson: '../l/kg2-ar-3/',
    questions: [
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هرم', true), W('فيل'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('زهرة'), W('ثلاجة')
      ]}
    ]
  });


  /* ---------- kg2-ar-4  حرفا الجيم والدال (ج – د) ---------- */
  L.push({
    id: 'kg2-ar-4',
    letter: '',
    title: 'حرفا الجيم والدال (ج – د)',
    lesson: '../l/kg2-ar-4/',
    questions: [
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثلج', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('برج', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صندوق', true), W('فيل'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دلو', true), W('أذن'), W('كعكة')
      ]}
    ]
  });


  /* ---------- kg2-ar-5  حرفا الخاء والتاء (خ – ت) ---------- */
  L.push({
    id: 'kg2-ar-5',
    letter: '',
    title: 'حرفا الخاء والتاء (خ – ت)',
    lesson: '../l/kg2-ar-5/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صاروخ', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زيتون', true), W('فراولة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فراشات', true), W('مكعبات'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بيت', true), W('فأس'), W('كعكة')
      ]}
    ]
  });


  /* ---------- kg2-ar-6  حرفا اللام والسين (ل – س) ---------- */
  L.push({
    id: 'kg2-ar-6',
    letter: '',
    title: 'حرفا اللام والسين (ل – س)',
    lesson: '../l/kg2-ar-6/',
    questions: [
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فيل', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جرس', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مسجد', true), W('ثلاجة'), W('دراجة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('فأس'), W('كعكة')
      ]}
    ]
  });


  /* ---------- kg2-ar-7  حرفا النون والراء (ن – ر) ---------- */
  L.push({
    id: 'kg2-ar-7',
    letter: '',
    title: 'حرفا النون والراء (ن – ر)',
    lesson: '../l/kg2-ar-7/',
    questions: [
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تين', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طائرة', true), W('سرير'), W('فأس')
      ]}
    ]
  });


  /* ---------- kg2-ar-8  حرفا الفاء والكاف (ف – ك) ---------- */
  L.push({
    id: 'kg2-ar-8',
    letter: '',
    title: 'حرفا الفاء والكاف (ف – ك)',
    lesson: '../l/kg2-ar-8/',
    questions: [
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خروف', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مكعب', true), W('قبعة'), W('ثلاجة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شباك', true), W('سرير'), W('فأس')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('ديك', true), W('أذن'), W('كعكة')
      ]}
    ]
  });


  /* ---------- kg2-ar-9  حروف القاف والحاء والدال (ق – ح – د) ---------- */
  L.push({
    id: 'kg2-ar-9',
    letter: '',
    title: 'حروف القاف والحاء والدال (ق – ح – د)',
    lesson: '../l/kg2-ar-9/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قاطرة', true), W('فيل'), W('مرآة')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حوت', true), W('موز'), W('دلو')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دجاجة', true), W('لوحة'), W('شمس')
      ]}
    ]
  });

  /* ---------- kg2-ar-song1  أنشودة أطعمتي (حرف الدال) ---------- */
  L.push({
    id: 'kg2-ar-song1',
    letter: '',
    title: 'أنشودة أطعمتي (حرف الدال)',
    lesson: '../l/kg2-ar-song1/',
    questions: [
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خبز', true), W('موز'), W('دلو')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جبن', true), W('شمس'), W('فيل')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زبدة', true), W('قطة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg2-ar-song2  أنشودة أدواتي (حرف الراء) ---------- */
  L.push({
    id: 'kg2-ar-song2',
    letter: '',
    title: 'أنشودة أدواتي (حرف الراء)',
    lesson: '../l/kg2-ar-song2/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('مرآة'), W('فيل')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كوب', true), W('جبن'), W('شمس')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مقلمة', true), W('خبز'), W('لوحة')
      ]}
    ]
  });

  /* ---------- kg2-ar-story1  قصة الاستماع: الوجبة المفضلة لهند ---------- */
  L.push({
    id: 'kg2-ar-story1',
    letter: '',
    title: 'قصة الاستماع: الوجبة المفضلة لهند',
    lesson: '../l/kg2-ar-story1/',
    questions: [
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جبن', true), W('موز'), W('دلو')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('شمس'), W('فيل')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شوكة', true), W('قطة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg2-ar-exp1  أنا أعبر وأنا تعلمت — وحدة غذائي ---------- */
  L.push({
    id: 'kg2-ar-exp1',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت — وحدة غذائي',
    lesson: '../l/kg2-ar-exp1/',
    questions: [
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فراولة', true), W('مرآة'), W('دلو')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جزر', true), W('شمس'), W('فيل')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كوب', true), W('خبز'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg2-ar-song3  أنشودة رحلة المساء ---------- */
  L.push({
    id: 'kg2-ar-song3',
    letter: '',
    title: 'أنشودة رحلة المساء',
    lesson: '../l/kg2-ar-song3/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سيارة', true), W('موز'), W('فيل')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طائرة', true), W('قطة'), W('جبن')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قمر', true), W('شمس'), W('لوحة')
      ]}
    ]
  });

  /* ---------- kg1-ar-16  الدرس الثاني: أمي وأبي ---------- */
  L.push({
    id: 'kg1-ar-16',
    letter: '',
    title: 'الدرس الثاني: أمي وأبي',
    lesson: '../l/kg1-ar-16/',
    questions: [
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دب', true), W('فيل'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطة', true), W('شمس'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كرة', true), W('موز'), W('بطة')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سرير', true), W('جبن'), W('نجمة')
      ]}
    ]
  });


  /* ---------- kg1-ar-24  أغنية: أسرتي ---------- */
  L.push({
    id: 'kg1-ar-24',
    letter: '',
    title: 'أغنية: أسرتي',
    lesson: '../l/kg1-ar-24/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بيت', true), W('كرسي'), W('ماء')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطة', true), W('فيل'), W('دلو')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سيارة', true), W('خبز'), W('وردة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شارع', true), W('نملة'), W('قمر')
      ]}
    ]
  });


  /* ---------- kg1-ar-26  أنا أعبر وأنا تعلمت (الوحدة الثانية) ---------- */
  L.push({
    id: 'kg1-ar-26',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت (الوحدة الثانية)',
    lesson: '../l/kg1-ar-26/',
    questions: [
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جمل', true), W('كرة'), W('شمس')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دب', true), W('قمر'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حصان', true), W('ليمون'), W('بيت')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطة', true), W('فيل'), W('ماء')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خبز', true), W('سمكة'), W('زهرة')
      ]}
    ]
  });


  /* ---------- kg1-ar-32  الدرس الثالث: الشمس والقمر ---------- */
  L.push({
    id: 'kg1-ar-32',
    letter: '',
    title: 'الدرس الثالث: الشمس والقمر',
    lesson: '../l/kg1-ar-32/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('جبن'), W('حصان')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قمر', true), W('زهرة'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('ماء', true), W('دلو'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بيت', true), W('موز'), W('نجمة')
      ]}
    ]
  });


  /* ---------- kg1-ar-39  مراجعة الوحدة الثالثة ---------- */
  L.push({
    id: 'kg1-ar-39',
    letter: '',
    title: 'مراجعة الوحدة الثالثة',
    lesson: '../l/kg1-ar-39/',
    questions: [
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('كرسي'), W('قمر')
      ]},
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تمساح', true), W('فيل'), W('شمس')
      ]},
      { kind: 'letter', letter: 'ل', glyphImg: 'img/letters/lam-big.png', glyphH: 50, choices: [
        W('ليمون', true), W('بطة'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سمكة', true), W('حصان'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نملة', true), W('جبن'), W('دلو')
      ]}
    ]
  });


  /* ---------- kg1-ar-53  أنا أعبر وأنا تعلمت (الوحدة الأولى) ---------- */
  L.push({
    id: 'kg1-ar-53',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت (الوحدة الأولى)',
    lesson: '../l/kg1-ar-53/',
    questions: [
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كرسي', true), W('موز'), W('بيت')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسنان', true), W('فيل'), W('شمس')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صابون', true), W('قطة'), W('ليمون')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قمر', true), W('بطة'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سرير', true), W('زهرة'), W('دلو')
      ]}
    ]
  });


  /* ---------- kg1-ar-76  مراجعة الترم الثاني ---------- */
  L.push({
    id: 'kg1-ar-76',
    letter: '',
    title: 'مراجعة الترم الثاني',
    lesson: '../l/kg1-ar-76/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بقرة', true), W('قمر'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عصفور', true), W('كتاب'), W('موز')
      ]},
      { kind: 'letter', letter: 'ن', glyphImg: 'img/letters/noon-big.png', glyphH: 50, choices: [
        W('نحلة', true), W('فيل'), W('بيت')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('جبن'), W('كرة')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسد', true), W('دلو'), W('زهرة')
      ]}
    ]
  });


  /* ---------- kg1-ar-78  مراجعة الحروف: أنطق وأضع دائرة ---------- */
  L.push({
    id: 'kg1-ar-78',
    letter: '',
    title: 'مراجعة الحروف: أنطق وأضع دائرة',
    lesson: '../l/kg1-ar-78/',
    questions: [
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسد', true), W('قمر'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطة', true), W('فيل'), W('شمس')
      ]},
      { kind: 'letter', letter: 'ت', glyphImg: 'img/letters/teh-big.png', glyphH: 50, choices: [
        W('تفاحة', true), W('موز'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جمل', true), W('كرة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('ديك', true), W('جبن'), W('بيت')
      ]}
    ]
  });


  /* ---------- kg2-ar-exp3  أنا أعبر وأنا تعلمت — وحدة وسائل المواصلات ---------- */
  L.push({
    id: 'kg2-ar-exp3',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت — وحدة وسائل المواصلات',
    lesson: '../l/kg2-ar-exp3/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سيارة', true), W('جبن'), W('وردة')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حافلة', true), W('فيل'), W('ماء')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دراجة', true), W('قمر'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طائرة', true), W('بطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطار', true), W('سرير'), W('موز')
      ]}
    ]
  });


  /* ---------- kg2-ar-rev105  مراجعة الحروف والكلمات — صفحة ١٠٥ ---------- */
  L.push({
    id: 'kg2-ar-rev105',
    letter: '',
    title: 'مراجعة الحروف والكلمات — صفحة ١٠٥',
    lesson: '../l/kg2-ar-rev105/',
    questions: [
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطة', true), W('شمس'), W('دلو')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أرنب', true), W('قطة'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جبن', true), W('فيل'), W('وردة')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كتاب', true), W('موز'), W('بيت')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هرم', true), W('حصان'), W('زهرة')
      ]}
    ]
  });

  /* ---------- kg2-ar-10  مراجعة الحروف ---------- */
  L.push({
    id: 'kg2-ar-10',
    letter: '',
    title: 'مراجعة الحروف',
    lesson: '../l/kg2-ar-10/',
    questions: [
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فأس', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('برج', true), W('فأس'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صندوق', true), W('سرير'), W('إبريق')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زيتون', true), W('إبريق'), W('مرآة')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('قطار'), W('غزال')
      ]}
    ]
  });


  /* ---------- kg2-ar-u1l1  الدرس الأول: الفواكه (حرف الألف) ---------- */
  L.push({
    id: 'kg2-ar-u1l1',
    letter: '',
    title: 'الدرس الأول: الفواكه (حرف الألف)',
    lesson: '../l/kg2-ar-u1l1/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عنب', true), W('مسطرة'), W('كتب')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بطيخ', true), W('مكعبات'), W('أناناس')
      ]}
    ]
  });


  /* ---------- kg2-ar-u1l2  الدرس الثاني: الخضراوات (حرف الباء) ---------- */
  L.push({
    id: 'kg2-ar-u1l2',
    letter: '',
    title: 'الدرس الثاني: الخضراوات (حرف الباء)',
    lesson: '../l/kg2-ar-u1l2/',
    questions: [
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خيار', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جزر', true), W('فراولة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u1l3  الدرس الثالث: الألبان (حرف الميم) ---------- */
  L.push({
    id: 'kg2-ar-u1l3',
    letter: '',
    title: 'الدرس الثالث: الألبان (حرف الميم)',
    lesson: '../l/kg2-ar-u1l3/',
    questions: [
      { kind: 'letter', letter: 'ل', glyphImg: 'img/letters/lam-big.png', glyphH: 50, choices: [
        W('لبن', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جبن', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زبدة', true), W('لوحة'), W('إبريق')
      ]}
    ]
  });


  /* ---------- kg2-ar-u2l2  الدرس الثاني: أدواتي المدرسية (حرف التاء) ---------- */
  L.push({
    id: 'kg2-ar-u2l2',
    letter: '',
    title: 'الدرس الثاني: أدواتي المدرسية (حرف التاء)',
    lesson: '../l/kg2-ar-u2l2/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قلم', true), W('فيل'), W('سرير')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مسطرة', true), W('زهرة'), W('أذن')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مقص', true), W('ثلاجة'), W('دراجة')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حقيبة', true), W('إبريق'), W('مرآة')
      ]}
    ]
  });



  /* ---------- kg2-ar-t2u1l1  الدرس الأول: المهن (حرفا الشين والواو) ---------- */
  L.push({
    id: 'kg2-ar-t2u1l1',
    letter: '',
    title: 'الدرس الأول: المهن (حرفا الشين والواو)',
    lesson: '../l/kg2-ar-t2u1l1/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قرش', true), W('كرة'), W('أذن')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('كتب'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دلو', true), W('فأس'), W('مرآة')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u1l2  الدرس الثاني: ماذا يلبسون وما أدواتهم (الهاء والذال والظاء) ---------- */
  L.push({
    id: 'kg2-ar-t2u1l2',
    letter: '',
    title: 'الدرس الثاني: ماذا يلبسون وما أدواتهم (الهاء والذال والظاء)',
    lesson: '../l/kg2-ar-t2u1l2/',
    questions: [
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هلال', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'و', glyphImg: 'img/letters/waw-big.png', glyphH: 50, choices: [
        W('وجه', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ذ', glyphImg: 'img/letters/thal-big.png', glyphH: 50, choices: [
        W('ذراع', true), W('سرير'), W('إبريق')
      ]},
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حذاء', true), W('فأس'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أذن', true), W('كتاب'), W('برج')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u2l1  الدرس الأول: أنا سعيد وأنا غاضب (الزاي والطاء) ---------- */
  L.push({
    id: 'kg2-ar-t2u2l1',
    letter: '',
    title: 'الدرس الأول: أنا سعيد وأنا غاضب (الزاي والطاء)',
    lesson: '../l/kg2-ar-t2u2l1/',
    questions: [
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جزر', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'خ', glyphImg: 'img/letters/khah-big.png', glyphH: 50, choices: [
        W('خبز', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طاووس', true), W('سرير'), W('فأس')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطار', true), W('أناناس'), W('حليب')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u2l2  الدرس الثاني: أنا خائف وأنا أحب (الصاد والضاد والثاء) ---------- */
  L.push({
    id: 'kg2-ar-t2u2l2',
    letter: '',
    title: 'الدرس الثاني: أنا خائف وأنا أحب (الصاد والضاد والثاء)',
    lesson: '../l/kg2-ar-t2u2l2/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صاروخ', true), W('قطة'), W('سرير')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عصير', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مقص', true), W('كتب'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بيض', true), W('فأس'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثور', true), W('قطار'), W('غزال')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u3l1  الدرس الأول: أيام الأسبوع (حرف الغين ومراجعة الحروف) ---------- */
  L.push({
    id: 'kg2-ar-t2u3l1',
    letter: '',
    title: 'الدرس الأول: أيام الأسبوع (حرف الغين ومراجعة الحروف)',
    lesson: '../l/kg2-ar-t2u3l1/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صمغ', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دماغ', true), W('فراولة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u3l2  الدرس الثاني: الأعياد (مجموعة الحروف الأولى) ---------- */
  L.push({
    id: 'kg2-ar-t2u3l2',
    letter: '',
    title: 'الدرس الثاني: الأعياد (مجموعة الحروف الأولى)',
    lesson: '../l/kg2-ar-t2u3l2/',
    questions: [
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أذن', true), W('فيل'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فأس', true), W('زهرة'), W('ثلاجة')
      ]},
      { kind: 'letter', letter: 'إ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('إبريق', true), W('مكعبات'), W('كعكة')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('باب', true), W('دراجة'), W('جمل')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هرم', true), W('كتاب'), W('نجم')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u3l3  الدرس الثالث: فصول السنة (مجموعة الحروف الثانية) ---------- */
  L.push({
    id: 'kg2-ar-t2u3l3',
    letter: '',
    title: 'الدرس الثالث: فصول السنة (مجموعة الحروف الثانية)',
    lesson: '../l/kg2-ar-t2u3l3/',
    questions: [
      { kind: 'letter', letter: 'ز', glyphImg: 'img/letters/zain-big.png', glyphH: 50, choices: [
        W('زيتون', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فراشات', true), W('مسطرة'), W('كتب')
      ]},
      { kind: 'letter', letter: 'ب', glyphImg: 'img/letters/beh-big.png', glyphH: 50, choices: [
        W('بيت', true), W('مكعبات'), W('أناناس')
      ]},
      { kind: 'letter', letter: 'ف', glyphImg: 'img/letters/feh-big.png', glyphH: 50, choices: [
        W('فيل', true), W('أناناس'), W('كتاب')
      ]},
      { kind: 'letter', letter: 'ج', glyphImg: 'img/letters/jeem-big.png', glyphH: 50, choices: [
        W('جرس', true), W('قطار'), W('حمار')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u3l4  الدرس الرابع: يوم ميلادي (مجموعة الحروف الثالثة) ---------- */
  L.push({
    id: 'kg2-ar-t2u3l4',
    letter: '',
    title: 'الدرس الرابع: يوم ميلادي (مجموعة الحروف الثالثة)',
    lesson: '../l/kg2-ar-t2u3l4/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صمغ', true), W('قطة'), W('مسطرة')
      ]},
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دماغ', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('لوحة'), W('أناناس')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قرش', true), W('دراجة'), W('غزال')
      ]},
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('موز', true), W('حليب'), W('نجم')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2u3l5  الدرس الخامس: يوم الإجازة (مجموعة الحروف الرابعة) ---------- */
  L.push({
    id: 'kg2-ar-t2u3l5',
    letter: '',
    title: 'الدرس الخامس: يوم الإجازة (مجموعة الحروف الرابعة)',
    lesson: '../l/kg2-ar-t2u3l5/',
    questions: [
      { kind: 'letter', letter: 'ظ', glyphImg: 'img/letters/zah-big.png', glyphH: 50, choices: [
        W('ظرف', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ع', glyphImg: 'img/letters/ain-big.png', glyphH: 50, choices: [
        W('عظم', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طاووس', true), W('ثلاجة'), W('مرآة')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطار', true), W('ثلج'), W('خوخ')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صاروخ', true), W('دراجة'), W('غزال')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2exp1  أنا أعبّر وأنا تعلّمت — وحدة المهن ---------- */
  L.push({
    id: 'kg2-ar-t2exp1',
    letter: '',
    title: 'أنا أعبّر وأنا تعلّمت — وحدة المهن',
    lesson: '../l/kg2-ar-t2exp1/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مظلة', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شمس', true), W('خبز'), W('قمر')
      ]},
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قنفذ', true), W('كتب'), W('سيارة')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هدهد', true), W('أذن'), W('قطار')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2exp2  أنا أعبّر وأنا تعلّمت — وحدة المشاعر ---------- */
  L.push({
    id: 'kg2-ar-t2exp2',
    letter: '',
    title: 'أنا أعبّر وأنا تعلّمت — وحدة المشاعر',
    lesson: '../l/kg2-ar-t2exp2/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مقص', true), W('قطة'), W('زهرة')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2rev97  مراجعة الوحدة الثالثة — صفحة ٩٧ ---------- */
  L.push({
    id: 'kg2-ar-t2rev97',
    letter: '',
    title: 'مراجعة الوحدة الثالثة — صفحة ٩٧',
    lesson: '../l/kg2-ar-t2rev97/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صندوق', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أذن', true), W('قبعة'), W('مكعبات')
      ]},
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صمغ', true), W('سرير'), W('إبريق')
      ]}
    ]
  });


  /* ---------- kg2-ar-t2exp3  أنا أعبّر وأنا تعلّمت — وحدة أوقاتي ---------- */
  L.push({
    id: 'kg2-ar-t2exp3',
    letter: '',
    title: 'أنا أعبّر وأنا تعلّمت — وحدة أوقاتي',
    lesson: '../l/kg2-ar-t2exp3/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('منزل', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ه', glyphImg: 'img/letters/heh-big.png', glyphH: 50, choices: [
        W('هرم', true), W('فراولة'), W('لوحة')
      ]},
      { kind: 'letter', letter: 'ث', glyphImg: 'img/letters/theh-big.png', glyphH: 50, choices: [
        W('ثور', true), W('سرير'), W('إبريق')
      ]}
    ]
  });


  /* ---------- kg2-ar-u3l1  الدرس الأول: السيارة (حرف الفاء) ---------- */
  L.push({
    id: 'kg2-ar-u3l1',
    letter: '',
    title: 'الدرس الأول: السيارة (حرف الفاء)',
    lesson: '../l/kg2-ar-u3l1/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سيارة', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شارع', true), W('فراولة'), W('لوحة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u3l2  الدرس الثاني: الدراجة (حرف الكاف) ---------- */
  L.push({
    id: 'kg2-ar-u3l2',
    letter: '',
    title: 'الدرس الثاني: الدراجة (حرف الكاف)',
    lesson: '../l/kg2-ar-u3l2/',
    questions: [
      { kind: 'letter', letter: 'د', glyphImg: 'img/letters/dal-big.png', glyphH: 50, choices: [
        W('دراجة', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شارع', true), W('جرس'), W('بطة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u3l3  الدرس الثالث: القطار (حرف القاف) ---------- */
  L.push({
    id: 'kg2-ar-u3l3',
    letter: '',
    title: 'الدرس الثالث: القطار (حرف القاف)',
    lesson: '../l/kg2-ar-u3l3/',
    questions: [
      { kind: 'letter', letter: 'ق', glyphImg: 'img/letters/qaf-big.png', glyphH: 50, choices: [
        W('قطار', true), W('فيل'), W('كرة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u3l4  الدرس الرابع: الطائرة (حرف الياء) ---------- */
  L.push({
    id: 'kg2-ar-u3l4',
    letter: '',
    title: 'الدرس الرابع: الطائرة (حرف الياء)',
    lesson: '../l/kg2-ar-u3l4/',
    questions: [
      { kind: 'letter', letter: 'ط', glyphImg: 'img/letters/tah-big.png', glyphH: 50, choices: [
        W('طائرة', true), W('فيل'), W('قبعة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u3l5  الدرس الخامس: السفينة (حرف العين) ---------- */
  L.push({
    id: 'kg2-ar-u3l5',
    letter: '',
    title: 'الدرس الخامس: السفينة (حرف العين)',
    lesson: '../l/kg2-ar-u3l5/',
    questions: [
      { kind: 'letter', letter: 'س', glyphImg: 'img/letters/seen-big.png', glyphH: 50, choices: [
        W('سفينة', true), W('فيل'), W('قبعة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u1l4  الدرس الرابع: وجبتي (حرف الحاء) ---------- */
  L.push({
    id: 'kg2-ar-u1l4',
    letter: '',
    title: 'الدرس الرابع: وجبتي (حرف الحاء)',
    lesson: '../l/kg2-ar-u1l4/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('ماء', true), W('طائرة'), W('غيمة')
      ]}
    ]
  });


  /* ---------- kg2-ar-story2  قصة الاستماع: أدواتي وألعابي ---------- */
  L.push({
    id: 'kg2-ar-story2',
    letter: '',
    title: 'قصة الاستماع: أدواتي وألعابي',
    lesson: '../l/kg2-ar-story2/',
    questions: [
      { kind: 'letter', letter: 'ص', glyphImg: 'img/letters/sad-big.png', glyphH: 50, choices: [
        W('صندوق', true), W('غيمة'), W('ذبابة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u2l1  الدرس الأول: أدوات المائدة (حرف الخاء) ---------- */
  L.push({
    id: 'kg2-ar-u2l1',
    letter: '',
    title: 'الدرس الأول: أدوات المائدة (حرف الخاء)',
    lesson: '../l/kg2-ar-u2l1/',
    questions: [
      { kind: 'letter', letter: 'ش', glyphImg: 'img/letters/sheen-big.png', glyphH: 50, choices: [
        W('شوكة', true), W('فيل'), W('قبعة')
      ]},
      { kind: 'letter', letter: 'ك', glyphImg: 'img/letters/kaf-big.png', glyphH: 50, choices: [
        W('كوب', true), W('فراولة'), W('مكعبات')
      ]}
    ]
  });


  /* ---------- kg2-ar-u2l3  الدرس الثالث: أدوات النظافة (حرف اللام) ---------- */
  L.push({
    id: 'kg2-ar-u2l3',
    letter: '',
    title: 'الدرس الثالث: أدوات النظافة (حرف اللام)',
    lesson: '../l/kg2-ar-u2l3/',
    questions: [
      { kind: 'letter', letter: 'أ', glyphImg: 'img/letters/alef-big.png', glyphH: 50, choices: [
        W('أسنان', true), W('فيل'), W('مسطرة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u2l4  الدرس الرابع: ألعابي (حرف السين) ---------- */
  L.push({
    id: 'kg2-ar-u2l4',
    letter: '',
    title: 'الدرس الرابع: ألعابي (حرف السين)',
    lesson: '../l/kg2-ar-u2l4/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مكعبات', true), W('قطة'), W('زهرة')
      ]},
      { kind: 'letter', letter: 'ل', glyphImg: 'img/letters/lam-big.png', glyphH: 50, choices: [
        W('لعبة', true), W('فراولة'), W('كتب')
      ]}
    ]
  });



  /* ---------- kg2-ar-story3  قصة الاستماع: رحلة سلمى إلى الروضة ---------- */
  L.push({
    id: 'kg2-ar-story3',
    letter: '',
    title: 'قصة الاستماع: رحلة سلمى إلى الروضة',
    lesson: '../l/kg2-ar-story3/',
    questions: [
      { kind: 'letter', letter: 'ح', glyphImg: 'img/letters/hah-big.png', glyphH: 50, choices: [
        W('حافلة', true), W('فيل'), W('قبعة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u1l5  الدرس الخامس: آداب الطعام (حرف الجيم) ---------- */
  L.push({
    id: 'kg2-ar-u1l5',
    letter: '',
    title: 'الدرس الخامس: آداب الطعام (حرف الجيم)',
    lesson: '../l/kg2-ar-u1l5/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مائدة', true), W('قطة'), W('زهرة')
      ]}
    ]
  });


  /* ---------- kg2-ar-u2l5  الدرس الخامس: أحافظ على أدواتي (حرف النون) ---------- */
  L.push({
    id: 'kg2-ar-u2l5',
    letter: '',
    title: 'الدرس الخامس: أحافظ على أدواتي (حرف النون)',
    lesson: '../l/kg2-ar-u2l5/',
    questions: [
      { kind: 'letter', letter: 'م', glyphImg: 'img/letters/meem-big.png', glyphH: 50, choices: [
        W('مقلمة', true), W('قطة'), W('زهرة')
      ]}
    ]
  });

  /* ---------- kg2-ar-1  الحركات القصيرة والطويلة ---------- */
  L.push({
    id: 'kg2-ar-1',
    letter: '',
    title: 'الحركات القصيرة والطويلة',
    lesson: '../l/kg2-ar-1/',
    questions: [
      { kind: 'haraka', mark: 'َ', choices: [{ label: 'وَ', ok: true, mark: 1 }, { label: 'وِ', mark: 1 }, { label: 'وُ', mark: 1 }] },
      { kind: 'haraka', mark: 'ِ', choices: [{ label: 'كِ', ok: true, mark: 1 }, { label: 'كَ', mark: 1 }, { label: 'كُ', mark: 1 }] },
      { kind: 'haraka', mark: 'َ', choices: [{ label: 'عَ', ok: true, mark: 1 }, { label: 'عِ', mark: 1 }, { label: 'عُ', mark: 1 }] },
      { kind: 'haraka', mark: 'َ', choices: [{ label: 'كَ', ok: true, mark: 1 }, { label: 'كِ', mark: 1 }, { label: 'كُ', mark: 1 }] },
      { kind: 'haraka', mark: 'َ', choices: [{ label: 'حَ', ok: true, mark: 1 }, { label: 'حِ', mark: 1 }, { label: 'حُ', mark: 1 }] }
    ]
  });
  /* ---------- kg2-ar-exp2 ---------- */
  L.push({
    id: 'kg2-ar-exp2',
    letter: '',
    title: 'أنا أعبر وأنا تعلمت — وحدة أدواتي وألعابي',
    lesson: '../l/kg2-ar-exp2/',
    questions: [
      { kind: 'initial', word: 'شوكة', choices: [{ glyph: 'img/letters/sheen-big.png', ok: true }, { glyph: 'img/letters/lam-big.png' }, { glyph: 'img/letters/qaf-big.png' }] },
      { kind: 'initial', word: 'ممحاة', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/waw-big.png' }, { glyph: 'img/letters/beh-big.png' }] },
      { kind: 'initial', word: 'فرشاة أسنان', choices: [{ glyph: 'img/letters/feh-big.png', ok: true }, { glyph: 'img/letters/thal-big.png' }, { glyph: 'img/letters/theh-big.png' }] },
      { kind: 'initial', word: 'قلم', choices: [{ glyph: 'img/letters/qaf-big.png', ok: true }, { glyph: 'img/letters/reh-big.png' }, { glyph: 'img/letters/feh-big.png' }] },
      { kind: 'initial', word: 'ملعقة', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/qaf-big.png' }, { glyph: 'img/letters/noon-big.png' }] }
    ]
  });

  /* ---------- kg2-ar-t2song1 ---------- */
  L.push({
    id: 'kg2-ar-t2song1',
    letter: '',
    title: 'أغنية المهن',
    lesson: '../l/kg2-ar-t2song1/',
    questions: [
      { kind: 'initial', word: 'فلاح', choices: [{ glyph: 'img/letters/feh-big.png', ok: true }, { glyph: 'img/letters/qaf-big.png' }, { glyph: 'img/letters/jeem-big.png' }] },
      { kind: 'initial', word: 'طبيب', choices: [{ glyph: 'img/letters/tah-big.png', ok: true }, { glyph: 'img/letters/jeem-big.png' }, { glyph: 'img/letters/meem-big.png' }] },
      { kind: 'initial', word: 'عامل', choices: [{ glyph: 'img/letters/ain-big.png', ok: true }, { glyph: 'img/letters/tah-big.png' }, { glyph: 'img/letters/hah-big.png' }] },
      { kind: 'initial', word: 'جندي', choices: [{ glyph: 'img/letters/jeem-big.png', ok: true }, { glyph: 'img/letters/tah-big.png' }, { glyph: 'img/letters/ain-big.png' }] },
      { kind: 'initial', word: 'معلمة', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/feh-big.png' }, { glyph: 'img/letters/ain-big.png' }] }
    ]
  });

  /* ---------- kg2-ar-t2song2 ---------- */
  L.push({
    id: 'kg2-ar-t2song2',
    letter: '',
    title: 'أغنية كيف أشعر؟',
    lesson: '../l/kg2-ar-t2song2/',
    questions: [
      { kind: 'initial', word: 'خائف', choices: [{ glyph: 'img/letters/khah-big.png', ok: true }, { glyph: 'img/letters/hah-big.png' }, { glyph: 'img/letters/feh-big.png' }] },
      { kind: 'initial', word: 'سعيد', choices: [{ glyph: 'img/letters/seen-big.png', ok: true }, { glyph: 'img/letters/feh-big.png' }, { glyph: 'img/letters/sheen-big.png' }] },
      { kind: 'initial', word: 'حزين', choices: [{ glyph: 'img/letters/hah-big.png', ok: true }, { glyph: 'img/letters/jeem-big.png' }, { glyph: 'img/letters/khah-big.png' }] }
    ]
  });

  /* ---------- kg2-ar-t2story1 ---------- */
  L.push({
    id: 'kg2-ar-t2story1',
    letter: '',
    title: 'قصة الاستماع: من أكون؟',
    lesson: '../l/kg2-ar-t2story1/',
    questions: [
      { kind: 'initial', word: 'طبيب', choices: [{ glyph: 'img/letters/tah-big.png', ok: true }, { glyph: 'img/letters/dal-big.png' }, { glyph: 'img/letters/alef-big.png' }] },
      { kind: 'initial', word: 'مزرعة', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/feh-big.png' }, { glyph: 'img/letters/tah-big.png' }] },
      { kind: 'initial', word: 'ألوان', choices: [{ glyph: 'img/letters/alef-big.png', ok: true }, { glyph: 'img/letters/lam-big.png' }, { glyph: 'img/letters/meem-big.png' }] },
      { kind: 'initial', word: 'مستشفى', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/noon-big.png' }, { glyph: 'img/letters/khah-big.png' }] },
      { kind: 'initial', word: 'ورقة', choices: [{ glyph: 'img/letters/waw-big.png', ok: true }, { glyph: 'img/letters/alef-big.png' }, { glyph: 'img/letters/meem-big.png' }] }
    ]
  });

  /* ---------- kg2-ar-t2story2 ---------- */
  L.push({
    id: 'kg2-ar-t2story2',
    letter: '',
    title: 'قصة الاستماع: أعبّر عن مشاعري',
    lesson: '../l/kg2-ar-t2story2/',
    questions: [
      { kind: 'initial', word: 'معلمة', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/hah-big.png' }, { glyph: 'img/letters/noon-big.png' }] },
      { kind: 'initial', word: 'حزين', choices: [{ glyph: 'img/letters/hah-big.png', ok: true }, { glyph: 'img/letters/khah-big.png' }, { glyph: 'img/letters/ghain-big.png' }] },
      { kind: 'initial', word: 'غضب', choices: [{ glyph: 'img/letters/ghain-big.png', ok: true }, { glyph: 'img/letters/khah-big.png' }, { glyph: 'img/letters/sad-big.png' }] },
      { kind: 'initial', word: 'سعيد', choices: [{ glyph: 'img/letters/seen-big.png', ok: true }, { glyph: 'img/letters/alef-big.png' }, { glyph: 'img/letters/meem-big.png' }] }
    ]
  });
  /* ---------- kg2-dis-5 ---------- */
  L.push({
    id: 'kg2-dis-5',
    letter: '',
    title: 'المحور الثاني – الفصل الثاني: عالم من صنع الإنسان',
    lesson: '../l/kg2-dis-5/',
    questions: [
      { kind: 'initial', word: 'كتاب', choices: [{ glyph: 'img/letters/kaf-big.png', ok: true }, { glyph: 'img/letters/ain-big.png' }, { glyph: 'img/letters/zain-big.png' }] },
      { kind: 'initial', word: 'سيارة', choices: [{ glyph: 'img/letters/seen-big.png', ok: true }, { glyph: 'img/letters/jeem-big.png' }, { glyph: 'img/letters/reh-big.png' }] },
      { kind: 'initial', word: 'شجرة', choices: [{ glyph: 'img/letters/sheen-big.png', ok: true }, { glyph: 'img/letters/hah-big.png' }, { glyph: 'img/letters/seen-big.png' }] },
      { kind: 'initial', word: 'جبل', choices: [{ glyph: 'img/letters/jeem-big.png', ok: true }, { glyph: 'img/letters/alef-big.png' }, { glyph: 'img/letters/hah-big.png' }] },
      { kind: 'initial', word: 'بيت', choices: [{ glyph: 'img/letters/beh-big.png', ok: true }, { glyph: 'img/letters/zain-big.png' }, { glyph: 'img/letters/waw-big.png' }] }
    ]
  });

  /* ---------- kg1-dis-10 ---------- */
  L.push({
    id: 'kg1-dis-10',
    letter: '',
    title: 'حديقة من الورق',
    lesson: '../l/kg1-dis-10/',
    questions: [
      { kind: 'initial', word: 'زهرة', choices: [{ glyph: 'img/letters/zain-big.png', ok: true }, { glyph: 'img/letters/sad-big.png' }, { glyph: 'img/letters/alef-big.png' }] },
      { kind: 'initial', word: 'ساق', choices: [{ glyph: 'img/letters/seen-big.png', ok: true }, { glyph: 'img/letters/feh-big.png' }, { glyph: 'img/letters/tah-big.png' }] },
      { kind: 'initial', word: 'شجرة', choices: [{ glyph: 'img/letters/sheen-big.png', ok: true }, { glyph: 'img/letters/feh-big.png' }, { glyph: 'img/letters/thal-big.png' }] },
      { kind: 'initial', word: 'سلحفاة', choices: [{ glyph: 'img/letters/seen-big.png', ok: true }, { glyph: 'img/letters/noon-big.png' }, { glyph: 'img/letters/beh-big.png' }] }
    ]
  });

  /* ---------- kg2-dis-10 ---------- */
  L.push({
    id: 'kg2-dis-10',
    letter: '',
    title: 'المحور الرابع – الفصل الثاني: قصص نرويها بالرسم',
    lesson: '../l/kg2-dis-10/',
    questions: [
      { kind: 'initial', word: 'فراشة', choices: [{ glyph: 'img/letters/feh-big.png', ok: true }, { glyph: 'img/letters/seen-big.png' }, { glyph: 'img/letters/heh-big.png' }] },
      { kind: 'initial', word: 'فيل', choices: [{ glyph: 'img/letters/feh-big.png', ok: true }, { glyph: 'img/letters/lam-big.png' }, { glyph: 'img/letters/teh-big.png' }] },
      { kind: 'initial', word: 'مقص', choices: [{ glyph: 'img/letters/meem-big.png', ok: true }, { glyph: 'img/letters/beh-big.png' }, { glyph: 'img/letters/alef-big.png' }] }
    ]
  });
  /* ---------- kg1-rel-5 ---------- */
  L.push({
    id: 'kg1-rel-5',
    letter: '',
    title: 'أحاديث نبوية',
    lesson: '../l/kg1-rel-5/',
    questions: [
      { kind: 'pickword', word: 'طبيب', choices: [{ text: 'الطبيب', ok: true }, { text: 'المعلم' }, { text: 'البائع' }] },
      { kind: 'pickword', word: 'لعبة', choices: [{ text: 'لعبة', ok: true }, { text: 'عمل سيئ' }, { text: 'عقاب' }] },
      { kind: 'pickword', word: 'غضب', choices: [{ text: 'غضب', ok: true }, { text: 'صدقة' }, { text: 'عيب' }] },
      { kind: 'pickword', word: 'غضب', choices: [{ text: 'الغضب', ok: true }, { text: 'الابتسامة' }, { text: 'العبوس' }] }
    ]
  });

  /* ---------- kg2-rel-3 ---------- */
  L.push({
    id: 'kg2-rel-3',
    letter: '',
    title: 'الصلاة',
    lesson: '../l/kg2-rel-3/',
    questions: [
      { kind: 'pickword', word: 'فيل', choices: [{ text: 'الفيل', ok: true }, { text: 'الفاتحة' }, { text: 'قريش' }] },
      { kind: 'pickword', word: 'مسجد', choices: [{ text: 'المسجد', ok: true }, { text: 'النادي' }, { text: 'السوق' }] },
      { kind: 'pickword', word: 'جرس', choices: [{ text: 'الجرس', ok: true }, { text: 'الأذان' }, { text: 'الصفارة' }] },
      { kind: 'pickword', word: 'طبيب', choices: [{ text: 'الطبيب', ok: true }, { text: 'المؤذّن' }, { text: 'الطيار' }] }
    ]
  });

  /* ---------- kg2-rel-4 ---------- */
  L.push({
    id: 'kg2-rel-4',
    letter: '',
    title: 'سورة الفيل وقصة أصحاب الفيل',
    lesson: '../l/kg2-rel-4/',
    questions: [
      { kind: 'pickword', word: 'أهرامات', choices: [{ text: 'الأهرامات', ok: true }, { text: 'الكعبة' }, { text: 'بيته' }] },
      { kind: 'pickword', word: 'فيل', choices: [{ text: 'الفيل', ok: true }, { text: 'الله تعالى' }, { text: 'الجيش' }] },
      { kind: 'pickword', word: 'فراشات', choices: [{ text: 'فراشات', ok: true }, { text: 'طيرًا أبابيل' }, { text: 'مطرًا جميلًا' }] },
      { kind: 'pickword', word: 'بيت', choices: [{ text: 'الْبَيْتِ', ok: true }, { text: 'سِجِّيلٍ' }, { text: 'وَالصَّيْفِ' }] },
      { kind: 'pickword', word: 'ماء', choices: [{ text: 'ماء', ok: true }, { text: 'ورود' }, { text: 'حلوى' }] }
    ]
  });

  /* ---------- kg2-rel-5 ---------- */
  L.push({
    id: 'kg2-rel-5',
    letter: '',
    title: 'سورة قريش',
    lesson: '../l/kg2-rel-5/',
    questions: [
      { kind: 'pickword', word: 'غضب', choices: [{ text: 'الغضب', ok: true }, { text: 'عبادته وطاعته' }, { text: 'النوم' }] },
      { kind: 'pickword', word: 'فيل', choices: [{ text: 'الفيل', ok: true }, { text: 'قريش' }, { text: 'أبرهة' }] },
      { kind: 'pickword', word: 'بيت', choices: [{ text: 'الْبَيْتِ', ok: true }, { text: 'قُرَيْشٍ' }, { text: 'تَضْلِيلٍ' }] },
      { kind: 'pickword', word: 'فيل', choices: [{ text: 'الْفِيلِ', ok: true }, { text: 'وَالصَّيْفِ' }, { text: 'تَضْلِيلٍ' }] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
