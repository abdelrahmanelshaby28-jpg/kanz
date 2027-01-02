/* ============================================================
   فهرس الموقع
   لإضافة درس جديد:
   1) ضع ملف الدرس داخل content/lessons/
   2) أضف سطرًا له في LESSONS تحت "الصف/المادة"
   ============================================================ */

// رقم إصدار المحتوى: يُضاف لعناوين ملفات الدروس حتى يحمّل المتصفح أحدث نسخة
window.BUILD = "20270102uf";

const SUBJECTS = {
  arabic:     { name: "اللغة العربية",        icon: "📖" },
  discovery:  { name: "اكتشف",                icon: "🔍" },
  english:    { name: "اللغة الإنجليزية",     icon: "🔤" },
  english2:   { name: "إنجليزي كلغة تانية",   icon: "🇬🇧" },
  math:       { name: "الرياضيات",            icon: "➗" },
  math_en:    { name: "Math (لغات)",          icon: "📐" },
  math_fr:    { name: "Math (فرنساوي)",        icon: "🔢" },
  science:    { name: "العلوم",               icon: "🔬" },
  science_en: { name: "Science (لغات)",       icon: "🧪" },
  social:     { name: "الدراسات الاجتماعية",  icon: "🌍" },
  religion:   { name: "التربية الدينية",      icon: "🕌" },
  ict:        { name: "تكنولوجيا المعلومات",  icon: "💻" },
  french:     { name: "اللغة الفرنسية",       icon: "🥐" },
  theater: { name: "التربية المسرحية", icon: "🎭" },
  industry: { name: "مهارات الصناعة وريادة الأعمال", icon: "🛠️" },
  media: { name: "الإعلام التربوي", icon: "📰" },
  libraries: { name: "المكتبات ومهارات البحث", icon: "📚" },
  physics:    { name: "الفيزياء",             icon: "⚡" },
  chemistry:  { name: "الكيمياء",             icon: "⚗️" },
  biology:    { name: "الأحياء",              icon: "🧬" },
  history:    { name: "التاريخ",              icon: "🏛️" },
  programming:{ name: "البرمجة والذكاء الاصطناعي", icon: "🤖" },
  philosophy: { name: "الفلسفة والمنطق",     icon: "🧠" },
  integrated_science: { name: "العلوم المتكاملة", icon: "🌊" }
};

// الدروس المتاحة: "معرّف الصف/معرّف المادة": [ دروس ]
const LESSONS = {
  // رياضيات الصف السادس (منهج 2027): 7 وحدات
  "p6/math": [
    { id: "p6-math-1-1", unit: "قابلية القسمة والعوامل والمضاعفات", title: "قابلية القسمة", file: "p6-math-u1.js" },
    { id: "p6-math-1-2", unit: "قابلية القسمة والعوامل والمضاعفات", title: "تحليل العدد إلى عوامله الأولية", file: "p6-math-u1.js" },
    { id: "p6-math-1-3", unit: "قابلية القسمة والعوامل والمضاعفات", title: "كتابة تعبيرات عددية باستخدام ع.م.أ", file: "p6-math-u1.js" },
    { id: "p6-math-1-4", unit: "قابلية القسمة والعوامل والمضاعفات", title: "تحليل المضاعف المشترك الأصغر", file: "p6-math-u1.js" },
    { id: "p6-math-2-1", unit: "الأعداد النسبية", title: "استخدام خط الأعداد لوصف البيانات", file: "p6-math-u2.js" },
    { id: "p6-math-2-5", unit: "الأعداد النسبية", title: "استخدام خط الأعداد والرموز لمقارنة الأعداد", file: "p6-math-u2.js" },
    { id: "p6-math-2-2", unit: "الأعداد النسبية", title: "تحليل الأعداد النسبية باستخدام النماذج", file: "p6-math-u2.js" },
    { id: "p6-math-2-3", unit: "الأعداد النسبية", title: "مقارنة الأعداد النسبية وترتيبها", file: "p6-math-u2.js" },
    { id: "p6-math-2-4", unit: "الأعداد النسبية", title: "استكشاف القيمة المطلقة", file: "p6-math-u2.js" },
    { id: "p6-math-2-6", unit: "الأعداد النسبية", title: "مقارنة القيم المطلقة", file: "p6-math-u2.js" },
    { id: "p6-math-3-1", unit: "المقادير الجبرية", title: "تكوين تعبيرات رياضية", file: "p6-math-u3.js" },
    { id: "p6-math-3-5", unit: "المقادير الجبرية", title: "تحليل التعبيرات الرياضية", file: "p6-math-u3.js" },
    { id: "p6-math-3-2", unit: "المقادير الجبرية", title: "كتابة مقادير جبرية", file: "p6-math-u3.js" },
    { id: "p6-math-3-3", unit: "المقادير الجبرية", title: "ترتيب العمليات والأسس", file: "p6-math-u3.js" },
    { id: "p6-math-3-6", unit: "المقادير الجبرية", title: "إيجاد قيمة المقدار الجبري", file: "p6-math-u3.js" },
    { id: "p6-math-3-7", unit: "المقادير الجبرية", title: "تطبيقات على المقادير الجبرية", file: "p6-math-u3.js" },
    { id: "p6-math-3-4", unit: "المقادير الجبرية", title: "تحديد المقادير الجبرية المتكافئة", file: "p6-math-u3.js" },
    { id: "p6-math-4-1", unit: "المعادلات والمتباينات", title: "حل المعادلات الجبرية", file: "p6-math-u4.js" },
    { id: "p6-math-4-2", unit: "المعادلات والمتباينات", title: "استكشاف المتباينات", file: "p6-math-u4.js" },
    { id: "p6-math-4-3", unit: "المعادلات والمتباينات", title: "حل المتباينات", file: "p6-math-u4.js" },
    { id: "p6-math-5-1", unit: "المتغيرات التابعة والمستقلة", title: "العلاقة بين المتغير التابع والمتغير المستقل", file: "p6-math-u5.js" },
    { id: "p6-math-5-4", unit: "المتغيرات التابعة والمستقلة", title: "تطبيقات على المتغيرات التابعة والمستقلة", file: "p6-math-u5.js" },
    { id: "p6-math-5-2", unit: "المتغيرات التابعة والمستقلة", title: "تحليل العلاقة بين المتغير التابع والمستقل", file: "p6-math-u5.js" },
    { id: "p6-math-5-3", unit: "المتغيرات التابعة والمستقلة", title: "التمثيل البياني للمتغيرات التابعة والمستقلة", file: "p6-math-u5.js" },
    { id: "p6-math-6-1", unit: "توزيع البيانات", title: "البيانات والأسئلة الإحصائية", file: "p6-math-u6.js" },
    { id: "p6-math-6-2", unit: "توزيع البيانات", title: "استكشاف المدرج التكراري", file: "p6-math-u6.js" },
    { id: "p6-math-6-4", unit: "توزيع البيانات", title: "تمثيل البيانات بالمدرج التكراري", file: "p6-math-u6.js" },
    { id: "p6-math-6-3", unit: "توزيع البيانات", title: "استكشاف المخطط الصندوقي", file: "p6-math-u6.js" },
    { id: "p6-math-6-5", unit: "توزيع البيانات", title: "تطبيقات على التمثيلات البيانية", file: "p6-math-u6.js" },
    { id: "p6-math-7-4", unit: "مقاييس النزعة المركزية والانتشار", title: "استكشاف توازن مجموعات البيانات", file: "p6-math-u7.js" },
    { id: "p6-math-7-1", unit: "مقاييس النزعة المركزية والانتشار", title: "تفسير الوسط الحسابي", file: "p6-math-u7.js" },
    { id: "p6-math-7-2", unit: "مقاييس النزعة المركزية والانتشار", title: "استكشاف الوسيط والمنوال والقيم المتطرفة", file: "p6-math-u7.js" },
    { id: "p6-math-7-3", unit: "مقاييس النزعة المركزية والانتشار", title: "استكشاف المدى", file: "p6-math-u7.js" }
  ],
  // Science (لغات) للصف السادس: نفس منهج العلوم بالإنجليزية. ملفات الدروس تحمل lang: "en"
  "p6/science_en": [
    { id: "p6-scie-1-1", unit: "Chapter 1: Conditions for Burning", title: "How Things Burn and Air", file: "p6-scie-1-1.js" },
    { id: "p6-scie-1-2", unit: "Chapter 1: Conditions for Burning", title: "The Role of Oxygen", file: "p6-scie-1-2.js" },
    { id: "p6-scie-1-3", unit: "Chapter 1: Conditions for Burning", title: "Air After Burning", file: "p6-scie-1-3.js" },
    { id: "p6-scie-2-1", unit: "Chapter 2: Respiration", title: "How Breathing Works", file: "p6-scie-2-1.js" },
    { id: "p6-scie-2-2", unit: "Chapter 2: Respiration", title: "How Lungs Work", file: "p6-scie-2-2.js" },
    { id: "p6-scie-3-1", unit: "Chapter 3: Digestion", title: "Where Food Goes", file: "p6-scie-3-1.js" },
    { id: "p6-scie-3-2", unit: "Chapter 3: Digestion", title: "The Function of Saliva", file: "p6-scie-3-2.js" },
    { id: "p6-scie-3-3", unit: "Chapter 3: Digestion", title: "How Absorption Works", file: "p6-scie-3-3.js" },
    { id: "p6-scie-4-1", unit: "Chapter 4: Blood Circulation and Excretion", title: "Heart and Blood", file: "p6-scie-4-1.js" },
    { id: "p6-scie-4-2", unit: "Chapter 4: Blood Circulation and Excretion", title: "How the Kidneys Work", file: "p6-scie-4-2.js" },
    { id: "p6-scie-4-3", unit: "Chapter 4: Blood Circulation and Excretion", title: "Various Organs", file: "p6-scie-4-3.js" },
    { id: "p6-scie-5-1", unit: "Chapter 5: Photosynthesis", title: "Sunlight and Starch", file: "p6-scie-5-1.js" },
    { id: "p6-scie-5-2", unit: "Chapter 5: Photosynthesis", title: "Gas Exchange in Plants", file: "p6-scie-5-2.js" },
    { id: "p6-scie-6-1", unit: "Chapter 6: Transportation of Water in Plants", title: "Transpiration", file: "p6-scie-6-1.js" },
    { id: "p6-scie-6-2", unit: "Chapter 6: Transportation of Water in Plants", title: "The Path of Water", file: "p6-scie-6-2.js" },
    { id: "p6-scie-7-1", unit: "Chapter 7: Food Chain", title: "Food Chain", file: "p6-scie-7-1.js" },
    { id: "p6-scie-7-2", unit: "Chapter 7: Food Chain", title: "Living Organisms, Water and Air", file: "p6-scie-7-2.js" },
    { id: "p6-scie-8-1", unit: "Chapter 8: Food Chains in Egypt", title: "Desert and Nile Food Chains", file: "p6-scie-8-1.js" },
    { id: "p6-scie-9-1", unit: "Chapter 9: Properties of Solutions", title: "Grouping Solutions", file: "p6-scie-9-1.js" },
    { id: "p6-scie-9-2", unit: "Chapter 9: Properties of Solutions", title: "What Is Dissolved in Solutions", file: "p6-scie-9-2.js" },
    { id: "p6-scie-10-1", unit: "Chapter 10: Reaction Between Solutions and Metals", title: "Aqueous Solutions and Metals", file: "p6-scie-10-1.js" },
    { id: "p6-scie-10-2", unit: "Chapter 10: Reaction Between Solutions and Metals", title: "What Is Left After Evaporation", file: "p6-scie-10-2.js" }
  ],
  "p6/arabic": [
    { id: "p6-ar-1-1", file: "p6-ar-1-1.js", unit: "الوحدة 1: أطوّر ذاتي", title: "الاستماع: سمر تطوّر نفسها" },
    { id: "p6-ar-1-2", file: "p6-ar-1-2.js", unit: "الوحدة 1: أطوّر ذاتي", title: "القراءة: كنز لا يقدّر بثمن" },
    { id: "p6-ar-1-3", file: "p6-ar-1-3.js", unit: "الوحدة 1: أطوّر ذاتي", title: "النحو: الاسم النكرة والاسم المعرفة" },
    { id: "p6-ar-1-4", file: "p6-ar-1-4.js", unit: "الوحدة 1: أطوّر ذاتي", title: "الإملاء: الهمزة المتوسطة على الألف" },
    { id: "p6-ar-1-5", file: "p6-ar-1-5.js", unit: "الوحدة 1: أطوّر ذاتي", title: "القراءة: اصنع قرارك" },
    { id: "p6-ar-1-6", file: "p6-ar-1-6.js", unit: "الوحدة 1: أطوّر ذاتي", title: "النحو: أنواع المعارف" },
    { id: "p6-ar-1-7", file: "p6-ar-1-7.js", unit: "الوحدة 1: أطوّر ذاتي", title: "النص الشعري: إلى الشباب" },
    { id: "p6-ar-1-8", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "التحدث: الوقت من ذهب" },
    { id: "p6-ar-1-9", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "الكتابة: نص معلوماتي" },
    { id: "p6-ar-1-10", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "الإملاء: تطبيقات على الهمزة المتوسطة على الألف" },
    { id: "p6-ar-1-11", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "التحدث: اصنع قرارك" },
    { id: "p6-ar-1-12", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "الكتابة: تطبيقات على كتابة النص المعلوماتي" },
    { id: "p6-ar-1-13", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "قصص للتوعية: القيادة بالأخلاق لا بالسخرية" },
    { id: "p6-ar-1-14", file: "p6-ar-u1b.js", unit: "الوحدة 1: أطوّر ذاتي", title: "عودة للقراءة مع الأسرة: مسرحية «فكر قبل أن تفعل» — المشهد الأول" },
    { id: "p6-ar-2-1", file: "p6-ar-2-1.js", unit: "الوحدة 2: أنا مسئول", title: "الاستماع: من هم الناجحون؟" },
    { id: "p6-ar-2-2", file: "p6-ar-2-2.js", unit: "الوحدة 2: أنا مسئول", title: "القراءة: قوة الكلمات" },
    { id: "p6-ar-2-3", file: "p6-ar-2-3.js", unit: "الوحدة 2: أنا مسئول", title: "النحو: الأسماء الخمسة" },
    { id: "p6-ar-2-4", file: "p6-ar-2-4.js", unit: "الوحدة 2: أنا مسئول", title: "الإملاء: الهمزة المتوسطة على الياء (النبرة)" },
    { id: "p6-ar-2-5", file: "p6-ar-2-5.js", unit: "الوحدة 2: أنا مسئول", title: "القراءة: سر القوة والنجاح" },
    { id: "p6-ar-2-6", file: "p6-ar-2-6.js", unit: "الوحدة 2: أنا مسئول", title: "النحو: أنواع الخبر" },
    { id: "p6-ar-2-7", file: "p6-ar-2-7.js", unit: "الوحدة 2: أنا مسئول", title: "النص الشعري: بناء المجد" },
    { id: "p6-ar-2-8", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "التحدث: أثر الكلمة" },
    { id: "p6-ar-2-9", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "الكتابة: التقرير" },
    { id: "p6-ar-2-10", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "الإملاء: الهمزة المتوسطة على الياء (النبرة)" },
    { id: "p6-ar-2-11", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "التحدث: كن مسئولًا" },
    { id: "p6-ar-2-12", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "الكتابة: تطبيقات على كتابة التقرير" },
    { id: "p6-ar-2-13", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "قصص: إيجابية لا تردد" },
    { id: "p6-ar-2-14", file: "p6-ar-u2b.js", unit: "الوحدة 2: أنا مسئول", title: "المسرحية: المشهد الثاني" },
    { id: "p6-ar-3-1", file: "p6-ar-3-1.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "الاستماع: من الخيال إلى الواقع" },
    { id: "p6-ar-3-2", file: "p6-ar-3-2.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "القراءة: من وراء الكاميرا؟" },
    { id: "p6-ar-3-3", file: "p6-ar-3-3.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "النحو: كان وأخواتها" },
    { id: "p6-ar-3-4", file: "p6-ar-3-4.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "الإملاء: الهمزة المتوسطة على الواو" },
    { id: "p6-ar-3-5", file: "p6-ar-3-5.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "القراءة: رحلة إلى المستقبل" },
    { id: "p6-ar-3-6", file: "p6-ar-3-6.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "النحو: إنّ وأخواتها" },
    { id: "p6-ar-3-7", file: "p6-ar-3-7.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "النص الشعري: سعادة الأوطان" },
    { id: "p6-ar-3-8", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "التحدث: التكنولوجيا في حياتي" },
    { id: "p6-ar-3-9", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "الكتابة: تطبيقات على كتابة نص معلوماتي" },
    { id: "p6-ar-3-10", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "الإملاء: تطبيقات كتابة الهمزة المتوسطة على الواو" },
    { id: "p6-ar-3-11", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "التحدث: الخيال والإبداع" },
    { id: "p6-ar-3-12", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "الكتابة: تطبيقات كتابة تقرير — مسابقة المخترع الصغير" },
    { id: "p6-ar-3-13", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "قصص للتوعية: اتخذ القرار الصحيح" },
    { id: "p6-ar-3-14", file: "p6-ar-u3b.js", unit: "الوحدة 3: العلم والخيال والمستقبل", title: "المسرحية: المشهد الثالث — سقوط المجرم" },
  ],
  "p6/english": [
    { id: "p6-en-1-1", file: "p6-en-1-1.js", unit: "Unit 1: Amazing Places in Egypt", title: "Lesson 1: A Day in Egypt" },
    { id: "p6-en-1-2", file: "p6-en-1-2.js", unit: "Unit 1: Amazing Places in Egypt", title: "Lesson 2: The Beauty of Ras Mohamed + Present Simple" },
    { id: "p6-en-1-3", file: "p6-en-1-3.js", unit: "Unit 1: Amazing Places in Egypt", title: "Lesson 3: Around Egypt + the /er/ sound" },
    { id: "p6-en-1-4", file: "p6-en-1-4.js", unit: "Unit 1: Amazing Places in Egypt", title: "Lessons 4 & 5: A Day in My School / Think and Create" },
    { id: "p6-en-2-1", file: "p6-en-2-1.js", unit: "Unit 2: Our Nature", title: "Lesson 1: Caring for Plants" },
    { id: "p6-en-2-2", file: "p6-en-2-2.js", unit: "Unit 2: Our Nature", title: "Lesson 2: How's the Weather in Your City? + Present Continuous" },
    { id: "p6-en-2-3", file: "p6-en-2-3.js", unit: "Unit 2: Our Nature", title: "Lesson 3: The Wonderful Nile River + /e/ and /ɪ/" },
    { id: "p6-en-2-4", file: "p6-en-2-4.js", unit: "Unit 2: Our Nature", title: "Lessons 4 & 5: Unforgettable Trip to Wadi El Rayan" },
    { id: "p6-en-3-1", file: "p6-en-3-1.js", unit: "Unit 3: Community Builders", title: "Lesson 1: Jobs That Help the Community" },
    { id: "p6-en-3-2", file: "p6-en-3-2.js", unit: "Unit 3: Community Builders", title: "Lesson 2: Let's Help Our Community + can / be able to" },
    { id: "p6-en-3-3", file: "p6-en-3-3.js", unit: "Unit 3: Community Builders", title: "Lesson 3: The Proud Rose + Syllables and Stress" },
    { id: "p6-en-3-4", file: "p6-en-3-4.js", unit: "Unit 3: Community Builders", title: "Lessons 4 & 5: A Biography of an Egyptian Hero" },
    { id: "p6-en-4-1", file: "p6-en-4-1.js", unit: "Unit 4: Resources Around Us", title: "Lesson 1: Materials of Ancient Egypt" },
    { id: "p6-en-4-2", file: "p6-en-4-2.js", unit: "Unit 4: Resources Around Us", title: "Lesson 2: Let's Use Energy Wisely! + must / should" },
    { id: "p6-en-4-3", file: "p6-en-4-3.js", unit: "Unit 4: Resources Around Us", title: "Lesson 3: Gifts from Under the Ground + long/short «oo»" },
    { id: "p6-en-4-4", file: "p6-en-4-4.js", unit: "Unit 4: Resources Around Us", title: "Lessons 4 & 5: Man-Made Resources" },
    { id: "p6-en-5-1", file: "p6-en-5-1.js", unit: "Unit 5: Made in Egypt", title: "Lesson 1: The Grand Egyptian Museum" },
    { id: "p6-en-5-2", file: "p6-en-5-2.js", unit: "Unit 5: Made in Egypt", title: "Lesson 2: A Dream Comes True (Al Galala) + Past Simple" },
    { id: "p6-en-5-3", file: "p6-en-5-3.js", unit: "Unit 5: Made in Egypt", title: "Lesson 3: The Bundle of Sticks + -ed endings" },
    { id: "p6-en-5-4", file: "p6-en-5-4.js", unit: "Unit 5: Made in Egypt", title: "Lessons 4 & 5: Egypt Goes Green" },
    { id: "p6-en-6-1", file: "p6-en-6-1.js", unit: "Unit 6: The Water Savers", title: "The Water Savers (Story)" },
    { id: "p6-en-6-2", file: "p6-en-6-2.js", unit: "Unit 6: The Water Savers", title: "Unit 6 + Term Review: Grammar & Writing" }
  ],
  "p6/math_en": [
    { id: "p6-me-1-1", file: "p6-me-u1.js", unit: "Divisibility, Factors and Multiples", title: "Divisibility" },
    { id: "p6-me-1-2", file: "p6-me-u1.js", unit: "Divisibility, Factors and Multiples", title: "Factorizing a number to its prime Factors" },
    { id: "p6-me-1-3", file: "p6-me-u1.js", unit: "Divisibility, Factors and Multiples", title: "Writing Expressions Using the G.C.F." },
    { id: "p6-me-1-4", file: "p6-me-u1.js", unit: "Divisibility, Factors and Multiples", title: "Analyzing Least Common Multiples" },
    { id: "p6-me-2-1", file: "p6-me-u2.js", unit: "Rational Numbers", title: "Using a Number Line to Describe Data" },
    { id: "p6-me-2-5", file: "p6-me-u2.js", unit: "Rational Numbers", title: "Using a Number Line and Symbols to Compare Numbers" },
    { id: "p6-me-2-2", file: "p6-me-u2.js", unit: "Rational Numbers", title: "Analyzing Rational Numbers by Using Models" },
    { id: "p6-me-2-3", file: "p6-me-u2.js", unit: "Rational Numbers", title: "Comparing and Ordering Rational Numbers" },
    { id: "p6-me-2-4", file: "p6-me-u2.js", unit: "Rational Numbers", title: "Exploring Absolute Value" },
    { id: "p6-me-2-6", file: "p6-me-u2.js", unit: "Rational Numbers", title: "Comparing Absolute Values" },
    { id: "p6-me-3-1", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Creating Mathematical Expressions" },
    { id: "p6-me-3-5", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Analyzing Mathematical Expressions" },
    { id: "p6-me-3-2", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Writing Algebraic Expressions" },
    { id: "p6-me-3-3", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Ordering of Operations and Exponents" },
    { id: "p6-me-3-6", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Evaluating Algebraic Expressions" },
    { id: "p6-me-3-7", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Applications on Algebraic Expressions" },
    { id: "p6-me-3-4", file: "p6-me-u3.js", unit: "Algebraic Expressions", title: "Determining Equivalent Algebraic Expressions" },
    { id: "p6-me-4-1", file: "p6-me-u4.js", unit: "Equations and Inequalities", title: "Solving Algebraic Equations" },
    { id: "p6-me-4-2", file: "p6-me-u4.js", unit: "Equations and Inequalities", title: "Exploring Inequalities" },
    { id: "p6-me-4-3", file: "p6-me-u4.js", unit: "Equations and Inequalities", title: "Solving Inequalities" },
    { id: "p6-me-5-1", file: "p6-me-u5.js", unit: "Dependent and Independent Variables", title: "The Relationship Between Dependent and Independent Variables" },
    { id: "p6-me-5-4", file: "p6-me-u5.js", unit: "Dependent and Independent Variables", title: "Applications on Dependent and Independent Variables" },
    { id: "p6-me-5-2", file: "p6-me-u5.js", unit: "Dependent and Independent Variables", title: "Analyzing The Relationship Between Dependent and Independent Variables" },
    { id: "p6-me-5-3", file: "p6-me-u5.js", unit: "Dependent and Independent Variables", title: "Graph Representation for Dependent and Independent Variables" },
    { id: "p6-me-6-1", file: "p6-me-u6.js", unit: "Collecting and Representing Data", title: "Data and Statistical Questions" },
    { id: "p6-me-6-2", file: "p6-me-u6.js", unit: "Collecting and Representing Data", title: "Exploring the Histogram" },
    { id: "p6-me-6-4", file: "p6-me-u6.js", unit: "Collecting and Representing Data", title: "Representing Data Using Histograms" },
    { id: "p6-me-6-3", file: "p6-me-u6.js", unit: "Collecting and Representing Data", title: "Exploring Box Plot" },
    { id: "p6-me-6-5", file: "p6-me-u6.js", unit: "Collecting and Representing Data", title: "Applications on Data Representations" },
    { id: "p6-me-7-4", file: "p6-me-u7.js", unit: "Measures of Central Tendency and Spread", title: "Exploring the Balance of Data Sets" },
    { id: "p6-me-7-1", file: "p6-me-u7.js", unit: "Measures of Central Tendency and Spread", title: "Interpreting Mean" },
    { id: "p6-me-7-2", file: "p6-me-u7.js", unit: "Measures of Central Tendency and Spread", title: "Exploring Median, Mode, and Outliers" },
    { id: "p6-me-7-3", file: "p6-me-u7.js", unit: "Measures of Central Tendency and Spread", title: "Exploring The Range" }
  
  ],
  "p6/ict": [
    { id: "p6-ict-1-1", file: "p6-ict-1-1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "شبكات الكمبيوتر" },
    { id: "p6-ict-1-2", file: "p6-ict-1-2.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "التكنولوجيا المستقبلية" },
    { id: "p6-ict-1-3", file: "p6-ict-1-3.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "التكنولوجيا المتطورة لذوي الاحتياجات الخاصة" },
    { id: "p6-ict-1-4", file: "p6-ict-1-4.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "أدوات البحث الرقمي" },
    { id: "p6-ict-1-5", file: "p6-ict-1-5.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "كيف تعمل أنظمة تشغيل الأجهزة؟" },
    { id: "p6-ict-1-6", file: "p6-ict-1-6.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "أنا مصمم مواقع إنترنت" },
    { id: "p6-ict-2-1", file: "p6-ict-2-1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "عالم الألعاب الإلكترونية: متعة وأمان" },
    { id: "p6-ict-2-2", file: "p6-ict-2-2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "حماية بياناتي الرقمية" },
    { id: "p6-ict-2-3", file: "p6-ict-2-3.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "كن بطل الأمن السيبراني" },
    { id: "p6-ict-2-4", file: "p6-ict-2-4.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "التداول المالي" },
    { id: "p6-ict-2-5", file: "p6-ict-2-5.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "الحوسبة السحابية" },
    { id: "p6-ict-2-6", file: "p6-ict-2-6.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "تطبيقات التخزين السحابي" }
  ],
  "p6/religion": [
    { id: "p6-rel-1-1", file: "p6-rel-1-1.js", unit: "الوحدة 1: الرحمة والرفق", title: "الإيمان باليوم الآخر" },
    { id: "p6-rel-1-2", file: "p6-rel-1-2.js", unit: "الوحدة 1: الرحمة والرفق", title: "سورة المعارج (تلاوة وحفظ وتفسير)" },
    { id: "p6-rel-1-3", file: "p6-rel-1-3.js", unit: "الوحدة 1: الرحمة والرفق", title: "ورتّل القرآن ترتيلًا: أحكام الاستعاذة والبسملة" },
    { id: "p6-rel-1-4", file: "p6-rel-1-4.js", unit: "الوحدة 1: الرحمة والرفق", title: "الحج" },
    { id: "p6-rel-1-5", file: "p6-rel-1-5.js", unit: "الوحدة 1: الرحمة والرفق", title: "غزوة حنين" },
    { id: "p6-rel-1-6", file: "p6-rel-1-6.js", unit: "الوحدة 1: الرحمة والرفق", title: "الصحابي الجليل أبو هريرة رضي الله عنه" },
    { id: "p6-rel-1-7", file: "p6-rel-1-7.js", unit: "الوحدة 1: الرحمة والرفق", title: "الرفق بالحيوان" },
    { id: "p6-rel-2-1", file: "p6-rel-2-1.js", unit: "الوحدة 2: الأخوة في الدين", title: "الإيمان بالبعث والنشور" },
    { id: "p6-rel-2-2", file: "p6-rel-2-2.js", unit: "الوحدة 2: الأخوة في الدين", title: "سورة الحاقة (تلاوة وحفظ وتفسير)" },
    { id: "p6-rel-2-3", file: "p6-rel-2-3.js", unit: "الوحدة 2: الأخوة في الدين", title: "ورتّل القرآن ترتيلًا: أحكام الميم الساكنة" },
    { id: "p6-rel-2-4", file: "p6-rel-2-4.js", unit: "الوحدة 2: الأخوة في الدين", title: "أركان الحج" },
    { id: "p6-rel-2-5", file: "p6-rel-2-5.js", unit: "الوحدة 2: الأخوة في الدين", title: "حصار الطائف" },
    { id: "p6-rel-2-6", file: "p6-rel-2-6.js", unit: "الوحدة 2: الأخوة في الدين", title: "الإمام أبو حنيفة النعمان" },
    { id: "p6-rel-2-7", file: "p6-rel-2-7.js", unit: "الوحدة 2: الأخوة في الدين", title: "الاجتهاد في العلم" },
    { id: "p6-rel-3-1", file: "p6-rel-3-1.js", unit: "الوحدة 3: التقوى والعمل الصالح", title: "الإيمان بالحساب والجزاء" },
    { id: "p6-rel-3-2", file: "p6-rel-3-2.js", unit: "الوحدة 3: التقوى والعمل الصالح", title: "سورة القلم (تلاوة وحفظ وتفسير)" },
    { id: "p6-rel-3-3", file: "p6-rel-3-3.js", unit: "الوحدة 3: التقوى والعمل الصالح", title: "آداب الحج" },
    { id: "p6-rel-3-4", file: "p6-rel-3-4.js", unit: "الوحدة 3: التقوى والعمل الصالح", title: "غزوة تبوك" },
    { id: "p6-rel-3-5", file: "p6-rel-3-5.js", unit: "الوحدة 3: التقوى والعمل الصالح", title: "الإمام مالك بن أنس" },
    { id: "p6-rel-3-6", file: "p6-rel-3-6.js", unit: "الوحدة 3: التقوى والعمل الصالح", title: "التقوى" }
  ],
  "p6/social": [
    { id: "p6-soc-1-1", file: "p6-soc-1-1.js", unit: "الوحدة 1: وطننا العربي (خصائص وتحديات)", title: "وطننا العربي: الموقع والأهمية" },
    { id: "p6-soc-1-2", file: "p6-soc-1-2.js", unit: "الوحدة 1: وطننا العربي (خصائص وتحديات)", title: "تضاريس وطننا العربي" },
    { id: "p6-soc-1-3", file: "p6-soc-1-3.js", unit: "الوحدة 1: وطننا العربي (خصائص وتحديات)", title: "وطننا العربي: المناخ والنبات الطبيعي" },
    { id: "p6-soc-1-4", file: "p6-soc-1-4.js", unit: "الوحدة 1: وطننا العربي (خصائص وتحديات)", title: "التحديات البيئية في وطننا العربي" },
    { id: "p6-soc-2-1", file: "p6-soc-2-1.js", unit: "الوحدة 2: الدولة الإسلامية من النشأة إلى العالمية", title: "شبه الجزيرة العربية قبل ظهور الإسلام وبعده" },
    { id: "p6-soc-2-2", file: "p6-soc-2-2.js", unit: "الوحدة 2: الدولة الإسلامية من النشأة إلى العالمية", title: "الهجرة وعالمية الدعوة" },
    { id: "p6-soc-2-3", file: "p6-soc-2-3.js", unit: "الوحدة 2: الدولة الإسلامية من النشأة إلى العالمية", title: "إنجازات الخلفاء الراشدين" },
    { id: "p6-soc-2-4", file: "p6-soc-2-4.js", unit: "الوحدة 2: الدولة الإسلامية من النشأة إلى العالمية", title: "الدولة الإسلامية: الأمويون والعباسيون" },
    { id: "p6-soc-3-1", file: "p6-soc-3-1.js", unit: "الوحدة 3: وطننا العربي والتنمية الاقتصادية", title: "النشاط الزراعي في وطننا العربي" },
    { id: "p6-soc-3-2", file: "p6-soc-3-2.js", unit: "الوحدة 3: وطننا العربي والتنمية الاقتصادية", title: "الثروة الحيوانية والسمكية في وطننا العربي" },
    { id: "p6-soc-3-3", file: "p6-soc-3-3.js", unit: "الوحدة 3: وطننا العربي والتنمية الاقتصادية", title: "المعادن ومصادر الطاقة في وطننا العربي" },
    { id: "p6-soc-3-4", file: "p6-soc-3-4.js", unit: "الوحدة 3: وطننا العربي والتنمية الاقتصادية", title: "النشاط السياحي في وطننا العربي" }
  ],

  // ===================== كي جي 1 (الفصل الدراسي الأول) =====================
  "kg1/arabic": [
    // الترم الأول (كتاب الترم الأول، 96 صفحة): التهيئة 6–29، أنا وأسرتي 30–62، الطبيعة من حولي 63–93
    // ترتيب كتاب الوزارة KG1 ترم أول (الفهرس ص 4): التهيئة 6–29، أنا وأسرتي 30–62، الطبيعة من حولي 63–93
    { id: "kg1-ar-11", file: "kg1-ar-b.js", unit: "الوحدة الأولى: التهيئة", title: "آداب قاعة النشاط ومهارة التحدث" },
    { id: "kg1-ar-1", file: "kg1-ar.js", unit: "الوحدة الأولى: التهيئة", title: "الوعي البصري والصوتي ومهارات الإدراك" },
    { id: "kg1-ar-12", file: "kg1-ar-b.js", unit: "الوحدة الأولى: التهيئة", title: "الاستعداد للكتابة والتمهيد لتعلم الحروف" },
    { id: "kg1-ar-13", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "قصة الاستماع: أسرتي الحبيبة" },
    { id: "kg1-ar-14", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "الدرس الأول: هذا أنا" },
    { id: "kg1-ar-15", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "حرف الألف ( أ )" },
    { id: "kg1-ar-16", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "الدرس الثاني: أمي وأبي" },
    { id: "kg1-ar-17", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "حرف الباء ( ب )" },
    { id: "kg1-ar-18", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "الدرس الثالث: إخوتي وألعابي" },
    { id: "kg1-ar-19", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "حرف الميم ( م )" },
    { id: "kg1-ar-20", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "الدرس الرابع: بيتي الجميل" },
    { id: "kg1-ar-21", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "حرف الحاء ( ح )" },
    { id: "kg1-ar-22", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "الدرس الخامس: جدي وجدتي" },
    { id: "kg1-ar-23", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "حرف الجيم ( ج )" },
    { id: "kg1-ar-24", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "أغنية: أسرتي" },
    { id: "kg1-ar-25", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "حرف الدال ( د )" },
    { id: "kg1-ar-26", file: "kg1-ar-b.js", unit: "الوحدة الثانية: أنا وأسرتي", title: "أنا أعبر وأنا تعلمت (الوحدة الثانية)" },
    { id: "kg1-ar-27", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "أنشطة قصة الاستماع: رحلة أرنوب في الطبيعة" },
    { id: "kg1-ar-28", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "الزهور والألوان" },
    { id: "kg1-ar-29", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "حرف الخاء ( خ )" },
    { id: "kg1-ar-30", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "الدرس الثاني: أشجار خضراء" },
    { id: "kg1-ar-31", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "حرف التاء ( ت )" },
    { id: "kg1-ar-32", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "الدرس الثالث: الشمس والقمر" },
    { id: "kg1-ar-33", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "حرف اللام ( ل )" },
    { id: "kg1-ar-34", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "الدرس الرابع: البحر" },
    { id: "kg1-ar-35", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "حرف السين ( س )" },
    { id: "kg1-ar-36", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "أنا أزرع" },
    { id: "kg1-ar-37", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "حرف النون ( ن )" },
    { id: "kg1-ar-38", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "أغنية: انظر حولك" },
    { id: "kg1-ar-39", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "مراجعة الوحدة الثالثة" },
    { id: "kg1-ar-40", file: "kg1-ar-b.js", unit: "الوحدة الثالثة: الطبيعة من حولي", title: "أنا أعبر وأنا تعلمت (الوحدة الثالثة)" },
    { id: "kg1-ar-77", file: "kg1-ar-story94.js", unit: "قصص استماع الوحدات", title: "قصص استماع الوحدات: رحلة أرنوب في الطبيعة" },
    { id: "kg1-ar-78", file: "kg1-ar-78.js", unit: "مراجعة الحروف", title: "مراجعة الحروف: أنطق وأضع دائرة" },
    // الترم الثاني (كتاب الترم الثاني، 112 صفحة): أنا ونظافتي 10–41، الحيوانات 43–74، حواسي 76–105
    { id: "kg1-ar-42", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "أنا أغسل يدي" },
    { id: "kg1-ar-43", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حرف الراء ( ر )" },
    { id: "kg1-ar-44", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "أسناني نظيفة" },
    { id: "kg1-ar-45", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حرف الفاء ( ف )" },
    { id: "kg1-ar-46", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "ملابسي نظيفة ومرتبة" },
    { id: "kg1-ar-47", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حرف الكاف ( ك )" },
    { id: "kg1-ar-48", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حجرتي نظيفة" },
    { id: "kg1-ar-49", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حرف القاف ( ق )" },
    { id: "kg1-ar-50", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "قاعتي نظيفة" },
    { id: "kg1-ar-51", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حرف الياء ( ي )" },
    { id: "kg1-ar-52", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "حرف العين ( ع )" },
    { id: "kg1-ar-53", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الأولى: أنا ونظافتي", title: "أنا أعبر وأنا تعلمت (الوحدة الأولى)" },
    { id: "kg1-ar-54", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حيوانات المزرعة" },
    { id: "kg1-ar-55", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حرف الشين ( ش )" },
    { id: "kg1-ar-56", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حيوانات الغابة" },
    { id: "kg1-ar-57", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حرف الواو ( و )" },
    { id: "kg1-ar-58", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "الكائنات البحرية" },
    { id: "kg1-ar-59", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حرف الهاء ( ه )" },
    { id: "kg1-ar-60", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "الطيور" },
    { id: "kg1-ar-61", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حرف الذال ( ذ )" },
    { id: "kg1-ar-62", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "الحشرات" },
    { id: "kg1-ar-63", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حرف الظاء ( ظ )" },
    { id: "kg1-ar-64", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "حرف الزاي ( ز )" },
    { id: "kg1-ar-65", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثانية: الحيوانات", title: "أنا أعبر وأنا تعلمت (الوحدة الثانية)" },
    { id: "kg1-ar-66", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "أسمع" },
    { id: "kg1-ar-67", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "حرف الطاء ( ط )" },
    { id: "kg1-ar-68", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "أرى" },
    { id: "kg1-ar-69", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "حرف الصاد ( ص )" },
    { id: "kg1-ar-70", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "أشم" },
    { id: "kg1-ar-71", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "حرف الضاد ( ض )" },
    { id: "kg1-ar-72", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "أتذوق" },
    { id: "kg1-ar-73", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "حرف الثاء ( ث )" },
    { id: "kg1-ar-74", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "ألمس" },
    { id: "kg1-ar-75", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "حرف الغين ( غ )" },
    { id: "kg1-ar-76", file: "kg1-ar-u4.js", unit: "الترم الثاني – الوحدة الثالثة: حواسي", title: "مراجعة الترم الثاني" },
    // دروس الحروف القديمة (قبل ما كتاب الترم الثاني يوصل): محفوظة بمعرّفاتها، مابقتش في الترتيب الأساسي
    { id: "kg1-ar-2", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (أ – ب – ت – ث)" },
    { id: "kg1-ar-3", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (ج – ح – خ)" },
    { id: "kg1-ar-4", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (د – ذ – ر – ز)" },
    { id: "kg1-ar-5", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (س – ش – ص – ض)" },
    { id: "kg1-ar-6", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (ط – ظ – ع – غ)" },
    { id: "kg1-ar-7", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (ف – ق – ك – ل)" },
    { id: "kg1-ar-8", file: "kg1-ar.js", unit: "إثراء", title: "الحروف (م – ن – هـ – و – ي)" },
    { id: "kg1-ar-9", file: "kg1-ar.js", unit: "إثراء", title: "الحروف المتشابهة (ب – ت – ث – ن – ي)" },
    { id: "kg1-ar-10", file: "kg1-ar.js", unit: "إثراء", title: "مراجعة الحروف وترتيبها" },
  ],
"kg1/math": [
    // ترتيب كراس الرياضيات في كتاب اكتشف KG1 (ص 33–38)
    { id: "kg1-ma-1", file: "kg1-ma.js", unit: "الأعداد", title: "الأعداد ١ و ٢ و ٣" },
    { id: "kg1-ma-2", file: "kg1-ma.js", unit: "الأعداد", title: "العددان ٤ و ٥" },
    { id: "kg1-ma-3", file: "kg1-ma.js", unit: "الأشكال", title: "الأشكال الهندسية" },
    { id: "kg1-ma-4", file: "kg1-ma.js", unit: "الأعداد", title: "العددان ٦ و ٧" },
    { id: "kg1-ma-5", file: "kg1-ma.js", unit: "الأعداد", title: "الأعداد ٨ و ٩ و ١٠" },
    { id: "kg1-ma-6", file: "kg1-ma.js", unit: "المقارنة", title: "كبير وصغير – طويل وقصير – ثقيل وخفيف" },
    { id: "kg1-ma-7", file: "kg1-ma.js", unit: "الأنماط", title: "الأنماط" },
    { id: "kg1-ma-8", file: "kg1-ma.js", unit: "الجمع", title: "الجمع: نضمّ مجموعتين" },
    { id: "kg1-ma-10", file: "kg1-ma-b.js", unit: "الصفر وتكوين العشرة", title: "العدد صفر" },
    { id: "kg1-ma-11", file: "kg1-ma-b.js", unit: "الصفر وتكوين العشرة", title: "تكوين العدد ١٠ وإطار الخانات العشر" },
    { id: "kg1-ma-12", file: "kg1-ma-b.js", unit: "خط الأعداد", title: "خط الأعداد" },
    { id: "kg1-ma-9", file: "kg1-ma.js", unit: "إثراء (خارج الكراس)", title: "أيام الأسبوع وشهور السنة" },
    // الترم الثاني: من كراس اكتشف الترم الثاني (الدروس ٦٤–٨٢)
    { id: "kg1-ma-13", file: "kg1-ma-t2.js", unit: "Term 2 – الجمع على خط الأعداد", title: "الجمع على خط الأعداد (١–٥)" },
    { id: "kg1-ma-14", file: "kg1-ma-t2.js", unit: "Term 2 – مسائل الطرح اللفظية", title: "مسائل الطرح اللفظية" },
    { id: "kg1-ma-15", file: "kg1-ma-t2.js", unit: "Term 2 – تكوين العدد ١٠", title: "تكوين العدد ١٠ وإطار الخانات العشر" },
  ],
  "kg1/math_en": [
    { id: "kg1-me-1", file: "kg1-ma.js", unit: "Numbers", title: "Numbers 1 to 3" },
    { id: "kg1-me-2", file: "kg1-ma.js", unit: "Numbers", title: "Numbers 4 and 5" },
    { id: "kg1-me-3", file: "kg1-ma.js", unit: "Numbers", title: "Numbers 6 to 10" },
    { id: "kg1-me-4", file: "kg1-ma.js", unit: "Shapes", title: "Shapes" },
    { id: "kg1-me-5", file: "kg1-ma.js", unit: "Shapes and sizes", title: "Big and small, long and short" },
    { id: "kg1-me-6", file: "kg1-ma.js", unit: "Patterns", title: "Patterns" },
    { id: "kg1-me-7", file: "kg1-ma.js", unit: "Adding", title: "Adding" },
    { id: "kg1-me-8", file: "kg1-ma-b.js", unit: "Shapes and sizes", title: "Heavy and light" },
    { id: "kg1-me-9", file: "kg1-ma-b.js", unit: "Zero and making ten", title: "Zero" },
    { id: "kg1-me-10", file: "kg1-ma-b.js", unit: "Zero and making ten", title: "Making 10 and the ten-frame" },
    { id: "kg1-me-11", file: "kg1-ma-b.js", unit: "The number line", title: "The number line" },
    { id: "kg1-me-12", file: "kg1-ma-b.js", unit: "Enrichment (not in the book)", title: "Days of the week" },
    // Term 2: from the KG1 Term 2 Discover workbook (dars 64-82)
    { id: "kg1-me-13", file: "kg1-ma-t2.js", unit: "Term 2 – Number line", title: "Adding on the number line (1–5)" },
    { id: "kg1-me-14", file: "kg1-ma-t2.js", unit: "Term 2 – Subtraction stories", title: "Subtraction stories" },
    { id: "kg1-me-15", file: "kg1-ma-t2.js", unit: "Term 2 – Making 10", title: "Making 10 and the ten-frame" },
  ],
  "kg1/english": [
    // ترتيب كتاب الوزارة KG1 English ترم أول: 4 وحدات + Review (فهرس الكتاب ص 3–4)
    { id: "kg1-en-1", file: "kg1-en.js", unit: "Unit 1: Meet and Greet!", title: "Hello! Greetings and feelings" },
    { id: "kg1-en-2", file: "kg1-en.js", unit: "Unit 2: I Can Find it at School!", title: "My classroom" },
    { id: "kg1-en-9", file: "kg1-en-b.js", unit: "Unit 3: My Body, My Care!", title: "My Body, My Care!" },
    { id: "kg1-en-10", file: "kg1-en-b.js", unit: "Unit 4: My Family Picnic!", title: "My Family Picnic!" },
    { id: "kg1-en-11", file: "kg1-en-b.js", unit: "Colours: red, blue, yellow, green, orange", title: "Colours: red, blue, yellow, green, orange" },
    { id: "kg1-en-12", file: "kg1-en-b.js", unit: "Review units 1–4", title: "Review units 1–4" },
    { id: "kg1-en-7", file: "kg1-en-l.js", unit: "Letters and phonics", title: "Letters A, C, D, E, H, I, K" },
    { id: "kg1-en-8", file: "kg1-en-l.js", unit: "Letters and phonics", title: "Letters M, N, P, R, S, T" },
    // الترم الثاني (English KG1 Term 2، 96 صفحة): In My Home! / Let's Move Around! / Meet the Birds Around Us! / Under the Sea! + Review
    { id: "kg1-en-13", file: "kg1-en-u2.js", unit: "Term 2 – Unit 1: In My Home!", title: "Unit 1: In My Home!" },
    { id: "kg1-en-14", file: "kg1-en-u2.js", unit: "Term 2 – Unit 2: Let's Move Around!", title: "Unit 2: Let's Move Around!" },
    { id: "kg1-en-15", file: "kg1-en-u2.js", unit: "Term 2 – Unit 3: Meet the Birds Around Us!", title: "Unit 3: Meet the Birds Around Us!" },
    { id: "kg1-en-16", file: "kg1-en-u2.js", unit: "Term 2 – Unit 4: Under the Sea!", title: "Unit 4: Under the Sea!" },
    { id: "kg1-en-17", file: "kg1-en-u2.js", unit: "Term 2 – Review units 1–4", title: "Review units 1–4 (Term 2)" },
    // maths and projects the book carries inside units 1-4: one number and one shape per unit
    { id: "kg1-en-18", file: "kg1-en-t1x.js", unit: "Numbers and shapes (Units 1–4)", title: "Numbers 1–5" },
    { id: "kg1-en-19", file: "kg1-en-t1x.js", unit: "Numbers and shapes (Units 1–4)", title: "Shapes: circle, square, star, heart, triangle" },
    // مراجعات نهاية الكتاب: صفحتا المراجعة ٩٢ و٩٣، وصفحة العرض والتحدث ٨٨
    { id: "kg1-en-20", file: "kg1-rev2.js", unit: "Review pages", title: "Review: circle the correct letter" },
    { id: "kg1-en-21", file: "kg1-rev2.js", unit: "Review pages", title: "Review: count and circle the number" },
    { id: "kg1-en-22", file: "kg1-rev2.js", unit: "Show and Tell", title: "Show and Tell: this is my family tree" },
    // إثراء: دروس قائمة مش في كتاب KG1 الترم الأول — اتنقلت هنا زي ما هي، ما اتحذفتش
    { id: "kg1-en-3", file: "kg1-en.js", unit: "Enrichment (not in the book)", title: "Let's play!" },
    { id: "kg1-en-5", file: "kg1-en.js", unit: "Enrichment (not in the book)", title: "Animals on the farm" },
    { id: "kg1-en-6", file: "kg1-en.js", unit: "Enrichment (not in the book)", title: "My body and my family" },
    { id: "kg1-en-4", file: "kg1-en.js", unit: "Extra practice (not in the book)", title: "Food words — extra practice" }
  ],
  "kg1/discovery": [
    // كتاب اكتشف KG1، الترم الأول: المحور الأول ص 2–16، المحور الثاني ص 17–32
    { id: "kg1-dis-1", file: "kg1-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "المحور الأول – الفصل الأول: صورتي الشخصية" },
    { id: "kg1-dis-2", file: "kg1-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "المحور الأول – الفصل الثاني: الأمهات والآباء" },
    { id: "kg1-dis-3", file: "kg1-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "المحور الأول – الفصل الثالث: مدرستي" },
    { id: "kg1-dis-4", file: "kg1-dis-u1.js", unit: "المحور الثاني: العالم من حولي", title: "المحور الثاني – الفصل الأول: صغار الكائنات" },
    { id: "kg1-dis-5", file: "kg1-dis-u1.js", unit: "المحور الثاني: العالم من حولي", title: "المحور الثاني – الفصل الثاني: كيف أعتني؟" },
    { id: "kg1-dis-6", file: "kg1-dis-u1.js", unit: "المحور الثاني: العالم من حولي", title: "المحور الثاني – الفصل الثالث: أين أجد الماء؟" },
    // الترم الثاني: محور «كيف يعمل العالم؟» ومحور «التواصل» (كراس اكتشف KG1 الترم الثاني)
    { id: "kg1-dis-7", file: "kg1-dis-u2.js", unit: "المحور الثالث: كيف يعمل العالم؟", title: "حركة الأشياء" },
    { id: "kg1-dis-8", file: "kg1-dis-u2.js", unit: "المحور الثالث: كيف يعمل العالم؟", title: "الشمس والظل" },
    { id: "kg1-dis-9", file: "kg1-dis-u2.js", unit: "المحور الثالث: كيف يعمل العالم؟", title: "من أين يمكنني الشراء؟" },
    { id: "kg1-dis-10", file: "kg1-dis-u2.js", unit: "المحور الرابع: التواصل", title: "حديقة من الورق" },
    { id: "kg1-dis-11", file: "kg1-dis-u2.js", unit: "المحور الرابع: التواصل", title: "التعبير عن المشاعر بالرسم" },
    { id: "kg1-dis-12", file: "kg1-dis-u2.js", unit: "المحور الرابع: التواصل", title: "رسالة عبر النيل" },
  ],
  "kg1/religion": [
    { id: "kg1-rel-1", file: "kg1-rel.js", unit: "العقيدة", title: "الله خالقنا" },
    { id: "kg1-rel-2", file: "kg1-rel.js", unit: "القرآن الكريم", title: "سورة الفاتحة" },
    { id: "kg1-rel-3", file: "kg1-rel.js", unit: "القرآن الكريم", title: "سورة الإخلاص وسورة النصر" },
    { id: "kg1-rel-4", file: "kg1-rel.js", unit: "القرآن الكريم", title: "المعوذتان: سورة الفلق وسورة الناس" },
    { id: "kg1-rel-5", file: "kg1-rel.js", unit: "الحديث والدعاء", title: "أحاديث نبوية" },
    { id: "kg1-rel-6", file: "kg1-rel.js", unit: "الحديث والدعاء", title: "أدعية يومية" },
    { id: "kg1-rel-7", file: "kg1-rel.js", unit: "الآداب", title: "آداب الطعام والنظافة والوضوء" },
    { id: "kg1-rel-8", file: "kg1-rel.js", unit: "السيرة", title: "نبينا محمد ﷺ" }
  ],

  // ===================== كي جي 2 (الفصل الدراسي الأول) =====================
  "kg2/arabic": [
    { id: "kg2-ar-adab", file: "kg2-ar.js", unit: "التهيئة", title: "آداب قاعة النشاط" },
    { id: "kg2-ar-1", file: "kg2-ar.js", unit: "التهيئة", title: "الحركات القصيرة والطويلة" },
    { id: "kg2-ar-story1", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "قصة الاستماع: الوجبة المفضلة لهند" },
    { id: "kg2-ar-u1l1", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "الدرس الأول: الفواكه (حرف الألف)" },
    { id: "kg2-ar-u1l2", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "الدرس الثاني: الخضراوات (حرف الباء)" },
    { id: "kg2-ar-u1l3", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "الدرس الثالث: الألبان (حرف الميم)" },
    { id: "kg2-ar-u1l4", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "الدرس الرابع: وجبتي (حرف الحاء)" },
    { id: "kg2-ar-u1l5", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "الدرس الخامس: آداب الطعام (حرف الجيم)" },
    { id: "kg2-ar-song1", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "أنشودة أطعمتي (حرف الدال)" },
    { id: "kg2-ar-exp1", file: "kg2-ar.js", unit: "الوحدة الأولى: غذائي", title: "أنا أعبر وأنا تعلمت — وحدة غذائي" },
    { id: "kg2-ar-story2", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "قصة الاستماع: أدواتي وألعابي" },
    { id: "kg2-ar-u2l1", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "الدرس الأول: أدوات المائدة (حرف الخاء)" },
    { id: "kg2-ar-u2l2", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "الدرس الثاني: أدواتي المدرسية (حرف التاء)" },
    { id: "kg2-ar-u2l3", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "الدرس الثالث: أدوات النظافة (حرف اللام)" },
    { id: "kg2-ar-u2l4", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "الدرس الرابع: ألعابي (حرف السين)" },
    { id: "kg2-ar-u2l5", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "الدرس الخامس: أحافظ على أدواتي (حرف النون)" },
    { id: "kg2-ar-song2", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "أنشودة أدواتي (حرف الراء)" },
    { id: "kg2-ar-exp2", file: "kg2-ar.js", unit: "الوحدة الثانية: أدواتي وألعابي", title: "أنا أعبر وأنا تعلمت — وحدة أدواتي وألعابي" },
    { id: "kg2-ar-story3", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "قصة الاستماع: رحلة سلمى إلى الروضة" },
    { id: "kg2-ar-u3l1", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "الدرس الأول: السيارة (حرف الفاء)" },
    { id: "kg2-ar-u3l2", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "الدرس الثاني: الدراجة (حرف الكاف)" },
    { id: "kg2-ar-u3l3", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "الدرس الثالث: القطار (حرف القاف)" },
    { id: "kg2-ar-u3l4", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "الدرس الرابع: الطائرة (حرف الياء)" },
    { id: "kg2-ar-u3l5", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "الدرس الخامس: السفينة (حرف العين)" },
    { id: "kg2-ar-song3", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "أنشودة رحلة المساء" },
    { id: "kg2-ar-rev105", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "مراجعة الحروف والكلمات — صفحة ١٠٥" },
    { id: "kg2-ar-exp3", file: "kg2-ar.js", unit: "الوحدة الثالثة: وسائل المواصلات", title: "أنا أعبر وأنا تعلمت — وحدة وسائل المواصلات" },
    { id: "kg2-ar-t2story1", file: "kg2-ar.js", unit: "الوحدة الأولى: المهن", title: "قصة الاستماع: من أكون؟" },
    { id: "kg2-ar-t2u1l1", file: "kg2-ar.js", unit: "الوحدة الأولى: المهن", title: "الدرس الأول: المهن (حرفا الشين والواو)" },
    { id: "kg2-ar-t2u1l2", file: "kg2-ar.js", unit: "الوحدة الأولى: المهن", title: "الدرس الثاني: ماذا يلبسون وما أدواتهم (الهاء والذال والظاء)" },
    { id: "kg2-ar-t2song1", file: "kg2-ar.js", unit: "الوحدة الأولى: المهن", title: "أغنية المهن" },
    { id: "kg2-ar-t2exp1", file: "kg2-ar.js", unit: "الوحدة الأولى: المهن", title: "أنا أعبّر وأنا تعلّمت — وحدة المهن" },
    { id: "kg2-ar-t2story2", file: "kg2-ar.js", unit: "الوحدة الثانية: المشاعر", title: "قصة الاستماع: أعبّر عن مشاعري" },
    { id: "kg2-ar-t2u2l1", file: "kg2-ar.js", unit: "الوحدة الثانية: المشاعر", title: "الدرس الأول: أنا سعيد وأنا غاضب (الزاي والطاء)" },
    { id: "kg2-ar-t2u2l2", file: "kg2-ar.js", unit: "الوحدة الثانية: المشاعر", title: "الدرس الثاني: أنا خائف وأنا أحب (الصاد والضاد والثاء)" },
    { id: "kg2-ar-t2song2", file: "kg2-ar.js", unit: "الوحدة الثانية: المشاعر", title: "أغنية كيف أشعر؟" },
    { id: "kg2-ar-t2exp2", file: "kg2-ar.js", unit: "الوحدة الثانية: المشاعر", title: "أنا أعبّر وأنا تعلّمت — وحدة المشاعر" },
    { id: "kg2-ar-t2story3", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "قصة الاستماع: أيام جميلة" },
    { id: "kg2-ar-t2u3l1", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "الدرس الأول: أيام الأسبوع (حرف الغين ومراجعة الحروف)" },
    { id: "kg2-ar-t2u3l2", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "الدرس الثاني: الأعياد (مجموعة الحروف الأولى)" },
    { id: "kg2-ar-t2u3l3", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "الدرس الثالث: فصول السنة (مجموعة الحروف الثانية)" },
    { id: "kg2-ar-t2u3l4", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "الدرس الرابع: يوم ميلادي (مجموعة الحروف الثالثة)" },
    { id: "kg2-ar-t2u3l5", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "الدرس الخامس: يوم الإجازة (مجموعة الحروف الرابعة)" },
    { id: "kg2-ar-t2song3", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "أغنية وقتي جميل" },
    { id: "kg2-ar-t2rev97", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "مراجعة الوحدة الثالثة — صفحة ٩٧" },
    { id: "kg2-ar-t2exp3", file: "kg2-ar.js", unit: "الوحدة الثالثة: أوقاتي", title: "أنا أعبّر وأنا تعلّمت — وحدة أوقاتي" },
    { id: "kg2-ar-2", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا الألف والباء (أ – ب)" },
    { id: "kg2-ar-3", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا الميم والحاء (م – ح)" },
    { id: "kg2-ar-4", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا الجيم والدال (ج – د)" },
    { id: "kg2-ar-5", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا الخاء والتاء (خ – ت)" },
    { id: "kg2-ar-6", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا اللام والسين (ل – س)" },
    { id: "kg2-ar-7", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا النون والراء (ن – ر)" },
    { id: "kg2-ar-8", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حرفا الفاء والكاف (ف – ك)" },
    { id: "kg2-ar-9", file: "kg2-ar.js", unit: "تدريب الحروف", title: "حروف القاف والياء والعين (ق – ي – ع)" },
    { id: "kg2-ar-10", file: "kg2-ar.js", unit: "تدريب الحروف", title: "مراجعة الحروف" }
  ],
"kg2/math": [
    { id: "kg2-ma-7", file: "kg2-ma.js", unit: "الأشكال", title: "الأشكال الهندسية" },
    { id: "kg2-ma-1", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ١ و ٢" },
    { id: "kg2-ma-2", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ٣ و ٤" },
    { id: "kg2-ma-3", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ٥ و ٦" },
    { id: "kg2-ma-4", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ٧ و ٨" },
    { id: "kg2-ma-5", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ٩ و ١٠" },
    { id: "kg2-ma-10", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ١١ و ١٢" },
    { id: "kg2-ma-11", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ١٣ و ١٤" },
    { id: "kg2-ma-12", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ١٥ و ١٦" },
    { id: "kg2-ma-13", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ١٧ و ١٨" },
    { id: "kg2-ma-14", file: "kg2-ma.js", unit: "الأعداد من ١ إلى ٢٠", title: "العددان ١٩ و ٢٠" },
    { id: "kg2-ma-15", file: "kg2-ma.js", unit: "الكل والجزء", title: "الكل والجزء: مكونات الأعداد" },
    { id: "kg2-ma-16", file: "kg2-ma.js", unit: "الجمع والطرح", title: "الجمع حتى ٢٠" },
    { id: "kg2-ma-17", file: "kg2-ma.js", unit: "الجمع والطرح", title: "الطرح حتى ٢٠" },
    { id: "kg2-ma-18", file: "kg2-ma.js", unit: "المسائل اللفظية", title: "المسائل اللفظية: تخيّل وارسم وأجب" },
    { id: "kg2-ma-19", file: "kg2-ma.js", unit: "المال والتكلفة", title: "المال والتكلفة حتى ٢٠ جنيهًا" },
    { id: "kg2-ma-20", file: "kg2-ma.js", unit: "البيانات", title: "البيانات: نعدّ ونسجّل" },
    { id: "kg2-ma-6", file: "kg2-ma.js", unit: "إضافي (ليس في الكتاب)", title: "العد والمقارنة حتى ١٠" },
    { id: "kg2-ma-8", file: "kg2-ma.js", unit: "إضافي (ليس في الكتاب)", title: "الأنماط" },
    { id: "kg2-ma-9", file: "kg2-ma.js", unit: "إضافي (ليس في الكتاب)", title: "أيام الأسبوع وشهور السنة" }
  ],
  "kg2/math_en": [
    { id: "kg2-me-5", file: "kg2-ma.js", unit: "Shapes", title: "Shapes" },
    { id: "kg2-me-1", file: "kg2-ma.js", unit: "Numbers 1 to 20", title: "Numbers 1 to 5" },
    { id: "kg2-me-2", file: "kg2-ma.js", unit: "Numbers 1 to 20", title: "Numbers 6 to 10" },
    { id: "kg2-me-3", file: "kg2-ma.js", unit: "Numbers 1 to 20", title: "Numbers 11 to 20" },
    { id: "kg2-me-7", file: "kg2-ma.js", unit: "Part and whole", title: "Part and whole: numbers to 20" },
    { id: "kg2-me-8", file: "kg2-ma.js", unit: "Addition and subtraction", title: "Addition to 20" },
    { id: "kg2-me-9", file: "kg2-ma.js", unit: "Addition and subtraction", title: "Subtraction to 20" },
    { id: "kg2-me-10", file: "kg2-ma.js", unit: "Word problems", title: "Word problems: imagine, draw, answer" },
    { id: "kg2-me-11", file: "kg2-ma.js", unit: "Money and cost", title: "Money and cost to 20 pounds" },
    { id: "kg2-me-12", file: "kg2-ma.js", unit: "Data", title: "Data: count and record" },
    { id: "kg2-me-4", file: "kg2-ma.js", unit: "Extra (not in the book)", title: "Counting and comparing" },
    { id: "kg2-me-6", file: "kg2-ma.js", unit: "Extra (not in the book)", title: "Patterns" }
  ],
  "kg2/english": [
    { id: "kg2-en-fm1", file: "kg2-en.js", unit: "Term 1: Front Matter (from the book)", title: "Remember With Me!" },
    { id: "kg2-en-fm2", file: "kg2-en.js", unit: "Term 1: Front Matter (from the book)", title: "Greetings" },
    { id: "kg2-en-fm3", file: "kg2-en.js", unit: "Term 1: Front Matter (from the book)", title: "My School, My Classroom" },
    { id: "kg2-en-fm4", file: "kg2-en.js", unit: "Term 1: Front Matter (from the book)", title: "My School Bag!" },
    { id: "kg2-en-fm5", file: "kg2-en.js", unit: "Term 1: Front Matter (from the book)", title: "My Family" },
    { id: "kg2-en-fm6", file: "kg2-en.js", unit: "Term 1: Front Matter (from the book)", title: "My Body Parts" },
    { id: "kg2-en-u1", file: "kg2-en.js", unit: "Unit 1: Little Bodies, Big Moves!", title: "Unit 1: Little Bodies, Big Moves!" },
    { id: "kg2-en-u2", file: "kg2-en.js", unit: "Unit 2: Let's Get Dressed!", title: "Unit 2: Let's Get Dressed!" },
    { id: "kg2-en-u3", file: "kg2-en.js", unit: "Unit 3: My Week!", title: "Unit 3: My Week!" },
    { id: "kg2-en-u4", file: "kg2-en.js", unit: "Unit 4: My Busy Day!", title: "Unit 4: My Busy Day!" },
    { id: "kg2-en-review", file: "kg2-en.js", unit: "Review", title: "Review: Units 1 to 4" },
    { id: "kg2-en-t2u1", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Unit 1: Let's Eat!" },
    { id: "kg2-en-t2u1lesson3", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1: Lesson 3 — Table Manners" },
    { id: "kg2-en-t2u1practice", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1: It's Practice Time!" },
    { id: "kg2-en-t2u1numbers", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1: Numbers are Fun!" },
    { id: "kg2-en-t2story1", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1 Story: Hesham and Amina" },
    { id: "kg2-en-t2ask1", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1 Story Questions" },
    { id: "kg2-en-t2song1", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1 Song: Food Song" },
    { id: "kg2-en-t2rev1", file: "kg2-en.js", unit: "Term 2: Unit 1", title: "Term 2 Unit 1 Review" },
    { id: "kg2-en-t2u2", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Unit 2: Jobs Around Us" },
    { id: "kg2-en-t2u2lesson3", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Term 2 Unit 2: Lesson 3 — Respect All Jobs" },
    { id: "kg2-en-t2u2practice", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Term 2 Unit 2: It's Practice Time!" },
    { id: "kg2-en-t2u2story", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Term 2 Unit 2 Story: Nader and Iman's Dream Jobs" },
    { id: "kg2-en-t2u2ask", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Term 2 Unit 2 Story Questions" },
    { id: "kg2-en-t2u2song", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Term 2 Unit 2 Song: Who Helps Us?" },
    { id: "kg2-en-t2u2rev", file: "kg2-en.js", unit: "Term 2: Unit 2", title: "Term 2 Unit 2 Review" },
    { id: "kg2-en-t2u3", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Unit 3: The Sky Above!" },
    { id: "kg2-en-t2u3lesson3", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Term 2 Unit 3: Lesson 3 — Keep Our Earth Clean" },
    { id: "kg2-en-t2u3practice", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Term 2 Unit 3: It's Practice Time!" },
    { id: "kg2-en-t2u3story", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Term 2 Unit 3 Story: Yasmine and the Sky" },
    { id: "kg2-en-t2u3ask", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Term 2 Unit 3 Story Questions" },
    { id: "kg2-en-t2u3song", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Term 2 Unit 3 Song: Our Space Song" },
    { id: "kg2-en-t2u3rev", file: "kg2-en.js", unit: "Term 2: Unit 3", title: "Term 2 Unit 3 Review" },
    { id: "kg2-en-t2u4", file: "kg2-en.js", unit: "Term 2: Unit 4", title: "Unit 4: Summer Time!" },
    { id: "kg2-en-t2u4lesson3", file: "kg2-en.js", unit: "Term 2: Unit 4", title: "Term 2 Unit 4: Lesson 3 — Good Manners at the Beach" },
    { id: "kg2-en-t2u4practice", file: "kg2-en.js", unit: "Term 2: Unit 4", title: "Term 2 Unit 4: It's Practice Time!" },
    { id: "kg2-en-t2u4story", file: "kg2-en.js", unit: "Term 2: Unit 4", title: "Term 2 Unit 4 Story: Sara and Zein at the Beach" },
    { id: "kg2-en-t2u4song", file: "kg2-en.js", unit: "Term 2: Unit 4", title: "Term 2 Unit 4 Song: Summer Time Song" },
    { id: "kg2-en-t2u4rev", file: "kg2-en.js", unit: "Term 2: Unit 4", title: "Term 2 Unit 4 Review" },
    { id: "kg2-en-t2review", file: "kg2-en.js", unit: "Term 2: Review", title: "Review: Term 2 — Food, Jobs, Space and Summer" },
    { id: "kg2-en-r1", file: "kg2-en.js", unit: "Term 1: Unit Reviews (from the book)", title: "Unit 1 Review" },
    { id: "kg2-en-r2", file: "kg2-en.js", unit: "Term 1: Unit Reviews (from the book)", title: "Unit 2 Review" },
    { id: "kg2-en-r3", file: "kg2-en.js", unit: "Term 1: Unit Reviews (from the book)", title: "Unit 3 Review" },
    { id: "kg2-en-r4", file: "kg2-en.js", unit: "Term 1: Unit Reviews (from the book)", title: "Unit 4 Review" },
    { id: "kg2-en-u1story", file: "kg2-en.js", unit: "Term 1: Unit 1 Story and Song (from the book)", title: "Let's Learn With a Story! (Unit 1)" },
    { id: "kg2-en-manners1", file: "kg2-en.js", unit: "Term 1: Manners Thread (from the book)", title: "Lesson 3: Listen, Learn, and Sing! (Manners)" },
    { id: "kg2-en-u2story", file: "kg2-en.js", unit: "Term 1: Unit 2 Story (from the book)", title: "Let's Learn With a Story! (Unit 2: Mazen and Dina)" },
    { id: "kg2-en-manners2", file: "kg2-en.js", unit: "Term 1: Manners Thread (from the book)", title: "Lesson 3: Listen, Learn, and Sing! (My Belongings)" },
    { id: "kg2-en-u3story", file: "kg2-en.js", unit: "Term 1: Unit 3 Story (from the book)", title: "Let's Learn With a Story! (Unit 3: Farida and Bassem)" },
    { id: "kg2-en-manners3", file: "kg2-en.js", unit: "Term 1: Manners Thread (from the book)", title: "Lesson 3: Listen, Learn, and Sing! (Be Responsible)" },
    { id: "kg2-en-u4story", file: "kg2-en.js", unit: "Term 1: Unit 4 Story (from the book)", title: "Let's Learn With a Story! (Unit 4: Gamila and Omneya)" },
    { id: "kg2-en-manners4", file: "kg2-en.js", unit: "Term 1: Manners Thread (from the book)", title: "Lesson 3: Listen, Learn, and Sing! (Hygiene and Healthy Food)" },
    { id: "kg2-en-num1", file: "kg2-en.js", unit: "Term 1: Numbers (from the book)", title: "Numbers 1-10: Numbers Are Fun!" },
    { id: "kg2-en-num2", file: "kg2-en.js", unit: "Term 1: Numbers (from the book)", title: "Numbers 3-10: Numbers Are Fun!" },
    { id: "kg2-en-bm1", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "It's Practice Time!" },
    { id: "kg2-en-bm2", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Gamila and Omneya: My Daily Routine" },
    { id: "kg2-en-bm3", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Story Questions: When Do We…?" },
    { id: "kg2-en-bm4", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "My Day Song" },
    { id: "kg2-en-bm5", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Review: Colours and Meals" },
    { id: "kg2-en-bm6", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Review: Beginning Letters" },
    { id: "kg2-en-bm7", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Review: Match the Letter" },
    { id: "kg2-en-bm8", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Review: Count and Circle" },
    { id: "kg2-en-bm9", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Review: Count and Match" },
    { id: "kg2-en-bm10", file: "kg2-en.js", unit: "Term 1: Back Matter (from the book)", title: "Review: Actions and Clothes" },
    { id: "kg2-en-t2end1", file: "kg2-en.js", unit: "Term 2: End-of-Term Review (from the book)", title: "Term 2 End-of-Term Review: Beginning Letters" },
    { id: "kg2-en-t2end2", file: "kg2-en.js", unit: "Term 2: End-of-Term Review (from the book)", title: "Term 2 End-of-Term Review: Count and Circle" },
    { id: "kg2-en-t2end3", file: "kg2-en.js", unit: "Term 2: End-of-Term Review (from the book)", title: "Term 2 End-of-Term Review: Count and Match" },
    { id: "kg2-en-t2end4", file: "kg2-en.js", unit: "Term 2: End-of-Term Review (from the book)", title: "Term 2 End-of-Term Review: Who Am I?" },
    { id: "kg2-en-5", file: "kg2-en.js", unit: "Extra (not in the book)", title: "Colors" },
    { id: "kg2-en-6", file: "kg2-en.js", unit: "Extra (not in the book)", title: "Animals" },
    { id: "kg2-en-1", file: "kg2-en.js", unit: "Extra: alphabet revision (not in the book)", title: "Letters A to F" },
    { id: "kg2-en-2", file: "kg2-en.js", unit: "Extra: alphabet revision (not in the book)", title: "Letters G to L" },
    { id: "kg2-en-3", file: "kg2-en.js", unit: "Extra: alphabet revision (not in the book)", title: "Letters M to R" },
    { id: "kg2-en-4", file: "kg2-en.js", unit: "Extra: alphabet revision (not in the book)", title: "Letters S to Z" },
    { id: "kg2-en-t2u4ask", file: "kg2-en.js", unit: "Extra (not in the book)", title: "Extra — not in the book: Unit 4 Story Questions (Sara and Zein)" }
  ],
  "kg2/discovery": [
    { id: "kg2-dis-1", file: "kg2-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "المحور الأول – الفصل الأول: اعرفني" },
    { id: "kg2-dis-2", file: "kg2-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "المحور الأول – الفصل الثاني: لوحة الفصل" },
    { id: "kg2-dis-3", file: "kg2-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "المحور الأول – الفصل الثالث: قدمان وأربعة مخالب" },
    { id: "kg2-dis-4", file: "kg2-dis-u1.js", unit: "المحور الثاني: العالم من حولي", title: "المحور الثاني – الفصل الأول: عالمنا الطبيعي" },
    { id: "kg2-dis-5", file: "kg2-dis-u1.js", unit: "المحور الثاني: العالم من حولي", title: "المحور الثاني – الفصل الثاني: عالم من صنع الإنسان" },
    { id: "kg2-dis-6", file: "kg2-dis-u1.js", unit: "المحور الثالث: كيف يعمل العالم؟", title: "المحور الثالث – الفصل الأول: مرحبًا بكم في مجتمعنا" },
    { id: "kg2-dis-7", file: "kg2-dis-u1.js", unit: "المحور الثالث: كيف يعمل العالم؟", title: "المحور الثالث – الفصل الثاني: اللعب مع أصدقاء جدد" },
    { id: "kg2-dis-8", file: "kg2-dis-u1.js", unit: "المحور الثالث: كيف يعمل العالم؟", title: "المحور الثالث – الفصل الثالث: إلى السوق" },
    { id: "kg2-dis-9", file: "kg2-dis-u1.js", unit: "المحور الرابع: التواصل", title: "المحور الرابع – الفصل الأول: أنغام الموسيقى" },
    { id: "kg2-dis-10", file: "kg2-dis-u1.js", unit: "المحور الرابع: التواصل", title: "المحور الرابع – الفصل الثاني: قصص نرويها بالرسم" },
    { id: "kg2-dis-11", file: "kg2-dis-u1.js", unit: "المحور الرابع: التواصل", title: "المحور الرابع – الفصل الثالث: الصداقة" }
  ],
  "kg2/religion": [
    { id: "kg2-rel-1", file: "kg2-rel.js", unit: "الآداب والعبادات", title: "تحية الإسلام وآداب الاستئذان" },
    { id: "kg2-rel-2", file: "kg2-rel.js", unit: "الآداب والعبادات", title: "الوضوء" },
    { id: "kg2-rel-3", file: "kg2-rel.js", unit: "الآداب والعبادات", title: "الصلاة" },
    { id: "kg2-rel-4", file: "kg2-rel.js", unit: "القرآن الكريم", title: "سورة الفيل وقصة أصحاب الفيل" },
    { id: "kg2-rel-5", file: "kg2-rel.js", unit: "القرآن الكريم", title: "سورة قريش" },
    { id: "kg2-rel-6", file: "kg2-rel.js", unit: "القرآن الكريم", title: "سورة التين" },
    { id: "kg2-rel-7", file: "kg2-rel.js", unit: "القرآن الكريم", title: "سورة الماعون" },
    { id: "kg2-rel-8", file: "kg2-rel.js", unit: "الحديث والدعاء", title: "أحاديث نبوية" },
    { id: "kg2-rel-9", file: "kg2-rel.js", unit: "الحديث والدعاء", title: "أدعية يومية" },
    { id: "kg2-rel-10", file: "kg2-rel.js", unit: "الأخلاق", title: "أخلاق المسلم وصفات النبي ﷺ" }
  ],

  // ===================== الصف الثالث الابتدائي (الفصل الدراسي الأول) =====================
  "p3/arabic": [
    { id: "p3-ar-1", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "ازرع نبتة" },
    { id: "p3-ar-2", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "من فضلك.. كرر المحاولة" },
    { id: "p3-ar-3", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "من أدوات الاستفهام (من – ما – هل – لماذا)" },
    { id: "p3-ar-4", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "المقاطع الصوتية" },
    { id: "p3-ar-5", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "أتحدث وأعبر: حاول مرة أخرى" },
    { id: "p3-ar-6", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "هيا نكتب ونبدع: القصة المصورة" },
    { id: "p3-ar-7", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "رحلتي مع الدرس (الوحدة الأولى)" },
    { id: "p3-ar-8", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "البطل الخفي" },
    { id: "p3-ar-9", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "من أسماء الإشارة (هؤلاء – أولئك)" },
    { id: "p3-ar-10", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "مراجعة على المقاطع الصوتية" },
    { id: "p3-ar-11", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "أتحدث وأعبر: شكرًا لك" },
    { id: "p3-ar-12", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "هيا نكتب ونبدع: مراجعة على القصة المصورة" },
    { id: "p3-ar-13", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "رحلتي مع الدرس (الوحدة الأولى: العمل والأمل)" },
    { id: "p3-ar-14", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "نشيد أسرار النجاح" },
    { id: "p3-ar-15", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "تقييم الوحدة الأولى" },
    { id: "p3-ar-16", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "قصة للتوعية: موقف محرج" },
    { id: "p3-ar-17", file: "p3-ar-u1.js", unit: "الوحدة 1: العمل والأمل", title: "اقرأ مع الأسرة: الطائرة التي حلّقت أخيرًا" },
    { id: "p3-ar-18", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "الزهرة والصبار" },
    { id: "p3-ar-19", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "السعادة في المساعدة" },
    { id: "p3-ar-20", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "المفرد والمثنى والجمع" },
    { id: "p3-ar-21", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "التنوين" },
    { id: "p3-ar-22", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "أتحدث وأعبر: أساعد غيري" },
    { id: "p3-ar-23", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "هيا نكتب ونبدع: نهاية جديدة لقصة" },
    { id: "p3-ar-24", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "رحلتي مع الدرس (الوحدة الثانية)" },
    { id: "p3-ar-25", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "أوّلُ مَن رفع يده" },
    { id: "p3-ar-26", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "أسلوب النفي (لم – لن)" },
    { id: "p3-ar-27", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "مراجعة على التنوين" },
    { id: "p3-ar-28", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "أتحدّث وأعبر: أنا مُبادر" },
    { id: "p3-ar-29", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "هيا نكتب ونبدع: مراجعة على كتابة نهاية جديدة لقصة" },
    { id: "p3-ar-30", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "رحلتي مع الدرس (الوحدة الثانية: صفاتي الجميلة)" },
    { id: "p3-ar-31", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "نشيد أخلاقنا" },
    { id: "p3-ar-32", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "تقييم الوحدة الثانية" },
    { id: "p3-ar-33", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "قصة للتوعية: عبّر عن شعورك" },
    { id: "p3-ar-34", file: "p3-ar-u2.js", unit: "الوحدة 2: صفاتي الجميلة", title: "اقرأ مع الأسرة: الرسالة الصغيرة" },
    { id: "p3-ar-35", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "العصفور الجريء" },
    { id: "p3-ar-36", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "صندوق الابتكار" },
    { id: "p3-ar-37", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "من حروف الجرّ (عن – على)" },
    { id: "p3-ar-38", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "التاء المفتوحة والتاء المربوطة والهاء" },
    { id: "p3-ar-39", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "أتحدّث وأعبر: زهرية جميلة" },
    { id: "p3-ar-40", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "هيا نكتب ونبدع: مراجعة على القصة المصوّرة" },
    { id: "p3-ar-41", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "رحلتي مع الدرس (الوحدة الثالثة)" },
    { id: "p3-ar-42", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "ورقة من التاريخ" },
    { id: "p3-ar-43", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "من حروف العطف (ثُمّ – فـ)" },
    { id: "p3-ar-44", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "مراجعة على التاء المفتوحة والتاء المربوطة والهاء" },
    { id: "p3-ar-45", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "أتحدّث وأعبّر: في المتحف" },
    { id: "p3-ar-46", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "هيا نكتب ونبدع: مراجعة على كتابة نهاية جديدة لقصة" },
    { id: "p3-ar-47", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "رحلتي مع الدرس (الوحدة الثالثة: أحب بلدي)" },
    { id: "p3-ar-48", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "نشيد وطني" },
    { id: "p3-ar-49", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "تقييم الوحدة الثالثة" },
    { id: "p3-ar-50", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "قصة للتوعية: أنا حائرة" },
    { id: "p3-ar-51", file: "p3-ar-u3.js", unit: "الوحدة 3: أُحِبُّ بَلَدِي", title: "اقرأ مع الأسرة: الأسد المتميّز" }
  ],
  "p3/english": [
    { id: "p3-en-1", file: "p3-en-u1.js", unit: "Unit 1: Let's Learn Together!", title: "Greetings and Introductions" },
    { id: "p3-en-2", file: "p3-en-u1.js", unit: "Unit 1: Let's Learn Together!", title: "Classroom Rules" },
    { id: "p3-en-3", file: "p3-en-u1.js", unit: "Unit 1: Let's Learn Together!", title: "Describing People" },
    { id: "p3-en-4", file: "p3-en-u1.js", unit: "Unit 1: Let's Learn Together!", title: "Daily Routines" },
    { id: "p3-en-5", file: "p3-en-u2.js", unit: "Unit 2: My Family and I", title: "Meet My Family" },
    { id: "p3-en-6", file: "p3-en-u2.js", unit: "Unit 2: My Family and I", title: "Family Traditions and Celebrations" },
    { id: "p3-en-7", file: "p3-en-u2.js", unit: "Unit 2: My Family and I", title: "My Family Helps Me Grow" },
    { id: "p3-en-8", file: "p3-en-u2.js", unit: "Unit 2: My Family and I", title: "Jobs in My Family" },
    { id: "p3-en-9", file: "p3-en-u3.js", unit: "Unit 3: New Adventures", title: "Places Around Me" },
    { id: "p3-en-10", file: "p3-en-u3.js", unit: "Unit 3: New Adventures", title: "Egypt's Landmarks" },
    { id: "p3-en-11", file: "p3-en-u3.js", unit: "Unit 3: New Adventures", title: "Map It Out" },
    { id: "p3-en-12", file: "p3-en-u3.js", unit: "Unit 3: New Adventures", title: "A School Trip to the Zoo" },
    { id: "p3-en-13", file: "p3-en-u3.js", unit: "Unit 3: New Adventures", title: "Review 1 — Let's Review Units 1, 2, and 3" },
    { id: "p3-en-14", file: "p3-en-u4.js", unit: "Unit 4: Let's Tell Stories!", title: "How We Feel" },
    { id: "p3-en-15", file: "p3-en-u4.js", unit: "Unit 4: Let's Tell Stories!", title: "A Helping Hand" },
    { id: "p3-en-16", file: "p3-en-u4.js", unit: "Unit 4: Let's Tell Stories!", title: "A Big Win" },
    { id: "p3-en-17", file: "p3-en-u5.js", unit: "Unit 5: Together Is Better", title: "Teamwork & Chores" },
    { id: "p3-en-18", file: "p3-en-u5.js", unit: "Unit 5: Together Is Better", title: "Teamwork at School" },
    { id: "p3-en-19", file: "p3-en-u5.js", unit: "Unit 5: Together Is Better", title: "Teamwork in Sports" },
    { id: "p3-en-20", file: "p3-en-u5.js", unit: "Unit 5: Together Is Better", title: "I Help My Community!" },
    { id: "p3-en-21", file: "p3-en-u6.js", unit: "Unit 6: Dare to Dream", title: "My Goal, My Dream" },
    { id: "p3-en-22", file: "p3-en-u6.js", unit: "Unit 6: Dare to Dream", title: "A Day To Remember" },
    { id: "p3-en-23", file: "p3-en-u6.js", unit: "Unit 6: Dare to Dream", title: "I Did It!" },
    { id: "p3-en-24", file: "p3-en-u6.js", unit: "Unit 6: Dare to Dream", title: "Helping Others Succeed" },
    { id: "p3-en-25", file: "p3-en-u6.js", unit: "Review 2: Units 4, 5, and 6", title: "Review 2 — Let's Review Units 4, 5, and 6" },
    { id: "p3-en-26", file: "p3-en-u6.js", unit: "Glossary", title: "Glossary of Words and Phrases" }
  ],
  "p3/math": [
    { id: "p3-mar-1-1", file: "p3-mar-u1.js", unit: "الفصل ١: قواعد الضرب", title: "خواص الضرب (الجزء الأول)" },
    { id: "p3-mar-1-2", file: "p3-mar-u1.js", unit: "الفصل ١: قواعد الضرب", title: "خواص الضرب (الجزء الثاني)" },
    { id: "p3-mar-1-3", file: "p3-mar-u1.js", unit: "الفصل ١: قواعد الضرب", title: "الضرب في ١٠ وفي ١٠٠ (الجزء الأول)" },
    { id: "p3-mar-1-4", file: "p3-mar-u1.js", unit: "الفصل ١: قواعد الضرب", title: "الضرب في ١٠ وفي ١٠٠ (الجزء الثاني)" },
    { id: "p3-mar-1-5", file: "p3-mar-u1.js", unit: "الفصل ١: قواعد الضرب", title: "إيجاد العدد المجهول" },
    { id: "p3-mar-2-1", file: "p3-mar-u2.js", unit: "الفصل ٢: الوقت والمدة الزمنية", title: "إيجاد الوقت قبل وبعد (الجزء الأول)" },
    { id: "p3-mar-2-2", file: "p3-mar-u2.js", unit: "الفصل ٢: الوقت والمدة الزمنية", title: "إيجاد الوقت قبل وبعد (الجزء الثاني)" },
    { id: "p3-mar-2-3", file: "p3-mar-u2.js", unit: "الفصل ٢: الوقت والمدة الزمنية", title: "وحدات زمنية أقصر" },
    { id: "p3-mar-3-1", file: "p3-mar-u3.js", unit: "الفصل ٣: القسمة", title: "القسمة" },
    { id: "p3-mar-3-2", file: "p3-mar-u3.js", unit: "الفصل ٣: القسمة", title: "التوزيع والقسمة" },
    { id: "p3-mar-3-3", file: "p3-mar-u3.js", unit: "الفصل ٣: القسمة", title: "حالات استخدام القسمة" },
    { id: "p3-mar-3-4", file: "p3-mar-u3.js", unit: "الفصل ٣: القسمة", title: "القسمة للمقارنة" },
    { id: "p3-mar-4-1", file: "p3-mar-u4.js", unit: "الفصل ٤: الجمع والطرح", title: "جمع الأعداد المكونة من ٣ و٤ أرقام" },
    { id: "p3-mar-4-2", file: "p3-mar-u4.js", unit: "الفصل ٤: الجمع والطرح", title: "طرح الأعداد المكونة من ٣ و٤ أرقام (الجزء الأول)" },
    { id: "p3-mar-4-3", file: "p3-mar-u4.js", unit: "الفصل ٤: الجمع والطرح", title: "طرح الأعداد المكونة من ٣ و٤ أرقام (الجزء الثاني)" },
    { id: "p3-mar-4-4", file: "p3-mar-u4.js", unit: "الفصل ٤: الجمع والطرح", title: "مسائل كلامية على الجمع والطرح" },
    { id: "p3-mar-5-1", file: "p3-mar-u5.js", unit: "الفصل ٥: الطول", title: "وحدات الطول الأكبر" },
    { id: "p3-mar-5-2", file: "p3-mar-u5.js", unit: "الفصل ٥: الطول", title: "المسافة وأقصر مسافة" },
    { id: "p3-mar-6-1", file: "p3-mar-u6.js", unit: "الفصل ٦: تنظيم البيانات", title: "استخدام علامات العدّ والجداول" },
    { id: "p3-mar-6-2", file: "p3-mar-u6.js", unit: "الفصل ٦: تنظيم البيانات", title: "قراءة الأعمدة البيانية" },
    { id: "p3-mar-6-3", file: "p3-mar-u6.js", unit: "الفصل ٦: تنظيم البيانات", title: "رسم الأعمدة البيانية" },
    { id: "p3-mar-6-4", file: "p3-mar-u6.js", unit: "الفصل ٦: تنظيم البيانات", title: "تنظيم البيانات في جداول" },
    { id: "p3-mar-7-1", file: "p3-mar-u7.js", unit: "الفصل ٧: الحساب الذهني", title: "الحساب الذهني للجمع" },
    { id: "p3-mar-7-2", file: "p3-mar-u7.js", unit: "الفصل ٧: الحساب الذهني", title: "الحساب الذهني للطرح" },
    { id: "p3-mar-8-1", file: "p3-mar-u8.js", unit: "الفصل ٨: القسمة مع الباقي", title: "القسمة مع الباقي" },
    { id: "p3-mar-8-2", file: "p3-mar-u8.js", unit: "الفصل ٨: القسمة مع الباقي", title: "التحقق من الإجابة" },
    { id: "p3-mar-8-3", file: "p3-mar-u8.js", unit: "الفصل ٨: القسمة مع الباقي", title: "استخدام القسمة مع الباقي (الجزء الأول)" },
    { id: "p3-mar-8-4", file: "p3-mar-u8.js", unit: "الفصل ٨: القسمة مع الباقي", title: "استخدام القسمة مع الباقي (الجزء الثاني)" },
    { id: "p3-mar-9-1", file: "p3-mar-u9.js", unit: "الفصل ٩: أعداد أكبر من ١٠٠٠٠", title: "كيف نكتب الأعداد الكبيرة" },
    { id: "p3-mar-9-2", file: "p3-mar-u9.js", unit: "الفصل ٩: أعداد أكبر من ١٠٠٠٠", title: "الأعداد الكبيرة وخط الأعداد" },
    { id: "p3-mar-9-3", file: "p3-mar-u9.js", unit: "الفصل ٩: أعداد أكبر من ١٠٠٠٠", title: "مقارنة الأعداد الكبيرة" },
    { id: "p3-mar-9-4", file: "p3-mar-u9.js", unit: "الفصل ٩: أعداد أكبر من ١٠٠٠٠", title: "الضرب في ١٠ والقسمة على ١٠" },
    { id: "p3-mar-10-1", file: "p3-mar-u10.js", unit: "الفصل ١٠: الضرب الرأسي (الجزء الأول)", title: "الضرب في العشرات والمئات" },
    { id: "p3-mar-10-2", file: "p3-mar-u10.js", unit: "الفصل ١٠: الضرب الرأسي (الجزء الأول)", title: "الضرب الرأسي (عدد من رقمين × عدد من رقم واحد)" },
    { id: "p3-mar-10-3", file: "p3-mar-u10.js", unit: "الفصل ١٠: الضرب الرأسي (الجزء الأول)", title: "الضرب الرأسي (عدد من ٣ أرقام × عدد من رقم واحد)" },
    { id: "p3-mar-10-4", file: "p3-mar-u10.js", unit: "الفصل ١٠: الضرب الرأسي (الجزء الأول)", title: "قواعد الضرب" },
    { id: "p3-mar-10-5", file: "p3-mar-u10.js", unit: "الفصل ١٠: الضرب الرأسي (الجزء الأول)", title: "استخدام الضرب" }
  ],
  "p3/math_en": [
    { id: "p3-men-1-1", file: "p3-men-u1.js", unit: "Chapter 1: Rules of Multiplication", title: "Properties of Multiplication (Part 1)" },
    { id: "p3-men-1-2", file: "p3-men-u1.js", unit: "Chapter 1: Rules of Multiplication", title: "Properties of Multiplication (Part 2)" },
    { id: "p3-men-1-3", file: "p3-men-u1.js", unit: "Chapter 1: Rules of Multiplication", title: "Multiplying by 10 and 0 (Part 1)" },
    { id: "p3-men-1-4", file: "p3-men-u1.js", unit: "Chapter 1: Rules of Multiplication", title: "Multiplying by 10 and 0 (Part 2)" },
    { id: "p3-men-1-5", file: "p3-men-u1.js", unit: "Chapter 1: Rules of Multiplication", title: "Find the Missing Numbers" },
    { id: "p3-men-2-1", file: "p3-men-u2.js", unit: "Chapter 2: Time and Duration", title: "Finding Time Before and After (Part 1)" },
    { id: "p3-men-2-2", file: "p3-men-u2.js", unit: "Chapter 2: Time and Duration", title: "Finding Time Before and After (Part 2)" },
    { id: "p3-men-2-3", file: "p3-men-u2.js", unit: "Chapter 2: Time and Duration", title: "Shorter Time Units" },
    { id: "p3-men-3-1", file: "p3-men-u3.js", unit: "Chapter 3: Division", title: "Division" },
    { id: "p3-men-3-2", file: "p3-men-u3.js", unit: "Chapter 3: Division", title: "Sharing and Division" },
    { id: "p3-men-3-3", file: "p3-men-u3.js", unit: "Chapter 3: Division", title: "Cases for Division" },
    { id: "p3-men-3-4", file: "p3-men-u3.js", unit: "Chapter 3: Division", title: "Division to Compare" },
    { id: "p3-men-4-1", file: "p3-men-u4.js", unit: "Chapter 4: Addition and Subtraction", title: "Adding 3- and 4-Digit Numbers" },
    { id: "p3-men-4-2", file: "p3-men-u4.js", unit: "Chapter 4: Addition and Subtraction", title: "Subtracting 3- and 4-Digit Numbers (Part 1)" },
    { id: "p3-men-4-3", file: "p3-men-u4.js", unit: "Chapter 4: Addition and Subtraction", title: "Subtracting 3- and 4-Digit Numbers (Part 2)" },
    { id: "p3-men-4-4", file: "p3-men-u4.js", unit: "Chapter 4: Addition and Subtraction", title: "Addition and Subtraction" },
    { id: "p3-men-5-1", file: "p3-men-u5.js", unit: "Chapter 5: Length", title: "Longer Units of Length" },
    { id: "p3-men-5-2", file: "p3-men-u5.js", unit: "Chapter 5: Length", title: "Distance and Shortest Distance" },
    { id: "p3-men-6-1", file: "p3-men-u6.js", unit: "Chapter 6: Organizing Data", title: "Using Tally Marks and Tables" },
    { id: "p3-men-6-2", file: "p3-men-u6.js", unit: "Chapter 6: Organizing Data", title: "Reading Bar Graphs" },
    { id: "p3-men-6-3", file: "p3-men-u6.js", unit: "Chapter 6: Organizing Data", title: "Drawing Bar Graphs" },
    { id: "p3-men-6-4", file: "p3-men-u6.js", unit: "Chapter 6: Organizing Data", title: "Organizing Data in Tables" },
    { id: "p3-men-7-1", file: "p3-men-u7.js", unit: "Chapter 7: Mental Math", title: "Mental Math for Addition" },
    { id: "p3-men-7-2", file: "p3-men-u7.js", unit: "Chapter 7: Mental Math", title: "Mental Math for Subtraction" },
    { id: "p3-men-8-1", file: "p3-men-u8.js", unit: "Chapter 8: Division with Remainders", title: "Division with a Remainder" },
    { id: "p3-men-8-2", file: "p3-men-u8.js", unit: "Chapter 8: Division with Remainders", title: "Checking the Answer" },
    { id: "p3-men-8-3", file: "p3-men-u8.js", unit: "Chapter 8: Division with Remainders", title: "Using Division with a Remainder (Part 1)" },
    { id: "p3-men-8-4", file: "p3-men-u8.js", unit: "Chapter 8: Division with Remainders", title: "Using Division with a Remainder (Part 2)" },
    { id: "p3-men-9-1", file: "p3-men-u9.js", unit: "Chapter 9: Numbers Bigger than 10,000", title: "How to Write Big Numbers" },
    { id: "p3-men-9-2", file: "p3-men-u9.js", unit: "Chapter 9: Numbers Bigger than 10,000", title: "The Structure of Big Numbers" },
    { id: "p3-men-9-3", file: "p3-men-u9.js", unit: "Chapter 9: Numbers Bigger than 10,000", title: "Comparing Big Numbers" },
    { id: "p3-men-9-4", file: "p3-men-u9.js", unit: "Chapter 9: Numbers Bigger than 10,000", title: "Numbers Multiplied by 10 and Divided by 10" },
    { id: "p3-men-10-1", file: "p3-men-u10.js", unit: "Chapter 10: Vertical Multiplication (Part 1)", title: "Multiplying by Tens and Hundreds" },
    { id: "p3-men-10-2", file: "p3-men-u10.js", unit: "Chapter 10: Vertical Multiplication (Part 1)", title: "Vertical Multiplication (2-digit × 1-digit)" },
    { id: "p3-men-10-3", file: "p3-men-u10.js", unit: "Chapter 10: Vertical Multiplication (Part 1)", title: "Vertical Multiplication (3-digit × 1-digit)" },
    { id: "p3-men-10-4", file: "p3-men-u10.js", unit: "Chapter 10: Vertical Multiplication (Part 1)", title: "Rules of Multiplication" },
    { id: "p3-men-10-5", file: "p3-men-u10.js", unit: "Chapter 10: Vertical Multiplication (Part 1)", title: "Using Multiplication" }
  ],
  "p3/religion": [
    { id: "p3-rel-1-1", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "أركان الإيمان" },
    { id: "p3-rel-1-2", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "سورة الغاشية (تلاوة وحفظ) الآيات (١٧ – ٢٦) للتفسير" },
    { id: "p3-rel-1-3", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "صلاة الجمعة" },
    { id: "p3-rel-1-4", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "عام الحزن" },
    { id: "p3-rel-1-5", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "نبي الله زكريا ﷺ" },
    { id: "p3-rel-1-6", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "الثقة بالله" },
    { id: "p3-rel-1-7", file: "p3-rel-u1.js", unit: "الوحدة ١: الثقة بالله", title: "مراجعة على الوحدة الأولى" },
    { id: "p3-rel-2-8", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "بين الإسلام والإيمان" },
    { id: "p3-rel-2-9", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "سورة الأعلى (تلاوة وحفظ) الآيات (١–٥) للتفسير" },
    { id: "p3-rel-2-10", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "صلاة العيدين" },
    { id: "p3-rel-2-11", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "رحلة النبي ﷺ إلى الطائف ودعوة أهلها" },
    { id: "p3-rel-2-12", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "نبي الله عيسى ﷺ" },
    { id: "p3-rel-2-13", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "من صفات المؤمن: المحبة" },
    { id: "p3-rel-2-14", file: "p3-rel-u2.js", unit: "الوحدة ٢: الإيمان والمحبة", title: "مراجعة على الوحدة الثانية" },
    { id: "p3-rel-3-15", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "من أركان الإيمان: الإيمان بالله (تعالى)" },
    { id: "p3-rel-3-16", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "سورة الطارق (تلاوة وحفظ) الآيات (١–٥) للتفسير" },
    { id: "p3-rel-3-17", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "شروط صحة الصلاة" },
    { id: "p3-rel-3-18", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "الإسراء والمعراج" },
    { id: "p3-rel-3-19", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "أبو بكر الصديق رضي الله عنه" },
    { id: "p3-rel-3-20", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "الصداقة" },
    { id: "p3-rel-3-21", file: "p3-rel-u3.js", unit: "الوحدة ٣: الإيمان والصداقة", title: "مراجعة على الوحدة الثالثة" }
  ]
};

// ===================== الصف الأول الابتدائي (الفصل الدراسي الأول) =====================
(() => {
  const P1_READY = new Set(["p1-math-ar.js", "p1-math-en.js", "p1-ar.js", "p1-en.js", "p1-rel.js"]);
  // add1(key, id, file, unit, title) — كل درس يحدد ملفه
  const add1 = (key, id, file, unit, title) => { LESSONS[key] = LESSONS[key] || []; LESSONS[key].push(Object.assign({ id, unit, title }, P1_READY.has(file) ? { file } : {})); };
  // p1/math — الرياضيات (عربي) — الصف الأول — 40 درسًا من كتاب الوزارة بالترتيب
  LESSONS["p1/math"] = [
    { id: "p1-math-1-1", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "كم العدد؟" },
    { id: "p1-math-1-2", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "الأعداد من ١ إلى ٥" },
    { id: "p1-math-1-3", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "هيا نعد! (من ١ إلى ٥)" },
    { id: "p1-math-1-4", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "ما مكونات العدد ٥؟" },
    { id: "p1-math-1-5", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "الأعداد من ٦ إلى ١٠" },
    { id: "p1-math-1-6", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "هيا نعد! (من ٦ إلى ١٠)" },
    { id: "p1-math-1-7", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "ما مكونات العدد ٦؟" },
    { id: "p1-math-1-8", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "ما مكونات العدد ٧؟" },
    { id: "p1-math-1-9", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "ما مكونات العدد ٨؟" },
    { id: "p1-math-1-10", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "ما مكونات العدد ٩؟" },
    { id: "p1-math-1-11", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "ما مكونات العدد ١٠؟" },
    { id: "p1-math-1-12", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "هيا نقارن الأعداد" },
    { id: "p1-math-1-13", file: "p1-math-ar.js", unit: "الفصل ١: الأعداد حتى ١٠", title: "العدد صفر" },
    { id: "p1-math-2-1", file: "p1-math-ar.js", unit: "الفصل ٢: ما هو الموقع؟", title: "حدد الموقع" },
    { id: "p1-math-2-2", file: "p1-math-ar.js", unit: "الفصل ٢: ما هو الموقع؟", title: "أين هو؟" },
    { id: "p1-math-3-1", file: "p1-math-ar.js", unit: "الفصل ٣: الجمع", title: "الجمع (الجزء الأول)" },
    { id: "p1-math-3-2", file: "p1-math-ar.js", unit: "الفصل ٣: الجمع", title: "الجمع (الجزء الثاني)" },
    { id: "p1-math-3-3", file: "p1-math-ar.js", unit: "الفصل ٣: الجمع", title: "الجمع مع العدد صفر \"٠\"" },
    { id: "p1-math-3-4", file: "p1-math-ar.js", unit: "الفصل ٣: الجمع", title: "قصص الجمع" },
    { id: "p1-math-4-1", file: "p1-math-ar.js", unit: "الفصل ٤: الطرح", title: "الطرح (الجزء الأول)" },
    { id: "p1-math-4-2", file: "p1-math-ar.js", unit: "الفصل ٤: الطرح", title: "الطرح (الجزء الثاني)" },
    { id: "p1-math-4-3", file: "p1-math-ar.js", unit: "الفصل ٤: الطرح", title: "الطرح مع العدد صفر \"٠\"" },
    { id: "p1-math-4-4", file: "p1-math-ar.js", unit: "الفصل ٤: الطرح", title: "ما الفرق؟" },
    { id: "p1-math-4-5", file: "p1-math-ar.js", unit: "الفصل ٤: الطرح", title: "قصص الطرح" },
    { id: "p1-math-5-1", file: "p1-math-ar.js", unit: "الفصل ٥: مقارنة الأطوال", title: "أيهما أطول؟" },
    { id: "p1-math-5-2", file: "p1-math-ar.js", unit: "الفصل ٥: مقارنة الأطوال", title: "كيف يمكننا القياس؟" },
    { id: "p1-math-5-3", file: "p1-math-ar.js", unit: "الفصل ٥: مقارنة الأطوال", title: "هيا نقارن الأطوال" },
    { id: "p1-math-6-1", file: "p1-math-ar.js", unit: "الفصل ٦: تمثيل البيانات", title: "تمثيل البيانات بالصور" },
    { id: "p1-math-6-2", file: "p1-math-ar.js", unit: "الفصل ٦: تمثيل البيانات", title: "ما نتعلمه من النتائج" },
    { id: "p1-math-6-3", file: "p1-math-ar.js", unit: "الفصل ٦: تمثيل البيانات", title: "هيا نقارن النتائج" },
    { id: "p1-math-7-1", file: "p1-math-ar.js", unit: "الفصل ٧: الأعداد الأكبر من ١٠", title: "الأعداد حتى ٢٠" },
    { id: "p1-math-7-2", file: "p1-math-ar.js", unit: "الفصل ٧: الأعداد الأكبر من ١٠", title: "عشرة وعدد ما (من ١ إلى ١٠)" },
    { id: "p1-math-7-3", file: "p1-math-ar.js", unit: "الفصل ٧: الأعداد الأكبر من ١٠", title: "خط الأعداد" },
    { id: "p1-math-7-4", file: "p1-math-ar.js", unit: "الفصل ٧: الأعداد الأكبر من ١٠", title: "جمع وطرح الأعداد (الجزء الأول)" },
    { id: "p1-math-7-5", file: "p1-math-ar.js", unit: "الفصل ٧: الأعداد الأكبر من ١٠", title: "جمع وطرح الأعداد (الجزء الثاني)" },
    { id: "p1-math-7-6", file: "p1-math-ar.js", unit: "الفصل ٧: الأعداد الأكبر من ١٠", title: "الأعداد الأكبر من ٢٠" },
    { id: "p1-math-8-1", file: "p1-math-ar.js", unit: "الفصل ٨: قراءة الساعة", title: "قراءة الوقت على الساعة" },
    { id: "p1-math-9-1", file: "p1-math-ar.js", unit: "الفصل ٩: العمليات التي تتضمن ٣ أعداد", title: "جمع ثلاثة أعداد" },
    { id: "p1-math-9-2", file: "p1-math-ar.js", unit: "الفصل ٩: العمليات التي تتضمن ٣ أعداد", title: "طرح ثلاثة أعداد" },
    { id: "p1-math-9-3", file: "p1-math-ar.js", unit: "الفصل ٩: العمليات التي تتضمن ٣ أعداد", title: "الحساب باستخدام ثلاثة أعداد" }
  ];
  LESSONS["p1/math_en"] = [
    { id: "p1-me-1-1", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "How Many?" },
    { id: "p1-me-1-2", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "Numbers from 1 to 5" },
    { id: "p1-me-1-3", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "Let's Count! (from 1 to 5)" },
    { id: "p1-me-1-4", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "What Makes 5?" },
    { id: "p1-me-1-5", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "Numbers from 6 to 10" },
    { id: "p1-me-1-6", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "Let's Count! (from 6 to 10)" },
    { id: "p1-me-1-7", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "What Makes 6?" },
    { id: "p1-me-1-8", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "What Makes 7?" },
    { id: "p1-me-1-9", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "What Makes 8?" },
    { id: "p1-me-1-10", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "What Makes 9?" },
    { id: "p1-me-1-11", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "What Makes 10?" },
    { id: "p1-me-1-12", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "Let's Compare Numbers" },
    { id: "p1-me-1-13", file: "p1-math-en.js", unit: "Chapter 1: Numbers up to 10", title: "The Number Zero" },
    { id: "p1-me-2-1", file: "p1-math-en.js", unit: "Chapter 2: What's the Position?", title: "What's the Position?" },
    { id: "p1-me-2-2", file: "p1-math-en.js", unit: "Chapter 2: What's the Position?", title: "Where Is It?" },
    { id: "p1-me-3-1", file: "p1-math-en.js", unit: "Chapter 3: Addition", title: "Addition (Part 1)" },
    { id: "p1-me-3-2", file: "p1-math-en.js", unit: "Chapter 3: Addition", title: "Addition (Part 2)" },
    { id: "p1-me-3-3", file: "p1-math-en.js", unit: "Chapter 3: Addition", title: "Addition with Zero \"0\"" },
    { id: "p1-me-3-4", file: "p1-math-en.js", unit: "Chapter 3: Addition", title: "Making Addition Stories" },
    { id: "p1-me-4-1", file: "p1-math-en.js", unit: "Chapter 4: Subtraction", title: "Subtraction (Part 1)" },
    { id: "p1-me-4-2", file: "p1-math-en.js", unit: "Chapter 4: Subtraction", title: "Subtraction (Part 2)" },
    { id: "p1-me-4-3", file: "p1-math-en.js", unit: "Chapter 4: Subtraction", title: "Subtraction with Zero \"0\"" },
    { id: "p1-me-4-4", file: "p1-math-en.js", unit: "Chapter 4: Subtraction", title: "What Is the Difference?" },
    { id: "p1-me-4-5", file: "p1-math-en.js", unit: "Chapter 4: Subtraction", title: "Making Subtraction Stories" },
    { id: "p1-me-5-1", file: "p1-math-en.js", unit: "Chapter 5: Comparing Lengths", title: "Which One Is Longer?" },
    { id: "p1-me-5-2", file: "p1-math-en.js", unit: "Chapter 5: Comparing Lengths", title: "How Can We Measure?" },
    { id: "p1-me-5-3", file: "p1-math-en.js", unit: "Chapter 5: Comparing Lengths", title: "Let's Compare Lengths" },
    { id: "p1-me-6-1", file: "p1-math-en.js", unit: "Chapter 6: Representing Data", title: "Representing Data with Pictures" },
    { id: "p1-me-6-2", file: "p1-math-en.js", unit: "Chapter 6: Representing Data", title: "What We Learn from Results" },
    { id: "p1-me-6-3", file: "p1-math-en.js", unit: "Chapter 6: Representing Data", title: "Let's Compare Results" },
    { id: "p1-me-7-1", file: "p1-math-en.js", unit: "Chapter 7: Numbers Greater than 10", title: "Numbers up to 20" },
    { id: "p1-me-7-2", file: "p1-math-en.js", unit: "Chapter 7: Numbers Greater than 10", title: "Ten and Some Number (from 1 to 10)" },
    { id: "p1-me-7-3", file: "p1-math-en.js", unit: "Chapter 7: Numbers Greater than 10", title: "Number Line" },
    { id: "p1-me-7-4", file: "p1-math-en.js", unit: "Chapter 7: Numbers Greater than 10", title: "Adding and Subtracting Numbers (Part 1)" },
    { id: "p1-me-7-5", file: "p1-math-en.js", unit: "Chapter 7: Numbers Greater than 10", title: "Adding and Subtracting Numbers (Part 2)" },
    { id: "p1-me-7-6", file: "p1-math-en.js", unit: "Chapter 7: Numbers Greater than 10", title: "Numbers Greater than 20" },
    { id: "p1-me-8-1", file: "p1-math-en.js", unit: "Chapter 8: Reading the Clock", title: "Telling Time on a Clock" },
    { id: "p1-me-9-1", file: "p1-math-en.js", unit: "Chapter 9: Operations with 3 Numbers", title: "Adding Three Numbers" },
    { id: "p1-me-9-2", file: "p1-math-en.js", unit: "Chapter 9: Operations with 3 Numbers", title: "Subtracting Three Numbers" },
    { id: "p1-me-9-3", file: "p1-math-en.js", unit: "Chapter 9: Operations with 3 Numbers", title: "Calculating with Three Numbers" }
  ];
  LESSONS["p1/arabic"] = [
    { id: "p1-ar-1-1", file: "p1-ar.js", unit: "قبل الوحدة: آداب الفصل والتهيئة", title: "آداب الفصل" },
    { id: "p1-ar-1-2", file: "p1-ar.js", unit: "قبل الوحدة: آداب الفصل والتهيئة", title: "التهيئة" },
    { id: "p1-ar-1-3", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "تدريبات قصة الاستماع (أميرة وأسرتها السعيدة)" },
    { id: "p1-ar-1-4", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "نشيد (أسرتي)" },
    { id: "p1-ar-1-5", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الألف" },
    { id: "p1-ar-1-6", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الباء" },
    { id: "p1-ar-1-7", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الميم" },
    { id: "p1-ar-1-8", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الحاء" },
    { id: "p1-ar-1-9", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الجيم" },
    { id: "p1-ar-1-10", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الدال" },
    { id: "p1-ar-1-11", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف الخاء" },
    { id: "p1-ar-1-12", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "حرف التاء" },
    { id: "p1-ar-1-13", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "قصة القارئ الصغير (أحب أسرتي)" },
    { id: "p1-ar-1-14", file: "p1-ar.js", unit: "الوحدة 1: أسرتي", title: "تقييم الوحدة الأولى" },
    { id: "p1-ar-2-1", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "تدريبات قصة الاستماع (عالم الحيوان)" },
    { id: "p1-ar-2-2", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "نشيد (لوحتي الجديدة)" },
    { id: "p1-ar-2-3", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف اللام" },
    { id: "p1-ar-2-4", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف السين" },
    { id: "p1-ar-2-5", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف النون" },
    { id: "p1-ar-2-6", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف الراء" },
    { id: "p1-ar-2-7", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف الفاء" },
    { id: "p1-ar-2-8", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف الكاف" },
    { id: "p1-ar-2-9", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "حرف القاف" },
    { id: "p1-ar-2-10", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "قصة القارئ الصغير (ماذا تأكل؟)" },
    { id: "p1-ar-2-11", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "تقييم الوحدة الثانية" },
    { id: "p1-ar-2-12", file: "p1-ar.js", unit: "الوحدة 2: حيواناتي", title: "قصة القراءة مع الأسرة (التعاون سر النجاح)" },
    { id: "p1-ar-3-1", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "تدريبات قصة الاستماع (صندوق جدتي)" },
    { id: "p1-ar-3-2", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "نشيد (أحب جسمي)" },
    { id: "p1-ar-3-3", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف الياء" },
    { id: "p1-ar-3-4", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف العين" },
    { id: "p1-ar-3-5", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف الشين" },
    { id: "p1-ar-3-6", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف الواو" },
    { id: "p1-ar-3-7", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف الهاء" },
    { id: "p1-ar-3-8", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف الذال" },
    { id: "p1-ar-3-9", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "حرف الظاء" },
    { id: "p1-ar-3-10", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "قصة القارئ الصغير (هذا جسمي)" },
    { id: "p1-ar-3-11", file: "p1-ar.js", unit: "الوحدة 3: أجزاء جسمي", title: "تقييم الوحدة الثالثة" },
    { id: "p1-ar-4-1", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "تدريبات قصة الاستماع (يوم في المدرسة)" },
    { id: "p1-ar-4-2", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "نشيد (أحب مدرستي)" },
    { id: "p1-ar-4-3", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "حرف الزاي" },
    { id: "p1-ar-4-4", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "حرف الطاء" },
    { id: "p1-ar-4-5", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "حرف الصاد" },
    { id: "p1-ar-4-6", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "حرف الضاد" },
    { id: "p1-ar-4-7", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "حرف الثاء" },
    { id: "p1-ar-4-8", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "حرف الغين" },
    { id: "p1-ar-4-9", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "قصة القارئ الصغير (هذه مدرستي)" },
    { id: "p1-ar-4-10", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "تقييم الوحدة الرابعة" },
    { id: "p1-ar-4-11", file: "p1-ar.js", unit: "الوحدة 4: مدرستي", title: "قصة القراءة مع الأسرة (السلحفاة الحكيمة)" },
    { id: "p1-ar-4-12", file: "p1-ar.js", unit: "ملحق الكتاب: قصص الاستماع وقصص الحروف", title: "قصص الاستماع" },
    { id: "p1-ar-4-13", file: "p1-ar.js", unit: "ملحق الكتاب: قصص الاستماع وقصص الحروف", title: "قصص الحروف" }
  ];
  LESSONS["p1/english"] = [
    { id: "p1-en-1-1", file: "p1-en.js", unit: "Unit 1: Welcome to My School", title: "Greetings" },
    { id: "p1-en-1-2", file: "p1-en.js", unit: "Unit 1: Welcome to My School", title: "Phonics: Tt" },
    { id: "p1-en-1-3", file: "p1-en.js", unit: "Unit 1: Welcome to My School", title: "Around My Classroom" },
    { id: "p1-en-1-4", file: "p1-en.js", unit: "Unit 1: Welcome to My School", title: "Phonics: Ii" },
    { id: "p1-en-2-1", file: "p1-en.js", unit: "Unit 2: The Garden of Colors and Shapes", title: "In the Garden" },
    { id: "p1-en-2-2", file: "p1-en.js", unit: "Unit 2: The Garden of Colors and Shapes", title: "Phonics: Ss" },
    { id: "p1-en-2-3", file: "p1-en.js", unit: "Unit 2: The Garden of Colors and Shapes", title: "Shapes and Colors" },
    { id: "p1-en-2-4", file: "p1-en.js", unit: "Unit 2: The Garden of Colors and Shapes", title: "Phonics: Aa" },
    { id: "p1-en-3-1", file: "p1-en.js", unit: "Unit 3: I Love My Family", title: "Who's in My Family?" },
    { id: "p1-en-3-2", file: "p1-en.js", unit: "Unit 3: I Love My Family", title: "Phonics: Nn and Pp" },
    { id: "p1-en-3-3", file: "p1-en.js", unit: "Unit 3: I Love My Family", title: "Numbers From 1 to 5" },
    { id: "p1-en-3-4", file: "p1-en.js", unit: "Unit 3: I Love My Family", title: "Phonics: Hh and Dd" },
    { id: "p1-en-3-5", file: "p1-en.js", unit: "Unit 3: I Love My Family", title: "Review 1" },
    { id: "p1-en-4-1", file: "p1-en.js", unit: "Unit 4: My Body and My Senses", title: "Head to Toe" },
    { id: "p1-en-4-2", file: "p1-en.js", unit: "Unit 4: My Body and My Senses", title: "Phonics: Rr and Ee" },
    { id: "p1-en-4-3", file: "p1-en.js", unit: "Unit 4: My Body and My Senses", title: "My 5 senses" },
    { id: "p1-en-4-4", file: "p1-en.js", unit: "Unit 4: My Body and My Senses", title: "Phonics: Cc and Kk" },
    { id: "p1-en-5-1", file: "p1-en.js", unit: "Unit 5: On the Farm", title: "Welcome to the Farm" },
    { id: "p1-en-5-2", file: "p1-en.js", unit: "Unit 5: On the Farm", title: "Phonics: Mm and Gg" },
    { id: "p1-en-5-3", file: "p1-en.js", unit: "Unit 5: On the Farm", title: "Numbers From 6 to 10" },
    { id: "p1-en-5-4", file: "p1-en.js", unit: "Unit 5: On the Farm", title: "Phonics: Oo and Ff" },
    { id: "p1-en-6-1", file: "p1-en.js", unit: "Unit 6: Animals Around Me", title: "Welcome to the Jungle" },
    { id: "p1-en-6-2", file: "p1-en.js", unit: "Unit 6: Animals Around Me", title: "Phonics: Bb and Ll" },
    { id: "p1-en-6-3", file: "p1-en.js", unit: "Unit 6: Animals Around Me", title: "My Pets" },
    { id: "p1-en-6-4", file: "p1-en.js", unit: "Unit 6: Animals Around Me", title: "Phonics: Uu and Jj" },
    { id: "p1-en-6-5", file: "p1-en.js", unit: "Unit 6: Animals Around Me", title: "Review 2" }
  ];
})();

// ===================== تربية دينية إسلامية – الصف الأول الابتدائي (الترم الأول) =====================
// دروس كتاب الوزارة 2026/2027 بالترتيب: 3 وحدات (الله ربي – لماذا خلقنا الله؟ – الله معنا)
LESSONS["p1/religion"] = [
    { id: "p1-rel-1", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "الله تعالى (الخالق)" },
    { id: "p1-rel-2", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "سورة الفاتحة" },
    { id: "p1-rel-3", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "سور التلاوة والحفظ: الإخلاص والفلق والناس" },
    { id: "p1-rel-4", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "أركان الإسلام" },
    { id: "p1-rel-5", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "مولد النبي ﷺ" },
    { id: "p1-rel-6", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "أبو البشر آدم عليه السلام" },
    { id: "p1-rel-7", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "إلقاء السلام" },
    { id: "p1-rel-8", file: "p1-rel.js", unit: "الوحدة 1: الله ربي", title: "مراجعة على الوحدة الأولى" },
    { id: "p1-rel-9", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "لماذا خلقنا الله تعالى؟" },
    { id: "p1-rel-10", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "سورة المسد" },
    { id: "p1-rel-11", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "سور التلاوة والحفظ: النصر والكافرون" },
    { id: "p1-rel-12", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "الطهارة والوضوء" },
    { id: "p1-rel-13", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "طفولة النبي ﷺ" },
    { id: "p1-rel-14", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "نبي الله إدريس عليه السلام" },
    { id: "p1-rel-15", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "قصة (إتقان العمل)" },
    { id: "p1-rel-16", file: "p1-rel.js", unit: "الوحدة 2: لماذا خلقنا الله؟", title: "مراجعة على الوحدة الثانية" },
    { id: "p1-rel-17", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "الله تعالى (الواحد)" },
    { id: "p1-rel-18", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "سورة قريش" },
    { id: "p1-rel-19", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "سور التلاوة والحفظ: الماعون والكوثر" },
    { id: "p1-rel-20", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "الصلاة" },
    { id: "p1-rel-21", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "طفولة النبي ﷺ (تابع)" },
    { id: "p1-rel-22", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "نبي الله نوح عليه السلام" },
    { id: "p1-rel-23", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "قصة الصدق والأمانة" },
    { id: "p1-rel-24", file: "p1-rel.js", unit: "الوحدة 3: الله معنا", title: "مراجعة على الوحدة الثالثة" }
];

// ===================== تربية دينية إسلامية – الصف الثاني الابتدائي (الترم الأول) =====================
// دروس كتاب الوزارة 2026/2027 بالترتيب: 3 وحدات (التوكل على الله – من نعم الله – الشكر لله)
LESSONS["p2/religion"] = [
  { id: "p2-rel-1", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "الله تعالى (السميع)" },
  { id: "p2-rel-2", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "سورة القدر (تلاوة وحفظ وتفسير)" },
  { id: "p2-rel-3", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "من سور التلاوة والحفظ (سورة البيّنة)" },
  { id: "p2-rel-4", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "الأذان" },
  { id: "p2-rel-5", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "نزول الوحي على النبي ﷺ" },
  { id: "p2-rel-6", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "نبي الله شعيب ﷺ" },
  { id: "p2-rel-7", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "التوكّل على الله (تعالى)" },
  { id: "p2-rel-8", file: "p2-rel-u1.js", unit: "الوحدة 1: التوكُّل على الله", title: "مراجعة على الوحدة الأولى" },
  { id: "p2-rel-9", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "الله تعالى (البصير)" },
  { id: "p2-rel-10", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "سورة التين (تلاوة وحفظ وتفسير)" },
  { id: "p2-rel-11", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "من سور التلاوة والحفظ (سورة العلق)" },
  { id: "p2-rel-12", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "الإقامة" },
  { id: "p2-rel-13", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "بداية الدعوة (الدعوة السرّية)" },
  { id: "p2-rel-14", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "نبي الله موسى ﷺ" },
  { id: "p2-rel-15", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "قصة (الأمانة في الحفاظ على الجسم والعقل)" },
  { id: "p2-rel-16", file: "p2-rel-u2.js", unit: "الوحدة 2: مِن نِعَم الله", title: "مراجعة على الوحدة الثانية" },
  { id: "p2-rel-17", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "الله تعالى (الشكور)" },
  { id: "p2-rel-18", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "سورة الشرح (تلاوة وحفظ وتفسير)" },
  { id: "p2-rel-19", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "من سور التلاوة والحفظ (سورة الضحى)" },
  { id: "p2-rel-20", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "صلاة الجماعة" },
  { id: "p2-rel-21", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "الدعوة الجهرية" },
  { id: "p2-rel-22", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "نبي الله داود ﷺ" },
  { id: "p2-rel-23", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "قصة في السرّاء والضرّاء" },
  { id: "p2-rel-24", file: "p2-rel-u3.js", unit: "الوحدة 3: الشُّكْر لله", title: "مراجعة على الوحدة الثالثة" }
];

// ===================== الصف الثاني الابتدائي (الفصل الدراسي الأول) =====================
(() => {
  const P2_READY = new Set(["p2-mar-u1.js", "p2-mar-u2.js", "p2-mar-u3.js", "p2-mar-u4.js", "p2-mar-u5.js", "p2-mar-u6.js", "p2-mar-u7.js", "p2-mar-u8.js", "p2-mar-u9.js", "p2-me-u1.js", "p2-me-u2.js", "p2-me-u3.js", "p2-me-u4.js", "p2-me-u5.js", "p2-me-u6.js", "p2-me-u7.js", "p2-me-u8.js", "p2-me-u9.js", "p2-ar-u1.js", "p2-ar-u2.js", "p2-ar-u3.js", "p2-en-u1.js", "p2-en-u2.js", "p2-en-u3.js", "p2-en-u4.js", "p2-en-u5.js", "p2-en-u6.js", "p2-rel-u1.js", "p2-rel-u2.js", "p2-rel-u3.js"]);
  const add = (key, pre, file, unitNo, unit, titles) => {
    LESSONS[key] = LESSONS[key] || [];
    titles.forEach((t, i) => LESSONS[key].push(Object.assign(
      { id: `${pre}-${unitNo}-${i + 1}`, unit, title: t }, P2_READY.has(file) ? { file } : {})));
  };
LESSONS["p2/math"] = [
  { id: "p2-mar-1-1", file: "p2-mar-u1.js", unit: "الفصل 1: الرسوم البيانية والجداول", title: "الرسوم البيانية والجداول" },
  { id: "p2-mar-1-2", file: "p2-mar-u1.js", unit: "الفصل 1: الرسوم البيانية والجداول", title: "هيا نقرأ الرسوم البيانية والجداول" },
  { id: "p2-mar-1-3", file: "p2-mar-u1.js", unit: "الفصل 1: الرسوم البيانية والجداول", title: "هيا نقارن بين الرسوم البيانية" },
  { id: "p2-mar-2-1", file: "p2-mar-u2.js", unit: "الفصل 2: الجمع الرأسي", title: "الجمع الرأسي (الجزء الأول)" },
  { id: "p2-mar-2-2", file: "p2-mar-u2.js", unit: "الفصل 2: الجمع الرأسي", title: "الجمع الرأسي (الجزء الثاني)" },
  { id: "p2-mar-2-3", file: "p2-mar-u2.js", unit: "الفصل 2: الجمع الرأسي", title: "الجمع الرأسي (الجزء الثالث)" },
  { id: "p2-mar-2-4", file: "p2-mar-u2.js", unit: "الفصل 2: الجمع الرأسي", title: "الجمع الرأسي (الجزء الرابع)" },
  { id: "p2-mar-2-5", file: "p2-mar-u2.js", unit: "الفصل 2: الجمع الرأسي", title: "الجمع الرأسي (الجزء الخامس)" },
  { id: "p2-mar-3-1", file: "p2-mar-u3.js", unit: "الفصل 3: الطرح الرأسي", title: "الطرح الرأسي (الجزء الأول)" },
  { id: "p2-mar-3-2", file: "p2-mar-u3.js", unit: "الفصل 3: الطرح الرأسي", title: "الطرح الرأسي (الجزء الثاني)" },
  { id: "p2-mar-3-3", file: "p2-mar-u3.js", unit: "الفصل 3: الطرح الرأسي", title: "الطرح الرأسي (الجزء الثالث)" },
  { id: "p2-mar-3-4", file: "p2-mar-u3.js", unit: "الفصل 3: الطرح الرأسي", title: "الطرح الرأسي (الجزء الرابع)" },
  { id: "p2-mar-3-5", file: "p2-mar-u3.js", unit: "الفصل 3: الطرح الرأسي", title: "العلاقة بين الطرح والجمع" },
  { id: "p2-mar-4-1", file: "p2-mar-u4.js", unit: "الفصل 4: الوقت والمدة الزمنية", title: "الوقت والمدة الزمنية (الجزء الأول)" },
  { id: "p2-mar-4-2", file: "p2-mar-u4.js", unit: "الفصل 4: الوقت والمدة الزمنية", title: "الوقت والمدة الزمنية (الجزء الثاني)" },
  { id: "p2-mar-5-1", file: "p2-mar-u5.js", unit: "الفصل 5: وحدات الطول", title: "وحدات الطول (الجزء الأول)" },
  { id: "p2-mar-5-2", file: "p2-mar-u5.js", unit: "الفصل 5: وحدات الطول", title: "وحدات الطول (الجزء الثاني)" },
  { id: "p2-mar-5-3", file: "p2-mar-u5.js", unit: "الفصل 5: وحدات الطول", title: "وحدات الطول (الجزء الثالث)" },
  { id: "p2-mar-5-4", file: "p2-mar-u5.js", unit: "الفصل 5: وحدات الطول", title: "كيف ترسم خطًا مستقيمًا" },
  { id: "p2-mar-5-5", file: "p2-mar-u5.js", unit: "الفصل 5: وحدات الطول", title: "حساب الأطوال" },
  { id: "p2-mar-6-1", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء الأول)" },
  { id: "p2-mar-6-2", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء الثاني)" },
  { id: "p2-mar-6-3", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء الثالث)" },
  { id: "p2-mar-6-4", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء الرابع)" },
  { id: "p2-mar-6-5", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء الخامس)" },
  { id: "p2-mar-6-6", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء السادس)" },
  { id: "p2-mar-6-7", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء السابع)" },
  { id: "p2-mar-6-8", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء الثامن)" },
  { id: "p2-mar-6-9", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء التاسع)" },
  { id: "p2-mar-6-10", file: "p2-mar-u6.js", unit: "الفصل 6: أعداد أكبر من ١٠٠", title: "أعداد أكبر من ١٠٠ (الجزء العاشر)" },
  { id: "p2-mar-7-1", file: "p2-mar-u7.js", unit: "الفصل 7: وحدات السعة", title: "الديسيلتر (دل) والسعة" },
  { id: "p2-mar-7-2", file: "p2-mar-u7.js", unit: "الفصل 7: وحدات السعة", title: "اللتر (ل) والسعة" },
  { id: "p2-mar-7-3", file: "p2-mar-u7.js", unit: "الفصل 7: وحدات السعة", title: "المليلتر (مل) والسعة" },
  { id: "p2-mar-8-1", file: "p2-mar-u8.js", unit: "الفصل 8: الجمع والطرح بالطريقة الرأسية", title: "الجمع والطرح بالطريقة الرأسية (الجزء ١)" },
  { id: "p2-mar-8-2", file: "p2-mar-u8.js", unit: "الفصل 8: الجمع والطرح بالطريقة الرأسية", title: "الجمع والطرح بالطريقة الرأسية (الجزء ٢)" },
  { id: "p2-mar-8-3", file: "p2-mar-u8.js", unit: "الفصل 8: الجمع والطرح بالطريقة الرأسية", title: "الجمع والطرح بالطريقة الرأسية (الجزء ٣)" },
  { id: "p2-mar-8-4", file: "p2-mar-u8.js", unit: "الفصل 8: الجمع والطرح بالطريقة الرأسية", title: "الجمع والطرح بالطريقة الرأسية (الجزء ٤)" },
  { id: "p2-mar-8-5", file: "p2-mar-u8.js", unit: "الفصل 8: الجمع والطرح بالطريقة الرأسية", title: "الجمع والطرح بالطريقة الرأسية (الجزء ٥)" },
  { id: "p2-mar-8-6", file: "p2-mar-u8.js", unit: "الفصل 8: الجمع والطرح بالطريقة الرأسية", title: "الجمع والطرح بالطريقة الرأسية (الجزء ٦)" },
  { id: "p2-mar-9-1", file: "p2-mar-u9.js", unit: "الفصل 9: طرق الحساب الذهني", title: "طرق الحساب الذهني (الجزء ١)" },
  { id: "p2-mar-9-2", file: "p2-mar-u9.js", unit: "الفصل 9: طرق الحساب الذهني", title: "طرق الحساب الذهني (الجزء ٢)" }
  ];
  LESSONS["p2/math_en"] = [
  { id: "p2-me-1-1", file: "p2-me-u1.js", unit: "Chapter 1: Graphs and Charts", title: "Graphs and Charts" },
  { id: "p2-me-1-2", file: "p2-me-u1.js", unit: "Chapter 1: Graphs and Charts", title: "Let's Read Graphs and Charts" },
  { id: "p2-me-1-3", file: "p2-me-u1.js", unit: "Chapter 1: Graphs and Charts", title: "Let's Compare Graphs" },
  { id: "p2-me-2-1", file: "p2-me-u2.js", unit: "Chapter 2: Vertical Addition", title: "Vertical Addition (Part 1)" },
  { id: "p2-me-2-2", file: "p2-me-u2.js", unit: "Chapter 2: Vertical Addition", title: "Vertical Addition (Part 2)" },
  { id: "p2-me-2-3", file: "p2-me-u2.js", unit: "Chapter 2: Vertical Addition", title: "Vertical Addition (Part 3)" },
  { id: "p2-me-2-4", file: "p2-me-u2.js", unit: "Chapter 2: Vertical Addition", title: "Vertical Addition (Part 4)" },
  { id: "p2-me-2-5", file: "p2-me-u2.js", unit: "Chapter 2: Vertical Addition", title: "Vertical Addition (Part 5)" },
  { id: "p2-me-3-1", file: "p2-me-u3.js", unit: "Chapter 3: Vertical Subtraction", title: "Vertical Subtraction (Part 1)" },
  { id: "p2-me-3-2", file: "p2-me-u3.js", unit: "Chapter 3: Vertical Subtraction", title: "Vertical Subtraction (Part 2)" },
  { id: "p2-me-3-3", file: "p2-me-u3.js", unit: "Chapter 3: Vertical Subtraction", title: "Vertical Subtraction (Part 3)" },
  { id: "p2-me-3-4", file: "p2-me-u3.js", unit: "Chapter 3: Vertical Subtraction", title: "Vertical Subtraction (Part 4)" },
  { id: "p2-me-3-5", file: "p2-me-u3.js", unit: "Chapter 3: Vertical Subtraction", title: "The relation between the subtraction and the addition" },
  { id: "p2-me-4-1", file: "p2-me-u4.js", unit: "Chapter 4: Time and Duration", title: "Time and Duration (Part 1)" },
  { id: "p2-me-4-2", file: "p2-me-u4.js", unit: "Chapter 4: Time and Duration", title: "Time and Duration (Part 2)" },
  { id: "p2-me-5-1", file: "p2-me-u5.js", unit: "Chapter 5: Units of Length", title: "Units of Length (Part 1)" },
  { id: "p2-me-5-2", file: "p2-me-u5.js", unit: "Chapter 5: Units of Length", title: "Units of Length (Part 2)" },
  { id: "p2-me-5-3", file: "p2-me-u5.js", unit: "Chapter 5: Units of Length", title: "Units of Length (Part 3)" },
  { id: "p2-me-5-4", file: "p2-me-u5.js", unit: "Chapter 5: Units of Length", title: "How to Draw Straight Line" },
  { id: "p2-me-5-5", file: "p2-me-u5.js", unit: "Chapter 5: Units of Length", title: "Calculating Lengths" },
  { id: "p2-me-6-1", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 1)" },
  { id: "p2-me-6-2", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 2)" },
  { id: "p2-me-6-3", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 3)" },
  { id: "p2-me-6-4", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 4)" },
  { id: "p2-me-6-5", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 5)" },
  { id: "p2-me-6-6", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 6)" },
  { id: "p2-me-6-7", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 7)" },
  { id: "p2-me-6-8", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 8)" },
  { id: "p2-me-6-9", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 9)" },
  { id: "p2-me-6-10", file: "p2-me-u6.js", unit: "Chapter 6: Numbers Bigger Than 100", title: "Numbers Bigger Than 100 (Part 10)" },
  { id: "p2-me-7-1", file: "p2-me-u7.js", unit: "Chapter 7: Units of Capacity", title: "Deciliter (dL) and Capacity" },
  { id: "p2-me-7-2", file: "p2-me-u7.js", unit: "Chapter 7: Units of Capacity", title: "Liter (L) and Capacity" },
  { id: "p2-me-7-3", file: "p2-me-u7.js", unit: "Chapter 7: Units of Capacity", title: "Milliliter (mL) and Capacity" },
  { id: "p2-me-8-1", file: "p2-me-u8.js", unit: "Chapter 8: Vertical Addition and Subtraction", title: "Vertical Addition and Subtraction (Part 1)" },
  { id: "p2-me-8-2", file: "p2-me-u8.js", unit: "Chapter 8: Vertical Addition and Subtraction", title: "Vertical Addition and Subtraction (Part 2)" },
  { id: "p2-me-8-3", file: "p2-me-u8.js", unit: "Chapter 8: Vertical Addition and Subtraction", title: "Vertical Addition and Subtraction (Part 3)" },
  { id: "p2-me-8-4", file: "p2-me-u8.js", unit: "Chapter 8: Vertical Addition and Subtraction", title: "Vertical Addition and Subtraction (Part 4)" },
  { id: "p2-me-8-5", file: "p2-me-u8.js", unit: "Chapter 8: Vertical Addition and Subtraction", title: "Vertical Addition and Subtraction (Part 5)" },
  { id: "p2-me-8-6", file: "p2-me-u8.js", unit: "Chapter 8: Vertical Addition and Subtraction", title: "Vertical Addition and Subtraction (Part 6)" },
  { id: "p2-me-9-1", file: "p2-me-u9.js", unit: "Chapter 9: Mental Math Strategies", title: "Mental Math Strategies (Part 1)" },
  { id: "p2-me-9-2", file: "p2-me-u9.js", unit: "Chapter 9: Mental Math Strategies", title: "Mental Math Strategies (Part 2)" }
  ];
  LESSONS["p2/arabic"] = [
  { id: "p2-ar-1", file: "p2-ar-u1.js", unit: "تمهيد: مراجعة على ما سبق", title: "مراجعة على ما سبق" },
  { id: "p2-ar-2", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "يوم جميل" },
  { id: "p2-ar-3", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "كلماتي الجميلة" },
  { id: "p2-ar-4", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "المفرد والمثنى" },
  { id: "p2-ar-5", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "تحليل الكلمات إلى مقاطع صوتية" },
  { id: "p2-ar-6", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "التحدث: كلمات ومواقف تساعد الآخرين" },
  { id: "p2-ar-7", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "الكتابة: وصف صورة" },
  { id: "p2-ar-8", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "رحلتي مع الدرس (الوحدة الأولى)" },
  { id: "p2-ar-9", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "أحب أصدقائي" },
  { id: "p2-ar-10", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "أسماء الإشارة" },
  { id: "p2-ar-11", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "مراجعة على تحليل الكلمات إلى مقاطع صوتية" },
  { id: "p2-ar-12", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "التحدث: صديقنا الجديد" },
  { id: "p2-ar-13", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "الكتابة: مراجعة على وصف صورة" },
  { id: "p2-ar-14", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "رحلتي مع الدرس (الوحدة الأولى: أحب أصدقائي)" },
  { id: "p2-ar-15", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "نشيد الطفل المهذب" },
  { id: "p2-ar-16", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "تقييم الوحدة الأولى" },
  { id: "p2-ar-17", file: "p2-ar-u1.js", unit: "الوحدة 1: المعاملة الطيبة", title: "اقرأ مع الأسرة: القطة والكلب" },
  { id: "p2-ar-18", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "أرتب حياتي" },
  { id: "p2-ar-19", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "أسناني قوية" },
  { id: "p2-ar-20", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "من أسماء الإشارة: ذلك وتلك" },
  { id: "p2-ar-21", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "اللام الشمسية واللام القمرية" },
  { id: "p2-ar-22", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "التحدث: صديقتي الفرشاة" },
  { id: "p2-ar-23", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "الكتابة: البطاقة التعريفية" },
  { id: "p2-ar-24", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "رحلتي مع الدرس (الوحدة الثانية)" },
  { id: "p2-ar-25", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "طعامي الصحي" },
  { id: "p2-ar-26", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "ظرف الزمان وظرف المكان" },
  { id: "p2-ar-27", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "مراجعة على اللام الشمسية واللام القمرية" },
  { id: "p2-ar-28", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "التحدث: أهتم بغذائي" },
  { id: "p2-ar-29", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "الكتابة: مراجعة على البطاقة التعريفية" },
  { id: "p2-ar-30", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "رحلتي مع الدرس (الوحدة الثانية: طعامي الصحي)" },
  { id: "p2-ar-31", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "نشيد البطل الصغير" },
  { id: "p2-ar-32", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "تقييم الوحدة الثانية" },
  { id: "p2-ar-33", file: "p2-ar-u2.js", unit: "الوحدة 2: عادات صحية", title: "اقرأ مع الأسرة: غزال في ورطة" },
  { id: "p2-ar-34", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "الرياضة لنا جميعًا" },
  { id: "p2-ar-35", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "حسام والكمبيوتر" },
  { id: "p2-ar-36", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "أسلوب الأمر وأسلوب النهي" },
  { id: "p2-ar-37", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "الحروف المتشابهة في النطق" },
  { id: "p2-ar-38", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "التحدث: أنا والكمبيوتر" },
  { id: "p2-ar-39", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "الكتابة: مراجعة على وصف صورة" },
  { id: "p2-ar-40", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "رحلتي مع الدرس (الوحدة الثالثة)" },
  { id: "p2-ar-41", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "في النادي" },
  { id: "p2-ar-42", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "الأسماء الموصولة" },
  { id: "p2-ar-43", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "مراجعة إملائية" },
  { id: "p2-ar-44", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "التحدث: أنشطتي المُميَّزة" },
  { id: "p2-ar-45", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "الكتابة: مراجعة على البطاقة التعريفية" },
  { id: "p2-ar-46", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "رحلتي مع الدرس (الوحدة الثالثة: في النادي)" },
  { id: "p2-ar-47", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "نشيد رياضتي" },
  { id: "p2-ar-48", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "تقييم الوحدة الثالثة" },
  { id: "p2-ar-49", file: "p2-ar-u3.js", unit: "الوحدة 3: الرياضة والتكنولوجيا", title: "اقرأ مع الأسرة: هيا نلعب" }
  ];
  LESSONS["p2/english"] = [
  { id: "p2-en-1", file: "p2-en-u1.js", unit: "Unit 1: Let's Get Started!", title: "Classroom Greetings" },
  { id: "p2-en-2", file: "p2-en-u1.js", unit: "Unit 1: Let's Get Started!", title: "Around the Classroom" },
  { id: "p2-en-3", file: "p2-en-u1.js", unit: "Unit 1: Let's Get Started!", title: "Our Classroom Objects" },
  { id: "p2-en-4", file: "p2-en-u1.js", unit: "Unit 1: Let's Get Started!", title: "Let's Write Together!" },
  { id: "p2-en-5", file: "p2-en-u2.js", unit: "Unit 2: Colors, Shapes, and Numbers", title: "Colors and Shapes" },
  { id: "p2-en-6", file: "p2-en-u2.js", unit: "Unit 2: Colors, Shapes, and Numbers", title: "Shapes and Colors Around Us" },
  { id: "p2-en-7", file: "p2-en-u2.js", unit: "Unit 2: Colors, Shapes, and Numbers", title: "Numbers and Counting" },
  { id: "p2-en-8", file: "p2-en-u2.js", unit: "Unit 2: Colors, Shapes, and Numbers", title: "Let's Count Together" },
  { id: "p2-en-9", file: "p2-en-u3.js", unit: "Unit 3: Classroom Actions & Routines", title: "Classroom Actions" },
  { id: "p2-en-10", file: "p2-en-u3.js", unit: "Unit 3: Classroom Actions & Routines", title: "Let's Talk about Class Routines" },
  { id: "p2-en-11", file: "p2-en-u3.js", unit: "Unit 3: Classroom Actions & Routines", title: "All About Our Classroom" },
  { id: "p2-en-12", file: "p2-en-u3.js", unit: "Unit 3: Classroom Actions & Routines", title: "Writing About Our Class" },
  { id: "p2-en-13", file: "p2-en-u3.js", unit: "Review: Let's Review Units 1, 2, and 3", title: "Let's Review Units 1, 2, and 3" },
  { id: "p2-en-14", file: "p2-en-u4.js", unit: "Unit 4: Everyday Life", title: "My Family" },
  { id: "p2-en-15", file: "p2-en-u4.js", unit: "Unit 4: Everyday Life", title: "All About Me" },
  { id: "p2-en-16", file: "p2-en-u4.js", unit: "Unit 4: Everyday Life", title: "My life at Home" },
  { id: "p2-en-17", file: "p2-en-u4.js", unit: "Unit 4: Everyday Life", title: "Me and My Family" },
  { id: "p2-en-18", file: "p2-en-u5.js", unit: "Unit 5: My Home", title: "Inside My Home" },
  { id: "p2-en-19", file: "p2-en-u5.js", unit: "Unit 5: My Home", title: "What's in My Home?" },
  { id: "p2-en-20", file: "p2-en-u5.js", unit: "Unit 5: My Home", title: "My Favorite Room" },
  { id: "p2-en-21", file: "p2-en-u5.js", unit: "Unit 5: My Home", title: "Actions At Home" },
  { id: "p2-en-22", file: "p2-en-u6.js", unit: "Unit 6: Rooms at Home", title: "My Home" },
  { id: "p2-en-23", file: "p2-en-u6.js", unit: "Unit 6: Rooms at Home", title: "Let's Talk About Our Home!" },
  { id: "p2-en-24", file: "p2-en-u6.js", unit: "Unit 6: Rooms at Home", title: "Where Things Are in My House!" },
  { id: "p2-en-25", file: "p2-en-u6.js", unit: "Unit 6: Rooms at Home", title: "I Can Read and Write About My Home!" },
  { id: "p2-en-26", file: "p2-en-u6.js", unit: "Review: Let's Review Units 4, 5, and 6", title: "Let's Review Units 4, 5, and 6" },
  { id: "p2-en-27", file: "p2-en-u6.js", unit: "Glossary", title: "Glossary of Words and Phrases" }
  ];
})();

// ===================== تربية دينية إسلامية – الصف الأول الإعدادي (الترم الأول) =====================
// دروس كتاب الوزارة 2026/2027 بالترتيب: 3 وحدات (الإسلام دين الرحمة والسلام – الحفاظ على البيئة – من الآداب الإسلامية)
LESSONS["m1/religion"] = [
  { id: "m1-rel-1", file: "m1-rel-a.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "من أسماء الله الحسنى: المغيث" },
  { id: "m1-rel-2", file: "m1-rel-a.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "سورة التحريم (الآيات 1-5)" },
  { id: "m1-rel-3", file: "m1-rel-a.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "من أحكام التجويد: علم التجويد وأهميته" },
  { id: "m1-rel-4", file: "m1-rel-a.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "صلاة الجنازة" },
  { id: "m1-rel-5", file: "m1-rel-b.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "قصة الرسول ﷺ مع الوحي" },
  { id: "m1-rel-6", file: "m1-rel-b.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "قصة نبي الله يوسف في قصر العزيز" },
  { id: "m1-rel-7", file: "m1-rel-b.js", unit: "الوحدة 1: الإسلام دين الرحمة والسلام", title: "الإسلام دين الرحمة والسلام" },
  { id: "m1-rel-8", file: "m1-rel-b.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "من أسماء الله الحسنى: الكريم" },
  { id: "m1-rel-9", file: "m1-rel-c.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "سورة التحريم (الآيات 6-12)" },
  { id: "m1-rel-10", file: "m1-rel-c.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "من أحكام التجويد: الحروف الحلقية" },
  { id: "m1-rel-11", file: "m1-rel-c.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "رُخَص الإسلام في الطهارة" },
  { id: "m1-rel-12", file: "m1-rel-c.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "بيعَتا العقبة الأولى والثانية" },
  { id: "m1-rel-13", file: "m1-rel-c.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "قصة نبي الله أيوب" },
  { id: "m1-rel-14", file: "m1-rel-c.js", unit: "الوحدة 2: الحفاظ على البيئة والنظافة", title: "منهج الإسلام في الحفاظ على البيئة" },
  { id: "m1-rel-15", file: "m1-rel-d.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "من أسماء الله الحسنى: الحكيم" },
  { id: "m1-rel-16", file: "m1-rel-d.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "سورة الطلاق" },
  { id: "m1-rel-17", file: "m1-rel-e.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "من أحكام التجويد: مخارج الحروف من اللسان" },
  { id: "m1-rel-18", file: "m1-rel-e.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "من أحكام الصلاة" },
  { id: "m1-rel-19", file: "m1-rel-f.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "منهج الرسول ﷺ في بناء الدولة الإسلامية" },
  { id: "m1-rel-20", file: "m1-rel-f.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "قصة أصحاب الكهف" },
  { id: "m1-rel-21", file: "m1-rel-f.js", unit: "الوحدة 3: من الآداب الإسلامية", title: "من الآداب الإسلامية" }
];

// ===================== الصف الثاني الإعدادي (التربية الدينية) =====================
LESSONS["m2/religion"] = [
  { id: "m2-rel-1", file: "m2-rel-a.js", unit: "الوحدة 1: بناء المسلم", title: "من أسماء الله تعالى: العليّ" },
  { id: "m2-rel-2", file: "m2-rel-a.js", unit: "الوحدة 1: بناء المسلم", title: "سورة المنافقون" },
  { id: "m2-rel-3", file: "m2-rel-a.js", unit: "الوحدة 1: بناء المسلم", title: "من أحكام التجويد: التفخيم والترقيق" },
  { id: "m2-rel-4", file: "m2-rel-a.js", unit: "الوحدة 1: بناء المسلم", title: "يُسر الإسلام في الصلاة" },
  { id: "m2-rel-5", file: "m2-rel-b.js", unit: "الوحدة 1: بناء المسلم", title: "أعمال الرسول ﷺ في المدينة" },
  { id: "m2-rel-6", file: "m2-rel-b.js", unit: "الوحدة 1: بناء المسلم", title: "السيدة فاطمة الزهراء" },
  { id: "m2-rel-7", file: "m2-rel-b.js", unit: "الوحدة 1: بناء المسلم", title: "المسلم مهذب النفس" },
  { id: "m2-rel-8", file: "m2-rel-b.js", unit: "الوحدة 2: العفة", title: "الإيمان بالقضاء والقدر" },
  { id: "m2-rel-9", file: "m2-rel-c.js", unit: "الوحدة 2: العفة", title: "سورة الجمعة (الآيات 1-4)" },
  { id: "m2-rel-10", file: "m2-rel-c.js", unit: "الوحدة 2: العفة", title: "من أحكام النون الساكنة والتنوين: الإظهار والإدغام" },
  { id: "m2-rel-11", file: "m2-rel-d.js", unit: "الوحدة 2: العفة", title: "الصلوات ذوات الأسباب" },
  { id: "m2-rel-12", file: "m2-rel-d.js", unit: "الوحدة 2: العفة", title: "المواطنة في مدينة الرسول ﷺ" },
  { id: "m2-rel-13", file: "m2-rel-e.js", unit: "الوحدة 2: العفة", title: "أم المؤمنين عائشة بنت أبي بكر" },
  { id: "m2-rel-14", file: "m2-rel-e.js", unit: "الوحدة 2: العفة", title: "المسلم عفيف اللسان" },
  { id: "m2-rel-15", file: "m2-rel-f.js", unit: "الوحدة 3: التوحيد", title: "التوحيد أساس الحرية" },
  { id: "m2-rel-16", file: "m2-rel-f.js", unit: "الوحدة 3: التوحيد", title: "سورة الجمعة (الآيات 5-11)" },
  { id: "m2-rel-17", file: "m2-rel-g.js", unit: "الوحدة 3: التوحيد", title: "من أحكام النون الساكنة والتنوين: الإقلاب والإخفاء" },
  { id: "m2-rel-18", file: "m2-rel-g.js", unit: "الوحدة 3: التوحيد", title: "من أحكام الصيام" },
  { id: "m2-rel-19", file: "m2-rel-h.js", unit: "الوحدة 3: التوحيد", title: "من أحداث السنتين السابعة والثامنة للهجرة" },
  { id: "m2-rel-20", file: "m2-rel-i.js", unit: "الوحدة 3: التوحيد", title: "أم سلمة رضي الله عنها" },
  { id: "m2-rel-21", file: "m2-rel-j.js", unit: "الوحدة 3: التوحيد", title: "التسامح" }
];

// ===================== الصف الأول الإعدادي (ICT) =====================
LESSONS["m1/ict"] = [
  { id: "m1-ict-1", file: "m1-ict-1.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "التكنولوجيا الخضراء Green Technology" },
  { id: "m1-ict-2", file: "m1-ict-2.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "التحول الرقمي وأهميته في حياتنا اليومية" },
  { id: "m1-ict-3", file: "m1-ict-3.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "أنظمة التشغيل Operating Systems" },
  { id: "m1-ict-4", file: "m1-ict-4.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "تثبيت وإزالة البرامج والأجهزة الرقمية الملحقة" },
  { id: "m1-ict-5", file: "m1-ict-5.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "البريد الإلكتروني E-mail" },
  { id: "m1-ict-6", file: "m1-ict-6.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "الحوسبة السحابية Cloud Computing" },
  { id: "m1-ict-7", file: "m1-ict-7.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "جوجل ميت وإدارة مشروعك" },
  { id: "m1-ict-8", file: "m1-ict-8.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "تصميم قواعد البيانات Databases Design" },
  { id: "m1-ict-9", file: "m1-ict-9.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "النماذج والاستعلامات Forms & Queries" },
  { id: "m1-ict-10", file: "m1-ict-10.js", unit: "الوحدة 1: البرامج والتطبيقات الرقمية", title: "مشروعك الرقمي Your Digital Project" }
];
// ===================== الصف الثاني الإعدادي (ICT) =====================
LESSONS["m2/ict"] = [
  { id: "m2-ict-1", file: "m2-ict-1.js", unit: "الوحدة 1: الذكاء الاصطناعي وحماية بياناتنا الرقمية", title: "الأنظمة الذكية وتأثيرها على التغيرات المناخية" },
  { id: "m2-ict-2", file: "m2-ict-2.js", unit: "الوحدة 1: الذكاء الاصطناعي وحماية بياناتنا الرقمية", title: "التهديدات السيبرانية المتقدمة" },
  { id: "m2-ict-3", file: "m2-ict-3.js", unit: "الوحدة 1: الذكاء الاصطناعي وحماية بياناتنا الرقمية", title: "البيانات الضخمة" },
  { id: "m2-ict-4", file: "m2-ict-4.js", unit: "الوحدة 1: الذكاء الاصطناعي وحماية بياناتنا الرقمية", title: "البيانات الضخمة وعلاقتها بالذكاء الاصطناعي" },
  { id: "m2-ict-5", file: "m2-ict-5.js", unit: "الوحدة 2: تصميم وإنشاء مواقع الويب", title: "مبادئ تصميم واجهات احترافية شيقة للمواقع الإلكترونية" },
  { id: "m2-ict-6", file: "m2-ict-6.js", unit: "الوحدة 2: تصميم وإنشاء مواقع الويب", title: "تنسيق صفحات الويب" },
  { id: "m2-ict-7", file: "m2-ict-7.js", unit: "الوحدة 2: تصميم وإنشاء مواقع الويب", title: "مشروعي الرقمي لمدرستي" },
  { id: "m2-ict-8", file: "m2-ict-8.js", unit: "الوحدة 2: تصميم وإنشاء مواقع الويب", title: "إنشاء موقعك الإلكتروني بمساعدة الذكاء الاصطناعي" }
];
// ===================== الصف الثالث الإعدادي (ICT) =====================
LESSONS["m3/ict"] = [
  { id: "m3-ict-1", file: "m3-ict-1.js", unit: "الوحدة 1: الذكاء الاصطناعي ولغات البرمجة", title: "التفكير الحاسوبي وحل المشكلات" },
  { id: "m3-ict-2", file: "m3-ict-2.js", unit: "الوحدة 1: الذكاء الاصطناعي ولغات البرمجة", title: "خوارزميات الذكاء الاصطناعي" },
  { id: "m3-ict-3", file: "m3-ict-3.js", unit: "الوحدة 1: الذكاء الاصطناعي ولغات البرمجة", title: "السلاسل النصية Strings والقوائم Lists" },
  { id: "m3-ict-4", file: "m3-ict-4.js", unit: "الوحدة 1: الذكاء الاصطناعي ولغات البرمجة", title: "الدوال ذات المعاملات" },
  { id: "m3-ict-5", file: "m3-ict-5.js", unit: "الوحدة 1: الذكاء الاصطناعي ولغات البرمجة", title: "معالجة أخطاء مدخلات المستخدم" },
  { id: "m3-ict-6", file: "m3-ict-6.js", unit: "الوحدة 2: الذكاء الاصطناعي والأمن السيبراني", title: "التنبؤ باستخدام نموذج الذكاء الاصطناعي" },
  { id: "m3-ict-7", file: "m3-ict-7.js", unit: "الوحدة 2: الذكاء الاصطناعي والأمن السيبراني", title: "الذكاء الاصطناعي وحقوق الملكية الفكرية" },
  { id: "m3-ict-8", file: "m3-ict-8.js", unit: "الوحدة 2: الذكاء الاصطناعي والأمن السيبراني", title: "الوعي السيبراني والألعاب الإلكترونية الخطرة" },
  { id: "m3-ict-9", file: "m3-ict-9.js", unit: "الوحدة 2: الذكاء الاصطناعي والأمن السيبراني", title: "التزييف العميق Deepfake" }
];
// ===================== الصف الثالث الإعدادي (التربية الدينية) =====================
LESSONS["m3/religion"] = [
  { id: "m3-rel-1", file: "m3-rel-a.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "من أسماء الله الحسنى: الغفور" },
  { id: "m3-rel-2", file: "m3-rel-a.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "سورة الحشر (الآيات 1-10)" },
  { id: "m3-rel-3", file: "m3-rel-a.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "المد المنفصل بسبب الهمزة" },
  { id: "m3-rel-4", file: "m3-rel-a.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "الغُسل" },
  { id: "m3-rel-5", file: "m3-rel-b.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "التخطيط والأخذ بالأسباب" },
  { id: "m3-rel-6", file: "m3-rel-b.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "الإمام أبو حنيفة رضي الله عنه" },
  { id: "m3-rel-7", file: "m3-rel-b.js", unit: "الوحدة 1: قيم الإسلام في بناء الفرد والمجتمع", title: "المسلم مثابر على الطاعات" },
  { id: "m3-rel-8", file: "m3-rel-b.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "أقوال لا تنسجم مع أخلاق المؤمن" },
  { id: "m3-rel-9", file: "m3-rel-c.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "سورة الحشر (الآيات 11-24)" },
  { id: "m3-rel-10", file: "m3-rel-c.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "المد العارض للسكون" },
  { id: "m3-rel-11", file: "m3-rel-d.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "الأوقات المنهي عن الصلاة فيها" },
  { id: "m3-rel-12", file: "m3-rel-d.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "الشورى" },
  { id: "m3-rel-13", file: "m3-rel-e.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "الإمام مالك بن أنس رضي الله عنه" },
  { id: "m3-rel-14", file: "m3-rel-e.js", unit: "الوحدة 2: الإسلام دين وحياة", title: "الثقة بالله طريق النجاح" },
  { id: "m3-rel-15", file: "m3-rel-f.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "الظواهر الكونية وتقوية الإيمان بالله" },
  { id: "m3-rel-16", file: "m3-rel-f.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "سورة المجادلة (الآيات 1-10)" },
  { id: "m3-rel-17", file: "m3-rel-g.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "المد اللازم" },
  { id: "m3-rel-18", file: "m3-rel-g.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "من فضائل الصيام وفوائده" },
  { id: "m3-rel-19", file: "m3-rel-h.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "وصية الرسول ﷺ للجيوش" },
  { id: "m3-rel-20", file: "m3-rel-h.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "الإمام الشافعي رضي الله عنه" },
  { id: "m3-rel-21", file: "m3-rel-i.js", unit: "الوحدة 3: تحمُّل المسؤولية في الإسلام", title: "المسؤولية في الإسلام" }
];
// ===================== الصف الأول الإعدادي (الفصل الدراسي الأول) =====================
(() => {
  const M1_READY = new Set(["m1-math-u1.js", "m1-math-u2.js", "m1-math-u3.js", "m1-math-u4.js", "m1-math-u3b.js", "m1-sci-u1.js", "m1-sci-u2.js", "m1-sci-u3.js", "m1-sci-u4.js", "m1-ar-u1.js", "m1-ar-u2.js", "m1-ar-u3.js", "m1-en-u1.js", "m1-en-u2.js", "m1-en-u3.js", "m1-en-u4.js", "m1-en-u5.js", "m1-en-u6.js", "m1-soc-u1.js", "m1-soc-u2.js", "m1-soc-u3.js", "m1-soc-u4.js"]);
  const add = (key, pre, file, unitNo, unit, titles) => {
    LESSONS[key] = LESSONS[key] || [];
    titles.forEach((t, i) => LESSONS[key].push(Object.assign({ id: `${pre}-${unitNo}-${i + 1}`, unit, title: t }, M1_READY.has(file) ? { file } : {})));
  };
  [["الأعداد", "Numbers", [["التناسب", "Proportion"], ["تطبيقات النسبة والتناسب", "Applications of ratio and proportion"], ["المجموعات والعمليات عليها", "Sets and operations on sets"], ["العمليات على الأعداد الصحيحة", "Operations on integers"], ["العمليات على الأعداد النسبية", "Operations on rational numbers"]]],
   ["الجبر", "Algebra", [["التعابير والجمل الرياضية", "Expressions and number sentences"], ["حل المعادلات الخطية", "Solving linear equations"]]],
   ["الهندسة", "Geometry", [["أنواع الزوايا والعلاقات بينها", "Types of angles and angle relationships"], ["التوازي", "Parallel lines"], ["المثلث", "The triangle"], ["الأشكال الرباعية", "Quadrilaterals"], ["المستوى الإحداثي", "The coordinate plane"]]],
   ["الإحصاء", "Statistics", [["جمع البيانات وتمثيلها", "Collecting and representing data"], ["الوسط الحسابي", "The mean"], ["القطاعات الدائرية", "Pie charts"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `m1-math-u${k + 1}.js`;
    add("m1/math", "m1-math", f, k + 1, `الوحدة ${k + 1}: ${ua}`, ls.map(l => l[0]));
    add("m1/math_en", "m1-me", f, k + 1, `Unit ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  // رياضيات أولى إعدادي: إضافة درس المضلعات (الوحدة 3 كما في الكتاب)
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m1/math"] = [
      L("m1-math-1-1", "m1-math-u1.js", "الوحدة 1: الأعداد والعمليات عليها", "1-1 التناسب"),
      L("m1-math-1-2", "m1-math-u1.js", "الوحدة 1: الأعداد والعمليات عليها", "1-2 تطبيقات النسبة والتناسب"),
      L("m1-math-1-3", "m1-math-u1.js", "الوحدة 1: الأعداد والعمليات عليها", "1-3 المجموعات والعمليات عليها"),
      L("m1-math-1-4", "m1-math-u1.js", "الوحدة 1: الأعداد والعمليات عليها", "1-4 العمليات على الأعداد الصحيحة"),
      L("m1-math-1-5", "m1-math-u1.js", "الوحدة 1: الأعداد والعمليات عليها", "1-5 العمليات على الأعداد النسبية"),
      L("m1-math-2-1", "m1-math-u2.js", "الوحدة 2: الجبر", "2-1 التعبيرات والصيغ الرياضية"),
      L("m1-math-2-2", "m1-math-u2.js", "الوحدة 2: الجبر", "2-2 المعادلات الخطية"),
      L("m1-math-4-1", "m1-math-u4.js", "الوحدة 3: الإحصاء", "3-1 تنظيم البيانات"),
      L("m1-math-4-2", "m1-math-u4.js", "الوحدة 3: الإحصاء", "3-2 الوسط الحسابي"),
      L("m1-math-4-3", "m1-math-u4.js", "الوحدة 3: الإحصاء", "3-3 القطاعات الدائرية"),
      L("m1-math-3-1", "m1-math-u3.js", "الوحدة 4: الهندسة والقياس", "4-1 أنواع الزوايا والعلاقات بين الزوايا"),
      L("m1-math-3-2", "m1-math-u3.js", "الوحدة 4: الهندسة والقياس", "4-2 التوازي"),
      L("m1-math-3-3", "m1-math-u3.js", "الوحدة 4: الهندسة والقياس", "4-3 المثلث"),
      L("m1-math-3-4", "m1-math-u3.js", "الوحدة 4: الهندسة والقياس", "4-4 الأشكال الرباعية"),
      L("m1-math-3-6", "m1-math-u3b.js", "الوحدة 4: الهندسة والقياس", "4-5 المضلعات"),
      L("m1-math-3-5", "m1-math-u3.js", "الوحدة 4: الهندسة والقياس", "4-6 الإحداثيات")
    
    ];
  })();
  // Math (لغات) أولى إعدادي: إضافة درس Polygons
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m1/math_en"] = [
      L("m1-me-1-1", "m1-math-u1.js", "Unit 1: Numbers and Their Operations", "1-1 Proportion"),
      L("m1-me-1-2", "m1-math-u1.js", "Unit 1: Numbers and Their Operations", "1-2 Applications of Ratio and Proportion"),
      L("m1-me-1-3", "m1-math-u1.js", "Unit 1: Numbers and Their Operations", "1-3 Sets and Their Operations"),
      L("m1-me-1-4", "m1-math-u1.js", "Unit 1: Numbers and Their Operations", "1-4 Operations on Integers"),
      L("m1-me-1-5", "m1-math-u1.js", "Unit 1: Numbers and Their Operations", "1-5 Operations on Rational Numbers"),
      L("m1-me-2-1", "m1-math-u2.js", "Unit 2: Algebra", "2-1 Mathematical Expressions and Formulas"),
      L("m1-me-2-2", "m1-math-u2.js", "Unit 2: Algebra", "2-2 Linear Equations"),
      L("m1-me-4-1", "m1-math-u4.js", "Unit 3: Statistics", "3-1 Organizing Data"),
      L("m1-me-4-2", "m1-math-u4.js", "Unit 3: Statistics", "3-2 Arithmetic Mean"),
      L("m1-me-4-3", "m1-math-u4.js", "Unit 3: Statistics", "3-3 Pie Charts"),
      L("m1-me-3-1", "m1-math-u3.js", "Unit 4: Geometry & Measurement", "4-1 Types of Angles and Relations between Angles"),
      L("m1-me-3-2", "m1-math-u3.js", "Unit 4: Geometry & Measurement", "4-2 Parallelism"),
      L("m1-me-3-3", "m1-math-u3.js", "Unit 4: Geometry & Measurement", "4-3 Triangle"),
      L("m1-me-3-4", "m1-math-u3.js", "Unit 4: Geometry & Measurement", "4-4 Quadrilaterals"),
      L("m1-me-3-6", "m1-math-u3b.js", "Unit 4: Geometry & Measurement", "4-5 Polygons"),
      L("m1-me-3-5", "m1-math-u3.js", "Unit 4: Geometry & Measurement", "4-6 Coordinates")
    
    ];
  })();
  [["المادة", "Matter", [["تركيب الذرة", "The structure of the atom"], ["الجدول الدوري لتصنيف العناصر", "The periodic table"], ["المادة وخصائصها", "Matter and its properties"], ["الروابط الكيميائية", "Chemical bonds"]]],
   ["القوى", "Forces", [["القوة الكهربية", "Electric force"], ["القوة المغناطيسية", "Magnetic force"], ["قوى الجاذبية", "Gravity"]]],
   ["الكائنات الحية", "Living Things", [["الخلايا والحياة", "Cells and life"], ["الصفات العامة للكائنات الحية", "Characteristics of living things"], ["الميكروبات", "Microbes"]]],
   ["نظام الأرض والشمس والقمر", "The Earth–Sun–Moon System", [["الأرض والنظام الشمسي", "Earth and the solar system"], ["أطوار القمر", "Phases of the Moon"], ["خسوف القمر وكسوف الشمس", "Eclipses"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `m1-sci-u${k + 1}.js`;
    add("m1/science", "m1-sci", f, k + 1, `الوحدة ${k + 1}: ${ua}`, ls.map(l => l[0]));
    add("m1/science_en", "m1-scie", f, k + 1, `Unit ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  [["مصر العلم والبطولة", ["الاستماع: مصر مهد العلم (د. أحمد زويل)", "القراءة: البطل أحمد منسي", "القواعد: الفعل المجرد والمزيد", "الإملاء: الهمزة على الألف", "القراءة: رسالة إلى المرأة المصرية", "التحدث والكتابة: موضوعات عن الوطن"]],
   ["شباب يصنع المستقبل", ["الاستماع: شباب مصر أساس مستقبلها", "القراءة: أشياء صنعت مني كاتبًا", "القواعد: أنواع الفعل الصحيح", "الإملاء: الهمزة على الواو", "الكتابة: السيرة الغيرية", "القراءة: بطولات مصرية", "النص الشعري: صنّاع الغد"]],
   ["مواقف إنسانية", ["الاستماع: دروس من الحياة", "القراءة: رحمة تداوي وعلم يضيء (ابن النفيس)", "القواعد: ظن وأخواتها", "الإملاء: الهمزة على الياء وعلى السطر", "القراءة: إنسان في عصر التكنولوجيا", "القواعد: الفعل اللازم والمتعدي", "النص الشعري: دعاء شاعرة"]]
  ].forEach(([u, ls], k) => add("m1/arabic", "m1-ar", `m1-ar-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
  // ترتيب عربي أولى إعدادي كما في كتاب الوزارة 2026/2027 (أنا مصري / أصنع مستقبلي / مواقف إنسانية)
  // الجديد: كتابة السيرة الذاتية (بدل درس التعبير العام)، وجه الوطن، أنواع الفعل المعتل،
  // تطبيقات على السيرة الغيرية، مراجعة النحو
  (() => {
    const U1 = "الوحدة 1: أنا مصري", U2 = "الوحدة 2: أصنع مستقبلي", U3 = "الوحدة 3: مواقف إنسانية";
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m1/arabic"] = [
      L("m1-ar-1-1", "m1-ar-u1.js", U1, "الاستماع: مصر مهد العلم (د. أحمد زويل)"),
      L("m1-ar-1-2", "m1-ar-u1.js", U1, "القراءة: البطل أحمد منسي"),
      L("m1-ar-1-4", "m1-ar-u1.js", U1, "الإملاء: الهمزة على الألف"),
      L("m1-ar-1-6", "m1-ar-u1.js", U1, "الكتابة: كتابة السيرة الذاتية"),
      L("m1-ar-1-5", "m1-ar-u1.js", U1, "القراءة: رسالة إلى المرأة المصرية"),
      L("m1-ar-1-3", "m1-ar-u1.js", U1, "القواعد: الفعل المجرد والمزيد"),
      L("m1-ar-1-7", "m1-ar-u1b.js", U1, "النص الشعري: وجه الوطن"),
      L("m1-ar-2-1", "m1-ar-u2.js", U2, "الاستماع: شباب مصر أساس مستقبلها"),
      L("m1-ar-2-2", "m1-ar-u2.js", U2, "القراءة: أشياء صنعت مني كاتبًا"),
      L("m1-ar-2-3", "m1-ar-u2.js", U2, "القواعد: أنواع الفعل الصحيح"),
      L("m1-ar-2-4", "m1-ar-u2.js", U2, "الإملاء: الهمزة على الواو"),
      L("m1-ar-2-5", "m1-ar-u2.js", U2, "الكتابة: السيرة الغيرية"),
      L("m1-ar-2-6", "m1-ar-u2.js", U2, "القراءة: بطولات مصرية"),
      L("m1-ar-2-8", "m1-ar-u2b.js", U2, "القواعد: أنواع الفعل المعتل"),
      L("m1-ar-2-7", "m1-ar-u2.js", U2, "النص الشعري: صنّاع الغد"),
      L("m1-ar-3-1", "m1-ar-u3.js", U3, "الاستماع: دروس من الحياة"),
      L("m1-ar-3-2", "m1-ar-u3.js", U3, "القراءة: رحمة تداوي وعلم يضيء (ابن النفيس)"),
      L("m1-ar-3-3", "m1-ar-u3.js", U3, "القواعد: ظن وأخواتها"),
      L("m1-ar-3-4", "m1-ar-u3.js", U3, "الإملاء: الهمزة على الياء وعلى السطر"),
      L("m1-ar-3-5", "m1-ar-u3.js", U3, "القراءة: إنسان في عصر التكنولوجيا"),
      L("m1-ar-3-6", "m1-ar-u3.js", U3, "القواعد: الفعل اللازم والمتعدي"),
      L("m1-ar-3-9", "m1-ar-u3b.js", U3, "مراجعة النحو: اللازم والمتعدي والمجرد والمزيد وأقسام الفعل"),
      L("m1-ar-3-8", "m1-ar-u3b.js", U3, "الكتابة: تطبيقات على السيرة الغيرية"),
      L("m1-ar-3-7", "m1-ar-u3.js", U3, "النص الشعري: دعاء شاعرة")
    ];
  })();
  [["Life in a Digital World", ["A day in my digital life", "We use technology: digital devices", "An email to a friend"]],
   ["Learning to Learn", ["My learning journey", "Learning challenges and solutions", "Learning together and my learning plan"]],
   ["Role Models", ["An Egyptian hero", "Heroes and great thinkers", "A hero who made a difference: Dr. Mohamed Ghoneim"]],
   ["Smart Choices", ["Think before you choose", "Decisions and consequences", "Asking for and giving advice"]],
   ["Future Dreams", ["Discover your future", "An interview with a scientist", "My plan for a future career"]],
   ["Global Citizens", ["Being a global citizen", "Ocean circle: protecting our oceans", "Let's make a difference"]]
  ].forEach(([u, ls], k) => add("m1/english", "m1-en", `m1-en-u${k + 1}.js`, k + 1, `Unit ${k + 1}: ${u}`, ls));
  // ترتيب إنجليزي أولى إعدادي كما في كتاب الوزارة 2026/2027 + المضارع المستمر (U2) ومراجعتا الوحدات
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m1/english"] = [
      L("m1-en-1-1", "m1-en-u1.js", "Unit 1: Life in a Digital World", "A day in my digital life"),
      L("m1-en-1-2", "m1-en-u1.js", "Unit 1: Life in a Digital World", "We use technology: digital devices"),
      L("m1-en-1-3", "m1-en-u1.js", "Unit 1: Life in a Digital World", "An email to a friend"),
      L("m1-en-2-1", "m1-en-u2.js", "Unit 2: Learning to Learn", "My learning journey"),
      L("m1-en-2-2", "m1-en-u2.js", "Unit 2: Learning to Learn", "Learning challenges and solutions"),
      L("m1-en-2-4", "m1-en-u2b.js", "Unit 2: Learning to Learn", "Grammar: Present Continuous"),
      L("m1-en-2-3", "m1-en-u2.js", "Unit 2: Learning to Learn", "Learning together and my learning plan"),
      L("m1-en-3-1", "m1-en-u3.js", "Unit 3: Role Models", "An Egyptian hero"),
      L("m1-en-3-2", "m1-en-u3.js", "Unit 3: Role Models", "Heroes and great thinkers"),
      L("m1-en-3-3", "m1-en-u3.js", "Unit 3: Role Models", "A hero who made a difference: Dr. Mohamed Ghoneim"),
      L("m1-en-3-4", "m1-en-u3b.js", "Unit 3: Role Models", "Review 1: Units 1-3"),
      L("m1-en-4-1", "m1-en-u4.js", "Unit 4: Smart Choices", "Think before you choose"),
      L("m1-en-4-2", "m1-en-u4.js", "Unit 4: Smart Choices", "Decisions and consequences"),
      L("m1-en-4-3", "m1-en-u4.js", "Unit 4: Smart Choices", "Asking for and giving advice"),
      L("m1-en-5-1", "m1-en-u5.js", "Unit 5: Future Dreams", "Discover your future"),
      L("m1-en-5-2", "m1-en-u5.js", "Unit 5: Future Dreams", "An interview with a scientist"),
      L("m1-en-5-3", "m1-en-u5.js", "Unit 5: Future Dreams", "My plan for a future career"),
      L("m1-en-6-1", "m1-en-u6.js", "Unit 6: Global Citizens", "Being a global citizen"),
      L("m1-en-6-2", "m1-en-u6.js", "Unit 6: Global Citizens", "Ocean circle: protecting our oceans"),
      L("m1-en-6-3", "m1-en-u6.js", "Unit 6: Global Citizens", "Let's make a difference"),
      L("m1-en-6-4", "m1-en-u6b.js", "Unit 6: Global Citizens", "Review 2: Units 4-6")
    ];
  })();
  [["قارة أفريقيا", ["قارة أفريقيا: الموقع والكشوف الجغرافية", "مظاهر سطح قارة أفريقيا", "نهر النيل والحضارات القديمة في أفريقيا"]],
   ["مصر الفرعونية", ["عصر الدولة القديمة (عصر بناة الأهرام)", "عصر الدولة الوسطى (عصر الرخاء الاقتصادي)", "عصر الدولة الحديثة (عصر المجد الحربي)"]],
   ["النظم البيئية في أفريقيا", ["نظم الغابات في أفريقيا", "نظم الحشائش والصحاري الحارة", "النظم البيئية المائية في أفريقيا"]],
   ["الإسلام ومصر في أفريقيا", ["انتشار الإسلام في أفريقيا", "دور مصر الحضاري في أفريقيا"]]
  ].forEach(([u, ls], k) => add("m1/social", "m1-soc", `m1-soc-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
})();

// ===================== الصف الثاني الإعدادي (الفصل الدراسي الأول) =====================
(() => {
  const M2_READY = new Set(["m2-math-u1.js", "m2-math-u2.js", "m2-math-u3.js", "m2-math-u4.js", "m2-sci-u1.js", "m2-sci-u2.js", "m2-sci-u3.js", "m2-sci-u4.js", "m2-ar-u1.js", "m2-ar-u2.js", "m2-ar-u3.js", "m2-en-u1.js", "m2-en-u2.js", "m2-en-u3.js", "m2-en-u4.js", "m2-en-u5.js", "m2-en-u6.js", "m2-soc-u1.js", "m2-soc-u2.js", "m2-soc-u3.js", "m2-soc-u4.js"]);
  const add = (key, pre, file, unitNo, unit, titles) => {
    LESSONS[key] = LESSONS[key] || [];
    titles.forEach((t, i) => LESSONS[key].push(Object.assign(
      { id: `${pre}-${unitNo}-${i + 1}`, unit, title: t }, M2_READY.has(file) ? { file } : {})));
  };
  [["الأعداد والعمليات عليها", "Numbers and Their Operations", [["1-1 الأعداد الحقيقية", "1-1 Real Numbers"], ["1-2 الفترات والعمليات عليها", "1-2 Intervals and Their Operations"], ["1-3 العمليات على الأعداد الحقيقية", "1-3 Operations on Real Numbers"], ["1-4 قوانين الجذور التربيعية والتكعيبية", "1-4 Laws of Square and Cube Roots"], ["1-5 قوانين الأسس فى الأعداد الحقيقية", "1-5 Laws of Exponents in Real Numbers"]]],
   ["الجبر", "Algebra", [["2-1 التحليل بإخراج العامل المشترك الأكبر", "2-1 Factorizing by Taking Out Greatest Common Factor GCF"], ["2-2 تحليل ثلاثية الحدود", "2-2 Factorizing Trinomial"], ["2-3 تحليل الحالات الخاصة", "2-3 Factorizing Special Cases"], ["2-4 التحليل بالتقسيم", "2-4 Factorizing by Grouping"]]],
   ["الهندسة", "Geometry", [["3-1 التطابق", "3-1 Congruence"], ["3-2 نظرية فيثاغورس وعكسها", "3-2 Pythagoras' Theorem and Its Converse"], ["3-3 تطبيقات التوازى", "3-3 Applications of Parallelism"], ["3-4 متوسطات المثلث", "3-4 Medians of the Triangle"], ["3-5 المثلث المتساوى الساقين", "3-5 Isosceles Triangle"], ["3-6 الزوايا الداخلة والخارجة للمضلعات", "3-6 Interior and Exterior Angles of Polygons"]]],
   ["الإحصاء", "Statistics", [["4-1 الجدول التكرارى المتجمع الصاعد وتمثيله بيانيًا", "4-1 Ascending Cumulative Frequency Table and Its Graphical Representation"], ["4-2 مقاييس النزعة المركزية للجدول التكرارى ذى المجموعات", "4-2 Measurements of Central Tendency of the Frequency Table with Intervals"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `m2-math-u${k + 1}.js`;
    add("m2/math", "m2-math", f, k + 1, `الوحدة ${k + 1}: ${ua}`, ls.map(l => l[0]));
    add("m2/math_en", "m2-me", f, k + 1, `Unit ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  [["المادة والطاقة", "Matter and Energy", [["حالات المادة", "States of matter"], ["تغير حالات المادة", "Changes of state"], ["الطاقة الداخلية ودرجة الحرارة", "Internal energy and temperature"], ["طرق انتقال الحرارة", "Methods of heat transfer"]]],
   ["المادة والتفاعلات الكيميائية", "Matter and Chemical Reactions", [["التفاعلات الكيميائية", "Chemical reactions"], ["المعادلة الكيميائية", "The chemical equation"], ["كيمياء التغذية", "The chemistry of nutrition"]]],
   ["الطاقة في الكائنات الحية", "Energy in Living Things", [["عملية البناء الضوئي", "Photosynthesis"], ["عملية التنفس الخلوي", "Cellular respiration"]]],
   ["التغيرات الجيولوجية", "Geological Changes", [["تغير سطح الأرض", "Changes to Earth's surface"], ["تكوين المعادن والتربة", "Formation of minerals and soil"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `m2-sci-u${k + 1}.js`;
    add("m2/science", "m2-sci", f, k + 1, `الوحدة ${k + 1}: ${ua}`, ls.map(l => l[0]));
    add("m2/science_en", "m2-scie", f, k + 1, `Unit ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  [["انتمائي قوتي", ["الاستماع: سيدة دهشان أيقونة المقاومة", "القراءة: العبور إلى المستقبل", "القواعد: المعرب والمبني من الأسماء والحروف", "الإملاء: الألف اللينة في الأفعال والأسماء", "النص الشعري: مصر التي في خاطري"]],
   ["بيئتي مسئوليتي", ["الاستماع: أقدم وديعة في يد المصري", "القراءة: من أجل غد", "الإملاء: الألف اللينة في الحروف", "التحدث: موضوعات عن البيئة", "القواعد: أسلوب الشرط وأدوات الشرط الجازمة", "النص الشعري: ريفنا المصري"]],
   ["علم وقيم", ["الاستماع: إنسان أم ظل إنسان؟", "القراءة: عندما يصبح العلم رسالة (الخوارزمي)", "القواعد: أدوات الشرط غير الجازمة", "الإملاء: التاء المربوطة والتاء المفتوحة والهاء", "النص الشعري: العلم سبيل المعالي"]]
  ].forEach(([u, ls], k) => add("m2/arabic", "m2-ar", `m2-ar-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
  // ترتيب عربي تانية إعدادي كما في كتاب الوزارة 2026/2027
  // الدروس المكمّلة: من صور الوطنية، المعرب والمبني من الأفعال، مقال وصف مكان، مدينة الخارجة،
  // الضمائر البارزة والمستترة، الخطبة الإقناعية، القراءة حياة، تطبيقات الخطبة، مراجعة النحو
  // (ملفاتها: m2-ar-u1b.js / m2-ar-u2b.js / m2-ar-u3b.js)
  (() => {
    const U1 = "الوحدة 1: انتمائي قوتي", U2 = "الوحدة 2: بيئتي مسئوليتي", U3 = "الوحدة 3: علم وقيم";
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m2/arabic"] = [
      L("m2-ar-1-1", "m2-ar-u1.js", U1, "الاستماع: سيدة دهشان أيقونة المقاومة"),
      L("m2-ar-1-2", "m2-ar-u1.js", U1, "القراءة: العبور إلى المستقبل"),
      L("m2-ar-1-3", "m2-ar-u1.js", U1, "القواعد: المعرب والمبني من الأسماء والحروف"),
      L("m2-ar-1-4", "m2-ar-u1.js", U1, "الإملاء: الألف اللينة في الأفعال والأسماء"),
      L("m2-ar-1-8", "m2-ar-u1b.js", U1, "الكتابة: مقال وصف مكان"),
      L("m2-ar-1-6", "m2-ar-u1b.js", U1, "القراءة: من صور الوطنية (محمد مبروك)"),
      L("m2-ar-1-7", "m2-ar-u1b.js", U1, "القواعد: المعرب والمبني من الأفعال"),
      L("m2-ar-1-5", "m2-ar-u1.js", U1, "النص الشعري: مصر التي في خاطري"),
      L("m2-ar-2-1", "m2-ar-u2.js", U2, "الاستماع: أقدم وديعة في يد المصري"),
      L("m2-ar-2-2", "m2-ar-u2.js", U2, "القراءة: من أجل غد"),
      L("m2-ar-2-8", "m2-ar-u2b.js", U2, "القواعد: الضمائر البارزة والمستترة"),
      L("m2-ar-2-3", "m2-ar-u2.js", U2, "الإملاء: الألف اللينة في الحروف"),
      L("m2-ar-2-4", "m2-ar-u2.js", U2, "التحدث: موضوعات عن البيئة"),
      L("m2-ar-2-9", "m2-ar-u2b.js", U2, "الكتابة: الخطبة الإقناعية"),
      L("m2-ar-2-7", "m2-ar-u2b.js", U2, "القراءة: واحة مصرية صديقة للبيئة — مدينة الخارجة"),
      L("m2-ar-2-5", "m2-ar-u2.js", U2, "القواعد: أسلوب الشرط وأدوات الشرط الجازمة"),
      L("m2-ar-2-6", "m2-ar-u2.js", U2, "النص الشعري: ريفنا المصري"),
      L("m2-ar-3-1", "m2-ar-u3.js", U3, "الاستماع: إنسان أم ظل إنسان؟"),
      L("m2-ar-3-2", "m2-ar-u3.js", U3, "القراءة: عندما يصبح العلم رسالة (الخوارزمي)"),
      L("m2-ar-3-3", "m2-ar-u3.js", U3, "القواعد: أدوات الشرط غير الجازمة"),
      L("m2-ar-3-4", "m2-ar-u3.js", U3, "الإملاء: التاء المربوطة والتاء المفتوحة والهاء"),
      L("m2-ar-3-6", "m2-ar-u3b.js", U3, "القراءة: القراءة حياة — أحمد أمين"),
      L("m2-ar-3-8", "m2-ar-u3b.js", U3, "مراجعة النحو: المعرب والمبني والضمائر وأسلوب الشرط"),
      L("m2-ar-3-7", "m2-ar-u3b.js", U3, "الكتابة: تطبيقات على الخطبة الإقناعية"),
      L("m2-ar-3-5", "m2-ar-u3.js", U3, "النص الشعري: العلم سبيل المعالي")
    ];
  })();
  [["Gen Alpha", ["Meet Gen Alpha", "Gen Alpha's digital life", "The digital bridge: summary writing"]],
   ["My Digital Footprint", ["Protecting your privacy online", "The passive voice", "Story time and summaries"]],
   ["Facing Challenges", ["Overcoming challenges", "While, when, as and during", "Writing about a story and its lessons"]],
   ["Art and Expression", ["A journey through art", "Although, because and but", "An adventure story"]],
   ["Around the World", ["Have you ever explored the world?", "A tour around Cairo: comparing places", "Travel writing"]],
   ["Young Innovators", ["Turning ideas into impact", "Inspiring young inventors", "An invention for my community"]]
  ].forEach(([u, ls], k) => add("m2/english", "m2-en", `m2-en-u${k + 1}.js`, k + 1, `Unit ${k + 1}: ${u}`, ls));
  // إنجليزي تانية إعدادي: الشرط الأول والثاني (الوحدة 6 كما في الكتاب) + مراجعتا الوحدات
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m2/english"] = [
      L("m2-en-1-1", "m2-en-u1.js", "Unit 1: Gen Alpha", "Meet Gen Alpha"),
      L("m2-en-1-2", "m2-en-u1.js", "Unit 1: Gen Alpha", "Gen Alpha's digital life"),
      L("m2-en-1-3", "m2-en-u1.js", "Unit 1: Gen Alpha", "The digital bridge: summary writing"),
      L("m2-en-2-1", "m2-en-u2.js", "Unit 2: My Digital Footprint", "Protecting your privacy online"),
      L("m2-en-2-2", "m2-en-u2.js", "Unit 2: My Digital Footprint", "The passive voice"),
      L("m2-en-2-3", "m2-en-u2.js", "Unit 2: My Digital Footprint", "Story time and summaries"),
      L("m2-en-3-1", "m2-en-u3.js", "Unit 3: Facing Challenges", "Overcoming challenges"),
      L("m2-en-3-2", "m2-en-u3.js", "Unit 3: Facing Challenges", "While, when, as and during"),
      L("m2-en-3-3", "m2-en-u3.js", "Unit 3: Facing Challenges", "Writing about a story and its lessons"),
      L("m2-en-3-4", "m2-en-u3b.js", "Unit 3: Facing Challenges", "Review 1: Units 1-3"),
      L("m2-en-4-1", "m2-en-u4.js", "Unit 4: Art and Expression", "A journey through art"),
      L("m2-en-4-2", "m2-en-u4.js", "Unit 4: Art and Expression", "Although, because and but"),
      L("m2-en-4-3", "m2-en-u4.js", "Unit 4: Art and Expression", "An adventure story"),
      L("m2-en-5-1", "m2-en-u5.js", "Unit 5: Around the World", "Have you ever explored the world?"),
      L("m2-en-5-2", "m2-en-u5.js", "Unit 5: Around the World", "A tour around Cairo: comparing places"),
      L("m2-en-5-3", "m2-en-u5.js", "Unit 5: Around the World", "Travel writing"),
      L("m2-en-6-1", "m2-en-u6.js", "Unit 6: Young Innovators", "Turning ideas into impact"),
      L("m2-en-6-2", "m2-en-u6.js", "Unit 6: Young Innovators", "Inspiring young inventors"),
      L("m2-en-6-4", "m2-en-u6b.js", "Unit 6: Young Innovators", "Grammar: First and Second Conditionals"),
      L("m2-en-6-3", "m2-en-u6.js", "Unit 6: Young Innovators", "An invention for my community"),
      L("m2-en-6-5", "m2-en-u6b.js", "Unit 6: Young Innovators", "Review 2: Units 4-6")
    ];
  })();
  [["الملامح الطبيعية لقارتي آسيا وأوروبا", ["موقع ومظاهر سطح قارتي آسيا وأوروبا", "المعادن ومصادر الطاقة في قارتي آسيا وأوروبا"]],
   ["الحضارات القديمة في قارة آسيا وعلاقتها بمصر", ["حضارات الشرق الأدنى القديم", "حضارات بلاد اليمن القديم", "حضارات الشرق الأقصى القديم", "الحضارة الإسلامية"]],
   ["النظم البيئية في قارتي آسيا وأوروبا", ["نظم الغابات في قارتي آسيا وأوروبا", "نظم الحشائش والصحاري في قارتي آسيا وأوروبا", "النظم البيئية المائية في قارتي آسيا وأوروبا"]],
   ["الحضارات القديمة في قارة أوروبا وعلاقتها بمصر", ["الحضارة اليونانية", "الحضارة الرومانية"]]
  ].forEach(([u, ls], k) => add("m2/social", "m2-soc", `m2-soc-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
})();

// ===================== تربية دينية إسلامية – الصف الخامس الابتدائي (الترم الأول) =====================
// دروس كتاب الوزارة 2026/2027 بالترتيب: 3 وحدات (الإيمان والسلام – طريق الإيمان – الدين والتواضع)
LESSONS["p5/religion"] = [
  { id: "p5-rel-1", file: "p5-rel-a.js", unit: "الوحدة 1: الإيمان والسلام", title: "الإيمان بالكتب السماوية" },
  { id: "p5-rel-2", file: "p5-rel-a.js", unit: "الوحدة 1: الإيمان والسلام", title: "سورة الإنسان" },
  { id: "p5-rel-3", file: "p5-rel-a.js", unit: "الوحدة 1: الإيمان والسلام", title: "أحكام النون الساكنة والتنوين" },
  { id: "p5-rel-4", file: "p5-rel-a.js", unit: "الوحدة 1: الإيمان والسلام", title: "رمضان شهر الصيام" },
  { id: "p5-rel-5", file: "p5-rel-b.js", unit: "الوحدة 1: الإيمان والسلام", title: "صلح الحديبية" },
  { id: "p5-rel-6", file: "p5-rel-b.js", unit: "الوحدة 1: الإيمان والسلام", title: "أبو ذر الغفاري" },
  { id: "p5-rel-7", file: "p5-rel-b.js", unit: "الوحدة 1: الإيمان والسلام", title: "حق الجار" },
  { id: "p5-rel-8", file: "p5-rel-b.js", unit: "الوحدة 2: طريق الإيمان", title: "القرآن الكريم (آخر الكتب السماوية)" },
  { id: "p5-rel-9", file: "p5-rel-c.js", unit: "الوحدة 2: طريق الإيمان", title: "سورة القيامة" },
  { id: "p5-rel-10", file: "p5-rel-c.js", unit: "الوحدة 2: طريق الإيمان", title: "مخارج الحروف" },
  { id: "p5-rel-11", file: "p5-rel-c.js", unit: "الوحدة 2: طريق الإيمان", title: "معنى الصوم" },
  { id: "p5-rel-12", file: "p5-rel-c.js", unit: "الوحدة 2: طريق الإيمان", title: "رسائل النبي ﷺ إلى الملوك" },
  { id: "p5-rel-13", file: "p5-rel-d.js", unit: "الوحدة 2: طريق الإيمان", title: "زيد بن ثابت كاتب الوحي وجامع القرآن" },
  { id: "p5-rel-14", file: "p5-rel-d.js", unit: "الوحدة 2: طريق الإيمان", title: "طلب العلم" },
  { id: "p5-rel-15", file: "p5-rel-d.js", unit: "الوحدة 3: الدين والتواضع", title: "نزول القرآن الكريم" },
  { id: "p5-rel-16", file: "p5-rel-d.js", unit: "الوحدة 3: الدين والتواضع", title: "سورة المدثر" },
  { id: "p5-rel-17", file: "p5-rel-e.js", unit: "الوحدة 3: الدين والتواضع", title: "شروط الصوم وآدابه" },
  { id: "p5-rel-18", file: "p5-rel-e.js", unit: "الوحدة 3: الدين والتواضع", title: "غزوة خيبر" },
  { id: "p5-rel-19", file: "p5-rel-e.js", unit: "الوحدة 3: الدين والتواضع", title: "سعد بن أبي وقاص" },
  { id: "p5-rel-20", file: "p5-rel-e.js", unit: "الوحدة 3: الدين والتواضع", title: "تواضع خلق المسلم" }
];

// ===================== الصف الخامس الابتدائي (الفصل الدراسي الأول) =====================
(() => {
  const P5_READY = new Set(["p5-math-u1.js", "p5-math-u2.js", "p5-math-u3.js", "p5-math-u4.js", "p5-math-u5.js", "p5-math-u6.js", "p5-sci-ch1.js", "p5-sci-ch2.js", "p5-sci-ch3.js", "p5-sci-ch4.js", "p5-sci-ch5.js", "p5-sci-ch6.js", "p5-sci-ch7.js", "p5-sci-ch8.js", "p5-sci-ch9.js", "p5-ar-u1.js", "p5-ar-u2.js", "p5-ar-u3.js", "p5-en-u1.js", "p5-en-u2.js", "p5-en-u3.js", "p5-en-u4.js", "p5-en-u5.js", "p5-en-u6.js", "p5-soc-u1.js", "p5-soc-u2.js", "p5-soc-u3.js"]);
  const add = (key, pre, file, unitNo, unit, titles) => {
    LESSONS[key] = LESSONS[key] || [];
    titles.forEach((t, i) => LESSONS[key].push(Object.assign(
      { id: `${pre}-${unitNo}-${i + 1}`, unit, title: t }, P5_READY.has(file) ? { file } : {})));
  };
    // p5/math_en — Mathematics (English) — Grade 5 — 46 lessons from the Ministry of Education book, in book order
  LESSONS["p5/math_en"] = [
    { id: "p5-me-1-1", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Decimals to the Thousandths Place" },
    { id: "p5-me-1-8", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Modeling Decimals Subtraction" },
    { id: "p5-me-1-2", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Place Value Shuffle" },
    { id: "p5-me-1-3", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Composing and Decomposing Decimals" },
    { id: "p5-me-1-4", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Comparing Decimals" },
    { id: "p5-me-1-5", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Rounding Decimals" },
    { id: "p5-me-1-9", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Estimating Decimal Differences" },
    { id: "p5-me-1-10", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Subtracting to the Thousandths Place" },
    { id: "p5-me-1-6", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Estimating Decimal Sums" },
    { id: "p5-me-1-11", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Decimal Story Problems" },
    { id: "p5-me-1-7", file: "p5-math-u1.js", unit: "Unit 1: Decimal Place Value and Computation", title: "Modeling Decimal Addition" },
    { id: "p5-me-2-1", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Expressions, Equations, and Variables" },
    { id: "p5-me-2-2", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Variables in Equations" },
    { id: "p5-me-2-5", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Greatest Common Factors (G.C.F)" },
    { id: "p5-me-2-3", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Telling Stories with Numbers" },
    { id: "p5-me-2-4", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Prime Factorization" },
    { id: "p5-me-2-6", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Identifying Multiples" },
    { id: "p5-me-2-7", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Least Common Multiple (L.C.M)" },
    { id: "p5-me-2-8", file: "p5-math-u2.js", unit: "Unit 2: Number Relationships", title: "Factors or Multiples?" },
    { id: "p5-me-3-1", file: "p5-math-u3.js", unit: "Unit 3: Multiplication with Whole Numbers", title: "Using the Area Model to Multiply" },
    { id: "p5-me-3-3", file: "p5-math-u3.js", unit: "Unit 3: Multiplication with Whole Numbers", title: "Multiplying by a 2-digit number using the algorithm" },
    { id: "p5-me-3-4", file: "p5-math-u3.js", unit: "Unit 3: Multiplication with Whole Numbers", title: "Multiplying Multi-Digit Numbers" },
    { id: "p5-me-3-2", file: "p5-math-u3.js", unit: "Unit 3: Multiplication with Whole Numbers", title: "The Distributive Property of Multiplication" },
    { id: "p5-me-3-5", file: "p5-math-u3.js", unit: "Unit 3: Multiplication with Whole Numbers", title: "Multiplication Problems in the Real World" },
    { id: "p5-me-4-3", file: "p5-math-u4.js", unit: "Unit 4: Division with Whole Numbers", title: "Using the division algorithm" },
    { id: "p5-me-4-2", file: "p5-math-u4.js", unit: "Unit 4: Division with Whole Numbers", title: "Estimating Quotients" },
    { id: "p5-me-4-1", file: "p5-math-u4.js", unit: "Unit 4: Division with Whole Numbers", title: "Dividing Using Area Model" },
    { id: "p5-me-4-4", file: "p5-math-u4.js", unit: "Unit 4: Division with Whole Numbers", title: "The relation between division and multiplication" },
    { id: "p5-me-4-5", file: "p5-math-u4.js", unit: "Unit 4: Division with Whole Numbers", title: "Multistep Story Problems" },
    { id: "p5-me-5-1", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Multiplying by Powers of Ten" },
    { id: "p5-me-5-2", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Multiplying Decimals by Whole Numbers" },
    { id: "p5-me-5-3", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Multiplying Tenths by Tenths" },
    { id: "p5-me-5-7", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Decimals and the Metric System" },
    { id: "p5-me-5-8", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Measurement, Decimals, and Powers of Ten" },
    { id: "p5-me-5-9", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Solving Multistep Story Problems" },
    { id: "p5-me-5-4", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Multiply decimals using the area model" },
    { id: "p5-me-5-10", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Dividing by Powers of Ten" },
    { id: "p5-me-5-11", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Patterns and Relationships in Powers of Ten" },
    { id: "p5-me-5-5", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Multiplying Decimals through the Hundredths Place" },
    { id: "p5-me-5-12", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Dividing Decimals by Whole Numbers" },
    { id: "p5-me-5-6", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Multiplying Decimals through the Thousandths Place" },
    { id: "p5-me-5-13", file: "p5-math-u5.js", unit: "Unit 5: Multiplication and Division with Decimals", title: "Dividing Decimals by Decimals" },
    { id: "p5-me-6-1", file: "p5-math-u6.js", unit: "Unit 6: Numerical Expressions and Patterns", title: "Ordering of Mathematical Operations" },
    { id: "p5-me-6-2", file: "p5-math-u6.js", unit: "Unit 6: Numerical Expressions and Patterns", title: "Numerical Expressions with Parentheses" },
    { id: "p5-me-6-3", file: "p5-math-u6.js", unit: "Unit 6: Numerical Expressions and Patterns", title: "Writing Expressions to Represent Scenarios" },
    { id: "p5-me-6-4", file: "p5-math-u6.js", unit: "Unit 6: Numerical Expressions and Patterns", title: "Identifying Numerical Patterns" },
  ];
  // p5/math — الرياضيات (عربي) — الصف الخامس — 46 درسًا من كتاب الوزارة بالترتيب
LESSONS["p5/math"] = [
    { id: "p5-math-1-1", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "الكسور العشرية حتى جزء من الألف" },
    { id: "p5-math-1-2", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "تغيير القيم المكانية" },
    { id: "p5-math-1-3", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "تكوين الكسور العشرية وتحليلها" },
    { id: "p5-math-1-4", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "مقارنة الكسور العشرية" },
    { id: "p5-math-1-5", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "تقريب الكسور العشرية" },
    { id: "p5-math-1-6", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "تقدير مجموع الأعداد العشرية" },
    { id: "p5-math-1-7", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "نمذجة جمع الكسور العشرية" },
    { id: "p5-math-1-8", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "نمذجة طرح الكسور العشرية" },
    { id: "p5-math-1-9", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "تقدير الفرق بين عددين عشريين" },
    { id: "p5-math-1-10", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "طرح الكسور العشرية حتى جزء من الألف" },
    { id: "p5-math-1-11", file: "p5-mathar-u1.js", unit: "الوحدة 1: القيمة المكانية للأعداد العشرية وحسابها", title: "مسائل كلامية على الكسور العشرية" },
    { id: "p5-math-2-1", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "التعبيرات الرياضية والمعادلات والمتغيرات" },
    { id: "p5-math-2-2", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "المتغيرات في المعادلات" },
    { id: "p5-math-2-3", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "القصص والأعداد" },
    { id: "p5-math-2-4", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "تحليل العدد إلى عوامل أولية" },
    { id: "p5-math-2-5", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "العامل المشترك الأكبر (ع.م.أ)" },
    { id: "p5-math-2-6", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "تحديد المضاعفات" },
    { id: "p5-math-2-7", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "المضاعف المشترك الأصغر (م.م.أ)" },
    { id: "p5-math-2-8", file: "p5-mathar-u2.js", unit: "الوحدة 2: العلاقات بين الأعداد", title: "عوامل أم مضاعفات؟" },
    { id: "p5-math-3-1", file: "p5-mathar-u3.js", unit: "الوحدة 3: ضرب الأعداد الصحيحة", title: "استخدام نموذج مساحة المستطيل في الضرب" },
    { id: "p5-math-3-2", file: "p5-mathar-u3.js", unit: "الوحدة 3: ضرب الأعداد الصحيحة", title: "خاصية التوزيع في عملية الضرب" },
    { id: "p5-math-3-3", file: "p5-mathar-u3.js", unit: "الوحدة 3: ضرب الأعداد الصحيحة", title: "الضرب في عدد مكون من رقمين باستخدام الخوارزمية المعيارية" },
    { id: "p5-math-3-4", file: "p5-mathar-u3.js", unit: "الوحدة 3: ضرب الأعداد الصحيحة", title: "ضرب الأعداد متعددة الأرقام" },
    { id: "p5-math-3-5", file: "p5-mathar-u3.js", unit: "الوحدة 3: ضرب الأعداد الصحيحة", title: "مسائل كلامية على الضرب" },
    { id: "p5-math-4-1", file: "p5-mathar-u4.js", unit: "الوحدة 4: القسمة على أعداد صحيحة", title: "القسمة باستخدام نموذج مساحة المستطيل" },
    { id: "p5-math-4-2", file: "p5-mathar-u4.js", unit: "الوحدة 4: القسمة على أعداد صحيحة", title: "تقدير خارج القسمة" },
    { id: "p5-math-4-3", file: "p5-mathar-u4.js", unit: "الوحدة 4: القسمة على أعداد صحيحة", title: "استخدام خوارزمية القسمة" },
    { id: "p5-math-4-4", file: "p5-mathar-u4.js", unit: "الوحدة 4: القسمة على أعداد صحيحة", title: "علاقة القسمة بالضرب" },
    { id: "p5-math-4-5", file: "p5-mathar-u4.js", unit: "الوحدة 4: القسمة على أعداد صحيحة", title: "مسائل كلامية متعددة الخطوات" },
    { id: "p5-math-5-1", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "الضرب في قوى العدد ١٠" },
    { id: "p5-math-5-2", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "ضرب الكسور العشرية في أعداد صحيحة" },
    { id: "p5-math-5-3", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "ضرب الأجزاء من عشرة في أجزاء من عشرة" },
    { id: "p5-math-5-4", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "ضرب الكسور العشرية باستخدام نموذج مساحة المستطيل" },
    { id: "p5-math-5-5", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "ضرب الكسور العشرية حتى جزء من مائة" },
    { id: "p5-math-5-6", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "ضرب الكسور العشرية حتى جزء من الألف" },
    { id: "p5-math-5-7", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "الكسور العشرية والنظام المتري" },
    { id: "p5-math-5-8", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "القياس والكسور العشرية وقوى العدد ١٠" },
    { id: "p5-math-5-9", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "حل مسائل كلامية متعددة الخطوات" },
    { id: "p5-math-5-10", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "القسمة على قوى العدد ١٠" },
    { id: "p5-math-5-11", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "الأنماط والعلاقات في قوى العدد ١٠" },
    { id: "p5-math-5-12", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "قسمة كسور عشرية على أعداد صحيحة" },
    { id: "p5-math-5-13", file: "p5-mathar-u5.js", unit: "الوحدة 5: عمليتا الضرب والقسمة مع الكسور العشرية", title: "قسمة كسور عشرية على كسور عشرية" },
    { id: "p5-math-6-1", file: "p5-mathar-u6.js", unit: "الوحدة 6: التعبيرات العددية والأنماط", title: "ترتيب إجراء العمليات الحسابية" },
    { id: "p5-math-6-2", file: "p5-mathar-u6.js", unit: "الوحدة 6: التعبيرات العددية والأنماط", title: "تعبيرات عددية تتضمن أقواسًا" },
    { id: "p5-math-6-3", file: "p5-mathar-u6.js", unit: "الوحدة 6: التعبيرات العددية والأنماط", title: "كتابة تعبير عددي لتمثيل موقف ما" },
    { id: "p5-math-6-4", file: "p5-mathar-u6.js", unit: "الوحدة 6: التعبيرات العددية والأنماط", title: "تحديد الأنماط العددية" }
  ];
  [["العظام والعضلات", "Bones and Muscles", [["الهيكل العظمي ووظائفه", "The skeleton and its functions"], ["العضلات والحركة", "Muscles and movement"]]],
   ["التغيرات في الفصول", "Changes in the Seasons", [["الفصول الأربعة", "The four seasons"], ["تكيف الكائنات مع الفصول", "How living things adapt to the seasons"]]],
   ["شروط الإنبات", "Conditions of Germination", [["شروط إنبات البذور", "What seeds need to germinate"]]],
   ["ظروف النمو", "Conditions for Growth", [["ظروف نمو النبات", "What plants need to grow"], ["المجهر", "The microscope"]]],
   ["من الزهرة إلى الثمرة", "From Flower to Fruit", [["أجزاء الزهرة", "Parts of a flower"], ["التلقيح وتكوين الثمرة", "Pollination and fruit"]]],
   ["نمو الإنسان", "Human Growth", [["مراحل نمو الإنسان", "Stages of human growth"], ["النمو الصحي", "Healthy growth"]]],
   ["نمو الحيوان وتكاثره", "Animal Growth and Reproduction", [["حيوانات تلد وحيوانات تبيض", "Animals that give birth and animals that lay eggs"], ["دورات حياة الحيوانات", "Animal life cycles"]]],
   ["التغيرات في الطقس", "Changes in Weather", [["السحب والطقس", "Clouds and weather"], ["التنبؤ بالطقس", "Weather forecasting"]]],
   ["دورة الماء", "The Water Cycle", [["دورة الماء في الطبيعة", "The water cycle"], ["أين يذهب الماء؟", "Where does water go?"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `p5-sci-ch${k + 1}.js`;
    add("p5/science_en", "p5-scie", f, k + 1, `Chapter ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  LESSONS["p5/science"] = [
    { id: "p5-sci-1-1", unit: "الفصل 1: العظام والعضلات", title: "الدرس الأول: العظام والعضلات", file: "p5-sci-u1.js" },
    { id: "p5-sci-1-2", unit: "الفصل 1: العظام والعضلات", title: "الدرس الثاني: تركيب العظام", file: "p5-sci-u1.js" },
    { id: "p5-sci-1-3", unit: "الفصل 1: العظام والعضلات", title: "الدرس الثالث: الهيكل العظمي الكامل للجسم", file: "p5-sci-u1.js" },
    { id: "p5-sci-1-4", unit: "الفصل 1: العظام والعضلات", title: "الدرس الرابع: أجسام الحيوانات", file: "p5-sci-u1.js" },
    { id: "p5-sci-2-1", unit: "الفصل 2: التغيرات في الفصول", title: "الدرس الأول: التغيرات خلال السنة", file: "p5-sci-u2.js" },
    { id: "p5-sci-2-2", unit: "الفصل 2: التغيرات في الفصول", title: "الدرس الثاني: الحيوانات ودرجة الحرارة", file: "p5-sci-u2.js" },
    { id: "p5-sci-3-1", unit: "الفصل 3: شروط الإنبات", title: "الدرس الأول: ما بداخل البذرة", file: "p5-sci-u3.js" },
    { id: "p5-sci-3-2", unit: "الفصل 3: شروط الإنبات", title: "الدرس الثاني: الماء والإنبات", file: "p5-sci-u3.js" },
    { id: "p5-sci-3-3", unit: "الفصل 3: شروط الإنبات", title: "الدرس الثالث: الهواء والإنبات", file: "p5-sci-u3.js" },
    { id: "p5-sci-3-4", unit: "الفصل 3: شروط الإنبات", title: "الدرس الرابع: درجة الحرارة والإنبات", file: "p5-sci-u3.js" },
    { id: "p5-sci-4-1", unit: "الفصل 4: شروط النمو", title: "الدرس الأول: ضوء الشمس والنمو", file: "p5-sci-u4.js" },
    { id: "p5-sci-4-2", unit: "الفصل 4: شروط النمو", title: "الدرس الثاني: السماد والنمو", file: "p5-sci-u4.js" },
    { id: "p5-sci-5-1", unit: "الفصل 5: من الزهرة إلى الثمرة", title: "الدرس الأول: تركيب زهرة نبات اللوف", file: "p5-sci-u5.js" },
    { id: "p5-sci-5-2", unit: "الفصل 5: من الزهرة إلى الثمرة", title: "الدرس الثاني: كيف نستخدم المجهر؟", file: "p5-sci-u5.js" },
    { id: "p5-sci-5-3", unit: "الفصل 5: من الزهرة إلى الثمرة", title: "الدرس الثالث: التلقيح وكيف تنمو الثمار", file: "p5-sci-u5.js" },
    { id: "p5-sci-5-4", unit: "الفصل 5: من الزهرة إلى الثمرة", title: "أجزاء الزهرة", file: "p5-sci-ch5.js" },
    { id: "p5-sci-5-5", unit: "الفصل 5: من الزهرة إلى الثمرة", title: "التلقيح وتكوين الثمرة", file: "p5-sci-ch5.js" },
    { id: "p5-sci-6-1", unit: "الفصل 6: نمو الإنسان والتكاثر", title: "الدرس الأول: مراحل نمو الإنسان", file: "p5-sci-u6.js" },
    { id: "p5-sci-6-2", unit: "الفصل 6: نمو الإنسان والتكاثر", title: "الدرس الثاني: أوجه التشابه بين الآباء والأبناء", file: "p5-sci-u6.js" },
    { id: "p5-sci-6-3", unit: "الفصل 6: نمو الإنسان والتكاثر", title: "الدرس الثالث: شروط النمو الصحي", file: "p5-sci-u6.js" },
    { id: "p5-sci-7-1", unit: "الفصل 7: نمو الحيوانات وتكاثرها", title: "الدرس الأول: حيوانات تلد صغارًا", file: "p5-sci-u7.js" },
    { id: "p5-sci-7-2", unit: "الفصل 7: نمو الحيوانات وتكاثرها", title: "الدرس الثاني: حيوانات تضع البيض", file: "p5-sci-u7.js" },
    { id: "p5-sci-7-3", unit: "الفصل 7: نمو الحيوانات وتكاثرها", title: "الدرس الثالث: مقارنة الحيوانات والحفاظ على النوع", file: "p5-sci-u7.js" },
    { id: "p5-sci-8-1", unit: "الفصل 8: تغيرات الطقس", title: "الدرس الأول: السحب والطقس", file: "p5-sci-u8.js" },
    { id: "p5-sci-8-2", unit: "الفصل 8: تغيرات الطقس", title: "الدرس الثاني: حركة السحب", file: "p5-sci-u8.js" },
    { id: "p5-sci-8-3", unit: "الفصل 8: تغيرات الطقس", title: "الدرس الثالث: التنبؤ بالطقس", file: "p5-sci-u8.js" },
    { id: "p5-sci-9-1", unit: "الفصل 9: دورة الماء", title: "الدرس الأول: تبخّر الماء", file: "p5-sci-u9.js" },
    { id: "p5-sci-9-2", unit: "الفصل 9: دورة الماء", title: "الدرس الثاني: بخار الماء في الهواء", file: "p5-sci-u9.js" },
    { id: "p5-sci-9-3", unit: "الفصل 9: دورة الماء", title: "الدرس الثالث: إلى أين يذهب الماء؟", file: "p5-sci-u9.js" }
  ];
  LESSONS["p5/arabic"] = [
    { id: "p5-ar-1-1", unit: "الوحدة 1: نيلنا أمانة", title: "الاستماع: سر الحياة", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-2", unit: "الوحدة 1: نيلنا أمانة", title: "القراءة: لم ألوث ماء النهر", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-3", unit: "الوحدة 1: نيلنا أمانة", title: "النحو: المفعول به", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-4", unit: "الوحدة 1: نيلنا أمانة", title: "الإملاء: همزة القطع وألف الوصل", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-5", unit: "الوحدة 1: نيلنا أمانة", title: "القراءة: بطل حل المشكلات", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-6", unit: "الوحدة 1: نيلنا أمانة", title: "النحو: المفعول به (المفرد وجمع التكسير)", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-7", unit: "الوحدة 1: نيلنا أمانة", title: "النص الشعري: حكاية عطاء", file: "p5-ar-u1.js" },
    { id: "p5-ar-1-8", unit: "الوحدة 1: نيلنا أمانة", title: "التحدث: نهر النيل", file: "p5-ar-u1b.js" },
    { id: "p5-ar-1-9", unit: "الوحدة 1: نيلنا أمانة", title: "الكتابة: رسالة رسمية", file: "p5-ar-u1b.js" },
    { id: "p5-ar-1-10", unit: "الوحدة 1: نيلنا أمانة", title: "الإملاء: تطبيقات على همزة القطع وألف الوصل", file: "p5-ar-u1b.js" },
    { id: "p5-ar-1-11", unit: "الوحدة 1: نيلنا أمانة", title: "التحدث: خطوات حل المشكلات", file: "p5-ar-u1b.js" },
    { id: "p5-ar-1-12", unit: "الوحدة 1: نيلنا أمانة", title: "الكتابة: تطبيقات على الرسالة الرسمية", file: "p5-ar-u1b.js" },
    { id: "p5-ar-1-13", unit: "الوحدة 1: نيلنا أمانة", title: "قصص للتوعية: الصواب أم إرضاء الصديق؟", file: "p5-ar-u1b.js" },
    { id: "p5-ar-1-14", unit: "الوحدة 1: نيلنا أمانة", title: "عودة للقراءة مع الأسرة: هيا نحمي نيلنا", file: "p5-ar-u1b.js" },
    { id: "p5-ar-2-1", unit: "الوحدة 2: فن التواصل", title: "الاستماع: جسر التواصل", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-2", unit: "الوحدة 2: فن التواصل", title: "القراءة: لغة النصر", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-3", unit: "الوحدة 2: فن التواصل", title: "النحو: إعراب المفعول به (جمع المؤنث السالم)", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-4", unit: "الوحدة 2: فن التواصل", title: "الإملاء: الهمزة المتطرفة على السطر", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-5", unit: "الوحدة 2: فن التواصل", title: "القراءة: الرسالة عبر الزمن", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-6", unit: "الوحدة 2: فن التواصل", title: "النحو: المفعول به (المثنى وجمع المذكر السالم)", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-7", unit: "الوحدة 2: فن التواصل", title: "النص الشعري: أخي الإنسان", file: "p5-ar-u2.js" },
    { id: "p5-ar-2-8", unit: "الوحدة 2: فن التواصل", title: "التحدث: سحر اللغات", file: "p5-ar-u2b.js" },
    { id: "p5-ar-2-9", unit: "الوحدة 2: فن التواصل", title: "الكتابة: اكتب يومياتك", file: "p5-ar-u2b.js" },
    { id: "p5-ar-2-10", unit: "الوحدة 2: فن التواصل", title: "الإملاء: تطبيقات على الهمزة المتطرفة على السطر", file: "p5-ar-u2b.js" },
    { id: "p5-ar-2-11", unit: "الوحدة 2: فن التواصل", title: "التحدث: وسائل التواصل عبر العصور", file: "p5-ar-u2b.js" },
    { id: "p5-ar-2-12", unit: "الوحدة 2: فن التواصل", title: "الكتابة: تطبيقات على كتابة اليوميات", file: "p5-ar-u2b.js" },
    { id: "p5-ar-2-13", unit: "الوحدة 2: فن التواصل", title: "قصص للتوعية: ثقتي أقوى من السخرية", file: "p5-ar-u2b.js" },
    { id: "p5-ar-2-14", unit: "الوحدة 2: فن التواصل", title: "عودة للقراءة مع الأسرة: السر أمانة", file: "p5-ar-u2b.js" },
    { id: "p5-ar-3-1", unit: "الوحدة 3: جمال الاختلاف", title: "الاستماع: التنوع حياة", file: "p5-ar-u3.js" },
    { id: "p5-ar-3-2", unit: "الوحدة 3: جمال الاختلاف", title: "القراءة: كيف يصبح العالم أجمل؟", file: "p5-ar-u3.js" },
    { id: "p5-ar-3-3", unit: "الوحدة 3: جمال الاختلاف", title: "النحو: المفعول لأجله", file: "p5-ar-u3.js" },
    { id: "p5-ar-3-4", unit: "الوحدة 3: جمال الاختلاف", title: "الإملاء: الهمزة المتطرفة على الألف", file: "p5-ar-u3.js" },
    { id: "p5-ar-3-5", unit: "الوحدة 3: جمال الاختلاف", title: "القراءة: حائر أمام محل الزهور", file: "p5-ar-u3.js" },
    { id: "p5-ar-3-6", unit: "الوحدة 3: جمال الاختلاف", title: "النحو: إعراب ظرفي الزمان والمكان", file: "p5-ar-u3.js" },
    { id: "p5-ar-3-7", unit: "الوحدة 3: جمال الاختلاف", title: "النص الشعري: جمال التنوع", file: "p5-ar-u3.js" }
    ,{ id: "p5-ar-3-8", unit: "الوحدة 3: جمال الاختلاف", title: "التحدث: مهرجان الأطعمة التقليدية", file: "p5-ar-u3b.js" }
    ,{ id: "p5-ar-3-9", unit: "الوحدة 3: جمال الاختلاف", title: "الكتابة: تطبيقات على الرسالة الرسمية", file: "p5-ar-u3b.js" }
    ,{ id: "p5-ar-3-10", unit: "الوحدة 3: جمال الاختلاف", title: "الإملاء: تطبيقات على الهمزة المتطرفة على الألف", file: "p5-ar-u3b.js" }
    ,{ id: "p5-ar-3-11", unit: "الوحدة 3: جمال الاختلاف", title: "التحدث: الاختلاف قوة", file: "p5-ar-u3b.js" }
    ,{ id: "p5-ar-3-12", unit: "الوحدة 3: جمال الاختلاف", title: "الكتابة: تطبيقات على كتابة اليوميات", file: "p5-ar-u3b.js" }
    ,{ id: "p5-ar-3-13", unit: "الوحدة 3: جمال الاختلاف", title: "قصص للتوعية: الاختيار الصعب", file: "p5-ar-u3b.js" }
    ,{ id: "p5-ar-3-14", unit: "الوحدة 3: جمال الاختلاف", title: "عودة للقراءة مع الأسرة: أصدقاء رغم الاختلاف", file: "p5-ar-u3b.js" }
  ];
  LESSONS["p5/english"] = [
    { id: "p5-en-1-1", unit: "Unit 1: Food, Nature, and Culture", title: "Lesson 1: Life Along the Nile", file: "p5-en-u1.js" },
    { id: "p5-en-1-2", unit: "Unit 1: Food, Nature, and Culture", title: "Lesson 2: Food in the Hot Desert", file: "p5-en-u1.js" },
    { id: "p5-en-1-3", unit: "Unit 1: Food, Nature, and Culture", title: "Lesson 3: Story Time: The Giving Tree", file: "p5-en-u1.js" },
    { id: "p5-en-1-4", unit: "Unit 1: Food, Nature, and Culture", title: "Lesson 4: Writing: Let's Make a Recipe!", file: "p5-en-u1.js" },
    { id: "p5-en-1-5", unit: "Unit 1: Food, Nature, and Culture", title: "Lesson 5: Think and Create: A Flyer", file: "p5-en-u1.js" },
    { id: "p5-en-2-1", unit: "Unit 2: My Healthy Body", title: "Lesson 1: Sports for Better Health", file: "p5-en-u2.js" },
    { id: "p5-en-2-2", unit: "Unit 2: My Healthy Body", title: "Lesson 2: My Habits: Then and Now", file: "p5-en-u2.js" },
    { id: "p5-en-2-3", unit: "Unit 2: My Healthy Body", title: "Lesson 3: Heart and Blood", file: "p5-en-u2.js" },
    { id: "p5-en-2-4", unit: "Unit 2: My Healthy Body", title: "Lesson 4: Writing: Life Savers in Action", file: "p5-en-u2.js" },
    { id: "p5-en-2-5", unit: "Unit 2: My Healthy Body", title: "Lesson 5: Think and Create: A Poster", file: "p5-en-u2.js" },
    { id: "p5-en-3-1", unit: "Unit 3: When Nature Changes", title: "Lesson 1: Weather Wonders and Warnings!", file: "p5-en-u3.js" },
    { id: "p5-en-3-2", unit: "Unit 3: When Nature Changes", title: "Lesson 2: Extreme Weather in Ancient Egypt", file: "p5-en-u3.js" },
    { id: "p5-en-3-3", unit: "Unit 3: When Nature Changes", title: "Lesson 3: The Two Frogs", file: "p5-en-u3.js" },
    { id: "p5-en-3-4", unit: "Unit 3: When Nature Changes", title: "Lesson 4: Writing: Once Upon My Imagination", file: "p5-en-u3.js" },
    { id: "p5-en-3-5", unit: "Unit 3: When Nature Changes", title: "Lesson 5: Think and Create: A Collage", file: "p5-en-u3.js" },
    { id: "p5-en-4-1", unit: "Unit 4: My Community", title: "Lesson 1: Places in Our Community", file: "p5-en-u4.js" },
    { id: "p5-en-4-2", unit: "Unit 4: My Community", title: "Lesson 2: Egyptian Villages", file: "p5-en-u4.js" },
    { id: "p5-en-4-3", unit: "Unit 4: My Community", title: "Lesson 3: Multiply It with Words!", file: "p5-en-u4.js" },
    { id: "p5-en-4-4", unit: "Unit 4: My Community", title: "Lesson 4: Writing: The New Administrative Capital", file: "p5-en-u4.js" },
    { id: "p5-en-4-5", unit: "Unit 4: My Community", title: "Lesson 5: Think and Create: Research", file: "p5-en-u4.js" },
    { id: "p5-en-5-1", unit: "Unit 5: Our World, Our Resources", title: "Lesson 1: The Gifts of Nature", file: "p5-en-u5.js" },
    { id: "p5-en-5-2", unit: "Unit 5: Our World, Our Resources", title: "Lesson 2: Metals and Minerals in Our World", file: "p5-en-u5.js" },
    { id: "p5-en-5-3", unit: "Unit 5: Our World, Our Resources", title: "Lesson 3: Just Watch!", file: "p5-en-u5.js" },
    { id: "p5-en-5-4", unit: "Unit 5: Our World, Our Resources", title: "Lesson 4: Writing: Who Am I?", file: "p5-en-u5.js" },
    { id: "p5-en-5-5", unit: "Unit 5: Our World, Our Resources", title: "Lesson 5: Think and Create: A Poster", file: "p5-en-u5.js" },
    { id: "p5-en-6-1", unit: "Unit 6: The Talking Earth", title: "Lesson 1: The Talking Earth: Story Vocabulary and Characters", file: "p5-en-u6.js" },
    { id: "p5-en-6-2", unit: "Unit 6: The Talking Earth", title: "Lesson 2: The Talking Earth: The Beginning", file: "p5-en-u6.js" },
    { id: "p5-en-6-3", unit: "Unit 6: The Talking Earth", title: "Lesson 3: The Talking Earth: The Middle", file: "p5-en-u6.js" },
    { id: "p5-en-6-4", unit: "Unit 6: The Talking Earth", title: "Lesson 4: The Talking Earth: The End", file: "p5-en-u6.js" },
    { id: "p5-en-6-5", unit: "Unit 6: The Talking Earth", title: "Lesson 5: The Talking Earth: Events and Summary", file: "p5-en-u6.js" }
  ];
  LESSONS["p5/social"] = [
    { id: "p5-ss-1-1", unit: "الوحدة 1: مصر موقع متميز وطبيعة متنوعة", title: "الدرس الأول: موقع مصر الفلكي", file: "p5-soc-u1.js" },
    { id: "p5-ss-1-2", unit: "الوحدة 1: مصر موقع متميز وطبيعة متنوعة", title: "الدرس الثاني: مظاهر سطح مصر", file: "p5-soc-u1.js" },
    { id: "p5-ss-1-3", unit: "الوحدة 1: مصر موقع متميز وطبيعة متنوعة", title: "الدرس الثالث: مناخ مصر", file: "p5-soc-u1.js" },
    { id: "p5-ss-1-4", unit: "الوحدة 1: مصر موقع متميز وطبيعة متنوعة", title: "الدرس الرابع: النباتات الطبيعية والحيوانات البرية", file: "p5-soc-u1.js" },
    { id: "p5-ss-2-1", unit: "الوحدة 2: الحضارة المصرية القديمة", title: "الدرس الأول: عوامل قيام الحضارة المصرية القديمة", file: "p5-soc-u2.js" },
    { id: "p5-ss-2-2", unit: "الوحدة 2: الحضارة المصرية القديمة", title: "الدرس الثاني: حياة المصري القديم «عصور ما قبل التاريخ»", file: "p5-soc-u2.js" },
    { id: "p5-ss-2-3", unit: "الوحدة 2: الحضارة المصرية القديمة", title: "الدرس الثالث: حياة المصري القديم (العصور التاريخية)", file: "p5-soc-u2.js" },
    { id: "p5-ss-2-4", unit: "الوحدة 2: الحضارة المصرية القديمة", title: "الدرس الرابع: مصر في عصري البطالمة والرومان", file: "p5-soc-u2.js" },
    { id: "p5-ss-3-1", unit: "الوحدة 3: كنوز مصر", title: "الدرس الأول: الثروة المعدنية ومصادر الطاقة", file: "p5-soc-u3.js" },
    { id: "p5-ss-3-2", unit: "الوحدة 3: كنوز مصر", title: "الدرس الثاني: موارد المياه", file: "p5-soc-u3.js" },
    { id: "p5-ss-3-3", unit: "الوحدة 3: كنوز مصر", title: "الدرس الثالث: المشروعات القومية (رؤية مصر للمستقبل)", file: "p5-soc-u3.js" }
  ];
})();

// ===================== تربية دينية إسلامية – الصف الرابع الابتدائي (الترم الأول) =====================
// دروس كتاب الوزارة 2026/2027 بالترتيب: 3 وحدات (الدين والكرم – الأخوّة في الدين – الدين وقبول الآخر)
LESSONS["p4/religion"] = [
  { id: "p4-rel-1-1", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "الإيمان بالرسل" },
  { id: "p4-rel-1-2", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "سورة الانفطار" },
  { id: "p4-rel-1-3", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "أحكام لام (ال)" },
  { id: "p4-rel-1-4", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "الزكاة" },
  { id: "p4-rel-1-5", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "بناء المسجد النبوي" },
  { id: "p4-rel-1-6", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "أبو أيوب الأنصاري" },
  { id: "p4-rel-1-7", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "إكرام الضيف" },
  { id: "p4-rel-1-8", file: "p4-rel-a.js", unit: "الوحدة 1: الدين والكرم", title: "مراجعة على الوحدة الأولى" },
  { id: "p4-rel-2-1", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "وظيفة الرسل" },
  { id: "p4-rel-2-2", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "سورة التكوير" },
  { id: "p4-rel-2-3", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "أحكام النون الساكنة والتنوين (الإظهار الحلقي)" },
  { id: "p4-rel-2-4", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "شروط الزكاة" },
  { id: "p4-rel-2-5", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "المؤاخاة بين المهاجرين والأنصار" },
  { id: "p4-rel-2-6", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "عبد الرحمن بن عوف" },
  { id: "p4-rel-2-7", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "الاعتماد على النفس" },
  { id: "p4-rel-2-8", file: "p4-rel-b.js", unit: "الوحدة 2: الأخوّة في الدين", title: "مراجعة على الوحدة الثانية" },
  { id: "p4-rel-3-1", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "بين النبوة والرسالة" },
  { id: "p4-rel-3-2", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "سورة عبس" },
  { id: "p4-rel-3-3", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "مراجعة على أحكام لام (ال) والإظهار الحلقي" },
  { id: "p4-rel-3-4", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "أنواع الزكاة" },
  { id: "p4-rel-3-5", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "وثيقة المدينة وأسس الدولة الإسلامية" },
  { id: "p4-rel-3-6", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "عثمان بن عفان" },
  { id: "p4-rel-3-7", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "السخاء" },
  { id: "p4-rel-3-8", file: "p4-rel-c.js", unit: "الوحدة 3: الدين وقبول الآخر", title: "مراجعة على الوحدة الثالثة" }
];

// ===================== الصف الرابع الابتدائي (الفصل الدراسي الأول) =====================
// ملف واحد لكل وحدة يسجّل كل دروسها. الملفات المكتوبة فقط تُضاف إلى P4_READY، والباقي يظهر «قريبًا».
(() => {
  const P4_READY = new Set(["p4-math-u1.js", "p4-math-u2.js", "p4-math-u3.js", "p4-math-u4.js", "p4-math-u5.js", "p4-math-u6.js", "p4-math-u7.js", "p4-math-u8.js", "p4-sci-ch1.js", "p4-sci-ch2.js", "p4-sci-ch3.js", "p4-sci-ch4.js", "p4-sci-ch5.js", "p4-sci-ch6.js", "p4-sci-ch7.js", "p4-sci-ch8.js", "p4-soc-u1.js", "p4-soc-u2.js", "p4-soc-u3.js", "p4-ar-u1.js", "p4-ar-u2.js", "p4-ar-u3.js", "p4-en-u1.js", "p4-en-u2.js", "p4-en-u3.js", "p4-en-u4.js", "p4-en-u5.js", "p4-en-u6.js", "p4-mathar-u1.js", "p4-mathar-u2.js", "p4-mathar-u3.js", "p4-mathar-u4.js", "p4-mathar-u5.js", "p4-mathar-u6.js", "p4-mathar-u7.js", "p4-mathar-u8.js", "p4-mathen-u1.js", "p4-mathen-u2.js", "p4-mathen-u3.js", "p4-mathen-u4.js", "p4-mathen-u5.js", "p4-mathen-u6.js", "p4-mathen-u7.js", "p4-mathen-u8.js", "p4-sci-ar-ch1.js", "p4-sci-ar-ch2.js", "p4-sci-ar-ch3.js", "p4-sci-ar-ch4.js", "p4-sci-ar-ch5.js", "p4-sci-ar-ch6.js", "p4-sci-ar-ch7.js", "p4-sci-ar-ch8.js"]);
  // add("p4/math", "p4-math", "p4-math-u1.js", "الوحدة 1: ...", ["درس", ...]) → ids p4-math-1-1, p4-math-1-2 ...
  const add = (key, pre, file, unitNo, unit, titles) => {
    LESSONS[key] = LESSONS[key] || [];
    titles.forEach((t, i) => LESSONS[key].push(Object.assign(
      { id: `${pre}-${unitNo}-${i + 1}`, unit, title: t }, P4_READY.has(file) ? { file } : {})));
  };
  // p4/math_en — Mathematics (English) from the Ministry book: 50 lessons in 8 units
  const MATH_EN = [
    ["Unit 1: Place Value", ["Big Numbers", "Changing Place Values", "Many Forms to Write Numbers", "Composing and Decomposing", "Comparing Big Numbers", "Comparing Numbers in Multiple Forms", "Descending and Ascending Numbers", "Rounding Rules"]],
    ["Unit 2: Addition and Subtraction Strategies", ["Properties of Addition", "Addition with Regrouping", "Subtraction with Regrouping", "Bar Models, Variables, and Story Problems", "Solving Multistep Story Problems with Addition and Subtraction"]],
    ["Unit 3: Concepts of Measurement", ["Measuring length", "Measuring Mass", "Units of Capacity", "Units of Measuring Time", "Elapsed Time", "Applications of measurement 1", "Applications of measurement 2"]],
    ["Unit 4: Area and Perimeter", ["Finding perimeter", "Finding area", "Unknown Dimensions", "Complex Shapes"]],
    ["Unit 5: Multiplication as a Relationship", ["Multiplicative Comparison", "Creating Multiplicative Comparison Equations", "Solving Multiplicative Comparison Equations", "Commutative Property of Multiplication", "Identity Property and the Zero Property", "Associative Property of Multiplication", "Applying Patterns in Multiplication"]],
    ["Unit 6: Factors and Multiples", ["Identifying Factors of Whole Numbers", "Prime and Composite Numbers", "Greatest Common Factor G.C.F", "Identifying Multiples of Whole Numbers", "Common Multiples", "Relationships between Factors and Multiples"]],
    ["Unit 7: Multiplication and Division: Computation and Relationships", ["The Area Model Strategy", "The Distributive Property", "The Partial Products Algorithm", "multiply by a one-digit number", "multiply a two-digit number by a multiple of 10", "Exploring Remainders", "Patterns in Division", "The Area Model and Division", "The Partial Quotients Algorithm", "The Standard Division Algorithm", "Division and Multiplication"]],
    ["Unit 8: Order of Operations", ["Order of Operations", "The Order of Operations and Story Problems"]]
  ];
  MATH_EN.forEach(([unit, titles], k) => add("p4/math_en", "p4-me", `p4-mathen-u${k + 1}.js`, k + 1, unit, titles));
  // p4/math — الرياضيات (عربي) من كتاب الوزارة: 50 درسًا في 8 وحدات
  const MATH_AR = [
    ["الوحدة 1: القيمة المكانية", ["الأعداد الكبيرة", "تغيير القِيم المكانية", "صيغ متنوعة لكتابة الأعداد", "تكوين الأعداد وتحليلها", "مقارنة الأعداد الكبيرة", "مقارنة الأعداد في صيغ مختلفة", "ترتيب الأعداد تنازليًا وتصاعديًا", "قواعد التقريب"]],
    ["الوحدة 2: إستراتيجيات عمليتي الجمع والطرح", ["خواص عملية الجمع", "الجمع مع إعادة التسمية", "الطرح مع إعادة التسمية", "النماذج الشرطية والمتغيرات والمسائل الكلامية", "حل مسائل كلامية متعددة الخطوات باستخدام الجمع والطرح"]],
    ["الوحدة 3: مفاهيم القياس", ["قياس الطول", "قياس الكتلة", "وحدات قياس السعة", "وحدات قياس الوقت", "الوقت المنقضي", "تطبيقات القياس 1", "تطبيقات القياس 2"]],
    ["الوحدة 4: المساحة والمحيط", ["إيجاد المحيط", "إيجاد المساحة", "أبعاد مجهولة", "الأشكال الهندسية المركبة"]],
    ["الوحدة 5: عملية الضرب كعلاقة", ["مقارنة الأعداد باستخدام عملية الضرب", "تكوين معادلات للمقارنة باستخدام عملية الضرب", "حل معادلات للمقارنة باستخدام عملية الضرب", "خاصية الإبدال في عملية الضرب", "خاصية العنصر المحايد والضرب في صفر", "خاصية الدمج في عملية الضرب", "تطبيق الأنماط في عملية الضرب"]],
    ["الوحدة 6: العوامل والمضاعفات", ["تحديد عوامل الأعداد الصحيحة", "الأعداد الأولية والأعداد متعددة العوامل", "العامل المشترك الأكبر (ع.م.أ)", "تحديد مضاعفات الأعداد الصحيحة", "المضاعفات المشتركة", "العلاقات بين العوامل والمضاعفات"]],
    ["الوحدة 7: عمليتا الضرب والقسمة: الحساب والعلاقات", ["إستراتيجية نموذج مساحة المستطيل", "خاصية التوزيع", "خوارزمية عملية الضرب بالتجزئة", "الضرب في عدد مكون من رقم واحد", "ضرب عدد مكون من رقمين في مضاعفات العدد 10", "استكشاف باقي القسمة", "الأنماط في عملية القسمة", "القسمة باستخدام نموذج مساحة المستطيل", "خوارزمية خارج القسمة بالتجزئة", "خوارزمية القسمة المعيارية", "القسمة والضرب"]],
    ["الوحدة 8: ترتيب العمليات", ["ترتيب إجراء العمليات الحسابية", "ترتيب العمليات والمسائل الكلامية"]]
  ];
  MATH_AR.forEach(([unit, titles], k) => add("p4/math", "p4-math", `p4-mathar-u${k + 1}.js`, k + 1, unit, titles));
  const SCI = [
    ["الطبيعة من حولنا", "Nature Around Us", [["الكائنات الحية من حولنا والملاحظة", "Living organisms and observation"], ["ألوان الكائنات الحية وأشكالها", "Colors and shapes of living organisms"], ["أماكن مختلفة وكائنات مختلفة", "Different places, different organisms"], ["كائنات الصحراء وتكيفها", "Desert organisms and adaptations"]]],
    ["كيف تنمو الحشرات", "How Insects Grow", [["تركيب جسم الحشرة", "Body structure of insects"], ["نمو الحشرات والتحول", "Growth and metamorphosis of insects"]]],
    ["كيف تنمو النباتات", "How Plants Grow", [["إنبات البذور", "Germination of seeds"], ["أجزاء النبات ووظائفها", "Plant parts and their functions"]]],
    ["خصائص الضوء", "Characteristics of Light", [["كيف ينتقل ضوء الشمس وتجميعه", "How sunlight travels and focusing light"], ["الظلال والشمس", "Shadows and the Sun"]]],
    ["خصائص الصوت", "Characteristics of Sound", [["كيف يحدث الصوت؟", "How is sound produced?"], ["انتقال الصوت وتطبيقاته", "How sound travels and its applications"]]],
    ["طاقة الرياح", "Wind Power", [["الرياح والأشرعة", "Wind and sails"], ["القوى المتزنة وغير المتزنة", "Balanced and unbalanced forces"]]],
    ["قوة المطاط", "Force of Rubber", [["قوة المطاط والمركبات المطاطية", "Rubber force and rubber-band vehicles"]]],
    ["التربة والماء والحياة في مصر", "Soil, Water and Life in Egypt", [["التربة والماء في مصر", "Soil and water in Egypt"]]]
  ];
  SCI.forEach(([ua, ue, ls], k) => {
    const f = `p4-sci-ch${k + 1}.js`;
    add("p4/science_en", "p4-scie", f, k + 1, `Chapter ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  // p4/science — العلوم بالعربية من كتاب الوزارة: 26 درسًا في 8 فصول
  const SCI_AR = [
    ["الفصل الأول: الطبيعة من حولنا", ["لنبحث عن الكائنات الحية", "كيف نلاحظ؟", "ألوان وأشكال الكائنات الحية", "أماكن مختلفة.. كائنات حية مختلفة", "الكائنات الحية الصحراوية"]],
    ["الفصل الثاني: كيف تنمو الحشرات؟", ["كيف تبدأ الحشرات حياتها؟", "الشرنقة والحشرات البالغة", "تركيب جسم الحشرات البالغة"]],
    ["الفصل الثالث: كيف تنمو النباتات؟", ["زراعة البذور", "بعد الإنبات", "الأزهار والثمار", "أجزاء النبات"]],
    ["الفصل الرابع: خصائص الضوء", ["كيف ينتقل ضوء الشمس؟", "تجميع الضوء", "الظلال والشمس (١)", "الظلال والشمس (٢)", "الشمس والظل"]],
    ["الفصل الخامس: خصائص الصوت", ["كيف ينتج الصوت؟", "شدة الصوت والاهتزاز", "كيف ينتقل الصوت؟"]],
    ["الفصل السادس: قوة الرياح", ["السيارات التي تعمل بقوة الرياح", "حجم الشراع"]],
    ["الفصل السابع: قوة المطاط", ["السيارات التي تعمل بقوة المطاط", "قوة الأشرطة المطاطية"]],
    ["الفصل الثامن: التربة والماء والحياة في مصر", ["العلاقة بين اليابسة والماء", "نقل التماثيل الحجرية الضخمة"]]
  ];
  SCI_AR.forEach(([unit, titles], k) => add("p4/science", "p4-sci", `p4-sci-ar-ch${k + 1}.js`, k + 1, unit, titles));
  [["أنا وحلمي", ["الدرس الأول (الاستماع): كلٌّ منا له حلم", "الدرس الثاني (القراءة): صندوق الأحلام", "القواعد النحوية: أنواع الكلمة – علامات الاسم", "القواعد الإملائية: دخول حروف (ف – ب – ك – ل) على الكلمة المعرّفة بـ(ال)", "التحدث: شارك حلمك", "الكتابة: رسالة شخصية", "تقييم درس صندوق الأحلام", "الدرس الثالث (القراءة): مَن أنا؟", "القواعد النحوية: المفرد والمثنى والجمع", "القواعد الإملائية: تطبيقات على دخول حروف (ف – ب – ك – ل) على الكلمة المعرّفة بـ(ال)", "التحدث: التحدي الكبير", "الكتابة: تطبيقات على كتابة الرسالة الشخصية", "تقييم درس مَن أنا؟", "الدرس الرابع (النص الشعري): اسلمي يا مصر", "تقييم الوحدة الأولى", "قصة للتوعية: تصرفاتنا مع الآخرين", "عودة للقراءة مع الأسرة: جسر الأمل", "تقييم درس اسلمي يا مصر"]],
   ["أخلاقي.. حياتي", ["الدرس الأول (الاستماع): قوة الأخلاق في حياتنا", "الدرس الثاني (القراءة): الغالي المجاني", "القواعد النحوية: الضمائر", "القواعد الإملائية: علامات الترقيم", "التحدث: موقف لطيف", "الكتابة: مناقشة فكرة", "تقييم درس الغالي المجاني", "فكّر قليلًا.. تربح كثيرًا", "القواعد النحوية: ركنا الجملة الاسمية (المبتدأ والخبر)", "القواعد الإملائية: تطبيقات على علامات الترقيم", "التحدث: التحكم في المشاعر", "الكتابة: تطبيقات على مناقشة فكرة", "تقييم درس فكّر قليلًا.. تربح كثيرًا", "النص الشعري: طريق السعادة", "تقييم الوحدة الثانية", "قصة للتوعية: احترام مشاعر الآخرين", "عودة للقراءة مع الأسرة: الكلمة التي غيرت كل شيء", "تقييم درس طريق السعادة"]],
   ["رسالة من أطفال مصر", ["رسالة إلى أصدقاء الطبيعة", "رسالة الشجرة العجوز", "القواعد النحوية: المبتدأ والخبر المثنى", "القواعد الإملائية: حروف تُنطق ولا تُكتب", "التحدث: خطاب إلى الطبيعة", "الكتابة: تطبيقات على الرسالة الشخصية", "تقييم درس رسالة الشجرة العجوز", "أفعال صغيرة ونتائج كبيرة", "القواعد النحوية: المبتدأ والخبر جمع المذكر السالم", "القواعد الإملائية: تطبيقات على حروف تُنطق ولا تُكتب", "التحدث: أنا حارس البيئة", "الكتابة: تطبيقات على مناقشة فكرة", "تقييم درس أفعال صغيرة ونتائج كبيرة", "النص الشعري: في البستان", "تقييم الوحدة الثالثة", "قصة للتوعية: أحترم خصوصية زملائي", "عودة للقراءة مع الأسرة: درس لا يُنسى", "تقييم درس في البستان"]]].forEach(([u, ls], k) => add("p4/arabic", "p4-ar", `p4-ar-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
  [["The Five Senses", ["What are the Five Senses?", "Healthy Habits", "Story Time: Goha's Great Meal", "Phonics and Writing: Sequence Words / Think and Create: A Presentation"]],
   ["My Community", ["Helping the Community", "Community Problems and Solutions", "Egypt My Culture", "Writing: A Diary Entry / Think and Create: A Poster"]],
   ["Animals In Our World", ["Let's Meet the Animals!", "Taking Care of Animals", "Story Time: \"The Old Lion and The Fox\"", "Writing: A Research Report — Endangered Animals / Think and Create: A Collage", "Review 1 — Units 1, 2 and 3"]],
   ["Egypt My Homeland", ["\"Exploring Egypt with Ali!\"", "My City", "The World of Big Numbers", "Writing: A Blog / Think and Create: A Leaflet"]],
   ["A Day At Work", ["Different Jobs / \"When I grow up...\"", "Jobs I Love!", "Story Time: \"The Last House\"", "Writing: Non-Fiction / Think and Create: Origami Art"]],
   ["The Hundred Dresses", ["The story: the beginning + Story Vocabulary", "The story: the middle", "The story: the end — characters, setting, moral", "Review 2 — Units 4, 5 and 6", "Glossary of Words and Phrases"]]].forEach(([u, ls], k) => add("p4/english", "p4-en", `p4-en-u${k + 1}.js`, k + 1, `Unit ${k + 1}: ${u}`, ls));
  // p4/social — الدراسات الاجتماعية من كتاب الوزارة: 18 درسًا في 3 وحدات
  [
    ["اتجاهاتنا ترسم خطواتنا", ["الأماكن والاتجاهات من حولنا", "الخريطة في حياتنا", "تطور الخريطة", "مصادر جمع المعلومات", "تقييم الوحدة الأولى"]],
    ["مدينتنا وحياتنا اليومية", ["كيف تبدو مدينتنا؟", "تطور مدينتنا", "الأماكن الخدمية في مدينتنا", "مدينتنا في المستقبل", "أين تقع محافظتي؟", "تقييم الوحدة الثانية"]],
    ["مصر وطننا", ["علم وطننا مصر", "مصر على خريطة العالم", "تضاريس أرضنا الجميلة", "ثروات مصر الطبيعية والبشرية", "المعالم التاريخية في مصر", "تقييم الوحدة الثالثة", "مراجعة عامة على الفصل الدراسي الأول"]]
  ].forEach(([u, ls], k) => add("p4/social", "p4-soc", `p4-soc-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
})();

// ===================== p5/ict — تكنولوجيا المعلومات والاتصالات (كتاب الوزارة، الفصل الدراسي الأول) =====================
// الوحدة 1 مبنية الآن (ستة دروس، ص 7-25). الوحدة 2 (ص 27-44) تُضاف بصفوفها مع حزمتها.
LESSONS["p5/ict"] = [
  { id: "p5-ict-1-1", file: "p5-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "الأجهزة الملحقة بالحاسب الآلي" },
  { id: "p5-ict-1-2", file: "p5-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "الشبكات وأنواعها" },
  { id: "p5-ict-1-3", file: "p5-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "أنظمة التواصل الذكية" },
  { id: "p5-ict-1-4", file: "p5-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "مشكلات الاتصال بالإنترنت وخطوات حلها" },
  { id: "p5-ict-1-5", file: "p5-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "الملفات الرقمية وكيفية التعامل معها" },
  { id: "p5-ict-1-6", file: "p5-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات في حياتنا", title: "مشاركة المعلومات: متى وأين وكيف؟" },
  { id: "p5-ict-2-1", file: "p5-ict-u2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "أساليب حماية البيانات والمعلومات" },
  { id: "p5-ict-2-2", file: "p5-ict-u2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "إدارة كلمات المرور" },
  { id: "p5-ict-2-3", file: "p5-ict-u2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "طرق التعامل مع المواقع الإلكترونية الاحتيالية" },
  { id: "p5-ict-2-4", file: "p5-ict-u2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "حقوق النشر" },
  { id: "p5-ict-2-5", file: "p5-ict-u2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "الأمن الوقائي وانتقاء المصادر الرقمية" },
  { id: "p5-ict-2-6", file: "p5-ict-u2.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "توثيق المعلومات" }
];

// ===================== الصف الثالث الإعدادي (الفصل الدراسي الأول) =====================
(() => {
  const M3_READY = new Set(["m3-math-u1.js", "m3-math-u2.js", "m3-math-u3.js", "m3-math-u4.js", "m3-math-u1b.js", "m3-sci-u1.js", "m3-sci-u2.js", "m3-sci-u3.js", "m3-sci-u4.js", "m3-sci-u2b.js", "m3-ar-u1.js", "m3-ar-u2.js", "m3-ar-u3.js", "m3-en-u1.js", "m3-en-u2.js", "m3-en-u3.js", "m3-en-u4.js", "m3-en-u5.js", "m3-en-u6.js", "m3-soc-u1.js", "m3-soc-u1b.js", "m3-soc-u4b.js", "m3-soc-u2.js", "m3-soc-u3.js", "m3-soc-u4.js", "m3-rev-en-model2.js", "m3-rev-ar-model1.js", "m3-rev-ar-adwaa1.js", "m3-rev-ar-adwaa2.js", "m3-rev-sci-model4.js", "m3-rev-math-sh1.js", "m3-rev-math-sh2.js", "m3-rev-math-sh3.js", "m3-rev-math-sh4.js", "m3-rev-math-sh5.js", "m3-rev-math-sh6.js", "m3-rev-math-sh7.js", "m3-rev-math-sh8.js", "m3-rev-math-sh9.js", "m3-rev-math-sh10.js", "m3-rev-sci-unit3.js", "m3-rev-sci-unit1.js", "m3-rev-std-full1.js", "m3-rev-std-geo1-l1.js", "m3-rev-std-geo1-l1b.js", "m3-rev-std-geo1-l2.js", "m3-rev-std-geo1-l3.js", "m3-rev-std-his2-l1.js", "m3-rev-std-his2-l2.js", "m3-rev-std-his2-l3.js", "m3-rev-std-his2-tests.js", "m3-rev-std-geo3-l1.js", "m3-rev-std-geo3-l2.js", "m3-rev-std-geo3-l3.js", "m3-rev-std-his4-l1.js", "m3-rev-std-his4-l2.js", "m3-rev-std-his4-tests.js", "m3-rev-ar-adwaa-ex1.js", "m3-rev-ar-adwaa-ex2.js", "m3-rev-ar-adwaa-ex3.js", "m3-rev-ar-adwaa-ex4.js", "m3-rev-ar-adwaa-ex5.js", "m3-rev-sci-adwaa-ex1.js", "m3-rev-sci-adwaa-ex2.js", "m3-rev-sci-adwaa-ex3.js", "m3-rev-sci-adwaa-ex7.js", "m3-rev-sci-adwaa-ex10.js", "m3-rev-en-model5.js", "m3-rev-en-model6.js", "m3-rev-en-model1.js", "m3-rev-en-model3.js", "m3-rev-en-model4.js", "m3-rev-fr-gov1.js", "m3-rev-fr-gov2.js", "m3-rev-fr-gov3.js", "m3-rev-fr-gov4.js", "m3-rev-fr-gov5.js", "m3-rev-fr-gov6.js", "m3-rev-fr-gov7.js", "m3-rev-fr-gov8.js", "m3-rev-fr-gov9.js", "m3-rev-fr-gov10.js", "m3-rev-fr-gov11.js", "m3-rev-fr-gov12.js", "m3-rev-fr-gov13.js", "m3-rev-fr-gov14.js", "m3-rev-fr-gov15.js", "m3-rev-fr-gov16.js", "m3-rev-fr-gov17.js", "m3-rev-fr-gov18.js", "m3-rev-fr-gov19.js"]);
  const add = (key, pre, file, unitNo, unit, titles) => {
    LESSONS[key] = LESSONS[key] || [];
    titles.forEach((t, i) => LESSONS[key].push(Object.assign({ id: `${pre}-${unitNo}-${i + 1}`, unit, title: t }, M3_READY.has(file) ? { file } : {})));
  };
  [["الأسس", "Powers", [["قوة القوة وقوانين الأسس", "Power of powers and the laws of exponents"]]],
   ["الدوال", "Functions", [["الدالة التربيعية", "Quadratic functions"], ["مجموعة أصفار الدالة كثيرة الحدود", "Set of real zeros of polynomial functions"], ["الدالة الكسرية الجبرية", "Rational algebraic functions"], ["المجال المشترك وتساوي دالتين كسريتين", "Common domain and equivalent rational functions"], ["العمليات على الدوال الكسرية الجبرية", "Operations on rational algebraic functions"]]],
   ["الهندسة وحساب المثلثات", "Geometry and Trigonometry", [["تشابه المضلعات", "Similarity of polygons"], ["تشابه المثلثات", "Similarity of triangles"], ["التمدد", "Dilation"], ["النسب المثلثية للزاوية الحادة", "Trigonometric ratios of acute angles"], ["النسب المثلثية لبعض الزوايا الخاصة", "Trigonometric ratios of special angles"], ["العلاقة بين المستقيمات المتوازية والمتعامدة", "Parallel and perpendicular lines"], ["معادلة الخط المستقيم", "Equation of a straight line"]]],
   ["الإحصاء", "Statistics", [["مقاييس التشتت", "Measures of dispersion"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `m3-math-u${k + 1}.js`;
    add("m3/math", "m3-math", f, k + 1, `الوحدة ${k + 1}: ${ua}`, ls.map(l => l[0]));
    add("m3/math_en", "m3-me", f, k + 1, `Unit ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  // رياضيات ثالثة إعدادي: إضافة درس المعادلات الأسية (الوحدة 1 كما في الكتاب)
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/math"] = [
      L("m3-math-1-1", "m3-math-u1.js", "الوحدة 1: الأعداد والعمليات عليها", "1-1 قوى القوى"),
      L("m3-math-1-2", "m3-math-u1b.js", "الوحدة 1: الأعداد والعمليات عليها", "1-2 المعادلات الأسية"),
      L("m3-math-2-1", "m3-math-u2.js", "الوحدة 2: الجبر", "2-1 الدالة التربيعية"),
      L("m3-math-2-2", "m3-math-u2.js", "الوحدة 2: الجبر", "2-2 مجموعة الأصفار الحقيقية لدوال كثيرات الحدود"),
      L("m3-math-2-3", "m3-math-u2.js", "الوحدة 2: الجبر", "2-3 دوال الكسور الجبرية النسبية"),
      L("m3-math-2-4", "m3-math-u2.js", "الوحدة 2: الجبر", "2-4 المجال المشترك وتساوي دوال الكسور الجبرية النسبية"),
      L("m3-math-2-5", "m3-math-u2.js", "الوحدة 2: الجبر", "2-5 العمليات على الكسور الجبرية النسبية"),
      L("m3-math-3-1", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-1 تشابه المضلعات"),
      L("m3-math-3-2", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-2 تشابه المثلثات"),
      L("m3-math-3-3", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-3 التمدد"),
      L("m3-math-3-4", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-4 النسب المثلثية للزاوية الحادة"),
      L("m3-math-3-5", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-5 النسب المثلثية لبعض الزوايا الخاصة"),
      L("m3-math-3-6", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-6 العلاقة بين ميلي المستقيمين المتوازيين والمتعامدين"),
      L("m3-math-3-7", "m3-math-u3.js", "الوحدة 3: الهندسة", "3-7 معادلة الخط المستقيم"),
      L("m3-math-4-1", "m3-math-u4.js", "الوحدة 4: الإحصاء", "4-1 مقاييس التشتت"),
      L("m3-rev-math-sh1", "m3-rev-math-sh1.js", "مراجعة عامة", "الشرقية — نموذج ١"),
      L("m3-rev-math-sh2", "m3-rev-math-sh2.js", "مراجعة عامة", "الشرقية — نموذج ٢"),
      L("m3-rev-math-sh3", "m3-rev-math-sh3.js", "مراجعة عامة", "الشرقية — نموذج ٣"),
      L("m3-rev-math-sh4", "m3-rev-math-sh4.js", "مراجعة عامة", "الشرقية — نموذج ٤"),
      L("m3-rev-math-sh5", "m3-rev-math-sh5.js", "مراجعة عامة", "الشرقية — نموذج ٥"),
      L("m3-rev-math-sh6", "m3-rev-math-sh6.js", "مراجعة عامة", "الشرقية — نموذج ٦"),
      L("m3-rev-math-sh7", "m3-rev-math-sh7.js", "مراجعة عامة", "الشرقية — نموذج ٧"),
      L("m3-rev-math-sh8", "m3-rev-math-sh8.js", "مراجعة عامة", "الشرقية — نموذج ٨"),
      L("m3-rev-math-sh9", "m3-rev-math-sh9.js", "مراجعة عامة", "الشرقية — نموذج ٩"),
      L("m3-rev-math-sh10", "m3-rev-math-sh10.js", "مراجعة عامة", "الشرقية — نموذج ١٠")
    
    ];
  })();
  // Math (لغات) ثالثة إعدادي: إضافة درس Exponential equations
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/math_en"] = [
      L("m3-me-1-1", "m3-math-u1.js", "Unit 1: Numbers and Operations on Them", "1-1 Powers of Powers"),
      L("m3-me-1-2", "m3-math-u1b.js", "Unit 1: Numbers and Operations on Them", "1-2 Exponential Equations"),
      L("m3-me-2-1", "m3-math-u2.js", "Unit 2: Algebra", "2-1 Quadratic Function"),
      L("m3-me-2-2", "m3-math-u2.js", "Unit 2: Algebra", "2-2 Set of Real Zeros of Polynomial Functions"),
      L("m3-me-2-3", "m3-math-u2.js", "Unit 2: Algebra", "2-3 Rational Algebraic Functions"),
      L("m3-me-2-4", "m3-math-u2.js", "Unit 2: Algebra", "2-4 Common Domain and Equivalent Rational Algebraic Functions"),
      L("m3-me-2-5", "m3-math-u2.js", "Unit 2: Algebra", "2-5 Operations on Rational Algebraic Fractions"),
      L("m3-me-3-1", "m3-math-u3.js", "Unit 3: Geometry", "3-1 Similarity of Polygons"),
      L("m3-me-3-2", "m3-math-u3.js", "Unit 3: Geometry", "3-2 Similarity of Triangles"),
      L("m3-me-3-3", "m3-math-u3.js", "Unit 3: Geometry", "3-3 Dilation"),
      L("m3-me-3-4", "m3-math-u3.js", "Unit 3: Geometry", "3-4 Trigonometric Ratios of an Acute Angle"),
      L("m3-me-3-5", "m3-math-u3.js", "Unit 3: Geometry", "3-5 Trigonometric Ratios of Some Special Angles"),
      L("m3-me-3-6", "m3-math-u3.js", "Unit 3: Geometry", "3-6 The Relation between the Slopes of two Parallel and Perpendicular Straight Lines"),
      L("m3-me-3-7", "m3-math-u3.js", "Unit 3: Geometry", "3-7 Equation of the Straight Line"),
      L("m3-me-4-1", "m3-math-u4.js", "Unit 4: Statistics", "4-1 Measures of Dispersion")
    
    ];
  })();
  [["التفاعلات الكيميائية وأثرها على البيئة", "Chemical Reactions and the Environment", [["أنواع التفاعلات الكيميائية", "Types of chemical reactions"], ["تفاعلات الاحتراق والتلوث البيئي", "Combustion reactions and pollution"], ["التدخين وأضراره", "Smoking and its hazards"]]],
   ["الكهربية", "Electricity", [["التيار الكهربي", "The electric current"], ["المقاومة الكهربية وقانون أوم", "Electrical resistance and Ohm's law"], ["القوى الكهربية والمغناطيسية", "Electric and magnetic forces"]]],
   ["تنوع الصفات في الكائنات الحية", "Variation of Traits in Living Organisms", [["الوراثة وتنوع الصفات", "Heredity and variation of traits"], ["الانتخاب الطبيعي والانتخاب الصناعي", "Natural and artificial selection"]]],
   ["تاريخ كوكب الأرض", "Dating Planet Earth", [["السجل الحفري", "The fossil record"], ["الأزمنة الجيولوجية", "Geological time"]]]
  ].forEach(([ua, ue, ls], k) => {
    const f = `m3-sci-u${k + 1}.js`;
    add("m3/science", "m3-sci", f, k + 1, `الوحدة ${k + 1}: ${ua}`, ls.map(l => l[0]));
    add("m3/science_en", "m3-scie", f, k + 1, `Unit ${k + 1}: ${ue}`, ls.map(l => l[1]));
  });
  // علوم ثالثة إعدادي: إضافة درس الدوائر الكهربية (الوحدة 2 كما في الكتاب)
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/science"] = [
      L("m3-sci-1-1", "m3-sci-u1.js", "الوحدة 1: التفاعلات الكيميائية وأثرها على البيئة", "أنواع التفاعلات الكيميائية"),
      L("m3-sci-1-2", "m3-sci-u1.js", "الوحدة 1: التفاعلات الكيميائية وأثرها على البيئة", "تفاعلات الاحتراق والتلوث البيئي"),
      L("m3-sci-1-3", "m3-sci-u1.js", "الوحدة 1: التفاعلات الكيميائية وأثرها على البيئة", "التدخين وأضراره"),
      L("m3-sci-2-1", "m3-sci-u2.js", "الوحدة 2: الكهربية", "التيار الكهربي"),
      L("m3-sci-2-4", "m3-sci-u2b.js", "الوحدة 2: الكهربية", "الدوائر الكهربية"),
      L("m3-sci-2-2", "m3-sci-u2.js", "الوحدة 2: الكهربية", "المقاومة الكهربية وقانون أوم"),
      L("m3-sci-2-3", "m3-sci-u2.js", "الوحدة 2: الكهربية", "القوى الكهربية والمغناطيسية"),
      L("m3-sci-3-1", "m3-sci-u3.js", "الوحدة 3: تنوع الصفات في الكائنات الحية", "الوراثة وتنوع الصفات"),
      L("m3-sci-3-2", "m3-sci-u3.js", "الوحدة 3: تنوع الصفات في الكائنات الحية", "الانتخاب الطبيعي والانتخاب الصناعي"),
      L("m3-sci-4-1", "m3-sci-u4.js", "الوحدة 4: تاريخ كوكب الأرض", "السجل الحفري"),
      L("m3-sci-4-2", "m3-sci-u4.js", "الوحدة 4: تاريخ كوكب الأرض", "الأزمنة الجيولوجية"),
      L("m3-rev-sci-model4", "m3-rev-sci-model4.js", "مراجعة عامة", "النموذج الاسترشادي الرابع (علوم)"),
      L("m3-rev-sci-unit3", "m3-rev-sci-unit3.js", "مراجعة عامة", "مراجعة الوحدة الثالثة — وراثة"),
      L("m3-rev-sci-unit1", "m3-rev-sci-unit1.js", "مراجعة عامة", "مراجعة الوحدة الأولى — كيمياء"),
      L("m3-rev-sci-adwaa-ex1", "m3-rev-sci-adwaa-ex1.js", "مراجعة عامة", "علوم — نموذج اختبارات الأضواء ١"),
      L("m3-rev-sci-adwaa-ex2", "m3-rev-sci-adwaa-ex2.js", "مراجعة عامة", "علوم — نموذج اختبارات الأضواء ٢"),
      L("m3-rev-sci-adwaa-ex3", "m3-rev-sci-adwaa-ex3.js", "مراجعة عامة", "علوم — نموذج اختبارات الأضواء ٣"),
      L("m3-rev-sci-adwaa-ex7", "m3-rev-sci-adwaa-ex7.js", "مراجعة عامة", "علوم — نموذج اختبارات الأضواء ٧"),
      L("m3-rev-sci-adwaa-ex10", "m3-rev-sci-adwaa-ex10.js", "مراجعة عامة", "علوم — نموذج اختبارات الأضواء ١٠")
    ];
  })();
  // Science (لغات) ثالثة إعدادي: إضافة درس Electric circuits
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/science_en"] = [
      L("m3-scie-1-1", "m3-sci-u1.js", "Unit 1: Chemical Reactions and the Environment", "Types of chemical reactions"),
      L("m3-scie-1-2", "m3-sci-u1.js", "Unit 1: Chemical Reactions and the Environment", "Combustion reactions and pollution"),
      L("m3-scie-1-3", "m3-sci-u1.js", "Unit 1: Chemical Reactions and the Environment", "Smoking and its hazards"),
      L("m3-scie-2-1", "m3-sci-u2.js", "Unit 2: Electricity", "The electric current"),
      L("m3-scie-2-4", "m3-sci-u2b.js", "Unit 2: Electricity", "Electric circuits"),
      L("m3-scie-2-2", "m3-sci-u2.js", "Unit 2: Electricity", "Electrical resistance and Ohm's law"),
      L("m3-scie-2-3", "m3-sci-u2.js", "Unit 2: Electricity", "Electric and magnetic forces"),
      L("m3-scie-3-1", "m3-sci-u3.js", "Unit 3: Variation of Traits in Living Organisms", "Heredity and variation of traits"),
      L("m3-scie-3-2", "m3-sci-u3.js", "Unit 3: Variation of Traits in Living Organisms", "Natural and artificial selection"),
      L("m3-scie-4-1", "m3-sci-u4.js", "Unit 4: Dating Planet Earth", "The fossil record"),
      L("m3-scie-4-2", "m3-sci-u4.js", "Unit 4: Dating Planet Earth", "Geological time")
    ];
  })();
  [["قيم تحمي شبابنا", ["الاستماع: آداب التعامل مع الوالدين", "القراءة: أغلى من الذهب", "القواعد: اسم الفاعل", "الكتابة: النص الإقناعي", "القراءة: الصداقة", "القواعد: اسم المفعول", "النص الشعري: تحية للشباب"]],
   ["نحو تفكير سليم", ["الاستماع: ثمرة القراءة", "القراءة: أفضل النعم", "القواعد: صيغ المبالغة", "الإملاء: الهمزة المتوسطة", "القراءة: خير جليس", "القواعد: اسم المكان", "النص الشعري: تاج الفضائل"]],
   ["أنا والمستقبل", ["الاستماع: بناء المستقبل في عصر الآلة", "القراءة: حرفتك بين يديك", "القواعد: اسم الزمان", "القراءة: مستقبل مصر في الزراعة", "القواعد: اسم الآلة", "الإملاء: الهمزة المتطرفة", "النص الشعري: اصنع بيدك مجدك"]]
  ].forEach(([u, ls], k) => add("m3/arabic", "m3-ar", `m3-ar-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
  // ترتيب عربي ثالثة إعدادي كما في كتاب الوزارة 2026/2027 (قيم تحمي شبابنا / نحو تفكير سليم / أنا والمستقبل)
  // الجديد: الألف اللينة، التقرير الصحفي، تعبير الوحدة الثالثة، وثلاثة دروس تحدث
  (() => {
    const U1 = "الوحدة 1: قيم تحمي شبابنا", U2 = "الوحدة 2: نحو تفكير سليم", U3 = "الوحدة 3: أنا والمستقبل";
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/arabic"] = [
      L("m3-ar-1-1", "m3-ar-u1.js", U1, "الاستماع: آداب التعامل مع الوالدين"),
      L("m3-ar-1-2", "m3-ar-u1.js", U1, "القراءة: أغلى من الذهب"),
      L("m3-ar-1-3", "m3-ar-u1.js", U1, "القواعد: اسم الفاعل"),
      L("m3-ar-1-8", "m3-ar-u1b.js", U1, "الإملاء: الألف اللينة"),
      L("m3-ar-1-9", "m3-ar-u1b.js", U1, "التحدث: قيم تحمي شبابنا"),
      L("m3-ar-1-4", "m3-ar-u1.js", U1, "الكتابة: النص الإقناعي"),
      L("m3-ar-1-5", "m3-ar-u1.js", U1, "القراءة: الصداقة"),
      L("m3-ar-1-6", "m3-ar-u1.js", U1, "القواعد: اسم المفعول"),
      L("m3-ar-1-7", "m3-ar-u1.js", U1, "النص الشعري: تحية للشباب"),
      L("m3-ar-2-1", "m3-ar-u2.js", U2, "الاستماع: ثمرة القراءة"),
      L("m3-ar-2-2", "m3-ar-u2.js", U2, "القراءة: أفضل النعم"),
      L("m3-ar-2-3", "m3-ar-u2.js", U2, "القواعد: صيغ المبالغة"),
      L("m3-ar-2-4", "m3-ar-u2.js", U2, "الإملاء: الهمزة المتوسطة"),
      L("m3-ar-2-9", "m3-ar-u2b.js", U2, "التحدث: ثمرة القراءة والتفكير السليم"),
      L("m3-ar-2-8", "m3-ar-u2b.js", U2, "الكتابة: التقرير الصحفي"),
      L("m3-ar-2-5", "m3-ar-u2.js", U2, "القراءة: خير جليس"),
      L("m3-ar-2-6", "m3-ar-u2.js", U2, "القواعد: اسم المكان"),
      L("m3-ar-2-7", "m3-ar-u2.js", U2, "النص الشعري: تاج الفضائل"),
      L("m3-ar-3-1", "m3-ar-u3.js", U3, "الاستماع: بناء المستقبل في عصر الآلة"),
      L("m3-ar-3-2", "m3-ar-u3.js", U3, "القراءة: حرفتك بين يديك"),
      L("m3-ar-3-3", "m3-ar-u3.js", U3, "القواعد: اسم الزمان"),
      L("m3-ar-3-6", "m3-ar-u3.js", U3, "الإملاء: الهمزة المتطرفة"),
      L("m3-ar-3-9", "m3-ar-u3b.js", U3, "التحدث: أتحدث عن مستقبلي وحرفتي"),
      L("m3-ar-3-4", "m3-ar-u3.js", U3, "القراءة: مستقبل مصر في الزراعة"),
      L("m3-ar-3-5", "m3-ar-u3.js", U3, "القواعد: اسم الآلة"),
      L("m3-ar-3-7", "m3-ar-u3.js", U3, "النص الشعري: اصنع بيدك مجدك"),
      L("m3-ar-3-8", "m3-ar-u3b.js", U3, "الكتابة: تعبير الوحدة الثالثة — مستقبلي الذي أبنيه"),
      L("m3-rev-ar-model1", "m3-rev-ar-model1.js", "مراجعة عامة", "النموذج الاسترشادي الأول — عربي"),
      L("m3-rev-ar-adwaa1", "m3-rev-ar-adwaa1.js", "مراجعة عامة", "الأضواء — النموذج الأول (عربي)"),
      L("m3-rev-ar-adwaa2", "m3-rev-ar-adwaa2.js", "مراجعة عامة", "الأضواء — النموذج الثاني (عربي)"),
      L("m3-rev-ar-adwaa-ex1", "m3-rev-ar-adwaa-ex1.js", "مراجعة عامة", "عربي — نموذج امتحان الأضواء ١"),
      L("m3-rev-ar-adwaa-ex2", "m3-rev-ar-adwaa-ex2.js", "مراجعة عامة", "عربي — نموذج امتحان الأضواء ٢"),
      L("m3-rev-ar-adwaa-ex3", "m3-rev-ar-adwaa-ex3.js", "مراجعة عامة", "عربي — نموذج امتحان الأضواء ٣"),
      L("m3-rev-ar-adwaa-ex4", "m3-rev-ar-adwaa-ex4.js", "مراجعة عامة", "عربي — نموذج امتحان الأضواء ٤"),
      L("m3-rev-ar-adwaa-ex5", "m3-rev-ar-adwaa-ex5.js", "مراجعة عامة", "عربي — نموذج امتحان الأضواء ٥")
    ];
  })();
  [["Personal Identity", ["Who am I?", "Self-confidence", "Writing about myself"]],
   ["Communication with Family and Friends", ["Talking with family", "Good friends", "Polite conversations"]],
   ["AI", ["What is artificial intelligence?", "AI in our daily life", "The future of AI"]],
   ["Screen Time", ["How much screen time?", "Egypt's Smart Future", "Better ways to spend free time"]],
   ["Design Thinking", ["What is design thinking?", "Solving problems step by step", "Our design project"]],
   ["Why Do We Like Stories?", ["The power of stories", "The Story That Helped Me", "Elements of A Story"]]
  ].forEach(([u, ls], k) => add("m3/english", "m3-en", `m3-en-u${k + 1}.js`, k + 1, `Unit ${k + 1}: ${u}`, ls));
  // إنجليزي ثالثة إعدادي: المضارع التام معلومًا ومجهولًا (U1)، الشرط الثالث (U2)، الكلام المنقول (U6) + المراجعتان
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/english"] = [
      L("m3-en-1-1", "m3-en-u1.js", "Unit 1: Personal Identity", "Who am I?"),
      L("m3-en-1-2", "m3-en-u1.js", "Unit 1: Personal Identity", "Self-confidence"),
      L("m3-en-1-4", "m3-en-u1b.js", "Unit 1: Personal Identity", "Grammar: Present Perfect, active and passive"),
      L("m3-en-1-3", "m3-en-u1.js", "Unit 1: Personal Identity", "Writing about myself"),
      L("m3-en-2-1", "m3-en-u2.js", "Unit 2: Communication with Family and Friends", "Talking with family"),
      L("m3-en-2-2", "m3-en-u2.js", "Unit 2: Communication with Family and Friends", "Good friends"),
      L("m3-en-2-4", "m3-en-u2b.js", "Unit 2: Communication with Family and Friends", "Grammar: Third Conditional"),
      L("m3-en-2-3", "m3-en-u2.js", "Unit 2: Communication with Family and Friends", "Polite conversations"),
      L("m3-en-3-1", "m3-en-u3.js", "Unit 3: AI", "What is artificial intelligence?"),
      L("m3-en-3-2", "m3-en-u3.js", "Unit 3: AI", "AI in our daily life"),
      L("m3-en-3-3", "m3-en-u3.js", "Unit 3: AI", "The future of AI"),
      L("m3-en-3-4", "m3-en-u3b.js", "Unit 3: AI", "Review 1: Units 1-3"),
      L("m3-en-4-1", "m3-en-u4.js", "Unit 4: Screen Time", "How much screen time?"),
      L("m3-en-4-2", "m3-en-u4.js", "Unit 4: Screen Time", "Egypt's Smart Future"),
      L("m3-en-4-3", "m3-en-u4.js", "Unit 4: Screen Time", "Better ways to spend free time"),
      L("m3-en-5-1", "m3-en-u5.js", "Unit 5: Design Thinking", "What is design thinking?"),
      L("m3-en-5-2", "m3-en-u5.js", "Unit 5: Design Thinking", "Solving problems step by step"),
      L("m3-en-5-3", "m3-en-u5.js", "Unit 5: Design Thinking", "Our design project"),
      L("m3-en-6-1", "m3-en-u6.js", "Unit 6: Why Do We Like Stories?", "The power of stories"),
      L("m3-en-6-2", "m3-en-u6.js", "Unit 6: Why Do We Like Stories?", "The Story That Helped Me"),
      L("m3-en-6-4", "m3-en-u6b.js", "Unit 6: Why Do We Like Stories?", "Grammar: Reported Speech"),
      L("m3-en-6-3", "m3-en-u6.js", "Unit 6: Why Do We Like Stories?", "Elements of A Story"),
      L("m3-en-6-5", "m3-en-u6b.js", "Unit 6: Why Do We Like Stories?", "Review 2: Units 4-6"),
      L("m3-rev-en-model2", "m3-rev-en-model2.js", "مراجعة عامة", "النموذج الاسترشادي الثاني — إنجليزي"),
      L("m3-rev-en-model5", "m3-rev-en-model5.js", "مراجعة عامة", "إنجليزي — نموذج مراجعة ٥"),
      L("m3-rev-en-model6", "m3-rev-en-model6.js", "مراجعة عامة", "إنجليزي — نموذج مراجعة ٦"),
      L("m3-rev-en-model1", "m3-rev-en-model1.js", "مراجعة عامة", "إنجليزي — نموذج مراجعة ١"),
      L("m3-rev-en-model3", "m3-rev-en-model3.js", "مراجعة عامة", "إنجليزي — نموذج مراجعة ٣"),
      L("m3-rev-en-model4", "m3-rev-en-model4.js", "مراجعة عامة", "إنجليزي — نموذج مراجعة ٤")
    ];
  })();

  // الفرنساوي — تالتة إعدادي: امتحانات المحافظات الرسمية (إجابات كنز، مش مفتاح الوزارة)
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/french"] = [
      L("m3-rev-fr-gov1", "m3-rev-fr-gov1.js", "مراجعة عامة", "مراجعة: امتحان محافظة القاهرة — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov2", "m3-rev-fr-gov2.js", "مراجعة عامة", "مراجعة: امتحان محافظة أسيوط — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov3", "m3-rev-fr-gov3.js", "مراجعة عامة", "مراجعة: امتحان محافظة البحيرة (النوبارية) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov4", "m3-rev-fr-gov4.js", "مراجعة عامة", "مراجعة: امتحان محافظة الأقصر — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov5", "m3-rev-fr-gov5.js", "مراجعة عامة", "مراجعة: امتحان محافظة الإسماعيلية — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov6", "m3-rev-fr-gov6.js", "مراجعة عامة", "مراجعة: امتحان محافظة دمياط (دمياط الجديدة) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov7", "m3-rev-fr-gov7.js", "مراجعة عامة", "مراجعة: امتحان محافظة الإسكندرية (شرق) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov8", "m3-rev-fr-gov8.js", "مراجعة عامة", "مراجعة: امتحان محافظة البحر الأحمر — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov9", "m3-rev-fr-gov9.js", "مراجعة عامة", "مراجعة: امتحان محافظة المنيا — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov10", "m3-rev-fr-gov10.js", "مراجعة عامة", "مراجعة: امتحان محافظة الدقهلية — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov11", "m3-rev-fr-gov11.js", "مراجعة عامة", "مراجعة: امتحان محافظة بني سويف — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov12", "m3-rev-fr-gov12.js", "مراجعة عامة", "مراجعة: امتحان محافظة الإسكندرية (العامرية) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov13", "m3-rev-fr-gov13.js", "مراجعة عامة", "مراجعة: امتحان محافظة الجيزة (شمال) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov14", "m3-rev-fr-gov14.js", "مراجعة عامة", "مراجعة: امتحان محافظة الوادي الجديد — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov15", "m3-rev-fr-gov15.js", "مراجعة عامة", "مراجعة: امتحان محافظة الإسكندرية (وسط) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov16", "m3-rev-fr-gov16.js", "مراجعة عامة", "مراجعة: امتحان محافظة القليوبية — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov17", "m3-rev-fr-gov17.js", "مراجعة عامة", "مراجعة: امتحان محافظة الغربية (غرب طنطا) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov18", "m3-rev-fr-gov18.js", "مراجعة عامة", "مراجعة: امتحان محافظة الشرقية (ههيا) — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز"),
      L("m3-rev-fr-gov19", "m3-rev-fr-gov19.js", "مراجعة عامة", "مراجعة: امتحان محافظة أسوان — الفرنساوي (تالتة إعدادي، الترم الأول) — حل كنز")
    ];
  })();
  [["الملامح الطبيعية والحضارية لقارات العالم الجديد", ["موقع قارات العالم الجديد ومظاهر سطحها", "الحضارات القديمة في الأمريكتين"]],
   ["مصر في عصر محمد علي وخلفائه", ["تولية محمد علي حكم مصر وتثبيت دعائم حكمه", "محمد علي وبناء الدولة الحديثة في مصر", "مصر في عصر خلفاء محمد علي"]],
   ["النظم البيئية في قارات العالم الجديد", ["نظم الغابات والحشائش في قارات العالم الجديد", "النظم البيئية الصحراوية والمائية", "التغير المناخي وتأثيره على النظم البيئية"]],
   ["الحركة الوطنية في مواجهة الاحتلال البريطاني", ["الثورة العرابية وبداية الاحتلال البريطاني لمصر"]]
  ].forEach(([u, ls], k) => add("m3/social", "m3-soc", `m3-soc-u${k + 1}.js`, k + 1, `الوحدة ${k + 1}: ${u}`, ls));
  // دراسات ثالثة إعدادي: إضافة «الكشوف الجغرافية» (وحدة 1) و«كفاح الحركة الوطنية» (وحدة 4) كما في الكتاب
  (() => {
    const L = (id, file, unit, title) => ({ id, file, unit, title });
    LESSONS["m3/social"] = [
      L("m3-soc-1-1", "m3-soc-u1.js", "الوحدة 1: الملامح الطبيعية والحضارية لقارات العالم الجديد", "موقع قارات العالم الجديد ومظاهر سطحها"),
      L("m3-soc-1-2", "m3-soc-u1.js", "الوحدة 1: الملامح الطبيعية والحضارية لقارات العالم الجديد", "الحضارات القديمة في الأمريكتين"),
      L("m3-soc-1-3", "m3-soc-u1b.js", "الوحدة 1: الملامح الطبيعية والحضارية لقارات العالم الجديد", "الكشوف الجغرافية"),
      L("m3-soc-2-1", "m3-soc-u2.js", "الوحدة 2: مصر في عصر محمد علي وخلفائه", "تولية محمد علي حكم مصر وتثبيت دعائم حكمه"),
      L("m3-soc-2-2", "m3-soc-u2.js", "الوحدة 2: مصر في عصر محمد علي وخلفائه", "محمد علي وبناء الدولة الحديثة في مصر"),
      L("m3-soc-2-3", "m3-soc-u2.js", "الوحدة 2: مصر في عصر محمد علي وخلفائه", "مصر في عصر خلفاء محمد علي"),
      L("m3-soc-3-1", "m3-soc-u3.js", "الوحدة 3: النظم البيئية في قارات العالم الجديد", "نظم الغابات والحشائش في قارات العالم الجديد"),
      L("m3-soc-3-2", "m3-soc-u3.js", "الوحدة 3: النظم البيئية في قارات العالم الجديد", "النظم البيئية الصحراوية والمائية"),
      L("m3-soc-3-3", "m3-soc-u3.js", "الوحدة 3: النظم البيئية في قارات العالم الجديد", "التغير المناخي وتأثيره على النظم البيئية"),
      L("m3-soc-4-1", "m3-soc-u4.js", "الوحدة 4: الحركة الوطنية في مواجهة الاحتلال البريطاني", "الثورة العرابية وبداية الاحتلال البريطاني لمصر"),
      L("m3-soc-4-2", "m3-soc-u4b.js", "الوحدة 4: الحركة الوطنية في مواجهة الاحتلال البريطاني", "كفاح الحركة الوطنية: مصطفى كامل ومحمد فريد"),
      L("m3-rev-std-full1", "m3-rev-std-full1.js", "مراجعة عامة", "دراسات — امتحان شامل"),
      L("m3-rev-std-geo1-l1", "m3-rev-std-geo1-l1.js", "مراجعة عامة", "جغرافيا — قارات العالم الجديد (و١ د١)"),
      L("m3-rev-std-geo1-l1b", "m3-rev-std-geo1-l1b.js", "مراجعة عامة", "جغرافيا — تدريبات قارات العالم الجديد (و١ د١)"),
      L("m3-rev-std-geo1-l2", "m3-rev-std-geo1-l2.js", "مراجعة عامة", "جغرافيا — الحضارات القديمة في الأمريكتين (و١ د٢)"),
      L("m3-rev-std-geo1-l3", "m3-rev-std-geo1-l3.js", "مراجعة عامة", "جغرافيا — الكشوف الجغرافية (و١ د٣)"),
      L("m3-rev-std-his2-l1", "m3-rev-std-his2-l1.js", "مراجعة عامة", "تاريخ — تولية محمد علي (و٢ د١)"),
      L("m3-rev-std-his2-l2", "m3-rev-std-his2-l2.js", "مراجعة عامة", "تاريخ — بناء الدولة الحديثة (و٢ د٢)"),
      L("m3-rev-std-his2-l3", "m3-rev-std-his2-l3.js", "مراجعة عامة", "تاريخ — خلفاء محمد علي (و٢ د٣)"),
      L("m3-rev-std-his2-tests", "m3-rev-std-his2-tests.js", "مراجعة عامة", "تاريخ — اختبارات وحدة محمد علي (و٢)"),
      L("m3-rev-std-his4-l1", "m3-rev-std-his4-l1.js", "مراجعة عامة", "تاريخ — الاحتلال البريطاني ومقاومته (و٤ د١)"),
      L("m3-rev-std-his4-l2", "m3-rev-std-his4-l2.js", "مراجعة عامة", "تاريخ — الحركة الوطنية (و٤ د٢)"),
      L("m3-rev-std-his4-tests", "m3-rev-std-his4-tests.js", "مراجعة عامة", "تاريخ — اختبارات الوحدة الرابعة"),
      L("m3-rev-std-geo3-l1", "m3-rev-std-geo3-l1.js", "مراجعة عامة", "جغرافيا — الغابات والحشائش (و٣ د١)"),
      L("m3-rev-std-geo3-l2", "m3-rev-std-geo3-l2.js", "مراجعة عامة", "جغرافيا — الصحاري والبيئات المائية (و٣ د٢)"),
      L("m3-rev-std-geo3-l3", "m3-rev-std-geo3-l3.js", "مراجعة عامة", "جغرافيا — التغير المناخي (و٣ د٣)")
    ];
  })();
})();

const LOWER   = ["arabic", "english", "math", "math_en", "religion"];
const UPPER   = ["arabic", "english", "math", "math_en", "science", "science_en", "social", "religion", "ict"];
const PREP    = ["arabic", "english", "math", "math_en", "science", "science_en", "social", "religion", "ict"];
// المرحلة الثانوية — الصفوف مضافة الآن حتى يظهر رابط الصف قبل بناء دروسه
const SEC     = ["arabic", "english", "french", "math", "science", "history", "religion"];
const SEC1    = SEC.filter(x => x !== "science").concat(["integrated_science", "philosophy"]);

function grade(id, n, name, subs, labels) {
  return {
    id, n, name,
    subjects: subs.map(s => ({ id: s, ...SUBJECTS[s], lessons: LESSONS[id + "/" + s] || [],
      ...((labels && labels[s]) ? { label: labels[s] } : {}) }))
  };
}

const KG = ["arabic", "english", "math", "math_en", "discovery", "religion"];
const KG1 = ["arabic", "english", "math", "math_en", "discovery", "religion"];
// دروس الدين في كي جي من إعداد كنز، مش من منهج الوزارة — اللافتة بتظهر جنب اسم المادة
const KG_OWN = { religion: "من إعداد كنز، مش من منهج الوزارة" };

// ===================== p4/ict — تكنولوجيا المعلومات والاتصالات (كتاب الوزارة، الفصل الدراسي الأول) =====================
// الوحدة 1 فقط حتى الآن: ستة دروس من ص 5-29 من كتاب ICT_ARABIC_Prim4_TR1.pdf. الوحدة 2 (ص 30-55) لم تُبنَ بعد،
// لذلك لا تُضاف لها صفوف هنا حتى تُبنى.
LESSONS["p4/ict"] = [
  { id: "p4-ict-1-1", file: "p4-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات فى حياتنا", title: "أدوات الاستكشافات العلمية" },
  { id: "p4-ict-1-2", file: "p4-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات فى حياتنا", title: "أجهزة الحاسب ومكوناتها" },
  { id: "p4-ict-1-3", file: "p4-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات فى حياتنا", title: "أنظمة التشغيل" },
  { id: "p4-ict-1-4", file: "p4-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات فى حياتنا", title: "التكنولوجيا المساعدة" },
  { id: "p4-ict-1-5", file: "p4-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات فى حياتنا", title: "المشكلات التكنولوجية الشائعة وحلولها" },
  { id: "p4-ict-1-6", file: "p4-ict-u1.js", unit: "الوحدة 1: دور تكنولوجيا المعلومات فى حياتنا", title: "مصادر جمع البيانات وتحليلها" }
  ,{ id: "p4-ict-2-1", file: "p4-ict-u1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "الحماية من مخاطر شبكة الإنترنت" }
  ,{ id: "p4-ict-2-2", file: "p4-ict-u1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "الاستخدام الصحيح والأخلاقى لتكنولوجيا المعلومات" }
  ,{ id: "p4-ict-2-3", file: "p4-ict-u1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "عمليات البحث على شبكة الإنترنت" }
  ,{ id: "p4-ict-2-4", file: "p4-ict-u1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "الجهات المسئولة عن حل مشكلات الإنترنت" }
  ,{ id: "p4-ict-2-5", file: "p4-ict-u1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "الأمان الرقمي" }
  ,{ id: "p4-ict-2-6", file: "p4-ict-u1.js", unit: "الوحدة 2: احتياطات الأمن والسلامة الرقمية", title: "مشروع تطبيقي" }
];

// ===================== أولى ثانوي — اللغة العربية (الوحدة 1) =====================
LESSONS["s1/arabic"] = [
  { id: "s1-ar-1-1", file: "s1-ar-1-1.js", unit: "الوحدة 1", title: "القراءة: مكارم الأخلاق وحاتم الطائي" },
  { id: "s1-ar-1-2", file: "s1-ar-1-2.js", unit: "الوحدة 1", title: "القواعد: الأفعال الناقصة والتامة، وأفعال المقاربة والرجاء والشروع" },
  { id: "s1-ar-1-3", file: "s1-ar-1-3.js", unit: "الوحدة 1", title: "النص الشعري: شبابٌ تسامى للعُلا وكهول — للسموأل" },
  { id: "s1-ar-1-4", file: "s1-ar-1-4.js", unit: "الوحدة 1", title: "البلاغة: الحقيقة والمجاز" },
  { id: "s1-ar-1-5", file: "s1-ar-1-5.js", unit: "الوحدة 1", title: "الأدب: الشعر في العصر الجاهلي" },
  { id: "s1-ar-1-6", file: "s1-ar-1-6.js", unit: "الوحدة 1", title: "النثر: قيم الحياة الروحية — لأمامة بنت الحارث" },
  { id: "s1-ar-1-7", file: "s1-ar-1-7.js", unit: "الوحدة 1", title: "البلاغة: التشبيه" },
  { id: "s1-ar-1-8", file: "s1-ar-1-8.js", unit: "الوحدة 1", title: "الأدب: النثر في العصر الجاهلي" },
  { id: "s1-ar-2-1", file: "s1-ar-2-1.js", unit: "الوحدة 2", title: "القراءة: قيم اجتماعية — لشوقي ضيف" },
  { id: "s1-ar-2-2", file: "s1-ar-2-2.js", unit: "الوحدة 2", title: "القواعد: اسم الفاعل وصيغ المبالغة" },
  { id: "s1-ar-2-3", file: "s1-ar-2-3.js", unit: "الوحدة 2", title: "النص الشعري: العفو مأمول — لكعب بن زهير" },
  { id: "s1-ar-2-4", file: "s1-ar-2-4.js", unit: "الوحدة 2", title: "البلاغة: الاستعارة المكنية" },
  { id: "s1-ar-2-5", file: "s1-ar-2-5.js", unit: "الوحدة 2", title: "الأدب: الشعر في عصر صدر الإسلام" },
  { id: "s1-ar-2-6", file: "s1-ar-2-6.js", unit: "الوحدة 2", title: "النص القرآني: من أجل حياة كريمة" },
  { id: "s1-ar-2-7", file: "s1-ar-2-7.js", unit: "الوحدة 2", title: "البلاغة: الاستعارة التصريحية" },
  { id: "s1-ar-2-8", file: "s1-ar-2-8.js", unit: "الوحدة 2", title: "الأدب: النثر في عصر صدر الإسلام" },
  { id: "s1-ar-3-1", file: "s1-ar-3-1.js", unit: "الوحدة 3", title: "القراءة: تكنولوجيا المعلومات — د. نبيل علي" },
  { id: "s1-ar-3-2", file: "s1-ar-3-2.js", unit: "الوحدة 3", title: "القواعد: إعمال اسم المفعول" },
  { id: "s1-ar-3-3", file: "s1-ar-3-3.js", unit: "الوحدة 3", title: "النص الشعري: ابدأ بنفسك — لأبي الأسود الدؤلي" },
  { id: "s1-ar-3-4", file: "s1-ar-3-4.js", unit: "الوحدة 3", title: "الأدب: الشعر في العصر الأموي" },
  { id: "s1-ar-3-5", file: "s1-ar-3-5.js", unit: "الوحدة 3", title: "النثر: آداب صناعة الكتاب — لعبد الحميد بن يحيى" },
  { id: "s1-ar-3-6", file: "s1-ar-3-6.js", unit: "الوحدة 3", title: "الأدب: النثر في العصر الأموي" }
];

// ===================== أولى ثانوي — الفلسفة والمنطق (الفصل الأول) =====================
LESSONS["s1/philosophy"] = [
  { id: "s1-ph-1-1", file: "s1-ph-1-1.js", unit: "الفصل الأول: التفكير الإنساني", title: "التفكير الإنساني: معناه وتطبيقاته" },
  { id: "s1-ph-1-2", file: "s1-ph-1-2.js", unit: "الفصل الأول: التفكير الإنساني", title: "أساليب التفكير الإنساني" },
  { id: "s1-ph-1-3", file: "s1-ph-1-3.js", unit: "الفصل الأول: التفكير الإنساني", title: "الفلسفة والدين والعلم" },
  { id: "s1-ph-1-4", file: "s1-ph-1-4.js", unit: "الفصل الأول: التفكير الإنساني", title: "التفكير الناقد والتفكير الإبداعي" },
  { id: "s1-ph-1-5", file: "s1-ph-1-5.js", unit: "الفصل الأول: التفكير الإنساني", title: "مراجعة الفصل الأول: التفكير الإنساني" }
];

// ===================== أولى ثانوي — الفلسفة والمنطق (الفصل الثاني) =====================
LESSONS["s1/philosophy"].push(
  { id: "s1-ph-2-1", file: "s1-ph-2-1.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "نشأة الفلسفة" },
  { id: "s1-ph-2-2", file: "s1-ph-2-2.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "تعريفات الفلسفة" },
  { id: "s1-ph-2-3", file: "s1-ph-2-3.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "مباحث الفلسفة ومشكلاتها" },
  { id: "s1-ph-2-4", file: "s1-ph-2-4.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "أهمية الفلسفة للإنسان والمجتمع" },
  { id: "s1-ph-2-5", file: "s1-ph-2-5.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "الموقف الفلسفي وتطوره عبر العصور" },
  { id: "s1-ph-2-6", file: "s1-ph-2-6.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "خصائص الموقف الفلسفي" },
  { id: "s1-ph-2-7", file: "s1-ph-2-7.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "تحديات الموقف الفلسفي" },
  { id: "s1-ph-2-8", file: "s1-ph-2-8.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "مهارات التفكير الفلسفي" },
  { id: "s1-ph-2-9", file: "s1-ph-2-9.js", unit: "الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي", title: "مراجعة الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي" }
);

// ===================== أولى ثانوي — الفلسفة والمنطق (الفصل الثالث) =====================
LESSONS["s1/philosophy"].push(
  { id: "s1-ph-3-1", file: "s1-ph-3-1.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "تعريف المنطق" },
  { id: "s1-ph-3-2", file: "s1-ph-3-2.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "المنطق في حياتنا اليومية" },
  { id: "s1-ph-3-3", file: "s1-ph-3-3.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "أهمية المنطق" },
  { id: "s1-ph-3-4", file: "s1-ph-3-4.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "عوامل الوقوع في أخطاء التفكير" },
  { id: "s1-ph-3-5", file: "s1-ph-3-5.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "المنطق واللغة" },
  { id: "s1-ph-3-6", file: "s1-ph-3-6.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "الحدود المنطقية" },
  { id: "s1-ph-3-7", file: "s1-ph-3-7.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "المفهوم والماصدق" },
  { id: "s1-ph-3-8", file: "s1-ph-3-8.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "الكليات الخمس" },
  { id: "s1-ph-3-9", file: "s1-ph-3-9.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "القضايا المنطقية" },
  { id: "s1-ph-3-10", file: "s1-ph-3-10.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "تصنيف القضايا والاستغراق" },
  { id: "s1-ph-3-11", file: "s1-ph-3-11.js", unit: "الوحدة الثانية — الفصل الأول: مبادئ المنطق", title: "مراجعة الفصل: مبادئ المنطق" }
);

// ===================== أولى ثانوي — الفلسفة والمنطق (الفصل الرابع) =====================
LESSONS["s1/philosophy"].push(
  { id: "s1-ph-4-1", file: "s1-ph-4-1.js", unit: "الوحدة الثانية — الفصل الثاني: الاستدلال", title: "الاستدلال المباشر ومربع التقابل" },
  { id: "s1-ph-4-2", file: "s1-ph-4-2.js", unit: "الوحدة الثانية — الفصل الثاني: الاستدلال", title: "الاستدلال غير المباشر: القياس" },
  { id: "s1-ph-4-3", file: "s1-ph-4-3.js", unit: "الوحدة الثانية — الفصل الثاني: الاستدلال", title: "قواعد القياس: الاستغراق والكيف والترتيب" },
  { id: "s1-ph-4-4", file: "s1-ph-4-4.js", unit: "الوحدة الثانية — الفصل الثاني: الاستدلال", title: "الشكل الأول وضروبه ونقد القياس" },
  { id: "s1-ph-4-5", file: "s1-ph-4-5.js", unit: "الوحدة الثانية — الفصل الثاني: الاستدلال", title: "مراجعة الفصل: الاستدلال" }
);

// ===================== أولى ثانوي — الرياضيات (كتاب الترم الأول، ترتيب الوحدات كما في الكتاب) =====================
LESSONS["s1/math"] = [
  { id: "s1-ma-1-1", file: "s1-ma-1-1.js", unit: "الوحدة 1: الجبر والعلاقات والدوال", title: "الجبر: مقدمة عن الأعداد المركبة" },
  { id: "s1-ma-1-2", file: "s1-ma-1-2.js", unit: "الوحدة 1: الجبر والعلاقات والدوال", title: "الجبر: تحديد نوع جذري المعادلة التربيعية" },
  { id: "s1-ma-1-3", file: "s1-ma-1-3.js", unit: "الوحدة 1: الجبر والعلاقات والدوال", title: "الجبر: العلاقة بين جذري معادلة الدرجة الثانية ومعاملات حدودها" },
  { id: "s1-ma-1-4", file: "s1-ma-1-4.js", unit: "الوحدة 1: الجبر والعلاقات والدوال", title: "الجبر: إشارة الدالة" },
  { id: "s1-ma-1-5", file: "s1-ma-1-5.js", unit: "الوحدة 1: الجبر والعلاقات والدوال", title: "الجبر: متباينات الدرجة الثانية في مجهول واحد" },
  { id: "s1-ma-2-1", file: "s1-ma-2-1.js", unit: "الوحدة 2: التشابه", title: "الهندسة: تشابه المضلعات" },
  { id: "s1-ma-2-2", file: "s1-ma-2-2.js", unit: "الوحدة 2: التشابه", title: "الهندسة: تشابه المثلثات" },
  { id: "s1-ma-2-3", file: "s1-ma-2-3.js", unit: "الوحدة 2: التشابه", title: "الهندسة: العلاقة بين مساحتي سطحى مضلعين متشابهين" },
  { id: "s1-ma-2-4", file: "s1-ma-2-4.js", unit: "الوحدة 2: التشابه", title: "الهندسة: تطبيقات التشابه في الدائرة" },
  { id: "s1-ma-3-1", file: "s1-ma-3-1.js", unit: "الوحدة 3: تطبيقات التناسب في المثلث", title: "الهندسة: المستقيمات المتوازية والأجزاء المتناسبة" },
  { id: "s1-ma-3-2", file: "s1-ma-3-2.js", unit: "الوحدة 3: تطبيقات التناسب في المثلث", title: "الهندسة: منصف الزاوية والأجزاء المتناسبة" },
  { id: "s1-ma-4-1", file: "s1-ma-4-1.js", unit: "الوحدة 4: حساب المثلثات", title: "حساب المثلثات: الزاوية الموجهة" },
  { id: "s1-ma-4-2", file: "s1-ma-4-2.js", unit: "الوحدة 4: حساب المثلثات", title: "حساب المثلثات: القياس الستيني والقياس الدائري لزاوية" },
  { id: "s1-ma-4-3", file: "s1-ma-4-3.js", unit: "الوحدة 4: حساب المثلثات", title: "حساب المثلثات: الدوال المثلثية" },
  { id: "s1-ma-4-4", file: "s1-ma-4-4.js", unit: "الوحدة 4: حساب المثلثات", title: "حساب المثلثات: الزوايا المتنسبة" },
  { id: "s1-ma-4-5", file: "s1-ma-4-5.js", unit: "الوحدة 4: حساب المثلثات", title: "حساب المثلثات: التمثيل البياني للدوال المثلثية" },
  { id: "s1-ma-4-6", file: "s1-ma-4-6.js", unit: "الوحدة 4: حساب المثلثات", title: "حساب المثلثات: إيجاد قياس زاوية بمعلومية إحدى نسبها المثلثية" }
];

// ===================== أولى ثانوي — العلوم المتكاملة (الوحدة 1) =====================
LESSONS["s1/integrated_science"] = [
  { id: "s1-is-1-1", file: "s1-is-1-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "الغلاف المائي على كوكب الأرض" },
  { id: "s1-is-2-1", file: "s1-is-2-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "الخواص الكيميائية للماء" },
  { id: "s1-is-3-1", file: "s1-is-3-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "الخواص الفيزيائية للماء" },
  { id: "s1-is-4-1", file: "s1-is-4-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "المحاليل المائية وخواصها" },
  { id: "s1-is-5-1", file: "s1-is-5-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "الأهمية البيولوجية للماء" },
  { id: "s1-is-6-1", file: "s1-is-6-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "التكيفات البيولوجية للكائنات الحية في البيئة المائية" },
  { id: "s1-is-7-1", file: "s1-is-7-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "تأثير غازات الهواء الجوي على البيئات المائية" },
  { id: "s1-is-8-1", file: "s1-is-8-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "تأثير الضوء والإشعاع الشمسي على البيئات المائية" },
  { id: "s1-is-9-1", file: "s1-is-9-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "تأثير الضغط المائي على الكائنات الحية" },
  { id: "s1-is-10-1", file: "s1-is-10-1.js", unit: "الوحدة 1: النظام البيئي المائي", title: "التوازن البيئي ودور الإنسان في استدامة الحياة المائية" },
  { id: "s1-is-1-2", file: "s1-is-1-2.js", unit: "الوحدة 2: الغلاف الجوي", title: "مكونات وطبقات الغلاف الجوي" },
  { id: "s1-is-2-2", file: "s1-is-2-2.js", unit: "الوحدة 2: الغلاف الجوي", title: "التفاعلات الكيميائية في الغلاف الجوي" },
  { id: "s1-is-3-2", file: "s1-is-3-2.js", unit: "الوحدة 2: الغلاف الجوي", title: "العوامل الفيزيائية وتأثيرها في الغلاف الجوي" },
  { id: "s1-is-4-2", file: "s1-is-4-2.js", unit: "الوحدة 2: الغلاف الجوي", title: "الغلاف الجوي ودور العلم في استدامته" }
];

// ===================== p6 science — الكتاب الحالي (٢٢ درسًا، ١٠ فصول). القائمة القديمة p6-sci2-* اتشالت من الفهرس وملفاتها باقية على السيرفر =====================
LESSONS["p6/science"] = [
  { id: "p6-sci-1-1", file: "p6-sci-1-1.js", unit: "الفصل 1: شروط الاحتراق", title: "الهواء واحتراق الأشياء" },
  { id: "p6-sci-1-2", file: "p6-sci-1-2.js", unit: "الفصل 1: شروط الاحتراق", title: "دور الأكسجين" },
  { id: "p6-sci-1-3", file: "p6-sci-1-3.js", unit: "الفصل 1: شروط الاحتراق", title: "الهواء بعد الاحتراق" },
  { id: "p6-sci-2-1", file: "p6-sci-2-1.js", unit: "الفصل 2: التنفس", title: "كيف نتنفس؟" },
  { id: "p6-sci-2-2", file: "p6-sci-2-2.js", unit: "الفصل 2: التنفس", title: "كيف تعمل الرئتان؟" },
  { id: "p6-sci-3-1", file: "p6-sci-3-1.js", unit: "الفصل 3: الهضم", title: "أين يذهب الطعام؟" },
  { id: "p6-sci-3-2", file: "p6-sci-3-2.js", unit: "الفصل 3: الهضم", title: "وظيفة اللعاب" },
  { id: "p6-sci-3-3", file: "p6-sci-3-3.js", unit: "الفصل 3: الهضم", title: "كيف يتم الامتصاص؟" },
  { id: "p6-sci-4-1", file: "p6-sci-4-1.js", unit: "الفصل 4: الدورة الدموية والإخراج", title: "القلب والدم" },
  { id: "p6-sci-4-2", file: "p6-sci-4-2.js", unit: "الفصل 4: الدورة الدموية والإخراج", title: "كيف تعمل الكليتان؟" },
  { id: "p6-sci-4-3", file: "p6-sci-4-3.js", unit: "الفصل 4: الدورة الدموية والإخراج", title: "أعضاء الجسم المختلفة" },
  { id: "p6-sci-5-1", file: "p6-sci-5-1.js", unit: "الفصل 5: البناء الضوئي", title: "ضوء الشمس والنشا" },
  { id: "p6-sci-5-2", file: "p6-sci-5-2.js", unit: "الفصل 5: البناء الضوئي", title: "تبادل الغازات في النبات" },
  { id: "p6-sci-6-1", file: "p6-sci-6-1.js", unit: "الفصل 6: انتقال الماء في النبات", title: "النتح" },
  { id: "p6-sci-6-2", file: "p6-sci-6-2.js", unit: "الفصل 6: انتقال الماء في النبات", title: "مسار الماء في النبات" },
  { id: "p6-sci-7-1", file: "p6-sci-7-1.js", unit: "الفصل 7: السلسلة الغذائية", title: "السلسلة الغذائية" },
  { id: "p6-sci-7-2", file: "p6-sci-7-2.js", unit: "الفصل 7: السلسلة الغذائية", title: "الكائنات الحية والهواء والماء" },
  { id: "p6-sci-8-1", file: "p6-sci-8-1.js", unit: "الفصل 8: السلاسل الغذائية في مصر", title: "سلاسل الصحراء والنيل الغذائية" },
  { id: "p6-sci-9-1", file: "p6-sci-9-1.js", unit: "الفصل 9: خصائص المحاليل", title: "تصنيف المحاليل" },
  { id: "p6-sci-9-2", file: "p6-sci-9-2.js", unit: "الفصل 9: خصائص المحاليل", title: "ما المذاب في المحاليل؟" },
  { id: "p6-sci-10-1", file: "p6-sci-10-1.js", unit: "الفصل 10: تفاعل المحاليل مع الفلزات", title: "المحاليل المائية والفلزات" },
  { id: "p6-sci-10-2", file: "p6-sci-10-2.js", unit: "الفصل 10: تفاعل المحاليل مع الفلزات", title: "ماذا يتبقى بعد التبخر؟" },
  { id: "p6-science-body", file: "p6-science-body.js", unit: "مراجعة عامة", title: "جسم الإنسان: أجهزة تعمل كفريق واحد" },
  { id: "p6-science-cell", file: "p6-science-cell.js", unit: "مراجعة عامة", title: "الخلية: وحدة بناء الكائن الحي" }
];
window.CATALOG = [
  { name: "رياض الأطفال", icon: "🧸", grades: [
    grade("kg1", 1, "كي جي 1", KG1, KG_OWN),
    grade("kg2", 2, "كي جي 2", KG, KG_OWN)
  ]},
  { name: "المرحلة الابتدائية", icon: "🎒", grades: [
    grade("p1", 1, "الصف الأول الابتدائي", LOWER),
    grade("p2", 2, "الصف الثاني الابتدائي", LOWER),
    grade("p3", 3, "الصف الثالث الابتدائي", LOWER),
    grade("p4", 4, "الصف الرابع الابتدائي", UPPER),
    grade("p5", 5, "الصف الخامس الابتدائي", UPPER),
    grade("p6", 6, "الصف السادس الابتدائي", UPPER)
  ]},
  { name: "المرحلة الإعدادية", icon: "📚", grades: [
    grade("m1", 1, "الصف الأول الإعدادي", PREP),
    grade("m2", 2, "الصف الثاني الإعدادي", PREP),
    grade("m3", 3, "الصف الثالث الإعدادي", PREP)
  ]},
  { name: "المرحلة الثانوية", icon: "🎓", grades: [
    grade("s1", 1, "أولى ثانوي", SEC1),
    grade("s2", 2, "ثانية ثانوي", SEC),
    grade("s3", 3, "ثالثة ثانوي", SEC)
  ]}
];

// صف سادس: مادة العلوم على المنهج الجديد (30 درسًا) ويمكن عرضها بالرابط فقط حتى تكتمل الدفعات
// قائمة واحدة فقط للمادة: p6/science. القائمة القديمة (p6-sci-*) اتشالت من الفهرس.
// الفهرس بيتبني بالمراجع، فبنبدّل قائمة المادة نفسها بعد بناء الفهرس
(function () {
  const p6 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "p6");
  const sci = p6 && p6.subjects.find(s => s.id === "science");
  if (sci) sci.lessons = LESSONS["p6/science"] || sci.lessons;
})();

// أولى ثانوي — اللغة الإنجليزية، الترم الأول (36 درسًا، 100 سؤال لكل درس)
(function () {
  const rows = [
    {
      "id": "s1-en-1-1",
      "file": "s1-en-1-1.js",
      "unit": "Unit 1",
      "title": "Unit 1 – Lesson 1: Taking Pride in Our Beloved Egypt"
    },
    {
      "id": "s1-en-1-2",
      "file": "s1-en-1-2.js",
      "unit": "Unit 1",
      "title": "Unit 1 – Lesson 2: Moments That Shaped Us"
    },
    {
      "id": "s1-en-1-3",
      "file": "s1-en-1-3.js",
      "unit": "Unit 1",
      "title": "Unit 1 – Lesson 3: Now Starts Long Ago"
    },
    {
      "id": "s1-en-1-4",
      "file": "s1-en-1-4.js",
      "unit": "Unit 1",
      "title": "Unit 1 – Lesson 4: Where Pride Begins"
    },
    {
      "id": "s1-en-1-5",
      "file": "s1-en-1-5.js",
      "unit": "Unit 1",
      "title": "Unit 1 – Lesson 5: An Essay about Technology"
    },
    {
      "id": "s1-en-2-1",
      "file": "s1-en-2-1.js",
      "unit": "Unit 2",
      "title": "Unit 2 – Lesson 1: The Warm Bread"
    },
    {
      "id": "s1-en-2-2",
      "file": "s1-en-2-2.js",
      "unit": "Unit 2",
      "title": "Unit 2 – Lesson 2: Planting Trees, Growing Myself"
    },
    {
      "id": "s1-en-2-3",
      "file": "s1-en-2-3.js",
      "unit": "Unit 2",
      "title": "Unit 2 – Lesson 3: Voluntary Work"
    },
    {
      "id": "s1-en-2-4",
      "file": "s1-en-2-4.js",
      "unit": "Unit 2",
      "title": "Unit 2 – Lesson 4: Serving the Community in Times of Danger"
    },
    {
      "id": "s1-en-2-5",
      "file": "s1-en-2-5.js",
      "unit": "Unit 2",
      "title": "Unit 2 – Lesson 5: Show, Don't Just Tell"
    },
    {
      "id": "s1-en-3-1",
      "file": "s1-en-3-1.js",
      "unit": "Unit 3",
      "title": "Unit 3 – Lesson 1: When Appearances Lie"
    },
    {
      "id": "s1-en-3-2",
      "file": "s1-en-3-2.js",
      "unit": "Unit 3",
      "title": "Unit 3 – Lesson 2: Wise Choices in a World Full of Traps"
    },
    {
      "id": "s1-en-3-3",
      "file": "s1-en-3-3.js",
      "unit": "Unit 3",
      "title": "Unit 3 – Lesson 3: Fake Appearance"
    },
    {
      "id": "s1-en-3-4",
      "file": "s1-en-3-4.js",
      "unit": "Unit 3",
      "title": "Unit 3 – Lesson 4: The Truth Trap"
    },
    {
      "id": "s1-en-3-5",
      "file": "s1-en-3-5.js",
      "unit": "Unit 3",
      "title": "Unit 3 – Lesson 5: Essay Writing Development Plan"
    },
    {
      "id": "s1-en-4-1",
      "file": "s1-en-4-1.js",
      "unit": "Unit 4",
      "title": "Unit 4 – Lesson 1: Go Green"
    },
    {
      "id": "s1-en-4-2",
      "file": "s1-en-4-2.js",
      "unit": "Unit 4",
      "title": "Unit 4 – Lesson 2: One Bag at a Time"
    },
    {
      "id": "s1-en-4-3",
      "file": "s1-en-4-3.js",
      "unit": "Unit 4",
      "title": "Unit 4 – Lesson 3: Small Actions Can Make a Difference"
    },
    {
      "id": "s1-en-4-4",
      "file": "s1-en-4-4.js",
      "unit": "Unit 4",
      "title": "Unit 4 – Lesson 4: Helping Our Community"
    },
    {
      "id": "s1-en-4-5",
      "file": "s1-en-4-5.js",
      "unit": "Unit 4",
      "title": "Unit 4 – Lesson 5: Formal Email Writing"
    },
    {
      "id": "s1-en-5-1",
      "file": "s1-en-5-1.js",
      "unit": "Unit 5",
      "title": "Unit 5 – Lesson 1: Why Learning a Foreign Language Matters"
    },
    {
      "id": "s1-en-5-2",
      "file": "s1-en-5-2.js",
      "unit": "Unit 5",
      "title": "Unit 5 – Lesson 2: My Journey as a Multilingual"
    },
    {
      "id": "s1-en-5-3",
      "file": "s1-en-5-3.js",
      "unit": "Unit 5",
      "title": "Unit 5 – Lesson 3: Learning Modern Technology and Foreign Languages"
    },
    {
      "id": "s1-en-5-4",
      "file": "s1-en-5-4.js",
      "unit": "Unit 5",
      "title": "Unit 5 – Lesson 4: Ramy’s Journey with English"
    },
    {
      "id": "s1-en-5-5",
      "file": "s1-en-5-5.js",
      "unit": "Unit 5",
      "title": "Unit 5 – Lesson 5: Informal Email"
    },
    {
      "id": "s1-en-6-1",
      "file": "s1-en-6-1.js",
      "unit": "Unit 6",
      "title": "Unit 6 – Lesson 1: The Modern Job Hunt"
    },
    {
      "id": "s1-en-6-2",
      "file": "s1-en-6-2.js",
      "unit": "Unit 6",
      "title": "Unit 6 – Lesson 2: Job Interview"
    },
    {
      "id": "s1-en-6-3",
      "file": "s1-en-6-3.js",
      "unit": "Unit 6",
      "title": "Unit 6 – Lesson 3: Career Decisions"
    },
    {
      "id": "s1-en-6-4",
      "file": "s1-en-6-4.js",
      "unit": "Unit 6",
      "title": "Unit 6 – Lesson 4: My Resume"
    },
    {
      "id": "s1-en-6-5",
      "file": "s1-en-6-5.js",
      "unit": "Unit 6",
      "title": "Unit 6 – Lesson 5: Curriculum Vitae (CV)"
    },
    {
      "id": "s1-en-7-1",
      "file": "s1-en-7-1.js",
      "unit": "Unit 7: The Old Man and the Sea",
      "title": "Unit 7 – Chapter 1: The Old Man and His Luck"
    },
    {
      "id": "s1-en-7-2",
      "file": "s1-en-7-2.js",
      "unit": "Unit 7: The Old Man and the Sea",
      "title": "Unit 7 – Chapter 2: Preparing for the Great Day"
    },
    {
      "id": "s1-en-7-3",
      "file": "s1-en-7-3.js",
      "unit": "Unit 7: The Old Man and the Sea",
      "title": "Unit 7 – Chapter 3: The Big Fish Bites"
    },
    {
      "id": "s1-en-7-4",
      "file": "s1-en-7-4.js",
      "unit": "Unit 7: The Old Man and the Sea",
      "title": "Unit 7 – Chapter 4: A Battle of Strength and Will"
    },
    {
      "id": "s1-en-7-5",
      "file": "s1-en-7-5.js",
      "unit": "Unit 7: The Old Man and the Sea",
      "title": "Unit 7 – Chapter 5: The Great Marlin Revealed"
    },
    {
      "id": "s1-en-7-6",
      "file": "s1-en-7-6.js",
      "unit": "Unit 7: The Old Man and the Sea",
      "title": "Unit 7 – Chapter 6: The Sharks Arrive"
    }
  ];
  LESSONS["s1/english"] = rows;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  const en = s1 && s1.subjects.find(x => x.id === "english");
  if (en) en.lessons = rows;
})();

// أولى ثانوي — اللغة الفرنسية، الترم الأول (24 درسًا، 100 سؤال لكل درس)
(function () {
  const rows = [
    {
      "id": "s1-fr-1-1",
      "file": "s1-fr-1-1.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 1 : Voyager autrement, comment ?"
    },
    {
      "id": "s1-fr-1-2",
      "file": "s1-fr-1-2.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 2 : Le tourisme, chance ou danger ?"
    },
    {
      "id": "s1-fr-1-3",
      "file": "s1-fr-1-3.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 3 : Voyager sans détruire, est-ce possible ?"
    },
    {
      "id": "s1-fr-1-4",
      "file": "s1-fr-1-4.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 4 : Le voyage de demain !"
    },
    {
      "id": "s1-fr-1-5",
      "file": "s1-fr-1-5.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Point de culture : Ibn Battouta et Sylvain Tesson"
    },
    {
      "id": "s1-fr-1-6",
      "file": "s1-fr-1-6.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Projet final : Le Guide Voyage Éco-responsable 2050"
    },
    {
      "id": "s1-fr-2-1",
      "file": "s1-fr-2-1.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 1 : Pratiquer un sport"
    },
    {
      "id": "s1-fr-2-2",
      "file": "s1-fr-2-2.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 2 : Alimentation et santé"
    },
    {
      "id": "s1-fr-2-3",
      "file": "s1-fr-2-3.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 3 : Sport et performance"
    },
    {
      "id": "s1-fr-2-4",
      "file": "s1-fr-2-4.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 4 : Équilibre de vie"
    },
    {
      "id": "s1-fr-2-5",
      "file": "s1-fr-2-5.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Point de culture : Colette et Maylis de Kerangal"
    },
    {
      "id": "s1-fr-2-6",
      "file": "s1-fr-2-6.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Projet final : Mon Programme Vie Saine – Défi 30 jours"
    },
    {
      "id": "s1-fr-3-1",
      "file": "s1-fr-3-1.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 1 : Mode et image de soi"
    },
    {
      "id": "s1-fr-3-2",
      "file": "s1-fr-3-2.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 2 : Consommation et argent"
    },
    {
      "id": "s1-fr-3-3",
      "file": "s1-fr-3-3.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 3 : Consommer autrement"
    },
    {
      "id": "s1-fr-3-4",
      "file": "s1-fr-3-4.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 4 : Choisir son mode de vie"
    },
    {
      "id": "s1-fr-3-5",
      "file": "s1-fr-3-5.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Point de culture : Balzac et Annie Ernaux"
    },
    {
      "id": "s1-fr-3-6",
      "file": "s1-fr-3-6.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Projet final : Campagne Consommer autrement"
    },
    {
      "id": "s1-fr-4-1",
      "file": "s1-fr-4-1.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 1 : L'art moderne et contemporain"
    },
    {
      "id": "s1-fr-4-2",
      "file": "s1-fr-4-2.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 2 : Le cinéma"
    },
    {
      "id": "s1-fr-4-3",
      "file": "s1-fr-4-3.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 3 : Le théâtre"
    },
    {
      "id": "s1-fr-4-4",
      "file": "s1-fr-4-4.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 4 : Créer et diffuser son art"
    },
    {
      "id": "s1-fr-4-5",
      "file": "s1-fr-4-5.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Point de culture : Molière et Yasmina Reza"
    },
    {
      "id": "s1-fr-4-6",
      "file": "s1-fr-4-6.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Projet final : Mini-exposition ou court-métrage Art & Expression"
    }
  ];
  LESSONS["s1/french"] = rows;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  const fr = s1 && s1.subjects.find(x => x.id === "french");
  if (fr) fr.lessons = rows;
})();

// أولى ثانوي — التاريخ (15 درسًا) والدين الإسلامي (9) والدين المسيحي (10)، الترم الأول
(function () {
  const hist = [
    {
      "id": "s1-hist-1-1",
      "file": "s1-hist-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الأول: الحضارة والتاريخ"
    },
    {
      "id": "s1-hist-1-2",
      "file": "s1-hist-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثاني: مصادر دراسة الحضارات"
    },
    {
      "id": "s1-hist-1-3",
      "file": "s1-hist-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثالث: عوامل قيام الحضارات"
    },
    {
      "id": "s1-hist-2-1",
      "file": "s1-hist-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الأول: ملاحم من تاريخ مصر القديمة (الفرعونية)"
    },
    {
      "id": "s1-hist-2-2",
      "file": "s1-hist-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثاني: الحياة الاقتصادية في مصر القديمة"
    },
    {
      "id": "s1-hist-2-3",
      "file": "s1-hist-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثالث: الحياة السياسية والإدارية في مصر القديمة"
    },
    {
      "id": "s1-hist-2-4",
      "file": "s1-hist-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الرابع: الحياة الاجتماعية في مصر القديمة"
    },
    {
      "id": "s1-hist-2-5",
      "file": "s1-hist-2-5.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الخامس: الحياة الدينية في مصر القديمة"
    },
    {
      "id": "s1-hist-2-6",
      "file": "s1-hist-2-6.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس السادس: الحياة الثقافية والفكرية في مصر القديمة"
    },
    {
      "id": "s1-hist-3-1",
      "file": "s1-hist-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الأول: حضارة بلاد العراق القديم"
    },
    {
      "id": "s1-hist-3-2",
      "file": "s1-hist-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الثاني: حضارة فينيقيا"
    },
    {
      "id": "s1-hist-4-1",
      "file": "s1-hist-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "الوحدة الرابعة – الدرس الأول: الحضارة اليونانية «الإغريقية» رائدة الفكر والثقافة الغربية"
    },
    {
      "id": "s1-hist-4-2",
      "file": "s1-hist-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "الوحدة الرابعة – الدرس الثاني: مصر تحت حكم البطالمة"
    },
    {
      "id": "s1-hist-4-3",
      "file": "s1-hist-4-3.js",
      "unit": "الوحدة الرابعة",
      "title": "الوحدة الرابعة – الدرس الثالث: الحضارة الرومانية"
    },
    {
      "id": "s1-hist-4-4",
      "file": "s1-hist-4-4.js",
      "unit": "الوحدة الرابعة",
      "title": "الوحدة الرابعة – الدرس الرابع: مصر تحت حكم الرومان (٣٠ ق.م - ١٤١م)"
    }
  ];
  const deen = [
    {
      "id": "s1-deen-1-1",
      "file": "s1-deen-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الأول: الإيمان بالله الواحد الأحد"
    },
    {
      "id": "s1-deen-1-2",
      "file": "s1-deen-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثاني: النظافة من الإيمان"
    },
    {
      "id": "s1-deen-1-3",
      "file": "s1-deen-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثالث: حكمة الرسول ﷺ ورحمته"
    },
    {
      "id": "s1-deen-2-1",
      "file": "s1-deen-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الأول: الزواج في الإسلام"
    },
    {
      "id": "s1-deen-2-2",
      "file": "s1-deen-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثاني: الرسول ﷺ زوجًا"
    },
    {
      "id": "s1-deen-2-3",
      "file": "s1-deen-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثالث: الزوجة المجادلة"
    },
    {
      "id": "s1-deen-3-1",
      "file": "s1-deen-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الأول: الاستعداد ليوم القيامة بالعمل الصالح"
    },
    {
      "id": "s1-deen-3-2",
      "file": "s1-deen-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الثاني: الدعاء ودوام الصلة بالله تعالى"
    },
    {
      "id": "s1-deen-3-3",
      "file": "s1-deen-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الثالث: الرسول ﷺ صاحبًا"
    }
  ];
  const christ = [
    {
      "id": "s1-christ-1-1",
      "file": "s1-christ-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الأول: الله واحد مثلث الأقانيم"
    },
    {
      "id": "s1-christ-1-2",
      "file": "s1-christ-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثاني: طبيعة السيد المسيح له المجد"
    },
    {
      "id": "s1-christ-1-3",
      "file": "s1-christ-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثالث: تدبير الخلاص (التجسد والفداء)"
    },
    {
      "id": "s1-christ-1-4",
      "file": "s1-christ-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الرابع: سر الأفخارستيا (تأسيسه وممارسته في الكنيسة الأولى)"
    },
    {
      "id": "s1-christ-1-5",
      "file": "s1-christ-1-5.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الخامس: الوحي في الكتاب المقدس"
    },
    {
      "id": "s1-christ-1-6",
      "file": "s1-christ-1-6.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس السادس: القديسة مريم والدة الإله (ثيئوتوكوس)"
    },
    {
      "id": "s1-christ-2-1",
      "file": "s1-christ-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الأول: معالم الطريق الروحي (محاسبة النفس – القراءات والتدريبات الروحية)"
    },
    {
      "id": "s1-christ-2-2",
      "file": "s1-christ-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثاني: فعالية الصلاة والصوم"
    },
    {
      "id": "s1-christ-2-3",
      "file": "s1-christ-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثالث: التوبة والاعتراف والتناول"
    },
    {
      "id": "s1-christ-2-4",
      "file": "s1-christ-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الرابع: محفوظات (مزامير وصلوات وأقوال آباء)"
    }
  ];
  LESSONS["s1/history"] = hist;
  LESSONS["s1/religion"] = deen;
  LESSONS["s1/christian"] = christ;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  if (!s1) return;
  const set = (id, rows, name, icon, note) => {
    let sub = s1.subjects.find(x => x.id === id);
    if (!sub) { sub = { id, name, icon, lessons: [] }; s1.subjects.push(sub); }
    if (name) sub.name = name;
    if (icon) sub.icon = icon;
    sub.lessons = rows; if (note) sub.note = note;
  };
  set("history", hist);
  set("religion", deen, "التربية الدينية الإسلامية", "🕌", "الترم الأول فقط (صفحات ١-٦٠) — الترم الثاني خارج النطاق");
  set("christian", christ, "التربية الدينية المسيحية", "✝️", "الترم الأول فقط — الترم الثاني خارج النطاق");
  const ri = s1.subjects.findIndex(x => x.id === "religion");
  const ci = s1.subjects.findIndex(x => x.id === "christian");
  if (ri >= 0 && ci > ri + 1) { const [c] = s1.subjects.splice(ci, 1); s1.subjects.splice(ri + 1, 0, c); }
})();

// ثانية ثانوي (عام) — اللغة العربية، الترم الأول (9 دروس)
(function () {
  const rows = [
    {
      "id": "s2-arab-1-1",
      "file": "s2-arab-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الأول: إعمال العقل (قراءة) + إعراب الفعل المضارع"
    },
    {
      "id": "s2-arab-1-2",
      "file": "s2-arab-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثاني: من تجارب الحياة (شعر) + الطباق والمقابلة + المعلقات"
    },
    {
      "id": "s2-arab-1-3",
      "file": "s2-arab-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "الوحدة الأولى – الدرس الثالث: من وصايا الحكماء (نثر) + السجع + الحكم والأمثال + جزم المضارع في جواب الطلب"
    },
    {
      "id": "s2-arab-2-1",
      "file": "s2-arab-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الأول: آداب الصداقة (نثر) + توكيد الفعل بالنون"
    },
    {
      "id": "s2-arab-2-2",
      "file": "s2-arab-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثاني: سبيل الرشاد (شعر) + الجناس + الشعر في صدر الإسلام"
    },
    {
      "id": "s2-arab-2-3",
      "file": "s2-arab-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "الوحدة الثانية – الدرس الثالث: من الهدي النبوي في خطبة الوداع + التورية + الخطابة في صدر الإسلام"
    },
    {
      "id": "s2-arab-3-1",
      "file": "s2-arab-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الأول: العلم والتقنية + المصادر الثلاثية وغير الثلاثية + المصدر الميمي والصناعي"
    },
    {
      "id": "s2-arab-3-2",
      "file": "s2-arab-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الثاني: العلم حياة (سابق بن عبد الله البربري) + الإيجاز والإطناب"
    },
    {
      "id": "s2-arab-3-3",
      "file": "s2-arab-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "الوحدة الثالثة – الدرس الثالث: علم وعمل (الإمام الحسن البصري)"
    }
  ];
  LESSONS["s2/arabic"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "arabic");
  if (!sub) { sub = { id: "arabic", name: "اللغة العربية", icon: "📖", lessons: [] }; s2.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "الترم الأول. الوحدة الثالثة: مفيش نحو بعد درس المصادر — ٣-٢ و٣-٣ بلاغة وأدب. والكتاب بيذكر «مجاز بالمعنى» في الأهداف من غير صفحات، فمفيش درس ليه.";
})();

// ثانية ثانوي (عام) — قصة «وإسلاماه» (الملك المظفر قطز)، 15 درسًا
(function () {
  const rows = [
    {
      "id": "s2-story-1-1",
      "file": "s2-story-1-1.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصلان الأول والثاني: جلال الدين وممدود ونكبة التتار"
    },
    {
      "id": "s2-story-1-2",
      "file": "s2-story-1-2.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل الثالث: نجاة الطفلين ولقاء السلطان بولده"
    },
    {
      "id": "s2-story-1-3",
      "file": "s2-story-1-3.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل الرابع: عودة السلطان ومقتله واختطاف ولديه"
    },
    {
      "id": "s2-story-1-4",
      "file": "s2-story-1-4.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل الخامس: اختطاف الأميرين وبيعهما في سوق الرقيق"
    },
    {
      "id": "s2-story-1-5",
      "file": "s2-story-1-5.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل السادس: قطز وجلنار في سوق الرقيق بحلب"
    },
    {
      "id": "s2-story-1-6",
      "file": "s2-story-1-6.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل السابع: قطز في بيت الشيخ غانم المقدسي"
    },
    {
      "id": "s2-story-1-7",
      "file": "s2-story-1-7.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل الثامن: قطز في كنف ابن الزعيم ورؤيا النبي"
    },
    {
      "id": "s2-story-1-8",
      "file": "s2-story-1-8.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصلان التاسع والعاشر: قطز في مصر وحملة لويس التاسع"
    },
    {
      "id": "s2-story-1-9",
      "file": "s2-story-1-9.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل الحادي عشر: من عرش شجر الدر إلى مقتل أقطاي"
    },
    {
      "id": "s2-story-1-10",
      "file": "s2-story-1-10.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصلان الثاني عشر والثالث عشر: مقتل المعز وقيام المظفر قطز"
    },
    {
      "id": "s2-story-1-11",
      "file": "s2-story-1-11.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصل الرابع عشر: عين جالوت واستشهاد جلنار"
    },
    {
      "id": "s2-story-1-12",
      "file": "s2-story-1-12.js",
      "unit": "القصة – الفصول",
      "title": "القصة – الفصلان الخامس عشر والسادس عشر: محاكمة الخونة ومقتل السلطان وبيعة بيبرس"
    },
    {
      "id": "s2-story-1-13",
      "file": "s2-story-1-13.js",
      "unit": "مراجعة عامة",
      "title": "القصة – درس مراجعة: الشخصيات والبناء الفني"
    },
    {
      "id": "s2-story-1-14",
      "file": "s2-story-1-14.js",
      "unit": "مراجعة عامة",
      "title": "القصة – درس مراجعة: القضايا والمضامين والأسلوب"
    },
    {
      "id": "s2-story-1-15",
      "file": "s2-story-1-15.js",
      "unit": "مراجعة عامة",
      "title": "القصة – درس مراجعة عامة: أحداث القصة وأسئلة الكتاب"
    }
  ];
  LESSONS["s2/story"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "story");
  if (!sub) { sub = { id: "story", name: "القصة: وإسلاماه", icon: "📚", lessons: [] }; s2.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "الترم الأول. الدروس ١-١٣ و١-١٤ و١-١٥ مراجعة على القصة كلها مش صفحات جديدة من الكتاب، و١-١٥ فيه أسئلة الكتاب لمناقشة الفصلين ١٥ و١٦.";
  const ai = s2.subjects.findIndex(x => x.id === "arabic");
  const si = s2.subjects.findIndex(x => x.id === "story");
  if (ai >= 0 && si > ai + 1) { const [c] = s2.subjects.splice(si, 1); s2.subjects.splice(ai + 1, 0, c); }
})();

// ثانية ثانوي (عام) — التربية الدينية الإسلامية، الترم الأول (9 دروس)
(function () {
  const rows = [
    {
      "id": "s2-deen-1-1",
      "file": "s2-deen-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "التربية الدينية الإسلامية – الوحدة الأولى: الإيمان بالله تعالى"
    },
    {
      "id": "s2-deen-1-2",
      "file": "s2-deen-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "التربية الدينية الإسلامية – الوحدة الأولى: صلة الأرحام من دعائم الإيمان"
    },
    {
      "id": "s2-deen-1-3",
      "file": "s2-deen-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "التربية الدينية الإسلامية – الوحدة الأولى: عوامل نجاح الرسول ﷺ في دعوته"
    },
    {
      "id": "s2-deen-1-4",
      "file": "s2-deen-1-4.js",
      "unit": "الوحدة الثانية",
      "title": "التربية الدينية الإسلامية – الوحدة الثانية: الإيمان بالملائكة"
    },
    {
      "id": "s2-deen-1-5",
      "file": "s2-deen-1-5.js",
      "unit": "الوحدة الثانية",
      "title": "التربية الدينية الإسلامية – الوحدة الثانية: الإسراء والمعراج"
    },
    {
      "id": "s2-deen-1-6",
      "file": "s2-deen-1-6.js",
      "unit": "الوحدة الثانية",
      "title": "التربية الدينية الإسلامية – الوحدة الثانية: صلاة الكسوف والخسوف"
    },
    {
      "id": "s2-deen-1-7",
      "file": "s2-deen-1-7.js",
      "unit": "الوحدة الثالثة",
      "title": "التربية الدينية الإسلامية – الوحدة الثالثة: الإيمان بالقرآن الكريم"
    },
    {
      "id": "s2-deen-1-8",
      "file": "s2-deen-1-8.js",
      "unit": "الوحدة الثالثة",
      "title": "التربية الدينية الإسلامية – الوحدة الثالثة: صلاة الجماعة"
    },
    {
      "id": "s2-deen-1-9",
      "file": "s2-deen-1-9.js",
      "unit": "الوحدة الثالثة",
      "title": "التربية الدينية الإسلامية – الوحدة الثالثة: التخطيط للهجرة"
    }
  ];
  LESSONS["s2/religion"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "religion");
  if (!sub) { sub = { id: "religion", name: "التربية الدينية الإسلامية", icon: "🕌", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "التربية الدينية الإسلامية"; sub.icon = "🕌";
  sub.lessons = rows;
  sub.note = "الترم الأول فقط (صفحات ٦-٦١، الوحدات الأولى إلى الثالثة) — من صفحة ٦٢ الترم الثاني وخارج النطاق.";
})();

// ثانية ثانوي (عام) — الرياضيات البحتة، الترم الأول (19 درسًا)
(function () {
  const rows = [
    {
      "id": "s2-pure-1-1",
      "file": "s2-pure-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "الرياضيات البحتة – الوحدة الأولى: الدوال الحقيقية"
    },
    {
      "id": "s2-pure-1-2",
      "file": "s2-pure-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "الرياضيات البحتة – الوحدة الأولى: بعض خواص الدوال"
    },
    {
      "id": "s2-pure-1-3",
      "file": "s2-pure-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "الرياضيات البحتة – الوحدة الأولى: اطراد الدوال"
    },
    {
      "id": "s2-pure-1-4",
      "file": "s2-pure-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "الرياضيات البحتة – الوحدة الأولى: التمثيل البياني للدوال والتحويلات الهندسية"
    },
    {
      "id": "s2-pure-1-5",
      "file": "s2-pure-1-5.js",
      "unit": "الوحدة الأولى",
      "title": "الرياضيات البحتة – الوحدة الأولى: حل معادلات ومتباينات القيمة المطلقة"
    },
    {
      "id": "s2-pure-2-1",
      "file": "s2-pure-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "الرياضيات البحتة – الوحدة الثانية: الأسس الكسرية"
    },
    {
      "id": "s2-pure-2-2",
      "file": "s2-pure-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "الرياضيات البحتة – الوحدة الثانية: الدالة الأسية وتطبيقاتها"
    },
    {
      "id": "s2-pure-2-3",
      "file": "s2-pure-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "الرياضيات البحتة – الوحدة الثانية: المعادلات الأسية"
    },
    {
      "id": "s2-pure-2-4",
      "file": "s2-pure-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "الرياضيات البحتة – الوحدة الثانية: الدالة العكسية"
    },
    {
      "id": "s2-pure-2-5",
      "file": "s2-pure-2-5.js",
      "unit": "الوحدة الثانية",
      "title": "الرياضيات البحتة – الوحدة الثانية: الدالة اللوغاريتمية وتمثيلها البياني"
    },
    {
      "id": "s2-pure-2-6",
      "file": "s2-pure-2-6.js",
      "unit": "الوحدة الثانية",
      "title": "الرياضيات البحتة – الوحدة الثانية: بعض خواص اللوغاريتمات"
    },
    {
      "id": "s2-pure-3-1",
      "file": "s2-pure-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "الرياضيات البحتة – الوحدة الثالثة: مقدمة في النهايات"
    },
    {
      "id": "s2-pure-3-2",
      "file": "s2-pure-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "الرياضيات البحتة – الوحدة الثالثة: إيجاد نهاية الدالة جبريًّا"
    },
    {
      "id": "s2-pure-3-3",
      "file": "s2-pure-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "الرياضيات البحتة – الوحدة الثالثة: نهاية دالة عند اللانهاية"
    },
    {
      "id": "s2-pure-3-4",
      "file": "s2-pure-3-4.js",
      "unit": "الوحدة الثالثة",
      "title": "الرياضيات البحتة – الوحدة الثالثة: نهايات الدوال المثلثية"
    },
    {
      "id": "s2-pure-3-5",
      "file": "s2-pure-3-5.js",
      "unit": "الوحدة الثالثة",
      "title": "الرياضيات البحتة – الوحدة الثالثة: بحث وجود نهاية للدالة عند نقطة"
    },
    {
      "id": "s2-pure-3-6",
      "file": "s2-pure-3-6.js",
      "unit": "الوحدة الثالثة",
      "title": "الرياضيات البحتة – الوحدة الثالثة: الاتصال"
    },
    {
      "id": "s2-pure-4-1",
      "file": "s2-pure-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "الرياضيات البحتة – الوحدة الرابعة: قانون (قاعدة) الجيب"
    },
    {
      "id": "s2-pure-4-2",
      "file": "s2-pure-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "الرياضيات البحتة – الوحدة الرابعة: قانون (قاعدة) جيب التمام"
    }
  ];
  LESSONS["s2/math"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "math");
  if (!sub) { sub = { id: "math", name: "الرياضيات البحتة", icon: "➗", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "الرياضيات البحتة"; sub.icon = "➗";
  sub.lessons = rows;
  sub.note = "الترم الأول. أرقام الصفحات في الدروس ماشية على متن الكتاب: فهرس الكتاب بيقول إن ٤-١ في صفحة ١٢٠، لكن الوحدة الرابعة فعلًا بتبدأ في ١٢٨، والدرس ماشي على ١٢٨.";
})();

// ثانية ثانوي (عام) — تطبيقات الرياضيات، الترم الأول (11 درسًا)
(function () {
  const rows = [
    {
      "id": "s2-app-1-1",
      "file": "s2-app-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "تطبيقات الرياضيات – الوحدة الأولى: القوى"
    },
    {
      "id": "s2-app-1-2",
      "file": "s2-app-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "تطبيقات الرياضيات – الوحدة الأولى: تحليل القوى"
    },
    {
      "id": "s2-app-1-3",
      "file": "s2-app-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "تطبيقات الرياضيات – الوحدة الأولى: محصلة عدة قوى مستوية متلاقية في نقطة"
    },
    {
      "id": "s2-app-1-4",
      "file": "s2-app-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "تطبيقات الرياضيات – الوحدة الأولى: اتزان جسم جاسئ تحت تأثير مجموعة من القوى"
    },
    {
      "id": "s2-app-1-5",
      "file": "s2-app-1-5.js",
      "unit": "الوحدة الأولى",
      "title": "تطبيقات الرياضيات – الوحدة الأولى: اتزان جسم على مستوٍ أفقي خشن"
    },
    {
      "id": "s2-app-1-6",
      "file": "s2-app-1-6.js",
      "unit": "الوحدة الأولى",
      "title": "تطبيقات الرياضيات – الوحدة الأولى: اتزان جسم على مستوٍ مائل خشن"
    },
    {
      "id": "s2-app-2-1",
      "file": "s2-app-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "تطبيقات الرياضيات – الوحدة الثانية: المستقيمات والمستويات في الفراغ"
    },
    {
      "id": "s2-app-2-2",
      "file": "s2-app-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "تطبيقات الرياضيات – الوحدة الثانية: الهرم والمخروط"
    },
    {
      "id": "s2-app-2-3",
      "file": "s2-app-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "تطبيقات الرياضيات – الوحدة الثانية: المساحة الكلية لكل من الهرم والمخروط"
    },
    {
      "id": "s2-app-2-4",
      "file": "s2-app-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "تطبيقات الرياضيات – الوحدة الثانية: حجم الهرم والمخروط القائم"
    },
    {
      "id": "s2-app-2-5",
      "file": "s2-app-2-5.js",
      "unit": "الوحدة الثانية",
      "title": "تطبيقات الرياضيات – الوحدة الثانية: معادلة الدائرة"
    }
  ];
  LESSONS["s2/applied_math"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "applied_math");
  if (!sub) { sub = { id: "applied_math", name: "تطبيقات الرياضيات", icon: "📐", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "تطبيقات الرياضيات"; sub.icon = "📐";
  sub.lessons = rows;
  sub.note = "الترم الأول. الوحدة الأولى استاتيكا، والثانية هندسة فراغية وقياس.";
  const mi = s2.subjects.findIndex(x => x.id === "math");
  const ai = s2.subjects.findIndex(x => x.id === "applied_math");
  if (mi >= 0 && ai > mi + 1) { const [c] = s2.subjects.splice(ai, 1); s2.subjects.splice(mi + 1, 0, c); }
})();

// ===== s2 general maths (arts-side book) =====
(function(){
  const rows = [
    {
      "id": "s2-gen-1-1",
      "file": "s2-gen-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "رياضيات عامة – الوحدة الأولى: الدوال الحقيقية"
    },
    {
      "id": "s2-gen-1-2",
      "file": "s2-gen-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "رياضيات عامة – الوحدة الأولى: اطراد الدوال"
    },
    {
      "id": "s2-gen-1-3",
      "file": "s2-gen-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "رياضيات عامة – الوحدة الأولى: الدوال الزوجية والدوال الفردية"
    },
    {
      "id": "s2-gen-1-4",
      "file": "s2-gen-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "رياضيات عامة – الوحدة الأولى: التمثيل البياني للدوال والتحويلات الهندسية"
    },
    {
      "id": "s2-gen-1-5",
      "file": "s2-gen-1-5.js",
      "unit": "الوحدة الأولى",
      "title": "رياضيات عامة – الوحدة الأولى: حل معادلات ومتباينات القيمة المطلقة"
    },
    {
      "id": "s2-gen-2-1",
      "file": "s2-gen-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "رياضيات عامة – الوحدة الثانية: الأسس الكسرية"
    },
    {
      "id": "s2-gen-2-2",
      "file": "s2-gen-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "رياضيات عامة – الوحدة الثانية: الدالة الأسية وتطبيقاتها"
    },
    {
      "id": "s2-gen-2-3",
      "file": "s2-gen-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "رياضيات عامة – الوحدة الثانية: حل المعادلات الأسية"
    },
    {
      "id": "s2-gen-2-4",
      "file": "s2-gen-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "رياضيات عامة – الوحدة الثانية: الدالة اللوغاريتمية وتمثيلها البياني"
    },
    {
      "id": "s2-gen-2-5",
      "file": "s2-gen-2-5.js",
      "unit": "الوحدة الثانية",
      "title": "رياضيات عامة – الوحدة الثانية: بعض خواص اللوغاريتمات"
    },
    {
      "id": "s2-gen-3-1",
      "file": "s2-gen-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "رياضيات عامة – الوحدة الثالثة: مقدمة في النهايات"
    },
    {
      "id": "s2-gen-3-2",
      "file": "s2-gen-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "رياضيات عامة – الوحدة الثالثة: إيجاد نهاية الدالة جبريًا"
    },
    {
      "id": "s2-gen-3-3",
      "file": "s2-gen-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "رياضيات عامة – الوحدة الثالثة: نهاية دالة عند اللانهاية"
    },
    {
      "id": "s2-gen-4-1",
      "file": "s2-gen-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "رياضيات عامة – الوحدة الرابعة: قانون (قاعدة) الجيب"
    },
    {
      "id": "s2-gen-4-2",
      "file": "s2-gen-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "رياضيات عامة – الوحدة الرابعة: قانون (قاعدة) جيب التمام"
    }
  ];
  LESSONS["s2/general_math"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "general_math");
  if (!sub) { sub = { id: "general_math", name: "رياضيات عامة", icon: "📈", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "رياضيات عامة"; sub.icon = "📈";
  sub.lessons = rows;
  sub.note = "الوحدات: الأولى الدوال، والثانية الأسس والدوال الأسية واللوغاريتمات، والثالثة النهايات، والرابعة قانونا الجيب وجيب التمام.";
  const ai = s2.subjects.findIndex(x => x.id === "applied_math");
  const gi = s2.subjects.findIndex(x => x.id === "general_math");
  if (ai >= 0 && gi > ai + 1) { const [c] = s2.subjects.splice(gi, 1); s2.subjects.splice(ai + 1, 0, c); }
})();

// ===== s2 physics =====
(function(){
  const rows = [
    {
      "id": "s2-phy-1-1",
      "file": "s2-phy-1-1.js",
      "unit": "الفصل الأول",
      "title": "فيزياء – الفصل الأول: القياس الفيزيائي (الكميات ووحدات القياس)"
    },
    {
      "id": "s2-phy-1-2",
      "file": "s2-phy-1-2.js",
      "unit": "الفصل الأول",
      "title": "فيزياء – الفصل الأول: معايير الكتلة والزمن وصيغة الأبعاد"
    },
    {
      "id": "s2-phy-1-3",
      "file": "s2-phy-1-3.js",
      "unit": "الفصل الأول",
      "title": "فيزياء – الفصل الأول: مضاعفات الوحدات وخطأ القياس"
    },
    {
      "id": "s2-phy-2-1",
      "file": "s2-phy-2-1.js",
      "unit": "الفصل الثاني",
      "title": "فيزياء – الفصل الثاني: الحركة في خط مستقيم (السرعة وأنواعها)"
    },
    {
      "id": "s2-phy-2-2",
      "file": "s2-phy-2-2.js",
      "unit": "الفصل الثاني",
      "title": "فيزياء – الفصل الثاني: العجلة وأنواعها"
    },
    {
      "id": "s2-phy-3-1",
      "file": "s2-phy-3-1.js",
      "unit": "الفصل الثالث",
      "title": "فيزياء – الفصل الثالث: قانونا نيوتن الأول والثاني"
    },
    {
      "id": "s2-phy-3-2",
      "file": "s2-phy-3-2.js",
      "unit": "الفصل الثالث",
      "title": "فيزياء – الفصل الثالث: قانون نيوتن الثالث وتطبيقاته"
    },
    {
      "id": "s2-phy-4-1",
      "file": "s2-phy-4-1.js",
      "unit": "الفصل الرابع",
      "title": "فيزياء – الفصل الرابع: الكثافة والكثافة النسبية"
    },
    {
      "id": "s2-phy-4-2",
      "file": "s2-phy-4-2.js",
      "unit": "الفصل الرابع",
      "title": "فيزياء – الفصل الرابع: سريان الموائع ومعادلة الاستمرارية"
    },
    {
      "id": "s2-phy-4-3",
      "file": "s2-phy-4-3.js",
      "unit": "الفصل الرابع",
      "title": "فيزياء – الفصل الرابع: اللزوجة ومعامل اللزوجة"
    },
    {
      "id": "s2-phy-4-4",
      "file": "s2-phy-4-4.js",
      "unit": "الفصل الرابع",
      "title": "فيزياء – الفصل الرابع: تطبيقات اللزوجة وملخص الفصل"
    },
    {
      "id": "s2-phy-5-1",
      "file": "s2-phy-5-1.js",
      "unit": "الفصل الخامس",
      "title": "فيزياء – الفصل الخامس: الضغط وضغط السائل الساكن"
    },
    {
      "id": "s2-phy-5-2",
      "file": "s2-phy-5-2.js",
      "unit": "الفصل الخامس",
      "title": "فيزياء – الفصل الخامس: الضغط الجوي والبارومتر والمانومتر"
    },
    {
      "id": "s2-phy-5-3",
      "file": "s2-phy-5-3.js",
      "unit": "الفصل الخامس",
      "title": "فيزياء – الفصل الخامس: قاعدة باسكال والمكبس الهيدروليكي"
    },
    {
      "id": "s2-phy-6-1",
      "file": "s2-phy-6-1.js",
      "unit": "الفصل السادس",
      "title": "فيزياء – الفصل السادس: الحركة البراونية والمسافات البينية"
    },
    {
      "id": "s2-phy-6-2",
      "file": "s2-phy-6-2.js",
      "unit": "الفصل السادس",
      "title": "فيزياء – الفصل السادس: قانون بويل"
    },
    {
      "id": "s2-phy-6-3",
      "file": "s2-phy-6-3.js",
      "unit": "الفصل السادس",
      "title": "فيزياء – الفصل السادس: قانون شارل ومعامل التمدد الحجمي"
    },
    {
      "id": "s2-phy-6-4",
      "file": "s2-phy-6-4.js",
      "unit": "الفصل السادس",
      "title": "فيزياء – الفصل السادس: قانون الضغط (جاي لوساك)"
    },
    {
      "id": "s2-phy-6-5",
      "file": "s2-phy-6-5.js",
      "unit": "الفصل السادس",
      "title": "فيزياء – الفصل السادس: الصفر المطلق والقانون العام للغازات"
    },
    {
      "id": "s2-phy-6-6",
      "file": "s2-phy-6-6.js",
      "unit": "الفصل السادس",
      "title": "فيزياء – الفصل السادس: مسائل محلولة وملخص الفصل وأسئلته"
    }
  ];
  LESSONS["s2/physics"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "physics");
  if (!sub) { sub = { id: "physics", name: "الفيزياء", icon: "⚡", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "الفيزياء"; sub.icon = "⚡";
  sub.lessons = rows;
  sub.note = "الفصول: الأول القياس الفيزيائي، والثاني الحركة في خط مستقيم، والثالث قوانين نيوتن، والرابع الموائع واللزوجة، والخامس الضغط، والسادس خواص الغازات وقوانينها.";
  const gi = s2.subjects.findIndex(x => x.id === "general_math");
  const pi = s2.subjects.findIndex(x => x.id === "physics");
  if (gi >= 0 && pi > gi + 1) { const [c] = s2.subjects.splice(pi, 1); s2.subjects.splice(gi + 1, 0, c); }
})();

// ===== s2 chemistry =====
(function(){
  const rows = [
    {
      "id": "s2-chem-1-1",
      "file": "s2-chem-1-1.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: المول وعدد أفوجادرو والكتلة المولية"
    },
    {
      "id": "s2-chem-1-2",
      "file": "s2-chem-1-2.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: الحجم المولي للغازات وفرض أفوجادرو"
    },
    {
      "id": "s2-chem-1-3",
      "file": "s2-chem-1-3.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: الحساب الكيميائي من المعادلة الموزونة"
    },
    {
      "id": "s2-chem-1-4",
      "file": "s2-chem-1-4.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: العامل المحدد للتفاعل"
    },
    {
      "id": "s2-chem-1-5",
      "file": "s2-chem-1-5.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: الصيغة الأولية والصيغة الجزيئية"
    },
    {
      "id": "s2-chem-1-6",
      "file": "s2-chem-1-6.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: المولارية وتخفيف المحاليل"
    },
    {
      "id": "s2-chem-1-7",
      "file": "s2-chem-1-7.js",
      "unit": "الباب الأول",
      "title": "كيمياء – الباب الأول: تقويم الباب وتدريبات شاملة"
    },
    {
      "id": "s2-chem-2-1",
      "file": "s2-chem-2-1.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: محاولات العلماء ونموذج طومسون"
    },
    {
      "id": "s2-chem-2-2",
      "file": "s2-chem-2-2.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: تجربة رذرفورد ونموذجه للذرة"
    },
    {
      "id": "s2-chem-2-3",
      "file": "s2-chem-2-3.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: طيف الانبعاث الخطي للذرات"
    },
    {
      "id": "s2-chem-2-4",
      "file": "s2-chem-2-4.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: نموذج بور وفروضه"
    },
    {
      "id": "s2-chem-2-5",
      "file": "s2-chem-2-5.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: قصور نموذج بور وأسس النظرية الذرية الحديثة"
    },
    {
      "id": "s2-chem-2-6",
      "file": "s2-chem-2-6.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: السحابة الإلكترونية والأوربيتال وعدد الكم الرئيسي"
    },
    {
      "id": "s2-chem-2-7",
      "file": "s2-chem-2-7.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: أعداد الكم الثانوي والمغناطيسي والمغزلي"
    },
    {
      "id": "s2-chem-2-8",
      "file": "s2-chem-2-8.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: قواعد التوزيع الإلكتروني"
    },
    {
      "id": "s2-chem-2-9",
      "file": "s2-chem-2-9.js",
      "unit": "الباب الثاني",
      "title": "كيمياء – الباب الثاني: تقويم الباب الثاني"
    }
  ];
  LESSONS["s2/chemistry"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "chemistry");
  if (!sub) { sub = { id: "chemistry", name: "الكيمياء", icon: "⚗️", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "الكيمياء"; sub.icon = "⚗️";
  sub.lessons = rows;
  sub.note = "البابان: الأول الحساب الكيميائي (المول والمحاليل)، والثاني التركيب الذري وأطياف الانبعاث.";
  const pi = s2.subjects.findIndex(x => x.id === "physics");
  const ci = s2.subjects.findIndex(x => x.id === "chemistry");
  if (pi >= 0 && ci > pi + 1) { const [c] = s2.subjects.splice(ci, 1); s2.subjects.splice(pi + 1, 0, c); }
})();

// ===== s2 history =====
(function(){
  const rows = [
    {
      "id": "s2-hist-1-1",
      "file": "s2-hist-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "تاريخ – الوحدة الأولى: حضارات شبه الجزيرة العربية قبيل ظهور الإسلام"
    },
    {
      "id": "s2-hist-1-2",
      "file": "s2-hist-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "تاريخ – الوحدة الأولى: ظهور الإسلام"
    },
    {
      "id": "s2-hist-1-3",
      "file": "s2-hist-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "تاريخ – الوحدة الأولى: دعائم بناء الدولة الإسلامية"
    },
    {
      "id": "s2-hist-1-4",
      "file": "s2-hist-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "تاريخ – الوحدة الأولى: الأخطار التي واجهت الدولة الإسلامية في المدينة"
    },
    {
      "id": "s2-hist-2-1",
      "file": "s2-hist-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "تاريخ – الوحدة الثانية: الدولة الإسلامية عقب وفاة النبي ﷺ"
    },
    {
      "id": "s2-hist-2-2",
      "file": "s2-hist-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "تاريخ – الوحدة الثانية: الفتوحات في عصر الخلفاء الراشدين"
    },
    {
      "id": "s2-hist-2-3",
      "file": "s2-hist-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "تاريخ – الوحدة الثانية: الفتوحات في عصر الدولة الأموية"
    },
    {
      "id": "s2-hist-2-4",
      "file": "s2-hist-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "تاريخ – الوحدة الثانية: الفتوحات في عصر الدولة العباسية"
    },
    {
      "id": "s2-hist-3-1",
      "file": "s2-hist-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "تاريخ – الوحدة الثالثة: مصر من الفتح الإسلامي حتى قيام الدول المستقلة"
    },
    {
      "id": "s2-hist-3-2",
      "file": "s2-hist-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "تاريخ – الوحدة الثالثة: مصر في عصري الطولونيين والإخشيديين"
    },
    {
      "id": "s2-hist-3-3",
      "file": "s2-hist-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "تاريخ – الوحدة الثالثة: مصر في عصر الفاطميين"
    },
    {
      "id": "s2-hist-3-4",
      "file": "s2-hist-3-4.js",
      "unit": "الوحدة الثالثة",
      "title": "تاريخ – الوحدة الثالثة: مصر في عصري الأيوبيين والمماليك"
    },
    {
      "id": "s2-hist-4-1",
      "file": "s2-hist-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "تاريخ – الوحدة الرابعة: النظام السياسي والإداري"
    },
    {
      "id": "s2-hist-4-2",
      "file": "s2-hist-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "تاريخ – الوحدة الرابعة: النظام المالي في الإسلام"
    },
    {
      "id": "s2-hist-4-3",
      "file": "s2-hist-4-3.js",
      "unit": "الوحدة الرابعة",
      "title": "تاريخ – الوحدة الرابعة: الحياة الاقتصادية والاجتماعية"
    },
    {
      "id": "s2-hist-4-4",
      "file": "s2-hist-4-4.js",
      "unit": "الوحدة الرابعة",
      "title": "تاريخ – الوحدة الرابعة: الحياة العلمية وفنون العمارة"
    }
  ];
  LESSONS["s2/history"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "history");
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = rows;
  sub.note = "أربع وحدات: الأولى ظهور الإسلام وبناء الدولة، والثانية الفتوحات الإسلامية، والثالثة مصر الإسلامية، والرابعة النظم والحياة في الحضارة الإسلامية.";
})();

// ===== s2 geography =====
(function(){
  const rows = [
    {
      "id": "s2-geo-1-1",
      "file": "s2-geo-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "جغرافيا التنمية – الوحدة الأولى: جغرافية التنمية ومجالاتها"
    },
    {
      "id": "s2-geo-1-2",
      "file": "s2-geo-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "جغرافيا التنمية – الوحدة الأولى: التقنيات الحديثة ودورها في جغرافية التنمية"
    },
    {
      "id": "s2-geo-2-1",
      "file": "s2-geo-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "جغرافيا التنمية – الوحدة الثانية: البيئة نظامها ومواردها"
    },
    {
      "id": "s2-geo-2-2",
      "file": "s2-geo-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "جغرافيا التنمية – الوحدة الثانية: الموارد المائية وأساليب إدارتها"
    },
    {
      "id": "s2-geo-2-3",
      "file": "s2-geo-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "جغرافيا التنمية – الوحدة الثانية: الموارد المعدنية ومصادر الطاقة وأساليب إدارتها"
    },
    {
      "id": "s2-geo-3-1",
      "file": "s2-geo-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "جغرافيا التنمية – الوحدة الثالثة: ماهية التنمية الاقتصادية"
    },
    {
      "id": "s2-geo-3-2",
      "file": "s2-geo-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "جغرافيا التنمية – الوحدة الثالثة: التنمية الزراعية والحيوانية"
    },
    {
      "id": "s2-geo-3-3",
      "file": "s2-geo-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "جغرافيا التنمية – الوحدة الثالثة: التنمية الصناعية"
    },
    {
      "id": "s2-geo-3-4",
      "file": "s2-geo-3-4.js",
      "unit": "الوحدة الثالثة",
      "title": "جغرافيا التنمية – الوحدة الثالثة: التنمية السياحية"
    },
    {
      "id": "s2-geo-4-1",
      "file": "s2-geo-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "جغرافيا التنمية – الوحدة الرابعة: ماهية التنمية البشرية"
    },
    {
      "id": "s2-geo-4-2",
      "file": "s2-geo-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "جغرافيا التنمية – الوحدة الرابعة: مؤشرات التنمية البشرية"
    },
    {
      "id": "s2-geo-4-3",
      "file": "s2-geo-4-3.js",
      "unit": "الوحدة الرابعة",
      "title": "جغرافيا التنمية – الوحدة الرابعة: نماذج تنموية رائدة"
    },
    {
      "id": "s2-geo-4-4",
      "file": "s2-geo-4-4.js",
      "unit": "الوحدة الرابعة",
      "title": "جغرافيا التنمية – الوحدة الرابعة: مستقبل التنمية في وطننا العربي"
    }
  ];
  LESSONS["s2/geography"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "geography");
  if (!sub) { sub = { id: "geography", name: "جغرافيا التنمية", icon: "🌍", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "جغرافيا التنمية"; sub.icon = "🌍";
  sub.lessons = rows;
  sub.note = "أربع وحدات: جغرافية التنمية ومجالاتها، والبيئة ومواردها، والتنمية الاقتصادية (زراعية وصناعية وسياحية)، والتنمية البشرية ومستقبل التنمية في وطننا العربي.";
  const ri = s2.subjects.findIndex(x => x.id === "religion");
  const gi = s2.subjects.findIndex(x => x.id === "geography");
  if (ri >= 0 && gi > ri) { const [c] = s2.subjects.splice(gi, 1); s2.subjects.splice(ri, 0, c); }
})();

// ===== s2 psychology and sociology =====
(function(){
  const rows = [
    {
      "id": "s2-psy-1-1",
      "file": "s2-psy-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "علم النفس والاجتماع – الوحدة الأولى: نشأة علم النفس وتطوره"
    },
    {
      "id": "s2-psy-1-2",
      "file": "s2-psy-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "علم النفس والاجتماع – الوحدة الأولى: تعريف علم النفس وأهدافه"
    },
    {
      "id": "s2-psy-1-3",
      "file": "s2-psy-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "علم النفس والاجتماع – الوحدة الأولى: مجالات علم النفس وفروعه"
    },
    {
      "id": "s2-psy-1-4",
      "file": "s2-psy-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "علم النفس والاجتماع – الوحدة الأولى: مناهج البحث في علم النفس"
    },
    {
      "id": "s2-psy-2-1",
      "file": "s2-psy-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "علم النفس والاجتماع – الوحدة الثانية: دوافع السلوك الإنساني"
    },
    {
      "id": "s2-psy-2-2",
      "file": "s2-psy-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "علم النفس والاجتماع – الوحدة الثانية: الانفعالات"
    },
    {
      "id": "s2-psy-2-3",
      "file": "s2-psy-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "علم النفس والاجتماع – الوحدة الثانية: أساليب التوافق"
    },
    {
      "id": "s2-psy-2-4",
      "file": "s2-psy-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "علم النفس والاجتماع – الوحدة الثانية: أساليب حل الصراعات ومواجهة الإحباطات"
    },
    {
      "id": "s2-psy-3-1",
      "file": "s2-psy-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "علم النفس والاجتماع – الوحدة الثالثة: الإحساس"
    },
    {
      "id": "s2-psy-3-2",
      "file": "s2-psy-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "علم النفس والاجتماع – الوحدة الثالثة: الانتباه"
    },
    {
      "id": "s2-psy-3-3",
      "file": "s2-psy-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "علم النفس والاجتماع – الوحدة الثالثة: الإدراك"
    },
    {
      "id": "s2-psy-3-4",
      "file": "s2-psy-3-4.js",
      "unit": "الوحدة الثالثة",
      "title": "علم النفس والاجتماع – الوحدة الثالثة: الذاكرة"
    },
    {
      "id": "s2-psy-3-5",
      "file": "s2-psy-3-5.js",
      "unit": "الوحدة الثالثة",
      "title": "علم النفس والاجتماع – الوحدة الثالثة: التفكير"
    },
    {
      "id": "s2-psy-4-1",
      "file": "s2-psy-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "علم النفس والاجتماع – الوحدة الرابعة: نظريات التعلم وتطبيقاتها التربوية"
    },
    {
      "id": "s2-psy-4-2",
      "file": "s2-psy-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "علم النفس والاجتماع – الوحدة الرابعة: مبادئ التعلم الجيد وأسس الاستذكار الفعال"
    },
    {
      "id": "s2-soc-1-1",
      "file": "s2-soc-1-1.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: تعريف علم الاجتماع وأهمية دراسته"
    },
    {
      "id": "s2-soc-1-2",
      "file": "s2-soc-1-2.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: الرواد المؤسسون"
    },
    {
      "id": "s2-soc-1-3",
      "file": "s2-soc-1-3.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: مناهج البحث في علم الاجتماع"
    },
    {
      "id": "s2-soc-1-4",
      "file": "s2-soc-1-4.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: فروع علم الاجتماع"
    },
    {
      "id": "s2-soc-2-1",
      "file": "s2-soc-2-1.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: البناء الاجتماعي"
    },
    {
      "id": "s2-soc-2-2",
      "file": "s2-soc-2-2.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: الجماعات الاجتماعية"
    },
    {
      "id": "s2-soc-2-3",
      "file": "s2-soc-2-3.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: النظم الاجتماعية"
    },
    {
      "id": "s2-soc-2-4",
      "file": "s2-soc-2-4.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: التغير الاجتماعي"
    },
    {
      "id": "s2-soc-2-5",
      "file": "s2-soc-2-5.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: التنشئة الاجتماعية"
    },
    {
      "id": "s2-soc-2-6",
      "file": "s2-soc-2-6.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: الضبط الاجتماعي"
    },
    {
      "id": "s2-soc-3-1",
      "file": "s2-soc-3-1.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: مفهوم الثقافة"
    },
    {
      "id": "s2-soc-3-2",
      "file": "s2-soc-3-2.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: ثقافة العمل التطوعي"
    },
    {
      "id": "s2-soc-3-3",
      "file": "s2-soc-3-3.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: ثقافة العمل الحر"
    },
    {
      "id": "s2-soc-4-1",
      "file": "s2-soc-4-1.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: العولمة"
    },
    {
      "id": "s2-soc-4-2",
      "file": "s2-soc-4-2.js",
      "unit": "قسم علم الاجتماع",
      "title": "علم النفس والاجتماع – قسم علم الاجتماع: المشكلات الاجتماعية"
    }
  ];
  LESSONS["s2/psychology"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "psychology");
  if (!sub) { sub = { id: "psychology", name: "علم النفس والاجتماع", icon: "👥", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "علم النفس والاجتماع"; sub.icon = "👥";
  sub.lessons = rows;
  sub.note = "كتاب واحد بقسمين: قسم علم النفس (أربع وحدات: النشأة والمناهج، الدوافع والانفعالات والتوافق، العمليات المعرفية، التعلم)، وقسم علم الاجتماع (تعريفه ورواده ومناهجه وبناؤه ونظمه وتغيره وثقافته ومشكلاته).";
  const ri = s2.subjects.findIndex(x => x.id === "religion");
  const pi = s2.subjects.findIndex(x => x.id === "psychology");
  if (ri >= 0 && pi > ri) { const [c] = s2.subjects.splice(pi, 1); s2.subjects.splice(ri, 0, c); }
})();

// ===== s2 citizenship and human rights =====
(function(){
  const rows = [
    {
      "id": "s2-cit-1-1",
      "file": "s2-cit-1-1.js",
      "unit": "الفصل الأول",
      "title": "المواطنة وحقوق الإنسان – الفصل الأول: عناصر الدولة ومقومات الدولة المدنية"
    },
    {
      "id": "s2-cit-1-2",
      "file": "s2-cit-1-2.js",
      "unit": "الفصل الأول",
      "title": "المواطنة وحقوق الإنسان – الفصل الأول: المواطنة: المكونات والشروط والأبعاد"
    },
    {
      "id": "s2-cit-1-3",
      "file": "s2-cit-1-3.js",
      "unit": "الفصل الأول",
      "title": "المواطنة وحقوق الإنسان – الفصل الأول: واجبات المواطن وحقوقه ومؤسسات تنمية المواطنة"
    },
    {
      "id": "s2-cit-1-4",
      "file": "s2-cit-1-4.js",
      "unit": "الفصل الأول",
      "title": "المواطنة وحقوق الإنسان – الفصل الأول: المواطنة الرقمية: المفهوم والخصائص والصفات والمهارات"
    },
    {
      "id": "s2-cit-1-5",
      "file": "s2-cit-1-5.js",
      "unit": "الفصل الأول",
      "title": "المواطنة وحقوق الإنسان – الفصل الأول: دور الدولة في التحول الرقمي"
    },
    {
      "id": "s2-cit-2-1",
      "file": "s2-cit-2-1.js",
      "unit": "الفصل الثاني",
      "title": "المواطنة وحقوق الإنسان – الفصل الثاني: حقوق الإنسان: المفهوم والمصادر والتصنيف"
    },
    {
      "id": "s2-cit-2-2",
      "file": "s2-cit-2-2.js",
      "unit": "الفصل الثاني",
      "title": "المواطنة وحقوق الإنسان – الفصل الثاني: الحقوق الاقتصادية والاجتماعية وحقوق التضامن والمواثيق الدولية"
    },
    {
      "id": "s2-cit-2-3",
      "file": "s2-cit-2-3.js",
      "unit": "الفصل الثاني",
      "title": "المواطنة وحقوق الإنسان – الفصل الثاني: حقوق الإنسان في المجتمع المصري والمجلس القومي والمنظمات غير الحكومية"
    },
    {
      "id": "s2-cit-3-1",
      "file": "s2-cit-3-1.js",
      "unit": "الفصل الثالث",
      "title": "المواطنة وحقوق الإنسان – الفصل الثالث: مكانة المرأة المصرية عبر التاريخ ودور المجتمع في النهوض بها"
    },
    {
      "id": "s2-cit-3-2",
      "file": "s2-cit-3-2.js",
      "unit": "الفصل الثالث",
      "title": "المواطنة وحقوق الإنسان – الفصل الثالث: المرأة في الاتفاقيات الدولية والمجلس القومي ونماذج نسائية رائدة"
    },
    {
      "id": "s2-cit-4-1",
      "file": "s2-cit-4-1.js",
      "unit": "الفصل الرابع",
      "title": "المواطنة وحقوق الإنسان – الفصل الرابع: العمل التطوعي وبناء المجتمع"
    },
    {
      "id": "s2-cit-4-2",
      "file": "s2-cit-4-2.js",
      "unit": "الفصل الرابع",
      "title": "المواطنة وحقوق الإنسان – الفصل الرابع: المجتمع المدني: التعريف والمكونات والوظائف والدور في التنمية"
    }
  ];
  LESSONS["s2/citizenship"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "citizenship");
  if (!sub) { sub = { id: "citizenship", name: "المواطنة وحقوق الإنسان", icon: "🕊️", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "المواطنة وحقوق الإنسان"; sub.icon = "🕊️";
  sub.lessons = rows;
  sub.note = "أربعة فصول: الدولة والمواطنة (ومنها المواطنة الرقمية)، وحقوق الإنسان، والمرأة المصرية، والعمل التطوعي والمجتمع المدني.";
  const ri = s2.subjects.findIndex(x => x.id === "religion");
  const ci = s2.subjects.findIndex(x => x.id === "citizenship");
  if (ri >= 0 && ci > ri) { const [c] = s2.subjects.splice(ci, 1); s2.subjects.splice(ri, 0, c); }
})();

// ===== s2 ICT =====
(function(){
  const rows = [
    {
      "id": "s2-ict-1-1",
      "file": "s2-ict-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الأولى: مدخل معرفي للمشروع: البرامج وصفحات الويب والخادم"
    },
    {
      "id": "s2-ict-1-2",
      "file": "s2-ict-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الأولى: السكريبت ولغات البرمجة و PHP و Apache"
    },
    {
      "id": "s2-ict-1-3",
      "file": "s2-ict-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الأولى: نشر موقع الويب ولغة SQL وخادم MySQL"
    },
    {
      "id": "s2-ict-1-4",
      "file": "s2-ict-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الأولى: حزم تطبيقات الويب والجلسة Session"
    },
    {
      "id": "s2-ict-1-5",
      "file": "s2-ict-1-5.js",
      "unit": "الوحدة الأولى",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الأولى: تخطيط مشروع موقع قاموس مصطلحات الكمبيوتر المصور"
    },
    {
      "id": "s2-ict-2-1",
      "file": "s2-ict-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثانية: تصميم صفحات الموقع"
    },
    {
      "id": "s2-ict-2-2",
      "file": "s2-ict-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثانية: إنشاء قاعدة البيانات والجداول والمفتاح الأساسي"
    },
    {
      "id": "s2-ict-2-3",
      "file": "s2-ict-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثانية: العلاقات بين الجداول وتطبيق MySQL"
    },
    {
      "id": "s2-ict-3-1",
      "file": "s2-ict-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثالثة: إعداد ملفات المشروع و HTML مع PHP"
    },
    {
      "id": "s2-ict-3-2",
      "file": "s2-ict-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثالثة: لغة HTML وبناء صفحات الموقع والقالب"
    },
    {
      "id": "s2-ict-3-3",
      "file": "s2-ict-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثالثة: المتغيرات والثوابت والاتصال بقاعدة البيانات"
    },
    {
      "id": "s2-ict-3-4",
      "file": "s2-ict-3-4.js",
      "unit": "الوحدة الثالثة",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثالثة: المعاملات والجمل الشرطية في لغة PHP"
    },
    {
      "id": "s2-ict-3-5",
      "file": "s2-ict-3-5.js",
      "unit": "الوحدة الثالثة",
      "title": "تكنولوجيا المعلومات والاتصالات – الوحدة الثالثة: صفحة إدخال مصطلح Add_Term.php"
    }
  ];
  LESSONS["s2/ict"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "ict");
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "تكنولوجيا المعلومات والاتصالات"; sub.icon = "💻";
  sub.lessons = rows;
  sub.note = "ثلاث وحدات حول مشروع موقع قاموس مصطلحات الكمبيوتر المصور: مدخل معرفي بالبرامج والخادم ولغات السكريبت، ثم تصميم الصفحات وقاعدة البيانات والعلاقات بين الجداول، ثم إعداد ملفات المشروع و HTML مع PHP والجمل الشرطية وصفحات الإدخال.";
  const ri = s2.subjects.findIndex(x => x.id === "religion");
  const ii = s2.subjects.findIndex(x => x.id === "ict");
  if (ri >= 0 && ii > ri) { const [c] = s2.subjects.splice(ii, 1); s2.subjects.splice(ri, 0, c); }
})();

// ===== s2 English =====
(function(){
  const rows = [
    {
      "id": "s2-eng-sm",
      "file": "s2-eng-sm.js",
      "unit": "Start Smart",
      "title": "اللغة الإنجليزية – Start Smart: مراجعة مهارات القراءة والمفردات والقواعد"
    },
    {
      "id": "s2-eng-1-1",
      "file": "s2-eng-1-1.js",
      "unit": "الوحدة الأولى",
      "title": "اللغة الإنجليزية – الوحدة الأولى: مصر بوابة أفريقيا Egypt: Gateway to Africa"
    },
    {
      "id": "s2-eng-1-2",
      "file": "s2-eng-1-2.js",
      "unit": "الوحدة الأولى",
      "title": "اللغة الإنجليزية – الوحدة الأولى: أصوات من الشراكة Voices from the Partnership"
    },
    {
      "id": "s2-eng-1-3",
      "file": "s2-eng-1-3.js",
      "unit": "الوحدة الأولى",
      "title": "اللغة الإنجليزية – الوحدة الأولى: المضارع المستمر والمضارع المستمر المبني للمجهول"
    },
    {
      "id": "s2-eng-1-4",
      "file": "s2-eng-1-4.js",
      "unit": "الوحدة الأولى",
      "title": "اللغة الإنجليزية – الوحدة الأولى: قصص نجاح في الشراكة الأفريقية Success Stories in African Partnership"
    },
    {
      "id": "s2-eng-1-5",
      "file": "s2-eng-1-5.js",
      "unit": "الوحدة الأولى",
      "title": "اللغة الإنجليزية – الوحدة الأولى: كتابة المقال Essay"
    },
    {
      "id": "s2-eng-2-1",
      "file": "s2-eng-2-1.js",
      "unit": "الوحدة الثانية",
      "title": "اللغة الإنجليزية – الوحدة الثانية: رواد أعمال ملهمون Inspiring Entrepreneurs"
    },
    {
      "id": "s2-eng-2-2",
      "file": "s2-eng-2-2.js",
      "unit": "الوحدة الثانية",
      "title": "اللغة الإنجليزية – الوحدة الثانية: مسابقة عرض المشروعات Startup Pitch Competition"
    },
    {
      "id": "s2-eng-2-3",
      "file": "s2-eng-2-3.js",
      "unit": "الوحدة الثانية",
      "title": "اللغة الإنجليزية – الوحدة الثانية: الماضي التام والماضي التام المبني للمجهول"
    },
    {
      "id": "s2-eng-2-4",
      "file": "s2-eng-2-4.js",
      "unit": "الوحدة الثانية",
      "title": "اللغة الإنجليزية – الوحدة الثانية: أماكن صغيرة بأثر كبير Small Places, Big Impact!"
    },
    {
      "id": "s2-eng-2-5",
      "file": "s2-eng-2-5.js",
      "unit": "الوحدة الثانية",
      "title": "اللغة الإنجليزية – الوحدة الثانية: البريد الإلكتروني الرسمي Business Email"
    },
    {
      "id": "s2-eng-3-1",
      "file": "s2-eng-3-1.js",
      "unit": "الوحدة الثالثة",
      "title": "اللغة الإنجليزية – الوحدة الثالثة: رؤية مصر ٢٠٣٠ Egypt Vision 2030"
    },
    {
      "id": "s2-eng-3-2",
      "file": "s2-eng-3-2.js",
      "unit": "الوحدة الثالثة",
      "title": "اللغة الإنجليزية – الوحدة الثالثة: الطريق إلى رعاية صحية أفضل Egypt's Path to Better Healthcare"
    },
    {
      "id": "s2-eng-3-3",
      "file": "s2-eng-3-3.js",
      "unit": "الوحدة الثالثة",
      "title": "اللغة الإنجليزية – الوحدة الثالثة: الصفة والظرف Adjectives and Adverbs"
    },
    {
      "id": "s2-eng-3-4",
      "file": "s2-eng-3-4.js",
      "unit": "الوحدة الثالثة",
      "title": "اللغة الإنجليزية – الوحدة الثالثة: رؤية مصر للتعليم ٢٠٣٠ Egypt Education Vision 2030"
    },
    {
      "id": "s2-eng-3-5",
      "file": "s2-eng-3-5.js",
      "unit": "الوحدة الثالثة",
      "title": "اللغة الإنجليزية – الوحدة الثالثة: كتابة تدوينة Writing a Blog Post"
    },
    {
      "id": "s2-eng-r1",
      "file": "s2-eng-r1.js",
      "unit": "مراجعة الوحدات ١–٣",
      "title": "اللغة الإنجليزية – مراجعة الوحدات ١–٣ Review 1"
    },
    {
      "id": "s2-eng-4-1",
      "file": "s2-eng-4-1.js",
      "unit": "الوحدة الرابعة",
      "title": "اللغة الإنجليزية – الوحدة الرابعة: نداء للتكيّف A Call for Adaptation"
    },
    {
      "id": "s2-eng-4-2",
      "file": "s2-eng-4-2.js",
      "unit": "الوحدة الرابعة",
      "title": "اللغة الإنجليزية – الوحدة الرابعة: الوعي بالطوارئ Emergency Awareness"
    },
    {
      "id": "s2-eng-4-3",
      "file": "s2-eng-4-3.js",
      "unit": "الوحدة الرابعة",
      "title": "اللغة الإنجليزية – الوحدة الرابعة: المقارنة والتفضيل Comparative and Superlative"
    },
    {
      "id": "s2-eng-4-4",
      "file": "s2-eng-4-4.js",
      "unit": "الوحدة الرابعة",
      "title": "اللغة الإنجليزية – الوحدة الرابعة: الدروس من الماضي Learning from the Past"
    },
    {
      "id": "s2-eng-4-5",
      "file": "s2-eng-4-5.js",
      "unit": "الوحدة الرابعة",
      "title": "اللغة الإنجليزية – الوحدة الرابعة: كتابة تقرير رسمي Reporting Disasters"
    },
    {
      "id": "s2-eng-5-1",
      "file": "s2-eng-5-1.js",
      "unit": "الوحدة الخامسة",
      "title": "اللغة الإنجليزية – الوحدة الخامسة: تشريح الأخبار الكاذبة The Anatomy of Fake News"
    },
    {
      "id": "s2-eng-5-2",
      "file": "s2-eng-5-2.js",
      "unit": "الوحدة الخامسة",
      "title": "اللغة الإنجليزية – الوحدة الخامسة: مناظرة إذاعية Radio Debate"
    },
    {
      "id": "s2-eng-5-3",
      "file": "s2-eng-5-3.js",
      "unit": "الوحدة الخامسة",
      "title": "اللغة الإنجليزية – الوحدة الخامسة: الأسئلة الذيلية Tag Questions"
    },
    {
      "id": "s2-eng-5-4",
      "file": "s2-eng-5-4.js",
      "unit": "الوحدة الخامسة",
      "title": "اللغة الإنجليزية – الوحدة الخامسة: محركو الدمى The Puppet Masters"
    },
    {
      "id": "s2-eng-5-5",
      "file": "s2-eng-5-5.js",
      "unit": "الوحدة الخامسة",
      "title": "اللغة الإنجليزية – الوحدة الخامسة: مقال الرأي My Opinion Essay"
    },
    {
      "id": "s2-eng-6-1",
      "file": "s2-eng-6-1.js",
      "unit": "الوحدة السادسة",
      "title": "اللغة الإنجليزية – الوحدة السادسة: المهارات الناعمة مقابل المهارات الصلبة Soft Skills VS. Hard Skills"
    },
    {
      "id": "s2-eng-6-2",
      "file": "s2-eng-6-2.js",
      "unit": "الوحدة السادسة",
      "title": "اللغة الإنجليزية – الوحدة السادسة: مناظرة إذاعية Radio Debate"
    },
    {
      "id": "s2-eng-6-3",
      "file": "s2-eng-6-3.js",
      "unit": "الوحدة السادسة",
      "title": "اللغة الإنجليزية – الوحدة السادسة: الضمائر الوصلية المحددة وغير المحددة Skills for Work and Life"
    },
    {
      "id": "s2-eng-6-4",
      "file": "s2-eng-6-4.js",
      "unit": "الوحدة السادسة",
      "title": "اللغة الإنجليزية – الوحدة السادسة: إيجاد التوازن بين المهارات Finding the Balance"
    },
    {
      "id": "s2-eng-6-5",
      "file": "s2-eng-6-5.js",
      "unit": "الوحدة السادسة",
      "title": "اللغة الإنجليزية – الوحدة السادسة: المقال الوصفي Descriptive Essay"
    },
    {
      "id": "s2-eng-r2",
      "file": "s2-eng-r2.js",
      "unit": "مراجعة الوحدات ٤–٦",
      "title": "اللغة الإنجليزية – مراجعة الوحدات ٤–٦ Review 2"
    },
    {
      "id": "s2-eng-st1",
      "file": "s2-eng-st1.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: حول العالم في ثمانين يومًا — الفصل الأول: الرجل الغامض في سيفيل رو"
    },
    {
      "id": "s2-eng-st2",
      "file": "s2-eng-st2.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: حول العالم في ثمانين يومًا — الفصل الثاني: التحدي في نادي الإصلاح"
    },
    {
      "id": "s2-eng-st3",
      "file": "s2-eng-st3.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: حول العالم في ثمانين يومًا — الفصل الثالث: عبر المتوسط إلى السويس"
    },
    {
      "id": "s2-eng-st4",
      "file": "s2-eng-st4.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: حول العالم في ثمانين يومًا — الفصل الرابع: عبور الصحراء والقاهرة"
    },
    {
      "id": "s2-eng-st5",
      "file": "s2-eng-st5.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: حول العالم في ثمانين يومًا — الفصل الخامس: المحيط الهندي وبومباي"
    },
    {
      "id": "s2-eng-st6",
      "file": "s2-eng-st6.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: حول العالم في ثمانين يومًا — الفصل السادس: عبر الهند بالقطار"
    },
    {
      "id": "s2-eng-str",
      "file": "s2-eng-str.js",
      "unit": "الوحدة السابعة: القصة",
      "title": "اللغة الإنجليزية – الوحدة السابعة: مراجعة قصة حول العالم في ثمانين يومًا"
    },
    {
      "id": "s2-eng-sl1",
      "file": "s2-eng-sl1.js",
      "unit": "اللغة الثانية",
      "title": "اللغة الإنجليزية (اللغة الثانية) – الوحدة الأولى: الناس والأصدقاء People & Friends"
    },
    {
      "id": "s2-eng-sl2",
      "file": "s2-eng-sl2.js",
      "unit": "اللغة الثانية",
      "title": "اللغة الإنجليزية (اللغة الثانية) – الوحدة الثانية: الأماكن والاتجاهات في مدينتي Places & Directions"
    },
    {
      "id": "s2-eng-sl3",
      "file": "s2-eng-sl3.js",
      "unit": "اللغة الثانية",
      "title": "اللغة الإنجليزية (اللغة الثانية) – الوحدة الثالثة: الروتين اليومي واستخدام التقنية Daily Routine & Technology Use"
    },
    {
      "id": "s2-eng-sl4",
      "file": "s2-eng-sl4.js",
      "unit": "اللغة الثانية",
      "title": "اللغة الإنجليزية (اللغة الثانية) – مراجعة نهائية: الوحدات ١–٣ Final Revision"
    }
  ];
  LESSONS["s2/english"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "english");
  if (!sub) { sub = { id: "english", name: "اللغة الإنجليزية", icon: "🔤", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "اللغة الإنجليزية"; sub.icon = "🔤";
  sub.lessons = rows;
  sub.note = "Start Smart ثم الوحدات من الأولى إلى السادسة مع مراجعتين، ووحدة القصة «حول العالم في ثمانين يومًا» بستة فصول ومراجعة، ثم كتاب اللغة الثانية بثلاث وحدات ومراجعة نهائية.";
  const si = s2.subjects.findIndex(x => x.id === "story");
  const ei = s2.subjects.findIndex(x => x.id === "english");
  if (si >= 0 && ei > si + 1) { const [c] = s2.subjects.splice(ei, 1); s2.subjects.splice(si + 1, 0, c); }
})();

// ===== s2 French =====
(function(){
  const rows = [
    {
      "id": "s2-fr-1-1",
      "file": "s2-fr-1-1.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 1 : Femmes au foyer ?"
    },
    {
      "id": "s2-fr-1-2",
      "file": "s2-fr-1-2.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 2 : Le travail des femmes"
    },
    {
      "id": "s2-fr-1-3",
      "file": "s2-fr-1-3.js",
      "unit": "Unité 1",
      "title": "Unité 1 – Leçon 3 : L'expression de la durée"
    },
    {
      "id": "s2-fr-2-1",
      "file": "s2-fr-2-1.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 1 : Un ordinateur à la maison"
    },
    {
      "id": "s2-fr-2-2",
      "file": "s2-fr-2-2.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 2 : L'impatience et la concession"
    },
    {
      "id": "s2-fr-2-3",
      "file": "s2-fr-2-3.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 3 : Technologie"
    },
    {
      "id": "s2-fr-2-4",
      "file": "s2-fr-2-4.js",
      "unit": "Unité 2",
      "title": "Unité 2 – Leçon 4 : La condition (2) et l'hypothèse"
    },
    {
      "id": "s2-fr-3-1",
      "file": "s2-fr-3-1.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 1 : Lutte antipollution"
    },
    {
      "id": "s2-fr-3-2",
      "file": "s2-fr-3-2.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 2 : Le soutien et le reproche"
    },
    {
      "id": "s2-fr-3-3",
      "file": "s2-fr-3-3.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 3 : Ne touchez pas à nos îles !"
    },
    {
      "id": "s2-fr-3-4",
      "file": "s2-fr-3-4.js",
      "unit": "Unité 3",
      "title": "Unité 3 – Leçon 4 : Le règlement de l'île de Bréhat"
    },
    {
      "id": "s2-fr-4-1",
      "file": "s2-fr-4-1.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 1 : Espace non-fumeurs"
    },
    {
      "id": "s2-fr-4-2",
      "file": "s2-fr-4-2.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 2 : Radio-Santé (M. Prévôt)"
    },
    {
      "id": "s2-fr-4-3",
      "file": "s2-fr-4-3.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 3 : La cause (2 et 3) et la permission"
    },
    {
      "id": "s2-fr-4-4",
      "file": "s2-fr-4-4.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 4 : Arrêter de fumer ? (courrier des lecteurs)"
    },
    {
      "id": "s2-fr-4-5",
      "file": "s2-fr-4-5.js",
      "unit": "Unité 4",
      "title": "Unité 4 – Leçon 5 : La conséquence et les conseils (À vous !)"
    },
    {
      "id": "s2-fr-5-1",
      "file": "s2-fr-5-1.js",
      "unit": "Unité 5",
      "title": "Unité 5 – Leçon 1 : Les bonnes affaires !"
    },
    {
      "id": "s2-fr-5-2",
      "file": "s2-fr-5-2.js",
      "unit": "Unité 5",
      "title": "Unité 5 – Leçon 2 : La menace, l'incompréhension et le sondage"
    },
    {
      "id": "s2-fr-5-3",
      "file": "s2-fr-5-3.js",
      "unit": "Unité 5",
      "title": "Unité 5 – Leçon 3 : Le but (1), « en » + participe présent et l'étonnement"
    },
    {
      "id": "s2-fr-5-4",
      "file": "s2-fr-5-4.js",
      "unit": "Unité 5",
      "title": "Unité 5 – Leçon 4 : Promotions fantômes (courrier des lecteurs)"
    },
    {
      "id": "s2-fr-5-5",
      "file": "s2-fr-5-5.js",
      "unit": "Unité 5",
      "title": "Unité 5 – Leçon 5 : Le gérondif (2) et écrire pour se plaindre"
    },
    {
      "id": "s2-fr-6-1",
      "file": "s2-fr-6-1.js",
      "unit": "Unité 6",
      "title": "Unité 6 – Leçon 1 : Apprendre les langues étrangères"
    },
    {
      "id": "s2-fr-6-2",
      "file": "s2-fr-6-2.js",
      "unit": "Unité 6",
      "title": "Unité 6 – Leçon 2 : Le regret, l'exaspération et les annonces"
    },
    {
      "id": "s2-fr-6-3",
      "file": "s2-fr-6-3.js",
      "unit": "Unité 6",
      "title": "Unité 6 – Leçon 3 : La concession, la concession conditionnelle et le doute"
    },
    {
      "id": "s2-fr-6-4",
      "file": "s2-fr-6-4.js",
      "unit": "Unité 6",
      "title": "Unité 6 – Leçon 4 : Les langues autrement et les propositions participiales"
    },
    {
      "id": "s2-fr-b1-1",
      "file": "s2-fr-b1-1.js",
      "unit": "Bilan 1",
      "title": "Bilan 1 – Partie 1 : Révision de grammaire (unités 1 à 3)"
    },
    {
      "id": "s2-fr-b1-2",
      "file": "s2-fr-b1-2.js",
      "unit": "Bilan 1",
      "title": "Bilan 1 – Partie 2 : Lire un document (Allô-Mamie / Le Caire sans voitures)"
    },
    {
      "id": "s2-fr-b2-1",
      "file": "s2-fr-b2-1.js",
      "unit": "Bilan 2",
      "title": "Bilan 2 – Partie 1 : La concession et le document « Cinquante chanteurs contre le sida »"
    },
    {
      "id": "s2-fr-b2-2",
      "file": "s2-fr-b2-2.js",
      "unit": "Bilan 2",
      "title": "Bilan 2 – Partie 2 : La publicité « Aide et Action », la lettre et le débat"
    },
    {
      "id": "s2-fr-pr1",
      "file": "s2-fr-pr1.js",
      "unit": "Précis grammatical",
      "title": "Précis grammatical : Révision générale"
    }
  ];
  LESSONS["s2/french"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "french");
  if (!sub) { sub = { id: "french", name: "اللغة الفرنسية", icon: "🥐", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "اللغة الفرنسية"; sub.icon = "🥐";
  sub.lessons = rows;
  sub.note = "كتاب Champion 2: ست وحدات (عمل المرأة، الحاسوب والتقنية، البيئة، الصحة والتدخين، التسوق، تعلم اللغات)، ووحدتا Bilan بمراجعة وأوراق قراءة، ثم Précis grammatical كمراجعة عامة.";
  const ei = s2.subjects.findIndex(x => x.id === "english");
  const fi = s2.subjects.findIndex(x => x.id === "french");
  if (ei >= 0 && fi > ei + 1) { const [c] = s2.subjects.splice(fi, 1); s2.subjects.splice(ei + 1, 0, c); }
})();

// ===== s3 English =====
(function(){
  const rows = [
    {
      "id": "s3-eng-1-1",
      "file": "s3-eng-1-1.js",
      "unit": "Unit 1",
      "title": "English – Unit 1, Lesson 1: A Day in My Hospital"
    },
    {
      "id": "s3-eng-1-2",
      "file": "s3-eng-1-2.js",
      "unit": "Unit 1",
      "title": "English – Unit 1, Lesson 2: Emergency Call"
    },
    {
      "id": "s3-eng-1-3",
      "file": "s3-eng-1-3.js",
      "unit": "Unit 1",
      "title": "English – Unit 1, Lesson 3: Tired Hands, Caring Hearts (Present Perfect)"
    },
    {
      "id": "s3-eng-1-4",
      "file": "s3-eng-1-4.js",
      "unit": "Unit 1",
      "title": "English – Unit 1, Lesson 4: Beyond the White Coat"
    },
    {
      "id": "s3-eng-1-5",
      "file": "s3-eng-1-5.js",
      "unit": "Unit 1",
      "title": "English – Unit 1, Lesson 5: My Blog Post"
    },
    {
      "id": "s3-eng-2-1",
      "file": "s3-eng-2-1.js",
      "unit": "Unit 2",
      "title": "English – Unit 2, Lesson 1: Machines in Egypt: Past and Present"
    },
    {
      "id": "s3-eng-2-2",
      "file": "s3-eng-2-2.js",
      "unit": "Unit 2",
      "title": "English – Unit 2, Lesson 2: Technical Support Call"
    },
    {
      "id": "s3-eng-2-3",
      "file": "s3-eng-2-3.js",
      "unit": "Unit 2",
      "title": "English – Unit 2, Lesson 3: The Role of Machines (Reported Speech)"
    },
    {
      "id": "s3-eng-2-4",
      "file": "s3-eng-2-4.js",
      "unit": "Unit 2",
      "title": "English – Unit 2, Lesson 4: Our Machine-Driven World"
    },
    {
      "id": "s3-eng-2-5",
      "file": "s3-eng-2-5.js",
      "unit": "Unit 2",
      "title": "English – Unit 2, Lesson 5: For or Against? (Argumentative Essay)"
    },
    {
      "id": "s3-eng-3-1",
      "file": "s3-eng-3-1.js",
      "unit": "Unit 3",
      "title": "English – Unit 3, Lesson 1: Global Climate Justice and Activism"
    },
    {
      "id": "s3-eng-3-2",
      "file": "s3-eng-3-2.js",
      "unit": "Unit 3",
      "title": "English – Unit 3, Lesson 2: An Interview with a Meteorologist"
    },
    {
      "id": "s3-eng-3-3",
      "file": "s3-eng-3-3.js",
      "unit": "Unit 3",
      "title": "English – Unit 3, Lesson 3: Climate Change and Coastal Cities (Modals of Deduction)"
    },
    {
      "id": "s3-eng-3-4",
      "file": "s3-eng-3-4.js",
      "unit": "Unit 3",
      "title": "English – Unit 3, Lesson 4: Global Climate (Sea Level Rise)"
    },
    {
      "id": "s3-eng-3-5",
      "file": "s3-eng-3-5.js",
      "unit": "Unit 3",
      "title": "English – Unit 3, Lesson 5: How to Help Our Environment (Persuasive Writing)"
    },
    {
      "id": "s3-eng-r1",
      "file": "s3-eng-r1.js",
      "unit": "Review 1",
      "title": "English – Review 1 (Units 1–3)"
    },
    {
      "id": "s3-eng-4-1",
      "file": "s3-eng-4-1.js",
      "unit": "Unit 4",
      "title": "English – Unit 4, Lesson 1: A Colorful Underwater City (Coral Reefs)"
    },
    {
      "id": "s3-eng-4-2",
      "file": "s3-eng-4-2.js",
      "unit": "Unit 4",
      "title": "English – Unit 4, Lesson 2: The Ocean's Gentle Giants (Whales)"
    },
    {
      "id": "s3-eng-4-3",
      "file": "s3-eng-4-3.js",
      "unit": "Unit 4",
      "title": "English – Unit 4, Lesson 3: The Underwater World (Compound Adjectives)"
    },
    {
      "id": "s3-eng-4-4",
      "file": "s3-eng-4-4.js",
      "unit": "Unit 4",
      "title": "English – Unit 4, Lesson 4: Into the Depth of the Ocean"
    },
    {
      "id": "s3-eng-4-5",
      "file": "s3-eng-4-5.js",
      "unit": "Unit 4",
      "title": "English – Unit 4, Lesson 5: Ocean Legends and Storytelling"
    },
    {
      "id": "s3-eng-5-1",
      "file": "s3-eng-5-1.js",
      "unit": "Unit 5",
      "title": "English – Unit 5, Lesson 1: Discover Your Future!"
    },
    {
      "id": "s3-eng-5-2",
      "file": "s3-eng-5-2.js",
      "unit": "Unit 5",
      "title": "English – Unit 5, Lesson 2: Skills for the Future"
    },
    {
      "id": "s3-eng-5-3",
      "file": "s3-eng-5-3.js",
      "unit": "Unit 5",
      "title": "English – Unit 5, Lesson 3: The Rapid Change in Technology (Causative Verbs)"
    },
    {
      "id": "s3-eng-5-4",
      "file": "s3-eng-5-4.js",
      "unit": "Unit 5",
      "title": "English – Unit 5, Lesson 4: The Power of Human Connection"
    },
    {
      "id": "s3-eng-5-5",
      "file": "s3-eng-5-5.js",
      "unit": "Unit 5",
      "title": "English – Unit 5, Lesson 5: Life in the Year 2050: My AI Assistant"
    },
    {
      "id": "s3-eng-6-1",
      "file": "s3-eng-6-1.js",
      "unit": "Unit 6",
      "title": "English – Unit 6, Lesson 1: An Embarrassing Moment"
    },
    {
      "id": "s3-eng-6-2",
      "file": "s3-eng-6-2.js",
      "unit": "Unit 6",
      "title": "English – Unit 6, Lesson 2: The Power of Socializing"
    },
    {
      "id": "s3-eng-6-3",
      "file": "s3-eng-6-3.js",
      "unit": "Unit 6",
      "title": "English – Unit 6, Lesson 3: A Beautiful Day with Friends (Reported Questions)"
    },
    {
      "id": "s3-eng-6-4",
      "file": "s3-eng-6-4.js",
      "unit": "Unit 6",
      "title": "English – Unit 6, Lesson 4: Why Hanging Out Matters"
    },
    {
      "id": "s3-eng-6-5",
      "file": "s3-eng-6-5.js",
      "unit": "Unit 6",
      "title": "English – Unit 6, Lesson 5: Tell the World What You Saw! (Writing a Review)"
    },
    {
      "id": "s3-eng-r2",
      "file": "s3-eng-r2.js",
      "unit": "Review 2",
      "title": "English – Review 2 (Units 4–6)"
    },
    {
      "id": "s3-eng-7-1",
      "file": "s3-eng-7-1.js",
      "unit": "Unit 7",
      "title": "English – Unit 7, Lesson 1: Airport Adventures"
    },
    {
      "id": "s3-eng-7-2",
      "file": "s3-eng-7-2.js",
      "unit": "Unit 7",
      "title": "English – Unit 7, Lesson 2: Airport Announcements"
    },
    {
      "id": "s3-eng-7-3",
      "file": "s3-eng-7-3.js",
      "unit": "Unit 7",
      "title": "English – Unit 7, Lesson 3: Paris or Berlin? (Past Perfect & Past Perfect Continuous)"
    },
    {
      "id": "s3-eng-7-4",
      "file": "s3-eng-7-4.js",
      "unit": "Unit 7",
      "title": "English – Unit 7, Lesson 4: A New Experience"
    },
    {
      "id": "s3-eng-7-5",
      "file": "s3-eng-7-5.js",
      "unit": "Unit 7",
      "title": "English – Unit 7, Lesson 5: An Expository Essay"
    },
    {
      "id": "s3-eng-8-1",
      "file": "s3-eng-8-1.js",
      "unit": "Unit 8",
      "title": "English – Unit 8, Lesson 1: The Crossroads of Civilizations"
    },
    {
      "id": "s3-eng-8-2",
      "file": "s3-eng-8-2.js",
      "unit": "Unit 8",
      "title": "English – Unit 8, Lesson 2: \"I Am Hammurabi, King of Babylon\""
    },
    {
      "id": "s3-eng-8-3",
      "file": "s3-eng-8-3.js",
      "unit": "Unit 8",
      "title": "English – Unit 8, Lesson 3: A Tourist Diary (Active and Passive Voice)"
    },
    {
      "id": "s3-eng-8-4",
      "file": "s3-eng-8-4.js",
      "unit": "Unit 8",
      "title": "English – Unit 8, Lesson 4: Ancient China: The Middle Kingdom"
    },
    {
      "id": "s3-eng-8-5",
      "file": "s3-eng-8-5.js",
      "unit": "Unit 8",
      "title": "English – Unit 8, Lesson 5: A Descriptive Essay"
    },
    {
      "id": "s3-eng-9-1",
      "file": "s3-eng-9-1.js",
      "unit": "Unit 9",
      "title": "English – Unit 9, Lesson 1: A Journey to a Black Hole"
    },
    {
      "id": "s3-eng-9-2",
      "file": "s3-eng-9-2.js",
      "unit": "Unit 9",
      "title": "English – Unit 9, Lesson 2: Misconception"
    },
    {
      "id": "s3-eng-9-3",
      "file": "s3-eng-9-3.js",
      "unit": "Unit 9",
      "title": "English – Unit 9, Lesson 3: Universe's Mysteries (Infinitive and Gerund)"
    },
    {
      "id": "s3-eng-9-4",
      "file": "s3-eng-9-4.js",
      "unit": "Unit 9",
      "title": "English – Unit 9, Lesson 4: The Mystery of Black Holes"
    },
    {
      "id": "s3-eng-9-5",
      "file": "s3-eng-9-5.js",
      "unit": "Unit 9",
      "title": "English – Unit 9, Lesson 5: A Mystery Story"
    },
    {
      "id": "s3-eng-r3",
      "file": "s3-eng-r3.js",
      "unit": "Review 3",
      "title": "English – Review 3"
    },
    {
      "id": "s3-eng-10-1",
      "file": "s3-eng-10-1.js",
      "unit": "Unit 10",
      "title": "English – Unit 10, Lesson 1: Expressions of Kindness Around the World"
    },
    {
      "id": "s3-eng-10-2",
      "file": "s3-eng-10-2.js",
      "unit": "Unit 10",
      "title": "English – Unit 10, Lesson 2: Hospitality Stories"
    },
    {
      "id": "s3-eng-10-3",
      "file": "s3-eng-10-3.js",
      "unit": "Unit 10",
      "title": "English – Unit 10, Lesson 3: A Kind Stranger (Relative Pronouns)"
    },
    {
      "id": "s3-eng-10-4",
      "file": "s3-eng-10-4.js",
      "unit": "Unit 10",
      "title": "English – Unit 10, Lesson 4: Welcoming Strangers"
    },
    {
      "id": "s3-eng-10-5",
      "file": "s3-eng-10-5.js",
      "unit": "Unit 10",
      "title": "English – Unit 10, Lesson 5: A Diary"
    },
    {
      "id": "s3-eng-11-1",
      "file": "s3-eng-11-1.js",
      "unit": "Unit 11",
      "title": "English – Unit 11, Lesson 1: The Many Kinds of Literature"
    },
    {
      "id": "s3-eng-11-2",
      "file": "s3-eng-11-2.js",
      "unit": "Unit 11",
      "title": "English – Unit 11, Lesson 2: Voices in Literature"
    },
    {
      "id": "s3-eng-11-3",
      "file": "s3-eng-11-3.js",
      "unit": "Unit 11",
      "title": "English – Unit 11, Lesson 3: Comparing Works (Comparatives and Superlatives)"
    },
    {
      "id": "s3-eng-11-4",
      "file": "s3-eng-11-4.js",
      "unit": "Unit 11",
      "title": "English – Unit 11, Lesson 4: The Joy of Poetry"
    },
    {
      "id": "s3-eng-11-5",
      "file": "s3-eng-11-5.js",
      "unit": "Unit 11",
      "title": "English – Unit 11, Lesson 5: My First Poem"
    },
    {
      "id": "s3-eng-12-1",
      "file": "s3-eng-12-1.js",
      "unit": "Unit 12",
      "title": "English – Unit 12, Lesson 1: How Should Secondary Students Choose Their Universities?"
    },
    {
      "id": "s3-eng-12-2",
      "file": "s3-eng-12-2.js",
      "unit": "Unit 12",
      "title": "English – Unit 12, Lesson 2: Apprenticeships"
    },
    {
      "id": "s3-eng-12-3",
      "file": "s3-eng-12-3.js",
      "unit": "Unit 12",
      "title": "English – Unit 12, Lesson 3: University Life vs. School Life (Question Tags)"
    },
    {
      "id": "s3-eng-12-4",
      "file": "s3-eng-12-4.js",
      "unit": "Unit 12",
      "title": "English – Unit 12, Lesson 4: Real Paths, Real Passions"
    },
    {
      "id": "s3-eng-12-5",
      "file": "s3-eng-12-5.js",
      "unit": "Unit 12",
      "title": "English – Unit 12, Lesson 5: Writing a Biography"
    },
    {
      "id": "s3-eng-r4",
      "file": "s3-eng-r4.js",
      "unit": "Review 4",
      "title": "English – Review 4"
    },
    {
      "id": "s3-eng-story-1",
      "file": "s3-eng-story-1.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 1: The Arrival at Marseilles"
    },
    {
      "id": "s3-eng-story-2",
      "file": "s3-eng-story-2.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 2: A Treacherous Plot"
    },
    {
      "id": "s3-eng-story-3",
      "file": "s3-eng-story-3.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 3: Betrayal and Arrest"
    },
    {
      "id": "s3-eng-story-4",
      "file": "s3-eng-story-4.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 4: The Prison of Château d'If"
    },
    {
      "id": "s3-eng-story-5",
      "file": "s3-eng-story-5.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 5: A Ray of Hope"
    },
    {
      "id": "s3-eng-story-6",
      "file": "s3-eng-story-6.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 6: The Secret of the Treasure"
    },
    {
      "id": "s3-eng-story-7",
      "file": "s3-eng-story-7.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 7: Escape to Freedom"
    },
    {
      "id": "s3-eng-story-8",
      "file": "s3-eng-story-8.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 8: The Island of Monte Cristo"
    },
    {
      "id": "s3-eng-story-9",
      "file": "s3-eng-story-9.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 9: A New Identity"
    },
    {
      "id": "s3-eng-story-10",
      "file": "s3-eng-story-10.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 10: Justice and Revenge"
    },
    {
      "id": "s3-eng-story-11",
      "file": "s3-eng-story-11.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 11: The Fall of the Guilty"
    },
    {
      "id": "s3-eng-story-12",
      "file": "s3-eng-story-12.js",
      "unit": "The Count of Monte Cristo",
      "title": "English – The Count of Monte Cristo, Chapter 12: A New Dawn"
    }
  ];
  LESSONS["s3/english"] = rows;
  const s3 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s3");
  if (!s3) return;
  let sub = s3.subjects.find(x => x.id === "english");
  if (!sub) { sub = { id: "english", name: "اللغة الإنجليزية", icon: "🔤", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "اللغة الإنجليزية"; sub.icon = "🔤";
  sub.lessons = rows;
  sub.note = "الوحدات من الأولى إلى الثانية عشرة بخمسة دروس لكل وحدة، وأربع مراجعات، ثم رواية The Count of Monte Cristo في اثني عشر فصلًا.";
})();

// ===== s3 Arabic =====
(function(){
  const rows = [
    {
      "id": "s3-ar-1-1",
      "file": "s3-ar-1-1.js",
      "unit": "القراءة",
      "title": "اللغة العربية – القراءة: إرادة التغيير"
    },
    {
      "id": "s3-ar-1-2",
      "file": "s3-ar-1-2.js",
      "unit": "القراءة",
      "title": "اللغة العربية – القراءة: أبو الريحان البيروني"
    },
    {
      "id": "s3-ar-1-3",
      "file": "s3-ar-1-3.js",
      "unit": "القراءة",
      "title": "اللغة العربية – القراءة: القدس مدينة عربية إسلامية"
    },
    {
      "id": "s3-ar-1-4",
      "file": "s3-ar-1-4.js",
      "unit": "القراءة",
      "title": "اللغة العربية – القراءة: العلم في الإسلام"
    },
    {
      "id": "s3-ar-1-5",
      "file": "s3-ar-1-5.js",
      "unit": "القراءة",
      "title": "اللغة العربية – القراءة: قيم إسلامية"
    },
    {
      "id": "s3-ar-2-1",
      "file": "s3-ar-2-1.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: مدرسة الإحياء والبعث وجيل التطوير"
    },
    {
      "id": "s3-ar-2-2",
      "file": "s3-ar-2-2.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: نص «غربة وحنين إلى الوطن» لأحمد شوقي"
    },
    {
      "id": "s3-ar-2-3",
      "file": "s3-ar-2-3.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: المدارس الرومانتيكية – الاتجاه الوجداني"
    },
    {
      "id": "s3-ar-2-4",
      "file": "s3-ar-2-4.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: نص «المساء» لخليل مطران"
    },
    {
      "id": "s3-ar-2-5",
      "file": "s3-ar-2-5.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: مدرسة الديوان"
    },
    {
      "id": "s3-ar-2-6",
      "file": "s3-ar-2-6.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: نص «في رثاء مي» لعباس محمود العقاد"
    },
    {
      "id": "s3-ar-2-7",
      "file": "s3-ar-2-7.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: مدرسة أبولو"
    },
    {
      "id": "s3-ar-2-8",
      "file": "s3-ar-2-8.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: نص «أهواك يا وطني» لمحمود حسن إسماعيل"
    },
    {
      "id": "s3-ar-2-9",
      "file": "s3-ar-2-9.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: مدرسة المهاجر"
    },
    {
      "id": "s3-ar-2-10",
      "file": "s3-ar-2-10.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: التجديد في الفن الشعري عند أدباء المهاجر"
    },
    {
      "id": "s3-ar-2-11",
      "file": "s3-ar-2-11.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: نص «من أنت يا نفسي؟» لميخائيل نعيمة"
    },
    {
      "id": "s3-ar-2-12",
      "file": "s3-ar-2-12.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: التجديد في نص «من أنت يا نفسي؟» مضمونًا وشكلًا"
    },
    {
      "id": "s3-ar-2-13",
      "file": "s3-ar-2-13.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: الواقعية والشعر الجديد"
    },
    {
      "id": "s3-ar-2-14",
      "file": "s3-ar-2-14.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: نص «النسور» لمحمد إبراهيم أبو سنة"
    },
    {
      "id": "s3-ar-2-15",
      "file": "s3-ar-2-15.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: الخصائص الفنية لنص «النسور»"
    },
    {
      "id": "s3-ar-2-16",
      "file": "s3-ar-2-16.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: المقال – «التكافل الاجتماعي في الإسلام» لأحمد حسن الزيات"
    },
    {
      "id": "s3-ar-2-17",
      "file": "s3-ar-2-17.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: الخصائص الأسلوبية لمقال الزيات"
    },
    {
      "id": "s3-ar-2-18",
      "file": "s3-ar-2-18.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: الرواية"
    },
    {
      "id": "s3-ar-2-19",
      "file": "s3-ar-2-19.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: القصة القصيرة"
    },
    {
      "id": "s3-ar-2-20",
      "file": "s3-ar-2-20.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: قصة «الكنيسة نورت» لإبراهيم أصلان"
    },
    {
      "id": "s3-ar-2-21",
      "file": "s3-ar-2-21.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: المسرحية"
    },
    {
      "id": "s3-ar-2-22",
      "file": "s3-ar-2-22.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: أسس بناء المسرحية – الشخصيات والصراع والحوار"
    },
    {
      "id": "s3-ar-2-23",
      "file": "s3-ar-2-23.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: اتجاهات المسرحية المصرية الحديثة"
    },
    {
      "id": "s3-ar-2-24",
      "file": "s3-ar-2-24.js",
      "unit": "الأدب",
      "title": "اللغة العربية – الأدب: اتجاهات المسرحية العربية بعد الخمسينيات"
    },
    {
      "id": "s3-ar-2-25",
      "file": "s3-ar-2-25.js",
      "unit": "البلاغة",
      "title": "اللغة العربية – البلاغة: التجربة الشعرية"
    },
    {
      "id": "s3-ar-2-26",
      "file": "s3-ar-2-26.js",
      "unit": "البلاغة",
      "title": "اللغة العربية – البلاغة: الوحدة الفنية"
    },
    {
      "id": "s3-ar-2-27",
      "file": "s3-ar-2-27.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: الوحدة الأولى – همزة الوصل وهمزة القطع"
    },
    {
      "id": "s3-ar-2-28",
      "file": "s3-ar-2-28.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: الأبنية – المشتقات (اسم الفاعل واسم المفعول وصيغ المبالغة وأفعل التفضيل)"
    },
    {
      "id": "s3-ar-2-29",
      "file": "s3-ar-2-29.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: اسم الزمان والمكان والمصدر واسم المرة والهيئة"
    },
    {
      "id": "s3-ar-2-30",
      "file": "s3-ar-2-30.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تثنية المقصور والمنقوص والممدود وجمعها"
    },
    {
      "id": "s3-ar-2-31",
      "file": "s3-ar-2-31.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات الأسماء المشتقة والمقصور والمنقوص والممدود"
    },
    {
      "id": "s3-ar-2-32",
      "file": "s3-ar-2-32.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: النواسخ – كان وأخواتها"
    },
    {
      "id": "s3-ar-2-33",
      "file": "s3-ar-2-33.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: إن وأخواتها ولا النافية للجنس"
    },
    {
      "id": "s3-ar-2-34",
      "file": "s3-ar-2-34.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات الوحدة الثالثة – النواسخ في نصوص أدبية"
    },
    {
      "id": "s3-ar-2-35",
      "file": "s3-ar-2-35.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات النواسخ والضمائر وأحكام لا"
    },
    {
      "id": "s3-ar-2-36",
      "file": "s3-ar-2-36.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريب على نص توفيق الحكيم – النواسخ والاستثناء"
    },
    {
      "id": "s3-ar-2-37",
      "file": "s3-ar-2-37.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: في إعراب الاسم – كلا وكلتا والمنصوبات"
    },
    {
      "id": "s3-ar-2-38",
      "file": "s3-ar-2-38.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: الفعل اللازم والمتعدي وتقديم الخبر"
    },
    {
      "id": "s3-ar-2-39",
      "file": "s3-ar-2-39.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات المنصوبات والأسماء الخمسة"
    },
    {
      "id": "s3-ar-2-40",
      "file": "s3-ar-2-40.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريب معلقة عنترة – الجمل وأركانها"
    },
    {
      "id": "s3-ar-2-41",
      "file": "s3-ar-2-41.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: في إعراب الفعل – البناء والنصب والجزم"
    },
    {
      "id": "s3-ar-2-42",
      "file": "s3-ar-2-42.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: المضارع المجزوم بأداة واحدة والمنصوب بأداته"
    },
    {
      "id": "s3-ar-2-43",
      "file": "s3-ar-2-43.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: الوحدة السادسة – كم الاستفهامية وكم الخبرية"
    },
    {
      "id": "s3-ar-2-44",
      "file": "s3-ar-2-44.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: حروف الجر الأصلية والزائدة ورب"
    },
    {
      "id": "s3-ar-2-45",
      "file": "s3-ar-2-45.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: المنادى وأنواعه"
    },
    {
      "id": "s3-ar-2-46",
      "file": "s3-ar-2-46.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات الوحدة السادسة – كم ورب والنداء"
    },
    {
      "id": "s3-ar-2-47",
      "file": "s3-ar-2-47.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: الوحدة السابعة – الممنوع من الصرف"
    },
    {
      "id": "s3-ar-2-48",
      "file": "s3-ar-2-48.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات عامة – مهارات الاستخراج والإعراب والتحويل"
    },
    {
      "id": "s3-ar-2-49",
      "file": "s3-ar-2-49.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات عامة – القدوة والحقوق والواجبات"
    },
    {
      "id": "s3-ar-2-50",
      "file": "s3-ar-2-50.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: تدريبات عامة – الصدق والفقر والتربية"
    },
    {
      "id": "s3-ar-2-51",
      "file": "s3-ar-2-51.js",
      "unit": "النحو",
      "title": "اللغة العربية – النحو: هل العربية لغة علم؟ ومراجعة ختامية"
    }
  ];
  LESSONS["s3/arabic"] = rows;
  const s3 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s3");
  if (!s3) return;
  let sub = s3.subjects.find(x => x.id === "arabic");
  if (!sub) { sub = { id: "arabic", name: "اللغة العربية", icon: "📖", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "اللغة العربية"; sub.icon = "📖";
  sub.lessons = rows;
  sub.note = "القراءة (خمسة دروس)، والأدب ومدارس الشعر الحديث ونصوصها (٢٤ درسًا)، والنحو (٢٥ درسًا)، والبلاغة (درسان).";
})();

// ===== s3 Arabic story: Al-Ayyam =====
(function(){
  const rows = [
    {
      "id": "s3-st-1-1",
      "file": "s3-st-1-1.js",
      "unit": "الفصل 1",
      "title": "اللغة العربية – قصة الأيام: مداخل ضرورية – فن السيرة الذاتية وأسلوب طه حسين"
    },
    {
      "id": "s3-st-1-2",
      "file": "s3-st-1-2.js",
      "unit": "الفصل 1",
      "title": "اللغة العربية – قصة الأيام: تمهيد – معايير اختيار الكتاب وتوجهات تدريسه"
    },
    {
      "id": "s3-st-1-3",
      "file": "s3-st-1-3.js",
      "unit": "الفصل 1",
      "title": "اللغة العربية – قصة الأيام: كلمة المؤلف"
    },
    {
      "id": "s3-st-2-1",
      "file": "s3-st-2-1.js",
      "unit": "الفصل 2",
      "title": "اللغة العربية – قصة الأيام: خيالات الطفولة"
    },
    {
      "id": "s3-st-2-2",
      "file": "s3-st-2-2.js",
      "unit": "الفصل 2",
      "title": "اللغة العربية – قصة الأيام: ذاكرة صبي"
    },
    {
      "id": "s3-st-3-1",
      "file": "s3-st-3-1.js",
      "unit": "الفصل 3",
      "title": "اللغة العربية – قصة الأيام: أسرتي"
    },
    {
      "id": "s3-st-3-2",
      "file": "s3-st-3-2.js",
      "unit": "الفصل 3",
      "title": "اللغة العربية – قصة الأيام: مرارة الفشل"
    },
    {
      "id": "s3-st-3-3",
      "file": "s3-st-3-3.js",
      "unit": "الفصل 3",
      "title": "اللغة العربية – قصة الأيام: الشيخ الصغير"
    },
    {
      "id": "s3-st-4-1",
      "file": "s3-st-4-1.js",
      "unit": "الفصل 4",
      "title": "اللغة العربية – قصة الأيام: سعادة لا تدوم"
    },
    {
      "id": "s3-st-4-2",
      "file": "s3-st-4-2.js",
      "unit": "الفصل 4",
      "title": "اللغة العربية – قصة الأيام: الاستعداد للأزهر"
    },
    {
      "id": "s3-st-5-1",
      "file": "s3-st-5-1.js",
      "unit": "الفصل 5",
      "title": "اللغة العربية – قصة الأيام: العلم بين مكانتين"
    },
    {
      "id": "s3-st-6-1",
      "file": "s3-st-6-1.js",
      "unit": "الفصل 6",
      "title": "اللغة العربية – قصة الأيام: سهام القدر (الطفلة والمرض)"
    },
    {
      "id": "s3-st-6-2",
      "file": "s3-st-6-2.js",
      "unit": "الفصل 6",
      "title": "اللغة العربية – قصة الأيام: سهام القدر (الموت والثكل)"
    },
    {
      "id": "s3-st-7-1",
      "file": "s3-st-7-1.js",
      "unit": "الفصل 7",
      "title": "اللغة العربية – قصة الأيام: الحزن المتصل وموت الأخ بالوباء"
    },
    {
      "id": "s3-st-7-2",
      "file": "s3-st-7-2.js",
      "unit": "الفصل 7",
      "title": "اللغة العربية – قصة الأيام: موت الأخ وعهد الصبي"
    },
    {
      "id": "s3-st-8-1",
      "file": "s3-st-8-1.js",
      "unit": "الفصل 8",
      "title": "اللغة العربية – قصة الأيام: بشرى صادقة"
    },
    {
      "id": "s3-st-8-2",
      "file": "s3-st-8-2.js",
      "unit": "الفصل 8",
      "title": "اللغة العربية – قصة الأيام: الشيخ في حديث الأسرة"
    },
    {
      "id": "s3-st-9-1",
      "file": "s3-st-9-1.js",
      "unit": "الفصل 9",
      "title": "اللغة العربية – قصة الأيام: بين أب وابنته (الطفلة وقصة أوديب)"
    },
    {
      "id": "s3-st-9-2",
      "file": "s3-st-9-2.js",
      "unit": "الفصل 9",
      "title": "اللغة العربية – قصة الأيام: بين أب وابنته (صورة الشيخ في الأزهر)"
    },
    {
      "id": "s3-st-10-1",
      "file": "s3-st-10-1.js",
      "unit": "الفصل 10",
      "title": "اللغة العربية – قصة الأيام: من البيت إلى الأزهر"
    },
    {
      "id": "s3-st-10-2",
      "file": "s3-st-10-2.js",
      "unit": "الفصل 10",
      "title": "اللغة العربية – قصة الأيام: غرفة الصبي ومجلسه"
    },
    {
      "id": "s3-st-11-1",
      "file": "s3-st-11-1.js",
      "unit": "الفصل 11",
      "title": "اللغة العربية – قصة الأيام: حب الصبي للأزهر"
    },
    {
      "id": "s3-st-11-2",
      "file": "s3-st-11-2.js",
      "unit": "الفصل 11",
      "title": "اللغة العربية – قصة الأيام: دروس الأزهر (أصول الفقه والحديث)"
    },
    {
      "id": "s3-st-12-1",
      "file": "s3-st-12-1.js",
      "unit": "الفصل 12",
      "title": "اللغة العربية – قصة الأيام: وحدة الصبي في غرفته"
    },
    {
      "id": "s3-st-12-2",
      "file": "s3-st-12-2.js",
      "unit": "الفصل 12",
      "title": "اللغة العربية – قصة الأيام: حسرات الوحدة وعشاء الصبي"
    },
    {
      "id": "s3-st-12-3",
      "file": "s3-st-12-3.js",
      "unit": "الفصل 12",
      "title": "اللغة العربية – قصة الأيام: ليل الصبي في غرفته"
    },
    {
      "id": "s3-st-13-1",
      "file": "s3-st-13-1.js",
      "unit": "الفصل 13",
      "title": "اللغة العربية – قصة الأيام: صوتا الليل والحاج علي"
    },
    {
      "id": "s3-st-13-2",
      "file": "s3-st-13-2.js",
      "unit": "الفصل 13",
      "title": "اللغة العربية – قصة الأيام: الحاج علي وشباب الأزهر"
    },
    {
      "id": "s3-st-13-3",
      "file": "s3-st-13-3.js",
      "unit": "الفصل 13",
      "title": "اللغة العربية – قصة الأيام: مائدة الطلاب والحاج علي"
    },
    {
      "id": "s3-st-13-4",
      "file": "s3-st-13-4.js",
      "unit": "الفصل 13",
      "title": "اللغة العربية – قصة الأيام: تفرق الجماعة وموت الحاج علي"
    },
    {
      "id": "s3-st-14-1",
      "file": "s3-st-14-1.js",
      "unit": "الفصل 14",
      "title": "اللغة العربية – قصة الأيام: الإمام محمد عبده والأزهر"
    },
    {
      "id": "s3-st-14-2",
      "file": "s3-st-14-2.js",
      "unit": "الفصل 14",
      "title": "اللغة العربية – قصة الأيام: الطفيلي في العلم وبحر البسيط"
    },
    {
      "id": "s3-st-14-3",
      "file": "s3-st-14-3.js",
      "unit": "الفصل 14",
      "title": "اللغة العربية – قصة الأيام: نهاية الطفيلي"
    },
    {
      "id": "s3-st-15-1",
      "file": "s3-st-15-1.js",
      "unit": "الفصل 15",
      "title": "اللغة العربية – قصة الأيام: انتساب الصبي للأزهر (الأستاذ)"
    },
    {
      "id": "s3-st-15-2",
      "file": "s3-st-15-2.js",
      "unit": "الفصل 15",
      "title": "اللغة العربية – قصة الأيام: امتحان الممتحنين"
    },
    {
      "id": "s3-st-15-3",
      "file": "s3-st-15-3.js",
      "unit": "الفصل 15",
      "title": "اللغة العربية – قصة الأيام: الامتحان الطبي والانتساب"
    },
    {
      "id": "s3-st-16-1",
      "file": "s3-st-16-1.js",
      "unit": "الفصل 16",
      "title": "اللغة العربية – قصة الأيام: الوحدة تشتد والرفيق المنتظر"
    },
    {
      "id": "s3-st-17-1",
      "file": "s3-st-17-1.js",
      "unit": "الفصل 17",
      "title": "اللغة العربية – قصة الأيام: فرحة الصبي بابن خالته"
    },
    {
      "id": "s3-st-17-2",
      "file": "s3-st-17-2.js",
      "unit": "الفصل 17",
      "title": "اللغة العربية – قصة الأيام: تغير حياة الصبي (البليلة والفول)"
    },
    {
      "id": "s3-st-17-3",
      "file": "s3-st-17-3.js",
      "unit": "الفصل 17",
      "title": "اللغة العربية – قصة الأيام: الشيخ المغنّي وعشاء الصديقين"
    },
    {
      "id": "s3-st-17-4",
      "file": "s3-st-17-4.js",
      "unit": "الفصل 17",
      "title": "اللغة العربية – قصة الأيام: الطالب الشيخ والسفر إلى القرية"
    },
    {
      "id": "s3-st-18-1",
      "file": "s3-st-18-1.js",
      "unit": "الفصل 18",
      "title": "اللغة العربية – قصة الأيام: تمرد الصبي (العودة إلى القرية)"
    },
    {
      "id": "s3-st-18-2",
      "file": "s3-st-18-2.js",
      "unit": "الفصل 18",
      "title": "اللغة العربية – قصة الأيام: تمرد الصبي (معركة دلائل الخيرات)"
    },
    {
      "id": "s3-st-18-3",
      "file": "s3-st-18-3.js",
      "unit": "الفصل 18",
      "title": "اللغة العربية – قصة الأيام: تمرد الصبي (شذوذ يخرج إلى المدينة)"
    },
    {
      "id": "s3-st-18-4",
      "file": "s3-st-18-4.js",
      "unit": "الفصل 18",
      "title": "اللغة العربية – قصة الأيام: تمرد الصبي (الانتصار والعودة إلى القاهرة)"
    },
    {
      "id": "s3-st-19-1",
      "file": "s3-st-19-1.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (الشيخ الشنقيطي ومسألة «عمر»)"
    },
    {
      "id": "s3-st-19-2",
      "file": "s3-st-19-2.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (المعلقات والمقامات ونهج البلاغة)"
    },
    {
      "id": "s3-st-19-3",
      "file": "s3-st-19-3.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (بيت أبي فراس وديوان الحماسة)"
    },
    {
      "id": "s3-st-19-4",
      "file": "s3-st-19-4.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (درس الأدب بين الإعراض والإقبال)"
    },
    {
      "id": "s3-st-19-5",
      "file": "s3-st-19-5.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (الأدب طريق الحرية وعصبة الشيخ)"
    },
    {
      "id": "s3-st-19-6",
      "file": "s3-st-19-6.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (الشيخ في بيته: عشاء الأم والراتب الضئيل)"
    },
    {
      "id": "s3-st-19-7",
      "file": "s3-st-19-7.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (ثامنة المعلقات والجهر بالكتب القديمة)"
    },
    {
      "id": "s3-st-19-8",
      "file": "s3-st-19-8.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (مجلس شيخ الجامع ومحو الأسماء)"
    },
    {
      "id": "s3-st-19-9",
      "file": "s3-st-19-9.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (من الكامل إلى المغني: «عاوزين ناكل عيش»)"
    },
    {
      "id": "s3-st-19-10",
      "file": "s3-st-19-10.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (المقال العنيف ومدير الجريدة)"
    },
    {
      "id": "s3-st-19-11",
      "file": "s3-st-19-11.js",
      "unit": "الفصل 19",
      "title": "اللغة العربية – قصة الأيام: إقبال الصبي على الأدب (بيئة الطرابيش والفروق الاجتماعية)"
    },
    {
      "id": "s3-st-rev-1",
      "file": "s3-st-rev-1.js",
      "unit": "مراجعة عامة",
      "title": "اللغة العربية – قصة الأيام: مراجعة عامة على الكتاب"
    }
  ];
  LESSONS["s3/story"] = rows;
  const s3 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s3");
  if (!s3) return;
  let sub = s3.subjects.find(x => x.id === "story");
  if (!sub) { sub = { id: "story", name: "القصة: الأيام", icon: "📚", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "القصة: الأيام"; sub.icon = "📚";
  sub.lessons = rows;
  sub.note = "قصة الأيام: فن السيرة الذاتية وأسلوب طه حسين، وكلمة المؤلف، ثم فصول الطفولة والأزهر، ومراجعة عامة.";
  const ai = s3.subjects.findIndex(x => x.id === "arabic");
  const si = s3.subjects.findIndex(x => x.id === "story");
  if (ai >= 0 && si > ai + 1) { const [c] = s3.subjects.splice(si, 1); s3.subjects.splice(ai + 1, 0, c); }
})();

// s3 النحو: added as its own key; every other key untouched.
(function(){
  var s3 = window.CATALOG.flatMap(function(x){return x.grades;}).filter(function(g){return g.id==="s3";})[0];
  if (!s3 || s3.subjects.some(function(s){return s.id==="nahw";})) return;
  s3.subjects.push({ id: "nahw", name: "النحو", icon: "📝", note: "النحو: قواعد وصرف من كتاب الصف الثالث الثانوي، 157 درسًا.", lessons: [{"id":"s3-nahw-1-1","title":"اللغة العربية – النحو: الكلام المفيد وأجزاؤه وأقسام الكلمة","unit":"١. الكلام المفيد وأجزاؤه وأقسام الكلمة — ص٧","file":"s3-nahw-1-1.js"},{"id":"s3-nahw-2-1","title":"اللغة العربية – النحو: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-1.js"},{"id":"s3-nahw-2-2","title":"اللغة العربية – النحو: الاسم من حيث العدد (المفرد والمثنى وجمع المذكر السالم)","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-2.js"},{"id":"s3-nahw-2-3","title":"اللغة العربية – النحو: جمع المؤنث السالم والجمع بالألف والتاء المزيدتين","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-3.js"},{"id":"s3-nahw-2-4","title":"اللغة العربية – النحو: جمع التكسير وصيغة منتهى الجموع","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-4.js"},{"id":"s3-nahw-2-5","title":"اللغة العربية – النحو: الاسم من حيث التعيين (النكرة والمعرفة والضمائر)","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-5.js"},{"id":"s3-nahw-2-6","title":"اللغة العربية – النحو: الضمائر البارزة المنفصلة والمتصلة","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-6.js"},{"id":"s3-nahw-2-7","title":"اللغة العربية – النحو: الضمير المستتر وجوبًا وجوازًا وملاحظات الضمائر","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-7.js"},{"id":"s3-nahw-2-8","title":"اللغة العربية – النحو: العلم وأنواعه","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-8.js"},{"id":"s3-nahw-2-9","title":"اللغة العربية – النحو: أسماء الإشارة","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-9.js"},{"id":"s3-nahw-2-10","title":"اللغة العربية – النحو: الأسماء الموصولة","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-10.js"},{"id":"s3-nahw-2-11","title":"اللغة العربية – النحو: المعرّف بأل","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-11.js"},{"id":"s3-nahw-2-12","title":"اللغة العربية – النحو: المعرّف بالإضافة","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-12.js"},{"id":"s3-nahw-2-13","title":"اللغة العربية – النحو: الاسم المقصور","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-13.js"},{"id":"s3-nahw-2-14","title":"اللغة العربية – النحو: تثنية المقصور وجمعه جمعًا سالمًا","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-14.js"},{"id":"s3-nahw-2-15","title":"اللغة العربية – النحو: الاسم المنقوص","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-15.js"},{"id":"s3-nahw-2-16","title":"اللغة العربية – النحو: الاسم الممدود وتثنيته وجمعه","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-16.js"},{"id":"s3-nahw-2-17","title":"اللغة العربية – النحو: تثنية المنقوص وجمعه جمع مذكر سالمًا","unit":"٢. الاسم وأقسامه — ص١١–٣٠","file":"s3-nahw-2-17.js"},{"id":"s3-nahw-3-1","title":"اللغة العربية – النحو: أقسام الفعل من حيث الزمن","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-1.js"},{"id":"s3-nahw-3-2","title":"اللغة العربية – النحو: الفعل الصحيح والفعل المعتل","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-2.js"},{"id":"s3-nahw-3-3","title":"اللغة العربية – النحو: الفعل الجامد والمتصرف","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-3.js"},{"id":"s3-nahw-3-4","title":"اللغة العربية – النحو: الفعل اللازم والفعل المتعدي","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-4.js"},{"id":"s3-nahw-3-5","title":"اللغة العربية – النحو: الفعل المجرد والمزيد","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-5.js"},{"id":"s3-nahw-3-6","title":"اللغة العربية – النحو: المزيد بثلاثة أحرف ومزيد الرباعي","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-6.js"},{"id":"s3-nahw-3-7","title":"اللغة العربية – النحو: اسم الفعل وأقسامه","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-7.js"},{"id":"s3-nahw-3-8","title":"اللغة العربية – النحو: ملاحظات أسماء الأفعال وعملها","unit":"٣. الفعل وأقسامه — ص٣١–٣٨","file":"s3-nahw-3-8.js"},{"id":"s3-nahw-4-1","title":"اللغة العربية – النحو: المعرب والمبنى من الأسماء","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-1.js"},{"id":"s3-nahw-4-2","title":"اللغة العربية – النحو: العلامات الأصلية والفرعية في إعراب الأسماء","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-2.js"},{"id":"s3-nahw-4-3","title":"اللغة العربية – النحو: ملاحظات عن المعرب والمبني","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-3.js"},{"id":"s3-nahw-4-4","title":"اللغة العربية – النحو: إعراب المثنى","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-4.js"},{"id":"s3-nahw-4-5","title":"اللغة العربية – النحو: الملحق بالمثنى (اثنان واثنتان وكلا وكلتا)","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-5.js"},{"id":"s3-nahw-4-6","title":"اللغة العربية – النحو: الأعلام على صورة المثنى وجمع المذكر السالم","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-6.js"},{"id":"s3-nahw-4-7","title":"اللغة العربية – النحو: الملحق بجمع المذكر السالم","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-7.js"},{"id":"s3-nahw-4-8","title":"اللغة العربية – النحو: ملاحظات جمع المذكر السالم","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-8.js"},{"id":"s3-nahw-4-9","title":"اللغة العربية – النحو: أسماء على صورة جمع المذكر السالم","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-9.js"},{"id":"s3-nahw-4-10","title":"اللغة العربية – النحو: جمع المؤنث السالم وما يُجمع هذا الجمع","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-10.js"},{"id":"s3-nahw-4-11","title":"اللغة العربية – النحو: إعراب جمع المؤنث السالم والملحق به","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-11.js"},{"id":"s3-nahw-4-12","title":"اللغة العربية – النحو: ملحوظتان في جمع المؤنث السالم","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-12.js"},{"id":"s3-nahw-4-13","title":"اللغة العربية – النحو: الأسماء الخمسة وإعرابها","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-13.js"},{"id":"s3-nahw-4-14","title":"اللغة العربية – النحو: شروط إعراب الأسماء الخمسة","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-14.js"},{"id":"s3-nahw-4-15","title":"اللغة العربية – النحو: ملحوظات عن الأسماء الخمسة","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-15.js"},{"id":"s3-nahw-4-16","title":"اللغة العربية – النحو: التنوين والمصروف والممنوع من الصرف","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-16.js"},{"id":"s3-nahw-4-17","title":"اللغة العربية – النحو: أسباب منع الصرف — السبب الواحد","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-17.js"},{"id":"s3-nahw-4-18","title":"اللغة العربية – النحو: الممنوع لسببين — العلم","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-18.js"},{"id":"s3-nahw-4-19","title":"اللغة العربية – النحو: الممنوع لسببين — الصفة","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-19.js"},{"id":"s3-nahw-4-20","title":"اللغة العربية – النحو: إعراب الممنوع من الصرف","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-20.js"},{"id":"s3-nahw-4-21","title":"اللغة العربية – النحو: المعرب والمبني من الأفعال","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-21.js"},{"id":"s3-nahw-4-22","title":"اللغة العربية – النحو: نصب الفعل المضارع وأدواته","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-22.js"},{"id":"s3-nahw-4-23","title":"اللغة العربية – النحو: علامات نصب الفعل المضارع","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-23.js"},{"id":"s3-nahw-4-24","title":"اللغة العربية – النحو: جزم الفعل المضارع وأدواته","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-24.js"},{"id":"s3-nahw-4-25","title":"اللغة العربية – النحو: أدوات تجزم فعلين وجواب الطلب","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-25.js"},{"id":"s3-nahw-4-26","title":"اللغة العربية – النحو: بناء الفعل الماضي","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-26.js"},{"id":"s3-nahw-4-27","title":"اللغة العربية – النحو: بناء فعل الأمر","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-27.js"},{"id":"s3-nahw-4-28","title":"اللغة العربية – النحو: بناء الفعل المضارع","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-28.js"},{"id":"s3-nahw-4-29","title":"اللغة العربية – النحو: توكيد الفعل المضارع بالنون","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-29.js"},{"id":"s3-nahw-4-30","title":"اللغة العربية – النحو: الأفعال الخمسة وإعرابها","unit":"٤. المعرب والمبنى من الأسماء والأفعال — ص٣٩–٦٢","file":"s3-nahw-4-30.js"},{"id":"s3-nahw-5-1","title":"اللغة العربية – النحو: مرفوعات الأسماء والمبتدأ والخبر","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-1.js"},{"id":"s3-nahw-5-2","title":"اللغة العربية – النحو: أنواع الخبر","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-2.js"},{"id":"s3-nahw-5-3","title":"اللغة العربية – النحو: تعدد الخبر وتقديم الخبر على المبتدأ","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-3.js"},{"id":"s3-nahw-5-4","title":"اللغة العربية – النحو: تقديم الخبر وحذف أحد الركنين جوازًا","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-4.js"},{"id":"s3-nahw-5-5","title":"اللغة العربية – النحو: حذف الخبر وجوبًا","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-5.js"},{"id":"s3-nahw-5-6","title":"اللغة العربية – النحو: نماذج إعرابية في المبتدأ والخبر","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-6.js"},{"id":"s3-nahw-5-7","title":"اللغة العربية – النحو: نماذج إعرابية تكميلية","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-7.js"},{"id":"s3-nahw-5-8","title":"اللغة العربية – النحو: كان وأخواتها وعملها ومعانيها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-8.js"},{"id":"s3-nahw-5-9","title":"اللغة العربية – النحو: أنواع خبر كان وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-9.js"},{"id":"s3-nahw-5-10","title":"اللغة العربية – النحو: تقدم خبر كان وأخواتها على اسمها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-10.js"},{"id":"s3-nahw-5-11","title":"اللغة العربية – النحو: الأفعال التامة من كان وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-11.js"},{"id":"s3-nahw-5-12","title":"اللغة العربية – النحو: أفعال المقاربة والرجاء والشروع","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-12.js"},{"id":"s3-nahw-5-13","title":"اللغة العربية – النحو: نماذج إعرابية لأفعال كان وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-13.js"},{"id":"s3-nahw-5-14","title":"اللغة العربية – النحو: إن وأخواتها: عملها ومعانيها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-14.js"},{"id":"s3-nahw-5-15","title":"اللغة العربية – النحو: أنواع خبر إن وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-15.js"},{"id":"s3-nahw-5-16","title":"اللغة العربية – النحو: تقديم خبر إن وأخواتها على اسمها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-16.js"},{"id":"s3-nahw-5-17","title":"اللغة العربية – النحو: اتصال (ما) الكافة بإن وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-17.js"},{"id":"s3-nahw-5-18","title":"اللغة العربية – النحو: فتح همزة إن وكسرها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-18.js"},{"id":"s3-nahw-5-19","title":"اللغة العربية – النحو: لا النافية للجنس","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-19.js"},{"id":"s3-nahw-5-20","title":"اللغة العربية – النحو: نماذج إعرابية لإن وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-20.js"},{"id":"s3-nahw-5-21","title":"اللغة العربية – النحو: نماذج إعرابية تكميلية لإن وأخواتها","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-21.js"},{"id":"s3-nahw-5-22","title":"اللغة العربية – النحو: نماذج إعرابية لـ(لا) النافية للجنس","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-22.js"},{"id":"s3-nahw-5-23","title":"اللغة العربية – النحو: الفاعل","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-23.js"},{"id":"s3-nahw-5-24","title":"اللغة العربية – النحو: نائب الفاعل وتغييرات الفعل معه","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-24.js"},{"id":"s3-nahw-5-25","title":"اللغة العربية – النحو: أحكام نائب الفاعل","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-25.js"},{"id":"s3-nahw-5-26","title":"اللغة العربية – النحو: تأنيث الفعل مع الفاعل ونائبه","unit":"٥. مرفوعات الأسماء — ص٦٣–٨٦","file":"s3-nahw-5-26.js"},{"id":"s3-nahw-6-1","title":"اللغة العربية – النحو: منصوبات الأسماء والمفعول به","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-1.js"},{"id":"s3-nahw-6-2","title":"اللغة العربية – النحو: الأفعال المتعدية وتعدد المفاعيل","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-2.js"},{"id":"s3-nahw-6-3","title":"اللغة العربية – النحو: تقدم المفعول به وحذف الفعل","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-3.js"},{"id":"s3-nahw-6-4","title":"اللغة العربية – النحو: المفعول المطلق وما ينوب عنه","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-4.js"},{"id":"s3-nahw-6-5","title":"اللغة العربية – النحو: المفعول لأجله","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-5.js"},{"id":"s3-nahw-6-6","title":"اللغة العربية – النحو: المفعول معه","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-6.js"},{"id":"s3-nahw-6-7","title":"اللغة العربية – النحو: ظرفا الزمان والمكان","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-7.js"},{"id":"s3-nahw-6-8","title":"اللغة العربية – النحو: الظرف المتصرف وغير المتصرف والمحدود وغير المحدود","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-8.js"},{"id":"s3-nahw-6-9","title":"اللغة العربية – النحو: ظرف المكان غير المحدود وأحكام الظروف","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-9.js"},{"id":"s3-nahw-6-10","title":"اللغة العربية – النحو: نماذج إعرابية على المنصوبات","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-10.js"},{"id":"s3-nahw-6-11","title":"اللغة العربية – النحو: الحال وأنواعها","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-11.js"},{"id":"s3-nahw-6-12","title":"اللغة العربية – النحو: أحكام الحال وتعددها وتقدمها","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-12.js"},{"id":"s3-nahw-6-13","title":"اللغة العربية – النحو: الاستثناء وأدواته والمستثنى بإلا","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-13.js"},{"id":"s3-nahw-6-14","title":"اللغة العربية – النحو: المستثنى بغير وسوى","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-14.js"},{"id":"s3-nahw-6-15","title":"اللغة العربية – النحو: المستثنى بخلا وعدا وحاشا","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-15.js"},{"id":"s3-nahw-6-16","title":"اللغة العربية – النحو: المنادى وأدواته وأنواعه وإعرابه","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-16.js"},{"id":"s3-nahw-6-17","title":"اللغة العربية – النحو: نداء ما فيه أل وحذف حرف النداء والمنادى المضاف إلى ياء المتكلم","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-17.js"},{"id":"s3-nahw-6-18","title":"اللغة العربية – النحو: أساليب النداء: التعجبي والاستغاثة والندبة","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-18.js"},{"id":"s3-nahw-6-19","title":"اللغة العربية – النحو: التمييز الملفوظ والملحوظ","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-19.js"},{"id":"s3-nahw-6-20","title":"اللغة العربية – النحو: تمييز العدد وتذكير العدد وتأنيثه","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-20.js"},{"id":"s3-nahw-6-21","title":"اللغة العربية – النحو: إعراب العدد وبناؤه وقراءته وتعريفه بأل وصوغه على فاعل","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-21.js"},{"id":"s3-nahw-6-22","title":"اللغة العربية – النحو: كنايات العدد وكم الاستفهامية والخبرية","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-22.js"},{"id":"s3-nahw-6-23","title":"اللغة العربية – النحو: كأين وكذا وبضع ونيف","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-23.js"},{"id":"s3-nahw-6-24","title":"اللغة العربية – النحو: نموذج إعراب على المنصوبات والعدد","unit":"٦. منصوبات الأسماء — ص٨٧–١٠٨","file":"s3-nahw-6-24.js"},{"id":"s3-nahw-7-1","title":"اللغة العربية – النحو: مجرورات الأسماء والمجرور بحرف الجر","unit":"٧. مجرورات الأسماء — ص١٠٩–١١٤","file":"s3-nahw-7-1.js"},{"id":"s3-nahw-7-2","title":"اللغة العربية – النحو: معاني في والباء والكاف واللام","unit":"٧. مجرورات الأسماء — ص١٠٩–١١٤","file":"s3-nahw-7-2.js"},{"id":"s3-nahw-7-3","title":"اللغة العربية – النحو: حتى وواو القسم وتاء القسم ورب ومذ ومنذ","unit":"٧. مجرورات الأسماء — ص١٠٩–١١٤","file":"s3-nahw-7-3.js"},{"id":"s3-nahw-7-4","title":"اللغة العربية – النحو: حروف الجر الأصلية والزائدة","unit":"٧. مجرورات الأسماء — ص١٠٩–١١٤","file":"s3-nahw-7-4.js"},{"id":"s3-nahw-7-5","title":"اللغة العربية – النحو: ما الكافة بعد من وعن والباء وربما وواو رب","unit":"٧. مجرورات الأسماء — ص١٠٩–١١٤","file":"s3-nahw-7-5.js"},{"id":"s3-nahw-7-6","title":"اللغة العربية – النحو: المجرور بالإضافة وما يحذف للإضافة","unit":"٧. مجرورات الأسماء — ص١٠٩–١١٤","file":"s3-nahw-7-6.js"},{"id":"s3-nahw-8-1","title":"اللغة العربية – النحو: التوابع والنعت الحقيقي وأنواعه","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-1.js"},{"id":"s3-nahw-8-2","title":"اللغة العربية – النحو: ما يتبعه النعت الحقيقي وشروط الجملة وشبه الجملة","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-2.js"},{"id":"s3-nahw-8-3","title":"اللغة العربية – النحو: النعت السببي وتعدد النعت","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-3.js"},{"id":"s3-nahw-8-4","title":"اللغة العربية – النحو: العطف وتعريفه وحروفه ومعانيها","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-4.js"},{"id":"s3-nahw-8-5","title":"اللغة العربية – النحو: لكن وبل وحتى وأم وأحكام المعطوف","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-5.js"},{"id":"s3-nahw-8-6","title":"اللغة العربية – النحو: العطف على الضمير","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-6.js"},{"id":"s3-nahw-8-7","title":"اللغة العربية – النحو: التوكيد اللفظي والمعنوي وألفاظه وشروطه","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-7.js"},{"id":"s3-nahw-8-8","title":"اللغة العربية – النحو: كلا وكلتا وأجمع وتوكيد الضمير","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-8.js"},{"id":"s3-nahw-8-9","title":"اللغة العربية – النحو: البدل وأنواعه","unit":"٨. التوابع — ص١١٥–١٢٤","file":"s3-nahw-8-9.js"},{"id":"s3-nahw-9-1","title":"اللغة العربية – النحو: أسلوب الشرط وأدواته الجازمة","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-1.js"},{"id":"s3-nahw-9-2","title":"اللغة العربية – النحو: أدوات الشرط غير الجازمة: لو ولولا وإذا وكلما ولما","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-2.js"},{"id":"s3-nahw-9-3","title":"اللغة العربية – النحو: اقتران جواب الشرط بالفاء ونماذج إعرابية","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-3.js"},{"id":"s3-nahw-9-4","title":"اللغة العربية – النحو: أسلوب القسم وأجزاؤه وأحوال جوابه","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-4.js"},{"id":"s3-nahw-9-5","title":"اللغة العربية – النحو: أسلوب المدح والذم: نعم وبئس","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-5.js"},{"id":"s3-nahw-9-6","title":"اللغة العربية – النحو: حبذا ولا حبذا وأسلوب التعجب وصيغتاه","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-6.js"},{"id":"s3-nahw-9-7","title":"اللغة العربية – النحو: شروط التعجب بالصيغتين والصيغ غير المباشرة والسماعية","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-7.js"},{"id":"s3-nahw-9-8","title":"اللغة العربية – النحو: أسلوب الإغراء والتحذير وصورهما وإعرابهما","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-8.js"},{"id":"s3-nahw-9-9","title":"اللغة العربية – النحو: أسلوب الاختصاص وإعراب المختص","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-9.js"},{"id":"s3-nahw-9-10","title":"اللغة العربية – النحو: أسلوب الاستفهام وأدواته","unit":"٩. الأساليب — ص١٢٥–١٤٠","file":"s3-nahw-9-10.js"},{"id":"s3-nahw-10-1","title":"اللغة العربية – النحو: الجمل التي لها محل من الإعراب","unit":"١٠. الجمل التي لها محل من الإعراب والتي ليس لها محل — ص١٤١–١٥٠","file":"s3-nahw-10-1.js"},{"id":"s3-nahw-10-2","title":"اللغة العربية – النحو: الجمل التي لا محل لها من الإعراب والجمل التابعة","unit":"١٠. الجمل التي لها محل من الإعراب والتي ليس لها محل — ص١٤١–١٥٠","file":"s3-nahw-10-2.js"},{"id":"s3-nahw-10-3","title":"اللغة العربية – النحو: الجملة الاعتراضية والمفسرة والتابعة لجملة لا محل لها","unit":"١٠. الجمل التي لها محل من الإعراب والتي ليس لها محل — ص١٤١–١٥٠","file":"s3-nahw-10-3.js"},{"id":"s3-nahw-11-1","title":"اللغة العربية – النحو: الميزان الصرفي وطريقة الوزن","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-1.js"},{"id":"s3-nahw-11-2","title":"اللغة العربية – النحو: المعجم اللغوي والكشف فيه","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-2.js"},{"id":"s3-nahw-11-3","title":"اللغة العربية – النحو: إسناد الفعل الصحيح السالم والمهموز إلى الضمائر","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-3.js"},{"id":"s3-nahw-11-4","title":"اللغة العربية – النحو: إسناد الفعل المضعف والمثال إلى الضمائر","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-4.js"},{"id":"s3-nahw-11-5","title":"اللغة العربية – النحو: إسناد الأجوف والماضي الناقص إلى الضمائر","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-5.js"},{"id":"s3-nahw-11-6","title":"اللغة العربية – النحو: إسناد المضارع والأمر الناقص إلى الضمائر","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-6.js"},{"id":"s3-nahw-11-7","title":"اللغة العربية – النحو: المصدر وصوغه من الثلاثي وغيره","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-7.js"},{"id":"s3-nahw-11-8","title":"اللغة العربية – النحو: عمل المصدر والمصدر الميمي","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-8.js"},{"id":"s3-nahw-11-9","title":"اللغة العربية – النحو: اسم المرة واسم الهيئة والمصدر الصناعي","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-9.js"},{"id":"s3-nahw-11-10","title":"اللغة العربية – النحو: المصدر الصريح والمصدر المؤول","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-10.js"},{"id":"s3-nahw-11-11","title":"اللغة العربية – النحو: اسم الفاعل وصوغه وعمله","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-11.js"},{"id":"s3-nahw-11-12","title":"اللغة العربية – النحو: صيغ المبالغة وعملها","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-12.js"},{"id":"s3-nahw-11-13","title":"اللغة العربية – النحو: اسم المفعول وصوغه وعمله","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-13.js"},{"id":"s3-nahw-11-14","title":"اللغة العربية – النحو: الصفة المشبهة وصوغها","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-14.js"},{"id":"s3-nahw-11-15","title":"اللغة العربية – النحو: عمل الصفة المشبهة وبقية أوزانها","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-15.js"},{"id":"s3-nahw-11-16","title":"اللغة العربية – النحو: اسم التفضيل وصوغه","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-16.js"},{"id":"s3-nahw-11-17","title":"اللغة العربية – النحو: استعمالات اسم التفضيل","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-17.js"},{"id":"s3-nahw-11-18","title":"اللغة العربية – النحو: اسم الزمان واسم المكان","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-18.js"},{"id":"s3-nahw-11-19","title":"اللغة العربية – النحو: اسم الآلة","unit":"١١. الميزان الصرفي والمشتقات — ص١٥١–١٧٦","file":"s3-nahw-11-19.js"},{"id":"s3-nahw-12-1","title":"اللغة العربية – النحو: همزة الوصل ومواضعها","unit":"١٢. همزتا الوصل والقطع — ص١٧٧–١٧٨","file":"s3-nahw-12-1.js"},{"id":"s3-nahw-12-2","title":"اللغة العربية – النحو: همزة القطع ومواضعها","unit":"١٢. همزتا الوصل والقطع — ص١٧٧–١٧٨","file":"s3-nahw-12-2.js"},{"id":"s3-nahw-13-1","title":"اللغة العربية – النحو: علامات الترقيم ومواضعها","unit":"١٣. علامات الترقيم — ص١٧٩–١٨٠","file":"s3-nahw-13-1.js"},{"id":"s3-nahw-13-2","title":"اللغة العربية – النحو: الشرطة وعلامة التنصيص والشرطتان","unit":"١٣. علامات الترقيم — ص١٧٩–١٨٠","file":"s3-nahw-13-2.js"}] });
})();

// ===================== تالتة ثانوي: فصل خانات المواد (٢٥ ديسمبر ٢٠٢٦) =====================
// كان math وscience خانة واحدة لكل منهما (متوارثة من مصفوفة SEC المشتركة مع s1/s2)،
// والوزارة عندها ٣ كتب رياضيات (بحتة/تطبيقية/إحصاء) و٣ كتب علوم (فيزياء/كيمياء/أحياء) لتالتة.
// الفصل هنا لتالتة فقط؛ s1 وs2 زي ما هما.
(function () {
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var defs = [
    ["pure_math",   "الرياضيات البحتة",        "📐"],
    ["applied_math","الرياضيات التطبيقية",      "📏"],
    ["statistics",  "الإحصاء",                  "📊"],
    ["french",      "اللغة الفرنسية",           "🥐"],
    ["physics",     "الفيزياء",                 "⚡"],
    ["chemistry",   "الكيمياء",                 "⚗️"],
    ["biology",     "الأحياء",                  "🧬"],
    ["history",     "التاريخ",                  "🏛️"],
    ["geography",   "الجغرافيا السياسية",       "🌍"],
    ["psychology",  "علم النفس والاجتماع",      "🧠"],
    ["ict",         "تكنولوجيا المعلومات والاتصالات", "💻"],
    ["citizenship", "التربية الوطنية",          "🇪🇬"],
    ["christian",   "التربية الدينية المسيحية", "⛪"]
  ];
  // شيل الخانتين المجمّعتين من تالتة بس (الدروس بتاعتهما صفر)
  s3.subjects = s3.subjects.filter(function (s) { return s.id !== "math" && s.id !== "science"; });
  defs.forEach(function (d) {
    var id = d[0];
    var ex = s3.subjects.filter(function (s) { return s.id === id; })[0];
    if (ex) { ex.name = d[1]; ex.icon = d[2]; ex.lessons = LESSONS["s3/" + id] || ex.lessons || []; return; }
    s3.subjects.push({ id: id, name: d[1], icon: d[2], lessons: LESSONS["s3/" + id] || [] });
  });
  // الترتيب المطلوب
  var order = ["arabic","story","nahw","pure_math","applied_math","statistics","english","french","physics","chemistry","biology","history","geography","psychology","ict","citizenship","religion","christian"];
  s3.subjects.sort(function (a, b) {
    var ia = order.indexOf(a.id), ib = order.indexOf(b.id);
    if (ia < 0) ia = 99; if (ib < 0) ib = 99;
    return ia - ib;
  });
})();

// ===================== تالتة ثانوي — الرياضيات البحتة (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: pure_Mathematics_ARABIC_Sec3.pdf — 2026/2027، الترم الأول، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − 6.
// ٢٣ درسًا: الجبر والهندسة الفراغية (١١) + التفاضل والتكامل (١٢). صفر أسئلة مأخوذة من خارج صفحات الدرس.
(function () {
  LESSONS["s3/pure_math"] = [
    { id: "s3-pm-1-1", file: "s3-pm-1-1.js", unit: "الوحدة ١: نظرية ذات الحدين — ص٤", title: "نظرية ذات الحدين بأس صحيح موجب" },
    { id: "s3-pm-1-2", file: "s3-pm-1-2.js", unit: "الوحدة ١: نظرية ذات الحدين — ص١٣", title: "إيجاد الحد المشتمل على س من المفكوك" },
    { id: "s3-pm-1-3", file: "s3-pm-1-3.js", unit: "الوحدة ١: نظرية ذات الحدين — ص١٨", title: "النسبة بين حدين متتاليين" },
    { id: "s3-pm-2-1", file: "s3-pm-2-1.js", unit: "الوحدة ٢: الأعداد المركبة — ص٢٤", title: "الصورة المثلثية للعدد المركب" },
    { id: "s3-pm-2-2", file: "s3-pm-2-2.js", unit: "الوحدة ٢: الأعداد المركبة — ص٣٦", title: "نظرية ديموافر" },
    { id: "s3-pm-2-3", file: "s3-pm-2-3.js", unit: "الوحدة ٢: الأعداد المركبة — ص٤١", title: "الجذور التكعيبية للواحد الصحيح" },
    { id: "s3-pm-3-1", file: "s3-pm-3-1.js", unit: "الوحدة ٣: الهندسة والقياس في بعدين وثلاثة أبعاد — ص٤٨", title: "النظام الإحداثي المتعامد في ثلاثة أبعاد" },
    { id: "s3-pm-3-2", file: "s3-pm-3-2.js", unit: "الوحدة ٣: الهندسة والقياس في بعدين وثلاثة أبعاد — ص٥٤", title: "المتجهات في الفراغ" },
    { id: "s3-pm-3-3", file: "s3-pm-3-3.js", unit: "الوحدة ٣: الهندسة والقياس في بعدين وثلاثة أبعاد — ص٦٣", title: "ضرب المتجهات" },
    { id: "s3-pm-4-1", file: "s3-pm-4-1.js", unit: "الوحدة ٤: الخطوط المستقيمة والمستويات في الفراغ — ص٨٠", title: "معادلة المستقيم في الفراغ" },
    { id: "s3-pm-4-2", file: "s3-pm-4-2.js", unit: "الوحدة ٤: الخطوط المستقيمة والمستويات في الفراغ — ص٩٠", title: "معادلة المستوى في الفراغ" },
    { id: "s3-pm-c-1-1", file: "s3-pm-c-1-1.js", unit: "التفاضل — الوحدة ١: الاشتقاق وتطبيقاته — ص١٠٨", title: "الاشتقاق الضمني والبارامترى" },
    { id: "s3-pm-c-2-1", file: "s3-pm-c-2-1.js", unit: "التفاضل — الوحدة ١: الاشتقاق وتطبيقاته — ص١١٣", title: "المشتقات العليا للدالة" },
    { id: "s3-pm-c-3-1", file: "s3-pm-c-3-1.js", unit: "التفاضل — الوحدة ١: الاشتقاق وتطبيقاته — ص١١٧", title: "مشتقات الدوال الأسية واللوغاريتمية" },
    { id: "s3-pm-c-4-1", file: "s3-pm-c-4-1.js", unit: "التفاضل — الوحدة ١: الاشتقاق وتطبيقاته — ص١٢٨", title: "المعدلات الزمنية المرتبطة" },
    { id: "s3-pm-c-1-2", file: "s3-pm-c-1-2.js", unit: "التفاضل — الوحدة ٢: سلوك الدالة ورسم المنحنيات — ص١٣٨", title: "تزايد وتناقص الدوال" },
    { id: "s3-pm-c-2-2", file: "s3-pm-c-2-2.js", unit: "التفاضل — الوحدة ٢: سلوك الدالة ورسم المنحنيات — ص١٤٢", title: "القيم العظمى والصغرى" },
    { id: "s3-pm-c-3-2", file: "s3-pm-c-3-2.js", unit: "التفاضل — الوحدة ٢: سلوك الدالة ورسم المنحنيات — ص١٤٨", title: "دراسة المنحنيات" },
    { id: "s3-pm-c-4-2", file: "s3-pm-c-4-2.js", unit: "التفاضل — الوحدة ٢: سلوك الدالة ورسم المنحنيات — ص١٥٨", title: "تطبيقات على القيم العظمى والصغرى" },
    { id: "s3-pm-c-1-3", file: "s3-pm-c-1-3.js", unit: "التكامل — الوحدة ٣: التكامل المحدد وتطبيقاته — ص١٦٦", title: "تكامل الدوال الأسية واللوغاريتمية" },
    { id: "s3-pm-c-2-3", file: "s3-pm-c-2-3.js", unit: "التكامل — الوحدة ٣: التكامل المحدد وتطبيقاته — ص١٧٢", title: "طرق التكامل" },
    { id: "s3-pm-c-3-3", file: "s3-pm-c-3-3.js", unit: "التكامل — الوحدة ٣: التكامل المحدد وتطبيقاته — ص١٨٢", title: "التكامل المحدد" },
    { id: "s3-pm-c-4-3", file: "s3-pm-c-4-3.js", unit: "التكامل — الوحدة ٣: التكامل المحدد وتطبيقاته — ص١٨٩", title: "تطبيقات على التكامل المحدد" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "pure_math"; })[0];
  if (!sub) { sub = { id: "pure_math", name: "الرياضيات البحتة", icon: "📐", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/pure_math"];
  sub.note = "كتاب الرياضيات البحتة لتالتة ثانوي (الترم الأول): الجبر والهندسة الفراغية + التفاضل والتكامل، ٢٣ درسًا من صفحات الكتاب.";
})();

// ===================== تالتة ثانوي — الرياضيات التطبيقية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: applied_Mathematics_ARABIC_Sec3.pdf — 2026/2027، الترم الأول، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − 4.
// ١٢ درسًا: الاستاتيكا (٥) + الديناميكا (٧) — كل دروس الكتاب المرقّمة.
(function () {
  LESSONS["s3/applied_math"] = [
    { id: "s3-am-1-1", file: "s3-am-1-1.js", unit: "الاستاتيكا — الوحدة ١: العزوم — ص١٠", title: "عزم قوة بالنسبة لنقطة في نظام إحداثي ثنائي الأبعاد" },
    { id: "s3-am-1-2", file: "s3-am-1-2.js", unit: "الاستاتيكا — الوحدة ٢: القوى المستوية — ص٢٢", title: "محصلة القوى المتوازية المستوية" },
    { id: "s3-am-2-2", file: "s3-am-2-2.js", unit: "الاستاتيكا — الوحدة ٢: القوى المستوية — ص٣٢", title: "اتزان مجموعة من القوى المستوية" },
    { id: "s3-am-1-3", file: "s3-am-1-3.js", unit: "الاستاتيكا — الوحدة ٣: الازدواجات — ص٤٢", title: "الازدواجات" },
    { id: "s3-am-2-3", file: "s3-am-2-3.js", unit: "الاستاتيكا — الوحدة ٣: الازدواجات — ص٥٠", title: "الازدواج المحصل" },
    { id: "s3-am-d-1-1", file: "s3-am-d-1-1.js", unit: "الديناميكا — الوحدة ١: الحركة في خط مستقيم — ص٧٢", title: "تفاضل وتكامل الدوال المتجهة" },
    { id: "s3-am-d-1-2", file: "s3-am-d-1-2.js", unit: "الديناميكا — الوحدة ٢: تطبيقات نيوتن — ص٨٨", title: "حركة الأجسام متغيرة الكتلة أو العجلة" },
    { id: "s3-am-d-2-2", file: "s3-am-d-2-2.js", unit: "الديناميكا — الوحدة ٢: تطبيقات نيوتن — ص٩٥", title: "حركة الأجسام المتصلة" },
    { id: "s3-am-d-3-2", file: "s3-am-d-3-2.js", unit: "الديناميكا — الوحدة ٢: تطبيقات نيوتن — ص١١٣", title: "الدفع" },
    { id: "s3-am-d-1-3", file: "s3-am-d-1-3.js", unit: "الديناميكا — الوحدة ٣: الشغل والطاقة والقدرة — ص١٢٤", title: "الشغل" },
    { id: "s3-am-d-2-3", file: "s3-am-d-2-3.js", unit: "الديناميكا — الوحدة ٣: الشغل والطاقة والقدرة — ص١٣٦", title: "الطاقة" },
    { id: "s3-am-d-3-3", file: "s3-am-d-3-3.js", unit: "الديناميكا — الوحدة ٣: الشغل والطاقة والقدرة — ص١٥٠", title: "القدرة" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "applied_math"; })[0];
  if (!sub) { sub = { id: "applied_math", name: "الرياضيات التطبيقية", icon: "📏", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/applied_math"];
  sub.note = "كتاب الرياضيات التطبيقية لتالتة ثانوي (الترم الأول): الاستاتيكا والديناميكا، ١٢ درسًا من صفحات الكتاب.";
})();

// ===================== تالتة ثانوي — الفيزياء (٢٥ ديسمبر ٢٠٢٦) =====================
// كتاب الفيزياء لتالتة ثانوي — الترم الأول. دروس تُضاف درسًا درسًا من باني المادة.
(function () {
  LESSONS["s3/physics"] = (LESSONS["s3/physics"] || []).concat([
    { id: "s3-physics-1-1", file: "s3-physics-1-1.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الأول — ص٣–٤", title: "التيار الكهربي وقانون أوم (المفاهيم الأساسية)" },
    { id: "s3-physics-1-2", file: "s3-physics-1-2.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الأول — ص٤–٧", title: "توصيل المقاومات على التوالي وعلى التوازي" },
    { id: "s3-physics-1-3", file: "s3-physics-1-3.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الأول", title: "الفيزياء – الفصل الأول: قانون أوم للدائرة المغلقة والمقاومة الداخلية" },
    { id: "s3-physics-1-4", file: "s3-physics-1-4.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الأول", title: "الفيزياء – الفصل الأول: قانونا كيرتشوف" },
    { id: "s3-physics-1-5", file: "s3-physics-1-5.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الأول", title: "الفيزياء – الفصل الأول: أسئلة الكتاب وحلولها (أكمل، اختر، مقال، تمارين)" },
    { id: "s3-physics-2-1", file: "s3-physics-2-1.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثاني — ص٢٧–٣٢", title: "الفيزياء – الفصل الثاني: المجال المغناطيسي للتيار الكهربي (سلك مستقيم، ملف دائري، ملف لولبي)" },
    { id: "s3-physics-2-2", file: "s3-physics-2-2.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثاني — ص٣٣–٣٦", title: "الفيزياء – الفصل الثاني: القوة المؤثرة على سلك يمر به تيار في مجال مغناطيسي" },
    { id: "s3-physics-2-3", file: "s3-physics-2-3.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثاني — ص٣٦–٤٠", title: "الفيزياء – الفصل الثاني: العزم المؤثر على ملف يمر به تيار والجلفانومتر" },
    { id: "s3-physics-2-4", file: "s3-physics-2-4.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثاني — ص٤١–٤٣", title: "الفيزياء – الفصل الثاني: تحويل الجلفانومتر إلى أميتر وفولتميتر والأوميتر" },
    { id: "s3-physics-2-5", file: "s3-physics-2-5.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثاني — ص٤٤–٤٩", title: "الفيزياء – الفصل الثاني: الأوميتر والأجهزة الرقمية وملخص الفصل وقوانينه" },
    { id: "s3-physics-2-6", file: "s3-physics-2-6.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثاني — ص٥٠–٥٣", title: "الفيزياء – الفصل الثاني: أسئلة الكتاب وتمارينه محلولة" },
    { id: "s3-physics-3-1", file: "s3-physics-3-1.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثالث — ص٥٥–٦٥", title: "الفيزياء – الفصل الثالث: الحث الكهرومغناطيسي وقانون فاراداي وقاعدة لنز" },
    { id: "s3-physics-3-2", file: "s3-physics-3-2.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثالث — ص٦٦–٧٢", title: "الفيزياء – الفصل الثالث: المولد الكهربي والتيار المتردد وتقويمه" },
    { id: "s3-physics-3-3", file: "s3-physics-3-3.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثالث — ص٧٢–٧٧", title: "الفيزياء – الفصل الثالث: المحول الكهربي وكفاءته ونقل الطاقة" },
    { id: "s3-physics-3-4", file: "s3-physics-3-4.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثالث — ص٧٨–٧٩", title: "الفيزياء – الفصل الثالث: محرك التيار الكهربي المستمر" },
    { id: "s3-physics-3-5", file: "s3-physics-3-5.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثالث — ص٨٤–٨٧", title: "الفيزياء – الفصل الثالث: أسئلة الفصل — الاختيار من متعدد والتعريفات والمقال" },
    { id: "s3-physics-3-6", file: "s3-physics-3-6.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الثالث — ص٨٨–٨٩", title: "الفيزياء – الفصل الثالث: تمارين الفصل — المسائل العشر محلولة" },
    { id: "s3-physics-4-1", file: "s3-physics-4-1.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٠–٩١", title: "الفيزياء – الفصل الرابع: التيار المتردد والأميتر الحراري ودائرة المقاومة الأومية" },
    { id: "s3-physics-4-2", file: "s3-physics-4-2.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٢–٩٣", title: "الفيزياء – الفصل الرابع: الملف في دائرة التيار المتردد والمفاعلة الحثية" },
    { id: "s3-physics-4-3", file: "s3-physics-4-3.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٤–٩٥", title: "الفيزياء – الفصل الرابع: المكثف في دائرة التيار المتردد والمفاعلة السعوية" },
    { id: "s3-physics-4-4", file: "s3-physics-4-4.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٦", title: "الفيزياء – الفصل الرابع: المكثفات على التوازي والمعاوقة ودائرة R-L على التوالي" },
    { id: "s3-physics-4-5", file: "s3-physics-4-5.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٧", title: "الفيزياء – الفصل الرابع: المعاوقة وزاوية الطور في دائرة R-L على التوالي" },
    { id: "s3-physics-4-6", file: "s3-physics-4-6.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٨", title: "الفيزياء – الفصل الرابع: دائرتا R-C و R-L-C على التوالي والمعاوقة" },
    { id: "s3-physics-4-7", file: "s3-physics-4-7.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص٩٩", title: "الفيزياء – الفصل الرابع: خواص دوائر التيار المتردد والقدرة الكهربية" },
    { id: "s3-physics-4-8", file: "s3-physics-4-8.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص١٠٠", title: "الفيزياء – الفصل الرابع: الدائرة المهتزة Oscillating circuit" },
    { id: "s3-physics-4-9", file: "s3-physics-4-9.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص١٠١", title: "الفيزياء – الفصل الرابع: خمود الاهتزاز وتردد الدائرة المهتزة" },
    { id: "s3-physics-4-10", file: "s3-physics-4-10.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص١٠٢", title: "الفيزياء – الفصل الرابع: دائرة الرنين Tuning circuit" },
    { id: "s3-physics-4-11", file: "s3-physics-4-11.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص١٠٣", title: "الفيزياء – الفصل الرابع: تلخيص الفصل وقوانينه" },
    { id: "s3-physics-4-12", file: "s3-physics-4-12.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص١٠٤", title: "الفيزياء – الفصل الرابع: تمارين الفصل (٣–١١) محلولة" },
    { id: "s3-physics-4-13", file: "s3-physics-4-13.js", unit: "الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية — الفصل الرابع — ص١٠٥", title: "الفيزياء – الفصل الرابع: تمارين الفصل (١٢ و١٣) محلولة" },
    { id: "s3-physics-5-1", file: "s3-physics-5-1.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١٠٨–١٠٩", title: "الفيزياء – الفصل الخامس: مقدمة الفيزياء الحديثة وإشعاع الجسم الأسود" },
    { id: "s3-physics-5-2", file: "s3-physics-5-2.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٠", title: "الفيزياء – الفصل الخامس: تطبيقات الإشعاع وتعريف الجسم الأسود" },
    { id: "s3-physics-5-3", file: "s3-physics-5-3.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١١", title: "الفيزياء – الفصل الخامس: تفسير بلانك والانبعاث الحراري" },
    { id: "s3-physics-5-4", file: "s3-physics-5-4.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٢", title: "الفيزياء – الفصل الخامس: ظاهرة التأثير الكهروضوئي" },
    { id: "s3-physics-5-5", file: "s3-physics-5-5.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٣", title: "الفيزياء – الفصل الخامس: تفسير أينشتاين للتأثير الكهروضوئي" },
    { id: "s3-physics-5-6", file: "s3-physics-5-6.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٤", title: "الفيزياء – الفصل الخامس: ظاهرة كومبتون وخواص الفوتون" },
    { id: "s3-physics-5-7", file: "s3-physics-5-7.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٥–١١٦", title: "الفيزياء – الفصل الخامس: قوة حزمة الفوتونات والطول الموجي للفوتون" },
    { id: "s3-physics-5-8", file: "s3-physics-5-8.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٧–١١٨", title: "الفيزياء – الفصل الخامس: ازدواجية الموجة والجسيم والمجهر الإلكتروني" },
    { id: "s3-physics-5-9", file: "s3-physics-5-9.js", unit: "الوحدة الثانية: مقدمة في الفيزياء الحديثة — الفصل الخامس — ص١١٩–١٢٠", title: "الفيزياء – الفصل الخامس: ملخص الفصل وتمارينه" },
    { id: "s3-physics-6-1", file: "s3-physics-6-1.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٢", title: "الفيزياء – الفصل السادس: نموذج بور لذرة الهيدروجين" },
    { id: "s3-physics-6-2", file: "s3-physics-6-2.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٣", title: "الفيزياء – الفصل السادس: فرضا بور الثاني والثالث وإثارة الذرة" },
    { id: "s3-physics-6-3", file: "s3-physics-6-3.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٤", title: "الفيزياء – الفصل السادس: طاقة مستوى الهيدروجين والمتسلسلات" },
    { id: "s3-physics-6-4", file: "s3-physics-6-4.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٥–١٢٦", title: "الفيزياء – الفصل السادس: المتسلسلات الخمس والمطياف" },
    { id: "s3-physics-6-5", file: "s3-physics-6-5.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٧", title: "الفيزياء – الفصل السادس: أجزاء المطياف وأنواع الأطياف" },
    { id: "s3-physics-6-6", file: "s3-physics-6-6.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٨", title: "الفيزياء – الفصل السادس: طيف الامتصاص وخطوط فرونهوفر والأشعة السينية" },
    { id: "s3-physics-6-7", file: "s3-physics-6-7.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٢٩", title: "الفيزياء – الفصل السادس: أنبوبة كولدج وطيف الأشعة السينية" },
    { id: "s3-physics-6-8", file: "s3-physics-6-8.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٣٠", title: "الفيزياء – الفصل السادس: تفسير الطيف المميز والطيف المتصل" },
    { id: "s3-physics-6-9", file: "s3-physics-6-9.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٣١", title: "الفيزياء – الفصل السادس: التطبيقات الهامة للأشعة السينية" },
    { id: "s3-physics-6-10", file: "s3-physics-6-10.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٣٢", title: "الفيزياء – الفصل السادس: تلخيص الفصل" },
    { id: "s3-physics-6-11", file: "s3-physics-6-11.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السادس — ص١٣٣", title: "الفيزياء – الفصل السادس: أسئلة وتمارين الفصل" },
    { id: "s3-physics-7-1", file: "s3-physics-7-1.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٣٥", title: "الفيزياء – الفصل السابع: مقدمة الليزر ومستويات الإثارة" },
    { id: "s3-physics-7-10", file: "s3-physics-7-10.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٤", title: "الفيزياء – الفصل السابع: خطوات الفعل الليزري بالرسم" },
    { id: "s3-physics-7-11", file: "s3-physics-7-11.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٥", title: "الفيزياء – الفصل السابع: الإسكان المعكوس بالمستوى الثالث شبه المستقر" },
    { id: "s3-physics-7-12", file: "s3-physics-7-12.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٦", title: "الفيزياء – الفصل السابع: الانعكاسات المتتالية وخروج الشعاع" },
    { id: "s3-physics-7-13", file: "s3-physics-7-13.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٧", title: "الفيزياء – الفصل السابع: ليزر الهيليوم-نيون" },
    { id: "s3-physics-7-14", file: "s3-physics-7-14.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٨", title: "الفيزياء – الفصل السابع: استمرار عمل الليزر وتطبيقاته" },
    { id: "s3-physics-7-15", file: "s3-physics-7-15.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٩", title: "الفيزياء – الفصل السابع: الهولوجرافي (التصوير المجسم)" },
    { id: "s3-physics-7-16", file: "s3-physics-7-16.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٥٠", title: "الفيزياء – الفصل السابع: تطبيقات الليزر في الطب وغيره" },
    { id: "s3-physics-7-17", file: "s3-physics-7-17.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٥١", title: "الفيزياء – الفصل السابع: تلخيص الفصل (١)" },
    { id: "s3-physics-7-18", file: "s3-physics-7-18.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٥٢", title: "الفيزياء – الفصل السابع: تلخيص الفصل (٢)" },
    { id: "s3-physics-7-19", file: "s3-physics-7-19.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٥٣", title: "الفيزياء – الفصل السابع: أسئلة وتمارين الفصل" },
    { id: "s3-physics-7-2", file: "s3-physics-7-2.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٣٦", title: "الفيزياء – الفصل السابع: الانبعاث التلقائي والانبعاث المستحث" },
    { id: "s3-physics-7-3", file: "s3-physics-7-3.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٣٧", title: "الفيزياء – الفصل السابع: مقارنة الانبعاث التلقائي والمستحث" },
    { id: "s3-physics-7-4", file: "s3-physics-7-4.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٣٨", title: "الفيزياء – الفصل السابع: خصائص أشعة الليزر — النقاء الطيفي" },
    { id: "s3-physics-7-5", file: "s3-physics-7-5.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٣٩", title: "الفيزياء – الفصل السابع: توازي حزمة الليزر" },
    { id: "s3-physics-7-6", file: "s3-physics-7-6.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٠", title: "الفيزياء – الفصل السابع: ثبات قطر الحزمة والترابط والشدة" },
    { id: "s3-physics-7-7", file: "s3-physics-7-7.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤١", title: "الفيزياء – الفصل السابع: الشدة وعدم خضوع الليزر للتربيع العكسي" },
    { id: "s3-physics-7-8", file: "s3-physics-7-8.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٢", title: "الفيزياء – الفصل السابع: العناصر الأساسية لليزر" },
    { id: "s3-physics-7-9", file: "s3-physics-7-9.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل السابع — ص١٤٣", title: "الفيزياء – الفصل السابع: التجويف الرنيني ونظرية عمل الليزر" },
    { id: "s3-physics-8-1", file: "s3-physics-8-1.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٥٥", title: "الفيزياء – الفصل الثامن: مقدمة الإلكترونيات وأشباه الموصلات النقية" },
    { id: "s3-physics-8-10", file: "s3-physics-8-10.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٤", title: "الفيزياء – الفصل الثامن: تقويم التيار المتردد ورمز الدايود" },
    { id: "s3-physics-8-11", file: "s3-physics-8-11.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٥", title: "الفيزياء – الفصل الثامن: التوليف الإلكتروني" },
    { id: "s3-physics-8-12", file: "s3-physics-8-12.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٦", title: "الفيزياء – الفصل الثامن: الترانزستور" },
    { id: "s3-physics-8-13", file: "s3-physics-8-13.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٧", title: "الفيزياء – الفصل الثامن: الترانزستور كمكبر وكمفتاح" },
    { id: "s3-physics-8-14", file: "s3-physics-8-14.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٨", title: "الفيزياء – الفصل الثامن: الترانزستور كمفتاح Switch" },
    { id: "s3-physics-8-15", file: "s3-physics-8-15.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٩", title: "الفيزياء – الفصل الثامن: الإلكترونيات الرقمية" },
    { id: "s3-physics-8-16", file: "s3-physics-8-16.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٧٠", title: "الفيزياء – الفصل الثامن: البوابات المنطقية وبوابة العاكس" },
    { id: "s3-physics-8-17", file: "s3-physics-8-17.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٧١", title: "الفيزياء – الفصل الثامن: بوابة التوافق AND" },
    { id: "s3-physics-8-18", file: "s3-physics-8-18.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٧٢", title: "الفيزياء – الفصل الثامن: بوابة الاختيار OR" },
    { id: "s3-physics-8-19", file: "s3-physics-8-19.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٧٣", title: "الفيزياء – الفصل الثامن: تلخيص الفصل (١)" },
    { id: "s3-physics-8-2", file: "s3-physics-8-2.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٥٦", title: "الفيزياء – الفصل الثامن: بلورة السيليكون النقية" },
    { id: "s3-physics-8-20", file: "s3-physics-8-20.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٧٤", title: "الفيزياء – الفصل الثامن: أسئلة وتمارين الفصل" },
    { id: "s3-physics-8-3", file: "s3-physics-8-3.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٥٧", title: "الفيزياء – الفصل الثامن: الفجوة والإلكترون الحر والاتزان الحراري" },
    { id: "s3-physics-8-4", file: "s3-physics-8-4.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٥٨", title: "الفيزياء – الفصل الثامن: حركة الفجوات والتعطيم بالشوائب" },
    { id: "s3-physics-8-5", file: "s3-physics-8-5.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٥٩", title: "الفيزياء – الفصل الثامن: الذرة المانحة والمستقبلة ونوعا التوصيل" },
    { id: "s3-physics-8-6", file: "s3-physics-8-6.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٠", title: "الفيزياء – الفصل الثامن: قانون فعل الكتلة والمكونات الإلكترونية" },
    { id: "s3-physics-8-7", file: "s3-physics-8-7.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦١", title: "الفيزياء – الفصل الثامن: مجموعات المكونات الإلكترونية" },
    { id: "s3-physics-8-8", file: "s3-physics-8-8.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٢", title: "الفيزياء – الفصل الثامن: الوصلة الثنائية pn" },
    { id: "s3-physics-8-9", file: "s3-physics-8-9.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — الفصل الثامن — ص١٦٣", title: "الفيزياء – الفصل الثامن: التوصيل الأمامي والعكسي في الوصلة" },
    { id: "s3-physics-9-1", file: "s3-physics-9-1.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٧٥", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (١)" },
    { id: "s3-physics-9-2", file: "s3-physics-9-2.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٧٦", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (٢)" },
    { id: "s3-physics-9-3", file: "s3-physics-9-3.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٧٧", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (٣)" },
    { id: "s3-physics-9-4", file: "s3-physics-9-4.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٧٨", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (٤)" },
    { id: "s3-physics-9-5", file: "s3-physics-9-5.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٧٩", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (٥)" },
    { id: "s3-physics-9-6", file: "s3-physics-9-6.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٨٠", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (٦)" },
    { id: "s3-physics-9-7", file: "s3-physics-9-7.js", unit: "الوحدة الثالثة: مقدمة في الفيزياء الحديثة — المراجعة العامة — ص١٨١", title: "الفيزياء – المراجعة العامة: أسئلة ومسائل عامة (٧)" }
  ]);
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "physics"; })[0];
  if (!sub) { sub = { id: "physics", name: "الفيزياء", icon: "⚡", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/physics"];
  sub.note = "كتاب الفيزياء لتالتة ثانوي (الترم الأول): الوحدة الأولى الكهربية التيارية، تُضاف الدروس تدريجيًا.";
})();


// ===================== تالتة ثانوي — الكيمياء (٢٥ ديسمبر ٢٠٢٦) =====================
// كتاب Chemistry_Arabic_Sec3.pdf — ٢٠٢٦/٢٠٢٧، الترم الأول، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٦.
(function () {
  LESSONS["s3/chemistry"] = [
    { id: "s3-chem-1-1", file: "s3-chem-1-1.js", unit: "الباب الأول: العناصر الانتقالية — ص١–٣", title: "العناصر الانتقالية وموقعها في الجدول الدوري والأهمية الاقتصادية" },
    { id: "s3-chem-1-2", file: "s3-chem-1-2.js", unit: "الباب الأول: العناصر الانتقالية — ص٤–٦", title: "التركيب الإلكتروني وحالات التأكسد وتعريف العنصر الانتقالي" },
    { id: "s3-chem-1-3", file: "s3-chem-1-3.js", unit: "الباب الأول: العناصر الانتقالية — ص٧–٩", title: "الخواص العامة والمغناطيسية والنشاط الحفزي" },
    { id: "s3-chem-1-4", file: "s3-chem-1-4.js", unit: "الباب الأول: العناصر الانتقالية — ص١٠–١٤", title: "الحديد: الخامات والاستخلاص وإنتاج الصلب والسبائك" },
    { id: "s3-chem-1-5", file: "s3-chem-1-5.js", unit: "الباب الأول: العناصر الانتقالية — ص١٥–١٨", title: "الخواص الكيميائية للحديد وأكاسيده الثلاثة" },
    { id: "s3-chem-1-6", file: "s3-chem-1-6.js", unit: "الباب الأول: العناصر الانتقالية — ص١٩–٢٢", title: "التقويم: أسئلة نهاية الباب الأول" },
    { id: "s3-chem-2-1", file: "s3-chem-2-1.js", unit: "الباب الثاني: التحليل الكيميائي — ص٢٤–٢٦", title: "التحليل الكيميائي: أهداف الباب وتراكم معرفي وأنواع التحليل" },
    { id: "s3-chem-2-2", file: "s3-chem-2-2.js", unit: "الباب الثاني: التحليل الكيميائي — ص٢٧–٢٩", title: "الكشف عن الأنيونات: مجموعة حمض الهيدروكلوريك المخفف" },
    { id: "s3-chem-2-3", file: "s3-chem-2-3.js", unit: "الباب الثاني: التحليل الكيميائي — ص٢٩–٣١", title: "الكشف عن الأنيونات: حمض الكبريتيك المركز وكلوريد الباريوم" },
    { id: "s3-chem-2-4", file: "s3-chem-2-4.js", unit: "الباب الثاني: التحليل الكيميائي — ص٣١–٣٣", title: "الكشف عن الكاتيونات (الشق القاعدي)" },
    { id: "s3-chem-2-5", file: "s3-chem-2-5.js", unit: "الباب الثاني: التحليل الكيميائي — ص٣٤–٣٧", title: "التحليل الكمي الحجمي والمعايرة" },
    { id: "s3-chem-2-6", file: "s3-chem-2-6.js", unit: "الباب الثاني: التحليل الكيميائي — ص٣٨–٣٩", title: "التحليل الكمي الكتلي: التطاير والترسيب" },
    { id: "s3-chem-2-7", file: "s3-chem-2-7.js", unit: "الباب الثاني: التحليل الكيميائي — ص٤٠–٤٢", title: "التقويم: أسئلة نهاية الباب الثاني" },
    { id: "s3-chem-3-1", file: "s3-chem-3-1.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٤٤–٤٦", title: "مفهوم الاتزان الكيميائي والتفاعلات التامة والانعكاسية" },
    { id: "s3-chem-3-2", file: "s3-chem-3-2.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٤٧–٤٨", title: "معدل التفاعل والعوامل المؤثرة فيه وقانون فعل الكتلة" },
    { id: "s3-chem-3-3", file: "s3-chem-3-3.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٤٩–٥٠", title: "ثابت الاتزان Kc وحساباته ودلالته" },
    { id: "s3-chem-3-4", file: "s3-chem-3-4.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٥١–٥٣", title: "نظرية التصادم وطاقة التنشيط وأثر الحرارة والضغط وKp وقاعدة لوشاتليه" },
    { id: "s3-chem-3-5", file: "s3-chem-3-5.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٥٤–٥٦", title: "الحفازة والضوء والاتزان الأيوني في محاليل الإلكتروليتات" },
    { id: "s3-chem-3-6", file: "s3-chem-3-6.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٥٧–٦٠", title: "أيون الهيدرونيوم وقانون استفالد ودرجة التفكك" },
    { id: "s3-chem-3-7", file: "s3-chem-3-7.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٦١–٦٤", title: "القواعد الضعيفة وتأين الماء وpH وحاصل الإذابة" },
    { id: "s3-chem-3-8", file: "s3-chem-3-8.js", unit: "الباب الثالث: الاتزان الكيميائي — ص٦٥–٦٨", title: "التقويم: أسئلة نهاية الباب الثالث" },
    { id: "s3-chem-4-1", file: "s3-chem-4-1.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٦٩–٧٣", title: "الكيمياء – الباب الرابع: الكيمياء الكهربية والخلايا الجلفانية" },
    { id: "s3-chem-4-2", file: "s3-chem-4-2.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٧٥–٧٧", title: "قطب الهيدروجين القياسي وسلسلة الجهود الكهربية وحساب القوة الدافعة" },
    { id: "s3-chem-4-3", file: "s3-chem-4-3.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٧٨–٧٩", title: "الخلايا الأولية وخلية الزئبق وخلية الوقود" },
    { id: "s3-chem-4-4", file: "s3-chem-4-4.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٨٠–٨٢", title: "الخلايا الثانوية وبطارية الرصاص والليثيوم" },
    { id: "s3-chem-4-5", file: "s3-chem-4-5.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٨٣–٨٥", title: "تفاعلات بطارية الليثيوم وتآكل المعادن" },
    { id: "s3-chem-4-6", file: "s3-chem-4-6.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٨٦–٨٨", title: "الوقاية من الصدأ والخلايا الإلكتروليتية" },
    { id: "s3-chem-4-7", file: "s3-chem-4-7.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٨٩–٩٠", title: "قوانين فاراداي للتحليل الكهربي" },
    { id: "s3-chem-4-8", file: "s3-chem-4-8.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٩١–٩٤", title: "مسائل فاراداي المحلولة وتطبيقات التحليل الكهربي" },
    { id: "s3-chem-4-9", file: "s3-chem-4-9.js", unit: "الباب الرابع: الكيمياء الكهربية — ص٩٥–٩٧", title: "الكيمياء – الباب الرابع: تقويم الباب (الكيمياء الكهربية)" },
    { id: "s3-chem-5-1", file: "s3-chem-5-1.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٣", title: "الكيمياء – الباب الخامس: الفرق بين المركبات العضوية وغير العضوية" },
    { id: "s3-chem-5-2", file: "s3-chem-5-2.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٤", title: "الكيمياء – الباب الخامس: الصيغة الجزيئية والصيغة البنائية" },
    { id: "s3-chem-5-3", file: "s3-chem-5-3.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٥", title: "الكيمياء – الباب الخامس: صيغة جزيئية لمركبين مختلفين" },
    { id: "s3-chem-5-4", file: "s3-chem-5-4.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٦", title: "الكيمياء – الباب الخامس: متشكلات C5H12 والكشف عن الكربون والهيدروجين" },
    { id: "s3-chem-5-5", file: "s3-chem-5-5.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٧", title: "الكيمياء – الباب الخامس: المشاهدة والاستنتاج وتصنيف المركبات العضوية" },
    { id: "s3-chem-5-6", file: "s3-chem-5-6.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٨", title: "الكيمياء – الباب الخامس: تقسيم الهيدروكربونات والألكانات" },
    { id: "s3-chem-5-7", file: "s3-chem-5-7.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٠٩", title: "الكيمياء – الباب الخامس: أول عشرة ألكانات والسلسلة المتجانسة" },
    { id: "s3-chem-5-8", file: "s3-chem-5-8.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٠", title: "الكيمياء – الباب الخامس: استخدامات الألكانات وشق الألكيل وتسمية IUPAC" },
    { id: "s3-chem-5-9", file: "s3-chem-5-9.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١١", title: "الكيمياء – الباب الخامس: خطوات تسمية الألكانات" },
    { id: "s3-chem-5-10", file: "s3-chem-5-10.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٢", title: "الكيمياء – الباب الخامس: ترتيب الفروع وتدريب التسمية" },
    { id: "s3-chem-5-11", file: "s3-chem-5-11.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٣", title: "الكيمياء – الباب الخامس: الميثان — وجوده وتحضيره" },
    { id: "s3-chem-5-12", file: "s3-chem-5-12.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٤", title: "الكيمياء – الباب الخامس: الخواص العامة للألكانات" },
    { id: "s3-chem-5-13", file: "s3-chem-5-13.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٥", title: "الكيمياء – الباب الخامس: مشتقات الألكانات الهالوجينية واستخداماتها" },
    { id: "s3-chem-5-14", file: "s3-chem-5-14.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٦", title: "الكيمياء – الباب الخامس: التكسير الحراري والأهمية الاقتصادية للألكانات" },
    { id: "s3-chem-5-15", file: "s3-chem-5-15.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٧", title: "الكيمياء – الباب الخامس: الألكينات — تعريفها وقانونها وتسميتها" },
    { id: "s3-chem-5-16", file: "s3-chem-5-16.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٨", title: "الكيمياء – الباب الخامس: الإيثين وتحضيره في المعمل" },
    { id: "s3-chem-5-17", file: "s3-chem-5-17.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١١٩", title: "الكيمياء – الباب الخامس: خواص الألكينات الفيزيائية والكيميائية" },
    { id: "s3-chem-5-18", file: "s3-chem-5-18.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٠", title: "الكيمياء – الباب الخامس: إضافة الهالوجينات وهاليدات الهيدروجين" },
    { id: "s3-chem-5-19", file: "s3-chem-5-19.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢١", title: "الكيمياء – الباب الخامس: قاعدة ماركو نيكوف وإضافة الماء والأكسدة" },
    { id: "s3-chem-5-20", file: "s3-chem-5-20.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٢", title: "الكيمياء – الباب الخامس: تفاعل باير والإيثلين جليكول والبلمرة" },
    { id: "s3-chem-5-21", file: "s3-chem-5-21.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٣", title: "الكيمياء – الباب الخامس: بلمرة الإيثين والبولي إيثيلين" },
    { id: "s3-chem-5-22", file: "s3-chem-5-22.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٤", title: "الكيمياء – الباب الخامس: جدول البوليمرات والبلمرة بالتكاثف" },
    { id: "s3-chem-5-23", file: "s3-chem-5-23.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٥", title: "الكيمياء – الباب الخامس: الألكاينات — تعريفها وقانونها وتسميتها" },
    { id: "s3-chem-5-24", file: "s3-chem-5-24.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٦", title: "الكيمياء – الباب الخامس: الإيثاين — تحضيره واحتراقه" },
    { id: "s3-chem-5-25", file: "s3-chem-5-25.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٧", title: "الكيمياء – الباب الخامس: تفاعلات إضافة الإيثاين" },
    { id: "s3-chem-5-26", file: "s3-chem-5-26.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٨", title: "الكيمياء – الباب الخامس: من الإيثانال إلى الألكانات الحلقية" },
    { id: "s3-chem-5-27", file: "s3-chem-5-27.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٢٩", title: "الكيمياء – الباب الخامس: المركبات الأروماتية وصيغة البنزين" },
    { id: "s3-chem-5-28", file: "s3-chem-5-28.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٠", title: "الكيمياء – الباب الخامس: تحضير البنزين في الصناعة" },
    { id: "s3-chem-5-29", file: "s3-chem-5-29.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣١", title: "الكيمياء – الباب الخامس: تحضير البنزين في المختبر وتسمية مشتقاته" },
    { id: "s3-chem-5-30", file: "s3-chem-5-30.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٢", title: "الكيمياء – الباب الخامس: مشتقات البنزين ثنائية الإحلال (أورثو وميتا وبارا)" },
    { id: "s3-chem-5-31", file: "s3-chem-5-31.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٣", title: "الكيمياء – الباب الخامس: ثلاثي الإحلال وخواص البنزين وهدرجته" },
    { id: "s3-chem-5-32", file: "s3-chem-5-32.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٤", title: "الكيمياء – الباب الخامس: هلجنة البنزين وتفاعلات الإحلال" },
    { id: "s3-chem-5-33", file: "s3-chem-5-33.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٥", title: "الكيمياء – الباب الخامس: الألكلة (فريدل-كرافت) والنيترة" },
    { id: "s3-chem-5-34", file: "s3-chem-5-34.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٦", title: "الكيمياء – الباب الخامس: تحضير T.N.T والسلفنة وصناعة المنظفات" },
    { id: "s3-chem-5-35", file: "s3-chem-5-35.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٧", title: "الكيمياء – الباب الخامس: تقويم الهيدروكربونات (١)" },
    { id: "s3-chem-5-36", file: "s3-chem-5-36.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٨", title: "الكيمياء – الباب الخامس: تقويم الهيدروكربونات (٢)" },
    { id: "s3-chem-5-37", file: "s3-chem-5-37.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٣٩", title: "الكيمياء – الباب الخامس: تقويم الهيدروكربونات (٣)" },
    { id: "s3-chem-5-38", file: "s3-chem-5-38.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٠", title: "الكيمياء – الباب الخامس: تقويم الهيدروكربونات (٤) — علل والكشف عن العناصر" },
    { id: "s3-chem-5-39", file: "s3-chem-5-39.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤١", title: "الكيمياء – الباب الخامس: تقويم الهيدروكربونات (٥) — أسئلة التحضير والتفاعل" },
    { id: "s3-chem-5-40", file: "s3-chem-5-40.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٢", title: "الكيمياء – الباب الخامس: تقويم الهيدروكربونات (٦) — معادلات أنواع التفاعلات" },
    { id: "s3-chem-5-41", file: "s3-chem-5-41.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٣", title: "الكيمياء – الباب الخامس: المجموعات الوظيفية وأقسام المركبات العضوية" },
    { id: "s3-chem-5-42", file: "s3-chem-5-42.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٤", title: "الكيمياء – الباب الخامس: الكحولات والفينولات وتسميتها الشائعة" },
    { id: "s3-chem-5-43", file: "s3-chem-5-43.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٥", title: "الكيمياء – الباب الخامس: تسمية الكحولات بنظام الأيوباك" },
    { id: "s3-chem-5-44", file: "s3-chem-5-44.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٦", title: "الكيمياء – الباب الخامس: تصنيف الكحولات" },
    { id: "s3-chem-5-45", file: "s3-chem-5-45.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٧", title: "الكيمياء – الباب الخامس: الإيثانول وطرق تحضيره بالتخمير" },
    { id: "s3-chem-5-46", file: "s3-chem-5-46.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٨", title: "الكيمياء – الباب الخامس: تحضير الإيثانول بهيدرة الإيثين" },
    { id: "s3-chem-5-47", file: "s3-chem-5-47.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٤٩", title: "الكيمياء – الباب الخامس: الطريقة العامة لتحضير الكحولات" },
    { id: "s3-chem-5-48", file: "s3-chem-5-48.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٠", title: "الكيمياء – الباب الخامس: الخواص الفيزيائية للكحولات" },
    { id: "s3-chem-5-49", file: "s3-chem-5-49.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥١", title: "الكيمياء – الباب الخامس: حمضية الكحولات وتفاعلها مع الفلزات النشطة" },
    { id: "s3-chem-5-50", file: "s3-chem-5-50.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٢", title: "الكيمياء – الباب الخامس: الأسترة وتفاعل الكحول مع الأحماض الهالوجينية" },
    { id: "s3-chem-5-51", file: "s3-chem-5-51.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٣", title: "الكيمياء – الباب الخامس: أكسدة الكحولات الأولية" },
    { id: "s3-chem-5-52", file: "s3-chem-5-52.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٤", title: "الكيمياء – الباب الخامس: أكسدة الكحولات الثانوية والثالثية ونزع الماء" },
    { id: "s3-chem-5-53", file: "s3-chem-5-53.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٥", title: "الكيمياء – الباب الخامس: الإيثر والأهمية الاقتصادية للإيثانول" },
    { id: "s3-chem-5-54", file: "s3-chem-5-54.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٦", title: "الكيمياء – الباب الخامس: الكحولات ثنائية وثلاثية الهيدروكسيل" },
    { id: "s3-chem-5-55", file: "s3-chem-5-55.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٧", title: "الكيمياء – الباب الخامس: الفينولات وطرق الحصول على الفينول" },
    { id: "s3-chem-5-56", file: "s3-chem-5-56.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٨", title: "الكيمياء – الباب الخامس: خواص الفينول ومقارنته بالكحول" },
    { id: "s3-chem-5-57", file: "s3-chem-5-57.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٥٩", title: "الكيمياء – الباب الخامس: نيترة الفينول وبوليمر الباكليت" },
    { id: "s3-chem-5-58", file: "s3-chem-5-58.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٠", title: "الكيمياء – الباب الخامس: الباكليت والكشف عن الفينول" },
    { id: "s3-chem-5-59", file: "s3-chem-5-59.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦١", title: "الكيمياء – الباب الخامس: تقويم الكحولات والفينولات (١)" },
    { id: "s3-chem-5-60", file: "s3-chem-5-60.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٢", title: "الكيمياء – الباب الخامس: تقويم الكحولات والفينولات (٢)" },
    { id: "s3-chem-5-61", file: "s3-chem-5-61.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٣", title: "الكيمياء – الباب الخامس: الأحماض الكربوكسيلية" },
    { id: "s3-chem-5-62", file: "s3-chem-5-62.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٤", title: "الكيمياء – الباب الخامس: أنواع الأحماض الكربوكسيلية وتسميتها" },
    { id: "s3-chem-5-63", file: "s3-chem-5-63.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٥", title: "الكيمياء – الباب الخامس: جدول أسماء الأحماض وتحضير حمض الأسيتيك" },
    { id: "s3-chem-5-64", file: "s3-chem-5-64.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٦", title: "الكيمياء – الباب الخامس: الخواص العامة للأحماض الأليفاتية" },
    { id: "s3-chem-5-65", file: "s3-chem-5-65.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٧", title: "الكيمياء – الباب الخامس: تكوين الأسترات واختزال الأحماض والكشف عن الأسيتيك" },
    { id: "s3-chem-5-66", file: "s3-chem-5-66.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٨", title: "الكيمياء – الباب الخامس: الأحماض الكربوكسيلية الأروماتية" },
    { id: "s3-chem-5-67", file: "s3-chem-5-67.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٦٩", title: "الكيمياء – الباب الخامس: الأحماض العضوية في حياتنا" },
    { id: "s3-chem-5-68", file: "s3-chem-5-68.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٠", title: "الكيمياء – الباب الخامس: الأسكوربيك والسلسليك والأحماض الأمينية" },
    { id: "s3-chem-5-69", file: "s3-chem-5-69.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧١", title: "الكيمياء – الباب الخامس: تقويم الأحماض العضوية (١)" },
    { id: "s3-chem-5-70", file: "s3-chem-5-70.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٢", title: "الكيمياء – الباب الخامس: تقويم الأحماض العضوية (٢)" },
    { id: "s3-chem-5-71", file: "s3-chem-5-71.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٣", title: "الكيمياء – الباب الخامس: الأسترات" },
    { id: "s3-chem-5-72", file: "s3-chem-5-72.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٤", title: "الكيمياء – الباب الخامس: خواص الأسترات والتحلل المائي" },
    { id: "s3-chem-5-73", file: "s3-chem-5-73.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٥", title: "الكيمياء – الباب الخامس: التحلل القاعدي والأمونيا والأسترات في الغذاء" },
    { id: "s3-chem-5-74", file: "s3-chem-5-74.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٦", title: "الكيمياء – الباب الخامس: أسترات الطعام والدهون والزيوت" },
    { id: "s3-chem-5-75", file: "s3-chem-5-75.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٧", title: "الكيمياء – الباب الخامس: التصبن والبولي استرات والأسترات الطبية" },
    { id: "s3-chem-5-76", file: "s3-chem-5-76.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٨", title: "الكيمياء – الباب الخامس: زيت الروج والأسبرين" },
    { id: "s3-chem-5-77", file: "s3-chem-5-77.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٧٩", title: "الكيمياء – الباب الخامس: تقويم الأسترات" },
    { id: "s3-chem-5-78", file: "s3-chem-5-78.js", unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص١٨٠", title: "الكيمياء – الباب الخامس: تقويم نهاية الباب" },
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "chemistry"; })[0];
  if (!sub) { sub = { id: "chemistry", name: "الكيمياء", icon: "⚗️", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/chemistry"];
  sub.note = "كتاب الكيمياء لتالتة ثانوي (الترم الأول): الأبواب الأربعة (العناصر الانتقالية، التحليل الكيميائي، الاتزان الكيميائي، الكيمياء الكهربية).";
})();

// ===================== تالتة ثانوي — تكنولوجيا المعلومات (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: ICT_AR_Sec3.pdf — تكنولوجيا المعلومات والاتصالات، الصف الثالث الثانوي، وزارة التربية والتعليم.
// الترقيم المطبوع = رقم صفحة الـPDF − ١. الكتاب المتاح يضم الوحدة الأولى (ص٥–٥٠): النظم العددية، مشروع VB.NET، مشروع PHP.
(function () {
  LESSONS["s3/ict"] = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة ١: مشروع تحويل عدد بين النظم العددية — ص٦", title: "النظم العددية والتحويل بينها" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة ١: مشروع تحويل عدد بين النظم العددية — ص٢٧", title: "تنفيذ المشروع بلغة VB.NET" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة ١: مشروع تحويل عدد بين النظم العددية — ص٣٧", title: "إنتاج المشروع بلغة PHP" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/ict"];
  sub.note = "كتاب تكنولوجيا المعلومات لتالتة ثانوي (الوحدة الأولى): النظم العددية، ومشروع التحويل بينها بلغة VB.NET ثم PHP.";
})();

// ===================== تالتة ثانوي — التربية الدينية الإسلامية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Islamic_religion_Sec3.pdf — التربية الدينية الإسلامية، الصف الثالث الثانوي، وزارة التربية والتعليم.
// الترقيم المطبوع = رقم صفحة الـPDF − ٦. الوحدات الست كاملة (١٨ درسًا): ص٢–١٣٥.
(function () {
  LESSONS["s3/religion"] = [
    { id: "s3-rel-1-1", file: "s3-rel-1-1.js", unit: "الوحدة الأولى — ص٢–٥", title: "من وصايا لقمان الحكيم (سورة لقمان)" },
    { id: "s3-rel-1-2", file: "s3-rel-1-2.js", unit: "الوحدة الأولى — ص١٣–١٤", title: "الدعوة إلى الله" },
    { id: "s3-rel-1-3", file: "s3-rel-1-3.js", unit: "الوحدة الأولى — ص٢٠–٢٢", title: "دروس من غزوات الرسول ﷺ" },
    { id: "s3-rel-2-1", file: "s3-rel-2-1.js", unit: "الوحدة الثانية — ص٣٠–٣٢", title: "من السنن الكونية" },
    { id: "s3-rel-2-2", file: "s3-rel-2-2.js", unit: "الوحدة الثانية — ص٣٩–٤٠", title: "فضل الصلاة" },
    { id: "s3-rel-2-3", file: "s3-rel-2-3.js", unit: "الوحدة الثانية — ص٤٧–٤٨", title: "الملائكة وجوهر الإيمان" },
    { id: "s3-rel-3-1", file: "s3-rel-3-1.js", unit: "الوحدة الثالثة — ص٥٤–٥٧", title: "جزاء الابتلاء" },
    { id: "s3-rel-3-2", file: "s3-rel-3-2.js", unit: "الوحدة الثالثة — ص٥٩–٦٢", title: "الإسلام وقبول الآخر" },
    { id: "s3-rel-3-3", file: "s3-rel-3-3.js", unit: "الوحدة الثالثة — ص٦٥–٦٧", title: "الإمام البخاري" },
    { id: "s3-rel-4-1", file: "s3-rel-4-1.js", unit: "الوحدة الرابعة — ص٧٢–٧٥", title: "الإسلام وعالم الغيب" },
    { id: "s3-rel-4-2", file: "s3-rel-4-2.js", unit: "الوحدة الرابعة — ص٧٧–٧٩", title: "أساليب الرسول ﷺ في الدعوة" },
    { id: "s3-rel-4-3", file: "s3-rel-4-3.js", unit: "الوحدة الرابعة — ص٨٢–٨٦", title: "الإسلام وتحرير العقل" },
    { id: "s3-rel-5-1", file: "s3-rel-5-1.js", unit: "الوحدة الخامسة — ص٩٠–٩٢", title: "الإسلام وفقه التكافل" },
    { id: "s3-rel-5-2", file: "s3-rel-5-2.js", unit: "الوحدة الخامسة — ص١٠٠–١٠٢", title: "التكافل في الميراث" },
    { id: "s3-rel-5-3", file: "s3-rel-5-3.js", unit: "الوحدة الخامسة — ص١٠٧–١١٢", title: "سماحة الإسلام في احتساب الزكاة" },
    { id: "s3-rel-6-1", file: "s3-rel-6-1.js", unit: "الوحدة السادسة — ص١١٦–١٢٤", title: "سورة النور: آداب وأحكام" },
    { id: "s3-rel-6-2", file: "s3-rel-6-2.js", unit: "الوحدة السادسة — ص١٢٧–١٣١", title: "من قصص الأنبياء في تحقيق العفة" },
    { id: "s3-rel-6-3", file: "s3-rel-6-3.js", unit: "الوحدة السادسة — ص١٣٢–١٣٥", title: "صيانة الأعراض في الإسلام" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "religion"; })[0];
  if (!sub) { sub = { id: "religion", name: "التربية الدينية الإسلامية", icon: "🕌", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/religion"];
  sub.note = "كتاب التربية الدينية الإسلامية لتالتة ثانوي (الترم الأول): الوحدات الست كاملة، ١٨ درسًا من صفحات الكتاب.";
})();

// ===================== تالتة ثانوي — علم النفس (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Psychology_Sociology_Sec3.pdf — علم النفس والاجتماع، الصف الثالث الثانوي، وزارة التربية والتعليم.
// الترقيم المطبوع = رقم صفحة الـPDF − ٥. الجزء المبني هنا هو «علم النفس» (١٠ فصول في ٣ وحدات).
(function () {
  LESSONS["s3/psychology"] = [
    { id: "s3-psy-1-1", file: "s3-psy-1-1.js", unit: "الوحدة ١: الذكاء والتعلم — ص٥", title: "الذكاء الواحد والذكاءات المتعددة" },
    { id: "s3-psy-1-2", file: "s3-psy-1-2.js", unit: "الوحدة ١: الذكاء والتعلم — ص١٠", title: "نظريات التعلم وتطبيقاتها التربوية" },
    { id: "s3-psy-1-3", file: "s3-psy-1-3.js", unit: "الوحدة ١: الذكاء والتعلم — ص١٩", title: "مبادئ التعلم الجيد وأسس الاستذكار الفعال" },
    { id: "s3-psy-2-1", file: "s3-psy-2-1.js", unit: "الوحدة ٢: النمو الإنساني — ص٢٨", title: "النمو: تعريفه ومبادئه والعوامل المؤثرة فيه" },
    { id: "s3-psy-2-2", file: "s3-psy-2-2.js", unit: "الوحدة ٢: النمو الإنساني — ص٣٣", title: "النمو في مرحلة الطفولة (الرضاعة – المبكرة – الوسطى – المتأخرة)" },
    { id: "s3-psy-2-3", file: "s3-psy-2-3.js", unit: "الوحدة ٢: النمو الإنساني — ص٤١", title: "النمو في المراهقة" },
    { id: "s3-psy-3-1", file: "s3-psy-3-1.js", unit: "الوحدة ٣: الشخصية وأساليب التوافق — ص٤٦", title: "الشخصية" },
    { id: "s3-psy-3-2", file: "s3-psy-3-2.js", unit: "الوحدة ٣: الشخصية وأساليب التوافق — ص٥١", title: "الاتجاهات والقيم" },
    { id: "s3-psy-3-3", file: "s3-psy-3-3.js", unit: "الوحدة ٣: الشخصية وأساليب التوافق — ص٥٧", title: "أساليب التوافق" },
    { id: "s3-psy-3-4", file: "s3-psy-3-4.js", unit: "الوحدة ٣: الشخصية وأساليب التوافق — ص٦٧", title: "أساليب حل الصراعات ومواجهة الإحباطات" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "psychology"; })[0];
  if (!sub) { sub = { id: "psychology", name: "علم النفس", icon: "🧠", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/psychology"];
  sub.note = "كتاب علم النفس والاجتماع لتالتة ثانوي: ١٠ فصول في علم النفس (الذكاء والتعلم، النمو الإنساني، الشخصية والتوافق).";
})();

// ===================== تالتة ثانوي — الإحصاء (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Statistics_Arabic_Sec3.pdf — 2026/2027، الترم الأول، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − 4.
// ١٥ درسًا: كل دروس الكتاب الخمس وحدات (٥+٣+٣+٤+٣... الوحدات: الارتباط والانحدار، مقاييس متقدمة، الاحتمال، المتغيرات العشوائية، التوزيع الطبيعي).
(function () {
  LESSONS["s3/statistics"] = [
    { id: "s3-stats-1-1", file: "s3-stats-1-1.js", unit: "الوحدة ١: الارتباط والانحدار — ص٤", title: "الارتباط" },
    { id: "s3-stats-2-1", file: "s3-stats-2-1.js", unit: "الوحدة ١: الارتباط والانحدار — ص١٦", title: "الانحدار" },
    { id: "s3-stats-1-2", file: "s3-stats-1-2.js", unit: "الوحدة ٢: مقاييس متقدمة — ص٢٨", title: "عرض وتمثيل البيانات باستخدام طريقة «الساق والأوراق»" },
    { id: "s3-stats-2-2", file: "s3-stats-2-2.js", unit: "الوحدة ٢: مقاييس متقدمة — ص٣٤", title: "الرباعيات وتمثيلها بيانيًا" },
    { id: "s3-stats-3-2", file: "s3-stats-3-2.js", unit: "الوحدة ٢: مقاييس متقدمة — ص٤٤", title: "نصف المدى الربيعي" },
    { id: "s3-stats-1-3", file: "s3-stats-1-3.js", unit: "الوحدة ٣: الاحتمال — ص٥٠", title: "حساب الاحتمال" },
    { id: "s3-stats-2-3", file: "s3-stats-2-3.js", unit: "الوحدة ٣: الاحتمال — ص٦٨", title: "الاحتمال الشرطي" },
    { id: "s3-stats-3-3", file: "s3-stats-3-3.js", unit: "الوحدة ٣: الاحتمال — ص٧٧", title: "الأحداث المستقلة" },
    { id: "s3-stats-1-4", file: "s3-stats-1-4.js", unit: "الوحدة ٤: المتغيرات العشوائية — ص٨٦", title: "المتغير العشوائي المتقطع" },
    { id: "s3-stats-2-4", file: "s3-stats-2-4.js", unit: "الوحدة ٤: المتغيرات العشوائية — ص٩٣", title: "التوقع (المتوسط) والتباين للمتغير العشوائي المتقطع" },
    { id: "s3-stats-3-4", file: "s3-stats-3-4.js", unit: "الوحدة ٤: المتغيرات العشوائية — ص١٠٠", title: "التوزيع الهندسي وتوزيع ذي الحدين" },
    { id: "s3-stats-4-4", file: "s3-stats-4-4.js", unit: "الوحدة ٤: المتغيرات العشوائية — ص١١٠", title: "دالة كثافة الاحتمال للمتغير العشوائي المتصل" },
    { id: "s3-stats-1-5", file: "s3-stats-1-5.js", unit: "الوحدة ٥: التوزيع الطبيعي — ص١١٨", title: "التوزيع الطبيعي" },
    { id: "s3-stats-2-5", file: "s3-stats-2-5.js", unit: "الوحدة ٥: التوزيع الطبيعي — ص١٣٢", title: "بعض التطبيقات العملية للتوزيع الطبيعي" },
    { id: "s3-stats-3-5", file: "s3-stats-3-5.js", unit: "الوحدة ٥: التوزيع الطبيعي — ص١٣٨", title: "التقدير الإحصائي وفترات الثقة" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "statistics"; })[0];
  if (!sub) { sub = { id: "statistics", name: "الإحصاء", icon: "📊", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/statistics"];
  sub.note = "كتاب الإحصاء لتالتة ثانوي (الترم الأول): ١٥ درسًا من صفحات الكتاب، من الارتباط والانحدار إلى التقدير الإحصائي وفترات الثقة.";
})();

// ===================== تالتة ثانوي — التربية الوطنية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: National_Education_Sec3_tr1.pdf — التربية الوطنية، الصف الثالث الثانوي، وزارة التربية والتعليم.
// الترقيم المطبوع = رقم صفحة الـPDF − ٦. الفصول الأربعة كاملة (١٢ درسًا): ص٢–٤٦.
(function () {
  LESSONS["s3/citizenship"] = [
    { id: "s3-cit-1-1", file: "s3-cit-1-1.js", unit: "الفصل الأول — ص٢–٦", title: "القانون والأخلاق" },
    { id: "s3-cit-1-2", file: "s3-cit-1-2.js", unit: "الفصل الأول — ص٧–١٢", title: "الدستور والدستور المصري ٢٠١٤م" },
    { id: "s3-cit-1-3", file: "s3-cit-1-3.js", unit: "الفصل الأول — ص١٣–١٤", title: "المحكمة الدستورية العليا وأهمية الدستور والقانون" },
    { id: "s3-cit-2-1", file: "s3-cit-2-1.js", unit: "الفصل الثاني — ص١٦–٢٠", title: "الديمقراطية: المفهوم والنشأة والتطور" },
    { id: "s3-cit-2-2", file: "s3-cit-2-2.js", unit: "الفصل الثاني — ص٢١–٢٣", title: "خصائص الديمقراطية وأهميتها ومقوماتها" },
    { id: "s3-cit-2-3", file: "s3-cit-2-3.js", unit: "الفصل الثاني — ص٢٣–٢٦", title: "صور الديمقراطية وتحديات تحقيقها" },
    { id: "s3-cit-3-1", file: "s3-cit-3-1.js", unit: "الفصل الثالث — ص٢٨–٣١", title: "الأحزاب السياسية: المفهوم والشروط والخصائص والأهداف" },
    { id: "s3-cit-3-2", file: "s3-cit-3-2.js", unit: "الفصل الثالث — ص٣٢–٣٤", title: "وظائف الأحزاب ومراحل الحياة الحزبية في مصر" },
    { id: "s3-cit-4-1", file: "s3-cit-4-1.js", unit: "الفصل الرابع — ص٣٦–٣٨", title: "المشاركة السياسية (المفهوم والخصائص والصور والدوافع)" },
    { id: "s3-cit-4-2", file: "s3-cit-4-2.js", unit: "الفصل الرابع — ص٣٩–٤١", title: "آليات تفعيل المشاركة السياسية والدستور والتحديات" },
    { id: "s3-cit-4-3", file: "s3-cit-4-3.js", unit: "الفصل الرابع — ص٤٢–٤٤", title: "العملية الانتخابية وأنظمة الانتخابات" },
    { id: "s3-cit-4-4", file: "s3-cit-4-4.js", unit: "الفصل الرابع — ص٤٥–٤٦", title: "الثورات المصرية (دراسة تحليلية)" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "citizenship"; })[0];
  if (!sub) { sub = { id: "citizenship", name: "التربية الوطنية", icon: "🇪🇬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/citizenship"];
  sub.note = "كتاب التربية الوطنية لتالتة ثانوي: الفصول الأربعة كاملة (القانون والدستور، الديمقراطية، الأحزاب، المشاركة السياسية)، ١٢ درسًا من صفحات الكتاب.";
})();

// ===================== تالتة ثانوي — الفرنساوي (٢٥ ديسمبر ٢٠٢٦) =====================
(function () {
  LESSONS["s3/french"] = (LESSONS["s3/french"] || []).concat([
    { id: "s3-french-1-1", unit: "Unité 1", title: "Leçon 1 — Une nouvelle créatrice", file: "s3-french-1-1.js" },
    { id: "s3-french-1-2", unit: "Unité 1", title: "Leçon 2 — Apprendre une langue étrangère", file: "s3-french-1-2.js" }
  ]);
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();

// ===================== تالتة ثانوي — التربية الدينية المسيحية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Christian_religion_Sec3.pdf — التربية الدينية المسيحية، الصف الثالث الثانوي (٢٠٢٦/٢٠٢٧)، وزارة التربية والتعليم.
// الترقيم المطبوع = رقم صفحة الـPDF − ٦. الوحدات الخمس كاملة + مراجعة عامة (١٥ درسًا): ص٢–١٣٦.
(function () {
  LESSONS["s3/christian"] = [
    { id: "s3-chr-1-1", file: "s3-chr-1-1.js", unit: "الوحدة الأولى: العقيدة — ص٢–١١", title: "الأعمال الإلهية للسيد المسيح له المجد" },
    { id: "s3-chr-1-2", file: "s3-chr-1-2.js", unit: "الوحدة الأولى: العقيدة — ص١٢–٢١", title: "الصليب في المسيحية" },
    { id: "s3-chr-1-3", file: "s3-chr-1-3.js", unit: "الوحدة الأولى: العقيدة — ص٢٢–٣١", title: "المجيء الثاني للسيد المسيح" },
    { id: "s3-chr-1-4", file: "s3-chr-1-4.js", unit: "الوحدة الأولى: العقيدة — ص٢٨–٣٣", title: "قيامة الأجساد" },
    { id: "s3-chr-2-1", file: "s3-chr-2-1.js", unit: "الوحدة الثانية: العبادة — ص٣٦–٤٢", title: "فاعلية الكتاب المقدس وعلاقتك به" },
    { id: "s3-chr-2-2", file: "s3-chr-2-2.js", unit: "الوحدة الثانية: العبادة — ص٤٦–٥٠", title: "معالم الطريق الروحي (الخلوة الروحية)" },
    { id: "s3-chr-2-3", file: "s3-chr-2-3.js", unit: "الوحدة الثانية: العبادة — ص٥٣–٦٠", title: "محفوظات" },
    { id: "s3-chr-3-1", file: "s3-chr-3-1.js", unit: "الوحدة الثالثة: قضايا معاصرة — ص٦٢–٧٣", title: "قضية الإلحاد" },
    { id: "s3-chr-3-2", file: "s3-chr-3-2.js", unit: "الوحدة الثالثة: قضايا معاصرة — ص٧٤–٨٢", title: "قضية الإدمان" },
    { id: "s3-chr-4-1", file: "s3-chr-4-1.js", unit: "الوحدة الرابعة: تاريخ الكنيسة — ص٨٤–٩٣", title: "الكنائس والأديرة الأثرية في مصر" },
    { id: "s3-chr-4-2", file: "s3-chr-4-2.js", unit: "الوحدة الرابعة: تاريخ الكنيسة — ص٩٤–١٠٠", title: "العمل المسكوني ومجالس الكنائس" },
    { id: "s3-chr-5-1", file: "s3-chr-5-1.js", unit: "الوحدة الخامسة: القيم والعلاقات — ص١٠٢–١١٣", title: "مفهوم حياة الطهارة وأهميتها" },
    { id: "s3-chr-5-2", file: "s3-chr-5-2.js", unit: "الوحدة الخامسة: القيم والعلاقات — ص١١٤–١٢٣", title: "النجاح رحلة وليس مرحلة" },
    { id: "s3-chr-5-3", file: "s3-chr-5-3.js", unit: "الوحدة الخامسة: القيم والعلاقات — ص١٢٤–١٣٣", title: "الزواج المسيحي" },
    { id: "s3-chr-rev-1", file: "s3-chr-rev-1.js", unit: "الاختبارات العامة — ص١٣٤–١٣٦", title: "الاختبارات العامة (الوحدات الخمس)" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "christian"; })[0];
  if (!sub) { sub = { id: "christian", name: "التربية الدينية المسيحية", icon: "⛪", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/christian"];
  sub.note = "كتاب التربية الدينية المسيحية لتالتة ثانوي: الوحدات الخمس كاملة (العقيدة، العبادة، قضايا معاصرة، تاريخ الكنيسة، القيم والعلاقات)، ١٤ درسًا من صفحات الكتاب + درس مراجعة عامة على الاختبارات العامة (ص١٣٤–١٣٦).";
})();

// ===================== p4/science_en — عناوين محدَّثة + ٣ دروس جديدة (٢٥ ديسمبر ٢٠٢٦) =====================
(function () {
  var L = LESSONS["p4/science_en"]; if (!L) return;
  var T = {
  "p4-scie-1-1": "Features of Living Things & Scientific Observation",
  "p4-scie-2-2": "Complete & Incomplete Metamorphosis",
  "p4-scie-3-1": "Seeds & Germination",
  "p4-scie-4-1": "Light Sources & Focusing Light",
  "p4-scie-5-1": "Vibration & Sound Intensity",
  "p4-scie-6-1": "Wind Energy & Turbines",
  "p4-scie-6-2": "Sail Size",
  "p4-scie-7-1": "Elasticity & Rubber Band Force",
  "p4-scie-8-1": "Soil, Water & Life in Egypt"
};
  for (var i = 0; i < L.length; i++) if (T[L[i].id]) L[i].title = T[L[i].id];
  var ins = function (afterId, row) { for (var j = 0; j < L.length; j++) if (L[j].id === afterId) { L.splice(j + 1, 0, row); return; } };
  ins("p4-scie-8-1", { id: "p4-scie-8-2", unit: "Chapter 8: Soil, Water and Life in Egypt", title: "Moving Heavy Objects", file: "p4-sci-ch8.js" });
  ins("p4-scie-3-2", { id: "p4-scie-3-3", unit: "Chapter 3: How Plants Grow", title: "Flowers and Fruits", file: "p4-sci-ch3.js" });
  ins("p4-scie-4-2", { id: "p4-scie-4-5", unit: "Chapter 4: Characteristics of Light", title: "Sun and Shadow", file: "p4-sci-ch4.js" });
})();

// ===================== تالتة ثانوي — علم الاجتماع (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Psychology_Sociology_Sec3.pdf — علم النفس والاجتماع، الصف الثالث الثانوي، وزارة التربية والتعليم.
// الترقيم المطبوع = رقم صفحة الـPDF − ٥. جزء علم الاجتماع: الوحدات الثلاث كاملة (١١ درسًا): ص٧٤–١١٢.
// ملاحظة للناشر: الدروس دي مش مادة جديدة — بتتضاف لخلية «علم النفس والاجتماع» (id: psychology) تحت دروس علم النفس العشرة.
(function () {
  LESSONS["s3/soc"] = [
    { id: "s3-soc-1-1", file: "s3-soc-1-1.js", unit: "الوحدة ١: علم الاجتماع — ص٧٥–٧٧", title: "النظرية الاجتماعية بناؤها ووظائفها" },
    { id: "s3-soc-1-2", file: "s3-soc-1-2.js", unit: "الوحدة ١: علم الاجتماع — ص٧٨–٨٠", title: "التفاعل الاجتماعي والعلاقات الاجتماعية" },
    { id: "s3-soc-1-3", file: "s3-soc-1-3.js", unit: "الوحدة ١: علم الاجتماع — ص٨١–٨٤", title: "العمليات الاجتماعية" },
    { id: "s3-soc-1-4", file: "s3-soc-1-4.js", unit: "الوحدة ١: علم الاجتماع — ص٨٥–٨٧", title: "الظاهرة الاجتماعية" },
    { id: "s3-soc-2-1", file: "s3-soc-2-1.js", unit: "الوحدة ٢: علم الاجتماع وقضايا التنمية — ص٨٩–٩٢", title: "علاقة علم الاجتماع بالعلوم الأخرى" },
    { id: "s3-soc-2-2", file: "s3-soc-2-2.js", unit: "الوحدة ٢: علم الاجتماع وقضايا التنمية — ص٩٣–٩٤", title: "الثقافة من منظور علم الاجتماع" },
    { id: "s3-soc-2-3", file: "s3-soc-2-3.js", unit: "الوحدة ٢: علم الاجتماع وقضايا التنمية — ص٩٥–٩٧", title: "ثقافة العمل التطوعي" },
    { id: "s3-soc-2-4", file: "s3-soc-2-4.js", unit: "الوحدة ٢: علم الاجتماع وقضايا التنمية — ص٩٨–١٠٠", title: "ثقافة العمل الحر" },
    { id: "s3-soc-3-1", file: "s3-soc-3-1.js", unit: "الوحدة ٣: قضايا اجتماعية — ص١٠٣–١٠٤", title: "توظيف البحوث الاجتماعية في خدمة قضايا التنمية" },
    { id: "s3-soc-3-2", file: "s3-soc-3-2.js", unit: "الوحدة ٣: قضايا اجتماعية — ص١٠٥–١٠٧", title: "العولمة" },
    { id: "s3-soc-3-3", file: "s3-soc-3-3.js", unit: "الوحدة ٣: قضايا اجتماعية — ص١٠٨–١١٢", title: "التطرف" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "psychology"; })[0];
  if (!sub) { sub = { id: "psychology", name: "علم النفس والاجتماع", icon: "🧠", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "علم النفس والاجتماع";
  sub.lessons = (LESSONS["s3/psychology"] || []).concat(LESSONS["s3/soc"]);
  sub.note = "كتاب علم النفس والاجتماع لتالتة ثانوي: ١٠ فصول في علم النفس + الوحدات الثلاث كاملة في علم الاجتماع (النظرية والتفاعل والظاهرة الاجتماعية، وقضايا التنمية: الثقافة والعمل التطوعي والعمل الحر، وقضايا معاصرة: البحوث والعولمة والتطرف) — ٢١ درسًا.";
})();

// ===================== تانية ثانوي — التربية الدينية المسيحية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Christian_religion_Sec2_Tr1.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، الترم الأول، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٦ (متحقَّق من الصفحة نفسها: ص٧٠ = PDF ٧٦ · ص٧٦ = PDF ٨٢).
// ٩ دروس = كل دروس الكتاب (الوحدة الأولى ٤ دروس، الوحدة الثانية ٥ دروس)، من ص٢ إلى ص٧٦.
(function () {
  var rows = [
    { id: "s2-chr-1-1", file: "s2-chr-1-1.js", unit: "الوحدة الأولى", title: "التربية المسيحية – الوحدة الأولى: الصفات الإلهية للسيد المسيح له المجد" },
    { id: "s2-chr-1-2", file: "s2-chr-1-2.js", unit: "الوحدة الأولى", title: "التربية المسيحية – الوحدة الأولى: تدبير الخلاص (القيامة والصعود)" },
    { id: "s2-chr-1-3", file: "s2-chr-1-3.js", unit: "الوحدة الأولى", title: "التربية المسيحية – الوحدة الأولى: استحالة تحريف الكتاب المقدس" },
    { id: "s2-chr-1-4", file: "s2-chr-1-4.js", unit: "الوحدة الأولى", title: "التربية المسيحية – الوحدة الأولى: قانون الإيمان" },
    { id: "s2-chr-2-1", file: "s2-chr-2-1.js", unit: "الوحدة الثانية", title: "التربية المسيحية – الوحدة الثانية: مدرسة الإسكندرية اللاهوتية" },
    { id: "s2-chr-2-2", file: "s2-chr-2-2.js", unit: "الوحدة الثانية", title: "التربية المسيحية – الوحدة الثانية: الأنبا أنطونيوس أبو الرهبان" },
    { id: "s2-chr-2-3", file: "s2-chr-2-3.js", unit: "الوحدة الثانية", title: "التربية المسيحية – الوحدة الثانية: البابا تيموثاوس الأول ومجمع القسطنطينية" },
    { id: "s2-chr-2-4", file: "s2-chr-2-4.js", unit: "الوحدة الثانية", title: "التربية المسيحية – الوحدة الثانية: معالم الحضارة القبطية (القرن الخامس حتى الثالث عشر)" },
    { id: "s2-chr-2-5", file: "s2-chr-2-5.js", unit: "الوحدة الثانية", title: "التربية المسيحية – الوحدة الثانية: محفوظات (الإنجيل والمزامير والصلوات)" }
  ];
  LESSONS["s2/christian"] = rows;
  var s2 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s2"; })[0];
  if (!s2) return;
  var sub = s2.subjects.filter(function (s) { return s.id === "christian"; })[0];
  if (!sub) { sub = { id: "christian", name: "التربية الدينية المسيحية", icon: "✝️", lessons: [] }; s2.subjects.push(sub); }
  sub.name = "التربية الدينية المسيحية"; sub.icon = "✝️";
  sub.lessons = rows;
  sub.note = "كتاب التربية الدينية المسيحية لتانية ثانوي (الترم الأول): ٩ دروس من صفحات الكتاب، من الصفات الإلهية للسيد المسيح إلى المحفوظات.";
})();

// ===================== تالتة ثانوي — الجغرافيا السياسية: التمهيدي + الوحدة الأولى (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Geography_Sec3.pdf — ١٧٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٧ (متحقَّق من الصفحة نفسها: ص١ = PDF ٨ · ص١٠ = PDF ١٧ · ص٣٩ = PDF ٤٦).
// ٥ دروس: الدرس التمهيدي + الوحدة الأولى (٤ دروس)، من ص١ إلى ص٤٢.
(function () {
  var rows = [
    { id: "s3-geo-0-1", file: "s3-geo-0-1.js", unit: "تمهيدي", title: "الجغرافيا السياسية – الدرس التمهيدي: مدخل لدراسة الجغرافيا السياسية" },
    { id: "s3-geo-1-1", file: "s3-geo-1-1.js", unit: "الوحدة الأولى", title: "الجغرافيا السياسية – الوحدة الأولى: الدولة (تعريفها وأنواعها)" },
    { id: "s3-geo-1-2", file: "s3-geo-1-2.js", unit: "الوحدة الأولى", title: "الجغرافيا السياسية – الوحدة الأولى: المقومات الطبيعية لقوة الدولة" },
    { id: "s3-geo-1-3", file: "s3-geo-1-3.js", unit: "الوحدة الأولى", title: "الجغرافيا السياسية – الوحدة الأولى: المقومات البشرية لقوة الدولة" },
    { id: "s3-geo-1-4", file: "s3-geo-1-4.js", unit: "الوحدة الأولى", title: "الجغرافيا السياسية – الوحدة الأولى: النظام السياسي والانتخابي بالدولة" }
  ];
  LESSONS["s3/geography"] = rows;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "geography"; })[0];
  if (!sub) { sub = { id: "geography", name: "الجغرافيا السياسية", icon: "🌍", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "الجغرافيا السياسية"; sub.icon = "🌍";
  sub.lessons = rows;
  sub.note = "كتاب الجغرافيا السياسية لتالتة ثانوي: الدرس التمهيدي + الوحدة الأولى (الدولة، المقومات الطبيعية، المقومات البشرية، النظام السياسي والانتخابي) — ٥ دروس من ص١ إلى ص٤٢، وباقي الوحدات تُضاف على حزم.";
})();


// أولى ثانوي — الفرنساوي: الوحدة الخامسة «Choisir un lieu de vie» (logement) — ٦ دروس، ٣٠٠ سؤال
// الوحدة موجودة في الكتاب (Unité 6، ص٦٨–٧٨) وكانت ناقصة بالكامل من الموقع: الموقع كان فيه ٤ وحدات (٢٤ درسًا).
// إضافة فقط: لا حذف ولا تعديل لأي سطر موجود، والدفع idempotent لو الباتش اتطبق مرتين.
(function () {
  var rows = [
    { id: "s1-fr-5-1", file: "s1-fr-5-1.js", unit: "Unité 5", title: "Unité 5 – Leçon 1 : À l'agence immobilière" },
    { id: "s1-fr-5-2", file: "s1-fr-5-2.js", unit: "Unité 5", title: "Unité 5 – Leçon 2 : Se plaindre et mettre en confiance" },
    { id: "s1-fr-5-3", file: "s1-fr-5-3.js", unit: "Unité 5", title: "Unité 5 – Leçon 3 : Où aimeriez-vous vivre ?" },
    { id: "s1-fr-5-4", file: "s1-fr-5-4.js", unit: "Unité 5", title: "Unité 5 – Leçon 4 : L'interrogation indirecte et les pronoms possessifs" },
    { id: "s1-fr-5-5", file: "s1-fr-5-5.js", unit: "Unité 5", title: "Unité 5 – Point de culture : Vie étudiante — écrire une demande" },
    { id: "s1-fr-5-6", file: "s1-fr-5-6.js", unit: "Unité 5", title: "Unité 5 – Projet final : Mon dossier de logement" }
  ];
  var s1 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s1"; })[0];
  if (!s1) return;
  var fr = s1.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!fr) return;
  fr.lessons = fr.lessons || [];
  var have = {};
  fr.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined" && LESSONS["s1/french"]) {
    var have2 = {};
    LESSONS["s1/french"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s1/french"].push(r); });
  }
  if (!fr.note) {
    fr.note = "كتاب Première langue française (Sec1): ست وحدات في الكتاب. الموقع كان فيه أربع وحدات، والوحدة الخامسة «Choisir un lieu de vie» (logement، ص٦٨–٧٨) أُضيفت كاملة: ٦ دروس، ٣٠٠ سؤال.";
  }
})();

// ===================== تالتة ثانوي — الجغرافيا السياسية: الوحدة الثانية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Geography_Sec3.pdf — ١٧٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٧ (متحقَّق: ص٤٤ = PDF ٥١ · ص٥١ = PDF ٥٨ · ص٦٠ = PDF ٦٧ · ص٧٠ = PDF ٧٧ · ص٧٤ = PDF ٨١).
// الوحدة الثانية كاملة: ٥ دروس (ص٤٤–٨٠). الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-geo-2-1", file: "s3-geo-2-1.js", unit: "الوحدة الثانية", title: "الجغرافيا السياسية – الوحدة الثانية: الحدود السياسية (مفهومها وأهميتها ووظائفها)" },
    { id: "s3-geo-2-2", file: "s3-geo-2-2.js", unit: "الوحدة الثانية", title: "الجغرافيا السياسية – الوحدة الثانية: أنواع الحدود السياسية" },
    { id: "s3-geo-2-3", file: "s3-geo-2-3.js", unit: "الوحدة الثانية", title: "الجغرافيا السياسية – الوحدة الثانية: تطور خريطة العالم السياسية والمشكلات المرتبطة بها" },
    { id: "s3-geo-2-4", file: "s3-geo-2-4.js", unit: "الوحدة الثانية", title: "الجغرافيا السياسية – الوحدة الثانية: مشكلات اقتصادية ذات بعد سياسي" },
    { id: "s3-geo-2-5", file: "s3-geo-2-5.js", unit: "الوحدة الثانية", title: "الجغرافيا السياسية – الوحدة الثانية: مشكلات اجتماعية ذات بعد سياسي" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/geography"]) ? LESSONS["s3/geography"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/geography"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "geography"; })[0];
  if (!sub) { sub = { id: "geography", name: "الجغرافيا السياسية", icon: "🌍", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "الجغرافيا السياسية"; sub.icon = "🌍";
  sub.lessons = cur;
  sub.note = "كتاب الجغرافيا السياسية لتالتة ثانوي: التمهيدي + الوحدة الأولى + الوحدة الثانية (الحدود السياسية وأنواعها، تطور خريطة العالم، مشكلات اقتصادية واجتماعية ذات بعد سياسي) — ١٠ دروس من ص١ إلى ص٨٠.";
})();

// ===================== تالتة ثانوي — الجغرافيا السياسية: الوحدة الثالثة (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Geography_Sec3.pdf — ١٧٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٧ (متحقَّق: ص٨٢ = PDF ٨٩ · ص٩٦ = PDF ١٠٣ · ص٩٧ = PDF ١٠٤ · ص١٠٢ = PDF ١٠٩).
// الوحدة الثالثة كاملة: درسان (ص٨٢–١٠٢). الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-geo-3-1", file: "s3-geo-3-1.js", unit: "الوحدة الثالثة", title: "الجغرافيا السياسية – الوحدة الثالثة، الدرس الأول: التكتلات الاقتصادية" },
    { id: "s3-geo-3-2", file: "s3-geo-3-2.js", unit: "الوحدة الثالثة", title: "الجغرافيا السياسية – الوحدة الثالثة، الدرس الثاني: الأحلاف العسكرية" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/geography"]) ? LESSONS["s3/geography"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/geography"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "geography"; })[0];
  if (!sub) { sub = { id: "geography", name: "الجغرافيا السياسية", icon: "🌍", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "الجغرافيا السياسية"; sub.icon = "🌍";
  sub.lessons = cur;
  sub.note = "كتاب الجغرافيا السياسية لتالتة ثانوي: التمهيدي + الوحدة الأولى + الوحدة الثانية + الوحدة الثالثة (التكتلات الاقتصادية والأحلاف العسكرية) — ١٢ درسًا من ص١ إلى ص١٠٢.";
})();

// ===================== تالتة ثانوي — الجغرافيا السياسية: الوحدة الرابعة (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Geography_Sec3.pdf — ١٧٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٧ (متحقَّق: ص١٠٤ = PDF ١١١ · ص١٠٩ = PDF ١١٦ · ص١١٢ = PDF ١١٩).
// الوحدة الرابعة كاملة: درسان (ص١٠٤–١١٢). الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-geo-4-1", file: "s3-geo-4-1.js", unit: "الوحدة الرابعة", title: "الجغرافيا السياسية – الوحدة الرابعة، الدرس الأول: ماهية العلاقات الدولية" },
    { id: "s3-geo-4-2", file: "s3-geo-4-2.js", unit: "الوحدة الرابعة", title: "الجغرافيا السياسية – الوحدة الرابعة، الدرس الثاني: النظام العالمي الجديد" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/geography"]) ? LESSONS["s3/geography"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/geography"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "geography"; })[0];
  if (!sub) { sub = { id: "geography", name: "الجغرافيا السياسية", icon: "🌍", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "الجغرافيا السياسية"; sub.icon = "🌍";
  sub.lessons = cur;
  sub.note = "كتاب الجغرافيا السياسية لتالتة ثانوي: التمهيدي + الوحدات الأربع كاملة — ١٤ درسًا من ص١ إلى ص١١٢.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل الأول (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص١ = PDF ٥ · ص٢ = PDF ٦ · ص١٢ = PDF ١٦).
// الفصل الأول: الحملة الفرنسية على مصر والشام (١٧٩٨–١٨٠١م) — ص١–١٢.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-1-1", file: "s3-hist-1-1.js", unit: "الفصل الأول", title: "تاريخ مصر والعرب الحديث – الفصل الأول: الحملة الفرنسية على مصر والشام (١٧٩٨–١٨٠١م)" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية على مصر والشام ١٧٩٨–١٨٠١م) — ص١–١٢، وباقي الفصول السبعة جاية.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل الثاني (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص١ = PDF ٥ · ص١٢ = PDF ١٦ · ص٤٢ = PDF ٤٦).
// الفصل الثاني: بناء الدولة الحديثة في مصر مطلع القرن (١٩) وحتى الثورة العربية — ص١٣–٤٢، مقسّم ٣ ملفات بتغطية كاملة بلا فراغ:
//   ٢-١ ص١٣–٢٤ · ٢-٢ ص٢٥–٣١ · ٢-٣ ص٣٢–٤٢.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-2-1", file: "s3-hist-2-1.js", unit: "الفصل الثاني", title: "تاريخ مصر والعرب الحديث – الفصل الثاني (١): الصراع على الحكم وبناء الدولة في عهد محمد علي" },
    { id: "s3-hist-2-2", file: "s3-hist-2-2.js", unit: "الفصل الثاني", title: "تاريخ مصر والعرب الحديث – الفصل الثاني (٢): سياسة مصر الخارجية وحروب محمد علي وتسوية لندن" },
    { id: "s3-hist-2-3", file: "s3-hist-2-3.js", unit: "الفصل الثاني", title: "تاريخ مصر والعرب الحديث – الفصل الثاني (٣): انهيار الاحتكار وعهود عباس وسعيد وإسماعيل" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة حتى الثورة العربية) ص١٣–٤٢ في ٣ دروس — وباقي الفصول جاية.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل الثالث (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص٤٣ = PDF ٤٧ · ص٥٤ = PDF ٥٨ · ص٦٦ = PDF ٧٠).
// الفصل الثالث: مصر منذ الثورة العربية حتى الحرب العالمية الأولى ١٨٨١–١٩١٤م — ص٤٣–٦٦، مقسّم ملفين بتغطية كاملة بلا فراغ:
//   ٣-١ ص٤٣–٥٤ (الأزمة المالية والتدخل الأجنبي والحركة الوطنية والثورة العربية حتى الاحتلال)
//   ٣-٢ ص٥٥–٦٦ (أسباب فشل الثورة وأحوال مصر تحت الاحتلال والكفاح الوطني).
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-3-1", file: "s3-hist-3-1.js", unit: "الفصل الثالث", title: "تاريخ مصر والعرب الحديث – الفصل الثالث (١): الأزمة المالية والتدخل الأجنبي والثورة العربية حتى الاحتلال" },
    { id: "s3-hist-3-2", file: "s3-hist-3-2.js", unit: "الفصل الثالث", title: "تاريخ مصر والعرب الحديث – الفصل الثالث (٢): مصر تحت الاحتلال البريطاني والكفاح الوطني ١٨٨٢–١٩١٤م" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة حتى الثورة العربية) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر منذ الثورة العربية حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين — وباقي الفصول جاية.";
})();
// ===================== تالتة ثانوي — الأحياء: الفصلان ١ و٢ (٢٥ ديسمبر ٢٠٢٦) =====================
// كتاب الأحياء لتالتة ثانوي (الترم الأول) — ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// الفصل الأول: الدعامة والحركة (ص٧–٢٢) — الفصل الثاني: التناسق الهرموني (ص٢٥–٣٨). ١٤ درسًا × ٥٠ سؤالًا.
// البلوك idempotent: لو اتشغل مرتين مفيش صفوف مكررة.
(function () {
  var rows = [
    { id: "s3-bio-1-1", file: "s3-bio-1-1.js", unit: "الفصل الأول: الدعامة والحركة — ص٧", title: "الدعامة في النبات" },
    { id: "s3-bio-1-2", file: "s3-bio-1-2.js", unit: "الفصل الأول: الدعامة والحركة — ص٨–٩", title: "الهيكل المحوري: العمود الفقري والجمجمة والقفص الصدري" },
    { id: "s3-bio-1-3", file: "s3-bio-1-3.js", unit: "الفصل الأول: الدعامة والحركة — ص١٠–١١", title: "الهيكل الطرفي: الأحزمة والأطراف والغضاريف" },
    { id: "s3-bio-1-4", file: "s3-bio-1-4.js", unit: "الفصل الأول: الدعامة والحركة — ص١١–١٣", title: "المفاصل والأربطة والأوتار وأنواع الحركة" },
    { id: "s3-bio-1-5", file: "s3-bio-1-5.js", unit: "الفصل الأول: الدعامة والحركة — ص١٤–١٥", title: "الحركة في النبات والجهاز العضلي في الإنسان" },
    { id: "s3-bio-1-6", file: "s3-bio-1-6.js", unit: "الفصل الأول: الدعامة والحركة — ص١٦–١٧", title: "تركيب العضلة الهيكلية وانتقال السيل العصبي" },
    { id: "s3-bio-1-7", file: "s3-bio-1-7.js", unit: "الفصل الأول: الدعامة والحركة — ص١٨–٢٢", title: "نظرية الخيوط المنزلقة وإجهاد العضلة وتقويم الفصل" },
    { id: "s3-bio-2-1", file: "s3-bio-2-1.js", unit: "الفصل الثاني: التناسق الهرموني — ص٢٥–٢٦", title: "جهاز الغدد الصماء والهرمونات واكتشافها" },
    { id: "s3-bio-2-2", file: "s3-bio-2-2.js", unit: "الفصل الثاني: التناسق الهرموني — ص٢٧–٢٨", title: "أنواع الغدد والغدة النخامية" },
    { id: "s3-bio-2-3", file: "s3-bio-2-3.js", unit: "الفصل الثاني: التناسق الهرموني — ص٢٩–٣٠", title: "هرمونات الجزأين الغدي والعصبي للنخامية" },
    { id: "s3-bio-2-4", file: "s3-bio-2-4.js", unit: "الفصل الثاني: التناسق الهرموني — ص٣٠–٣٢", title: "الغدة الدرقية والغدد جارات الدرقية" },
    { id: "s3-bio-2-5", file: "s3-bio-2-5.js", unit: "الفصل الثاني: التناسق الهرموني — ص٣٢–٣٤", title: "الغدة الكظرية والبنكرياس" },
    { id: "s3-bio-2-6", file: "s3-bio-2-6.js", unit: "الفصل الثاني: التناسق الهرموني — ص٣٥–٣٨", title: "الجلوكاجون والمناسل وهرمونات القناة الهضمية وتقويم الفصل" },
    { id: "s3-bio-2-7", file: "s3-bio-2-7.js", unit: "الفصل الثاني: التناسق الهرموني — ص٢٥–٣٨", title: "أسئلة التحدي ومراجعة شاملة" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "الأحياء"; sub.icon = "🧬";
  sub.lessons = cur;
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢) والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، ١٤ درسًا.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل الرابع (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص٦٧ = PDF ٧١ · ص٧٨ = PDF ٨٢ · ص٨٨ = PDF ٩٢).
// الفصل الرابع: مصر بعد الحرب العالمية الأولى — ص٦٧–٨٨، مقسّم ملفين بتغطية كاملة بلا فراغ:
//   ٤-١ ص٦٧–٧٧ (من ثورة ١٩١٩ إلى معاهدة ١٩٣٦ وحريق القاهرة ١٩٥٢)
//   ٤-٢ ص٧٨–٨٨ (ثورة ٢٣ يوليو ١٩٥٢: العوامل والأحداث والإنجازات).
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-4-1", file: "s3-hist-4-1.js", unit: "الفصل الرابع", title: "تاريخ مصر والعرب الحديث – الفصل الرابع (١): من ثورة ١٩١٩ إلى معاهدة ١٩٣٦ وحريق القاهرة ١٩٥٢" },
    { id: "s3-hist-4-2", file: "s3-hist-4-2.js", unit: "الفصل الرابع", title: "الفصل الرابع (٢): ثورة ٢٣ يوليو ١٩٥٢م — العوامل والأحداث والإنجازات" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة حتى الثورة العربية) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر منذ الثورة العربية حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين، والفصل الرابع (مصر بعد الحرب العالمية الأولى حتى ثورة ٢٣ يوليو ١٩٥٢م) ص٦٧–٨٨ في درسين — وباقي الفصول جاية.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل الخامس (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص٨٩ = PDF ٩٣ · ص٩٤ = PDF ٩٨ · ص٩٩ = PDF ١٠٣).
// الفصل الخامس: التوسع الاستعماري في البلاد العربية قبل الحرب العالمية الأولى حتى الاستقلال — ص٨٩–٩٩، ملف واحد بتغطية كاملة.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-5-1", file: "s3-hist-5-1.js", unit: "الفصل الخامس", title: "تاريخ مصر والعرب الحديث – الفصل الخامس: التوسع الاستعماري في البلاد العربية قبل الحرب العالمية الأولى حتى الاستقلال" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة حتى الثورة العربية) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر منذ الثورة العربية حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين، والفصل الرابع (مصر بعد الحرب العالمية الأولى حتى ثورة ٢٣ يوليو ١٩٥٢م) ص٦٧–٨٨ في درسين، والفصل الخامس (التوسع الاستعماري في البلاد العربية حتى الاستقلال) ص٨٩–٩٩ — وباقي الفصول جاية.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل السادس (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص١٠٠ = PDF ١٠٤ · ص١٠٣ = PDF ١٠٧ · ص١٠٧ = PDF ١١١).
// الفصل السادس: التوسع الاستعماري في البلاد العربية الواقعة تحت الحكم العثماني بعد الحرب العالمية الأولى وحتى الاستقلال — ص١٠٠–١٠٧، ملف واحد.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-6-1", file: "s3-hist-6-1.js", unit: "الفصل السادس", title: "الفصل السادس: التوسع الاستعماري في البلاد العربية بعد الحرب العالمية الأولى وحتى الاستقلال" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة حتى الثورة العربية) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر منذ الثورة العربية حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين، والفصل الرابع (مصر بعد الحرب العالمية الأولى حتى ثورة ٢٣ يوليو ١٩٥٢م) ص٦٧–٨٨ في درسين، والفصل الخامس (التوسع الاستعماري في البلاد العربية حتى الاستقلال) ص٨٩–٩٩، والفصل السادس (البلاد العربية تحت الحكم العثماني بعد الحرب العالمية الأولى حتى الاستقلال) ص١٠٠–١٠٧ — وباقي الفصول جاية.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل السابع (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص١٠٨ = PDF ١١٢ · ص١٢٠ = PDF ١٢٤ · ص١٣٩ = PDF ١٤٣).
// الفصل السابع: مصر وقضايا العالم العربي المعاصر — ص١٠٨–١٣٩، مقسّم إلى ٣ ملفات: ص١٠٨–١١٥ · ص١١٦–١٢٧ · ص١٢٨–١٣٩.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-7-1", file: "s3-hist-7-1.js", unit: "الفصل السابع (١)", title: "تاريخ مصر والعرب الحديث – الفصل السابع (١): الحركة القومية العربية وجامعة الدول العربية ودور مصر في استقلال البلاد العربية" },
    { id: "s3-hist-7-2", file: "s3-hist-7-2.js", unit: "الفصل السابع (٢)", title: "تاريخ مصر والعرب الحديث – الفصل السابع (٢): الصراع العربي الإسرائيلي من وعد بلفور إلى نكسة ١٩٦٧" },
    { id: "s3-hist-7-3", file: "s3-hist-7-3.js", unit: "الفصل السابع (٣)", title: "تاريخ مصر والعرب الحديث – الفصل السابع (٣): من حرب الاستنزاف إلى نصر أكتوبر والدروس المستفادة" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة حتى الثورة العربية) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر منذ الثورة العربية حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين، والفصل الرابع (مصر بعد الحرب العالمية الأولى حتى ثورة ٢٣ يوليو ١٩٥٢م) ص٦٧–٨٨ في درسين، والفصل الخامس (التوسع الاستعماري في البلاد العربية حتى الاستقلال) ص٨٩–٩٩، والفصل السادس (البلاد العربية تحت الحكم العثماني بعد الحرب العالمية الأولى حتى الاستقلال) ص١٠٠–١٠٧، والفصل السابع (مصر وقضايا العالم العربي المعاصر: القومية العربية وجامعة الدول العربية والصراع العربي الإسرائيلي وحرب أكتوبر) ص١٠٨–١٣٩ في ٣ دروس — وباقي الفصل الثامن جاي.";
})();
// ===================== تالتة ثانوي — علم الاجتماع: الوحدة ١ (٢٥ ديسمبر ٢٠٢٦) =====================
// كتاب Psychology_Sociology_Sec3.pdf — علم النفس والاجتماع، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: المطبوعة = PDF − ٥. الوحدة ١: النظرية الاجتماعية والتفاعل والعمليات والظاهرة الاجتماعية (ص٧٥–٨٦).
// البلوك idempotent: لو اتشغل مرتين مفيش صفوف مكررة، وبيحدّث عدد الدروس في ملاحظة المادة.
(function () {
  var rows = [
    { id: "s3-soc-1-1", file: "s3-soc-1-1.js", unit: "الوحدة ١: النظرية الاجتماعية — ص٧٥", title: "علم الاجتماع: النظرية الاجتماعية – بناؤها ووظائفها" },
    { id: "s3-soc-1-2", file: "s3-soc-1-2.js", unit: "الوحدة ١: النظرية الاجتماعية والتفاعل الاجتماعي — ص٧٨", title: "علم الاجتماع: التفاعل الاجتماعي والعلاقات الاجتماعية" },
    { id: "s3-soc-1-3", file: "s3-soc-1-3.js", unit: "الوحدة ١: العمليات الاجتماعية — ص٨١", title: "علم الاجتماع: العمليات الاجتماعية" },
    { id: "s3-soc-1-4", file: "s3-soc-1-4.js", unit: "الوحدة ١: الظاهرة الاجتماعية — ص٨٥", title: "علم الاجتماع: الظاهرة الاجتماعية" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/soc"]) ? LESSONS["s3/soc"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/soc"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "psychology"; })[0];
  if (!sub) return;
  sub.name = "علم النفس والاجتماع";
  sub.lessons = (LESSONS["s3/psychology"] || []).concat(LESSONS["s3/soc"]);
  sub.note = "كتاب علم النفس والاجتماع لتالتة ثانوي: ١٠ فصول في علم النفس + الوحدات الثلاث في علم الاجتماع (النظرية والتفاعل والظاهرة الاجتماعية، وقضايا التنمية: الثقافة والعمل التطوعي والعمل الحر، وقضايا معاصرة: البحوث والعولمة والتطرف) — " + sub.lessons.length + " درسًا.";
})();
// ===================== تالتة ثانوي — التاريخ: الفصل الثامن (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٤ (متحقَّق: ص١٤٠ = PDF ١٤٤ · ص١٤٢ = PDF ١٤٦).
// الفصل الثامن والأخير: ثورة ٢٥ يناير ٢٠١١م و٣٠ يونيو ٢٠١٣م — ص١٤٠–١٤٢، ملف واحد.
// ص١٤٣–١٤٨ «نماذج أسئلة استرشادية للصف الثالث الثانوي» على المنهج كله، وليست فصلًا دراسيًا.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-hist-8-1", file: "s3-hist-8-1.js", unit: "الفصل الثامن", title: "الفصل الثامن: ثورة ٢٥ يناير ٢٠١١م و٣٠ يونيو ٢٠١٣م" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي كامل: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين، والفصل الرابع (من ثورة ١٩١٩ إلى ٢٣ يوليو ١٩٥٢م) ص٦٧–٨٨ في درسين، والفصل الخامس (التوسع الاستعماري حتى الاستقلال) ص٨٩–٩٩، والفصل السادس (البلاد العربية بعد الحرب العالمية الأولى حتى الاستقلال) ص١٠٠–١٠٧، والفصل السابع (مصر وقضايا العالم العربي المعاصر) ص١٠٨–١٣٩ في ٣ دروس، والفصل الثامن (ثورة ٢٥ يناير ٢٠١١م و٣٠ يونيو ٢٠١٣م) ص١٤٠–١٤٢.";
})();
// ===================== تالتة ثانوي — التاريخ: مراجعة نهائية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: History_Sec3.pdf — ١٥٢ صفحة (مصوّر)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: المطبوعة = PDF − ٤ (متحقَّق: ص١٤٣ = PDF ١٤٧ · ص١٤٨ = PDF ١٥٢).
// ص١٤٣–١٤٨: «نماذج أسئلة استرشادية للصف الثالث الثانوي» على المنهج كله — ٤٥ سؤالًا (٣٨ اختيار + ٧ مقالية) في درس مراجعة واحد بـ٥٠ سؤالًا.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent.
(function () {
  var rows = [
    { id: "s3-hist-rev-1", file: "s3-hist-rev-1.js", unit: "مراجعة نهائية", title: "تاريخ مصر والعرب الحديث – مراجعة نهائية: نماذج أسئلة استرشادية على المنهج كله" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/history"]) ? LESSONS["s3/history"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/history"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "history"; })[0];
  if (!sub) { sub = { id: "history", name: "التاريخ", icon: "🏛️", lessons: [] }; s3.subjects.push(sub); }
  sub.name = "التاريخ"; sub.icon = "🏛️";
  sub.lessons = cur;
  sub.note = "كتاب تاريخ مصر والعرب الحديث لتالتة ثانوي كامل: الفصل الأول (الحملة الفرنسية ١٧٩٨–١٨٠١م) ص١–١٢، والفصل الثاني (بناء الدولة الحديثة) ص١٣–٤٢ في ٣ دروس، والفصل الثالث (مصر حتى الحرب العالمية الأولى) ص٤٣–٦٦ في درسين، والفصل الرابع (من ثورة ١٩١٩ إلى ٢٣ يوليو ١٩٥٢م) ص٦٧–٨٨ في درسين، والفصل الخامس (التوسع الاستعماري حتى الاستقلال) ص٨٩–٩٩، والفصل السادس (البلاد العربية بعد الحرب العالمية الأولى حتى الاستقلال) ص١٠٠–١٠٧، والفصل السابع (مصر وقضايا العالم العربي المعاصر) ص١٠٨–١٣٩ في ٣ دروس، والفصل الثامن (ثورة ٢٥ يناير ٢٠١١م و٣٠ يونيو ٢٠١٣م) ص١٤٠–١٤٢، ثم مراجعة نهائية على المنهج كله بنماذج الأسئلة الاسترشادية ص١٤٣–١٤٨.";
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ٣ و٤ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ٣ مطبوع ١٢ = PDF ١٣ · الدرس ٤ مطبوع ١٦ = PDF ١٧ · الدرس ١٩ = PDF ٢٠).
// الدرس ٣: ص١٢–١٥ · الدرس ٤: ص١٦–١٩. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-3-1", file: "s3-french-3-1.js", unit: "Unité 1 — ص١٢–١٥", title: "Leçon 3 — Suppositions · Donner votre avis (le conditionnel présent)" },
    { id: "s3-french-4-1", file: "s3-french-4-1.js", unit: "Unité 1 — ص١٦–١٩", title: "Leçon 4: Quelle époque ! · Le gymnase de Nancy" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ٥ و٦ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ٥ مطبوع ٢٠ = PDF ٢١ · الدرس ٦ مطبوع ٢٤ = PDF ٢٥ · Bilan 1 مطبوع ٢٩ = PDF ٣٠).
// الدرس ٥: ص٢٠–٢٣ · الدرس ٦: ص٢٤–٢٧ + Bilan 1 ص٢٨–٢٩. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-5-1", file: "s3-french-5-1.js", unit: "Unité 1 — ص٢٠–٢٣", title: "Leçon 5 — La ligne des Cévennes · l'environnement (le subjonctif présent)" },
    { id: "s3-french-6-1", file: "s3-french-6-1.js", unit: "Unité 1 — ص٢٤–٢٩", title: "Leçon 6 — Protection des animaux sauvages · Après la tempête · Bilan 1" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — علم الاجتماع: الدرس الناقص ٢-٥ (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة درس واحد إلى LESSONS["s3/soc"] مع الحفاظ على الـ١١ الموجودين (إضافي فقط، idempotent).
(function () {
  var rows = [
    { id: "s3-soc-2-5", file: "s3-soc-2-5.js", unit: "الوحدة ٢: قضايا التنمية — ص١٠١", title: "علم الاجتماع: تقويم الوحدة الثانية" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/soc"]) ? LESSONS["s3/soc"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/soc"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "psychology"; })[0];
  if (!sub) return;
  sub.name = "علم النفس والاجتماع";
  sub.lessons = (LESSONS["s3/psychology"] || []).concat(LESSONS["s3/soc"]);
  sub.note = "كتاب علم النفس والاجتماع لتالتة ثانوي: ١٠ فصول في علم النفس + الوحدات الثلاث في علم الاجتماع (النظرية والتفاعل والظاهرة الاجتماعية، وقضايا التنمية: الثقافة والعمل التطوعي والعمل الحر، وقضايا معاصرة: البحوث والعولمة والتطرف) — " + sub.lessons.length + " درسًا.";
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ٧ و٨ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ٧ مطبوع ٣٠ = PDF ٣١ · الدرس ٨ مطبوع ٣٤ = PDF ٣٥ · مطبوع ٣٧ = PDF ٣٨).
// الدرس ٧: ص٣٠–٣٣ · الدرس ٨: ص٣٤–٣٧. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-7-1", file: "s3-french-7-1.js", unit: "Unité 2 — ص٣٠–٣٣", title: "Leçon 7 — Les grands événements · la construction passive" },
    { id: "s3-french-8-1", file: "s3-french-8-1.js", unit: "Unité 2 — ص٣٤–٣٧", title: "Leçon 8 — Coup de cœur · pronoms interrogatifs et démonstratifs" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ٩ و١٠ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ٩ مطبوع ٣٨ = PDF ٣٩ · الدرس ١٠ مطبوع ٤٢ = PDF ٤٣ · مطبوع ٤٥ = PDF ٤٦).
// الدرس ٩: ص٣٨–٤١ · الدرس ١٠: ص٤٢–٤٥. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-9-1", file: "s3-french-9-1.js", unit: "Unité 2 — ص٣٨–٤١", title: "Leçon 9 — L'entreprise en difficulté · exprimer la cause et la conséquence" },
    { id: "s3-french-10-1", file: "s3-french-10-1.js", unit: "Unité 2 — ص٤٢–٤٥", title: "Leçon 10 — Accidents de la route · l'enchaînement des idées · exprimer le but" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الأحياء: الفصل الثالث التكاثر في الكائنات الحية (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Biology_ARABIC_Sec3.pdf — الترقيم المطبوع = رقم صفحة الـPDF (إزاحة صفر).
// إضافة فقط: الفصل الثالث كاملًا (ص٤١–٧٢). ص٧٣ أنشطة عملية وص٧٤–٧٦ أسئلة الفصل، مش محتوى دروس.
// الباتش idempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-bio-3-1", file: "s3-bio-3-1.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٤١–٤٤", title: "أهمية التكاثر والتكاثر اللاجنسي" },
    { id: "s3-bio-3-2", file: "s3-bio-3-2.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٤٥–٤٩", title: "التوالد البكري وزراعة الأنسجة والتكاثر الجنسي" },
    { id: "s3-bio-3-3", file: "s3-bio-3-3.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٥٠–٥٤", title: "دورة حياة البلازموديوم والسراخس وتكاثر النباتات الزهرية" },
    { id: "s3-bio-3-4", file: "s3-bio-3-4.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٥٥–٥٩", title: "تكوين البويضات والتلقيح والإخصاب وتكوين البذرة والثمرة" },
    { id: "s3-bio-3-5", file: "s3-bio-3-5.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٦٠–٦٤", title: "تكوين الحيوانات المنوية والبويضة والجهاز التناسلي الأنثوي" },
    { id: "s3-bio-3-6", file: "s3-bio-3-6.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٦٥–٦٩", title: "دورة الطمث والإخصاب والحمل ونمو الجنين" },
    { id: "s3-bio-3-7", file: "s3-bio-3-7.js", unit: "الفصل الثالث: التكاثر في الكائنات الحية — ص٧٠–٧٢", title: "منع الحمل وتعدد المواليد وأطفال الأنابيب والاستنساخ" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر في الكائنات الحية كاملًا (ص٤١–٧٢)، ٢١ درسًا.";
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ١١ و١٢ + Bilan 2 (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ١١ مطبوع ٤٦ = PDF ٤٧ · الدرس ١٢ مطبوع ٥٠ = PDF ٥١ · Bilan 2 مطبوع ٥٥ = PDF ٥٦).
// الدرس ١١: ص٤٦–٤٩ · الدرس ١٢: ص٥٠–٥٣ + Bilan 2 ص٥٤–٥٥. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-11-1", file: "s3-french-11-1.js", unit: "Unité 2 — ص٤٦–٤٩", title: "Leçon 11 — Dépenses des Français · la gradation · différents types de lettres" },
    { id: "s3-french-12-1", file: "s3-french-12-1.js", unit: "Unité 2 — ص٥٠–٥٥", title: "Leçon 12 — Opinions · les constructions relatives · Bilan 2" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الأحياء: الفصل الرابع المناعة (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Biology_ARABIC_Sec3.pdf — الترقيم المطبوع = رقم صفحة الـPDF (إزاحة صفر).
// إضافة فقط: ص٧٩–٨٦ (٣ دروس). ص٧٧ صفحة افتتاحية وص٧٨ فاضية، مش محتوى.
// الباتش idempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-bio-4-1", file: "s3-bio-4-1.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٧٩–٨١", title: "مفهوم المناعة والمناعة التركيبية في النبات" },
    { id: "s3-bio-4-2", file: "s3-bio-4-2.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٨٢–٨٤", title: "المناعة البيروكيميائية في النبات والجهاز المناعي في الإنسان" },
    { id: "s3-bio-4-3", file: "s3-bio-4-3.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٨٥–٨٦", title: "خلايا الدم البيضاء وأنواع الخلايا الليمفاوية" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر في الكائنات الحية كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة (ص٧٩–٨٦ حتى الآن)، ٢٤ درسًا.";
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ١٣ و١٤ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ١٣ مطبوع ٥٦ = PDF ٥٧ · الدرس ١٤ مطبوع ٦٠ = PDF ٦١ · مطبوع ٦٣ = PDF ٦٤).
// الدرس ١٣: ص٥٦–٥٩ · الدرس ١٤: ص٦٠–٦٣. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-13-1", file: "s3-french-13-1.js", unit: "Unité 3 — ص٥٦–٥٩", title: "Leçon 13 — Un chercheur · participe présent et gérondif · Marie Curie · avant et après" },
    { id: "s3-french-14-1", file: "s3-french-14-1.js", unit: "Unité 3 — ص٦٠–٦٣", title: "Leçon 14 — École, écoles · préfixes et suffixes · la dérivation" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الأحياء: الفصل الرابع (تكملة، ٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص٨٧–٩٦ (٣ دروس). الباتش idempotent.
(function () {
  var rows = [
    { id: "s3-bio-4-4", file: "s3-bio-4-4.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٨٧–٨٩", title: "الخلايا البلعمية والأنتيجينات والمواد المساعدة والأجسام المضادة" },
    { id: "s3-bio-4-5", file: "s3-bio-4-5.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٩٠–٩٢", title: "طرق عمل الأجسام المضادة والمناعة الطبيعية" },
    { id: "s3-bio-4-6", file: "s3-bio-4-6.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٩٣–٩٦", title: "المناعة المكتسبة الخلطية والخلوية" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة (ص٧٩–٩٦ حتى الآن)، ٢٧ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: ختام الفصل الرابع (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص٩٧–٩٨ (درس واحد يكمّل الفصل الرابع). الباتش idempotent.
(function () {
  var rows = [
    { id: "s3-bio-4-7", file: "s3-bio-4-7.js", unit: "الفصل الرابع: المناعة في الكائنات الحية — ص٩٧–٩٨", title: "تثبيط الاستجابة المناعية ومراحل المناعة المكتسبة" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، ٢٨ درسًا.";
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرسان ١٥ و١٦ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ١٥ مطبوع ٦٤ = PDF ٦٥ · مطبوع ٦٧ = PDF ٦٨ · الدرس ١٦ مطبوع ٦٨ = PDF ٦٩ · مطبوع ٧١ = PDF ٧٢).
// الدرس ١٥: ص٦٤–٦٧ · الدرس ١٦: ص٦٨–٧١. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-15-1", file: "s3-french-15-1.js", unit: "Unité 3 — ص٦٤–٦٧", title: "Leçon 15 — Projets · l'expression du futur" },
    { id: "s3-french-16-1", file: "s3-french-16-1.js", unit: "Unité 3 — ص٦٨–٧١", title: "Leçon 16 — La Terre se réchauffe · la détermination · la mise en relief" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الأحياء: الباب الثاني، الفصل الأول (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٠٥–١١١ (درسان). الباتش idempotent.
(function () {
  var rows = [
    { id: "s3-bio-5-1", file: "s3-bio-5-1.js", unit: "الفصل الأول: الحمض النووي DNA والمعلومات الوراثية — ص١٠٥–١٠٨", title: "الأدلة على أن DNA هو المادة الوراثية" },
    { id: "s3-bio-5-2", file: "s3-bio-5-2.js", unit: "الفصل الأول: الحمض النووي DNA والمعلومات الوراثية — ص١٠٩–١١١", title: "تركيب DNA وكميته في الخلايا واللولب المزدوج" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني البيولوجيا الجزيئية من ص١٠٥، ٣٠ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: الباب الثاني، الفصل الأول (تكملة، ٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١١٢–١١٧ (٣ دروس). الباتش idempotent ويُطبّق بعد catalog-bio5a-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-5-3", file: "s3-bio-5-3.js", unit: "الفصل الأول: الحمض النووي DNA والمعلومات الوراثية — ص١١٢–١١٣", title: "تضاعف DNA والإنزيمات المشاركة" },
    { id: "s3-bio-5-4", file: "s3-bio-5-4.js", unit: "الفصل الأول: الحمض النووي DNA والمعلومات الوراثية — ص١١٤–١١٥", title: "إصلاح عيوب DNA وDNA في أوليات النواة" },
    { id: "s3-bio-5-5", file: "s3-bio-5-5.js", unit: "الفصل الأول: الحمض النووي DNA والمعلومات الوراثية — ص١١٦–١١٧", title: "تكاثف DNA في حقيقات النواة والمحتوى الجيني" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني البيولوجيا الجزيئية من ص١٠٥، ٣٣ درسًا.";
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرس ١٧ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3. إزاحة الصفحة: المطبوعة = PDF − ١.
// الدرس ١٧: ص٧٢–٧٥. الباتش إضافي فقط وidempotent. (باتش ١٨ وBilan 3 هييجي معاهم.)
(function () {
  var rows = [
    { id: "s3-french-17-1", file: "s3-french-17-1.js", unit: "Unité 3 — ص٧٢–٧٥", title: "Leçon 17 — Deux femmes, deux générations" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: الدرس ١٨ (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3. إزاحة الصفحة: المطبوعة = PDF − ١.
// الدرس ١٨: ص٧٦–٧٩. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-french-18-1", file: "s3-french-18-1.js", unit: "Unité 3 — ص٧٦–٧٩", title: "Leçon 18 — Un petit service" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: Bilan 3 (٢٥ ديسمبر ٢٠٢٦) — الدرسان ١٧ و١٨ منشورين بالفعل =====================
// الكتاب: Premiere_langue_francaise_SB_Sec3.pdf — Champion 3, Livre de l'élève، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: الدرس ١٧ مطبوع ٧٢ = PDF ٧٣ · مطبوع ٧٥ = PDF ٧٦ · الدرس ١٨ مطبوع ٧٦ = PDF ٧٧ · مطبوع ٧٩ = PDF ٨٠ · Bilan 3 مطبوع ٨٠ = PDF ٨١).
// Bilan 3: ص٨٠–٨١. الدرسان ١٧ و١٨ اتضافوا للكتالوج قبل كده، فالباتش ده بيضيف سطر Bilan 3 بس (والبلوك idempotent).
(function () {
  var rows = [
    { id: "s3-french-bilan3-1", file: "s3-french-bilan3-1.js", unit: "Unité 3 — ص٨٠–٨١", title: "Bilan 3 — مراجعة الدروس ١٣–١٨" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: قصة Le Comte de Monte-Cristo (٢٥ ديسمبر ٢٠٢٦) — الحزمة ١: الدرسان ١ و٢ =====================
// الكتاب: Premiere_langue_francaise_Story_Sec3.pdf — Le Comte de Monte-Cristo, Alexandre Dumas (CLE International, 1100 mots)، وزارة التربية والتعليم.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: ص٥ = PDF ٦ · ص١٠ = PDF ١١ · ص١٢ = PDF ١٣ · ص١٤ = PDF ١٥ · ص١٨ = PDF ١٩ · ص٢٠ = PDF ٢١).
// الدرس ١: ص٥–١٢ · الدرس ٢: ص١٣–٢٠. البلوك idempotent — لو السطر موجود مش بيتكرر.
(function () {
  var rows = [
    { id: "s3-french-mc-1-1", file: "s3-french-mc-1-1.js", unit: "القصة: Le Comte de Monte-Cristo — Première partie — ص٥–١٢", title: "١ — وصول الـPharaon · Dantès قبطان · مقهى la Réserve" },
    { id: "s3-french-mc-2-1", file: "s3-french-mc-2-1.js", unit: "القصة: Le Comte de Monte-Cristo — Première partie — ص١٣–٢٠", title: "٢ — رسالة الاتهام · القبض على Dantès · château d'If" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: قصة Le Comte de Monte-Cristo (٢٥ ديسمبر ٢٠٢٦) — الحزمة ٢: الدرسان ٣ و٤ =====================
// الكتاب: Premiere_langue_francaise_Story_Sec3.pdf — Le Comte de Monte-Cristo, Alexandre Dumas (CLE International, 1100 mots)، وزارة التربية والتعليم.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: ص٢١ = PDF ٢٢ · ص٢٦ = PDF ٢٧ · ص٢٩ = PDF ٣٠ · ص٣٦ = PDF ٣٧).
// الدرس ٣: ص٢١–٢٨ · الدرس ٤: ص٢٩–٣٦. البلوك idempotent.
(function () {
  var rows = [
    { id: "s3-french-mc-3-1", file: "s3-french-mc-3-1.js", unit: "القصة: Le Comte de Monte-Cristo — Deuxième partie — ص٢١–٢٨", title: "Le Comte de Monte-Cristo ٣: الفرار المستحيل" },
    { id: "s3-french-mc-4-1", file: "s3-french-mc-4-1.js", unit: "القصة: Le Comte de Monte-Cristo — Deuxième partie — ص٢٩–٣٦", title: "٤ — الهروب في الشوال · comte de Monte-Cristo" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الأحياء: ختام الفصل الأول من الباب الثاني (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١١٨–١٢٠ (درس واحد). الباتش idempotent ويُطبّق بعد catalog-bio5b-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-5-6", file: "s3-bio-5-6.js", unit: "الفصل الأول: الحمض النووي DNA والمعلومات الوراثية — ص١١٨–١٢٠", title: "DNA المتكرر وأجزاؤه غير المشفِّرة والطفرات" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، ٣٤ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: الفصل الثاني من الباب الثاني (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٢٣–١٢٧ (درسان). الباتش idempotent ويُطبّق بعد catalog-bio5c-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-5-7", file: "s3-bio-5-7.js", unit: "الفصل الثاني: الأحماض النووية وتخليق البروتين — ص١٢٣–١٢٤", title: "البروتينات التركيبية والتنظيمية وتركيب RNA" },
    { id: "s3-bio-5-8", file: "s3-bio-5-8.js", unit: "الفصل الثاني: الأحماض النووية وتخليق البروتين — ص١٢٥–١٢٧", title: "mRNA وrRNA وtRNA والشفرة الوراثية" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين (ص١٢٣–١٢٧)، ٣٦ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: تخليق البروتين والتكنولوجيا الجزيئية (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٢٨–١٣٥ (درسان). الباتش idempotent ويُطبّق بعد catalog-bio5d-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-5-9", file: "s3-bio-5-9.js", unit: "الفصل الثاني: الأحماض النووية وتخليق البروتين — ص١٢٨–١٣٠", title: "تخليق البروتين (الترجمة)" },
    { id: "s3-bio-5-10", file: "s3-bio-5-10.js", unit: "الفصل الثاني: الأحماض النووية وتخليق البروتين — ص١٣٢–١٣٥", title: "التكنولوجيا الجزيئية وإنزيمات القصر والاستنساخ" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين (ص١٢٣–١٣٥)، ٣٨ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: تطبيقات DNA معاد الاتحاد والجينوم البشري (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٣٦–١٣٧ (درس واحد). الباتش idempotent ويُطبّق بعد catalog-bio5e-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-5-11", file: "s3-bio-5-11.js", unit: "الفصل الثاني: الأحماض النووية وتخليق البروتين — ص١٣٦–١٣٧", title: "تطبيقات DNA معاد الاتحاد ومشروع الجينوم البشري" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين وتطبيقاته (ص١٢٣–١٣٧)، ٣٩ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: وحدة الأحياء وعلوم الأرض (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٤٤–١٤٧ (درس واحد: مادة الأرض وفروع الجيولوجيا ومكونات كوكب الأرض والتراكيب الجيولوجية).
// الباتش idempotent ويُطبّق بعد catalog-bio5f-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-6-1", file: "s3-bio-6-1.js", unit: "الأحياء وعلوم الأرض — ص١٤٤–١٤٧", title: "مادة الأرض وفروع الجيولوجيا ومكونات كوكب الأرض" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين وتطبيقاته (ص١٢٣–١٣٧)، ووحدة الأحياء وعلوم الأرض (ص١٤٤–١٤٧)، ٤٠ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: الطيات والفوالق والفواصل وعدم التوافق (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٤٨–١٥١ (درس واحد). الباتش idempotent ويُطبّق بعد catalog-bio6a-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-6-2", file: "s3-bio-6-2.js", unit: "الأحياء وعلوم الأرض — ص١٤٨–١٥١", title: "الطيات والفوالق والفواصل وتراكيب عدم التوافق" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين وتطبيقاته (ص١٢٣–١٣٧)، ووحدة الأحياء وعلوم الأرض (ص١٤٤–١٥١)، ٤١ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: المعادن (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٥٢–١٥٧ (درس واحد). الباتش idempotent ويُطبّق بعد catalog-bio6b-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-6-3", file: "s3-bio-6-3.js", unit: "الأحياء وعلوم الأرض — ص١٥٢–١٥٧", title: "المعادن: تعريفها وتكوّنها ومجموعاتها وأنظمتها البلورية وخواصها" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين وتطبيقاته (ص١٢٣–١٣٧)، ووحدة الأحياء وعلوم الأرض (ص١٤٤–١٥٧)، ٤٢ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: الصخور النارية (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٥٨–١٦٢ (درسان). الباتش idempotent ويُطبّق بعد catalog-bio6c-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-6-4", file: "s3-bio-6-4.js", unit: "الأحياء وعلوم الأرض — ص١٥٨–١٦٠", title: "صلادة المعادن وانفصامها والصخور النارية وتكوينها" },
    { id: "s3-bio-6-5", file: "s3-bio-6-5.js", unit: "الأحياء وعلوم الأرض — ص١٦٠–١٦٢", title: "تقسيم الصخور النارية وأشكالها في الطبيعة" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول): الفصل الأول الدعامة والحركة كاملًا (ص٧–٢٢)، والفصل الثاني التناسق الهرموني كاملًا (ص٢٥–٣٨)، والفصل الثالث التكاثر كاملًا (ص٤١–٧٢)، والفصل الرابع المناعة كاملًا (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية كاملًا (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين وتطبيقاته (ص١٢٣–١٣٧)، ووحدة الأحياء وعلوم الأرض (ص١٤٤–١٦٢)، ٤٤ درسًا.";
})();
// ===================== تالتة ثانوي — الأحياء: الرسوبية والمتحولة ودورة الصخور (٢٥ ديسمبر ٢٠٢٦) =====================
// إضافة فقط: ص١٦٣–١٦٧ (درسان، آخر الكتاب). الباتش idempotent ويُطبّق بعد catalog-bio6d-patch.js.
(function () {
  var rows = [
    { id: "s3-bio-6-6", file: "s3-bio-6-6.js", unit: "الأحياء وعلوم الأرض — ص١٦٣–١٦٥", title: "أشكال الصخور النارية والصخور الرسوبية الفتاتية" },
    { id: "s3-bio-6-7", file: "s3-bio-6-7.js", unit: "الأحياء وعلوم الأرض — ص١٦٥–١٦٧", title: "الرسوبية الكيميائية والعضوية والمتحولة ودورة الصخور" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/biology"]) ? LESSONS["s3/biology"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/biology"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "biology"; })[0];
  if (!sub) { sub = { id: "biology", name: "الأحياء", icon: "🧬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/biology"];
  sub.note = "كتاب الأحياء لتالتة ثانوي (الترم الأول) كاملًا: الفصل الأول الدعامة والحركة (ص٧–٢٢)، والفصل الثاني التناسق الهرموني (ص٢٥–٣٨)، والفصل الثالث التكاثر (ص٤١–٧٢)، والفصل الرابع المناعة (ص٧٧–٩٨)، والباب الثاني: الفصل الأول DNA والمعلومات الوراثية (ص١٠٥–١٢٠)، والفصل الثاني الأحماض النووية وتخليق البروتين وتطبيقاته (ص١٢٣–١٣٧)، ووحدة الأحياء وعلوم الأرض (ص١٤٤–١٦٧)، ٤٦ درسًا.";
})();
// ===================== تالتة ثانوي — الكيمياء: مقدمة الكيمياء العضوية (ص٩٨–١٠٢) — ٢٥ ديسمبر ٢٠٢٦ =====================
// إضافة فقط: درس واحد يُدرج قبل s3-chem-5-1. الباتش idempotent (لو الدرس موجود مايعملش حاجة).
(function () {
  var row = {
    id: "s3-chem-5-0",
    file: "s3-chem-5-0.js",
    unit: "الوحدة الكيمياء العضوية — الباب الخامس — ص٩٨–١٠٢",
    title: "الكيمياء – الباب الخامس: مقدمة في الكيمياء العضوية"
  };
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/chemistry"]) ? LESSONS["s3/chemistry"] : [];
  var exists = cur.some(function (l) { return l.id === row.id; });
  if (!exists) {
    var i = -1;
    for (var k = 0; k < cur.length; k++) { if (cur[k].id === "s3-chem-5-1") { i = k; break; } }
    if (i < 0) i = cur.length;
    cur.splice(i, 0, row);
  }
  LESSONS["s3/chemistry"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "chemistry"; })[0];
  if (!sub) return;
  sub.lessons = cur;
})();
// ===================== تالتة ثانوي — تكنولوجيا المعلومات والاتصالات: الوحدة الأولى (دروس ١–٤) — ٢٥ ديسمبر ٢٠٢٦ =====================
// إضافة واستبدال: الدروس الحيّة s3-ict-1-1…1-3 بتتحول لمحتوى جديد أوفى، ويضاف s3-ict-1-4. الباتش idempotent.
(function () {
  var rows = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٥–٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: أهداف الوحدة والنظم العددية والرقم والعدد" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٨–١٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام العددي العشري وتحليل العدد" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١١–١٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام الثنائي وbit وByte وعدد الاحتمالات" },
    { id: "s3-ict-1-4", file: "s3-ict-1-4.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٤–١٥", title: "تكنولوجيا المعلومات – الوحدة الأولى: تحليل العدد الثنائي والتحويل منه إلى العشري" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/ict"]) ? LESSONS["s3/ict"] : (sub.lessons || []);
  var idx = -1;
  for (var k = 0; k < cur.length; k++) { if (/^s3-ict-1-[0-9]+$/.test(cur[k].id)) { idx = k; break; } }
  var keep = cur.filter(function (l) { return !/^s3-ict-1-[0-9]+$/.test(l.id); });
  if (idx < 0) idx = keep.length;
  var out = keep.slice(0, idx).concat(rows, keep.slice(idx));
  if (typeof LESSONS !== "undefined") LESSONS["s3/ict"] = out;
  sub.lessons = out;
})();
// ===================== تالتة ثانوي — تكنولوجيا المعلومات والاتصالات: الوحدة الأولى (دروس ١–٦) — ٢٥ ديسمبر ٢٠٢٦ =====================
// باتش شامل و idempotent: بيشيل أي سطر s3-ict-1-N موجود ويحط الستة دروس بالترتيب.
// بيغطي كمان تعديل المصطلحات (٥ مصطلحات على الأقل في كل درس) للدروس ١–٤ اللي اتدفعت قبل كده.
(function () {
  var rows = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٥–٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: أهداف الوحدة والنظم العددية والرقم والعدد" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٨–١٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام العددي العشري وتحليل العدد" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١١–١٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام الثنائي وbit وByte وعدد الاحتمالات" },
    { id: "s3-ict-1-4", file: "s3-ict-1-4.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٤–١٥", title: "تكنولوجيا المعلومات – الوحدة الأولى: تحليل العدد الثنائي والتحويل منه إلى العشري" },
    { id: "s3-ict-1-5", file: "s3-ict-1-5.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٦–١٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من النظام العشري إلى النظام الثنائي" },
    { id: "s3-ict-1-6", file: "s3-ict-1-6.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٨–٢٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام السداسي عشر والتحويل منه إلى العشري" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/ict"]) ? LESSONS["s3/ict"] : (sub.lessons || []);
  var idx = -1;
  for (var k = 0; k < cur.length; k++) { if (/^s3-ict-1-[0-9]+$/.test(cur[k].id)) { idx = k; break; } }
  var keep = cur.filter(function (l) { return !/^s3-ict-1-[0-9]+$/.test(l.id); });
  if (idx < 0) idx = keep.length;
  var out = keep.slice(0, idx).concat(rows, keep.slice(idx));
  if (typeof LESSONS !== "undefined") LESSONS["s3/ict"] = out;
  sub.lessons = out;
})();
// ===================== تالتة ثانوي — تكنولوجيا المعلومات والاتصالات: الوحدة الأولى (دروس ١–٨) — ٢٥ ديسمبر ٢٠٢٦ =====================
// باتش شامل و idempotent: بيشيل أي سطر s3-ict-1-N موجود ويحط الستة دروس بالترتيب.
// بيغطي كمان تعديل المصطلحات (٥ مصطلحات على الأقل في كل درس) للدروس ١–٤ اللي اتدفعت قبل كده.
(function () {
  var rows = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٥–٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: أهداف الوحدة والنظم العددية والرقم والعدد" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٨–١٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام العددي العشري وتحليل العدد" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١١–١٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام الثنائي وbit وByte وعدد الاحتمالات" },
    { id: "s3-ict-1-4", file: "s3-ict-1-4.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٤–١٥", title: "تكنولوجيا المعلومات – الوحدة الأولى: تحليل العدد الثنائي والتحويل منه إلى العشري" },
    { id: "s3-ict-1-5", file: "s3-ict-1-5.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٦–١٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من النظام العشري إلى النظام الثنائي" },
    { id: "s3-ict-1-6", file: "s3-ict-1-6.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٨–٢٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام السداسي عشر والتحويل منه إلى العشري" },
    { id: "s3-ict-1-7", file: "s3-ict-1-7.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢١–٢٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من العشري إلى السداسي عشر والعلاقة بالثنائي" },
    { id: "s3-ict-1-8", file: "s3-ict-1-8.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٤–٢٦", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل بين السداسي عشر والثنائي" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/ict"]) ? LESSONS["s3/ict"] : (sub.lessons || []);
  var idx = -1;
  for (var k = 0; k < cur.length; k++) { if (/^s3-ict-1-[0-9]+$/.test(cur[k].id)) { idx = k; break; } }
  var keep = cur.filter(function (l) { return !/^s3-ict-1-[0-9]+$/.test(l.id); });
  if (idx < 0) idx = keep.length;
  var out = keep.slice(0, idx).concat(rows, keep.slice(idx));
  if (typeof LESSONS !== "undefined") LESSONS["s3/ict"] = out;
  sub.lessons = out;
})();
// ===================== تالتة ثانوي — تكنولوجيا المعلومات والاتصالات: الوحدة الأولى (دروس ١–٩) — ٢٥ ديسمبر ٢٠٢٦ =====================
// باتش شامل و idempotent: بيشيل أي سطر s3-ict-1-N موجود ويحط الستة دروس بالترتيب.
// بيغطي كمان تعديل المصطلحات (٥ مصطلحات على الأقل في كل درس) للدروس ١–٤ اللي اتدفعت قبل كده.
(function () {
  var rows = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٥–٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: أهداف الوحدة والنظم العددية والرقم والعدد" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٨–١٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام العددي العشري وتحليل العدد" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١١–١٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام الثنائي وbit وByte وعدد الاحتمالات" },
    { id: "s3-ict-1-4", file: "s3-ict-1-4.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٤–١٥", title: "تكنولوجيا المعلومات – الوحدة الأولى: تحليل العدد الثنائي والتحويل منه إلى العشري" },
    { id: "s3-ict-1-5", file: "s3-ict-1-5.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٦–١٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من النظام العشري إلى النظام الثنائي" },
    { id: "s3-ict-1-6", file: "s3-ict-1-6.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٨–٢٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام السداسي عشر والتحويل منه إلى العشري" },
    { id: "s3-ict-1-7", file: "s3-ict-1-7.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢١–٢٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من العشري إلى السداسي عشر والعلاقة بالثنائي" },
    { id: "s3-ict-1-8", file: "s3-ict-1-8.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٤–٢٦", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل بين السداسي عشر والثنائي" },
    { id: "s3-ict-1-9", file: "s3-ict-1-9.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٧–٣٢", title: "تكنولوجيا المعلومات – الوحدة الأولى: مشروع تحويل عدد بين النظم العددية بلغة VB.NET" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/ict"]) ? LESSONS["s3/ict"] : (sub.lessons || []);
  var idx = -1;
  for (var k = 0; k < cur.length; k++) { if (/^s3-ict-1-[0-9]+$/.test(cur[k].id)) { idx = k; break; } }
  var keep = cur.filter(function (l) { return !/^s3-ict-1-[0-9]+$/.test(l.id); });
  if (idx < 0) idx = keep.length;
  var out = keep.slice(0, idx).concat(rows, keep.slice(idx));
  if (typeof LESSONS !== "undefined") LESSONS["s3/ict"] = out;
  sub.lessons = out;
})();
// ===================== تالتة ثانوي — تكنولوجيا المعلومات والاتصالات: الوحدة الأولى (دروس ١–١١) — ٢٥ ديسمبر ٢٠٢٦ =====================
// باتش شامل و idempotent: بيشيل أي سطر s3-ict-1-N موجود ويحط الدروس الأحد عشر بالترتيب.
// بيغطي كمان تعديل المصطلحات (٥ مصطلحات على الأقل في كل درس) للدروس ١–٤ اللي اتدفعت قبل كده.
(function () {
  var rows = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٥–٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: أهداف الوحدة والنظم العددية والرقم والعدد" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٨–١٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام العددي العشري وتحليل العدد" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١١–١٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام الثنائي وbit وByte وعدد الاحتمالات" },
    { id: "s3-ict-1-4", file: "s3-ict-1-4.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٤–١٥", title: "تكنولوجيا المعلومات – الوحدة الأولى: تحليل العدد الثنائي والتحويل منه إلى العشري" },
    { id: "s3-ict-1-5", file: "s3-ict-1-5.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٦–١٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من النظام العشري إلى النظام الثنائي" },
    { id: "s3-ict-1-6", file: "s3-ict-1-6.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٨–٢٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام السداسي عشر والتحويل منه إلى العشري" },
    { id: "s3-ict-1-7", file: "s3-ict-1-7.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢١–٢٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من العشري إلى السداسي عشر والعلاقة بالثنائي" },
    { id: "s3-ict-1-8", file: "s3-ict-1-8.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٤–٢٦", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل بين السداسي عشر والثنائي" },
    { id: "s3-ict-1-9", file: "s3-ict-1-9.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٧–٣٢", title: "تكنولوجيا المعلومات – الوحدة الأولى: مشروع تحويل عدد بين النظم العددية بلغة VB.NET" },
    { id: "s3-ict-1-10", file: "s3-ict-1-10.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٣٣–٣٦", title: "تكنولوجيا المعلومات – الوحدة الأولى: كود تحويل النظم العددية بلغة VB.NET وتفسيره" },
    { id: "s3-ict-1-11", file: "s3-ict-1-11.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٣٧–٤٢", title: "تكنولوجيا المعلومات – الوحدة الأولى: إنتاج مشروع تحويل النظم العددية بلغة PHP (التصميم وكتابة الكود)" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/ict"]) ? LESSONS["s3/ict"] : (sub.lessons || []);
  var idx = -1;
  for (var k = 0; k < cur.length; k++) { if (/^s3-ict-1-[0-9]+$/.test(cur[k].id)) { idx = k; break; } }
  var keep = cur.filter(function (l) { return !/^s3-ict-1-[0-9]+$/.test(l.id); });
  if (idx < 0) idx = keep.length;
  var out = keep.slice(0, idx).concat(rows, keep.slice(idx));
  if (typeof LESSONS !== "undefined") LESSONS["s3/ict"] = out;
  sub.lessons = out;
})();
// ===================== تالتة ثانوي — تكنولوجيا المعلومات والاتصالات: الوحدة الأولى (دروس ١–١٢) — ٢٥ ديسمبر ٢٠٢٦ =====================
// باتش شامل و idempotent: بيشيل أي سطر s3-ict-1-N موجود ويحط الدروس الاثني عشر بالترتيب.
// بيغطي كمان تعديل المصطلحات (٥ مصطلحات على الأقل في كل درس) للدروس ١–٤ اللي اتدفعت قبل كده.
(function () {
  var rows = [
    { id: "s3-ict-1-1", file: "s3-ict-1-1.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٥–٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: أهداف الوحدة والنظم العددية والرقم والعدد" },
    { id: "s3-ict-1-2", file: "s3-ict-1-2.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٨–١٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام العددي العشري وتحليل العدد" },
    { id: "s3-ict-1-3", file: "s3-ict-1-3.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١١–١٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام الثنائي وbit وByte وعدد الاحتمالات" },
    { id: "s3-ict-1-4", file: "s3-ict-1-4.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٤–١٥", title: "تكنولوجيا المعلومات – الوحدة الأولى: تحليل العدد الثنائي والتحويل منه إلى العشري" },
    { id: "s3-ict-1-5", file: "s3-ict-1-5.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٦–١٧", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من النظام العشري إلى النظام الثنائي" },
    { id: "s3-ict-1-6", file: "s3-ict-1-6.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص١٨–٢٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: النظام السداسي عشر والتحويل منه إلى العشري" },
    { id: "s3-ict-1-7", file: "s3-ict-1-7.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢١–٢٣", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل من العشري إلى السداسي عشر والعلاقة بالثنائي" },
    { id: "s3-ict-1-8", file: "s3-ict-1-8.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٤–٢٦", title: "تكنولوجيا المعلومات – الوحدة الأولى: التحويل بين السداسي عشر والثنائي" },
    { id: "s3-ict-1-9", file: "s3-ict-1-9.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٢٧–٣٢", title: "تكنولوجيا المعلومات – الوحدة الأولى: مشروع تحويل عدد بين النظم العددية بلغة VB.NET" },
    { id: "s3-ict-1-10", file: "s3-ict-1-10.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٣٣–٣٦", title: "تكنولوجيا المعلومات – الوحدة الأولى: كود تحويل النظم العددية بلغة VB.NET وتفسيره" },
    { id: "s3-ict-1-11", file: "s3-ict-1-11.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٣٧–٤٢", title: "تكنولوجيا المعلومات – الوحدة الأولى: إنتاج مشروع تحويل النظم العددية بلغة PHP (التصميم وكتابة الكود)" },
    { id: "s3-ict-1-12", file: "s3-ict-1-12.js", unit: "الوحدة الأولى: مشروع تحويل عدد بين النظم العددية — ص٤٣–٥٠", title: "تكنولوجيا المعلومات – الوحدة الأولى: تفسير كود مشروع PHP وطباعة النتائج" }
  ];
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "ict"; })[0];
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s3.subjects.push(sub); }
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/ict"]) ? LESSONS["s3/ict"] : (sub.lessons || []);
  var idx = -1;
  for (var k = 0; k < cur.length; k++) { if (/^s3-ict-1-[0-9]+$/.test(cur[k].id)) { idx = k; break; } }
  var keep = cur.filter(function (l) { return !/^s3-ict-1-[0-9]+$/.test(l.id); });
  if (idx < 0) idx = keep.length;
  var out = keep.slice(0, idx).concat(rows, keep.slice(idx));
  if (typeof LESSONS !== "undefined") LESSONS["s3/ict"] = out;
  sub.lessons = out;
})();
// ===================== تالتة ثانوي — الفرنساوي: قصة Le Comte de Monte-Cristo (٢٥ ديسمبر ٢٠٢٦) — الحزمة ٣: الدرسان ٥ و٦ =====================
// الكتاب: Premiere_langue_francaise_Story_Sec3.pdf — Le Comte de Monte-Cristo, Alexandre Dumas (CLE International, 1100 mots)، وزارة التربية والتعليم.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: ص٣٧ = PDF ٣٨ · ص٤٢ = PDF ٤٣ · ص٤٨ = PDF ٤٩ · ص٥٢ = PDF ٥٣).
// الدرس ٥: ص٣٧–٤٤ · الدرس ٦: ص٤٥–٥٢. البلوك idempotent.
(function () {
  var rows = [
    { id: "s3-french-mc-5-1", file: "s3-french-mc-5-1.js", unit: "القصة: Le Comte de Monte-Cristo — Troisième partie — ص٣٧–٤٤", title: "٥ — باريس · بيت Morcerf · crédit Danglars" },
    { id: "s3-french-mc-6-1", file: "s3-french-mc-6-1.js", unit: "القصة: Le Comte de Monte-Cristo — Troisième partie — ص٤٥–٥٢", title: "٦ — فضيحة Janina · شهادة Haydée" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();
// ===================== تالتة ثانوي — الفرنساوي: قصة Le Comte de Monte-Cristo (٢٥ ديسمبر ٢٠٢٦) — الحزمة ٤: الدرس ٧ =====================
// الكتاب: Premiere_langue_francaise_Story_Sec3.pdf — Le Comte de Monte-Cristo, Alexandre Dumas (CLE International, 1100 mots)، وزارة التربية والتعليم.
// إزاحة الصفحة: المطبوعة = PDF − ١ (متحقَّق: ص٥٣ = PDF ٥٤ · ص٥٥ = PDF ٥٦ · ص٥٨ = PDF ٥٩ · ص٦٠ = PDF ٦١).
// الدرس ٧: ص٥٣–٦٠ (نهاية القصة). البلوك idempotent.
(function () {
  var rows = [
    { id: "s3-french-mc-7-1", file: "s3-french-mc-7-1.js", unit: "القصة: Le Comte de Monte-Cristo — نهاية القصة — ص٥٣–٦٠", title: "٧ — خطف Danglars · Edmond Dantès · Haydée" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();

// ===================== تالتة ثانوي — الجغرافيا السياسية: بنك أسئلة نماذج الاختبارات (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: Geography_Sec3.pdf — ١٧٢ صفحة (الكتاب مصوّر صفحات صور)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// إزاحة الصفحة: صفحة الكتاب المطبوعة = صفحة PDF − ٧ (متحقَّق: ص١٤٩ = PDF ١٥٦ · ص١٥٣ = PDF ١٦٠ · ص١٥٧ = PDF ١٦٤).
// نماذج الاختبارات الرسمية ص١٤٩–١٥٧: ٥٠ سؤال اختيار من متعدد (١–٥٠) + ١٠ أسئلة مقالية (٥١–٦٠). الدرس يغطي الخمسين الاختيارية.
// استُثني سؤالا النموذج ١٤ و٤٥ (خياراتهما المطبوعة غير حاسمة) وأُضيف بدلًا منهما سؤالان معلَّم عليهما «من عندنا» في الشرح.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-geo-rev-1", file: "s3-geo-rev-1.js", unit: "مراجعة نهائية", title: "الجغرافيا السياسية – مراجعة نهائية: بنك أسئلة نماذج الاختبارات الرسمية (ص١٤٩–١٥٧)" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/geography"]) ? LESSONS["s3/geography"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/geography"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "geography"; })[0];
  if (!sub) { sub = { id: "geography", name: "الجغرافيا السياسية", icon: "🌍", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = cur;
  sub.note = "كتاب الجغرافيا السياسية لتالتة ثانوي: التمهيدي + الوحدات الأربع كاملة + بنك أسئلة نماذج الاختبارات الرسمية (ص١٤٩–١٥٧) — ١٥ درسًا.";
})();

// ===================== تالتة ثانوي — الإنجليزي: Start Smart في الترمين (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: English_language_Sec3_tr1.pdf — ٢٨٦ صفحة (كتاب نصّي)، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// رقم الصفحة المطبوعة = رقم صفحة الـPDF (متحقَّق: Start Smart الترم الأول ص١٠ = PDF ١٠ · الترم الثاني ص١٦٥ = PDF ١٦٥).
// الفراغ الوحيد في الإنجليزي: صفحات Start Smart (ص١٠–١١ و١٦٥–١٦٦) — نصا القراءة وتدريبات اللغة والمفردات.
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-eng-smart-1", file: "s3-eng-smart-1.js", unit: "Start Smart", title: "English – Start Smart: التمهيد في الترمين (ص١٠–١١ · ١٦٥–١٦٦)" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/english"]) ? LESSONS["s3/english"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/english"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "english"; })[0];
  if (!sub) { sub = { id: "english", name: "اللغة الإنجليزية", icon: "🇬🇧", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = cur;
})();


// ===================== تالتة ثانوي — التربية الوطنية: بنك أسئلة نماذج اختبارات الكتاب (٢٥ ديسمبر ٢٠٢٦) =====================
// الكتاب: National_Education_Sec3_tr1.pdf — ٨٤ صفحة، ٢٠٢٦/٢٠٢٧، وزارة التربية والتعليم.
// نماذج الاختبارات: «الاختبار الأول» المطبوع ص٦٨ = PDF ٨٢ · «الاختبار الثاني» المطبوع ص٦٩ = PDF ٨٣ (الفوتر اتقرأ بصريًا).
// ملاحظة: الفرق بين ترقيم الـPDF والمطبوع مش ثابت في الكتاب (ص٢ = PDF ٨ · ص٤٢ = PDF ٤٨ · ص٦٨ = PDF ٨٢).
// الباتش إضافي فقط (٠ سطر محذوف) وidempotent: لو اتطبق مرتين مفيش تكرار.
(function () {
  var rows = [
    { id: "s3-cit-rev-1", file: "s3-cit-rev-1.js", unit: "نماذج اختبارات الكتاب — ص٦٨–٦٩", title: "بنك أسئلة على نماذج اختبارات الكتاب" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/citizenship"]) ? LESSONS["s3/citizenship"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/citizenship"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "citizenship"; })[0];
  if (!sub) { sub = { id: "citizenship", name: "التربية الوطنية", icon: "🇪🇬", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = cur;
})();

/* ===== أولى إعدادي — اللغة الفرنسية (الموديولات ١-٦) ===== */
// أولى إعدادي — اللغة الفرنسية، الترم الأول (30 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٦ كاملة (٣٠ درس / ٣٠٠٠ سؤال).
(function () {
  const rows = [
  {
   "id": "m1-fr-1-1",
   "file": "m1-fr-1-1.js",
   "unit": "Module 1 : Bonjour !",
   "title": "Module 1 – Leçon 1 : Le français, c'est facile !"
  },
  {
   "id": "m1-fr-1-2",
   "file": "m1-fr-1-2.js",
   "unit": "Module 1 : Bonjour !",
   "title": "Module 1 – Leçon 2 : Salut !"
  },
  {
   "id": "m1-fr-1-3",
   "file": "m1-fr-1-3.js",
   "unit": "Module 1 : Bonjour !",
   "title": "Module 1 – Leçon 3 : Comment tu t'appelles ?"
  },
  {
   "id": "m1-fr-1-4",
   "file": "m1-fr-1-4.js",
   "unit": "Module 1 : Bonjour !",
   "title": "Module 1 – Leçon 4 : Un, deux, trois…"
  },
  {
   "id": "m1-fr-1-5",
   "file": "m1-fr-1-5.js",
   "unit": "Module 1 : Bonjour !",
   "title": "Module 1 – Leçon 5 : Les pays francophones"
  },
  {
   "id": "m1-fr-2-1",
   "file": "m1-fr-2-1.js",
   "unit": "Module 2 : Je suis égyptien, et toi ?",
   "title": "Module 2 – Leçon 1 : Je me présente !"
  },
  {
   "id": "m1-fr-2-2",
   "file": "m1-fr-2-2.js",
   "unit": "Module 2 : Je suis égyptien, et toi ?",
   "title": "Module 2 – Leçon 2 : Tu as quel âge ?"
  },
  {
   "id": "m1-fr-2-3",
   "file": "m1-fr-2-3.js",
   "unit": "Module 2 : Je suis égyptien, et toi ?",
   "title": "Module 2 – Leçon 3 : Un drapeau, une nationalité"
  },
  {
   "id": "m1-fr-2-4",
   "file": "m1-fr-2-4.js",
   "unit": "Module 2 : Je suis égyptien, et toi ?",
   "title": "Module 2 – Leçon 4 : J'habite à Louxor"
  },
  {
   "id": "m1-fr-2-5",
   "file": "m1-fr-2-5.js",
   "unit": "Module 2 : Je suis égyptien, et toi ?",
   "title": "Module 2 – Leçon 5 : Les villes et les monuments"
  },
  {
   "id": "m1-fr-3-1",
   "file": "m1-fr-3-1.js",
   "unit": "Module 3 : J'habite à Louxor",
   "title": "Module 3 – Leçon 1 : Joyeux anniversaire !"
  },
  {
   "id": "m1-fr-3-2",
   "file": "m1-fr-3-2.js",
   "unit": "Module 3 : J'habite à Louxor",
   "title": "Module 3 – Leçon 2 : Il habite à Paris"
  },
  {
   "id": "m1-fr-3-3",
   "file": "m1-fr-3-3.js",
   "unit": "Module 3 : J'habite à Louxor",
   "title": "Module 3 – Leçon 3 : Je suis docteur"
  },
  {
   "id": "m1-fr-3-4",
   "file": "m1-fr-3-4.js",
   "unit": "Module 3 : J'habite à Louxor",
   "title": "Module 3 – Leçon 4 : Dire la date"
  },
  {
   "id": "m1-fr-3-5",
   "file": "m1-fr-3-5.js",
   "unit": "Module 3 : J'habite à Louxor",
   "title": "Module 3 – Leçon 5 : Les anniversaires"
  },
  {
   "id": "m1-fr-4-1",
   "file": "m1-fr-4-1.js",
   "unit": "Module 4 : Bienvenue dans mon collège !",
   "title": "Module 4 – Leçon 1 : Dans mon collège, il y a…"
  },
  {
   "id": "m1-fr-4-2",
   "file": "m1-fr-4-2.js",
   "unit": "Module 4 : Bienvenue dans mon collège !",
   "title": "Module 4 – Leçon 2 : Je mets quoi dans mon sac ?"
  },
  {
   "id": "m1-fr-4-3",
   "file": "m1-fr-4-3.js",
   "unit": "Module 4 : Bienvenue dans mon collège !",
   "title": "Module 4 – Leçon 3 : C'est… / Ce sont…"
  },
  {
   "id": "m1-fr-4-4",
   "file": "m1-fr-4-4.js",
   "unit": "Module 4 : Bienvenue dans mon collège !",
   "title": "Module 4 – Leçon 4 : Les consignes et les nombres jusqu'à 60"
  },
  {
   "id": "m1-fr-4-5",
   "file": "m1-fr-4-5.js",
   "unit": "Module 4 : Bienvenue dans mon collège !",
   "title": "Module 4 – Leçon 5 : Le collège en France et en Égypte"
  },
  {
   "id": "m1-fr-5-1",
   "file": "m1-fr-5-1.js",
   "unit": "Module 5 : J'aime le sport !",
   "title": "Module 5 – Leçon 1 : Tu aimes le foot ?"
  },
  {
   "id": "m1-fr-5-2",
   "file": "m1-fr-5-2.js",
   "unit": "Module 5 : J'aime le sport !",
   "title": "Module 5 – Leçon 2 : Les couleurs"
  },
  {
   "id": "m1-fr-5-3",
   "file": "m1-fr-5-3.js",
   "unit": "Module 5 : J'aime le sport !",
   "title": "Module 5 – Leçon 3 : J'aime… Je n'aime pas…"
  },
  {
   "id": "m1-fr-5-4",
   "file": "m1-fr-5-4.js",
   "unit": "Module 5 : J'aime le sport !",
   "title": "Module 5 – Leçon 4 : Je préfère…"
  },
  {
   "id": "m1-fr-5-5",
   "file": "m1-fr-5-5.js",
   "unit": "Module 5 : J'aime le sport !",
   "title": "Module 5 – Leçon 5 : Les sports préférés des jeunes"
  },
  {
   "id": "m1-fr-6-1",
   "file": "m1-fr-6-1.js",
   "unit": "Module 6 : Je suis grand et j'ai les yeux marron",
   "title": "Module 6 – Leçon 1 : Ma famille"
  },
  {
   "id": "m1-fr-6-2",
   "file": "m1-fr-6-2.js",
   "unit": "Module 6 : Je suis grand et j'ai les yeux marron",
   "title": "Module 6 – Leçon 2 : Mon, ma, mes"
  },
  {
   "id": "m1-fr-6-3",
   "file": "m1-fr-6-3.js",
   "unit": "Module 6 : Je suis grand et j'ai les yeux marron",
   "title": "Module 6 - Lecon 3 : Les professions (2)"
  },
  {
   "id": "m1-fr-6-4",
   "file": "m1-fr-6-4.js",
   "unit": "Module 6 : Je suis grand et j'ai les yeux marron",
   "title": "Module 6 – Leçon 4 : La description physique"
  },
  {
   "id": "m1-fr-6-5",
   "file": "m1-fr-6-5.js",
   "unit": "Module 6 : Je suis grand et j'ai les yeux marron",
   "title": "Module 6 – Leçon 5 : Les célébrités"
  }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m1");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/french"] = LESSONS["m1/french"] || [];
    const have2 = {};
    LESSONS["m1/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m1/french"].push(r); });
  }
})();

/* ===== أولى ابتدائي — رياضيات بالفرنساوي (Math FR) · m1-mfr-catalog-marker ===== */
(function () {
  var rows = [
  { "id": "p1-mfr-1-1", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Combien ?" },
  { "id": "p1-mfr-1-2", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Les nombres de 1 à 5" },
  { "id": "p1-mfr-1-3", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Comptons ! (de 1 à 5)" },
  { "id": "p1-mfr-1-4", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Qu'est-ce qui fait 5 ?" },
  { "id": "p1-mfr-1-5", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Les nombres de 6 à 10" },
  { "id": "p1-mfr-1-6", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Comptons! (de 6 à 10)" },
  { "id": "p1-mfr-1-7", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Qu'est-ce qui fait 6 ?" },
  { "id": "p1-mfr-1-8", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Qu'est-ce qui fait 7 ?" },
  { "id": "p1-mfr-1-9", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Qu'est-ce qui fait 8 ?" },
  { "id": "p1-mfr-1-10", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Qu'est-ce qui fait 9 ?" },
  { "id": "p1-mfr-1-11", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Qu'est-ce qui fait 10 ?" },
  { "id": "p1-mfr-1-12", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Comparons les nombres" },
  { "id": "p1-mfr-1-13", "file": "p1-mfr-u1.js", "unit": "Chapitre 1 : Les nombres jusqu'à 10", "title": "Le nombre zéro" },
  { "id": "p1-mfr-2-1", "file": "p1-mfr-u2.js", "unit": "Chapitre 2 : Quelle est la position ?", "title": "Quelle est la position ?" },
  { "id": "p1-mfr-2-2", "file": "p1-mfr-u2.js", "unit": "Chapitre 2 : Quelle est la position ?", "title": "Où est-ce ?" },
  { "id": "p1-mfr-3-1", "file": "p1-mfr-u3.js", "unit": "Chapitre 3 : Addition", "title": "Addition (Partie 1)" },
  { "id": "p1-mfr-3-2", "file": "p1-mfr-u3.js", "unit": "Chapitre 3 : Addition", "title": "Addition (Partie 2)" },
  { "id": "p1-mfr-3-3", "file": "p1-mfr-u3.js", "unit": "Chapitre 3 : Addition", "title": "Addition avec zéro \"0\"" },
  { "id": "p1-mfr-3-4", "file": "p1-mfr-u3.js", "unit": "Chapitre 3 : Addition", "title": "Créer des histoires d'addition" }
,
  { "id": "p1-mfr-4-1", "file": "p1-mfr-u4.js", "unit": "Chapitre 4 : Soustraction", "title": "Soustraction (Partie 1)" },
  { "id": "p1-mfr-4-2", "file": "p1-mfr-u4.js", "unit": "Chapitre 4 : Soustraction", "title": "Soustraction (Partie 2)" },
  { "id": "p1-mfr-4-3", "file": "p1-mfr-u4.js", "unit": "Chapitre 4 : Soustraction", "title": "Soustraction avec zéro « 0 »" },
  { "id": "p1-mfr-4-4", "file": "p1-mfr-u4.js", "unit": "Chapitre 4 : Soustraction", "title": "Quelle est la différence ?" },
  { "id": "p1-mfr-4-5", "file": "p1-mfr-u4.js", "unit": "Chapitre 4 : Soustraction", "title": "Créer des histoires de soustraction" },
  { "id": "p1-mfr-5-1", "file": "p1-mfr-u5.js", "unit": "Chapitre 5 : Comparer les longueurs", "title": "Lequel est le plus long ?" },
  { "id": "p1-mfr-5-2", "file": "p1-mfr-u5.js", "unit": "Chapitre 5 : Comparer les longueurs", "title": "Comment pouvons-nous mesurer ?" },
  { "id": "p1-mfr-5-3", "file": "p1-mfr-u5.js", "unit": "Chapitre 5 : Comparer les longueurs", "title": "Comparons les longueurs" },
  { "id": "p1-mfr-6-1", "file": "p1-mfr-u6.js", "unit": "Chapitre 6 : Représenter les données", "title": "Représenter les données avec des images" },
  { "id": "p1-mfr-6-2", "file": "p1-mfr-u6.js", "unit": "Chapitre 6 : Représenter les données", "title": "Ce que nous apprenons des résultats" },
  { "id": "p1-mfr-6-3", "file": "p1-mfr-u6.js", "unit": "Chapitre 6 : Représenter les données", "title": "Comparons les résultats" },
  { "id": "p1-mfr-7-1", "file": "p1-mfr-u7.js", "unit": "Chapitre 7 : Nombres supérieurs à 10", "title": "Les nombres jusqu'à 20" },
  { "id": "p1-mfr-7-2", "file": "p1-mfr-u7.js", "unit": "Chapitre 7 : Nombres supérieurs à 10", "title": "Dix et un certain nombre (de 1 à 10)" },
  { "id": "p1-mfr-7-3", "file": "p1-mfr-u7.js", "unit": "Chapitre 7 : Nombres supérieurs à 10", "title": "Droite numérique" },
  { "id": "p1-mfr-7-4", "file": "p1-mfr-u7.js", "unit": "Chapitre 7 : Nombres supérieurs à 10", "title": "Addition et soustraction des nombres (partie 1)" },
  { "id": "p1-mfr-7-5", "file": "p1-mfr-u7.js", "unit": "Chapitre 7 : Nombres supérieurs à 10", "title": "Addition et soustraction des nombres (partie 2)" },
  { "id": "p1-mfr-7-6", "file": "p1-mfr-u7.js", "unit": "Chapitre 7 : Nombres supérieurs à 10", "title": "Nombres supérieurs à 20" },
  { "id": "p1-mfr-8-1", "file": "p1-mfr-u8.js", "unit": "Chapitre 8 : Lire l'horloge", "title": "Lire l'heure sur une horloge" },
  { "id": "p1-mfr-9-1", "file": "p1-mfr-u9.js", "unit": "Chapitre 9 : Opérations avec 3 nombres", "title": "Additionner trois nombres" },
  { "id": "p1-mfr-9-2", "file": "p1-mfr-u9.js", "unit": "Chapitre 9 : Opérations avec 3 nombres", "title": "Soustraire trois nombres" },
  { "id": "p1-mfr-9-3", "file": "p1-mfr-u9.js", "unit": "Chapitre 9 : Opérations avec 3 nombres", "title": "Calcul avec trois nombres" }  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p1/math_fr"] = LESSONS["p1/math_fr"] || [];
    var have2 = {};
    LESSONS["p1/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p1/math_fr"].push(r); });
  }
})();

/* ===== حماية: مفيش مادة فاضية تظهر في أي صف (بتمسح أي مادة صفر دروس) ===== */
(function () {
  window.CATALOG.forEach(function (st) {
    (st.grades || []).forEach(function (g) {
      g.subjects = g.subjects.filter(function (x) { return x.lessons && x.lessons.length; });
    });
  });
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · block p4 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-1-1", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "Les grands nombres" },
  { "id": "p4-mfr-1-2", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "Changer les valeurs de position" },
  { "id": "p4-mfr-1-3", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "De nombreuses façons d'écrire les nombres" },
  { "id": "p4-mfr-1-4", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "Composer et décomposer" },
  { "id": "p4-mfr-1-5", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "La comparaison de grands nombres" },
  { "id": "p4-mfr-1-6", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "Comparer des nombres sous plusieurs formes" },
  { "id": "p4-mfr-1-7", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "Nombres croissants et décroissants" },
  { "id": "p4-mfr-1-8", "file": "p4-mfr-u1.js", "unit": "Unité 1 : La valeur de position", "title": "Règles de faire une approximation des nombres" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · block p4 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-2-1", "file": "p4-mfr-u2.js", "unit": "Unité 2 : Stratégies d'addition et de soustraction", "title": "Propriétés de l'addition" },
  { "id": "p4-mfr-2-2", "file": "p4-mfr-u2.js", "unit": "Unité 2 : Stratégies d'addition et de soustraction", "title": "Addition avec regroupement" },
  { "id": "p4-mfr-2-3", "file": "p4-mfr-u2.js", "unit": "Unité 2 : Stratégies d'addition et de soustraction", "title": "Soustraction avec regroupement" },
  { "id": "p4-mfr-2-4", "file": "p4-mfr-u2.js", "unit": "Unité 2 : Stratégies d'addition et de soustraction", "title": "Modèles de barres, variables et problèmes d'histoire" },
  { "id": "p4-mfr-2-5", "file": "p4-mfr-u2.js", "unit": "Unité 2 : Stratégies d'addition et de soustraction", "title": "Résoudre les problèmes en plusieurs étapes avec addition et soustraction" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · block p4 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-3-1", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Mesurer la longueur" },
  { "id": "p4-mfr-3-2", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Mesure de masse" },
  { "id": "p4-mfr-3-3", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Unités de mesure : la capacité" },
  { "id": "p4-mfr-3-4", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Les unités de temps" },
  { "id": "p4-mfr-3-5", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Le temps passé" },
  { "id": "p4-mfr-3-6", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Application de la mesure 1" },
  { "id": "p4-mfr-3-7", "file": "p4-mfr-u3.js", "unit": "Unité 3 : Concepts de mesure", "title": "Application de la mesure 2" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · block p4 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-4-1", "file": "p4-mfr-u4.js", "unit": "Unité 4 : Aire et périmètre", "title": "Trouver le périmètre" },
  { "id": "p4-mfr-4-2", "file": "p4-mfr-u4.js", "unit": "Unité 4 : Aire et périmètre", "title": "Trouver l'aire" },
  { "id": "p4-mfr-4-3", "file": "p4-mfr-u4.js", "unit": "Unité 4 : Aire et périmètre", "title": "Dimensions inconnues" },
  { "id": "p4-mfr-4-4", "file": "p4-mfr-u4.js", "unit": "Unité 4 : Aire et périmètre", "title": "Formes complexes" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · block p4 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-5-1", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "Comparaison des nombres en utilisant la multiplication" },
  { "id": "p4-mfr-5-2", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "Création d'équation de comparaison multiplicative" },
  { "id": "p4-mfr-5-3", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "Résolution d'équation de comparaison multiplicative" },
  { "id": "p4-mfr-5-4", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "Propriété commutative de multiplication" },
  { "id": "p4-mfr-5-5", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "La propriété d'identité et la propriété de zéro de multiplication" },
  { "id": "p4-mfr-5-6", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "Propriété associative de la multiplication" },
  { "id": "p4-mfr-5-7", "file": "p4-mfr-u5.js", "unit": "Unité 5 : La multiplication en tant que relation", "title": "Application de modèles dans la multiplication" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · unité 6 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-6-1", "file": "p4-mfr-u6.js", "unit": "Unité 6 : Comprendre les facteurs", "title": "Identification des facteurs des nombres entiers" },
  { "id": "p4-mfr-6-2", "file": "p4-mfr-u6.js", "unit": "Unité 6 : Comprendre les facteurs", "title": "Nombres premiers et composés" },
  { "id": "p4-mfr-6-3", "file": "p4-mfr-u6.js", "unit": "Unité 6 : Comprendre les facteurs", "title": "Le Plus Grand Commun Diviseur (P.G.C.D)" },
  { "id": "p4-mfr-6-4", "file": "p4-mfr-u6.js", "unit": "Unité 6 : Comprendre les facteurs", "title": "Identification des multiples de nombres entiers" },
  { "id": "p4-mfr-6-5", "file": "p4-mfr-u6.js", "unit": "Unité 6 : Comprendre les facteurs", "title": "Multiples communs" },
  { "id": "p4-mfr-6-6", "file": "p4-mfr-u6.js", "unit": "Unité 6 : Comprendre les facteurs", "title": "Relations entre les facteurs et les multiples" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · unité 7 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-7-1", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "La stratégie de modèle de l'aire" },
  { "id": "p4-mfr-7-2", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "La propriété distributive" },
  { "id": "p4-mfr-7-3", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "L'algorithme des produits partiels" },
  { "id": "p4-mfr-7-4", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "Multiplication à un chiffre" },
  { "id": "p4-mfr-7-5", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "Multiplication à deux chiffres de 10" },
  { "id": "p4-mfr-7-6", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "Explorer les restes" },
  { "id": "p4-mfr-7-7", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "Modèle de la division" },
  { "id": "p4-mfr-7-8", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "Modèle de l'aire et la division" },
  { "id": "p4-mfr-7-9", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "L'algorithme des quotients partiels" },
  { "id": "p4-mfr-7-10", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "L'algorithme de division standard" },
  { "id": "p4-mfr-7-11", "file": "p4-mfr-u7.js", "unit": "Unité 7 : Division par 1 chiffre", "title": "Division et multiplication" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== p4 — رياضيات بالفرنساوي (Math FR) · unité 8 ===== */
(function () {
  var rows = [
  { "id": "p4-mfr-8-1", "file": "p4-mfr-u8.js", "unit": "Unité 8 : Ordre des Opérations", "title": "Ordre des opérations" },
  { "id": "p4-mfr-8-2", "file": "p4-mfr-u8.js", "unit": "Unité 8 : Ordre des Opérations", "title": "L'ordre des opérations et Problèmes" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/math_fr"] = LESSONS["p4/math_fr"] || [];
    var have2 = {};
    LESSONS["p4/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/math_fr"].push(r); });
  }
})();

/* ===== تانية إعدادي — اللغة الفرنسية (الموديولات ١-٢) ===== */
// تانية إعدادي — اللغة الفرنسية، الترم الأول (10 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٢ كاملة (١٠ دروس / ١٠٠٠ سؤال).
(function () {
  const rows = [
  {
   "id": "m2-fr-1-1",
   "file": "m2-fr-1-1.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 1 : Qu'est-ce que tu portes ?"
  },
  {
   "id": "m2-fr-1-2",
   "file": "m2-fr-1-2.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 2 : Porter, mettre, acheter"
  },
  {
   "id": "m2-fr-1-3",
   "file": "m2-fr-1-3.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 3 : Ce, cet, cette, ces"
  },
  {
   "id": "m2-fr-1-4",
   "file": "m2-fr-1-4.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 4 : Quel, quelle, quels, quelles"
  },
  {
   "id": "m2-fr-1-5",
   "file": "m2-fr-1-5.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 5 : Les vêtements des jeunes"
  },
  {
   "id": "m2-fr-2-1",
   "file": "m2-fr-2-1.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 1 : Voici ma maison !"
  },
  {
   "id": "m2-fr-2-2",
   "file": "m2-fr-2-2.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 2 : Les pièces et les meubles"
  },
  {
   "id": "m2-fr-2-3",
   "file": "m2-fr-2-3.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 3 : Comment est ta chambre ?"
  },
  {
   "id": "m2-fr-2-4",
   "file": "m2-fr-2-4.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 4 : Où est mon ballon ?"
  },
  {
   "id": "m2-fr-2-5",
   "file": "m2-fr-2-5.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 5 : La maison en France et en Égypte"
  }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m2");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/french"] = LESSONS["m2/french"] || [];
    const have2 = {};
    LESSONS["m2/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m2/french"].push(r); });
  }
})();

/* ===== p5 — رياضيات بالفرنساوي (Math FR) · unité 1 ===== */
(function () {
  var rows = [
  { "id": "p5-mfr-1-1", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Les nombres décimaux jusqu'aux millièmes" },
  { "id": "p5-mfr-1-2", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Changement de la valeur de position" },
  { "id": "p5-mfr-1-3", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Composer et décomposer des nombres décimaux" },
  { "id": "p5-mfr-1-4", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Comparer des nombres décimaux" },
  { "id": "p5-mfr-1-5", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Arrondir les décimaux" },
  { "id": "p5-mfr-1-6", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Estimer la somme des décimaux" },
  { "id": "p5-mfr-1-7", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Modéliser l'addition décimale" },
  { "id": "p5-mfr-1-8", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Soustraire des nombres décimaux" },
  { "id": "p5-mfr-1-9", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Estimer la différence des décimaux" },
  { "id": "p5-mfr-1-10", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Soustraire jusqu'aux millièmes" },
  { "id": "p5-mfr-1-11", "file": "p5-mfr-u1.js", "unit": "Unité 1 : La valeur de position de nombres décimaux et calcul", "title": "Problèmes sur les décimaux" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/math_fr"] = LESSONS["p5/math_fr"] || [];
    var have2 = {};
    LESSONS["p5/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/math_fr"].push(r); });
  }
})();

/* ===== m2 — إنجليزي كلغة تانية ===== */
(function () {
  var rows = [
  { "id": "m2-en2-1", "file": "m2-en2-1.js", "unit": "Unit 1: My Family", "title": "Lesson 1 – My Family Members" },
  { "id": "m2-en2-2", "file": "m2-en2-2.js", "unit": "Unit 1: My Family", "title": "Lesson 2 – My Friend and Cousin" },
  { "id": "m2-en2-3", "file": "m2-en2-3.js", "unit": "Unit 1: My Family", "title": "Lesson 3 – My Sister’s Friend" },
  { "id": "m2-en2-4", "file": "m2-en2-4.js", "unit": "Unit 1: My Family", "title": "Lesson 4 – My Family: Reading & Phonics" },
  { "id": "m2-en2-5", "file": "m2-en2-5.js", "unit": "Unit 2: My Home", "title": "Lesson 1 – My Home" },
  { "id": "m2-en2-6", "file": "m2-en2-6.js", "unit": "Unit 2: My Home", "title": "Lesson 2 – In My Bedroom" },
  { "id": "m2-en2-7", "file": "m2-en2-7.js", "unit": "Unit 2: My Home", "title": "Lesson 3 – My Favorite Room" },
  { "id": "m2-en2-8", "file": "m2-en2-8.js", "unit": "Unit 2: My Home", "title": "Lesson 4 – My Home: Reading & Phonics" },
  { "id": "m2-en2-9", "file": "m2-en2-9.js", "unit": "Unit 3: At School", "title": "Lesson 1 – At School" },
  { "id": "m2-en2-10", "file": "m2-en2-10.js", "unit": "Unit 3: At School", "title": "Lesson 2 – In the Classroom" },
  { "id": "m2-en2-11", "file": "m2-en2-11.js", "unit": "Unit 3: At School", "title": "Lesson 3 – Where Are My Glasses?" },
  { "id": "m2-en2-12", "file": "m2-en2-12.js", "unit": "Unit 3: At School", "title": "Lesson 4 – My School Routine" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "english2"; })[0];
  if (!s) { s = { id: "english2", ...SUBJECTS.english2, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/english2"] = LESSONS["m2/english2"] || [];
    var have2 = {};
    LESSONS["m2/english2"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/english2"].push(r); });
  }
})();

/* ===== m3 — إنجليزي كلغة تانية ===== */
(function () {
  var rows = [
  { "id": "m3-en2-1", "file": "m3-en2-1.js", "unit": "Unit 1: My School Day", "title": "Lesson 1 – My School Day" },
  { "id": "m3-en2-2", "file": "m3-en2-2.js", "unit": "Unit 1: My School Day", "title": "Lesson 2 – Learning Outside the Classroom" },
  { "id": "m3-en2-3", "file": "m3-en2-3.js", "unit": "Unit 1: My School Day", "title": "Lesson 3 – Good Habits at School" },
  { "id": "m3-en2-4", "file": "m3-en2-4.js", "unit": "Unit 1: My School Day", "title": "Lesson 4 – A Day in the Park" },
  { "id": "m3-en2-5", "file": "m3-en2-5.js", "unit": "Unit 2: Town and School", "title": "Lesson 1 – Town Places" },
  { "id": "m3-en2-6", "file": "m3-en2-6.js", "unit": "Unit 2: Town and School", "title": "Lesson 2 – A Creative Day at School" },
  { "id": "m3-en2-7", "file": "m3-en2-7.js", "unit": "Unit 2: Town and School", "title": "Lesson 3 – A Walk Around Town" },
  { "id": "m3-en2-8", "file": "m3-en2-8.js", "unit": "Unit 2: Town and School", "title": "Lesson 4 – Stories from My Town" },
  { "id": "m3-en2-9", "file": "m3-en2-9.js", "unit": "Unit 3: People Around Us", "title": "Lesson 1 – People Around Us" },
  { "id": "m3-en2-10", "file": "m3-en2-10.js", "unit": "Unit 3: People Around Us", "title": "Lesson 2 – Describe People" },
  { "id": "m3-en2-11", "file": "m3-en2-11.js", "unit": "Unit 3: People Around Us", "title": "Lesson 3 – My People Day" },
  { "id": "m3-en2-12", "file": "m3-en2-12.js", "unit": "Unit 3: People Around Us", "title": "Lesson 4 – Great Jobs, Great People" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "english2"; })[0];
  if (!s) { s = { id: "english2", ...SUBJECTS.english2, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/english2"] = LESSONS["m3/english2"] || [];
    var have2 = {};
    LESSONS["m3/english2"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/english2"].push(r); });
  }
})();

/* ===== s2 — اللغة الألمانية ===== */
(function () {
  var rows = [
  { "id": "s2-de-1", "file": "s2-de-1.js", "unit": "Lektion 5 – Mein Tag", "title": "Lektion 5 – Mein Tag" },
  { "id": "s2-de-2", "file": "s2-de-2.js", "unit": "Lektion 6 – Freizeit", "title": "Lektion 6 – Freizeit" },
  { "id": "s2-de-3", "file": "s2-de-3.js", "unit": "Lektion 7 – Lernen – ein Leben lang", "title": "Lektion 7 – Lernen – ein Leben lang" },
  { "id": "s2-de-4", "file": "s2-de-4.js", "unit": "Lektion 8 – Beruf und Arbeit", "title": "Lektion 8 – Beruf und Arbeit" },
  { "id": "s2-de-5", "file": "s2-de-5.js", "unit": "Lektion 9 – In einer fremden Stadt", "title": "Lektion 9 – In einer fremden Stadt" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "german"; })[0];
  if (!s) { s = { id: "german", name: "اللغة الألمانية", icon: "🇩🇪", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s2/german"] = LESSONS["s2/german"] || [];
    var have2 = {};
    LESSONS["s2/german"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s2/german"].push(r); });
  }
})();

/* ===== p4 — المكتبات ومهارات البحث (الترم الأول) ===== */
(function () {
  SUBJECTS["libraries"] = SUBJECTS["libraries"] || { name: "المكتبات ومهارات البحث", icon: "📚" };
  var rows = [
 {
  "id": "p4-lib-1",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "من النقش إلى القلم"
 },
 {
  "id": "p4-lib-2",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "بدايات الكتب .. كيف بدأت؟"
 },
 {
  "id": "p4-lib-3",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "أشهر المكتبات قديمًا وحديثًا"
 },
 {
  "id": "p4-lib-4",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "الهدوء والنظام: أسرار القارئ المثالي"
 },
 {
  "id": "p4-lib-5",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "صديقي الكتاب"
 },
 {
  "id": "p4-lib-6",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "أسرار المكتبة من الرفوف إلى الأجهزة"
 },
 {
  "id": "p4-lib-7",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "لغة الألوان في عالم المكتبات"
 },
 {
  "id": "p4-lib-8",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "كيف أختار كتابي من الرف"
 },
 {
  "id": "p4-lib-9",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "من المكتبة إلى بيتي"
 },
 {
  "id": "p4-lib-10",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "عالم مصادر المعلومات"
 },
 {
  "id": "p4-lib-11",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "مثلث المعرفة داخل المكتبة"
 },
 {
  "id": "p4-lib-12",
  "file": "p4-lib.js",
  "unit": "الترم الأول",
  "title": "من الرف إلى الإنجاز"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "libraries"; })[0];
  if (!s) { s = { id: "libraries", name: SUBJECTS["libraries"].name, icon: SUBJECTS["libraries"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/libraries"] = LESSONS["p4/libraries"] || [];
    var have2 = {};
    LESSONS["p4/libraries"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/libraries"].push(r); });
  }
})();

/* ===== s3 — اللغة الألمانية ===== */
(function () {
  var rows = [
  { "id": "s3-de-1", "file": "s3-de-1.js", "unit": "Lektion 10 – Gesundheit", "title": "Lektion 10 – Gesundheit" },
  { "id": "s3-de-2", "file": "s3-de-2.js", "unit": "Lektion 11 – In der Stadt unterwegs", "title": "Lektion 11 – In der Stadt unterwegs" },
  { "id": "s3-de-3", "file": "s3-de-3.js", "unit": "Lektion 12 – Der Kunde ist König", "title": "Lektion 12 – Der Kunde ist König" },
  { "id": "s3-de-4", "file": "s3-de-4.js", "unit": "Lektion 13 – Neue Kleider", "title": "Lektion 13 – Neue Kleider" },
  { "id": "s3-de-5", "file": "s3-de-5.js", "unit": "Lektion 14 – Feste", "title": "Lektion 14 – Feste" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "german"; })[0];
  if (!s) { s = { id: "german", name: "اللغة الألمانية", icon: "🇩🇪", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s3/german"] = LESSONS["s3/german"] || [];
    var have2 = {};
    LESSONS["s3/german"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s3/german"].push(r); });
  }
})();

/* ===== s2 — اللغة الإيطالية ===== */
(function () {
  var rows = [
  { "id": "s2-it-1", "file": "s2-it-1.js", "unit": "Unità 1 – In contatto", "title": "Unità 1 – In contatto" },
  { "id": "s2-it-2", "file": "s2-it-2.js", "unit": "Unità 2 – Dov'è?", "title": "Unità 2 – Dov'è?" },
  { "id": "s2-it-3", "file": "s2-it-3.js", "unit": "Unità 3 – Una festa", "title": "Unità 3 – Una festa" },
  { "id": "s2-it-4", "file": "s2-it-4.js", "unit": "Unità 4 – Quanti regali!", "title": "Unità 4 – Quanti regali!" },
  { "id": "s2-it-5", "file": "s2-it-5.js", "unit": "Unità 5 – A tavola", "title": "Unità 5 – A tavola" },
  { "id": "s2-it-6", "file": "s2-it-6.js", "unit": "Unità 6 – Cosa cuciniamo?", "title": "Unità 6 – Cosa cuciniamo?" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "italian"; })[0];
  if (!s) { s = { id: "italian", name: "اللغة الإيطالية", icon: "🇮🇹", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s2/italian"] = LESSONS["s2/italian"] || [];
    var have2 = {};
    LESSONS["s2/italian"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s2/italian"].push(r); });
  }
})();

/* ===== s1 — إنجليزي كلغة تانية ===== */
(function () {
  var rows = [
  { "id": "s1-en2-1", "file": "s1-en2-1.js", "unit": "", "title": "Lesson 1 – Who am I? (Unit 1)" },
  { "id": "s1-en2-2", "file": "s1-en2-2.js", "unit": "", "title": "Lesson 2 – About Me (Unit 1)" },
  { "id": "s1-en2-3", "file": "s1-en2-3.js", "unit": "", "title": "Lesson 3 – My Classroom and Me (Unit 1)" },
  { "id": "s1-en2-4", "file": "s1-en2-4.js", "unit": "", "title": "Lesson 4 – “About Me” Post (Unit 1)" },
  { "id": "s1-en2-5", "file": "s1-en2-5.js", "unit": "", "title": "Lesson 1 – My Daily Routine (Unit 2)" },
  { "id": "s1-en2-6", "file": "s1-en2-6.js", "unit": "", "title": "Lesson 2 – Technology in my Day (Unit 2)" },
  { "id": "s1-en2-7", "file": "s1-en2-7.js", "unit": "", "title": "Lesson 3 – Living a Balanced and Healthy Life (Unit 2)" },
  { "id": "s1-en2-8", "file": "s1-en2-8.js", "unit": "", "title": "Lesson 4 – Healthy Life in a Digital World (Unit 2)" },
  { "id": "s1-en2-9", "file": "s1-en2-9.js", "unit": "", "title": "Lesson 1 – My School Day (Unit 3)" },
  { "id": "s1-en2-10", "file": "s1-en2-10.js", "unit": "", "title": "Lesson 2 – Our School Project (Unit 3)" },
  { "id": "s1-en2-11", "file": "s1-en2-11.js", "unit": "", "title": "Lesson 3 – Good School Habits (Unit 3)" },
  { "id": "s1-en2-12", "file": "s1-en2-12.js", "unit": "", "title": "Lesson 4 – A Different School (Unit 3)" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "english2"; })[0];
  if (!s) { s = { id: "english2", name: "إنجليزي كلغة تانية", icon: "🇬🇧", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s1/english2"] = LESSONS["s1/english2"] || [];
    var have2 = {};
    LESSONS["s1/english2"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s1/english2"].push(r); });
  }
})();

/* ===== s2 — إنجليزي كلغة تانية ===== */
(function () {
  var rows = [
  { "id": "s2-en2-1", "file": "s2-en2-1.js", "unit": "", "title": "Lesson 1 – My Friend (Unit 1)" },
  { "id": "s2-en2-2", "file": "s2-en2-2.js", "unit": "", "title": "Lesson 2 – Friends in Action (Unit 1)" },
  { "id": "s2-en2-3", "file": "s2-en2-3.js", "unit": "", "title": "Lesson 3 – People and Friendship (Unit 1)" },
  { "id": "s2-en2-4", "file": "s2-en2-4.js", "unit": "", "title": "Lesson 4 – Friendship and Good Behavior (Unit 1)" },
  { "id": "s2-en2-5", "file": "s2-en2-5.js", "unit": "", "title": "Lesson 1 – Places In My Town (Unit 2)" },
  { "id": "s2-en2-6", "file": "s2-en2-6.js", "unit": "", "title": "Lesson 2 – Directions Around Town (Unit 2)" },
  { "id": "s2-en2-7", "file": "s2-en2-7.js", "unit": "", "title": "Lesson 3 – People In My Town (Unit 2)" },
  { "id": "s2-en2-8", "file": "s2-en2-8.js", "unit": "", "title": "Lesson 4 – My Town and Technology (Unit 2)" },
  { "id": "s2-en2-9", "file": "s2-en2-9.js", "unit": "", "title": "Lesson 1 – A Day in the Life of a Teenager (Unit 3)" },
  { "id": "s2-en2-10", "file": "s2-en2-10.js", "unit": "", "title": "Lesson 2 – Technology in My Life (Unit 3)" },
  { "id": "s2-en2-11", "file": "s2-en2-11.js", "unit": "", "title": "Lesson 3 – Healthy Technology Use (Unit 3)" },
  { "id": "s2-en2-12", "file": "s2-en2-12.js", "unit": "", "title": "Lesson 4 – Online Safety & Responsibility (Unit 3)" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "english2"; })[0];
  if (!s) { s = { id: "english2", name: "إنجليزي كلغة تانية", icon: "🇬🇧", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s2/english2"] = LESSONS["s2/english2"] || [];
    var have2 = {};
    LESSONS["s2/english2"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s2/english2"].push(r); });
  }
})();

/* ===== p5 — المكتبات ومهارات البحث (الترم الأول) ===== */
(function () {
  SUBJECTS["libraries"] = SUBJECTS["libraries"] || { name: "المكتبات ومهارات البحث", icon: "📚" };
  var rows = [
 {
  "id": "p5-lib-1",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "في كتب الحقائق العامة"
 },
 {
  "id": "p5-lib-2",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "كنز الأخلاق"
 },
 {
  "id": "p5-lib-3",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "حكايات من نور"
 },
 {
  "id": "p5-lib-4",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "نتعلم عن مجتمعنا"
 },
 {
  "id": "p5-lib-5",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "اكتشف اللغات"
 },
 {
  "id": "p5-lib-6",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "عجائب الحقائق العلمية"
 },
 {
  "id": "p5-lib-7",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "عالم الاختراعات"
 },
 {
  "id": "p5-lib-8",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "أنا فنان"
 },
 {
  "id": "p5-lib-9",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "عالم القصص"
 },
 {
  "id": "p5-lib-10",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "رحلة عبر الزمان والمكان"
 },
 {
  "id": "p5-lib-11",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "أصدقاء المعرفة"
 },
 {
  "id": "p5-lib-12",
  "file": "p5-lib.js",
  "unit": "الترم الأول",
  "title": "سفير المكتبة"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "libraries"; })[0];
  if (!s) { s = { id: "libraries", name: SUBJECTS["libraries"].name, icon: SUBJECTS["libraries"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/libraries"] = LESSONS["p5/libraries"] || [];
    var have2 = {};
    LESSONS["p5/libraries"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/libraries"].push(r); });
  }
})();

/* ===== m2 — رياضيات بالفرنساوي (Math FR) ===== */
(function () {
  var rows = [
  { "id": "m2-mf-1-1", "file": "m2-mathfr-u1.js", "unit": "Unité 1 : Les nombres et les opérations sur les nombres", "title": "Les nombres réels" },
  { "id": "m2-mf-1-2", "file": "m2-mathfr-u1.js", "unit": "Unité 1 : Les nombres et les opérations sur les nombres", "title": "Les intervalles et les opérations sur les intervalles" },
  { "id": "m2-mf-1-3", "file": "m2-mathfr-u1.js", "unit": "Unité 1 : Les nombres et les opérations sur les nombres", "title": "Les opérations sur les nombres réels" },
  { "id": "m2-mf-1-4", "file": "m2-mathfr-u1.js", "unit": "Unité 1 : Les nombres et les opérations sur les nombres", "title": "Les lois des racines carrées et cubiques" },
  { "id": "m2-mf-1-5", "file": "m2-mathfr-u1.js", "unit": "Unité 1 : Les nombres et les opérations sur les nombres", "title": "Les lois des exposants dans les nombres réels" },
  { "id": "m2-mf-2-1", "file": "m2-mathfr-u2.js", "unit": "Unité 2 : L'algèbre", "title": "La factorisation en extrayant le plus grand commun diviseur" },
  { "id": "m2-mf-2-2", "file": "m2-mathfr-u2.js", "unit": "Unité 2 : L'algèbre", "title": "La factorisation d'un trinôme" },
  { "id": "m2-mf-2-3", "file": "m2-mathfr-u2.js", "unit": "Unité 2 : L'algèbre", "title": "La factorisation des cas particuliers" },
  { "id": "m2-mf-2-4", "file": "m2-mathfr-u2.js", "unit": "Unité 2 : L'algèbre", "title": "La factorisation par partition" },
  { "id": "m2-mf-3-1", "file": "m2-mathfr-u3.js", "unit": "Unité 3 : La géométrie", "title": "La congruence" },
  { "id": "m2-mf-3-2", "file": "m2-mathfr-u3.js", "unit": "Unité 3 : La géométrie", "title": "Le théorème de Pythagore et sa réciproque" },
  { "id": "m2-mf-3-3", "file": "m2-mathfr-u3.js", "unit": "Unité 3 : La géométrie", "title": "Les applications du parallélisme" },
  { "id": "m2-mf-3-4", "file": "m2-mathfr-u3.js", "unit": "Unité 3 : La géométrie", "title": "Les médianes du triangle" },
  { "id": "m2-mf-3-5", "file": "m2-mathfr-u3.js", "unit": "Unité 3 : La géométrie", "title": "Le triangle isocèle" },
  { "id": "m2-mf-3-6", "file": "m2-mathfr-u3.js", "unit": "Unité 3 : La géométrie", "title": "Les angles intérieurs et extérieurs des polygones" },
  { "id": "m2-mf-4-1", "file": "m2-mathfr-u4.js", "unit": "Unité 4 : Les statistiques", "title": "Le tableau des effectifs cumulés croissants et sa représentation graphique" },
  { "id": "m2-mf-4-2", "file": "m2-mathfr-u4.js", "unit": "Unité 4 : Les statistiques", "title": "Les mesures de la tendance centrale du tableau des données par intervalles" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/math_fr"] = LESSONS["m2/math_fr"] || [];
    var have2 = {};
    LESSONS["m2/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/math_fr"].push(r); });
  }
})();

/* ===== s3 — إنجليزي كلغة تانية (الدفعة الأولى، وحدات ١–٣) ===== */
(function () {
  var rows = [
  { "id": "s3-en2-1", "file": "s3-en2-1.js", "unit": "Unit 1 : Life in a Digital World", "title": "Lesson 1 – A Day in my Digital Life (Unit 1)" },
  { "id": "s3-en2-2", "file": "s3-en2-2.js", "unit": "Unit 1 : Life in a Digital World", "title": "Lesson 2 – How We Use Technology (Unit 1)" },
  { "id": "s3-en2-3", "file": "s3-en2-3.js", "unit": "Unit 1 : Life in a Digital World", "title": "Lesson 3 – Digital Devices (Unit 1)" },
  { "id": "s3-en2-4", "file": "s3-en2-4.js", "unit": "Unit 1 : Life in a Digital World", "title": "Lesson 4 – Story Time: The Magic Classroom, Chapter One (Unit 1)" },
  { "id": "s3-en2-5", "file": "s3-en2-5.js", "unit": "Unit 1 : Life in a Digital World", "title": "Lesson 5 – An Email to a Friend (Unit 1)" },
  { "id": "s3-en2-6", "file": "s3-en2-6.js", "unit": "Unit 1 : Life in a Digital World", "title": "Lesson 6 – Team-Project: Roundtable (Unit 1)" },
  { "id": "s3-en2-7", "file": "s3-en2-7.js", "unit": "Unit 2 : Learning to Learn", "title": "Lesson 1 – My Learning Journey (Unit 2)" },
  { "id": "s3-en2-8", "file": "s3-en2-8.js", "unit": "Unit 2 : Learning to Learn", "title": "Lesson 2 – Learning Challenges and Solutions (Unit 2)" },
  { "id": "s3-en2-9", "file": "s3-en2-9.js", "unit": "Unit 2 : Learning to Learn", "title": "Lesson 3 – Benefits of Learning Together (Unit 2)" },
  { "id": "s3-en2-10", "file": "s3-en2-10.js", "unit": "Unit 2 : Learning to Learn", "title": "Lesson 4 – Story Time: The Magic Classroom, Chapter Two (Unit 2)" },
  { "id": "s3-en2-11", "file": "s3-en2-11.js", "unit": "Unit 2 : Learning to Learn", "title": "Lesson 5 – My Learning Plan (Unit 2)" },
  { "id": "s3-en2-12", "file": "s3-en2-12.js", "unit": "Unit 2 : Learning to Learn", "title": "Lesson 6 – Team-Project: Roundtable (Unit 2)" },
  { "id": "s3-en2-13", "file": "s3-en2-13.js", "unit": "Unit 3 : Role Models", "title": "Lesson 1 – An Egyptian Hero: Dr. Samira Moussa (Unit 3)" },
  { "id": "s3-en2-14", "file": "s3-en2-14.js", "unit": "Unit 3 : Role Models", "title": "Lesson 2 – Heroes and Role Models (Unit 3)" },
  { "id": "s3-en2-15", "file": "s3-en2-15.js", "unit": "Unit 3 : Role Models", "title": "Lesson 3 – A Great Egyptian Thinker: Dr. Gamal Hemdan (Unit 3)" },
  { "id": "s3-en2-16", "file": "s3-en2-16.js", "unit": "Unit 3 : Role Models", "title": "Lesson 4 – Story Time: The Magic Classroom, Chapter Three (Unit 3)" },
  { "id": "s3-en2-17", "file": "s3-en2-17.js", "unit": "Unit 3 : Role Models", "title": "Lesson 5 – Dr Mohamed Ghoniem: A Hero Who Made a Difference (Unit 3)" },
  { "id": "s3-en2-18", "file": "s3-en2-18.js", "unit": "Unit 3 : Role Models", "title": "Lesson 6 – Team-Project: Roundtable (Unit 3)" },
  { "id": "s3-en2-19", "file": "s3-en2-19.js", "unit": "Unit 4 : Smart Choices", "title": "Lesson 1 – Think Before You Choose (Unit 4)" },
  { "id": "s3-en2-20", "file": "s3-en2-20.js", "unit": "Unit 4 : Smart Choices", "title": "Lesson 2 – Decisions and Consequences (Unit 4)" },
  { "id": "s3-en2-21", "file": "s3-en2-21.js", "unit": "Unit 4 : Smart Choices", "title": "Lesson 3 – An Interview with an Athlete (Unit 4)" },
  { "id": "s3-en2-22", "file": "s3-en2-22.js", "unit": "Unit 4 : Smart Choices", "title": "Lesson 4 – Story Time: The Dream Team, Chapter One (Unit 4)" },
  { "id": "s3-en2-23", "file": "s3-en2-23.js", "unit": "Unit 4 : Smart Choices", "title": "Lesson 5 – Asking for and Giving Advice (Unit 4)" },
  { "id": "s3-en2-24", "file": "s3-en2-24.js", "unit": "Unit 4 : Smart Choices", "title": "Lesson 6 – Team-Project: Roundtable (Unit 4)" },
  { "id": "s3-en2-25", "file": "s3-en2-25.js", "unit": "Unit 5 : Future Dreams", "title": "Lesson 1 – Discover Your Future (Unit 5)" },
  { "id": "s3-en2-26", "file": "s3-en2-26.js", "unit": "Unit 5 : Future Dreams", "title": "Lesson 2 – An Interview with a Scientist (Unit 5)" },
  { "id": "s3-en2-27", "file": "s3-en2-27.js", "unit": "Unit 5 : Future Dreams", "title": "Lesson 3 – My Plan for a Future Career (Unit 5)" },
  { "id": "s3-en2-28", "file": "s3-en2-28.js", "unit": "Unit 5 : Future Dreams", "title": "Lesson 4 – Story Time: The Dream Team, Chapter Two (Unit 5)" },
  { "id": "s3-en2-29", "file": "s3-en2-29.js", "unit": "Unit 5 : Future Dreams", "title": "Lesson 5 – My Dream Job! (Unit 5)" },
  { "id": "s3-en2-30", "file": "s3-en2-30.js", "unit": "Unit 5 : Future Dreams", "title": "Lesson 6 – Team-Project: Roundtable (Unit 5)" },
  { "id": "s3-en2-31", "file": "s3-en2-31.js", "unit": "Unit 6 : Global Citizens", "title": "Lesson 1 – Being a Global Citizen (Unit 6)" },
  { "id": "s3-en2-32", "file": "s3-en2-32.js", "unit": "Unit 6 : Global Citizens", "title": "Lesson 2 – Global Citizen Talk (Unit 6)" },
  { "id": "s3-en2-33", "file": "s3-en2-33.js", "unit": "Unit 6 : Global Citizens", "title": "Lesson 3 – Ocean Circle (Unit 6)" },
  { "id": "s3-en2-34", "file": "s3-en2-34.js", "unit": "Unit 6 : Global Citizens", "title": "Lesson 4 – Story Time: The Dream Team, Chapter Three (Unit 6)" },
  { "id": "s3-en2-35", "file": "s3-en2-35.js", "unit": "Unit 6 : Global Citizens", "title": "Lesson 5 – Let's Make a Difference (Unit 6)" },
  { "id": "s3-en2-36", "file": "s3-en2-36.js", "unit": "Unit 6 : Global Citizens", "title": "Lesson 6 – Team-Project: Roundtable (Unit 6)" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "english2"; })[0];
  if (!s) { s = { id: "english2", ...SUBJECTS.english2, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s3/english2"] = LESSONS["s3/english2"] || [];
    var have2 = {};
    LESSONS["s3/english2"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["s3/english2"].push(r); });
  }
})();

/* ===== p6 — المكتبات ومهارات البحث (الترم الأول) ===== */
(function () {
  SUBJECTS["libraries"] = SUBJECTS["libraries"] || { name: "المكتبات ومهارات البحث", icon: "📚" };
  var rows = [
 {
  "id": "p6-lib-1",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "رحلة في أنشطة المكتبة"
 },
 {
  "id": "p6-lib-2",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "أشارك وأميز"
 },
 {
  "id": "p6-lib-3",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "الباحث الصغير"
 },
 {
  "id": "p6-lib-4",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "اكتشف مكونات الكتاب"
 },
 {
  "id": "p6-lib-5",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "ماذا تخبرنا صفحة العنوان؟"
 },
 {
  "id": "p6-lib-6",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "المحتويات أم المراجع"
 },
 {
  "id": "p6-lib-7",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "المعلومات في كل مكان"
 },
 {
  "id": "p6-lib-8",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "مستكشف المعلومات بين الورق والإنترنت"
 },
 {
  "id": "p6-lib-9",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "رحلة البحث عن المعلومات"
 },
 {
  "id": "p6-lib-10",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "نتحاور في المكتبة"
 },
 {
  "id": "p6-lib-11",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "من الحوار إلى الفكرة"
 },
 {
  "id": "p6-lib-12",
  "file": "p6-lib.js",
  "unit": "الترم الأول",
  "title": "مكتبتي المنزلية"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "libraries"; })[0];
  if (!s) { s = { id: "libraries", name: SUBJECTS["libraries"].name, icon: SUBJECTS["libraries"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/libraries"] = LESSONS["p6/libraries"] || [];
    var have2 = {};
    LESSONS["p6/libraries"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/libraries"].push(r); });
  }
})();

/* ===== m1 — إنجليزي كلغة تانية (English as a Second Language) ===== */
(function () {
  var rows = [
  { "id": "m1-en2-1", "file": "m1-en2-1.js", "unit": "Unit 1: New Friends", "title": "Lesson 1 – New Friends" },
  { "id": "m1-en2-2", "file": "m1-en2-2.js", "unit": "Unit 1: New Friends", "title": "Lesson 2 – My First Day at School" },
  { "id": "m1-en2-3", "file": "m1-en2-3.js", "unit": "Unit 1: New Friends", "title": "Lesson 3 – Let’s Play Together" },
  { "id": "m1-en2-4", "file": "m1-en2-4.js", "unit": "Unit 1: New Friends", "title": "Lesson 4 – A Day in the Park" },
  { "id": "m1-en2-5", "file": "m1-en2-5.js", "unit": "Unit 2: My Family", "title": "Lesson 1 – My Big Family" },
  { "id": "m1-en2-6", "file": "m1-en2-6.js", "unit": "Unit 2: My Family", "title": "Lesson 2 – At the Shop" },
  { "id": "m1-en2-7", "file": "m1-en2-7.js", "unit": "Unit 2: My Family", "title": "Lesson 3 – Shady’s Happy Family" },
  { "id": "m1-en2-8", "file": "m1-en2-8.js", "unit": "Unit 2: My Family", "title": "Lesson 4 – My Family" },
  { "id": "m1-en2-9", "file": "m1-en2-9.js", "unit": "Unit 3: My Classroom", "title": "Lesson 1 – In My Classroom" },
  { "id": "m1-en2-10", "file": "m1-en2-10.js", "unit": "Unit 3: My Classroom", "title": "Lesson 2 – My School Things" },
  { "id": "m1-en2-11", "file": "m1-en2-11.js", "unit": "Unit 3: My Classroom", "title": "Lesson 3 – My Busy Classroom" },
  { "id": "m1-en2-12", "file": "m1-en2-12.js", "unit": "Unit 3: My Classroom", "title": "Lesson 5 – My Classroom" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "english2"; })[0];
  if (!s) { s = { id: "english2", ...SUBJECTS.english2, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/english2"] = LESSONS["m1/english2"] || [];
    var have2 = {};
    LESSONS["m1/english2"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m1/english2"].push(r); });
  }
})();

/* ===== m1 — المكتبات ومهارات البحث (الترم الأول) ===== */
(function () {
  var rows = [
  { "id": "m1-lib-1", "file": "m1-lib-1.js", "unit": "الترم الأول", "title": "أقسام المعرفة العشرة" },
  { "id": "m1-lib-2", "file": "m1-lib-2.js", "unit": "الترم الأول", "title": "ديوي يتحدث" },
  { "id": "m1-lib-3", "file": "m1-lib-3.js", "unit": "الترم الأول", "title": "مصادر المعلومات الرقمية" },
  { "id": "m1-lib-4", "file": "m1-lib-4.js", "unit": "الترم الأول", "title": "عروسة النيل" },
  { "id": "m1-lib-5", "file": "m1-lib-5.js", "unit": "الترم الأول", "title": "الأستاذ سجل" },
  { "id": "m1-lib-6", "file": "m1-lib-6.js", "unit": "الترم الأول", "title": "قصة زجاجة" },
  { "id": "m1-lib-7", "file": "m1-lib-7.js", "unit": "الترم الأول", "title": "قوة المعرفة" },
  { "id": "m1-lib-8", "file": "m1-lib-8.js", "unit": "الترم الأول", "title": "حديث مع قط" },
  { "id": "m1-lib-9", "file": "m1-lib-9.js", "unit": "الترم الأول", "title": "مفتاح الحياة" },
  { "id": "m1-lib-10", "file": "m1-lib-10.js", "unit": "الترم الأول", "title": "الكلمات المفتاحية هي السر" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "libraries"; })[0];
  if (!s) { s = { id: "libraries", name: "المكتبات ومهارات البحث", icon: "📚", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/libraries"] = LESSONS["m1/libraries"] || [];
    var have2 = {};
    LESSONS["m1/libraries"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m1/libraries"].push(r); });
  }
})();

/* ===== p5 — رياضيات بالفرنساوي (Math FR) · unité 2 ===== */
(function () {
  var rows = [
  { "id": "p5-mfr-2-1", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Expressions, équations et variables" },
  { "id": "p5-mfr-2-2", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Variables dans les équations" },
  { "id": "p5-mfr-2-3", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Raconter des histoires au moyen des nombres" },
  { "id": "p5-mfr-2-4", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Décomposer en facteurs premiers" },
  { "id": "p5-mfr-2-5", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Le grand facteur commun (P.G.C.D)" },
  { "id": "p5-mfr-2-6", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Identifier les multiples" },
  { "id": "p5-mfr-2-7", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Plus petit commun multiple (P.P.C.M)" },
  { "id": "p5-mfr-2-8", "file": "p5-mfr-u2.js", "unit": "Unité 2 : Relations entre les nombres", "title": "Facteurs et multiples" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/math_fr"] = LESSONS["p5/math_fr"] || [];
    var have2 = {};
    LESSONS["p5/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/math_fr"].push(r); });
  }
})();

/* ===== m2 — المكتبات ومهارات البحث (الترم الأول) ===== */
(function () {
  var rows = [
  { "id": "m2-lib-1", "file": "m2-lib-1.js", "unit": "الترم الأول", "title": "اكتشف مصادر المعرفة: المراجع" },
  { "id": "m2-lib-2", "file": "m2-lib-2.js", "unit": "الترم الأول", "title": "هيا نبحث عن الحقيقة" },
  { "id": "m2-lib-3", "file": "m2-lib-3.js", "unit": "الترم الأول", "title": "أنواع المكتبات" },
  { "id": "m2-lib-4", "file": "m2-lib-4.js", "unit": "الترم الأول", "title": "فكرة بين الرفوف" },
  { "id": "m2-lib-5", "file": "m2-lib-5.js", "unit": "الترم الأول", "title": "رحلة في عالم البحث الرقمي" },
  { "id": "m2-lib-6", "file": "m2-lib-6.js", "unit": "الترم الأول", "title": "تطبيقات جوجل" },
  { "id": "m2-lib-7", "file": "m2-lib-7.js", "unit": "الترم الأول", "title": "مواقع المعلومات" },
  { "id": "m2-lib-8", "file": "m2-lib-8.js", "unit": "الترم الأول", "title": "عام ومتخصص" },
  { "id": "m2-lib-9", "file": "m2-lib-9.js", "unit": "الترم الأول", "title": "البحث بأمان وأمانة" },
  { "id": "m2-lib-10", "file": "m2-lib-10.js", "unit": "الترم الأول", "title": "استخدام المعلومات وتنظيمها" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "libraries"; })[0];
  if (!s) { s = { id: "libraries", name: "المكتبات ومهارات البحث", icon: "📚", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/libraries"] = LESSONS["m2/libraries"] || [];
    var have2 = {};
    LESSONS["m2/libraries"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/libraries"].push(r); });
  }
})();

/* ===== p5 — رياضيات بالفرنساوي (Math FR) · unité 3 ===== */
(function () {
  var rows = [
  { "id": "p5-mfr-3-1", "file": "p5-mfr-u3.js", "unit": "Unité 3 : Modèles pour la multiplication", "title": "Utiliser le modèle de l'aire du rectangle pour multiplier" },
  { "id": "p5-mfr-3-2", "file": "p5-mfr-u3.js", "unit": "Unité 3 : Modèles pour la multiplication", "title": "La propriété de distributivité de la multiplication" },
  { "id": "p5-mfr-3-3", "file": "p5-mfr-u3.js", "unit": "Unité 3 : Modèles pour la multiplication", "title": "La multiplication des nombres composé de deux chiffres en utilisant l'algorithme standard" },
  { "id": "p5-mfr-3-4", "file": "p5-mfr-u3.js", "unit": "Unité 3 : Modèles pour la multiplication", "title": "Multiplication de nombres à plusieurs chiffres" },
  { "id": "p5-mfr-3-5", "file": "p5-mfr-u3.js", "unit": "Unité 3 : Modèles pour la multiplication", "title": "Problèmes de multiplication dans le monde réel" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/math_fr"] = LESSONS["p5/math_fr"] || [];
    var have2 = {};
    LESSONS["p5/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/math_fr"].push(r); });
  }
})();

/* ===== m3 — المكتبات ومهارات البحث (الترم الأول) ===== */
(function () {
  var rows = [
  { "id": "m3-lib-1", "file": "m3-lib-1.js", "unit": "الترم الأول", "title": "الفرق بين الملخص والمستخلص" },
  { "id": "m3-lib-2", "file": "m3-lib-2.js", "unit": "الترم الأول", "title": "ملخص ومستخلص يكشفان خطورة إهدار المال العام" },
  { "id": "m3-lib-3", "file": "m3-lib-3.js", "unit": "الترم الأول", "title": "كن باحثًا.. اصنع فكرتك" },
  { "id": "m3-lib-4", "file": "m3-lib-4.js", "unit": "الترم الأول", "title": "ابحث عن الذكاء الاصطناعي" },
  { "id": "m3-lib-5", "file": "m3-lib-5.js", "unit": "الترم الأول", "title": "منصات المعرفة" },
  { "id": "m3-lib-6", "file": "m3-lib-6.js", "unit": "الترم الأول", "title": "رحلة المعرفة عبر المنصات" },
  { "id": "m3-lib-7", "file": "m3-lib-7.js", "unit": "الترم الأول", "title": "تنظيم المعلومات مهارة أساسية للفهم الجيد" },
  { "id": "m3-lib-8", "file": "m3-lib-8.js", "unit": "الترم الأول", "title": "من الفكرة إلى المعرفة" },
  { "id": "m3-lib-9", "file": "m3-lib-9.js", "unit": "الترم الأول", "title": "أدوات جوجل المجانية" },
  { "id": "m3-lib-10", "file": "m3-lib-10.js", "unit": "الترم الأول", "title": "تطبيق أدوات جوجل المجانية" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "libraries"; })[0];
  if (!s) { s = { id: "libraries", name: "المكتبات ومهارات البحث", icon: "📚", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/libraries"] = LESSONS["m3/libraries"] || [];
    var have2 = {};
    LESSONS["m3/libraries"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/libraries"].push(r); });
  }
})();

/* ===== m1 — الإعلام التربوي ===== */
(function () {
  var rows = [
  { "id": "m1-me-1", "file": "m1-me-1.js", "unit": "الموضوع الأول", "title": "الخبر الصحفي: أنواعه وعناصره ومتطلباته" },
  { "id": "m1-me-2", "file": "m1-me-2.js", "unit": "الموضوع الثاني", "title": "صياغة الخبر الصحفي: القوالب والسمات" },
  { "id": "m1-me-3", "file": "m1-me-3.js", "unit": "الموضوع الثالث", "title": "الإذاعة المدرسية: فقراتها وصفات مقدمها" },
  { "id": "m1-me-4", "file": "m1-me-4.js", "unit": "الموضوع الرابع", "title": "لدينا ميكروفون: كيف يعمل ومراحل تنفيذ البرنامج" },
  { "id": "m1-me-5", "file": "m1-me-5.js", "unit": "الموضوع الخامس", "title": "قلمي يكتب: المقال الصحفي" },
  { "id": "m1-me-6", "file": "m1-me-6.js", "unit": "الموضوع السادس", "title": "الكاتب الصغير: أجزاء المقال ومهارات كاتبه" },
  { "id": "m1-me-7", "file": "m1-me-7.js", "unit": "الموضوع السابع", "title": "الحديث الصحفي (الحوار): أشكاله وأنواعه" },
  { "id": "m1-me-8", "file": "m1-me-8.js", "unit": "الموضوع الثامن", "title": "المحاور الصغير: خطوات إجراء الحوار" },
  { "id": "m1-me-9", "file": "m1-me-9.js", "unit": "الموضوع التاسع", "title": "التصوير الصحفي: مهاراته وأنواع الصور" },
  { "id": "m1-me-10", "file": "m1-me-10.js", "unit": "الموضوع العاشر", "title": "عدسة الإعلامي الصغير: جودة الصورة وزوايا التصوير" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "media"; })[0];
  if (!s) { s = { id: "media", name: "الإعلام التربوي", icon: "📰", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/media"] = LESSONS["m1/media"] || [];
    var have2 = {};
    LESSONS["m1/media"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m1/media"].push(r); });
  }
})();

/* ===== m1 — مهارات الصناعة وريادة الأعمال ===== */
(function () {
  var rows = [
  { "id": "m1-ind-1", "file": "m1-ind-1.js", "unit": "الترم الأول", "title": "الأخشاب الطبيعية في البيئات المختلفة" },
  { "id": "m1-ind-2", "file": "m1-ind-2.js", "unit": "الترم الأول", "title": "التعاشيق الخشبية" },
  { "id": "m1-ind-3", "file": "m1-ind-3.js", "unit": "الترم الأول", "title": "فن الأركت" },
  { "id": "m1-ind-4", "file": "m1-ind-4.js", "unit": "الترم الأول", "title": "الوعي المائي وترشيد استهلاك المياه" },
  { "id": "m1-ind-5", "file": "m1-ind-5.js", "unit": "الترم الأول", "title": "السباكة الصحية (الخامات والأدوات)" },
  { "id": "m1-ind-6", "file": "m1-ind-6.js", "unit": "الترم الأول", "title": "أنشطة وممارسات عملية" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "industry"; })[0];
  if (!s) { s = { id: "industry", name: "مهارات الصناعة وريادة الأعمال", icon: "🛠️", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/industry"] = LESSONS["m1/industry"] || [];
    var have2 = {};
    LESSONS["m1/industry"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m1/industry"].push(r); });
  }
})();

/* ===== p5 — رياضيات بالفرنساوي (Math FR) · unité 4 ===== */
(function () {
  var rows = [
  { "id": "p5-mfr-4-1", "file": "p5-mfr-u4.js", "unit": "Unité 4 : Division avec des nombres entiers", "title": "Utiliser le modèle de l'aire du rectangle pour diviser" },
  { "id": "p5-mfr-4-2", "file": "p5-mfr-u4.js", "unit": "Unité 4 : Division avec des nombres entiers", "title": "Estimer des quotients" },
  { "id": "p5-mfr-4-3", "file": "p5-mfr-u4.js", "unit": "Unité 4 : Division avec des nombres entiers", "title": "Utiliser l'algorithme standard pour diviser" },
  { "id": "p5-mfr-4-4", "file": "p5-mfr-u4.js", "unit": "Unité 4 : Division avec des nombres entiers", "title": "La relation entre la division et la multiplication" },
  { "id": "p5-mfr-4-5", "file": "p5-mfr-u4.js", "unit": "Unité 4 : Division avec des nombres entiers", "title": "Des situations-problèmes à plusieurs étapes" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/math_fr"] = LESSONS["p5/math_fr"] || [];
    var have2 = {};
    LESSONS["p5/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/math_fr"].push(r); });
  }
})();

/* ===== تانية إعدادي — اللغة الفرنسية (الموديولات ١-٣) ===== */
// تانية إعدادي — اللغة الفرنسية، الترم الأول (15 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٣ كاملة (١٥ درس / ١٥٠٠ سؤال).
(function () {
  const rows = [
  {
   "id": "m2-fr-1-1",
   "file": "m2-fr-1-1.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 1 : Qu'est-ce que tu portes ?"
  },
  {
   "id": "m2-fr-1-2",
   "file": "m2-fr-1-2.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 2 : Porter, mettre, acheter"
  },
  {
   "id": "m2-fr-1-3",
   "file": "m2-fr-1-3.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 3 : Ce, cet, cette, ces"
  },
  {
   "id": "m2-fr-1-4",
   "file": "m2-fr-1-4.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 4 : Quel, quelle, quels, quelles"
  },
  {
   "id": "m2-fr-1-5",
   "file": "m2-fr-1-5.js",
   "unit": "Module 1 : Mes vêtements",
   "title": "Module 1 – Leçon 5 : Les vêtements des jeunes"
  },
  {
   "id": "m2-fr-2-1",
   "file": "m2-fr-2-1.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 1 : Voici ma maison !"
  },
  {
   "id": "m2-fr-2-2",
   "file": "m2-fr-2-2.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 2 : Les pièces et les meubles"
  },
  {
   "id": "m2-fr-2-3",
   "file": "m2-fr-2-3.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 3 : Comment est ta chambre ?"
  },
  {
   "id": "m2-fr-2-4",
   "file": "m2-fr-2-4.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 4 : Où est mon ballon ?"
  },
  {
   "id": "m2-fr-2-5",
   "file": "m2-fr-2-5.js",
   "unit": "Module 2 : Chez moi",
   "title": "Module 2 – Leçon 5 : La maison en France et en Égypte"
  },
  {
   "id": "m2-fr-3-1",
   "file": "m2-fr-3-1.js",
   "unit": "Module 3 : Je prends le train pour Alexandrie",
   "title": "Module 3 – Leçon 1 : J'habite au sud du Caire"
  },
  {
   "id": "m2-fr-3-2",
   "file": "m2-fr-3-2.js",
   "unit": "Module 3 : Je prends le train pour Alexandrie",
   "title": "Module 3 – Leçon 2 : J'habite au bord de la mer"
  },
  {
   "id": "m2-fr-3-3",
   "file": "m2-fr-3-3.js",
   "unit": "Module 3 : Je prends le train pour Alexandrie",
   "title": "Module 3 – Leçon 3 : Tu prends le train ou l'autocar ?"
  },
  {
   "id": "m2-fr-3-4",
   "file": "m2-fr-3-4.js",
   "unit": "Module 3 : Je prends le train pour Alexandrie",
   "title": "Module 3 – Leçon 4 : Le mail et le téléphone"
  },
  {
   "id": "m2-fr-3-5",
   "file": "m2-fr-3-5.js",
   "unit": "Module 3 : Je prends le train pour Alexandrie",
   "title": "Module 3 – Leçon 5 : Les villes et la géographie"
  }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m2");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/french"] = LESSONS["m2/french"] || [];
    const have2 = {};
    LESSONS["m2/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m2/french"].push(r); });
  }
})();

/* ===== m2 — مهارات الصناعة وريادة الأعمال ===== */
(function () {
  var rows = [
  { "id": "m2-ind-1", "file": "m2-ind-1.js", "unit": "الترم الأول", "title": "الحفر على الخشب (المفهوم والأنواع والأدوات)" },
  { "id": "m2-ind-2", "file": "m2-ind-2.js", "unit": "الترم الأول", "title": "أنشطة تطبيقية وممارسات عملية للحفر على الخشب" },
  { "id": "m2-ind-3", "file": "m2-ind-3.js", "unit": "الترم الأول", "title": "مهارات إنتاج مشغولات الأركت" },
  { "id": "m2-ind-4", "file": "m2-ind-4.js", "unit": "الترم الأول", "title": "أنشطة تقييمية على مهارات إنتاج مشغولات الأركت" },
  { "id": "m2-ind-5", "file": "m2-ind-5.js", "unit": "الترم الأول", "title": "مواسير الصرف (المقاسات والخامات والأنواع)" },
  { "id": "m2-ind-6", "file": "m2-ind-6.js", "unit": "الترم الأول", "title": "أنشطة وممارسات على أعمال السباكة في مجال الصرف" },
  { "id": "m2-ind-7", "file": "m2-ind-7.js", "unit": "الترم الأول", "title": "أنشطة تقييمية على أعمال السباكة" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "industry"; })[0];
  if (!s) { s = { id: "industry", name: "مهارات الصناعة وريادة الأعمال", icon: "🛠️", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/industry"] = LESSONS["m2/industry"] || [];
    var have2 = {};
    LESSONS["m2/industry"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/industry"].push(r); });
  }
})();

/* ===== m2 — الإعلام التربوي ===== */
(function () {
  var rows = [
  { "id": "m2-me-1", "file": "m2-me-1.js", "unit": "الترم الأول", "title": "التربية الإعلامية والإعلام التربوي" },
  { "id": "m2-me-2", "file": "m2-me-2.js", "unit": "الترم الأول", "title": "الرأي والحقيقة: كيف تفرّق بينهما" },
  { "id": "m2-me-3", "file": "m2-me-3.js", "unit": "الترم الأول", "title": "أخلاقيات الإعلام التربوي" },
  { "id": "m2-me-4", "file": "m2-me-4.js", "unit": "الترم الأول", "title": "النشرة الإخبارية المدرسية المصورة" },
  { "id": "m2-me-5", "file": "m2-me-5.js", "unit": "الترم الأول", "title": "المطوية: أنواعها وأجزاؤها وخطوات تصميمها" },
  { "id": "m2-me-6", "file": "m2-me-6.js", "unit": "الترم الأول", "title": "الإخراج الصحفي وتنسيق العناصر الصحفية" },
  { "id": "m2-me-7", "file": "m2-me-7.js", "unit": "الترم الأول", "title": "المجلة الطائرة: حين تطير الكلمات" },
  { "id": "m2-me-8", "file": "m2-me-8.js", "unit": "الترم الأول", "title": "الاستفادة من الذكاء الاصطناعي في الإعلام التربوي" },
  { "id": "m2-me-9", "file": "m2-me-9.js", "unit": "الترم الأول", "title": "الحملة الإعلامية وتغيير السلوك" },
  { "id": "m2-me-10", "file": "m2-me-10.js", "unit": "الترم الأول", "title": "المعارض الصحفية: أنواعها وخطوات إعدادها" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "media"; })[0];
  if (!s) { s = { id: "media", name: "الإعلام التربوي", icon: "📰", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/media"] = LESSONS["m2/media"] || [];
    var have2 = {};
    LESSONS["m2/media"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/media"].push(r); });
  }
})();

/* ===== m3 — الإعلام التربوي ===== */
(function () {
  var rows = [
  { "id": "m3-me-1", "file": "m3-me-1.js", "unit": "الترم الأول", "title": "التغطية الإعلامية: نقل أم تأثير" },
  { "id": "m3-me-2", "file": "m3-me-2.js", "unit": "الترم الأول", "title": "الكابشن: مفتاح لفهم الصورة" },
  { "id": "m3-me-3", "file": "m3-me-3.js", "unit": "الترم الأول", "title": "البيان الإعلامي: وسيلة تواصل رسمية" },
  { "id": "m3-me-4", "file": "m3-me-4.js", "unit": "الترم الأول", "title": "المؤتمر الصحفي: خلف ميكروفونات الإعلام" },
  { "id": "m3-me-5", "file": "m3-me-5.js", "unit": "الترم الأول", "title": "الصالون الثقافي: مساحة للمعرفة وتبادل الأفكار" },
  { "id": "m3-me-6", "file": "m3-me-6.js", "unit": "الترم الأول", "title": "القصة الإذاعية الرمزية: أصوات تحمل رمزًا خلف الكلمات" },
  { "id": "m3-me-7", "file": "m3-me-7.js", "unit": "الترم الأول", "title": "إخراج الصورة الصحفية بالصحف الحائطية" },
  { "id": "m3-me-8", "file": "m3-me-8.js", "unit": "الترم الأول", "title": "الخبر العاجل: وردنا الآن" },
  { "id": "m3-me-9", "file": "m3-me-9.js", "unit": "الترم الأول", "title": "المنصات الإعلامية: منصتك.. صوتك.. وقصتك" },
  { "id": "m3-me-10", "file": "m3-me-10.js", "unit": "الترم الأول", "title": "افتتاحية العدد: همس البداية" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "media"; })[0];
  if (!s) { s = { id: "media", name: "الإعلام التربوي", icon: "📰", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/media"] = LESSONS["m3/media"] || [];
    var have2 = {};
    LESSONS["m3/media"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/media"].push(r); });
  }
})();

/* ===== تانية إعدادي — اللغة الفرنسية (الموديولات ١-٤) ===== */
// تانية إعدادي — اللغة الفرنسية، الترم الأول (20 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٤ كاملة (٢٠ درس / ٢٠٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m2-fr-1-1",
  "file": "m2-fr-1-1.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 1 : Qu'est-ce que tu portes ?"
 },
 {
  "id": "m2-fr-1-2",
  "file": "m2-fr-1-2.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 2 : Porter, mettre, acheter"
 },
 {
  "id": "m2-fr-1-3",
  "file": "m2-fr-1-3.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 3 : Ce, cet, cette, ces"
 },
 {
  "id": "m2-fr-1-4",
  "file": "m2-fr-1-4.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 4 : Quel, quelle, quels, quelles"
 },
 {
  "id": "m2-fr-1-5",
  "file": "m2-fr-1-5.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 5 : Les vêtements des jeunes"
 },
 {
  "id": "m2-fr-2-1",
  "file": "m2-fr-2-1.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 1 : Voici ma maison !"
 },
 {
  "id": "m2-fr-2-2",
  "file": "m2-fr-2-2.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 2 : Les pièces et les meubles"
 },
 {
  "id": "m2-fr-2-3",
  "file": "m2-fr-2-3.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 3 : Comment est ta chambre ?"
 },
 {
  "id": "m2-fr-2-4",
  "file": "m2-fr-2-4.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 4 : Où est mon ballon ?"
 },
 {
  "id": "m2-fr-2-5",
  "file": "m2-fr-2-5.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 5 : La maison en France et en Égypte"
 },
 {
  "id": "m2-fr-3-1",
  "file": "m2-fr-3-1.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 1 : J'habite au sud du Caire"
 },
 {
  "id": "m2-fr-3-2",
  "file": "m2-fr-3-2.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 2 : J'habite au bord de la mer"
 },
 {
  "id": "m2-fr-3-3",
  "file": "m2-fr-3-3.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 3 : Tu prends le train ou l'autocar ?"
 },
 {
  "id": "m2-fr-3-4",
  "file": "m2-fr-3-4.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 4 : Le mail et le téléphone"
 },
 {
  "id": "m2-fr-3-5",
  "file": "m2-fr-3-5.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 5 : Les villes et la géographie"
 },
 {
  "id": "m2-fr-4-1",
  "file": "m2-fr-4-1.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 1 : Ma routine du matin"
 },
 {
  "id": "m2-fr-4-2",
  "file": "m2-fr-4-2.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 2 : Le tchat d'Ayla et la routine de Mona"
 },
 {
  "id": "m2-fr-4-3",
  "file": "m2-fr-4-3.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 3 : Mon emploi du temps"
 },
 {
  "id": "m2-fr-4-4",
  "file": "m2-fr-4-4.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 4 : Le texto de Leila et la télé"
 },
 {
  "id": "m2-fr-4-5",
  "file": "m2-fr-4-5.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 5 : Culture, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m2");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/french"] = LESSONS["m2/french"] || [];
    const have2 = {};
    LESSONS["m2/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m2/french"].push(r); });
  }
})();

/* ===== m1 — التربية المسرحية ===== */
(function () {
  var rows = [
  { "id": "m1-th-1", "file": "m1-th-1.js", "unit": "الترم الأول", "title": "مسابقة المسرح: أسس الكتابة المسرحية" },
  { "id": "m1-th-2", "file": "m1-th-2.js", "unit": "الترم الأول", "title": "عام دراسي جديد: بداية موفقة" },
  { "id": "m1-th-3", "file": "m1-th-3.js", "unit": "الترم الأول", "title": "خلافات فنية: المسرحية والاسكتش" },
  { "id": "m1-th-4", "file": "m1-th-4.js", "unit": "الترم الأول", "title": "يوم المسرح: كيف نكتب اسكتشًا مسرحيًا" },
  { "id": "m1-th-5", "file": "m1-th-5.js", "unit": "الترم الأول", "title": "لدي مشكلة: تحويل الدرس إلى مسرحية" },
  { "id": "m1-th-6", "file": "m1-th-6.js", "unit": "الترم الأول", "title": "فريقي المسرحي: التخطيط للعرض" },
  { "id": "m1-th-7", "file": "m1-th-7.js", "unit": "الترم الأول", "title": "المسرح التفاعلي: الجمهور شريك في العرض" },
  { "id": "m1-th-8", "file": "m1-th-8.js", "unit": "الترم الأول", "title": "فكرة رائعة: المسرح التفاعلي والمواطنة" },
  { "id": "m1-th-9", "file": "m1-th-9.js", "unit": "الترم الأول", "title": "المهرجان الرياضي: التنوع الصوتي" },
  { "id": "m1-th-10", "file": "m1-th-10.js", "unit": "الترم الأول", "title": "يوم المعلم: المعلم القائد والتنوع الصوتي" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "theater"; })[0];
  if (!s) { s = { id: "theater", name: "التربية المسرحية", icon: "🎭", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/theater"] = LESSONS["m1/theater"] || [];
    var have2 = {};
    LESSONS["m1/theater"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m1/theater"].push(r); });
  }
})();

/* ===== m2 — التربية المسرحية ===== */
(function () {
  var rows = [
  { "id": "m2-th-1", "file": "m2-th-1.js", "unit": "الترم الأول", "title": "فن التعبير المسرحي: اللفظي وغير اللفظي" },
  { "id": "m2-th-2", "file": "m2-th-2.js", "unit": "الترم الأول", "title": "وقفتي تتكلم: الوقفة المسرحية وأنواعها" },
  { "id": "m2-th-3", "file": "m2-th-3.js", "unit": "الترم الأول", "title": "أنا... وشخصيتي المسرحية" },
  { "id": "m2-th-4", "file": "m2-th-4.js", "unit": "الترم الأول", "title": "المونودراما... أنا وحدي" },
  { "id": "m2-th-5", "file": "m2-th-5.js", "unit": "الترم الأول", "title": "حكايتي: كيف نكتب مشهدًا مونودراميًا" },
  { "id": "m2-th-6", "file": "m2-th-6.js", "unit": "الترم الأول", "title": "عرضي المسرحي: كيف أُمثّل ما كتبت؟" },
  { "id": "m2-th-7", "file": "m2-th-7.js", "unit": "الترم الأول", "title": "المسرح يوحّدنا: الفن يعالج الخلافات" },
  { "id": "m2-th-8", "file": "m2-th-8.js", "unit": "الترم الأول", "title": "مسرح التاريخ: تحويل الحدث إلى مشهد" },
  { "id": "m2-th-9", "file": "m2-th-9.js", "unit": "الترم الأول", "title": "خشبة المسرح... أين أقف؟" },
  { "id": "m2-th-10", "file": "m2-th-10.js", "unit": "الترم الأول", "title": "مشروعنا المسرحي: من الفكرة إلى العرض" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "theater"; })[0];
  if (!s) { s = { id: "theater", name: "التربية المسرحية", icon: "🎭", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/theater"] = LESSONS["m2/theater"] || [];
    var have2 = {};
    LESSONS["m2/theater"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/theater"].push(r); });
  }
})();

/* ===== p5 — رياضيات بالفرنساوي (Math FR) · unité 5 ===== */
(function () {
  var rows = [
  { "id": "p5-mfr-5-1", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Multiplication par des puissances de dix" },
  { "id": "p5-mfr-5-2", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Multiplier des nombres décimaux par des nombres entiers" },
  { "id": "p5-mfr-5-3", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Multiplier des dixièmes par des dixièmes" },
  { "id": "p5-mfr-5-4", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Utiliser le modèle de l'aire du rectangle pour multiplier des nombres décimaux" },
  { "id": "p5-mfr-5-5", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Multiplier des nombres décimaux jusqu'aux centièmes près" },
  { "id": "p5-mfr-5-6", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Multiplier des nombres décimaux jusqu'aux millièmes près" },
  { "id": "p5-mfr-5-7", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Les nombres décimaux et le système métrique" },
  { "id": "p5-mfr-5-8", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Mesure, nombres décimaux et puissances de dix" },
  { "id": "p5-mfr-5-9", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Résoudre des situations-problèmes à plusieurs étapes" },
  { "id": "p5-mfr-5-10", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Diviser par puissances de dix" },
  { "id": "p5-mfr-5-11", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Modèles et relations avec des puissances de dix" },
  { "id": "p5-mfr-5-12", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Diviser des nombres décimaux par des nombres entiers" },
  { "id": "p5-mfr-5-13", "file": "p5-mfr-u5.js", "unit": "Unité 5 : Multiplication et division avec des décimaux", "title": "Diviser deux nombres décimaux" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/math_fr"] = LESSONS["p5/math_fr"] || [];
    var have2 = {};
    LESSONS["p5/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/math_fr"].push(r); });
  }
})();

/* ===== m3 — التربية المسرحية ===== */
(function () {
  var rows = [
  { "id": "m3-th-1", "file": "m3-th-1.js", "unit": "الترم الأول", "title": "مسرحية الفصل الواحد: هندسة الصراع والتكثيف" },
  { "id": "m3-th-2", "file": "m3-th-2.js", "unit": "الترم الأول", "title": "الدراماتورج: من القصة إلى خشبة المسرح" },
  { "id": "m3-th-3", "file": "m3-th-3.js", "unit": "الترم الأول", "title": "الذاكرة الانفعالية: سر الأداء الصادق" },
  { "id": "m3-th-4", "file": "m3-th-4.js", "unit": "الترم الأول", "title": "الميزانسين: لغة الصورة المسرحية" },
  { "id": "m3-th-5", "file": "m3-th-5.js", "unit": "الترم الأول", "title": "فن المونولوج والمحاورة: كيف تتحدث وكيف تستمع؟" },
  { "id": "m3-th-6", "file": "m3-th-6.js", "unit": "الترم الأول", "title": "فن الكوميديا الهادفة: الضحك الذي يبني ولا يهدم" },
  { "id": "m3-th-7", "file": "m3-th-7.js", "unit": "الترم الأول", "title": "المسرح الغنائي والأوبريت: عندما تنطق الألحان بالدراما" },
  { "id": "m3-th-8", "file": "m3-th-8.js", "unit": "الترم الأول", "title": "السينوغرافيا التعبيرية والرمز: كيف نرى المعاني المخفية؟" },
  { "id": "m3-th-9", "file": "m3-th-9.js", "unit": "الترم الأول", "title": "المدارس المسرحية العالمية: لغات مختلفة لنفس الفن" },
  { "id": "m3-th-10", "file": "m3-th-10.js", "unit": "الترم الأول", "title": "مهرجان مسرح الفصل الواحد: تتويج الإبداع" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "theater"; })[0];
  if (!s) { s = { id: "theater", name: "التربية المسرحية", icon: "🎭", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/theater"] = LESSONS["m3/theater"] || [];
    var have2 = {};
    LESSONS["m3/theater"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/theater"].push(r); });
  }
})();

/* ===== p5 — رياضيات بالفرنساوي (Math FR) · unité 6 ===== */
(function () {
  var rows = [
  { "id": "p5-mfr-6-1", "file": "p5-mfr-u6.js", "unit": "Unité 6 : Évaluer des expressions numériques", "title": "L'ordre des opérations mathématiques" },
  { "id": "p5-mfr-6-2", "file": "p5-mfr-u6.js", "unit": "Unité 6 : Évaluer des expressions numériques", "title": "Expressions numériques avec des symboles de regroupement" },
  { "id": "p5-mfr-6-3", "file": "p5-mfr-u6.js", "unit": "Unité 6 : Évaluer des expressions numériques", "title": "Écrire des expressions pour représenter des scénarios" },
  { "id": "p5-mfr-6-4", "file": "p5-mfr-u6.js", "unit": "Unité 6 : Évaluer des expressions numériques", "title": "Identifier les régularités numériques" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/math_fr"] = LESSONS["p5/math_fr"] || [];
    var have2 = {};
    LESSONS["p5/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 1 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-1-1", "file": "p3-mfr-u1.js", "unit": "Chapitre 1 : Règles de Multiplication", "title": "Propriétés de la Multiplication (Partie 1)" },
  { "id": "p3-mfr-1-2", "file": "p3-mfr-u1.js", "unit": "Chapitre 1 : Règles de Multiplication", "title": "Propriétés de la Multiplication (Partie 2)" },
  { "id": "p3-mfr-1-3", "file": "p3-mfr-u1.js", "unit": "Chapitre 1 : Règles de Multiplication", "title": "Multiplication par 10 et par 0 (Partie 1)" },
  { "id": "p3-mfr-1-4", "file": "p3-mfr-u1.js", "unit": "Chapitre 1 : Règles de Multiplication", "title": "Multiplication par 10 et par 0 (Partie 2)" },
  { "id": "p3-mfr-1-5", "file": "p3-mfr-u1.js", "unit": "Chapitre 1 : Règles de Multiplication", "title": "Trouver le nombre manquant" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 2 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-2-1", "file": "p3-mfr-u2.js", "unit": "Chapitre 2 : Temps et Durée", "title": "Trouver le Temps Avant et Après (Partie 1)" },
  { "id": "p3-mfr-2-2", "file": "p3-mfr-u2.js", "unit": "Chapitre 2 : Temps et Durée", "title": "Trouver l'Heure Avant et Après (Partie 2)" },
  { "id": "p3-mfr-2-3", "file": "p3-mfr-u2.js", "unit": "Chapitre 2 : Temps et Durée", "title": "Unités de Temps Plus Courtes" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 3 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-3-1", "file": "p3-mfr-u3.js", "unit": "Chapitre 3 : La Division", "title": "La Division" },
  { "id": "p3-mfr-3-2", "file": "p3-mfr-u3.js", "unit": "Chapitre 3 : La Division", "title": "Le partage et la Division" },
  { "id": "p3-mfr-3-3", "file": "p3-mfr-u3.js", "unit": "Chapitre 3 : La Division", "title": "Scénarios pour La Division" },
  { "id": "p3-mfr-3-4", "file": "p3-mfr-u3.js", "unit": "Chapitre 3 : La Division", "title": "Division pour Comparer" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 4 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-4-1", "file": "p3-mfr-u4.js", "unit": "Chapitre 4 : Addition et Soustraction", "title": "Addition des nombres de 3 chiffres et de 4 chiffres" },
  { "id": "p3-mfr-4-2", "file": "p3-mfr-u4.js", "unit": "Chapitre 4 : Addition et Soustraction", "title": "Soustraction des nombres de 3 et de 4 chiffres (Partie 1)" },
  { "id": "p3-mfr-4-3", "file": "p3-mfr-u4.js", "unit": "Chapitre 4 : Addition et Soustraction", "title": "Soustraction des nombres de 3 et de 4 chiffres (Partie 2)" },
  { "id": "p3-mfr-4-4", "file": "p3-mfr-u4.js", "unit": "Chapitre 4 : Addition et Soustraction", "title": "Addition et Soustraction" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 5 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-5-1", "file": "p3-mfr-u5.js", "unit": "Chapitre 5 : Longueur", "title": "Unités de longueur plus longue" },
  { "id": "p3-mfr-5-2", "file": "p3-mfr-u5.js", "unit": "Chapitre 5 : Longueur", "title": "Distance et Trajet" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 6 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-6-1", "file": "p3-mfr-u6.js", "unit": "Chapitre 6 : Organisation des Données", "title": "Utilisation des Traits verticaux et des Tableaux" },
  { "id": "p3-mfr-6-2", "file": "p3-mfr-u6.js", "unit": "Chapitre 6 : Organisation des Données", "title": "Lecture de diagrammes à barres" },
  { "id": "p3-mfr-6-3", "file": "p3-mfr-u6.js", "unit": "Chapitre 6 : Organisation des Données", "title": "Dessiner des diagrammes à barres" },
  { "id": "p3-mfr-6-4", "file": "p3-mfr-u6.js", "unit": "Chapitre 6 : Organisation des Données", "title": "Tableaux organisés (pour deux informations)" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 7 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-7-1", "file": "p3-mfr-u7.js", "unit": "Chapitre 7 : Calcul Mental", "title": "Calcul Mental pour L'Addition" },
  { "id": "p3-mfr-7-2", "file": "p3-mfr-u7.js", "unit": "Chapitre 7 : Calcul Mental", "title": "Calcul Mental pour La Soustraction" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 8 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-8-1", "file": "p3-mfr-u8.js", "unit": "Chapitre 8 : Division avec restes", "title": "Division avec un reste (Rappel)" },
  { "id": "p3-mfr-8-2", "file": "p3-mfr-u8.js", "unit": "Chapitre 8 : Division avec restes", "title": "Vérifier la Réponse" },
  { "id": "p3-mfr-8-3", "file": "p3-mfr-u8.js", "unit": "Chapitre 8 : Division avec restes", "title": "Utilisation de la Division avec un reste (Partie 1)" },
  { "id": "p3-mfr-8-4", "file": "p3-mfr-u8.js", "unit": "Chapitre 8 : Division avec restes", "title": "Utilisation de la Division avec un reste (Partie 2)" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 9 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-9-1", "file": "p3-mfr-u9.js", "unit": "Chapitre 9 : Nombres plus Grands que 10 000", "title": "Comment Écrire les grands Nombres" },
  { "id": "p3-mfr-9-2", "file": "p3-mfr-u9.js", "unit": "Chapitre 9 : Nombres plus Grands que 10 000", "title": "La structure des grands nombres" },
  { "id": "p3-mfr-9-3", "file": "p3-mfr-u9.js", "unit": "Chapitre 9 : Nombres plus Grands que 10 000", "title": "Comparaison des grands Nombres" },
  { "id": "p3-mfr-9-4", "file": "p3-mfr-u9.js", "unit": "Chapitre 9 : Nombres plus Grands que 10 000", "title": "Nombres multipliés par 10 et divisés par 10" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p3 — رياضيات بالفرنساوي (Math FR) · chapitre 10 ===== */
(function () {
  var rows = [
  { "id": "p3-mfr-10-1", "file": "p3-mfr-u10.js", "unit": "Chapitre 10 : Multiplication Verticale Partie 1", "title": "Multiplication par les Dizaines et les Centaines" },
  { "id": "p3-mfr-10-2", "file": "p3-mfr-u10.js", "unit": "Chapitre 10 : Multiplication Verticale Partie 1", "title": "Multiplication Verticale (2-Chiffres × 1-Chiffre)" },
  { "id": "p3-mfr-10-3", "file": "p3-mfr-u10.js", "unit": "Chapitre 10 : Multiplication Verticale Partie 1", "title": "Multiplication Verticale (3-Chiffres × 1-Chiffre)" },
  { "id": "p3-mfr-10-4", "file": "p3-mfr-u10.js", "unit": "Chapitre 10 : Multiplication Verticale Partie 1", "title": "Règles de Multiplication" },
  { "id": "p3-mfr-10-5", "file": "p3-mfr-u10.js", "unit": "Chapitre 10 : Multiplication Verticale Partie 1", "title": "Utilisation De La Multiplication" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/math_fr"] = LESSONS["p3/math_fr"] || [];
    var have2 = {};
    LESSONS["p3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p3/math_fr"].push(r); });
  }
})();

/* ===== p6 — رياضيات بالفرنساوي (Math FR) · chapitre 1 ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-1-1", "file": "p6-mfr-u1.js", "unit": "Chapitre 1 : Algorithme de division, P.G.C.D et P.P.C.M", "title": "La divisibilité" },
  { "id": "p6-mfr-1-2", "file": "p6-mfr-u1.js", "unit": "Chapitre 1 : Algorithme de division, P.G.C.D et P.P.C.M", "title": "Factoriser un nombre en ses facteurs premiers" },
  { "id": "p6-mfr-1-3", "file": "p6-mfr-u1.js", "unit": "Chapitre 1 : Algorithme de division, P.G.C.D et P.P.C.M", "title": "Écriture d'expressions à l'aide du P.G.C.D" },
  { "id": "p6-mfr-1-4", "file": "p6-mfr-u1.js", "unit": "Chapitre 1 : Algorithme de division, P.G.C.D et P.P.C.M", "title": "Analyse des multiples les moins communs" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

/* ===== p6 — رياضيات بالفرنساوي (Math FR) · chapitre 2 ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-2-1", "file": "p6-mfr-u2.js", "unit": "Chapitre 2 : Nombres Rationnels", "title": "Utiliser une droite numérique pour décrire des données" },
  { "id": "p6-mfr-2-2", "file": "p6-mfr-u2.js", "unit": "Chapitre 2 : Nombres Rationnels", "title": "Utiliser une droite numérique et des symboles pour comparer des nombres" },
  { "id": "p6-mfr-2-3", "file": "p6-mfr-u2.js", "unit": "Chapitre 2 : Nombres Rationnels", "title": "Analyser des nombres rationnels à l'aide de modèles" },
  { "id": "p6-mfr-2-4", "file": "p6-mfr-u2.js", "unit": "Chapitre 2 : Nombres Rationnels", "title": "Comparer et commander Nombres rationnels" },
  { "id": "p6-mfr-2-5", "file": "p6-mfr-u2.js", "unit": "Chapitre 2 : Nombres Rationnels", "title": "Explorer la valeur absolue" },
  { "id": "p6-mfr-2-6", "file": "p6-mfr-u2.js", "unit": "Chapitre 2 : Nombres Rationnels", "title": "Comparaison de valeurs absolues" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

/* ===== p6 — رياضيات بالفرنساوي (Math FR) · chapitre 3 ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-3-1", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Créer des expressions mathématiques" },
  { "id": "p6-mfr-3-2", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Analyser des expressions mathématiques" },
  { "id": "p6-mfr-3-3", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Écrire des expressions algébriques" },
  { "id": "p6-mfr-3-4", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Ordre des opérations et des exposants" },
  { "id": "p6-mfr-3-5", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Évaluation d'expressions algébriques" },
  { "id": "p6-mfr-3-6", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Applications sur les expressions algébriques" },
  { "id": "p6-mfr-3-7", "file": "p6-mfr-u3.js", "unit": "Chapitre 3 : Expressions algébriques", "title": "Détermination d'expressions algébriques équivalentes" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

/* ===== m2 — français · module 5 (Dans ma ville) ===== */
// تانية إعدادي — اللغة الفرنسية، الترم الأول (25 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٥ منشورة (٢٥ درس / ٢٥٠٠ سؤال) — موديول ٦ في البلوك اللي بعده.
(function () {
  const rows = [
 {
  "id": "m2-fr-1-1",
  "file": "m2-fr-1-1.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 1 : Qu'est-ce que tu portes ?"
 },
 {
  "id": "m2-fr-1-2",
  "file": "m2-fr-1-2.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 2 : Porter, mettre, acheter"
 },
 {
  "id": "m2-fr-1-3",
  "file": "m2-fr-1-3.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 3 : Ce, cet, cette, ces"
 },
 {
  "id": "m2-fr-1-4",
  "file": "m2-fr-1-4.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 4 : Quel, quelle, quels, quelles"
 },
 {
  "id": "m2-fr-1-5",
  "file": "m2-fr-1-5.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 5 : Les vêtements des jeunes"
 },
 {
  "id": "m2-fr-2-1",
  "file": "m2-fr-2-1.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 1 : Voici ma maison !"
 },
 {
  "id": "m2-fr-2-2",
  "file": "m2-fr-2-2.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 2 : Les pièces et les meubles"
 },
 {
  "id": "m2-fr-2-3",
  "file": "m2-fr-2-3.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 3 : Comment est ta chambre ?"
 },
 {
  "id": "m2-fr-2-4",
  "file": "m2-fr-2-4.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 4 : Où est mon ballon ?"
 },
 {
  "id": "m2-fr-2-5",
  "file": "m2-fr-2-5.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 5 : La maison en France et en Égypte"
 },
 {
  "id": "m2-fr-3-1",
  "file": "m2-fr-3-1.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 1 : J'habite au sud du Caire"
 },
 {
  "id": "m2-fr-3-2",
  "file": "m2-fr-3-2.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 2 : J'habite au bord de la mer"
 },
 {
  "id": "m2-fr-3-3",
  "file": "m2-fr-3-3.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 3 : Tu prends le train ou l'autocar ?"
 },
 {
  "id": "m2-fr-3-4",
  "file": "m2-fr-3-4.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 4 : Le mail et le téléphone"
 },
 {
  "id": "m2-fr-3-5",
  "file": "m2-fr-3-5.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 5 : Les villes et la géographie"
 },
 {
  "id": "m2-fr-4-1",
  "file": "m2-fr-4-1.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 1 : Ma routine du matin"
 },
 {
  "id": "m2-fr-4-2",
  "file": "m2-fr-4-2.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 2 : Le tchat d'Ayla et la routine de Mona"
 },
 {
  "id": "m2-fr-4-3",
  "file": "m2-fr-4-3.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 3 : Mon emploi du temps"
 },
 {
  "id": "m2-fr-4-4",
  "file": "m2-fr-4-4.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 4 : Le texto de Leila et la télé"
 },
 {
  "id": "m2-fr-4-5",
  "file": "m2-fr-4-5.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m2-fr-5-1",
  "file": "m2-fr-5-1.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 1 : Les lieux de la ville"
 },
 {
  "id": "m2-fr-5-2",
  "file": "m2-fr-5-2.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 2 : Situer dans l'espace"
 },
 {
  "id": "m2-fr-5-3",
  "file": "m2-fr-5-3.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 3 : Se déplacer et indiquer le chemin"
 },
 {
  "id": "m2-fr-5-4",
  "file": "m2-fr-5-4.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 4 : L'impératif et l'itinéraire"
 },
 {
  "id": "m2-fr-5-5",
  "file": "m2-fr-5-5.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 5 : Culture, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m2");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/french"] = LESSONS["m2/french"] || [];
    const have2 = {};
    LESSONS["m2/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m2/french"].push(r); });
  }
})();

/* ===== m2 — français · module 6 (Qu'est-ce que tu manges ?) ===== */
// تانية إعدادي — اللغة الفرنسية، الترم الأول (30 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٦ كاملة (٣٠ درس / ٣٠٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m2-fr-1-1",
  "file": "m2-fr-1-1.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 1 : Qu'est-ce que tu portes ?"
 },
 {
  "id": "m2-fr-1-2",
  "file": "m2-fr-1-2.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 2 : Porter, mettre, acheter"
 },
 {
  "id": "m2-fr-1-3",
  "file": "m2-fr-1-3.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 3 : Ce, cet, cette, ces"
 },
 {
  "id": "m2-fr-1-4",
  "file": "m2-fr-1-4.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 4 : Quel, quelle, quels, quelles"
 },
 {
  "id": "m2-fr-1-5",
  "file": "m2-fr-1-5.js",
  "unit": "Module 1 : Mes vêtements",
  "title": "Module 1 – Leçon 5 : Les vêtements des jeunes"
 },
 {
  "id": "m2-fr-2-1",
  "file": "m2-fr-2-1.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 1 : Voici ma maison !"
 },
 {
  "id": "m2-fr-2-2",
  "file": "m2-fr-2-2.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 2 : Les pièces et les meubles"
 },
 {
  "id": "m2-fr-2-3",
  "file": "m2-fr-2-3.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 3 : Comment est ta chambre ?"
 },
 {
  "id": "m2-fr-2-4",
  "file": "m2-fr-2-4.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 4 : Où est mon ballon ?"
 },
 {
  "id": "m2-fr-2-5",
  "file": "m2-fr-2-5.js",
  "unit": "Module 2 : Chez moi",
  "title": "Module 2 – Leçon 5 : La maison en France et en Égypte"
 },
 {
  "id": "m2-fr-3-1",
  "file": "m2-fr-3-1.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 1 : J'habite au sud du Caire"
 },
 {
  "id": "m2-fr-3-2",
  "file": "m2-fr-3-2.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 2 : J'habite au bord de la mer"
 },
 {
  "id": "m2-fr-3-3",
  "file": "m2-fr-3-3.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 3 : Tu prends le train ou l'autocar ?"
 },
 {
  "id": "m2-fr-3-4",
  "file": "m2-fr-3-4.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 4 : Le mail et le téléphone"
 },
 {
  "id": "m2-fr-3-5",
  "file": "m2-fr-3-5.js",
  "unit": "Module 3 : Je prends le train pour Alexandrie",
  "title": "Module 3 – Leçon 5 : Les villes et la géographie"
 },
 {
  "id": "m2-fr-4-1",
  "file": "m2-fr-4-1.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 1 : Ma routine du matin"
 },
 {
  "id": "m2-fr-4-2",
  "file": "m2-fr-4-2.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 2 : Le tchat d'Ayla et la routine de Mona"
 },
 {
  "id": "m2-fr-4-3",
  "file": "m2-fr-4-3.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 3 : Mon emploi du temps"
 },
 {
  "id": "m2-fr-4-4",
  "file": "m2-fr-4-4.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 4 : Le texto de Leila et la télé"
 },
 {
  "id": "m2-fr-4-5",
  "file": "m2-fr-4-5.js",
  "unit": "Module 4 : Ma journée",
  "title": "Module 4 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m2-fr-5-1",
  "file": "m2-fr-5-1.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 1 : Les lieux de la ville"
 },
 {
  "id": "m2-fr-5-2",
  "file": "m2-fr-5-2.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 2 : Situer dans l'espace"
 },
 {
  "id": "m2-fr-5-3",
  "file": "m2-fr-5-3.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 3 : Se déplacer et indiquer le chemin"
 },
 {
  "id": "m2-fr-5-4",
  "file": "m2-fr-5-4.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 4 : L'impératif et l'itinéraire"
 },
 {
  "id": "m2-fr-5-5",
  "file": "m2-fr-5-5.js",
  "unit": "Module 5 : Dans ma ville",
  "title": "Module 5 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m2-fr-6-1",
  "file": "m2-fr-6-1.js",
  "unit": "Module 6 : Qu'est-ce que tu manges ?",
  "title": "Module 6 – Leçon 1 : Je mange du chocolat"
 },
 {
  "id": "m2-fr-6-2",
  "file": "m2-fr-6-2.js",
  "unit": "Module 6 : Qu'est-ce que tu manges ?",
  "title": "Module 6 – Leçon 2 : Les articles partitifs"
 },
 {
  "id": "m2-fr-6-3",
  "file": "m2-fr-6-3.js",
  "unit": "Module 6 : Qu'est-ce que tu manges ?",
  "title": "Module 6 – Leçon 3 : J'aimerais un peu de sucre"
 },
 {
  "id": "m2-fr-6-4",
  "file": "m2-fr-6-4.js",
  "unit": "Module 6 : Qu'est-ce que tu manges ?",
  "title": "Module 6 – Leçon 4 : Compter jusqu'à 1000 et les prix"
 },
 {
  "id": "m2-fr-6-5",
  "file": "m2-fr-6-5.js",
  "unit": "Module 6 : Qu'est-ce que tu manges ?",
  "title": "Module 6 – Leçon 5 : Tâche finale, blog de Marie et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m2");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/french"] = LESSONS["m2/french"] || [];
    const have2 = {};
    LESSONS["m2/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m2/french"].push(r); });
  }
})();

/* ===== m3 — français · module 1 (Mes activités de loisir) ===== */
// تالتة إعدادي — اللغة الفرنسية، الترم الأول (5 درسًا، 100 سؤال لكل درس)
// الموديول ١ كامل (٥ دروس / ٥٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m3-fr-1-1",
  "file": "m3-fr-1-1.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 1 : J'aime jouer au basket"
 },
 {
  "id": "m3-fr-1-2",
  "file": "m3-fr-1-2.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 2 : Je fais du sport le week-end"
 },
 {
  "id": "m3-fr-1-3",
  "file": "m3-fr-1-3.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 3 : Le tchat de Lucas"
 },
 {
  "id": "m3-fr-1-4",
  "file": "m3-fr-1-4.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 4 : Poser des questions sur les loisirs"
 },
 {
  "id": "m3-fr-1-5",
  "file": "m3-fr-1-5.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 5 : Tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m3");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/french"] = LESSONS["m3/french"] || [];
    const have2 = {};
    LESSONS["m3/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m3/french"].push(r); });
  }
})();

/* ===== m3 — français · module 2 (Je vais à la fête) ===== */
// تالتة إعدادي — اللغة الفرنسية، الترم الأول (10 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٢ كاملة (١٠ دروس / ١٠٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m3-fr-1-1",
  "file": "m3-fr-1-1.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 1 : J'aime jouer au basket"
 },
 {
  "id": "m3-fr-1-2",
  "file": "m3-fr-1-2.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 2 : Je fais du sport le week-end"
 },
 {
  "id": "m3-fr-1-3",
  "file": "m3-fr-1-3.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 3 : Le tchat de Lucas"
 },
 {
  "id": "m3-fr-1-4",
  "file": "m3-fr-1-4.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 4 : Poser des questions sur les loisirs"
 },
 {
  "id": "m3-fr-1-5",
  "file": "m3-fr-1-5.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 5 : Tâche finale et évaluation"
 },
 {
  "id": "m3-fr-2-1",
  "file": "m3-fr-2-1.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 1 : Je vais à la fête à vélo"
 },
 {
  "id": "m3-fr-2-2",
  "file": "m3-fr-2-2.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 2 : Tu veux venir à la fête ?"
 },
 {
  "id": "m3-fr-2-3",
  "file": "m3-fr-2-3.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 3 : Proposer, accepter, refuser"
 },
 {
  "id": "m3-fr-2-4",
  "file": "m3-fr-2-4.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 4 : Pouvoir, vouloir, devoir"
 },
 {
  "id": "m3-fr-2-5",
  "file": "m3-fr-2-5.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 5 : Les fêtes, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m3");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/french"] = LESSONS["m3/french"] || [];
    const have2 = {};
    LESSONS["m3/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m3/french"].push(r); });
  }
})();

/* ===== m3 — français · module 3 (Je vais au restaurant) ===== */
// تالتة إعدادي — اللغة الفرنسية، الترم الأول (15 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٣ كاملة (١٥ درس / ١٥٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m3-fr-1-1",
  "file": "m3-fr-1-1.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 1 : J'aime jouer au basket"
 },
 {
  "id": "m3-fr-1-2",
  "file": "m3-fr-1-2.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 2 : Je fais du sport le week-end"
 },
 {
  "id": "m3-fr-1-3",
  "file": "m3-fr-1-3.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 3 : Le tchat de Lucas"
 },
 {
  "id": "m3-fr-1-4",
  "file": "m3-fr-1-4.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 4 : Poser des questions sur les loisirs"
 },
 {
  "id": "m3-fr-1-5",
  "file": "m3-fr-1-5.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 5 : Tâche finale et évaluation"
 },
 {
  "id": "m3-fr-2-1",
  "file": "m3-fr-2-1.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 1 : Je vais à la fête à vélo"
 },
 {
  "id": "m3-fr-2-2",
  "file": "m3-fr-2-2.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 2 : Tu veux venir à la fête ?"
 },
 {
  "id": "m3-fr-2-3",
  "file": "m3-fr-2-3.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 3 : Proposer, accepter, refuser"
 },
 {
  "id": "m3-fr-2-4",
  "file": "m3-fr-2-4.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 4 : Pouvoir, vouloir, devoir"
 },
 {
  "id": "m3-fr-2-5",
  "file": "m3-fr-2-5.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 5 : Les fêtes, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-3-1",
  "file": "m3-fr-3-1.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 1 : Quel restaurant tu préfères ?"
 },
 {
  "id": "m3-fr-3-2",
  "file": "m3-fr-3-2.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 2 : Je voudrais des frites"
 },
 {
  "id": "m3-fr-3-3",
  "file": "m3-fr-3-3.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 3 : C'est délicieux !"
 },
 {
  "id": "m3-fr-3-4",
  "file": "m3-fr-3-4.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 4 : L'addition, s'il vous plaît !"
 },
 {
  "id": "m3-fr-3-5",
  "file": "m3-fr-3-5.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 5 : Culture, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m3");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/french"] = LESSONS["m3/french"] || [];
    const have2 = {};
    LESSONS["m3/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m3/french"].push(r); });
  }
})();

/* ===== m3 — français · module 4 (Faire une recette de cuisine) ===== */
// تالتة إعدادي — اللغة الفرنسية، الترم الأول (20 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٤ كاملة (٢٠ درس / ٢٠٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m3-fr-1-1",
  "file": "m3-fr-1-1.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 1 : J'aime jouer au basket"
 },
 {
  "id": "m3-fr-1-2",
  "file": "m3-fr-1-2.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 2 : Je fais du sport le week-end"
 },
 {
  "id": "m3-fr-1-3",
  "file": "m3-fr-1-3.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 3 : Le tchat de Lucas"
 },
 {
  "id": "m3-fr-1-4",
  "file": "m3-fr-1-4.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 4 : Poser des questions sur les loisirs"
 },
 {
  "id": "m3-fr-1-5",
  "file": "m3-fr-1-5.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 5 : Tâche finale et évaluation"
 },
 {
  "id": "m3-fr-2-1",
  "file": "m3-fr-2-1.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 1 : Je vais à la fête à vélo"
 },
 {
  "id": "m3-fr-2-2",
  "file": "m3-fr-2-2.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 2 : Tu veux venir à la fête ?"
 },
 {
  "id": "m3-fr-2-3",
  "file": "m3-fr-2-3.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 3 : Proposer, accepter, refuser"
 },
 {
  "id": "m3-fr-2-4",
  "file": "m3-fr-2-4.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 4 : Pouvoir, vouloir, devoir"
 },
 {
  "id": "m3-fr-2-5",
  "file": "m3-fr-2-5.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 5 : Les fêtes, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-3-1",
  "file": "m3-fr-3-1.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 1 : Quel restaurant tu préfères ?"
 },
 {
  "id": "m3-fr-3-2",
  "file": "m3-fr-3-2.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 2 : Je voudrais des frites"
 },
 {
  "id": "m3-fr-3-3",
  "file": "m3-fr-3-3.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 3 : C'est délicieux !"
 },
 {
  "id": "m3-fr-3-4",
  "file": "m3-fr-3-4.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 4 : L'addition, s'il vous plaît !"
 },
 {
  "id": "m3-fr-3-5",
  "file": "m3-fr-3-5.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-4-1",
  "file": "m3-fr-4-1.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 1 : Quels ingrédients il y a dans ce plat ?"
 },
 {
  "id": "m3-fr-4-2",
  "file": "m3-fr-4-2.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 2 : Les quantités"
 },
 {
  "id": "m3-fr-4-3",
  "file": "m3-fr-4-3.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 3 : Mélangez le lait et la farine"
 },
 {
  "id": "m3-fr-4-4",
  "file": "m3-fr-4-4.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 4 : La recette des falafels"
 },
 {
  "id": "m3-fr-4-5",
  "file": "m3-fr-4-5.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 5 : Culture, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m3");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/french"] = LESSONS["m3/french"] || [];
    const have2 = {};
    LESSONS["m3/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m3/french"].push(r); });
  }
})();

/* ===== m3 — français · module 5 (Demain, il va faire beau !) ===== */
// تالتة إعدادي — اللغة الفرنسية، الترم الأول (25 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٥ كاملة (٢٥ درس / ٢٥٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m3-fr-1-1",
  "file": "m3-fr-1-1.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 1 : J'aime jouer au basket"
 },
 {
  "id": "m3-fr-1-2",
  "file": "m3-fr-1-2.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 2 : Je fais du sport le week-end"
 },
 {
  "id": "m3-fr-1-3",
  "file": "m3-fr-1-3.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 3 : Le tchat de Lucas"
 },
 {
  "id": "m3-fr-1-4",
  "file": "m3-fr-1-4.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 4 : Poser des questions sur les loisirs"
 },
 {
  "id": "m3-fr-1-5",
  "file": "m3-fr-1-5.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 5 : Tâche finale et évaluation"
 },
 {
  "id": "m3-fr-2-1",
  "file": "m3-fr-2-1.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 1 : Je vais à la fête à vélo"
 },
 {
  "id": "m3-fr-2-2",
  "file": "m3-fr-2-2.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 2 : Tu veux venir à la fête ?"
 },
 {
  "id": "m3-fr-2-3",
  "file": "m3-fr-2-3.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 3 : Proposer, accepter, refuser"
 },
 {
  "id": "m3-fr-2-4",
  "file": "m3-fr-2-4.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 4 : Pouvoir, vouloir, devoir"
 },
 {
  "id": "m3-fr-2-5",
  "file": "m3-fr-2-5.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 5 : Les fêtes, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-3-1",
  "file": "m3-fr-3-1.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 1 : Quel restaurant tu préfères ?"
 },
 {
  "id": "m3-fr-3-2",
  "file": "m3-fr-3-2.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 2 : Je voudrais des frites"
 },
 {
  "id": "m3-fr-3-3",
  "file": "m3-fr-3-3.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 3 : C'est délicieux !"
 },
 {
  "id": "m3-fr-3-4",
  "file": "m3-fr-3-4.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 4 : L'addition, s'il vous plaît !"
 },
 {
  "id": "m3-fr-3-5",
  "file": "m3-fr-3-5.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-4-1",
  "file": "m3-fr-4-1.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 1 : Quels ingrédients il y a dans ce plat ?"
 },
 {
  "id": "m3-fr-4-2",
  "file": "m3-fr-4-2.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 2 : Les quantités"
 },
 {
  "id": "m3-fr-4-3",
  "file": "m3-fr-4-3.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 3 : Mélangez le lait et la farine"
 },
 {
  "id": "m3-fr-4-4",
  "file": "m3-fr-4-4.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 4 : La recette des falafels"
 },
 {
  "id": "m3-fr-4-5",
  "file": "m3-fr-4-5.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-5-1",
  "file": "m3-fr-5-1.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 1 : Quelle météo aujourd'hui ?"
 },
 {
  "id": "m3-fr-5-2",
  "file": "m3-fr-5-2.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 2 : Il fait beau, il y a du soleil"
 },
 {
  "id": "m3-fr-5-3",
  "file": "m3-fr-5-3.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 3 : Demain, je vais regarder un film"
 },
 {
  "id": "m3-fr-5-4",
  "file": "m3-fr-5-4.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 4 : En hiver, il fait froid"
 },
 {
  "id": "m3-fr-5-5",
  "file": "m3-fr-5-5.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 5 : Culture, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m3");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/french"] = LESSONS["m3/french"] || [];
    const have2 = {};
    LESSONS["m3/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m3/french"].push(r); });
  }
})();

/* ===== m3 — français · module 6 (C'est mon ami, il est très sympa !) ===== */
// تالتة إعدادي — اللغة الفرنسية، الترم الأول (30 درسًا، 100 سؤال لكل درس)
// الموديولات ١-٦ كاملة (٣٠ درس / ٣٠٠٠ سؤال).
(function () {
  const rows = [
 {
  "id": "m3-fr-1-1",
  "file": "m3-fr-1-1.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 1 : J'aime jouer au basket"
 },
 {
  "id": "m3-fr-1-2",
  "file": "m3-fr-1-2.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 2 : Je fais du sport le week-end"
 },
 {
  "id": "m3-fr-1-3",
  "file": "m3-fr-1-3.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 3 : Le tchat de Lucas"
 },
 {
  "id": "m3-fr-1-4",
  "file": "m3-fr-1-4.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 4 : Poser des questions sur les loisirs"
 },
 {
  "id": "m3-fr-1-5",
  "file": "m3-fr-1-5.js",
  "unit": "Module 1 : Mes activités de loisir",
  "title": "Module 1 – Leçon 5 : Tâche finale et évaluation"
 },
 {
  "id": "m3-fr-2-1",
  "file": "m3-fr-2-1.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 1 : Je vais à la fête à vélo"
 },
 {
  "id": "m3-fr-2-2",
  "file": "m3-fr-2-2.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 2 : Tu veux venir à la fête ?"
 },
 {
  "id": "m3-fr-2-3",
  "file": "m3-fr-2-3.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 3 : Proposer, accepter, refuser"
 },
 {
  "id": "m3-fr-2-4",
  "file": "m3-fr-2-4.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 4 : Pouvoir, vouloir, devoir"
 },
 {
  "id": "m3-fr-2-5",
  "file": "m3-fr-2-5.js",
  "unit": "Module 2 : Tu veux aller à la fête de la musique ?",
  "title": "Module 2 – Leçon 5 : Les fêtes, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-3-1",
  "file": "m3-fr-3-1.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 1 : Quel restaurant tu préfères ?"
 },
 {
  "id": "m3-fr-3-2",
  "file": "m3-fr-3-2.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 2 : Je voudrais des frites"
 },
 {
  "id": "m3-fr-3-3",
  "file": "m3-fr-3-3.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 3 : C'est délicieux !"
 },
 {
  "id": "m3-fr-3-4",
  "file": "m3-fr-3-4.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 4 : L'addition, s'il vous plaît !"
 },
 {
  "id": "m3-fr-3-5",
  "file": "m3-fr-3-5.js",
  "unit": "Module 3 : Je vais au restaurant",
  "title": "Module 3 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-4-1",
  "file": "m3-fr-4-1.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 1 : Quels ingrédients il y a dans ce plat ?"
 },
 {
  "id": "m3-fr-4-2",
  "file": "m3-fr-4-2.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 2 : Les quantités"
 },
 {
  "id": "m3-fr-4-3",
  "file": "m3-fr-4-3.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 3 : Mélangez le lait et la farine"
 },
 {
  "id": "m3-fr-4-4",
  "file": "m3-fr-4-4.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 4 : La recette des falafels"
 },
 {
  "id": "m3-fr-4-5",
  "file": "m3-fr-4-5.js",
  "unit": "Module 4 : Faire une recette de cuisine",
  "title": "Module 4 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-5-1",
  "file": "m3-fr-5-1.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 1 : Quelle météo aujourd'hui ?"
 },
 {
  "id": "m3-fr-5-2",
  "file": "m3-fr-5-2.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 2 : Il fait beau, il y a du soleil"
 },
 {
  "id": "m3-fr-5-3",
  "file": "m3-fr-5-3.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 3 : Demain, je vais regarder un film"
 },
 {
  "id": "m3-fr-5-4",
  "file": "m3-fr-5-4.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 4 : En hiver, il fait froid"
 },
 {
  "id": "m3-fr-5-5",
  "file": "m3-fr-5-5.js",
  "unit": "Module 5 : Demain, il va faire beau !",
  "title": "Module 5 – Leçon 5 : Culture, tâche finale et évaluation"
 },
 {
  "id": "m3-fr-6-1",
  "file": "m3-fr-6-1.js",
  "unit": "Module 6 : C'est mon ami, il est très sympa !",
  "title": "Module 6 – Leçon 1 : Ahmed est sportif"
 },
 {
  "id": "m3-fr-6-2",
  "file": "m3-fr-6-2.js",
  "unit": "Module 6 : C'est mon ami, il est très sympa !",
  "title": "Module 6 – Leçon 2 : Le masculin et le féminin des adjectifs"
 },
 {
  "id": "m3-fr-6-3",
  "file": "m3-fr-6-3.js",
  "unit": "Module 6 : C'est mon ami, il est très sympa !",
  "title": "Module 6 – Leçon 3 : C'est mon ami, il est très sympa"
 },
 {
  "id": "m3-fr-6-4",
  "file": "m3-fr-6-4.js",
  "unit": "Module 6 : C'est mon ami, il est très sympa !",
  "title": "Module 6 – Leçon 4 : J'ai deux oreilles pour écouter"
 },
 {
  "id": "m3-fr-6-5",
  "file": "m3-fr-6-5.js",
  "unit": "Module 6 : C'est mon ami, il est très sympa !",
  "title": "Module 6 – Leçon 5 : Culture, tâche finale et évaluation"
 }
];
  const g = window.CATALOG.flatMap(st => st.grades).find(x => x.id === "m3");
  if (!g) return;
  let fr = g.subjects.find(s => s.id === "french");
  if (!fr) { fr = { id: "french", ...SUBJECTS.french, lessons: [] }; g.subjects.push(fr); }
  fr.lessons = fr.lessons || [];
  const have = {};
  fr.lessons.forEach(l => { have[l.id] = 1; });
  rows.forEach(r => { if (!have[r.id]) fr.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/french"] = LESSONS["m3/french"] || [];
    const have2 = {};
    LESSONS["m3/french"].forEach(l => { have2[l.id] = 1; });
    rows.forEach(r => { if (!have2[r.id]) LESSONS["m3/french"].push(r); });
  }
})();

/* ===== p6 math_fr · chapitre 4 (Équations et inégalités) ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-4-1", "file": "p6-mfr-u4.js", "unit": "Chapitre 4 : Équations et inégalités", "title": "Résoudre des équations algébriques" },
  { "id": "p6-mfr-4-2", "file": "p6-mfr-u4.js", "unit": "Chapitre 4 : Équations et inégalités", "title": "Explorer les inégalités" },
  { "id": "p6-mfr-4-3", "file": "p6-mfr-u4.js", "unit": "Chapitre 4 : Équations et inégalités", "title": "Résoudre les inégalités" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

/* ===== p6 math_fr · chapitre 5 (Variables dépendantes et indépendantes) ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-5-1", "file": "p6-mfr-u5.js", "unit": "Chapitre 5 : Variables dépendantes et indépendantes", "title": "La relation entre les variables indépendantes et dépendantes" },
  { "id": "p6-mfr-5-2", "file": "p6-mfr-u5.js", "unit": "Chapitre 5 : Variables dépendantes et indépendantes", "title": "Applications sur les variables dépendantes et indépendantes" },
  { "id": "p6-mfr-5-3", "file": "p6-mfr-u5.js", "unit": "Chapitre 5 : Variables dépendantes et indépendantes", "title": "Analyser la relation entre la variable dépendante et indépendante" },
  { "id": "p6-mfr-5-4", "file": "p6-mfr-u5.js", "unit": "Chapitre 5 : Variables dépendantes et indépendantes", "title": "Représentation graphique des variables dépendantes et indépendantes" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

// أولى ثانوي — ICT: «البرمجة والذكاء الاصطناعي — مقدمة في تكنولوجيا المعلومات والاتصالات» (الترم الأول، ١٣ وحدة / ٦٢ درسًا)
(function () {
  const rows = [
    { "id": "s1-ict-1-1", "file": "s1-ict-1-1.js", "unit": "الوحدة 1: المعلومات", "title": "المعلومات والوسائط" },
    { "id": "s1-ict-1-2", "file": "s1-ict-1-2.js", "unit": "الوحدة 1: المعلومات", "title": "أخلاقيات المعلومات" },
    { "id": "s1-ict-2-1", "file": "s1-ict-2-1.js", "unit": "الوحدة 2: القوانين والحقوق في مجتمع المعلومات", "title": "البيانات الشخصية" },
    { "id": "s1-ict-2-2", "file": "s1-ict-2-2.js", "unit": "الوحدة 2: القوانين والحقوق في مجتمع المعلومات", "title": "حقوق الملكية الفكرية" },
    { "id": "s1-ict-2-3", "file": "s1-ict-2-3.js", "unit": "الوحدة 2: القوانين والحقوق في مجتمع المعلومات", "title": "استخدام المعلومات والكشف عنها" },
    { "id": "s1-ict-3-1", "file": "s1-ict-3-1.js", "unit": "الوحدة 3: أمن المعلومات", "title": "تهديدات وإجراءات مواجهة أمن المعلومات (١)" },
    { "id": "s1-ict-3-2", "file": "s1-ict-3-2.js", "unit": "الوحدة 3: أمن المعلومات", "title": "التهديدات والتدابير المضادة في أمن المعلومات (٢)" },
    { "id": "s1-ict-3-3", "file": "s1-ict-3-3.js", "unit": "الوحدة 3: أمن المعلومات", "title": "التهديدات والتدابير المضادة في أمن المعلومات (٣)" },
    { "id": "s1-ict-3-4", "file": "s1-ict-3-4.js", "unit": "الوحدة 3: أمن المعلومات", "title": "تقنيات المعلومات للسلامة (١) — التشفير" },
    { "id": "s1-ict-3-5", "file": "s1-ict-3-5.js", "unit": "الوحدة 3: أمن المعلومات", "title": "تقنيات المعلومات للسلامة (٢) — التوقيع الرقمي وSSL/TLS" },
    { "id": "s1-ict-4-1", "file": "s1-ict-4-1.js", "unit": "الوحدة 4: تكنولوجيا المعلومات والمجتمع", "title": "تطور تكنولوجيا المعلومات" },
    { "id": "s1-ict-5-1", "file": "s1-ict-5-1.js", "unit": "الوحدة 5: الاتصالات", "title": "تطوير وسائل الاتصال" },
    { "id": "s1-ict-5-2", "file": "s1-ict-5-2.js", "unit": "الوحدة 5: الاتصالات", "title": "الاتصال وأشكاله" },
    { "id": "s1-ict-5-3", "file": "s1-ict-5-3.js", "unit": "الوحدة 5: الاتصالات", "title": "الإنترنت والاتصالات" },
    { "id": "s1-ict-6-1", "file": "s1-ict-6-1.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "التناظري والرقمي" },
    { "id": "s1-ict-6-2", "file": "s1-ict-6-2.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "النظام الثنائي وكمية البيانات" },
    { "id": "s1-ict-6-3", "file": "s1-ict-6-3.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "نظام السادس عشر (Hexadecimal)" },
    { "id": "s1-ict-6-4", "file": "s1-ict-6-4.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "التمثيل الرقمي للأحرف" },
    { "id": "s1-ict-6-5", "file": "s1-ict-6-5.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "العمليات الحسابات العددية [1]" },
    { "id": "s1-ict-6-6", "file": "s1-ict-6-6.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "العمليات الحسابات العددية [2]" },
    { "id": "s1-ict-6-7", "file": "s1-ict-6-7.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "رقمنة الصوت" },
    { "id": "s1-ict-6-8", "file": "s1-ict-6-8.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "رقمنة الصور" },
    { "id": "s1-ict-6-9", "file": "s1-ict-6-9.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "التمثيل الرقمي وضغط الفيديو" },
    { "id": "s1-ict-6-10", "file": "s1-ict-6-10.js", "unit": "الوحدة 6: تصميم المعلومات", "title": "تصميم البيانات" },
    { "id": "s1-ict-7-1", "file": "s1-ict-7-1.js", "unit": "الوحدة 7: الكمبيوترات", "title": "بنية الكمبيوتر" },
    { "id": "s1-ict-7-2", "file": "s1-ict-7-2.js", "unit": "الوحدة 7: الكمبيوترات", "title": "برامج الكمبيوتر" },
    { "id": "s1-ict-7-3", "file": "s1-ict-7-3.js", "unit": "الوحدة 7: الكمبيوترات", "title": "الدوائر المنطقية" },
    { "id": "s1-ict-8-1", "file": "s1-ict-8-1.js", "unit": "الوحدة 8: الشبكات", "title": "شبكات الكمبيوتر" },
    { "id": "s1-ict-8-2", "file": "s1-ict-8-2.js", "unit": "الوحدة 8: الشبكات", "title": "عناوين IP وأسماء النطاقات" },
    { "id": "s1-ict-8-3", "file": "s1-ict-8-3.js", "unit": "الوحدة 8: الشبكات", "title": "بروتوكولات الاتصال" },
    { "id": "s1-ict-8-4", "file": "s1-ict-8-4.js", "unit": "الوحدة 8: الشبكات", "title": "آلية عمل صفحات الويب والبريد الإلكتروني" },
    { "id": "s1-ict-8-5", "file": "s1-ict-8-5.js", "unit": "الوحدة 8: الشبكات", "title": "سرعة نقل البيانات على الشبكات" },
    { "id": "s1-ict-9-1", "file": "s1-ict-9-1.js", "unit": "الوحدة 9: قواعد البيانات", "title": "قواعد البيانات [1]" },
    { "id": "s1-ict-9-2", "file": "s1-ict-9-2.js", "unit": "الوحدة 9: قواعد البيانات", "title": "قواعد البيانات [2]" },
    { "id": "s1-ict-9-3", "file": "s1-ict-9-3.js", "unit": "الوحدة 9: قواعد البيانات", "title": "نظم المعلومات المختلفة" },
    { "id": "s1-ict-10-1", "file": "s1-ict-10-1.js", "unit": "الوحدة 10: تحليل البيانات", "title": "أنواع البيانات والتحليل" },
    { "id": "s1-ict-10-2", "file": "s1-ict-10-2.js", "unit": "الوحدة 10: تحليل البيانات", "title": "تحليل البيانات [1]" },
    { "id": "s1-ict-10-3", "file": "s1-ict-10-3.js", "unit": "الوحدة 10: تحليل البيانات", "title": "تحليل البيانات [2]" },
    { "id": "s1-ict-10-4", "file": "s1-ict-10-4.js", "unit": "الوحدة 10: تحليل البيانات", "title": "تحليل البيانات [3]" },
    { "id": "s1-ict-10-5", "file": "s1-ict-10-5.js", "unit": "الوحدة 10: تحليل البيانات", "title": "تحليل البيانات [4]" },
    { "id": "s1-ict-10-6", "file": "s1-ict-10-6.js", "unit": "الوحدة 10: تحليل البيانات", "title": "تحليل البيانات [5]" },
    { "id": "s1-ict-11-1", "file": "s1-ict-11-1.js", "unit": "الوحدة 11: المحاكاة", "title": "النمذجة" },
    { "id": "s1-ict-11-2", "file": "s1-ict-11-2.js", "unit": "الوحدة 11: المحاكاة", "title": "المحاكاة [1]" },
    { "id": "s1-ict-11-3", "file": "s1-ict-11-3.js", "unit": "الوحدة 11: المحاكاة", "title": "المحاكاة [2]" },
    { "id": "s1-ict-11-4", "file": "s1-ict-11-4.js", "unit": "الوحدة 11: المحاكاة", "title": "Queues" },
    { "id": "s1-ict-12-1", "file": "s1-ict-12-1.js", "unit": "الوحدة 12: البرمجة", "title": "الخوارزميات" },
    { "id": "s1-ict-12-2", "file": "s1-ict-12-2.js", "unit": "الوحدة 12: البرمجة", "title": "أساسيات البرمجة [1]" },
    { "id": "s1-ict-12-3", "file": "s1-ict-12-3.js", "unit": "الوحدة 12: البرمجة", "title": "أساسيات البرمجة [2]" },
    { "id": "s1-ict-12-4", "file": "s1-ict-12-4.js", "unit": "الوحدة 12: البرمجة", "title": "البرمجة التطبيقية [1]" },
    { "id": "s1-ict-12-5", "file": "s1-ict-12-5.js", "unit": "الوحدة 12: البرمجة", "title": "البرمجة التطبيقية [2]" },
    { "id": "s1-ict-13-1", "file": "s1-ict-13-1.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "الذكاء الاصطناعي التوليدي" },
    { "id": "s1-ict-13-2", "file": "s1-ict-13-2.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "HTML, CSS" },
    { "id": "s1-ict-13-3", "file": "s1-ict-13-3.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "HTML, JS" },
    { "id": "s1-ict-13-4", "file": "s1-ict-13-4.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "إنشاء صفحة ويب ثابتة" },
    { "id": "s1-ict-13-5", "file": "s1-ict-13-5.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "إنشاء صفحات ويب تفاعلية" },
    { "id": "s1-ict-13-6", "file": "s1-ict-13-6.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "عرض تقديمي لموقع الويب" },
    { "id": "s1-ict-13-7", "file": "s1-ict-13-7.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "تطوير تطبيق اختبارات" },
    { "id": "s1-ict-13-8", "file": "s1-ict-13-8.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "مراجعة تطبيق الاختبارات" },
    { "id": "s1-ict-13-9", "file": "s1-ict-13-9.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "تطوير لعبة تكسير القوالب" },
    { "id": "s1-ict-13-10", "file": "s1-ict-13-10.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "تطوير لعبة تكسير القوالب 2" },
    { "id": "s1-ict-13-11", "file": "s1-ict-13-11.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "ملخص لعبة تكسير القوالب" },
    { "id": "s1-ict-13-12", "file": "s1-ict-13-12.js", "unit": "الوحدة 13: الذكاء الاصطناعي التوليدي", "title": "عرض تقديمي للعبة تكسير القوالب المطورة" }
  ];
  LESSONS["s1/ict"] = rows;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  if (!s1) return;
  let sub = s1.subjects.find(x => x.id === "ict");
  if (!sub) { sub = { id: "ict", name: "تكنولوجيا المعلومات والاتصالات", icon: "💻", lessons: [] }; s1.subjects.push(sub); }
  sub.name = "تكنولوجيا المعلومات والاتصالات";
  sub.icon = "💻";
  sub.lessons = rows;
  sub.note = "الترم الأول من كتاب «البرمجة والذكاء الاصطناعي — مقدمة في تكنولوجيا المعلومات والاتصالات» للصف الأول الثانوي: ١٣ وحدة و٦٢ درسًا. المنشور حتى الآن الوحدات ١–١٣ كاملة (٦٢ درسًا من ٦٢)، والباقي يُضاف بالترتيب.";
})();

// ===================== أولى ثانوي — القصة: أبو الفوارس عنترة بن شداد =====================
// كتاب الوزارة، ١٢٤ صفحة. ١٨ درسًا مخطَّطًا: مقدمة + ١٦ فصلًا + تذييل وتعقيب.
// STORY_READY = ملفات الدروس الجاهزة فقط؛ غير الجاهز لا يظهر، فلا روابط مكسورة.
SUBJECTS.story = { name: "القصة", icon: "📜" };
(function () {
  const STORY_READY = new Set(["s1-story-0-1.js","s1-story-1-1.js","s1-story-10-1.js","s1-story-11-1.js","s1-story-12-1.js","s1-story-13-1.js","s1-story-14-1.js","s1-story-15-1.js","s1-story-16-1.js","s1-story-17-1.js","s1-story-2-1.js","s1-story-3-1.js","s1-story-4-1.js","s1-story-5-1.js","s1-story-6-1.js","s1-story-7-1.js","s1-story-8-1.js","s1-story-9-1.js"]);
  const rows = [{"id":"s1-story-0-1","file":"s1-story-0-1.js","unit":"أبو الفوارس عنترة","title":"بين يدي القصة"},{"id":"s1-story-1-1","file":"s1-story-1-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الأول: مغنى القافلة"},{"id":"s1-story-2-1","file":"s1-story-2-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الثاني: البطل الثائر"},{"id":"s1-story-3-1","file":"s1-story-3-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الثالث: الطريق إلى الحقيقة"},{"id":"s1-story-4-1","file":"s1-story-4-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الرابع: حوار ساخن"},{"id":"s1-story-5-1","file":"s1-story-5-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الخامس: خطبة عبلة"},{"id":"s1-story-6-1","file":"s1-story-6-1.js","unit":"أبو الفوارس عنترة","title":"الفصل السادس: البطل الحر"},{"id":"s1-story-7-1","file":"s1-story-7-1.js","unit":"أبو الفوارس عنترة","title":"الفصل السابع: انتصار"},{"id":"s1-story-8-1","file":"s1-story-8-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الثامن: علاقة قلقة"},{"id":"s1-story-9-1","file":"s1-story-9-1.js","unit":"أبو الفوارس عنترة","title":"الفصل التاسع: رحيل عبلة"},{"id":"s1-story-10-1","file":"s1-story-10-1.js","unit":"أبو الفوارس عنترة","title":"الفصل العاشر: حياة الغرباء"},{"id":"s1-story-11-1","file":"s1-story-11-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الحادي عشر: الفارس النبيل"},{"id":"s1-story-12-1","file":"s1-story-12-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الثاني عشر: المهر الغالي"},{"id":"s1-story-13-1","file":"s1-story-13-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الثالث عشر: رحلة المخاطر"},{"id":"s1-story-14-1","file":"s1-story-14-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الرابع عشر: إقامة كريمة"},{"id":"s1-story-15-1","file":"s1-story-15-1.js","unit":"أبو الفوارس عنترة","title":"الفصل الخامس عشر: عودة إلى الديار"},{"id":"s1-story-16-1","file":"s1-story-16-1.js","unit":"أبو الفوارس عنترة","title":"الفصل السادس عشر: خاتمة سعيدة"},{"id":"s1-story-17-1","file":"s1-story-17-1.js","unit":"أبو الفوارس عنترة","title":"تذييل وتعقيب"}];
  LESSONS["s1/story"] = rows.filter(l => STORY_READY.has(l.file));
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  if (!s1) return;
  let sub = s1.subjects.find(x => x.id === "story");
  if (!sub) { sub = { id: "story", name: "القصة", icon: "📜", lessons: [] }; s1.subjects.push(sub); }
  sub.name = "القصة";
  sub.icon = "📜";
  sub.lessons = LESSONS["s1/story"];
  sub.note = "قصة «أبو الفوارس عنترة بن شداد» — كتاب الوزارة، الصف الأول الثانوي. المنشور حتى الآن " + rows.filter(l => STORY_READY.has(l.file)).length + " من ١٨ درسًا، والباقي يُضاف بالترتيب.";
})();

/* ===== p6 math_fr · chapitre 6 (Distribution des données) ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-6-1", "file": "p6-mfr-u6.js", "unit": "Chapitre 6 : Distribution des données", "title": "Données et questions statistiques" },
  { "id": "p6-mfr-6-2", "file": "p6-mfr-u6.js", "unit": "Chapitre 6 : Distribution des données", "title": "Explorer l'histogramme" },
  { "id": "p6-mfr-6-3", "file": "p6-mfr-u6.js", "unit": "Chapitre 6 : Distribution des données", "title": "Représenter des données à l'aide d'histogrammes" },
  { "id": "p6-mfr-6-4", "file": "p6-mfr-u6.js", "unit": "Chapitre 6 : Distribution des données", "title": "Explorer la boîte à moustaches" },
  { "id": "p6-mfr-6-5", "file": "p6-mfr-u6.js", "unit": "Chapitre 6 : Distribution des données", "title": "Applications sur les représentations de données" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

/* ===== p6 math_fr · chapitre 7 (Mesures de tendance centrale et de propagation) ===== */
(function () {
  var rows = [
  { "id": "p6-mfr-7-1", "file": "p6-mfr-u7.js", "unit": "Chapitre 7 : Mesures de tendance centrale et de propagation", "title": "Explorer l'équilibre des ensembles de données" },
  { "id": "p6-mfr-7-2", "file": "p6-mfr-u7.js", "unit": "Chapitre 7 : Mesures de tendance centrale et de propagation", "title": "Explication de la moyenne arithmétique" },
  { "id": "p6-mfr-7-3", "file": "p6-mfr-u7.js", "unit": "Chapitre 7 : Mesures de tendance centrale et de propagation", "title": "Explorer la médiane, le mode et les valeurs aberrantes" },
  { "id": "p6-mfr-7-4", "file": "p6-mfr-u7.js", "unit": "Chapitre 7 : Mesures de tendance centrale et de propagation", "title": "Explorer l'étendue" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/math_fr"] = LESSONS["p6/math_fr"] || [];
    var have2 = {};
    LESSONS["p6/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/math_fr"].push(r); });
  }
})();

/* ===== m3 — مهارات الصناعة وريادة الأعمال ===== */
(function () {
  var rows = [
  { "id": "m3-ind-1", "file": "m3-ind-1.js", "unit": "الترم الأول", "title": "احتياطات الأمان والسلامة المهنية في أعمال النجارة" },
  { "id": "m3-ind-2", "file": "m3-ind-2.js", "unit": "الترم الأول", "title": "نشاط (1): تصنيع كرسي خشبي قابل للطي" },
  { "id": "m3-ind-3", "file": "m3-ind-3.js", "unit": "الترم الأول", "title": "نشاط (2): عمل رف خشبي مكون من ٣ استاند" },
  { "id": "m3-ind-4", "file": "m3-ind-4.js", "unit": "الترم الأول", "title": "نشاط (3): استخدام فن الأركت في تفريغ العبارات الوطنية" },
  { "id": "m3-ind-5", "file": "m3-ind-5.js", "unit": "الترم الأول", "title": "نشاط (4): عمل قاعدة أكواب مطعمة بالصدف" },
  { "id": "m3-ind-6", "file": "m3-ind-6.js", "unit": "الترم الأول", "title": "نشاط (5): عمل برواز خشبي باستخدام الحفر" },
  { "id": "m3-ind-7", "file": "m3-ind-7.js", "unit": "الترم الأول", "title": "نشاط إثرائي: تكسية سطح منضدة بالقرشة الخشبية" },
  { "id": "m3-ind-8", "file": "m3-ind-8.js", "unit": "الترم الأول", "title": "احتياطات الأمان والسلامة المهنية" },
  { "id": "m3-ind-9", "file": "m3-ind-9.js", "unit": "الترم الأول", "title": "العدد والأدوات المستخدمة في أعمال الدهانات المختلفة" },
  { "id": "m3-ind-10", "file": "m3-ind-10.js", "unit": "الترم الأول", "title": "نشاط (1): دهان سطح منضدة بالورنيش" },
  { "id": "m3-ind-11", "file": "m3-ind-11.js", "unit": "الترم الأول", "title": "نشاط (2): دهان رف زينة خشبي باللاكية" },
  { "id": "m3-ind-12", "file": "m3-ind-12.js", "unit": "الترم الأول", "title": "نشاط إثرائي: دهان سطح صندوق خشبي باللاكية" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "industry"; })[0];
  if (!s) { s = { id: "industry", name: "مهارات الصناعة وريادة الأعمال", icon: "🛠️", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/industry"] = LESSONS["m3/industry"] || [];
    var have2 = {};
    LESSONS["m3/industry"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/industry"].push(r); });
  }
})();

/* ===== m1 — مراجعة عامة على الفصل الدراسي الأول (الدراسات الاجتماعية) ===== */
(function () {
  var row = { "id": "m1-soc-review", "file": "m1-soc-review.js", "unit": "مراجعة عامة",
              "title": "مراجعة عامة على الفصل الدراسي الأول (مراجعة شاملة — ليست درسًا جديدًا)" };
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (g) {
    var s = g.subjects.filter(function (x) { return x.id === "social"; })[0];
    if (s) {
      s.lessons = s.lessons || [];
      if (!s.lessons.some(function (l) { return l.id === row.id; })) s.lessons.push(row);
    }
  }
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/social"] = LESSONS["m1/social"] || [];
    if (!LESSONS["m1/social"].some(function (l) { return l.id === row.id; })) LESSONS["m1/social"].push(row);
  }
})();

// ===================== أولى ثانوي — اللغة الألمانية =====================
// Schritte international 1 — Lektionen 1–4. أول لغة تانية على الموقع.
SUBJECTS.german = { name: "اللغة الألمانية", icon: "🇩🇪" };
(function () {
  const rows = [
    { id: "m1-de-1", file: "m1-de-1.js", unit: "Lektion 1: Guten Tag. Mein Name ist ...", title: "Lektion 1 – Guten Tag. Mein Name ist ..." },
    { id: "m1-de-2", file: "m1-de-2.js", unit: "Lektion 2: Familie und Freunde", title: "Lektion 2 – Familie und Freunde" },
    { id: "m1-de-3", file: "m1-de-3.js", unit: "Lektion 3: Essen und Trinken", title: "Lektion 3 – Essen und Trinken" },
    { id: "m1-de-4", file: "m1-de-4.js", unit: "Lektion 4: Meine Wohnung", title: "Lektion 4 – Meine Wohnung" }
  ];
  LESSONS["s1/german"] = rows;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  if (!s1) return;
  let sub = s1.subjects.find(x => x.id === "german");
  if (!sub) { sub = { id: "german", name: "اللغة الألمانية", icon: "🇩🇪", lessons: [] }; s1.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "اللغة الألمانية — الصف الأول الثانوي، كتاب Schritte international 1. المنشور حتى الآن Lektionen 1–4.";
})();

// ===================== أولى ثانوي — اللغة الإيطالية =====================
SUBJECTS.italian = { name: "اللغة الإيطالية", icon: "🇮🇹" };
(function () {
  const rows = [
    { id: "m1-it-1", file: "m1-it-1.js", unit: "Unità 1: Benvenuti!", title: "Unità 1 – Benvenuti!" },
    { id: "m1-it-2", file: "m1-it-2.js", unit: "Unità 2: Il ragazzo o la ragazza?", title: "Unità 2 – Il ragazzo o la ragazza?" },
    { id: "m1-it-3", file: "m1-it-3.js", unit: "Unità 3: A scuola", title: "Unità 3 – A scuola" },
    { id: "m1-it-4", file: "m1-it-4.js", unit: "Unità 4: Di dove sei?", title: "Unità 4 – Di dove sei?" },
    { id: "m1-it-5", file: "m1-it-5.js", unit: "Unità 5: Tempo libero", title: "Unità 5 – Tempo libero" },
    { id: "m1-it-6", file: "m1-it-6.js", unit: "Unità 6: Perché non venite a casa mia?", title: "Unità 6 – Perché non venite a casa mia?" }
  ];
  LESSONS["s1/italian"] = rows;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  if (!s1) return;
  let sub = s1.subjects.find(x => x.id === "italian");
  if (!sub) { sub = { id: "italian", name: "اللغة الإيطالية", icon: "🇮🇹", lessons: [] }; s1.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "اللغة الإيطالية — الصف الأول الثانوي. المنشور حتى الآن ٦ وحدات (Unità 1–6).";
})();

// ===================== أولى ثانوي — اللغة الإسبانية =====================
SUBJECTS.spanish = { name: "اللغة الإسبانية", icon: "🇪🇸" };
(function () {
  const rows = [
    { id: "m1-es-1", file: "m1-es-1.js", unit: "Unidad 1: ¡Hola!", title: "Unidad 1 – ¡Hola!" },
    { id: "m1-es-2", file: "m1-es-2.js", unit: "Unidad 2: Mi clase", title: "Unidad 2 – Mi clase" },
    { id: "m1-es-3", file: "m1-es-3.js", unit: "Unidad 3: Mis compañeros", title: "Unidad 3 – Mis compañeros" },
    { id: "m1-es-4", file: "m1-es-4.js", unit: "Unidad 4: Mi escuela", title: "Unidad 4 – Mi escuela" },
    { id: "m1-es-5", file: "m1-es-5.js", unit: "Unidad 5: El recreo", title: "Unidad 5 – El recreo" },
    { id: "m1-es-6", file: "m1-es-6.js", unit: "Unidad 6: Mi familia", title: "Unidad 6 – Mi familia" }
  ];
  LESSONS["s1/spanish"] = rows;
  const s1 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s1");
  if (!s1) return;
  let sub = s1.subjects.find(x => x.id === "spanish");
  if (!sub) { sub = { id: "spanish", name: "اللغة الإسبانية", icon: "🇪🇸", lessons: [] }; s1.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "اللغة الإسبانية — الصف الأول الثانوي. المنشور حتى الآن ٦ وحدات (Unidad 1–6).";
})();


// ===================== ثانية ثانوي — اللغة الإسبانية =====================
SUBJECTS.spanish = SUBJECTS.spanish || { name: "اللغة الإسبانية", icon: "🇪🇸" };
(function () {
  const rows = [
    { id: "s2-es-1", file: "s2-es-1.js", unit: "Unidad 7 – En casa", title: "Unidad 7 – En casa" },
    { id: "s2-es-2", file: "s2-es-2.js", unit: "Unidad 8 – ¡A comer!", title: "Unidad 8 – ¡A comer!" },
    { id: "s2-es-3", file: "s2-es-3.js", unit: "Unidad 9 – Mi barrio", title: "Unidad 9 – Mi barrio" },
    { id: "s2-es-4", file: "s2-es-4.js", unit: "Unidad 10 – ¡Vamos de excursión!", title: "Unidad 10 – ¡Vamos de excursión!" },
    { id: "s2-es-5", file: "s2-es-5.js", unit: "Unidad 11 – El viernes", title: "Unidad 11 – El viernes" },
    { id: "s2-es-6", file: "s2-es-6.js", unit: "Unidad 12 – Hoy no voy a clase", title: "Unidad 12 – Hoy no voy a clase" },
    { id: "s2-es-7", file: "s2-es-7.js", unit: "Unidad 13 – ¿Qué has hecho hoy?", title: "Unidad 13 – ¿Qué has hecho hoy?" }
  ];
  LESSONS["s2/spanish"] = rows;
  const s2 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s2");
  if (!s2) return;
  let sub = s2.subjects.find(x => x.id === "spanish");
  if (!sub) { sub = { id: "spanish", name: "اللغة الإسبانية", icon: "🇪🇸", lessons: [] }; s2.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "اللغة الإسبانية — الصف الثاني الثانوي. المنشور حتى الآن ٧ وحدات (Unidad 7–13).";
})();


// ===================== ثالثة ثانوي — اللغة الإسبانية =====================
SUBJECTS.spanish = SUBJECTS.spanish || { name: "اللغة الإسبانية", icon: "🇪🇸" };
(function () {
  const rows = [
    { id: "s3-es-1", file: "s3-es-1.js", unit: "Unidad 14 – En mi tiempo libre…", title: "Unidad 14 – En mi tiempo libre…" },
    { id: "s3-es-2", file: "s3-es-2.js", unit: "Unidad 15 – Mi personaje", title: "Unidad 15 – Mi personaje" },
    { id: "s3-es-3", file: "s3-es-3.js", unit: "Unidad 16 – En Internet", title: "Unidad 16 – En Internet" },
    { id: "s3-es-4", file: "s3-es-4.js", unit: "Unidad 17 – ¿Qué voy a ser de mayor?", title: "Unidad 17 – ¿Qué voy a ser de mayor?" },

    { id: "s3-es-5", file: "s3-es-5.js", unit: "Unidad 18 – En el centro comercial", title: "Unidad 18 – En el centro comercial" },

    { id: "s3-es-6", file: "s3-es-6.js", unit: "Unidad 19 – En el país del Nilo", title: "Unidad 19 – En el país del Nilo" },

    { id: "s3-es-7", file: "s3-es-7.js", unit: "Unidad 20 – En tiempos del faraón", title: "Unidad 20 – En tiempos del faraón" },

    { id: "s3-es-8", file: "s3-es-8.js", unit: "Unidad 21 – ¡Buena idea!", title: "Unidad 21 – ¡Buena idea!" },

    { id: "s3-es-9", file: "s3-es-9.js", unit: "Unidad 22 – Deporte y vida sana", title: "Unidad 22 – Deporte y vida sana" }
  ];
  LESSONS["s3/spanish"] = rows;
  const s3 = window.CATALOG.flatMap(st => st.grades).find(g => g.id === "s3");
  if (!s3) return;
  let sub = s3.subjects.find(x => x.id === "spanish");
  if (!sub) { sub = { id: "spanish", name: "اللغة الإسبانية", icon: "🇪🇸", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = rows;
  sub.note = "اللغة الإسبانية — الصف الثالث الثانوي. المنشور حتى الآن ٩ وحدات (Unidad 14–22).";
})();

// ===================== Science (فرنساوي) — استكمال ص٤ وص٥ وص٦ =====================
(function () {
  SUBJECTS["science_fr"] = SUBJECTS["science_fr"] || { name: "Science (فرنساوي)", icon: "🧪" };
  var rows = [
    { id: "p4-sfr-1-1", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Cherchons les êtres vivants" },
    { id: "p4-sfr-1-2", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Comment observe-t-on ?" },
    { id: "p4-sfr-1-3", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Couleurs et formes des êtres vivants" },
    { id: "p4-sfr-1-4", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Des lieux différents, des êtres vivants différents" },
    { id: "p4-sfr-1-5", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Les êtres vivants désertiques" },
    { id: "p4-sfr-2-1", file: "p4-sfr-u2.js", unit: "Chapitre 2 : Les insectes", title: "Les œufs et les larves" },
    { id: "p4-sfr-2-2", file: "p4-sfr-u2.js", unit: "Chapitre 2 : Les insectes", title: "La chrysalide et les insectes adultes" },
    { id: "p4-sfr-2-3", file: "p4-sfr-u2.js", unit: "Chapitre 2 : Les insectes", title: "La structure du corps des insectes adultes" },
    { id: "p4-sfr-3-1", file: "p4-sfr-u3.js", unit: "Chapitre 3 : Les plantes", title: "Semer les graines" },
    { id: "p4-sfr-3-2", file: "p4-sfr-u3.js", unit: "Chapitre 3 : Les plantes", title: "Après la germination" },
    { id: "p4-sfr-3-3", file: "p4-sfr-u3.js", unit: "Chapitre 3 : Les plantes", title: "Les fleurs et les fruits" },
    { id: "p4-sfr-3-4", file: "p4-sfr-u3.js", unit: "Chapitre 3 : Les plantes", title: "Les parties de la plante" },
    { id: "p4-sfr-4-1", file: "p4-sfr-u4.js", unit: "Chapitre 4 : Les propriétés de la lumière", title: "Comment se propage la lumière du Soleil ?" },
    { id: "p4-sfr-4-2", file: "p4-sfr-u4.js", unit: "Chapitre 4 : Les propriétés de la lumière", title: "La concentration de la lumière" },
    { id: "p4-sfr-4-3", file: "p4-sfr-u4.js", unit: "Chapitre 4 : Les propriétés de la lumière", title: "Les ombres et le Soleil (1)" },
    { id: "p4-sfr-4-4", file: "p4-sfr-u4.js", unit: "Chapitre 4 : Les propriétés de la lumière", title: "Les ombres et le Soleil (2)" },
    { id: "p4-sfr-4-5", file: "p4-sfr-u4.js", unit: "Chapitre 4 : Les propriétés de la lumière", title: "Le Soleil et l’ombre" },
    { id: "p4-sfr-5-1", file: "p4-sfr-u5.js", unit: "Chapitre 5 : Les propriétés du son", title: "Comment se produit le son ?" },
    { id: "p4-sfr-5-2", file: "p4-sfr-u5.js", unit: "Chapitre 5 : Les propriétés du son", title: "L’intensité du son et la vibration" },
    { id: "p4-sfr-5-3", file: "p4-sfr-u5.js", unit: "Chapitre 5 : Les propriétés du son", title: "Comment se propage le son ?" },
    { id: "p4-sfr-6-1", file: "p4-sfr-u6.js", unit: "Chapitre 6 : La force du vent", title: "Les voitures qui fonctionnent avec la force des vents" },
    { id: "p4-sfr-6-2", file: "p4-sfr-u6.js", unit: "Chapitre 6 : La force du vent", title: "La taille de la voile" },
    { id: "p4-sfr-7-1", file: "p4-sfr-u7.js", unit: "Chapitre 7 : La force de l’élastique", title: "Les voitures fonctionnant par la force d’un élastique" },
    { id: "p4-sfr-7-2", file: "p4-sfr-u7.js", unit: "Chapitre 7 : La force de l’élastique", title: "La force des rubans élastiques" },
    { id: "p4-sfr-8-1", file: "p4-sfr-u8.js", unit: "Chapitre 8 : Le sol, l’eau et la vie en Égypte", title: "La relation entre la terre et l’eau" },
    { id: "p4-sfr-8-2", file: "p4-sfr-u8.js", unit: "Chapitre 8 : Le sol, l’eau et la vie en Égypte", title: "Le transport des statues en pierre massive" }
  ];
  LESSONS["p4/science_fr"] = LESSONS["p4/science_fr"] || [];
  var have = {}; LESSONS["p4/science_fr"].forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) LESSONS["p4/science_fr"].push(r); });
  var gr = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!gr) return;
  var s = gr.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", name: "Science (فرنساوي)", icon: "🧪", lessons: [] }; gr.subjects.push(s); }
  s.lessons = LESSONS["p4/science_fr"];
})();
(function () {
  SUBJECTS["science_fr"] = SUBJECTS["science_fr"] || { name: "Science (فرنساوي)", icon: "🧪" };
  var rows = [
    { id: "p5-sfr-1-1", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "Les os et les muscles" },
    { id: "p5-sfr-1-2", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "La structure des os" },
    { id: "p5-sfr-1-3", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "Le squelette complet du corps" },
    { id: "p5-sfr-1-4", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "Le corps des animaux" },
    { id: "p5-sfr-2-1", file: "p5-sfr-u2.js", unit: "Chapitre 2 : Les changements de saisons", title: "Les changements au cours de l’année" },
    { id: "p5-sfr-2-2", file: "p5-sfr-u2.js", unit: "Chapitre 2 : Les changements de saisons", title: "Les animaux et la température" },
    { id: "p5-sfr-3-1", file: "p5-sfr-u3.js", unit: "Chapitre 3 : Les conditions de la germination", title: "À l’intérieur de la graine" },
    { id: "p5-sfr-3-2", file: "p5-sfr-u3.js", unit: "Chapitre 3 : Les conditions de la germination", title: "L’eau et la germination" },
    { id: "p5-sfr-3-3", file: "p5-sfr-u3.js", unit: "Chapitre 3 : Les conditions de la germination", title: "L’air et la germination" },
    { id: "p5-sfr-3-4", file: "p5-sfr-u3.js", unit: "Chapitre 3 : Les conditions de la germination", title: "La température et la germination" },
    { id: "p5-sfr-3-5", file: "p5-sfr-u3.js", unit: "Chapitre 3 : Les conditions de la germination", title: "Résumé de la germination" },
    { id: "p5-sfr-4-1", file: "p5-sfr-u4.js", unit: "Chapitre 4 : Les conditions de la croissance", title: "La lumière du Soleil et la croissance" },
    { id: "p5-sfr-4-2", file: "p5-sfr-u4.js", unit: "Chapitre 4 : Les conditions de la croissance", title: "L’engrais et la croissance" },
    { id: "p5-sfr-5-1", file: "p5-sfr-u5.js", unit: "Chapitre 5 : De la fleur au fruit", title: "La structure de la fleur de luffa" },
    { id: "p5-sfr-5-2", file: "p5-sfr-u5.js", unit: "Chapitre 5 : De la fleur au fruit", title: "Comment utiliser le microscope ?" },
    { id: "p5-sfr-5-3", file: "p5-sfr-u5.js", unit: "Chapitre 5 : De la fleur au fruit", title: "La pollinisation et comment les fruits se développent" },
    { id: "p5-sfr-6-1", file: "p5-sfr-u6.js", unit: "Chapitre 6 : La croissance et la reproduction chez l’être humain", title: "Les étapes de croissance de l’être humain" },
    { id: "p5-sfr-6-2", file: "p5-sfr-u6.js", unit: "Chapitre 6 : La croissance et la reproduction chez l’être humain", title: "Points communs entre parents et enfants" },
    { id: "p5-sfr-6-3", file: "p5-sfr-u6.js", unit: "Chapitre 6 : La croissance et la reproduction chez l’être humain", title: "Conditions pour une croissance saine" },
    { id: "p5-sfr-7-1", file: "p5-sfr-u7.js", unit: "Chapitre 7 : La croissance et la reproduction des animaux", title: "Animaux qui donnent naissance" },
    { id: "p5-sfr-7-2", file: "p5-sfr-u7.js", unit: "Chapitre 7 : La croissance et la reproduction des animaux", title: "Animaux qui pondent des œufs" },
    { id: "p5-sfr-7-3", file: "p5-sfr-u7.js", unit: "Chapitre 7 : La croissance et la reproduction des animaux", title: "Comparaisons des animaux et conservation de l’espèce" },
    { id: "p5-sfr-8-1", file: "p5-sfr-u8.js", unit: "Chapitre 8 : Les changements météorologiques", title: "Les nuages et la météo" },
    { id: "p5-sfr-8-2", file: "p5-sfr-u8.js", unit: "Chapitre 8 : Les changements météorologiques", title: "Le mouvement des nuages" },
    { id: "p5-sfr-8-3", file: "p5-sfr-u8.js", unit: "Chapitre 8 : Les changements météorologiques", title: "Prévisions météorologiques" },
    { id: "p5-sfr-9-1", file: "p5-sfr-u9.js", unit: "Chapitre 9 : Le cycle de l’eau", title: "Évaporation de l’eau" },
    { id: "p5-sfr-9-2", file: "p5-sfr-u9.js", unit: "Chapitre 9 : Le cycle de l’eau", title: "La vapeur d’eau dans l’air" },
    { id: "p5-sfr-9-3", file: "p5-sfr-u9.js", unit: "Chapitre 9 : Le cycle de l’eau", title: "Où va l’eau ?" }
  ];
  LESSONS["p5/science_fr"] = LESSONS["p5/science_fr"] || [];
  var have = {}; LESSONS["p5/science_fr"].forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) LESSONS["p5/science_fr"].push(r); });
  var gr = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!gr) return;
  var s = gr.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", name: "Science (فرنساوي)", icon: "🧪", lessons: [] }; gr.subjects.push(s); }
  s.lessons = LESSONS["p5/science_fr"];
})();
(function () {
  SUBJECTS["science_fr"] = SUBJECTS["science_fr"] || { name: "Science (فرنساوي)", icon: "🧪" };
  var rows = [
    { id: "p6-sfr-1-1", file: "p6-sfr-u1.js", unit: "Chapitre 1 : Les conditions de combustion", title: "L’air et la combustion des objets" },
    { id: "p6-sfr-1-2", file: "p6-sfr-u1.js", unit: "Chapitre 1 : Les conditions de combustion", title: "Le rôle de l’oxygène" },
    { id: "p6-sfr-1-3", file: "p6-sfr-u1.js", unit: "Chapitre 1 : Les conditions de combustion", title: "L’air après la combustion" },
    { id: "p6-sfr-2-1", file: "p6-sfr-u2.js", unit: "Chapitre 2 : La respiration", title: "Comment la respiration se produit-elle ?" },
    { id: "p6-sfr-2-2", file: "p6-sfr-u2.js", unit: "Chapitre 2 : La respiration", title: "Comment fonctionnent les poumons ?" },
    { id: "p6-sfr-3-1", file: "p6-sfr-u3.js", unit: "Chapitre 3 : La digestion", title: "Où va la nourriture ?" },
    { id: "p6-sfr-3-2", file: "p6-sfr-u3.js", unit: "Chapitre 3 : La digestion", title: "La fonction de la salive" },
    { id: "p6-sfr-3-3", file: "p6-sfr-u3.js", unit: "Chapitre 3 : La digestion", title: "Comment se fait l’absorption ?" },
    { id: "p6-sfr-4-1", file: "p6-sfr-u4.js", unit: "Chapitre 4 : La circulation sanguine et l’excrétion", title: "Le cœur et le sang" },
    { id: "p6-sfr-4-2", file: "p6-sfr-u4.js", unit: "Chapitre 4 : La circulation sanguine et l’excrétion", title: "Comment fonctionnent les reins ?" },
    { id: "p6-sfr-4-3", file: "p6-sfr-u4.js", unit: "Chapitre 4 : La circulation sanguine et l’excrétion", title: "Des organes différents" },
    { id: "p6-sfr-5-1", file: "p6-sfr-u5.js", unit: "Chapitre 5 : La photosynthèse", title: "La lumière du Soleil et l’amidon" },
    { id: "p6-sfr-5-2", file: "p6-sfr-u5.js", unit: "Chapitre 5 : La photosynthèse", title: "Les échanges gazeux" },
    { id: "p6-sfr-6-1", file: "p6-sfr-u6.js", unit: "Chapitre 6 : Le transport de l’eau dans les plantes", title: "La transpiration" },
    { id: "p6-sfr-6-2", file: "p6-sfr-u6.js", unit: "Chapitre 6 : Le transport de l’eau dans les plantes", title: "Le parcours de l’eau" },
    { id: "p6-sfr-7-1", file: "p6-sfr-u7.js", unit: "Chapitre 7 : La chaîne alimentaire", title: "La chaîne alimentaire" },
    { id: "p6-sfr-7-2", file: "p6-sfr-u7.js", unit: "Chapitre 7 : La chaîne alimentaire", title: "Les organismes vivants, l’eau et l’air" },
    { id: "p6-sfr-8-1", file: "p6-sfr-u8.js", unit: "Chapitre 8 : Les chaînes alimentaires en Égypte", title: "Les chaînes alimentaires du désert et du Nil" },
    { id: "p6-sfr-9-1", file: "p6-sfr-u9.js", unit: "Chapitre 9 : Les propriétés des solutions", title: "La classification des solutions" },
    { id: "p6-sfr-9-2", file: "p6-sfr-u9.js", unit: "Chapitre 9 : Les propriétés des solutions", title: "Ce qui est dissous dans les solutions" },
    { id: "p6-sfr-10-1", file: "p6-sfr-u10.js", unit: "Chapitre 10 : La réaction des solutions avec les métaux", title: "Les solutions aqueuses et les métaux" },
    { id: "p6-sfr-10-2", file: "p6-sfr-u10.js", unit: "Chapitre 10 : La réaction des solutions avec les métaux", title: "Ce qui reste après l’évaporation" }
  ];
  LESSONS["p6/science_fr"] = LESSONS["p6/science_fr"] || [];
  var have = {}; LESSONS["p6/science_fr"].forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) LESSONS["p6/science_fr"].push(r); });
  var gr = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!gr) return;
  var s = gr.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", name: "Science (فرنساوي)", icon: "🧪", lessons: [] }; gr.subjects.push(s); }
  s.lessons = LESSONS["p6/science_fr"];
})();

/* ===== p4 — التربية المسرحية (الترم الأول) ===== */
(function () {
  SUBJECTS["theater"] = SUBJECTS["theater"] || { name: "التربية المسرحية", icon: "🎭" };
  var rows = [
 {
  "id": "p4-th-1",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "حواسي تكتشف"
 },
 {
  "id": "p4-th-2",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "جسدي يتحرك"
 },
 {
  "id": "p4-th-3",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "صوتي الملون"
 },
 {
  "id": "p4-th-4",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "عروستي من الورق"
 },
 {
  "id": "p4-th-5",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "صندوق الخيال"
 },
 {
  "id": "p4-th-6",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "لعبة المرآة"
 },
 {
  "id": "p4-th-7",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "أصوات الطبيعة"
 },
 {
  "id": "p4-th-8",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "مشاعري في لوحة"
 },
 {
  "id": "p4-th-9",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "أنا والآخر"
 },
 {
  "id": "p4-th-10",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "أدواتي تمثل"
 },
 {
  "id": "p4-th-11",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "حكايتي بعروستي"
 },
 {
  "id": "p4-th-12",
  "file": "p4-th.js",
  "unit": "الترم الأول",
  "title": "مسرحنا الصغير"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "theater"; })[0];
  if (!s) { s = { id: "theater", name: SUBJECTS["theater"].name, icon: SUBJECTS["theater"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/theater"] = LESSONS["p4/theater"] || [];
    var have2 = {};
    LESSONS["p4/theater"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/theater"].push(r); });
  }
})();

/* ===== m3 — رياضيات بالفرنساوي (Math FR) — ١٥ درس ===== */
(function () {
  var rows = [
  { "id": "m3-mf-1-1", "file": "m3-mathfr-u1.js", "unit": "Unité 1 : Les nombres (puissances et équations exponentielles)", "title": "Les puissances de puissances" },
  { "id": "m3-mf-1-2", "file": "m3-mathfr-u1.js", "unit": "Unité 1 : Les nombres (puissances et équations exponentielles)", "title": "Les équations exponentielles" },
  { "id": "m3-mf-2-1", "file": "m3-mathfr-u2.js", "unit": "Unité 2 : L'algèbre (fonction quadratique et fractions algébriques)", "title": "La fonction quadratique" },
  { "id": "m3-mf-2-2", "file": "m3-mathfr-u2.js", "unit": "Unité 2 : L'algèbre (fonction quadratique et fractions algébriques)", "title": "L'ensemble des zéros réels des fonctions polynômes" },
  { "id": "m3-mf-2-3", "file": "m3-mathfr-u2.js", "unit": "Unité 2 : L'algèbre (fonction quadratique et fractions algébriques)", "title": "Les fonctions algébriques rationnelles" },
  { "id": "m3-mf-2-4", "file": "m3-mathfr-u2.js", "unit": "Unité 2 : L'algèbre (fonction quadratique et fractions algébriques)", "title": "L'ensemble de définition commun et l'égalité des fonctions algébriques rationnelles" },
  { "id": "m3-mf-2-5", "file": "m3-mathfr-u2.js", "unit": "Unité 2 : L'algèbre (fonction quadratique et fractions algébriques)", "title": "Les opérations sur les fractions algébriques rationnelles" },
  { "id": "m3-mf-3-1", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "La similitude des polygones" },
  { "id": "m3-mf-3-2", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "La similitude des triangles" },
  { "id": "m3-mf-3-3", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "L'homothétie" },
  { "id": "m3-mf-3-4", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "Les rapports trigonométriques d'un angle aigu" },
  { "id": "m3-mf-3-5", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "Les rapports trigonométriques d'angles particuliers" },
  { "id": "m3-mf-3-6", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "Les pentes de deux droites parallèles ou perpendiculaires" },
  { "id": "m3-mf-3-7", "file": "m3-mathfr-u3.js", "unit": "Unité 3 : La géométrie (similitude, homothétie et trigonométrie)", "title": "L'équation de la droite" },
  { "id": "m3-mf-4-1", "file": "m3-mathfr-u4.js", "unit": "Unité 4 : La statistique (mesures de dispersion)", "title": "Les mesures de dispersion" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "math_fr"; })[0];
  if (!s) { s = { id: "math_fr", ...SUBJECTS.math_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/math_fr"] = LESSONS["m3/math_fr"] || [];
    var have2 = {};
    LESSONS["m3/math_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/math_fr"].push(r); });
  }
})();

/* ===== p5 — التربية المسرحية (الترم الأول) ===== */
(function () {
  SUBJECTS["theater"] = SUBJECTS["theater"] || { name: "التربية المسرحية", icon: "🎭" };
  var rows = [
 {
  "id": "p5-th-1",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "من أكون؟"
 },
 {
  "id": "p5-th-2",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "لغة الجسد: رسائل صامتة"
 },
 {
  "id": "p5-th-3",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "بناء الشخصية: مفتاح الروح"
 },
 {
  "id": "p5-th-4",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "ارتجال المواقف: فن حل المشكلات بذكاء"
 },
 {
  "id": "p5-th-5",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "فن الحوار (أصوات الشخصيات)"
 },
 {
  "id": "p5-th-6",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "المسرح والبيئة (الديكور الخيالي)"
 },
 {
  "id": "p5-th-7",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "الأداء الإيقاعي"
 },
 {
  "id": "p5-th-8",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "تحليل القصة (من الحكاية إلى خشبة المسرح)"
 },
 {
  "id": "p5-th-9",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "أزياء الشخصية (رسالة اللون والزمان)"
 },
 {
  "id": "p5-th-10",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "الجمهور والمسرح (فن المشاهدة)"
 },
 {
  "id": "p5-th-11",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "تجارب الأداء (الجرأة الفنية وكسر الخوف)"
 },
 {
  "id": "p5-th-12",
  "file": "p5-th.js",
  "unit": "الترم الأول",
  "title": "مسرحنا الصغير (مشروع ختام الترم الأول)"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "theater"; })[0];
  if (!s) { s = { id: "theater", name: SUBJECTS["theater"].name, icon: SUBJECTS["theater"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/theater"] = LESSONS["p5/theater"] || [];
    var have2 = {};
    LESSONS["p5/theater"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/theater"].push(r); });
  }
})();

/* ===== p4 — مهارات الزراعة (الترم الأول) ===== */
(function () {
  SUBJECTS["farming"] = SUBJECTS["farming"] || { name: "مهارات الزراعة", icon: "🌱" };
  var rows = [
 {
  "id": "p4-fm-1",
  "file": "p4-fm.js",
  "unit": "الوحدة الأولى: نباتات الزينة",
  "title": "رعاية نباتات الزينة"
 },
 {
  "id": "p4-fm-2",
  "file": "p4-fm.js",
  "unit": "الوحدة الأولى: نباتات الزينة",
  "title": "النباتات المصرية... عنوان الجمال والسياحة"
 },
 {
  "id": "p4-fm-3",
  "file": "p4-fm.js",
  "unit": "الوحدة الأولى: نباتات الزينة",
  "title": "الزراعة في المنزل (أنا أزرع وأتعلم)"
 },
 {
  "id": "p4-fm-4",
  "file": "p4-fm.js",
  "unit": "الوحدة الثانية: الصناعات الغذائية",
  "title": "الشراب الطبيعي والشراب الصناعي"
 },
 {
  "id": "p4-fm-5",
  "file": "p4-fm.js",
  "unit": "الوحدة الثالثة: الاستدامة في الزراعة",
  "title": "تصميم الحدائق بأنواع مختلفة من النباتات"
 },
 {
  "id": "p4-fm-6",
  "file": "p4-fm.js",
  "unit": "الوحدة الثالثة: الاستدامة في الزراعة",
  "title": "تدوير الخامات لحياة زراعية مستدامة"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "farming"; })[0];
  if (!s) { s = { id: "farming", name: SUBJECTS["farming"].name, icon: SUBJECTS["farming"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/farming"] = LESSONS["p4/farming"] || [];
    var have2 = {};
    LESSONS["p4/farming"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/farming"].push(r); });
  }
})();

/* ===== m1 — علوم بالفرنساوي (Science FR) — ١٢ درس ===== */
(function () {
  SUBJECTS["science_fr"] = SUBJECTS["science_fr"] || { name: "Science (فرنساوي)", icon: "🧪" };
  var rows = [
  { "id": "m1-sc-1-1", "file": "m1-scfr-u1.js", "unit": "Unite 1 : La matiere", "title": "La structure de l'atome" },
  { "id": "m1-sc-1-2", "file": "m1-scfr-u1.js", "unit": "Unite 1 : La matiere", "title": "Le tableau périodique de classification des éléments" },
  { "id": "m1-sc-1-3", "file": "m1-scfr-u1.js", "unit": "Unite 1 : La matiere", "title": "La matière et ses propriétés" },
  { "id": "m1-sc-1-4", "file": "m1-scfr-u1.js", "unit": "Unite 1 : La matiere", "title": "Les liaisons chimiques" },
  { "id": "m1-sc-2-1", "file": "m1-scfr-u2.js", "unit": "Unite 2 : Les champs de forces", "title": "La force électrique" },
  { "id": "m1-sc-2-2", "file": "m1-scfr-u2.js", "unit": "Unite 2 : Les champs de forces", "title": "La force magnétique" },
  { "id": "m1-sc-2-3", "file": "m1-scfr-u2.js", "unit": "Unite 2 : Les champs de forces", "title": "La force gravitationnelle" },
  { "id": "m1-sc-3-1", "file": "m1-scfr-u3.js", "unit": "Unite 3 : Les organismes vivants", "title": "Les cellules et la vie" },
  { "id": "m1-sc-3-2", "file": "m1-scfr-u3.js", "unit": "Unite 3 : Les organismes vivants", "title": "Les caractéristiques générales des organismes vivants" },
  { "id": "m1-sc-3-3", "file": "m1-scfr-u3.js", "unit": "Unite 3 : Les organismes vivants", "title": "Les microbes" },
  { "id": "m1-sc-4-1", "file": "m1-scfr-u4.js", "unit": "Unite 4 : Le systeme (Terre - Soleil - Lune)", "title": "La Terre et le système solaire" },
  { "id": "m1-sc-4-2", "file": "m1-scfr-u4.js", "unit": "Unite 4 : Le systeme (Terre - Soleil - Lune)", "title": "L'éclipse de la Lune" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", ...SUBJECTS.science_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m1/science_fr"] = LESSONS["m1/science_fr"] || [];
    var have2 = {};
    LESSONS["m1/science_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m1/science_fr"].push(r); });
  }
})();

/* ===== p5 — مهارات الزراعة (الترم الأول) ===== */
(function () {
  SUBJECTS["farming"] = SUBJECTS["farming"] || { name: "مهارات الزراعة", icon: "🌱" };
  var rows = [
 {
  "id": "p5-fm-1",
  "file": "p5-fm.js",
  "unit": "الوحدة الأولى: الزراعة المستدامة",
  "title": "الزراعة في حديقة المدرسة"
 },
 {
  "id": "p5-fm-2",
  "file": "p5-fm.js",
  "unit": "الوحدة الأولى: الزراعة المستدامة",
  "title": "إعادة تدوير مخلفات النباتات"
 },
 {
  "id": "p5-fm-3",
  "file": "p5-fm.js",
  "unit": "الوحدة الثانية: الصناعات الغذائية",
  "title": "الشراب المستخلص"
 },
 {
  "id": "p5-fm-4",
  "file": "p5-fm.js",
  "unit": "الوحدة الثانية: الصناعات الغذائية",
  "title": "جولة داخل مصنع شراب الفاكهة"
 },
 {
  "id": "p5-fm-5",
  "file": "p5-fm.js",
  "unit": "الوحدة الثالثة: الألبان",
  "title": "اللبن (مصادر إنتاج اللبن)"
 },
 {
  "id": "p5-fm-6",
  "file": "p5-fm.js",
  "unit": "الوحدة الثالثة: الألبان",
  "title": "المنتجات اللبنية"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "farming"; })[0];
  if (!s) { s = { id: "farming", name: SUBJECTS["farming"].name, icon: SUBJECTS["farming"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/farming"] = LESSONS["p5/farming"] || [];
    var have2 = {};
    LESSONS["p5/farming"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/farming"].push(r); });
  }
})();

/* ===== m2 — علوم بالفرنساوي (Science FR) — ١١ درس ===== */
(function () {
  SUBJECTS["science_fr"] = SUBJECTS["science_fr"] || { name: "Science (فرنساوي)", icon: "🧪" };
  var rows = [
  { "id": "m2-sc-1-1", "file": "m2-scfr-u1.js", "unit": "Unite 1 : La matiere et l'energie", "title": "Les états de la matière" },
  { "id": "m2-sc-1-2", "file": "m2-scfr-u1.js", "unit": "Unite 1 : La matiere et l'energie", "title": "Les changements d'états de la matière" },
  { "id": "m2-sc-1-3", "file": "m2-scfr-u1.js", "unit": "Unite 1 : La matiere et l'energie", "title": "L'énergie interne et la température" },
  { "id": "m2-sc-1-4", "file": "m2-scfr-u1.js", "unit": "Unite 1 : La matiere et l'energie", "title": "Les modes de transfert de la chaleur" },
  { "id": "m2-sc-2-1", "file": "m2-scfr-u2.js", "unit": "Unite 2 : La matiere et les reactions chimiques", "title": "Les réactions chimiques" },
  { "id": "m2-sc-2-2", "file": "m2-scfr-u2.js", "unit": "Unite 2 : La matiere et les reactions chimiques", "title": "L'équation chimique" },
  { "id": "m2-sc-2-3", "file": "m2-scfr-u2.js", "unit": "Unite 2 : La matiere et les reactions chimiques", "title": "La chimie nutritionnelle" },
  { "id": "m2-sc-3-1", "file": "m2-scfr-u3.js", "unit": "Unite 3 : Le flux d'energie dans la photosynthese et la respiration cellulaire", "title": "Le processus de la photosynthèse" },
  { "id": "m2-sc-3-2", "file": "m2-scfr-u3.js", "unit": "Unite 3 : Le flux d'energie dans la photosynthese et la respiration cellulaire", "title": "Le processus de la respiration cellulaire" },
  { "id": "m2-sc-4-1", "file": "m2-scfr-u4.js", "unit": "Unite 4 : Les processus geologiques", "title": "La modification de la surface de la Terre" },
  { "id": "m2-sc-4-2", "file": "m2-scfr-u4.js", "unit": "Unite 4 : Les processus geologiques", "title": "La formation des minéraux et du sol" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m2"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", ...SUBJECTS.science_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m2/science_fr"] = LESSONS["m2/science_fr"] || [];
    var have2 = {};
    LESSONS["m2/science_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m2/science_fr"].push(r); });
  }
})();

/* ===== p6 — مهارات الزراعة (الترم الأول) ===== */
(function () {
  SUBJECTS["farming"] = SUBJECTS["farming"] || { name: "مهارات الزراعة", icon: "🌱" };
  var rows = [
 {
  "id": "p6-fm-1",
  "file": "p6-fm.js",
  "unit": "الوحدة الأولى: نباتات الزينة",
  "title": "زراعة النباتات المزهرة"
 },
 {
  "id": "p6-fm-2",
  "file": "p6-fm.js",
  "unit": "الوحدة الأولى: نباتات الزينة",
  "title": "فن تنسيق الأزهار"
 },
 {
  "id": "p6-fm-3",
  "file": "p6-fm.js",
  "unit": "الوحدة الثانية: الصناعات الغذائية",
  "title": "المربي"
 },
 {
  "id": "p6-fm-4",
  "file": "p6-fm.js",
  "unit": "الوحدة الثالثة: الألبان",
  "title": "اللبن الزبادي المطعم"
 },
 {
  "id": "p6-fm-5",
  "file": "p6-fm.js",
  "unit": "الوحدة الرابعة: الزراعة المستدامة",
  "title": "السياحة الزراعية"
 },
 {
  "id": "p6-fm-6",
  "file": "p6-fm.js",
  "unit": "الوحدة الخامسة: نحل العسل",
  "title": "تربية النحل"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "farming"; })[0];
  if (!s) { s = { id: "farming", name: SUBJECTS["farming"].name, icon: SUBJECTS["farming"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/farming"] = LESSONS["p6/farming"] || [];
    var have2 = {};
    LESSONS["p6/farming"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/farming"].push(r); });
  }
})();

/* ===== p4 — مهارات إدارة الأسرة (الترم الأول) ===== */
(function () {
  SUBJECTS["family"] = SUBJECTS["family"] || { name: "مهارات إدارة الأسرة", icon: "🏠" };
  var rows = [
 {
  "id": "p4-fam-1",
  "file": "p4-fam.js",
  "unit": "الوحدة الأولى: فن ومهارة",
  "title": "أسرتي الصغيرة"
 },
 {
  "id": "p4-fam-2",
  "file": "p4-fam.js",
  "unit": "الوحدة الأولى: فن ومهارة",
  "title": "ميزانيتي"
 },
 {
  "id": "p4-fam-3",
  "file": "p4-fam.js",
  "unit": "الوحدة الأولى: فن ومهارة",
  "title": "إبرة وخيط"
 },
 {
  "id": "p4-fam-4",
  "file": "p4-fam.js",
  "unit": "الوحدة الثانية: مهارة وإبداع",
  "title": "أحافظ على أدواتي"
 },
 {
  "id": "p4-fam-5",
  "file": "p4-fam.js",
  "unit": "الوحدة الثانية: مهارة وإبداع",
  "title": "كيف أحافظ على البيئة؟"
 },
 {
  "id": "p4-fam-6",
  "file": "p4-fam.js",
  "unit": "الوحدة الثانية: مهارة وإبداع",
  "title": "هدايا من صنع يدي"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "family"; })[0];
  if (!s) { s = { id: "family", name: SUBJECTS["family"].name, icon: SUBJECTS["family"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p4/family"] = LESSONS["p4/family"] || [];
    var have2 = {};
    LESSONS["p4/family"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p4/family"].push(r); });
  }
})();

/* ===== p5 — مهارات إدارة الأسرة (الترم الأول) ===== */
(function () {
  SUBJECTS["family"] = SUBJECTS["family"] || { name: "مهارات إدارة الأسرة", icon: "🏠" };
  var rows = [
 {
  "id": "p5-fam-1",
  "file": "p5-fam.js",
  "unit": "الوحدة الأولى: تحدي وإرادة",
  "title": "معًا نستطيع"
 },
 {
  "id": "p5-fam-2",
  "file": "p5-fam.js",
  "unit": "الوحدة الأولى: تحدي وإرادة",
  "title": "مدرستي المنتجة"
 },
 {
  "id": "p5-fam-3",
  "file": "p5-fam.js",
  "unit": "الوحدة الأولى: تحدي وإرادة",
  "title": "الإسعافات الأولية"
 },
 {
  "id": "p5-fam-4",
  "file": "p5-fam.js",
  "unit": "الوحدة الثانية: بيدي أصنع الفرق",
  "title": "تغذية سليمة"
 },
 {
  "id": "p5-fam-5",
  "file": "p5-fam.js",
  "unit": "الوحدة الثانية: بيدي أصنع الفرق",
  "title": "مواردي واحتياجاتي"
 },
 {
  "id": "p5-fam-6",
  "file": "p5-fam.js",
  "unit": "الوحدة الثانية: بيدي أصنع الفرق",
  "title": "إعادة التدوير"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "family"; })[0];
  if (!s) { s = { id: "family", name: SUBJECTS["family"].name, icon: SUBJECTS["family"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p5/family"] = LESSONS["p5/family"] || [];
    var have2 = {};
    LESSONS["p5/family"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p5/family"].push(r); });
  }
})();

/* ===== p6 — مهارات إدارة الأسرة (الترم الأول) ===== */
(function () {
  SUBJECTS["family"] = SUBJECTS["family"] || { name: "مهارات إدارة الأسرة", icon: "🏠" };
  var rows = [
 {
  "id": "p6-fam-1",
  "file": "p6-fam.js",
  "unit": "الوحدة الأولى: بيئتي مسئوليتي",
  "title": "التوفير"
 },
 {
  "id": "p6-fam-2",
  "file": "p6-fam.js",
  "unit": "الوحدة الأولى: بيئتي مسئوليتي",
  "title": "في مطبخي"
 },
 {
  "id": "p6-fam-3",
  "file": "p6-fam.js",
  "unit": "الوحدة الأولى: بيئتي مسئوليتي",
  "title": "أنا مسئول"
 },
 {
  "id": "p6-fam-4",
  "file": "p6-fam.js",
  "unit": "الوحدة الثانية: تراث مجتمعنا",
  "title": "عاداتي وتقاليدي"
 },
 {
  "id": "p6-fam-5",
  "file": "p6-fam.js",
  "unit": "الوحدة الثانية: تراث مجتمعنا",
  "title": "استثمر وقتك"
 },
 {
  "id": "p6-fam-6",
  "file": "p6-fam.js",
  "unit": "الوحدة الثانية: تراث مجتمعنا",
  "title": "الرائد الصغير"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "family"; })[0];
  if (!s) { s = { id: "family", name: SUBJECTS["family"].name, icon: SUBJECTS["family"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/family"] = LESSONS["p6/family"] || [];
    var have2 = {};
    LESSONS["p6/family"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/family"].push(r); });
  }
})();

/* ===== m3 — علوم بالفرنساوي (Science FR) — ١٠ دروس ===== */
(function () {
  SUBJECTS["science_fr"] = SUBJECTS["science_fr"] || { name: "Science (فرنساوي)", icon: "🧪" };
  var rows = [
  { "id": "m3-sc-1-1", "file": "m3-scfr-u1.js", "unit": "Unite 1 : Les reactions chimiques et leur effet sur l'environnement", "title": "Les types de réactions chimiques" },
  { "id": "m3-sc-1-2", "file": "m3-scfr-u1.js", "unit": "Unite 1 : Les reactions chimiques et leur effet sur l'environnement", "title": "Les réactions de combustion et la pollution environnementale" },
  { "id": "m3-sc-1-3", "file": "m3-scfr-u1.js", "unit": "Unite 1 : Les reactions chimiques et leur effet sur l'environnement", "title": "Le tabagisme et ses risques" },
  { "id": "m3-sc-2-1", "file": "m3-scfr-u2.js", "unit": "Unite 2 : L'electricite et le magnetisme", "title": "Le courant électrique" },
  { "id": "m3-sc-2-2", "file": "m3-scfr-u2.js", "unit": "Unite 2 : L'electricite et le magnetisme", "title": "Les circuits électriques" },
  { "id": "m3-sc-2-3", "file": "m3-scfr-u2.js", "unit": "Unite 2 : L'electricite et le magnetisme", "title": "Les forces électriques et magnétiques" },
  { "id": "m3-sc-3-1", "file": "m3-scfr-u3.js", "unit": "Unite 3 : La variation des caracteres chez les organismes vivants", "title": "L'hérédité et la variation des caractères" },
  { "id": "m3-sc-3-2", "file": "m3-scfr-u3.js", "unit": "Unite 3 : La variation des caracteres chez les organismes vivants", "title": "La sélection naturelle et la sélection artificielle" },
  { "id": "m3-sc-4-1", "file": "m3-scfr-u4.js", "unit": "Unite 4 : La datation de la Terre", "title": "Les archives fossiles" },
  { "id": "m3-sc-4-2", "file": "m3-scfr-u4.js", "unit": "Unite 4 : La datation de la Terre", "title": "Le temps géologique" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", ...SUBJECTS.science_fr, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["m3/science_fr"] = LESSONS["m3/science_fr"] || [];
    var have2 = {};
    LESSONS["m3/science_fr"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["m3/science_fr"].push(r); });
  }
})();

/* ===== p6 — الإعلام التربوي (الترم الأول) ===== */
(function () {
  SUBJECTS["media"] = SUBJECTS["media"] || { name: "الإعلام التربوي", icon: "📺" };
  var rows = [
 {
  "id": "p6-em-1",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "استطلاع الرأي"
 },
 {
  "id": "p6-em-2",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "القصة الإنسانية"
 },
 {
  "id": "p6-em-3",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "الاستطلاع المصور (Vox Pop)"
 },
 {
  "id": "p6-em-4",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "تصميم الغلاف"
 },
 {
  "id": "p6-em-5",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "صحافة الهاتف (MoJo)"
 },
 {
  "id": "p6-em-6",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "الإنفوجرافيك"
 },
 {
  "id": "p6-em-7",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "التعليق الصوتي (Voice Over)"
 },
 {
  "id": "p6-em-8",
  "file": "p6-em.js",
  "unit": "الوحدة الأولى: فنون التحرير المتقدمة",
  "title": "النشرة البريدية (Newsletter)"
 },
 {
  "id": "p6-em-9",
  "file": "p6-em.js",
  "unit": "الوحدة الثانية: التربية الإعلامية",
  "title": "خوارزميات الشاشة"
 },
 {
  "id": "p6-em-10",
  "file": "p6-em.js",
  "unit": "الوحدة الثانية: التربية الإعلامية",
  "title": "فخ التصيد"
 },
 {
  "id": "p6-em-11",
  "file": "p6-em.js",
  "unit": "الوحدة الثانية: التربية الإعلامية",
  "title": "الانحياز والحيادية"
 },
 {
  "id": "p6-em-12",
  "file": "p6-em.js",
  "unit": "الوحدة الثانية: التربية الإعلامية",
  "title": "رخص النشر (مسك الختام)"
 }
];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p6"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "media"; })[0];
  if (!s) { s = { id: "media", name: SUBJECTS["media"].name, icon: SUBJECTS["media"].icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p6/media"] = LESSONS["p6/media"] || [];
    var have2 = {};
    LESSONS["p6/media"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p6/media"].push(r); });
  }
})();

/* ===== p1 — اكتشف (٦ دروس) ===== */
(function () {
  var rows = [
  { "id": "p1-dis-1", "file": "p1-dis-u1.js", "unit": "المحور الأول: من أكون؟", "title": "من أكون؟ — صورتي وعائلتي وحواسي" },
  { "id": "p1-dis-2", "file": "p1-dis-u1.js", "unit": "المحور الأول: من أكون؟", "title": "مجتمعنا والبيئة من حولنا" },
  { "id": "p1-dis-3", "file": "p1-dis-u1.js", "unit": "المحور الأول: من أكون؟", "title": "تجول في البيئة" },
  { "id": "p1-dis-4", "file": "p1-dis-u2.js", "unit": "المحور الثاني: العالم من حولي", "title": "الغذاء والاحتفالات في العالم من حولنا" },
  { "id": "p1-dis-5", "file": "p1-dis-u3.js", "unit": "المحور الثالث: كيف يعمل العالم؟", "title": "كيف تُصنع المنتجات وكيف يقوم الناس بالأعمال" },
  { "id": "p1-dis-6", "file": "p1-dis-u4.js", "unit": "المحور الرابع: التواصل", "title": "التسوق والتواصل: الأرقام والفن" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p1"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "discovery"; })[0];
  if (!s) { s = { id: "discovery", ...SUBJECTS.discovery, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p1/discovery"] = LESSONS["p1/discovery"] || [];
    var have2 = {};
    LESSONS["p1/discovery"].forEach(function (l) { have2[l.id] = 1; });
    rows.forEach(function (r) { if (!have2[r.id]) LESSONS["p1/discovery"].push(r); });
  }
})();

/* ===== p2 - اكتشف (كتاب كامل، الصف الثاني الابتدائي — الترم الأول) =====
   يُضاف في نهاية content/catalog.js. الملفات المطلوبة في content/lessons/:
   p2-dis-u1.js, p2-dis-u2.js
   ويرفع BUILD في أول الملف لرقم جديد عشان المتصفح يحمّل النسخة الجديدة.
   ملاحظة: المصدر إصدار ٢٠٢٥-٢٠٢٦ (provisional) — الترم الأول فقط. */
(function () {
  var rows = [
  { id: "p2-dis-1", file: "p2-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "يوم في حياتي" },
  { id: "p2-dis-2", file: "p2-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "أعتني بنفسي" },
  { id: "p2-dis-3", file: "p2-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "عندما أكبر" },
  { id: "p2-dis-4", file: "p2-dis-u2.js", unit: "المحور الثاني: العالم من حولي", title: "ماذا ترى في السماء ليلاً؟ وأساعد بيئتي الطبيعية" },
  { id: "p2-dis-5", file: "p2-dis-u2.js", unit: "المحور الثاني: العالم من حولي", title: "تصميمات تذكارية" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p2"; })[0];
  if (!g) return;
  if (!SUBJECTS.discovery) { SUBJECTS.discovery = { name: "اكتشف", icon: "🔍" }; }
  var s = g.subjects.filter(function (x) { return x.id === "discovery"; })[0];
  if (!s) { s = { id: "discovery", ...SUBJECTS.discovery, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p2/discovery"] = rows.slice();
  }
})();

/* ===== p3 - اكتشف (كتاب كامل، الصف الثالث الابتدائي — الترم الأول) =====
   يُضاف في نهاية content/catalog.js. الملفات المطلوبة في content/lessons/:
   p3-dis-u1.js, p3-dis-u2.js
   ويرفع BUILD في أول الملف لرقم جديد عشان المتصفح يحمّل النسخة الجديدة.
   ملاحظة: المصدر إصدار ٢٠٢٥-٢٠٢٦ (provisional) — الترم الأول فقط. */
(function () {
  var rows = [
  { id: "p3-dis-1", file: "p3-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "تنمية مهاراتي" },
  { id: "p3-dis-2", file: "p3-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "الحفاظ على صحة الجسم" },
  { id: "p3-dis-3", file: "p3-dis-u1.js", unit: "المحور الأول: من أكون؟", title: "الجسم السليم والطعام الصحي" },
  { id: "p3-dis-4", file: "p3-dis-u2.js", unit: "المحور الثاني: العالم من حولي", title: "آثار التغيرات البيئية" },
  { id: "p3-dis-5", file: "p3-dis-u2.js", unit: "المحور الثاني: العالم من حولي", title: "المياه على كوكبنا ومساهمتي نحو بيتي" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p3"; })[0];
  if (!g) return;
  if (!SUBJECTS.discovery) { SUBJECTS.discovery = { name: "اكتشف", icon: "🔍" }; }
  var s = g.subjects.filter(function (x) { return x.id === "discovery"; })[0];
  if (!s) { s = { id: "discovery", ...SUBJECTS.discovery, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["p3/discovery"] = rows.slice();
  }
})();

/* ===== s3 - تكنولوجيا المعلومات (الصف الثالث الثانوي) — الوحدة 2: مشروعات محاكاة البوابات المنطقية =====
   يُضاف في نهاية content/catalog.js. الملفات المطلوبة في content/lessons/:
   s3-ict-2-1.js, s3-ict-2-2.js, s3-ict-2-3.js, s3-ict-2-4.js
   المصدر: ICT_EN_Sec3.pdf (إصدار ٢٠٢٦-٢٠٢٧) — نسخة الوحدة الثانية العربية غير منشورة، فالأسئلة إنجليزي بمصطلحات الكتاب والشرح عربي (provisional).
   البلوك idempotent: بيضيف بس الدروس الناقصة، ومش بيلمس الوحدة الأولى. */
(function () {
  var rows = [
  { id: "s3-ict-2-1", file: "s3-ict-2-1.js", unit: "الوحدة ٢: مشروعات محاكاة البوابات المنطقية", title: "The logic gates & the logic AND gate" },
  { id: "s3-ict-2-2", file: "s3-ict-2-2.js", unit: "الوحدة ٢: مشروعات محاكاة البوابات المنطقية", title: "Producing a project of the logic AND gate simulation (VB.NET & PHP)" },
  { id: "s3-ict-2-3", file: "s3-ict-2-3.js", unit: "الوحدة ٢: مشروعات محاكاة البوابات المنطقية", title: "The logic OR gate and its projects (VB.NET & PHP)" },
  { id: "s3-ict-2-4", file: "s3-ict-2-4.js", unit: "الوحدة ٢: مشروعات محاكاة البوابات المنطقية", title: "The logic NOT gate, its projects & employing gates in life decisions" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s3"; })[0];
  if (!g) return;
  var s = g.subjects.filter(function (x) { return x.id === "ict"; })[0];
  if (!s) { s = { id: "ict", name: "تكنولوجيا المعلومات", icon: "💻", lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") {
    LESSONS["s3/ict"] = s.lessons.slice();
  }
})();

/* ===== p5 - علوم بالفرنساوي (Science) — Chapitre 1 : Les os et les muscles ===== */
(function () {
  var rows = [
  { id: "p5-sfr-1-1", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "Les os et les muscles" },
  { id: "p5-sfr-1-2", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "La structure des os" },
  { id: "p5-sfr-1-3", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "Le squelette complet du corps" },
  { id: "p5-sfr-1-4", file: "p5-sfr-u1.js", unit: "Chapitre 1 : Les os et les muscles", title: "Le corps des animaux" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p5"; })[0];
  if (!g) return;
  if (!SUBJECTS.science_fr) { SUBJECTS.science_fr = { name: "Science (فرنساوي)", icon: "🧪" }; }
  var s = g.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", name: SUBJECTS.science_fr.name, icon: SUBJECTS.science_fr.icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") { LESSONS["p5/science_fr"] = s.lessons.slice(); }
})();

/* ===== p4 - علوم بالفرنساوي (Science) — Chapitre 1 : La nature qui nous entoure ===== */
(function () {
  var rows = [
  { id: "p4-sfr-1-1", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Cherchons les êtres vivants" },
  { id: "p4-sfr-1-2", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Comment observe-t-on ?" },
  { id: "p4-sfr-1-3", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Couleurs et formes des êtres vivants" },
  { id: "p4-sfr-1-4", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Des lieux différents, des êtres vivants différents" },
  { id: "p4-sfr-1-5", file: "p4-sfr-u1.js", unit: "Chapitre 1 : La nature qui nous entoure", title: "Les êtres vivants désertiques" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "p4"; })[0];
  if (!g) return;
  if (!SUBJECTS.science_fr) { SUBJECTS.science_fr = { name: "Science (فرنساوي)", icon: "🧪" }; }
  var s = g.subjects.filter(function (x) { return x.id === "science_fr"; })[0];
  if (!s) { s = { id: "science_fr", name: SUBJECTS.science_fr.name, icon: SUBJECTS.science_fr.icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") { LESSONS["p4/science_fr"] = s.lessons.slice(); }
})();

/* ===== s3 - اللغة الإيطالية (الصف الثالث الثانوي) — Progetto italiano Junior 3، Unità 1-6 ===== */
(function () {
  var rows = [
  { id: "s3-it-1", file: "s3-it-1.js", unit: "Unità 1 – Progetti… extrascolastici", title: "Unità 1 – Progetti… extrascolastici" },
  { id: "s3-it-2", file: "s3-it-2.js", unit: "Unità 2 – Saremo tutti delle stelle!", title: "Unità 2 – Saremo tutti delle stelle!" },
  { id: "s3-it-3", file: "s3-it-3.js", unit: "Unità 3 – Ambiente ed ecologia", title: "Unità 3 – Ambiente ed ecologia" },
  { id: "s3-it-4", file: "s3-it-4.js", unit: "Unità 4 – L'ho sentita!", title: "Unità 4 – L'ho sentita!" },
  { id: "s3-it-5", file: "s3-it-5.js", unit: "Unità 5 – Facciamo spese", title: "Unità 5 – Facciamo spese" },
  { id: "s3-it-6", file: "s3-it-6.js", unit: "Unità 6 – Che numero porti?", title: "Unità 6 – Che numero porti?" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s3"; })[0];
  if (!g) return;
  if (!SUBJECTS.italian) { SUBJECTS.italian = { name: "اللغة الإيطالية", icon: "🇮🇹" }; }
  var s = g.subjects.filter(function (x) { return x.id === "italian"; })[0];
  if (!s) { s = { id: "italian", name: SUBJECTS.italian.name, icon: SUBJECTS.italian.icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") { LESSONS["s3/italian"] = s.lessons.slice(); }
})();


/* ===== s3 - النحو (الصف الثالث الثانوي) — ١٥٧ درسًا ===== */
(function () {
  var rows = [
  { id: "s3-nahw-1-1", file: "s3-nahw-1-1.js", unit: "الوحدة ١: الكلام المفيد وأجزاؤه وأقسام الكلمة", title: "الكلام المفيد وأجزاؤه وأقسام الكلمة" },
  { id: "s3-nahw-2-1", file: "s3-nahw-2-1.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)" },
  { id: "s3-nahw-2-2", file: "s3-nahw-2-2.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الاسم من حيث العدد (المفرد والمثنى وجمع المذكر السالم)" },
  { id: "s3-nahw-2-3", file: "s3-nahw-2-3.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "جمع المؤنث السالم والجمع بالألف والتاء المزيدتين" },
  { id: "s3-nahw-2-4", file: "s3-nahw-2-4.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "جمع التكسير وصيغة منتهى الجموع" },
  { id: "s3-nahw-2-5", file: "s3-nahw-2-5.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الاسم من حيث التعيين (النكرة والمعرفة والضمائر)" },
  { id: "s3-nahw-2-6", file: "s3-nahw-2-6.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الضمائر البارزة المنفصلة والمتصلة" },
  { id: "s3-nahw-2-7", file: "s3-nahw-2-7.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الضمير المستتر وجوبًا وجوازًا وملاحظات الضمائر" },
  { id: "s3-nahw-2-8", file: "s3-nahw-2-8.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "العلم وأنواعه" },
  { id: "s3-nahw-2-9", file: "s3-nahw-2-9.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "أسماء الإشارة" },
  { id: "s3-nahw-2-10", file: "s3-nahw-2-10.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الأسماء الموصولة" },
  { id: "s3-nahw-2-11", file: "s3-nahw-2-11.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "المعرّف بأل" },
  { id: "s3-nahw-2-12", file: "s3-nahw-2-12.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "المعرّف بالإضافة" },
  { id: "s3-nahw-2-13", file: "s3-nahw-2-13.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الاسم المقصور" },
  { id: "s3-nahw-2-14", file: "s3-nahw-2-14.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "تثنية المقصور وجمعه جمعًا سالمًا" },
  { id: "s3-nahw-2-15", file: "s3-nahw-2-15.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الاسم المنقوص" },
  { id: "s3-nahw-2-16", file: "s3-nahw-2-16.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "الاسم الممدود وتثنيته وجمعه" },
  { id: "s3-nahw-2-17", file: "s3-nahw-2-17.js", unit: "الوحدة ٢: الاسم وأقسامه (المذكر والمؤنث وعلامات التأنيث)", title: "تثنية المنقوص وجمعه جمع مذكر سالمًا" },
  { id: "s3-nahw-3-1", file: "s3-nahw-3-1.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "أقسام الفعل من حيث الزمن" },
  { id: "s3-nahw-3-2", file: "s3-nahw-3-2.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "الفعل الصحيح والفعل المعتل" },
  { id: "s3-nahw-3-3", file: "s3-nahw-3-3.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "الفعل الجامد والمتصرف" },
  { id: "s3-nahw-3-4", file: "s3-nahw-3-4.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "الفعل اللازم والفعل المتعدي" },
  { id: "s3-nahw-3-5", file: "s3-nahw-3-5.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "الفعل المجرد والمزيد" },
  { id: "s3-nahw-3-6", file: "s3-nahw-3-6.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "المزيد بثلاثة أحرف ومزيد الرباعي" },
  { id: "s3-nahw-3-7", file: "s3-nahw-3-7.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "اسم الفعل وأقسامه" },
  { id: "s3-nahw-3-8", file: "s3-nahw-3-8.js", unit: "الوحدة ٣: أقسام الفعل من حيث الزمن", title: "ملاحظات أسماء الأفعال وعملها" },
  { id: "s3-nahw-4-1", file: "s3-nahw-4-1.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "المعرب والمبنى من الأسماء" },
  { id: "s3-nahw-4-2", file: "s3-nahw-4-2.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "العلامات الأصلية والفرعية في إعراب الأسماء" },
  { id: "s3-nahw-4-3", file: "s3-nahw-4-3.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "ملاحظات عن المعرب والمبني" },
  { id: "s3-nahw-4-4", file: "s3-nahw-4-4.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "إعراب المثنى" },
  { id: "s3-nahw-4-5", file: "s3-nahw-4-5.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الملحق بالمثنى (اثنان واثنتان وكلا وكلتا)" },
  { id: "s3-nahw-4-6", file: "s3-nahw-4-6.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الأعلام على صورة المثنى وجمع المذكر السالم" },
  { id: "s3-nahw-4-7", file: "s3-nahw-4-7.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الملحق بجمع المذكر السالم" },
  { id: "s3-nahw-4-8", file: "s3-nahw-4-8.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "ملاحظات جمع المذكر السالم" },
  { id: "s3-nahw-4-9", file: "s3-nahw-4-9.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "أسماء على صورة جمع المذكر السالم" },
  { id: "s3-nahw-4-10", file: "s3-nahw-4-10.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "جمع المؤنث السالم وما يُجمع هذا الجمع" },
  { id: "s3-nahw-4-11", file: "s3-nahw-4-11.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "إعراب جمع المؤنث السالم والملحق به" },
  { id: "s3-nahw-4-12", file: "s3-nahw-4-12.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "ملحوظتان في جمع المؤنث السالم" },
  { id: "s3-nahw-4-13", file: "s3-nahw-4-13.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الأسماء الخمسة وإعرابها" },
  { id: "s3-nahw-4-14", file: "s3-nahw-4-14.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "شروط إعراب الأسماء الخمسة" },
  { id: "s3-nahw-4-15", file: "s3-nahw-4-15.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "ملحوظات عن الأسماء الخمسة" },
  { id: "s3-nahw-4-16", file: "s3-nahw-4-16.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "التنوين والمصروف والممنوع من الصرف" },
  { id: "s3-nahw-4-17", file: "s3-nahw-4-17.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "أسباب منع الصرف — السبب الواحد" },
  { id: "s3-nahw-4-18", file: "s3-nahw-4-18.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الممنوع لسببين — العلم" },
  { id: "s3-nahw-4-19", file: "s3-nahw-4-19.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الممنوع لسببين — الصفة" },
  { id: "s3-nahw-4-20", file: "s3-nahw-4-20.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "إعراب الممنوع من الصرف" },
  { id: "s3-nahw-4-21", file: "s3-nahw-4-21.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "المعرب والمبني من الأفعال" },
  { id: "s3-nahw-4-22", file: "s3-nahw-4-22.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "نصب الفعل المضارع وأدواته" },
  { id: "s3-nahw-4-23", file: "s3-nahw-4-23.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "علامات نصب الفعل المضارع" },
  { id: "s3-nahw-4-24", file: "s3-nahw-4-24.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "جزم الفعل المضارع وأدواته" },
  { id: "s3-nahw-4-25", file: "s3-nahw-4-25.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "أدوات تجزم فعلين وجواب الطلب" },
  { id: "s3-nahw-4-26", file: "s3-nahw-4-26.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "بناء الفعل الماضي" },
  { id: "s3-nahw-4-27", file: "s3-nahw-4-27.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "بناء فعل الأمر" },
  { id: "s3-nahw-4-28", file: "s3-nahw-4-28.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "بناء الفعل المضارع" },
  { id: "s3-nahw-4-29", file: "s3-nahw-4-29.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "توكيد الفعل المضارع بالنون" },
  { id: "s3-nahw-4-30", file: "s3-nahw-4-30.js", unit: "الوحدة ٤: المعرب والمبنى من الأسماء", title: "الأفعال الخمسة وإعرابها" },
  { id: "s3-nahw-5-1", file: "s3-nahw-5-1.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "مرفوعات الأسماء والمبتدأ والخبر" },
  { id: "s3-nahw-5-2", file: "s3-nahw-5-2.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "أنواع الخبر" },
  { id: "s3-nahw-5-3", file: "s3-nahw-5-3.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "تعدد الخبر وتقديم الخبر على المبتدأ" },
  { id: "s3-nahw-5-4", file: "s3-nahw-5-4.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "تقديم الخبر وحذف أحد الركنين جوازًا" },
  { id: "s3-nahw-5-5", file: "s3-nahw-5-5.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "حذف الخبر وجوبًا" },
  { id: "s3-nahw-5-6", file: "s3-nahw-5-6.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نماذج إعرابية في المبتدأ والخبر" },
  { id: "s3-nahw-5-7", file: "s3-nahw-5-7.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نماذج إعرابية تكميلية" },
  { id: "s3-nahw-5-8", file: "s3-nahw-5-8.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "كان وأخواتها وعملها ومعانيها" },
  { id: "s3-nahw-5-9", file: "s3-nahw-5-9.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "أنواع خبر كان وأخواتها" },
  { id: "s3-nahw-5-10", file: "s3-nahw-5-10.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "تقدم خبر كان وأخواتها على اسمها" },
  { id: "s3-nahw-5-11", file: "s3-nahw-5-11.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "الأفعال التامة من كان وأخواتها" },
  { id: "s3-nahw-5-12", file: "s3-nahw-5-12.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "أفعال المقاربة والرجاء والشروع" },
  { id: "s3-nahw-5-13", file: "s3-nahw-5-13.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نماذج إعرابية لأفعال كان وأخواتها" },
  { id: "s3-nahw-5-14", file: "s3-nahw-5-14.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "إن وأخواتها: عملها ومعانيها" },
  { id: "s3-nahw-5-15", file: "s3-nahw-5-15.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "أنواع خبر إن وأخواتها" },
  { id: "s3-nahw-5-16", file: "s3-nahw-5-16.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "تقديم خبر إن وأخواتها على اسمها" },
  { id: "s3-nahw-5-17", file: "s3-nahw-5-17.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "اتصال (ما) الكافة بإن وأخواتها" },
  { id: "s3-nahw-5-18", file: "s3-nahw-5-18.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "فتح همزة إن وكسرها" },
  { id: "s3-nahw-5-19", file: "s3-nahw-5-19.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "لا النافية للجنس" },
  { id: "s3-nahw-5-20", file: "s3-nahw-5-20.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نماذج إعرابية لإن وأخواتها" },
  { id: "s3-nahw-5-21", file: "s3-nahw-5-21.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نماذج إعرابية تكميلية لإن وأخواتها" },
  { id: "s3-nahw-5-22", file: "s3-nahw-5-22.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نماذج إعرابية لـ(لا) النافية للجنس" },
  { id: "s3-nahw-5-23", file: "s3-nahw-5-23.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "الفاعل" },
  { id: "s3-nahw-5-24", file: "s3-nahw-5-24.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "نائب الفاعل وتغييرات الفعل معه" },
  { id: "s3-nahw-5-25", file: "s3-nahw-5-25.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "أحكام نائب الفاعل" },
  { id: "s3-nahw-5-26", file: "s3-nahw-5-26.js", unit: "الوحدة ٥: مرفوعات الأسماء والمبتدأ والخبر", title: "تأنيث الفعل مع الفاعل ونائبه" },
  { id: "s3-nahw-6-1", file: "s3-nahw-6-1.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "منصوبات الأسماء والمفعول به" },
  { id: "s3-nahw-6-2", file: "s3-nahw-6-2.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "الأفعال المتعدية وتعدد المفاعيل" },
  { id: "s3-nahw-6-3", file: "s3-nahw-6-3.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "تقدم المفعول به وحذف الفعل" },
  { id: "s3-nahw-6-4", file: "s3-nahw-6-4.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "المفعول المطلق وما ينوب عنه" },
  { id: "s3-nahw-6-5", file: "s3-nahw-6-5.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "المفعول لأجله" },
  { id: "s3-nahw-6-6", file: "s3-nahw-6-6.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "المفعول معه" },
  { id: "s3-nahw-6-7", file: "s3-nahw-6-7.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "ظرفا الزمان والمكان" },
  { id: "s3-nahw-6-8", file: "s3-nahw-6-8.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "الظرف المتصرف وغير المتصرف والمحدود وغير المحدود" },
  { id: "s3-nahw-6-9", file: "s3-nahw-6-9.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "ظرف المكان غير المحدود وأحكام الظروف" },
  { id: "s3-nahw-6-10", file: "s3-nahw-6-10.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "نماذج إعرابية على المنصوبات" },
  { id: "s3-nahw-6-11", file: "s3-nahw-6-11.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "الحال وأنواعها" },
  { id: "s3-nahw-6-12", file: "s3-nahw-6-12.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "أحكام الحال وتعددها وتقدمها" },
  { id: "s3-nahw-6-13", file: "s3-nahw-6-13.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "الاستثناء وأدواته والمستثنى بإلا" },
  { id: "s3-nahw-6-14", file: "s3-nahw-6-14.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "المستثنى بغير وسوى" },
  { id: "s3-nahw-6-15", file: "s3-nahw-6-15.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "المستثنى بخلا وعدا وحاشا" },
  { id: "s3-nahw-6-16", file: "s3-nahw-6-16.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "المنادى وأدواته وأنواعه وإعرابه" },
  { id: "s3-nahw-6-17", file: "s3-nahw-6-17.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "نداء ما فيه أل وحذف حرف النداء والمنادى المضاف إلى ياء المتكلم" },
  { id: "s3-nahw-6-18", file: "s3-nahw-6-18.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "أساليب النداء: التعجبي والاستغاثة والندبة" },
  { id: "s3-nahw-6-19", file: "s3-nahw-6-19.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "التمييز الملفوظ والملحوظ" },
  { id: "s3-nahw-6-20", file: "s3-nahw-6-20.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "تمييز العدد وتذكير العدد وتأنيثه" },
  { id: "s3-nahw-6-21", file: "s3-nahw-6-21.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "إعراب العدد وبناؤه وقراءته وتعريفه بأل وصوغه على فاعل" },
  { id: "s3-nahw-6-22", file: "s3-nahw-6-22.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "كنايات العدد وكم الاستفهامية والخبرية" },
  { id: "s3-nahw-6-23", file: "s3-nahw-6-23.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "كأين وكذا وبضع ونيف" },
  { id: "s3-nahw-6-24", file: "s3-nahw-6-24.js", unit: "الوحدة ٦: منصوبات الأسماء والمفعول به", title: "نموذج إعراب على المنصوبات والعدد" },
  { id: "s3-nahw-7-1", file: "s3-nahw-7-1.js", unit: "الوحدة ٧: مجرورات الأسماء والمجرور بحرف الجر", title: "مجرورات الأسماء والمجرور بحرف الجر" },
  { id: "s3-nahw-7-2", file: "s3-nahw-7-2.js", unit: "الوحدة ٧: مجرورات الأسماء والمجرور بحرف الجر", title: "معاني في والباء والكاف واللام" },
  { id: "s3-nahw-7-3", file: "s3-nahw-7-3.js", unit: "الوحدة ٧: مجرورات الأسماء والمجرور بحرف الجر", title: "حتى وواو القسم وتاء القسم ورب ومذ ومنذ" },
  { id: "s3-nahw-7-4", file: "s3-nahw-7-4.js", unit: "الوحدة ٧: مجرورات الأسماء والمجرور بحرف الجر", title: "حروف الجر الأصلية والزائدة" },
  { id: "s3-nahw-7-5", file: "s3-nahw-7-5.js", unit: "الوحدة ٧: مجرورات الأسماء والمجرور بحرف الجر", title: "ما الكافة بعد من وعن والباء وربما وواو رب" },
  { id: "s3-nahw-7-6", file: "s3-nahw-7-6.js", unit: "الوحدة ٧: مجرورات الأسماء والمجرور بحرف الجر", title: "المجرور بالإضافة وما يحذف للإضافة" },
  { id: "s3-nahw-8-1", file: "s3-nahw-8-1.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "التوابع والنعت الحقيقي وأنواعه" },
  { id: "s3-nahw-8-2", file: "s3-nahw-8-2.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "ما يتبعه النعت الحقيقي وشروط الجملة وشبه الجملة" },
  { id: "s3-nahw-8-3", file: "s3-nahw-8-3.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "النعت السببي وتعدد النعت" },
  { id: "s3-nahw-8-4", file: "s3-nahw-8-4.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "العطف وتعريفه وحروفه ومعانيها" },
  { id: "s3-nahw-8-5", file: "s3-nahw-8-5.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "لكن وبل وحتى وأم وأحكام المعطوف" },
  { id: "s3-nahw-8-6", file: "s3-nahw-8-6.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "العطف على الضمير" },
  { id: "s3-nahw-8-7", file: "s3-nahw-8-7.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "التوكيد اللفظي والمعنوي وألفاظه وشروطه" },
  { id: "s3-nahw-8-8", file: "s3-nahw-8-8.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "كلا وكلتا وأجمع وتوكيد الضمير" },
  { id: "s3-nahw-8-9", file: "s3-nahw-8-9.js", unit: "الوحدة ٨: التوابع والنعت الحقيقي وأنواعه", title: "البدل وأنواعه" },
  { id: "s3-nahw-9-1", file: "s3-nahw-9-1.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أسلوب الشرط وأدواته الجازمة" },
  { id: "s3-nahw-9-2", file: "s3-nahw-9-2.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أدوات الشرط غير الجازمة: لو ولولا وإذا وكلما ولما" },
  { id: "s3-nahw-9-3", file: "s3-nahw-9-3.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "اقتران جواب الشرط بالفاء ونماذج إعرابية" },
  { id: "s3-nahw-9-4", file: "s3-nahw-9-4.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أسلوب القسم وأجزاؤه وأحوال جوابه" },
  { id: "s3-nahw-9-5", file: "s3-nahw-9-5.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أسلوب المدح والذم: نعم وبئس" },
  { id: "s3-nahw-9-6", file: "s3-nahw-9-6.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "حبذا ولا حبذا وأسلوب التعجب وصيغتاه" },
  { id: "s3-nahw-9-7", file: "s3-nahw-9-7.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "شروط التعجب بالصيغتين والصيغ غير المباشرة والسماعية" },
  { id: "s3-nahw-9-8", file: "s3-nahw-9-8.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أسلوب الإغراء والتحذير وصورهما وإعرابهما" },
  { id: "s3-nahw-9-9", file: "s3-nahw-9-9.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أسلوب الاختصاص وإعراب المختص" },
  { id: "s3-nahw-9-10", file: "s3-nahw-9-10.js", unit: "الوحدة ٩: أسلوب الشرط وأدواته الجازمة", title: "أسلوب الاستفهام وأدواته" },
  { id: "s3-nahw-10-1", file: "s3-nahw-10-1.js", unit: "الوحدة ١٠: الجمل التي لها محل من الإعراب", title: "الجمل التي لها محل من الإعراب" },
  { id: "s3-nahw-10-2", file: "s3-nahw-10-2.js", unit: "الوحدة ١٠: الجمل التي لها محل من الإعراب", title: "الجمل التي لا محل لها من الإعراب والجمل التابعة" },
  { id: "s3-nahw-10-3", file: "s3-nahw-10-3.js", unit: "الوحدة ١٠: الجمل التي لها محل من الإعراب", title: "الجملة الاعتراضية والمفسرة والتابعة لجملة لا محل لها" },
  { id: "s3-nahw-11-1", file: "s3-nahw-11-1.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "الميزان الصرفي وطريقة الوزن" },
  { id: "s3-nahw-11-2", file: "s3-nahw-11-2.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "المعجم اللغوي والكشف فيه" },
  { id: "s3-nahw-11-3", file: "s3-nahw-11-3.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "إسناد الفعل الصحيح السالم والمهموز إلى الضمائر" },
  { id: "s3-nahw-11-4", file: "s3-nahw-11-4.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "إسناد الفعل المضعف والمثال إلى الضمائر" },
  { id: "s3-nahw-11-5", file: "s3-nahw-11-5.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "إسناد الأجوف والماضي الناقص إلى الضمائر" },
  { id: "s3-nahw-11-6", file: "s3-nahw-11-6.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "إسناد المضارع والأمر الناقص إلى الضمائر" },
  { id: "s3-nahw-11-7", file: "s3-nahw-11-7.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "المصدر وصوغه من الثلاثي وغيره" },
  { id: "s3-nahw-11-8", file: "s3-nahw-11-8.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "عمل المصدر والمصدر الميمي" },
  { id: "s3-nahw-11-9", file: "s3-nahw-11-9.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "اسم المرة واسم الهيئة والمصدر الصناعي" },
  { id: "s3-nahw-11-10", file: "s3-nahw-11-10.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "المصدر الصريح والمصدر المؤول" },
  { id: "s3-nahw-11-11", file: "s3-nahw-11-11.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "اسم الفاعل وصوغه وعمله" },
  { id: "s3-nahw-11-12", file: "s3-nahw-11-12.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "صيغ المبالغة وعملها" },
  { id: "s3-nahw-11-13", file: "s3-nahw-11-13.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "اسم المفعول وصوغه وعمله" },
  { id: "s3-nahw-11-14", file: "s3-nahw-11-14.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "الصفة المشبهة وصوغها" },
  { id: "s3-nahw-11-15", file: "s3-nahw-11-15.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "عمل الصفة المشبهة وبقية أوزانها" },
  { id: "s3-nahw-11-16", file: "s3-nahw-11-16.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "اسم التفضيل وصوغه" },
  { id: "s3-nahw-11-17", file: "s3-nahw-11-17.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "استعمالات اسم التفضيل" },
  { id: "s3-nahw-11-18", file: "s3-nahw-11-18.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "اسم الزمان واسم المكان" },
  { id: "s3-nahw-11-19", file: "s3-nahw-11-19.js", unit: "الوحدة ١١: الميزان الصرفي وطريقة الوزن", title: "اسم الآلة" },
  { id: "s3-nahw-12-1", file: "s3-nahw-12-1.js", unit: "الوحدة ١٢: همزة الوصل ومواضعها", title: "همزة الوصل ومواضعها" },
  { id: "s3-nahw-12-2", file: "s3-nahw-12-2.js", unit: "الوحدة ١٢: همزة الوصل ومواضعها", title: "همزة القطع ومواضعها" },
  { id: "s3-nahw-13-1", file: "s3-nahw-13-1.js", unit: "الوحدة ١٣: علامات الترقيم ومواضعها", title: "علامات الترقيم ومواضعها" },
  { id: "s3-nahw-13-2", file: "s3-nahw-13-2.js", unit: "الوحدة ١٣: علامات الترقيم ومواضعها", title: "الشرطة وعلامة التنصيص والشرطتان" }
  ];
  var g = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (x) { return x.id === "s3"; })[0];
  if (!g) return;
  if (!SUBJECTS.nahw) { SUBJECTS.nahw = { name: "النحو", icon: "📝" }; }
  var s = g.subjects.filter(function (x) { return x.id === "nahw"; })[0];
  if (!s) { s = { id: "nahw", name: SUBJECTS.nahw.name, icon: SUBJECTS.nahw.icon, lessons: [] }; g.subjects.push(s); }
  s.lessons = s.lessons || [];
  var have = {};
  s.lessons.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) s.lessons.push(r); });
  if (typeof LESSONS !== "undefined") { LESSONS["s3/nahw"] = s.lessons.slice(); }
})();

// ===================== تالتة ثانوي — الفرنساوي: دفعة ١ من ٣ (٣١ ديسمبر ٢٠٢٦) =====================
// الكتاب: Club@dos PLUS 3 — Méthode de français (وزارة التربية والتعليم 2026/2027).
// U1 Leçon 1 · U1 Leçon 2 · U2 Leçon 2. الباتش إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-fr-1", file: "s3-fr-1.js", unit: "Unité 1 · ص٦–١٢", title: "Leçon 1 – Dire quel sport on fait" },
    { id: "s3-fr-2", file: "s3-fr-2.js", unit: "Unité 1 · ص١٣–١٤ و١٦", title: "Leçon 2 – Exprimer la possession" },
    { id: "s3-fr-5", file: "s3-fr-5.js", unit: "Unité 2 · ص٢٧–٢٨", title: "Leçon 2 – Parler de quelque chose sans dire son nom (en)" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();

// ===================== تالتة ثانوي — الفرنساوي: دفعة ١ تكملة (٣١ ديسمبر ٢٠٢٦) =====================
// الكتاب: Club@dos PLUS 3 — U1 Leçon 3 · U2 Leçon 1 · U2 Leçon 3. إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-fr-3", file: "s3-fr-3.js", unit: "Unité 1 · ص١٥–١٦", title: "Leçon 3 – Proposer, accepter ou refuser" },
    { id: "s3-fr-4", file: "s3-fr-4.js", unit: "Unité 2 · ص٢١–٢٦", title: "Leçon 1 – Parler des aliments et des boissons" },
    { id: "s3-fr-6", file: "s3-fr-6.js", unit: "Unité 2 · ص٢٩–٣٠", title: "Leçon 3 – Exprimer des quantités" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();

/* ===================== s3/french — Unité 3 (s3-fr-7..9) ===================== */
// الكتاب: Club@dos PLUS 3 — U3 Leçons 1–3. إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-fr-7", file: "s3-fr-7.js", unit: "Unité 3 · Leçon 1", title: "Leçon 1 – Dire ce qu'on sait faire" },
    { id: "s3-fr-8", file: "s3-fr-8.js", unit: "Unité 3 · Leçon 2", title: "Leçon 2 – Demander et donner une explication" },
    { id: "s3-fr-9", file: "s3-fr-9.js", unit: "Unité 3 · Leçon 3", title: "Leçon 3 – Raconter au passé (1)" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();

/* ===================== s3/french — Unité 4 (s3-fr-10..12) ===================== */
// الكتاب: Club@dos PLUS 3 — U4 Leçons 1–3. إضافي فقط وidempotent.
(function () {
  var rows = [
    { id: "s3-fr-10", file: "s3-fr-10.js", unit: "Unité 4 · Leçon 1", title: "Leçon 1 – Parler des moyens de transport" },
    { id: "s3-fr-11", file: "s3-fr-11.js", unit: "Unité 4 · Leçon 2", title: "Leçon 2 – Dire où on est / où on va" },
    { id: "s3-fr-12", file: "s3-fr-12.js", unit: "Unité 4 · Leçon 3", title: "Leçon 3 – Exprimer la douleur physique, des sensations" }
  ];
  var cur = (typeof LESSONS !== "undefined" && LESSONS["s3/french"]) ? LESSONS["s3/french"] : [];
  var have = {};
  cur.forEach(function (l) { have[l.id] = 1; });
  rows.forEach(function (r) { if (!have[r.id]) { cur.push(r); have[r.id] = 1; } });
  LESSONS["s3/french"] = cur;
  var s3 = window.CATALOG.flatMap(function (st) { return st.grades; }).filter(function (g) { return g.id === "s3"; })[0];
  if (!s3) return;
  var sub = s3.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "الفرنسية", icon: "🇫🇷", lessons: [] }; s3.subjects.push(sub); }
  sub.lessons = LESSONS["s3/french"];
})();

/* ===== m3/french — ربط امتحانات المحافظات بقسم الفرنساوي في تالتة إعدادي ===== */
// بعض بلوكات المنهج بتبني قسم french في m3 لوحده وتتجاهل LESSONS["m3/french"]،
// فالبلوك ده بيضمن إن دروس الامتحانات (m3-rev-fr-gov*) ظاهرة في القسم. idempotent.
(function () {
  if (typeof window === "undefined" || !window.CATALOG) return;
  var grades = window.CATALOG.flatMap(function (st) { return st.grades || []; });
  var g = grades.filter(function (x) { return x.id === "m3"; })[0];
  if (!g) return;
  var sub = g.subjects.filter(function (s) { return s.id === "french"; })[0];
  if (!sub) { sub = { id: "french", name: "اللغة الفرنسية", icon: "🥐", lessons: [] }; g.subjects.push(sub); }
  sub.lessons = sub.lessons || [];
  var have = {};
  sub.lessons.forEach(function (l) { have[l.id] = 1; });
  var src = (typeof LESSONS !== "undefined" && LESSONS["m3/french"]) ? LESSONS["m3/french"] : [];
  src.forEach(function (l) {
    if (l && l.id && l.id.indexOf("m3-rev-fr-gov") === 0 && !have[l.id]) { sub.lessons.push(l); have[l.id] = 1; }
  });
})();
