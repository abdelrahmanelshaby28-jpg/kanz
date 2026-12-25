/* Kanz — اكتشف كي جي ١، وضع اللعب المصور (play/dis/data.js)
 *
 * الميكانيكا المتفق عليها مع صاحب المشروع: **الصورة هي السؤال**، وتحتها سطر
 * صغير بالعربي يقراه الأب أو الأم، وتحتهم ثلاث صور. الطفل مش بيقرا، والصوت مش
 * مضمون على كل موبايل، فالصورة هي الحاجة الوحيدة اللي بتشتغل لوحدها.
 *
 * الكلمة مش بتتكتب هنا: play/wordlib.js (مكتبة العربي) هي اللي بتدّي الصورة،
 * وصورة مش موجودة = خطأ وقت التحميل، مش مربع فاضي.
 */
(function (g) {
  var L = (g.KANZ_PLAY_LESSONS = g.KANZ_PLAY_LESSONS || []);
  var BASE = '../';

  /* اختيار صورة: الكلمة، والصورة من المكتبة، وهل هي الإجابة */
  function P(word, ok) {
    var e = g.KANZ_WORD(word);
    return { word: word, label: word, img: BASE + e.file, ok: !!ok };
  }

  /* ---------- kg1-dis-10  حديقة من الورق ---------- */
  L.push({
    id: 'kg1-dis-10',
    title: 'حديقة من الورق',
    lesson: '../../l/kg1-dis-10/',
    questions: [
      { kind: 'pick', promptWord: 'شجرة',
        caption: 'الشجرة نبات. مين كمان نبات؟',
        choices: [P('وردة', true), P('قطة'), P('كرسي')] },
      { kind: 'pick', promptWord: 'قطة',
        caption: 'القطة حيوان. مين كمان حيوان؟',
        choices: [P('كلب', true), P('وردة'), P('باب')] },
      { kind: 'pick', promptWord: 'كرسي',
        caption: 'الكرسي من صنع الإنسان. مين كمان من صنعه؟',
        choices: [P('باب', true), P('شجرة'), P('سمكة')] },
      { kind: 'pick', promptWord: 'جذر',
        caption: 'الجذر بيشرب الماية. إيه اللي بيشيل النبتة؟',
        choices: [P('ساق', true), P('بذرة'), P('وردة')] },
      { kind: 'pick', promptWord: 'وردة',
        caption: 'الزهرة بتدي إيه؟',
        choices: [P('بذرة', true), P('ساق'), P('جذر')] }
    ]
  });

  /* ---------- kg1-dis-3  مدرستي ----------
     الأشياء اللي في الحقيبة. الفصل والسبورة والمعلمة مالهمش صور، فالدرس
     بيقف عند اللي بيتصور بصدق. */
  L.push({
    id: 'kg1-dis-3',
    title: 'مدرستي',
    lesson: '../../l/kg1-dis-3/',
    questions: [
      { kind: 'pick', promptWord: 'حقيبة', caption: 'إيه اللي بنقرا فيه؟',
        choices: [P('كتاب', true), P('كوب'), P('كرة')] },
      { kind: 'pick', promptWord: 'كتاب', caption: 'إيه اللي بنكتب بيه؟',
        choices: [P('قلم', true), P('مقص'), P('كوب')] },
      { kind: 'pick', promptWord: 'قلم', caption: 'إيه اللي بنقص بيه؟',
        choices: [P('مقص', true), P('طبل'), P('تفاحة')] }
    ]
  });

  /* ---------- kg1-dis-5  كيف أعتني؟ ----------
     جولتين بس: النضافة والأكل الصحي. الباقي (النوم، الاستحمام، فرشاة الأسنان)
     محتاج صور طفل مش موجودة. */
  L.push({
    id: 'kg1-dis-5',
    title: 'كيف أعتني؟',
    lesson: '../../l/kg1-dis-5/',
    questions: [
      { kind: 'pick', promptWord: 'ماء', caption: 'بإيه نغسل إيدينا مع الماية؟',
        choices: [P('صابون', true), P('كوب'), P('كرة')] },
      { kind: 'pick', promptWord: 'تفاحة', caption: 'إيه كمان أكل صحي؟',
        choices: [P('جزر', true), P('كعكة'), P('سكر')] }
    ]
  });

  /* ---------- kg1-dis-6  أين أجد الماء؟ ---------- */
  L.push({
    id: 'kg1-dis-6',
    title: 'أين أجد الماء؟',
    lesson: '../../l/kg1-dis-6/',
    questions: [
      { kind: 'pick', promptWord: 'سمكة', caption: 'مين كمان بيعيش في الماية؟',
        choices: [P('سلحفاة', true), P('قطة'), P('كلب')] },
      { kind: 'pick', promptWord: 'ماء', caption: 'إيه اللي بيمشي على الماية؟',
        choices: [P('مركب', true), P('سيارة'), P('طائرة')] }
    ]
  });

  /* ---------- kg1-dis-8  الشمس والظل ---------- */
  L.push({
    id: 'kg1-dis-8',
    title: 'الشمس والظل',
    lesson: '../../l/kg1-dis-8/',
    questions: [
      { kind: 'pick', promptWord: 'قمر', caption: 'إيه اللي بيضي في النهار؟',
        choices: [P('شمس', true), P('نجمة'), P('غيمة')] },
      { kind: 'pick', promptWord: 'شمس', caption: 'إيه اللي بنشوفه في السما بالليل؟',
        choices: [P('قمر', true), P('غيمة'), P('شجرة')] }
    ]
  });

  /* ---------- kg1-dis-9  من أين يمكنني الشراء؟ ----------
     حاجة ضد رغبة. المتاجر والمهن مالهمش صور. */
  L.push({
    id: 'kg1-dis-9',
    title: 'من أين يمكنني الشراء؟',
    lesson: '../../l/kg1-dis-9/',
    questions: [
      { kind: 'pick', promptWord: 'خبز', caption: 'إيه كمان حاجة مش بنستغنى عنها؟',
        choices: [P('ماء', true), P('لعبة'), P('كعكة')] },
      { kind: 'pick', promptWord: 'لعبة', caption: 'إيه اللي رغبة مش حاجة؟',
        choices: [P('كعكة', true), P('خبز'), P('ماء')] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
