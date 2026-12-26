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
  function P(word, ok, label) {
    var e = g.KANZ_WORD(word);
    return { word: word, label: label || word, img: BASE + e.file, ok: !!ok };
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

  /* ---------- kg1-dis-4  صغار الكائنات ----------
     سيقان الحيوانات وموطنها. الجرو والمهر والباندا والحمار الوحشي مالهمش صور،
     فالجولة على الحيوانات اللي ليها صورة، والسؤال عن السيقان والموطن. */
  L.push({
    id: 'kg1-dis-4',
    title: 'صغار الكائنات',
    lesson: '../../l/kg1-dis-4/',
    questions: [
      { kind: 'pick', promptWord: 'حصان', caption: 'الحصان عنده أربع سيقان. مين كمان عنده أربع؟',
        choices: [P('فيل', true), P('نعامة'), P('نملة')] },
      { kind: 'pick', promptWord: 'نعامة', caption: 'النعامة عنده ساقين. مين كمان عنده ساقين؟',
        choices: [P('دجاجة', true), P('كلب'), P('جمل')] },
      { kind: 'pick', promptWord: 'جمل', caption: 'الجمل بيعيش في الصحرا. مين بيعيش في الغابة؟',
        choices: [P('نملة', true), P('دلفين'), P('حصان')] },
      { kind: 'pick', promptWord: 'دلفين', caption: 'الدلفين بيعيش في البحر. مين كمان بيعيش في الماية؟',
        choices: [P('سمكة', true), P('جمل'), P('نعامة')] },
      { kind: 'pick', promptWord: 'كلب', caption: 'الكلب بيعيش معانا في البيت. مين كمان بنربيه في البيت؟',
        choices: [P('قطة', true), P('فيل'), P('نعامة')] }
    ]
  });

  /* ---------- kg1-dis-7  حركة الأشياء ----------
     التدحرج والانزلاق والمواد. الصخرة والمنزلق والسلّم مالهمش صور؛ الجولات على
     اللي بيتدحرج وعلى المواد اللي ليها صورة في المكتبة. */
  L.push({
    id: 'kg1-dis-7',
    title: 'حركة الأشياء',
    lesson: '../../l/kg1-dis-7/',
    questions: [
      { kind: 'pick', promptWord: 'كرة', caption: 'الكورة بتتدحرج. مين كمان بيتدحرج؟',
        choices: [P('برتقال', true), P('قلم'), P('كتاب')] },
      { kind: 'pick', promptWord: 'مقص', caption: 'المقص من المعدن. مين كمان من المعدن؟',
        choices: [P('مفتاح', true), P('كتاب'), P('زجاجة')] },
      { kind: 'pick', promptWord: 'كتاب', caption: 'الكتاب من الورق. مين كمان من الورق؟',
        choices: [P('ظرف', true), P('زجاجة'), P('كرة')] },
      { kind: 'pick', promptWord: 'زجاجة', caption: 'الزجاجة من البلاستيك. مين كمان من البلاستيك؟',
        choices: [P('دلو', true), P('كتاب'), P('برتقال')] },
      { kind: 'pick', promptWord: 'دراجة', caption: 'الدراجة عجلاتها بتتدحرج. إيه اللي بنشيل بيه الماية؟',
        choices: [P('دلو', true), P('قلم'), P('مفتاح')] }
    ]
  });

  /* ---------- kg1-dis-11  التعبير عن المشاعر بالرسم ----------
     الوشوش الأربعة موجودة في المكتبة، واللوحة والكرسي والشباك وأدوات الرسم. */
  L.push({
    id: 'kg1-dis-11',
    title: 'التعبير عن المشاعر بالرسم',
    lesson: '../../l/kg1-dis-11/',
    questions: [
      { kind: 'pick', promptWord: 'سعيد', caption: 'الوش ده مبسوط. مين الوش الخايف؟',
        choices: [P('خائف', true), P('حزين'), P('غضب', false, 'غاضب')] },
      { kind: 'pick', promptWord: 'حزين', caption: 'الوش ده زعلان. مين الوش المبسوط؟',
        choices: [P('سعيد', true), P('خائف'), P('غضب', false, 'غاضب')] },
      { kind: 'pick', promptWord: 'لوحة', caption: 'اللوحة دي فيها إيه؟',
        choices: [P('كرسي', true), P('موز'), P('قطار')] },
      { kind: 'pick', promptWord: 'كرسي', caption: 'الكرسي ده في اللوحة. مين كمان في اللوحة؟',
        choices: [P('شباك', true), P('موز'), P('حافلة')] },
      { kind: 'pick', promptWord: 'شباك', caption: 'في اللوحة كرسي وشباك. مين كمان في اللوحة؟',
        choices: [P('مائدة', true), P('موز'), P('حافلة')] }
    ]
  });

  /* ---------- kg2-dis-4  عالمنا الطبيعي ---------- */
  L.push({
    id: 'kg2-dis-4',
    title: 'عالمنا الطبيعي',
    lesson: '../../l/kg2-dis-4/',
    questions: [
      { kind: 'pick', promptWord: 'سمكة', caption: 'السمكة بتعيش في الماية. مين كمان بيعيش في الماية؟',
        choices: [P('دلفين', true), P('قطة'), P('حمامة')] },
      { kind: 'pick', promptWord: 'عصفور', caption: 'العصفور بيعيش فين؟',
        choices: [P('شجرة', true), P('غيمة'), P('حافلة')] },
      { kind: 'pick', promptWord: 'ساق', caption: 'الساق بتطلع فوق. إيه اللي تحت التراب؟',
        choices: [P('جذر', true), P('ورقة'), P('زهرة')] },
      { kind: 'pick', promptWord: 'ورقة', caption: 'الورقة جزء من النبات. مين كمان جزء منه؟',
        choices: [P('ساق', true), P('كلب'), P('ماء')] },
      { kind: 'pick', promptWord: 'كلب', caption: 'الكلب حيوان. مين كمان حيوان؟',
        choices: [P('قطة', true), P('شمس'), P('شجرة')] },
      { kind: 'pick', promptWord: 'شمس', caption: 'الشمس بتدي ضوء في النهار. مين بيدي ضوء بالليل؟',
        choices: [P('قمر', true), P('غيمة'), P('جبل')] }
    ]
  });

  /* ---------- kg2-dis-5  عالم من صنع الإنسان ----------
     خلق الله / صنع الإنسان. المواد (خشب ومعدن وقماش وبلاستيك) مالها صور في
     المكتبة، فالجولات على الأشياء نفسها. */
  L.push({
    id: 'kg2-dis-5',
    title: 'عالم من صنع الإنسان',
    lesson: '../../l/kg2-dis-5/',
    questions: [
      { kind: 'pick', promptWord: 'بيت', caption: 'البيت من صنع الإنسان. مين كمان من صنعه؟',
        choices: [P('سيارة', true), P('شجرة'), P('شمس')] },
      { kind: 'pick', promptWord: 'شجرة', caption: 'الشجرة خلقها الله. مين كمان خلقه الله؟',
        choices: [P('جبل', true), P('كرسي'), P('كتاب')] },
      { kind: 'pick', promptWord: 'كرسي', caption: 'الكرسي من صنع الإنسان. مين كمان؟',
        choices: [P('كتاب', true), P('حافلة'), P('شمس')] },
      { kind: 'pick', promptWord: 'شمس', caption: 'الشمس خلقه الله. مين كمان خلقه الله؟',
        choices: [P('شجرة', true), P('كرسي'), P('سيارة')] }
    ]
  });

  /* ---------- kg2-dis-6  مجتمعنا ----------
     المباني والمهن ووسائل النقل. البنك والمال ومقياس الحرارة مالهمش صور. */
  L.push({
    id: 'kg2-dis-6',
    title: 'مرحبًا بكم في مجتمعنا',
    lesson: '../../l/kg2-dis-6/',
    questions: [
      { kind: 'pick', promptWord: 'سفينة', caption: 'السفينة بتمشي في البحر. مين كمان بيمشي في الماية؟',
        choices: [P('قارب', true), P('قطار'), P('طائرة')] },
      { kind: 'pick', promptWord: 'قطار', caption: 'القطار بيمشي على القضبان. مين كمان بيمشي على الأرض؟',
        choices: [P('حافلة', true), P('طائرة'), P('سفينة')] },
      { kind: 'pick', promptWord: 'طائرة', caption: 'الطائرة بتطير في السما. مين كمان بيطير؟',
        choices: [P('صاروخ', true), P('حافلة'), P('قطار')] },
      { kind: 'pick', promptWord: 'طبيب', caption: 'الطبيب بيعالج المرضى. مين بيعلّم في المدرسة؟',
        choices: [P('معلمة', true), P('فلاح'), P('جندي')] },
      { kind: 'pick', promptWord: 'بيت', caption: 'في مدينتنا بيت ومدرسة. مين كمان بنلاقيه في المدينة؟',
        choices: [P('مسجد', true), P('مزرعة'), P('جبل')] }
    ]
  });

  /* ---------- kg2-dis-10  قصص نرويها بالرسم ---------- */
  L.push({
    id: 'kg2-dis-10',
    title: 'قصص نرويها بالرسم',
    lesson: '../../l/kg2-dis-10/',
    questions: [
      { kind: 'pick', promptWord: 'مقص', caption: 'ده مقص. بنلوّن بإيه؟',
        choices: [P('ألوان', true), P('حافلة'), P('شمس')] },
      { kind: 'pick', promptWord: 'ألوان', caption: 'العلبة دي فيها ألوان. بنعمل بيها إيه؟',
        choices: [P('لوحة', true), P('مائدة'), P('حافلة')] },
      { kind: 'pick', promptWord: 'فيل', caption: 'بنلوّن الفيل. مين كمان ممكن نلوّنه؟',
        choices: [P('فراشة', true), P('شمس'), P('بيت')] },
      { kind: 'pick', promptWord: 'فراشة', caption: 'الفراشة بتقف على إيه؟',
        choices: [P('وردة', true), P('حافلة'), P('كتاب')] }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
