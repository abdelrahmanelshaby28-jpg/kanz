/* Kanz — 5eme primaire — Mathematiques (francais) — Terme 1 — p5-mfr-u1.js
   Source : Math_FR_P5_TR1.pdf (Ministere de l'Education, 2026/2027), pages 3-6.
   Unite 1 : La valeur de position de nombres decimaux et calcul — lecon 1. */

registerLesson(
{
  "id": "p5-mfr-1-1",
  "title": "Les nombres décimaux jusqu'aux millièmes",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الخامس الابتدائي، الترم الأول، الوحدة الأولى «La valeur de position de nombres décimaux et calcul» — الدرس الأول «Les nombres décimaux jusqu'aux millièmes» (صفحات ٣ إلى ٦). نتعلّم قراءة الأعداد العشرية حتى جزء الألف وكتابتها، وتحديد قيمة كل رقم حسب منزلته: الأعشار (dixièmes)، الأجزاء من المئة (centièmes)، والأجزاء من الألف (millièmes).",
  "sections": [
    {
      "icon": "🐦",
      "h": "صفحة ٣ — Accès « Oiseaux de l'Oasis du Fayoum »",
      "html": "<p>الطائر «Héron pourpré» طوله من ٧٠ إلى ٩٠ سنتيمترًا، ووزنه من ٠٫٥٠ إلى ١٫٣٥ كيلوجرام. وكتل ثلاثة طيور: الأول ٠٫٦٥ كجم، الثاني ١٫٢٧ كجم، الثالث ٠٫٨٧٥ كجم.</p><p>لكل عدد نكتب: رقم الأعشار، ورقم الوحدات، ورقم الأجزاء من المئة.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٤ — Construis « Concevoir une ville par mille »",
      "html": "<p>أكرم مهندس، عنده أرض مربعة مقسومة إلى ١٠ قطع، وأخرى إلى ١٠٠ قطعة، ويحتاج أرضًا فيها ١٠٠٠ قطعة. لاحظ: ١٠ × ١٠٠ = ١٠٠٠، و١٠٠ × ١٠ = ١٠٠٠.</p>"
    },
    {
      "icon": "🟦",
      "h": "صفحة ٥ — Les modèles : dixièmes, centièmes, millièmes",
      "html": "<p>الوحدة الواحدة = ١٠ أعشار = ١٠٠ جزء من المئة = ١٠٠٠ جزء من الألف. الجزء من العشرة = ١٠ أجزاء من المئة = ١٠٠ جزء من الألف. الجزء من المئة = ١٠ أجزاء من الألف.</p>"
    },
    {
      "icon": "⛽",
      "h": "صفحة ٦ — Maths en Égypte : le prix du gaz",
      "html": "<p>أسعار اللتر في أبريل ٢٠٢١: بنزين ٨٠ أوكتان ٦٫٧٥ جنيهًا، ٩٢ أوكتان ٨٫٠٠ جنيه، ٩٥ أوكتان ٩٫٠٠ جنيه. الأرخص ٨٠ أوكتان، والأغلى ٩٥ أوكتان.</p>"
    }
  ],
  "terms": [
    {
      "w": "un nombre décimal",
      "m": "عدد عشري"
    },
    {
      "w": "le chiffre des dixièmes",
      "m": "رقم الأعشار"
    },
    {
      "w": "le chiffre des centièmes",
      "m": "رقم الأجزاء من المئة"
    },
    {
      "w": "le chiffre des millièmes",
      "m": "رقم الأجزاء من الألف"
    },
    {
      "w": "une valeur de position",
      "m": "قيمة منزلية"
    }
  ],
  "levels": [
    {
      "title": "Page 3 — Accès : le chiffre des dixièmes",
      "questions": [
        {
          "q": "Dans 0,65 kilogramme (1er oiseau), quel est le chiffre des dixièmes ?",
          "a": "6",
          "o": [
            "5",
            "0",
            "6",
            "7"
          ],
          "e": "٠٫٦٥: رقم الأعشار هو ٦، لأنه أول رقم بعد الفاصلة.",
          "d": 2
        },
        {
          "q": "Dans 1,27 kilogrammes (2ème oiseau), quel est le chiffre des dixièmes ?",
          "a": "2",
          "o": [
            "7",
            "1",
            "2",
            "3"
          ],
          "e": "١٫٢٧: رقم الأعشار ٢.",
          "d": 2
        },
        {
          "q": "Dans 0,875 kilogramme (3ème oiseau), quel est le chiffre des dixièmes ?",
          "a": "8",
          "o": [
            "5",
            "8",
            "0",
            "7"
          ],
          "e": "٠٫٨٧٥: رقم الأعشار ٨.",
          "d": 1
        },
        {
          "q": "Dans 0,50 kilogramme, quel est le chiffre des dixièmes ?",
          "a": "5",
          "o": [
            "1",
            "3",
            "5",
            "0"
          ],
          "e": "٠٫٥٠: رقم الأعشار ٥.",
          "d": 2
        },
        {
          "q": "Dans 1,35 kilogrammes, quel est le chiffre des dixièmes ?",
          "a": "3",
          "o": [
            "1",
            "4",
            "5",
            "3"
          ],
          "e": "١٫٣٥: رقم الأعشار ٣.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 3 — Accès : le chiffre des unités",
      "questions": [
        {
          "q": "Dans 0,65 kilogramme, quel est le chiffre des unités ?",
          "a": "0",
          "o": [
            "5",
            "0",
            "1",
            "6"
          ],
          "e": "٠٫٦٥: رقم الوحدات ٠ لأن الجزء الصحيح صفر.",
          "d": 1
        },
        {
          "q": "Dans 1,27 kilogrammes, quel est le chiffre des unités ?",
          "a": "1",
          "o": [
            "0",
            "2",
            "1",
            "7"
          ],
          "e": "١٫٢٧: رقم الوحدات ١.",
          "d": 2
        },
        {
          "q": "Dans 0,875 kilogramme, quel est le chiffre des unités ?",
          "a": "0",
          "o": [
            "8",
            "0",
            "5",
            "7"
          ],
          "e": "٠٫٨٧٥: رقم الوحدات ٠.",
          "d": 1
        },
        {
          "q": "Dans 0,50 kilogramme, quel est le chiffre des unités ?",
          "a": "0",
          "o": [
            "1",
            "2",
            "5",
            "0"
          ],
          "e": "٠٫٥٠: رقم الوحدات ٠.",
          "d": 3
        },
        {
          "q": "Dans 1,35 kilogrammes, quel est le chiffre des unités ?",
          "a": "1",
          "o": [
            "0",
            "3",
            "5",
            "1"
          ],
          "e": "١٫٣٥: رقم الوحدات ١.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 3 — Accès : le chiffre des centièmes",
      "questions": [
        {
          "q": "Dans 0,65 kilogramme, quel est le chiffre des centièmes ?",
          "a": "5",
          "o": [
            "6",
            "0",
            "5",
            "4"
          ],
          "e": "٠٫٦٥: رقم الأجزاء من المئة ٥.",
          "d": 2
        },
        {
          "q": "Dans 1,27 kilogrammes, quel est le chiffre des centièmes ?",
          "a": "7",
          "o": [
            "7",
            "2",
            "6",
            "1"
          ],
          "e": "١٫٢٧: رقم الأجزاء من المئة ٧.",
          "d": 0
        },
        {
          "q": "Dans 0,875 kilogramme, quel est le chiffre des centièmes ?",
          "a": "7",
          "o": [
            "3",
            "5",
            "8",
            "7"
          ],
          "e": "٠٫٨٧٥: رقم الأجزاء من المئة ٧.",
          "d": 3
        },
        {
          "q": "Dans 0,50 kilogramme, quel est le chiffre des centièmes ?",
          "a": "0",
          "o": [
            "1",
            "2",
            "0",
            "5"
          ],
          "e": "٠٫٥٠: رقم الأجزاء من المئة ٠.",
          "d": 2
        },
        {
          "q": "Dans 1,35 kilogrammes, quel est le chiffre des centièmes ?",
          "a": "5",
          "o": [
            "5",
            "3",
            "4",
            "1"
          ],
          "e": "١٫٣٥: رقم الأجزاء من المئة ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 3 — Les millièmes",
      "questions": [
        {
          "q": "Dans 0,875 kilogramme, quel est le chiffre des millièmes ?",
          "a": "5",
          "o": [
            "7",
            "5",
            "0",
            "8"
          ],
          "e": "٠٫٨٧٥: رقم الأجزاء من الألف ٥.",
          "d": 1
        },
        {
          "q": "Combien de millièmes y a-t-il dans 0,875 ?",
          "a": "875",
          "o": [
            "8 750",
            "87",
            "8 075",
            "875"
          ],
          "e": "٠٫٨٧٥ = ٨٧٥ جزءًا من الألف.",
          "d": 3
        },
        {
          "q": "1 dixième = combien de millièmes ?",
          "a": "100",
          "o": [
            "1 000",
            "10",
            "100",
            "1"
          ],
          "e": "العُشر = ١٠٠ جزء من الألف.",
          "d": 2
        },
        {
          "q": "1 centième = combien de millièmes ?",
          "a": "10",
          "o": [
            "10",
            "1 000",
            "1",
            "100"
          ],
          "e": "الجزء من المئة = ١٠ أجزاء من الألف.",
          "d": 0
        },
        {
          "q": "Combien de centièmes y a-t-il dans 0,65 ?",
          "a": "65",
          "o": [
            "65",
            "6",
            "6500",
            "650"
          ],
          "e": "٠٫٦٥ = ٦٥ جزءًا من المئة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 3 — Comparer les masses des oiseaux",
      "questions": [
        {
          "q": "Quel oiseau est le plus lourd ?",
          "a": "le 2ème oiseau (1,27 kg)",
          "o": [
            "le 2ème oiseau (1,27 kg)",
            "le 3ème oiseau (0,875 kg)",
            "les trois ont la même masse",
            "le 1er oiseau (0,65 kg)"
          ],
          "e": "١٫٢٧ أكبر من ٠٫٨٧٥ ومن ٠٫٦٥، فالثاني هو الأثقل.",
          "d": 0
        },
        {
          "q": "Quel oiseau est le plus léger ?",
          "a": "le 1er oiseau (0,65 kg)",
          "o": [
            "le 1er oiseau (0,65 kg)",
            "les trois ont la même masse",
            "le 3ème oiseau (0,875 kg)",
            "le 2ème oiseau (1,27 kg)"
          ],
          "e": "٠٫٦٥ أصغر من ٠٫٨٧٥ ومن ١٫٢٧، فالأول هو الأخف.",
          "d": 0
        },
        {
          "q": "0,875 kg est plus lourd ou plus léger que 1,27 kg ?",
          "a": "plus léger",
          "o": [
            "on ne peut pas savoir",
            "de même masse",
            "plus lourd",
            "plus léger"
          ],
          "e": "٠٫٨٧٥ أصغر من ١٫٢٧ لأن الجزء الصحيح ٠ أقل من ١.",
          "d": 3
        },
        {
          "q": "Quel est l'ordre croissant des trois masses ?",
          "a": "0,65 &lt; 0,875 &lt; 1,27",
          "o": [
            "1,27 &lt; 0,875 &lt; 0,65",
            "0,875 &lt; 0,65 &lt; 1,27",
            "0,65 &lt; 1,27 &lt; 0,875",
            "0,65 &lt; 0,875 &lt; 1,27"
          ],
          "e": "من الأصغر إلى الأكبر: ٠٫٦٥ ثم ٠٫٨٧٥ ثم ١٫٢٧.",
          "d": 3
        },
        {
          "q": "Quelle masse est comprise entre 0,65 kg et 1,27 kg ?",
          "a": "0,875 kg",
          "o": [
            "0,875 kg",
            "0,50 kg",
            "0,65 kg",
            "1,35 kg"
          ],
          "e": "٠٫٨٧٥ أكبر من ٠٫٦٥ وأصغر من ١٫٢٧، فهي بينهما.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 3 — Décomposer les masses",
      "questions": [
        {
          "q": "0,65 = 6 dixièmes + 5 ... ?",
          "a": "centièmes",
          "o": [
            "unités",
            "centièmes",
            "millièmes",
            "dixièmes"
          ],
          "e": "٠٫٦٥ = ٦ أعشار و٥ أجزاء من المئة.",
          "d": 1
        },
        {
          "q": "1,27 = 1 unité + 2 dixièmes + 7 ... ?",
          "a": "centièmes",
          "o": [
            "unités",
            "dixièmes",
            "millièmes",
            "centièmes"
          ],
          "e": "١٫٢٧ = وحدة + عشرين + ٧ أجزاء من المئة.",
          "d": 3
        },
        {
          "q": "0,875 = 8 dixièmes + 7 centièmes + 5 ... ?",
          "a": "millièmes",
          "o": [
            "centièmes",
            "dixièmes",
            "unités",
            "millièmes"
          ],
          "e": "٠٫٨٧٥ = ٨ أعشار و٧ أجزاء من المئة و٥ أجزاء من الألف.",
          "d": 3
        },
        {
          "q": "0,65 = 65 ... ?",
          "a": "centièmes",
          "o": [
            "dixièmes",
            "unités",
            "millièmes",
            "centièmes"
          ],
          "e": "٠٫٦٥ = ٦٥ جزءًا من المئة.",
          "d": 3
        },
        {
          "q": "0,875 = 875 ... ?",
          "a": "millièmes",
          "o": [
            "unités",
            "millièmes",
            "centièmes",
            "dixièmes"
          ],
          "e": "٠٫٨٧٥ = ٨٧٥ جزءًا من الألف.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 3 — La taille et la masse du héron pourpré",
      "questions": [
        {
          "q": "Le héron pourpré pèse de 0,50 à 1,35 kg. Combien de dixièmes y a-t-il dans 0,50 ?",
          "a": "5",
          "o": [
            "0",
            "50",
            "5",
            "10"
          ],
          "e": "٠٫٥٠ = ٥ أعشار.",
          "d": 2
        },
        {
          "q": "Combien de centièmes y a-t-il dans 0,50 ?",
          "a": "50",
          "o": [
            "500",
            "0",
            "5",
            "50"
          ],
          "e": "٠٫٥٠ = ٥٠ جزءًا من المئة.",
          "d": 3
        },
        {
          "q": "Quel est le chiffre des centièmes de 1,35 ?",
          "a": "5",
          "o": [
            "5",
            "3",
            "1",
            "4"
          ],
          "e": "١٫٣٥: رقم الأجزاء من المئة ٥.",
          "d": 0
        },
        {
          "q": "Quel est le chiffre des dixièmes de 1,35 ?",
          "a": "3",
          "o": [
            "2",
            "1",
            "5",
            "3"
          ],
          "e": "١٫٣٥: رقم الأعشار ٣.",
          "d": 3
        },
        {
          "q": "Combien de centièmes y a-t-il dans 1,35 ?",
          "a": "135",
          "o": [
            "135",
            "1 350",
            "13",
            "1 035"
          ],
          "e": "١٫٣٥ = ١٣٥ جزءًا من المئة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 6 — Le prix de l'essence",
      "questions": [
        {
          "q": "Quel type d'essence est le moins cher ?",
          "a": "l'essence à 80 octane (6,75 LE)",
          "o": [
            "l'essence à 80 octane (6,75 LE)",
            "les trois ont le même prix",
            "l'essence à 92 octane (8,00 LE)",
            "l'essence à 95 octane (9,00 LE)"
          ],
          "e": "٦٫٧٥ أصغر من ٨٫٠٠ ومن ٩٫٠٠.",
          "d": 0
        },
        {
          "q": "Quel type d'essence est le plus cher ?",
          "a": "l'essence à 95 octane (9,00 LE)",
          "o": [
            "les trois ont le même prix",
            "l'essence à 92 octane (8,00 LE)",
            "l'essence à 80 octane (6,75 LE)",
            "l'essence à 95 octane (9,00 LE)"
          ],
          "e": "٩٫٠٠ أكبر من ٨٫٠٠ ومن ٦٫٧٥.",
          "d": 3
        },
        {
          "q": "Combien font 9,00 − 6,75 ?",
          "a": "2,25",
          "o": [
            "3,25",
            "2,25",
            "2,35",
            "1,25"
          ],
          "e": "٩٫٠٠ − ٦٫٧٥ = ٢٫٢٥.",
          "d": 1
        },
        {
          "q": "Combien font 8,00 − 6,75 ?",
          "a": "1,25",
          "o": [
            "1,35",
            "0,25",
            "1,25",
            "2,25"
          ],
          "e": "٨٫٠٠ − ٦٫٧٥ = ١٫٢٥.",
          "d": 2
        },
        {
          "q": "Combien font 9,00 − 8,00 ?",
          "a": "1,00",
          "o": [
            "0,75",
            "2,00",
            "1,00",
            "1,75"
          ],
          "e": "٩٫٠٠ − ٨٫٠٠ = ١٫٠٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 4 — Les parcelles d'Akram",
      "questions": [
        {
          "q": "Combien font 10 × 100 ?",
          "a": "1 000",
          "o": [
            "10 000",
            "100",
            "110",
            "1 000"
          ],
          "e": "١٠ × ١٠٠ = ١٠٠٠.",
          "d": 3
        },
        {
          "q": "Pour avoir 1 000 parcelles, combien faut-il de terrains de 100 parcelles ?",
          "a": "10",
          "o": [
            "10",
            "100",
            "20",
            "1 000"
          ],
          "e": "١٠٠٠ ÷ ١٠٠ = ١٠.",
          "d": 0
        },
        {
          "q": "Pour avoir 1 000 parcelles, combien faut-il de terrains de 10 parcelles ?",
          "a": "100",
          "o": [
            "100",
            "10",
            "50",
            "1 000"
          ],
          "e": "١٠٠٠ ÷ ١٠ = ١٠٠.",
          "d": 0
        },
        {
          "q": "100 parcelles, c'est combien de fois 10 parcelles ?",
          "a": "10",
          "o": [
            "10",
            "5",
            "100",
            "20"
          ],
          "e": "١٠٠ ÷ ١٠ = ١٠.",
          "d": 0
        },
        {
          "q": "Combien de parcelles y a-t-il dans 10 terrains de 100 parcelles ?",
          "a": "1 000",
          "o": [
            "110",
            "100",
            "10 000",
            "1 000"
          ],
          "e": "١٠ × ١٠٠ = ١٠٠٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 5 — Les modèles : unité, dixième, centième, millième",
      "questions": [
        {
          "q": "1 dixième = combien de centièmes ?",
          "a": "10",
          "o": [
            "100",
            "1",
            "1 000",
            "10"
          ],
          "e": "العُشر = ١٠ أجزاء من المئة.",
          "d": 3
        },
        {
          "q": "Combien y a-t-il de millièmes dans 1 centième ?",
          "a": "10",
          "o": [
            "10",
            "100",
            "1 000",
            "1"
          ],
          "e": "الجزء من المئة = ١٠ أجزاء من الألف.",
          "d": 0
        },
        {
          "q": "1 unité = combien de millièmes ?",
          "a": "1 000",
          "o": [
            "10 000",
            "100",
            "10",
            "1 000"
          ],
          "e": "الوحدة = ١٠٠٠ جزء من الألف.",
          "d": 3
        },
        {
          "q": "1 unité = combien de dixièmes ?",
          "a": "10",
          "o": [
            "10",
            "100",
            "1",
            "1 000"
          ],
          "e": "الوحدة = ١٠ أعشار.",
          "d": 0
        },
        {
          "q": "1 unité = combien de centièmes ?",
          "a": "100",
          "o": [
            "10 000",
            "100",
            "1 000",
            "10"
          ],
          "e": "الوحدة = ١٠٠ جزء من المئة.",
          "d": 1
        }
      ]
    }
  ]
}
);
registerLesson(
{
  "id": "p5-mfr-1-2",
  "title": "Changement de la valeur de position",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس الثاني «Changement de la valeur de position» (صفحات ٧ إلى ١٠). عندما نضرب عددًا في ١٠ ينتقل كل رقم مرتبة واحدة إلى اليسار فتتضاعف قيمته عشر مرات، وعندما نقسم على ١٠ ينتقل كل رقم مرتبة واحدة إلى اليمين فتصبح قيمته عُشر قيمته.",
  "sections": [
    {
      "icon": "🗺️",
      "h": "صفحة ٧ — Accès « Quel nombre correspond à quel autre nombre ? »",
      "html": "<p>من أوصاف الفيوم: عدد السكان ٣٦١٥، مساحة وادي الريان المحمي ١٨٠٠ كم²، المسافة من القاهرة ١١٢ كم، ومتوسط الحرارة في الصيف ٣٠ درجة مئوية.</p>"
    },
    {
      "icon": "🔟",
      "h": "صفحة ٨ — Dix est un nombre puissant : المثال ٥٧ × ١٠",
      "html": "<p>٥٧ × ١٠ = ٥٧٠. الرقم ٥ كانت قيمته ٥٠ وأصبحت ٥٠٠، والرقم ٧ كانت قيمته ٧ وأصبحت ٧٠. كل رقم انتقل مرتبة واحدة لليسار فصار أكبر عشر مرات.</p>"
    },
    {
      "icon": "↔️",
      "h": "صفحة ٩ — القسمة على ١٠",
      "html": "<p>٣٤٥ ÷ ١٠ = ٣٤٫٥، و٦٫٥ × ١٠ = ٦٥. الضرب في ١٠ يزحزح الأرقام مرتبة لليسار، والقسمة على ١٠ تزحزحها مرتبة لليمين.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ١٠ — Fais les liens « Écrire en maths »",
      "html": "<p>لو حرّكنا الرقم مرتبتين لليسار فكأننا ضربناه في ١٠٠، ولو حركناه مرتبتين لليمين فكأننا قسمنا على ١٠٠.</p>"
    }
  ],
  "terms": [
    {
      "w": "changer la valeur de position",
      "m": "تغيير القيمة المنزلية"
    },
    {
      "w": "multiplier par 10",
      "m": "الضرب في ١٠"
    },
    {
      "w": "diviser par 10",
      "m": "القسمة على ١٠"
    },
    {
      "w": "un rang vers la gauche",
      "m": "مرتبة إلى اليسار"
    },
    {
      "w": "un facteur de 10",
      "m": "معامل ١٠"
    }
  ],
  "levels": [
    {
      "title": "Page 7 — Accès : relier chaque nombre à sa catégorie",
      "questions": [
        {
          "q": "Quelle catégorie correspond au nombre 3 615 ?",
          "a": "la population",
          "o": [
            "la population",
            "la température moyenne en été",
            "les kilomètres carrés de Wadi El Rayan",
            "les kilomètres du Caire"
          ],
          "e": "٣٦١٥ هو عدد سكان الفيوم.",
          "d": 0
        },
        {
          "q": "Quelle catégorie correspond au nombre 1 800 ?",
          "a": "les kilomètres carrés de Wadi El Rayan",
          "o": [
            "la population",
            "les kilomètres carrés de Wadi El Rayan",
            "la température moyenne en été",
            "les kilomètres du Caire"
          ],
          "e": "١٨٠٠ كم² هي مساحة محمية وادي الريان.",
          "d": 1
        },
        {
          "q": "Quelle catégorie correspond au nombre 112 ?",
          "a": "les kilomètres du Caire",
          "o": [
            "les kilomètres carrés de Wadi El Rayan",
            "la température moyenne en été",
            "la population",
            "les kilomètres du Caire"
          ],
          "e": "١١٢ كم هي المسافة بين الفيوم والقاهرة.",
          "d": 3
        },
        {
          "q": "Quelle catégorie correspond au nombre 30 ?",
          "a": "la température moyenne en été",
          "o": [
            "la population",
            "les kilomètres carrés de Wadi El Rayan",
            "la température moyenne en été",
            "les kilomètres du Caire"
          ],
          "e": "٣٠ درجة هي متوسط الحرارة في الصيف.",
          "d": 2
        },
        {
          "q": "Quel nombre correspond aux kilomètres du Caire ?",
          "a": "112",
          "o": [
            "1 800",
            "3 615",
            "30",
            "112"
          ],
          "e": "المسافة من القاهرة ١١٢ كم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 8 — Multiplier par 10",
      "questions": [
        {
          "q": "Combien font 57 × 10 ?",
          "a": "570",
          "o": [
            "570",
            "507",
            "67",
            "5 700"
          ],
          "e": "٥٧ × ١٠ = ٥٧٠.",
          "d": 0
        },
        {
          "q": "Combien font 6,5 × 10 ?",
          "a": "65",
          "o": [
            "6,50",
            "65",
            "650",
            "16,5"
          ],
          "e": "٦٫٥ × ١٠ = ٦٥.",
          "d": 1
        },
        {
          "q": "Combien font 3 615 × 10 ?",
          "a": "36 150",
          "o": [
            "3 615,0",
            "361 500",
            "3 625",
            "36 150"
          ],
          "e": "٣٦١٥ × ١٠ = ٣٦١٥٠.",
          "d": 3
        },
        {
          "q": "Dans l'exemple 57 × 10 = 570, la valeur du chiffre 5 passe de 50 à combien ?",
          "a": "500",
          "o": [
            "5",
            "5 000",
            "570",
            "500"
          ],
          "e": "الرقم ٥ انتقل مرتبة لليسار فصار ٥٠٠.",
          "d": 3
        },
        {
          "q": "Dans l'exemple 57 × 10 = 570, la valeur du chiffre 7 passe de 7 à combien ?",
          "a": "70",
          "o": [
            "0,7",
            "700",
            "70",
            "17"
          ],
          "e": "الرقم ٧ صار ٧٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 9 — Diviser par 10",
      "questions": [
        {
          "q": "Combien font 345 ÷ 10 ?",
          "a": "34,5",
          "o": [
            "35,5",
            "3450",
            "34,5",
            "3,45"
          ],
          "e": "٣٤٥ ÷ ١٠ = ٣٤٫٥.",
          "d": 2
        },
        {
          "q": "Combien font 3 615 ÷ 10 ?",
          "a": "361,5",
          "o": [
            "36,15",
            "3615",
            "361,5",
            "36 150"
          ],
          "e": "٣٦١٥ ÷ ١٠ = ٣٦١٫٥.",
          "d": 2
        },
        {
          "q": "Combien font 570 ÷ 10 ?",
          "a": "57",
          "o": [
            "57",
            "5 700",
            "67",
            "5,7"
          ],
          "e": "٥٧٠ ÷ ١٠ = ٥٧.",
          "d": 0
        },
        {
          "q": "Combien font 65 ÷ 10 ?",
          "a": "6,5",
          "o": [
            "0,65",
            "6,5",
            "650",
            "16,5"
          ],
          "e": "٦٥ ÷ ١٠ = ٦٫٥.",
          "d": 1
        },
        {
          "q": "Combien font 500 ÷ 10 ?",
          "a": "50",
          "o": [
            "5000",
            "5",
            "5 000",
            "50"
          ],
          "e": "٥٠٠ ÷ ١٠ = ٥٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 8 — La valeur d'un chiffre dans le nombre",
      "questions": [
        {
          "q": "Dans 57, quelle est la valeur du chiffre 5 ?",
          "a": "50",
          "o": [
            "5",
            "500",
            "0,5",
            "50"
          ],
          "e": "الرقم ٥ في منزلة العشرات فقيمته ٥٠.",
          "d": 3
        },
        {
          "q": "Dans 570, quelle est la valeur du chiffre 5 ?",
          "a": "500",
          "o": [
            "50",
            "500",
            "5",
            "5 000"
          ],
          "e": "الرقم ٥ صار في منزلة المئات فقيمته ٥٠٠.",
          "d": 1
        },
        {
          "q": "Dans 570, quelle est la valeur du chiffre 7 ?",
          "a": "70",
          "o": [
            "70",
            "7",
            "700",
            "0,7"
          ],
          "e": "الرقم ٧ في منزلة العشرات فقيمته ٧٠.",
          "d": 0
        },
        {
          "q": "Dans 3 615, quelle est la valeur du chiffre 6 ?",
          "a": "600",
          "o": [
            "6 000",
            "6",
            "600",
            "60"
          ],
          "e": "الرقم ٦ في منزلة المئات فقيمته ٦٠٠.",
          "d": 2
        },
        {
          "q": "Dans 3 615, quelle est la valeur du chiffre 3 ?",
          "a": "3 000",
          "o": [
            "3",
            "30",
            "3 000",
            "300"
          ],
          "e": "الرقم ٣ في منزلة الآلاف فقيمته ٣٠٠٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 8 — Le sens du déplacement",
      "questions": [
        {
          "q": "Quand on multiplie un nombre par 10, chaque chiffre se déplace de combien de rangs et dans quel sens ?",
          "a": "d'un rang vers la gauche",
          "o": [
            "d'un rang vers la gauche",
            "de deux rangs vers la gauche",
            "de deux rangs vers la droite",
            "d'un rang vers la droite"
          ],
          "e": "الضرب في ١٠ يزحزح كل رقم مرتبة واحدة إلى اليسار.",
          "d": 0
        },
        {
          "q": "Quand on divise un nombre par 10, chaque chiffre se déplace de combien de rangs et dans quel sens ?",
          "a": "d'un rang vers la droite",
          "o": [
            "de deux rangs vers la gauche",
            "de deux rangs vers la droite",
            "d'un rang vers la droite",
            "d'un rang vers la gauche"
          ],
          "e": "القسمة على ١٠ تزحزح كل رقم مرتبة واحدة إلى اليمين.",
          "d": 2
        },
        {
          "q": "Quand on multiplie un nombre par 100, chaque chiffre se déplace de combien de rangs ?",
          "a": "de deux rangs vers la gauche",
          "o": [
            "de deux rangs vers la gauche",
            "de deux rangs vers la droite",
            "de trois rangs vers la gauche",
            "d'un rang vers la gauche"
          ],
          "e": "الضرب في ١٠٠ = مرتبتان إلى اليسار.",
          "d": 0
        },
        {
          "q": "Quand on divise un nombre par 100, chaque chiffre se déplace de combien de rangs ?",
          "a": "de deux rangs vers la droite",
          "o": [
            "de deux rangs vers la gauche",
            "de trois rangs vers la droite",
            "d'un rang vers la droite",
            "de deux rangs vers la droite"
          ],
          "e": "القسمة على ١٠٠ = مرتبتان إلى اليمين.",
          "d": 3
        },
        {
          "q": "Multiplier par 10, est-ce augmenter ou diminuer la valeur du nombre ?",
          "a": "augmenter",
          "o": [
            "augmenter",
            "diviser par 10",
            "diminuer",
            "ne rien changer"
          ],
          "e": "الضرب في ١٠ يكبّر العدد عشر مرات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 10 — Multiplier et diviser par 100",
      "questions": [
        {
          "q": "Combien font 3 615 × 100 ?",
          "a": "361 500",
          "o": [
            "361 500",
            "3 615 000",
            "3 715",
            "36 150"
          ],
          "e": "٣٦١٥ × ١٠٠ = ٣٦١٥٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 345 ÷ 100 ?",
          "a": "3,45",
          "o": [
            "3,45",
            "34,5",
            "0,345",
            "3450"
          ],
          "e": "٣٤٥ ÷ ١٠٠ = ٣٫٤٥.",
          "d": 0
        },
        {
          "q": "Combien font 57 × 100 ?",
          "a": "5 700",
          "o": [
            "570",
            "5 700",
            "157",
            "57 000"
          ],
          "e": "٥٧ × ١٠٠ = ٥٧٠٠.",
          "d": 1
        },
        {
          "q": "Combien font 6,5 × 100 ?",
          "a": "650",
          "o": [
            "6 500",
            "60,5",
            "65",
            "650"
          ],
          "e": "٦٫٥ × ١٠٠ = ٦٥٠.",
          "d": 3
        },
        {
          "q": "Combien font 570 ÷ 100 ?",
          "a": "5,7",
          "o": [
            "0,57",
            "5 700",
            "5,7",
            "57"
          ],
          "e": "٥٧٠ ÷ ١٠٠ = ٥٫٧.",
          "d": 2
        }
      ]
    },
    {
      "title": "Augmenter ou diminuer d'un facteur de 10",
      "questions": [
        {
          "q": "Le nombre passe de 57 à 570. A-t-il augmenté ou diminué, et d'un facteur de combien ?",
          "a": "augmenté d'un facteur de 10",
          "o": [
            "diminué d'un facteur de 100",
            "augmenté d'un facteur de 10",
            "diminué d'un facteur de 10",
            "augmenté d'un facteur de 100"
          ],
          "e": "٥٧ × ١٠ = ٥٧٠، فالعدد كبر عشر مرات.",
          "d": 1
        },
        {
          "q": "Le nombre passe de 345 à 34,5. A-t-il augmenté ou diminué, et d'un facteur de combien ?",
          "a": "diminué d'un facteur de 10",
          "o": [
            "diminué d'un facteur de 10",
            "augmenté d'un facteur de 10",
            "diminué d'un facteur de 100",
            "augmenté d'un facteur de 100"
          ],
          "e": "٣٤٥ ÷ ١٠ = ٣٤٫٥، فالعدد صغر عشر مرات.",
          "d": 0
        },
        {
          "q": "Le nombre passe de 6,5 à 65. A-t-il augmenté ou diminué, et d'un facteur de combien ?",
          "a": "augmenté d'un facteur de 10",
          "o": [
            "augmenté d'un facteur de 100",
            "diminué d'un facteur de 100",
            "diminué d'un facteur de 10",
            "augmenté d'un facteur de 10"
          ],
          "e": "٦٫٥ × ١٠ = ٦٥.",
          "d": 3
        },
        {
          "q": "Le nombre passe de 3 615 à 361,5. A-t-il augmenté ou diminué, et d'un facteur de combien ?",
          "a": "diminué d'un facteur de 10",
          "o": [
            "augmenté d'un facteur de 100",
            "augmenté d'un facteur de 10",
            "diminué d'un facteur de 10",
            "diminué d'un facteur de 100"
          ],
          "e": "٣٦١٥ ÷ ١٠ = ٣٦١٫٥.",
          "d": 2
        },
        {
          "q": "Le nombre passe de 500 à 50. A-t-il augmenté ou diminué, et d'un facteur de combien ?",
          "a": "diminué d'un facteur de 10",
          "o": [
            "diminué d'un facteur de 100",
            "diminué d'un facteur de 10",
            "augmenté d'un facteur de 10",
            "augmenté d'un facteur de 100"
          ],
          "e": "٥٠٠ ÷ ١٠ = ٥٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Les décimales après la division par 10",
      "questions": [
        {
          "q": "Dans 34,5, quel est le chiffre des dixièmes ?",
          "a": "5",
          "o": [
            "3",
            "4",
            "0",
            "5"
          ],
          "e": "٣٤٫٥: رقم الأعشار ٥.",
          "d": 3
        },
        {
          "q": "Dans 361,5, quel est le chiffre des dixièmes ?",
          "a": "5",
          "o": [
            "6",
            "5",
            "1",
            "3"
          ],
          "e": "٣٦١٫٥: رقم الأعشار ٥.",
          "d": 1
        },
        {
          "q": "Dans 6,5, quel est le chiffre des dixièmes ?",
          "a": "5",
          "o": [
            "0",
            "1",
            "6",
            "5"
          ],
          "e": "٦٫٥: رقم الأعشار ٥.",
          "d": 3
        },
        {
          "q": "Dans 3,45, quel est le chiffre des centièmes ?",
          "a": "5",
          "o": [
            "3",
            "4",
            "5",
            "0"
          ],
          "e": "٣٫٤٥: رقم الأجزاء من المئة ٥.",
          "d": 2
        },
        {
          "q": "Dans 5,7, quel est le chiffre des dixièmes ?",
          "a": "7",
          "o": [
            "7",
            "5",
            "1",
            "0"
          ],
          "e": "٥٫٧: رقم الأعشار ٧.",
          "d": 0
        }
      ]
    },
    {
      "title": "Révisions : multiplier ou diviser par 10 et par 100",
      "questions": [
        {
          "q": "Combien font 345 × 10 ?",
          "a": "3 450",
          "o": [
            "34,5",
            "34 500",
            "3 450",
            "345"
          ],
          "e": "٣٤٥ × ١٠ = ٣٤٥٠.",
          "d": 2
        },
        {
          "q": "Combien font 57 ÷ 10 ?",
          "a": "5,7",
          "o": [
            "570",
            "0,57",
            "5,7",
            "57"
          ],
          "e": "٥٧ ÷ ١٠ = ٥٫٧.",
          "d": 2
        },
        {
          "q": "Combien font 1 800 ÷ 100 ?",
          "a": "18",
          "o": [
            "1,8",
            "18",
            "18 000",
            "180"
          ],
          "e": "١٨٠٠ ÷ ١٠٠ = ١٨.",
          "d": 1
        },
        {
          "q": "Combien font 112 × 10 ?",
          "a": "1 120",
          "o": [
            "11,2",
            "11 200",
            "1 120",
            "112"
          ],
          "e": "١١٢ × ١٠ = ١١٢٠.",
          "d": 2
        },
        {
          "q": "Combien font 30 × 100 ?",
          "a": "3 000",
          "o": [
            "3",
            "3 000",
            "30 000",
            "300"
          ],
          "e": "٣٠ × ١٠٠ = ٣٠٠٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 8 — Le tableau de valeurs de position",
      "questions": [
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le chiffre 5 du nombre 570 ?",
          "a": "les centaines",
          "o": [
            "les centaines",
            "les dizaines",
            "les dixièmes",
            "les unités"
          ],
          "e": "٥٧٠: الرقم ٥ في منزلة المئات.",
          "d": 0
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le chiffre 6 du nombre 3 615 ?",
          "a": "les centaines",
          "o": [
            "les dizaines",
            "les centaines",
            "les milliers",
            "les unités"
          ],
          "e": "٣٦١٥: الرقم ٦ في منزلة المئات.",
          "d": 1
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le chiffre 3 du nombre 3 615 ?",
          "a": "les milliers",
          "o": [
            "les milliers",
            "les unités",
            "les centaines",
            "les dizaines"
          ],
          "e": "٣٦١٥: الرقم ٣ في منزلة الآلاف.",
          "d": 0
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le chiffre 5 du nombre 34,5 ?",
          "a": "les dixièmes",
          "o": [
            "les dixièmes",
            "les unités",
            "les centièmes",
            "les dizaines"
          ],
          "e": "٣٤٫٥: الرقم ٥ بعد الفاصلة في منزلة الأعشار.",
          "d": 0
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le chiffre 4 du nombre 3,45 ?",
          "a": "les dixièmes",
          "o": [
            "les millièmes",
            "les centièmes",
            "les dixièmes",
            "les unités"
          ],
          "e": "٣٫٤٥: الرقم ٤ في منزلة الأعشار، والرقم ٥ في منزلة الأجزاء من المئة.",
          "d": 2
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-3",
  "title": "Composer et décomposer des nombres décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس الثالث «Composer et décomposer des nombres décimaux» (صفحات ١١ إلى ١٤). نتعلّم تحليل العدد العشري إلى وحدات وأعشار وأجزاء من المئة وأجزاء من الألف، وتركيبه من جديد بأكثر من طريقة.",
  "sections": [
    {
      "icon": "☀️",
      "h": "صفحة ١١ — Accès « Ensoleillement au Fayoum »",
      "html": "<p>متوسط ساعات الشمس في الفيوم خلال السنة: يناير ١٠٫٥ · فبراير ١١٫٢ · مارس ١٢ · أبريل ١٢٫٩ · مايو ١٣٫٦ · يونيو ١٤ · يوليو ١٣٫٨ · أغسطس ١٣٫٢ · سبتمبر ١٢٫٣ · أكتوبر ١١٫٤ · نوفمبر ١٠٫٧ · ديسمبر ١٠٫٣.</p>"
    },
    {
      "icon": "🧩",
      "h": "صفحة ١٢ — Décomposer 12,42",
      "html": "<p>١٢٫٤٢ = ١٠ + ٢ + ٠٫٤ + ٠٫٠٢. ويمكن أيضًا ١٢ + ٠٫٤ + ٠٫٠٢، أو ١٢٫٤ + ٠٫٠٢.</p>"
    },
    {
      "icon": "📊",
      "h": "صفحة ١٣ — Le tableau de valeurs de position",
      "html": "<p>الجدول: آلاف · مئات · عشرات · وحدات · فاصلة · أعشار · أجزاء من المئة · أجزاء من الألف. نكتب كل رقم في عموده ثم نحوّل كل رقم إلى قيمته.</p>"
    },
    {
      "icon": "📝",
      "h": "صفحة ١٤ — Fais les liens « Inscrire la météo »",
      "html": "<p>سامر وتهاني سجّلا حرارة الفيوم اليومية في يناير، ثم نستخدم الأعداد العشرية للتعبير عن المتوسطات.</p>"
    }
  ],
  "terms": [
    {
      "w": "composer un nombre",
      "m": "تركيب عدد"
    },
    {
      "w": "décomposer un nombre",
      "m": "تحليل عدد"
    },
    {
      "w": "la forme développée",
      "m": "الصورة المفصّلة"
    },
    {
      "w": "une unité",
      "m": "وحدة"
    },
    {
      "w": "un millième",
      "m": "جزء من الألف"
    }
  ],
  "levels": [
    {
      "title": "Page 11 — Accès : le diagramme du soleil au Fayoum",
      "questions": [
        {
          "q": "Quels sont les cinq mois les plus ensoleillés ?",
          "a": "juin, juillet, mai, août, avril",
          "o": [
            "juin, juillet, mai, août, avril",
            "janvier, février, décembre, novembre, octobre",
            "septembre, octobre, novembre, décembre, janvier",
            "mars, avril, mai, juin, juillet"
          ],
          "e": "بالترتيب: يونيو ١٤ ثم يوليو ١٣٫٨ ثم مايو ١٣٫٦ ثم أغسطس ١٣٫٢ ثم أبريل ١٢٫٩.",
          "d": 0
        },
        {
          "q": "Quel mois a un 5 aux dixièmes ?",
          "a": "janvier",
          "o": [
            "décembre",
            "janvier",
            "février",
            "novembre"
          ],
          "e": "يناير ١٠٫٥ هو الوحيد الذي رقم أعشاره ٥.",
          "d": 1
        },
        {
          "q": "Quel mois a le plus de soleil ?",
          "a": "juin",
          "o": [
            "mai",
            "juillet",
            "août",
            "juin"
          ],
          "e": "يونيو ١٤ ساعة، وهو الأعلى في الرسم.",
          "d": 3
        },
        {
          "q": "Quels mois ont un 3 aux unités ?",
          "a": "mai, juillet, août",
          "o": [
            "janvier, février, mars",
            "mai, juillet, août",
            "octobre, novembre, décembre",
            "avril, mai, juin"
          ],
          "e": "مايو ١٣٫٦ ويوليو ١٣٫٨ وأغسطس ١٣٫٢، ورقم الوحدات فيها ٣.",
          "d": 1
        },
        {
          "q": "Quel mois a le moins de soleil ?",
          "a": "décembre",
          "o": [
            "octobre",
            "décembre",
            "janvier",
            "novembre"
          ],
          "e": "ديسمبر ١٠٫٣ وهو الأقل.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 11 — Lire les valeurs du diagramme",
      "questions": [
        {
          "q": "Quelle est la valeur de janvier sur le diagramme ?",
          "a": "10,5",
          "o": [
            "10,5",
            "11,2",
            "12",
            "10,3"
          ],
          "e": "يناير ١٠٫٥.",
          "d": 0
        },
        {
          "q": "Quelle est la valeur de mai sur le diagramme ?",
          "a": "13,6",
          "o": [
            "12,9",
            "13,2",
            "13,8",
            "13,6"
          ],
          "e": "مايو ١٣٫٦.",
          "d": 3
        },
        {
          "q": "Quelle est la valeur d'août sur le diagramme ?",
          "a": "13,2",
          "o": [
            "13,2",
            "12,3",
            "13,8",
            "13,6"
          ],
          "e": "أغسطس ١٣٫٢.",
          "d": 0
        },
        {
          "q": "Quelle est la valeur de septembre sur le diagramme ?",
          "a": "12,3",
          "o": [
            "11,4",
            "12,9",
            "13,2",
            "12,3"
          ],
          "e": "سبتمبر ١٢٫٣.",
          "d": 3
        },
        {
          "q": "Quelle est la valeur de novembre sur le diagramme ?",
          "a": "10,7",
          "o": [
            "11,4",
            "10,3",
            "10,5",
            "10,7"
          ],
          "e": "نوفمبر ١٠٫٧.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 11 — Le chiffre des dixièmes dans les valeurs",
      "questions": [
        {
          "q": "Dans 10,5, quel est le chiffre des dixièmes ?",
          "a": "5",
          "o": [
            "0",
            "5",
            "4",
            "1"
          ],
          "e": "١٠٫٥: رقم الأعشار ٥.",
          "d": 1
        },
        {
          "q": "Dans 13,6, quel est le chiffre des dixièmes ?",
          "a": "6",
          "o": [
            "1",
            "3",
            "5",
            "6"
          ],
          "e": "١٣٫٦: رقم الأعشار ٦.",
          "d": 3
        },
        {
          "q": "Dans 13,8, quel est le chiffre des dixièmes ?",
          "a": "8",
          "o": [
            "7",
            "8",
            "3",
            "1"
          ],
          "e": "١٣٫٨: رقم الأعشار ٨.",
          "d": 1
        },
        {
          "q": "Dans 11,4, quel est le chiffre des dixièmes ?",
          "a": "4",
          "o": [
            "3",
            "1",
            "4",
            "0"
          ],
          "e": "١١٫٤: رقم الأعشار ٤.",
          "d": 2
        },
        {
          "q": "Dans 12,3, quel est le chiffre des dixièmes ?",
          "a": "3",
          "o": [
            "1",
            "4",
            "3",
            "2"
          ],
          "e": "١٢٫٣: رقم الأعشار ٣.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 11 — Le chiffre des unités dans les valeurs",
      "questions": [
        {
          "q": "Dans 12,9, quel est le chiffre des unités ?",
          "a": "2",
          "o": [
            "1",
            "3",
            "9",
            "2"
          ],
          "e": "١٢٫٩: رقم الوحدات ٢.",
          "d": 3
        },
        {
          "q": "Dans 13,2, quel est le chiffre des unités ?",
          "a": "3",
          "o": [
            "2",
            "1",
            "4",
            "3"
          ],
          "e": "١٣٫٢: رقم الوحدات ٣.",
          "d": 3
        },
        {
          "q": "Dans 10,3, quel est le chiffre des unités ?",
          "a": "0",
          "o": [
            "3",
            "2",
            "0",
            "1"
          ],
          "e": "١٠٫٣: رقم الوحدات ٠.",
          "d": 2
        },
        {
          "q": "Dans 14, quel est le chiffre des unités ?",
          "a": "4",
          "o": [
            "5",
            "1",
            "4",
            "0"
          ],
          "e": "١٤: رقم الوحدات ٤.",
          "d": 2
        },
        {
          "q": "Dans 11,2, quel est le chiffre des unités ?",
          "a": "1",
          "o": [
            "0",
            "1",
            "3",
            "2"
          ],
          "e": "١١٫٢: رقم الوحدات ١.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 11 — Comparer les mois du diagramme",
      "questions": [
        {
          "q": "Quel mois est plus ensoleillé que septembre mais moins que juin ?",
          "a": "juillet",
          "o": [
            "octobre",
            "février",
            "décembre",
            "juillet"
          ],
          "e": "يوليو ١٣٫٨ أكبر من ١٢٫٣ وأصغر من ١٤.",
          "d": 3
        },
        {
          "q": "Entre avril et août, quel mois a le plus de soleil ?",
          "a": "août",
          "o": [
            "les deux pareils",
            "aucun des deux",
            "août",
            "avril"
          ],
          "e": "أغسطس ١٣٫٢ أكبر من أبريل ١٢٫٩.",
          "d": 2
        },
        {
          "q": "Quel est l'ordre croissant de ces trois valeurs : 12,9 · 12,3 · 13,2 ?",
          "a": "12,3 &lt; 12,9 &lt; 13,2",
          "o": [
            "12,9 &lt; 12,3 &lt; 13,2",
            "13,2 &lt; 12,9 &lt; 12,3",
            "12,3 &lt; 13,2 &lt; 12,9",
            "12,3 &lt; 12,9 &lt; 13,2"
          ],
          "e": "من الأصغر: ١٢٫٣ ثم ١٢٫٩ ثم ١٣٫٢.",
          "d": 3
        },
        {
          "q": "Combien de mois ont plus de 13 heures de soleil ?",
          "a": "4",
          "o": [
            "6",
            "3",
            "5",
            "4"
          ],
          "e": "مايو ١٣٫٦ ويونيو ١٤ ويوليو ١٣٫٨ وأغسطس ١٣٫٢، أي ٤ أشهر.",
          "d": 3
        },
        {
          "q": "Combien de mois ont moins de 11 heures de soleil ?",
          "a": "3",
          "o": [
            "4",
            "5",
            "2",
            "3"
          ],
          "e": "يناير ١٠٫٥ ونوفمبر ١٠٫٧ وديسمبر ١٠٫٣، أي ٣ أشهر.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 12 — Décomposer 12,42",
      "questions": [
        {
          "q": "12,42 = 10 + 2 + 0,4 + ... ?",
          "a": "0,02",
          "o": [
            "2",
            "0,002",
            "0,02",
            "0,2"
          ],
          "e": "١٢٫٤٢ = ١٠ + ٢ + ٠٫٤ + ٠٫٠٢.",
          "d": 2
        },
        {
          "q": "12,42 = 12 + ... ?",
          "a": "0,42",
          "o": [
            "0,042",
            "4,2",
            "42",
            "0,42"
          ],
          "e": "١٢٫٤٢ = ١٢ + ٠٫٤٢.",
          "d": 3
        },
        {
          "q": "12,42 = 12,4 + ... ?",
          "a": "0,02",
          "o": [
            "0,2",
            "0,4",
            "2",
            "0,02"
          ],
          "e": "١٢٫٤٢ = ١٢٫٤ + ٠٫٠٢.",
          "d": 3
        },
        {
          "q": "Dans 12,42, quel est le chiffre des dixièmes ?",
          "a": "4",
          "o": [
            "1",
            "2",
            "0",
            "4"
          ],
          "e": "١٢٫٤٢: رقم الأعشار ٤.",
          "d": 3
        },
        {
          "q": "Dans 12,42, quel est le chiffre des centièmes ?",
          "a": "2",
          "o": [
            "1",
            "2",
            "4",
            "0"
          ],
          "e": "١٢٫٤٢: رقم الأجزاء من المئة ٢.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 13 — Décomposer 21,045",
      "questions": [
        {
          "q": "21,045 = 20 + 1 + ... ?",
          "a": "0,045",
          "o": [
            "45",
            "0,45",
            "0,045",
            "0,0045"
          ],
          "e": "٢١٫٠٤٥ = ٢٠ + ١ + ٠٫٠٤٥.",
          "d": 2
        },
        {
          "q": "Dans 21,045, quel est le chiffre des centièmes ?",
          "a": "4",
          "o": [
            "1",
            "4",
            "5",
            "0"
          ],
          "e": "٢١٫٠٤٥: رقم الأجزاء من المئة ٤.",
          "d": 1
        },
        {
          "q": "Dans 21,045, quel est le chiffre des millièmes ?",
          "a": "5",
          "o": [
            "5",
            "4",
            "2",
            "0"
          ],
          "e": "٢١٫٠٤٥: رقم الأجزاء من الألف ٥.",
          "d": 0
        },
        {
          "q": "Dans 21,045, quel est le chiffre des dixièmes ?",
          "a": "0",
          "o": [
            "0",
            "4",
            "2",
            "5"
          ],
          "e": "٢١٫٠٤٥: رقم الأعشار ٠.",
          "d": 0
        },
        {
          "q": "21,045 = 21 + ... ?",
          "a": "0,045",
          "o": [
            "0,045",
            "4,5",
            "0,0045",
            "0,45"
          ],
          "e": "٢١٫٠٤٥ = ٢١ + ٠٫٠٤٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 13 — Décomposer 14,932",
      "questions": [
        {
          "q": "14,932 = 10 + 4 + 0,9 + 0,03 + ... ?",
          "a": "0,002",
          "o": [
            "2",
            "0,002",
            "0,02",
            "0,2"
          ],
          "e": "١٤٫٩٣٢ = ١٠ + ٤ + ٠٫٩ + ٠٫٠٣ + ٠٫٠٠٢.",
          "d": 1
        },
        {
          "q": "Dans 14,932, quel est le chiffre des centièmes ?",
          "a": "3",
          "o": [
            "9",
            "2",
            "4",
            "3"
          ],
          "e": "١٤٫٩٣٢: رقم الأجزاء من المئة ٣.",
          "d": 3
        },
        {
          "q": "Dans 14,932, quel est le chiffre des millièmes ?",
          "a": "2",
          "o": [
            "1",
            "9",
            "2",
            "3"
          ],
          "e": "١٤٫٩٣٢: رقم الأجزاء من الألف ٢.",
          "d": 2
        },
        {
          "q": "14,932 = 14 + ... ?",
          "a": "0,932",
          "o": [
            "0,0932",
            "932",
            "0,932",
            "9,32"
          ],
          "e": "١٤٫٩٣٢ = ١٤ + ٠٫٩٣٢.",
          "d": 2
        },
        {
          "q": "14,932 = 14,9 + ... ?",
          "a": "0,032",
          "o": [
            "0,032",
            "32",
            "0,0032",
            "0,32"
          ],
          "e": "١٤٫٩٣٢ = ١٤٫٩ + ٠٫٠٣٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 13 — Décomposer 231,128",
      "questions": [
        {
          "q": "231,128 = 200 + 30 + 1 + 0,1 + 0,02 + ... ?",
          "a": "0,008",
          "o": [
            "0,008",
            "0,08",
            "8",
            "0,8"
          ],
          "e": "٢٣١٫١٢٨ = ٢٠٠ + ٣٠ + ١ + ٠٫١ + ٠٫٠٢ + ٠٫٠٠٨.",
          "d": 0
        },
        {
          "q": "Dans 231,128, quel est le chiffre des dixièmes ?",
          "a": "1",
          "o": [
            "3",
            "2",
            "1",
            "8"
          ],
          "e": "٢٣١٫١٢٨: رقم الأعشار ١.",
          "d": 2
        },
        {
          "q": "Dans 231,128, quel est le chiffre des centièmes ?",
          "a": "2",
          "o": [
            "3",
            "2",
            "8",
            "1"
          ],
          "e": "٢٣١٫١٢٨: رقم الأجزاء من المئة ٢.",
          "d": 1
        },
        {
          "q": "Dans 231,128, quel est le chiffre des millièmes ?",
          "a": "8",
          "o": [
            "3",
            "8",
            "1",
            "2"
          ],
          "e": "٢٣١٫١٢٨: رقم الأجزاء من الألف ٨.",
          "d": 1
        },
        {
          "q": "231,128 = 231 + ... ?",
          "a": "0,128",
          "o": [
            "0,0128",
            "0,128",
            "128",
            "1,28"
          ],
          "e": "٢٣١٫١٢٨ = ٢٣١ + ٠٫١٢٨.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 14 — Décomposer 508,17",
      "questions": [
        {
          "q": "508,17 = 500 + 8 + 0,1 + ... ?",
          "a": "0,07",
          "o": [
            "7",
            "0,7",
            "0,07",
            "0,007"
          ],
          "e": "٥٠٨٫١٧ = ٥٠٠ + ٨ + ٠٫١ + ٠٫٠٧.",
          "d": 2
        },
        {
          "q": "Dans 508,17, quel est le chiffre des dixièmes ?",
          "a": "1",
          "o": [
            "0",
            "7",
            "1",
            "5"
          ],
          "e": "٥٠٨٫١٧: رقم الأعشار ١.",
          "d": 2
        },
        {
          "q": "Dans 508,17, quel est le chiffre des centièmes ?",
          "a": "7",
          "o": [
            "1",
            "8",
            "5",
            "7"
          ],
          "e": "٥٠٨٫١٧: رقم الأجزاء من المئة ٧.",
          "d": 3
        },
        {
          "q": "508,17 = 508 + ... ?",
          "a": "0,17",
          "o": [
            "1,7",
            "0,017",
            "17",
            "0,17"
          ],
          "e": "٥٠٨٫١٧ = ٥٠٨ + ٠٫١٧.",
          "d": 3
        },
        {
          "q": "Combien de centièmes y a-t-il dans 508,17 ?",
          "a": "50 817",
          "o": [
            "50 817",
            "5 081",
            "5 081,7",
            "508"
          ],
          "e": "٥٠٨٫١٧ = ٥٠٨١٧ جزءًا من المئة.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-4",
  "title": "Comparer des nombres décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس الرابع «Comparer des nombres décimaux» (صفحات ١٥ و١٦). نقارن عددين عشريين بمقارنة الجزء الصحيح أولًا، ثم الأعشار، ثم الأجزاء من المئة، ثم الأجزاء من الألف. وإضافة الأصفار بعد آخر رقم عشري لا تغيّر قيمة العدد.",
  "sections": [
    {
      "icon": "🌡️",
      "h": "صفحة ١٥ — Accès « Comparer des températures à l'oasis »",
      "html": "<p>درجات حرارة مسجّلة في يوم من مايو: ٢٩٫٩ · ٣٠٫٢ · ٣٦٫٥ · ٣٥٫٦ · ٤٠٫٥ · ٤١٫٠ · ٣٥٫٢ · ٣٤٫٧ · ٣٨٫٨٠ · ٣٨٫٨ درجة مئوية.</p>"
    },
    {
      "icon": "⚖️",
      "h": "صفحة ١٥ — Construis : استخدام الرموز",
      "html": "<p>نستخدم «أكبر من» و«أصغر من» و«يساوي». مثال: ٤٥٫٠٥٧ أصغر من ٤٥٫١٠٠ لأن الأعشار ٠ أصغر من ١.</p>"
    },
    {
      "icon": "🔍",
      "h": "صفحة ١٦ — Choisis le plus grand / le plus petit",
      "html": "<p>لمعرفة الأكبر أو الأصغر نكتب كل الأعداد بنفس عدد الأرقام العشرية، ثم نقارن رقمًا برقم من اليسار.</p>"
    },
    {
      "icon": "🧠",
      "h": "صفحة ١٦ — Fais les liens « Écrire en maths »",
      "html": "<p>أحيانًا يكون العدد الذي فيه أرقام عشرية أكثر هو الأصغر: ٢٫٠١ أصغر من ٢٫٠٩٩. وإضافة الأصفار لا تغيّر: ٣٤٫٥ = ٣٤٫٥٠٠.</p>"
    }
  ],
  "terms": [
    {
      "w": "comparer",
      "m": "يقارن"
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
      "w": "égal à",
      "m": "يساوي"
    },
    {
      "w": "le plus grand nombre",
      "m": "أكبر عدد"
    }
  ],
  "levels": [
    {
      "title": "Page 15 — Accès : comparer les températures",
      "questions": [
        {
          "q": "Quel symbole met-on entre 29,9° et 30,2° ?",
          "a": "plus petit que",
          "o": [
            "plus petit que",
            "aucun des deux",
            "plus grand que",
            "égal à"
          ],
          "e": "٢٩٫٩ أصغر من ٣٠٫٢ لأن الجزء الصحيح ٢٩ أقل من ٣٠.",
          "d": 0
        },
        {
          "q": "Quel symbole met-on entre 36,5° et 35,6° ?",
          "a": "plus grand que",
          "o": [
            "plus petit que",
            "plus grand que",
            "égal à",
            "aucun des deux"
          ],
          "e": "٣٦٫٥ أكبر من ٣٥٫٦ لأن ٦ أكبر من ٥.",
          "d": 1
        },
        {
          "q": "Quel symbole met-on entre 40,5° et 41,0° ?",
          "a": "plus petit que",
          "o": [
            "plus petit que",
            "égal à",
            "aucun des deux",
            "plus grand que"
          ],
          "e": "٤٠٫٥ أصغر من ٤١٫٠ لأن ٤٠ أقل من ٤١.",
          "d": 0
        },
        {
          "q": "Quel symbole met-on entre 35,2° et 34,7° ?",
          "a": "plus grand que",
          "o": [
            "aucun des deux",
            "plus grand que",
            "plus petit que",
            "égal à"
          ],
          "e": "٣٥٫٢ أكبر من ٣٤٫٧.",
          "d": 1
        },
        {
          "q": "Quel symbole met-on entre 38,80° et 38,8° ?",
          "a": "égal à",
          "o": [
            "égal à",
            "aucun des deux",
            "plus petit que",
            "plus grand que"
          ],
          "e": "٣٨٫٨٠ = ٣٨٫٨، الصفر الأخير لا يغيّر القيمة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 15 — Comparer 45,057 · 98,013 · 50,009",
      "questions": [
        {
          "q": "Quel symbole met-on entre 45,057 et 45,100 ?",
          "a": "plus petit que",
          "o": [
            "égal à",
            "plus petit que",
            "plus grand que",
            "aucun des deux"
          ],
          "e": "٤٥٫٠٥٧ أصغر من ٤٥٫١٠٠: الأعشار ٠ أصغر من ١.",
          "d": 1
        },
        {
          "q": "Quel symbole met-on entre 98,013 et 98,101 ?",
          "a": "plus petit que",
          "o": [
            "aucun des deux",
            "plus petit que",
            "égal à",
            "plus grand que"
          ],
          "e": "٩٨٫٠١٣ أصغر من ٩٨٫١٠١: الأعشار ٠ أصغر من ١.",
          "d": 1
        },
        {
          "q": "Quel symbole met-on entre 50,009 et 50,100 ?",
          "a": "plus petit que",
          "o": [
            "plus grand que",
            "plus petit que",
            "aucun des deux",
            "égal à"
          ],
          "e": "٥٠٫٠٠٩ أصغر من ٥٠٫١٠٠.",
          "d": 1
        },
        {
          "q": "Lequel est le plus grand : 45,057 ou 45,100 ?",
          "a": "45,100",
          "o": [
            "45,057",
            "on ne peut pas savoir",
            "45,100",
            "les deux sont égaux"
          ],
          "e": "٤٥٫١٠٠ أكبر من ٤٥٫٠٥٧.",
          "d": 2
        },
        {
          "q": "Lequel est le plus petit : 98,013 ou 98,101 ?",
          "a": "98,013",
          "o": [
            "98,101",
            "les deux sont égaux",
            "98,013",
            "on ne peut pas savoir"
          ],
          "e": "٩٨٫٠١٣ أصغر من ٩٨٫١٠١.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 15 — Comparer 10,1 · 2,01 · 34,5",
      "questions": [
        {
          "q": "Quel symbole met-on entre 10,1 et 10,011 ?",
          "a": "plus grand que",
          "o": [
            "plus petit que",
            "plus grand que",
            "aucun des deux",
            "égal à"
          ],
          "e": "١٠٫١ = ١٠٫١٠٠ وهي أكبر من ١٠٫٠١١.",
          "d": 1
        },
        {
          "q": "Quel symbole met-on entre 2,01 et 2,099 ?",
          "a": "plus petit que",
          "o": [
            "aucun des deux",
            "plus petit que",
            "plus grand que",
            "égal à"
          ],
          "e": "٢٫٠١ = ٢٫٠١٠ وهي أصغر من ٢٫٠٩٩.",
          "d": 1
        },
        {
          "q": "Quel symbole met-on entre 34,5 et 34,500 ?",
          "a": "égal à",
          "o": [
            "plus grand que",
            "égal à",
            "plus petit que",
            "aucun des deux"
          ],
          "e": "٣٤٫٥ = ٣٤٫٥٠٠.",
          "d": 1
        },
        {
          "q": "Lequel est le plus grand : 10,1 ou 10,011 ?",
          "a": "10,1",
          "o": [
            "les deux sont égaux",
            "on ne peut pas savoir",
            "10,1",
            "10,011"
          ],
          "e": "١٠٫١٠٠ أكبر من ١٠٫٠١١.",
          "d": 2
        },
        {
          "q": "Lequel est le plus petit : 2,01 ou 2,099 ?",
          "a": "2,01",
          "o": [
            "on ne peut pas savoir",
            "2,099",
            "2,01",
            "les deux sont égaux"
          ],
          "e": "٢٫٠١٠ أصغر من ٢٫٠٩٩.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 16 — Exercice 7 : choisir le plus grand nombre",
      "questions": [
        {
          "q": "Parmi 1,401 · 1,341 · 1,440 · 1,055, quel est le plus grand nombre ?",
          "a": "1,440",
          "o": [
            "1,440",
            "1,401",
            "1,341",
            "1,055"
          ],
          "e": "١٫٤٤٠ أكبر من ١٫٤٠١ ومن ١٫٣٤١ ومن ١٫٠٥٥.",
          "d": 0
        },
        {
          "q": "Parmi 1,3 · 1,30 · 1,28 · 1,49, quel est le plus grand nombre ?",
          "a": "1,49",
          "o": [
            "1,49",
            "1,28",
            "1,30",
            "1,3"
          ],
          "e": "١٫٤٩ أكبر من ١٫٣٠ ومن ١٫٢٨.",
          "d": 0
        },
        {
          "q": "Dans la liste complète de l'exercice 7, quel est le plus grand nombre ?",
          "a": "1,49",
          "o": [
            "1,440",
            "1,30",
            "1,49",
            "1,401"
          ],
          "e": "١٫٤٩ هو الأكبر في القائمة كلها.",
          "d": 2
        },
        {
          "q": "Parmi 1,401 et 1,341, quel est le plus grand ?",
          "a": "1,401",
          "o": [
            "on ne peut pas savoir",
            "1,341",
            "1,401",
            "les deux sont égaux"
          ],
          "e": "١٫٤٠١ أكبر من ١٫٣٤١.",
          "d": 2
        },
        {
          "q": "Parmi 1,055 et 1,3, quel est le plus grand ?",
          "a": "1,3",
          "o": [
            "1,3",
            "1,055",
            "les deux sont égaux",
            "on ne peut pas savoir"
          ],
          "e": "١٫٣٠٠ أكبر من ١٫٠٥٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 16 — Exercice 8 : choisir le plus petit nombre",
      "questions": [
        {
          "q": "Parmi 20,09 · 20,1 · 20,001 · 20,011, quel est le plus petit nombre ?",
          "a": "20,001",
          "o": [
            "20,1",
            "20,011",
            "20,09",
            "20,001"
          ],
          "e": "٢٠٫٠٠١ هو الأصغر: الأعشار صفر والأجزاء من المئة صفر.",
          "d": 3
        },
        {
          "q": "Dans la liste complète de l'exercice 8, quel est le plus petit nombre ?",
          "a": "20,001",
          "o": [
            "20,001",
            "20,011",
            "20,09",
            "20,010"
          ],
          "e": "٢٠٫٠٠١ هو الأصغر في القائمة كلها.",
          "d": 0
        },
        {
          "q": "Parmi 20,9 et 20,21, quel est le plus grand ?",
          "a": "20,9",
          "o": [
            "on ne peut pas savoir",
            "20,21",
            "les deux sont égaux",
            "20,9"
          ],
          "e": "٢٠٫٩٠ أكبر من ٢٠٫٢١.",
          "d": 3
        },
        {
          "q": "Parmi 20,011 et 20,010, quel est le plus grand ?",
          "a": "20,011",
          "o": [
            "20,011",
            "20,010",
            "on ne peut pas savoir",
            "les deux sont égaux"
          ],
          "e": "٢٠٫٠١١ أكبر من ٢٠٫٠١٠.",
          "d": 0
        },
        {
          "q": "Parmi 20,1 et 20,10, quelle est la comparaison correcte ?",
          "a": "les deux nombres sont égaux",
          "o": [
            "20,1 est plus grand",
            "20,10 est plus grand",
            "les deux nombres sont égaux",
            "on ne peut pas savoir"
          ],
          "e": "٢٠٫١ = ٢٠٫١٠، الصفر الأخير لا يغيّر القيمة.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 15 — Ajouter des zéros pour comparer",
      "questions": [
        {
          "q": "Combien de zéros faut-il ajouter à 34,5 pour l'écrire 34,500 ?",
          "a": "2",
          "o": [
            "0",
            "3",
            "2",
            "1"
          ],
          "e": "٣٤٫٥ ← ٣٤٫٥٠٠: نضيف صفرين.",
          "d": 2
        },
        {
          "q": "Combien de zéros faut-il ajouter à 1,3 pour l'écrire 1,30 ?",
          "a": "1",
          "o": [
            "3",
            "2",
            "1",
            "0"
          ],
          "e": "١٫٣ ← ١٫٣٠: صفر واحد.",
          "d": 2
        },
        {
          "q": "Combien de zéros faut-il ajouter à 38,8 pour l'écrire 38,80 ?",
          "a": "1",
          "o": [
            "1",
            "3",
            "2",
            "0"
          ],
          "e": "٣٨٫٨ ← ٣٨٫٨٠: صفر واحد.",
          "d": 0
        },
        {
          "q": "Combien de zéros faut-il ajouter à 20,1 pour l'écrire 20,10 ?",
          "a": "1",
          "o": [
            "3",
            "2",
            "1",
            "0"
          ],
          "e": "٢٠٫١ ← ٢٠٫١٠: صفر واحد.",
          "d": 2
        },
        {
          "q": "Combien de chiffres après la virgule a le nombre 2,01 ?",
          "a": "2",
          "o": [
            "3",
            "0",
            "2",
            "1"
          ],
          "e": "٢٫٠١ فيه رقمان بعد الفاصلة: ٠ و١.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 16 — Ranger des nombres décimaux",
      "questions": [
        {
          "q": "Range du plus petit au plus grand : 1,3 · 1,28 · 1,49",
          "a": "1,28 &lt; 1,3 &lt; 1,49",
          "o": [
            "1,28 &lt; 1,3 &lt; 1,49",
            "1,49 &lt; 1,3 &lt; 1,28",
            "1,3 &lt; 1,28 &lt; 1,49",
            "1,28 &lt; 1,49 &lt; 1,3"
          ],
          "e": "١٫٢٨ ثم ١٫٣٠ ثم ١٫٤٩.",
          "d": 0
        },
        {
          "q": "Range du plus petit au plus grand : 20,001 · 20,09 · 20,9",
          "a": "20,001 &lt; 20,09 &lt; 20,9",
          "o": [
            "20,09 &lt; 20,001 &lt; 20,9",
            "20,001 &lt; 20,09 &lt; 20,9",
            "20,001 &lt; 20,9 &lt; 20,09",
            "20,9 &lt; 20,09 &lt; 20,001"
          ],
          "e": "٢٠٫٠٠١ ثم ٢٠٫٠٩ ثم ٢٠٫٩٠.",
          "d": 1
        },
        {
          "q": "Range du plus petit au plus grand : 29,9 · 30,2 · 40,5",
          "a": "29,9 &lt; 30,2 &lt; 40,5",
          "o": [
            "29,9 &lt; 40,5 &lt; 30,2",
            "29,9 &lt; 30,2 &lt; 40,5",
            "40,5 &lt; 30,2 &lt; 29,9",
            "30,2 &lt; 29,9 &lt; 40,5"
          ],
          "e": "٢٩٫٩ ثم ٣٠٫٢ ثم ٤٠٫٥.",
          "d": 1
        },
        {
          "q": "Range du plus petit au plus grand : 35,2 · 34,7 · 36,5",
          "a": "34,7 &lt; 35,2 &lt; 36,5",
          "o": [
            "34,7 &lt; 35,2 &lt; 36,5",
            "35,2 &lt; 34,7 &lt; 36,5",
            "36,5 &lt; 35,2 &lt; 34,7",
            "34,7 &lt; 36,5 &lt; 35,2"
          ],
          "e": "٣٤٫٧ ثم ٣٥٫٢ ثم ٣٦٫٥.",
          "d": 0
        },
        {
          "q": "Range du plus petit au plus grand : 45,057 · 50,009 · 45,100",
          "a": "45,057 &lt; 45,100 &lt; 50,009",
          "o": [
            "45,057 &lt; 50,009 &lt; 45,100",
            "45,057 &lt; 45,100 &lt; 50,009",
            "45,100 &lt; 45,057 &lt; 50,009",
            "50,009 &lt; 45,100 &lt; 45,057"
          ],
          "e": "٤٥٫٠٥٧ ثم ٤٥٫١٠٠ ثم ٥٠٫٠٠٩.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 15 — Les chiffres des nombres comparés",
      "questions": [
        {
          "q": "Dans 45,057, quel est le chiffre des centièmes ?",
          "a": "5",
          "o": [
            "0",
            "7",
            "5",
            "4"
          ],
          "e": "٤٥٫٠٥٧: رقم الأجزاء من المئة ٥.",
          "d": 2
        },
        {
          "q": "Dans 98,101, quel est le chiffre des millièmes ?",
          "a": "1",
          "o": [
            "8",
            "1",
            "9",
            "0"
          ],
          "e": "٩٨٫١٠١: رقم الأجزاء من الألف ١.",
          "d": 1
        },
        {
          "q": "Dans 50,009, quel est le chiffre des dixièmes ?",
          "a": "0",
          "o": [
            "1",
            "0",
            "9",
            "5"
          ],
          "e": "٥٠٫٠٠٩: رقم الأعشار ٠.",
          "d": 1
        },
        {
          "q": "Dans 2,099, quel est le chiffre des millièmes ?",
          "a": "9",
          "o": [
            "9",
            "0",
            "2",
            "1"
          ],
          "e": "٢٫٠٩٩: رقم الأجزاء من الألف ٩.",
          "d": 0
        },
        {
          "q": "Dans 10,011, quel est le chiffre des centièmes ?",
          "a": "1",
          "o": [
            "0",
            "1",
            "3",
            "2"
          ],
          "e": "١٠٫٠١١: رقم الأجزاء من المئة ١.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 15 — Comparer les températures de l'oasis",
      "questions": [
        {
          "q": "Quelle température est la plus élevée : 40,5° ou 41,0° ?",
          "a": "41,0°",
          "o": [
            "40,5°",
            "on ne peut pas savoir",
            "41,0°",
            "les deux sont égales"
          ],
          "e": "٤١٫٠ أكبر من ٤٠٫٥.",
          "d": 2
        },
        {
          "q": "Quelle température est la plus basse : 29,9° ou 30,2° ?",
          "a": "29,9°",
          "o": [
            "30,2°",
            "les deux sont égales",
            "on ne peut pas savoir",
            "29,9°"
          ],
          "e": "٢٩٫٩ أصغر من ٣٠٫٢.",
          "d": 3
        },
        {
          "q": "35,2° est-elle plus élevée que 34,7° ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "oui",
            "les deux sont égales",
            "non"
          ],
          "e": "٣٥٫٢ أكبر من ٣٤٫٧.",
          "d": 1
        },
        {
          "q": "38,80° et 38,8° : quelle est la comparaison correcte ?",
          "a": "les deux températures sont égales",
          "o": [
            "38,8° est plus élevée",
            "les deux températures sont égales",
            "38,80° est plus élevée",
            "on ne peut pas savoir"
          ],
          "e": "٣٨٫٨٠ = ٣٨٫٨.",
          "d": 1
        },
        {
          "q": "Quelle est la température la plus élevée de la journée : 35,6° ou 36,5° ?",
          "a": "36,5°",
          "o": [
            "on ne peut pas savoir",
            "les deux sont égales",
            "36,5°",
            "35,6°"
          ],
          "e": "٣٦٫٥ أكبر من ٣٥٫٦.",
          "d": 2
        }
      ]
    },
    {
      "title": "Révisions : vrai ou faux sur la comparaison",
      "questions": [
        {
          "q": "45,100 est-il plus grand que 45,057 ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "oui",
            "les deux sont égaux",
            "non"
          ],
          "e": "٤٥٫١٠٠ أكبر من ٤٥٫٠٥٧.",
          "d": 1
        },
        {
          "q": "98,101 est-il plus grand que 98,013 ?",
          "a": "oui",
          "o": [
            "les deux sont égaux",
            "non",
            "on ne peut pas savoir",
            "oui"
          ],
          "e": "٩٨٫١٠١ أكبر من ٩٨٫٠١٣.",
          "d": 3
        },
        {
          "q": "50,100 est-il plus grand que 50,009 ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "non",
            "oui",
            "les deux sont égaux"
          ],
          "e": "٥٠٫١٠٠ أكبر من ٥٠٫٠٠٩.",
          "d": 2
        },
        {
          "q": "10,011 est-il plus grand que 10,1 ?",
          "a": "non",
          "o": [
            "les deux sont égaux",
            "oui",
            "on ne peut pas savoir",
            "non"
          ],
          "e": "١٠٫٠١١ أصغر من ١٠٫١٠٠.",
          "d": 3
        },
        {
          "q": "2,099 est-il plus petit que 2,01 ?",
          "a": "non",
          "o": [
            "non",
            "oui",
            "on ne peut pas savoir",
            "les deux sont égaux"
          ],
          "e": "٢٫٠٩٩ أكبر من ٢٫٠١٠.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-5",
  "title": "Arrondir les décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس الخامس «Arrondir les décimaux» (صفحات ١٧ إلى ١٩). نتعلّم تقريب الأعداد العشرية إلى أقرب عدد صحيح، أو أقرب عُشر، أو أقرب جزء من المئة، بالنظر إلى الرقم الذي يلي المنزلة المطلوبة: لو كان ٥ أو أكثر نزيد واحدًا، ولو كان أقل من ٥ نتركه.",
  "sections": [
    {
      "icon": "💧",
      "h": "صفحة ١٧ — Accès « Les erreurs d'analyse »",
      "html": "<p>تلميذ أراد تقريب مساحة البحيرة العليا إلى أقرب عدد صحيح، فقرّب ٥٠٫٩٠ كم² إلى ٥٠٫٠٠ كم². التقريب الصحيح ٥١ كم²، لأن ٩ أعشار أكبر من ٥.</p>"
    },
    {
      "icon": "📏",
      "h": "صفحة ١٧ — Arrondir 7,7 et 15,36 à l'unité",
      "html": "<p>٧٫٧ بين ٧ و٨ وأقرب إلى ٨، فالتقريب ٨. و١٥٫٣٦ بين ١٥ و١٦ وأقرب إلى ١٥، فالتقريب ١٥.</p>"
    },
    {
      "icon": "🎯",
      "h": "صفحة ١٨ — Arrondir au dixième et au centième",
      "html": "<p>٣٫٥٤ إلى أقرب عُشر = ٣٫٥ لأن رقم الأجزاء من المئة ٤ أقل من ٥. و١٫٢٧٧ إلى أقرب جزء من المئة = ١٫٢٨ لأن رقم الأجزاء من الألف ٧ أكبر من ٥.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ١٩ — Le tableau de 56,284",
      "html": "<p>٥٦٫٢٨٤: إلى أقرب عدد صحيح ٥٦، إلى أقرب عُشر ٥٦٫٣، إلى أقرب جزء من المئة ٥٦٫٢٨.</p>"
    }
  ],
  "terms": [
    {
      "w": "arrondir",
      "m": "يقرّب"
    },
    {
      "w": "au dixième près",
      "m": "إلى أقرب عُشر"
    },
    {
      "w": "au centième près",
      "m": "إلى أقرب جزء من المئة"
    },
    {
      "w": "à l'entier le plus proche",
      "m": "إلى أقرب عدد صحيح"
    },
    {
      "w": "le milieu",
      "m": "المنتصف"
    }
  ],
  "levels": [
    {
      "title": "Page 17 — Accès : l'erreur d'analyse",
      "questions": [
        {
          "q": "Quel est l'arrondi correct de 50,90 km² au nombre entier le plus proche ?",
          "a": "51",
          "o": [
            "51",
            "50",
            "52",
            "50,9"
          ],
          "e": "٥٠٫٩٠ أقرب إلى ٥١ من ٥٠، لأن رقم الأعشار ٩.",
          "d": 0
        },
        {
          "q": "L'apprenant a écrit 50,00 km². Son résultat est-il correct ?",
          "a": "non, c'est une erreur",
          "o": [
            "on ne peut pas savoir",
            "oui, mais il manque l'unité",
            "oui, il est correct",
            "non, c'est une erreur"
          ],
          "e": "التقريب الصحيح ٥١ كم²، و٥٠٫٠٠ خطأ.",
          "d": 3
        },
        {
          "q": "Pourquoi l'apprenant a-t-il commis cette erreur ?",
          "a": "il a arrondi vers le bas au lieu de regarder le chiffre des dixièmes",
          "o": [
            "il a additionné au lieu d'arrondir",
            "il a mal lu la question",
            "il a confondu les unités",
            "il a arrondi vers le bas au lieu de regarder le chiffre des dixièmes"
          ],
          "e": "رقم الأعشار ٩ أكبر من ٥، فكان يجب أن يزيد واحدًا على الجزء الصحيح.",
          "d": 3
        },
        {
          "q": "50,90 est-il plus proche de 50 ou de 51 ?",
          "a": "de 51",
          "o": [
            "de 50",
            "de 51",
            "on ne peut pas savoir",
            "il est exactement au milieu"
          ],
          "e": "٥٠٫٩٠ أقرب إلى ٥١.",
          "d": 1
        },
        {
          "q": "Quelle est la différence entre 51 et 50,90 ?",
          "a": "0,1",
          "o": [
            "0,01",
            "0,1",
            "1",
            "0,9"
          ],
          "e": "٥١ − ٥٠٫٩٠ = ٠٫١.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 17 — Arrondir à l'unité la plus proche",
      "questions": [
        {
          "q": "Arrondis 7,7 à l'unité la plus proche.",
          "a": "8",
          "o": [
            "7",
            "7,7",
            "8",
            "9"
          ],
          "e": "٧٫٧ أقرب إلى ٨ لأن رقم الأعشار ٧.",
          "d": 2
        },
        {
          "q": "Arrondis 15,36 au nombre entier le plus proche.",
          "a": "15",
          "o": [
            "15",
            "15,4",
            "16",
            "14"
          ],
          "e": "١٥٫٣٦ أقرب إلى ١٥ لأن رقم الأعشار ٣.",
          "d": 0
        },
        {
          "q": "Arrondis 56,284 au nombre entier le plus proche.",
          "a": "56",
          "o": [
            "56,3",
            "57",
            "55",
            "56"
          ],
          "e": "٥٦٫٢٨٤ أقرب إلى ٥٦ لأن رقم الأعشار ٢.",
          "d": 3
        },
        {
          "q": "Arrondis 31,45 au nombre entier le plus proche.",
          "a": "31",
          "o": [
            "32",
            "30",
            "31,5",
            "31"
          ],
          "e": "٣١٫٤٥ أقرب إلى ٣١ لأن رقم الأعشار ٤.",
          "d": 3
        },
        {
          "q": "Arrondis 36,921 au nombre entier le plus proche.",
          "a": "37",
          "o": [
            "38",
            "36,9",
            "36",
            "37"
          ],
          "e": "٣٦٫٩٢١ أقرب إلى ٣٧ لأن رقم الأعشار ٩.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 18 — Arrondir au dixième près",
      "questions": [
        {
          "q": "Arrondis 3,54 au dixième près.",
          "a": "3,5",
          "o": [
            "3,5",
            "3,6",
            "4",
            "3,54"
          ],
          "e": "رقم الأجزاء من المئة ٤ أقل من ٥، فنترك العُشر ٣٫٥.",
          "d": 0
        },
        {
          "q": "Arrondis 1,277 au dixième près.",
          "a": "1,3",
          "o": [
            "1,27",
            "1,3",
            "1,2",
            "1,28"
          ],
          "e": "رقم الأجزاء من المئة ٧ أكبر من ٥، فالعُشر يصبح ٣.",
          "d": 1
        },
        {
          "q": "Arrondis 15,36 au dixième près.",
          "a": "15,4",
          "o": [
            "15,36",
            "16",
            "15,4",
            "15,3"
          ],
          "e": "رقم الأجزاء من المئة ٦ أكبر من ٥، فـ١٥٫٣ تصبح ١٥٫٤.",
          "d": 2
        },
        {
          "q": "Arrondis 56,284 au dixième près.",
          "a": "56,3",
          "o": [
            "56,2",
            "56,28",
            "57",
            "56,3"
          ],
          "e": "رقم الأجزاء من المئة ٨ أكبر من ٥، فـ٥٦٫٢ تصبح ٥٦٫٣.",
          "d": 3
        },
        {
          "q": "Arrondis 36,921 au dixième près.",
          "a": "36,9",
          "o": [
            "36,9",
            "36,92",
            "37",
            "36,8"
          ],
          "e": "رقم الأجزاء من المئة ٢ أقل من ٥، فنترك ٣٦٫٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 18 — Arrondir au centième près",
      "questions": [
        {
          "q": "Arrondis 1,277 au centième près.",
          "a": "1,28",
          "o": [
            "1,28",
            "1,278",
            "1,3",
            "1,27"
          ],
          "e": "رقم الأجزاء من الألف ٧ أكبر من ٥، فـ١٫٢٧ تصبح ١٫٢٨.",
          "d": 0
        },
        {
          "q": "Arrondis 56,284 au centième près.",
          "a": "56,28",
          "o": [
            "56,28",
            "56,3",
            "56,284",
            "56,29"
          ],
          "e": "رقم الأجزاء من الألف ٤ أقل من ٥، فنترك ٥٦٫٢٨.",
          "d": 0
        },
        {
          "q": "Arrondis 36,921 au centième près.",
          "a": "36,92",
          "o": [
            "36,9",
            "36,92",
            "37",
            "36,93"
          ],
          "e": "رقم الأجزاء من الألف ١ أقل من ٥، فنترك ٣٦٫٩٢.",
          "d": 1
        },
        {
          "q": "Arrondis 3,54 au centième près.",
          "a": "3,54",
          "o": [
            "3,5",
            "3,6",
            "3,55",
            "3,54"
          ],
          "e": "٣٫٥٤ فيها رقمان عشريان فقط، فتبقى كما هي.",
          "d": 3
        },
        {
          "q": "Arrondis 31,45 au centième près.",
          "a": "31,45",
          "o": [
            "31,5",
            "31,45",
            "31,46",
            "31,4"
          ],
          "e": "٣١٫٤٥ فيها رقمان عشريان، فتبقى كما هي.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 18 — Entre quels nombres se trouve le décimal ?",
      "questions": [
        {
          "q": "Entre quels nombres entiers se trouve 7,7 ?",
          "a": "entre 7 et 8",
          "o": [
            "entre 8 et 9",
            "entre 7 et 8",
            "entre 7 et 9",
            "entre 6 et 7"
          ],
          "e": "٧٫٧ بين ٧ و٨.",
          "d": 1
        },
        {
          "q": "Entre quels nombres entiers se trouve 15,36 ?",
          "a": "entre 15 et 16",
          "o": [
            "entre 14 et 15",
            "entre 15 et 17",
            "entre 15 et 16",
            "entre 16 et 17"
          ],
          "e": "١٥٫٣٦ بين ١٥ و١٦.",
          "d": 2
        },
        {
          "q": "Entre quels dixièmes se trouve 3,54 ?",
          "a": "entre 3,5 et 3,6",
          "o": [
            "entre 3,6 et 3,7",
            "entre 3,5 et 3,6",
            "entre 3,4 et 3,5",
            "entre 3,5 et 3,7"
          ],
          "e": "٣٫٥٤ بين ٣٫٥ و٣٫٦.",
          "d": 1
        },
        {
          "q": "Entre quels centièmes se trouve 1,277 ?",
          "a": "entre 1,27 et 1,28",
          "o": [
            "entre 1,28 et 1,29",
            "entre 1,27 et 1,28",
            "entre 1,26 et 1,27",
            "entre 1,2 et 1,3"
          ],
          "e": "١٫٢٧٧ بين ١٫٢٧ و١٫٢٨.",
          "d": 1
        },
        {
          "q": "Entre quels dixièmes se trouve 56,284 ?",
          "a": "entre 56,2 et 56,3",
          "o": [
            "entre 56,2 et 56,3",
            "entre 56,3 et 56,4",
            "entre 56,1 et 56,2",
            "entre 56 et 57"
          ],
          "e": "٥٦٫٢٨٤ بين ٥٦٫٢ و٥٦٫٣.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 18 — La règle d'arrondissement",
      "questions": [
        {
          "q": "Quand le chiffre qui suit la position d'arrondi est 5 ou plus, que fait-on ?",
          "a": "on ajoute 1 au chiffre de la position d'arrondi",
          "o": [
            "on ajoute 1 au chiffre de la position d'arrondi",
            "on enlève 1 au chiffre",
            "on garde le chiffre tel quel",
            "on met un zéro"
          ],
          "e": "لو الرقم التالي ٥ أو أكثر نزيد واحدًا على رقم المنزلة.",
          "d": 0
        },
        {
          "q": "Quand le chiffre qui suit la position d'arrondi est inférieur à 5, que fait-on ?",
          "a": "on garde le chiffre tel quel",
          "o": [
            "on double le chiffre",
            "on garde le chiffre tel quel",
            "on enlève 1 au chiffre",
            "on ajoute 1 au chiffre"
          ],
          "e": "لو الرقم التالي أقل من ٥ نترك رقم المنزلة كما هو.",
          "d": 1
        },
        {
          "q": "Pour arrondir 3,54 au dixième, quel chiffre regarde-t-on ?",
          "a": "le chiffre des centièmes",
          "o": [
            "le chiffre des millièmes",
            "le chiffre des dixièmes",
            "le chiffre des centièmes",
            "le chiffre des unités"
          ],
          "e": "ننظر إلى الرقم الذي يلي الأعشار، أي رقم الأجزاء من المئة وهو ٤.",
          "d": 2
        },
        {
          "q": "Pour arrondir 1,277 au centième, quel chiffre regarde-t-on ?",
          "a": "le chiffre des millièmes",
          "o": [
            "le chiffre des millièmes",
            "le chiffre des centièmes",
            "le chiffre des dixièmes",
            "le chiffre des unités"
          ],
          "e": "ننظر إلى الرقم الذي يلي الأجزاء من المئة، أي رقم الأجزاء من الألف وهو ٧.",
          "d": 0
        },
        {
          "q": "Pour arrondir 56,284 à l'unité, quel chiffre regarde-t-on ?",
          "a": "le chiffre des dixièmes",
          "o": [
            "le chiffre des unités",
            "le chiffre des millièmes",
            "le chiffre des centièmes",
            "le chiffre des dixièmes"
          ],
          "e": "ننظر إلى رقم الأعشار وهو ٢.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 19 — Le tableau de 56,284",
      "questions": [
        {
          "q": "Dans le tableau, quel est l'arrondi de 56,284 à l'entier le plus proche ?",
          "a": "56",
          "o": [
            "56",
            "56,28",
            "57",
            "56,3"
          ],
          "e": "٥٦٫٢٨٤ → ٥٦.",
          "d": 0
        },
        {
          "q": "Dans le tableau, quel est l'arrondi de 56,284 au dixième près ?",
          "a": "56,3",
          "o": [
            "56,28",
            "57",
            "56,2",
            "56,3"
          ],
          "e": "٥٦٫٢٨٤ → ٥٦٫٣.",
          "d": 3
        },
        {
          "q": "Dans le tableau, quel est l'arrondi de 56,284 au centième près ?",
          "a": "56,28",
          "o": [
            "56,284",
            "56,28",
            "56,3",
            "56,29"
          ],
          "e": "٥٦٫٢٨٤ → ٥٦٫٢٨.",
          "d": 1
        },
        {
          "q": "Dans 56,284, quel est le chiffre des millièmes ?",
          "a": "4",
          "o": [
            "8",
            "4",
            "2",
            "5"
          ],
          "e": "٥٦٫٢٨٤: رقم الأجزاء من الألف ٤.",
          "d": 1
        },
        {
          "q": "Combien y a-t-il de chiffres après la virgule dans 56,284 ?",
          "a": "3",
          "o": [
            "1",
            "4",
            "3",
            "2"
          ],
          "e": "٥٦٫٢٨٤: ثلاثة أرقام بعد الفاصلة.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 19 — Les cascades de Wadi El Rayan",
      "questions": [
        {
          "q": "La distance entre les chutes est d'environ 30 à 35 mètres. Arrondis 31,45 m à l'unité la plus proche.",
          "a": "31",
          "o": [
            "31,5",
            "30",
            "31",
            "32"
          ],
          "e": "٣١٫٤٥ → ٣١.",
          "d": 2
        },
        {
          "q": "Arrondis 36,921 m au centième près.",
          "a": "36,92",
          "o": [
            "37",
            "36,92",
            "36,93",
            "36,9"
          ],
          "e": "٣٦٫٩٢١ → ٣٦٫٩٢.",
          "d": 1
        },
        {
          "q": "Arrondis 36,921 m au dixième près.",
          "a": "36,9",
          "o": [
            "36,9",
            "36,8",
            "37",
            "36,92"
          ],
          "e": "٣٦٫٩٢١ → ٣٦٫٩.",
          "d": 0
        },
        {
          "q": "La largeur de l'île est comprise entre 20 et 50 mètres. Arrondis 31,45 m au centième près.",
          "a": "31,45",
          "o": [
            "31,5",
            "31,46",
            "31,4",
            "31,45"
          ],
          "e": "٣١٫٤٥ فيها رقمان عشريان، فتبقى كما هي.",
          "d": 3
        },
        {
          "q": "Entre quels nombres entiers se trouve 36,921 ?",
          "a": "entre 36 et 37",
          "o": [
            "entre 36 et 37",
            "entre 35 et 36",
            "entre 37 et 38",
            "entre 36 et 38"
          ],
          "e": "٣٦٫٩٢١ بين ٣٦ و٣٧.",
          "d": 0
        }
      ]
    },
    {
      "title": "Révisions : arrondir au bon endroit",
      "questions": [
        {
          "q": "Arrondis 50,90 au dixième près.",
          "a": "50,9",
          "o": [
            "50",
            "50,9",
            "51",
            "50,09"
          ],
          "e": "٥٠٫٩٠ فيها رقم عشري واحد فعليًا، فتبقى ٥٠٫٩.",
          "d": 1
        },
        {
          "q": "Arrondis 7,7 au dixième près.",
          "a": "7,7",
          "o": [
            "7,7",
            "7,8",
            "8",
            "7"
          ],
          "e": "٧٫٧ فيها رقم عشري واحد، فتبقى كما هي.",
          "d": 0
        },
        {
          "q": "Arrondis 15,36 à l'unité, puis au dixième. Quels sont les deux résultats ?",
          "a": "15 et 15,4",
          "o": [
            "16 et 15,3",
            "15 et 15,4",
            "15 et 15,3",
            "16 et 15,4"
          ],
          "e": "١٥٫٣٦ → ١٥ (للوحدة) و١٥٫٤ (للعُشر).",
          "d": 1
        },
        {
          "q": "Arrondis 3,54 au dixième, puis au centième. Quels sont les deux résultats ?",
          "a": "3,5 et 3,54",
          "o": [
            "3,6 et 3,54",
            "3,5 et 3,55",
            "3,5 et 3,54",
            "3,6 et 3,5"
          ],
          "e": "٣٫٥٤ → ٣٫٥ (للعُشر) و٣٫٥٤ (للجزء من المئة).",
          "d": 2
        },
        {
          "q": "Quel nombre est le plus proche de 56,284 : 56 ou 57 ?",
          "a": "56",
          "o": [
            "56",
            "les deux à égale distance",
            "57",
            "on ne peut pas savoir"
          ],
          "e": "٥٦٫٢٨٤ أقرب إلى ٥٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 19 — Comparer l'arrondi au nombre exact",
      "questions": [
        {
          "q": "L'arrondi de 3,54 au dixième est 3,5. Cet arrondi est-il plus petit ou plus grand que 3,54 ?",
          "a": "plus petit",
          "o": [
            "on ne peut pas savoir",
            "plus grand",
            "plus petit",
            "égal"
          ],
          "e": "٣٫٥ أصغر من ٣٫٥٤.",
          "d": 2
        },
        {
          "q": "L'arrondi de 1,277 au centième est 1,28. Cet arrondi est-il plus petit ou plus grand que 1,277 ?",
          "a": "plus grand",
          "o": [
            "égal",
            "on ne peut pas savoir",
            "plus petit",
            "plus grand"
          ],
          "e": "١٫٢٨ أكبر من ١٫٢٧٧.",
          "d": 3
        },
        {
          "q": "L'arrondi de 56,284 à l'unité est 56. Cet arrondi est-il plus petit ou plus grand que 56,284 ?",
          "a": "plus petit",
          "o": [
            "plus petit",
            "on ne peut pas savoir",
            "égal",
            "plus grand"
          ],
          "e": "٥٦ أصغر من ٥٦٫٢٨٤.",
          "d": 0
        },
        {
          "q": "L'arrondi de 36,921 au dixième est 36,9. Cet arrondi est-il plus petit ou plus grand que 36,921 ?",
          "a": "plus petit",
          "o": [
            "on ne peut pas savoir",
            "plus petit",
            "plus grand",
            "égal"
          ],
          "e": "٣٦٫٩ أصغر من ٣٦٫٩٢١.",
          "d": 1
        },
        {
          "q": "L'arrondi de 15,36 à l'unité est 15. Cet arrondi est-il plus petit ou plus grand que 15,36 ?",
          "a": "plus petit",
          "o": [
            "égal",
            "on ne peut pas savoir",
            "plus grand",
            "plus petit"
          ],
          "e": "١٥ أصغر من ١٥٫٣٦.",
          "d": 3
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-6",
  "title": "Estimer la somme des décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس السادس «Estimer la somme des décimaux» (صفحتان ٢٠ و٢١). التقدير معناه أن نستخدم أعدادًا مرجعية قريبة من الأعداد الحقيقية لنتأكد من معقولية الناتج قبل الحساب الدقيق.",
  "sections": [
    {
      "icon": "🧭",
      "h": "صفحة ٢٠ — Accès « Se rapprocher de l'entier »",
      "html": "<p>٩٫٩٨ قريب من ١٠، و٤٫٩٨١ قريب من ٥، و٣٤٫٩٩ قريب من ٣٥. نستخدم هذه الأعداد المرجعية في التقدير.</p>"
    },
    {
      "icon": "➕",
      "h": "صفحة ٢١ — Estimer les montants",
      "html": "<p>٣٫٤٥١ + ٨٫٠٩١ ≈ ٣ + ٨ = ١١ &nbsp;|&nbsp; ٩٫٩٨ + ٤٫٥٦ ≈ ١٠ + ٥ = ١٥ &nbsp;|&nbsp; ٤٫٩٨١ + ٥٫٠١٩ ≈ ٥ + ٥ = ١٠.</p>"
    },
    {
      "icon": "🚴",
      "h": "صفحة ٢١ — سمر والدراجة",
      "html": "<p>سمر كانت تريد ٤٠ كم. قطعت ٣٤٫٩٩ كم حتى الخميس، ثم ٤٫٠١ كم يوم الجمعة. التقدير: ٣٥ + ٤ = ٣٩ كم، أي أنها لم تصل إلى هدفها.</p>"
    },
    {
      "icon": "🍎",
      "h": "صفحة ٢١ — طه وأخوه",
      "html": "<p>طه عنده ٥٤٫٢٠ جنيهًا وأخوه ٤٥٫٧٥ جنيهًا. التقدير: ٥٤ + ٤٦ = ١٠٠ جنيه، أي أن المبلغ يكفي تقريبًا لشراء التفاح بـ١٠٠ جنيه.</p>"
    }
  ],
  "terms": [
    {
      "w": "estimer",
      "m": "يقدّر"
    },
    {
      "w": "une estimation",
      "m": "تقدير"
    },
    {
      "w": "un nombre de référence",
      "m": "عدد مرجعي"
    },
    {
      "w": "la somme",
      "m": "المجموع"
    },
    {
      "w": "un ordre de grandeur",
      "m": "حجم تقريبي"
    }
  ],
  "levels": [
    {
      "title": "Page 20 — Accès : se rapprocher de l'entier",
      "questions": [
        {
          "q": "De quel nombre entier 9,98 est-il le plus proche ?",
          "a": "10",
          "o": [
            "10",
            "9",
            "11",
            "100"
          ],
          "e": "٩٫٩٨ قريب جدًا من ١٠.",
          "d": 0
        },
        {
          "q": "De quel nombre entier 4,981 est-il le plus proche ?",
          "a": "5",
          "o": [
            "4",
            "6",
            "50",
            "5"
          ],
          "e": "٤٫٩٨١ قريب من ٥.",
          "d": 3
        },
        {
          "q": "De quel nombre entier 34,99 est-il le plus proche ?",
          "a": "35",
          "o": [
            "35",
            "40",
            "36",
            "34"
          ],
          "e": "٣٤٫٩٩ قريب من ٣٥.",
          "d": 0
        },
        {
          "q": "De quel nombre entier 3,451 est-il le plus proche ?",
          "a": "3",
          "o": [
            "2",
            "4",
            "3",
            "5"
          ],
          "e": "٣٫٤٥١ قريب من ٣.",
          "d": 2
        },
        {
          "q": "De quel nombre entier 8,091 est-il le plus proche ?",
          "a": "8",
          "o": [
            "7",
            "9",
            "8",
            "10"
          ],
          "e": "٨٫٠٩١ قريب من ٨.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 20 — Arrondir pour estimer",
      "questions": [
        {
          "q": "Quel nombre de référence utilise-t-on pour estimer 9,98 ?",
          "a": "10",
          "o": [
            "9",
            "20",
            "10",
            "9,5"
          ],
          "e": "نستخدم ١٠.",
          "d": 2
        },
        {
          "q": "Quel nombre de référence utilise-t-on pour estimer 4,56 ?",
          "a": "5",
          "o": [
            "5",
            "4,5",
            "4",
            "6"
          ],
          "e": "٤٫٥٦ أقرب إلى ٥.",
          "d": 0
        },
        {
          "q": "Quel nombre de référence utilise-t-on pour estimer 4,981 ?",
          "a": "5",
          "o": [
            "10",
            "4,9",
            "4",
            "5"
          ],
          "e": "٤٫٩٨١ قريب من ٥.",
          "d": 3
        },
        {
          "q": "Quel nombre de référence utilise-t-on pour estimer 5,019 ?",
          "a": "5",
          "o": [
            "6",
            "4",
            "5",
            "50"
          ],
          "e": "٥٫٠١٩ قريب من ٥.",
          "d": 2
        },
        {
          "q": "Quel nombre de référence utilise-t-on pour estimer 54,20 ?",
          "a": "54",
          "o": [
            "60",
            "50",
            "55",
            "54"
          ],
          "e": "٥٤٫٢٠ أقرب إلى ٥٤.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 21 — Estimer les trois sommes",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 3,451 + 8,091 ?",
          "a": "11",
          "o": [
            "10",
            "12",
            "11",
            "20"
          ],
          "e": "٣ + ٨ = ١١.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 9,98 + 4,56 ?",
          "a": "15",
          "o": [
            "15",
            "14",
            "20",
            "13"
          ],
          "e": "١٠ + ٥ = ١٥.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 4,981 + 5,019 ?",
          "a": "10",
          "o": [
            "11",
            "9",
            "12",
            "10"
          ],
          "e": "٥ + ٥ = ١٠.",
          "d": 3
        },
        {
          "q": "Quelle est la meilleure estimation de 34,99 + 4,01 ?",
          "a": "39",
          "o": [
            "40",
            "39",
            "38",
            "44"
          ],
          "e": "٣٥ + ٤ = ٣٩.",
          "d": 1
        },
        {
          "q": "Quelle est la meilleure estimation de 54,20 + 45,75 ?",
          "a": "100",
          "o": [
            "100",
            "110",
            "95",
            "90"
          ],
          "e": "٥٤ + ٤٦ = ١٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 21 — Les sommes exactes",
      "questions": [
        {
          "q": "Combien font exactement 3,451 + 8,091 ?",
          "a": "11,542",
          "o": [
            "11,442",
            "11,642",
            "11,532",
            "11,542"
          ],
          "e": "٣٫٤٥١ + ٨٫٠٩١ = ١١٫٥٤٢.",
          "d": 3
        },
        {
          "q": "Combien font exactement 9,98 + 4,56 ?",
          "a": "14,54",
          "o": [
            "15,54",
            "13,54",
            "14,54",
            "14,44"
          ],
          "e": "٩٫٩٨ + ٤٫٥٦ = ١٤٫٥٤.",
          "d": 2
        },
        {
          "q": "Combien font exactement 4,981 + 5,019 ?",
          "a": "10",
          "o": [
            "10,100",
            "9,99",
            "9,900",
            "10"
          ],
          "e": "٤٫٩٨١ + ٥٫٠١٩ = ١٠ بالضبط.",
          "d": 3
        },
        {
          "q": "Combien font exactement 34,99 + 4,01 ?",
          "a": "39",
          "o": [
            "39,10",
            "38,90",
            "39",
            "38,99"
          ],
          "e": "٣٤٫٩٩ + ٤٫٠١ = ٣٩ بالضبط.",
          "d": 2
        },
        {
          "q": "Combien font exactement 54,20 + 45,75 ?",
          "a": "99,95",
          "o": [
            "99,05",
            "99,95",
            "100,05",
            "99,85"
          ],
          "e": "٥٤٫٢٠ + ٤٥٫٧٥ = ٩٩٫٩٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 21 — Le problème de Samar",
      "questions": [
        {
          "q": "Samar a parcouru 34,99 km puis 4,01 km. Combien de kilomètres en tout ?",
          "a": "39",
          "o": [
            "40",
            "38",
            "39,5",
            "39"
          ],
          "e": "٣٤٫٩٩ + ٤٫٠١ = ٣٩ كم.",
          "d": 3
        },
        {
          "q": "Samar voulait parcourir 40 km. A-t-elle atteint son objectif ?",
          "a": "non",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "oui, elle a dépassé l'objectif",
            "non"
          ],
          "e": "٣٩ كم أقل من ٤٠ كم، فلم تصل.",
          "d": 3
        },
        {
          "q": "Combien de kilomètres lui manque-t-il pour atteindre 40 km ?",
          "a": "1",
          "o": [
            "2",
            "1,5",
            "1",
            "0,5"
          ],
          "e": "٤٠ − ٣٩ = ١ كم.",
          "d": 2
        },
        {
          "q": "Combien lui manquait-il avant le vendredi pour atteindre 40 km ?",
          "a": "5,01",
          "o": [
            "5",
            "5,01",
            "6,01",
            "4,99"
          ],
          "e": "٤٠ − ٣٤٫٩٩ = ٥٫٠١ كم.",
          "d": 1
        },
        {
          "q": "Quelle estimation montre le mieux qu'elle n'a pas atteint son objectif ?",
          "a": "35 + 4 = 39",
          "o": [
            "34 + 4 = 38",
            "35 + 5 = 40",
            "40 + 4 = 44",
            "35 + 4 = 39"
          ],
          "e": "٣٥ + ٤ = ٣٩، وهي أقل من ٤٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 21 — Le problème de Taha",
      "questions": [
        {
          "q": "Taha a 54,20 LE et son frère 45,75 LE. Quel est le total exact ?",
          "a": "99,95",
          "o": [
            "99,05",
            "100,05",
            "99,95",
            "98,95"
          ],
          "e": "٥٤٫٢٠ + ٤٥٫٧٥ = ٩٩٫٩٥ جنيهًا.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de ce total ?",
          "a": "100",
          "o": [
            "90",
            "99",
            "110",
            "100"
          ],
          "e": "٥٤ + ٤٦ = ١٠٠.",
          "d": 3
        },
        {
          "q": "Ont-ils assez d'argent pour acheter 4 kilogrammes de pommes à 100 LE ?",
          "a": "oui, ils ont presque exactement 100 LE",
          "o": [
            "non, il leur manque beaucoup",
            "oui, ils ont beaucoup plus que 100 LE",
            "oui, ils ont presque exactement 100 LE",
            "on ne peut pas savoir"
          ],
          "e": "مجموعهما ٩٩٫٩٥ جنيهًا، أي ١٠٠ تقريبًا.",
          "d": 2
        },
        {
          "q": "Combien leur manque-t-il pour avoir exactement 100 LE ?",
          "a": "0,05",
          "o": [
            "5",
            "0,95",
            "0,5",
            "0,05"
          ],
          "e": "١٠٠ − ٩٩٫٩٥ = ٠٫٠٥.",
          "d": 3
        },
        {
          "q": "Si le kilogramme coûte 25 LE, combien coûtent 4 kilogrammes ?",
          "a": "100",
          "o": [
            "80",
            "90",
            "100",
            "125"
          ],
          "e": "٢٥ × ٤ = ١٠٠ جنيه.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 21 — Estimation ou valeur exacte ?",
      "questions": [
        {
          "q": "L'estimation 11 est-elle plus petite ou plus grande que la somme exacte 11,542 ?",
          "a": "plus petite",
          "o": [
            "plus petite",
            "plus grande",
            "égale",
            "on ne peut pas savoir"
          ],
          "e": "١١ أصغر من ١١٫٥٤٢.",
          "d": 0
        },
        {
          "q": "L'estimation 15 est-elle plus petite ou plus grande que la somme exacte 14,54 ?",
          "a": "plus grande",
          "o": [
            "plus petite",
            "égale",
            "on ne peut pas savoir",
            "plus grande"
          ],
          "e": "١٥ أكبر من ١٤٫٥٤.",
          "d": 3
        },
        {
          "q": "L'estimation 39 est-elle plus petite ou plus grande que la somme exacte 39,00 ?",
          "a": "égale",
          "o": [
            "plus petite",
            "égale",
            "on ne peut pas savoir",
            "plus grande"
          ],
          "e": "٣٥ + ٤ = ٣٩ وهي تساوي المجموع بالضبط.",
          "d": 1
        },
        {
          "q": "L'estimation 100 est-elle plus petite ou plus grande que la somme exacte 99,95 ?",
          "a": "plus grande",
          "o": [
            "plus petite",
            "plus grande",
            "on ne peut pas savoir",
            "égale"
          ],
          "e": "١٠٠ أكبر من ٩٩٫٩٥ بقليل.",
          "d": 1
        },
        {
          "q": "À quoi sert une estimation ?",
          "a": "à vérifier que le résultat exact est plausible",
          "o": [
            "à vérifier que le résultat exact est plausible",
            "à remplacer le calcul exact",
            "à écrire le résultat en lettres",
            "à arrondir le résultat final"
          ],
          "e": "التقدير يساعدنا على التأكد من معقولية الناتج الدقيق.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 21 — Les chiffres des nombres du calcul",
      "questions": [
        {
          "q": "Dans 3,451, quel est le chiffre des millièmes ?",
          "a": "1",
          "o": [
            "3",
            "5",
            "4",
            "1"
          ],
          "e": "٣٫٤٥١: رقم الأجزاء من الألف ١.",
          "d": 3
        },
        {
          "q": "Dans 8,091, quel est le chiffre des centièmes ?",
          "a": "9",
          "o": [
            "9",
            "8",
            "0",
            "1"
          ],
          "e": "٨٫٠٩١: رقم الأجزاء من المئة ٩.",
          "d": 0
        },
        {
          "q": "Dans 4,56, quel est le chiffre des dixièmes ?",
          "a": "5",
          "o": [
            "4",
            "6",
            "5",
            "0"
          ],
          "e": "٤٫٥٦: رقم الأعشار ٥.",
          "d": 2
        },
        {
          "q": "Dans 34,99, quel est le chiffre des dixièmes ?",
          "a": "9",
          "o": [
            "3",
            "9",
            "4",
            "0"
          ],
          "e": "٣٤٫٩٩: رقم الأعشار ٩.",
          "d": 1
        },
        {
          "q": "Dans 45,75, quel est le chiffre des centièmes ?",
          "a": "5",
          "o": [
            "5",
            "0",
            "7",
            "4"
          ],
          "e": "٤٥٫٧٥: رقم الأجزاء من المئة ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 21 — D'autres estimations avec les mêmes nombres",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 3,451 + 4,981 ?",
          "a": "8",
          "o": [
            "8",
            "10",
            "9",
            "7"
          ],
          "e": "٣ + ٥ = ٨.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 8,091 + 9,98 ?",
          "a": "18",
          "o": [
            "18",
            "20",
            "19",
            "17"
          ],
          "e": "٨ + ١٠ = ١٨.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 45,75 + 34,99 ?",
          "a": "81",
          "o": [
            "81",
            "82",
            "80",
            "90"
          ],
          "e": "٤٦ + ٣٥ = ٨١.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 54,20 − 45,75 ?",
          "a": "8",
          "o": [
            "7",
            "9",
            "8",
            "10"
          ],
          "e": "٥٤ − ٤٦ = ٨.",
          "d": 2
        },
        {
          "q": "Combien font exactement 54,20 − 45,75 ?",
          "a": "8,45",
          "o": [
            "8,45",
            "8,35",
            "9,45",
            "8,55"
          ],
          "e": "٥٤٫٢٠ − ٤٥٫٧٥ = ٨٫٤٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Révisions du calcul des décimaux",
      "questions": [
        {
          "q": "Combien font 9,98 + 4,56 + 4,981 + 5,019 ?",
          "a": "24,54",
          "o": [
            "23,54",
            "25,54",
            "24,54",
            "24,44"
          ],
          "e": "٩٫٩٨ + ٤٫٥٦ = ١٤٫٥٤، و٤٫٩٨١ + ٥٫٠١٩ = ١٠، والمجموع ٢٤٫٥٤.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 9,98 + 4,56 + 4,981 + 5,019 ?",
          "a": "25",
          "o": [
            "25",
            "24",
            "30",
            "26"
          ],
          "e": "١٠ + ٥ + ٥ + ٥ = ٢٥.",
          "d": 0
        },
        {
          "q": "Combien font 40 − 34,99 ?",
          "a": "5,01",
          "o": [
            "5,1",
            "6,01",
            "5,99",
            "5,01"
          ],
          "e": "٤٠ − ٣٤٫٩٩ = ٥٫٠١.",
          "d": 3
        },
        {
          "q": "Combien font 100 − 99,95 ?",
          "a": "0,05",
          "o": [
            "1,05",
            "0,05",
            "0,95",
            "0,5"
          ],
          "e": "١٠٠ − ٩٩٫٩٥ = ٠٫٠٥.",
          "d": 1
        },
        {
          "q": "Combien font 34,99 + 4,01 + 1 ?",
          "a": "40",
          "o": [
            "41",
            "39,99",
            "39",
            "40"
          ],
          "e": "٣٩ + ١ = ٤٠، وهو هدف سمر بالضبط.",
          "d": 3
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-7",
  "title": "Modéliser l'addition décimale",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس السابع «Modéliser l'addition décimale» (صفحات ٢٢ إلى ٢٨). نمثّل جمع الأعداد العشرية بمربعات: كل مربع كبير = وحدة، ويقسَّم إلى ١٠٠ جزء من المئة. نجمع الأجزاء ثم نحوّل كل ١٠٠ جزء إلى وحدة.",
  "sections": [
    {
      "icon": "🌊",
      "h": "صفحة ٢٢ — Accès « Le fleuve du Nil »",
      "html": "<p>النيل أطول نهر في أفريقيا، يجري نحو الشمال أكثر من ٦٦٥٠ كيلومترًا، ويعيش ٩٥ بالمئة من المصريين في وادي النيل والدلتا.</p>"
    },
    {
      "icon": "🟨",
      "h": "صفحة ٢٣ — Un modèle décimal",
      "html": "<p>المربع الكبير = وحدة واحدة = ١٠٠ جزء من المئة. لو لوّنّا ٩٧ جزءًا ثم ٤٢ جزءًا، صار عندنا ١٣٩ جزءًا، أي وحدة كاملة و٣٩ جزءًا: ٠٫٩٧ + ٠٫٤٢ = ١٫٣٩.</p>"
    },
    {
      "icon": "➕",
      "h": "صفحات ٢٥-٢٧ — Calculer et estimer",
      "html": "<p>٠٫١٣ + ٠٫٢٣ = ٠٫٣٦ &nbsp;|&nbsp; ٠٫٠٥ + ٠٫٠٥ = ٠٫١٠ &nbsp;|&nbsp; ٠٫٤٥ + ٠٫٨٤ = ١٫٢٩ &nbsp;|&nbsp; ٠٫٩٢ + ٠٫٨٩ = ١٫٨١.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٢٨ — Fais les liens « Le Nil »",
      "html": "<p>نستخدم الجمع العشري أيضًا في قياس المسافات والأنهار والأطوال بالسنتيمتر والكيلومتر.</p>"
    }
  ],
  "terms": [
    {
      "w": "modéliser",
      "m": "يمثّل بنموذج"
    },
    {
      "w": "un modèle",
      "m": "نموذج"
    },
    {
      "w": "un centième",
      "m": "جزء من المئة"
    },
    {
      "w": "additionner",
      "m": "يجمع"
    },
    {
      "w": "la somme",
      "m": "المجموع"
    }
  ],
  "levels": [
    {
      "title": "Page 22 — Accès : le fleuve du Nil",
      "questions": [
        {
          "q": "Sur quelle longueur le Nil coule-t-il vers le nord ?",
          "a": "plus de 6 650 kilomètres",
          "o": [
            "plus de 6 000 kilomètres",
            "plus de 6 650 kilomètres",
            "plus de 9 650 kilomètres",
            "plus de 6 560 kilomètres"
          ],
          "e": "النص يقول: أكثر من ٦٦٥٠ كيلومترًا.",
          "d": 1
        },
        {
          "q": "Quel pourcentage des Égyptiens vit dans la vallée du Nil et le delta ?",
          "a": "95 %",
          "o": [
            "95 %",
            "59 %",
            "50 %",
            "65 %"
          ],
          "e": "النص يقول ٩٥ بالمئة.",
          "d": 0
        },
        {
          "q": "Combien y a-t-il de centaines dans 6 650 ?",
          "a": "66",
          "o": [
            "6",
            "60",
            "66",
            "665"
          ],
          "e": "٦٦٥٠ = ٦٦ مئة وخمسون.",
          "d": 2
        },
        {
          "q": "Combien y a-t-il de milliers dans 6 650 ?",
          "a": "6",
          "o": [
            "665",
            "66",
            "6",
            "0"
          ],
          "e": "٦٦٥٠ = ٦ آلاف و٦٥٠.",
          "d": 2
        },
        {
          "q": "Si on écrit 6 650 sous forme décimale en milliers, quel est le chiffre des dixièmes ?",
          "a": "6",
          "o": [
            "5",
            "0",
            "6",
            "9"
          ],
          "e": "٦٦٥٠ بالألف = ٦٫٦٥٠، فالأعشار ٦.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 24 — Estimer puis calculer 0,13 + 0,23",
      "questions": [
        {
          "q": "Combien font 0,13 + 0,23 ?",
          "a": "0,36",
          "o": [
            "3,6",
            "0,35",
            "0,36",
            "0,46"
          ],
          "e": "٠٫١٣ + ٠٫٢٣ = ٠٫٣٦.",
          "d": 2
        },
        {
          "q": "Combien de centièmes y a-t-il dans 0,13 ?",
          "a": "13",
          "o": [
            "130",
            "3",
            "1",
            "13"
          ],
          "e": "٠٫١٣ = ١٣ جزءًا من المئة.",
          "d": 3
        },
        {
          "q": "Combien de centièmes y a-t-il dans 0,23 ?",
          "a": "23",
          "o": [
            "230",
            "3",
            "23",
            "2"
          ],
          "e": "٠٫٢٣ = ٢٣ جزءًا من المئة.",
          "d": 2
        },
        {
          "q": "Combien de centièmes en tout dans 0,13 + 0,23 ?",
          "a": "36",
          "o": [
            "360",
            "36",
            "26",
            "46"
          ],
          "e": "١٣ + ٢٣ = ٣٦ جزءًا من المئة.",
          "d": 1
        },
        {
          "q": "Combien de centièmes faut-il pour faire une unité ?",
          "a": "100",
          "o": [
            "100",
            "10",
            "1 000",
            "1"
          ],
          "e": "الوحدة = ١٠٠ جزء من المئة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 25 — Calculer 0,97 + 0,42",
      "questions": [
        {
          "q": "Combien font 0,97 + 0,42 ?",
          "a": "1,39",
          "o": [
            "1,29",
            "1,49",
            "0,139",
            "1,39"
          ],
          "e": "٩٧ + ٤٢ = ١٣٩ جزءًا من المئة = ١٫٣٩.",
          "d": 3
        },
        {
          "q": "Combien de centièmes en tout dans 0,97 + 0,42 ?",
          "a": "139",
          "o": [
            "1390",
            "13,9",
            "49",
            "139"
          ],
          "e": "٩٧ + ٤٢ = ١٣٩.",
          "d": 3
        },
        {
          "q": "Dans 1,39, combien y a-t-il d'unités entières ?",
          "a": "1",
          "o": [
            "13",
            "3",
            "0",
            "1"
          ],
          "e": "١٫٣٩ فيها وحدة واحدة.",
          "d": 3
        },
        {
          "q": "Dans 1,39, quel est le chiffre des dixièmes ?",
          "a": "3",
          "o": [
            "3",
            "9",
            "0",
            "1"
          ],
          "e": "١٫٣٩: رقم الأعشار ٣.",
          "d": 0
        },
        {
          "q": "Dans 1,39, quel est le chiffre des centièmes ?",
          "a": "9",
          "o": [
            "3",
            "9",
            "0",
            "1"
          ],
          "e": "١٫٣٩: رقم الأجزاء من المئة ٩.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 26 — Calculer 0,05 + 0,05",
      "questions": [
        {
          "q": "Combien font 0,05 + 0,05 ?",
          "a": "0,10",
          "o": [
            "1",
            "0,10",
            "0,010",
            "0,55"
          ],
          "e": "٥ + ٥ = ١٠ أجزاء من المئة = ٠٫١٠.",
          "d": 1
        },
        {
          "q": "Combien de centièmes en tout dans 0,05 + 0,05 ?",
          "a": "10",
          "o": [
            "5",
            "10",
            "100",
            "55"
          ],
          "e": "٥ + ٥ = ١٠ أجزاء من المئة.",
          "d": 1
        },
        {
          "q": "0,10 est-il égal à 0,1 ?",
          "a": "oui",
          "o": [
            "non",
            "on ne peut pas savoir",
            "0,10 est plus grand",
            "oui"
          ],
          "e": "٠٫١٠ = ٠٫١، الصفر الأخير لا يغيّر القيمة.",
          "d": 3
        },
        {
          "q": "Combien de fois 0,05 faut-il pour faire 0,10 ?",
          "a": "2",
          "o": [
            "2",
            "10",
            "5",
            "1"
          ],
          "e": "٠٫٠٥ + ٠٫٠٥ = ٠٫١٠، أي مرتين.",
          "d": 0
        },
        {
          "q": "Combien de fois 0,05 faut-il pour faire 1 ?",
          "a": "20",
          "o": [
            "100",
            "5",
            "10",
            "20"
          ],
          "e": "١٠٠ ÷ ٥ = ٢٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 27 — Calculer 0,45 + 0,84",
      "questions": [
        {
          "q": "Combien font 0,45 + 0,84 ?",
          "a": "1,29",
          "o": [
            "1,29",
            "1,19",
            "1,39",
            "0,129"
          ],
          "e": "٤٥ + ٨٤ = ١٢٩ جزءًا من المئة = ١٫٢٩.",
          "d": 0
        },
        {
          "q": "Combien de centièmes en tout dans 0,45 + 0,84 ?",
          "a": "129",
          "o": [
            "1290",
            "129",
            "45",
            "84"
          ],
          "e": "٤٥ + ٨٤ = ١٢٩.",
          "d": 1
        },
        {
          "q": "Dans 1,29, quel est le chiffre des dixièmes ?",
          "a": "2",
          "o": [
            "4",
            "1",
            "2",
            "9"
          ],
          "e": "١٫٢٩: رقم الأعشار ٢.",
          "d": 2
        },
        {
          "q": "Combien de centièmes reste-t-il après avoir formé une unité dans 129 centièmes ?",
          "a": "29",
          "o": [
            "29",
            "9",
            "71",
            "129"
          ],
          "e": "١٢٩ − ١٠٠ = ٢٩.",
          "d": 0
        },
        {
          "q": "0,45 + 0,84 dépasse-t-il 1 ?",
          "a": "oui",
          "o": [
            "il est égal à 1",
            "oui",
            "non",
            "on ne peut pas savoir"
          ],
          "e": "١٫٢٩ أكبر من ١.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 27 — Calculer 0,92 + 0,89",
      "questions": [
        {
          "q": "Combien font 0,92 + 0,89 ?",
          "a": "1,81",
          "o": [
            "1,91",
            "1,71",
            "1,81",
            "0,181"
          ],
          "e": "٩٢ + ٨٩ = ١٨١ جزءًا من المئة = ١٫٨١.",
          "d": 2
        },
        {
          "q": "Combien de centièmes en tout dans 0,92 + 0,89 ?",
          "a": "181",
          "o": [
            "92",
            "89",
            "181",
            "1810"
          ],
          "e": "٩٢ + ٨٩ = ١٨١.",
          "d": 2
        },
        {
          "q": "Dans 1,81, quel est le chiffre des dixièmes ?",
          "a": "8",
          "o": [
            "2",
            "9",
            "8",
            "1"
          ],
          "e": "١٫٨١: رقم الأعشار ٨.",
          "d": 2
        },
        {
          "q": "Combien de centièmes reste-t-il après avoir formé une unité dans 181 centièmes ?",
          "a": "81",
          "o": [
            "81",
            "19",
            "181",
            "8"
          ],
          "e": "١٨١ − ١٠٠ = ٨١.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 0,92 + 0,89 ?",
          "a": "2",
          "o": [
            "0",
            "2",
            "1",
            "3"
          ],
          "e": "١ + ١ = ٢، والناتج الدقيق ١٫٨١ قريب من ٢.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 25 — Le tableau des valeurs de position",
      "questions": [
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le 9 de 0,97 ?",
          "a": "les dixièmes",
          "o": [
            "les unités",
            "les dixièmes",
            "les millièmes",
            "les centièmes"
          ],
          "e": "٠٫٩٧: الرقم ٩ في منزلة الأعشار.",
          "d": 1
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le 7 de 0,97 ?",
          "a": "les centièmes",
          "o": [
            "les centièmes",
            "les unités",
            "les millièmes",
            "les dixièmes"
          ],
          "e": "٠٫٩٧: الرقم ٧ في منزلة الأجزاء من المئة.",
          "d": 0
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le 4 de 0,42 ?",
          "a": "les dixièmes",
          "o": [
            "les unités",
            "les millièmes",
            "les dixièmes",
            "les centièmes"
          ],
          "e": "٠٫٤٢: الرقم ٤ في منزلة الأعشار.",
          "d": 2
        },
        {
          "q": "Dans le tableau, dans quelle colonne se trouve le 2 de 0,42 ?",
          "a": "les centièmes",
          "o": [
            "les dixièmes",
            "les millièmes",
            "les centièmes",
            "les unités"
          ],
          "e": "٠٫٤٢: الرقم ٢ في منزلة الأجزاء من المئة.",
          "d": 2
        },
        {
          "q": "Pour additionner 0,97 et 0,42, faut-il aligner les virgules ?",
          "a": "oui, toujours",
          "o": [
            "cela n'a pas d'importance",
            "non, on aligne les premiers chiffres",
            "non, on aligne les derniers chiffres",
            "oui, toujours"
          ],
          "e": "نضع الفاصلة تحت الفاصلة حتى تتوافق المنازل.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 26 — Estimer avant d'additionner",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 0,45 + 0,84 ?",
          "a": "1",
          "o": [
            "3",
            "0",
            "1",
            "2"
          ],
          "e": "٠ + ١ = ١، والناتج ١٫٢٩.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 0,13 + 0,23 ?",
          "a": "0",
          "o": [
            "1",
            "3",
            "0",
            "2"
          ],
          "e": "٠ + ٠ = ٠، والناتج ٠٫٣٦.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 0,97 + 0,42 ?",
          "a": "1",
          "o": [
            "1",
            "3",
            "0",
            "2"
          ],
          "e": "١ + ٠ = ١، والناتج ١٫٣٩.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 0,05 + 0,05 ?",
          "a": "0",
          "o": [
            "1",
            "10",
            "2",
            "0"
          ],
          "e": "٠ + ٠ = ٠، والناتج ٠٫١٠.",
          "d": 3
        },
        {
          "q": "L'estimation d'une somme de deux nombres inférieurs à 1 peut-elle dépasser 1 ?",
          "a": "oui, si la somme des centièmes dépasse 100",
          "o": [
            "oui, toujours",
            "seulement si les nombres sont égaux",
            "non, jamais",
            "oui, si la somme des centièmes dépasse 100"
          ],
          "e": "٠٫٩٧ + ٠٫٤٢ = ١٫٣٩، وهي أكبر من ١.",
          "d": 3
        }
      ]
    },
    {
      "title": "Révisions : additionner des centièmes",
      "questions": [
        {
          "q": "Combien font 0,13 + 0,23 + 0,05 ?",
          "a": "0,41",
          "o": [
            "0,41,5",
            "0,41",
            "0,40",
            "0,31"
          ],
          "e": "١٣ + ٢٣ + ٥ = ٤١ جزءًا من المئة = ٠٫٤١.",
          "d": 1
        },
        {
          "q": "Combien font 0,42 + 0,45 ?",
          "a": "0,87",
          "o": [
            "0,97",
            "0,77",
            "0,87",
            "8,7"
          ],
          "e": "٤٢ + ٤٥ = ٨٧ جزءًا من المئة.",
          "d": 2
        },
        {
          "q": "Combien font 0,89 + 0,92 + 0,05 ?",
          "a": "1,86",
          "o": [
            "0,186",
            "1,96",
            "1,76",
            "1,86"
          ],
          "e": "٨٩ + ٩٢ + ٥ = ١٨٦ جزءًا من المئة = ١٫٨٦.",
          "d": 3
        },
        {
          "q": "Combien font 0,05 + 0,05 + 0,05 + 0,05 ?",
          "a": "0,20",
          "o": [
            "0,25",
            "0,10",
            "2",
            "0,20"
          ],
          "e": "٥ × ٤ = ٢٠ جزءًا من المئة = ٠٫٢٠.",
          "d": 3
        },
        {
          "q": "Combien font 1,39 + 1,29 ?",
          "a": "2,68",
          "o": [
            "26,8",
            "2,58",
            "2,78",
            "2,68"
          ],
          "e": "١٣٩ + ١٢٩ = ٢٦٨ جزءًا من المئة = ٢٫٦٨.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 27 — Retrouver un nombre à partir de la somme",
      "questions": [
        {
          "q": "Combien font 1 + 0,39 ?",
          "a": "1,39",
          "o": [
            "1,39",
            "1,039",
            "1,93",
            "0,40"
          ],
          "e": "١ + ٠٫٣٩ = ١٫٣٩.",
          "d": 0
        },
        {
          "q": "Combien font 1,39 − 0,42 ?",
          "a": "0,97",
          "o": [
            "0,87",
            "1,07",
            "0,98",
            "0,97"
          ],
          "e": "١٫٣٩ − ٠٫٤٢ = ٠٫٩٧.",
          "d": 3
        },
        {
          "q": "Combien font 1,29 − 0,84 ?",
          "a": "0,45",
          "o": [
            "0,55",
            "1,45",
            "0,45",
            "0,35"
          ],
          "e": "١٫٢٩ − ٠٫٨٤ = ٠٫٤٥.",
          "d": 2
        },
        {
          "q": "Combien font 1,81 − 0,89 ?",
          "a": "0,92",
          "o": [
            "0,92",
            "0,93",
            "0,82",
            "1,02"
          ],
          "e": "١٫٨١ − ٠٫٨٩ = ٠٫٩٢.",
          "d": 0
        },
        {
          "q": "Combien font 1,39 + 0,42 ?",
          "a": "1,81",
          "o": [
            "1,71",
            "1,81",
            "1,91",
            "0,181"
          ],
          "e": "١٫٣٩ + ٠٫٤٢ = ١٫٨١.",
          "d": 1
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-8",
  "title": "Soustraire des nombres décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس الثامن «Soustraire des nombres décimaux» (صفحات ٢٩ إلى ٣٣). نطرح الأعداد العشرية بمحاذاة الفاصلة تحت الفاصلة، ونضيف أصفارًا عند الحاجة حتى يكون للعددين نفس عدد الأرقام العشرية.",
  "sections": [
    {
      "icon": "🐟",
      "h": "صفحة ٢٩ — Accès « La pêche dans la vallée du Nil »",
      "html": "<p>سمكة القشر تزن ١١٣٫٣٩ كجم وطولها ١١٠ سم، والقرموط المبيع وزنه ٣٨٫١ كجم وطوله ١٨٨ سم. وفاء كتبت ٣٫٨١ بدل ٣٨٫١ فحصلت على ١١٧٫٢٠، والصحيح ١١٣٫٣٩ + ٣٨٫١ = ١٥١٫٤٩.</p>"
    },
    {
      "icon": "➖",
      "h": "صفحات ٣١-٣٢ — Soustraire avec un modèle",
      "html": "<p>٠٫٣٩ − ٠٫١٣ = ٠٫٢٦ &nbsp;|&nbsp; ١٫٢٣ − ١٫٠٢ = ٠٫٢١ &nbsp;|&nbsp; ٤٫١٤ − ٣٫٠٩ = ١٫٠٥.</p>"
    },
    {
      "icon": "0️⃣",
      "h": "صفحة ٣٣ — L'ajout de zéros",
      "html": "<p>٠٫٢ − ٠٫٠٥: نكتب ٠٫٢ في صورة ٠٫٢٠ ثم نطرح: ٢٠ − ٥ = ١٥ جزءًا من المئة، فالناتج ٠٫١٥.</p>"
    },
    {
      "icon": "📏",
      "h": "صفحة ٣٢ — Connection de l'algorithme",
      "html": "<p>نضع الفاصلة تحت الفاصلة، ونطرح كل منزلة من مثيلتها، ونستعير عند الحاجة كما في الأعداد الصحيحة.</p>"
    }
  ],
  "terms": [
    {
      "w": "soustraire",
      "m": "يطرح"
    },
    {
      "w": "la différence",
      "m": "الفرق"
    },
    {
      "w": "la diminuende",
      "m": "المطروح منه"
    },
    {
      "w": "le diminuteur",
      "m": "المطروح"
    },
    {
      "w": "ajouter des zéros",
      "m": "إضافة أصفار"
    }
  ],
  "levels": [
    {
      "title": "Page 29 — Accès : l'erreur de Wafaa",
      "questions": [
        {
          "q": "Quelle est la masse de la perche du Nil ?",
          "a": "113,39 kilogrammes",
          "o": [
            "113,39 kilogrammes",
            "38,1 kilogrammes",
            "113,9 kilogrammes",
            "11,339 kilogrammes"
          ],
          "e": "النص يقول ١١٣٫٣٩ كجم.",
          "d": 0
        },
        {
          "q": "Quelle est la masse du poisson-chat vendu ?",
          "a": "38,1 kilogrammes",
          "o": [
            "38,1 kilogrammes",
            "3,81 kilogrammes",
            "188 kilogrammes",
            "113,39 kilogrammes"
          ],
          "e": "النص يقول ٣٨٫١ كجم.",
          "d": 0
        },
        {
          "q": "Wafaa a écrit 3,81 au lieu de 38,1. Quel est le total correct de 113,39 + 38,1 ?",
          "a": "151,49",
          "o": [
            "151,49",
            "117,20",
            "151,40",
            "152,49"
          ],
          "e": "١١٣٫٣٩ + ٣٨٫١ = ١٥١٫٤٩.",
          "d": 0
        },
        {
          "q": "Quel est l'erreur de Wafaa ?",
          "a": "elle n'a pas aligné la virgule, elle a écrit 3,81 au lieu de 38,1",
          "o": [
            "elle a oublié une retenue",
            "elle a soustrait au lieu d'additionner",
            "elle n'a pas aligné la virgule, elle a écrit 3,81 au lieu de 38,1",
            "elle a mal additionné 9 et 1"
          ],
          "e": "كتبت ٣٫٨١ بدل ٣٨٫١، فاختلفت المنازل.",
          "d": 2
        },
        {
          "q": "Combien vaut 113,39 + 3,81 (le calcul de Wafaa) ?",
          "a": "117,20",
          "o": [
            "151,49",
            "151,20",
            "117,02",
            "117,20"
          ],
          "e": "١١٣٫٣٩ + ٣٫٨١ = ١١٧٫٢٠، وهو حساب صحيح لكن بالأرقام الخطأ.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 31 — Soustraire avec un modèle",
      "questions": [
        {
          "q": "Combien font 0,39 − 0,13 ?",
          "a": "0,26",
          "o": [
            "0,52",
            "0,16",
            "0,26",
            "0,36"
          ],
          "e": "٣٩ − ١٣ = ٢٦ جزءًا من المئة = ٠٫٢٦.",
          "d": 2
        },
        {
          "q": "Combien font 1,23 − 1,02 ?",
          "a": "0,21",
          "o": [
            "1,21",
            "0,31",
            "0,21",
            "0,11"
          ],
          "e": "١٢٣ − ١٠٢ = ٢١ جزءًا من المئة = ٠٫٢١.",
          "d": 2
        },
        {
          "q": "Combien font 4,14 − 3,09 ?",
          "a": "1,05",
          "o": [
            "1,5",
            "1,15",
            "1,05",
            "0,95"
          ],
          "e": "٤٫١٤ − ٣٫٠٩ = ١٫٠٥.",
          "d": 2
        },
        {
          "q": "Combien de centièmes reste-t-il quand on enlève 13 centièmes à 39 centièmes ?",
          "a": "26",
          "o": [
            "26",
            "52",
            "36",
            "16"
          ],
          "e": "٣٩ − ١٣ = ٢٦.",
          "d": 0
        },
        {
          "q": "Combien de centièmes reste-t-il quand on enlève 102 centièmes à 123 centièmes ?",
          "a": "21",
          "o": [
            "31",
            "11",
            "121",
            "21"
          ],
          "e": "١٢٣ − ١٠٢ = ٢١.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 32 — Soustraire 4,14 − 3,09",
      "questions": [
        {
          "q": "Dans 4,14, quel est le chiffre des dixièmes ?",
          "a": "1",
          "o": [
            "9",
            "0",
            "4",
            "1"
          ],
          "e": "٤٫١٤: رقم الأعشار ١.",
          "d": 3
        },
        {
          "q": "Dans 3,09, quel est le chiffre des centièmes ?",
          "a": "9",
          "o": [
            "1",
            "9",
            "3",
            "0"
          ],
          "e": "٣٫٠٩: رقم الأجزاء من المئة ٩.",
          "d": 1
        },
        {
          "q": "4,14 − 3,09 : faut-il emprunter pour soustraire les centièmes ?",
          "a": "oui, car 4 est plus petit que 9",
          "o": [
            "cela n'a pas d'importance",
            "non, on soustrait 9 de 14",
            "non, car 4 est plus grand que 9",
            "oui, car 4 est plus petit que 9"
          ],
          "e": "٤ أقل من ٩، فنستعير عُشرًا فيصبح ١٤ − ٩ = ٥.",
          "d": 3
        },
        {
          "q": "Après avoir emprunté un dixième, combien reste-t-il de dixièmes dans 4,14 ?",
          "a": "0",
          "o": [
            "0",
            "2",
            "3",
            "1"
          ],
          "e": "٤٫١٤ فيها عُشر واحد، وبعد الاستعارة يبقى صفر.",
          "d": 0
        },
        {
          "q": "Combien font 4,14 − 3,09 en centièmes ?",
          "a": "105",
          "o": [
            "115",
            "105",
            "95",
            "15"
          ],
          "e": "٤١٤ − ٣٠٩ = ١٠٥ أجزاء من المئة = ١٫٠٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 33 — Soustraire 0,2 − 0,05",
      "questions": [
        {
          "q": "Combien font 0,2 − 0,05 ?",
          "a": "0,15",
          "o": [
            "0,15",
            "0,25",
            "1,5",
            "0,17"
          ],
          "e": "٠٫٢٠ − ٠٫٠٥ = ٠٫١٥.",
          "d": 0
        },
        {
          "q": "Comment écrit-on 0,2 avec deux chiffres après la virgule ?",
          "a": "0,20",
          "o": [
            "0,20",
            "2,00",
            "0,200",
            "0,02"
          ],
          "e": "٠٫٢ = ٠٫٢٠.",
          "d": 0
        },
        {
          "q": "Combien de centièmes y a-t-il dans 0,2 ?",
          "a": "20",
          "o": [
            "200",
            "2",
            "20",
            "5"
          ],
          "e": "٠٫٢ = ٢٠ جزءًا من المئة.",
          "d": 2
        },
        {
          "q": "Combien de centièmes y a-t-il dans 0,05 ?",
          "a": "5",
          "o": [
            "500",
            "50",
            "0,5",
            "5"
          ],
          "e": "٠٫٠٥ = ٥ أجزاء من المئة.",
          "d": 3
        },
        {
          "q": "Combien de centièmes reste-t-il dans 0,2 − 0,05 ?",
          "a": "15",
          "o": [
            "150",
            "25",
            "5",
            "15"
          ],
          "e": "٢٠ − ٥ = ١٥ جزءًا من المئة.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 29 — Les masses des deux poissons",
      "questions": [
        {
          "q": "Quelle est la différence de masse entre la perche (113,39 kg) et le poisson-chat (38,1 kg) ?",
          "a": "75,29",
          "o": [
            "74,29",
            "75,29",
            "85,29",
            "75,19"
          ],
          "e": "١١٣٫٣٩ − ٣٨٫١ = ٧٥٫٢٩.",
          "d": 1
        },
        {
          "q": "Quelle est la masse totale des deux poissons ?",
          "a": "151,49",
          "o": [
            "151,39",
            "141,49",
            "117,20",
            "151,49"
          ],
          "e": "١١٣٫٣٩ + ٣٨٫١ = ١٥١٫٤٩.",
          "d": 3
        },
        {
          "q": "Combien font 113,39 − 3,81 ?",
          "a": "109,58",
          "o": [
            "75,29",
            "109,58",
            "110,58",
            "109,48"
          ],
          "e": "١١٣٫٣٩ − ٣٫٨١ = ١٠٩٫٥٨.",
          "d": 1
        },
        {
          "q": "La perche pèse-t-elle plus ou moins que le poisson-chat ?",
          "a": "plus",
          "o": [
            "plus",
            "on ne peut pas savoir",
            "les deux pèsent pareil",
            "moins"
          ],
          "e": "١١٣٫٣٩ أكبر من ٣٨٫١.",
          "d": 0
        },
        {
          "q": "Combien de fois le poisson-chat pèse-t-il environ par rapport à la perche ?",
          "a": "environ 3 fois moins",
          "o": [
            "environ 3 fois moins",
            "environ 3 fois plus",
            "exactement 10 fois moins",
            "exactement 2 fois moins"
          ],
          "e": "١١٣٫٣٩ ÷ ٣٨٫١ ≈ ٣، فالقشر يزن نحو ثلاثة أمثال القرموط.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 29 — Les longueurs des deux poissons",
      "questions": [
        {
          "q": "Quelle est la longueur de la perche du Nil ?",
          "a": "110 centimètres",
          "o": [
            "11 centimètres",
            "188 centimètres",
            "110 mètres",
            "110 centimètres"
          ],
          "e": "النص يقول ١١٠ سم.",
          "d": 3
        },
        {
          "q": "Quelle est la longueur du poisson-chat vendu ?",
          "a": "188 centimètres",
          "o": [
            "18,8 centimètres",
            "110 centimètres",
            "188 centimètres",
            "38,1 centimètres"
          ],
          "e": "النص يقول ١٨٨ سم.",
          "d": 2
        },
        {
          "q": "Quelle est la différence de longueur entre les deux poissons ?",
          "a": "78 centimètres",
          "o": [
            "298 centimètres",
            "88 centimètres",
            "68 centimètres",
            "78 centimètres"
          ],
          "e": "١٨٨ − ١١٠ = ٧٨ سم.",
          "d": 3
        },
        {
          "q": "Combien font 188 + 110 ?",
          "a": "298",
          "o": [
            "308",
            "298",
            "198",
            "288"
          ],
          "e": "١٨٨ + ١١٠ = ٢٩٨.",
          "d": 1
        },
        {
          "q": "188 centimètres, est-ce plus ou moins que 1 mètre ?",
          "a": "plus",
          "o": [
            "on ne peut pas savoir",
            "plus",
            "moins",
            "exactement 1 mètre"
          ],
          "e": "١٨٨ سم = ١٫٨٨ م، أي أكثر من متر.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 32 — Estimer avant de soustraire",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 113,39 − 38,1 ?",
          "a": "75",
          "o": [
            "65",
            "95",
            "75",
            "85"
          ],
          "e": "١١٣ − ٣٨ = ٧٥، والناتج ٧٥٫٢٩.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 4,14 − 3,09 ?",
          "a": "1",
          "o": [
            "2",
            "3",
            "1",
            "0"
          ],
          "e": "٤ − ٣ = ١، والناتج ١٫٠٥.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 0,39 − 0,13 ?",
          "a": "0",
          "o": [
            "1",
            "2",
            "0",
            "3"
          ],
          "e": "٠ − ٠ = ٠، والناتج ٠٫٢٦.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 1,23 − 1,02 ?",
          "a": "0",
          "o": [
            "2",
            "3",
            "1",
            "0"
          ],
          "e": "١ − ١ = ٠، والناتج ٠٫٢١.",
          "d": 3
        },
        {
          "q": "Quelle est la meilleure estimation de 0,2 − 0,05 ?",
          "a": "0",
          "o": [
            "0",
            "1",
            "2",
            "0,5"
          ],
          "e": "٠ − ٠ = ٠، والناتج ٠٫١٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 33 — Les chiffres des nombres soustraits",
      "questions": [
        {
          "q": "Dans 113,39, quel est le chiffre des dixièmes ?",
          "a": "3",
          "o": [
            "1",
            "3",
            "8",
            "9"
          ],
          "e": "١١٣٫٣٩: رقم الأعشار ٣.",
          "d": 1
        },
        {
          "q": "Dans 113,39, quel est le chiffre des centièmes ?",
          "a": "9",
          "o": [
            "9",
            "3",
            "0",
            "1"
          ],
          "e": "١١٣٫٣٩: رقم الأجزاء من المئة ٩.",
          "d": 0
        },
        {
          "q": "Dans 38,1, quel est le chiffre des dixièmes ?",
          "a": "1",
          "o": [
            "0",
            "8",
            "3",
            "1"
          ],
          "e": "٣٨٫١: رقم الأعشار ١.",
          "d": 3
        },
        {
          "q": "Dans 0,05, quel est le chiffre des centièmes ?",
          "a": "5",
          "o": [
            "1",
            "5",
            "0",
            "50"
          ],
          "e": "٠٫٠٥: رقم الأجزاء من المئة ٥.",
          "d": 1
        },
        {
          "q": "Combien de chiffres après la virgule a le nombre 0,2 ?",
          "a": "1",
          "o": [
            "2",
            "0",
            "3",
            "1"
          ],
          "e": "٠٫٢ فيها رقم واحد بعد الفاصلة.",
          "d": 3
        }
      ]
    },
    {
      "title": "Révisions : additionner et soustraire des décimaux",
      "questions": [
        {
          "q": "Combien font 0,39 + 0,13 ?",
          "a": "0,52",
          "o": [
            "5,2",
            "0,26",
            "0,52",
            "0,42"
          ],
          "e": "٣٩ + ١٣ = ٥٢ جزءًا من المئة = ٠٫٥٢.",
          "d": 2
        },
        {
          "q": "Combien font 1,23 + 1,02 ?",
          "a": "2,25",
          "o": [
            "2,35",
            "2,25",
            "2,15",
            "1,25"
          ],
          "e": "١٢٣ + ١٠٢ = ٢٢٥ جزءًا من المئة = ٢٫٢٥.",
          "d": 1
        },
        {
          "q": "Combien font 4,14 + 3,09 ?",
          "a": "7,23",
          "o": [
            "7,23",
            "6,23",
            "7,13",
            "7,33"
          ],
          "e": "٤٫١٤ + ٣٫٠٩ = ٧٫٢٣.",
          "d": 0
        },
        {
          "q": "Combien font 0,2 + 0,05 ?",
          "a": "0,25",
          "o": [
            "0,15",
            "0,7",
            "2,5",
            "0,25"
          ],
          "e": "٠٫٢٠ + ٠٫٠٥ = ٠٫٢٥.",
          "d": 3
        },
        {
          "q": "Combien font 113,39 + 38,1 − 3,81 ?",
          "a": "147,68",
          "o": [
            "147,68",
            "147,58",
            "117,20",
            "151,49"
          ],
          "e": "١٥١٫٤٩ − ٣٫٨١ = ١٤٧٫٦٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 31 — La diminuende et le diminuteur",
      "questions": [
        {
          "q": "Dans un modèle de soustraction, que représentent les x ?",
          "a": "le nombre qui est soustrait",
          "o": [
            "le nombre qui est soustrait",
            "le nombre de départ",
            "l'unité de mesure",
            "le résultat"
          ],
          "e": "علامات x تمثّل المطروح، أي العدد الذي ننزعه.",
          "d": 0
        },
        {
          "q": "Dans 0,39 − 0,13, quelle est la diminuende ?",
          "a": "0,39",
          "o": [
            "0,39",
            "0,26",
            "0,52",
            "0,13"
          ],
          "e": "المطروح منه هو ٠٫٣٩.",
          "d": 0
        },
        {
          "q": "Dans 0,39 − 0,13, quel est le diminuteur ?",
          "a": "0,13",
          "o": [
            "0,13",
            "0,26",
            "0,39",
            "0,52"
          ],
          "e": "المطروح هو ٠٫١٣.",
          "d": 0
        },
        {
          "q": "Dans 4,14 − 3,09, quelle est la diminuende ?",
          "a": "4,14",
          "o": [
            "7,23",
            "3,09",
            "4,14",
            "1,05"
          ],
          "e": "المطروح منه هو ٤٫١٤.",
          "d": 2
        },
        {
          "q": "Dans 0,2 − 0,05, quel est le diminuteur ?",
          "a": "0,05",
          "o": [
            "0,2",
            "0,05",
            "0,15",
            "0,25"
          ],
          "e": "المطروح هو ٠٫٠٥.",
          "d": 1
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-9",
  "title": "Estimer la différence des décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس التاسع «Estimer la différence des décimaux» (صفحات ٣٤ إلى ٣٦). نقدّر الفرق بين عددين عشريين بأعداد مرجعية قريبة، ثم نحسب الفرق الدقيق ونتأكد أنه قريب من التقدير.",
  "sections": [
    {
      "icon": "🌾",
      "h": "صفحة ٣٤ — Accès « Le Delta du Nil »",
      "html": "<p>دلتا النيل تبدأ على نحو ٢٠ كيلومترًا من القاهرة، وتستمر في مسارها ١٥٠ كيلومترًا حتى البحر المتوسط.</p>"
    },
    {
      "icon": "📏",
      "h": "صفحة ٣٤ — Une étude plus approfondie des chiffres proches",
      "html": "<p>٢٫٤١٩ − ١٫٢٤٠ ≈ ٢ − ١ = ١ &nbsp;|&nbsp; ٣٥٫٩ − ١٠٫٨ ≈ ٣٦ − ١١ = ٢٥ &nbsp;|&nbsp; ٢٩٫٩٨ − ١١٫٩٩ ≈ ٣٠ − ١٢ = ١٨.</p>"
    },
    {
      "icon": "🌿",
      "h": "صفحة ٣٥ — Le tableau du papyrus",
      "html": "<p>متوسط ارتفاع البردي: القطعة A ٤٫٤٥ م · B ٤٫٥ م · C ٤٫٣٢ م · D ٥٫٠٥ م.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٣٥ — Une raison pour soustraire",
      "html": "<p>٤٥٫٣٠ − ٣٠٫٢٠ ≈ ٤٥ − ٣٠ = ١٥، والناتج الدقيق ١٥٫١٠.</p>"
    }
  ],
  "terms": [
    {
      "w": "estimer une différence",
      "m": "يقدّر فرقًا"
    },
    {
      "w": "la différence",
      "m": "الفرق"
    },
    {
      "w": "proche de",
      "m": "قريب من"
    },
    {
      "w": "une parcelle",
      "m": "قطعة أرض"
    },
    {
      "w": "la hauteur moyenne",
      "m": "متوسط الارتفاع"
    }
  ],
  "levels": [
    {
      "title": "Page 34 — Accès : le Delta du Nil",
      "questions": [
        {
          "q": "À quelle distance du Caire commence le Delta du Nil ?",
          "a": "20 kilomètres environ",
          "o": [
            "2 kilomètres environ",
            "150 kilomètres environ",
            "20 kilomètres environ",
            "200 kilomètres environ"
          ],
          "e": "النص يقول ٢٠ كيلومترًا تقريبًا.",
          "d": 2
        },
        {
          "q": "Quelle longueur parcourt le Delta jusqu'à la mer Méditerranée ?",
          "a": "150 kilomètres",
          "o": [
            "20 kilomètres",
            "1 500 kilomètres",
            "150 kilomètres",
            "15 kilomètres"
          ],
          "e": "النص يقول ١٥٠ كيلومترًا.",
          "d": 2
        },
        {
          "q": "Combien font 150 − 20 ?",
          "a": "130",
          "o": [
            "170",
            "130",
            "140",
            "120"
          ],
          "e": "١٥٠ − ٢٠ = ١٣٠.",
          "d": 1
        },
        {
          "q": "Combien font 150 + 20 ?",
          "a": "170",
          "o": [
            "180",
            "130",
            "170",
            "160"
          ],
          "e": "١٥٠ + ٢٠ = ١٧٠.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 150 − 20 ?",
          "a": "130",
          "o": [
            "150",
            "140",
            "120",
            "130"
          ],
          "e": "١٥٠ − ٢٠ = ١٣٠ بالضبط.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 34 — Estimer 2,419 − 1,240 et 35,9 − 10,8",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 2,419 − 1,240 ?",
          "a": "1",
          "o": [
            "1",
            "3",
            "0",
            "2"
          ],
          "e": "٢ − ١ = ١.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 35,9 − 10,8 ?",
          "a": "25",
          "o": [
            "24",
            "25",
            "26",
            "30"
          ],
          "e": "٣٦ − ١١ = ٢٥.",
          "d": 1
        },
        {
          "q": "Combien font exactement 2,419 − 1,240 ?",
          "a": "1,179",
          "o": [
            "1,079",
            "1,179",
            "1,279",
            "1,169"
          ],
          "e": "٢٫٤١٩ − ١٫٢٤٠ = ١٫١٧٩.",
          "d": 1
        },
        {
          "q": "Combien font exactement 35,9 − 10,8 ?",
          "a": "25,1",
          "o": [
            "26,1",
            "24,1",
            "25,9",
            "25,1"
          ],
          "e": "٣٥٫٩ − ١٠٫٨ = ٢٥٫١.",
          "d": 3
        },
        {
          "q": "L'estimation 25 est-elle proche du résultat exact 25,1 ?",
          "a": "oui, elle est très proche",
          "o": [
            "non, elle est loin",
            "oui, elle est très proche",
            "on ne peut pas savoir",
            "non, elle est plus grande de 1"
          ],
          "e": "٢٥ قريبة جدًا من ٢٥٫١.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 34 — Estimer puis calculer 29,98 − 11,99",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 29,98 − 11,99 ?",
          "a": "18",
          "o": [
            "17",
            "18",
            "19",
            "20"
          ],
          "e": "٣٠ − ١٢ = ١٨.",
          "d": 1
        },
        {
          "q": "Combien font exactement 29,98 − 11,99 ?",
          "a": "17,99",
          "o": [
            "17,99",
            "17,01",
            "18,99",
            "18,01"
          ],
          "e": "٢٩٫٩٨ − ١١٫٩٩ = ١٧٫٩٩.",
          "d": 0
        },
        {
          "q": "Le résultat exact 17,99 est-il proche de l'estimation 18 ?",
          "a": "oui, il en est très proche",
          "o": [
            "oui, il en est très proche",
            "non, il en est loin",
            "il est plus grand que 18",
            "on ne peut pas savoir"
          ],
          "e": "١٧٫٩٩ أقل من ١٨ بـ٠٫٠١ فقط.",
          "d": 0
        },
        {
          "q": "Quel nombre est le plus proche de 29,98 : 29 ou 30 ?",
          "a": "30",
          "o": [
            "29",
            "on ne peut pas savoir",
            "les deux à égale distance",
            "30"
          ],
          "e": "٢٩٫٩٨ قريب جدًا من ٣٠.",
          "d": 3
        },
        {
          "q": "Quel nombre est le plus proche de 11,99 : 11 ou 12 ?",
          "a": "12",
          "o": [
            "les deux à égale distance",
            "11",
            "12",
            "on ne peut pas savoir"
          ],
          "e": "١١٫٩٩ قريب جدًا من ١٢.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 34 — Estimer puis calculer 0,97 − 0,82",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 0,97 − 0,82 ?",
          "a": "0",
          "o": [
            "0,5",
            "2",
            "0",
            "1"
          ],
          "e": "١ − ١ = ٠، والناتج ٠٫١٥.",
          "d": 2
        },
        {
          "q": "Combien font exactement 0,97 − 0,82 ?",
          "a": "0,15",
          "o": [
            "1,15",
            "0,25",
            "0,15",
            "0,05"
          ],
          "e": "٩٧ − ٨٢ = ١٥ جزءًا من المئة = ٠٫١٥.",
          "d": 2
        },
        {
          "q": "Combien de centièmes reste-t-il quand on enlève 82 centièmes à 97 centièmes ?",
          "a": "15",
          "o": [
            "25",
            "115",
            "15",
            "5"
          ],
          "e": "٩٧ − ٨٢ = ١٥.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 0,97 + 0,82 ?",
          "a": "2",
          "o": [
            "1",
            "2",
            "3",
            "0"
          ],
          "e": "١ + ١ = ٢، والناتج ١٫٧٩.",
          "d": 1
        },
        {
          "q": "Combien font exactement 0,97 + 0,82 ?",
          "a": "1,79",
          "o": [
            "1,79",
            "1,89",
            "0,179",
            "1,69"
          ],
          "e": "٩٧ + ٨٢ = ١٧٩ جزءًا من المئة = ١٫٧٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 35 — Le tableau du papyrus",
      "questions": [
        {
          "q": "Quelle est la hauteur moyenne du papyrus dans la parcelle A ?",
          "a": "4,45 mètres",
          "o": [
            "4,5 mètres",
            "4,45 mètres",
            "4,32 mètres",
            "5,05 mètres"
          ],
          "e": "الجدول: A = ٤٫٤٥ م.",
          "d": 1
        },
        {
          "q": "Quelle est la hauteur moyenne du papyrus dans la parcelle B ?",
          "a": "4,5 mètres",
          "o": [
            "4,5 mètres",
            "5,05 mètres",
            "4,45 mètres",
            "4,32 mètres"
          ],
          "e": "الجدول: B = ٤٫٥ م.",
          "d": 0
        },
        {
          "q": "Quelle est la hauteur moyenne du papyrus dans la parcelle C ?",
          "a": "4,32 mètres",
          "o": [
            "5,05 mètres",
            "4,5 mètres",
            "4,45 mètres",
            "4,32 mètres"
          ],
          "e": "الجدول: C = ٤٫٣٢ م.",
          "d": 3
        },
        {
          "q": "Quelle est la hauteur moyenne du papyrus dans la parcelle D ?",
          "a": "5,05 mètres",
          "o": [
            "4,5 mètres",
            "4,45 mètres",
            "4,32 mètres",
            "5,05 mètres"
          ],
          "e": "الجدول: D = ٥٫٠٥ م.",
          "d": 3
        },
        {
          "q": "Dans quelle parcelle le papyrus est-il le plus haut ?",
          "a": "la parcelle D",
          "o": [
            "la parcelle B",
            "la parcelle A",
            "la parcelle D",
            "la parcelle C"
          ],
          "e": "٥٫٠٥ هي الأكبر.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 35 — Les différences entre les parcelles",
      "questions": [
        {
          "q": "Quelle est la différence exacte entre les hauteurs des parcelles D et B ?",
          "a": "0,55 mètre",
          "o": [
            "0,55 mètre",
            "1,55 mètre",
            "0,65 mètre",
            "0,45 mètre"
          ],
          "e": "٥٫٠٥ − ٤٫٥ = ٠٫٥٥ م.",
          "d": 0
        },
        {
          "q": "Quelle est la différence exacte entre les hauteurs des parcelles A et C ?",
          "a": "0,13 mètre",
          "o": [
            "0,13 mètre",
            "0,03 mètre",
            "0,87 mètre",
            "0,23 mètre"
          ],
          "e": "٤٫٤٥ − ٤٫٣٢ = ٠٫١٣ م.",
          "d": 0
        },
        {
          "q": "Quelle est la différence exacte entre les hauteurs des parcelles D et A ?",
          "a": "0,60 mètre",
          "o": [
            "0,60 mètre",
            "0,70 mètre",
            "0,50 mètre",
            "0,65 mètre"
          ],
          "e": "٥٫٠٥ − ٤٫٤٥ = ٠٫٦٠ م.",
          "d": 0
        },
        {
          "q": "Quelle est la différence exacte entre les hauteurs des parcelles B et C ?",
          "a": "0,18 mètre",
          "o": [
            "0,28 mètre",
            "0,08 mètre",
            "0,18 mètre",
            "0,22 mètre"
          ],
          "e": "٤٫٥ − ٤٫٣٢ = ٠٫١٨ م.",
          "d": 2
        },
        {
          "q": "Quelle est la différence exacte entre les hauteurs des parcelles D et C ?",
          "a": "0,73 mètre",
          "o": [
            "0,63 mètre",
            "0,73 mètre",
            "0,83 mètre",
            "1,73 mètre"
          ],
          "e": "٥٫٠٥ − ٤٫٣٢ = ٠٫٧٣ م.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 35 — Les calculs isolés",
      "questions": [
        {
          "q": "Combien font 5,05 − 4,15 ?",
          "a": "0,90",
          "o": [
            "0,80",
            "0,10",
            "1,90",
            "0,90"
          ],
          "e": "٥٫٠٥ − ٤٫١٥ = ٠٫٩٠.",
          "d": 3
        },
        {
          "q": "Combien font 4,45 − 4,32 ?",
          "a": "0,13",
          "o": [
            "0,13",
            "0,87",
            "0,03",
            "0,23"
          ],
          "e": "٤٫٤٥ − ٤٫٣٢ = ٠٫١٣.",
          "d": 0
        },
        {
          "q": "Quelle est la meilleure estimation de 5,05 − 4,15 ?",
          "a": "1",
          "o": [
            "2",
            "3",
            "1",
            "0"
          ],
          "e": "٥ − ٤ = ١، والناتج ٠٫٩٠.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 45,30 − 30,20 ?",
          "a": "15",
          "o": [
            "15",
            "20",
            "10",
            "25"
          ],
          "e": "٤٥ − ٣٠ = ١٥.",
          "d": 0
        },
        {
          "q": "Combien font exactement 45,30 − 30,20 ?",
          "a": "15,10",
          "o": [
            "14,90",
            "15,01",
            "15,50",
            "15,10"
          ],
          "e": "٤٥٫٣٠ − ٣٠٫٢٠ = ١٥٫١٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 35 — Estimation ou valeur exacte ?",
      "questions": [
        {
          "q": "L'estimation 1 est-elle proche du résultat exact de 2,419 − 1,240 ?",
          "a": "oui, à un peu plus de 0,1 près",
          "o": [
            "on ne peut pas savoir",
            "oui, à un peu plus de 0,1 près",
            "non, elle est fausse",
            "non, elle est très loin"
          ],
          "e": "الناتج ١٫١٧٩ والتقدير ١، والفرق نحو ٠٫١٨.",
          "d": 1
        },
        {
          "q": "L'estimation 18 est-elle proche du résultat exact de 29,98 − 11,99 ?",
          "a": "oui, à 0,01 près",
          "o": [
            "oui, à 0,01 près",
            "non, elle est plus petite",
            "on ne peut pas savoir",
            "non, elle est très loin"
          ],
          "e": "الناتج ١٧٫٩٩ والتقدير ١٨، والفرق ٠٫٠١.",
          "d": 0
        },
        {
          "q": "L'estimation 0 est-elle proche du résultat exact de 0,97 − 0,82 ?",
          "a": "non, l'écart est de 0,15",
          "o": [
            "on ne peut pas savoir",
            "oui, elle est exacte",
            "non, l'écart est de 0,15",
            "oui, à 0,01 près"
          ],
          "e": "الناتج ٠٫١٥ والتقدير ٠، والفرق ٠٫١٥.",
          "d": 2
        },
        {
          "q": "L'estimation 15 est-elle proche du résultat exact de 45,30 − 30,20 ?",
          "a": "oui, à 0,10 près",
          "o": [
            "oui, à 0,10 près",
            "non, elle est très loin",
            "non, elle est plus grande de 1",
            "on ne peut pas savoir"
          ],
          "e": "الناتج ١٥٫١٠ والتقدير ١٥، والفرق ٠٫١٠.",
          "d": 0
        },
        {
          "q": "Quand l'estimation est-elle vraiment utile ?",
          "a": "pour vérifier que le résultat exact est plausible",
          "o": [
            "pour arrondir le résultat",
            "pour vérifier que le résultat exact est plausible",
            "pour remplacer le calcul",
            "pour écrire le résultat en lettres"
          ],
          "e": "التقدير يتحقق من معقولية الناتج.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 34 — Les chiffres des nombres soustraits",
      "questions": [
        {
          "q": "Dans 2,419, quel est le chiffre des millièmes ?",
          "a": "9",
          "o": [
            "2",
            "9",
            "4",
            "1"
          ],
          "e": "٢٫٤١٩: رقم الأجزاء من الألف ٩.",
          "d": 1
        },
        {
          "q": "Dans 1,240, quel est le chiffre des centièmes ?",
          "a": "4",
          "o": [
            "2",
            "1",
            "0",
            "4"
          ],
          "e": "١٫٢٤٠: رقم الأجزاء من المئة ٤.",
          "d": 3
        },
        {
          "q": "Dans 35,9, quel est le chiffre des dixièmes ?",
          "a": "9",
          "o": [
            "5",
            "9",
            "3",
            "0"
          ],
          "e": "٣٥٫٩: رقم الأعشار ٩.",
          "d": 1
        },
        {
          "q": "Dans 29,98, quel est le chiffre des centièmes ?",
          "a": "8",
          "o": [
            "9",
            "8",
            "2",
            "0"
          ],
          "e": "٢٩٫٩٨: رقم الأجزاء من المئة ٨.",
          "d": 1
        },
        {
          "q": "Dans 11,99, quel est le chiffre des dixièmes ?",
          "a": "9",
          "o": [
            "0",
            "8",
            "9",
            "1"
          ],
          "e": "١١٫٩٩: رقم الأعشار ٩.",
          "d": 2
        }
      ]
    },
    {
      "title": "Révisions : additions et soustractions de décimaux",
      "questions": [
        {
          "q": "Combien font 4,45 + 4,32 ?",
          "a": "8,77",
          "o": [
            "8,87",
            "8,67",
            "0,877",
            "8,77"
          ],
          "e": "٤٫٤٥ + ٤٫٣٢ = ٨٫٧٧.",
          "d": 3
        },
        {
          "q": "Combien font 5,05 + 4,5 ?",
          "a": "9,55",
          "o": [
            "9,45",
            "10,55",
            "9,55",
            "9,65"
          ],
          "e": "٥٫٠٥ + ٤٫٥ = ٩٫٥٥.",
          "d": 2
        },
        {
          "q": "Combien font 45,30 + 30,20 ?",
          "a": "75,50",
          "o": [
            "85,50",
            "74,50",
            "75,05",
            "75,50"
          ],
          "e": "٤٥٫٣٠ + ٣٠٫٢٠ = ٧٥٫٥٠.",
          "d": 3
        },
        {
          "q": "Combien font 29,98 + 11,99 ?",
          "a": "41,97",
          "o": [
            "40,97",
            "42,97",
            "41,97",
            "41,87"
          ],
          "e": "٢٩٫٩٨ + ١١٫٩٩ = ٤١٫٩٧.",
          "d": 2
        },
        {
          "q": "Combien font 35,9 + 10,8 ?",
          "a": "46,7",
          "o": [
            "47,7",
            "45,7",
            "46,7",
            "46,17"
          ],
          "e": "٣٥٫٩ + ١٠٫٨ = ٤٦٫٧.",
          "d": 2
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-10",
  "title": "Soustraire jusqu'aux millièmes",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس العاشر «Soustraire jusqu'aux millièmes» (صفحات ٣٧ إلى ٣٩). نطرح الأعداد العشرية حتى جزء الألف، ونتحقق من معقولية الجواب بمقارنته بتقدير تقريبي.",
  "sections": [
    {
      "icon": "🌊",
      "h": "صفحة ٣٧ — Accès « Une plongée plus profonde dans Deltas »",
      "html": "<p>ضياء وعزّ يبحثان عن الفرق بين أسمك جزء وأرفع جزء في دلتا النيل. عزّ قدّر ٨ أمتار، وضياء حسب بالخوارزمية فوجد ٧٫٦٦ مترًا. هل الجواب معقول؟ نعم، لأنه قريب من التقدير.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٣٧ — Enlever les parties",
      "html": "<p>٨ أجزاء من الألف − ٥ أجزاء من الألف = ٣ &nbsp;|&nbsp; ٥٧ − ١٢ = ٤٥ &nbsp;|&nbsp; ٣٢ − ١٥ = ١٧ &nbsp;|&nbsp; ٥ أجزاء من المئة − ٢٤ جزءًا من الألف = ٥٠ − ٢٤ = ٢٦.</p>"
    },
    {
      "icon": "🌍",
      "h": "صفحة ٣٩ — Les deltas du monde",
      "html": "<p>عرض دلتا المسيسيبي ١٤٠٫٠١ كم، ودلتا النيل ٢٤٩٫٤٤٨ كم، ودلتا الغانج ٣٥٠ كم تقريبًا. ونهر المسيسيبي يجري ٣٧٧٨٫٧٤ كم.</p>"
    },
    {
      "icon": "✅",
      "h": "صفحة ٣٧ — Vérifier la logique",
      "html": "<p>نتحقق من الجواب بمقارنته بالتقدير: ٨ − ٧٫٦٦ = ٠٫٣٤، والفرق صغير فالجواب معقول.</p>"
    }
  ],
  "terms": [
    {
      "w": "un millième",
      "m": "جزء من الألف"
    },
    {
      "w": "raisonnable",
      "m": "معقول"
    },
    {
      "w": "vérifier la logique",
      "m": "يتحقق من المنطق"
    },
    {
      "w": "un centième",
      "m": "جزء من المئة"
    },
    {
      "w": "la largeur",
      "m": "العرض"
    }
  ],
  "levels": [
    {
      "title": "Page 37 — Accès : l'épaisseur du delta du Nil",
      "questions": [
        {
          "q": "Quelle estimation Ezz a-t-il donnée pour la différence d'épaisseur du delta ?",
          "a": "8 mètres",
          "o": [
            "0,34 mètre",
            "18 mètres",
            "8 mètres",
            "7,66 mètres"
          ],
          "e": "عزّ قدّر ٨ أمتار.",
          "d": 2
        },
        {
          "q": "Quelle réponse exacte Diaa a-t-il trouvée ?",
          "a": "7,66 mètres",
          "o": [
            "8 mètres",
            "7,6 mètres",
            "0,34 mètre",
            "7,66 mètres"
          ],
          "e": "ضياء وجد ٧٫٦٦ مترًا.",
          "d": 3
        },
        {
          "q": "La réponse de Diaa est-elle raisonnable par rapport à l'estimation d'Ezz ?",
          "a": "oui, elle en est très proche",
          "o": [
            "on ne peut pas savoir",
            "non, elle est fausse",
            "oui, elle en est très proche",
            "non, elle est très loin"
          ],
          "e": "٧٫٦٦ قريب من ٨، فالجواب معقول.",
          "d": 2
        },
        {
          "q": "Quelle est la différence entre l'estimation 8 et le résultat 7,66 ?",
          "a": "0,34",
          "o": [
            "0,44",
            "1,34",
            "0,34",
            "0,24"
          ],
          "e": "٨ − ٧٫٦٦ = ٠٫٣٤.",
          "d": 2
        },
        {
          "q": "Combien font 8 − 7,66 ?",
          "a": "0,34",
          "o": [
            "0,44",
            "1,34",
            "0,34",
            "0,24"
          ],
          "e": "٨٫٠٠ − ٧٫٦٦ = ٠٫٣٤.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 37 — Enlever les parties",
      "questions": [
        {
          "q": "8 millièmes − 5 millièmes = combien de millièmes ?",
          "a": "3",
          "o": [
            "3",
            "40",
            "13",
            "2"
          ],
          "e": "٨ − ٥ = ٣ أجزاء من الألف.",
          "d": 0
        },
        {
          "q": "57 millièmes − 12 millièmes = combien de millièmes ?",
          "a": "45",
          "o": [
            "35",
            "69",
            "4,5",
            "45"
          ],
          "e": "٥٧ − ١٢ = ٤٥ جزءًا من الألف.",
          "d": 3
        },
        {
          "q": "32 millièmes − 15 millièmes = combien de millièmes ?",
          "a": "17",
          "o": [
            "1,7",
            "17",
            "7",
            "47"
          ],
          "e": "٣٢ − ١٥ = ١٧ جزءًا من الألف.",
          "d": 1
        },
        {
          "q": "5 centièmes − 24 millièmes = combien de millièmes ?",
          "a": "26",
          "o": [
            "26",
            "2,6",
            "29",
            "19"
          ],
          "e": "٥ أجزاء من المئة = ٥٠ جزءًا من الألف، و٥٠ − ٢٤ = ٢٦.",
          "d": 0
        },
        {
          "q": "Combien de millièmes y a-t-il dans 5 centièmes ?",
          "a": "50",
          "o": [
            "500",
            "50",
            "0,5",
            "5"
          ],
          "e": "الجزء من المئة = ١٠ أجزاء من الألف، فـ٥ = ٥٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 37 — La valeur de position des résultats",
      "questions": [
        {
          "q": "45 millièmes, c'est combien de centièmes et de millièmes ?",
          "a": "4 centièmes et 5 millièmes",
          "o": [
            "5 centièmes et 4 millièmes",
            "0 centième et 45 millièmes",
            "4 centièmes et 5 millièmes",
            "45 centièmes et 0 millième"
          ],
          "e": "٤٥ جزءًا من الألف = ٤ أجزاء من المئة و٥ أجزاء من الألف.",
          "d": 2
        },
        {
          "q": "17 millièmes, c'est combien de centièmes et de millièmes ?",
          "a": "1 centième et 7 millièmes",
          "o": [
            "1 centième et 7 millièmes",
            "17 centièmes",
            "7 centièmes et 1 millième",
            "0 centième et 17 millièmes"
          ],
          "e": "١٧ جزءًا من الألف = جزء من المئة و٧ أجزاء من الألف.",
          "d": 0
        },
        {
          "q": "26 millièmes, c'est combien de centièmes et de millièmes ?",
          "a": "2 centièmes et 6 millièmes",
          "o": [
            "6 centièmes et 2 millièmes",
            "0 centième et 26 millièmes",
            "26 centièmes",
            "2 centièmes et 6 millièmes"
          ],
          "e": "٢٦ جزءًا من الألف = جزآن من المئة و٦ أجزاء من الألف.",
          "d": 3
        },
        {
          "q": "3 millièmes s'écrit comment en nombre décimal ?",
          "a": "0,003",
          "o": [
            "0,003",
            "0,3",
            "3 000",
            "0,03"
          ],
          "e": "٣ أجزاء من الألف = ٠٫٠٠٣.",
          "d": 0
        },
        {
          "q": "45 millièmes s'écrit comment en nombre décimal ?",
          "a": "0,045",
          "o": [
            "0,045",
            "0,0045",
            "0,45",
            "45"
          ],
          "e": "٤٥ جزءًا من الألف = ٠٫٠٤٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 39 — Les largeurs des trois deltas",
      "questions": [
        {
          "q": "Quelle est la largeur du delta du Mississippi ?",
          "a": "140,01 kilomètres",
          "o": [
            "140,01 kilomètres",
            "350 kilomètres",
            "140,1 kilomètres",
            "249,448 kilomètres"
          ],
          "e": "النص يقول ١٤٠٫٠١ كم.",
          "d": 0
        },
        {
          "q": "Quelle est la largeur du delta du Nil ?",
          "a": "249,448 kilomètres",
          "o": [
            "140,01 kilomètres",
            "249,48 kilomètres",
            "249,448 kilomètres",
            "350 kilomètres"
          ],
          "e": "النص يقول ٢٤٩٫٤٤٨ كم.",
          "d": 2
        },
        {
          "q": "Quelle est la largeur du delta du Gange ?",
          "a": "350 kilomètres environ",
          "o": [
            "3 778,74 kilomètres",
            "350 kilomètres environ",
            "140,01 kilomètres",
            "249,448 kilomètres"
          ],
          "e": "النص يقول ٣٥٠ كم تقريبًا.",
          "d": 1
        },
        {
          "q": "Quel delta est le plus large ?",
          "a": "le delta du Gange",
          "o": [
            "le delta du Mississippi",
            "les trois sont égaux",
            "le delta du Nil",
            "le delta du Gange"
          ],
          "e": "٣٥٠ أكبر من ٢٤٩٫٤٤٨ ومن ١٤٠٫٠١.",
          "d": 3
        },
        {
          "q": "Quel delta est le plus étroit ?",
          "a": "le delta du Mississippi",
          "o": [
            "les trois sont égaux",
            "le delta du Mississippi",
            "le delta du Nil",
            "le delta du Gange"
          ],
          "e": "١٤٠٫٠١ هي الأصغر.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 39 — Ordonner et soustraire les largeurs",
      "questions": [
        {
          "q": "Ordonne les largeurs du plus petit au plus grand : 140,01 · 249,448 · 350",
          "a": "140,01 &lt; 249,448 &lt; 350",
          "o": [
            "249,448 &lt; 140,01 &lt; 350",
            "140,01 &lt; 249,448 &lt; 350",
            "350 &lt; 249,448 &lt; 140,01",
            "140,01 &lt; 350 &lt; 249,448"
          ],
          "e": "١٤٠٫٠١ ثم ٢٤٩٫٤٤٨ ثم ٣٥٠.",
          "d": 1
        },
        {
          "q": "Quelle est la différence entre la largeur du delta du Gange et celle du delta du Nil ?",
          "a": "100,552 kilomètres",
          "o": [
            "100,552 kilomètres",
            "110,552 kilomètres",
            "99,552 kilomètres",
            "109,438 kilomètres"
          ],
          "e": "٣٥٠ − ٢٤٩٫٤٤٨ = ١٠٠٫٥٥٢ كم.",
          "d": 0
        },
        {
          "q": "Quelle est la différence entre la largeur du delta du Nil et celle du Mississippi ?",
          "a": "109,438 kilomètres",
          "o": [
            "100,552 kilomètres",
            "110,438 kilomètres",
            "109,438 kilomètres",
            "108,438 kilomètres"
          ],
          "e": "٢٤٩٫٤٤٨ − ١٤٠٫٠١ = ١٠٩٫٤٣٨ كم.",
          "d": 2
        },
        {
          "q": "Quelle est la différence entre la largeur du delta du Gange et celle du Mississippi ?",
          "a": "209,99 kilomètres",
          "o": [
            "210,99 kilomètres",
            "209,99 kilomètres",
            "209,448 kilomètres",
            "199,99 kilomètres"
          ],
          "e": "٣٥٠ − ١٤٠٫٠١ = ٢٠٩٫٩٩ كم.",
          "d": 1
        },
        {
          "q": "Combien font 140,01 + 109,438 ?",
          "a": "249,448",
          "o": [
            "249,448",
            "250,448",
            "249,438",
            "248,448"
          ],
          "e": "١٤٠٫٠١ + ١٠٩٫٤٣٨ = ٢٤٩٫٤٤٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 39 — Le fleuve Mississippi",
      "questions": [
        {
          "q": "Sur quelle longueur le Mississippi coule-t-il vers le sud ?",
          "a": "3 778,74 kilomètres",
          "o": [
            "140,01 kilomètres",
            "3 778,74 kilomètres",
            "3 778,47 kilomètres",
            "3 700 kilomètres"
          ],
          "e": "النص يقول ٣٧٧٨٫٧٤ كم.",
          "d": 1
        },
        {
          "q": "Dans 3 778,74, quel est le chiffre des dixièmes ?",
          "a": "7",
          "o": [
            "4",
            "8",
            "3",
            "7"
          ],
          "e": "٣٧٧٨٫٧٤: رقم الأعشار ٧.",
          "d": 3
        },
        {
          "q": "Dans 3 778,74, quel est le chiffre des centièmes ?",
          "a": "4",
          "o": [
            "3",
            "4",
            "8",
            "7"
          ],
          "e": "٣٧٧٨٫٧٤: رقم الأجزاء من المئة ٤.",
          "d": 1
        },
        {
          "q": "Dans 249,448, quel est le chiffre des millièmes ?",
          "a": "8",
          "o": [
            "4",
            "2",
            "8",
            "9"
          ],
          "e": "٢٤٩٫٤٤٨: رقم الأجزاء من الألف ٨.",
          "d": 2
        },
        {
          "q": "Dans 140,01, quel est le chiffre des centièmes ?",
          "a": "1",
          "o": [
            "9",
            "4",
            "0",
            "1"
          ],
          "e": "١٤٠٫٠١: رقم الأجزاء من المئة ١.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 39 — Estimer avant de soustraire les largeurs",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 350 − 249,448 ?",
          "a": "100",
          "o": [
            "90",
            "110",
            "150",
            "100"
          ],
          "e": "٣٥٠ − ٢٤٩ ≈ ١٠٠، والناتج ١٠٠٫٥٥٢.",
          "d": 3
        },
        {
          "q": "Quelle est la meilleure estimation de 249,448 − 140,01 ?",
          "a": "110",
          "o": [
            "150",
            "110",
            "120",
            "100"
          ],
          "e": "٢٤٩ − ١٤٠ = ١٠٩ ≈ ١١٠، والناتج ١٠٩٫٤٣٨.",
          "d": 1
        },
        {
          "q": "Quelle est la meilleure estimation de 8 − 7,66 ?",
          "a": "0",
          "o": [
            "8",
            "0",
            "1",
            "2"
          ],
          "e": "٨ − ٨ = ٠، والناتج ٠٫٣٤.",
          "d": 1
        },
        {
          "q": "Quelle est la meilleure estimation de 57 − 12 millièmes ?",
          "a": "45 millièmes",
          "o": [
            "69 millièmes",
            "45 millièmes",
            "50 millièmes",
            "35 millièmes"
          ],
          "e": "٥٧ − ١٢ = ٤٥.",
          "d": 1
        },
        {
          "q": "Quelle est la meilleure estimation de 32 − 15 millièmes ?",
          "a": "17 millièmes",
          "o": [
            "17 millièmes",
            "20 millièmes",
            "47 millièmes",
            "7 millièmes"
          ],
          "e": "٣٢ − ١٥ = ١٧.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 37 — Millièmes en nombres décimaux",
      "questions": [
        {
          "q": "Combien font 0,057 − 0,012 ?",
          "a": "0,045",
          "o": [
            "0,045",
            "0,035",
            "0,069",
            "0,45"
          ],
          "e": "٥٧ − ١٢ = ٤٥ جزءًا من الألف = ٠٫٠٤٥.",
          "d": 0
        },
        {
          "q": "Combien font 0,032 − 0,015 ?",
          "a": "0,017",
          "o": [
            "0,007",
            "0,117",
            "0,017",
            "0,047"
          ],
          "e": "٣٢ − ١٥ = ١٧ جزءًا من الألف = ٠٫٠١٧.",
          "d": 2
        },
        {
          "q": "Combien font 0,05 − 0,024 ?",
          "a": "0,026",
          "o": [
            "0,026",
            "0,26",
            "0,029",
            "0,019"
          ],
          "e": "٥٠ − ٢٤ = ٢٦ جزءًا من الألف = ٠٫٠٢٦.",
          "d": 0
        },
        {
          "q": "Combien font 0,008 − 0,005 ?",
          "a": "0,003",
          "o": [
            "0,013",
            "0,002",
            "0,003",
            "0,030"
          ],
          "e": "٨ − ٥ = ٣ أجزاء من الألف = ٠٫٠٠٣.",
          "d": 2
        },
        {
          "q": "Combien font 0,057 + 0,012 ?",
          "a": "0,069",
          "o": [
            "0,0690",
            "0,045",
            "0,069",
            "0,059"
          ],
          "e": "٥٧ + ١٢ = ٦٩ جزءًا من الألف = ٠٫٠٦٩.",
          "d": 2
        }
      ]
    },
    {
      "title": "Révisions des soustractions aux millièmes",
      "questions": [
        {
          "q": "Combien font 0,5 − 0,245 ?",
          "a": "0,255",
          "o": [
            "0,245",
            "0,265",
            "0,255",
            "0,355"
          ],
          "e": "٥٠٠ − ٢٤٥ = ٢٥٥ جزءًا من الألف = ٠٫٢٥٥.",
          "d": 2
        },
        {
          "q": "Combien font 1 − 0,875 ?",
          "a": "0,125",
          "o": [
            "0,225",
            "0,125",
            "0,875",
            "0,135"
          ],
          "e": "١٠٠٠ − ٨٧٥ = ١٢٥ جزءًا من الألف = ٠٫١٢٥.",
          "d": 1
        },
        {
          "q": "Combien font 249,448 + 100,552 ?",
          "a": "350",
          "o": [
            "349,900",
            "350",
            "349,990",
            "350,100"
          ],
          "e": "٢٤٩٫٤٤٨ + ١٠٠٫٥٥٢ = ٣٥٠ بالضبط.",
          "d": 1
        },
        {
          "q": "Combien font 140,01 + 109,438 + 100,552 ?",
          "a": "350",
          "o": [
            "350",
            "349",
            "349,99",
            "350,1"
          ],
          "e": "مجموع الفروق الثلاثة = عرض دلتا الغانج = ٣٥٠.",
          "d": 0
        },
        {
          "q": "Le résultat 7,66 est-il proche de l'estimation 8 ?",
          "a": "oui",
          "o": [
            "non",
            "oui",
            "on ne peut pas savoir",
            "il est exactement égal"
          ],
          "e": "٧٫٦٦ قريب من ٨.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 37 — Comparer les nombres de la leçon",
      "questions": [
        {
          "q": "7,66 est-il plus petit que 8 ?",
          "a": "oui",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "les deux sont égaux",
            "non"
          ],
          "e": "٧٫٦٦ أصغر من ٨.",
          "d": 0
        },
        {
          "q": "249,448 est-il plus grand que 249,48 ?",
          "a": "non",
          "o": [
            "non",
            "les deux sont égaux",
            "on ne peut pas savoir",
            "oui"
          ],
          "e": "٢٤٩٫٤٤٨ أصغر من ٢٤٩٫٤٨٠.",
          "d": 0
        },
        {
          "q": "140,01 est-il plus petit que 140,1 ?",
          "a": "oui",
          "o": [
            "oui",
            "les deux sont égaux",
            "on ne peut pas savoir",
            "non"
          ],
          "e": "١٤٠٫٠١ أصغر من ١٤٠٫١٠.",
          "d": 0
        },
        {
          "q": "350 est-il plus grand que 249,448 ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "oui",
            "non",
            "les deux sont égaux"
          ],
          "e": "٣٥٠ أكبر من ٢٤٩٫٤٤٨.",
          "d": 1
        },
        {
          "q": "0,045 est-il plus grand que 0,04 ?",
          "a": "oui",
          "o": [
            "non",
            "les deux sont égaux",
            "oui",
            "on ne peut pas savoir"
          ],
          "e": "٠٫٠٤٥ أكبر من ٠٫٠٤٠.",
          "d": 2
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-1-11",
  "title": "Problèmes sur les décimaux",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس الحادي عشر «Problèmes sur les décimaux» (صفحتان ٤٠ و٤١). نستخدم الجمع والطرح بالأعداد العشرية حتى جزء الألف في مسائل من الحياة: طول الجسور، أوزان الأوناش، وأطوال أسماك النيل.",
  "sections": [
    {
      "icon": "🌉",
      "h": "صفحة ٤٠ — Accès « Pont Tahya Misr »",
      "html": "<p>كوبري تحيا مصر بُني سنة ٢٠١٦ في القاهرة، طوله ٥٤٠ مترًا وعرضه ٦٧٫٣ مترًا. وكوبري جياشينغ-شاوتشينغ في الصين أقل عرضًا منه بـ١١٫٧ مترًا، أي عرضه ٦٧٫٣ − ١١٫٧ = ٥٥٫٦ مترًا.</p>"
    },
    {
      "icon": "🏗️",
      "h": "صفحة ٤١ — Les grues du pont",
      "html": "<p>استُخدم في بناء الكوبري ٢٠٠ ونش بأوزان تتراوح بين ٦٫٤٤ و٥٤٤٫٣ طنًا. الفرق بين الأثقل والأخف: ٥٤٤٫٣ − ٦٫٤٤ = ٥٣٧٫٨٦ طنًا.</p>"
    },
    {
      "icon": "🚴",
      "h": "صفحة ٤١ — Rami et Salem sur le pont",
      "html": "<p>لو قطع رامي الكوبري ذهابًا وعودة: ٥٤٠ × ٢ = ١٠٨٠ مترًا = ١٫٠٨ كم. وسالم قطع ٣٫٢٥ كم من مسار طوله ١٦٫٧ كم، فيتبقى ١٦٫٧ − ٣٫٢٥ = ١٣٫٤٥ كم.</p>"
    },
    {
      "icon": "🐟",
      "h": "صفحة ٤١ — Poisson du fleuve du Nil",
      "html": "<p>متوسط الأطوال: النمر الأفريقي ١٠٤٫٩٠٢ سم · القرموط الأنقليسي ٣٢٫٧ سم · السمكة الرئوية المرمرية ٢٠١٫١٦٨ سم · السمكة السكينة ٣٠٫٢ سم.</p>"
    }
  ],
  "terms": [
    {
      "w": "un problème",
      "m": "مسألة"
    },
    {
      "w": "un pont",
      "m": "كوبري"
    },
    {
      "w": "une grue",
      "m": "ونش"
    },
    {
      "w": "la longueur",
      "m": "الطول"
    },
    {
      "w": "une équation",
      "m": "معادلة"
    }
  ],
  "levels": [
    {
      "title": "Page 40 — Accès : le pont Tahya Misr",
      "questions": [
        {
          "q": "Quelle est la longueur du pont Tahya Misr ?",
          "a": "540 mètres",
          "o": [
            "540 mètres",
            "67,3 mètres",
            "16,7 mètres",
            "5 400 mètres"
          ],
          "e": "النص يقول ٥٤٠ مترًا.",
          "d": 0
        },
        {
          "q": "Quelle est la largeur du pont Tahya Misr ?",
          "a": "67,3 mètres",
          "o": [
            "67,3 mètres",
            "11,7 mètres",
            "540 mètres",
            "55,6 mètres"
          ],
          "e": "النص يقول ٦٧٫٣ مترًا.",
          "d": 0
        },
        {
          "q": "En quelle année le pont Tahya Misr a-t-il été construit ?",
          "a": "2016",
          "o": [
            "2016",
            "2014",
            "1960",
            "2020"
          ],
          "e": "النص يقول ٢٠١٦.",
          "d": 0
        },
        {
          "q": "Quel record détient le pont Tahya Misr ?",
          "a": "c'est le pont à haubans le plus large du monde",
          "o": [
            "c'est le pont à haubans le plus large du monde",
            "c'est le pont le plus haut du monde",
            "c'est le pont le plus ancien du monde",
            "c'est le pont le plus long du monde"
          ],
          "e": "النص يقول إنه الأوسع في العالم بين الجسور المعلّقة بالكوابل.",
          "d": 0
        },
        {
          "q": "Combien vaut 540 mètres exprimé en kilomètres ?",
          "a": "0,540",
          "o": [
            "5,40",
            "0,540",
            "54",
            "0,054"
          ],
          "e": "٥٤٠ م = ٠٫٥٤٠ كم.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 40 — La largeur du pont de Jiaxing-Shaoxing",
      "questions": [
        {
          "q": "Le pont Jiaxing-Shaoxing est 11,7 mètres moins large que le pont Tahya Misr. Quelle est sa largeur ?",
          "a": "55,6 mètres",
          "o": [
            "55,5 mètres",
            "79 mètres",
            "56,6 mètres",
            "55,6 mètres"
          ],
          "e": "٦٧٫٣ − ١١٫٧ = ٥٥٫٦ مترًا.",
          "d": 3
        },
        {
          "q": "Combien font 67,3 − 11,7 ?",
          "a": "55,6",
          "o": [
            "54,6",
            "79",
            "55,6",
            "56,6"
          ],
          "e": "٦٧٫٣ − ١١٫٧ = ٥٥٫٦.",
          "d": 2
        },
        {
          "q": "Combien font 67,3 + 11,7 ?",
          "a": "79",
          "o": [
            "80",
            "79",
            "56,6",
            "78"
          ],
          "e": "٦٧٫٣ + ١١٫٧ = ٧٩.",
          "d": 1
        },
        {
          "q": "Le pont de Jiaxing-Shaoxing est-il plus étroit ou plus large que le pont Tahya Misr ?",
          "a": "plus étroit",
          "o": [
            "de même largeur",
            "plus large",
            "plus étroit",
            "on ne peut pas savoir"
          ],
          "e": "٥٥٫٦ أصغر من ٦٧٫٣، فهو أضيق.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de 67,3 − 11,7 ?",
          "a": "55",
          "o": [
            "60",
            "56",
            "55",
            "54"
          ],
          "e": "٦٧ − ١٢ = ٥٥، والناتج ٥٥٫٦.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 41 — Rami traverse le pont",
      "questions": [
        {
          "q": "Le pont mesure 540 mètres. Combien de mètres Rami parcourt-il en allant et revenant ?",
          "a": "1 080 mètres",
          "o": [
            "1 080 mètres",
            "270 mètres",
            "1 000 mètres",
            "540 mètres"
          ],
          "e": "٥٤٠ × ٢ = ١٠٨٠ مترًا.",
          "d": 0
        },
        {
          "q": "1 080 mètres, c'est combien de kilomètres ?",
          "a": "1,080 km",
          "o": [
            "0,108 km",
            "1,080 km",
            "108 km",
            "10,80 km"
          ],
          "e": "١٠٨٠ م = ١٫٠٨٠ كم.",
          "d": 1
        },
        {
          "q": "Combien font 540 × 2 ?",
          "a": "1 080",
          "o": [
            "540",
            "1 180",
            "1 080",
            "1 000"
          ],
          "e": "٥٤٠ × ٢ = ١٠٨٠.",
          "d": 2
        },
        {
          "q": "Quelle équation représente le trajet aller-retour de Rami ?",
          "a": "2 × 540 = 1 080",
          "o": [
            "2 × 540 = 1 080",
            "540 + 2 = 542",
            "540 ÷ 2 = 270",
            "540 − 2 = 538"
          ],
          "e": "الذهاب والعودة يعني ضرب الطول في ٢.",
          "d": 0
        },
        {
          "q": "Combien de mètres Rami parcourt-il en un seul trajet ?",
          "a": "540 mètres",
          "o": [
            "540 mètres",
            "1 040 mètres",
            "1 080 mètres",
            "270 mètres"
          ],
          "e": "المسافة في اتجاه واحد ٥٤٠ مترًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 41 — Salem et son vélo",
      "questions": [
        {
          "q": "Salem a parcouru 3,25 km d'un trajet de 16,7 km. Combien lui reste-t-il ?",
          "a": "13,45 km",
          "o": [
            "13,35 km",
            "13,45 km",
            "12,45 km",
            "13,55 km"
          ],
          "e": "١٦٫٧ − ٣٫٢٥ = ١٣٫٤٥ كم.",
          "d": 1
        },
        {
          "q": "Combien font 16,7 − 3,25 ?",
          "a": "13,45",
          "o": [
            "13,35",
            "13,45",
            "14,45",
            "13,55"
          ],
          "e": "١٦٫٧٠ − ٣٫٢٥ = ١٣٫٤٥.",
          "d": 1
        },
        {
          "q": "Combien font 3,25 + 13,45 ?",
          "a": "16,7",
          "o": [
            "15,7",
            "16,6",
            "16,8",
            "16,7"
          ],
          "e": "٣٫٢٥ + ١٣٫٤٥ = ١٦٫٧، وهو طول المسار كله.",
          "d": 3
        },
        {
          "q": "Quelle est la meilleure estimation de 16,7 − 3,25 ?",
          "a": "14",
          "o": [
            "16",
            "15",
            "13",
            "14"
          ],
          "e": "١٧ − ٣ = ١٤، والناتج ١٣٫٤٥.",
          "d": 3
        },
        {
          "q": "Salem a-t-il parcouru plus de la moitié du trajet ?",
          "a": "non, moins de la moitié",
          "o": [
            "oui, plus de la moitié",
            "non, moins de la moitié",
            "on ne peut pas savoir",
            "oui, exactement la moitié"
          ],
          "e": "٣٫٢٥ أقل من نصف ١٦٫٧ وهو ٨٫٣٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 41 — Les grues du pont",
      "questions": [
        {
          "q": "Quel est le poids de la grue la plus lourde ?",
          "a": "544,3 tonnes",
          "o": [
            "544,30 kilogrammes",
            "544,3 tonnes",
            "537,86 tonnes",
            "6,44 tonnes"
          ],
          "e": "النص يقول ٥٤٤٫٣ طنًا.",
          "d": 1
        },
        {
          "q": "Quel est le poids de la grue la plus légère ?",
          "a": "6,44 tonnes",
          "o": [
            "64,4 tonnes",
            "6,440 kilogrammes",
            "6,44 tonnes",
            "544,3 tonnes"
          ],
          "e": "النص يقول ٦٫٤٤ طنًا.",
          "d": 2
        },
        {
          "q": "Quelle est la différence entre la grue la plus lourde et la plus légère ?",
          "a": "537,86 tonnes",
          "o": [
            "536,86 tonnes",
            "550,74 tonnes",
            "538,86 tonnes",
            "537,86 tonnes"
          ],
          "e": "٥٤٤٫٣ − ٦٫٤٤ = ٥٣٧٫٨٦ طنًا.",
          "d": 3
        },
        {
          "q": "Combien de grues ont été utilisées pour construire le pont ?",
          "a": "200",
          "o": [
            "544",
            "2 000",
            "200",
            "20"
          ],
          "e": "النص يقول ٢٠٠ ونش.",
          "d": 2
        },
        {
          "q": "1 tonne = 1 000 kilogrammes. Combien de kilogrammes pèse la grue la plus lourde ?",
          "a": "544 300 kilogrammes",
          "o": [
            "544,3 kilogrammes",
            "544 300 kilogrammes",
            "5 443 kilogrammes",
            "54 430 kilogrammes"
          ],
          "e": "٥٤٤٫٣ × ١٠٠٠ = ٥٤٤٣٠٠ كجم.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 41 — Le tableau des poissons du Nil",
      "questions": [
        {
          "q": "Quelle est la longueur moyenne du poisson-tigre africain ?",
          "a": "104,902 cm",
          "o": [
            "104,902 cm",
            "32,7 cm",
            "104,92 cm",
            "201,168 cm"
          ],
          "e": "الجدول: ١٠٤٫٩٠٢ سم.",
          "d": 0
        },
        {
          "q": "Quelle est la longueur moyenne du poisson-chat anguille ?",
          "a": "32,7 cm",
          "o": [
            "32,07 cm",
            "32,7 cm",
            "104,902 cm",
            "30,2 cm"
          ],
          "e": "الجدول: ٣٢٫٧ سم.",
          "d": 1
        },
        {
          "q": "Quelle est la longueur moyenne du poisson-poumon marbré ?",
          "a": "201,168 cm",
          "o": [
            "201,68 cm",
            "30,2 cm",
            "201,168 cm",
            "104,902 cm"
          ],
          "e": "الجدول: ٢٠١٫١٦٨ سم.",
          "d": 2
        },
        {
          "q": "Quelle est la longueur moyenne du poisson-couteau africain ?",
          "a": "30,2 cm",
          "o": [
            "104,902 cm",
            "32,7 cm",
            "30,02 cm",
            "30,2 cm"
          ],
          "e": "الجدول: ٣٠٫٢ سم.",
          "d": 3
        },
        {
          "q": "Quel poisson est le plus long ?",
          "a": "le poisson-poumon marbré",
          "o": [
            "le poisson-couteau africain",
            "le poisson-chat anguille",
            "le poisson-tigre africain",
            "le poisson-poumon marbré"
          ],
          "e": "٢٠١٫١٦٨ سم هي الأكبر.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 41 — Les différences de longueur des poissons",
      "questions": [
        {
          "q": "Quelle est la différence de longueur entre le poisson-poumon marbré et le poisson-tigre africain ?",
          "a": "96,266 cm",
          "o": [
            "96,166 cm",
            "96,266 cm",
            "306,070 cm",
            "97,266 cm"
          ],
          "e": "٢٠١٫١٦٨ − ١٠٤٫٩٠٢ = ٩٦٫٢٦٦ سم.",
          "d": 1
        },
        {
          "q": "Quelle est la différence de longueur entre le poisson-tigre africain et le poisson-chat anguille ?",
          "a": "72,202 cm",
          "o": [
            "137,602 cm",
            "73,202 cm",
            "72,202 cm",
            "72,102 cm"
          ],
          "e": "١٠٤٫٩٠٢ − ٣٢٫٧ = ٧٢٫٢٠٢ سم.",
          "d": 2
        },
        {
          "q": "Quelle est la différence de longueur entre le poisson-poumon marbré et le poisson-couteau africain ?",
          "a": "170,968 cm",
          "o": [
            "231,368 cm",
            "170,968 cm",
            "170,868 cm",
            "171,968 cm"
          ],
          "e": "٢٠١٫١٦٨ − ٣٠٫٢ = ١٧٠٫٩٦٨ سم.",
          "d": 1
        },
        {
          "q": "Quelle est la différence de longueur entre le poisson-chat anguille et le poisson-couteau africain ?",
          "a": "2,5 cm",
          "o": [
            "2,5 cm",
            "2,05 cm",
            "62,9 cm",
            "3,5 cm"
          ],
          "e": "٣٢٫٧ − ٣٠٫٢ = ٢٫٥ سم.",
          "d": 0
        },
        {
          "q": "Ordonne les longueurs de la plus petite à la plus grande.",
          "a": "30,2 &lt; 32,7 &lt; 104,902 &lt; 201,168",
          "o": [
            "32,7 &lt; 30,2 &lt; 104,902 &lt; 201,168",
            "201,168 &lt; 104,902 &lt; 32,7 &lt; 30,2",
            "30,2 &lt; 32,7 &lt; 104,902 &lt; 201,168",
            "30,2 &lt; 104,902 &lt; 32,7 &lt; 201,168"
          ],
          "e": "٣٠٫٢ ثم ٣٢٫٧ ثم ١٠٤٫٩٠٢ ثم ٢٠١٫١٦٨.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 41 — Les chiffres des nombres des problèmes",
      "questions": [
        {
          "q": "Dans 104,902, quel est le chiffre des dixièmes ?",
          "a": "9",
          "o": [
            "1",
            "9",
            "2",
            "0"
          ],
          "e": "١٠٤٫٩٠٢: رقم الأعشار ٩.",
          "d": 1
        },
        {
          "q": "Dans 104,902, quel est le chiffre des millièmes ?",
          "a": "2",
          "o": [
            "2",
            "4",
            "9",
            "0"
          ],
          "e": "١٠٤٫٩٠٢: رقم الأجزاء من الألف ٢.",
          "d": 0
        },
        {
          "q": "Dans 201,168, quel est le chiffre des centièmes ?",
          "a": "6",
          "o": [
            "6",
            "8",
            "2",
            "1"
          ],
          "e": "٢٠١٫١٦٨: رقم الأجزاء من المئة ٦.",
          "d": 0
        },
        {
          "q": "Dans 67,3, quel est le chiffre des dixièmes ?",
          "a": "3",
          "o": [
            "6",
            "0",
            "7",
            "3"
          ],
          "e": "٦٧٫٣: رقم الأعشار ٣.",
          "d": 3
        },
        {
          "q": "Dans 544,3, quel est le chiffre des unités ?",
          "a": "4",
          "o": [
            "0",
            "3",
            "5",
            "4"
          ],
          "e": "٥٤٤٫٣: رقم الوحدات ٤.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 41 — Estimation et vérification",
      "questions": [
        {
          "q": "Quelle est la meilleure estimation de 201,168 − 104,902 ?",
          "a": "96",
          "o": [
            "106",
            "86",
            "300",
            "96"
          ],
          "e": "٢٠١ − ١٠٥ = ٩٦، والناتج ٩٦٫٢٦٦.",
          "d": 3
        },
        {
          "q": "Quelle est la meilleure estimation de 544,3 − 6,44 ?",
          "a": "538",
          "o": [
            "539",
            "550",
            "538",
            "537"
          ],
          "e": "٥٤٤ − ٦ = ٥٣٨، والناتج ٥٣٧٫٨٦.",
          "d": 2
        },
        {
          "q": "Quelle est la meilleure estimation de la distance restante de Salem (16,7 − 3,25) ?",
          "a": "14",
          "o": [
            "15",
            "14",
            "13",
            "16"
          ],
          "e": "١٧ − ٣ = ١٤، والناتج ١٣٫٤٥.",
          "d": 1
        },
        {
          "q": "Le résultat 96,266 est-il proche de l'estimation 96 ?",
          "a": "oui",
          "o": [
            "oui",
            "non",
            "on ne peut pas savoir",
            "il est exactement égal"
          ],
          "e": "٩٦٫٢٦٦ قريب من ٩٦.",
          "d": 0
        },
        {
          "q": "Le résultat 537,86 est-il proche de l'estimation 538 ?",
          "a": "oui",
          "o": [
            "non",
            "il est exactement égal",
            "on ne peut pas savoir",
            "oui"
          ],
          "e": "٥٣٧٫٨٦ قريب من ٥٣٨.",
          "d": 3
        }
      ]
    },
    {
      "title": "Révisions des problèmes de l'unité 1",
      "questions": [
        {
          "q": "Combien font 540 + 67,3 ?",
          "a": "607,3",
          "o": [
            "617,3",
            "597,3",
            "607",
            "607,3"
          ],
          "e": "٥٤٠ + ٦٧٫٣ = ٦٠٧٫٣.",
          "d": 3
        },
        {
          "q": "Combien font 201,168 + 104,902 ?",
          "a": "306,070",
          "o": [
            "306,170",
            "306,07",
            "305,070",
            "306,070"
          ],
          "e": "٢٠١٫١٦٨ + ١٠٤٫٩٠٢ = ٣٠٦٫٠٧٠.",
          "d": 3
        },
        {
          "q": "Combien font 32,7 + 30,2 ?",
          "a": "62,9",
          "o": [
            "62,9",
            "2,5",
            "63,9",
            "62,09"
          ],
          "e": "٣٢٫٧ + ٣٠٫٢ = ٦٢٫٩.",
          "d": 0
        },
        {
          "q": "Combien font 1 080 ÷ 2 ?",
          "a": "540",
          "o": [
            "1 080",
            "540",
            "500",
            "270"
          ],
          "e": "١٠٨٠ ÷ ٢ = ٥٤٠.",
          "d": 1
        },
        {
          "q": "Combien font 544,3 + 6,44 ?",
          "a": "550,74",
          "o": [
            "550,74",
            "550,34",
            "537,86",
            "551,74"
          ],
          "e": "٥٤٤٫٣ + ٦٫٤٤ = ٥٥٠٫٧٤.",
          "d": 0
        }
      ]
    }
  ]
}
);

