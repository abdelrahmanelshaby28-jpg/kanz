/* Kanz — 1ère primaire — Mathématiques (français) — Terme 1 — p1-mfr-u3.js
   Source : Math_FR_P1_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 36-43.
   Chapitre 3 : Addition — leçons 3-1 à 3-4.
   10 niveaux x 5 questions = 50 questions par leçon. */
registerLesson({
  "id": "p1-mfr-3-1",
  "title": "Addition (Partie 1)",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الثالث «Addition» — درس «Addition (Partie 1)» (صفحتا الكتاب ٣٦ و٣٧). نتعلّم معنى الجمع: عندما نجمع ٢ و٣ نحصل على ٥، ونكتب جملة الجمع 2 + 3 = 5.",
  "sections": [
    {"icon": "➕", "h": "من الكتاب — صفحة ٣٦ (Pointe!)", "html": "<p>«<b>Lorsque tu mets 2 et 3 ensemble, tu obtiens 5.</b>» نكتب: <b>2 + 3 = 5</b> — وتُسمّى <b>phrase d'addition</b> (جملة الجمع). العلامة <b>+</b> هي <b>signe d'addition</b> (علامة الجمع)، والعلامة <b>=</b> هي <b>signe d'égal</b> (علامة يساوي). نقرأها: «Deux plus trois est (égal) à cinq».</p>"},
    {"icon": "🦆", "h": "صفحة ٣٦ — Mise en train", "html": "<p>«<b>Quelle image montre 2 + 4 ?</b>» ثلاث صور: A فيها <b>٢ بنّي + ٣ أبيض = ٥</b>، وB فيها <b>٢ بنّي + ٤ أبيض = ٦</b> ← هي الصحيحة، وC فيها <b>٣ بنّي + ١ أبيض = ٤</b>. ثم «<b>Faisons de l'addition</b>»: 3+1=4، 4+3=7، 2+8=10.</p>"},
    {"icon": "✏️", "h": "صفحة ٣٧ — Essaie et Exercice", "html": "<p><b>Essaie</b>: (1) «Quelle image montre 5 + 3 ?» ← الصورة A (<b>٥ أصفر + ٣ أزرق</b>)، وB فيها ٤+٣، وC فيها ٣+٢. (2) 1+7=8، 3+3=6، 6+2=8، 8+1=9، 4+6=10، 5+5=10. <b>Exercice</b>: (1) «Quelle image montre 3 + 6 ?» ← الصورة C (<b>٣ بنفسجي + ٦ أزرق</b>)، وA فيها ٣+٤=٧، وB فيها ٤+٢=٦. (2) 1+4=5، 2+2=4، 5+2=7، 5+4=9، 7+3=10، 9+1=10.</p>"}
  ],
  "terms": [
    {"w": "Addition", "m": "الجمع"},
    {"w": "phrase d'addition", "m": "جملة الجمع"},
    {"w": "signe d'addition (+)", "m": "علامة الجمع"},
    {"w": "signe d'égal (=)", "m": "علامة يساوي"},
    {"w": "plus", "m": "زائد"},
    {"w": "égal à", "m": "يساوي"}
  ],
  "levels": [
    {"title": "Page 36 — Pointe! : la phrase d'addition", "questions": [
      {"q": "« 2 + 3 = 5 » s'appelle une ...", "a": "phrase d'addition", "o": ["phrase d'addition", "phrase de soustraction", "position", "image"], "e": "الكتاب يسمّي 2 + 3 = 5 «phrase d'addition» أي جملة الجمع.", "d": 1},
      {"q": "Dans 2 + 3 = 5, le signe « + » est le signe ...", "a": "d'addition", "o": ["d'addition", "d'égal", "de position", "de zéro"], "e": "العلامة + هي علامة الجمع.", "d": 1},
      {"q": "Dans 2 + 3 = 5, le signe « = » veut dire ...", "a": "égal", "o": ["égal", "plus", "devant", "derrière"], "e": "العلامة = تعني «يساوي».", "d": 1},
      {"q": "« Deux plus trois est ... à cinq. »", "a": "égal", "o": ["égal", "plus", "devant", "zéro"], "e": "نقرأ الجملة: «Deux plus trois est égal à cinq».", "d": 1},
      {"q": "Combien font 2 + 3 ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "٢ + ٣ = ٥.", "d": 1}
    ]},
    {"title": "Page 36 — Mise en train (1) : quelle image montre 2 + 4 ?", "questions": [
      {"q": "Dans l'image A de la page 36, combien y a-t-il de canards bruns ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "الصورة A فيها ٢ بنّي.", "d": 1},
      {"q": "Dans l'image A de la page 36, combien y a-t-il de canards blancs ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "الصورة A فيها ٣ أبيض، أي ٢ + ٣ = ٥.", "d": 1},
      {"q": "Combien de canards y a-t-il en tout dans l'image B de la page 36 ?", "a": "6", "o": ["5", "6", "7", "9"], "e": "الصورة B فيها ٢ بنّي + ٤ أبيض = ٦.", "d": 2},
      {"q": "Quelle image montre 2 + 4 ?", "a": "l'image B", "o": ["l'image A", "l'image B", "l'image C", "aucune image"], "e": "B فيها ٢ بنّي و٤ أبيض، أي 2 + 4.", "d": 2},
      {"q": "Combien de canards y a-t-il en tout dans l'image C de la page 36 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "الصورة C فيها ٣ بنّي + ١ أبيض = ٤.", "d": 2}
    ]},
    {"title": "Page 36 — Mise en train (2) : Faisons de l'addition", "questions": [
      {"q": "Combien font 3 + 1 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "٣ + ١ = ٤.", "d": 1},
      {"q": "Combien font 4 + 3 ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "٤ + ٣ = ٧.", "d": 1},
      {"q": "Combien font 2 + 8 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "٢ + ٨ = ١٠.", "d": 1},
      {"q": "Quelle addition de la question (2) donne la plus grande somme ?", "a": "2 + 8", "o": ["3 + 1", "4 + 3", "2 + 8", "elles sont égales"], "e": "3+1=4، 4+3=7، 2+8=10 ← الأكبر ١٠.", "d": 2},
      {"q": "Combien y a-t-il d'additions dans la question (2) « Faisons de l'addition » ?", "a": "3", "o": ["2", "3", "4", "6"], "e": "ثلاث عمليات جمع مرقّمة ① ② ③.", "d": 1}
    ]},
    {"title": "Page 37 — Essaie (1) : quelle image montre 5 + 3 ?", "questions": [
      {"q": "Dans l'image A de l'Essaie (1), combien y a-t-il de crayons jaunes ?", "a": "5", "o": ["3", "4", "5", "8"], "e": "الصورة A فيها ٥ أقلام صفراء.", "d": 1},
      {"q": "Dans l'image A de l'Essaie (1), combien y a-t-il de crayons bleus ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "الصورة A فيها ٣ أقلام زرقاء.", "d": 1},
      {"q": "Quelle image montre 5 + 3 ?", "a": "l'image A", "o": ["l'image A", "l'image B", "l'image C", "aucune image"], "e": "A فيها ٥ أصفر + ٣ أزرق = ٨، أي 5 + 3.", "d": 2},
      {"q": "Combien de crayons y a-t-il en tout dans l'image B de l'Essaie (1) ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "B فيها ٤ + ٣ = ٧.", "d": 2},
      {"q": "Combien de crayons y a-t-il en tout dans l'image C de l'Essaie (1) ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "C فيها ٣ + ٢ = ٥.", "d": 2}
    ]},
    {"title": "Page 37 — Essaie (2) ① ② ③", "questions": [
      {"q": "Combien font 1 + 7 ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "١ + ٧ = ٨.", "d": 1},
      {"q": "Combien font 3 + 3 ?", "a": "6", "o": ["5", "6", "7", "9"], "e": "٣ + ٣ = ٦.", "d": 1},
      {"q": "Combien font 6 + 2 ?", "a": "8", "o": ["7", "8", "9", "10"], "e": "٦ + ٢ = ٨.", "d": 1},
      {"q": "Quelle addition de l'Essaie (2) ① ② ③ a la plus petite somme ?", "a": "3 + 3", "o": ["1 + 7", "3 + 3", "6 + 2", "elles sont égales"], "e": "1+7=8، 3+3=6، 6+2=8 ← الأصغر ٦.", "d": 2},
      {"q": "Deux additions de l'Essaie (2) donnent le même résultat. Lesquelles ?", "a": "1 + 7 et 6 + 2", "o": ["1 + 7 et 6 + 2", "1 + 7 et 3 + 3", "3 + 3 et 6 + 2", "aucune"], "e": "1+7=8 و6+2=8.", "d": 2}
    ]},
    {"title": "Page 37 — Essaie (2) ④ ⑤ ⑥", "questions": [
      {"q": "Combien font 8 + 1 ?", "a": "9", "o": ["7", "8", "9", "10"], "e": "٨ + ١ = ٩.", "d": 1},
      {"q": "Combien font 4 + 6 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "٤ + ٦ = ١٠.", "d": 1},
      {"q": "Combien font 5 + 5 ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "٥ + ٥ = ١٠.", "d": 1},
      {"q": "Quelles deux additions de l'Essaie (2) ④ ⑤ ⑥ donnent le même résultat ?", "a": "4 + 6 et 5 + 5", "o": ["8 + 1 et 4 + 6", "4 + 6 et 5 + 5", "8 + 1 et 5 + 5", "aucune"], "e": "4+6=10 و5+5=10.", "d": 2},
      {"q": "Quelle addition de l'Essaie (2) ④ ⑤ ⑥ a la plus petite somme ?", "a": "8 + 1", "o": ["8 + 1", "4 + 6", "5 + 5", "elles sont égales"], "e": "8+1=9 وهي الأصغر.", "d": 2}
    ]},
    {"title": "Page 37 — Exercice (1) : quelle image montre 3 + 6 ?", "questions": [
      {"q": "Dans l'image A de l'Exercice (1), combien y a-t-il de papillons violets ?", "a": "3", "o": ["2", "3", "4", "6"], "e": "الصورة A فيها ٣ بنفسجي.", "d": 1},
      {"q": "Dans l'image A de l'Exercice (1), combien y a-t-il de papillons bleus ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "الصورة A فيها ٤ أزرق، أي ٣ + ٤ = ٧.", "d": 1},
      {"q": "Quelle image montre 3 + 6 ?", "a": "l'image C", "o": ["l'image A", "l'image B", "l'image C", "aucune image"], "e": "C فيها ٣ بنفسجي + ٦ أزرق = ٩.", "d": 2},
      {"q": "Combien de papillons y a-t-il en tout dans l'image B de l'Exercice (1) ?", "a": "6", "o": ["5", "6", "7", "8"], "e": "B فيها ٤ + ٢ = ٦.", "d": 2},
      {"q": "Combien de papillons bleus y a-t-il dans l'image C de l'Exercice (1) ?", "a": "6", "o": ["3", "4", "6", "9"], "e": "الصورة C فيها ٦ زرقاء و٣ بنفسجية.", "d": 1}
    ]},
    {"title": "Page 37 — Exercice (2) ① ② ③", "questions": [
      {"q": "Combien font 1 + 4 ?", "a": "5", "o": ["3", "4", "5", "6"], "e": "١ + ٤ = ٥.", "d": 1},
      {"q": "Combien font 2 + 2 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "٢ + ٢ = ٤.", "d": 1},
      {"q": "Combien font 5 + 2 ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "٥ + ٢ = ٧.", "d": 1},
      {"q": "Quelle addition de l'Exercice (2) ① ② ③ donne 7 ?", "a": "5 + 2", "o": ["1 + 4", "2 + 2", "5 + 2", "aucune"], "e": "5 + 2 = 7.", "d": 2},
      {"q": "Quelle addition de l'Exercice (2) ① ② ③ a la plus petite somme ?", "a": "2 + 2", "o": ["1 + 4", "2 + 2", "5 + 2", "elles sont égales"], "e": "1+4=5، 2+2=4، 5+2=7 ← الأصغر ٤.", "d": 2}
    ]},
    {"title": "Page 37 — Exercice (2) ④ ⑤ ⑥", "questions": [
      {"q": "Combien font 5 + 4 ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "٥ + ٤ = ٩.", "d": 1},
      {"q": "Combien font 7 + 3 ?", "a": "10", "o": ["9", "10", "11", "12"], "e": "٧ + ٣ = ١٠.", "d": 1},
      {"q": "Combien font 9 + 1 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "٩ + ١ = ١٠.", "d": 1},
      {"q": "Quelles deux additions de l'Exercice (2) ④ ⑤ ⑥ donnent 10 ?", "a": "7 + 3 et 9 + 1", "o": ["5 + 4 et 7 + 3", "7 + 3 et 9 + 1", "5 + 4 et 9 + 1", "aucune"], "e": "7+3=10 و9+1=10.", "d": 2},
      {"q": "Combien y a-t-il d'additions en tout dans la question (2) de l'Exercice ?", "a": "6", "o": ["3", "4", "6", "8"], "e": "ست عمليات مرقّمة ① إلى ⑥.", "d": 1}
    ]},
    {"title": "Pages 36-37 — Révision", "questions": [
      {"q": "Quel est le signe de l'addition ?", "a": "+", "o": ["+", "=", "-", "0"], "e": "علامة الجمع هي +.", "d": 1},
      {"q": "Dans « 2 + 3 = 5 », quel nombre est la somme ?", "a": "5", "o": ["2", "3", "5", "23"], "e": "العدد بعد = هو نتيجة الجمع، أي ٥.", "d": 1},
      {"q": "Quelle addition de la page 37 donne 10 avec deux nombres égaux ?", "a": "5 + 5", "o": ["5 + 5", "4 + 6", "7 + 3", "8 + 1"], "e": "5 + 5 = 10 والعددان متساويان.", "d": 2},
      {"q": "Quelle est la somme de 9 et de 1 ?", "a": "10", "o": ["8", "9", "10", "11"], "e": "٩ + ١ = ١٠.", "d": 1},
      {"q": "Une phrase d'addition contient toujours le signe ...", "a": "=", "o": ["=", "-", "0", "Devant"], "e": "جملة الجمع فيها + و= مثل 2 + 3 = 5.", "d": 1}
    ]}
  ]
});

registerLesson({
  "id": "p1-mfr-3-2",
  "title": "Addition (Partie 2)",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الثالث «Addition» — درس «Addition (Partie 2)» (صفحتا الكتاب ٣٨ و٣٩). نستعمل الجمع في المسائل الكلامية: «Combien y en a-t-il au total ?» و«Combien y en a-t-il après en avoir ajouté de plus ?»، ونكتب جملة الجمع والجواب مع كلمة مثل «pièces» أو «animaux» أو «bâtons».",
  "sections": [
    {"icon": "🍎", "h": "من الكتاب — صفحة ٣٨ (Pointe!)", "html": "<p>نستعمل الجمع عندما نسأل: «<b>Combien y en a-t-il au total ?</b>» (كم صار المجموع؟) أو «<b>Combien y en a-t-il après en avoir ajouté de plus ?</b>» (كم صار بعد إضافة المزيد؟). المثال: <b>2 pommes + 1 pomme = 3 pommes</b>. وفي المسألة الكلامية نكتب <b>جملة الجمع والجواب</b>، وفي آخر الجواب كلمة مثل «pièces» أو «animaux» أو «bâtons».</p>"},
    {"icon": "✏️", "h": "صفحة ٣٨ — Mise en train", "html": "<p>(1) عندك <b>قلم واحد</b> و<b>٤ أقلام أخرى</b>: 1 + 4 = 5 ← <b>5 crayons</b> (في الصورة قلم أخضر و٤ برتقالية). (2) <b>٥ قطط</b> ووصل <b>٣ أخرى</b>: 5 + 3 = 8 ← <b>8 chats</b> (في الصورة ٨ قطط).</p>"},
    {"icon": "🐟", "h": "صفحة ٣٩ — Essaie et Exercice", "html": "<p><b>Essaie</b>: (1) ٢ سمكة برتقالية و٣ زرقاء: 2 + 3 = 5 ← <b>5 poissons</b>. (2) ٦ سيارات ووصلت ٣: 6 + 3 = 9 ← <b>9 voitures</b>. <b>Exercice</b>: (1) ٣ دراجات حمراء و٤ زرقاء: 3 + 4 = 7 ← <b>7 bicyclettes</b>. (2) ٥ أرانب ووصل أرنب آخر: 5 + 1 = 6 ← <b>6 lapins</b>. (3) ٤ زجاجات ماء و٦ عصير برتقال: 4 + 6 = 10 ← <b>10 bouteilles</b>.</p>"}
  ],
  "terms": [
    {"w": "Combien y en a-t-il au total ?", "m": "كم صار المجموع؟"},
    {"w": "de plus", "m": "المزيد / أكثر"},
    {"w": "la réponse", "m": "الجواب"},
    {"w": "crayons", "m": "أقلام رصاص"},
    {"w": "chats", "m": "قطط"},
    {"w": "poissons", "m": "أسماك"},
    {"w": "voitures", "m": "سيارات"},
    {"w": "bicyclettes", "m": "دراجات"},
    {"w": "lapins", "m": "أرانب"},
    {"w": "bouteilles", "m": "زجاجات"}
  ],
  "levels": [
    {"title": "Page 38 — Pointe! : quand utiliser l'addition ?", "questions": [
      {"q": "Dans l'exemple de la page 38, 2 pommes + 1 pomme = ... pommes.", "a": "3", "o": ["2", "3", "4", "5"], "e": "٢ تفاحة + ١ = ٣ تفاحات.", "d": 1},
      {"q": "Quelle question appelle une addition ?", "a": "Combien y en a-t-il au total ?", "o": ["Combien y en a-t-il au total ?", "Quelle est la position ?", "Quel est le nombre zéro ?", "Combien en reste-t-il ?"], "e": "الكتاب يقول: نستعمل الجمع للسؤال عن المجموع الكلي.", "d": 1},
      {"q": "« Il y a 2 pommes. Puis, on ajoute 1 pomme de plus. » Maintenant il y a ... pommes.", "a": "3", "o": ["2", "3", "4", "1"], "e": "2 + 1 = 3.", "d": 1},
      {"q": "À la fin de la réponse d'un problème verbal, on écrit un mot comme ...", "a": "« pièces », « animaux » ou « bâtons »", "o": ["« pièces », « animaux » ou « bâtons »", "« zéro »", "« devant »", "« addition »"], "e": "الكتاب يطلب كلمة تدلّ على الشيء المعدود.", "d": 2},
      {"q": "Dans un problème verbal, on écrit ...", "a": "la phrase d'addition et la réponse", "o": ["la phrase d'addition et la réponse", "seulement la réponse", "seulement le dessin", "rien"], "e": "الكتاب: نكتب جملة الجمع والجواب معًا.", "d": 1}
    ]},
    {"title": "Page 38 — Mise en train (1) : les crayons", "questions": [
      {"q": "Combien de crayons as-tu au départ dans la question (1) ?", "a": "1", "o": ["1", "2", "4", "5"], "e": "عندك قلم واحد.", "d": 1},
      {"q": "Combien de crayons de plus dans la question (1) ?", "a": "4", "o": ["1", "3", "4", "5"], "e": "يُضاف ٤ أقلام.", "d": 1},
      {"q": "Quelle est la phrase d'addition de la question (1) ?", "a": "1 + 4 = 5", "o": ["1 + 4 = 5", "4 + 1 = 4", "1 + 5 = 4", "4 − 1 = 3"], "e": "قلم + ٤ = ٥.", "d": 2},
      {"q": "Combien de crayons as-tu au total dans la question (1) ?", "a": "5 crayons", "o": ["4 crayons", "5 crayons", "6 crayons", "1 crayon"], "e": "1 + 4 = 5 ← خمسة أقلام.", "d": 1},
      {"q": "Dans l'image de la question (1), combien y a-t-il de crayons verts ?", "a": "1", "o": ["0", "1", "4", "5"], "e": "في الصورة قلم أخضر واحد و٤ برتقالية.", "d": 2}
    ]},
    {"title": "Page 38 — Mise en train (2) : les chats", "questions": [
      {"q": "Combien de chats y a-t-il au départ dans la question (2) ?", "a": "5", "o": ["3", "5", "8", "10"], "e": "في البداية ٥ قطط.", "d": 1},
      {"q": "Combien de chats arrivent ensuite dans la question (2) ?", "a": "3", "o": ["2", "3", "5", "8"], "e": "وصلت ٣ قطط أخرى.", "d": 1},
      {"q": "Quelle est la phrase d'addition de la question (2) ?", "a": "5 + 3 = 8", "o": ["5 + 3 = 8", "3 + 5 = 5", "5 + 8 = 3", "5 − 3 = 2"], "e": "٥ + ٣ = ٨.", "d": 2},
      {"q": "Combien de chats y a-t-il maintenant dans la question (2) ?", "a": "8 chats", "o": ["5 chats", "7 chats", "8 chats", "9 chats"], "e": "5 + 3 = 8 ← ثماني قطط.", "d": 1},
      {"q": "Combien de chats compte-t-on dans l'image de la question (2) ?", "a": "8", "o": ["5", "6", "8", "9"], "e": "الصورة فيها ٨ قطط، وهي نفس الجواب.", "d": 2}
    ]},
    {"title": "Page 39 — Essaie (1) : les poissons", "questions": [
      {"q": "Combien de poissons orange y a-t-il dans l'Essaie (1) ?", "a": "2", "o": ["2", "3", "5", "6"], "e": "سمكتان برتقاليتان.", "d": 1},
      {"q": "Combien de poissons bleus y a-t-il dans l'Essaie (1) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "ثلاث سمكات زرقاء.", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Essaie (1) ?", "a": "2 + 3 = 5", "o": ["2 + 3 = 5", "3 + 2 = 6", "2 + 5 = 3", "3 − 2 = 1"], "e": "٢ برتقالي + ٣ أزرق = ٥.", "d": 2},
      {"q": "Quelle est la réponse de l'Essaie (1) ?", "a": "5 poissons", "o": ["4 poissons", "5 poissons", "6 poissons", "3 poissons"], "e": "2 + 3 = 5 ← خمسة أسماك.", "d": 1},
      {"q": "Combien de poissons y a-t-il en tout dans l'image de l'Essaie (1) ?", "a": "5", "o": ["2", "3", "5", "6"], "e": "٢ + ٣ = ٥ أسماك في الصورة.", "d": 1}
    ]},
    {"title": "Page 39 — Essaie (2) : les voitures", "questions": [
      {"q": "Combien de voitures y a-t-il au départ dans l'Essaie (2) ?", "a": "6", "o": ["3", "5", "6", "9"], "e": "ست سيارات.", "d": 1},
      {"q": "Combien de voitures arrivent ensuite dans l'Essaie (2) ?", "a": "3", "o": ["2", "3", "6", "9"], "e": "وصلت ٣ سيارات.", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Essaie (2) ?", "a": "6 + 3 = 9", "o": ["6 + 3 = 9", "3 + 6 = 6", "6 + 9 = 3", "6 − 3 = 3"], "e": "٦ + ٣ = ٩.", "d": 2},
      {"q": "Quelle est la réponse de l'Essaie (2) ?", "a": "9 voitures", "o": ["6 voitures", "8 voitures", "9 voitures", "10 voitures"], "e": "6 + 3 = 9 ← تسع سيارات.", "d": 1},
      {"q": "Combien de voitures jaunes y a-t-il dans l'image de l'Essaie (2) ?", "a": "6", "o": ["3", "5", "6", "9"], "e": "٦ صفراء و٣ زرقاء.", "d": 2}
    ]},
    {"title": "Page 39 — Exercice (1) : les bicyclettes", "questions": [
      {"q": "Combien de bicyclettes rouges y a-t-il dans l'Exercice (1) ?", "a": "3", "o": ["2", "3", "4", "7"], "e": "ثلاث دراجات حمراء.", "d": 1},
      {"q": "Combien de bicyclettes bleues y a-t-il dans l'Exercice (1) ?", "a": "4", "o": ["3", "4", "5", "7"], "e": "أربع دراجات زرقاء.", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Exercice (1) ?", "a": "3 + 4 = 7", "o": ["3 + 4 = 7", "4 + 3 = 6", "3 + 7 = 4", "4 − 3 = 1"], "e": "٣ + ٤ = ٧.", "d": 2},
      {"q": "Quelle est la réponse de l'Exercice (1) ?", "a": "7 bicyclettes", "o": ["6 bicyclettes", "7 bicyclettes", "8 bicyclettes", "4 bicyclettes"], "e": "3 + 4 = 7 ← سبع دراجات.", "d": 1},
      {"q": "Combien de bicyclettes y a-t-il en tout dans l'image de l'Exercice (1) ?", "a": "7", "o": ["3", "4", "7", "8"], "e": "٣ + ٤ = ٧.", "d": 1}
    ]},
    {"title": "Page 39 — Exercice (2) : les lapins", "questions": [
      {"q": "Combien de lapins y a-t-il au départ dans l'Exercice (2) ?", "a": "5", "o": ["1", "4", "5", "6"], "e": "خمسة أرانب.", "d": 1},
      {"q": "Combien de lapins de plus arrivent dans l'Exercice (2) ?", "a": "1", "o": ["1", "2", "5", "6"], "e": "وصل أرنب واحد.", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Exercice (2) ?", "a": "5 + 1 = 6", "o": ["5 + 1 = 6", "1 + 5 = 5", "5 + 6 = 1", "5 − 1 = 4"], "e": "٥ + ١ = ٦.", "d": 2},
      {"q": "Quelle est la réponse de l'Exercice (2) ?", "a": "6 lapins", "o": ["5 lapins", "6 lapins", "7 lapins", "1 lapin"], "e": "5 + 1 = 6 ← ستة أرانب.", "d": 1},
      {"q": "Combien de lapins roses y a-t-il dans l'image de l'Exercice (2) ?", "a": "1", "o": ["0", "1", "5", "6"], "e": "٥ بنّية وواحد وردي.", "d": 2}
    ]},
    {"title": "Page 39 — Exercice (3) : les bouteilles", "questions": [
      {"q": "Combien de bouteilles d'eau y a-t-il dans l'Exercice (3) ?", "a": "4", "o": ["4", "5", "6", "10"], "e": "أربع زجاجات ماء.", "d": 1},
      {"q": "Combien de bouteilles de jus d'orange y a-t-il dans l'Exercice (3) ?", "a": "6", "o": ["4", "5", "6", "10"], "e": "ست زجاجات عصير برتقال.", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Exercice (3) ?", "a": "4 + 6 = 10", "o": ["4 + 6 = 10", "6 + 4 = 6", "4 + 10 = 6", "6 − 4 = 2"], "e": "٤ + ٦ = ١٠.", "d": 2},
      {"q": "Quelle est la réponse de l'Exercice (3) ?", "a": "10 bouteilles", "o": ["9 bouteilles", "10 bouteilles", "11 bouteilles", "6 bouteilles"], "e": "4 + 6 = 10 ← عشر زجاجات.", "d": 1},
      {"q": "Combien de bouteilles y a-t-il en tout dans l'image de l'Exercice (3) ?", "a": "10", "o": ["4", "6", "9", "10"], "e": "٤ + ٦ = ١٠.", "d": 1}
    ]},
    {"title": "Page 38 — Comment résoudre un problème verbal", "questions": [
      {"q": "« Combien y en a-t-il au total ? » : on utilise ...", "a": "l'addition", "o": ["l'addition", "la position", "le zéro", "la comparaison"], "e": "السؤال عن المجموع الكلي يُحلّ بالجمع.", "d": 1},
      {"q": "Dans la question (1) de la page 38, combien font 1 + 4 ?", "a": "5", "o": ["4", "5", "6", "3"], "e": "١ + ٤ = ٥.", "d": 1},
      {"q": "Quelle réponse complète écrit-on pour la question (1) de la page 38 ?", "a": "5 crayons", "o": ["5 crayons", "4 crayons", "1 crayon", "5 chats"], "e": "الجواب مع الكلمة: 5 crayons.", "d": 2},
      {"q": "Dans la question (2) de la page 38, combien font 5 + 3 ?", "a": "8", "o": ["7", "8", "9", "2"], "e": "٥ + ٣ = ٨.", "d": 1},
      {"q": "Quelle réponse complète écrit-on pour la question (2) de la page 38 ?", "a": "8 chats", "o": ["8 chats", "5 chats", "3 chats", "8 crayons"], "e": "الجواب مع الكلمة: 8 chats.", "d": 2}
    ]},
    {"title": "Pages 38-39 — Révision", "questions": [
      {"q": "Combien font 6 + 3 ?", "a": "9", "o": ["8", "9", "10", "3"], "e": "٦ + ٣ = ٩.", "d": 1},
      {"q": "Combien font 3 + 4 ?", "a": "7", "o": ["6", "7", "8", "1"], "e": "٣ + ٤ = ٧.", "d": 1},
      {"q": "Combien font 4 + 6 ?", "a": "10", "o": ["9", "10", "11", "2"], "e": "٤ + ٦ = ١٠.", "d": 1},
      {"q": "Combien font 5 + 1 ?", "a": "6", "o": ["4", "5", "6", "7"], "e": "٥ + ١ = ٦.", "d": 1},
      {"q": "Combien font 2 + 3 ?", "a": "5", "o": ["4", "5", "6", "1"], "e": "٢ + ٣ = ٥.", "d": 1}
    ]}
  ]
});

registerLesson({
  "id": "p1-mfr-3-3",
  "title": "Addition avec zéro \"0\"",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الثالث «Addition» — درس «Addition avec zéro “0”» (صفحتا الكتاب ٤٠ و٤١). نتعلّم أن جمع الصفر لا يغيّر العدد: 2 + 0 = 2 و0 + 2 = 2.",
  "sections": [
    {"icon": "0️⃣", "h": "من الكتاب — صفحة ٤٠ (Pointe!)", "html": "<p>«<b>Tu peux ajouter 0 comme n'importe quel autre nombre.</b>» — «<b>Lorsque tu ajoutes 0 à un nombre, le nombre reste le même.</b>» المثال: <b>2 + 0 = 2</b>، وبالمثل <b>0 + 2 = 2</b>.</p>"},
    {"icon": "🍊", "h": "صفحة ٤٠ — Mise en train", "html": "<p>(1) «Faisons de l'addition»: 5 + 0 = 5، 0 + 8 = 8. (2) تضع <b>٣ برتقالات</b> في السلة الأولى و<b>صفرًا</b> في الثانية: 3 + 0 = 3 ← <b>3 oranges</b>.</p>"},
    {"icon": "✏️", "h": "صفحة ٤١ — Essaie et Exercice", "html": "<p><b>Essaie</b>: (1) 1+0=1، 4+0=4، 6+1=7، 0+7=7، 0+9=9، 3+7=10. (2) <b>صفر كرة</b> في المرة الأولى و<b>٥ كرات</b> في الثانية: 0 + 5 = 5. <b>Exercice</b>: (1) 2+0=2، 6+0=6، 7+2=9، 0+1=1، 0+5=5، 4+4=8. (2) أمس <b>٤ أسماك</b> واليوم <b>صفر</b>: 4 + 0 = 4 ← <b>4 poissons</b>.</p>"}
  ],
  "terms": [
    {"w": "zéro (0)", "m": "صفر"},
    {"w": "reste le même", "m": "يبقى كما هو"},
    {"w": "au total", "m": "في المجموع"},
    {"w": "le panier", "m": "السلة"},
    {"w": "des oranges", "m": "برتقال"},
    {"w": "des balles", "m": "كرات"},
    {"w": "la pêche", "m": "الصيد"}
  ],
  "levels": [
    {"title": "Page 40 — Pointe! : ajouter zéro", "questions": [
      {"q": "Combien font 2 + 0 ?", "a": "2", "o": ["0", "2", "3", "20"], "e": "إضافة الصفر لا تغيّر العدد: 2 + 0 = 2.", "d": 1},
      {"q": "Lorsque tu ajoutes 0 à un nombre, le nombre ...", "a": "reste le même", "o": ["reste le même", "devient 0", "augmente de 1", "diminue de 1"], "e": "الكتاب: العدد يبقى كما هو.", "d": 1},
      {"q": "Combien font 0 + 2 ?", "a": "2", "o": ["0", "2", "1", "20"], "e": "0 + 2 = 2، وبالمثل 2 + 0 = 2.", "d": 1},
      {"q": "Peut-on ajouter 0 comme n'importe quel autre nombre ?", "a": "oui", "o": ["oui", "non", "seulement à la fin", "seulement avec 1"], "e": "الكتاب يقول: «Tu peux ajouter 0 comme n'importe quel autre nombre».", "d": 1},
      {"q": "Dans l'exemple de la page 40, combien de jetons rouges y a-t-il dans le premier cadre ?", "a": "2", "o": ["0", "1", "2", "5"], "e": "الإطار الأول فيه ٢ جتون أحمر، والثاني فارغ.", "d": 2}
    ]},
    {"title": "Page 40 — Mise en train (1) : Faisons de l'addition", "questions": [
      {"q": "Combien font 5 + 0 ?", "a": "5", "o": ["0", "4", "5", "6"], "e": "٥ + ٠ = ٥.", "d": 1},
      {"q": "Combien font 0 + 8 ?", "a": "8", "o": ["0", "7", "8", "9"], "e": "٠ + ٨ = ٨.", "d": 1},
      {"q": "Quelle addition de la question (1) donne 5 ?", "a": "5 + 0", "o": ["5 + 0", "0 + 8", "5 + 8", "0 + 0"], "e": "5 + 0 = 5.", "d": 1},
      {"q": "Quelle addition de la question (1) donne 8 ?", "a": "0 + 8", "o": ["5 + 0", "0 + 8", "5 + 8", "8 + 8"], "e": "0 + 8 = 8.", "d": 1},
      {"q": "Combien y a-t-il d'additions dans la question (1) de la page 40 ?", "a": "2", "o": ["1", "2", "3", "6"], "e": "عمليتان مرقّمتان ① و②.", "d": 1}
    ]},
    {"title": "Page 40 — Mise en train (2) : les oranges", "questions": [
      {"q": "Combien d'oranges mets-tu dans le premier panier ?", "a": "3", "o": ["0", "1", "3", "5"], "e": "٣ برتقالات في السلة الأولى.", "d": 1},
      {"q": "Combien d'oranges mets-tu dans le deuxième panier ?", "a": "0", "o": ["0", "1", "3", "2"], "e": "صفر في السلة الثانية.", "d": 1},
      {"q": "Quelle est la phrase d'addition de la question (2) ?", "a": "3 + 0 = 3", "o": ["3 + 0 = 3", "3 + 3 = 6", "0 + 3 = 0", "3 − 0 = 3"], "e": "٣ + ٠ = ٣.", "d": 2},
      {"q": "Combien d'oranges as-tu mises au total ?", "a": "3 oranges", "o": ["0 orange", "3 oranges", "6 oranges", "2 oranges"], "e": "3 + 0 = 3 ← ثلاث برتقالات.", "d": 1},
      {"q": "Combien d'oranges vois-tu dans les deux paniers de l'image ?", "a": "3", "o": ["0", "2", "3", "6"], "e": "السلة الأولى فيها ٣ والثانية فارغة، أي ٣ في المجموع.", "d": 2}
    ]},
    {"title": "Page 41 — Essaie (1) ① ② ③", "questions": [
      {"q": "Combien font 1 + 0 ?", "a": "1", "o": ["0", "1", "2", "10"], "e": "١ + ٠ = ١.", "d": 1},
      {"q": "Combien font 4 + 0 ?", "a": "4", "o": ["0", "3", "4", "5"], "e": "٤ + ٠ = ٤.", "d": 1},
      {"q": "Combien font 6 + 1 ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "٦ + ١ = ٧.", "d": 1},
      {"q": "Quelle addition de l'Essaie (1) ① ② ③ donne 1 ?", "a": "1 + 0", "o": ["1 + 0", "4 + 0", "6 + 1", "aucune"], "e": "1 + 0 = 1، لأن الصفر لا يغيّر العدد.", "d": 2},
      {"q": "Quelle addition de l'Essaie (1) ① ② ③ donne 7 ?", "a": "6 + 1", "o": ["1 + 0", "4 + 0", "6 + 1", "aucune"], "e": "6 + 1 = 7.", "d": 2}
    ]},
    {"title": "Page 41 — Essaie (1) ④ ⑤ ⑥", "questions": [
      {"q": "Combien font 0 + 7 ?", "a": "7", "o": ["0", "6", "7", "8"], "e": "٠ + ٧ = ٧.", "d": 1},
      {"q": "Combien font 0 + 9 ?", "a": "9", "o": ["0", "8", "9", "10"], "e": "٠ + ٩ = ٩.", "d": 1},
      {"q": "Combien font 3 + 7 ?", "a": "10", "o": ["4", "9", "10", "11"], "e": "٣ + ٧ = ١٠.", "d": 1},
      {"q": "Quelle addition de l'Essaie (1) ④ ⑤ ⑥ a la plus grande somme ?", "a": "3 + 7", "o": ["0 + 7", "0 + 9", "3 + 7", "elles sont égales"], "e": "0+7=7، 0+9=9، 3+7=10 ← الأكبر ١٠.", "d": 2},
      {"q": "Dans 0 + 9, le résultat est ...", "a": "9", "o": ["0", "9", "10", "1"], "e": "الصفر لا يغيّر العدد، فالجواب ٩.", "d": 1}
    ]},
    {"title": "Page 41 — Essaie (2) : les balles", "questions": [
      {"q": "Combien de balles mets-tu la première fois dans l'Essaie (2) ?", "a": "0", "o": ["0", "1", "5", "6"], "e": "«0 balle la première fois».", "d": 1},
      {"q": "Combien de balles mets-tu la deuxième fois dans l'Essaie (2) ?", "a": "5", "o": ["0", "4", "5", "6"], "e": "«5 balles la deuxième fois».", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Essaie (2) ?", "a": "0 + 5 = 5", "o": ["0 + 5 = 5", "5 + 0 = 0", "0 + 5 = 0", "5 − 0 = 5"], "e": "٠ + ٥ = ٥.", "d": 2},
      {"q": "Combien de balles as-tu mises au total dans l'Essaie (2) ?", "a": "5 balles", "o": ["0 balle", "4 balles", "5 balles", "10 balles"], "e": "0 + 5 = 5 ← خمس كرات.", "d": 1},
      {"q": "Combien de balles vois-tu dans le panier de la deuxième fois ?", "a": "5", "o": ["0", "4", "5", "6"], "e": "في المرة الثانية ٥ كرات، وفي الأولى لا شيء.", "d": 2}
    ]},
    {"title": "Page 41 — Exercice (1) ① ② ③", "questions": [
      {"q": "Dans l'Exercice (1), combien font 2 + 0 ?", "a": "2", "o": ["0", "1", "2", "3"], "e": "٢ + ٠ = ٢.", "d": 1},
      {"q": "Combien font 6 + 0 ?", "a": "6", "o": ["0", "5", "6", "7"], "e": "٦ + ٠ = ٦.", "d": 1},
      {"q": "Combien font 7 + 2 ?", "a": "9", "o": ["5", "8", "9", "10"], "e": "٧ + ٢ = ٩.", "d": 1},
      {"q": "Quelle addition de l'Exercice (1) garde le nombre 6 ?", "a": "6 + 0", "o": ["2 + 0", "6 + 0", "7 + 2", "aucune"], "e": "6 + 0 = 6.", "d": 2},
      {"q": "Quelle addition de l'Exercice (1) ① ② ③ a la plus grande somme ?", "a": "7 + 2", "o": ["2 + 0", "6 + 0", "7 + 2", "elles sont égales"], "e": "2، 6، 9 ← الأكبر ٩.", "d": 2}
    ]},
    {"title": "Page 41 — Exercice (1) ④ ⑤ ⑥", "questions": [
      {"q": "Combien font 0 + 1 ?", "a": "1", "o": ["0", "1", "2", "10"], "e": "٠ + ١ = ١.", "d": 1},
      {"q": "Combien font 0 + 5 ?", "a": "5", "o": ["0", "4", "5", "6"], "e": "٠ + ٥ = ٥.", "d": 1},
      {"q": "Combien font 4 + 4 ?", "a": "8", "o": ["4", "7", "8", "9"], "e": "٤ + ٤ = ٨.", "d": 1},
      {"q": "Quelle addition de l'Exercice (1) ④ ⑤ ⑥ donne 1 ?", "a": "0 + 1", "o": ["0 + 1", "0 + 5", "4 + 4", "aucune"], "e": "0 + 1 = 1.", "d": 2},
      {"q": "Quelle addition de l'Exercice (1) ④ ⑤ ⑥ a la plus grande somme ?", "a": "4 + 4", "o": ["0 + 1", "0 + 5", "4 + 4", "elles sont égales"], "e": "1، 5، 8 ← الأكبر ٨.", "d": 2}
    ]},
    {"title": "Page 41 — Exercice (2) : la pêche", "questions": [
      {"q": "Combien de poissons as-tu attrapés hier dans l'Exercice (2) ?", "a": "4", "o": ["0", "1", "4", "5"], "e": "أمس ٤ أسماك.", "d": 1},
      {"q": "Combien de poissons as-tu attrapés aujourd'hui dans l'Exercice (2) ?", "a": "0", "o": ["0", "1", "4", "5"], "e": "اليوم صفر.", "d": 1},
      {"q": "Quelle est la phrase mathématique de l'Exercice (2) ?", "a": "4 + 0 = 4", "o": ["4 + 0 = 4", "4 + 4 = 8", "0 + 4 = 0", "4 − 0 = 4"], "e": "٤ + ٠ = ٤.", "d": 2},
      {"q": "Combien de poissons as-tu attrapés au total ?", "a": "4 poissons", "o": ["0 poisson", "4 poissons", "8 poissons", "5 poissons"], "e": "4 + 0 = 4 ← أربع أسماك.", "d": 1},
      {"q": "Combien de poissons vois-tu dans l'image d'aujourd'hui ?", "a": "0", "o": ["0", "1", "4", "5"], "e": "صورة «Aujourd'hui» فارغة من الأسماك.", "d": 2}
    ]},
    {"title": "Pages 40-41 — Révision", "questions": [
      {"q": "Combien font 7 + 0 ?", "a": "7", "o": ["0", "6", "7", "8"], "e": "٧ + ٠ = ٧.", "d": 1},
      {"q": "Combien font 0 + 3 ?", "a": "3", "o": ["0", "2", "3", "4"], "e": "٠ + ٣ = ٣.", "d": 1},
      {"q": "Combien font 8 + 2 ?", "a": "10", "o": ["6", "9", "10", "11"], "e": "٨ + ٢ = ١٠.", "d": 1},
      {"q": "Quel est le résultat de 6 + 0 ?", "a": "6", "o": ["0", "5", "6", "7"], "e": "٦ + ٠ = ٦.", "d": 1},
      {"q": "Ajouter 0 à un nombre donne ...", "a": "le même nombre", "o": ["le même nombre", "toujours 0", "toujours 1", "un plus grand nombre"], "e": "قاعدة الدرس: العدد يبقى كما هو.", "d": 1}
    ]}
  ]
});

registerLesson({
  "id": "p1-mfr-3-4",
  "title": "Créer des histoires d'addition",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الثالث «Addition» — درس «Créer des histoires d'addition» (صفحتا الكتاب ٤٢ و٤٣). نتعلّم أن نصنع حكاية تناسب جملة جمع مثل 2 + 3 = 5، ونعدّ ما في الصورة لنقول: «Il y a 2 poissons noirs et 3 poissons rouges. Combien y a-t-il de poissons ?».",
  "sections": [
    {"icon": "🐱", "h": "من الكتاب — صفحة ٤٢ (Mise en train)", "html": "<p>«<b>Créons une histoire qui correspond à cette addition : 2 + 3 = 5</b>». في الحديقة <b>٢ سمكة سوداء و٣ سمكات حمراء</b> في البركة، و<b>٣ عصافير زرقاء و٢ عصفورين برتقاليين</b>. القط يقول: «Il y a 2 poissons noirs et 3 poissons rouges. Combien y a-t-il de poissons ?» والكلب يقول: «Il y a 2 oiseaux orange et 3 oiseaux bleus. Combien y a-t-il d'oiseaux ?»</p>"},
    {"icon": "✏️", "h": "صفحة ٤٣ — Essaie", "html": "<p>«Créons une histoire qui correspond à cette addition : <b>4 + 1 = 5</b>». في الصورة: <b>٤ أرانب بيضاء + أرنب بنّي واحد</b>، و<b>٤ أطفال + مدرّسة واحدة</b>، و<b>٤ عصافير على السور + عصفور واحد يطير</b>، و<b>٤ كرات تنس + كرة قدم واحدة</b>.</p>"},
    {"icon": "🚲", "h": "صفحة ٤٣ — Exercice", "html": "<p>«Créons une histoire qui correspond à cette addition : <b>2 + 1 = 3</b>». في الصورة: <b>٢ عصفورين أزرقين على الشجرة + عصفور برتقالي واحد يطير</b>، و<b>٢ طفلين + رجل واحد</b>، و<b>٢ قطط سوداء + قطة واحدة بيج</b>. أما الدراجات فهي <b>٢ زرقاء + ٢ حمراء = ٤</b>، أي لا تناسب 2 + 1 = 3.</p>"}
  ],
  "terms": [
    {"w": "Créer une histoire", "m": "أن نصنع حكاية"},
    {"w": "correspond à", "m": "يناسب / يوافق"},
    {"w": "Combien y a-t-il de ... ?", "m": "كم عدد ...؟"},
    {"w": "des poissons noirs", "m": "أسماك سوداء"},
    {"w": "des poissons rouges", "m": "أسماك حمراء"},
    {"w": "des oiseaux", "m": "عصافير"},
    {"w": "des lapins", "m": "أرانب"},
    {"w": "des chats", "m": "قطط"},
    {"w": "des vélos", "m": "دراجات"}
  ],
  "levels": [
    {"title": "Page 42 — Mise en train : 2 + 3 = 5", "questions": [
      {"q": "Quelle addition faut-il raconter en histoire sur la page 42 ?", "a": "2 + 3 = 5", "o": ["2 + 3 = 5", "3 + 3 = 6", "4 + 1 = 5", "2 + 1 = 3"], "e": "الكتاب يطلب حكاية تناسب 2 + 3 = 5.", "d": 1},
      {"q": "Combien de poissons noirs y a-t-il dans la mare de la page 42 ?", "a": "2", "o": ["1", "2", "3", "5"], "e": "البركة فيها سمكتان سوداوان.", "d": 1},
      {"q": "Combien de poissons rouges y a-t-il dans la mare de la page 42 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "البركة فيها ٣ سمكات حمراء.", "d": 1},
      {"q": "Combien de poissons y a-t-il en tout dans la mare ?", "a": "5", "o": ["2", "3", "4", "5"], "e": "٢ + ٣ = ٥.", "d": 1},
      {"q": "L'histoire du chat correspond à l'addition ...", "a": "2 + 3 = 5", "o": ["2 + 3 = 5", "2 + 3 = 6", "3 + 2 = 6", "5 + 2 = 7"], "e": "٢ سمكة سوداء + ٣ حمراء = ٥.", "d": 1}
    ]},
    {"title": "Page 42 — L'histoire du chat : les poissons", "questions": [
      {"q": "« Il y a 2 poissons noirs et 3 poissons rouges. » Combien y a-t-il de poissons ?", "a": "5", "o": ["4", "5", "6", "2"], "e": "٢ + ٣ = ٥ أسماك.", "d": 1},
      {"q": "Quelle phrase d'addition correspond aux poissons ?", "a": "2 + 3 = 5", "o": ["2 + 3 = 5", "3 + 2 = 6", "2 + 5 = 3", "3 − 2 = 1"], "e": "السمكتان السوداوان + الثلاث الحمراء = ٥.", "d": 2},
      {"q": "Quelle réponse complète donne-t-on pour les poissons ?", "a": "5 poissons", "o": ["5 poissons", "5 oiseaux", "3 poissons", "2 poissons"], "e": "الجواب مع الكلمة: 5 poissons.", "d": 1},
      {"q": "Dans la mare, les poissons noirs sont moins nombreux que les poissons ...", "a": "rouges", "o": ["rouges", "bleus", "orange", "beiges"], "e": "٢ سوداء و٣ حمراء، فالسوداء أقل.", "d": 2},
      {"q": "Combien d'animaux nagent dans la mare de la page 42 ?", "a": "5", "o": ["2", "3", "4", "5"], "e": "٢ + ٣ = ٥ أسماك في البركة.", "d": 1}
    ]},
    {"title": "Page 42 — L'histoire du chien : les oiseaux", "questions": [
      {"q": "Combien d'oiseaux orange y a-t-il sur la branche de la page 42 ?", "a": "2", "o": ["1", "2", "3", "5"], "e": "عصفوران برتقاليان على الغصن.", "d": 1},
      {"q": "Combien d'oiseaux bleus y a-t-il dans le ciel de la page 42 ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "٣ عصافير زرقاء تطير.", "d": 1},
      {"q": "« Il y a 2 oiseaux orange et 3 oiseaux bleus. » Combien y a-t-il d'oiseaux ?", "a": "5", "o": ["4", "5", "6", "3"], "e": "٢ + ٣ = ٥ عصافير.", "d": 1},
      {"q": "Quelle phrase d'addition correspond aux oiseaux ?", "a": "2 + 3 = 5", "o": ["2 + 3 = 5", "2 + 2 = 4", "3 + 3 = 6", "5 + 3 = 8"], "e": "عصفوران برتقاليان + ٣ زرقاء = ٥.", "d": 2},
      {"q": "Quelle réponse complète donne-t-on pour les oiseaux ?", "a": "5 oiseaux", "o": ["5 oiseaux", "5 poissons", "3 oiseaux", "2 oiseaux"], "e": "الجواب مع الكلمة: 5 oiseaux.", "d": 1}
    ]},
    {"title": "Page 43 — Essaie : 4 + 1 = 5 (les lapins)", "questions": [
      {"q": "Quelle addition faut-il raconter dans l'Essaie de la page 43 ?", "a": "4 + 1 = 5", "o": ["4 + 1 = 5", "2 + 1 = 3", "4 + 4 = 8", "5 + 1 = 6"], "e": "الكتاب يطلب حكاية تناسب 4 + 1 = 5.", "d": 1},
      {"q": "Combien de lapins blancs y a-t-il dans l'image de l'Essaie ?", "a": "4", "o": ["1", "3", "4", "5"], "e": "أربعة أرانب بيضاء.", "d": 1},
      {"q": "Combien de lapins bruns y a-t-il dans l'image de l'Essaie ?", "a": "1", "o": ["0", "1", "2", "4"], "e": "أرنب بنّي واحد.", "d": 1},
      {"q": "Quelle phrase d'addition correspond aux lapins ?", "a": "4 + 1 = 5", "o": ["4 + 1 = 5", "1 + 4 = 4", "4 + 5 = 9", "4 − 1 = 3"], "e": "٤ بيضاء + ١ بنّي = ٥ أرانب.", "d": 2},
      {"q": "Combien de lapins y a-t-il en tout dans l'image de l'Essaie ?", "a": "5", "o": ["1", "4", "5", "6"], "e": "٤ + ١ = ٥.", "d": 1}
    ]},
    {"title": "Page 43 — Essaie : les enfants, les oiseaux et les balles", "questions": [
      {"q": "Combien d'enfants y a-t-il dans l'image de l'Essaie ?", "a": "4", "o": ["1", "3", "4", "5"], "e": "أربعة أطفال، ومعهم مدرّسة واحدة.", "d": 1},
      {"q": "Combien d'adultes y a-t-il dans l'image de l'Essaie ?", "a": "1", "o": ["0", "1", "4", "5"], "e": "المدرّسة واحدة، أي ٤ + ١ = ٥ أشخاص.", "d": 1},
      {"q": "Combien d'oiseaux sont posés sur la rambarde de l'Essaie ?", "a": "4", "o": ["1", "3", "4", "5"], "e": "٤ عصافير على السور.", "d": 1},
      {"q": "Combien de balles de tennis y a-t-il dans l'Essaie ?", "a": "4", "o": ["1", "3", "4", "5"], "e": "٤ كرات تنس + كرة قدم واحدة = ٥.", "d": 2},
      {"q": "Combien y a-t-il de ballons de football dans l'Essaie ?", "a": "1", "o": ["0", "1", "4", "5"], "e": "كرة قدم واحدة.", "d": 1}
    ]},
    {"title": "Page 43 — Exercice : 2 + 1 = 3 (les oiseaux)", "questions": [
      {"q": "Quelle addition faut-il raconter dans l'Exercice de la page 43 ?", "a": "2 + 1 = 3", "o": ["2 + 1 = 3", "4 + 1 = 5", "2 + 2 = 4", "3 + 1 = 4"], "e": "الكتاب يطلب حكاية تناسب 2 + 1 = 3.", "d": 1},
      {"q": "Combien d'oiseaux bleus y a-t-il sur l'arbre de l'Exercice ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "عصفوران أزرقان على الشجرة.", "d": 1},
      {"q": "Combien d'oiseaux orange volent dans l'Exercice ?", "a": "1", "o": ["0", "1", "2", "3"], "e": "عصفور برتقالي واحد يطير.", "d": 1},
      {"q": "Quelle phrase d'addition correspond aux oiseaux de l'Exercice ?", "a": "2 + 1 = 3", "o": ["2 + 1 = 3", "1 + 2 = 2", "2 + 3 = 5", "2 − 1 = 1"], "e": "٢ أزرقان + ١ برتقالي = ٣ عصافير.", "d": 2},
      {"q": "Combien d'oiseaux y a-t-il en tout dans l'Exercice ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "٢ + ١ = ٣.", "d": 1}
    ]},
    {"title": "Page 43 — Exercice : les chats", "questions": [
      {"q": "Combien de chats noirs y a-t-il dans l'Exercice ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "قطتان سوداوان.", "d": 1},
      {"q": "Combien de chats beiges y a-t-il dans l'Exercice ?", "a": "1", "o": ["0", "1", "2", "3"], "e": "قطة واحدة بيج.", "d": 1},
      {"q": "Combien de chats y a-t-il en tout dans l'Exercice ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "٢ + ١ = ٣ قطط.", "d": 1},
      {"q": "Quelle phrase d'addition correspond aux chats ?", "a": "2 + 1 = 3", "o": ["2 + 1 = 3", "1 + 2 = 2", "2 + 2 = 4", "3 + 1 = 4"], "e": "قطتان سوداوان + قطة بيج = ٣.", "d": 2},
      {"q": "Quelle réponse complète donne-t-on pour les chats ?", "a": "3 chats", "o": ["3 chats", "2 chats", "3 oiseaux", "1 chat"], "e": "الجواب مع الكلمة: 3 chats.", "d": 1}
    ]},
    {"title": "Page 43 — Exercice : les enfants et l'adulte", "questions": [
      {"q": "Combien d'enfants y a-t-il dans l'Exercice ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "طفلان: بنت وولد.", "d": 1},
      {"q": "Combien d'adultes y a-t-il dans l'Exercice ?", "a": "1", "o": ["0", "1", "2", "3"], "e": "رجل واحد (المدرّس).", "d": 1},
      {"q": "Combien de personnes y a-t-il en tout dans l'Exercice ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "٢ أطفال + ١ رجل = ٣.", "d": 1},
      {"q": "Quelle phrase d'addition correspond aux personnes de l'Exercice ?", "a": "2 + 1 = 3", "o": ["2 + 1 = 3", "1 + 1 = 2", "2 + 2 = 4", "3 + 1 = 4"], "e": "طفلان + رجل = ٣ أشخاص.", "d": 2},
      {"q": "Quelle réponse complète donne-t-on pour les personnes ?", "a": "3 personnes", "o": ["3 personnes", "3 chats", "2 personnes", "1 personne"], "e": "الجواب مع الكلمة: 3 personnes.", "d": 1}
    ]},
    {"title": "Page 43 — Exercice : les vélos qui ne correspondent pas", "questions": [
      {"q": "Combien de vélos bleus y a-t-il dans l'Exercice ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "دراجتان زرقاوان.", "d": 1},
      {"q": "Combien de vélos rouges y a-t-il dans l'Exercice ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "دراجتان حمراوان.", "d": 1},
      {"q": "Combien de vélos y a-t-il en tout dans l'Exercice ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "٢ زرقاء + ٢ حمراء = ٤ دراجات.", "d": 1},
      {"q": "Les vélos correspondent-ils à l'addition 2 + 1 = 3 ?", "a": "non, il y a 4 vélos", "o": ["oui, 2 + 1 = 3", "non, il y a 4 vélos", "oui, 2 + 2 = 4", "non, il y a 2 vélos"], "e": "الدراجات ٤ (٢ + ٢)، فلا تناسب 2 + 1 = 3. الحكاية المناسبة هي القطط أو العصافير أو الأشخاص.", "d": 3},
      {"q": "Quel groupe de l'Exercice correspond à 2 + 1 = 3 ?", "a": "les chats", "o": ["les chats", "les vélos", "les ballons", "les arbres"], "e": "القطط ٢ سوداء + ١ بيج = ٣، وهي تناسب 2 + 1 = 3.", "d": 2}
    ]},
    {"title": "Pages 42-43 — Révision", "questions": [
      {"q": "Une histoire d'addition doit correspondre à ...", "a": "une phrase d'addition", "o": ["une phrase d'addition", "une image seulement", "un seul animal", "zéro"], "e": "الحكاية تُصنع لتوافق جملة جمع مثل 2 + 3 = 5.", "d": 1},
      {"q": "Pour l'addition 4 + 1 = 5, combien d'animaux en tout dans l'histoire des lapins ?", "a": "5", "o": ["4", "5", "6", "1"], "e": "٤ أرانب بيضاء + ١ بنّي = ٥.", "d": 1},
      {"q": "Pour l'addition 2 + 1 = 3, combien de chats en tout dans l'histoire des chats ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "قطتان سوداوان + قطة بيج = ٣.", "d": 1},
      {"q": "Dans l'histoire des poissons (2 + 3), combien y a-t-il de poissons rouges ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "٣ سمكات حمراء و٢ سوداء.", "d": 1},
      {"q": "Dans l'histoire des oiseaux de la page 42, combien y a-t-il d'oiseaux bleus ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "٣ عصافير زرقاء و٢ برتقاليين.", "d": 1}
    ]}
  ]
});
