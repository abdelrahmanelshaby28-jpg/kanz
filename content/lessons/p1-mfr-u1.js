/* Kanz — 1ère primaire — Mathématiques (français) — Terme 1 — p1-mfr-u1.js
   Source : Math_FR_P1_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 6-7.
   Chapitre 1 : Les nombres jusqu'à 10 — leçon 1-1 « Combien ? ».
   10 niveaux x 5 questions = 50 questions. */
registerLesson({
  "id": "p1-mfr-1-1",
  "title": "Combien ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Combien ?» (صفحتا الكتاب ٦ و٧). نعدّ الأشياء في الصورة واحدًا واحدًا، ثم نلوّن في الجدول نفس عدد الأشياء.",
  "sections": [
    {"icon": "🐕", "h": "من الكتاب — صفحة ٦ (Mise en train)", "html": "<p>«<b>Regarde l'image. Colorie le même nombre d'objets.</b>» انظر إلى الصورة ولوّن نفس عدد الأشياء. في صورة الحديقة <b>2 chiens</b> (كلبان) و<b>5 chats</b> (خمس قطط). وأسفل الصورة جدول فيه صفّان: صف للكلب وصف للقطة، وفي كل صف <b>10 cercles</b> (عشر دوائر) نلوّن منها نفس العدد الذي عدّدناه.</p>"},
    {"icon": "🐪", "h": "صفحة ٧ — Essaie", "html": "<p>«(1)» صورة فيها <b>3 chameaux</b> (ثلاثة جمال). «(2)» صورة فيها <b>8 fleurs</b> (ثماني زهرات): أربع في الصف الأعلى وأربع في الصف الأسفل. وأسفل كل صورة شبكة فيها 10 دوائر، نلوّن منها نفس العدد الذي عدّدناه.</p>"},
    {"icon": "✏️", "h": "صفحة ٧ — Exercice", "html": "<p>«(1)» صورة فيها <b>4 abeilles</b> (أربع نحلات). «(2)» صورة فيها <b>6 vélos</b> (ست دراجات): ثلاثة صفوف، في كل صف دراجتان. وفي كل صورة نفس الشبكة التي فيها 10 دوائر.</p>"},
    {"icon": "📖", "h": "عنوان النشاط كما في الكتاب", "html": "<p>في الصفحتين نفس الجملة: «<b>Regarde l'image. Colorie le même nombre d'objets.</b>» نعدّ الأشياء واحدًا واحدًا ونشير إلى كل شيء بإصبعنا، ثم نلوّن دائرة واحدة عن كل شيء، فيكون عدد الدوائر الملوّنة هو نفس عدد الأشياء.</p>"}
  ],
  "terms": [
    {"w": "Combien ?", "m": "كم العدد؟"},
    {"w": "Regarde l'image", "m": "انظر إلى الصورة"},
    {"w": "Colorie", "m": "لوّن"},
    {"w": "le même nombre", "m": "نفس العدد"},
    {"w": "des objets", "m": "أشياء"}
  ],
  "levels": [
    {"title": "Page 6 — l'image de la cour", "questions": [
      {"q": "Combien de chiens y a-t-il dans l'image ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في صورة الحديقة كلبان فقط.", "d": 1},
      {"q": "Combien de chats y a-t-il dans l'image ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "نعدّ القطط واحدة واحدة فنجد خمس قطط.", "d": 1},
      {"q": "Combien d'animaux y a-t-il en tout dans l'image ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "2 كلب + 5 قطط = 7 حيوانات.", "d": 1},
      {"q": "Quel groupe est le plus nombreux ?", "a": "les chats", "o": ["les chiens", "les chats", "les deux groupes", "aucun groupe"], "e": "5 قطط و2 كلب، فالقطط أكثر.", "d": 1},
      {"q": "Combien de chats y a-t-il de plus que de chiens ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "5 − 2 = 3، فالقطط أكثر بثلاث.", "d": 1}
    ]},
    {"title": "Page 6 — le tableau sous l'image", "questions": [
      {"q": "Combien de lignes y a-t-il dans le tableau ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "الجدول فيه صفّان: صف للكلب وصف للقطة.", "d": 1},
      {"q": "Que montre la première ligne du tableau ?", "a": "le chien", "o": ["le chat", "le chien", "le soleil", "l'arbre"], "e": "الصف الأول يبدأ بصورة الكلب.", "d": 1},
      {"q": "Combien de cercles y a-t-il dans une ligne du tableau ?", "a": "10", "o": ["5", "8", "10", "12"], "e": "في كل صف عشر دوائر.", "d": 1},
      {"q": "Combien de cercles faut-il colorier dans la ligne du chien ?", "a": "2", "o": ["1", "2", "5", "10"], "e": "الكلاب اثنان، فنلوّن دائرتين.", "d": 1},
      {"q": "Combien de cercles faut-il colorier dans la ligne du chat ?", "a": "5", "o": ["2", "3", "5", "10"], "e": "القطط خمس، فنلوّن خمس دوائر.", "d": 1}
    ]},
    {"title": "Page 7 — Essaie (1) : les chameaux", "questions": [
      {"q": "Combien de chameaux y a-t-il dans l'image ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "نعدّ الجمال واحدًا واحدًا فنجد ثلاثة.", "d": 1},
      {"q": "Combien de cercles dois-tu colorier pour les chameaux ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "نلوّن دائرة عن كل جمل، والجمال ثلاثة.", "d": 1},
      {"q": "Combien de chameaux faut-il ajouter pour en avoir 5 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2، فنحتاج جملين.", "d": 1},
      {"q": "Combien de chameaux faut-il enlever pour qu'il en reste 2 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "3 − 2 = 1، فننزع جملًا واحدًا.", "d": 1},
      {"q": "Le nombre de chameaux est-il plus petit ou plus grand que 5 ?", "a": "plus petit", "o": ["plus petit", "plus grand", "égal à 5", "on ne peut pas savoir"], "e": "3 أصغر من 5.", "d": 1}
    ]},
    {"title": "Page 7 — Essaie (2) : les fleurs", "questions": [
      {"q": "Combien de fleurs y a-t-il dans l'image ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "نعدّ الزهرات واحدة واحدة فنجد ثماني زهرات.", "d": 2},
      {"q": "Combien de fleurs y a-t-il dans la rangée du haut ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "الصف الأعلى فيه أربع زهرات.", "d": 1},
      {"q": "Combien de fleurs y a-t-il dans la rangée du bas ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "الصف الأسفل فيه أربع زهرات.", "d": 1},
      {"q": "Combien de cercles dois-tu colorier pour les fleurs ?", "a": "8", "o": ["6", "7", "8", "10"], "e": "عدد الزهرات ثمان، فنلوّن ثماني دوائر.", "d": 2},
      {"q": "Combien de fleurs faut-il enlever pour qu'il en reste 5 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "8 − 5 = 3، فننزع ثلاث زهرات.", "d": 2}
    ]},
    {"title": "Page 7 — Exercice (1) : les abeilles", "questions": [
      {"q": "Combien d'abeilles y a-t-il dans l'image ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "نعدّ النحلات واحدة واحدة فنجد أربعًا.", "d": 1},
      {"q": "Combien d'abeilles y a-t-il en haut de l'image ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الأعلى نحلتان.", "d": 1},
      {"q": "Combien d'abeilles y a-t-il en bas de l'image ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الأسفل نحلتان، ومعهما تصير الأربع.", "d": 1},
      {"q": "Combien de cercles dois-tu colorier pour les abeilles ?", "a": "4", "o": ["2", "3", "4", "6"], "e": "عدد النحلات أربع، فنلوّن أربع دوائر.", "d": 1},
      {"q": "Combien d'abeilles faut-il ajouter pour en avoir 6 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 − 4 = 2، فنحتاج نحلتين.", "d": 2}
    ]},
    {"title": "Page 7 — Exercice (2) : les vélos", "questions": [
      {"q": "Combien de vélos y a-t-il dans l'image ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "نعدّ الدراجات واحدة واحدة فنجد ست دراجات.", "d": 1},
      {"q": "Combien de rangées de vélos y a-t-il ?", "a": "3", "o": ["2", "3", "4", "6"], "e": "الدراجات مرتّبة في ثلاثة صفوف.", "d": 1},
      {"q": "Combien de vélos y a-t-il dans chaque rangée ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في كل صف دراجتان، و3 × 2 = 6.", "d": 1},
      {"q": "Combien de cercles dois-tu colorier pour les vélos ?", "a": "6", "o": ["4", "5", "6", "8"], "e": "عدد الدراجات ست، فنلوّن ست دوائر.", "d": 1},
      {"q": "Combien de vélos faut-il enlever pour qu'il en reste 4 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 − 4 = 2، فننزع دراجتين.", "d": 2}
    ]},
    {"title": "Compter avec les images des pages 6 et 7", "questions": [
      {"q": "Combien font les chameaux et les abeilles en tout ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "3 جمال + 4 نحلات = 7.", "d": 2},
      {"q": "Combien font les chiens et les chats en tout ?", "a": "7", "o": ["6", "7", "8", "10"], "e": "2 كلب + 5 قطط = 7.", "d": 2},
      {"q": "Combien font les abeilles et les vélos en tout ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "4 نحلات + 6 دراجات = 10.", "d": 2},
      {"q": "Combien font les chameaux et les chiens en tout ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "3 جمال + 2 كلب = 5.", "d": 2},
      {"q": "Combien font les chats et les chameaux en tout ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "5 قطط + 3 جمال = 8.", "d": 3}
    ]},
    {"title": "Comparer deux groupes d'objets", "questions": [
      {"q": "Quel groupe a le plus d'objets : les chats ou les chameaux ?", "a": "les chats", "o": ["les chats", "les chameaux", "les deux pareils", "aucun"], "e": "5 قطط و3 جمال، فالقطط أكثر.", "d": 2},
      {"q": "Quel groupe a le moins d'objets : les vélos ou les fleurs ?", "a": "les vélos", "o": ["les vélos", "les fleurs", "les deux pareils", "aucun"], "e": "6 دراجات و8 زهرات، فالدراجات أقل.", "d": 2},
      {"q": "Les abeilles sont-elles plus ou moins nombreuses que les chats ?", "a": "moins nombreuses", "o": ["plus nombreuses", "moins nombreuses", "autant", "on ne peut pas savoir"], "e": "4 نحلات و5 قطط، فالنحلات أقل.", "d": 2},
      {"q": "Combien de chameaux faut-il ajouter pour égaler les chats ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2، فنحتاج جملين ليصير العدد مثل القطط.", "d": 3},
      {"q": "Combien de fleurs faut-il enlever pour égaler les vélos ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "8 − 6 = 2، فننزع زهرتين ليصير العدد مثل الدراجات.", "d": 3}
    ]},
    {"title": "La consigne : « Colorie le même nombre d'objets »", "questions": [
      {"q": "Que faut-il colorier dans chaque cadre ?", "a": "le même nombre de cercles que d'objets", "o": ["tous les cercles", "le même nombre de cercles que d'objets", "un seul cercle", "aucun cercle"], "e": "الجملة تقول: لوّن نفس عدد الأشياء، أي دائرة عن كل شيء.", "d": 2},
      {"q": "Si l'image montre 3 chameaux, combien de cercles colories-tu ?", "a": "3", "o": ["1", "2", "3", "5"], "e": "دائرة عن كل جمل، والجمال ثلاثة.", "d": 1},
      {"q": "Si tu colories 8 cercles, combien d'objets y avait-il dans l'image ?", "a": "8", "o": ["5", "6", "8", "10"], "e": "عدد الدوائر الملوّنة يساوي عدد الأشياء، فالأشياء ثمانية.", "d": 2},
      {"q": "Dans une ligne de 10 cercles, combien de cercles restent vides si tu en colories 5 ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "10 − 5 = 5.", "d": 2},
      {"q": "Dans une ligne de 10 cercles, combien de cercles restent vides si tu en colories 2 ?", "a": "8", "o": ["2", "6", "8", "10"], "e": "10 − 2 = 8.", "d": 2}
    ]},
    {"title": "Révision du chapitre 1", "questions": [
      {"q": "Combien d'animaux y a-t-il en tout dans l'image de la page 6 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "كلبان وخمس قطط = 7.", "d": 2},
      {"q": "Quel est le plus grand nombre d'objets parmi les images de la page 7 ?", "a": "8", "o": ["3", "4", "6", "8"], "e": "الأكبر هو عدد الزهرات: ثماني زهرات.", "d": 2},
      {"q": "Quel est le plus petit nombre d'objets parmi les images de la page 7 ?", "a": "3", "o": ["3", "4", "6", "8"], "e": "الأصغر هو عدد الجمال: ثلاثة.", "d": 2},
      {"q": "Combien d'objets y a-t-il en tout dans les quatre images de la page 7 ?", "a": "21", "o": ["19", "20", "21", "22"], "e": "3 جمال + 8 زهرات + 4 نحلات + 6 دراجات = 21.", "d": 3},
      {"q": "Dans une ligne de 10 cercles, combien de cercles restent vides si tu en colories 6 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "10 − 6 = 4.", "d": 2}
    ]}
  ]
});

/* ===== 1-2 Les nombres de 1 à 5 — pages 8-9 ===== */
registerLesson({
  "id": "p1-mfr-1-2",
  "title": "Les nombres de 1 à 5",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الأول — درس «Les nombres de 1 à 5» (صفحتا الكتاب ٨ و٩). نتعلّم الأعداد من ١ إلى ٥: شكل الرقم، واسمه بالفرنساوي، والنقط التي تدلّ عليه، ثم نصل كل صورة بالعدد الصحيح.",
  "sections": [
    {"icon": "🔢", "h": "من الكتاب — صفحة ٨ (Point!)", "html": "<p>«<b>Les nombres de 1 à 5</b>»: كل عدد له صورة بالنقط: <b>1</b> نقطة واحدة، <b>2</b> نقطتان، <b>3</b> ثلاث نقاط، <b>4</b> أربع نقاط، <b>5</b> خمس نقاط. وبجانب كل عدد شكله واسمه: <b>Un</b>، <b>Deux</b>، <b>Trois</b>، <b>Quatre</b>، <b>Cinq</b>.</p>"},
    {"icon": "🐸", "h": "صفحة ٨ — Mise en train", "html": "<p>«<b>Relie chaque image au nombre correct</b>»: ثلاث صور والأرقام المطبوعة تحتها <b>2</b> و<b>5</b> و<b>3</b>. نعدّ: <b>3 grenouilles</b> (ضفادع)، و<b>5 fleurs</b> في أُصص (٣ في الأعلى و٢ في الأسفل)، و<b>2 glaces</b> (آيس كريم). فنصل الضفادع بـ3، والزهور بـ5، والآيس كريم بـ2.</p>"},
    {"icon": "✏️", "h": "صفحة ٩ — Essaie", "html": "<p>«<b>Relie chaque image au nombre correct</b>»: <b>3 chats</b> (قطط)، و<b>4 poivrons</b> (فلفل أحمر)، و<b>1 avion</b> (طائرة واحدة). والأرقام المطبوعة <b>1</b> و<b>3</b> و<b>4</b>.</p>"},
    {"icon": "📖", "h": "صفحة ٩ — Exercice", "html": "<p>«(1) <b>Pratiquons</b>»: نكتب كل عدد مرتين: 1 1، 2 2، 3 3، 4 4، 5 5. «(2) <b>Relie chaque image au nombre correct</b>»: <b>5 fourmis</b> (نملات)، و<b>4 tomates</b>، و<b>2 dauphins</b>. والأرقام المطبوعة <b>4</b> و<b>2</b> و<b>5</b>.</p>"},
    {"icon": "⚠️", "h": "ملاحظة مهمة في تمارين «Relie»", "html": "<p>الأرقام المطبوعة تحت الصور في تمارين «Relie» <b>ليست</b> هي عدد الأشياء في الصورة التي فوقها؛ هي <b>اختيارات نصل إليها</b>. نعدّ الصورة أولًا، ثم نبحث عن العدد المطابق بين الاختيارات المطبوعة. ومجموع أعداد الصور الحقيقية يساوي دائمًا مجموع الأرقام المطبوعة.</p>"}
  ],
  "terms": [
    {"w": "Un", "m": "واحد"},
    {"w": "Deux", "m": "اثنان"},
    {"w": "Trois", "m": "ثلاثة"},
    {"w": "Quatre", "m": "أربعة"},
    {"w": "Cinq", "m": "خمسة"},
    {"w": "Relie", "m": "صِل"}
  ],
  "levels": [
    {"title": "Page 8 — les points et les nombres", "questions": [
      {"q": "Combien de points faut-il pour le nombre 3 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "العدد 3 تمثله ثلاث نقاط.", "d": 1},
      {"q": "Combien de points faut-il pour le nombre 5 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "العدد 5 تمثله خمس نقاط.", "d": 1},
      {"q": "Combien de points a le nombre 1 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "العدد 1 له نقطة واحدة.", "d": 1},
      {"q": "Quel nombre est représenté par 4 points ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "أربع نقاط تمثّل العدد 4.", "d": 1},
      {"q": "Quel nombre est représenté par 2 points ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "نقطتان تمثّلان العدد 2.", "d": 1}
    ]},
    {"title": "Page 8 — les mots français", "questions": [
      {"q": "Comment écrit-on le nombre 1 en français ?", "a": "Un", "o": ["Un", "Deux", "Trois", "Cinq"], "e": "1 بالفرنساوي Un.", "d": 1},
      {"q": "Comment écrit-on le nombre 3 en français ?", "a": "Trois", "o": ["Deux", "Trois", "Quatre", "Cinq"], "e": "3 بالفرنساوي Trois.", "d": 1},
      {"q": "Comment écrit-on le nombre 5 en français ?", "a": "Cinq", "o": ["Quatre", "Cinq", "Six", "Deux"], "e": "5 بالفرنساوي Cinq.", "d": 1},
      {"q": "Le mot « Deux » veut dire quel nombre ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "Deux = اثنان = 2.", "d": 1},
      {"q": "Le mot « Quatre » veut dire quel nombre ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "Quatre = أربعة = 4.", "d": 1}
    ]},
    {"title": "Page 8 — Mise en train (Relie)", "questions": [
      {"q": "Combien de grenouilles y a-t-il dans la première image ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "عدّينا الضفادع واحدة واحدة فوجدنا ثلاثة.", "d": 1},
      {"q": "Combien de fleurs y a-t-il dans la deuxième image ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "ثلاث زهور في الأعلى وزهرتان في الأسفل، أي خمس.", "d": 1},
      {"q": "Combien de glaces y a-t-il dans la troisième image ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الصورة آيس كريم اثنان.", "d": 1},
      {"q": "Quels nombres sont imprimés sous les trois images ?", "a": "2, 5 et 3", "o": ["2, 5 et 3", "3, 5 et 2", "1, 2 et 3", "5, 3 et 2"], "e": "المطبوع تحت الصور هو 2 ثم 5 ثم 3.", "d": 2},
      {"q": "À quel nombre relie-t-on l'image des fleurs ?", "a": "5", "o": ["2", "3", "5", "10"], "e": "الزهور خمس، فنصلها بالعدد 5.", "d": 1}
    ]},
    {"title": "Page 9 — Essaie (Relie)", "questions": [
      {"q": "Combien de chats y a-t-il dans la première image ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "في الصورة ثلاث قطط.", "d": 1},
      {"q": "Combien de poivrons y a-t-il dans la deuxième image ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "الفلفل الأحمر أربع حبات: اثنتان في الأعلى واثنتان في الأسفل.", "d": 1},
      {"q": "Combien d'avions y a-t-il dans la troisième image ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "في الصورة طائرة واحدة.", "d": 1},
      {"q": "Quels nombres sont imprimés sous les images de l'Essaie ?", "a": "1, 3 et 4", "o": ["1, 3 et 4", "3, 4 et 1", "4, 3 et 1", "1, 2 et 3"], "e": "المطبوع هو 1 ثم 3 ثم 4.", "d": 2},
      {"q": "À quel nombre relie-t-on l'image des poivrons ?", "a": "4", "o": ["1", "3", "4", "5"], "e": "الفلفل أربع حبات، فنصله بالعدد 4.", "d": 1}
    ]},
    {"title": "Page 9 — Exercice (1) : écrire les nombres", "questions": [
      {"q": "Que fait-on dans l'exercice « Pratiquons » ?", "a": "on écrit les nombres", "o": ["on colorie des cercles", "on écrit les nombres", "on relie des images", "on compte des animaux"], "e": "«Pratiquons» تدريب على كتابة الأعداد.", "d": 1},
      {"q": "Combien de fois le nombre 3 est-il déjà écrit dans sa ligne ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في كل سطر مكتوب العدد مرتين باهت ثم خانات فارغة نكمل فيها.", "d": 1},
      {"q": "Le nombre 5 s'écrit avec combien de chiffres ?", "a": "1", "o": ["1", "2", "3", "5"], "e": "5 عدد مكوّن من رقم واحد.", "d": 1},
      {"q": "Quel nombre écrit-on après 2 dans la ligne du 2 ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "بعد 2 يأتي 3.", "d": 1},
      {"q": "Quel nombre écrit-on après 4 dans la ligne du 4 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "بعد 4 يأتي 5.", "d": 1}
    ]},
    {"title": "Page 9 — Exercice (2) (Relie)", "questions": [
      {"q": "Combien de fourmis y a-t-il dans la première image ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "عدّينا النمل واحدة واحدة فوجدناه خمسًا.", "d": 2},
      {"q": "Combien de tomates y a-t-il dans la deuxième image ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "الطماطم أربع: اثنتان في الأعلى واثنتان في الأسفل.", "d": 1},
      {"q": "Combien de dauphins y a-t-il dans la troisième image ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الصورة دلفينان.", "d": 1},
      {"q": "Quels nombres sont imprimés sous les images ?", "a": "4, 2 et 5", "o": ["4, 2 et 5", "2, 4 et 5", "5, 4 et 2", "4, 5 et 2"], "e": "المطبوع هو 4 ثم 2 ثم 5.", "d": 2},
      {"q": "À quel nombre relie-t-on l'image des fourmis ?", "a": "5", "o": ["2", "4", "5", "10"], "e": "النمل خمس، فنصله بالعدد 5.", "d": 1}
    ]},
    {"title": "Compter de 1 à 5", "questions": [
      {"q": "Quel nombre vient juste après 3 ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "بعد 3 يأتي 4.", "d": 1},
      {"q": "Quel nombre vient juste avant 5 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "قبل 5 يأتي 4.", "d": 1},
      {"q": "Quel nombre vient juste après 1 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "بعد 1 يأتي 2.", "d": 1},
      {"q": "Quel nombre vient juste avant 3 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "قبل 3 يأتي 2.", "d": 1},
      {"q": "Combien y a-t-il de nombres de 1 à 5 ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "الأعداد من 1 إلى 5 هي 1، 2، 3، 4، 5، أي خمسة أعداد.", "d": 2}
    ]},
    {"title": "Comparer de 1 à 5", "questions": [
      {"q": "Quel est le plus grand nombre : 3 ou 5 ?", "a": "5", "o": ["3", "4", "5", "2"], "e": "5 أكبر من 3.", "d": 1},
      {"q": "Quel est le plus petit nombre : 2 ou 4 ?", "a": "2", "o": ["2", "3", "4", "5"], "e": "2 أصغر من 4.", "d": 1},
      {"q": "Les chats (3) sont-ils plus ou moins nombreux que les tomates (4) ?", "a": "moins nombreux", "o": ["plus nombreux", "moins nombreux", "autant", "on ne peut pas savoir"], "e": "3 أصغر من 4، فالقطط أقل.", "d": 2},
      {"q": "Les fourmis (5) sont-elles aussi nombreuses que les fleurs (5) ?", "a": "oui, autant", "o": ["oui, autant", "non, plus de fourmis", "non, plus de fleurs", "on ne peut pas savoir"], "e": "5 = 5، فالعددان متساويان.", "d": 2},
      {"q": "Combien faut-il ajouter à 2 pour avoir 5 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3.", "d": 2}
    ]},
    {"title": "Les nombres imprimés dans « Relie »", "questions": [
      {"q": "Dans « Relie chaque image au nombre correct », que sont les nombres imprimés sous les images ?", "a": "des choix à relier", "o": ["le nombre d'objets de l'image au-dessus", "des choix à relier", "des numéros d'exercice", "des numéros de page"], "e": "الأرقام المطبوعة اختيارات نصل إليها، وليست عدد الصورة التي فوقها.", "d": 2},
      {"q": "Si une image montre 2 objets, à quel nombre la relie-t-on ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "نصل الصورة بالعدد المطابق لعدد أشيائها.", "d": 1},
      {"q": "Une image montre 3 objets et les nombres imprimés sont 1, 3 et 4 : lequel choisit-on ?", "a": "3", "o": ["1", "3", "4", "6"], "e": "الصورة فيها 3 أشياء، فنصلها بالعدد 3.", "d": 2},
      {"q": "Une image montre 5 objets et les nombres imprimés sont 2, 5 et 3 : lequel choisit-on ?", "a": "5", "o": ["2", "3", "5", "8"], "e": "الصورة فيها 5 أشياء، فنصلها بالعدد 5.", "d": 2},
      {"q": "Pourquoi faut-il compter l'image avant de relier ?", "a": "pour trouver le nombre qui correspond", "o": ["pour trouver le nombre qui correspond", "pour colorier les points", "pour écrire son nom", "pour ranger les images"], "e": "العدّ أولًا هو الذي يحدّد العدد الصحيح للوصل.", "d": 2}
    ]},
    {"title": "Révision du 1 au 5", "questions": [
      {"q": "Combien d'objets y a-t-il en tout dans les trois images de la page 8 (3 + 5 + 2) ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "3 ضفادع + 5 زهور + 2 آيس كريم = 10.", "d": 2},
      {"q": "Combien d'objets y a-t-il en tout dans les trois images de l'exercice 2 de la page 9 (5 + 4 + 2) ?", "a": "11", "o": ["9", "10", "11", "12"], "e": "5 نملات + 4 طماطم + 2 دلفين = 11.", "d": 2},
      {"q": "Quel est le plus grand nombre entre 3, 5 et 2 ?", "a": "5", "o": ["2", "3", "4", "5"], "e": "الأكبر هو 5.", "d": 1},
      {"q": "Quel est le plus petit nombre entre 3, 5 et 2 ?", "a": "2", "o": ["2", "3", "4", "5"], "e": "الأصغر هو 2.", "d": 1},
      {"q": "Combien font 4 et 1 de plus ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "4 + 1 = 5.", "d": 1}
    ]}
  ]
});

/* ===== 1-3 Comptons ! (de 1 à 5) — pages 10-11 ===== */
registerLesson({
  "id": "p1-mfr-1-3",
  "title": "Comptons ! (de 1 à 5)",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الأول — درس «Comptons ! (de 1 à 5)» (صفحتا الكتاب ١٠ و١١). نتعلّم طريقة العدّ الصحيحة: نشير بإصبعنا إلى كل صورة مرة واحدة ونقول الأعداد بالترتيب، ثم نكتب العدد الذي وصلنا إليه.",
  "sections": [
    {"icon": "👉", "h": "من الكتاب — صفحة ١٠ (Point!)", "html": "<p>«<b>Lorsque tu comptes, pointe chaque image avec ton doigt et dis les nombres: «Un, deux, trois, quatre, cinq.»</b>» يعني: عندما تعدّ، أشِر إلى كل صورة بإصبعك وقل الأعداد بالترتيب. وفي المثال: صورة فيها <b>3 canards</b> (بط)، فنكتب <b>3</b>.</p>"},
    {"icon": "🐈", "h": "صفحة ١٠ — Mise en train", "html": "<p>«<b>Écris le nombre correspondant à ce que tu vois</b>»: «(1)» صورة فيها <b>2 chats</b> (قطتان) فنكتب 2، و«(2)» صورة فيها <b>4 ballons</b> (أربع بالونات) فنكتب 4. والجوابان مطبوعان في الكتاب نفسه في «Comment résoudre»: (1) 2 و(2) 4.</p>"},
    {"icon": "🚚", "h": "صفحة ١١ — Essaie", "html": "<p>«(1)» <b>1 camion</b> (شاحنة واحدة) فنكتب 1، و«(2)» <b>5 papillons</b> (خمس فراشات: اثنتان في الأعلى وواحدة في الوسط واثنتان في الأسفل) فنكتب 5.</p>"},
    {"icon": "✏️", "h": "صفحة ١١ — Exercice", "html": "<p>خمس صور نكتب عدد كل واحدة: «(1)» <b>3 ballons de football</b> (ثلاث كرات قدم)، «(2)» <b>1 cheval</b> (حصان واحد)، «(3)» <b>2 avions</b> (طائرتان)، «(4)» <b>5 grenouilles</b> (خمس ضفادع: ثلاث في الأعلى واثنتان في الأسفل)، «(5)» <b>4 ours en peluche</b> (أربعة دببة: اثنان في الأعلى واثنان في الأسفل).</p>"}
  ],
  "terms": [
    {"w": "Pointe", "m": "أشِر بإصبعك"},
    {"w": "Comptons", "m": "هيا نعدّ"},
    {"w": "Écris", "m": "اكتب"},
    {"w": "le nombre", "m": "العدد"},
    {"w": "l'image", "m": "الصورة"}
  ],
  "levels": [
    {"title": "Page 10 — comment compter", "questions": [
      {"q": "Que fait-on avec le doigt quand on compte ?", "a": "on pointe chaque image", "o": ["on pointe chaque image", "on cache les images", "on colorie les images", "on tourne la page"], "e": "الكتاب يقول: أشِر إلى كل صورة بإصبعك.", "d": 1},
      {"q": "Que dit-on à voix haute en comptant ?", "a": "« Un, deux, trois, quatre, cinq »", "o": ["« Un, deux, trois, quatre, cinq »", "« cinq, quatre, trois, deux, un »", "« un et deux »", "rien du tout"], "e": "نقول الأعداد بالترتيب من واحد إلى خمسة.", "d": 1},
      {"q": "Dans l'exemple de la page 10, combien de canards y a-t-il ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "في المثال ثلاثة بطوط.", "d": 1},
      {"q": "Quel nombre écrit-on pour 3 canards ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "عدد البط ثلاثة، فنكتب 3.", "d": 1},
      {"q": "Pourquoi pointe-t-on chaque image une seule fois ?", "a": "pour ne pas compter deux fois la même image", "o": ["pour ne pas compter deux fois la même image", "pour aller plus vite", "pour écrire plus grand", "pour colorier"], "e": "الإشارة مرة واحدة تضمن أن كل شيء يُعدّ مرة واحدة فقط.", "d": 2}
    ]},
    {"title": "Page 10 — Mise en train", "questions": [
      {"q": "Combien de chats y a-t-il dans l'image (1) ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الصورة قطتان.", "d": 1},
      {"q": "Combien de ballons y a-t-il dans l'image (2) ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "في الصورة أربع بالونات.", "d": 1},
      {"q": "Quel nombre écrit-on pour les chats ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "القطط اثنتان، فنكتب 2.", "d": 1},
      {"q": "Quel nombre écrit-on pour les ballons ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "البالونات أربع، فنكتب 4.", "d": 1},
      {"q": "Combien de chats et de ballons y a-t-il en tout ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "2 + 4 = 6.", "d": 2}
    ]},
    {"title": "Page 11 — Essaie", "questions": [
      {"q": "Combien de camions y a-t-il dans l'image (1) ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "في الصورة شاحنة واحدة.", "d": 1},
      {"q": "Combien de papillons y a-t-il dans l'image (2) ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "عدّينا الفراشات واحدة واحدة فوجدناها خمسًا.", "d": 1},
      {"q": "Quel nombre écrit-on pour le camion ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "الشاحنة واحدة، فنكتب 1.", "d": 1},
      {"q": "Quel nombre écrit-on pour les papillons ?", "a": "5", "o": ["2", "3", "4", "5"], "e": "الفراشات خمس، فنكتب 5.", "d": 1},
      {"q": "Combien de papillons faut-il ajouter pour en avoir 6 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "6 − 5 = 1.", "d": 2}
    ]},
    {"title": "Page 11 — Exercice (1) et (2)", "questions": [
      {"q": "Combien de ballons de football y a-t-il dans l'image (1) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "في الصورة ثلاث كرات قدم.", "d": 1},
      {"q": "Combien de chevaux y a-t-il dans l'image (2) ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "في الصورة حصان واحد.", "d": 1},
      {"q": "Quel nombre écrit-on pour les ballons de football ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "الكرات ثلاث، فنكتب 3.", "d": 1},
      {"q": "Quel nombre écrit-on pour le cheval ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "الحصان واحد، فنكتب 1.", "d": 1},
      {"q": "Combien d'objets y a-t-il en tout dans ces deux images (3 + 1) ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "3 + 1 = 4.", "d": 2}
    ]},
    {"title": "Page 11 — Exercice (3) et (4)", "questions": [
      {"q": "Combien d'avions y a-t-il dans l'image (3) ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الصورة طائرتان.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il dans l'image (4) ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "ثلاث ضفادع في الأعلى واثنتان في الأسفل، أي خمس.", "d": 1},
      {"q": "Quel nombre écrit-on pour les avions ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "الطائرتان اثنتان، فنكتب 2.", "d": 1},
      {"q": "Quel nombre écrit-on pour les grenouilles ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "الضفادع خمس، فنكتب 5.", "d": 1},
      {"q": "Combien d'objets y a-t-il en tout dans ces deux images (2 + 5) ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "2 + 5 = 7.", "d": 2}
    ]},
    {"title": "Page 11 — Exercice (5) : les ours", "questions": [
      {"q": "Combien d'ours en peluche y a-t-il dans l'image (5) ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "عدّينا الدببة فوجدناها أربعة.", "d": 1},
      {"q": "Combien d'ours y a-t-il dans la rangée du haut ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الصف الأعلى دبّان.", "d": 1},
      {"q": "Combien d'ours y a-t-il dans la rangée du bas ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في الصف الأسفل دبّان.", "d": 1},
      {"q": "Quel nombre écrit-on pour les ours ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "الدببة أربعة، فنكتب 4.", "d": 1},
      {"q": "Combien d'ours faut-il enlever pour qu'il en reste 3 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "4 − 3 = 1.", "d": 2}
    ]},
    {"title": "Écrire le nombre qui correspond", "questions": [
      {"q": "Une image montre 2 objets. Quel nombre écris-tu ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "عدد الأشياء 2، فنكتب 2.", "d": 1},
      {"q": "Une image montre 5 objets. Quel nombre écris-tu ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "عدد الأشياء 5، فنكتب 5.", "d": 1},
      {"q": "Une image montre 1 objet. Quel nombre écris-tu ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "عدد الأشياء 1، فنكتب 1.", "d": 1},
      {"q": "Une image montre 4 objets. Quel nombre écris-tu ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "عدد الأشياء 4، فنكتب 4.", "d": 1},
      {"q": "Une image montre 3 objets. Quel nombre écris-tu ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "عدد الأشياء 3، فنكتب 3.", "d": 1}
    ]},
    {"title": "Comparer les images des pages 10 et 11", "questions": [
      {"q": "Quel groupe a le plus d'objets : les papillons (5) ou les avions (2) ?", "a": "les papillons", "o": ["les papillons", "les avions", "les deux pareils", "aucun"], "e": "5 أكبر من 2، فالفراشات أكثر.", "d": 2},
      {"q": "Quel groupe a le moins d'objets : les ours (4) ou les grenouilles (5) ?", "a": "les ours", "o": ["les ours", "les grenouilles", "les deux pareils", "aucun"], "e": "4 أصغر من 5، فالدببة أقل.", "d": 2},
      {"q": "Les ballons (4) et les ours (4) : y en a-t-il autant ?", "a": "oui, autant", "o": ["oui, autant", "non, plus de ballons", "non, plus d'ours", "on ne peut pas savoir"], "e": "4 = 4، فالعددان متساويان.", "d": 2},
      {"q": "Combien faut-il ajouter aux avions (2) pour égaler les ours (4) ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "4 − 2 = 2.", "d": 2},
      {"q": "Combien faut-il enlever aux papillons (5) pour égaler les ballons de football (3) ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2.", "d": 2}
    ]},
    {"title": "Compter en pointant", "questions": [
      {"q": "Quand on pointe une image et qu'on dit « trois », que fait-on ensuite ?", "a": "on passe à l'image suivante", "o": ["on passe à l'image suivante", "on recommence à un", "on s'arrête", "on efface"], "e": "ننتقل إلى الشيء التالي ونقول العدد التالي.", "d": 2},
      {"q": "Si on dit « un, deux, trois » en pointant trois images, combien d'images a-t-on comptées ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "آخر عدد نقوله هو عدد الأشياء: 3.", "d": 1},
      {"q": "Si on saute une image en comptant, le nombre obtenu est-il juste ?", "a": "non, il est faux", "o": ["oui, il est juste", "non, il est faux", "oui, mais seulement pour 5", "on ne peut pas savoir"], "e": "لو تخطّينا شيئًا فلم نعدّه، فالعدد يكون ناقصًا.", "d": 2},
      {"q": "Quel est le dernier nombre dit quand on compte 4 images ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "آخر عدد نقوله عند عدّ أربعة أشياء هو 4.", "d": 1},
      {"q": "Quel est le dernier nombre dit quand on compte 5 images ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "آخر عدد نقوله عند عدّ خمسة أشياء هو 5.", "d": 1}
    ]},
    {"title": "Révision du comptage", "questions": [
      {"q": "Combien d'objets y a-t-il en tout dans les deux images de la page 10 (2 + 4) ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "2 + 4 = 6.", "d": 2},
      {"q": "Combien d'objets y a-t-il en tout dans les cinq images de l'exercice de la page 11 (3 + 1 + 2 + 5 + 4) ?", "a": "15", "o": ["13", "14", "15", "16"], "e": "3 + 1 = 4، و4 + 2 = 6، و6 + 5 = 11، و11 + 4 = 15.", "d": 3},
      {"q": "Quel est le plus grand nombre d'objets parmi les images de la page 11 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "الأكبر هو عدد الضفادع: خمسة.", "d": 2},
      {"q": "Quel est le plus petit nombre d'objets parmi les images de la page 11 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "الأصغر هو الحصان: واحد.", "d": 2},
      {"q": "Combien d'objets y a-t-il dans l'image des grenouilles et celle des avions ensemble (5 + 2) ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "5 + 2 = 7.", "d": 2}
    ]}
  ]
});

/* ===== 1-4 Qu'est-ce qui fait 5 ? — pages 12-13 ===== */
registerLesson({
  "id": "p1-mfr-1-4",
  "title": "Qu'est-ce qui fait 5 ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الأول — درس «Qu'est-ce qui fait 5 ?» (صفحتا الكتاب ١٢ و١٣). نتعلّم الأزواج التي تكوّن العدد ٥: 1 و4، و2 و3، و3 و2، و4 و1، ثم نكتب العدد الناقص في كل شجرة.",
  "sections": [
    {"icon": "🔴", "h": "من الكتاب — صفحة ١٢ (Point!)", "html": "<p>«<b>Quels sont les deux nombres qui font 5 ?</b>» أي زوجان من الأعداد مجموعهما 5: <b>1 et 4</b> (1 و4)، <b>2 et 3</b>، <b>3 et 2</b>، <b>4 et 1</b>. وفي كل صورة نقط حمراء ونقط زرقاء مجموعها خمس نقاط.</p>"},
    {"icon": "🌳", "h": "صفحة ١٢ — Mise en train", "html": "<p>«<b>Écris le nombre manquant dans la case</b>»: «(1)» فوق الشجرة 5 وتحتها 3 وخانة فارغة، فالناقص <b>2</b> لأن 3 + 2 = 5. «(2)» فوق الشجرة 5 وتحتها خانة فارغة و4، فالناقص <b>1</b> لأن 1 + 4 = 5.</p>"},
    {"icon": "⚪", "h": "صفحة ١٢ — Comment résoudre", "html": "<p>«<b>Dessine 5 cercles. Colorie le nombre que tu connais, puis compte le reste.</b>» نرسم خمس دوائر، ونلوّن العدد المعلوم، ونعدّ الباقي: «(1)» لوّنّا 3 دوائر فبقيت 2 غير ملوّنة، أي 5 = 3 + 2. «(2)» لوّنّا 4 دوائر فبقيت 1 غير ملوّنة، أي 5 = 1 + 4.</p>"},
    {"icon": "✏️", "h": "صفحة ١٣ — Essaie و Exercice", "html": "<p>كل صورة شجرة فوقها 5 وتحتها عدد معلوم وخانة فارغة. في «<b>Essaie</b>»: (1) 2 + <b>3</b>، (2) 4 + <b>1</b>، (3) <b>2</b> + 3، (4) <b>4</b> + 1. وفي «<b>Exercice</b>»: (1) 1 + <b>4</b>، (2) 3 + <b>2</b>، (3) <b>3</b> + 2، (4) <b>1</b> + 4.</p>"}
  ],
  "terms": [
    {"w": "Qu'est-ce qui fait 5 ?", "m": "إيه اللي بيعمل 5؟"},
    {"w": "le nombre manquant", "m": "العدد الناقص"},
    {"w": "font 5", "m": "يساويان 5"},
    {"w": "Colorie", "m": "لوّن"},
    {"w": "le reste", "m": "الباقي"}
  ],
  "levels": [
    {"title": "Page 12 — les paires qui font 5", "questions": [
      {"q": "Quel nombre fait 5 avec 1 ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "1 + 4 = 5.", "d": 1},
      {"q": "Quel nombre fait 5 avec 2 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "2 + 3 = 5.", "d": 1},
      {"q": "Quel nombre fait 5 avec 3 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "3 + 2 = 5.", "d": 1},
      {"q": "Quel nombre fait 5 avec 4 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "4 + 1 = 5.", "d": 1},
      {"q": "Dans la page 12, combien de points y a-t-il en tout dans chaque image ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "كل صورة فيها خمس نقاط: بعضها أحمر وبعضها أزرق.", "d": 1}
    ]},
    {"title": "Page 12 — Mise en train", "questions": [
      {"q": "Dans la première image, on a 5 en haut et 3 en bas. Quel nombre manque ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "3 + 2 = 5.", "d": 1},
      {"q": "Dans la deuxième image, on a 5 en haut, une case vide et 4. Quel nombre manque ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "1 + 4 = 5.", "d": 1},
      {"q": "Que représente la case vide dans chaque arbre ?", "a": "le nombre manquant", "o": ["le nombre manquant", "le total", "le numéro de l'exercice", "le nombre de pages"], "e": "الخانة الفارغة هي العدد الناقص.", "d": 1},
      {"q": "Combien font 3 et 2 ensemble ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "3 + 2 = 5.", "d": 1},
      {"q": "Combien font 1 et 4 ensemble ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "1 + 4 = 5.", "d": 1}
    ]},
    {"title": "Page 12 — les cercles coloriés", "questions": [
      {"q": "Combien de cercles faut-il dessiner pour trouver le nombre manquant ?", "a": "5", "o": ["3", "4", "5", "10"], "e": "الكتاب يقول: ارسم 5 دوائر.", "d": 1},
      {"q": "Si on colorie 3 cercles sur 5, combien restent non coloriés ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2.", "d": 1},
      {"q": "Si on colorie 4 cercles sur 5, combien restent non coloriés ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "5 − 4 = 1.", "d": 1},
      {"q": "Si 2 cercles ne sont pas coloriés sur 5, combien sont coloriés ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3.", "d": 2},
      {"q": "Si 1 cercle n'est pas colorié sur 5, combien sont coloriés ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "5 − 1 = 4.", "d": 2}
    ]},
    {"title": "Page 13 — Essaie", "questions": [
      {"q": "Essaie (1) : 5 en haut, 2 en bas. Quel nombre manque ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "2 + 3 = 5.", "d": 1},
      {"q": "Essaie (2) : 5 en haut, 4 en bas. Quel nombre manque ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "4 + 1 = 5.", "d": 1},
      {"q": "Essaie (3) : 5 en haut, une case vide puis 3. Quel nombre manque ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "2 + 3 = 5.", "d": 1},
      {"q": "Essaie (4) : 5 en haut, une case vide puis 1. Quel nombre manque ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "4 + 1 = 5.", "d": 1},
      {"q": "Dans l'Essaie, combien y a-t-il d'arbres à compléter ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "في «Essaie» أربع أشجار مرقّمة (1) إلى (4).", "d": 1}
    ]},
    {"title": "Page 13 — Exercice", "questions": [
      {"q": "Exercice (1) : 5 en haut, 1 en bas. Quel nombre manque ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "1 + 4 = 5.", "d": 1},
      {"q": "Exercice (2) : 5 en haut, 3 en bas. Quel nombre manque ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "3 + 2 = 5.", "d": 1},
      {"q": "Exercice (3) : 5 en haut, une case vide puis 2. Quel nombre manque ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "3 + 2 = 5.", "d": 1},
      {"q": "Exercice (4) : 5 en haut, une case vide puis 4. Quel nombre manque ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "1 + 4 = 5.", "d": 1},
      {"q": "Dans l'Exercice, combien y a-t-il d'arbres à compléter ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "في «Exercice» أربع أشجار مرقّمة (1) إلى (4).", "d": 1}
    ]},
    {"title": "Toutes les paires de 5", "questions": [
      {"q": "Combien de paires différentes font 5 ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "الأزواج: 1+4، 2+3، 3+2، 4+1، أي أربعة أزواج.", "d": 2},
      {"q": "2 et 3 font-ils 5 ?", "a": "oui", "o": ["oui", "non, ils font 4", "non, ils font 6", "non, ils font 7"], "e": "2 + 3 = 5.", "d": 1},
      {"q": "4 et 1 font-ils 5 ?", "a": "oui", "o": ["oui", "non, ils font 3", "non, ils font 4", "non, ils font 6"], "e": "4 + 1 = 5.", "d": 1},
      {"q": "Quelle paire ne fait pas 5 ?", "a": "2 et 2", "o": ["1 et 4", "2 et 3", "3 et 2", "2 et 2"], "e": "2 + 2 = 4، وليست 5.", "d": 2},
      {"q": "Combien font 3 et 3 ensemble ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "3 + 3 = 6، وليست 5، فليست زوجًا يكون 5.", "d": 2}
    ]},
    {"title": "Trouver le nombre manquant", "questions": [
      {"q": "5 = 2 + ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3.", "d": 2},
      {"q": "5 = 4 + ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "5 − 4 = 1.", "d": 2},
      {"q": "5 = ? + 3", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2.", "d": 2},
      {"q": "5 = ? + 1", "a": "4", "o": ["2", "3", "4", "5"], "e": "5 − 1 = 4.", "d": 2},
      {"q": "5 = 3 + ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2.", "d": 2}
    ]},
    {"title": "Petits problèmes avec 5", "questions": [
      {"q": "J'ai 2 cercles rouges et des cercles bleus, en tout 5 cercles. Combien de cercles bleus ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3 دوائر زرقاء.", "d": 2},
      {"q": "J'ai 4 cercles rouges et des cercles bleus, en tout 5 cercles. Combien de cercles bleus ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "5 − 4 = 1 دائرة زرقاء.", "d": 2},
      {"q": "J'ai 1 cercle rouge et des cercles bleus, en tout 5 cercles. Combien de cercles bleus ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "5 − 1 = 4 دوائر زرقاء.", "d": 2},
      {"q": "J'ai 3 cercles rouges et 2 cercles bleus. Combien de cercles en tout ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "3 + 2 = 5.", "d": 2},
      {"q": "Il y a 5 biscuits et on en mange 2. Combien en reste-t-il ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3.", "d": 2}
    ]},
    {"title": "Vérifier ses réponses", "questions": [
      {"q": "Si on écrit 5 = 3 + 3, la réponse est-elle juste ?", "a": "non, 3 + 3 = 6", "o": ["oui, c'est juste", "non, 3 + 3 = 6", "non, 3 + 3 = 5", "on ne peut pas savoir"], "e": "3 + 3 = 6، وليست 5، فالجواب خطأ.", "d": 2},
      {"q": "Si on écrit 5 = 2 + 3, la réponse est-elle juste ?", "a": "oui, c'est juste", "o": ["oui, c'est juste", "non, il faut 4", "non, il faut 1", "on ne peut pas savoir"], "e": "2 + 3 = 5، فالجواب صحيح.", "d": 1},
      {"q": "Quel est le nombre qui complète 5 = 1 + ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "1 + 4 = 5.", "d": 1},
      {"q": "Quel est le nombre qui complète 5 = ? + 2 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "3 + 2 = 5.", "d": 2},
      {"q": "Combien font 4 + 1 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "4 + 1 = 5.", "d": 1}
    ]},
    {"title": "Révision du nombre 5", "questions": [
      {"q": "Combien de façons différentes a-t-on d'écrire 5 avec deux nombres de 1 à 4 ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "1+4، 2+3، 3+2، 4+1.", "d": 3},
      {"q": "Quel nombre ajouté à 2 donne 5 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3.", "d": 2},
      {"q": "Quel nombre ajouté à 4 donne 5 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "5 − 4 = 1.", "d": 2},
      {"q": "Dans 5 = 3 + 2, quels sont les deux nombres qui font 5 ?", "a": "3 et 2", "o": ["1 et 3", "3 et 2", "2 et 2", "4 et 2"], "e": "الزوج هو 3 و2.", "d": 1},
      {"q": "Combien de cercles reste-t-il si on en colorie 5 sur 5 ?", "a": "0", "o": ["0", "1", "2", "5"], "e": "لو لوّنّا الخمسة كلها لم يبقَ شيء: 5 − 5 = 0.", "d": 2}
    ]}
  ]
});

/* ===== 1-5 Les nombres de 6 à 10 — pages 14-15 ===== */
registerLesson({
  "id": "p1-mfr-1-5",
  "title": "Les nombres de 6 à 10",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الأول — درس «Les nombres de 6 à 10» (صفحتا الكتاب ١٤ و١٥). نتعلّم الأعداد من ٦ إلى ١٠: شكل كل عدد، واسمه بالفرنساوي، والنقط التي تدلّ عليه (خمس نقاط وخمس نقاط)، ثم نصل كل صورة بعددها.",
  "sections": [
    {"icon": "🔟", "h": "من الكتاب — صفحة ١٤ (Point!)", "html": "<p>«<b>Les nombres de 6 à 10</b>»: <b>6 Six</b>، <b>7 Sept</b>، <b>8 Huit</b>، <b>9 Neuf</b>، <b>10 Dix</b>. وصورة كل عدد بالنقط: الصف الأعلى خمس نقاط دائمًا، والصف الأسفل يزيد نقطة واحدة كل مرة: 6 = 5 + 1، 7 = 5 + 2، 8 = 5 + 3، 9 = 5 + 4، 10 = 5 + 5.</p>"},
    {"icon": "🐜", "h": "صفحة ١٤ — Mise en train", "html": "<p>«<b>Relie chaque image au nombre correct</b>»: <b>7 fourmis</b> (نملات)، و<b>6 fleurs</b> في أُصص (٣ في الأعلى و٣ في الأسفل)، و<b>10 casquettes</b> (كابات: ٣ + ٢ + ٣ + ٢). والأرقام المطبوعة <b>7</b> و<b>10</b> و<b>6</b>، فنصل النمل بـ7، والزهور بـ6، والكابات بـ10.</p>"},
    {"icon": "🍔", "h": "صفحة ١٥ — Essaie", "html": "<p>«<b>Relie chaque image au nombre correct</b>»: <b>8 hamburgers</b> (٤ + ٤)، و<b>6 chats</b> (٣ + ٣)، و<b>9 grenouilles</b> (٤ + ٣ + ٢). والأرقام المطبوعة <b>9</b> و<b>8</b> و<b>6</b>، فنصل الهامبرجر بـ8، والقطط بـ6، والضفادع بـ9.</p>"},
    {"icon": "✏️", "h": "صفحة ١٥ — Exercice", "html": "<p>«(1) <b>Pratiquons</b>»: نكتب كل عدد مرتين: 6 6، 7 7، 8 8، 9 9، 10 10. «(2) <b>Relie chaque image au nombre correct</b>»: <b>10 crabes</b> (سلاطعين: ٤ + ٢ + ٤)، و<b>8 tomates</b>، و<b>7 ballons</b> (٤ في الأعلى و٣ في الأسفل). والأرقام المطبوعة <b>7</b> و<b>8</b> و<b>10</b>.</p>"}
  ],
  "terms": [
    {"w": "Six", "m": "ستة"},
    {"w": "Sept", "m": "سبعة"},
    {"w": "Huit", "m": "ثمانية"},
    {"w": "Neuf", "m": "تسعة"},
    {"w": "Dix", "m": "عشرة"}
  ],
  "levels": [
    {"title": "Page 14 — les nombres de 6 à 10", "questions": [
      {"q": "Comment s'appelle le nombre 6 en français ?", "a": "Six", "o": ["Six", "Sept", "Huit", "Dix"], "e": "6 بالفرنساوي Six.", "d": 1},
      {"q": "Comment s'appelle le nombre 8 en français ?", "a": "Huit", "o": ["Six", "Sept", "Huit", "Neuf"], "e": "8 بالفرنساوي Huit.", "d": 1},
      {"q": "Comment s'appelle le nombre 10 en français ?", "a": "Dix", "o": ["Neuf", "Dix", "Huit", "Sept"], "e": "10 بالفرنساوي Dix.", "d": 1},
      {"q": "Le mot « Neuf » veut dire quel nombre ?", "a": "9", "o": ["6", "7", "9", "10"], "e": "Neuf = تسعة = 9.", "d": 1},
      {"q": "Le mot « Sept » veut dire quel nombre ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "Sept = سبعة = 7.", "d": 1}
    ]},
    {"title": "Page 14 — les points de 6 à 10", "questions": [
      {"q": "Combien de points a le nombre 6 ?", "a": "6", "o": ["5", "6", "7", "10"], "e": "العدد 6 تمثله ست نقاط: خمس في الأعلى وواحدة في الأسفل.", "d": 1},
      {"q": "Dans le nombre 7, combien de points y a-t-il dans la rangée du haut ?", "a": "5", "o": ["2", "3", "5", "7"], "e": "في كل الأعداد من 6 إلى 10 الصف الأعلى خمس نقاط.", "d": 1},
      {"q": "Dans le nombre 8, combien de points y a-t-il dans la rangée du bas ?", "a": "3", "o": ["1", "2", "3", "5"], "e": "8 = 5 + 3، فالصف الأسفل ثلاث نقاط.", "d": 2},
      {"q": "Dans le nombre 10, combien de points y a-t-il dans la rangée du bas ?", "a": "5", "o": ["1", "3", "4", "5"], "e": "10 = 5 + 5.", "d": 2},
      {"q": "Quel nombre a 5 points en haut et 4 points en bas ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "5 + 4 = 9.", "d": 2}
    ]},
    {"title": "Page 14 — Mise en train (Relie)", "questions": [
      {"q": "Combien de fourmis y a-t-il dans la première image ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "عدّينا النمل واحدة واحدة فوجدناه سبعًا.", "d": 2},
      {"q": "Combien de fleurs y a-t-il dans la deuxième image ?", "a": "6", "o": ["5", "6", "7", "10"], "e": "ثلاث زهور في الأعلى وثلاث في الأسفل، أي ست.", "d": 1},
      {"q": "Combien de casquettes y a-t-il dans la troisième image ?", "a": "10", "o": ["6", "8", "9", "10"], "e": "عدّينا الكابات فوجدناها عشرة.", "d": 2},
      {"q": "Quels nombres sont imprimés sous les trois images ?", "a": "7, 10 et 6", "o": ["7, 10 et 6", "7, 6 et 10", "6, 10 et 7", "10, 7 et 6"], "e": "المطبوع هو 7 ثم 10 ثم 6.", "d": 2},
      {"q": "À quel nombre relie-t-on l'image des casquettes ?", "a": "10", "o": ["6", "7", "9", "10"], "e": "الكابات عشر، فنصلها بالعدد 10.", "d": 1}
    ]},
    {"title": "Page 15 — Essaie (Relie)", "questions": [
      {"q": "Combien de hamburgers y a-t-il dans la première image ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "أربعة في الأعلى وأربعة في الأسفل، أي ثمانية.", "d": 2},
      {"q": "Combien de chats y a-t-il dans la deuxième image ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "ثلاثة في الأعلى وثلاثة في الأسفل، أي ستة.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il dans la troisième image ?", "a": "9", "o": ["6", "8", "9", "10"], "e": "أربع في الأعلى وثلاث في الوسط واثنتان في الأسفل، أي تسع.", "d": 2},
      {"q": "Quels nombres sont imprimés sous les images de l'Essaie ?", "a": "9, 8 et 6", "o": ["8, 6 et 9", "9, 8 et 6", "6, 8 et 9", "9, 6 et 8"], "e": "المطبوع هو 9 ثم 8 ثم 6.", "d": 2},
      {"q": "À quel nombre relie-t-on l'image des hamburgers ?", "a": "8", "o": ["6", "8", "9", "10"], "e": "الهامبرجر ثمانية، فنصله بالعدد 8.", "d": 1}
    ]},
    {"title": "Page 15 — Exercice (1) : écrire les nombres", "questions": [
      {"q": "Combien de fois le nombre 7 est-il déjà écrit dans sa ligne ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "في كل سطر مكتوب العدد مرتين باهت ثم خانات فارغة.", "d": 1},
      {"q": "Combien de chiffres a le nombre 10 ?", "a": "2", "o": ["1", "2", "3", "10"], "e": "10 مكوّن من رقمين: 1 و0.", "d": 1},
      {"q": "Quel nombre écrit-on après 8 dans la ligne du 8 ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "بعد 8 يأتي 9.", "d": 1},
      {"q": "Quel nombre écrit-on après 9 dans la ligne du 9 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "بعد 9 يأتي 10.", "d": 1},
      {"q": "Quel nombre vient juste avant 10 ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "قبل 10 يأتي 9.", "d": 1}
    ]},
    {"title": "Page 15 — Exercice (2) (Relie)", "questions": [
      {"q": "Combien de crabes y a-t-il dans la première image ?", "a": "10", "o": ["7", "8", "9", "10"], "e": "أربعة في العمود الأيسر واثنان في الوسط وأربعة في العمود الأيمن، أي عشرة.", "d": 2},
      {"q": "Combien de tomates y a-t-il dans la deuxième image ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "عدّينا الطماطم فوجدناها ثمانية.", "d": 2},
      {"q": "Combien de ballons y a-t-il dans la troisième image ?", "a": "7", "o": ["6", "7", "8", "10"], "e": "أربع بالونات في الأعلى وثلاث في الأسفل، أي سبع.", "d": 2},
      {"q": "Quels nombres sont imprimés sous les images ?", "a": "7, 8 et 10", "o": ["7, 8 et 10", "10, 8 et 7", "8, 7 et 10", "7, 10 et 8"], "e": "المطبوع هو 7 ثم 8 ثم 10.", "d": 2},
      {"q": "À quel nombre relie-t-on l'image des crabes ?", "a": "10", "o": ["7", "8", "9", "10"], "e": "السلاطعين عشرة، فنصلها بالعدد 10.", "d": 1}
    ]},
    {"title": "Cinq points et encore quelques-uns", "questions": [
      {"q": "6, c'est 5 et combien ?", "a": "1", "o": ["1", "2", "3", "5"], "e": "5 + 1 = 6.", "d": 1},
      {"q": "7, c'est 5 et combien ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 + 2 = 7.", "d": 1},
      {"q": "8, c'est 5 et combien ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 + 3 = 8.", "d": 1},
      {"q": "9, c'est 5 et combien ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "5 + 4 = 9.", "d": 1},
      {"q": "10, c'est 5 et combien ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "5 + 5 = 10.", "d": 1}
    ]},
    {"title": "Compter de 6 à 10", "questions": [
      {"q": "Quel nombre vient juste après 6 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "بعد 6 يأتي 7.", "d": 1},
      {"q": "Quel nombre vient juste après 9 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "بعد 9 يأتي 10.", "d": 1},
      {"q": "Quel nombre vient juste avant 8 ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "قبل 8 يأتي 7.", "d": 1},
      {"q": "Quel nombre vient juste avant 6 ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "قبل 6 يأتي 5.", "d": 1},
      {"q": "Combien y a-t-il de nombres de 6 à 10 ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "6، 7، 8، 9، 10: خمسة أعداد.", "d": 2}
    ]},
    {"title": "Comparer de 6 à 10", "questions": [
      {"q": "Quel est le plus grand nombre : 7 ou 9 ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "9 أكبر من 7.", "d": 1},
      {"q": "Quel est le plus petit nombre : 8 ou 6 ?", "a": "6", "o": ["6", "7", "8", "9"], "e": "6 أصغر من 8.", "d": 1},
      {"q": "Les casquettes (10) sont-elles plus ou moins nombreuses que les fourmis (7) ?", "a": "plus nombreuses", "o": ["plus nombreuses", "moins nombreuses", "autant", "on ne peut pas savoir"], "e": "10 أكبر من 7، فالكابات أكثر.", "d": 2},
      {"q": "Combien faut-il ajouter aux fourmis (7) pour égaler les casquettes (10) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "10 − 7 = 3.", "d": 2},
      {"q": "Les chats (6) et les fleurs (6) : y en a-t-il autant ?", "a": "oui, autant", "o": ["oui, autant", "non, plus de chats", "non, plus de fleurs", "on ne peut pas savoir"], "e": "6 = 6، فالعددان متساويان.", "d": 2}
    ]},
    {"title": "Révision de 6 à 10", "questions": [
      {"q": "Combien d'objets y a-t-il en tout dans les trois images de la page 14 (7 + 6 + 10) ?", "a": "23", "o": ["21", "22", "23", "24"], "e": "7 + 6 = 13، و13 + 10 = 23.", "d": 3},
      {"q": "Combien d'objets y a-t-il en tout dans les trois images de l'Essaie de la page 15 (8 + 6 + 9) ?", "a": "23", "o": ["21", "22", "23", "24"], "e": "8 + 6 = 14، و14 + 9 = 23.", "d": 3},
      {"q": "Combien d'objets y a-t-il en tout dans l'exercice 2 de la page 15 (10 + 8 + 7) ?", "a": "25", "o": ["23", "24", "25", "26"], "e": "10 + 8 = 18، و18 + 7 = 25.", "d": 3},
      {"q": "Quel est le plus grand nombre d'objets parmi toutes les images des pages 14 et 15 ?", "a": "10", "o": ["7", "8", "9", "10"], "e": "الأكبر هو عشرة: الكابات والسلاطعين.", "d": 2},
      {"q": "Quel est le plus petit nombre d'objets parmi toutes les images des pages 14 et 15 ?", "a": "6", "o": ["6", "7", "8", "10"], "e": "الأصغر هو ستة: الزهور والقطط.", "d": 2}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-6",
  "title": "Comptons! (de 6 à 10)",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Comptons! (de 6 à 10)» (صفحتا الكتاب ١٦ و١٧). نعدّ الأشياء من ٦ إلى ١٠ ونشير إلى كل شيء بإصبعنا.",
  "sections": [
    {"icon": "👉", "h": "من الكتاب — صفحة ١٦ (Pointe!)", "html": "<p>«<b>Lorsque tu comptes, pointe chaque image avec ton doigt et dis les nombres: Un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix.</b>» عند العدّ نشير إلى كل صورة بإصبعنا ونقول الأعداد بالترتيب. وفي المثال صورة فيها <b>7 canards</b> (سبع بطات) ومكتوب تحتها <b>7</b>، وعلى اليمين البطات مرقّمة من Un إلى Sept.</p>"},
    {"icon": "🐰", "h": "صفحة ١٦ — Mise en train", "html": "<p>«Écris le nombre correspondant à ce que tu vois.» (1) صورة فيها <b>9 lapins</b> (تسعة أرانب): ثلاثة في الأعلى وثلاثة في الوسط وثلاثة في الأسفل. (2) صورة فيها <b>6 balles</b> (ست كرات): ثلاثة في الأعلى وثلاثة في الأسفل. والكتاب كتب الجواب في «Comment résoudre»: (1) 9 و(2) 6.</p>"},
    {"icon": "🦋", "h": "صفحة ١٧ — Essaie", "html": "<p>«Écris le nombre correspondant à ce que tu vois.» (1) <b>8 papillons</b> (ثماني فراشات): ٣ + ٢ + ٣. (2) <b>10 glaces</b> (عشر مثلجات): ٥ + ٥. (3) <b>3 vélos</b> (ثلاث دراجات).</p>"},
    {"icon": "✏️", "h": "صفحة ١٧ — Exercice", "html": "<p>«Écris le nombre correspondant à ce que tu vois.» (1) <b>9 bus</b>: ٢+٢+٢+٢+١. (2) <b>6 poissons-clowns</b>: ٢+٢+٢. (3) <b>5 ours</b> (خمس دببة): ٢+١+٢. (4) <b>4 chevaux</b> (أربعة خيول). (5) <b>10 coccinelles</b> (عشر دعسوقات): ٥+٥.</p>"}
  ],
  "terms": [
    {"w": "Comptons!", "m": "لِنَعُدّ!"},
    {"w": "pointe chaque image", "m": "أشِر إلى كل صورة"},
    {"w": "avec ton doigt", "m": "بإصبعك"},
    {"w": "le nombre correspondant", "m": "العدد المقابل"},
    {"w": "de 6 à 10", "m": "من ٦ إلى ١٠"}
  ],
  "levels": [
    {"title": "Page 16 — Pointe! et Exemple", "questions": [
      {"q": "Combien de canards y a-t-il dans l'exemple de la page 16 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "في مثال صفحة ١٦ سبع بطات، والكتاب كتب تحتها 7.", "d": 1},
      {"q": "Quand on compte, on pointe chaque image ... son doigt.", "a": "avec", "o": ["avec", "sans", "sous", "contre"], "e": "نشير إلى كل صورة بالإصبع مع العدّ.", "d": 1},
      {"q": "Jusqu'à quel nombre compte-t-on dans cette leçon ?", "a": "10", "o": ["5", "6", "10", "20"], "e": "عنوان الدرس: من ٦ إلى ١٠.", "d": 1},
      {"q": "Dans l'exemple, les canards sont numérotés de Un jusqu'à ...", "a": "Sept", "o": ["Cinq", "Six", "Sept", "Dix"], "e": "سبع بطات، فالترقيم ينتهي عند Sept.", "d": 2},
      {"q": "Que dit-on en pointant chaque image ?", "a": "un nombre", "o": ["un nombre", "une lettre", "une couleur", "un dessin"], "e": "نقول عددًا: Un, deux, trois...", "d": 1}
    ]},
    {"title": "Page 16 — Mise en train", "questions": [
      {"q": "Combien de lapins y a-t-il dans l'image (1) de la page 16 ?", "a": "9", "o": ["8", "9", "10", "7"], "e": "٣ + ٣ + ٣ = ٩ أرانب.", "d": 1},
      {"q": "Combien de balles y a-t-il dans l'image (2) de la page 16 ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "٣ + ٣ = ٦ كرات.", "d": 1},
      {"q": "Quel groupe a le plus d'objets : les lapins ou les balles ?", "a": "les lapins", "o": ["les lapins", "les balles", "autant", "on ne peut pas savoir"], "e": "٩ أكبر من ٦.", "d": 2},
      {"q": "Combien de lapins de plus que de balles ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "9 − 6 = 3.", "d": 2},
      {"q": "Combien d'objets en tout dans les deux images (9 + 6) ?", "a": "15", "o": ["13", "14", "15", "16"], "e": "9 + 6 = 15.", "d": 2}
    ]},
    {"title": "Page 17 — Essaie", "questions": [
      {"q": "Combien de papillons y a-t-il dans l'image (1) ?", "a": "8", "o": ["7", "8", "9", "10"], "e": "٣ + ٢ + ٣ = ٨ فراشات.", "d": 1},
      {"q": "Combien de glaces y a-t-il dans l'image (2) ?", "a": "10", "o": ["8", "9", "10", "7"], "e": "٥ + ٥ = ١٠ مثلجات.", "d": 1},
      {"q": "Combien de vélos y a-t-il dans l'image (3) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "ثلاث دراجات في الصورة.", "d": 1},
      {"q": "Quel groupe de l'Essaie a le plus d'objets ?", "a": "les glaces", "o": ["les papillons", "les glaces", "les vélos", "autant"], "e": "١٠ أكبر من ٨ وأكبر من ٣.", "d": 2},
      {"q": "Combien d'objets en tout dans l'Essaie (8 + 10 + 3) ?", "a": "21", "o": ["20", "21", "22", "23"], "e": "8 + 10 = 18، و18 + 3 = 21.", "d": 2}
    ]},
    {"title": "Page 17 — Exercice (1) et (2)", "questions": [
      {"q": "Combien de bus y a-t-il dans l'image (1) ?", "a": "9", "o": ["8", "9", "10", "7"], "e": "٢ + ٢ + ٢ + ٢ + ١ = ٩ حافلات.", "d": 1},
      {"q": "Combien de poissons-clowns y a-t-il dans l'image (2) ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "٢ + ٢ + ٢ = ٦ أسماك.", "d": 1},
      {"q": "Combien de bus de plus que de poissons-clowns ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "9 − 6 = 3.", "d": 2},
      {"q": "Combien d'objets en tout dans ces deux images (9 + 6) ?", "a": "15", "o": ["14", "15", "16", "17"], "e": "9 + 6 = 15.", "d": 2},
      {"q": "Combien de bus jaunes y a-t-il dans l'image (1) ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "حافلة صفراء واحدة في كل صف من الصفوف الأربعة الأولى، وواحدة في الصف الأخير: ٥ حافلات صفراء، ومعها ١ زرقاء و٢ تركوازية و١ وردية = ٩.", "d": 3}
    ]},
    {"title": "Page 17 — Exercice (3) et (4)", "questions": [
      {"q": "Combien d'ours y a-t-il dans l'image (3) ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "٢ + ١ + ٢ = ٥ دببة.", "d": 1},
      {"q": "Combien de chevaux y a-t-il dans l'image (4) ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "٢ + ٢ = ٤ خيول.", "d": 1},
      {"q": "Combien d'objets en tout dans ces deux images (5 + 4) ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "5 + 4 = 9.", "d": 2},
      {"q": "Combien d'ours de plus que de chevaux ?", "a": "1", "o": ["1", "2", "3", "0"], "e": "5 − 4 = 1.", "d": 2},
      {"q": "Les ours et les chevaux : y en a-t-il autant ?", "a": "non, plus d'ours", "o": ["oui, autant", "non, plus d'ours", "non, plus de chevaux", "on ne peut pas savoir"], "e": "٥ دببة و٤ خيول، فالدببة أكثر بواحد.", "d": 2}
    ]},
    {"title": "Page 17 — Exercice (5)", "questions": [
      {"q": "Combien de coccinelles y a-t-il dans l'image (5) ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "٥ + ٥ = ١٠ دعسوقات.", "d": 1},
      {"q": "Combien de coccinelles par rangée ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "صفّان، في كل صف خمس دعسوقات.", "d": 1},
      {"q": "Combien de coccinelles sont jaunes ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "واحدة صفراء في الصف الأعلى وواحدة في الصف الأسفل.", "d": 2},
      {"q": "Combien de coccinelles sont rouges ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "10 − 2 = 8 دعسوقات حمراء.", "d": 2},
      {"q": "Combien de coccinelles jaunes de moins que de rouges ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "8 − 2 = 6.", "d": 3}
    ]},
    {"title": "Comparer les images des pages 16 et 17", "questions": [
      {"q": "Quelle image a le plus d'objets ?", "a": "les glaces (10)", "o": ["les glaces (10)", "les lapins (9)", "les bus (9)", "les papillons (8)"], "e": "أكبر عدد في صورة واحدة هو ١٠ (المثلجات والدعسوقات).", "d": 2},
      {"q": "Quelle image a le moins d'objets ?", "a": "les vélos (3)", "o": ["les vélos (3)", "les chevaux (4)", "les balles (6)", "les canards (7)"], "e": "أصغر عدد هو ٣ دراجات.", "d": 2},
      {"q": "Les papillons (8) et les lapins (9) : que peut-on dire ?", "a": "il y a plus de lapins", "o": ["il y a plus de lapins", "il y a plus de papillons", "il y en a autant", "on ne peut pas savoir"], "e": "٩ أكبر من ٨.", "d": 2},
      {"q": "Combien d'objets en tout dans les cinq images de l'Exercice (9 + 6 + 5 + 4 + 10) ?", "a": "34", "o": ["32", "33", "34", "35"], "e": "9 + 6 = 15، و15 + 5 = 20، و20 + 4 = 24، و24 + 10 = 34.", "d": 3},
      {"q": "Les coccinelles (10) et les glaces (10) : y en a-t-il autant ?", "a": "oui, autant", "o": ["oui, autant", "non, plus de glaces", "non, plus de coccinelles", "on ne peut pas savoir"], "e": "١٠ = ١٠، فالعددان متساويان.", "d": 2}
    ]},
    {"title": "Compter de 6 à 10", "questions": [
      {"q": "Quel nombre vient juste après 6 ?", "a": "7", "o": ["5", "7", "8", "9"], "e": "بعد الستة يأتي السبعة.", "d": 1},
      {"q": "Quel nombre vient juste avant 10 ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "قبل العشرة يأتي التسعة.", "d": 1},
      {"q": "De 6 à 10, combien y a-t-il de nombres ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "6, 7, 8, 9, 10: خمسة أعداد.", "d": 2},
      {"q": "Quel est le plus grand : 7 ou 9 ?", "a": "9", "o": ["7", "8", "9", "aucun"], "e": "٩ أكبر من ٧.", "d": 1},
      {"q": "Dans la liste 8, 6, 10, 7, quel nombre est le deuxième ?", "a": "6", "o": ["6", "7", "8", "10"], "e": "الترتيب كما هو مكتوب: الثامن أولًا ثم الستة.", "d": 2}
    ]},
    {"title": "Écrire le nombre", "questions": [
      {"q": "Écris en chiffres : neuf.", "a": "9", "o": ["6", "8", "9", "10"], "e": "neuf = ٩.", "d": 1},
      {"q": "Écris en chiffres : dix.", "a": "10", "o": ["9", "10", "11", "8"], "e": "dix = ١٠.", "d": 1},
      {"q": "Écris en chiffres : six.", "a": "6", "o": ["5", "6", "7", "9"], "e": "six = ٦.", "d": 1},
      {"q": "Écris en chiffres : huit.", "a": "8", "o": ["6", "7", "8", "9"], "e": "huit = ٨.", "d": 1},
      {"q": "Combien de doigts y a-t-il sur une main ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "في اليد الواحدة خمسة أصابع.", "d": 1}
    ]},
    {"title": "Révision de la leçon 1-6", "questions": [
      {"q": "Combien d'objets en tout : les lapins, les balles et les papillons (9 + 6 + 8) ?", "a": "23", "o": ["22", "23", "24", "25"], "e": "9 + 6 = 15، و15 + 8 = 23.", "d": 2},
      {"q": "Combien d'objets en tout : les bus, les poissons-clowns et les ours (9 + 6 + 5) ?", "a": "20", "o": ["19", "20", "21", "22"], "e": "9 + 6 = 15، و15 + 5 = 20.", "d": 2},
      {"q": "Combien d'objets en tout : les chevaux et les coccinelles (4 + 10) ?", "a": "14", "o": ["13", "14", "15", "16"], "e": "4 + 10 = 14.", "d": 2},
      {"q": "Combien d'objets en tout sur les pages 16 et 17 (15 + 55) ?", "a": "70", "o": ["65", "68", "70", "72"], "e": "صفحة ١٦: 9 + 6 = 15. صفحة ١٧: 8 + 10 + 3 + 9 + 6 + 5 + 4 + 10 = 55. والمجموع 70.", "d": 3},
      {"q": "Quel est le plus grand nombre d'objets dans une seule image de la leçon ?", "a": "10", "o": ["8", "9", "10", "15"], "e": "أكبر عدد في صورة واحدة هو ١٠: المثلجات والدعسوقات.", "d": 2}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-7",
  "title": "Qu'est-ce qui fait 6 ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Qu'est-ce qui fait 6 ?» (صفحتا الكتاب ١٨ و١٩). نبحث عن العددين اللذين مجموعهما ٦.",
  "sections": [
    {"icon": "🔴", "h": "من الكتاب — صفحة ١٨ (Pointe!)", "html": "<p>«<b>Quels sont les deux nombres qui font 6 ?</b>» العددان اللذان مجموعهما ٦ هما: <b>1 et 5</b> (١ و٥)، <b>2 et 4</b>، <b>3 et 3</b>، <b>4 et 2</b>، <b>5 et 1</b>. وفي كل سطر صورة فيها ٦ دوائر: دوائر حمراء بعدد العدد الأول ودوائر زرقاء بعدد العدد الثاني.</p>"},
    {"icon": "🌳", "h": "صفحة ١٨ — Mise en train", "html": "<p>«Quels sont les deux nombres qui font 6 ? Écris le nombre manquant dans la case.» (1) شجرة فيها <b>6</b> وفرعان: <b>2</b> ومربع فارغ، فالمطلوب <b>4</b> لأن 2 + 4 = 6. (2) شجرة فيها <b>6</b> ومربع فارغ و<b>5</b>، فالمطلوب <b>1</b> لأن 1 + 5 = 6.</p>"},
    {"icon": "✍️", "h": "صفحة ١٨ — Comment résoudre", "html": "<p>«Dessine 6 cercles. Colorie le nombre que tu connais, puis compte le reste.» نرسم ٦ دوائر، نلوّن العدد المعلوم ونعدّ الباقي. (1) 6 = 2 + <b>4</b>: نلوّن دائرتين، فيبقى ٤ غير ملوّنة. (2) 6 = 1 + <b>5</b>: نلوّن ٥ دوائر، فتبقى واحدة غير ملوّنة.</p>"},
    {"icon": "✏️", "h": "صفحتا ١٨ و١٩ — Essaie et Exercice", "html": "<p>«Quels sont les deux nombres qui font 6 ? Écris le nombre manquant dans la case.» في <b>Essaie</b>: (1) 6 = 3 + <b>3</b>، (2) 6 = 4 + <b>2</b>، (3) 6 = <b>5</b> + 1، (4) 6 = <b>4</b> + 2. وفي <b>Exercice</b>: (1) 6 = 5 + <b>1</b>، (2) 6 = 1 + <b>5</b>، (3) 6 = <b>2</b> + 4، (4) 6 = <b>3</b> + 3.</p>"}
  ],
  "terms": [
    {"w": "Qu'est-ce qui fait 6 ?", "m": "ما الذي يساوي ٦؟"},
    {"w": "les deux nombres", "m": "العددان"},
    {"w": "le nombre manquant", "m": "العدد الناقص"},
    {"w": "dans la case", "m": "في المربع"},
    {"w": "font 6", "m": "يساويان ٦"}
  ],
  "levels": [
    {"title": "Page 18 — Pointe!", "questions": [
      {"q": "Quels sont les deux nombres qui font 6 ? 1 et ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "1 + 5 = 6.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 6 ? 2 et ...", "a": "4", "o": ["2", "3", "4", "5"], "e": "2 + 4 = 6.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 6 ? 3 et ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "3 + 3 = 6.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 6 ? 4 et ...", "a": "2", "o": ["1", "2", "3", "4"], "e": "4 + 2 = 6.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 6 ? 5 et ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "5 + 1 = 6.", "d": 1}
    ]},
    {"title": "Page 18 — Mise en train", "questions": [
      {"q": "Dans l'arbre (1) de la page 18 : 6 se partage en 2 et ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "2 + 4 = 6، فالمربع الفارغ فيه 4.", "d": 1},
      {"q": "Dans l'arbre (2) de la page 18 : 6 se partage en ... et 5", "a": "1", "o": ["1", "2", "3", "5"], "e": "1 + 5 = 6، فالمربع الفارغ فيه 1.", "d": 1},
      {"q": "Combien de nombres écrits y a-t-il dans chaque arbre (sans compter la case vide) ?", "a": "2", "o": ["1", "2", "3", "6"], "e": "في كل شجرة العدد 6 والعدد المعلوم على أحد الفرعين.", "d": 2},
      {"q": "2 + 4 = ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "2 + 4 = 6.", "d": 1},
      {"q": "1 + 5 = ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "1 + 5 = 6.", "d": 1}
    ]},
    {"title": "Page 18 — Comment résoudre", "questions": [
      {"q": "Pour résoudre 6 = 2 + 4, combien de cercles dessine-t-on ?", "a": "6", "o": ["2", "4", "6", "10"], "e": "الكتاب يقول: ارسم ٦ دوائر.", "d": 2},
      {"q": "On colorie 2 cercles. Combien de cercles ne sont pas coloriés ?", "a": "4", "o": ["2", "3", "4", "6"], "e": "6 − 2 = 4.", "d": 2},
      {"q": "Pour 6 = 1 + 5, on colorie 5 cercles. Combien de cercles ne sont pas coloriés ?", "a": "1", "o": ["1", "2", "4", "5"], "e": "6 − 5 = 1.", "d": 2},
      {"q": "6 = 2 + ...", "a": "4", "o": ["2", "3", "4", "5"], "e": "6 − 2 = 4.", "d": 1},
      {"q": "6 = 1 + ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "6 − 1 = 5.", "d": 1}
    ]},
    {"title": "Page 19 — Essaie", "questions": [
      {"q": "Essaie (1) : 6 = 3 + ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "6 − 3 = 3.", "d": 1},
      {"q": "Essaie (2) : 6 = 4 + ...", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 − 4 = 2.", "d": 1},
      {"q": "Essaie (3) : 6 = ... + 1", "a": "5", "o": ["3", "4", "5", "6"], "e": "6 − 1 = 5.", "d": 1},
      {"q": "Essaie (4) : 6 = ... + 2", "a": "4", "o": ["2", "3", "4", "5"], "e": "6 − 2 = 4.", "d": 1},
      {"q": "Dans l'Essaie, quel est le plus grand nombre manquant ?", "a": "5", "o": ["2", "3", "4", "5"], "e": "الأعداد الناقصة: 3، 2، 5، 4، وأكبرها 5.", "d": 2}
    ]},
    {"title": "Page 19 — Exercice", "questions": [
      {"q": "Exercice (1) : 6 = 5 + ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "6 − 5 = 1.", "d": 1},
      {"q": "Exercice (2) : 6 = 1 + ...", "a": "5", "o": ["2", "3", "4", "5"], "e": "6 − 1 = 5.", "d": 1},
      {"q": "Exercice (3) : 6 = ... + 4", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 − 4 = 2.", "d": 1},
      {"q": "Exercice (4) : 6 = ... + 3", "a": "3", "o": ["2", "3", "4", "5"], "e": "6 − 3 = 3.", "d": 1},
      {"q": "Dans l'Exercice, quel est le plus petit nombre manquant ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "الأعداد الناقصة: 1، 5، 2، 3، وأصغرها 1.", "d": 2}
    ]},
    {"title": "Trouve le nombre manquant", "questions": [
      {"q": "4 + ... = 6", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 − 4 = 2.", "d": 1},
      {"q": "5 + ... = 6", "a": "1", "o": ["1", "2", "3", "4"], "e": "6 − 5 = 1.", "d": 1},
      {"q": "... + 3 = 6", "a": "3", "o": ["2", "3", "4", "5"], "e": "6 − 3 = 3.", "d": 1},
      {"q": "2 + ... = 6", "a": "4", "o": ["2", "3", "4", "5"], "e": "6 − 2 = 4.", "d": 1},
      {"q": "... + 2 = 6", "a": "4", "o": ["3", "4", "5", "6"], "e": "6 − 2 = 4.", "d": 1}
    ]},
    {"title": "Vrai ou faux : font-ils 6 ?", "questions": [
      {"q": "Est-ce que 3 et 3 font 6 ?", "a": "oui", "o": ["oui", "non, ils font 5", "non, ils font 7", "on ne peut pas savoir"], "e": "3 + 3 = 6.", "d": 1},
      {"q": "Est-ce que 2 et 5 font 6 ?", "a": "non, ils font 7", "o": ["oui", "non, ils font 7", "non, ils font 6", "non, ils font 8"], "e": "2 + 5 = 7، وليس 6.", "d": 2},
      {"q": "Est-ce que 1 et 5 font 6 ?", "a": "oui", "o": ["oui", "non, ils font 5", "non, ils font 7", "on ne peut pas savoir"], "e": "1 + 5 = 6.", "d": 1},
      {"q": "Est-ce que 4 et 2 font 6 ?", "a": "oui", "o": ["oui", "non, ils font 5", "non, ils font 7", "on ne peut pas savoir"], "e": "4 + 2 = 6.", "d": 1},
      {"q": "Est-ce que 4 et 4 font 6 ?", "a": "non, ils font 8", "o": ["oui", "non, ils font 7", "non, ils font 8", "non, ils font 6"], "e": "4 + 4 = 8، وليس 6.", "d": 2}
    ]},
    {"title": "Combien faut-il ajouter ?", "questions": [
      {"q": "Combien faut-il ajouter à 3 pour faire 6 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "3 + 3 = 6.", "d": 2},
      {"q": "Combien faut-il ajouter à 5 pour faire 6 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "5 + 1 = 6.", "d": 2},
      {"q": "Combien faut-il ajouter à 4 pour faire 6 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "4 + 2 = 6.", "d": 2},
      {"q": "Combien faut-il ajouter à 1 pour faire 6 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "1 + 5 = 6.", "d": 2},
      {"q": "Combien faut-il ajouter à 2 pour faire 6 ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "2 + 4 = 6.", "d": 2}
    ]},
    {"title": "Calculer avec 6", "questions": [
      {"q": "3 + 3 = ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "3 + 3 = 6.", "d": 1},
      {"q": "4 + 2 = ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "4 + 2 = 6.", "d": 1},
      {"q": "5 + 1 = ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "5 + 1 = 6.", "d": 1},
      {"q": "Écris en chiffres le nombre six.", "a": "6", "o": ["4", "5", "6", "9"], "e": "six = ٦.", "d": 1},
      {"q": "Quel nombre est plus grand que 5 et plus petit que 7 ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "العدد الذي بين ٥ و٧ هو ٦.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-7", "questions": [
      {"q": "Combien de couples de nombres différents font 6 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "1+5، 2+4، 3+3، 4+2، 5+1: خمسة أزواج.", "d": 3},
      {"q": "Quel couple de nombres qui font 6 est formé de deux nombres égaux ?", "a": "3 et 3", "o": ["1 et 5", "2 et 4", "3 et 3", "4 et 2"], "e": "3 + 3 = 6، والعددان متساويان.", "d": 2},
      {"q": "Combien d'arbres à compléter y a-t-il en tout dans l'Essaie et l'Exercice (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "٤ في Essaie و٤ في Exercice = ٨.", "d": 2},
      {"q": "Exercice (3) : 6 = ... + 4. Quelle est la réponse ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 − 4 = 2.", "d": 1},
      {"q": "Quel est le plus grand nombre manquant de toute la leçon ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "أكبر عدد ناقص في التمارين هو 5.", "d": 3}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-8",
  "title": "Qu'est-ce qui fait 7 ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Qu'est-ce qui fait 7 ?» (صفحتا الكتاب ٢٠ و٢١). نبحث عن العددين اللذين مجموعهما ٧.",
  "sections": [
    {"icon": "🔴", "h": "من الكتاب — صفحة ٢٠ (Pointe!)", "html": "<p>«<b>Quels sont les deux nombres qui font 7 ?</b>» العددان اللذان مجموعهما ٧: <b>1 et 6</b>، <b>2 et 5</b>، <b>3 et 4</b>، <b>4 et 3</b>، <b>5 et 2</b>، <b>6 et 1</b>. وكل سطر فيه صورة بـ٧ دوائر: حمراء بعدد العدد الأول وزرقاء بعدد العدد الثاني.</p>"},
    {"icon": "🌳", "h": "صفحة ٢٠ — Mise en train", "html": "<p>«Quels sont les deux nombres qui font 7 ? Écris le nombre manquant dans la case.» (1) 7 = 6 + <b>1</b>. (2) 7 = <b>4</b> + 3.</p>"},
    {"icon": "✍️", "h": "صفحة ٢٠ — Comment résoudre", "html": "<p>«Dessine 7 cercles. Colorie le nombre que tu connais, puis compte le reste.» (1) 7 = 6 + <b>1</b>: نلوّن ٦ دوائر، فتبقى واحدة غير ملوّنة. (2) 7 = 4 + <b>3</b>: نلوّن ٣ دوائر، فيبقى ٤ غير ملوّنة.</p>"},
    {"icon": "✏️", "h": "صفحة ٢١ — Essaie et Exercice", "html": "<p>«Quels sont les deux nombres qui font 7 ? Écris le nombre manquant dans la case.» في <b>Essaie</b>: (1) 7 = 2 + <b>5</b>، (2) 7 = 4 + <b>3</b>، (3) 7 = <b>6</b> + 1، (4) 7 = <b>1</b> + 6. وفي <b>Exercice</b>: (1) 7 = 1 + <b>6</b>، (2) 7 = 5 + <b>2</b>، (3) 7 = <b>5</b> + 2، (4) 7 = <b>3</b> + 4.</p>"}
  ],
  "terms": [
    {"w": "Qu'est-ce qui fait 7 ?", "m": "ما الذي يساوي ٧؟"},
    {"w": "font 7", "m": "يساويان ٧"},
    {"w": "Écris le nombre manquant", "m": "اكتب العدد الناقص"},
    {"w": "dessine 7 cercles", "m": "ارسم ٧ دوائر"},
    {"w": "compte le reste", "m": "عُدّ الباقي"}
  ],
  "levels": [
    {"title": "Page 20 — Pointe!", "questions": [
      {"q": "Quels sont les deux nombres qui font 7 ? 1 et ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "1 + 6 = 7.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 7 ? 2 et ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "2 + 5 = 7.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 7 ? 3 et ...", "a": "4", "o": ["2", "3", "4", "5"], "e": "3 + 4 = 7.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 7 ? 4 et ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "4 + 3 = 7.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 7 ? 5 et ...", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 + 2 = 7.", "d": 1}
    ]},
    {"title": "Page 20 — Mise en train", "questions": [
      {"q": "Dans l'arbre (1) de la page 20 : 7 se partage en 6 et ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "6 + 1 = 7.", "d": 1},
      {"q": "Dans l'arbre (2) de la page 20 : 7 se partage en ... et 3", "a": "4", "o": ["2", "3", "4", "5"], "e": "4 + 3 = 7.", "d": 1},
      {"q": "6 + 1 = ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "6 + 1 = 7.", "d": 1},
      {"q": "4 + 3 = ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "4 + 3 = 7.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 7 ? 6 et ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "6 + 1 = 7.", "d": 1}
    ]},
    {"title": "Page 20 — Comment résoudre", "questions": [
      {"q": "Pour trouver les deux nombres qui font 7, combien de cercles dessine-t-on ?", "a": "7", "o": ["5", "6", "7", "10"], "e": "الكتاب يقول: ارسم ٧ دوائر.", "d": 2},
      {"q": "Dans 7 = 6 + 1, on colorie 6 cercles. Combien de cercles ne sont pas coloriés ?", "a": "1", "o": ["1", "2", "3", "6"], "e": "7 − 6 = 1.", "d": 2},
      {"q": "Dans 7 = 4 + 3, on colorie 3 cercles. Combien de cercles ne sont pas coloriés ?", "a": "4", "o": ["3", "4", "5", "7"], "e": "7 − 3 = 4.", "d": 2},
      {"q": "7 = 6 + ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "7 − 6 = 1.", "d": 1},
      {"q": "7 = 4 + ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "7 − 4 = 3.", "d": 1}
    ]},
    {"title": "Page 21 — Essaie", "questions": [
      {"q": "Essaie (1) : 7 = 2 + ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "7 − 2 = 5.", "d": 1},
      {"q": "Essaie (2) : 7 = 4 + ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "7 − 4 = 3.", "d": 1},
      {"q": "Essaie (3) : 7 = ... + 1", "a": "6", "o": ["4", "5", "6", "7"], "e": "7 − 1 = 6.", "d": 1},
      {"q": "Essaie (4) : 7 = ... + 6", "a": "1", "o": ["1", "2", "3", "4"], "e": "7 − 6 = 1.", "d": 1},
      {"q": "Dans l'Essaie, quel est le plus grand nombre manquant ?", "a": "6", "o": ["3", "4", "5", "6"], "e": "الأعداد الناقصة: 5، 3، 6، 1، وأكبرها 6.", "d": 2}
    ]},
    {"title": "Page 21 — Exercice", "questions": [
      {"q": "Exercice (1) : 7 = 1 + ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "7 − 1 = 6.", "d": 1},
      {"q": "Exercice (2) : 7 = 5 + ...", "a": "2", "o": ["1", "2", "3", "4"], "e": "7 − 5 = 2.", "d": 1},
      {"q": "Exercice (3) : 7 = ... + 2", "a": "5", "o": ["3", "4", "5", "6"], "e": "7 − 2 = 5.", "d": 1},
      {"q": "Exercice (4) : 7 = ... + 4", "a": "3", "o": ["2", "3", "4", "5"], "e": "7 − 4 = 3.", "d": 1},
      {"q": "Dans l'Exercice, quel est le plus petit nombre manquant ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "الأعداد الناقصة: 6، 2، 5، 3، وأصغرها 2.", "d": 2}
    ]},
    {"title": "Trouve le nombre manquant", "questions": [
      {"q": "6 + ... = 7", "a": "1", "o": ["1", "2", "3", "4"], "e": "7 − 6 = 1.", "d": 1},
      {"q": "2 + ... = 7", "a": "5", "o": ["3", "4", "5", "6"], "e": "7 − 2 = 5.", "d": 1},
      {"q": "... + 5 = 7", "a": "2", "o": ["1", "2", "3", "4"], "e": "7 − 5 = 2.", "d": 1},
      {"q": "3 + ... = 7", "a": "4", "o": ["2", "3", "4", "5"], "e": "7 − 3 = 4.", "d": 1},
      {"q": "... + 1 = 7", "a": "6", "o": ["4", "5", "6", "7"], "e": "7 − 1 = 6.", "d": 1}
    ]},
    {"title": "Vrai ou faux : font-ils 7 ?", "questions": [
      {"q": "Est-ce que 3 et 4 font 7 ?", "a": "oui", "o": ["oui", "non, ils font 6", "non, ils font 8", "on ne peut pas savoir"], "e": "3 + 4 = 7.", "d": 1},
      {"q": "Est-ce que 2 et 4 font 7 ?", "a": "non, ils font 6", "o": ["oui", "non, ils font 6", "non, ils font 8", "non, ils font 7"], "e": "2 + 4 = 6، وليس 7.", "d": 2},
      {"q": "Est-ce que 1 et 6 font 7 ?", "a": "oui", "o": ["oui", "non, ils font 6", "non, ils font 8", "on ne peut pas savoir"], "e": "1 + 6 = 7.", "d": 1},
      {"q": "Est-ce que 5 et 2 font 7 ?", "a": "oui", "o": ["oui", "non, ils font 6", "non, ils font 8", "on ne peut pas savoir"], "e": "5 + 2 = 7.", "d": 1},
      {"q": "Est-ce que 5 et 5 font 7 ?", "a": "non, ils font 10", "o": ["oui", "non, ils font 8", "non, ils font 9", "non, ils font 10"], "e": "5 + 5 = 10، وليس 7.", "d": 2}
    ]},
    {"title": "Combien faut-il ajouter ?", "questions": [
      {"q": "Combien faut-il ajouter à 4 pour faire 7 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "4 + 3 = 7.", "d": 2},
      {"q": "Combien faut-il ajouter à 5 pour faire 7 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 + 2 = 7.", "d": 2},
      {"q": "Combien faut-il ajouter à 6 pour faire 7 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "6 + 1 = 7.", "d": 2},
      {"q": "Combien faut-il ajouter à 2 pour faire 7 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "2 + 5 = 7.", "d": 2},
      {"q": "Combien faut-il ajouter à 3 pour faire 7 ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "3 + 4 = 7.", "d": 2}
    ]},
    {"title": "Calculer avec 7", "questions": [
      {"q": "3 + 4 = ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "3 + 4 = 7.", "d": 1},
      {"q": "5 + 2 = ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "5 + 2 = 7.", "d": 1},
      {"q": "1 + 6 = ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "1 + 6 = 7.", "d": 1},
      {"q": "Écris en chiffres le nombre sept.", "a": "7", "o": ["6", "7", "8", "9"], "e": "sept = ٧.", "d": 1},
      {"q": "Quel nombre est plus grand que 6 et plus petit que 8 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "العدد الذي بين ٦ و٨ هو ٧.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-8", "questions": [
      {"q": "Combien de couples de nombres différents font 7 ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "1+6، 2+5، 3+4، 4+3، 5+2، 6+1: ستة أزواج.", "d": 3},
      {"q": "Existe-t-il deux nombres égaux qui font 7 ?", "a": "non, aucun", "o": ["oui, 3 et 3", "oui, 4 et 3", "non, aucun", "oui, 2 et 5"], "e": "٧ عدد فردي، فلا يوجد عددان متساويان مجموعهما ٧.", "d": 3},
      {"q": "Combien d'arbres à compléter y a-t-il en tout dans l'Essaie et l'Exercice (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "٤ + ٤ = ٨ أشجار.", "d": 2},
      {"q": "Quel est le plus grand nombre manquant de toute la leçon ?", "a": "6", "o": ["3", "4", "5", "6"], "e": "أكبر عدد ناقص في التمارين هو 6.", "d": 3},
      {"q": "Quel est le plus petit nombre manquant de toute la leçon ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "أصغر عدد ناقص هو 1.", "d": 3}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-9",
  "title": "Qu'est-ce qui fait 8 ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Qu'est-ce qui fait 8 ?» (صفحتا الكتاب ٢٢ و٢٣). نبحث عن العددين اللذين مجموعهما ٨.",
  "sections": [
    {"icon": "🔴", "h": "من الكتاب — صفحة ٢٢ (Pointe!)", "html": "<p>«<b>Quels sont les deux nombres qui font 8 ?</b>» الأزواج هي: <b>1 et 7</b>، <b>2 et 6</b>، <b>3 et 5</b>، <b>4 et 4</b>، <b>5 et 3</b>، <b>6 et 2</b>، <b>7 et 1</b>، وكل زوج من ٨ دوائر.</p>"},
    {"icon": "🌳", "h": "صفحة ٢٢ — Mise en train", "html": "<p>«Quels sont les deux nombres qui font 8 ? Écris le nombre manquant dans la case.» (1) 8 = 2 + <b>6</b>. (2) 8 = <b>3</b> + 5.</p>"},
    {"icon": "✍️", "h": "صفحة ٢٢ — Comment résoudre", "html": "<p>«Dessine 8 cercles. Colorie le nombre que tu connais, puis compte le reste.» (1) 8 = 2 + <b>6</b>: نلوّن دائرتين فيبقى ٦. (2) 8 = 3 + <b>5</b>: نلوّن ٥ دوائر فيبقى ٣ غير ملوّنة.</p>"},
    {"icon": "✏️", "h": "صفحة ٢٣ — Essaie et Exercice", "html": "<p>في <b>Essaie</b>: (1) 8 = 1 + <b>7</b>، (2) 8 = 6 + <b>2</b>، (3) 8 = <b>4</b> + 4، (4) 8 = <b>5</b> + 3. وفي <b>Exercice</b>: (1) 8 = 4 + <b>4</b>، (2) 8 = 7 + <b>1</b>، (3) 8 = <b>2</b> + 6، (4) 8 = <b>6</b> + 2.</p>"}
  ],
  "terms": [
    {"w": "Qu'est-ce qui fait 8 ?", "m": "ما الذي يساوي ٨؟"},
    {"w": "font 8", "m": "يساويان ٨"},
    {"w": "Dessine 8 cercles", "m": "ارسم ٨ دوائر"},
    {"w": "compte le reste", "m": "عُدّ الباقي"},
    {"w": "exactement", "m": "بالضبط"}
  ],
  "levels": [
    {"title": "Page 22 — Pointe!", "questions": [
      {"q": "Quels sont les deux nombres qui font 8 ? 1 et ...", "a": "7", "o": ["5", "6", "7", "8"], "e": "1 + 7 = 8.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 8 ? 2 et ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "2 + 6 = 8.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 8 ? 3 et ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "3 + 5 = 8.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 8 ? 4 et ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "4 + 4 = 8.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 8 ? 5 et ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 + 3 = 8.", "d": 1}
    ]},
    {"title": "Page 22 — Mise en train", "questions": [
      {"q": "Dans l'arbre (1) de la page 22 : 8 se partage en 2 et ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "2 + 6 = 8.", "d": 1},
      {"q": "Dans l'arbre (2) de la page 22 : 8 se partage en ... et 5", "a": "3", "o": ["2", "3", "4", "5"], "e": "3 + 5 = 8.", "d": 1},
      {"q": "2 + 6 = ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "2 + 6 = 8.", "d": 1},
      {"q": "3 + 5 = ?", "a": "8", "o": ["7", "8", "9", "10"], "e": "3 + 5 = 8.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 8 ? 7 et ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "7 + 1 = 8.", "d": 1}
    ]},
    {"title": "Page 22 — Comment résoudre", "questions": [
      {"q": "Pour trouver les deux nombres qui font 8, combien de cercles dessine-t-on ?", "a": "8", "o": ["6", "7", "8", "10"], "e": "الكتاب يقول: ارسم ٨ دوائر.", "d": 2},
      {"q": "Dans 8 = 2 + 6, on colorie 2 cercles. Combien de cercles ne sont pas coloriés ?", "a": "6", "o": ["2", "4", "6", "8"], "e": "8 − 2 = 6.", "d": 2},
      {"q": "Dans 8 = 3 + 5, on colorie 5 cercles. Combien de cercles ne sont pas coloriés ?", "a": "3", "o": ["2", "3", "5", "8"], "e": "8 − 5 = 3.", "d": 2},
      {"q": "8 = 2 + ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "8 − 2 = 6.", "d": 1},
      {"q": "8 = 3 + ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "8 − 3 = 5.", "d": 1}
    ]},
    {"title": "Page 23 — Essaie", "questions": [
      {"q": "Essaie (1) : 8 = 1 + ...", "a": "7", "o": ["5", "6", "7", "8"], "e": "8 − 1 = 7.", "d": 1},
      {"q": "Essaie (2) : 8 = 6 + ...", "a": "2", "o": ["1", "2", "3", "4"], "e": "8 − 6 = 2.", "d": 1},
      {"q": "Essaie (3) : 8 = ... + 4", "a": "4", "o": ["3", "4", "5", "6"], "e": "8 − 4 = 4.", "d": 1},
      {"q": "Essaie (4) : 8 = ... + 3", "a": "5", "o": ["3", "4", "5", "6"], "e": "8 − 3 = 5.", "d": 1},
      {"q": "Dans l'Essaie, quel est le plus grand nombre manquant ?", "a": "7", "o": ["4", "5", "6", "7"], "e": "الأعداد الناقصة: 7، 2، 4، 5، وأكبرها 7.", "d": 2}
    ]},
    {"title": "Page 23 — Exercice", "questions": [
      {"q": "Exercice (1) : 8 = 4 + ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "8 − 4 = 4.", "d": 1},
      {"q": "Exercice (2) : 8 = 7 + ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "8 − 7 = 1.", "d": 1},
      {"q": "Exercice (3) : 8 = ... + 6", "a": "2", "o": ["1", "2", "3", "4"], "e": "8 − 6 = 2.", "d": 1},
      {"q": "Exercice (4) : 8 = ... + 2", "a": "6", "o": ["4", "5", "6", "7"], "e": "8 − 2 = 6.", "d": 1},
      {"q": "Dans l'Exercice, quel est le plus petit nombre manquant ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "الأعداد الناقصة: 4، 1، 2، 6، وأصغرها 1.", "d": 2}
    ]},
    {"title": "Trouve le nombre manquant", "questions": [
      {"q": "5 + ... = 8", "a": "3", "o": ["2", "3", "4", "5"], "e": "8 − 5 = 3.", "d": 1},
      {"q": "6 + ... = 8", "a": "2", "o": ["1", "2", "3", "4"], "e": "8 − 6 = 2.", "d": 1},
      {"q": "... + 4 = 8", "a": "4", "o": ["3", "4", "5", "6"], "e": "8 − 4 = 4.", "d": 1},
      {"q": "1 + ... = 8", "a": "7", "o": ["5", "6", "7", "8"], "e": "8 − 1 = 7.", "d": 1},
      {"q": "... + 2 = 8", "a": "6", "o": ["4", "5", "6", "7"], "e": "8 − 2 = 6.", "d": 1}
    ]},
    {"title": "Vrai ou faux : font-ils 8 ?", "questions": [
      {"q": "Est-ce que 4 et 4 font 8 ?", "a": "oui", "o": ["oui", "non, ils font 7", "non, ils font 9", "on ne peut pas savoir"], "e": "4 + 4 = 8.", "d": 1},
      {"q": "Est-ce que 3 et 4 font 8 ?", "a": "non, ils font 7", "o": ["oui", "non, ils font 7", "non, ils font 9", "non, ils font 8"], "e": "3 + 4 = 7، وليس 8.", "d": 2},
      {"q": "Est-ce que 2 et 6 font 8 ?", "a": "oui", "o": ["oui", "non, ils font 7", "non, ils font 9", "on ne peut pas savoir"], "e": "2 + 6 = 8.", "d": 1},
      {"q": "Est-ce que 5 et 3 font 8 ?", "a": "oui", "o": ["oui", "non, ils font 7", "non, ils font 9", "on ne peut pas savoir"], "e": "5 + 3 = 8.", "d": 1},
      {"q": "Est-ce que 5 et 5 font 8 ?", "a": "non, ils font 10", "o": ["oui", "non, ils font 9", "non, ils font 10", "non, ils font 8"], "e": "5 + 5 = 10، وليس 8.", "d": 2}
    ]},
    {"title": "Combien faut-il ajouter ?", "questions": [
      {"q": "Combien faut-il ajouter à 6 pour faire 8 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "6 + 2 = 8.", "d": 2},
      {"q": "Combien faut-il ajouter à 5 pour faire 8 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 + 3 = 8.", "d": 2},
      {"q": "Combien faut-il ajouter à 7 pour faire 8 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "7 + 1 = 8.", "d": 2},
      {"q": "Combien faut-il ajouter à 4 pour faire 8 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "4 + 4 = 8.", "d": 2},
      {"q": "Combien faut-il ajouter à 3 pour faire 8 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "3 + 5 = 8.", "d": 2}
    ]},
    {"title": "Calculer avec 8", "questions": [
      {"q": "4 + 4 = ?", "a": "8", "o": ["7", "8", "9", "10"], "e": "4 + 4 = 8.", "d": 1},
      {"q": "6 + 2 = ?", "a": "8", "o": ["7", "8", "9", "10"], "e": "6 + 2 = 8.", "d": 1},
      {"q": "7 + 1 = ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "7 + 1 = 8.", "d": 1},
      {"q": "Écris en chiffres le nombre huit.", "a": "8", "o": ["6", "7", "8", "9"], "e": "huit = ٨.", "d": 1},
      {"q": "Quel nombre est plus grand que 7 et plus petit que 9 ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "العدد بين ٧ و٩ هو ٨.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-9", "questions": [
      {"q": "Combien de couples de nombres différents font 8 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "1+7، 2+6، 3+5، 4+4، 5+3، 6+2، 7+1: سبعة أزواج.", "d": 3},
      {"q": "Quel couple de nombres qui font 8 est formé de deux nombres égaux ?", "a": "4 et 4", "o": ["3 et 5", "4 et 4", "6 et 2", "7 et 1"], "e": "4 + 4 = 8.", "d": 2},
      {"q": "Combien d'arbres à compléter y a-t-il dans l'Essaie et l'Exercice (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "٤ + ٤ = ٨ أشجار.", "d": 2},
      {"q": "Quel est le plus grand nombre manquant de toute la leçon ?", "a": "7", "o": ["4", "5", "6", "7"], "e": "أكبر عدد ناقص هو 7 (في Essaie (1)).", "d": 3},
      {"q": "Quel est le plus petit nombre manquant de toute la leçon ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "أصغر عدد ناقص هو 1 (في Exercice (2)).", "d": 3}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-10",
  "title": "Qu'est-ce qui fait 9 ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Qu'est-ce qui fait 9 ?» (صفحتا الكتاب ٢٤ و٢٥). نبحث عن العددين اللذين مجموعهما ٩.",
  "sections": [
    {"icon": "🔴", "h": "من الكتاب — صفحة ٢٤ (Pointe!)", "html": "<p>«<b>Quels sont les deux nombres qui font 9 ?</b>» الأزواج: <b>1 et 8</b>، <b>2 et 7</b>، <b>3 et 6</b>، <b>4 et 5</b>، <b>5 et 4</b>، <b>6 et 3</b>، <b>7 et 2</b>، <b>8 et 1</b>.</p>"},
    {"icon": "🌳", "h": "صفحة ٢٤ — Mise en train", "html": "<p>«Quels sont les deux nombres qui font 9 ? Écris le nombre manquant dans la case.» (1) 9 = 3 + <b>6</b>. (2) 9 = <b>4</b> + 5.</p>"},
    {"icon": "✍️", "h": "صفحة ٢٤ — Comment résoudre", "html": "<p>«Dessine 9 cercles. Colorie le nombre que tu connais, puis compte le reste.» (1) 9 = 3 + <b>6</b>: نلوّن ٣ فيبقى ٦. (2) 9 = 4 + <b>5</b>: نلوّن ٥ فيبقى ٤ غير ملوّنة.</p>"},
    {"icon": "✏️", "h": "صفحة ٢٥ — Essaie et Exercice", "html": "<p>في <b>Essaie</b>: (1) 9 = 1 + <b>8</b>، (2) 9 = 4 + <b>5</b>، (3) 9 = <b>7</b> + 2، (4) 9 = <b>1</b> + 8. وفي <b>Exercice</b>: (1) 9 = 6 + <b>3</b>، (2) 9 = 5 + <b>4</b>، (3) 9 = <b>2</b> + 7، (4) 9 = <b>6</b> + 3.</p>"}
  ],
  "terms": [
    {"w": "Qu'est-ce qui fait 9 ?", "m": "ما الذي يساوي ٩؟"},
    {"w": "font 9", "m": "يساويان ٩"},
    {"w": "Dessine 9 cercles", "m": "ارسم ٩ دوائر"},
    {"w": "le nombre que tu connais", "m": "العدد الذي تعرفه"},
    {"w": "le reste", "m": "الباقي"}
  ],
  "levels": [
    {"title": "Page 24 — Pointe!", "questions": [
      {"q": "Quels sont les deux nombres qui font 9 ? 1 et ...", "a": "8", "o": ["6", "7", "8", "9"], "e": "1 + 8 = 9.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 9 ? 2 et ...", "a": "7", "o": ["5", "6", "7", "8"], "e": "2 + 7 = 9.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 9 ? 3 et ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "3 + 6 = 9.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 9 ? 4 et ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "4 + 5 = 9.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 9 ? 5 et ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "5 + 4 = 9.", "d": 1}
    ]},
    {"title": "Page 24 — Mise en train", "questions": [
      {"q": "Dans l'arbre (1) de la page 24 : 9 se partage en 3 et ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "3 + 6 = 9.", "d": 1},
      {"q": "Dans l'arbre (2) de la page 24 : 9 se partage en ... et 5", "a": "4", "o": ["2", "3", "4", "5"], "e": "4 + 5 = 9.", "d": 1},
      {"q": "3 + 6 = ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "3 + 6 = 9.", "d": 1},
      {"q": "4 + 5 = ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "4 + 5 = 9.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 9 ? 8 et ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "8 + 1 = 9.", "d": 1}
    ]},
    {"title": "Page 24 — Comment résoudre", "questions": [
      {"q": "Pour trouver les deux nombres qui font 9, combien de cercles dessine-t-on ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "الكتاب يقول: ارسم ٩ دوائر.", "d": 2},
      {"q": "Dans 9 = 3 + 6, on colorie 3 cercles. Combien de cercles ne sont pas coloriés ?", "a": "6", "o": ["3", "5", "6", "9"], "e": "9 − 3 = 6.", "d": 2},
      {"q": "Dans 9 = 4 + 5, on colorie 5 cercles. Combien de cercles ne sont pas coloriés ?", "a": "4", "o": ["3", "4", "5", "9"], "e": "9 − 5 = 4.", "d": 2},
      {"q": "9 = 3 + ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "9 − 3 = 6.", "d": 1},
      {"q": "9 = 4 + ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "9 − 4 = 5.", "d": 1}
    ]},
    {"title": "Page 25 — Essaie", "questions": [
      {"q": "Essaie (1) : 9 = 1 + ...", "a": "8", "o": ["6", "7", "8", "9"], "e": "9 − 1 = 8.", "d": 1},
      {"q": "Essaie (2) : 9 = 4 + ...", "a": "5", "o": ["3", "4", "5", "6"], "e": "9 − 4 = 5.", "d": 1},
      {"q": "Essaie (3) : 9 = ... + 2", "a": "7", "o": ["5", "6", "7", "8"], "e": "9 − 2 = 7.", "d": 1},
      {"q": "Essaie (4) : 9 = ... + 8", "a": "1", "o": ["1", "2", "3", "4"], "e": "9 − 8 = 1.", "d": 1},
      {"q": "Dans l'Essaie, quel est le plus grand nombre manquant ?", "a": "8", "o": ["5", "6", "7", "8"], "e": "الأعداد الناقصة: 8، 5، 7، 1، وأكبرها 8.", "d": 2}
    ]},
    {"title": "Page 25 — Exercice", "questions": [
      {"q": "Exercice (1) : 9 = 6 + ...", "a": "3", "o": ["2", "3", "4", "5"], "e": "9 − 6 = 3.", "d": 1},
      {"q": "Exercice (2) : 9 = 5 + ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "9 − 5 = 4.", "d": 1},
      {"q": "Exercice (3) : 9 = ... + 7", "a": "2", "o": ["1", "2", "3", "4"], "e": "9 − 7 = 2.", "d": 1},
      {"q": "Exercice (4) : 9 = ... + 3", "a": "6", "o": ["4", "5", "6", "7"], "e": "9 − 3 = 6.", "d": 1},
      {"q": "Dans l'Exercice, quel est le plus petit nombre manquant ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "الأعداد الناقصة: 3، 4، 2، 6، وأصغرها 2.", "d": 2}
    ]},
    {"title": "Trouve le nombre manquant", "questions": [
      {"q": "5 + ... = 9", "a": "4", "o": ["3", "4", "5", "6"], "e": "9 − 5 = 4.", "d": 1},
      {"q": "2 + ... = 9", "a": "7", "o": ["5", "6", "7", "8"], "e": "9 − 2 = 7.", "d": 1},
      {"q": "... + 3 = 9", "a": "6", "o": ["4", "5", "6", "7"], "e": "9 − 3 = 6.", "d": 1},
      {"q": "7 + ... = 9", "a": "2", "o": ["1", "2", "3", "4"], "e": "9 − 7 = 2.", "d": 1},
      {"q": "... + 6 = 9", "a": "3", "o": ["2", "3", "4", "5"], "e": "9 − 6 = 3.", "d": 1}
    ]},
    {"title": "Vrai ou faux : font-ils 9 ?", "questions": [
      {"q": "Est-ce que 4 et 5 font 9 ?", "a": "oui", "o": ["oui", "non, ils font 8", "non, ils font 10", "on ne peut pas savoir"], "e": "4 + 5 = 9.", "d": 1},
      {"q": "Est-ce que 3 et 5 font 9 ?", "a": "non, ils font 8", "o": ["oui", "non, ils font 8", "non, ils font 10", "non, ils font 9"], "e": "3 + 5 = 8، وليس 9.", "d": 2},
      {"q": "Est-ce que 1 et 8 font 9 ?", "a": "oui", "o": ["oui", "non, ils font 8", "non, ils font 10", "on ne peut pas savoir"], "e": "1 + 8 = 9.", "d": 1},
      {"q": "Est-ce que 6 et 3 font 9 ?", "a": "oui", "o": ["oui", "non, ils font 8", "non, ils font 10", "on ne peut pas savoir"], "e": "6 + 3 = 9.", "d": 1},
      {"q": "Est-ce que 5 et 5 font 9 ?", "a": "non, ils font 10", "o": ["oui", "non, ils font 8", "non, ils font 10", "non, ils font 9"], "e": "5 + 5 = 10، وليس 9.", "d": 2}
    ]},
    {"title": "Combien faut-il ajouter ?", "questions": [
      {"q": "Combien faut-il ajouter à 7 pour faire 9 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "7 + 2 = 9.", "d": 2},
      {"q": "Combien faut-il ajouter à 6 pour faire 9 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "6 + 3 = 9.", "d": 2},
      {"q": "Combien faut-il ajouter à 8 pour faire 9 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "8 + 1 = 9.", "d": 2},
      {"q": "Combien faut-il ajouter à 4 pour faire 9 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "4 + 5 = 9.", "d": 2},
      {"q": "Combien faut-il ajouter à 2 pour faire 9 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "2 + 7 = 9.", "d": 2}
    ]},
    {"title": "Calculer avec 9", "questions": [
      {"q": "5 + 4 = ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "5 + 4 = 9.", "d": 1},
      {"q": "6 + 3 = ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "6 + 3 = 9.", "d": 1},
      {"q": "8 + 1 = ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "8 + 1 = 9.", "d": 1},
      {"q": "Écris en chiffres le nombre neuf.", "a": "9", "o": ["6", "8", "9", "10"], "e": "neuf = ٩.", "d": 1},
      {"q": "Quel nombre est plus grand que 8 et plus petit que 10 ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "العدد بين ٨ و١٠ هو ٩.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-10", "questions": [
      {"q": "Combien de couples de nombres différents font 9 ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "1+8، 2+7، 3+6، 4+5، 5+4، 6+3، 7+2، 8+1: ثمانية أزواج.", "d": 3},
      {"q": "Existe-t-il deux nombres égaux qui font 9 ?", "a": "non, aucun", "o": ["oui, 4 et 4", "oui, 5 et 4", "non, aucun", "oui, 3 et 6"], "e": "٩ عدد فردي، فلا يوجد عددان متساويان مجموعهما ٩.", "d": 3},
      {"q": "Combien d'arbres à compléter y a-t-il dans l'Essaie et l'Exercice (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "٤ + ٤ = ٨ أشجار.", "d": 2},
      {"q": "Quel est le plus grand nombre manquant de toute la leçon ?", "a": "8", "o": ["5", "6", "7", "8"], "e": "أكبر عدد ناقص هو 8 (في Essaie (1)).", "d": 3},
      {"q": "Quel est le plus petit nombre manquant de toute la leçon ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "أصغر عدد ناقص هو 1 (في Essaie (4)).", "d": 3}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-11",
  "title": "Qu'est-ce qui fait 10 ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Qu'est-ce qui fait 10 ?» (صفحتا الكتاب ٢٦ و٢٧). نبحث عن العددين اللذين مجموعهما ١٠.",
  "sections": [
    {"icon": "🔴", "h": "من الكتاب — صفحة ٢٦ (Pointe!)", "html": "<p>«<b>Quels sont les deux nombres qui font 10 ?</b>» الأزواج: <b>1 et 9</b>، <b>2 et 8</b>، <b>3 et 7</b>، <b>4 et 6</b>، <b>5 et 5</b>، <b>6 et 4</b>، <b>7 et 3</b>، <b>8 et 2</b>، <b>9 et 1</b>.</p>"},
    {"icon": "🌳", "h": "صفحة ٢٦ — Mise en train", "html": "<p>«Quels sont les deux nombres qui font 10 ? Écris le nombre manquant dans la case.» (1) 10 = 2 + <b>8</b>. (2) 10 = <b>6</b> + 4.</p>"},
    {"icon": "✍️", "h": "صفحة ٢٦ — Comment résoudre", "html": "<p>«Dessine 10 cercles. Colorie le nombre que tu connais, puis compte le reste.» (1) 10 = 2 + <b>8</b>: نلوّن دائرتين فيبقى ٨. (2) 10 = 6 + <b>4</b>: نلوّن ٤ فيبقى ٦ غير ملوّنة.</p>"},
    {"icon": "✏️", "h": "صفحة ٢٧ — Essaie et Exercice", "html": "<p>في <b>Essaie</b>: (1) 10 = 5 + <b>5</b>، (2) 10 = 6 + <b>4</b>، (3) 10 = <b>8</b> + 2، (4) 10 = <b>1</b> + 9. وفي <b>Exercice</b>: (1) 10 = 1 + <b>9</b>، (2) 10 = 8 + <b>2</b>، (3) 10 = <b>7</b> + 3، (4) 10 = <b>3</b> + 7.</p>"}
  ],
  "terms": [
    {"w": "Qu'est-ce qui fait 10 ?", "m": "ما الذي يساوي ١٠؟"},
    {"w": "font 10", "m": "يساويان ١٠"},
    {"w": "Dessine 10 cercles", "m": "ارسم ١٠ دوائر"},
    {"w": "colorie", "m": "لوّن"},
    {"w": "compte le reste", "m": "عُدّ الباقي"}
  ],
  "levels": [
    {"title": "Page 26 — Pointe!", "questions": [
      {"q": "Quels sont les deux nombres qui font 10 ? 1 et ...", "a": "9", "o": ["7", "8", "9", "10"], "e": "1 + 9 = 10.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 10 ? 2 et ...", "a": "8", "o": ["6", "7", "8", "9"], "e": "2 + 8 = 10.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 10 ? 3 et ...", "a": "7", "o": ["5", "6", "7", "8"], "e": "3 + 7 = 10.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 10 ? 4 et ...", "a": "6", "o": ["4", "5", "6", "7"], "e": "4 + 6 = 10.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 10 ? 5 et ...", "a": "5", "o": ["4", "5", "6", "7"], "e": "5 + 5 = 10.", "d": 1}
    ]},
    {"title": "Page 26 — Mise en train", "questions": [
      {"q": "Dans l'arbre (1) de la page 26 : 10 se partage en 2 et ...", "a": "8", "o": ["6", "7", "8", "9"], "e": "2 + 8 = 10.", "d": 1},
      {"q": "Dans l'arbre (2) de la page 26 : 10 se partage en ... et 4", "a": "6", "o": ["4", "5", "6", "7"], "e": "6 + 4 = 10.", "d": 1},
      {"q": "2 + 8 = ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "2 + 8 = 10.", "d": 1},
      {"q": "6 + 4 = ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "6 + 4 = 10.", "d": 1},
      {"q": "Quels sont les deux nombres qui font 10 ? 9 et ...", "a": "1", "o": ["1", "2", "3", "4"], "e": "9 + 1 = 10.", "d": 1}
    ]},
    {"title": "Page 26 — Comment résoudre", "questions": [
      {"q": "Pour trouver les deux nombres qui font 10, combien de cercles dessine-t-on ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "الكتاب يقول: ارسم ١٠ دوائر.", "d": 2},
      {"q": "Dans 10 = 2 + 8, on colorie 2 cercles. Combien de cercles ne sont pas coloriés ?", "a": "8", "o": ["2", "6", "8", "10"], "e": "10 − 2 = 8.", "d": 2},
      {"q": "Dans 10 = 6 + 4, on colorie 4 cercles. Combien de cercles ne sont pas coloriés ?", "a": "6", "o": ["4", "5", "6", "10"], "e": "10 − 4 = 6.", "d": 2},
      {"q": "10 = 2 + ...", "a": "8", "o": ["6", "7", "8", "9"], "e": "10 − 2 = 8.", "d": 1},
      {"q": "10 = 6 + ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "10 − 6 = 4.", "d": 1}
    ]},
    {"title": "Page 27 — Essaie", "questions": [
      {"q": "Essaie (1) : 10 = 5 + ...", "a": "5", "o": ["4", "5", "6", "7"], "e": "10 − 5 = 5.", "d": 1},
      {"q": "Essaie (2) : 10 = 6 + ...", "a": "4", "o": ["3", "4", "5", "6"], "e": "10 − 6 = 4.", "d": 1},
      {"q": "Essaie (3) : 10 = ... + 2", "a": "8", "o": ["6", "7", "8", "9"], "e": "10 − 2 = 8.", "d": 1},
      {"q": "Essaie (4) : 10 = ... + 9", "a": "1", "o": ["1", "2", "3", "4"], "e": "10 − 9 = 1.", "d": 1},
      {"q": "Dans l'Essaie, quel est le plus grand nombre manquant ?", "a": "8", "o": ["5", "6", "7", "8"], "e": "الأعداد الناقصة: 5، 4، 8، 1، وأكبرها 8.", "d": 2}
    ]},
    {"title": "Page 27 — Exercice", "questions": [
      {"q": "Exercice (1) : 10 = 1 + ...", "a": "9", "o": ["7", "8", "9", "10"], "e": "10 − 1 = 9.", "d": 1},
      {"q": "Exercice (2) : 10 = 8 + ...", "a": "2", "o": ["1", "2", "3", "4"], "e": "10 − 8 = 2.", "d": 1},
      {"q": "Exercice (3) : 10 = ... + 3", "a": "7", "o": ["5", "6", "7", "8"], "e": "10 − 3 = 7.", "d": 1},
      {"q": "Exercice (4) : 10 = ... + 7", "a": "3", "o": ["2", "3", "4", "5"], "e": "10 − 7 = 3.", "d": 1},
      {"q": "Dans l'Exercice, quel est le plus petit nombre manquant ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "الأعداد الناقصة: 9، 2، 7، 3، وأصغرها 2.", "d": 2}
    ]},
    {"title": "Trouve le nombre manquant", "questions": [
      {"q": "3 + ... = 10", "a": "7", "o": ["5", "6", "7", "8"], "e": "10 − 3 = 7.", "d": 1},
      {"q": "4 + ... = 10", "a": "6", "o": ["4", "5", "6", "7"], "e": "10 − 4 = 6.", "d": 1},
      {"q": "... + 5 = 10", "a": "5", "o": ["4", "5", "6", "7"], "e": "10 − 5 = 5.", "d": 1},
      {"q": "7 + ... = 10", "a": "3", "o": ["2", "3", "4", "5"], "e": "10 − 7 = 3.", "d": 1},
      {"q": "... + 8 = 10", "a": "2", "o": ["1", "2", "3", "4"], "e": "10 − 8 = 2.", "d": 1}
    ]},
    {"title": "Vrai ou faux : font-ils 10 ?", "questions": [
      {"q": "Est-ce que 5 et 5 font 10 ?", "a": "oui", "o": ["oui", "non, ils font 9", "non, ils font 11", "on ne peut pas savoir"], "e": "5 + 5 = 10.", "d": 1},
      {"q": "Est-ce que 4 et 5 font 10 ?", "a": "non, ils font 9", "o": ["oui", "non, ils font 9", "non, ils font 11", "non, ils font 10"], "e": "4 + 5 = 9، وليس 10.", "d": 2},
      {"q": "Est-ce que 3 et 7 font 10 ?", "a": "oui", "o": ["oui", "non, ils font 9", "non, ils font 11", "on ne peut pas savoir"], "e": "3 + 7 = 10.", "d": 1},
      {"q": "Est-ce que 6 et 4 font 10 ?", "a": "oui", "o": ["oui", "non, ils font 9", "non, ils font 11", "on ne peut pas savoir"], "e": "6 + 4 = 10.", "d": 1},
      {"q": "Est-ce que 6 et 5 font 10 ?", "a": "non, ils font 11", "o": ["oui", "non, ils font 9", "non, ils font 11", "non, ils font 10"], "e": "6 + 5 = 11، وليس 10.", "d": 2}
    ]},
    {"title": "Combien faut-il ajouter ?", "questions": [
      {"q": "Combien faut-il ajouter à 7 pour faire 10 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "7 + 3 = 10.", "d": 2},
      {"q": "Combien faut-il ajouter à 8 pour faire 10 ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "8 + 2 = 10.", "d": 2},
      {"q": "Combien faut-il ajouter à 9 pour faire 10 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "9 + 1 = 10.", "d": 2},
      {"q": "Combien faut-il ajouter à 6 pour faire 10 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "6 + 4 = 10.", "d": 2},
      {"q": "Combien faut-il ajouter à 5 pour faire 10 ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "5 + 5 = 10.", "d": 2}
    ]},
    {"title": "Calculer avec 10", "questions": [
      {"q": "5 + 5 = ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "5 + 5 = 10.", "d": 1},
      {"q": "7 + 3 = ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "7 + 3 = 10.", "d": 1},
      {"q": "9 + 1 = ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "9 + 1 = 10.", "d": 1},
      {"q": "Écris en chiffres le nombre dix.", "a": "10", "o": ["8", "9", "10", "11"], "e": "dix = ١٠.", "d": 1},
      {"q": "Quel nombre est plus grand que 9 et plus petit que 11 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "العدد بين ٩ و١١ هو ١٠.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-11", "questions": [
      {"q": "Combien de couples de nombres différents font 10 ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "من 1+9 إلى 9+1: تسعة أزواج.", "d": 3},
      {"q": "Quel couple de nombres qui font 10 est formé de deux nombres égaux ?", "a": "5 et 5", "o": ["4 et 6", "5 et 5", "6 et 4", "7 et 3"], "e": "5 + 5 = 10.", "d": 2},
      {"q": "Combien d'arbres à compléter y a-t-il dans l'Essaie et l'Exercice (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "٤ + ٤ = ٨ أشجار.", "d": 2},
      {"q": "Quel est le plus grand nombre manquant de toute la leçon ?", "a": "9", "o": ["6", "7", "8", "9"], "e": "أكبر عدد ناقص هو 9 (في Exercice (1)).", "d": 3},
      {"q": "Quel est le plus petit nombre manquant de toute la leçon ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "أصغر عدد ناقص هو 1 (في Essaie (4)).", "d": 3}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-12",
  "title": "Comparons les nombres",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Comparons les nombres» (صفحتا الكتاب ٢٨ و٢٩). نقارن بين عددين: نحدّد الأكبر والأصغر.",
  "sections": [
    {"icon": "🔢", "h": "من الكتاب — صفحة ٢٨ (Pointe!)", "html": "<p>«<b>Révision des nombres de 1 à 10: 1; 2; 3; 4; 5; 6; 7; 8; 9; 10</b>» ثم «<b>Les nombres deviennent plus grands à mesure que tu vas vers la droite.</b>» على المستقيم العددي: <b>Petit</b> على اليسار و<b>Grand</b> على اليمين، أي كلما اتجهنا يمينًا كبر العدد.</p>"},
    {"icon": "🐶", "h": "صفحة ٢٨ — Mise en train", "html": "<p>«<b>Entoure le plus grand nombre.</b>» أمامنا المربعان <b>6</b> و<b>7</b>، ونحيط الأكبر وهو <b>7</b>، لأن ٧ يأتي بعد ٦ في العدّ.</p>"},
    {"icon": "✍️", "h": "صفحة ٢٨ — Comment résoudre", "html": "<p>«Les nombres deviennent plus grands à mesure que tu vas vers la droite.» «Compte dans l'ordre à partir de 1 et réfléchis!» نعدّ 1 2 3 4 5 6 7 8 9 10، والعددان 6 و7 محاطان على المستقيم، والأكبر هو <b>7</b> ولذلك يُحاط في المربع.</p>"},
    {"icon": "✏️", "h": "صفحة ٢٩ — Essaie et Exercice", "html": "<p>في <b>Essaie</b>: «Entoure le plus grand nombre» (1) 1 و3 ← <b>3</b>، (2) 5 و2 ← <b>5</b>. ثم «Entoure le plus petit nombre» (1) 8 و4 ← <b>4</b>، (2) 7 و10 ← <b>7</b>. وفي <b>Exercice</b>: أكبر عدد: (1) 2 و10 ← <b>10</b>، (2) 7 و5 ← <b>7</b>، (3) 4 و3 ← <b>4</b>، (4) 9 و6 ← <b>9</b>. وأصغر عدد: (1) 8 و1 ← <b>1</b>، (2) 3 و5 ← <b>3</b>، (3) 5 و9 ← <b>5</b>، (4) 8 و6 ← <b>6</b>.</p>"}
  ],
  "terms": [
    {"w": "Comparons", "m": "لِنُقارن"},
    {"w": "le plus grand nombre", "m": "العدد الأكبر"},
    {"w": "le plus petit nombre", "m": "العدد الأصغر"},
    {"w": "Entoure", "m": "أحِط بدائرة"},
    {"w": "à droite", "m": "إلى اليمين"}
  ],
  "levels": [
    {"title": "Page 28 — Pointe!", "questions": [
      {"q": "Quel nombre vient juste après 7 dans la liste de 1 à 10 ?", "a": "8", "o": ["6", "8", "9", "10"], "e": "بعد ٧ يأتي ٨.", "d": 1},
      {"q": "Quel nombre vient juste avant 4 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "قبل ٤ يأتي ٣.", "d": 1},
      {"q": "En allant vers la droite, les nombres deviennent ...", "a": "plus grands", "o": ["plus grands", "plus petits", "égaux", "plus courts"], "e": "الكتاب: كلما اتجهنا يمينًا كبر العدد.", "d": 1},
      {"q": "Sur le droite graduée de la page 28, où est écrit «Petit» ?", "a": "à gauche", "o": ["à gauche", "à droite", "au milieu", "en haut"], "e": "«Petit» مكتوبة على اليسار و«Grand» على اليمين.", "d": 2},
      {"q": "Combien de nombres y a-t-il de 1 à 10 ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "من ١ إلى ١٠ عشرة أعداد.", "d": 1}
    ]},
    {"title": "Page 28 — Mise en train", "questions": [
      {"q": "Entre 6 et 7, quel est le plus grand nombre ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "٧ أكبر من ٦.", "d": 1},
      {"q": "Entre 6 et 7, quel est le plus petit nombre ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "٦ أصغر من ٧.", "d": 1},
      {"q": "6 est-il plus petit que 7 ?", "a": "oui", "o": ["oui", "non", "ils sont égaux", "on ne peut pas savoir"], "e": "٦ أصغر من ٧.", "d": 1},
      {"q": "De combien 7 est-il plus grand que 6 ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "7 − 6 = 1.", "d": 2},
      {"q": "Dans la Mise en train, quel nombre entoure-t-on ?", "a": "7", "o": ["6", "7", "8", "10"], "e": "نحيط الأكبر وهو ٧.", "d": 1}
    ]},
    {"title": "Page 28 — Comment résoudre", "questions": [
      {"q": "Dans la ligne de 1 à 10 de la page 28, quels nombres sont entourés ?", "a": "6 et 7", "o": ["5 et 6", "6 et 7", "7 et 8", "8 et 9"], "e": "العددان المحاطان هما ٦ و٧.", "d": 1},
      {"q": "Dans les deux cases, quel nombre est entouré ?", "a": "7", "o": ["6", "7", "10", "1"], "e": "أُحيط العدد ٧.", "d": 1},
      {"q": "Pourquoi entoure-t-on 7 et pas 6 ?", "a": "parce qu'il est plus grand", "o": ["parce qu'il est plus grand", "parce qu'il est plus petit", "parce qu'il est écrit à gauche", "parce qu'il est rond"], "e": "نحيط الأكبر.", "d": 2},
      {"q": "En comptant dans l'ordre à partir de 1, quel est le septième nombre ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "1، 2، 3، 4، 5، 6، 7: السابع هو ٧.", "d": 2},
      {"q": "Sur le droite graduée, le nombre 7 est-il à droite du 6 ?", "a": "oui", "o": ["oui", "non", "ils sont au même endroit", "on ne peut pas savoir"], "e": "٧ يأتي بعد ٦، أي على يمينه.", "d": 1}
    ]},
    {"title": "Page 29 — Essaie : le plus grand", "questions": [
      {"q": "Essaie (1) : entre 1 et 3, quel est le plus grand nombre ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "٣ أكبر من ١.", "d": 1},
      {"q": "Essaie (2) : entre 5 et 2, quel est le plus grand nombre ?", "a": "5", "o": ["2", "3", "4", "5"], "e": "٥ أكبر من ٢.", "d": 1},
      {"q": "Quel est le plus grand des quatre nombres 1, 3, 5, 2 ?", "a": "5", "o": ["1", "2", "3", "5"], "e": "أكبر هذه الأعداد هو ٥.", "d": 2},
      {"q": "Quel est le plus petit des quatre nombres 1, 3, 5, 2 ?", "a": "1", "o": ["1", "2", "3", "5"], "e": "أصغرها ١.", "d": 2},
      {"q": "Combien de couples compare-t-on dans la partie «le plus grand» de l'Essaie ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "مربعان في (1) ومربعان في (2): مقارنتان.", "d": 2}
    ]},
    {"title": "Page 29 — Essaie : le plus petit", "questions": [
      {"q": "Essaie (1) : entre 8 et 4, quel est le plus petit nombre ?", "a": "4", "o": ["4", "5", "6", "8"], "e": "٤ أصغر من ٨.", "d": 1},
      {"q": "Essaie (2) : entre 7 et 10, quel est le plus petit nombre ?", "a": "7", "o": ["7", "8", "9", "10"], "e": "٧ أصغر من ١٠.", "d": 1},
      {"q": "Quel est le plus petit des quatre nombres 8, 4, 7, 10 ?", "a": "4", "o": ["4", "7", "8", "10"], "e": "أصغرها ٤.", "d": 2},
      {"q": "10 est-il le plus grand des quatre nombres 8, 4, 7, 10 ?", "a": "oui", "o": ["oui", "non, c'est 8", "non, c'est 7", "ils sont égaux"], "e": "١٠ أكبر من ٨ و٧ و٤.", "d": 2},
      {"q": "Combien de couples compare-t-on dans la partie «le plus petit» de l'Essaie ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "مقارنتان: (1) و(2).", "d": 2}
    ]},
    {"title": "Page 29 — Exercice : le plus grand", "questions": [
      {"q": "Exercice (1) : entre 2 et 10, quel est le plus grand nombre ?", "a": "10", "o": ["2", "5", "8", "10"], "e": "١٠ أكبر من ٢.", "d": 1},
      {"q": "Exercice (2) : entre 7 et 5, quel est le plus grand nombre ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "٧ أكبر من ٥.", "d": 1},
      {"q": "Exercice (3) : entre 4 et 3, quel est le plus grand nombre ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "٤ أكبر من ٣.", "d": 1},
      {"q": "Exercice (4) : entre 9 et 6, quel est le plus grand nombre ?", "a": "9", "o": ["6", "7", "8", "9"], "e": "٩ أكبر من ٦.", "d": 1},
      {"q": "Quel est le plus grand nombre comparé dans tout l'Exercice ?", "a": "10", "o": ["7", "8", "9", "10"], "e": "أكبر عدد في تمارين «الأكبر» هو ١٠.", "d": 2}
    ]},
    {"title": "Page 29 — Exercice : le plus petit", "questions": [
      {"q": "Exercice (1) : entre 8 et 1, quel est le plus petit nombre ?", "a": "1", "o": ["1", "2", "4", "8"], "e": "١ أصغر من ٨.", "d": 1},
      {"q": "Exercice (2) : entre 3 et 5, quel est le plus petit nombre ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "٣ أصغر من ٥.", "d": 1},
      {"q": "Exercice (3) : entre 5 et 9, quel est le plus petit nombre ?", "a": "5", "o": ["5", "6", "7", "9"], "e": "٥ أصغر من ٩.", "d": 1},
      {"q": "Exercice (4) : entre 8 et 6, quel est le plus petit nombre ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "٦ أصغر من ٨.", "d": 1},
      {"q": "Quel est le plus petit nombre comparé dans tout l'Exercice ?", "a": "1", "o": ["1", "2", "3", "5"], "e": "أصغر عدد في التمارين هو ١.", "d": 2}
    ]},
    {"title": "Comparer deux nombres", "questions": [
      {"q": "Entre 7 et 9, lequel est le plus grand ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "٩ أكبر من ٧.", "d": 1},
      {"q": "Entre 3 et 8, lequel est le plus petit ?", "a": "3", "o": ["3", "4", "7", "8"], "e": "٣ أصغر من ٨.", "d": 1},
      {"q": "Que peut-on dire de 5 et de 5 ?", "a": "ils sont égaux", "o": ["ils sont égaux", "5 est plus grand", "le deuxième 5 est plus grand", "on ne peut pas savoir"], "e": "٥ = ٥، فالعددان متساويان.", "d": 2},
      {"q": "Entre 2 et 10, lequel est le plus grand ?", "a": "10", "o": ["2", "5", "8", "10"], "e": "١٠ أكبر من ٢.", "d": 1},
      {"q": "Entre 6 et 1, lequel est le plus petit ?", "a": "1", "o": ["1", "2", "5", "6"], "e": "١ أصغر من ٦.", "d": 1}
    ]},
    {"title": "Vrai ou faux", "questions": [
      {"q": "Est-ce que 10 est plus grand que 9 ?", "a": "oui", "o": ["oui", "non", "ils sont égaux", "on ne peut pas savoir"], "e": "١٠ أكبر من ٩.", "d": 1},
      {"q": "Est-ce que 3 est plus grand que 5 ?", "a": "non", "o": ["oui", "non", "ils sont égaux", "on ne peut pas savoir"], "e": "٣ أصغر من ٥.", "d": 1},
      {"q": "Est-ce que 1 est le plus petit nombre de la liste de 1 à 10 ?", "a": "oui", "o": ["oui", "non, c'est 2", "non, c'est 10", "on ne peut pas savoir"], "e": "١ هو أصغر عدد في القائمة.", "d": 1},
      {"q": "Est-ce que 8 est plus petit que 4 ?", "a": "non", "o": ["oui", "non", "ils sont égaux", "on ne peut pas savoir"], "e": "٨ أكبر من ٤.", "d": 1},
      {"q": "Dans la ligne des nombres de 1 à 10, le nombre écrit le plus à droite est ...", "a": "le plus grand", "o": ["le plus grand", "le plus petit", "toujours 5", "toujours 1"], "e": "كلما اتجهنا يمينًا كبر العدد، فآخر عدد على اليمين هو الأكبر.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-12", "questions": [
      {"q": "Combien de comparaisons y a-t-il en tout dans l'Essaie et l'Exercice (4 + 4 + 4 + 4) ?", "a": "16", "o": ["12", "14", "16", "18"], "e": "٤ + ٤ + ٤ + ٤ = ١٦ مقارنة.", "d": 3},
      {"q": "Combien de fois entoure-t-on le plus grand nombre dans la leçon (1 + 2 + 4) ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "١ في Mise en train، ٢ في Essaie، ٤ في Exercice = ٧.", "d": 3},
      {"q": "Combien de fois entoure-t-on le plus petit nombre dans la leçon (2 + 4) ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "٢ في Essaie و٤ في Exercice = ٦.", "d": 3},
      {"q": "Quel est le plus grand nombre de toute la leçon ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "أكبر عدد ظهر هو ١٠.", "d": 2},
      {"q": "Quel est le plus petit nombre de toute la leçon ?", "a": "1", "o": ["1", "2", "3", "4"], "e": "أصغر عدد ظهر هو ١.", "d": 2}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-1-13",
  "title": "Le nombre zéro",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الأول «Les nombres jusqu'à 10» — درس «Le nombre zéro» (صفحتا الكتاب ٣٠ و٣١). نتعلّم الصفر: يعني أن شيئًا لا يوجد.",
  "sections": [
    {"icon": "0️⃣", "h": "من الكتاب — صفحة ٣٠ (Pointe!)", "html": "<p>«<b>Le nombre 0 est appelé \"zéro\". Y a-t-il des cercles colorés?! Il n'y a pas de cercles colorés et cela signifie \"zéro\".</b>» في الصورة عشرة دوائر بيضاء بدون أي دائرة ملوّنة، فالناتج <b>0</b>. والكتاب يكتب تحت الصورة: <b>0</b> — <b>Zéro</b>. وفقاعة الكلب تقول: «\"zéro\" signifie que rien n'est là!» أي أن الصفر يعني أن المكان فارغ.</p>"},
    {"icon": "🍊", "h": "صفحة ٣٠ — Mise en train", "html": "<p>«Écris le nombre d'oranges.» (1) طبق فيه <b>4 oranges</b> ← نكتب <b>4</b>. (2) طبق <b>فارغ</b> ← نكتب <b>0</b>. والكتاب كتب الجواب في «Comment résoudre»: (1) 4 و(2) 0.</p>"},
    {"icon": "🌷", "h": "صفحة ٣١ — Essaie", "html": "<p>«Écris le nombre de fleurs.» (1) أصيص فيه <b>5 fleurs</b> (خمس زهرات: خضراء، صفراء، حمراء، زرقاء، برتقالية). (2) أصيص <b>فارغ</b> ← <b>0</b>. (3) أصيص فيه <b>2 fleurs</b> (زهرتان: زرقاء وحمراء).</p>"},
    {"icon": "🐸", "h": "صفحة ٣١ — Exercice", "html": "<p>(1) «Pratiquons.» نكتب الرقم <b>0</b> في المربعات كما في المثال: 0 0. (2) «Écris le nombre de grenouilles.» ① <b>1</b> ضفدع، ② <b>7</b> ضفادع (٣ + ٤)، ③ <b>0</b> (لا يوجد شيء)، ④ <b>8</b> ضفادع (٤ + ٤).</p>"}
  ],
  "terms": [
    {"w": "zéro", "m": "صِفر"},
    {"w": "Le nombre 0", "m": "العدد ٠"},
    {"w": "rien n'est là", "m": "لا يوجد شيء"},
    {"w": "des cercles colorés", "m": "دوائر ملوّنة"},
    {"w": "Pratiquons", "m": "لنتدرّب"}
  ],
  "levels": [
    {"title": "Page 30 — Pointe!", "questions": [
      {"q": "Comment appelle-t-on le nombre 0 ?", "a": "zéro", "o": ["zéro", "un", "dix", "dix-zéro"], "e": "العدد 0 اسمه «zéro» أي صِفر.", "d": 1},
      {"q": "Dans l'image de la page 30, combien y a-t-il de cercles colorés ?", "a": "0", "o": ["0", "1", "5", "10"], "e": "لا توجد أي دائرة ملوّنة، فالناتج 0.", "d": 1},
      {"q": "Que signifie «zéro » ?", "a": "rien n'est là", "o": ["rien n'est là", "il y a beaucoup", "il y a dix objets", "il y a deux objets"], "e": "الصفر يعني أن المكان فارغ.", "d": 1},
      {"q": "Combien de cercles blancs y a-t-il dans l'image de la page 30 ?", "a": "10", "o": ["5", "8", "10", "0"], "e": "عشرة دوائر بيضاء في صفّين، وكلها غير ملوّنة.", "d": 2},
      {"q": "Sous l'image, le nombre 0 est écrit avec le mot ...", "a": "Zéro", "o": ["Zéro", "Un", "Deux", "Dix"], "e": "الكتاب يكتب: 0 — Zéro.", "d": 1}
    ]},
    {"title": "Page 30 — Mise en train", "questions": [
      {"q": "Combien d'oranges y a-t-il sur l'assiette (1) ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "أربع برتقالات، والكتاب كتب الجواب 4.", "d": 1},
      {"q": "Combien d'oranges y a-t-il sur l'assiette (2) ?", "a": "0", "o": ["0", "1", "2", "4"], "e": "الطبق فارغ، فنكتب 0.", "d": 1},
      {"q": "Que faut-il écrire quand l'assiette est vide ?", "a": "0", "o": ["0", "1", "4", "10"], "e": "إذا لم يكن هناك شيء نكتب 0.", "d": 1},
      {"q": "Combien d'oranges en tout dans les deux assiettes (4 + 0) ?", "a": "4", "o": ["0", "3", "4", "5"], "e": "4 + 0 = 4.", "d": 2},
      {"q": "Quelle assiette a plus d'oranges ?", "a": "la (1)", "o": ["la (1)", "la (2)", "autant", "on ne peut pas savoir"], "e": "الأولى فيها ٤ والثانية ٠.", "d": 1}
    ]},
    {"title": "Page 30 — Comment résoudre", "questions": [
      {"q": "Que fait-on d'abord pour compter les oranges ?", "a": "on pointe l'image et on compte", "o": ["on pointe l'image et on compte", "on colorie l'image", "on découpe l'image", "on écrit 10"], "e": "نشير إلى الصورة ونعدّ: Un, deux, trois...", "d": 2},
      {"q": "S'il n'y a rien dans l'image, quel nombre écrit-on ?", "a": "0", "o": ["0", "1", "2", "10"], "e": "«S'il n'y a rien, écris 0.»", "d": 1},
      {"q": "Le livre donne la réponse (1) ...", "a": "4", "o": ["2", "3", "4", "0"], "e": "جواب الكتاب للصورة الأولى 4.", "d": 1},
      {"q": "Le livre donne la réponse (2) ...", "a": "0", "o": ["0", "1", "2", "4"], "e": "جواب الكتاب للصورة الثانية 0.", "d": 1},
      {"q": "Compter avec 0, est-ce que le nombre d'objets change ?", "a": "non, 0 ne change rien", "o": ["non, 0 ne change rien", "oui, il ajoute 1", "oui, il double", "oui, il enlève tout"], "e": "٤ + ٠ = ٤، فالصفر لا يغيّر العدد.", "d": 2}
    ]},
    {"title": "Page 31 — Essaie : les fleurs", "questions": [
      {"q": "Combien de fleurs y a-t-il dans le pot (1) ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "خمس زهرات: خضراء، صفراء، حمراء، زرقاء، برتقالية.", "d": 1},
      {"q": "Combien de fleurs y a-t-il dans le pot (2) ?", "a": "0", "o": ["0", "1", "2", "5"], "e": "الأصيص فارغ، فالناتج 0.", "d": 1},
      {"q": "Combien de fleurs y a-t-il dans le pot (3) ?", "a": "2", "o": ["1", "2", "3", "5"], "e": "زهرتان: زرقاء وحمراء.", "d": 1},
      {"q": "Quel pot a le plus de fleurs ?", "a": "le pot (1)", "o": ["le pot (1)", "le pot (2)", "le pot (3)", "autant partout"], "e": "الأصيص الأول فيه ٥، وهو الأكثر.", "d": 2},
      {"q": "Combien de fleurs en tout dans les trois pots (5 + 0 + 2) ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "5 + 0 = 5، و5 + 2 = 7.", "d": 2}
    ]},
    {"title": "Page 31 — Exercice (1) Pratiquons", "questions": [
      {"q": "Que doit-on écrire dans les cases de «Pratiquons» ?", "a": "le chiffre 0", "o": ["le chiffre 0", "le chiffre 1", "des dessins", "des points"], "e": "نتدرّب على كتابة الرقم 0.", "d": 1},
      {"q": "Combien de cases y a-t-il dans «Pratiquons» ?", "a": "5", "o": ["3", "4", "5", "10"], "e": "خمسة مربعات، أولها مكتوب فيها 0 0.", "d": 2},
      {"q": "Dans les deux premières cases, quel chiffre est déjà écrit ?", "a": "0", "o": ["0", "1", "2", "10"], "e": "مكتوب 0 في المربعين الأولين كمثال.", "d": 1},
      {"q": "Le chiffre 0 s'écrit-il avec une seule boucle fermée ?", "a": "oui, une seule", "o": ["oui, une seule", "non, deux", "non, trois", "il n'a pas de boucle"], "e": "الرقم 0 دائرة واحدة مغلقة.", "d": 2},
      {"q": "Combien reste-t-il de cases vides à remplir (5 − 2) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "5 − 2 = 3 مربعات فارغة.", "d": 2}
    ]},
    {"title": "Page 31 — Exercice (2) Les grenouilles", "questions": [
      {"q": "Combien de grenouilles y a-t-il dans l'image ① ?", "a": "1", "o": ["0", "1", "2", "3"], "e": "ضفدع واحد.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il dans l'image ② ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "٣ في الصف الأعلى و٤ في الأسفل: 3 + 4 = 7.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il dans l'image ③ ?", "a": "0", "o": ["0", "1", "2", "7"], "e": "الصورة فيها ورقة ماء فقط بلا ضفادع، فالناتج 0.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il dans l'image ④ ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "٤ في الصف الأعلى و٤ في الأسفل: 4 + 4 = 8.", "d": 1},
      {"q": "Combien de grenouilles en tout dans les quatre images (1 + 7 + 0 + 8) ?", "a": "16", "o": ["14", "15", "16", "17"], "e": "1 + 7 = 8، و8 + 0 = 8، و8 + 8 = 16.", "d": 3}
    ]},
    {"title": "Zéro, c'est rien", "questions": [
      {"q": "Une boîte vide contient combien d'objets ?", "a": "0", "o": ["0", "1", "2", "10"], "e": "الصندوق الفارغ فيه صفر شيء.", "d": 1},
      {"q": "Combien de queues a un poisson ?", "a": "1", "o": ["0", "1", "2", "3"], "e": "للسمكة ذيل واحد، لا صفر.", "d": 1},
      {"q": "Dans une classe il n'y a aucun élève absent. Combien d'absents ?", "a": "0", "o": ["0", "1", "2", "3"], "e": "لا يوجد غائب، فالعدد 0.", "d": 2},
      {"q": "3 + 0 = ?", "a": "3", "o": ["0", "2", "3", "4"], "e": "الصفر لا يغيّر العدد: 3 + 0 = 3.", "d": 1},
      {"q": "0 + 5 = ?", "a": "5", "o": ["0", "4", "5", "6"], "e": "0 + 5 = 5.", "d": 1}
    ]},
    {"title": "Comparer avec zéro", "questions": [
      {"q": "Entre 0 et 3, quel est le plus petit nombre ?", "a": "0", "o": ["0", "1", "2", "3"], "e": "الصفر أصغر من كل عدد.", "d": 1},
      {"q": "Entre 0 et 10, quel est le plus grand nombre ?", "a": "10", "o": ["0", "1", "5", "10"], "e": "١٠ أكبر من ٠.", "d": 1},
      {"q": "Est-ce que 0 est plus grand que 1 ?", "a": "non", "o": ["oui", "non", "ils sont égaux", "on ne peut pas savoir"], "e": "٠ أصغر من ١.", "d": 1},
      {"q": "Quel est le plus petit nombre de la liste 0, 1, 2, 3 ?", "a": "0", "o": ["0", "1", "2", "3"], "e": "أصغر عدد في القائمة هو ٠.", "d": 1},
      {"q": "Un panier a 0 pomme. Un autre a 2 pommes. Lequel a le plus de pommes ?", "a": "celui qui a 2 pommes", "o": ["celui qui a 2 pommes", "celui qui a 0 pomme", "autant", "on ne peut pas savoir"], "e": "٢ أكبر من ٠.", "d": 2}
    ]},
    {"title": "Écrire et reconnaître zéro", "questions": [
      {"q": "Écris en chiffres le nombre zéro.", "a": "0", "o": ["0", "1", "6", "10"], "e": "zéro = ٠.", "d": 1},
      {"q": "Quel chiffre représente «rien » ?", "a": "0", "o": ["0", "1", "5", "9"], "e": "الصفر هو الذي يعني «لا شيء».", "d": 1},
      {"q": "Après 0, quel nombre vient dans l'ordre 0, 1, 2, ... ?", "a": "1", "o": ["0", "1", "2", "10"], "e": "بعد ٠ يأتي ١.", "d": 1},
      {"q": "Combien y a-t-il de chiffres de 0 à 9 ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "من ٠ إلى ٩ عشرة أرقام.", "d": 2},
      {"q": "Le nombre 0 est-il plus petit que tous les nombres de 1 à 10 ?", "a": "oui", "o": ["oui", "non", "seulement que 1", "on ne peut pas savoir"], "e": "٠ أصغر من كل الأعداد من ١ إلى ١٠.", "d": 2}
    ]},
    {"title": "Révision de la leçon 1-13", "questions": [
      {"q": "Combien d'images de la leçon montrent zéro objet ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "الطبق الفارغ، والأصيص الفارغ، وصورة الضفادع ③: ثلاث صور.", "d": 3},
      {"q": "Combien d'objets en tout dans les images non vides de l'Essaie (5 + 2) ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "5 + 2 = 7 زهرات.", "d": 2},
      {"q": "Combien de grenouilles en tout dans les images non vides de l'Exercice (1 + 7 + 8) ?", "a": "16", "o": ["14", "15", "16", "17"], "e": "1 + 7 = 8، و8 + 8 = 16.", "d": 3},
      {"q": "Quel nombre ne change pas un nombre quand on l'ajoute ?", "a": "0", "o": ["0", "1", "2", "10"], "e": "إضافة الصفر لا تغيّر الناتج.", "d": 2},
      {"q": "Quel est le plus petit nombre de toute la leçon ?", "a": "0", "o": ["0", "1", "2", "5"], "e": "أصغر عدد في الدرس هو ٠.", "d": 1}
    ]}
  ]
});
