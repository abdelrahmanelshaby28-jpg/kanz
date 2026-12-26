/* Kanz — 1ère primaire — Mathématiques (français) — Terme 1 — p1-mfr-u2.js
   Source : Math_FR_P1_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 32-35.
   Chapitre 2 : Quelle est la position ? — leçons 2-1 et 2-2.
   10 niveaux x 5 questions = 50 questions par leçon. */
registerLesson({
  "id": "p1-mfr-2-1",
  "title": "Quelle est la position ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الثاني «Quelle est la position ?» — درس «Quelle est la position ?» (صفحتا الكتاب ٣٢ و٣٣). نتعلّم العدّ من الأمام (Devant) ومن الخلف (Derrière).",
  "sections": [
    {"icon": "🧒", "h": "من الكتاب — صفحة ٣٢ (Pointe!)", "html": "<p>«<b>4 personnes de devant</b>» صفّ فيه <b>10 أطفال</b>، مكتوب على يساره <b>Devant</b> (الأمام) وعلى يمينه <b>Derrière</b> (الخلف). أُحيط بأول ٤ أطفال من الأمام. ثم «<b>La 4ème personne de devant</b>»: الطفل الرابع من الأمام هو نفسه المحاط، والفقاعة تقول: «La 4ème de devant est cette personne!»</p>"},
    {"icon": "🐰", "h": "صفحة ٣٢ — Mise en train", "html": "<p>«<b>Entoure la réponse.</b>» (1) «3 lapins de devant»: أمامنا <b>5 lapins</b>، فنحيط بأول ٣ من الأمام. (2) «La 4ème personne de derrière»: أمامنا صفّ من <b>10 أطفال</b>، فنعدّ من الخلف ١، ٢، ٣، ٤ — وهي السابعة من الأمام.</p>"},
    {"icon": "✍️", "h": "صفحة ٣٢ — Comment résoudre", "html": "<p>«(1) Compte de devant»: نعدّ من الأمام ونحيط ٣ أرانب. «(2) Compte de derrière»: نعدّ من الخلف ونحيط الشخص الرابع، وهو السابع من الأمام في صفّ من ١٠.</p>"},
    {"icon": "✏️", "h": "صفحة ٣٣ — Essaie et Exercice", "html": "<p><b>Essaie</b>: (1) «2 chevaux de devant» في صفّ من <b>5 chevaux</b>. (2) «La 5ème grenouille de devant» في صفّ من <b>10 ضفادع</b>. (3) «La 6ème personne de derrière» في صفّ من <b>10 أشخاص</b> ← الخامسة من الأمام. <b>Exercice</b>: (1) «4 chats de devant» في صفّ من <b>5 قطط</b>. (2) «La 4ème voiture de devant» في صفّ من <b>7 سيارات</b>. (3) «La 5ème personne de derrière» ← السادسة من الأمام.</p>"}
  ],
  "terms": [
    {"w": "Quelle est la position ?", "m": "ما هو الموضع؟"},
    {"w": "Devant", "m": "الأمام"},
    {"w": "Derrière", "m": "الخلف"},
    {"w": "de devant", "m": "من الأمام"},
    {"w": "de derrière", "m": "من الخلف"}
  ],
  "levels": [
    {"title": "Page 32 — Pointe!", "questions": [
      {"q": "Combien de personnes sont entourées dans la première file de la page 32 ?", "a": "4", "o": ["3", "4", "5", "10"], "e": "الكتاب يقول: «4 personnes de devant».", "d": 1},
      {"q": "D'où commence-t-on à compter quand on dit «4 personnes de devant» ?", "a": "de devant", "o": ["de devant", "de derrière", "du milieu", "du haut"], "e": "كلمة «de devant» تعني أن العدّ يبدأ من أول الصف.", "d": 1},
      {"q": "Combien d'enfants y a-t-il dans la file de la page 32 ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "الصف فيه ١٠ أطفال.", "d": 1},
      {"q": "Quel mot est écrit à droite de la file ?", "a": "Derrière", "o": ["Devant", "Derrière", "Haut", "Droite"], "e": "على اليسار «Devant» وعلى اليمين «Derrière».", "d": 1},
      {"q": "La 4ème personne de devant est ...", "a": "la 4ème en partant de Devant", "o": ["la 4ème en partant de Devant", "la 4ème en partant de Derrière", "la 10ème de devant", "la 1ère de derrière"], "e": "نعدّ من الأمام ١، ٢، ٣، ٤.", "d": 2}
    ]},
    {"title": "Page 32 — Mise en train (1) les lapins", "questions": [
      {"q": "Combien de lapins y a-t-il dans l'image (1) ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "خمسة أرانب في الصف.", "d": 1},
      {"q": "Combien de lapins entoure-t-on dans l'image (1) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "«3 lapins de devant»: نحيط بثلاثة من الأمام.", "d": 1},
      {"q": "Combien de lapins ne sont pas entourés (5 − 3) ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "5 − 3 = 2.", "d": 2},
      {"q": "Le 1er lapin de devant est le lapin ...", "a": "le plus à gauche", "o": ["le plus à gauche", "le plus à droite", "du milieu", "le dernier"], "e": "الأمام على اليسار، فأول أرنب من الأمام هو الأيسر.", "d": 2},
      {"q": "Les lapins sont alignés de Devant vers ...", "a": "Derrière", "o": ["Derrière", "Haut", "Bas", "Gauche"], "e": "الصف يبدأ من الأمام وينتهي عند الخلف.", "d": 1}
    ]},
    {"title": "Page 32 — Mise en train (2) la 4ème de derrière", "questions": [
      {"q": "Combien d'enfants y a-t-il dans la file (2) de la page 32 ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "الصف فيه ١٠ أطفال.", "d": 1},
      {"q": "La 4ème personne de derrière occupe quel rang en partant de devant ?", "a": "le 7ème", "o": ["le 4ème", "le 6ème", "le 7ème", "le 10ème"], "e": "في صفّ من ١٠: الرابع من الخلف = 10 − 4 + 1 = السابع من الأمام.", "d": 3},
      {"q": "Combien de personnes y a-t-il derrière la 4ème personne de derrière ?", "a": "3", "o": ["1", "2", "3", "4"], "e": "من الخلف: وراءها ٣ أشخاص فقط.", "d": 2},
      {"q": "Qui est la 1ère personne de derrière ?", "a": "la dernière de la file", "o": ["la dernière de la file", "la première de la file", "celle du milieu", "la 4ème de devant"], "e": "أول شخص من الخلف هو آخر شخص في الصف.", "d": 2},
      {"q": "Combien de personnes y a-t-il devant la 4ème personne de derrière ?", "a": "6", "o": ["5", "6", "7", "10"], "e": "الرابع من الخلف هو السابع من الأمام، فأمامه ٦ أشخاص.", "d": 3}
    ]},
    {"title": "Page 33 — Essaie (1) et (2)", "questions": [
      {"q": "Combien de chevaux y a-t-il dans l'image (1) de l'Essaie ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "خمسة خيول.", "d": 1},
      {"q": "Combien de chevaux entoure-t-on dans l'Essaie (1) ?", "a": "2", "o": ["1", "2", "3", "4"], "e": "«2 chevaux de devant»: أول حصانين من الأمام.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il dans l'image (2) ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "عشر ضفادع.", "d": 1},
      {"q": "La 5ème grenouille de devant est la ...", "a": "5ème en partant de Devant", "o": ["5ème en partant de Devant", "5ème en partant de Derrière", "1ère de derrière", "10ème de devant"], "e": "نعدّ من الأمام حتى الخامسة.", "d": 1},
      {"q": "Combien de grenouilles y a-t-il derrière la 5ème de devant (10 − 5) ?", "a": "5", "o": ["4", "5", "6", "10"], "e": "10 − 5 = 5.", "d": 2}
    ]},
    {"title": "Page 33 — Essaie (3)", "questions": [
      {"q": "Combien de personnes y a-t-il dans l'image (3) de l'Essaie ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "عشرة أشخاص.", "d": 1},
      {"q": "La 6ème personne de derrière occupe quel rang en partant de devant ?", "a": "le 5ème", "o": ["le 4ème", "le 5ème", "le 6ème", "le 7ème"], "e": "10 − 6 + 1 = 5، فهي الخامسة من الأمام.", "d": 3},
      {"q": "Combien de personnes y a-t-il devant la 6ème de derrière ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "هي الخامسة من الأمام، فأمامها ٤ أشخاص.", "d": 3},
      {"q": "Combien de personnes y a-t-il derrière la 6ème de derrière ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "في صفّ من ١٠: وراء السادس من الخلف ٥ أشخاص.", "d": 3},
      {"q": "Dans un rang de 10, la 1ère personne de derrière est la ... de devant.", "a": "10ème", "o": ["1ère", "5ème", "9ème", "10ème"], "e": "آخر شخص في الصف هو العاشر من الأمام.", "d": 2}
    ]},
    {"title": "Page 33 — Exercice (1) les chats", "questions": [
      {"q": "Combien de chats y a-t-il dans l'Exercice (1) ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "خمس قطط.", "d": 1},
      {"q": "Combien de chats entoure-t-on dans l'Exercice (1) ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "«4 chats de devant»: أول ٤ من الأمام.", "d": 1},
      {"q": "Combien de chats ne sont pas entourés (5 − 4) ?", "a": "1", "o": ["0", "1", "2", "3"], "e": "5 − 4 = 1، وهو آخر قطّة من الخلف.", "d": 2},
      {"q": "Le chat qui n'est pas entouré est ...", "a": "le 1er de derrière", "o": ["le 1er de devant", "le 1er de derrière", "le 3ème de devant", "le 4ème de derrière"], "e": "آخر قطّة في الصف هي الأولى من الخلف.", "d": 2},
      {"q": "Le 4ème chat de devant est à quelle place en partant de derrière ?", "a": "le 2ème", "o": ["le 1er", "le 2ème", "le 3ème", "le 5ème"], "e": "في صفّ من ٥: 5 − 4 + 1 = 2، فهو الثاني من الخلف.", "d": 3}
    ]},
    {"title": "Page 33 — Exercice (2) les voitures", "questions": [
      {"q": "Combien de voitures y a-t-il dans l'Exercice (2) ?", "a": "7", "o": ["5", "6", "7", "8"], "e": "سبع سيارات.", "d": 1},
      {"q": "Quelle voiture entoure-t-on dans l'Exercice (2) ?", "a": "la 4ème de devant", "o": ["la 1ère de devant", "la 2ème de devant", "la 4ème de devant", "la 4ème de derrière"], "e": "«La 4ème voiture de devant».", "d": 1},
      {"q": "Combien de voitures y a-t-il devant la 4ème voiture ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "قبل الرابعة ٣ سيارات.", "d": 2},
      {"q": "Combien de voitures y a-t-il derrière la 4ème voiture (7 − 4) ?", "a": "3", "o": ["2", "3", "4", "5"], "e": "7 − 4 = 3.", "d": 2},
      {"q": "La dernière voiture de la file est la ... de derrière.", "a": "1ère", "o": ["1ère", "4ème", "6ème", "7ème"], "e": "آخر سيارة في الصف هي الأولى من الخلف.", "d": 2}
    ]},
    {"title": "Page 33 — Exercice (3)", "questions": [
      {"q": "Combien de personnes y a-t-il dans l'Exercice (3) ?", "a": "10", "o": ["8", "9", "10", "12"], "e": "عشرة أشخاص.", "d": 1},
      {"q": "La 5ème personne de derrière occupe quel rang en partant de devant ?", "a": "le 6ème", "o": ["le 4ème", "le 5ème", "le 6ème", "le 7ème"], "e": "10 − 5 + 1 = 6، فهي السادسة من الأمام.", "d": 3},
      {"q": "Combien de personnes y a-t-il derrière la 5ème de derrière ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "في صفّ من ١٠: وراء الخامس من الخلف ٤ أشخاص.", "d": 3},
      {"q": "Combien de personnes y a-t-il devant la 5ème de derrière ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "هي السادسة من الأمام، فأمامها ٥ أشخاص.", "d": 3},
      {"q": "Dans un rang de 10, la 5ème de derrière et la 6ème de devant sont ...", "a": "la même personne", "o": ["la même personne", "deux personnes différentes", "la 1ère et la 10ème", "côte à côte mais différentes"], "e": "10 − 5 + 1 = 6، فالشخص واحد.", "d": 3}
    ]},
    {"title": "Devant et Derrière", "questions": [
      {"q": "Dans une file, où se trouve la 1ère personne de devant ?", "a": "au début de la file", "o": ["au début de la file", "à la fin de la file", "au milieu", "derrière tout le monde"], "e": "أول شخص من الأمام هو أول الصف.", "d": 1},
      {"q": "Dans une file, où se trouve la 1ère personne de derrière ?", "a": "à la fin de la file", "o": ["à la fin de la file", "au début de la file", "au milieu", "devant tout le monde"], "e": "أول شخص من الخلف هو آخر الصف.", "d": 1},
      {"q": "Pour trouver la 3ème personne de derrière, on compte ...", "a": "en partant de la fin", "o": ["en partant de la fin", "en partant du début", "en partant du milieu", "au hasard"], "e": "العدّ من الخلف يبدأ من آخر الصف.", "d": 2},
      {"q": "Dans un rang de 6 enfants, la 6ème de devant est aussi la ... de derrière.", "a": "1ère", "o": ["1ère", "2ème", "5ème", "6ème"], "e": "آخر الصف هو الأول من الخلف.", "d": 2},
      {"q": "Dans un rang de 8 enfants, la 2ème de derrière est la ... de devant.", "a": "7ème", "o": ["2ème", "6ème", "7ème", "8ème"], "e": "8 − 2 + 1 = 7.", "d": 3}
    ]},
    {"title": "Révision de la leçon 2-1", "questions": [
      {"q": "Combien d'animaux en tout dans les images de la leçon (5 lapins + 5 chevaux + 10 grenouilles + 5 chats + 7 voitures) ?", "a": "32", "o": ["30", "31", "32", "33"], "e": "5+5=10، و10+10=20، و20+5=25، و25+7=32.", "d": 3},
      {"q": "Combien de files d'enfants y a-t-il dans la leçon (page 32 et page 33) ?", "a": "4", "o": ["2", "3", "4", "5"], "e": "اثنان في صفحة ٣٢ واثنان في صفحة ٣٣.", "d": 2},
      {"q": "Dans un rang de 10, combien de personnes y a-t-il devant la 3ème de derrière ?", "a": "7", "o": ["6", "7", "8", "9"], "e": "الثالث من الخلف هو الثامن من الأمام، فأمامه ٧.", "d": 3},
      {"q": "Dans un rang de 7 voitures, la 4ème de devant est la ... de derrière.", "a": "4ème", "o": ["3ème", "4ème", "5ème", "7ème"], "e": "7 − 4 + 1 = 4، فالوسط من الاثنين واحد.", "d": 3},
      {"q": "Le mot qui indique le début de la file est ...", "a": "Devant", "o": ["Devant", "Derrière", "Haut", "Bas"], "e": "«Devant» تعني مقدّمة الصف.", "d": 1}
    ]}
  ]
});
registerLesson({
  "id": "p1-mfr-2-2",
  "title": "Où est-ce ?",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الثاني «Quelle est la position ?» — درس «Où est-ce ?» (صفحتا الكتاب ٣٤ و٣٥). نتعلّم تحديد الموضع: من أعلى (Haut) أو من أسفل (Bas)، ومن اليسار (Gauche) أو من اليمين (Droite).",
  "sections": [
    {"icon": "🐢", "h": "من الكتاب — صفحة ٣٤ (Pointe!)", "html": "<p>«<b>Lorsque tu réponds «Où est-ce?», tu dois aussi penser à partir d'où tu commences à compter.</b>» أي عندما تحدد الموضع، يجب أن تعرف من أين تبدأ العدّ. العمود فيه من أعلى إلى أسفل: <b>tortue</b> ثم <b>chat</b> ثم <b>lapin</b> ثم <b>grenouille</b>. والأرنب (lapin) هو <b>3ème à partir du haut</b> و<b>2ème à partir du bas</b>.</p>"},
    {"icon": "🍌", "h": "صفحة ٣٤ — Mise en train", "html": "<p>«Regarde l'image et réponds.» عمود من أعلى إلى أسفل: <b>pomme</b>، <b>bananes</b>، <b>raisins</b>، <b>orange</b>. (1) الموز (bananes) هو <b>2ème</b> من أعلى. (2) البرتقال (orange) هو <b>1er</b> من أسفل. ثم صفّ من اليسار إلى اليمين: <b>poivron</b>، <b>tomate</b>، <b>maïs</b>، <b>ail</b>، و(3) الطماطم (tomate) هي <b>3ème</b> من اليمين.</p>"},
    {"icon": "✍️", "h": "صفحة ٣٤ — Comment résoudre", "html": "<p>«Vérifie toujours d'où tu commences à compter.» تحقّق دائمًا من نقطة البداية. وأجوبة الكتاب: (1) 2ème · (2) 1er · (3) 3ème.</p>"},
    {"icon": "✏️", "h": "صفحة ٣٥ — Essaie et Exercice", "html": "<p><b>Essaie</b>: عمود: poivron، tomate، aubergine، maïs ← (1) tomate = <b>2ème du haut</b>، (2) maïs = <b>1er du bas</b>. صفّ: chat، grenouille، éléphant، cheval ← (3) grenouille = <b>3ème de la droite</b>. <b>Exercice</b>: عمود: chat، éléphant، grenouille، cheval ← (1) grenouille = <b>2ème du bas</b>، (2) éléphant = <b>2ème du haut</b>. صفّ: bananes، raisins، pomme، orange، pastèque ← (3) pomme = <b>3ème de la gauche</b>، (4) raisins = <b>4ème de la droite</b>.</p>"}
  ],
  "terms": [
    {"w": "Où est-ce ?", "m": "أين هو؟"},
    {"w": "Haut", "m": "أعلى"},
    {"w": "Bas", "m": "أسفل"},
    {"w": "Gauche", "m": "يسار"},
    {"w": "Droite", "m": "يمين"}
  ],
  "levels": [
    {"title": "Page 34 — Pointe!", "questions": [
      {"q": "Quel animal est en haut de la colonne de la page 34 ?", "a": "la tortue", "o": ["la tortue", "le chat", "le lapin", "la grenouille"], "e": "أعلى العمود السلحفاة (tortue).", "d": 1},
      {"q": "Quel animal est en bas de la colonne de la page 34 ?", "a": "la grenouille", "o": ["la tortue", "le chat", "le lapin", "la grenouille"], "e": "أسفل العمود الضفدع (grenouille).", "d": 1},
      {"q": "Combien d'animaux y a-t-il dans la colonne de la page 34 ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "أربعة حيوانات: سلحفاة، قط، أرنب، ضفدع.", "d": 1},
      {"q": "Le lapin est le combien à partir du haut ?", "a": "le 3ème", "o": ["le 1er", "le 2ème", "le 3ème", "le 4ème"], "e": "الكتاب: «est le 3ème à partir du haut».", "d": 1},
      {"q": "Le lapin est le combien à partir du bas ?", "a": "le 2ème", "o": ["le 1er", "le 2ème", "le 3ème", "le 4ème"], "e": "الكتاب: «est le 2ème à partir du bas».", "d": 2}
    ]},
    {"title": "Page 34 — Mise en train (1) et (2)", "questions": [
      {"q": "Quel fruit est en haut de la colonne de la page 34 ?", "a": "la pomme", "o": ["la pomme", "les bananes", "les raisins", "l'orange"], "e": "أعلى العمود التفاحة (pomme).", "d": 1},
      {"q": "Les bananes sont les combien à partir du haut ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الموز هو الثاني من أعلى.", "d": 1},
      {"q": "L'orange est la combien à partir du bas ?", "a": "1er", "o": ["1er", "2ème", "3ème", "4ème"], "e": "البرتقال أسفل العمود، فهو الأول من أسفل.", "d": 1},
      {"q": "Combien de fruits y a-t-il dans la colonne ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "أربعة: تفاح، موز، عنب، برتقال.", "d": 1},
      {"q": "Les raisins sont les combien à partir du bas ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "العنب فوق البرتقال مباشرة، فهو الثاني من أسفل.", "d": 2}
    ]},
    {"title": "Page 34 — Mise en train (3)", "questions": [
      {"q": "Quel légume est le plus à gauche du rang de la page 34 ?", "a": "le poivron", "o": ["le poivron", "la tomate", "le maïs", "l'ail"], "e": "أول من اليسار الفلفل الأخضر (poivron).", "d": 1},
      {"q": "La tomate est la combien à partir de la droite ?", "a": "3ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الطماطم الثانية من اليسار، فهي الثالثة من اليمين.", "d": 2},
      {"q": "La tomate est la combien à partir de la gauche ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الفلفل أولًا ثم الطماطم: فهي الثانية من اليسار.", "d": 2},
      {"q": "Combien de légumes y a-t-il dans le rang ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "أربعة: فلفل، طماطم، ذرة، ثوم.", "d": 1},
      {"q": "Quel légume est le plus à droite du rang ?", "a": "l'ail", "o": ["le poivron", "la tomate", "le maïs", "l'ail"], "e": "آخر الصف من اليمين الثوم (ail).", "d": 1}
    ]},
    {"title": "Page 35 — Essaie (1) et (2)", "questions": [
      {"q": "Quel légume est en haut de la colonne de l'Essaie ?", "a": "le poivron", "o": ["le poivron", "la tomate", "l'aubergine", "le maïs"], "e": "أعلى العمود الفلفل.", "d": 1},
      {"q": "La tomate est la combien à partir du haut ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الفلفل أولًا ثم الطماطم: الثانية من أعلى.", "d": 1},
      {"q": "Le maïs est le combien à partir du bas ?", "a": "1er", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الذرة أسفل العمود، فهي الأول من أسفل.", "d": 1},
      {"q": "L'aubergine est la combien à partir du bas ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الباذنجان فوق الذرة مباشرة، فهو الثاني من أسفل.", "d": 2},
      {"q": "Combien d'objets y a-t-il dans la colonne de l'Essaie ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "أربعة: فلفل، طماطم، باذنجان، ذرة.", "d": 1}
    ]},
    {"title": "Page 35 — Essaie (3)", "questions": [
      {"q": "Quel animal est le plus à gauche du rang de l'Essaie ?", "a": "le chat", "o": ["le chat", "la grenouille", "l'éléphant", "le cheval"], "e": "أول من اليسار القط (chat).", "d": 1},
      {"q": "La grenouille est la combien à partir de la droite ?", "a": "3ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الضفدع الثاني من اليسار، فهو الثالث من اليمين.", "d": 2},
      {"q": "La grenouille est la combien à partir de la gauche ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "القط أولًا ثم الضفدع: الثاني من اليسار.", "d": 2},
      {"q": "Quel animal est le plus à droite du rang de l'Essaie ?", "a": "le cheval", "o": ["le chat", "la grenouille", "l'éléphant", "le cheval"], "e": "آخر الصف من اليمين الحصان (cheval).", "d": 1},
      {"q": "Combien d'animaux y a-t-il dans le rang de l'Essaie ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "أربعة: قط، ضفدع، فيل، حصان.", "d": 1}
    ]},
    {"title": "Page 35 — Exercice (1) et (2)", "questions": [
      {"q": "Quel animal est en haut de la colonne de l'Exercice ?", "a": "le chat", "o": ["le chat", "l'éléphant", "la grenouille", "le cheval"], "e": "أعلى العمود القط.", "d": 1},
      {"q": "La grenouille est la combien à partir du bas ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الحصان أسفل العمود، وفوقه الضفدع: فهو الثاني من أسفل.", "d": 2},
      {"q": "L'éléphant est le combien à partir du haut ?", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "القط أولًا ثم الفيل: الثاني من أعلى.", "d": 1},
      {"q": "Combien d'animaux y a-t-il dans la colonne de l'Exercice ?", "a": "4", "o": ["3", "4", "5", "6"], "e": "أربعة: قط، فيل، ضفدع، حصان.", "d": 1},
      {"q": "Quel animal est en bas de la colonne de l'Exercice ?", "a": "le cheval", "o": ["le chat", "l'éléphant", "la grenouille", "le cheval"], "e": "أسفل العمود الحصان.", "d": 1}
    ]},
    {"title": "Page 35 — Exercice (3) et (4)", "questions": [
      {"q": "Combien de fruits y a-t-il dans le rang de l'Exercice ?", "a": "5", "o": ["4", "5", "6", "7"], "e": "خمسة: موز، عنب، تفاح، برتقال، بطيخ.", "d": 1},
      {"q": "La pomme est la combien à partir de la gauche ?", "a": "3ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "الموز أولًا، العنب ثانيًا، التفاح ثالثًا من اليسار.", "d": 2},
      {"q": "Les raisins sont les combien à partir de la droite ?", "a": "4ème", "o": ["2ème", "3ème", "4ème", "5ème"], "e": "من اليمين: بطيخ ١، برتقال ٢، تفاح ٣، عنب ٤.", "d": 3},
      {"q": "Quel fruit est le plus à droite du rang de l'Exercice ?", "a": "la pastèque", "o": ["les bananes", "la pomme", "l'orange", "la pastèque"], "e": "آخر الصف من اليمين البطيخ (pastèque).", "d": 1},
      {"q": "Quel fruit est le plus à gauche du rang de l'Exercice ?", "a": "les bananes", "o": ["les bananes", "les raisins", "la pomme", "la pastèque"], "e": "أول الصف من اليسار الموز.", "d": 1}
    ]},
    {"title": "Haut et Bas", "questions": [
      {"q": "Quand on compte à partir du haut, on commence par l'objet ...", "a": "le plus haut", "o": ["le plus haut", "le plus bas", "du milieu", "le plus à droite"], "e": "العدّ من أعلى يبدأ بأعلى شيء.", "d": 1},
      {"q": "Quand on compte à partir du bas, on commence par l'objet ...", "a": "le plus bas", "o": ["le plus bas", "le plus haut", "du milieu", "le plus à gauche"], "e": "العدّ من أسفل يبدأ بأسفل شيء.", "d": 1},
      {"q": "Dans une colonne de 4 objets, le 4ème à partir du haut est le ... à partir du bas.", "a": "1er", "o": ["1er", "2ème", "3ème", "4ème"], "e": "آخر العمود من أعلى هو الأول من أسفل.", "d": 2},
      {"q": "Dans une colonne de 5 objets, le 2ème à partir du haut est le ... à partir du bas.", "a": "4ème", "o": ["2ème", "3ème", "4ème", "5ème"], "e": "5 − 2 + 1 = 4.", "d": 3},
      {"q": "Dans une colonne de 6 objets, le 3ème à partir du bas est le ... à partir du haut.", "a": "4ème", "o": ["2ème", "3ème", "4ème", "5ème"], "e": "6 − 3 + 1 = 4.", "d": 3}
    ]},
    {"title": "Gauche et Droite", "questions": [
      {"q": "Quand on compte à partir de la gauche, on commence par l'objet ...", "a": "le plus à gauche", "o": ["le plus à gauche", "le plus à droite", "du milieu", "le plus haut"], "e": "العدّ من اليسار يبدأ بأقصى اليسار.", "d": 1},
      {"q": "Quand on compte à partir de la droite, on commence par l'objet ...", "a": "le plus à droite", "o": ["le plus à droite", "le plus à gauche", "du milieu", "le plus bas"], "e": "العدّ من اليمين يبدأ بأقصى اليمين.", "d": 1},
      {"q": "Dans un rang de 4 objets, le 1er à partir de la gauche est le ... à partir de la droite.", "a": "4ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "أول الصف من اليسار هو الرابع من اليمين.", "d": 2},
      {"q": "Dans un rang de 5 objets, le 2ème à partir de la gauche est le ... à partir de la droite.", "a": "4ème", "o": ["2ème", "3ème", "4ème", "5ème"], "e": "5 − 2 + 1 = 4.", "d": 3},
      {"q": "Dans un rang de 6 objets, le 5ème à partir de la droite est le ... à partir de la gauche.", "a": "2ème", "o": ["1er", "2ème", "3ème", "4ème"], "e": "6 − 5 + 1 = 2.", "d": 3}
    ]},
    {"title": "Révision de la leçon 2-2", "questions": [
      {"q": "Combien d'objets y a-t-il en tout dans la colonne des fruits et dans le rang des légumes de la page 34 (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "4 + 4 = 8.", "d": 2},
      {"q": "Combien d'objets y a-t-il en tout dans l'Essaie (4 + 4) ?", "a": "8", "o": ["6", "7", "8", "9"], "e": "4 + 4 = 8.", "d": 2},
      {"q": "Combien d'objets y a-t-il en tout dans l'Exercice (4 + 5) ?", "a": "9", "o": ["8", "9", "10", "11"], "e": "4 + 5 = 9.", "d": 2},
      {"q": "Combien d'objets y a-t-il en tout dans la leçon (4 + 8 + 8 + 9) ?", "a": "29", "o": ["27", "28", "29", "30"], "e": "4 + 8 = 12، و12 + 8 = 20، و20 + 9 = 29.", "d": 3},
      {"q": "Les quatre mots pour donner une position dans la leçon sont ...", "a": "haut, bas, gauche, droite", "o": ["haut, bas, gauche, droite", "devant, derrière, haut, bas", "un, deux, trois, quatre", "grand, petit, long, court"], "e": "الكلمات الأربع: Haut، Bas، Gauche، Droite.", "d": 1}
    ]}
  ]
});
