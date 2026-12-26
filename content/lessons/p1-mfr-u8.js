/* Kanz — 1ère primaire — Mathématiques (français) — Terme 1 — p1-mfr-u8.js
   Source : Math_FR_P1_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 86-87.
   Chapitre 8 : Lire l'horloge — leçon 8-1.
   10 niveaux x 5 questions = 50 questions. */
registerLesson({
  "id": "p1-mfr-8-1",
  "title": "Lire l'heure sur une horloge",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الأول الابتدائي، الفصل الدراسي الأول. الفصل الثامن «Lire l'horloge» — درس «Lire l'heure sur une horloge» (صفحات الكتاب ٨٦ و٨٧). نتعلّم عقربَي الساعة: العقرب الصغير يدلّ على الساعة، والعقرب الكبير يدلّ على الدقائق. عندما يكون الكبير على ١٢ نقول «... heures»، وعندما يكون على ٦ نقول «... heures et demie».",
  "sections": [
    {"icon": "🕐", "h": "صفحة ٨٦ — Pointe!", "html": "<p>«<b>Il y a deux aiguilles sur une horloge.</b>» — في الساعة عقربان.</p><p>«<b>La petite aiguille indique l'heure. La grande aiguille indique la minute.</b>» — العقرب الصغير يدلّ على الساعة، والعقرب الكبير يدلّ على الدقيقة.</p><p>المثال ١: الصغير على ٨ والكبير على ١٢ ← <b>Il est 8 heures</b>. المثال ٢: الصغير بين ٨ و٩ والكبير على ٦ ← <b>Il est huit heures et demie</b>.</p><p>«<b>Lorsque la petite aiguille est entre deux chiffres, lis le plus petit chiffre.</b>» — عندما يكون العقرب الصغير بين رقمين نقرأ الرقم الأصغر.</p>"},
    {"icon": "🐱", "h": "صفحة ٨٦ — Mise en train", "html": "<p>«<b>Lisons les horloges.</b>» (1) الصغير على ١ والكبير على ١٢ ← <b>Il est une heure</b>. (2) الصغير بين ٥ و٦ والكبير على ٦ ← <b>Il est cinq heures et demie</b>.</p><p>القطّة: «<b>Lorsque la grande aiguille est sur 6, nous disons «et demie».</b>»</p>"},
    {"icon": "✅", "h": "صفحة ٨٧ — Essaie", "html": "<p>(1) اقرأ الساعات: ① <b>quatre heures</b> (الصغير على ٤ والكبير على ١٢). ② <b>deux heures et demie</b> (الصغير بين ٢ و٣ والكبير على ٦). ③ <b>neuf heures</b> (الصغير على ٩ والكبير على ١٢).</p><p>(2) ارسم العقرب الكبير: ① Trois heures ← الكبير على <b>12</b>. ② Une heure et demie ← الكبير على <b>6</b>. ③ Six heures et demie ← الكبير على <b>6</b>.</p>"},
    {"icon": "📝", "h": "صفحة ٨٧ — Exercice", "html": "<p>(1) اقرأ الساعات: ① <b>six heures</b>. ② <b>huit heures et demie</b>. ③ <b>une heure</b>.</p><p>(2) ارسم العقرب الكبير: ① Cinq heures ← <b>12</b>. ② Onze heures et demie ← <b>6</b>. ③ Quatre heures et demie ← <b>6</b>.</p>"}
  ],
  "terms": [
    {"w": "une horloge", "m": "ساعة (ساعة حائط)"},
    {"w": "une aiguille", "m": "عقرب"},
    {"w": "la petite aiguille", "m": "العقرب الصغير"},
    {"w": "la grande aiguille", "m": "العقرب الكبير"},
    {"w": "l'heure", "m": "الساعة"},
    {"w": "la minute", "m": "الدقيقة"},
    {"w": "Il est ... heures", "m": "الساعة ..."},
    {"w": "et demie", "m": "والنصف"},
    {"w": "entre deux chiffres", "m": "بين رقمين"},
    {"w": "le plus petit chiffre", "m": "الرقم الأصغر"},
    {"w": "dessine", "m": "ارسم"}
  ],
  "levels": [
    {"title": "Page 86 — Pointe! : les deux aiguilles", "questions": [
      {"q": "Page 86, Pointe! : combien y a-t-il d'aiguilles sur une horloge ?", "a": "2", "o": ["2", "1", "3", "12"], "e": "صفحة ٨٦: «Il y a deux aiguilles sur une horloge».", "d": 1},
      {"q": "Page 86, Pointe! : la petite aiguille indique ...", "a": "l'heure", "o": ["l'heure", "la minute", "les secondes", "le jour"], "e": "«La petite aiguille indique l'heure».", "d": 1},
      {"q": "Page 86, Pointe! : la grande aiguille indique ...", "a": "la minute", "o": ["la minute", "l'heure", "le mois", "l'année"], "e": "«La grande aiguille indique la minute».", "d": 1},
      {"q": "Page 86, Pointe! : laquelle est la plus longue ?", "a": "la grande aiguille", "o": ["la grande aiguille", "la petite aiguille", "les deux pareil", "aucune"], "e": "العقرب الكبير أطول من الصغير، وهو يدلّ على الدقائق.", "d": 1},
      {"q": "Page 86 : sur le dessin, l'aiguille qui montre l'heure s'appelle ...", "a": "la petite aiguille", "o": ["la petite aiguille", "la grande aiguille", "le chiffre 12", "le cadran"], "e": "الكتاب يسمّي العقرب القصير «Petite aiguille» ويكتب بجانبه أنه يدلّ على الساعة.", "d": 1}
    ]},
    {"title": "Page 86 — Exemple 1 : huit heures", "questions": [
      {"q": "Page 86, Exemple 1 : où est la petite aiguille ?", "a": "sur 8", "o": ["sur 8", "sur 12", "sur 6", "entre 8 et 9"], "e": "«La petite aiguille est sur 8».", "d": 1},
      {"q": "Page 86, Exemple 1 : où est la grande aiguille ?", "a": "sur 12", "o": ["sur 12", "sur 8", "sur 6", "sur 1"], "e": "«La grande aiguille est sur 12».", "d": 1},
      {"q": "Page 86, Exemple 1 : quelle heure est-il ?", "a": "8 heures", "o": ["8 heures", "12 heures", "huit heures et demie", "6 heures"], "e": "الصغير على ٨ والكبير على ١٢ ← Il est 8 heures.", "d": 1},
      {"q": "Page 86, Exemple 1 : quand la grande aiguille est sur 12, on dit ...", "a": "l'heure juste", "o": ["l'heure juste", "et demie", "et quart", "midi"], "e": "الكبير على ١٢ يعني ساعة كاملة بالضبط، فنقول «... heures» فقط.", "d": 1},
      {"q": "Page 86, Exemple 1 : comment lit-on 8 heures en toutes lettres ?", "a": "huit heures", "o": ["huit heures", "douze heures", "six heures", "dix-huit heures"], "e": "٨ heures تُكتب «huit heures».", "d": 1}
    ]},
    {"title": "Page 86 — Exemple 2 : huit heures et demie", "questions": [
      {"q": "Page 86, Exemple 2 : où est la grande aiguille ?", "a": "sur 6", "o": ["sur 6", "sur 12", "sur 8", "sur 9"], "e": "«La grande aiguille est sur 6».", "d": 1},
      {"q": "Page 86, Exemple 2 : la petite aiguille est ...", "a": "entre 8 et 9", "o": ["entre 8 et 9", "sur 8", "sur 9", "entre 6 et 7"], "e": "«La petite aiguille est entre 8 et 9».", "d": 1},
      {"q": "Page 86, Exemple 2 : quelle heure est-il ?", "a": "huit heures et demie", "o": ["huit heures et demie", "neuf heures et demie", "huit heures", "six heures et demie"], "e": "الكبير على ٦ والصغير بين ٨ و٩ ← huit heures et demie.", "d": 1},
      {"q": "Page 86, Exemple 2 : quand la petite aiguille est entre deux chiffres, on lit ...", "a": "le plus petit chiffre", "o": ["le plus petit chiffre", "le plus grand chiffre", "toujours 12", "les deux chiffres"], "e": "الكتاب: «Lorsque la petite aiguille est entre deux chiffres, lis le plus petit chiffre».", "d": 1},
      {"q": "Page 86 : quand la grande aiguille est sur 6, on dit ...", "a": "et demie", "o": ["et demie", "et quart", "heures", "midi"], "e": "القطّة: «Lorsque la grande aiguille est sur 6, nous disons «et demie»».", "d": 1}
    ]},
    {"title": "Page 86 — Mise en train : une heure et cinq heures et demie", "questions": [
      {"q": "Page 86, Mise en train (1) : quelle heure est-il ?", "a": "une heure", "o": ["une heure", "douze heures", "une heure et demie", "onze heures"], "e": "الصغير على ١ والكبير على ١٢ ← Il est une heure.", "d": 1},
      {"q": "Page 86, Mise en train (1) : où est la petite aiguille ?", "a": "sur 1", "o": ["sur 1", "sur 12", "sur 2", "entre 1 et 2"], "e": "«La petite aiguille est sur 1».", "d": 1},
      {"q": "Page 86, Mise en train (2) : quelle heure est-il ?", "a": "cinq heures et demie", "o": ["cinq heures et demie", "six heures et demie", "cinq heures", "six heures"], "e": "الصغير بين ٥ و٦ والكبير على ٦ ← cinq heures et demie.", "d": 1},
      {"q": "Page 86, Mise en train (2) : la petite aiguille est entre ...", "a": "5 et 6", "o": ["5 et 6", "6 et 7", "4 et 5", "12 et 1"], "e": "«La petite aiguille est entre 5 et 6».", "d": 1},
      {"q": "Page 86, Mise en train : dans les deux horloges, la grande aiguille est ...", "a": "sur 12 puis sur 6", "o": ["sur 12 puis sur 6", "sur 6 puis sur 12", "sur 12 dans les deux", "sur 6 dans les deux"], "e": "الأولى ساعة كاملة (الكبير على ١٢)، والثانية نصف (الكبير على ٦).", "d": 2}
    ]},
    {"title": "Page 87 — Essaie (1) ① : quatre heures", "questions": [
      {"q": "Page 87, Essaie (1) ① : quelle heure est-il ?", "a": "quatre heures", "o": ["quatre heures", "douze heures", "quatre heures et demie", "cinq heures"], "e": "الصغير على ٤ والكبير على ١٢ ← quatre heures.", "d": 1},
      {"q": "Page 87, Essaie (1) ① : où est la grande aiguille ?", "a": "sur 12", "o": ["sur 12", "sur 4", "sur 6", "sur 1"], "e": "الكبير على ١٢، لذلك الساعة كاملة.", "d": 1},
      {"q": "Page 87, Essaie (1) ① : où est la petite aiguille ?", "a": "sur 4", "o": ["sur 4", "sur 12", "entre 4 et 5", "sur 5"], "e": "«La petite aiguille est sur 4».", "d": 1},
      {"q": "Page 87, Essaie (1) ① : est-ce une heure juste ou une demie ?", "a": "une heure juste", "o": ["une heure juste", "une demie", "un quart", "midi"], "e": "الكبير على ١٢ ← ساعة كاملة.", "d": 1},
      {"q": "Page 87, Essaie (1) ① : comment écrit-on «quatre heures» en chiffres ?", "a": "4 heures", "o": ["4 heures", "12 heures", "14 heures", "4 heures et demie"], "e": "٤ ساعات ← 4 heures.", "d": 1}
    ]},
    {"title": "Page 87 — Essaie (1) ② : deux heures et demie", "questions": [
      {"q": "Page 87, Essaie (1) ② : quelle heure est-il ?", "a": "deux heures et demie", "o": ["deux heures et demie", "trois heures et demie", "deux heures", "six heures et demie"], "e": "الصغير بين ٢ و٣ والكبير على ٦ ← deux heures et demie.", "d": 1},
      {"q": "Page 87, Essaie (1) ② : où est la grande aiguille ?", "a": "sur 6", "o": ["sur 6", "sur 12", "sur 2", "sur 3"], "e": "الكبير على ٦ ← نصف ساعة.", "d": 1},
      {"q": "Page 87, Essaie (1) ② : la petite aiguille est entre ...", "a": "2 et 3", "o": ["2 et 3", "3 et 4", "1 et 2", "5 et 6"], "e": "الصغير بين ٢ و٣، ونقرأ الرقم الأصغر وهو ٢.", "d": 1},
      {"q": "Page 87, Essaie (1) ② : pourquoi lit-on «deux» et non «trois» ?", "a": "parce que la petite aiguille n'a pas encore atteint le 3", "o": ["parce que la petite aiguille n'a pas encore atteint le 3", "parce que la grande aiguille est sur 12", "parce que 3 est plus petit que 2", "parce que le cadran commence à 3"], "e": "قاعدة الكتاب: عندما يكون العقرب الصغير بين رقمين نقرأ الرقم الأصغر.", "d": 2},
      {"q": "Page 87, Essaie (1) ② : combien de minutes montre la grande aiguille sur 6 ?", "a": "30", "o": ["30", "6", "12", "60"], "e": "الكبير على ٦ يعني نصف ساعة = ٣٠ دقيقة.", "d": 2}
    ]},
    {"title": "Page 87 — Essaie (1) ③ : neuf heures", "questions": [
      {"q": "Page 87, Essaie (1) ③ : quelle heure est-il ?", "a": "neuf heures", "o": ["neuf heures", "douze heures", "neuf heures et demie", "trois heures"], "e": "الصغير على ٩ والكبير على ١٢ ← neuf heures.", "d": 1},
      {"q": "Page 87, Essaie (1) ③ : où est la grande aiguille ?", "a": "sur 12", "o": ["sur 12", "sur 9", "sur 6", "sur 3"], "e": "الكبير على ١٢.", "d": 1},
      {"q": "Page 87, Essaie (1) : quelle horloge montre une heure et demie ?", "a": "l'horloge ②", "o": ["l'horloge ②", "l'horloge ①", "l'horloge ③", "aucune"], "e": "فقط الساعة ② فيها الكبير على ٦، وهي deux heures et demie.", "d": 2},
      {"q": "Page 87, Essaie (1) : combien d'horloges montrent une heure juste ?", "a": "2", "o": ["2", "1", "3", "0"], "e": "الساعة ① و③ الكبير فيهما على ١٢ ← ساعتان كاملتان.", "d": 2},
      {"q": "Page 87, Essaie (1) : classe les heures de la plus petite à la plus grande.", "a": "deux heures et demie, quatre heures, neuf heures", "o": ["deux heures et demie, quatre heures, neuf heures", "neuf heures, quatre heures, deux heures et demie", "quatre heures, deux heures et demie, neuf heures", "neuf heures, deux heures et demie, quatre heures"], "e": "٢ و٣٠ ثم ٤ ثم ٩.", "d": 2}
    ]},
    {"title": "Page 87 — Essaie (2) : dessine la grande aiguille", "questions": [
      {"q": "Page 87, Essaie (2) ① : «Trois heures» : où faut-il dessiner la grande aiguille ?", "a": "sur 12", "o": ["sur 12", "sur 3", "sur 6", "sur 9"], "e": "ساعة كاملة ← الكبير على ١٢، والصغير مرسوم على ٣.", "d": 1},
      {"q": "Page 87, Essaie (2) ② : «Une heure et demie» : où faut-il dessiner la grande aiguille ?", "a": "sur 6", "o": ["sur 6", "sur 12", "sur 1", "sur 9"], "e": "نصف ساعة ← الكبير على ٦.", "d": 1},
      {"q": "Page 87, Essaie (2) ③ : «Six heures et demie» : où faut-il dessiner la grande aiguille ?", "a": "sur 6", "o": ["sur 6", "sur 12", "sur 3", "sur 9"], "e": "نصف ساعة ← الكبير على ٦، والصغير بين ٦ و٧.", "d": 1},
      {"q": "Page 87, Essaie (2) : dans les trois horloges, quelle aiguille est déjà dessinée ?", "a": "la petite aiguille", "o": ["la petite aiguille", "la grande aiguille", "les deux", "aucune"], "e": "المطلوب رسم العقرب الكبير فقط، لأن الصغير مرسوم.", "d": 1},
      {"q": "Page 87, Essaie (2) : combien de fois faut-il dessiner la grande aiguille sur 6 ?", "a": "2", "o": ["2", "1", "3", "0"], "e": "في ② و③ فقط، لأنهما ساعتان ونصف.", "d": 2}
    ]},
    {"title": "Page 87 — Exercice (1) : lis les horloges", "questions": [
      {"q": "Page 87, Exercice (1) ① : quelle heure est-il ?", "a": "six heures", "o": ["six heures", "sept heures", "six heures et demie", "douze heures"], "e": "الكبير على ١٢ والصغير بين ٦ و٧، فنقرأ الرقم الأصغر: six heures.", "d": 1},
      {"q": "Page 87, Exercice (1) ② : quelle heure est-il ?", "a": "huit heures et demie", "o": ["huit heures et demie", "neuf heures et demie", "huit heures", "six heures et demie"], "e": "الكبير على ٦ والصغير بين ٨ و٩ ← huit heures et demie.", "d": 1},
      {"q": "Page 87, Exercice (1) ③ : quelle heure est-il ?", "a": "une heure", "o": ["une heure", "deux heures", "une heure et demie", "douze heures"], "e": "الكبير على ١٢ والصغير بين ١ و٢ ← une heure.", "d": 1},
      {"q": "Page 87, Exercice (1) : quelle horloge montre une heure et demie ?", "a": "l'horloge ②", "o": ["l'horloge ②", "l'horloge ①", "l'horloge ③", "aucune"], "e": "فقط ② فيها الكبير على ٦.", "d": 2},
      {"q": "Page 87, Exercice (1) : dans les horloges ① et ③, la grande aiguille est ...", "a": "sur 12", "o": ["sur 12", "sur 6", "sur 3", "sur 9"], "e": "الكبير على ١٢ في الساعتين، لذلك هما ساعتان كاملتان.", "d": 1}
    ]},
    {"title": "Page 87 — Exercice (2) : dessine la grande aiguille", "questions": [
      {"q": "Page 87, Exercice (2) ① : «Cinq heures» : où faut-il dessiner la grande aiguille ?", "a": "sur 12", "o": ["sur 12", "sur 5", "sur 6", "sur 1"], "e": "ساعة كاملة ← الكبير على ١٢.", "d": 1},
      {"q": "Page 87, Exercice (2) ② : «Onze heures et demie» : où faut-il dessiner la grande aiguille ?", "a": "sur 6", "o": ["sur 6", "sur 12", "sur 11", "sur 5"], "e": "نصف ساعة ← الكبير على ٦، والصغير بين ١١ و١٢.", "d": 1},
      {"q": "Page 87, Exercice (2) ③ : «Quatre heures et demie» : où faut-il dessiner la grande aiguille ?", "a": "sur 6", "o": ["sur 6", "sur 12", "sur 4", "sur 3"], "e": "نصف ساعة ← الكبير على ٦، والصغير بين ٤ و٥.", "d": 1},
      {"q": "Page 87, Exercice (2) : laquelle des trois heures est une heure juste ?", "a": "cinq heures", "o": ["cinq heures", "onze heures et demie", "quatre heures et demie", "aucune"], "e": "«Cinq heures» فقط ساعة كاملة، والأخريان فيهما «et demie».", "d": 2},
      {"q": "Page 87, Exercice (2) : «Onze heures et demie», la petite aiguille est entre ...", "a": "11 et 12", "o": ["11 et 12", "10 et 11", "12 et 1", "6 et 7"], "e": "الساعة الحادية عشرة والنصف: العقرب الصغير بين ١١ و١٢، ونقرأ ١١.", "d": 2}
    ]}
  ]
});
