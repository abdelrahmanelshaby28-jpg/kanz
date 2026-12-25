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
})(typeof window !== 'undefined' ? window : globalThis);
