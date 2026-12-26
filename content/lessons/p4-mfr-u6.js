/* Kanz — 4ème primaire — Mathématiques (français) — Terme 1 — p4-mfr-u6.js
   Source : Math_FR_P4_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 83-96.
   Unité 6 : Comprendre les facteurs — leçons 1 à 6.
   10 niveaux x 5 questions = 50 questions par leçon. */

registerLesson(
{
  "id": "p4-mfr-6-1",
  "title": "Identification des facteurs des nombres entiers",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة السادسة «Comprendre les facteurs» — الدرس الأول «Identification des facteurs des nombres entiers» (صفحتان ٨٤ و٨٥). نتعلّم معنى عامل العدد، وكيف نجد كل عوامل عدد بإتمام المستطيلات، وكيف نعرف من غير قسمة إن كان للعدد عامل ٢ أو ٥ أو ١٠.",
  "sections": [
    {
      "icon": "✈️",
      "h": "صفحة ٨٤ — Accès « Beaucoup de rectangles » : ٢٤ مقعدًا في الطائرة",
      "html": "<p>في الطائرة ٢٤ مقعدًا مرتبة في مستطيل. نبحث عن كل الترتيبات الممكنة بمقاعد متساوية في الصفوف والأعمدة.</p><p>أزواج عوامل ٢٤: ١ × ٢٤، ٢ × ١٢، ٣ × ٨، ٤ × ٦ — أي أربع ترتيبات مستطيلة.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٨٤ — Construis « Les nombres avec des facteurs de 2, 5 et 10 »",
      "html": "<p>ثلاث جداول من ١ إلى ١٠٠: نعدّ بالاثنين (٢، ٤، ٦…)، ثم بالخمسات (٥، ١٠، ١٥…)، ثم بالعشرات (١٠، ٢٠، ٣٠…).</p><p>الأعداد التي نقولها في العدّ هي بالضبط مضاعفات ٢ و٥ و١٠.</p>"
    },
    {
      "icon": "📋",
      "h": "صفحة ٨٥ — جدول « Est-ce un facteur ? »",
      "html": "<p>٢٦: ٢ نعم، ٥ لا، ١٠ لا. ٧٠: ٢ نعم، ٥ نعم، ١٠ نعم. ١٥: ٢ لا، ٥ نعم، ١٠ لا. ١٧: ٢ لا، ٥ لا، ١٠ لا.</p><p>القاعدة: العدد الزوجي له العامل ٢؛ الذي ينتهي بـ ٠ أو ٥ له العامل ٥؛ الذي ينتهي بـ ٠ له العامل ١٠.</p>"
    },
    {
      "icon": "🔗",
      "h": "صفحة ٨٥ — « Trouver des paires de facteurs » : ٤٠ و٣٦ و٢٠",
      "html": "<p>عوامل ٤٠: ١ × ٤٠، ٢ × ٢٠، ٤ × ١٠، ٥ × ٨ (أربعة أزواج).</p><p>عوامل ٣٦: ١ × ٣٦، ٢ × ١٨، ٣ × ١٢، ٤ × ٩، ٦ × ٦ — والكتاب يقول: ٥ أزواج.</p><p>عوامل ٢٠: ١ × ٢٠، ٢ × ١٠، ٤ × ٥ — والكتاب يقول: ٣ أزواج.</p><p>Fais les liens: الأعداد التي لها ٢ و٥ و١٠ كعوامل تنتهي كلها بـ ٠.</p>"
    }
  ],
  "terms": [
    {
      "w": "un facteur",
      "m": "عامل"
    },
    {
      "w": "un nombre entier",
      "m": "عدد صحيح"
    },
    {
      "w": "une paire de facteurs",
      "m": "زوج من العوامل"
    },
    {
      "w": "énumérer",
      "m": "يسرد / يعدّد"
    },
    {
      "w": "un rectangle",
      "m": "مستطيل"
    },
    {
      "w": "les dimensions",
      "m": "الأبعاد"
    },
    {
      "w": "pair",
      "m": "زوجي"
    },
    {
      "w": "impair",
      "m": "فردي"
    },
    {
      "w": "compter par sauts",
      "m": "العدّ بالقفز (بالـ ٢ أو ٥)"
    },
    {
      "w": "le chiffre",
      "m": "الرقم"
    }
  ],
  "levels": [
    {
      "title": "Page 84 — Accès : les rectangles de 24 sièges",
      "questions": [
        {
          "q": "24 sièges sont disposés en 4 rangées égales. Combien de sièges par rangée ?",
          "a": "6",
          "o": [
            "6",
            "4",
            "8",
            "20"
          ],
          "e": "٢٤ ÷ ٤ = ٦ مقاعد في كل صف.",
          "d": 0
        },
        {
          "q": "24 sièges sont disposés en 3 rangées égales. Combien de sièges par rangée ?",
          "a": "8",
          "o": [
            "8",
            "3",
            "6",
            "21"
          ],
          "e": "٢٤ ÷ ٣ = ٨ مقاعد في كل صف.",
          "d": 0
        },
        {
          "q": "24 sièges sont disposés en 2 rangées égales. Combien de sièges par rangée ?",
          "a": "12",
          "o": [
            "12",
            "2",
            "6",
            "22"
          ],
          "e": "٢٤ ÷ ٢ = ١٢ مقعدًا في كل صف.",
          "d": 0
        },
        {
          "q": "24 sièges sont disposés en 1 seule rangée. Combien de sièges par rangée ?",
          "a": "24",
          "o": [
            "24",
            "1",
            "12",
            "0"
          ],
          "e": "٢٤ ÷ ١ = ٢٤، صف واحد فيه ٢٤ مقعدًا.",
          "d": 0
        },
        {
          "q": "Combien de dispositions rectangulaires différentes peut-on faire avec 24 sièges ?",
          "a": "4 dispositions",
          "o": [
            "4 dispositions",
            "3 dispositions",
            "6 dispositions",
            "24 dispositions"
          ],
          "e": "أزواج عوامل ٢٤ أربعة: ١×٢٤، ٢×١٢، ٣×٨، ٤×٦، فلها ٤ ترتيبات مستطيلة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 84 — Construis : compter par 2, par 5 et par 10",
      "questions": [
        {
          "q": "En comptant de 2 en 2, quel nombre vient juste après 8 ?",
          "a": "10",
          "o": [
            "10",
            "9",
            "12",
            "16"
          ],
          "e": "العدّ بالاثنين: ٨ ثم ١٠.",
          "d": 0
        },
        {
          "q": "En comptant de 5 en 5, quel nombre vient juste après 35 ?",
          "a": "40",
          "o": [
            "40",
            "36",
            "45",
            "30"
          ],
          "e": "العدّ بالخمسات: ٣٥ ثم ٤٠.",
          "d": 0
        },
        {
          "q": "En comptant de 10 en 10, quel nombre vient juste après 60 ?",
          "a": "70",
          "o": [
            "70",
            "61",
            "80",
            "65"
          ],
          "e": "العدّ بالعشرات: ٦٠ ثم ٧٠.",
          "d": 0
        },
        {
          "q": "26 est-il un nombre qu'on dit en comptant de 2 en 2 ?",
          "a": "oui, car il est pair",
          "o": [
            "oui, car il est pair",
            "non, car il est impair",
            "oui, car il finit par 6",
            "non, car 26 n'est pas dans la table de 2"
          ],
          "e": "٢٦ عدد زوجي، فهو يُقال في العدّ بالاثنين: ٢، ٤، … ٢٦.",
          "d": 0
        },
        {
          "q": "45 est-il un nombre qu'on dit en comptant de 5 en 5 ?",
          "a": "oui, car il finit par 5",
          "o": [
            "oui, car il finit par 5",
            "non, car il est impair",
            "non, car 45 n'est pas dans la table de 5",
            "oui, car il est pair"
          ],
          "e": "الأعداد المنتهية بـ ٠ أو ٥ تُقال في العدّ بالخمسات: … ٤٠، ٤٥، ٥٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 85 — tableau, lignes 1 et 2 : 26 et 70",
      "questions": [
        {
          "q": "Page 85, ligne 1 : 26 a-t-il 2 comme facteur ?",
          "a": "oui",
          "o": [
            "oui",
            "non",
            "seulement avec 5",
            "seulement avec 10"
          ],
          "e": "٢٦ عدد زوجي، فـ ٢ عامل له: ٢ × ١٣ = ٢٦.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 1 : 26 a-t-il 5 comme facteur ?",
          "a": "non",
          "o": [
            "non",
            "oui",
            "oui, avec 2",
            "oui, avec 10"
          ],
          "e": "٢٦ لا ينتهي بـ ٠ ولا ٥، فليس له العامل ٥.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 1 : 26 a-t-il 10 comme facteur ?",
          "a": "non",
          "o": [
            "non",
            "oui",
            "oui, avec 5",
            "oui, avec 2"
          ],
          "e": "٢٦ لا ينتهي بـ ٠، فليس له العامل ١٠.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 2 : 70 a-t-il 2 comme facteur ?",
          "a": "oui",
          "o": [
            "oui",
            "non",
            "seulement 5",
            "seulement 10"
          ],
          "e": "٧٠ عدد زوجي، فـ ٢ عامل له.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 2 : 70 a-t-il 5 et 10 comme facteurs ?",
          "a": "oui, les deux",
          "o": [
            "oui, les deux",
            "seulement 5",
            "seulement 10",
            "ni l'un ni l'autre"
          ],
          "e": "٧٠ ينتهي بـ ٠، فله العاملان ٥ و١٠ معًا: ٥ × ١٤ = ٧٠ و١٠ × ٧ = ٧٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 85 — tableau, lignes 3 et 4 : 15 et 17",
      "questions": [
        {
          "q": "Page 85, ligne 3 : 15 a-t-il 2 comme facteur ?",
          "a": "non, car 15 est impair",
          "o": [
            "non, car 15 est impair",
            "oui, car 15 est impair",
            "oui, car 15 finit par 5",
            "non, car 15 est dans la table de 3"
          ],
          "e": "١٥ عدد فردي، فلا يقبل القسمة على ٢.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 3 : 15 a-t-il 5 comme facteur ?",
          "a": "oui",
          "o": [
            "oui",
            "non",
            "seulement avec 2",
            "seulement avec 10"
          ],
          "e": "١٥ ينتهي بـ ٥، فـ ٥ عامل له: ٥ × ٣ = ١٥.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 3 : 15 a-t-il 10 comme facteur ?",
          "a": "non",
          "o": [
            "non",
            "oui",
            "oui, avec 5",
            "oui, avec 3"
          ],
          "e": "١٥ لا ينتهي بـ ٠، فليس له العامل ١٠.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 4 : 17 a-t-il 2 comme facteur ?",
          "a": "non",
          "o": [
            "non",
            "oui",
            "oui, avec 5",
            "oui, avec 10"
          ],
          "e": "١٧ عدد فردي، فليس له العامل ٢.",
          "d": 0
        },
        {
          "q": "Page 85, ligne 4 : 17 a-t-il 5 ou 10 comme facteur ?",
          "a": "ni l'un ni l'autre",
          "o": [
            "ni l'un ni l'autre",
            "les deux",
            "seulement 5",
            "seulement 10"
          ],
          "e": "١٧ لا ينتهي بـ ٠ ولا ٥، فليس له العاملان ٥ و١٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 85 — les paires de facteurs de 40",
      "questions": [
        {
          "q": "Quelle paire de facteurs donne 40 ?",
          "a": "5 et 8",
          "o": [
            "5 et 8",
            "5 et 9",
            "6 et 8",
            "4 et 9"
          ],
          "e": "٥ × ٨ = ٤٠.",
          "d": 0
        },
        {
          "q": "40 = 2 × ... ?",
          "a": "20",
          "o": [
            "20",
            "38",
            "18",
            "80"
          ],
          "e": "٢ × ٢٠ = ٤٠.",
          "d": 0
        },
        {
          "q": "40 = 4 × ... ?",
          "a": "10",
          "o": [
            "10",
            "36",
            "9",
            "44"
          ],
          "e": "٤ × ١٠ = ٤٠.",
          "d": 0
        },
        {
          "q": "40 = 1 × ... ?",
          "a": "40",
          "o": [
            "40",
            "39",
            "41",
            "1"
          ],
          "e": "١ × ٤٠ = ٤٠.",
          "d": 0
        },
        {
          "q": "Combien de paires de facteurs a 40 ?",
          "a": "4 paires",
          "o": [
            "4 paires",
            "3 paires",
            "5 paires",
            "8 paires"
          ],
          "e": "أزواج ٤٠: ١×٤٠، ٢×٢٠، ٤×١٠، ٥×٨، أي ٤ أزواج.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 85 — les paires de facteurs de 36 (le livre dit 5 paires)",
      "questions": [
        {
          "q": "Page 85, item 2 : combien de paires de facteurs a 36 selon le livre ?",
          "a": "5 paires",
          "o": [
            "5 paires",
            "3 paires",
            "4 paires",
            "6 paires"
          ],
          "e": "الكتاب يقول: للعدد ٣٦ خمسة أزواج من العوامل: ١×٣٦، ٢×١٨، ٣×١٢، ٤×٩، ٦×٦.",
          "d": 0
        },
        {
          "q": "Quelle paire donne 36 avec deux facteurs égaux ?",
          "a": "6 et 6",
          "o": [
            "6 et 6",
            "5 et 5",
            "7 et 7",
            "4 et 4"
          ],
          "e": "٦ × ٦ = ٣٦، وهما عاملان متساويان.",
          "d": 0
        },
        {
          "q": "36 = 3 × ... ?",
          "a": "12",
          "o": [
            "12",
            "33",
            "13",
            "39"
          ],
          "e": "٣ × ١٢ = ٣٦.",
          "d": 0
        },
        {
          "q": "36 = 4 × ... ?",
          "a": "9",
          "o": [
            "9",
            "32",
            "8",
            "40"
          ],
          "e": "٤ × ٩ = ٣٦.",
          "d": 0
        },
        {
          "q": "36 = 2 × ... ?",
          "a": "18",
          "o": [
            "18",
            "34",
            "16",
            "38"
          ],
          "e": "٢ × ١٨ = ٣٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 85 — les paires de facteurs de 20 (le livre dit 3 paires)",
      "questions": [
        {
          "q": "Page 85, item 3 : combien de paires de facteurs a 20 selon le livre ?",
          "a": "3 paires",
          "o": [
            "3 paires",
            "2 paires",
            "4 paires",
            "5 paires"
          ],
          "e": "الكتاب يقول: للعدد ٢٠ ثلاثة أزواج: ١×٢٠، ٢×١٠، ٤×٥.",
          "d": 0
        },
        {
          "q": "Quelles sont les trois paires de facteurs de 20 ?",
          "a": "1 × 20, 2 × 10 et 4 × 5",
          "o": [
            "1 × 20, 2 × 10 et 4 × 5",
            "1 × 20, 3 × 7 et 4 × 5",
            "2 × 10, 3 × 7 et 5 × 4",
            "1 × 20, 2 × 9 et 5 × 4"
          ],
          "e": "أزواج ٢٠ هي ١×٢٠ و٢×١٠ و٤×٥، وكلها تعطي ٢٠.",
          "d": 0
        },
        {
          "q": "20 = 2 × ... ?",
          "a": "10",
          "o": [
            "10",
            "18",
            "8",
            "22"
          ],
          "e": "٢ × ١٠ = ٢٠.",
          "d": 0
        },
        {
          "q": "20 = 4 × ... ?",
          "a": "5",
          "o": [
            "5",
            "16",
            "4",
            "24"
          ],
          "e": "٤ × ٥ = ٢٠.",
          "d": 0
        },
        {
          "q": "20 est-il un nombre de la table de 5 ?",
          "a": "oui, car 4 × 5 = 20",
          "o": [
            "oui, car 4 × 5 = 20",
            "non, car 20 est pair",
            "non, car 20 finit par 0",
            "oui, car 5 × 5 = 20"
          ],
          "e": "٢٠ = ٤ × ٥، فهو في جدول ضرب ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 85 — Fais les liens : les nombres qui ont 2, 5 et 10 comme facteurs",
      "questions": [
        {
          "q": "Quel nombre a 2, 5 et 10 comme facteurs ?",
          "a": "30",
          "o": [
            "30",
            "25",
            "32",
            "45"
          ],
          "e": "٣٠ زوجي وينتهي بـ ٠: ٢ × ١٥ = ٣٠، ٥ × ٦ = ٣٠، ١٠ × ٣ = ٣٠.",
          "d": 0
        },
        {
          "q": "Qu'ont en commun les nombres qui ont 2, 5 et 10 comme facteurs ?",
          "a": "ils se terminent tous par 0",
          "o": [
            "ils se terminent tous par 0",
            "ils sont tous impairs",
            "ils se terminent tous par 5",
            "ils sont tous plus petits que 100"
          ],
          "e": "لكي يكون ١٠ عاملًا يجب أن ينتهي العدد بـ ٠، ومنه يكون زوجيًا وقابلًا للقسمة على ٥ أيضًا.",
          "d": 0
        },
        {
          "q": "40 a-t-il 2, 5 et 10 comme facteurs ?",
          "a": "oui, les trois",
          "o": [
            "oui, les trois",
            "seulement 2 et 5",
            "seulement 10",
            "aucun des trois"
          ],
          "e": "٤٠ ينتهي بـ ٠: ٢ × ٢٠ = ٤٠، ٥ × ٨ = ٤٠، ١٠ × ٤ = ٤٠.",
          "d": 0
        },
        {
          "q": "25 a-t-il 2 comme facteur ?",
          "a": "non, car 25 est impair",
          "o": [
            "non, car 25 est impair",
            "oui, car 25 finit par 5",
            "oui, car 5 × 5 = 25",
            "non, car 25 est plus grand que 20"
          ],
          "e": "٢٥ فردي، فلا يقبل القسمة على ٢.",
          "d": 0
        },
        {
          "q": "Quel nombre n'a pas 10 comme facteur ?",
          "a": "45",
          "o": [
            "45",
            "50",
            "70",
            "90"
          ],
          "e": "٤٥ لا ينتهي بـ ٠، فليس له العامل ١٠، بخلاف ٥٠ و٧٠ و٩٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Les régularités des facteurs 2, 5 et 10",
      "questions": [
        {
          "q": "Un nombre qui a 2 comme facteur est toujours ...",
          "a": "pair",
          "o": [
            "pair",
            "impair",
            "terminé par 5",
            "plus grand que 10"
          ],
          "e": "العامل ٢ يعني أن العدد زوجي.",
          "d": 0
        },
        {
          "q": "Un nombre qui a 5 comme facteur se termine toujours par ...",
          "a": "0 ou 5",
          "o": [
            "0 ou 5",
            "0 seulement",
            "5 seulement",
            "2 ou 4"
          ],
          "e": "مضاعفات ٥ تنتهي دائمًا بـ ٠ أو ٥.",
          "d": 0
        },
        {
          "q": "Un nombre qui a 10 comme facteur se termine toujours par ...",
          "a": "0",
          "o": [
            "0",
            "5",
            "1",
            "2"
          ],
          "e": "مضاعفات ١٠ تنتهي دائمًا بـ ٠.",
          "d": 0
        },
        {
          "q": "84 a-t-il 2 comme facteur ?",
          "a": "oui, car il est pair",
          "o": [
            "oui, car il est pair",
            "non, car il est impair",
            "oui, car il finit par 4",
            "non, car 84 n'est pas dans la table de 2"
          ],
          "e": "٨٤ زوجي، فـ ٢ عامل له: ٢ × ٤٢ = ٨٤.",
          "d": 0
        },
        {
          "q": "84 a-t-il 5 comme facteur ?",
          "a": "non, car il ne finit ni par 0 ni par 5",
          "o": [
            "non, car il ne finit ni par 0 ni par 5",
            "oui, car il est pair",
            "oui, car 5 × 16 = 84",
            "non, car il est plus grand que 50"
          ],
          "e": "٨٤ ينتهي بـ ٤، فليس له العامل ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse : ce qu'est un facteur",
      "questions": [
        {
          "q": "Qu'est-ce qu'un facteur d'un nombre entier ?",
          "a": "un nombre qui, multiplié par un autre, donne ce nombre",
          "o": [
            "un nombre qui, multiplié par un autre, donne ce nombre",
            "un nombre qu'on ajoute pour obtenir ce nombre",
            "le double de ce nombre",
            "toujours un nombre impair"
          ],
          "e": "العامل هو عدد يضرب في عدد آخر فيعطي العدد الأصلي: ٤ × ٦ = ٢٤، فـ ٤ و٦ عاملان لـ ٢٤.",
          "d": 0
        },
        {
          "q": "1 est-il un facteur de tous les nombres ?",
          "a": "oui, car 1 × le nombre = le nombre",
          "o": [
            "oui, car 1 × le nombre = le nombre",
            "non, seulement des nombres pairs",
            "non, seulement des nombres plus grands que 10",
            "oui, mais seulement pour les nombres impairs"
          ],
          "e": "١ × أي عدد = العدد نفسه، فـ ١ عامل لكل الأعداد.",
          "d": 0
        },
        {
          "q": "Un nombre est-il son propre facteur ?",
          "a": "oui, car le nombre × 1 = le nombre",
          "o": [
            "oui, car le nombre × 1 = le nombre",
            "non, jamais",
            "seulement s'il est pair",
            "seulement s'il est premier"
          ],
          "e": "كل عدد عامل لنفسه لأن العدد × ١ = العدد.",
          "d": 0
        },
        {
          "q": "Combien de paires de facteurs a 12 ?",
          "a": "3 paires",
          "o": [
            "3 paires",
            "2 paires",
            "4 paires",
            "6 paires"
          ],
          "e": "أزواج ١٢: ١×١٢، ٢×٦، ٣×٤، أي ٣ أزواج.",
          "d": 0
        },
        {
          "q": "Quelle paire ne donne pas 24 ?",
          "a": "5 et 5",
          "o": [
            "5 et 5",
            "1 et 24",
            "3 et 8",
            "4 et 6"
          ],
          "e": "٥ × ٥ = ٢٥ وليس ٢٤، أما ١×٢٤ و٣×٨ و٤×٦ فكلها ٢٤.",
          "d": 0
        }
      ]
    }
  ]
}
);
registerLesson(
{
  "id": "p4-mfr-6-2",
  "title": "Nombres premiers et composés",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة السادسة — الدرس الثاني «Nombres premiers et composés» (صفحات ٨٦ إلى ٨٨). نحلّ ألغاز العوامل، ونكتشف قواعد العامل ٣ و٦ و٩ من مجموع الأرقام، ثم نميّز العدد الأولي من العدد المركّب.",
  "sections": [
    {
      "icon": "🧩",
      "h": "صفحة ٨٦ — Accès « Énigmes de facteurs »",
      "html": "<p>اللغز ١: عدد زوجي بين ٢٠ و٣٠، ومن عوامله ١ و٢ و٤ و٧ و١٤ ← <b>٢٨</b>.</p><p>اللغز ٢: عدد زوجي أكبر من ٤٠، له العامل ١٠، وأصغر من ٦٠ ← <b>٥٠</b>.</p><p>اللغز ٣: عدد من رقمين، له العامل ٥، رقم عشراته أصغر من رقم آحاده، وأحد أزواج عوامله ٥ و٧ ← <b>٣٥</b>.</p>"
    },
    {
      "icon": "3️⃣",
      "h": "صفحة ٨٦-٨٧ — Construis « Nombres avec des facteurs de 3, 6 ou 9 »",
      "html": "<p>٣ عامل للعدد إذا كان مجموع أرقامه عددًا من جدول ٣. مثال الكتاب: ٦٣ لأن ٦ + ٣ = ٩.</p><p>٩ عامل إذا كان مجموع الأرقام عددًا من جدول ٩. مثال: ٧٢ لأن ٧ + ٢ = ٩.</p><p>٦ عامل إذا كان العدد زوجيًا <b>و</b> له العامل ٣. مثال: ٣٦.</p><p>تطبيق: ٣ ليس عاملًا لـ ٥٣ (٥+٣=٨)؛ ٩ عامل لـ ٦٣؛ ٦ عامل لـ ٨٤ (زوجي و٨+٤=١٢).</p>"
    },
    {
      "icon": "🔍",
      "h": "صفحة ٨٧ — « Premier ou composé » : خمسة أعداد",
      "html": "<p>١٨ مركّب (١، ٢، ٣، ٦، ٩، ١٨) — ٢١ مركّب (١، ٣، ٧، ٢١) — ٣١ <b>أولي</b> — ٤٤ مركّب (١، ٢، ٤، ١١، ٢٢، ٤٤) — ٢٣ <b>أولي</b>.</p><p>التعريف المطبوع: العدد الأولي له عاملان بالضبط: ١ والعدد نفسه؛ والمركّب له أكثر من عاملين.</p>"
    },
    {
      "icon": "🚢",
      "h": "صفحة ٨٨ — « Nombres premiers inférieurs à 100 » و Fais les liens",
      "html": "<p>غربال الأعداد: نشطب مضاعفات ٢ ثم ٣ ثم ٥ ثم ٧، ونطوّق الباقي ما عدا ١.</p><p>سؤال العبّارة: ٤٨ مقعدًا تصلح لمستطيل (٦ × ٨)، و٥٣ لا تصلح لأنه أولي، و٤٩ تصلح (٧ × ٧).</p>"
    }
  ],
  "terms": [
    {
      "w": "premier",
      "m": "أولي"
    },
    {
      "w": "composé",
      "m": "مركّب"
    },
    {
      "w": "une énigme",
      "m": "لغز"
    },
    {
      "w": "la somme des chiffres",
      "m": "مجموع الأرقام"
    },
    {
      "w": "un multiple",
      "m": "مضاعف"
    },
    {
      "w": "exactement deux facteurs",
      "m": "عاملان بالضبط"
    },
    {
      "w": "inférieur à",
      "m": "أصغر من"
    },
    {
      "w": "barrer",
      "m": "يشطب"
    },
    {
      "w": "entourer",
      "m": "يطوّق"
    },
    {
      "w": "le reste",
      "m": "الباقي"
    }
  ],
  "levels": [
    {
      "title": "Page 86 — Accès : les trois énigmes de facteurs",
      "questions": [
        {
          "q": "Énigme 1 de la page 86 : le nombre est pair, entre 20 et 30, et ses facteurs incluent 1 ; 2 ; 4 ; 7 et 14. Quel est ce nombre ?",
          "a": "28",
          "o": [
            "28",
            "24",
            "26",
            "30"
          ],
          "e": "٢٨ = ٢ × ١٤ = ٤ × ٧، وهو زوجي وبين ٢٠ و٣٠.",
          "d": 0
        },
        {
          "q": "Énigme 2 de la page 86 : le nombre est pair, supérieur à 40, a 10 comme facteur et est inférieur à 60. Quel est ce nombre ?",
          "a": "50",
          "o": [
            "50",
            "40",
            "60",
            "45"
          ],
          "e": "٥٠ أكبر من ٤٠ وأصغر من ٦٠، و١٠ × ٥ = ٥٠.",
          "d": 0
        },
        {
          "q": "Énigme 3 de la page 86 : nombre à deux chiffres, 5 est un facteur, le chiffre des dizaines est inférieur à celui des unités, une paire de facteurs est 5 et 7. Quel est ce nombre ?",
          "a": "35",
          "o": [
            "35",
            "53",
            "57",
            "75"
          ],
          "e": "٥ × ٧ = ٣٥، ورقم العشرات ٣ أصغر من رقم الآحاد ٥.",
          "d": 0
        },
        {
          "q": "Dans l'énigme 1, 7 est-il un facteur de 28 ?",
          "a": "oui, car 4 × 7 = 28",
          "o": [
            "oui, car 4 × 7 = 28",
            "non, car 28 est pair",
            "oui, car 28 − 7 = 21",
            "non, car 7 est impair"
          ],
          "e": "٤ × ٧ = ٢٨، فـ ٧ عامل للعدد ٢٨.",
          "d": 0
        },
        {
          "q": "Dans l'énigme 2, 50 a-t-il 10 comme facteur ?",
          "a": "oui, car 10 × 5 = 50",
          "o": [
            "oui, car 10 × 5 = 50",
            "non, car 50 est pair",
            "oui, car 50 − 10 = 40",
            "non, car 50 n'est pas dans la table de 10"
          ],
          "e": "١٠ × ٥ = ٥٠، فـ ١٠ عامل للعدد ٥٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 86 — le facteur 3 et la somme des chiffres",
      "questions": [
        {
          "q": "Quelle règle permet de savoir si 3 est un facteur d'un nombre ?",
          "a": "la somme de ses chiffres est un nombre de la table de 3",
          "o": [
            "la somme de ses chiffres est un nombre de la table de 3",
            "le nombre est pair",
            "le nombre finit par 3",
            "le nombre a plus de deux chiffres"
          ],
          "e": "القاعدة المطبوعة: ٣ عامل إذا كان مجموع الأرقام عددًا نقوله في العدّ بالقفز ٣.",
          "d": 0
        },
        {
          "q": "63 a-t-il 3 comme facteur ?",
          "a": "oui, car 6 + 3 = 9",
          "o": [
            "oui, car 6 + 3 = 9",
            "non, car 63 est impair",
            "oui, car 63 finit par 3",
            "non, car 6 + 3 = 8"
          ],
          "e": "٦ + ٣ = ٩ وهو من جدول ٣، فـ ٣ عامل لـ ٦٣ (٣ × ٢١ = ٦٣).",
          "d": 0
        },
        {
          "q": "Page 87 : 3 est-il un facteur de 53 ?",
          "a": "non, car 5 + 3 = 8",
          "o": [
            "non, car 5 + 3 = 8",
            "oui, car 53 finit par 3",
            "oui, car 5 + 3 = 9",
            "non, car 53 est pair"
          ],
          "e": "٥ + ٣ = ٨ و٨ ليس من جدول ٣، فـ ٣ ليس عاملًا لـ ٥٣.",
          "d": 0
        },
        {
          "q": "3 est-il un facteur de 84 ?",
          "a": "oui, car 8 + 4 = 12",
          "o": [
            "oui, car 8 + 4 = 12",
            "non, car 84 est pair",
            "oui, car 84 finit par 4",
            "non, car 8 + 4 = 13"
          ],
          "e": "٨ + ٤ = ١٢ وهو من جدول ٣، فـ ٣ عامل لـ ٨٤ (٣ × ٢٨ = ٨٤).",
          "d": 0
        },
        {
          "q": "3 est-il un facteur de 74 ?",
          "a": "non, car 7 + 4 = 11",
          "o": [
            "non, car 7 + 4 = 11",
            "oui, car 7 + 4 = 12",
            "oui, car 74 est pair",
            "non, car 74 est plus grand que 70"
          ],
          "e": "٧ + ٤ = ١١ و١١ ليس من جدول ٣، فـ ٣ ليس عاملًا لـ ٧٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 86 — le facteur 9 et la somme des chiffres",
      "questions": [
        {
          "q": "Quelle règle permet de savoir si 9 est un facteur d'un nombre ?",
          "a": "la somme de ses chiffres est un nombre de la table de 9",
          "o": [
            "la somme de ses chiffres est un nombre de la table de 9",
            "le nombre est pair",
            "le nombre finit par 9",
            "le nombre est plus grand que 90"
          ],
          "e": "القاعدة: ٩ عامل إذا كان مجموع الأرقام من جدول ٩.",
          "d": 0
        },
        {
          "q": "72 a-t-il 9 comme facteur ?",
          "a": "oui, car 7 + 2 = 9",
          "o": [
            "oui, car 7 + 2 = 9",
            "non, car 72 est pair",
            "oui, car 72 finit par 2",
            "non, car 7 + 2 = 10"
          ],
          "e": "٧ + ٢ = ٩، فـ ٩ عامل لـ ٧٢ (٩ × ٨ = ٧٢).",
          "d": 0
        },
        {
          "q": "Page 87 : 9 est-il un facteur de 63 ?",
          "a": "oui, car 6 + 3 = 9",
          "o": [
            "oui, car 6 + 3 = 9",
            "non, car 63 est impair",
            "oui, car 63 finit par 3",
            "non, car 6 + 3 = 8"
          ],
          "e": "٦ + ٣ = ٩، فـ ٩ عامل لـ ٦٣ (٩ × ٧ = ٦٣).",
          "d": 0
        },
        {
          "q": "9 est-il un facteur de 84 ?",
          "a": "non, car 8 + 4 = 12",
          "o": [
            "non, car 8 + 4 = 12",
            "oui, car 8 + 4 = 9",
            "oui, car 84 est pair",
            "non, car 84 finit par 4"
          ],
          "e": "٨ + ٤ = ١٢ و١٢ ليس من جدول ٩، فـ ٩ ليس عاملًا لـ ٨٤.",
          "d": 0
        },
        {
          "q": "9 est-il un facteur de 45 ?",
          "a": "oui, car 4 + 5 = 9",
          "o": [
            "oui, car 4 + 5 = 9",
            "non, car 45 est impair",
            "oui, car 45 finit par 5",
            "non, car 4 + 5 = 10"
          ],
          "e": "٤ + ٥ = ٩، فـ ٩ عامل لـ ٤٥ (٩ × ٥ = ٤٥).",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 86-87 — le facteur 6 : pair et facteur 3",
      "questions": [
        {
          "q": "Quelle règle permet de savoir si 6 est un facteur d'un nombre ?",
          "a": "le nombre doit être pair et avoir 3 comme facteur",
          "o": [
            "le nombre doit être pair et avoir 3 comme facteur",
            "le nombre doit finir par 6",
            "le nombre doit être impair",
            "la somme des chiffres doit être 6"
          ],
          "e": "القاعدة: ٦ عامل إذا كان العدد زوجيًا وله العامل ٣ معًا.",
          "d": 0
        },
        {
          "q": "36 a-t-il 6 comme facteur ?",
          "a": "oui, car il est pair et 3 + 6 = 9",
          "o": [
            "oui, car il est pair et 3 + 6 = 9",
            "non, car 36 est impair",
            "oui, car 36 finit par 6",
            "non, car 3 + 6 = 10"
          ],
          "e": "٣٦ زوجي ومجموع أرقامه ٩ من جدول ٣، فـ ٦ عامل له (٦ × ٦ = ٣٦).",
          "d": 0
        },
        {
          "q": "Page 87 : 6 est-il un facteur de 84 ?",
          "a": "oui, car 84 est pair et 8 + 4 = 12",
          "o": [
            "oui, car 84 est pair et 8 + 4 = 12",
            "non, car 84 est pair",
            "oui, car 84 finit par 4",
            "non, car 8 + 4 = 13"
          ],
          "e": "٨٤ زوجي و٨ + ٤ = ١٢ من جدول ٣، فـ ٦ عامل له (٦ × ١٤ = ٨٤).",
          "d": 0
        },
        {
          "q": "6 est-il un facteur de 34 ?",
          "a": "non, car 3 + 4 = 7",
          "o": [
            "non, car 3 + 4 = 7",
            "oui, car 34 est pair",
            "oui, car 34 finit par 4",
            "non, car 34 est impair"
          ],
          "e": "٣٤ زوجي لكن ٣ + ٤ = ٧ ليس من جدول ٣، فـ ٦ ليس عاملًا له.",
          "d": 0
        },
        {
          "q": "6 est-il un facteur de 27 ?",
          "a": "non, car 27 est impair",
          "o": [
            "non, car 27 est impair",
            "oui, car 2 + 7 = 9",
            "oui, car 27 est dans la table de 3",
            "non, car 2 + 7 = 10"
          ],
          "e": "٢٧ فردي، فـ ٦ ليس عاملًا له حتى لو كان ٣ عاملًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 87 — premier ou composé : 18 et 21",
      "questions": [
        {
          "q": "Page 87, item 1 : 18 est-il premier ou composé ?",
          "a": "composé",
          "o": [
            "composé",
            "premier",
            "ni l'un ni l'autre",
            "premier et composé à la fois"
          ],
          "e": "١٨ له أكثر من عاملين: ١، ٢، ٣، ٦، ٩، ١٨، فهو مركّب.",
          "d": 0
        },
        {
          "q": "Combien de facteurs a 18 ?",
          "a": "6 facteurs",
          "o": [
            "6 facteurs",
            "2 facteurs",
            "4 facteurs",
            "8 facteurs"
          ],
          "e": "عوامل ١٨: ١، ٢، ٣، ٦، ٩، ١٨، أي ٦ عوامل.",
          "d": 0
        },
        {
          "q": "Page 87, item 2 : 21 est-il premier ou composé ?",
          "a": "composé",
          "o": [
            "composé",
            "premier",
            "ni l'un ni l'autre",
            "premier et composé à la fois"
          ],
          "e": "٢١ = ٣ × ٧، فله أربعة عوامل: ١، ٣، ٧، ٢١، فهو مركّب.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs de 21 ?",
          "a": "1, 3, 7 et 21",
          "o": [
            "1, 3, 7 et 21",
            "1 et 21 seulement",
            "1, 2, 3 et 21",
            "1, 7, 14 et 21"
          ],
          "e": "٢١ = ٣ × ٧، فعوامله: ١، ٣، ٧، ٢١.",
          "d": 0
        },
        {
          "q": "Qu'est-ce qu'un nombre premier ?",
          "a": "un nombre qui a exactement deux facteurs : 1 et lui-même",
          "o": [
            "un nombre qui a exactement deux facteurs : 1 et lui-même",
            "un nombre qui a plus de deux facteurs",
            "un nombre pair",
            "un nombre qui finit par 1"
          ],
          "e": "التعريف المطبوع: العدد الأولي له عاملان بالضبط: ١ والعدد نفسه.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 87 — premier ou composé : 31, 44 et 23",
      "questions": [
        {
          "q": "Page 87, item 3 : 31 est-il premier ou composé ?",
          "a": "premier",
          "o": [
            "premier",
            "composé",
            "ni l'un ni l'autre",
            "pair"
          ],
          "e": "٣١ لا يقبل القسمة إلا على ١ و٣١، فهو أولي.",
          "d": 0
        },
        {
          "q": "Page 87, item 4 : 44 est-il premier ou composé ?",
          "a": "composé",
          "o": [
            "composé",
            "premier",
            "ni l'un ni l'autre",
            "impair"
          ],
          "e": "٤٤ = ٤ × ١١، فله أكثر من عاملين، فهو مركّب.",
          "d": 0
        },
        {
          "q": "Page 87, item 5 : 23 est-il premier ou composé ?",
          "a": "premier",
          "o": [
            "premier",
            "composé",
            "ni l'un ni l'autre",
            "multiple de 3"
          ],
          "e": "٢٣ لا يقبل القسمة إلا على ١ و٢٣، فهو أولي.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs de 31 ?",
          "a": "1 et 31 seulement",
          "o": [
            "1 et 31 seulement",
            "1, 3 et 31",
            "1, 7 et 31",
            "1, 2 et 31"
          ],
          "e": "٣١ أولي، فعوامله ١ و٣١ فقط.",
          "d": 0
        },
        {
          "q": "Qu'est-ce qu'un nombre composé ?",
          "a": "un nombre qui a plus de deux facteurs",
          "o": [
            "un nombre qui a plus de deux facteurs",
            "un nombre qui a exactement deux facteurs",
            "un nombre impair",
            "un nombre plus grand que 10"
          ],
          "e": "التعريف المطبوع: العدد المركّب له أكثر من عاملين.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 88 — le crible des nombres premiers inférieurs à 100",
      "questions": [
        {
          "q": "Dans le crible de la page 88, quels nombres barre-t-on en premier ?",
          "a": "les multiples de 2",
          "o": [
            "les multiples de 2",
            "les multiples de 7",
            "les nombres impairs",
            "les nombres plus grands que 50"
          ],
          "e": "الخطوة الأولى في الغربال: شطب مضاعفات ٢.",
          "d": 0
        },
        {
          "q": "2 est-il un nombre premier ?",
          "a": "oui, car ses seuls facteurs sont 1 et 2",
          "o": [
            "oui, car ses seuls facteurs sont 1 et 2",
            "non, car il est pair",
            "non, car il est plus petit que 10",
            "oui, car il est dans la table de 2"
          ],
          "e": "٢ له عاملان فقط: ١ و٢، فهو أولي.",
          "d": 0
        },
        {
          "q": "1 est-il un nombre premier ?",
          "a": "non, car il n'a qu'un seul facteur",
          "o": [
            "non, car il n'a qu'un seul facteur",
            "oui, car il divise tous les nombres",
            "oui, car il est impair",
            "non, car il est pair"
          ],
          "e": "١ له عامل واحد فقط هو نفسه، فليس أوليًا ولا مركّبًا؛ ولهذا لا نطوّقه في الغربال.",
          "d": 0
        },
        {
          "q": "9 est-il un nombre premier ?",
          "a": "non, car 3 × 3 = 9",
          "o": [
            "non, car 3 × 3 = 9",
            "oui, car il est impair",
            "oui, car il est plus petit que 10",
            "non, car il est pair"
          ],
          "e": "٩ = ٣ × ٣، فله ثلاثة عوامل: ١، ٣، ٩، فهو مركّب.",
          "d": 0
        },
        {
          "q": "Quel nombre est premier ?",
          "a": "7",
          "o": [
            "7",
            "9",
            "15",
            "21"
          ],
          "e": "٧ له عاملان فقط (١ و٧). أما ٩ = ٣×٣ و١٥ = ٣×٥ و٢١ = ٣×٧ فكلها مركّبة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Reconnaître les nombres premiers inférieurs à 100",
      "questions": [
        {
          "q": "Parmi 47, 51, 57 et 63, quel nombre est premier ?",
          "a": "47",
          "o": [
            "47",
            "51",
            "57",
            "63"
          ],
          "e": "٤٧ أولي. أما ٥١ = ٣×١٧ و٥٧ = ٣×١٩ و٦٣ = ٣×٢١ فمركّبة.",
          "d": 0
        },
        {
          "q": "Parmi 51, 41, 43 et 37, quel nombre est composé ?",
          "a": "51",
          "o": [
            "51",
            "41",
            "43",
            "37"
          ],
          "e": "٥١ = ٣ × ١٧ فهو مركّب. أما ٤١ و٤٣ و٣٧ فأعداد أولية.",
          "d": 0
        },
        {
          "q": "Parmi 29, 39, 49 et 27, quel nombre est premier ?",
          "a": "29",
          "o": [
            "29",
            "39",
            "49",
            "27"
          ],
          "e": "٢٩ أولي. أما ٣٩ = ٣×١٣ و٤٩ = ٧×٧ و٢٧ = ٣×٩ فمركّبة.",
          "d": 0
        },
        {
          "q": "Parmi 33, 31, 23 et 17, quel nombre est composé ?",
          "a": "33",
          "o": [
            "33",
            "31",
            "23",
            "17"
          ],
          "e": "٣٣ = ٣ × ١١ فهو مركّب. أما ٣١ و٢٣ و١٧ فأعداد أولية.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand nombre premier inférieur à 100 ?",
          "a": "97",
          "o": [
            "97",
            "99",
            "91",
            "89"
          ],
          "e": "٩٧ هو أكبر عدد أولي أصغر من ١٠٠؛ أما ٩٩ = ٩×١١ و٩١ = ٧×١٣ فمركّبان.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 88 — Fais les liens : les sièges du nouveau ferry",
      "questions": [
        {
          "q": "Page 88 : pour ranger les sièges d'un ferry en rectangle, 48 places est-il un bon choix ?",
          "a": "oui, car 6 × 8 = 48",
          "o": [
            "oui, car 6 × 8 = 48",
            "non, car 48 est premier",
            "non, car 48 est impair",
            "oui, car 48 est premier"
          ],
          "e": "٤٨ مركّب وله عدة أزواج عوامل، منها ٦ × ٨، فيمكن ترتيبه في مستطيل.",
          "d": 0
        },
        {
          "q": "Page 88 : 53 places est-il un bon choix pour un rectangle ?",
          "a": "non, car 53 est premier",
          "o": [
            "non, car 53 est premier",
            "oui, car 53 est impair",
            "oui, car 5 × 3 = 53",
            "non, car 53 est pair"
          ],
          "e": "٥٣ أولي، فترتيبه الوحيد ١ × ٥٣، أي صف واحد طويل.",
          "d": 0
        },
        {
          "q": "Page 88 : 49 places est-il un bon choix pour un rectangle ?",
          "a": "oui, car 7 × 7 = 49",
          "o": [
            "oui, car 7 × 7 = 49",
            "non, car 49 est premier",
            "oui, car 49 est impair",
            "non, car 4 × 9 = 49"
          ],
          "e": "٤٩ = ٧ × ٧، فيمكن ترتيبه مربعًا من ٧ صفوف و٧ أعمدة.",
          "d": 0
        },
        {
          "q": "48 est-il un nombre composé ?",
          "a": "oui, car il a plus de deux facteurs",
          "o": [
            "oui, car il a plus de deux facteurs",
            "non, car il est pair",
            "non, car il est plus grand que 40",
            "oui, car il est premier"
          ],
          "e": "٤٨ له عوامل كثيرة: ١، ٢، ٣، ٤، ٦، ٨، ١٢، ١٦، ٢٤، ٤٨، فهو مركّب.",
          "d": 0
        },
        {
          "q": "Pourquoi 53 n'est-il pas pratique pour ranger des sièges en rectangle ?",
          "a": "parce qu'il est premier : la seule disposition est une rangée de 53",
          "o": [
            "parce qu'il est premier : la seule disposition est une rangée de 53",
            "parce qu'il est pair",
            "parce qu'il est plus grand que 50",
            "parce qu'il est dans la table de 3"
          ],
          "e": "٥٣ أولي، فليس له إلا ١ × ٥٣، فلا يمكن عمل مستطيل بعدة صفوف.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse : premiers, composés et facteurs",
      "questions": [
        {
          "q": "Quel nombre n'est ni premier ni composé ?",
          "a": "1",
          "o": [
            "1",
            "2",
            "4",
            "9"
          ],
          "e": "١ له عامل واحد فقط، فلا هو أولي ولا مركّب.",
          "d": 0
        },
        {
          "q": "2 est-il le seul nombre premier pair ?",
          "a": "oui, car tout autre nombre pair a 2 comme facteur",
          "o": [
            "oui, car tout autre nombre pair a 2 comme facteur",
            "non, 4 est aussi premier",
            "non, 6 est aussi premier",
            "oui, mais 4 est aussi premier"
          ],
          "e": "كل عدد زوجي أكبر من ٢ يقبل القسمة على ٢، فله أكثر من عاملين؛ لذلك ٢ هو الأولي الزوجي الوحيد.",
          "d": 0
        },
        {
          "q": "Combien de facteurs a un nombre premier ?",
          "a": "exactement 2",
          "o": [
            "exactement 2",
            "exactement 1",
            "3 ou plus",
            "aucun"
          ],
          "e": "العدد الأولي له عاملان فقط: ١ والعدد نفسه.",
          "d": 0
        },
        {
          "q": "100 est-il un nombre premier ?",
          "a": "non, il est composé",
          "o": [
            "non, il est composé",
            "oui, il est premier",
            "non, il n'a aucun facteur",
            "oui, car il est pair"
          ],
          "e": "١٠٠ = ١٠ × ١٠ وله عوامل كثيرة، فهو مركّب.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit nombre composé ?",
          "a": "4",
          "o": [
            "4",
            "2",
            "3",
            "6"
          ],
          "e": "٤ = ٢ × ٢ وله ثلاثة عوامل: ١، ٢، ٤، فهو أصغر عدد مركّب.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-6-3",
  "title": "Le Plus Grand Commun Diviseur (P.G.C.D)",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة السادسة — الدرس الثالث «Le Plus Grand Commun Diviseur (P.G.C.D)» (صفحتان ٨٩ و٩٠). نجد العوامل المشتركة بين عددين، ثم أكبر هذه العوامل، ونستعمله في تقسيم تلاميذ أو فواكه أو زهور إلى مجموعات متساوية دون بقية.",
  "sections": [
    {
      "icon": "🔗",
      "h": "صفحة ٨٩ — Accès « Rapidité de réponse »",
      "html": "<p>نشاط تمارين ضرب سريعة يقوده المعلّم في ٦٠ ثانية (لم تُطبع فيه أعداد، فلم يُبنَ عليه سؤال رقمي).</p>"
    },
    {
      "icon": "📋",
      "h": "صفحة ٨٩ — Construis « Facteurs communs : énumérez »",
      "html": "<p>نسرد عوامل كل عدد ثم نختار المشتركة:</p><p>٣٦ و٤٢: عوامل ٣٦ هي ١، ٢، ٣، ٤، ٦، ٩، ١٢، ١٨، ٣٦ وعوامل ٤٢ هي ١، ٢، ٣، ٦، ٧، ١٤، ٢١، ٤٢ ← المشتركة ١، ٢، ٣، ٦.</p><p>١٨ و٤ ← ١، ٢. ٢٠ و٣٠ ← ١، ٢، ٥، ١٠. ٢١ و٣٥ ← ١، ٧. ١٧ و٢٢ ← ١ فقط.</p>"
    },
    {
      "icon": "🏫",
      "h": "صفحة ٨٩-٩٠ — « Trouver le plus grand commun diviseur »",
      "html": "<p>١. ٣٦ بنتًا و٢٧ ولدًا: القاسم المشترك الأكبر ٩ ← ٩ مجموعات، في كل مجموعة ٤ بنات و٣ أولاد.</p><p>٢. أميرة: ٢٤ تفاحة و٣٦ كيس حلوى: القاسم المشترك الأكبر ١٢ ← ١٢ حزمة، في كل حزمة ٢ تفاحتين و٣ أكياس.</p><p>٣. محب: ٧ ورود و١٤ أقحوانة ← ٧ تكوينات، في كل تكوين وردة وأقحوانتان.</p><p>٤. ق.م.أ (٤٠، ٥٠) = ١٠ — ٥. (١٠، ٢٤) = ٢ — ٦. (٣٣، ١١) = ١١.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٩٠ — Fais les liens « Écrire sur les mathématiques »",
      "html": "<p>سؤال مفتوح: اشرح العلاقة بين العدد وعوامله. الفكرة: العوامل تقسم العدد بلا بقية، والعدد مضاعف لكل عامل من عوامله.</p>"
    }
  ],
  "terms": [
    {
      "w": "le plus grand commun diviseur",
      "m": "القاسم المشترك الأكبر"
    },
    {
      "w": "un facteur commun",
      "m": "عامل مشترك"
    },
    {
      "w": "énumérer",
      "m": "يسرد"
    },
    {
      "w": "un groupe",
      "m": "مجموعة"
    },
    {
      "w": "un paquet",
      "m": "حزمة / كيس"
    },
    {
      "w": "une composition florale",
      "m": "تكوين زهور"
    },
    {
      "w": "sans reste",
      "m": "بدون باقٍ"
    },
    {
      "w": "diviser",
      "m": "يقسم"
    },
    {
      "w": "le plus grand",
      "m": "الأكبر"
    },
    {
      "w": "commun",
      "m": "مشترك"
    }
  ],
  "levels": [
    {
      "title": "Page 89 — facteurs communs de 36 et 42",
      "questions": [
        {
          "q": "Quels sont les facteurs communs à 36 et à 42 ?",
          "a": "1, 2, 3 et 6",
          "o": [
            "1, 2, 3 et 6",
            "1, 2 et 7",
            "1, 3 et 7",
            "1, 2, 3, 6 et 7"
          ],
          "e": "عوامل ٣٦: ١، ٢، ٣، ٤، ٦، ٩، ١٢، ١٨، ٣٦؛ وعوامل ٤٢: ١، ٢، ٣، ٦، ٧، ١٤، ٢١، ٤٢؛ فالمشتركة ١، ٢، ٣، ٦.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 36 et de 42 ?",
          "a": "6",
          "o": [
            "6",
            "3",
            "2",
            "42"
          ],
          "e": "أكبر عامل مشترك بين ٣٦ و٤٢ هو ٦ (٦ × ٦ = ٣٦ و٦ × ٧ = ٤٢).",
          "d": 0
        },
        {
          "q": "7 est-il un facteur de 36 ?",
          "a": "non, car 7 × 5 = 35",
          "o": [
            "non, car 7 × 5 = 35",
            "oui, car 7 × 6 = 42",
            "oui, car 36 est pair",
            "non, car 36 est plus grand que 7"
          ],
          "e": "٧ × ٥ = ٣٥ و٧ × ٦ = ٤٢، فلا يوجد عدد صحيح مضروب في ٧ يعطي ٣٦.",
          "d": 0
        },
        {
          "q": "6 est-il un facteur commun à 36 et à 42 ?",
          "a": "oui, car 6 × 6 = 36 et 6 × 7 = 42",
          "o": [
            "oui, car 6 × 6 = 36 et 6 × 7 = 42",
            "non, car 42 est impair",
            "oui, car 36 + 42 = 78",
            "non, car 6 n'est pas facteur de 42"
          ],
          "e": "٦ يقسم العددين معًا: ٣٦ = ٦ × ٦ و٤٢ = ٦ × ٧، فهو عامل مشترك.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs de 42 ?",
          "a": "1, 2, 3, 6, 7, 14, 21 et 42",
          "o": [
            "1, 2, 3, 6, 7, 14, 21 et 42",
            "1, 2, 3, 4, 6 et 42",
            "1, 6, 7 et 42 seulement",
            "1, 2, 7, 14 et 42"
          ],
          "e": "٤٢ = ١×٤٢ = ٢×٢١ = ٣×١٤ = ٦×٧، فعامله: ١، ٢، ٣، ٦، ٧، ١٤، ٢١، ٤٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 89 — facteurs communs de 18 et 4, puis de 20 et 30",
      "questions": [
        {
          "q": "Quels sont les facteurs communs à 18 et à 4 ?",
          "a": "1 et 2",
          "o": [
            "1 et 2",
            "1, 2 et 4",
            "1, 3 et 9",
            "1 seulement"
          ],
          "e": "عوامل ١٨: ١، ٢، ٣، ٦، ٩، ١٨؛ وعوامل ٤: ١، ٢، ٤؛ فالمشتركة ١ و٢.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 18 et de 4 ?",
          "a": "2",
          "o": [
            "2",
            "4",
            "1",
            "18"
          ],
          "e": "أكبر عامل مشترك بين ١٨ و٤ هو ٢.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 20 et de 30 ?",
          "a": "10",
          "o": [
            "10",
            "5",
            "2",
            "20"
          ],
          "e": "عوامل ٢٠: ١، ٢، ٤، ٥، ١٠، ٢٠؛ وعوامل ٣٠: ١، ٢، ٣، ٥، ٦، ١٠، ١٥، ٣٠؛ فالأكبر المشترك ١٠.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs communs à 20 et à 30 ?",
          "a": "1, 2, 5 et 10",
          "o": [
            "1, 2, 5 et 10",
            "1, 2 et 5",
            "1, 5 et 10",
            "1, 2, 4 et 10"
          ],
          "e": "المشتركة بين ٢٠ و٣٠ هي ١، ٢، ٥، ١٠، وأكبرها ١٠.",
          "d": 0
        },
        {
          "q": "4 est-il un facteur de 30 ?",
          "a": "non, car 4 × 7 = 28",
          "o": [
            "non, car 4 × 7 = 28",
            "oui, car 30 est pair",
            "oui, car 4 × 8 = 32",
            "non, car 30 est impair"
          ],
          "e": "٤ × ٧ = ٢٨ و٤ × ٨ = ٣٢، فلا يوجد عدد صحيح مضروب في ٤ يعطي ٣٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 89 — facteurs communs de 21 et 35, puis de 17 et 22",
      "questions": [
        {
          "q": "Quel est le P.G.C.D de 21 et de 35 ?",
          "a": "7",
          "o": [
            "7",
            "3",
            "5",
            "1"
          ],
          "e": "عوامل ٢١: ١، ٣، ٧، ٢١؛ وعوامل ٣٥: ١، ٥، ٧، ٣٥؛ فالأكبر المشترك ٧.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs communs à 21 et à 35 ?",
          "a": "1 et 7",
          "o": [
            "1 et 7",
            "1, 3 et 7",
            "1, 5 et 7",
            "1, 3, 5 et 7"
          ],
          "e": "المشتركة بين ٢١ و٣٥ هي ١ و٧ فقط.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 17 et de 22 ?",
          "a": "1",
          "o": [
            "1",
            "2",
            "11",
            "17"
          ],
          "e": "١٧ أولي وعوامله ١ و١٧؛ وعوامل ٢٢ هي ١، ٢، ١١، ٢٢؛ فالمشترك الوحيد ١.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs de 17 ?",
          "a": "1 et 17",
          "o": [
            "1 et 17",
            "1, 3 et 17",
            "1, 2 et 17",
            "1 seulement"
          ],
          "e": "١٧ عدد أولي، فعامله ١ و١٧ فقط.",
          "d": 0
        },
        {
          "q": "17 et 22 ont-ils un facteur commun autre que 1 ?",
          "a": "non, 1 est leur seul facteur commun",
          "o": [
            "non, 1 est leur seul facteur commun",
            "oui, 2",
            "oui, 11",
            "oui, 17"
          ],
          "e": "لا يوجد عامل مشترك بين ١٧ و٢٢ غير ١، فقاسمهما المشترك الأكبر هو ١.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 90 — items 4, 5 et 6 : calculer un P.G.C.D",
      "questions": [
        {
          "q": "Page 90, item 4 : quel est le P.G.C.D de 40 et de 50 ?",
          "a": "10",
          "o": [
            "10",
            "5",
            "20",
            "2"
          ],
          "e": "عوامل ٤٠: ١، ٢، ٤، ٥، ٨، ١٠، ٢٠، ٤٠؛ وعوامل ٥٠: ١، ٢، ٥، ١٠، ٢٥، ٥٠؛ فالأكبر المشترك ١٠.",
          "d": 0
        },
        {
          "q": "Page 90, item 5 : quel est le P.G.C.D de 10 et de 24 ?",
          "a": "2",
          "o": [
            "2",
            "10",
            "4",
            "1"
          ],
          "e": "عوامل ١٠: ١، ٢، ٥، ١٠؛ وعوامل ٢٤: ١، ٢، ٣، ٤، ٦، ٨، ١٢، ٢٤؛ فالأكبر المشترك ٢.",
          "d": 0
        },
        {
          "q": "Page 90, item 6 : quel est le P.G.C.D de 33 et de 11 ?",
          "a": "11",
          "o": [
            "11",
            "3",
            "1",
            "33"
          ],
          "e": "٣٣ = ٣ × ١١، فـ ١١ عامل للعددين، وهو الأكبر المشترك.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs communs à 40 et à 50 ?",
          "a": "1, 2, 5 et 10",
          "o": [
            "1, 2, 5 et 10",
            "1, 2 et 5",
            "1, 5 et 10",
            "1, 2, 4 et 10"
          ],
          "e": "المشتركة بين ٤٠ و٥٠ هي ١، ٢، ٥، ١٠.",
          "d": 0
        },
        {
          "q": "24 a-t-il 10 comme facteur ?",
          "a": "non, car 10 × 2 = 20",
          "o": [
            "non, car 10 × 2 = 20",
            "oui, car 24 est pair",
            "oui, car 10 × 3 = 30",
            "non, car 24 est impair"
          ],
          "e": "٢٤ لا ينتهي بـ ٠، فليس له العامل ١٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 89 — problème 1 : 36 filles et 27 garçons en groupes égaux",
      "questions": [
        {
          "q": "Page 89, problème 1 : quel est le plus grand nombre de groupes qu'on peut former avec 36 filles et 27 garçons ?",
          "a": "9 groupes",
          "o": [
            "9 groupes",
            "6 groupes",
            "3 groupes",
            "12 groupes"
          ],
          "e": "ق.م.أ (٣٦، ٢٧) = ٩، فـ ٩ مجموعات هي الأكبر.",
          "d": 0
        },
        {
          "q": "Page 89, problème 1 : combien de filles y a-t-il dans chaque groupe ?",
          "a": "4 filles",
          "o": [
            "4 filles",
            "3 filles",
            "9 filles",
            "6 filles"
          ],
          "e": "٣٦ ÷ ٩ = ٤ بنات في كل مجموعة.",
          "d": 0
        },
        {
          "q": "Page 89, problème 1 : combien de garçons y a-t-il dans chaque groupe ?",
          "a": "3 garçons",
          "o": [
            "3 garçons",
            "4 garçons",
            "9 garçons",
            "6 garçons"
          ],
          "e": "٢٧ ÷ ٩ = ٣ أولاد في كل مجموعة.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs communs à 36 et à 27 ?",
          "a": "1, 3 et 9",
          "o": [
            "1, 3 et 9",
            "1 et 3",
            "1, 3, 6 et 9",
            "1, 2, 3 et 9"
          ],
          "e": "عوامل ٣٦: ١، ٢، ٣، ٤، ٦، ٩، ١٢، ١٨، ٣٦؛ وعوامل ٢٧: ١، ٣، ٩، ٢٧؛ فالمشتركة ١، ٣، ٩.",
          "d": 0
        },
        {
          "q": "Combien font 36 ÷ 9 ?",
          "a": "4",
          "o": [
            "4",
            "3",
            "6",
            "9"
          ],
          "e": "٣٦ ÷ ٩ = ٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 90 — problème 2 : les paquets d'Amira",
      "questions": [
        {
          "q": "Page 90, problème 2 : Amira a 24 pommes et 36 sacs de bonbons. Quel est le plus grand nombre de paquets identiques qu'elle peut préparer ?",
          "a": "12 paquets",
          "o": [
            "12 paquets",
            "6 paquets",
            "24 paquets",
            "4 paquets"
          ],
          "e": "ق.م.أ (٢٤، ٣٦) = ١٢، فـ ١٢ حزمة هي الأكبر.",
          "d": 0
        },
        {
          "q": "Page 90, problème 2 : combien de pommes y a-t-il dans chaque paquet ?",
          "a": "2 pommes",
          "o": [
            "2 pommes",
            "3 pommes",
            "12 pommes",
            "4 pommes"
          ],
          "e": "٢٤ ÷ ١٢ = ٢ تفاحتين في كل حزمة.",
          "d": 0
        },
        {
          "q": "Page 90, problème 2 : combien de sacs de bonbons y a-t-il dans chaque paquet ?",
          "a": "3 sacs",
          "o": [
            "3 sacs",
            "2 sacs",
            "12 sacs",
            "6 sacs"
          ],
          "e": "٣٦ ÷ ١٢ = ٣ أكياس في كل حزمة.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs communs à 24 et à 36 ?",
          "a": "1, 2, 3, 4, 6 et 12",
          "o": [
            "1, 2, 3, 4, 6 et 12",
            "1, 2, 3 et 6",
            "1, 2, 4 et 12",
            "1, 3, 6 et 12"
          ],
          "e": "عوامل ٢٤: ١، ٢، ٣، ٤، ٦، ٨، ١٢، ٢٤؛ وعوامل ٣٦: ١، ٢، ٣، ٤، ٦، ٩، ١٢، ١٨، ٣٦؛ فالمشتركة ١، ٢، ٣، ٤، ٦، ١٢.",
          "d": 0
        },
        {
          "q": "Combien font 36 ÷ 12 ?",
          "a": "3",
          "o": [
            "3",
            "2",
            "4",
            "6"
          ],
          "e": "٣٦ ÷ ١٢ = ٣.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 90 — problème 3 : les compositions florales de Mohab",
      "questions": [
        {
          "q": "Page 90, problème 3 : Mohab a 7 roses et 14 marguerites. Quel est le plus grand nombre de compositions identiques qu'il peut faire ?",
          "a": "7 compositions",
          "o": [
            "7 compositions",
            "14 compositions",
            "2 compositions",
            "21 compositions"
          ],
          "e": "ق.م.أ (٧، ١٤) = ٧، فـ ٧ تكوينات هي الأكبر.",
          "d": 0
        },
        {
          "q": "Page 90, problème 3 : combien de roses y a-t-il dans chaque composition ?",
          "a": "1 rose",
          "o": [
            "1 rose",
            "2 roses",
            "7 roses",
            "14 roses"
          ],
          "e": "٧ ÷ ٧ = ١ وردة في كل تكوين.",
          "d": 0
        },
        {
          "q": "Page 90, problème 3 : combien de marguerites y a-t-il dans chaque composition ?",
          "a": "2 marguerites",
          "o": [
            "2 marguerites",
            "1 marguerite",
            "7 marguerites",
            "14 marguerites"
          ],
          "e": "١٤ ÷ ٧ = ٢ أقحوانة في كل تكوين.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 7 et de 14 ?",
          "a": "7",
          "o": [
            "7",
            "1",
            "2",
            "14"
          ],
          "e": "٧ عامل للعدد ١٤ (١٤ = ٧ × ٢)، وهو الأكبر المشترك.",
          "d": 0
        },
        {
          "q": "14 est-il un multiple de 7 ?",
          "a": "oui, car 7 × 2 = 14",
          "o": [
            "oui, car 7 × 2 = 14",
            "non, car 14 est pair",
            "oui, car 7 + 7 = 14 seulement",
            "non, car 14 n'est pas dans la table de 7"
          ],
          "e": "١٤ = ٧ × ٢، فهو مضاعف للعدد ٧.",
          "d": 0
        }
      ]
    },
    {
      "title": "Comprendre le facteur commun et le P.G.C.D",
      "questions": [
        {
          "q": "Qu'est-ce qu'un facteur commun à deux nombres ?",
          "a": "un nombre qui est facteur des deux nombres",
          "o": [
            "un nombre qui est facteur des deux nombres",
            "un nombre qui est plus grand que les deux",
            "la somme des deux nombres",
            "le produit des deux nombres"
          ],
          "e": "العامل المشترك يقسم العددين معًا بلا باقٍ، مثل ٦ لكل من ٣٦ و٤٢.",
          "d": 0
        },
        {
          "q": "Qu'est-ce que le P.G.C.D de deux nombres ?",
          "a": "le plus grand de leurs facteurs communs",
          "o": [
            "le plus grand de leurs facteurs communs",
            "le plus petit de leurs facteurs communs",
            "le produit des deux nombres",
            "la somme de leurs facteurs"
          ],
          "e": "ق.م.أ هو أكبر عدد يقسم العددين معًا.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 12 et de 18 ?",
          "a": "6",
          "o": [
            "6",
            "3",
            "2",
            "12"
          ],
          "e": "عوامل ١٢: ١، ٢، ٣، ٤، ٦، ١٢؛ وعوامل ١٨: ١، ٢، ٣، ٦، ٩، ١٨؛ فالأكبر المشترك ٦.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 8 et de 12 ?",
          "a": "4",
          "o": [
            "4",
            "2",
            "8",
            "12"
          ],
          "e": "عوامل ٨: ١، ٢، ٤، ٨؛ وعوامل ١٢: ١، ٢، ٣، ٤، ٦، ١٢؛ فالأكبر المشترك ٤.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 15 et de 25 ?",
          "a": "5",
          "o": [
            "5",
            "3",
            "15",
            "1"
          ],
          "e": "عوامل ١٥: ١، ٣، ٥، ١٥؛ وعوامل ٢٥: ١، ٥، ٢٥؛ فالأكبر المشترك ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Calculer d'autres P.G.C.D",
      "questions": [
        {
          "q": "Quel est le P.G.C.D de 16 et de 24 ?",
          "a": "8",
          "o": [
            "8",
            "4",
            "2",
            "16"
          ],
          "e": "عوامل ١٦: ١، ٢، ٤، ٨، ١٦؛ وعوامل ٢٤: ١، ٢، ٣، ٤، ٦، ٨، ١٢، ٢٤؛ فالأكبر المشترك ٨.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 45 et de 60 ?",
          "a": "15",
          "o": [
            "15",
            "5",
            "3",
            "45"
          ],
          "e": "عوامل ٤٥: ١، ٣، ٥، ٩، ١٥، ٤٥؛ وعوامل ٦٠: ١، ٢، ٣، ٤، ٥، ٦، ١٠، ١٢، ١٥، ٢٠، ٣٠، ٦٠؛ فالأكبر المشترك ١٥.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 14 et de 21 ?",
          "a": "7",
          "o": [
            "7",
            "2",
            "3",
            "14"
          ],
          "e": "عوامل ١٤: ١، ٢، ٧، ١٤؛ وعوامل ٢١: ١، ٣، ٧، ٢١؛ فالأكبر المشترك ٧.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 9 et de 27 ?",
          "a": "9",
          "o": [
            "9",
            "3",
            "1",
            "27"
          ],
          "e": "٢٧ = ٩ × ٣، فـ ٩ يقسم العددين وهو الأكبر المشترك.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 30 et de 45 ?",
          "a": "15",
          "o": [
            "15",
            "5",
            "3",
            "30"
          ],
          "e": "عوامل ٣٠: ١، ٢، ٣، ٥، ٦، ١٠، ١٥، ٣٠؛ وعوامل ٤٥: ١، ٣، ٥، ٩، ١٥، ٤٥؛ فالأكبر المشترك ١٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse sur le P.G.C.D",
      "questions": [
        {
          "q": "Si le P.G.C.D de deux nombres est 6, alors 6 est ...",
          "a": "un facteur commun et le plus grand des facteurs communs",
          "o": [
            "un facteur commun et le plus grand des facteurs communs",
            "le plus petit des facteurs communs",
            "un multiple des deux nombres",
            "toujours un nombre impair"
          ],
          "e": "ق.م.أ = ٦ يعني أن ٦ يقسم العددين ولا يوجد عامل مشترك أكبر منه.",
          "d": 0
        },
        {
          "q": "Le P.G.C.D de deux nombres peut-il être plus grand que le plus petit des deux nombres ?",
          "a": "non, il ne peut pas dépasser le plus petit des deux",
          "o": [
            "non, il ne peut pas dépasser le plus petit des deux",
            "oui, toujours",
            "oui, quand les deux nombres sont pairs",
            "oui, quand les deux nombres sont premiers"
          ],
          "e": "العامل المشترك لا يكون أكبر من العدد الذي يقسمه، فق.م.أ لا يتجاوز أصغر العددين.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 50 et de 100 ?",
          "a": "50",
          "o": [
            "50",
            "10",
            "25",
            "100"
          ],
          "e": "١٠٠ = ٥٠ × ٢، فـ ٥٠ يقسم العددين وهو الأكبر المشترك.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 24 et de 24 ?",
          "a": "24",
          "o": [
            "24",
            "12",
            "1",
            "48"
          ],
          "e": "عندما يتساوى العددان يكون قاسمهما المشترك الأكبر هو العدد نفسه.",
          "d": 0
        },
        {
          "q": "Le P.G.C.D de deux nombres est toujours au moins égal à ...",
          "a": "1",
          "o": [
            "1",
            "0",
            "2",
            "10"
          ],
          "e": "١ عامل لكل عدد، فالقاسم المشترك الأكبر لا يقل عن ١ أبدًا.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-6-4",
  "title": "Identification des multiples de nombres entiers",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة السادسة — الدرس الرابع «Identification des multiples de nombres entiers» (صفحتان ٩١ و٩٢). نعدّ بالقفز على خط الأعداد، ثم نحدّد مضاعفات الأعداد من ٢ إلى ٩، ونستعمل المضاعفات في مسألة أتوبيس طهاني.",
  "sections": [
    {
      "icon": "🔗",
      "h": "صفحة ٩١ — Accès « Sauter le comptage sur une droite numérique »",
      "html": "<p>خط أعداد من ٠ إلى ٣٠، ونقفز مرة كل ٢، ثم كل ٣، ثم كل ٤، ثم كل ٥، ثم كل ١٠.</p><p>القفز بـ ٢: ٠، ٢، ٤، ٦، ٨، ١٠، ١٢، ١٤، ١٦، ١٨، ٢٠، ٢٢، ٢٤، ٢٦، ٢٨، ٣٠.</p><p>القفز بـ ٣: ٠، ٣، ٦، ٩، ١٢، ١٥، ١٨، ٢١، ٢٤، ٢٧، ٣٠.</p><p>القفز بـ ٤: ٠، ٤، ٨، ١٢، ١٦، ٢٠، ٢٤، ٢٨.</p><p>القفز بـ ٥: ٠، ٥، ١٠، ١٥، ٢٠، ٢٥، ٣٠.</p><p>القفز بـ ١٠: ٠، ١٠، ٢٠، ٣٠.</p>"
    },
    {
      "icon": "🖍️",
      "h": "صفحة ٩٢ — Construis « Colorez les multiples »",
      "html": "<p>لوّن مضاعفات الأعداد ٢، ٣، ٤، ٥، ٦، ٧، ٨، ٩ على جدول المئات الذي يوزّعه المعلّم، ثم ابحث عن الأنماط: مضاعفات ٢ كلها زوجية، ومضاعفات ٥ تنتهي بـ ٠ أو ٥، ومضاعفات ١٠ تنتهي بـ ٠.</p>"
    },
    {
      "icon": "🚌",
      "h": "صفحة ٩٢ — Fais les liens « Écrire sur les mathématiques »",
      "html": "<p>الأتوبيس يقف كل ٤ كيلومترات، وطهاني تسكن على ١٨ كيلومترًا من المدرسة. المحطات هي ٤، ٨، ١٢، ١٦، ٢٠، و١٨ ليست من مضاعفات ٤، فتنزل عند ١٦ وتمشي ٢ كيلومتر.</p>"
    }
  ],
  "terms": [
    {
      "w": "un multiple",
      "m": "مضاعف"
    },
    {
      "w": "sauter le compte",
      "m": "يعدّ بالقفز"
    },
    {
      "w": "une droite numérique",
      "m": "خط الأعداد"
    },
    {
      "w": "colorier",
      "m": "يلوّن"
    },
    {
      "w": "un modèle",
      "m": "نمط"
    },
    {
      "w": "un tableau des centaines",
      "m": "جدول المئات"
    },
    {
      "w": "un arrêt de bus",
      "m": "محطة أتوبيس"
    },
    {
      "w": "pair",
      "m": "زوجي"
    },
    {
      "w": "impair",
      "m": "فردي"
    },
    {
      "w": "se terminer par",
      "m": "ينتهي بـ"
    }
  ],
  "levels": [
    {
      "title": "Page 91, item 1 — sauter le compte par 2",
      "questions": [
        {
          "q": "Page 91, item 1 : sur la droite numérique de 0 à 30, on saute de 2 en 2. Quel est le premier nombre atteint après 0 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "4",
            "0"
          ],
          "e": "نبدأ من ٠ ونقفز خطوتين، فيكون أول عدد بعد ٠ هو ٢.",
          "d": 0
        },
        {
          "q": "Page 91, item 1 : combien de nombres atteint-on en sautant de 2 en 2 de 0 à 30, en comptant 0 ?",
          "a": "16 nombres",
          "o": [
            "16 nombres",
            "15 nombres",
            "14 nombres",
            "30 nombres"
          ],
          "e": "من ٠ إلى ٣٠: ٠، ٢، ٤، ٦، ٨، ١٠، ١٢، ١٤، ١٦، ١٨، ٢٠، ٢٢، ٢٤، ٢٦، ٢٨، ٣٠ ← ١٦ عددًا.",
          "d": 0
        },
        {
          "q": "Page 91, item 1 : atteint-on le nombre 15 en sautant de 2 en 2 ?",
          "a": "non, car 15 est impair",
          "o": [
            "non, car 15 est impair",
            "oui, après 14",
            "oui, avant 16",
            "non, car 15 est plus grand que 10"
          ],
          "e": "كل الأعداد التي نصل إليها بالقفز بـ ٢ زوجية، و١٥ فردي فلا نصل إليه.",
          "d": 0
        },
        {
          "q": "Page 91, item 1 : quel est le dernier nombre atteint en sautant de 2 en 2 de 0 à 30 ?",
          "a": "30",
          "o": [
            "30",
            "28",
            "29",
            "32"
          ],
          "e": "٣٠ عدد زوجي، فهو آخر عدد نصل إليه على الخط قبل نهايته.",
          "d": 0
        },
        {
          "q": "30 est-il un multiple de 2 ?",
          "a": "oui, car 2 × 15 = 30",
          "o": [
            "oui, car 2 × 15 = 30",
            "non, car 30 est plus grand que 2",
            "oui, car 30 finit par 3",
            "non, car 30 est impair"
          ],
          "e": "٣٠ = ٢ × ١٥، فهو مضاعف للعدد ٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 91, item 2 — sauter le compte par 3",
      "questions": [
        {
          "q": "Page 91, item 2 : en sautant de 3 en 3 depuis 0, quel est le 4e nombre atteint (sans compter 0) ?",
          "a": "12",
          "o": [
            "12",
            "9",
            "15",
            "6"
          ],
          "e": "٣، ٦، ٩، ١٢ ← الرابع هو ١٢.",
          "d": 0
        },
        {
          "q": "Page 91, item 2 : atteint-on le nombre 20 en sautant de 3 en 3 ?",
          "a": "non, car 3 × 6 = 18 et 3 × 7 = 21",
          "o": [
            "non, car 3 × 6 = 18 et 3 × 7 = 21",
            "oui, après 18",
            "oui, avant 21",
            "non, car 20 est pair"
          ],
          "e": "مضاعفات ٣ حول ٢٠ هي ١٨ و٢١، فلا نصل إلى ٢٠.",
          "d": 0
        },
        {
          "q": "Page 91, item 2 : quel est le plus grand multiple de 3 inférieur ou égal à 30 ?",
          "a": "30",
          "o": [
            "30",
            "27",
            "29",
            "33"
          ],
          "e": "٣٠ = ٣ × ١٠، وهو أكبر مضاعف لـ ٣ على الخط.",
          "d": 0
        },
        {
          "q": "Page 91, item 2 : combien de multiples de 3 y a-t-il de 0 à 30, en comptant 0 ?",
          "a": "11 multiples",
          "o": [
            "11 multiples",
            "10 multiples",
            "9 multiples",
            "30 multiples"
          ],
          "e": "٠، ٣، ٦، ٩، ١٢، ١٥، ١٨، ٢١، ٢٤، ٢٧، ٣٠ ← ١١ مضاعفًا.",
          "d": 0
        },
        {
          "q": "27 est-il un multiple de 3 ?",
          "a": "oui, car 3 × 9 = 27",
          "o": [
            "oui, car 3 × 9 = 27",
            "non, car 27 est impair",
            "oui, car 2 + 7 = 9",
            "non, car 27 n'est pas dans la table de 3"
          ],
          "e": "٢٧ = ٣ × ٩، فهو مضاعف للعدد ٣.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 91, items 3 et 4 — sauter le compte par 4 et par 5",
      "questions": [
        {
          "q": "Page 91, item 3 : quel est le plus grand multiple de 4 inférieur ou égal à 30 ?",
          "a": "28",
          "o": [
            "28",
            "30",
            "24",
            "32"
          ],
          "e": "مضاعفات ٤ حتى ٣٠: ٠، ٤، ٨، ١٢، ١٦، ٢٠، ٢٤، ٢٨ ← الأكبر ٢٨.",
          "d": 0
        },
        {
          "q": "Page 91, item 3 : atteint-on 22 en sautant de 4 en 4 ?",
          "a": "non, car 4 × 5 = 20 et 4 × 6 = 24",
          "o": [
            "non, car 4 × 5 = 20 et 4 × 6 = 24",
            "oui, après 20",
            "oui, avant 24",
            "non, car 22 est pair"
          ],
          "e": "مضاعفات ٤ حول ٢٢ هي ٢٠ و٢٤، فلا نصل إلى ٢٢.",
          "d": 0
        },
        {
          "q": "Page 91, item 4 : quel est le plus grand multiple de 5 inférieur ou égal à 30 ?",
          "a": "30",
          "o": [
            "30",
            "25",
            "29",
            "35"
          ],
          "e": "٣٠ = ٥ × ٦، وهو أكبر مضاعف لـ ٥ على الخط.",
          "d": 0
        },
        {
          "q": "Page 91, item 4 : combien de multiples de 5 y a-t-il de 0 à 30, en comptant 0 ?",
          "a": "7 multiples",
          "o": [
            "7 multiples",
            "6 multiples",
            "5 multiples",
            "30 multiples"
          ],
          "e": "٠، ٥، ١٠، ١٥، ٢٠، ٢٥، ٣٠ ← ٧ مضاعفات.",
          "d": 0
        },
        {
          "q": "25 est-il un multiple de 5 ?",
          "a": "oui, car 5 × 5 = 25",
          "o": [
            "oui, car 5 × 5 = 25",
            "non, car 25 est impair",
            "oui, car 2 + 5 = 7",
            "non, car 25 finit par 2"
          ],
          "e": "٢٥ = ٥ × ٥، فهو مضاعف للعدد ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 91, item 5 — sauter le compte par 10",
      "questions": [
        {
          "q": "Page 91, item 5 : quels sont les multiples de 10 de 0 à 30 ?",
          "a": "0, 10, 20 et 30",
          "o": [
            "0, 10, 20 et 30",
            "10, 20 et 30 seulement",
            "0, 5, 10, 15, 20, 25 et 30",
            "10 et 20 seulement"
          ],
          "e": "بالقفز بـ ١٠ من ٠ على خط ينتهي عند ٣٠ نصل إلى ٠، ١٠، ٢٠، ٣٠.",
          "d": 0
        },
        {
          "q": "Page 91, item 5 : 30 est le ... multiple de 10 (sans compter 0).",
          "a": "3e",
          "o": [
            "3e",
            "2e",
            "4e",
            "10e"
          ],
          "e": "١٠ هو الأول، ٢٠ الثاني، ٣٠ الثالث.",
          "d": 0
        },
        {
          "q": "Par quel chiffre se termine tout multiple de 10 ?",
          "a": "0",
          "o": [
            "0",
            "5",
            "1",
            "2"
          ],
          "e": "كل مضاعف للعدد ١٠ ينتهي بالرقم ٠، مثل ١٠ و٢٠ و٣٠.",
          "d": 0
        },
        {
          "q": "45 est-il un multiple de 10 ?",
          "a": "non, car 45 ne se termine pas par 0",
          "o": [
            "non, car 45 ne se termine pas par 0",
            "oui, car 45 est impair",
            "oui, car 4 + 5 = 9",
            "non, car 45 est plus grand que 30"
          ],
          "e": "مضاعفات ١٠ تنتهي بـ ٠، و٤٥ ينتهي بـ ٥ فليس مضاعفًا لـ ١٠.",
          "d": 0
        },
        {
          "q": "Quel multiple de 10 vient juste après 20 ?",
          "a": "30",
          "o": [
            "30",
            "25",
            "21",
            "40"
          ],
          "e": "بعد ٢٠ يأتي ٣٠ في مضاعفات ١٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 92 — colorier les multiples de 2, 3, 4 et 5",
      "questions": [
        {
          "q": "Page 92, item 1 : lequel de ces nombres est un multiple de 2 ?",
          "a": "24",
          "o": [
            "24",
            "35",
            "57",
            "41"
          ],
          "e": "٢٤ ينتهي بـ ٤ فهو زوجي ومضاعف لـ ٢ (٢٤ = ٢ × ١٢).",
          "d": 0
        },
        {
          "q": "Page 92, item 2 : lequel de ces nombres est un multiple de 3 ?",
          "a": "45",
          "o": [
            "45",
            "34",
            "52",
            "61"
          ],
          "e": "٤ + ٥ = ٩ وقابل للقسمة على ٣، و٤٥ = ٣ × ١٥.",
          "d": 0
        },
        {
          "q": "Page 92, item 3 : lequel de ces nombres est un multiple de 4 ?",
          "a": "36",
          "o": [
            "36",
            "42",
            "50",
            "62"
          ],
          "e": "٣٦ = ٤ × ٩، فهو مضاعف لـ ٤.",
          "d": 0
        },
        {
          "q": "Page 92, item 4 : lequel de ces nombres est un multiple de 5 ?",
          "a": "45",
          "o": [
            "45",
            "52",
            "63",
            "74"
          ],
          "e": "٤٥ ينتهي بـ ٥، فهو مضاعف لـ ٥ (٤٥ = ٥ × ٩).",
          "d": 0
        },
        {
          "q": "Page 92 : lequel de ces nombres est un multiple de 9 ?",
          "a": "63",
          "o": [
            "63",
            "52",
            "44",
            "35"
          ],
          "e": "٦ + ٣ = ٩، و٦٣ = ٩ × ٧، فهو مضاعف لـ ٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 92 — colorier les multiples de 6, 7, 8 et 9",
      "questions": [
        {
          "q": "Page 92, item 5 : lequel de ces nombres est un multiple de 6 ?",
          "a": "42",
          "o": [
            "42",
            "52",
            "64",
            "75"
          ],
          "e": "٤٢ = ٦ × ٧، فهو مضاعف لـ ٦.",
          "d": 0
        },
        {
          "q": "Page 92, item 6 : lequel de ces nombres est un multiple de 7 ?",
          "a": "56",
          "o": [
            "56",
            "52",
            "64",
            "45"
          ],
          "e": "٥٦ = ٧ × ٨، فهو مضاعف لـ ٧.",
          "d": 0
        },
        {
          "q": "Page 92, item 7 : lequel de ces nombres est un multiple de 8 ?",
          "a": "72",
          "o": [
            "72",
            "76",
            "68",
            "54"
          ],
          "e": "٧٢ = ٨ × ٩، فهو مضاعف لـ ٨.",
          "d": 0
        },
        {
          "q": "Page 92, item 8 : lequel de ces nombres est un multiple de 9 ?",
          "a": "81",
          "o": [
            "81",
            "79",
            "88",
            "92"
          ],
          "e": "٨ + ١ = ٩، و٨١ = ٩ × ٩، فهو مضاعف لـ ٩.",
          "d": 0
        },
        {
          "q": "Page 92 : lequel de ces nombres est à la fois un multiple de 6 et de 7 ?",
          "a": "42",
          "o": [
            "42",
            "48",
            "56",
            "36"
          ],
          "e": "٤٢ = ٦ × ٧، فهو مضاعف للعددين معًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 92 — Trouvez les modèles",
      "questions": [
        {
          "q": "Page 92, Trouvez les modèles : tous les multiples de 2 sont ...",
          "a": "des nombres pairs",
          "o": [
            "des nombres pairs",
            "des nombres impairs",
            "des nombres qui finissent par 0",
            "des nombres plus grands que 10"
          ],
          "e": "مضاعفات ٢ هي ٢، ٤، ٦، ٨... وكلها أعداد زوجية.",
          "d": 0
        },
        {
          "q": "Page 92, Trouvez les modèles : tout multiple de 5 se termine par ...",
          "a": "0 ou 5",
          "o": [
            "0 ou 5",
            "0 seulement",
            "5 seulement",
            "un chiffre pair"
          ],
          "e": "٥، ١٠، ١٥، ٢٠... تنتهي بـ ٥ أو ٠.",
          "d": 0
        },
        {
          "q": "Page 92, Trouvez les modèles : tout multiple de 10 se termine par ...",
          "a": "0",
          "o": [
            "0",
            "5",
            "1",
            "un chiffre pair"
          ],
          "e": "١٠، ٢٠، ٣٠... كلها تنتهي بالرقم ٠.",
          "d": 0
        },
        {
          "q": "Un multiple de 2 est-il toujours aussi un multiple de 4 ?",
          "a": "non, par exemple 6",
          "o": [
            "non, par exemple 6",
            "oui, toujours",
            "oui, quand il est plus grand que 10",
            "non, sauf 8"
          ],
          "e": "٦ مضاعف لـ ٢ لكنه ليس مضاعفًا لـ ٤.",
          "d": 0
        },
        {
          "q": "Tout multiple de 10 est-il aussi un multiple de 5 ?",
          "a": "oui, car 10 = 5 × 2",
          "o": [
            "oui, car 10 = 5 × 2",
            "non, par exemple 20",
            "oui, seulement jusqu'à 50",
            "non, car 10 est pair"
          ],
          "e": "١٠ نفسه مضاعف لـ ٥، وأي مضاعف لـ ١٠ هو ١٠ × عدد = ٥ × (٢ × العدد)، فهو مضاعف لـ ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 92 — Fais les liens : le bus de Tahani",
      "questions": [
        {
          "q": "Page 92, Fais les liens : le bus s'arrête tous les 4 kilomètres. Quels sont les arrêts entre 0 et 20 kilomètres ?",
          "a": "4, 8, 12, 16 et 20 km",
          "o": [
            "4, 8, 12, 16 et 20 km",
            "4, 8, 12 et 16 km",
            "2, 4, 6, 8 et 10 km",
            "4, 9, 14 et 19 km"
          ],
          "e": "نقفز ٤ في كل مرة: ٤، ٨، ١٢، ١٦، ٢٠.",
          "d": 0
        },
        {
          "q": "Page 92, Fais les liens : Tahani habite à 18 km de l'école. Quel est le dernier arrêt du bus avant sa maison ?",
          "a": "16 km",
          "o": [
            "16 km",
            "20 km",
            "18 km",
            "12 km"
          ],
          "e": "المحطات ٤، ٨، ١٢، ١٦، ٢٠؛ وآخر محطة قبل ١٨ هي ١٦ كم.",
          "d": 0
        },
        {
          "q": "Page 92, Fais les liens : quelle distance Tahani doit-elle marcher de l'arrêt jusqu'à sa maison ?",
          "a": "2 km",
          "o": [
            "2 km",
            "4 km",
            "1 km",
            "18 km"
          ],
          "e": "١٨ − ١٦ = ٢، فتمشي كيلومترين.",
          "d": 0
        },
        {
          "q": "18 est-il un multiple de 4 ?",
          "a": "non, car 4 × 4 = 16 et 4 × 5 = 20",
          "o": [
            "non, car 4 × 4 = 16 et 4 × 5 = 20",
            "oui, car 18 est pair",
            "oui, car 18 = 4 × 4,5",
            "non, car 18 est impair"
          ],
          "e": "١٨ يقع بين ١٦ و٢٠، فليس مضاعفًا لـ ٤.",
          "d": 0
        },
        {
          "q": "Page 92, Fais les liens : combien font 18 − 16 ?",
          "a": "2",
          "o": [
            "2",
            "4",
            "16",
            "34"
          ],
          "e": "١٨ − ١٦ = ٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Révision : reconnaître un multiple",
      "questions": [
        {
          "q": "48 est-il un multiple de 6 ?",
          "a": "oui, car 6 × 8 = 48",
          "o": [
            "oui, car 6 × 8 = 48",
            "non, car 48 est pair",
            "oui, car 4 + 8 = 12",
            "non, car 48 n'est pas dans la table de 6"
          ],
          "e": "٤٨ = ٦ × ٨، فهو مضاعف لـ ٦.",
          "d": 0
        },
        {
          "q": "54 est-il un multiple de 7 ?",
          "a": "non, car 7 × 7 = 49 et 7 × 8 = 56",
          "o": [
            "non, car 7 × 7 = 49 et 7 × 8 = 56",
            "oui, car 5 + 4 = 9",
            "oui, car 54 est pair",
            "non, car 54 est plus grand que 50"
          ],
          "e": "٥٤ يقع بين ٤٩ و٥٦، فليس مضاعفًا لـ ٧.",
          "d": 0
        },
        {
          "q": "64 est-il un multiple de 8 ?",
          "a": "oui, car 8 × 8 = 64",
          "o": [
            "oui, car 8 × 8 = 64",
            "non, car 64 est pair",
            "oui, car 6 + 4 = 10",
            "non, car 64 est plus grand que 8"
          ],
          "e": "٦٤ = ٨ × ٨، فهو مضاعف لـ ٨.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit multiple de 9 supérieur à 50 ?",
          "a": "54",
          "o": [
            "54",
            "51",
            "56",
            "45"
          ],
          "e": "٩ × ٥ = ٤٥ و٩ × ٦ = ٥٤، فأصغر مضاعف أكبر من ٥٠ هو ٥٤.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit multiple de 7 supérieur à 30 ?",
          "a": "35",
          "o": [
            "35",
            "32",
            "28",
            "42"
          ],
          "e": "٧ × ٤ = ٢٨ و٧ × ٥ = ٣٥، فأصغر مضاعف أكبر من ٣٠ هو ٣٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse sur les multiples",
      "questions": [
        {
          "q": "Qu'est-ce qu'un multiple d'un nombre ?",
          "a": "le résultat du produit de ce nombre par un nombre entier",
          "o": [
            "le résultat du produit de ce nombre par un nombre entier",
            "un nombre qui divise ce nombre",
            "la moitié de ce nombre",
            "la somme de ce nombre avec lui-même une seule fois"
          ],
          "e": "مضاعفات ٤ مثلًا هي ٤ × ١، ٤ × ٢، ٤ × ٣... أي حاصل ضرب العدد في عدد صحيح.",
          "d": 0
        },
        {
          "q": "0 est-il un multiple de 5 ?",
          "a": "oui, car 5 × 0 = 0",
          "o": [
            "oui, car 5 × 0 = 0",
            "non, car 0 n'est pas un nombre",
            "oui, car 0 se termine par 0",
            "non, car 0 est plus petit que 5"
          ],
          "e": "٠ = ٥ × ٠، فهو مضاعف لكل عدد.",
          "d": 0
        },
        {
          "q": "Le plus petit multiple non nul de 8 est ...",
          "a": "8",
          "o": [
            "8",
            "0",
            "16",
            "4"
          ],
          "e": "٨ × ١ = ٨، فهو أصغر مضاعف غير صفري للعدد ٨.",
          "d": 0
        },
        {
          "q": "Combien y a-t-il de multiples de 2 entre 1 et 10 ?",
          "a": "5 multiples",
          "o": [
            "5 multiples",
            "4 multiples",
            "10 multiples",
            "6 multiples"
          ],
          "e": "٢، ٤، ٦، ٨، ١٠ ← خمسة مضاعفات.",
          "d": 0
        },
        {
          "q": "Lequel de ces nombres n'est pas un multiple de 3 ?",
          "a": "64",
          "o": [
            "64",
            "39",
            "51",
            "72"
          ],
          "e": "٦٤: ٦ + ٤ = ١٠ و١٠ غير قابل للقسمة على ٣، فـ ٦٤ ليس مضاعفًا لـ ٣.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-6-5",
  "title": "Multiples communs",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة السادسة — الدرس الخامس «Multiples communs» (صفحتان ٩٣ و٩٤). نبحث عن المضاعفات المشتركة بين عددين: محطات أتوبيس على خط واحد، ثم بطاقات «Commun multiple de» وأول مضاعفين مشتركين لكل زوج.",
  "sections": [
    {
      "icon": "🚏",
      "h": "صفحة ٩٣ — Accès « Les arrêts de bus ici »",
      "html": "<p>على خط من ٠ إلى ٣٠: الأتوبيس ١ يقف كل ٣ كم ← ٣، ٦، ٩، ١٢، ١٥، ١٨، ٢١، ٢٤، ٢٧، ٣٠. الأتوبيس ٢ كل ٥ كم ← ٥، ١٠، ١٥، ٢٠، ٢٥، ٣٠. الأتوبيس ٣ كل ٩ كم ← ٩، ١٨، ٢٧.</p><p>المحطات المشتركة بين ١ و٢ هي ١٥ و٣٠، وبين ١ و٣ هي ٩ و١٨ و٢٧، ولا محطة مشتركة بين ٢ و٣ على هذا الخط لأن أول مضاعف مشترك لهما هو ٤٥.</p>"
    },
    {
      "icon": "🎴",
      "h": "صفحة ٩٣ — Construis « La multiplication »",
      "html": "<p>لعبة بطاقات مع زميل: يكتب كل واحد ١٠ مضاعفات لعدده ثم يقارن مع زميله ليجد المضاعفات المشتركة (نشاط صفّي بلا أعداد مطبوعة).</p>"
    },
    {
      "icon": "🧩",
      "h": "صفحة ٩٤ — « Commun multiple de » و« Voir les similarités »",
      "html": "<p>البطاقات: ٥ و٢ ← ١٠؛ ٣ و٤ ← ١٢؛ ٨ و٢ ← ٨؛ ٩ و٣ ← ٩؛ ٢ و٦ ← ٦؛ ١ و٩ ← ٩؛ ٤ و٥ ← ٢٠؛ ٨ و٤ ← ٨؛ ٥ و٣ ← ١٥.</p><p>أول مضاعفين مشتركين: ٥ و٧ ← ٣٥ و٧٠؛ ٦ و٩ ← ١٨ و٣٦؛ ٦ و٨ ← ٢٤ و٤٨؛ ٤ و٧ ← ٢٨ و٥٦.</p>"
    }
  ],
  "terms": [
    {
      "w": "un multiple commun",
      "m": "مضاعف مشترك"
    },
    {
      "w": "le plus petit commun multiple",
      "m": "أصغر مضاعف مشترك"
    },
    {
      "w": "un arrêt",
      "m": "محطة / موقف"
    },
    {
      "w": "un bus",
      "m": "أتوبيس"
    },
    {
      "w": "tous les ... kilomètres",
      "m": "كل ... كيلومتر"
    },
    {
      "w": "une ligne numérique",
      "m": "خط الأعداد"
    },
    {
      "w": "lister",
      "m": "يسرد"
    },
    {
      "w": "une paire de nombres",
      "m": "زوج من الأعداد"
    },
    {
      "w": "commun",
      "m": "مشترك"
    },
    {
      "w": "le premier",
      "m": "الأول"
    }
  ],
  "levels": [
    {
      "title": "Page 93 — les arrêts du bus 1 et du bus 2",
      "questions": [
        {
          "q": "Page 93 : le bus 1 s'arrête tous les 3 kilomètres. Où s'arrête-t-il entre 0 et 30 km ?",
          "a": "3, 6, 9, 12, 15, 18, 21, 24, 27 et 30 km",
          "o": [
            "3, 6, 9, 12, 15, 18, 21, 24, 27 et 30 km",
            "3, 6, 9, 12 et 15 km",
            "2, 4, 6, 8 et 10 km",
            "3, 13, 23 et 30 km"
          ],
          "e": "نقفز ٣ في كل مرة من ٠ إلى ٣٠: ٣، ٦، ٩، ١٢، ١٥، ١٨، ٢١، ٢٤، ٢٧، ٣٠.",
          "d": 0
        },
        {
          "q": "Page 93 : le bus 2 s'arrête tous les 5 kilomètres. Où s'arrête-t-il entre 0 et 30 km ?",
          "a": "5, 10, 15, 20, 25 et 30 km",
          "o": [
            "5, 10, 15, 20, 25 et 30 km",
            "5, 10 et 15 km",
            "5, 15 et 25 km",
            "5, 10, 15, 20 et 25 km"
          ],
          "e": "نقفز ٥ في كل مرة: ٥، ١٠، ١٥، ٢٠، ٢٥، ٣٠.",
          "d": 0
        },
        {
          "q": "Page 93 : quel est le premier arrêt commun au bus 1 et au bus 2 ?",
          "a": "15 km",
          "o": [
            "15 km",
            "10 km",
            "30 km",
            "3 km"
          ],
          "e": "١٥ هو أول عدد يقبل القسمة على ٣ وعلى ٥ معًا.",
          "d": 0
        },
        {
          "q": "Page 93 : quel autre arrêt est commun au bus 1 et au bus 2 sur la ligne de 0 à 30 km ?",
          "a": "30 km",
          "o": [
            "30 km",
            "25 km",
            "20 km",
            "27 km"
          ],
          "e": "٣٠ = ٣ × ١٠ = ٥ × ٦، فهو مضاعف مشترك آخر للعددين.",
          "d": 0
        },
        {
          "q": "20 est-il un arrêt du bus 1 ?",
          "a": "non, car 3 × 6 = 18 et 3 × 7 = 21",
          "o": [
            "non, car 3 × 6 = 18 et 3 × 7 = 21",
            "oui, car 20 est pair",
            "oui, car 20 est un arrêt du bus 2",
            "non, car 20 est plus grand que 15"
          ],
          "e": "مضاعفات ٣ حول ٢٠ هي ١٨ و٢١، فالأتوبيس ١ لا يقف عند ٢٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 93 — les arrêts du bus 3",
      "questions": [
        {
          "q": "Page 93 : le bus 3 s'arrête tous les 9 kilomètres. Où s'arrête-t-il entre 0 et 30 km ?",
          "a": "9, 18 et 27 km",
          "o": [
            "9, 18 et 27 km",
            "9 et 18 km",
            "9, 19 et 29 km",
            "9, 12, 15 et 18 km"
          ],
          "e": "٩، ١٨، ٢٧ هي مضاعفات ٩ التي لا تتجاوز ٣٠.",
          "d": 0
        },
        {
          "q": "Page 93 : quels arrêts sont communs au bus 1 (tous les 3 km) et au bus 3 (tous les 9 km) ?",
          "a": "9, 18 et 27 km",
          "o": [
            "9, 18 et 27 km",
            "9 seulement",
            "3, 6 et 9 km",
            "aucun"
          ],
          "e": "كل مضاعف لـ ٩ هو أيضًا مضاعف لـ ٣، فالمحطات الثلاث مشتركة.",
          "d": 0
        },
        {
          "q": "Page 93 : y a-t-il un arrêt commun au bus 2 (tous les 5 km) et au bus 3 (tous les 9 km) entre 0 et 30 km ?",
          "a": "aucun, le premier serait 45 km",
          "o": [
            "aucun, le premier serait 45 km",
            "oui, 30 km",
            "oui, 15 km",
            "oui, 27 km"
          ],
          "e": "المضاعفات المشتركة لـ ٥ و٩ هي ٤٥، ٩٠... وكلها أكبر من ٣٠، فلا محطة مشتركة على هذا الخط.",
          "d": 0
        },
        {
          "q": "27 est-il un arrêt du bus 3 ?",
          "a": "oui, car 9 × 3 = 27",
          "o": [
            "oui, car 9 × 3 = 27",
            "non, car 27 est impair",
            "oui, car 2 + 7 = 9",
            "non, car 27 n'est pas dans la table de 9"
          ],
          "e": "٢٧ = ٩ × ٣، فهو مضاعف لـ ٩ ومحطة للأتوبيس ٣.",
          "d": 0
        },
        {
          "q": "Page 93 : combien d'arrêts fait le bus 1 entre 0 et 30 km, sans compter le départ 0 ?",
          "a": "10 arrêts",
          "o": [
            "10 arrêts",
            "9 arrêts",
            "30 arrêts",
            "6 arrêts"
          ],
          "e": "٣، ٦، ٩، ١٢، ١٥، ١٨، ٢١، ٢٤، ٢٧، ٣٠ ← ١٠ محطات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — cartes 1 à 3 : commun multiple de",
      "questions": [
        {
          "q": "Page 94, carte 1 : quel est le plus petit commun multiple de 5 et de 2 ?",
          "a": "10",
          "o": [
            "10",
            "7",
            "5",
            "20"
          ],
          "e": "١٠ = ٥ × ٢، وهو أصغر عدد يقبل القسمة على ٥ و٢ معًا.",
          "d": 0
        },
        {
          "q": "Page 94, carte 2 : quel est le plus petit commun multiple de 3 et de 4 ?",
          "a": "12",
          "o": [
            "12",
            "7",
            "6",
            "24"
          ],
          "e": "١٢ = ٣ × ٤، وهو أصغر مضاعف مشترك للعددين.",
          "d": 0
        },
        {
          "q": "Page 94, carte 3 : quel est le plus petit commun multiple de 8 et de 2 ?",
          "a": "8",
          "o": [
            "8",
            "16",
            "10",
            "4"
          ],
          "e": "٨ نفسه مضاعف لـ ٢ (٨ = ٢ × ٤)، فأصغر مضاعف مشترك هو ٨.",
          "d": 0
        },
        {
          "q": "20 est-il un commun multiple de 5 et de 2 ?",
          "a": "oui, car 20 = 5 × 4 = 2 × 10",
          "o": [
            "oui, car 20 = 5 × 4 = 2 × 10",
            "non, car 20 est plus grand que 10",
            "oui, car 20 est impair",
            "non, car 20 n'est pas dans la table de 5"
          ],
          "e": "٢٠ يقبل القسمة على ٥ وعلى ٢، فهو مضاعف مشترك لهما.",
          "d": 0
        },
        {
          "q": "12 est-il un commun multiple de 3 et de 4 ?",
          "a": "oui, car 12 = 3 × 4",
          "o": [
            "oui, car 12 = 3 × 4",
            "non, car 12 est pair",
            "oui, car 1 + 2 = 3",
            "non, car 12 n'est pas dans la table de 4"
          ],
          "e": "١٢ = ٣ × ٤، فهو مضاعف للعددين معًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — cartes 4 à 6 : commun multiple de",
      "questions": [
        {
          "q": "Page 94, carte 4 : quel est le plus petit commun multiple de 9 et de 3 ?",
          "a": "9",
          "o": [
            "9",
            "27",
            "12",
            "3"
          ],
          "e": "٩ = ٣ × ٣، فأصغر مضاعف مشترك هو ٩.",
          "d": 0
        },
        {
          "q": "Page 94, carte 5 : quel est le plus petit commun multiple de 2 et de 6 ?",
          "a": "6",
          "o": [
            "6",
            "12",
            "8",
            "2"
          ],
          "e": "٦ = ٢ × ٣، فأصغر مضاعف مشترك هو ٦.",
          "d": 0
        },
        {
          "q": "Page 94, carte 6 : quel est le plus petit commun multiple de 1 et de 9 ?",
          "a": "9",
          "o": [
            "9",
            "1",
            "18",
            "10"
          ],
          "e": "كل عدد مضاعف لـ ١، فأصغر مضاعف مشترك بين ١ و٩ هو ٩.",
          "d": 0
        },
        {
          "q": "18 est-il un commun multiple de 9 et de 3 ?",
          "a": "oui, car 18 = 9 × 2 = 3 × 6",
          "o": [
            "oui, car 18 = 9 × 2 = 3 × 6",
            "non, car 18 est plus grand que 9",
            "oui, car 1 + 8 = 9",
            "non, car 18 n'est pas dans la table de 9"
          ],
          "e": "١٨ يقبل القسمة على ٩ وعلى ٣، فهو مضاعف مشترك.",
          "d": 0
        },
        {
          "q": "Tous les multiples de 6 sont-ils aussi des multiples de 2 ?",
          "a": "oui, car 6 = 2 × 3",
          "o": [
            "oui, car 6 = 2 × 3",
            "non, par exemple 12",
            "oui, seulement jusqu'à 30",
            "non, car 6 est pair"
          ],
          "e": "٦ = ٢ × ٣، فأي مضاعف لـ ٦ هو ٦ × عدد = ٢ × (٣ × العدد)، فهو مضاعف لـ ٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — cartes 7 à 9 : commun multiple de",
      "questions": [
        {
          "q": "Page 94, carte 7 : quel est le plus petit commun multiple de 4 et de 5 ?",
          "a": "20",
          "o": [
            "20",
            "9",
            "10",
            "40"
          ],
          "e": "٢٠ = ٤ × ٥، وهو أصغر مضاعف مشترك للعددين.",
          "d": 0
        },
        {
          "q": "Page 94, carte 8 : quel est le plus petit commun multiple de 8 et de 4 ?",
          "a": "8",
          "o": [
            "8",
            "16",
            "12",
            "4"
          ],
          "e": "٨ = ٤ × ٢، فأصغر مضاعف مشترك هو ٨.",
          "d": 0
        },
        {
          "q": "Page 94, carte 9 : quel est le plus petit commun multiple de 5 et de 3 ?",
          "a": "15",
          "o": [
            "15",
            "8",
            "10",
            "30"
          ],
          "e": "١٥ = ٥ × ٣، وهو أصغر مضاعف مشترك للعددين.",
          "d": 0
        },
        {
          "q": "40 est-il un commun multiple de 4 et de 5 ?",
          "a": "oui, car 40 = 4 × 10 = 5 × 8",
          "o": [
            "oui, car 40 = 4 × 10 = 5 × 8",
            "non, car 40 est plus grand que 20",
            "oui, car 4 + 0 = 4",
            "non, car 40 n'est pas dans la table de 5"
          ],
          "e": "٤٠ يقبل القسمة على ٤ وعلى ٥، فهو مضاعف مشترك لهما.",
          "d": 0
        },
        {
          "q": "Tous les multiples de 8 sont-ils aussi des multiples de 4 ?",
          "a": "oui, car 8 = 4 × 2",
          "o": [
            "oui, car 8 = 4 × 2",
            "non, par exemple 16",
            "oui, seulement jusqu'à 40",
            "non, car 8 est pair"
          ],
          "e": "٨ = ٤ × ٢، فأي مضاعف لـ ٨ هو مضاعف لـ ٤ أيضًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — Voir les similarités : les couples 5 et 7",
      "questions": [
        {
          "q": "Page 94, item 1 : quel est le premier commun multiple de 5 et de 7 ?",
          "a": "35",
          "o": [
            "35",
            "12",
            "30",
            "70"
          ],
          "e": "مضاعفات ٥: ٥، ١٠، ١٥، ٢٠، ٢٥، ٣٠، ٣٥؛ ومضاعفات ٧: ٧، ١٤، ٢١، ٢٨، ٣٥؛ فأول مشترك ٣٥.",
          "d": 0
        },
        {
          "q": "Page 94, item 1 : quel est le deuxième commun multiple de 5 et de 7 ?",
          "a": "70",
          "o": [
            "70",
            "42",
            "45",
            "35"
          ],
          "e": "بعد ٣٥ يأتي ٧٠ = ٥ × ١٤ = ٧ × ١٠.",
          "d": 0
        },
        {
          "q": "Combien font 5 × 7 ?",
          "a": "35",
          "o": [
            "35",
            "12",
            "30",
            "57"
          ],
          "e": "٥ × ٧ = ٣٥.",
          "d": 0
        },
        {
          "q": "21 est-il un commun multiple de 5 et de 7 ?",
          "a": "non, car 21 n'est pas un multiple de 5",
          "o": [
            "non, car 21 n'est pas un multiple de 5",
            "oui, car 21 = 3 × 7",
            "oui, car 2 + 1 = 3",
            "non, car 21 est impair"
          ],
          "e": "٢١ = ٧ × ٣ فهو مضاعف لـ ٧، لكنه لا ينتهي بـ ٠ أو ٥ فليس مضاعفًا لـ ٥.",
          "d": 0
        },
        {
          "q": "Page 94, item 1 : quels sont les multiples de 7 jusqu'à 35 ?",
          "a": "7, 14, 21, 28 et 35",
          "o": [
            "7, 14, 21, 28 et 35",
            "7, 14, 21 et 28",
            "7, 17, 27 et 37",
            "7, 21 et 35"
          ],
          "e": "نقفز ٧ في كل مرة: ٧، ١٤، ٢١، ٢٨، ٣٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — Voir les similarités : les couples 6 et 9",
      "questions": [
        {
          "q": "Page 94, item 2 : quel est le premier commun multiple de 6 et de 9 ?",
          "a": "18",
          "o": [
            "18",
            "15",
            "36",
            "12"
          ],
          "e": "مضاعفات ٦: ٦، ١٢، ١٨؛ ومضاعفات ٩: ٩، ١٨؛ فأول مشترك ١٨.",
          "d": 0
        },
        {
          "q": "Page 94, item 2 : quel est le deuxième commun multiple de 6 et de 9 ?",
          "a": "36",
          "o": [
            "36",
            "27",
            "30",
            "18"
          ],
          "e": "بعد ١٨ يأتي ٣٦ = ٦ × ٦ = ٩ × ٤.",
          "d": 0
        },
        {
          "q": "27 est-il un commun multiple de 6 et de 9 ?",
          "a": "non, car 27 n'est pas un multiple de 6",
          "o": [
            "non, car 27 n'est pas un multiple de 6",
            "oui, car 27 = 9 × 3",
            "oui, car 2 + 7 = 9",
            "non, car 27 est impair"
          ],
          "e": "٢٧ = ٩ × ٣ فهو مضاعف لـ ٩، لكن ٢٧ فردي فليس مضاعفًا لـ ٦.",
          "d": 0
        },
        {
          "q": "Quel multiple de 6 est aussi un multiple de 9 et est inférieur à 20 ?",
          "a": "18",
          "o": [
            "18",
            "12",
            "24",
            "9"
          ],
          "e": "١٢ ليس مضاعفًا لـ ٩، و١٨ = ٦ × ٣ = ٩ × ٢.",
          "d": 0
        },
        {
          "q": "36 est-il à la fois un multiple de 6 et un multiple de 9 ?",
          "a": "oui, car 36 = 6 × 6 = 9 × 4",
          "o": [
            "oui, car 36 = 6 × 6 = 9 × 4",
            "non, car 36 est pair",
            "oui, car 3 + 6 = 9",
            "non, car 36 n'est pas dans la table de 6"
          ],
          "e": "٣٦ يقبل القسمة على ٦ وعلى ٩، فهو مضاعف مشترك.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — Voir les similarités : les couples 6 et 8",
      "questions": [
        {
          "q": "Page 94, item 3 : quel est le premier commun multiple de 6 et de 8 ?",
          "a": "24",
          "o": [
            "24",
            "14",
            "48",
            "18"
          ],
          "e": "مضاعفات ٦: ٦، ١٢، ١٨، ٢٤؛ ومضاعفات ٨: ٨، ١٦، ٢٤؛ فأول مشترك ٢٤.",
          "d": 0
        },
        {
          "q": "Page 94, item 3 : quel est le deuxième commun multiple de 6 et de 8 ?",
          "a": "48",
          "o": [
            "48",
            "36",
            "40",
            "24"
          ],
          "e": "بعد ٢٤ يأتي ٤٨ = ٦ × ٨.",
          "d": 0
        },
        {
          "q": "32 est-il un commun multiple de 6 et de 8 ?",
          "a": "non, car 32 n'est pas un multiple de 6",
          "o": [
            "non, car 32 n'est pas un multiple de 6",
            "oui, car 32 = 8 × 4",
            "oui, car 3 + 2 = 5",
            "non, car 32 est impair"
          ],
          "e": "٣٢ = ٨ × ٤ فهو مضاعف لـ ٨، لكنه لا يقبل القسمة على ٦.",
          "d": 0
        },
        {
          "q": "Quel multiple de 8 se trouve entre 20 et 30 ?",
          "a": "24",
          "o": [
            "24",
            "28",
            "26",
            "30"
          ],
          "e": "مضاعفات ٨: ٨، ١٦، ٢٤، ٣٢؛ والذي بين ٢٠ و٣٠ هو ٢٤.",
          "d": 0
        },
        {
          "q": "48 est-il égal à 6 × 8 ?",
          "a": "oui, 6 × 8 = 48",
          "o": [
            "oui, 6 × 8 = 48",
            "non, 6 × 8 = 42",
            "non, 6 × 8 = 54",
            "oui, mais seulement si on ajoute 6"
          ],
          "e": "٦ × ٨ = ٤٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 94 — Voir les similarités : les couples 4 et 7",
      "questions": [
        {
          "q": "Page 94, item 4 : quel est le premier commun multiple de 4 et de 7 ?",
          "a": "28",
          "o": [
            "28",
            "11",
            "14",
            "56"
          ],
          "e": "مضاعفات ٤: ٤، ٨، ١٢، ١٦، ٢٠، ٢٤، ٢٨؛ ومضاعفات ٧: ٧، ١٤، ٢١، ٢٨؛ فأول مشترك ٢٨.",
          "d": 0
        },
        {
          "q": "Page 94, item 4 : quel est le deuxième commun multiple de 4 et de 7 ?",
          "a": "56",
          "o": [
            "56",
            "35",
            "42",
            "28"
          ],
          "e": "بعد ٢٨ يأتي ٥٦ = ٤ × ١٤ = ٧ × ٨.",
          "d": 0
        },
        {
          "q": "21 est-il un commun multiple de 4 et de 7 ?",
          "a": "non, car 21 n'est pas un multiple de 4",
          "o": [
            "non, car 21 n'est pas un multiple de 4",
            "oui, car 21 = 7 × 3",
            "oui, car 2 + 1 = 3",
            "non, car 21 est impair"
          ],
          "e": "٢١ = ٧ × ٣ فهو مضاعف لـ ٧، لكنه لا يقبل القسمة على ٤.",
          "d": 0
        },
        {
          "q": "Combien font 4 × 7 ?",
          "a": "28",
          "o": [
            "28",
            "11",
            "24",
            "47"
          ],
          "e": "٤ × ٧ = ٢٨.",
          "d": 0
        },
        {
          "q": "42 est-il un commun multiple de 4 et de 7 ?",
          "a": "non, car 42 n'est pas un multiple de 4",
          "o": [
            "non, car 42 n'est pas un multiple de 4",
            "oui, car 42 = 7 × 6",
            "oui, car 4 + 2 = 6",
            "non, car 42 est impair"
          ],
          "e": "٤٢ = ٧ × ٦ فهو مضاعف لـ ٧، لكن ٤٢ لا يقبل القسمة على ٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse sur les multiples communs",
      "questions": [
        {
          "q": "Qu'est-ce qu'un multiple commun à deux nombres ?",
          "a": "un nombre qui est multiple des deux nombres",
          "o": [
            "un nombre qui est multiple des deux nombres",
            "un nombre qui divise les deux nombres",
            "la somme des deux nombres",
            "le plus petit des deux nombres"
          ],
          "e": "المضاعف المشترك يقبل القسمة على العددين معًا، مثل ١٥ للمجموعة ٣ و٥.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple (non nul) de 2 et de 3 ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "12",
            "2"
          ],
          "e": "٦ = ٢ × ٣، وهو أصغر مضاعف مشترك للعددين.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple de 10 et de 15 ?",
          "a": "30",
          "o": [
            "30",
            "25",
            "150",
            "20"
          ],
          "e": "مضاعفات ١٠: ١٠، ٢٠، ٣٠؛ ومضاعفات ١٥: ١٥، ٣٠؛ فأصغر مشترك ٣٠.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple de 4 et de 10 ?",
          "a": "20",
          "o": [
            "20",
            "14",
            "40",
            "10"
          ],
          "e": "مضاعفات ٤: ٤، ٨، ١٢، ١٦، ٢٠؛ ومضاعفات ١٠: ١٠، ٢٠؛ فأصغر مشترك ٢٠.",
          "d": 0
        },
        {
          "q": "Un nombre multiple de 6 est-il toujours multiple de 3 ?",
          "a": "oui, car 6 = 3 × 2",
          "o": [
            "oui, car 6 = 3 × 2",
            "non, par exemple 12",
            "oui, seulement s'il est pair",
            "non, car 6 est pair"
          ],
          "e": "٦ = ٣ × ٢، فأي مضاعف لـ ٦ هو ٦ × عدد = ٣ × (٢ × العدد)، فهو مضاعف لـ ٣.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-6-6",
  "title": "Relations entre les facteurs et les multiples",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة السادسة — الدرس السادس «Relations entre les facteurs et les multiples» (صفحتان ٩٥ و٩٦). نربط بين العامل والمضاعف: إذا كان أ عاملًا لب، فب مضاعف لأ، ونستعمل ذلك في حل الألغاز وتحديد العلاقات داخل مجموعات الأعداد.",
  "sections": [
    {
      "icon": "🧠",
      "h": "صفحة ٩٥ — Accès « Énigmes multiples »",
      "html": "<p>لغز ١: عدد فردي، مضاعف لـ ٣ و٥، أكبر من ٢٠ ← ٤٥ (ومضاعفات ١٥ الفردية الأكبر من ٢٠: ٤٥، ٧٥...).</p><p>لغز ٢: عدد زوجي، مضاعف لـ ٤ و٨، بين ١٠ و٢٠ ← ١٦.</p><p>لغز ٣: عدد زوجي، مضاعف لـ ٣ و٤ و٦ ← ١٢ (وأيضًا ٢٤، ٣٦... وأصغرها ١٢).</p>"
    },
    {
      "icon": "🔎",
      "h": "صفحة ٩٥ — Construis « Établir des liens »",
      "html": "<p>المجموعة الأولى: ٣ ؛ ٦ ؛ ١٢ — كل عدد مضاعف للذي قبله (٦ = ٣ × ٢، ١٢ = ٦ × ٢) و٣ عامل في ١٢.</p><p>المجموعة الثانية: ٤ ؛ ٨ ؛ ١٦ ؛ ٢٤ — كلها مضاعفات لـ ٤، و٨ عامل في ١٦ و٢٤، لكن ١٦ ليس عاملًا في ٢٤.</p>"
    },
    {
      "icon": "🎴",
      "h": "صفحة ٩٦ — « Jeu des Facteurs et des Multiples » وFais les liens",
      "html": "<p>لعبة بطاقات فارغة مع زميل (عدد / عوامل / مضاعفات) تُلعب في الفصل ولم تُطبع فيها أعداد، ثم سؤال كتابي مفتوح عن علاقة العوامل والمضاعفات بجدول الضرب.</p>"
    }
  ],
  "terms": [
    {
      "w": "un facteur",
      "m": "عامل"
    },
    {
      "w": "un multiple",
      "m": "مضاعف"
    },
    {
      "w": "la relation",
      "m": "العلاقة"
    },
    {
      "w": "une énigme",
      "m": "لغز"
    },
    {
      "w": "impair",
      "m": "فردي"
    },
    {
      "w": "pair",
      "m": "زوجي"
    },
    {
      "w": "supérieur à",
      "m": "أكبر من"
    },
    {
      "w": "inférieur à",
      "m": "أصغر من"
    },
    {
      "w": "déterminer",
      "m": "يحدّد"
    },
    {
      "w": "un reste",
      "m": "باقٍ"
    }
  ],
  "levels": [
    {
      "title": "Page 95, énigme 1 — impair, multiple de 3 et de 5, supérieur à 20",
      "questions": [
        {
          "q": "Page 95, énigme 1 : le nombre est impair, c'est un multiple de 3 et de 5, et il est supérieur à 20. De quel nombre s'agit-il ?",
          "a": "45",
          "o": [
            "45",
            "30",
            "25",
            "21"
          ],
          "e": "مضاعفات ٣ و٥ معًا هي ١٥، ٣٠، ٤٥؛ والفردية منها ١٥ و٤٥؛ والأكبر من ٢٠ هي ٤٥.",
          "d": 0
        },
        {
          "q": "Page 95, énigme 1 : 30 peut-il être la réponse ?",
          "a": "non, car 30 est pair",
          "o": [
            "non, car 30 est pair",
            "oui, car 30 est un multiple de 3 et de 5",
            "oui, car 30 est plus grand que 20",
            "non, car 30 n'est pas un multiple de 5"
          ],
          "e": "اللغز يطلب عددًا فرديًا، و٣٠ زوجي.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple de 3 et de 5 ?",
          "a": "15",
          "o": [
            "15",
            "8",
            "30",
            "45"
          ],
          "e": "١٥ = ٣ × ٥، وهو أصغر عدد يقبل القسمة على ٣ و٥.",
          "d": 0
        },
        {
          "q": "45 est-il à la fois un multiple de 3 et un multiple de 5 ?",
          "a": "oui, car 45 = 3 × 15 = 5 × 9",
          "o": [
            "oui, car 45 = 3 × 15 = 5 × 9",
            "non, car 45 est impair",
            "oui, car 4 + 5 = 9",
            "non, car 45 ne se termine pas par 0"
          ],
          "e": "٤٥ يقبل القسمة على ٣ وعلى ٥ معًا.",
          "d": 0
        },
        {
          "q": "25 est-il un multiple de 3 ?",
          "a": "non, car 3 × 8 = 24 et 3 × 9 = 27",
          "o": [
            "non, car 3 × 8 = 24 et 3 × 9 = 27",
            "oui, car 25 est impair",
            "oui, car 2 + 5 = 7",
            "non, car 25 est plus grand que 20"
          ],
          "e": "٢٥ يقع بين ٢٤ و٢٧، فليس مضاعفًا لـ ٣.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 95, énigme 2 — pair, multiple de 4 et de 8, entre 10 et 20",
      "questions": [
        {
          "q": "Page 95, énigme 2 : le nombre est pair, c'est un multiple de 4 et de 8, et il est entre 10 et 20. De quel nombre s'agit-il ?",
          "a": "16",
          "o": [
            "16",
            "12",
            "18",
            "20"
          ],
          "e": "مضاعفات ٨ بين ١٠ و٢٠ هي ١٦ فقط، و١٦ مضاعف لـ ٤ أيضًا.",
          "d": 0
        },
        {
          "q": "Page 95, énigme 2 : 12 peut-il être la réponse ?",
          "a": "non, car 12 n'est pas un multiple de 8",
          "o": [
            "non, car 12 n'est pas un multiple de 8",
            "oui, car 12 est pair",
            "oui, car 12 est entre 10 et 20",
            "non, car 12 n'est pas un multiple de 4"
          ],
          "e": "١٢ مضاعف لـ ٤ لكنه ليس مضاعفًا لـ ٨.",
          "d": 0
        },
        {
          "q": "Quels sont les multiples de 8 entre 10 et 20 ?",
          "a": "16 seulement",
          "o": [
            "16 seulement",
            "8 et 16",
            "16 et 24",
            "12 et 16"
          ],
          "e": "٨ × ٢ = ١٦ و٨ × ٣ = ٢٤، فالموجود بين ١٠ و٢٠ هو ١٦.",
          "d": 0
        },
        {
          "q": "20 est-il un multiple de 8 ?",
          "a": "non, car 8 × 2 = 16 et 8 × 3 = 24",
          "o": [
            "non, car 8 × 2 = 16 et 8 × 3 = 24",
            "oui, car 20 est pair",
            "oui, car 20 est plus grand que 8",
            "non, car 20 est impair"
          ],
          "e": "٢٠ يقع بين ١٦ و٢٤، فليس مضاعفًا لـ ٨.",
          "d": 0
        },
        {
          "q": "16 est-il égal à 8 × 2 ?",
          "a": "oui, 8 × 2 = 16",
          "o": [
            "oui, 8 × 2 = 16",
            "non, 8 × 2 = 18",
            "non, 8 × 2 = 12",
            "oui, mais seulement si on ajoute 2"
          ],
          "e": "٨ × ٢ = ١٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 95, énigme 3 — pair, multiple de 3, de 4 et de 6",
      "questions": [
        {
          "q": "Page 95, énigme 3 : quel est le plus petit nombre pair qui est un multiple de 3, de 4 et de 6 ?",
          "a": "12",
          "o": [
            "12",
            "6",
            "18",
            "24"
          ],
          "e": "١٢ = ٣ × ٤ = ٤ × ٣ = ٦ × ٢، وهو أصغر عدد يقبل القسمة على ٣ و٤ و٦.",
          "d": 0
        },
        {
          "q": "Page 95, énigme 3 : 18 peut-il être la réponse ?",
          "a": "non, car 18 n'est pas un multiple de 4",
          "o": [
            "non, car 18 n'est pas un multiple de 4",
            "oui, car 18 est pair",
            "oui, car 18 est un multiple de 3 et de 6",
            "non, car 18 est impair"
          ],
          "e": "١٨ مضاعف لـ ٣ و٦ لكنه لا يقبل القسمة على ٤.",
          "d": 0
        },
        {
          "q": "24 est-il à la fois un multiple de 3, de 4 et de 6 ?",
          "a": "oui, car 24 = 3 × 8 = 4 × 6 = 6 × 4",
          "o": [
            "oui, car 24 = 3 × 8 = 4 × 6 = 6 × 4",
            "non, car 24 est pair",
            "oui, car 2 + 4 = 6",
            "non, car 24 n'est pas dans la table de 6"
          ],
          "e": "٢٤ يقبل القسمة على ٣ و٤ و٦، فهو حل آخر للغز.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple de 4 et de 6 ?",
          "a": "12",
          "o": [
            "12",
            "24",
            "10",
            "6"
          ],
          "e": "مضاعفات ٤: ٤، ٨، ١٢؛ ومضاعفات ٦: ٦، ١٢؛ فأصغر مشترك ١٢.",
          "d": 0
        },
        {
          "q": "12 est-il un nombre pair ?",
          "a": "oui, car 12 se termine par 2",
          "o": [
            "oui, car 12 se termine par 2",
            "non, car 12 est un multiple de 3",
            "non, car 12 est plus grand que 10",
            "oui, car 1 + 2 = 3"
          ],
          "e": "١٢ عدد زوجي لأنه ينتهي بـ ٢ ويقبل القسمة على ٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 95 — Établir des liens : le groupe 3 ; 6 ; 12",
      "questions": [
        {
          "q": "Page 95, groupe 1 (3 ; 6 ; 12) : 6 est ... de 3.",
          "a": "un multiple",
          "o": [
            "un multiple",
            "un facteur",
            "la moitié",
            "un diviseur"
          ],
          "e": "٦ = ٣ × ٢، فـ ٦ مضاعف لـ ٣، و٣ عامل في ٦.",
          "d": 0
        },
        {
          "q": "Page 95, groupe 1 : 12 est-il un multiple de 6 ?",
          "a": "oui, car 6 × 2 = 12",
          "o": [
            "oui, car 6 × 2 = 12",
            "non, car 12 est plus grand que 6",
            "oui, car 1 + 2 = 3",
            "non, car 12 est pair"
          ],
          "e": "١٢ = ٦ × ٢، فهو مضاعف لـ ٦.",
          "d": 0
        },
        {
          "q": "Page 95, groupe 1 : 3 est-il un facteur de 12 ?",
          "a": "oui, car 12 = 3 × 4",
          "o": [
            "oui, car 12 = 3 × 4",
            "non, car 12 est plus grand que 3",
            "oui, car 3 est impair",
            "non, car 12 n'est pas dans la table de 3"
          ],
          "e": "١٢ = ٣ × ٤، فـ ٣ عامل في ١٢.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs de 12 ?",
          "a": "1, 2, 3, 4, 6 et 12",
          "o": [
            "1, 2, 3, 4, 6 et 12",
            "1, 2, 3 et 6",
            "1, 3, 4 et 12",
            "1, 2, 4, 6 et 12"
          ],
          "e": "١٢ = ١×١٢ = ٢×٦ = ٣×٤، فعامله: ١، ٢، ٣، ٤، ٦، ١٢.",
          "d": 0
        },
        {
          "q": "Quels sont les multiples de 3 jusqu'à 12 ?",
          "a": "3, 6, 9 et 12",
          "o": [
            "3, 6, 9 et 12",
            "3, 6 et 12",
            "3, 6, 12 et 15",
            "3, 9 et 12"
          ],
          "e": "نقفز ٣ في كل مرة: ٣، ٦، ٩، ١٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 95 — Établir des liens : le groupe 4 ; 8 ; 16 ; 24",
      "questions": [
        {
          "q": "Page 95, groupe 2 (4 ; 8 ; 16 ; 24) : tous ces nombres sont des multiples de ...",
          "a": "4",
          "o": [
            "4",
            "8",
            "16",
            "24"
          ],
          "e": "٤، ٨، ١٦، ٢٤ كلها تقبل القسمة على ٤: ٤×١، ٤×٢، ٤×٤، ٤×٦.",
          "d": 0
        },
        {
          "q": "Page 95, groupe 2 : 16 est-il un multiple de 8 ?",
          "a": "oui, car 8 × 2 = 16",
          "o": [
            "oui, car 8 × 2 = 16",
            "non, car 16 est plus grand que 8",
            "oui, car 1 + 6 = 7",
            "non, car 16 est pair"
          ],
          "e": "١٦ = ٨ × ٢، فهو مضاعف لـ ٨.",
          "d": 0
        },
        {
          "q": "Page 95, groupe 2 : 16 est-il un facteur de 24 ?",
          "a": "non, car 16 × 1 = 16 et 16 × 2 = 32",
          "o": [
            "non, car 16 × 1 = 16 et 16 × 2 = 32",
            "oui, car 24 est pair",
            "oui, car 24 est plus grand que 16",
            "non, car 24 est un multiple de 8"
          ],
          "e": "لا يوجد عدد صحيح مضروب في ١٦ يعطي ٢٤، فـ ١٦ ليس عاملًا في ٢٤.",
          "d": 0
        },
        {
          "q": "Page 95, groupe 2 : 24 est-il un multiple de 8 ?",
          "a": "oui, car 8 × 3 = 24",
          "o": [
            "oui, car 8 × 3 = 24",
            "non, car 24 est plus grand que 16",
            "oui, car 2 + 4 = 6",
            "non, car 24 n'est pas dans la table de 8"
          ],
          "e": "٢٤ = ٨ × ٣، فهو مضاعف لـ ٨.",
          "d": 0
        },
        {
          "q": "Page 95, groupe 2 : lesquels de ces nombres sont des facteurs de 24 ?",
          "a": "4 et 8",
          "o": [
            "4 et 8",
            "4, 8 et 16",
            "8 et 16",
            "16 seulement"
          ],
          "e": "٢٤ = ٤ × ٦ = ٨ × ٣، أما ١٦ فليس عاملًا في ٢٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Relation entre facteur et multiple",
      "questions": [
        {
          "q": "Si 7 est un facteur de 35, alors 35 est ...",
          "a": "un multiple de 7",
          "o": [
            "un multiple de 7",
            "un facteur de 7",
            "un diviseur de 7",
            "la moitié de 7"
          ],
          "e": "٣٥ = ٧ × ٥، فـ ٣٥ مضاعف لـ ٧ و٧ عامل في ٣٥.",
          "d": 0
        },
        {
          "q": "Si 40 est un multiple de 5, alors 5 est ...",
          "a": "un facteur de 40",
          "o": [
            "un facteur de 40",
            "un multiple de 40",
            "plus grand que 40",
            "un multiple de 8"
          ],
          "e": "٤٠ = ٥ × ٨، فـ ٥ عامل في ٤٠.",
          "d": 0
        },
        {
          "q": "9 est-il un facteur de 36 ?",
          "a": "oui, car 36 = 9 × 4",
          "o": [
            "oui, car 36 = 9 × 4",
            "non, car 36 est pair",
            "oui, car 3 + 6 = 9",
            "non, car 36 n'est pas dans la table de 9"
          ],
          "e": "٣٦ = ٩ × ٤، فـ ٩ عامل في ٣٦.",
          "d": 0
        },
        {
          "q": "6 est-il un facteur de 40 ?",
          "a": "non, car 6 × 6 = 36 et 6 × 7 = 42",
          "o": [
            "non, car 6 × 6 = 36 et 6 × 7 = 42",
            "oui, car 40 est pair",
            "oui, car 40 est plus grand que 6",
            "non, car 40 est impair"
          ],
          "e": "٤٠ لا يقبل القسمة على ٦، فـ ٦ ليس عاملًا فيه.",
          "d": 0
        },
        {
          "q": "Combien de facteurs a le nombre 16 ?",
          "a": "5 facteurs",
          "o": [
            "5 facteurs",
            "4 facteurs",
            "6 facteurs",
            "16 facteurs"
          ],
          "e": "عوامل ١٦: ١، ٢، ٤، ٨، ١٦ ← خمسة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Facteur ou multiple ?",
      "questions": [
        {
          "q": "8 est-il un facteur ou un multiple de 32 ?",
          "a": "un facteur, car 32 = 8 × 4",
          "o": [
            "un facteur, car 32 = 8 × 4",
            "un multiple, car 32 est plus grand",
            "les deux à la fois",
            "ni l'un ni l'autre"
          ],
          "e": "٣٢ = ٨ × ٤، فـ ٨ عامل في ٣٢.",
          "d": 0
        },
        {
          "q": "48 est un ... de 6.",
          "a": "multiple",
          "o": [
            "multiple",
            "facteur",
            "diviseur",
            "reste"
          ],
          "e": "٤٨ = ٦ × ٨، فـ ٤٨ مضاعف لـ ٦.",
          "d": 0
        },
        {
          "q": "3 est un ... de 21.",
          "a": "facteur",
          "o": [
            "facteur",
            "multiple",
            "produit",
            "reste"
          ],
          "e": "٢١ = ٣ × ٧، فـ ٣ عامل في ٢١.",
          "d": 0
        },
        {
          "q": "54 est un ... de 9.",
          "a": "multiple",
          "o": [
            "multiple",
            "facteur",
            "diviseur",
            "reste"
          ],
          "e": "٥٤ = ٩ × ٦، فـ ٥٤ مضاعف لـ ٩.",
          "d": 0
        },
        {
          "q": "11 est un ... de 44.",
          "a": "facteur",
          "o": [
            "facteur",
            "multiple",
            "produit",
            "reste"
          ],
          "e": "٤٤ = ١١ × ٤، فـ ١١ عامل في ٤٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Les facteurs et les multiples dans la multiplication",
      "questions": [
        {
          "q": "4 × 6 = 24. Donc 24 est un multiple de ...",
          "a": "4 et de 6",
          "o": [
            "4 et de 6",
            "24 seulement",
            "2 seulement",
            "10"
          ],
          "e": "٢٤ = ٤ × ٦، فهو مضاعف للعددين معًا.",
          "d": 0
        },
        {
          "q": "3 × 7 = 21. Quels sont tous les facteurs de 21 ?",
          "a": "1, 3, 7 et 21",
          "o": [
            "1, 3, 7 et 21",
            "1, 3 et 7",
            "3 et 7 seulement",
            "1, 7 et 21"
          ],
          "e": "٢١ = ١ × ٢١ = ٣ × ٧، فعامله: ١، ٣، ٧، ٢١.",
          "d": 0
        },
        {
          "q": "8 × 5 = 40. Combien font 40 ÷ 8 ?",
          "a": "5",
          "o": [
            "5",
            "8",
            "13",
            "45"
          ],
          "e": "٤٠ ÷ ٨ = ٥ لأن ٨ × ٥ = ٤٠.",
          "d": 0
        },
        {
          "q": "9 × 6 = 54. 54 est-il un multiple de 6 ?",
          "a": "oui, car 6 × 9 = 54",
          "o": [
            "oui, car 6 × 9 = 54",
            "non, car 54 est pair",
            "oui, car 5 + 4 = 9",
            "non, car 54 n'est pas dans la table de 6"
          ],
          "e": "٥٤ = ٦ × ٩، فهو مضاعف لـ ٦.",
          "d": 0
        },
        {
          "q": "7 × 8 = 56. Combien font 56 ÷ 7 ?",
          "a": "8",
          "o": [
            "8",
            "7",
            "15",
            "49"
          ],
          "e": "٥٦ ÷ ٧ = ٨ لأن ٧ × ٨ = ٥٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Raisonner sur les facteurs et les multiples",
      "questions": [
        {
          "q": "Tout nombre est-il à la fois facteur et multiple de lui-même ?",
          "a": "oui, car 6 = 6 × 1",
          "o": [
            "oui, car 6 = 6 × 1",
            "non, jamais",
            "oui, seulement pour les nombres pairs",
            "non, car un nombre est plus grand que ses facteurs"
          ],
          "e": "أي عدد = نفسه × ١، فهو مضاعف لنفسه وعامل في نفسه.",
          "d": 0
        },
        {
          "q": "Un nombre a-t-il toujours un nombre fini de facteurs ?",
          "a": "oui, car ses facteurs ne dépassent pas le nombre lui-même",
          "o": [
            "oui, car ses facteurs ne dépassent pas le nombre lui-même",
            "non, il en a une infinité",
            "oui, il en a toujours exactement 4",
            "non, sauf s'il est pair"
          ],
          "e": "عوامل أي عدد محصورة بين ١ والعدد نفسه، فهي منتهية.",
          "d": 0
        },
        {
          "q": "Un nombre a-t-il une infinité de multiples ?",
          "a": "oui, car on peut toujours multiplier par un nombre plus grand",
          "o": [
            "oui, car on peut toujours multiplier par un nombre plus grand",
            "non, il en a 10",
            "non, il en a autant que de facteurs",
            "oui, mais seulement jusqu'à 100"
          ],
          "e": "مضاعفات ٤ مثلًا: ٤، ٨، ١٢، ١٦... ولا تنتهي.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand facteur de 20, plus petit que 20 ?",
          "a": "10",
          "o": [
            "10",
            "5",
            "4",
            "2"
          ],
          "e": "عوامل ٢٠: ١، ٢، ٤، ٥، ١٠، ٢٠؛ وأكبر عامل أصغر من ٢٠ هو ١٠.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit multiple de 20 après 20 ?",
          "a": "40",
          "o": [
            "40",
            "21",
            "30",
            "20"
          ],
          "e": "٢٠ × ٢ = ٤٠، وهو المضاعف التالي للعدد ٢٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse : facteurs et multiples",
      "questions": [
        {
          "q": "Comment savoir si un nombre est un facteur d'un autre ?",
          "a": "si la division de l'autre nombre par ce nombre donne un reste 0",
          "o": [
            "si la division de l'autre nombre par ce nombre donne un reste 0",
            "si le nombre est pair",
            "si le nombre est plus petit",
            "si le nombre se termine par 0"
          ],
          "e": "العامل يقسم العدد بلا باقٍ، مثل ٥ في ٤٠ لأن ٤٠ ÷ ٥ = ٨ بالضبط.",
          "d": 0
        },
        {
          "q": "100 est-il un multiple de 25 ?",
          "a": "oui, car 25 × 4 = 100",
          "o": [
            "oui, car 25 × 4 = 100",
            "non, car 100 est pair",
            "oui, car 1 + 0 + 0 = 1",
            "non, car 100 est plus grand que 25"
          ],
          "e": "١٠٠ = ٢٥ × ٤، فهو مضاعف لـ ٢٥.",
          "d": 0
        },
        {
          "q": "100 est-il un facteur de 25 ?",
          "a": "non, car 100 est plus grand que 25",
          "o": [
            "non, car 100 est plus grand que 25",
            "oui, car 100 est un multiple de 25",
            "oui, car 100 se termine par 0",
            "non, car 25 est impair"
          ],
          "e": "العامل لا يكون أكبر من العدد الذي يقسمه، فـ ١٠٠ ليس عاملًا في ٢٥.",
          "d": 0
        },
        {
          "q": "30 est un multiple de 3 et un facteur de 60 : est-ce vrai ?",
          "a": "oui, car 30 = 3 × 10 et 60 = 30 × 2",
          "o": [
            "oui, car 30 = 3 × 10 et 60 = 30 × 2",
            "non, un nombre ne peut pas être les deux",
            "oui, car 30 est pair",
            "non, car 60 n'est pas dans la table de 30"
          ],
          "e": "٣٠ مضاعف لـ ٣، و٦٠ = ٣٠ × ٢ فـ ٣٠ عامل في ٦٠. العدد يمكن أن يكون الاثنين معًا.",
          "d": 0
        },
        {
          "q": "Quel nombre est à la fois un facteur de 12 et un multiple de 4 ?",
          "a": "4",
          "o": [
            "4",
            "3",
            "6",
            "8"
          ],
          "e": "٤ عامل في ١٢ (١٢ = ٤ × ٣) وهو مضاعف لنفسه؛ أما ٦ و٣ فليسا مضاعفين لـ ٤، و٨ ليس عاملًا في ١٢.",
          "d": 0
        }
      ]
    }
  ]
}
);

