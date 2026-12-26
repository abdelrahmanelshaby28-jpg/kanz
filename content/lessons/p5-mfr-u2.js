/* Kanz — 5eme primaire — Mathematiques (francais) — Terme 1 — p5-mfr-u2.js
   Source : Math_FR_P5_TR1.pdf (Ministere de l'Education, 2026/2027), pages 44-63.
   Unite 2 : Relations entre les nombres — lecon 1. */

registerLesson(
{
  "id": "p5-mfr-2-1",
  "title": "Expressions, équations et variables",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس الأول «Expressions, équations et variables» (صفحات ٤٤ إلى ٤٦). نتعلّم الفرق بين التعبير الحسابي والمعادلة، وأن المتغير (variable) حرف يمثّل عددًا مجهولًا، وأن حل المعادلة معناه إيجاد قيمة هذا الحرف.",
  "sections": [
    {
      "icon": "🏜️",
      "h": "صفحة ٤٤ — Accès « À l'est du Caire »",
      "html": "<p>شبه جزيرة سيناء مساحتها نحو ٦٠٠٠٠ كم²، ويصلها بأفريقيا عند برزخ السويس بعرض ٢١٥ كم، وبآسيا عند برزخ آخر بعرض ١٨٠ كم، ويعيش فيها نحو ٦٠٠٠٠٠ شخص.</p>"
    },
    {
      "icon": "✖️",
      "h": "صفحة ٤٤ — Les équations de Mariam",
      "html": "<p>كتبت مريم معادلتين: ١٨٠ + x = ٢٧٥ و٢٧٥ − ١٨٠ = x، فقيمة x = ٩٥ في الاثنتين.</p>"
    },
    {
      "icon": "🔤",
      "h": "صفحة ٤٦ — Équation ou expression ?",
      "html": "<p>التعبير الحسابي مثل ١٤٫٧٨ − ٣٫٤ ليس فيه علامة يساوي. المعادلة فيها علامة يساوي ومتغير، مثل ٣٫٦ + ١٫٦ = x و٩ − x = ٣٫٥.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٤٦ — Calculer les expressions",
      "html": "<p>٣٫٦ + ١٫٦ = ٥٫٢ &nbsp;|&nbsp; ١٤٫٧٨ − ٣٫٤ = ١١٫٣٨ &nbsp;|&nbsp; ٧٫٥ + ٣٫٦٥ = ١١٫١٥ &nbsp;|&nbsp; ٢٥٫٦ − ٩ = ١٦٫٦ &nbsp;|&nbsp; ١٤ × ٧ = ٩٨.</p>"
    }
  ],
  "terms": [
    {
      "w": "une expression",
      "m": "تعبير حسابي"
    },
    {
      "w": "une équation",
      "m": "معادلة"
    },
    {
      "w": "une variable",
      "m": "متغير"
    },
    {
      "w": "la valeur de x",
      "m": "قيمة x"
    },
    {
      "w": "résoudre",
      "m": "يحل"
    }
  ],
  "levels": [
    {
      "title": "Page 44 — Accès : la péninsule du Sinaï",
      "questions": [
        {
          "q": "Quelle est la superficie approximative de la péninsule du Sinaï ?",
          "a": "60 000 kilomètres carrés",
          "o": [
            "6 000 kilomètres carrés",
            "60 000 kilomètres carrés",
            "600 000 kilomètres carrés",
            "215 kilomètres carrés"
          ],
          "e": "النص يقول ٦٠٠٠٠ كم² تقريبًا.",
          "d": 1
        },
        {
          "q": "Quelle est la largeur de l'isthme de Suez ?",
          "a": "215 kilomètres",
          "o": [
            "60 kilomètres",
            "275 kilomètres",
            "215 kilomètres",
            "180 kilomètres"
          ],
          "e": "النص يقول ٢١٥ كم.",
          "d": 2
        },
        {
          "q": "Quelle est la largeur de l'autre isthme, à l'est ?",
          "a": "180 kilomètres",
          "o": [
            "180 kilomètres",
            "275 kilomètres",
            "215 kilomètres",
            "95 kilomètres"
          ],
          "e": "النص يقول ١٨٠ كم.",
          "d": 0
        },
        {
          "q": "Combien de personnes vivent dans la péninsule du Sinaï ?",
          "a": "600 000 personnes",
          "o": [
            "60 000 personnes",
            "215 000 personnes",
            "600 000 personnes",
            "6 000 000 personnes"
          ],
          "e": "النص يقول ٦٠٠٠٠٠ شخص.",
          "d": 2
        },
        {
          "q": "Combien font 215 − 180 ?",
          "a": "35",
          "o": [
            "35",
            "45",
            "95",
            "25"
          ],
          "e": "٢١٥ − ١٨٠ = ٣٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 44 — Les deux équations de Mariam",
      "questions": [
        {
          "q": "Dans l'équation 180 + x = 275, que vaut x ?",
          "a": "95",
          "o": [
            "95",
            "85",
            "455",
            "105"
          ],
          "e": "٢٧٥ − ١٨٠ = ٩٥.",
          "d": 0
        },
        {
          "q": "Dans l'équation 275 − 180 = x, que vaut x ?",
          "a": "95",
          "o": [
            "95",
            "85",
            "455",
            "105"
          ],
          "e": "٢٧٥ − ١٨٠ = ٩٥.",
          "d": 0
        },
        {
          "q": "Vérifie : 180 + 95 = ?",
          "a": "275",
          "o": [
            "180",
            "275",
            "285",
            "265"
          ],
          "e": "١٨٠ + ٩٥ = ٢٧٥.",
          "d": 1
        },
        {
          "q": "Les deux équations de Mariam donnent-elles la même valeur de x ?",
          "a": "oui",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "non",
            "seulement la première"
          ],
          "e": "الاثنتان تعطيان x = ٩٥.",
          "d": 0
        },
        {
          "q": "Quelle opération permet de trouver x dans 180 + x = 275 ?",
          "a": "une soustraction : 275 − 180",
          "o": [
            "une multiplication : 275 × 180",
            "une soustraction : 275 − 180",
            "une addition : 275 + 180",
            "une division : 275 ÷ 180"
          ],
          "e": "نطرح ١٨٠ من ٢٧٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 44 — Qu'est-ce qu'une variable ?",
      "questions": [
        {
          "q": "Dans l'équation 180 + x = 275, quelle est la variable ?",
          "a": "x",
          "o": [
            "95",
            "180",
            "275",
            "x"
          ],
          "e": "المتغير هو الحرف x.",
          "d": 3
        },
        {
          "q": "Dans l'équation 3,6 + 1,6 = x, quelle est la variable ?",
          "a": "x",
          "o": [
            "1,6",
            "5,2",
            "3,6",
            "x"
          ],
          "e": "المتغير هو x.",
          "d": 3
        },
        {
          "q": "Dans l'équation 9 − x = 3,5, quelle est la variable ?",
          "a": "x",
          "o": [
            "9",
            "5,5",
            "x",
            "3,5"
          ],
          "e": "المتغير هو x.",
          "d": 2
        },
        {
          "q": "Que représente une variable dans une équation ?",
          "a": "un nombre inconnu",
          "o": [
            "une unité de mesure",
            "une opération",
            "toujours le nombre 10",
            "un nombre inconnu"
          ],
          "e": "المتغير يمثّل عددًا مجهولًا نبحث عن قيمته.",
          "d": 3
        },
        {
          "q": "Dans l'équation 14 × 7 = x, que vaut x ?",
          "a": "98",
          "o": [
            "21",
            "77",
            "98",
            "108"
          ],
          "e": "١٤ × ٧ = ٩٨.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 46 — Équation ou expression ?",
      "questions": [
        {
          "q": "3,6 + 1,6 = x est ...",
          "a": "une équation",
          "o": [
            "un nombre",
            "ni l'une ni l'autre",
            "une expression",
            "une équation"
          ],
          "e": "فيها علامة يساوي ومتغير، فهي معادلة.",
          "d": 3
        },
        {
          "q": "14,78 − 3,4 est ...",
          "a": "une expression",
          "o": [
            "ni l'une ni l'autre",
            "une équation",
            "une variable",
            "une expression"
          ],
          "e": "لا يوجد علامة يساوي، فهي تعبير حسابي.",
          "d": 3
        },
        {
          "q": "7,5 + 3,65 est ...",
          "a": "une expression",
          "o": [
            "une variable",
            "une expression",
            "une équation",
            "ni l'une ni l'autre"
          ],
          "e": "لا يوجد علامة يساوي.",
          "d": 1
        },
        {
          "q": "9 − x = 3,5 est ...",
          "a": "une équation",
          "o": [
            "ni l'une ni l'autre",
            "une équation",
            "une expression",
            "un nombre"
          ],
          "e": "فيها يساوي ومتغير.",
          "d": 1
        },
        {
          "q": "14 × 7 = x est ...",
          "a": "une équation",
          "o": [
            "ni l'une ni l'autre",
            "une équation",
            "une expression",
            "un nombre"
          ],
          "e": "فيها يساوي ومتغير.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 46 — Calculer les expressions",
      "questions": [
        {
          "q": "Combien vaut 3,6 + 1,6 ?",
          "a": "5,2",
          "o": [
            "4,2",
            "6,2",
            "5,2",
            "5,12"
          ],
          "e": "٣٫٦ + ١٫٦ = ٥٫٢.",
          "d": 2
        },
        {
          "q": "Combien vaut 14,78 − 3,4 ?",
          "a": "11,38",
          "o": [
            "11,48",
            "11,74",
            "10,38",
            "11,38"
          ],
          "e": "١٤٫٧٨ − ٣٫٤٠ = ١١٫٣٨.",
          "d": 3
        },
        {
          "q": "Combien vaut 7,5 + 3,65 ?",
          "a": "11,15",
          "o": [
            "11,25",
            "10,15",
            "11,15",
            "10,65"
          ],
          "e": "٧٫٥٠ + ٣٫٦٥ = ١١٫١٥.",
          "d": 2
        },
        {
          "q": "Combien vaut 25,6 − 9 ?",
          "a": "16,6",
          "o": [
            "15,6",
            "16,4",
            "16,6",
            "34,6"
          ],
          "e": "٢٥٫٦ − ٩ = ١٦٫٦.",
          "d": 2
        },
        {
          "q": "Combien vaut 14 × 7 ?",
          "a": "98",
          "o": [
            "21",
            "108",
            "77",
            "98"
          ],
          "e": "١٤ × ٧ = ٩٨.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 46 — Résoudre les équations de la page",
      "questions": [
        {
          "q": "Résous 3,6 + 1,6 = x. Que vaut x ?",
          "a": "5,2",
          "o": [
            "4,2",
            "2,0",
            "5,2",
            "5,12"
          ],
          "e": "٣٫٦ + ١٫٦ = ٥٫٢.",
          "d": 2
        },
        {
          "q": "Résous 14 × 7 = x. Que vaut x ?",
          "a": "98",
          "o": [
            "98",
            "21",
            "77",
            "108"
          ],
          "e": "١٤ × ٧ = ٩٨.",
          "d": 0
        },
        {
          "q": "Résous 9 − x = 3,5. Que vaut x ?",
          "a": "5,5",
          "o": [
            "12,5",
            "5,05",
            "5,5",
            "6,5"
          ],
          "e": "٩ − ٣٫٥ = ٥٫٥.",
          "d": 2
        },
        {
          "q": "Résous 180 + x = 275. Que vaut x ?",
          "a": "95",
          "o": [
            "105",
            "95",
            "85",
            "455"
          ],
          "e": "٢٧٥ − ١٨٠ = ٩٥.",
          "d": 1
        },
        {
          "q": "Résous x − 3,4 = 11,38. Que vaut x ?",
          "a": "14,78",
          "o": [
            "8,38",
            "14,72",
            "11,38",
            "14,78"
          ],
          "e": "١١٫٣٨ + ٣٫٤ = ١٤٫٧٨.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 46 — Reconnaître la structure",
      "questions": [
        {
          "q": "Une équation contient obligatoirement ...",
          "a": "une égalité",
          "o": [
            "une multiplication",
            "une égalité",
            "des nombres décimaux",
            "deux variables"
          ],
          "e": "المعادلة لازم فيها علامة يساوي.",
          "d": 1
        },
        {
          "q": "Une expression peut-elle contenir le signe = ?",
          "a": "non",
          "o": [
            "non",
            "seulement avec x",
            "oui, toujours",
            "oui, si elle a des décimaux"
          ],
          "e": "التعبير الحسابي لا يحتوي على علامة يساوي.",
          "d": 0
        },
        {
          "q": "Combien y a-t-il de variables dans 180 + x = 275 ?",
          "a": "une seule",
          "o": [
            "aucune",
            "deux",
            "une seule",
            "trois"
          ],
          "e": "متغير واحد هو x.",
          "d": 2
        },
        {
          "q": "Combien y a-t-il de variables dans 14,78 − 3,4 ?",
          "a": "aucune",
          "o": [
            "trois",
            "deux",
            "aucune",
            "une"
          ],
          "e": "لا يوجد متغير في هذا التعبير.",
          "d": 2
        },
        {
          "q": "9 − x = 3,5 est une équation parce que ...",
          "a": "il y a un signe égal et une variable",
          "o": [
            "il y a une soustraction",
            "il y a un signe égal et une variable",
            "le résultat est décimal",
            "il y a deux nombres"
          ],
          "e": "وجود علامة يساوي ومتغير يجعلها معادلة.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 44 — Comparer les nombres du passage",
      "questions": [
        {
          "q": "215 est-il plus grand que 180 ?",
          "a": "oui",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "les deux sont égaux",
            "non"
          ],
          "e": "٢١٥ أكبر من ١٨٠.",
          "d": 0
        },
        {
          "q": "600 000 est-il plus grand que 60 000 ?",
          "a": "oui",
          "o": [
            "les deux sont égaux",
            "on ne peut pas savoir",
            "oui",
            "non"
          ],
          "e": "٦٠٠٠٠٠ أكبر من ٦٠٠٠٠ عشر مرات.",
          "d": 2
        },
        {
          "q": "Combien de fois 60 000 tient-il dans 600 000 ?",
          "a": "10",
          "o": [
            "10",
            "100",
            "60",
            "1 000"
          ],
          "e": "٦٠٠٠٠٠ ÷ ٦٠٠٠٠ = ١٠.",
          "d": 0
        },
        {
          "q": "Combien font 215 + 180 ?",
          "a": "395",
          "o": [
            "405",
            "385",
            "295",
            "395"
          ],
          "e": "٢١٥ + ١٨٠ = ٣٩٥.",
          "d": 3
        },
        {
          "q": "Combien font 275 − 95 ?",
          "a": "180",
          "o": [
            "170",
            "180",
            "190",
            "370"
          ],
          "e": "٢٧٥ − ٩٥ = ١٨٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Révisions : équations et expressions",
      "questions": [
        {
          "q": "Résous 3,6 + 1,6 = x, puis ajoute 10 au résultat. Combien trouves-tu ?",
          "a": "15,2",
          "o": [
            "15,2",
            "16,2",
            "5,2",
            "14,2"
          ],
          "e": "٥٫٢ + ١٠ = ١٥٫٢.",
          "d": 0
        },
        {
          "q": "Résous 9 − x = 3,5, puis multiplie le résultat par 2. Combien trouves-tu ?",
          "a": "11",
          "o": [
            "5,5",
            "7",
            "12,5",
            "11"
          ],
          "e": "٥٫٥ × ٢ = ١١.",
          "d": 3
        },
        {
          "q": "Résous 14 × 7 = x, puis soustrais 8. Combien trouves-tu ?",
          "a": "90",
          "o": [
            "90",
            "106",
            "92",
            "84"
          ],
          "e": "٩٨ − ٨ = ٩٠.",
          "d": 0
        },
        {
          "q": "Si x = 95, combien vaut 180 + x ?",
          "a": "275",
          "o": [
            "95",
            "275",
            "285",
            "265"
          ],
          "e": "١٨٠ + ٩٥ = ٢٧٥.",
          "d": 1
        },
        {
          "q": "Si x = 95, combien vaut 275 − x ?",
          "a": "180",
          "o": [
            "170",
            "370",
            "190",
            "180"
          ],
          "e": "٢٧٥ − ٩٥ = ١٨٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 46 — Vérifier une solution",
      "questions": [
        {
          "q": "Si x = 5,2, l'égalité 3,6 + 1,6 = x est-elle vraie ?",
          "a": "oui",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "non",
            "seulement pour x = 5"
          ],
          "e": "٣٫٦ + ١٫٦ = ٥٫٢، فالجواب صحيح.",
          "d": 0
        },
        {
          "q": "Si x = 5,1, l'égalité 3,6 + 1,6 = x est-elle vraie ?",
          "a": "non",
          "o": [
            "on ne peut pas savoir",
            "non",
            "oui",
            "seulement pour x = 1,6"
          ],
          "e": "٣٫٦ + ١٫٦ = ٥٫٢ وليس ٥٫١.",
          "d": 1
        },
        {
          "q": "Si x = 5,5, l'égalité 9 − x = 3,5 est-elle vraie ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "oui",
            "seulement pour x = 9",
            "non"
          ],
          "e": "٩ − ٥٫٥ = ٣٫٥.",
          "d": 1
        },
        {
          "q": "Si x = 98, l'égalité 14 × 7 = x est-elle vraie ?",
          "a": "oui",
          "o": [
            "oui",
            "seulement pour x = 21",
            "on ne peut pas savoir",
            "non"
          ],
          "e": "١٤ × ٧ = ٩٨.",
          "d": 0
        },
        {
          "q": "Si x = 95, l'égalité 180 + x = 275 est-elle vraie ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "seulement pour x = 180",
            "non",
            "oui"
          ],
          "e": "١٨٠ + ٩٥ = ٢٧٥.",
          "d": 3
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-2",
  "title": "Variables dans les équations",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس الثاني «Variables dans les équations» (صفحتان ٤٧ و٤٨). نستخدم العلاقة بين الجمع والطرح لإيجاد قيمة المجهول في المعادلة، ثم نكتب معادلة تمثّل مسألة من الحياة اليومية.",
  "sections": [
    {
      "icon": "🔢",
      "h": "صفحة ٤٧ — Accès « Le nombre qui compte »",
      "html": "<p>لإيجاد المجهول: في T − ٢٫٤٥ = ٠٫٢٦ نجمع ٢٫٤٥ + ٠٫٢٦ = ٢٫٧١، وفي ٢٫٤٥ + n = ٥٫٢٤ نطرح ٥٫٢٤ − ٢٫٤٥ = ٢٫٧٩.</p>"
    },
    {
      "icon": "🧩",
      "h": "صفحة ٤٧ — Résoudre les équations",
      "html": "<p>V + ٤٢٫٨٩ = ١٠٠٫٠١ يعطي V = ٥٧٫١٢ &nbsp;|&nbsp; j − ١٢٫٤٠ = ٣٫٠١ يعطي j = ١٥٫٤١ &nbsp;|&nbsp; ٥٫٥٢ + ٢٫٠١ + m = ٩٫٢١ يعطي m = ١٫٦٨ &nbsp;|&nbsp; ٢٫٣٠ + ٣٫١٠ = ١٫٥٠ + v يعطي v = ٣٫٩٠.</p>"
    },
    {
      "icon": "🏃",
      "h": "صفحة ٤٧ — Ezz et ses trois courses",
      "html": "<p>عزّ جرى ٥٫٢٤ كم الاثنين و٦٫٥٠ كم الأربعاء، والمجموع ١٥ كم، فالجمعة = ١٥ − ٥٫٢٤ − ٦٫٥٠ = ٣٫٢٦ كم.</p>"
    },
    {
      "icon": "🤿",
      "h": "صفحة ٤٨ — Écrire des équations",
      "html": "<p>الرحلة ٤٩٢٫٦٤ كم، وبعد ٣٩٦٫٤٨ كم توقّف الباص: الباقي ٩٦٫١٦ كم. والسلحفاة الخضراء ٠٫٧٨ + ٠٫٥٨ = ١٫٣٦ م. وحقيبة جانا: ٤٫٥٣٥ − ١٫٥ − ٢٫٤٥١ = ٠٫٥٨٤ كجم للوجبة الخفيفة.</p>"
    }
  ],
  "terms": [
    {
      "w": "une inconnue",
      "m": "مجهول"
    },
    {
      "w": "résoudre une équation",
      "m": "يحل معادلة"
    },
    {
      "w": "un modèle en barres",
      "m": "نموذج بالأشرطة"
    },
    {
      "w": "partie-tout",
      "m": "جزء وكل"
    },
    {
      "w": "la relation entre l'addition et la soustraction",
      "m": "العلاقة بين الجمع والطرح"
    }
  ],
  "levels": [
    {
      "title": "Page 47 — Résoudre T − 2,45 = 0,26 et 2,45 + n = 5,24",
      "questions": [
        {
          "q": "Résous T − 2,45 = 0,26. Que vaut T ?",
          "a": "2,71",
          "o": [
            "2,71",
            "2,69",
            "2,19",
            "2,81"
          ],
          "e": "٢٫٤٥ + ٠٫٢٦ = ٢٫٧١.",
          "d": 0
        },
        {
          "q": "Résous 2,45 + n = 5,24. Que vaut n ?",
          "a": "2,79",
          "o": [
            "2,89",
            "2,69",
            "3,79",
            "2,79"
          ],
          "e": "٥٫٢٤ − ٢٫٤٥ = ٢٫٧٩.",
          "d": 3
        },
        {
          "q": "Combien font 2,45 + 0,26 ?",
          "a": "2,71",
          "o": [
            "2,19",
            "2,71",
            "2,81",
            "2,61"
          ],
          "e": "٢٫٤٥ + ٠٫٢٦ = ٢٫٧١.",
          "d": 1
        },
        {
          "q": "Combien font 5,24 − 2,45 ?",
          "a": "2,79",
          "o": [
            "3,79",
            "2,69",
            "2,79",
            "2,89"
          ],
          "e": "٥٫٢٤ − ٢٫٤٥ = ٢٫٧٩.",
          "d": 2
        },
        {
          "q": "Vérifie : 2,45 + 2,79 = ?",
          "a": "5,24",
          "o": [
            "4,24",
            "5,24",
            "5,34",
            "5,14"
          ],
          "e": "٢٫٤٥ + ٢٫٧٩ = ٥٫٢٤.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 47 — Résoudre V + 42,89 = 100,01",
      "questions": [
        {
          "q": "Résous V + 42,89 = 100,01. Que vaut V ?",
          "a": "57,12",
          "o": [
            "58,12",
            "57,12",
            "57,22",
            "142,90"
          ],
          "e": "١٠٠٫٠١ − ٤٢٫٨٩ = ٥٧٫١٢.",
          "d": 1
        },
        {
          "q": "Combien font 100,01 − 42,89 ?",
          "a": "57,12",
          "o": [
            "57,12",
            "58,12",
            "142,90",
            "57,02"
          ],
          "e": "١٠٠٫٠١ − ٤٢٫٨٩ = ٥٧٫١٢.",
          "d": 0
        },
        {
          "q": "Vérifie : 57,12 + 42,89 = ?",
          "a": "100,01",
          "o": [
            "99,01",
            "100,01",
            "100,11",
            "99,91"
          ],
          "e": "٥٧٫١٢ + ٤٢٫٨٩ = ١٠٠٫٠١.",
          "d": 1
        },
        {
          "q": "Quelle opération fait-on pour trouver V ?",
          "a": "une soustraction",
          "o": [
            "une soustraction",
            "une multiplication",
            "une addition",
            "une division"
          ],
          "e": "نطرح ٤٢٫٨٩ من ١٠٠٫٠١.",
          "d": 0
        },
        {
          "q": "La valeur de V est-elle plus grande ou plus petite que 50 ?",
          "a": "plus grande",
          "o": [
            "égale à 50",
            "plus petite",
            "on ne peut pas savoir",
            "plus grande"
          ],
          "e": "٥٧٫١٢ أكبر من ٥٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 47 — Résoudre j − 12,40 = 3,01",
      "questions": [
        {
          "q": "Résous j − 12,40 = 3,01. Que vaut j ?",
          "a": "15,41",
          "o": [
            "15,31",
            "9,39",
            "16,41",
            "15,41"
          ],
          "e": "١٢٫٤٠ + ٣٫٠١ = ١٥٫٤١.",
          "d": 3
        },
        {
          "q": "Combien font 12,40 + 3,01 ?",
          "a": "15,41",
          "o": [
            "15,31",
            "9,39",
            "15,51",
            "15,41"
          ],
          "e": "١٢٫٤٠ + ٣٫٠١ = ١٥٫٤١.",
          "d": 3
        },
        {
          "q": "Vérifie : 15,41 − 12,40 = ?",
          "a": "3,01",
          "o": [
            "27,81",
            "3,01",
            "2,01",
            "3,11"
          ],
          "e": "١٥٫٤١ − ١٢٫٤٠ = ٣٫٠١.",
          "d": 1
        },
        {
          "q": "Quelle opération fait-on pour trouver j ?",
          "a": "une addition",
          "o": [
            "une multiplication",
            "une addition",
            "une division",
            "une soustraction"
          ],
          "e": "نجمع ١٢٫٤٠ + ٣٫٠١.",
          "d": 1
        },
        {
          "q": "La valeur de j est-elle plus grande ou plus petite que 12,40 ?",
          "a": "plus grande",
          "o": [
            "plus petite",
            "égale",
            "on ne peut pas savoir",
            "plus grande"
          ],
          "e": "١٥٫٤١ أكبر من ١٢٫٤٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 47 — Résoudre 5,52 + 2,01 + m = 9,21",
      "questions": [
        {
          "q": "Résous 5,52 + 2,01 + m = 9,21. Que vaut m ?",
          "a": "1,68",
          "o": [
            "2,68",
            "1,78",
            "1,68",
            "1,58"
          ],
          "e": "٥٫٥٢ + ٢٫٠١ = ٧٫٥٣، و٩٫٢١ − ٧٫٥٣ = ١٫٦٨.",
          "d": 2
        },
        {
          "q": "Combien font 5,52 + 2,01 ?",
          "a": "7,53",
          "o": [
            "7,63",
            "7,53",
            "7,43",
            "8,53"
          ],
          "e": "٥٫٥٢ + ٢٫٠١ = ٧٫٥٣.",
          "d": 1
        },
        {
          "q": "Combien font 9,21 − 7,53 ?",
          "a": "1,68",
          "o": [
            "1,78",
            "1,58",
            "1,68",
            "2,68"
          ],
          "e": "٩٫٢١ − ٧٫٥٣ = ١٫٦٨.",
          "d": 2
        },
        {
          "q": "Vérifie : 5,52 + 2,01 + 1,68 = ?",
          "a": "9,21",
          "o": [
            "8,21",
            "9,31",
            "9,21",
            "9,11"
          ],
          "e": "٥٫٥٢ + ٢٫٠١ + ١٫٦٨ = ٩٫٢١.",
          "d": 2
        },
        {
          "q": "Combien y a-t-il de nombres connus dans l'équation 5,52 + 2,01 + m = 9,21 ?",
          "a": "2",
          "o": [
            "3",
            "4",
            "1",
            "2"
          ],
          "e": "العددان المعلومان ٥٫٥٢ و٢٫٠١، والمجهول m.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 47 — Résoudre 2,30 + 3,10 = 1,50 + v",
      "questions": [
        {
          "q": "Résous 2,30 + 3,10 = 1,50 + v. Que vaut v ?",
          "a": "3,90",
          "o": [
            "6,90",
            "3,80",
            "4,90",
            "3,90"
          ],
          "e": "٢٫٣٠ + ٣٫١٠ = ٥٫٤٠، و٥٫٤٠ − ١٫٥٠ = ٣٫٩٠.",
          "d": 3
        },
        {
          "q": "Combien font 2,30 + 3,10 ?",
          "a": "5,40",
          "o": [
            "5,40",
            "6,40",
            "5,50",
            "5,30"
          ],
          "e": "٢٫٣٠ + ٣٫١٠ = ٥٫٤٠.",
          "d": 0
        },
        {
          "q": "Combien font 5,40 − 1,50 ?",
          "a": "3,90",
          "o": [
            "4,90",
            "3,80",
            "3,90",
            "4,10"
          ],
          "e": "٥٫٤٠ − ١٫٥٠ = ٣٫٩٠.",
          "d": 2
        },
        {
          "q": "Vérifie : 2,30 + 3,10 = 1,50 + 3,90 ?",
          "a": "oui, les deux côtés valent 5,40",
          "o": [
            "non, le second côté est plus grand",
            "non, le premier côté est plus grand",
            "oui, les deux côtés valent 5,40",
            "on ne peut pas savoir"
          ],
          "e": "الطرفان يساويان ٥٫٤٠.",
          "d": 2
        },
        {
          "q": "Combien de variables y a-t-il dans 2,30 + 3,10 = 1,50 + v ?",
          "a": "une seule",
          "o": [
            "deux",
            "trois",
            "aucune",
            "une seule"
          ],
          "e": "متغير واحد هو v.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 47 — Ezz et ses trois courses",
      "questions": [
        {
          "q": "Combien de kilomètres Ezz a-t-il parcourus le vendredi ?",
          "a": "3,26 km",
          "o": [
            "3,36 km",
            "3,26 km",
            "2,26 km",
            "4,26 km"
          ],
          "e": "١٥ − ٥٫٢٤ − ٦٫٥٠ = ٣٫٢٦ كم.",
          "d": 1
        },
        {
          "q": "Combien font 5,24 + 6,50 ?",
          "a": "11,74",
          "o": [
            "11,74",
            "11,64",
            "11,84",
            "12,74"
          ],
          "e": "٥٫٢٤ + ٦٫٥٠ = ١١٫٧٤.",
          "d": 0
        },
        {
          "q": "Combien font 15 − 11,74 ?",
          "a": "3,26",
          "o": [
            "3,26",
            "4,26",
            "3,36",
            "3,16"
          ],
          "e": "١٥٫٠٠ − ١١٫٧٤ = ٣٫٢٦.",
          "d": 0
        },
        {
          "q": "Quelle équation représente le problème d'Ezz ?",
          "a": "5,24 + 6,50 + x = 15",
          "o": [
            "5,24 − 6,50 = x",
            "15 + 5,24 = 6,50 + x",
            "5,24 + 6,50 + x = 15",
            "5,24 + 6,50 = 15 + x"
          ],
          "e": "مجموع الأيام الثلاثة يساوي ١٥ كم.",
          "d": 2
        },
        {
          "q": "Ezz a-t-il couru plus ou moins de 4 km le vendredi ?",
          "a": "moins",
          "o": [
            "moins",
            "on ne peut pas savoir",
            "exactement 4 km",
            "plus"
          ],
          "e": "٣٫٢٦ أقل من ٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 48 — Le trajet de Bassem à Ras Mohammed",
      "questions": [
        {
          "q": "Le trajet total est de 492,64 km et le bus s'arrête après 396,48 km. Quelle distance reste-t-il ?",
          "a": "96,16 km",
          "o": [
            "106,16 km",
            "96,26 km",
            "95,16 km",
            "96,16 km"
          ],
          "e": "٤٩٢٫٦٤ − ٣٩٦٫٤٨ = ٩٦٫١٦ كم.",
          "d": 3
        },
        {
          "q": "Combien font 492,64 − 396,48 ?",
          "a": "96,16",
          "o": [
            "96,16",
            "106,16",
            "96,26",
            "95,16"
          ],
          "e": "٤٩٢٫٦٤ − ٣٩٦٫٤٨ = ٩٦٫١٦.",
          "d": 0
        },
        {
          "q": "Vérifie : 396,48 + 96,16 = ?",
          "a": "492,64",
          "o": [
            "492,64",
            "493,64",
            "492,74",
            "492,54"
          ],
          "e": "٣٩٦٫٤٨ + ٩٦٫١٦ = ٤٩٢٫٦٤.",
          "d": 0
        },
        {
          "q": "Quelle équation représente le trajet de Bassem ?",
          "a": "396,48 + x = 492,64",
          "o": [
            "492,64 + 396,48 = x",
            "396,48 + x = 492,64",
            "x − 396,48 = 492,64",
            "396,48 + 492,64 = x"
          ],
          "e": "المسافة الكلية = المسافة الأولى + الباقية.",
          "d": 1
        },
        {
          "q": "La distance restante est-elle plus petite que 100 km ?",
          "a": "oui",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "elle est égale à 100 km",
            "non"
          ],
          "e": "٩٦٫١٦ أقل من ١٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 48 — Les tortues de Bassem et Jana",
      "questions": [
        {
          "q": "La tortue imbriquée mesure 0,78 m et la tortue verte 0,58 m de plus. Quelle est la longueur de la tortue verte ?",
          "a": "1,36 m",
          "o": [
            "1,26 m",
            "0,20 m",
            "1,46 m",
            "1,36 m"
          ],
          "e": "٠٫٧٨ + ٠٫٥٨ = ١٫٣٦ م.",
          "d": 3
        },
        {
          "q": "Combien font 0,78 + 0,58 ?",
          "a": "1,36",
          "o": [
            "0,136",
            "1,36",
            "1,26",
            "1,46"
          ],
          "e": "٠٫٧٨ + ٠٫٥٨ = ١٫٣٦.",
          "d": 1
        },
        {
          "q": "Quelle équation représente la longueur de la tortue verte ?",
          "a": "0,78 + 0,58 = x",
          "o": [
            "0,78 + 0,58 = x",
            "x − 0,58 = 0,78 + 0,58",
            "0,78 − 0,58 = x",
            "0,58 − 0,78 = x"
          ],
          "e": "طول السلحفاة الخضراء = طول الأولى + الفرق.",
          "d": 0
        },
        {
          "q": "La tortue verte est-elle plus longue que 1 mètre ?",
          "a": "oui",
          "o": [
            "exactement 1 mètre",
            "on ne peut pas savoir",
            "oui",
            "non"
          ],
          "e": "١٫٣٦ م أكبر من متر.",
          "d": 2
        },
        {
          "q": "Combien font 1,36 − 0,78 ?",
          "a": "0,58",
          "o": [
            "0,68",
            "0,48",
            "0,58",
            "2,14"
          ],
          "e": "١٫٣٦ − ٠٫٧٨ = ٠٫٥٨، وهو الفرق بين السلحفاتين.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 48 — Le sac à dos de Jana",
      "questions": [
        {
          "q": "Le sac plein pèse 4,535 kg : une bouteille de 1,5 kg, des livres de 2,451 kg et une collation. Combien pèse la collation ?",
          "a": "0,584 kg",
          "o": [
            "0,684 kg",
            "1,584 kg",
            "0,484 kg",
            "0,584 kg"
          ],
          "e": "٤٫٥٣٥ − ١٫٥ − ٢٫٤٥١ = ٠٫٥٨٤ كجم.",
          "d": 3
        },
        {
          "q": "Combien font 1,5 + 2,451 ?",
          "a": "3,951",
          "o": [
            "3,9510",
            "3,951",
            "4,951",
            "3,451"
          ],
          "e": "١٫٥٠٠ + ٢٫٤٥١ = ٣٫٩٥١.",
          "d": 1
        },
        {
          "q": "Combien font 4,535 − 3,951 ?",
          "a": "0,584",
          "o": [
            "0,684",
            "0,5840",
            "0,584",
            "0,484"
          ],
          "e": "٤٫٥٣٥ − ٣٫٩٥١ = ٠٫٥٨٤.",
          "d": 2
        },
        {
          "q": "Quelle équation représente le poids du sac de Jana ?",
          "a": "1,5 + 2,451 + x = 4,535",
          "o": [
            "1,5 + 2,451 + x = 4,535",
            "1,5 + 2,451 = 4,535 + x",
            "4,535 + 2,451 = x",
            "2,451 − 1,5 = x"
          ],
          "e": "مجموع الأوزان الثلاثة يساوي وزن الحقيبة.",
          "d": 0
        },
        {
          "q": "La collation pèse-t-elle moins d'un kilogramme ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "non",
            "oui",
            "exactement 1 kilogramme"
          ],
          "e": "٠٫٥٨٤ كجم أقل من كيلوجرام.",
          "d": 2
        }
      ]
    },
    {
      "title": "Révisions des équations de l'unité 2",
      "questions": [
        {
          "q": "Résous 2,45 + n = 5,24, puis ajoute 1 à n. Combien trouves-tu ?",
          "a": "3,79",
          "o": [
            "4,79",
            "3,79",
            "2,79",
            "3,69"
          ],
          "e": "٢٫٧٩ + ١ = ٣٫٧٩.",
          "d": 1
        },
        {
          "q": "Résous T − 2,45 = 0,26, puis multiplie T par 10. Combien trouves-tu ?",
          "a": "27,1",
          "o": [
            "271",
            "27,1",
            "2,71",
            "26,1"
          ],
          "e": "٢٫٧١ × ١٠ = ٢٧٫١.",
          "d": 1
        },
        {
          "q": "Si V = 57,12, combien vaut V + 42,89 ?",
          "a": "100,01",
          "o": [
            "99,91",
            "100,11",
            "100,01",
            "99,01"
          ],
          "e": "٥٧٫١٢ + ٤٢٫٨٩ = ١٠٠٫٠١.",
          "d": 2
        },
        {
          "q": "Si j = 15,41, combien vaut j − 12,40 ?",
          "a": "3,01",
          "o": [
            "2,01",
            "27,81",
            "3,11",
            "3,01"
          ],
          "e": "١٥٫٤١ − ١٢٫٤٠ = ٣٫٠١.",
          "d": 3
        },
        {
          "q": "Combien font 0,584 + 3,951 ?",
          "a": "4,535",
          "o": [
            "4,535",
            "4,635",
            "3,367",
            "4,435"
          ],
          "e": "٠٫٥٨٤ + ٣٫٩٥١ = ٤٫٥٣٥، وهو وزن الحقيبة.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-3",
  "title": "Raconter des histoires au moyen des nombres",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس الثالث «Raconter des histoires au moyen des nombres» (صفحتان ٤٩ و٥٠). نتعلّم كتابة مسألة من الحياة تمثّلها معادلة، ثم حلّ المعادلة للوصول إلى الجواب.",
  "sections": [
    {
      "icon": "🪵",
      "h": "صفحة ٤٩ — Accès « L'analyse de l'erreur »",
      "html": "<p>ط٩ كتب ١٢٫٥ + ٩٫١٧ = x فحصل على ٢١٫٦٧ سم. الحساب صحيح، لكن علينا أن نتأكد هل الجمع هو العملية المطلوبة في المسألة، لأن الفرق بين العددين ٣٫٣٣.</p>"
    },
    {
      "icon": "📏",
      "h": "صفحة ٤٩ — Quelle est l'équation ?",
      "html": "<p>علا تحتاج ١٠ أمتار من الخشب ووجدت ٣٫٥ م، فيتبقى ١٠ − ٣٫٥ = ٦٫٥ م. وناجي يقطع ٣٫٥ كم يوميًا في ١٠ أيام، أي ٣٫٥ × ١٠ = ٣٥ كم.</p>"
    },
    {
      "icon": "✏️",
      "h": "صفحة ٥٠ — Imagine l'histoire",
      "html": "<p>x + ٢٫٧٥ = ١٢٫٥ يعطي x = ٩٫٧٥ &nbsp;|&nbsp; ١٢٤٫٦ − ٧٢٫٢٥ = m يعطي m = ٥٢٫٣٥ &nbsp;|&nbsp; ٣٤٫٧٥٠ − s = ١٥٫٢٥ يعطي s = ١٩٫٥.</p>"
    },
    {
      "icon": "⛰️",
      "h": "صفحة ٥٠ — Mont Sinaï",
      "html": "<p>أول طريق يستغرق بين ٣/٤ ساعة (٠٫٧٥) و٣ ساعات، والثاني نحو ٢٫٥ ساعة. والمعادلة ١٫٢٥ + x = ٢٫٥ تعطي x = ١٫٢٥ ساعة.</p>"
    }
  ],
  "terms": [
    {
      "w": "une situation-problème",
      "m": "مسألة حياتية"
    },
    {
      "w": "modéliser",
      "m": "يمثّل بمعادلة"
    },
    {
      "w": "une équation",
      "m": "معادلة"
    },
    {
      "w": "résoudre",
      "m": "يحل"
    },
    {
      "w": "l'analyse de l'erreur",
      "m": "تحليل الخطأ"
    }
  ],
  "levels": [
    {
      "title": "Page 49 — Accès : le calcul de Taha",
      "questions": [
        {
          "q": "Combien vaut 12,5 + 9,17 ?",
          "a": "21,67",
          "o": [
            "3,33",
            "20,67",
            "21,67",
            "21,57"
          ],
          "e": "١٢٫٥٠ + ٩٫١٧ = ٢١٫٦٧.",
          "d": 2
        },
        {
          "q": "Combien vaut 12,5 − 9,17 ?",
          "a": "3,33",
          "o": [
            "21,67",
            "3,33",
            "3,43",
            "2,33"
          ],
          "e": "١٢٫٥٠ − ٩٫١٧ = ٣٫٣٣.",
          "d": 1
        },
        {
          "q": "Le calcul 12,5 + 9,17 = 21,67 est-il correct ?",
          "a": "oui, l'addition est correcte",
          "o": [
            "oui, l'addition est correcte",
            "non, le résultat est faux",
            "non, il faut multiplier",
            "on ne peut pas savoir"
          ],
          "e": "الجمع صحيح حسابيًا.",
          "d": 0
        },
        {
          "q": "Combien font 21,67 − 9,17 ?",
          "a": "12,5",
          "o": [
            "30,84",
            "12,50,0",
            "12,5",
            "11,5"
          ],
          "e": "٢١٫٦٧ − ٩٫١٧ = ١٢٫٥.",
          "d": 2
        },
        {
          "q": "Combien font 21,67 − 12,5 ?",
          "a": "9,17",
          "o": [
            "34,17",
            "9,27",
            "9,07",
            "9,17"
          ],
          "e": "٢١٫٦٧ − ١٢٫٥٠ = ٩٫١٧.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 49 — Le lit de jardin d'Ola",
      "questions": [
        {
          "q": "Ola a besoin de 10 mètres de bois et en a trouvé 3,5 m. Combien lui en faut-il encore ?",
          "a": "6,5 mètres",
          "o": [
            "13,5 mètres",
            "7,5 mètres",
            "6,50,0",
            "6,5 mètres"
          ],
          "e": "١٠ − ٣٫٥ = ٦٫٥ م.",
          "d": 3
        },
        {
          "q": "Quelle équation représente le problème d'Ola ?",
          "a": "3,5 + x = 10",
          "o": [
            "3,5 + 10 = x",
            "10 + x = 3,5",
            "3,5 + x = 10",
            "x − 3,5 = 10"
          ],
          "e": "ما وجدته + ما يتبقى = الحاجة الكلية.",
          "d": 2
        },
        {
          "q": "Combien font 10 − 3,5 ?",
          "a": "6,5",
          "o": [
            "13,5",
            "7,5",
            "6,05",
            "6,5"
          ],
          "e": "١٠ − ٣٫٥ = ٦٫٥.",
          "d": 3
        },
        {
          "q": "Combien font 3,5 + 6,5 ?",
          "a": "10",
          "o": [
            "11",
            "10",
            "10,5",
            "9"
          ],
          "e": "٣٫٥ + ٦٫٥ = ١٠.",
          "d": 1
        },
        {
          "q": "Ola a-t-elle trouvé plus ou moins de la moitié de ce dont elle a besoin ?",
          "a": "moins de la moitié",
          "o": [
            "moins de la moitié",
            "plus de la moitié",
            "exactement la moitié",
            "on ne peut pas savoir"
          ],
          "e": "٣٫٥ أقل من نصف ١٠ وهو ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 49 — La course de Nagui",
      "questions": [
        {
          "q": "Nagui court 3,5 km par jour pendant 10 jours. Quelle distance parcourt-il ?",
          "a": "35 kilomètres",
          "o": [
            "3,5 kilomètres",
            "350 kilomètres",
            "13,5 kilomètres",
            "35 kilomètres"
          ],
          "e": "٣٫٥ × ١٠ = ٣٥ كم.",
          "d": 3
        },
        {
          "q": "Quelle équation représente le problème de Nagui ?",
          "a": "10 × 3,5 = x",
          "o": [
            "10 + 3,5 = x",
            "x − 3,5 = 10",
            "10 × 3,5 = x",
            "3,5 ÷ 10 = x"
          ],
          "e": "المسافة = عدد الأيام × مسافة اليوم.",
          "d": 2
        },
        {
          "q": "Combien font 3,5 × 10 ?",
          "a": "35",
          "o": [
            "13,5",
            "3,50",
            "350",
            "35"
          ],
          "e": "٣٫٥ × ١٠ = ٣٥.",
          "d": 3
        },
        {
          "q": "Combien font 35 ÷ 10 ?",
          "a": "3,5",
          "o": [
            "350",
            "0,35",
            "3,5",
            "3,05"
          ],
          "e": "٣٥ ÷ ١٠ = ٣٫٥.",
          "d": 2
        },
        {
          "q": "En 5 jours, quelle distance Nagui parcourt-il ?",
          "a": "17,5 kilomètres",
          "o": [
            "35 kilomètres",
            "15 kilomètres",
            "8,5 kilomètres",
            "17,5 kilomètres"
          ],
          "e": "٣٫٥ × ٥ = ١٧٫٥ كم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 49 — L'équation 2,8 + 1,5 = C",
      "questions": [
        {
          "q": "Combien vaut C dans 2,8 + 1,5 = C ?",
          "a": "4,3",
          "o": [
            "3,3",
            "4,13",
            "4,5",
            "4,3"
          ],
          "e": "٢٫٨ + ١٫٥ = ٤٫٣.",
          "d": 3
        },
        {
          "q": "Combien font 2,8 + 1,5 ?",
          "a": "4,3",
          "o": [
            "3,3",
            "4,3",
            "4,13",
            "3,13"
          ],
          "e": "٢٫٨ + ١٫٥ = ٤٫٣.",
          "d": 1
        },
        {
          "q": "Combien font C − 2,8 si C = 4,3 ?",
          "a": "1,5",
          "o": [
            "1,6",
            "7,1",
            "2,5",
            "1,5"
          ],
          "e": "٤٫٣ − ٢٫٨ = ١٫٥.",
          "d": 3
        },
        {
          "q": "Une histoire possible pour 2,8 + 1,5 = C est :",
          "a": "j'ai 2,8 kg de farine et j'achète 1,5 kg de plus",
          "o": [
            "j'ai 1,5 kg et je double",
            "j'ai 2,8 kg de farine et j'achète 1,5 kg de plus",
            "j'ai 2,8 kg de farine et j'en utilise 1,5 kg",
            "j'ai 2,8 kg et je partage en 1,5 parts"
          ],
          "e": "الجمع يمثّل إضافة كمية.",
          "d": 1
        },
        {
          "q": "C est-il plus grand que 4 ?",
          "a": "oui",
          "o": [
            "non",
            "égal à 4",
            "oui",
            "on ne peut pas savoir"
          ],
          "e": "٤٫٣ أكبر من ٤.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 50 — Imagine l'histoire : x + 2,75 = 12,5",
      "questions": [
        {
          "q": "Résous x + 2,75 = 12,5. Que vaut x ?",
          "a": "9,75",
          "o": [
            "15,25",
            "9,25",
            "10,75",
            "9,75"
          ],
          "e": "١٢٫٥ − ٢٫٧٥ = ٩٫٧٥.",
          "d": 3
        },
        {
          "q": "Combien font 12,5 − 2,75 ?",
          "a": "9,75",
          "o": [
            "9,25",
            "9,75",
            "15,25",
            "10,25"
          ],
          "e": "١٢٫٥٠ − ٢٫٧٥ = ٩٫٧٥.",
          "d": 1
        },
        {
          "q": "Vérifie : 9,75 + 2,75 = ?",
          "a": "12,5",
          "o": [
            "12,5",
            "12,50,0",
            "11,5",
            "13,5"
          ],
          "e": "٩٫٧٥ + ٢٫٧٥ = ١٢٫٥.",
          "d": 0
        },
        {
          "q": "Une histoire possible pour x + 2,75 = 12,5 est :",
          "a": "j'avais x litres d'eau, j'ajoute 2,75 L et j'obtiens 12,5 L",
          "o": [
            "j'avais x litres d'eau, j'ajoute 2,75 L et j'obtiens 12,5 L",
            "j'ai 2,75 L et je double",
            "j'avais x litres et j'en verse 2,75 L",
            "j'ai 12,5 L et j'ajoute 2,75 L"
          ],
          "e": "المجهول هو الكمية الأولى قبل الإضافة.",
          "d": 0
        },
        {
          "q": "x est-il plus grand ou plus petit que 10 ?",
          "a": "plus petit",
          "o": [
            "plus petit",
            "plus grand",
            "on ne peut pas savoir",
            "égal à 10"
          ],
          "e": "٩٫٧٥ أصغر من ١٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 50 — Imagine l'histoire : 124,6 − 72,25 = m",
      "questions": [
        {
          "q": "Résous 124,6 − 72,25 = m. Que vaut m ?",
          "a": "52,35",
          "o": [
            "51,35",
            "196,85",
            "52,45",
            "52,35"
          ],
          "e": "١٢٤٫٦٠ − ٧٢٫٢٥ = ٥٢٫٣٥.",
          "d": 3
        },
        {
          "q": "Combien font 124,6 − 72,25 ?",
          "a": "52,35",
          "o": [
            "52,45",
            "196,85",
            "52,35",
            "51,35"
          ],
          "e": "١٢٤٫٦٠ − ٧٢٫٢٥ = ٥٢٫٣٥.",
          "d": 2
        },
        {
          "q": "Vérifie : 52,35 + 72,25 = ?",
          "a": "124,6",
          "o": [
            "123,6",
            "124,5",
            "124,7",
            "124,6"
          ],
          "e": "٥٢٫٣٥ + ٧٢٫٢٥ = ١٢٤٫٦٠.",
          "d": 3
        },
        {
          "q": "Combien font 124,6 + 72,25 ?",
          "a": "196,85",
          "o": [
            "196,85",
            "195,85",
            "52,35",
            "196,75"
          ],
          "e": "١٢٤٫٦٠ + ٧٢٫٢٥ = ١٩٦٫٨٥.",
          "d": 0
        },
        {
          "q": "m est-il plus grand ou plus petit que 60 ?",
          "a": "plus petit",
          "o": [
            "plus petit",
            "on ne peut pas savoir",
            "plus grand",
            "égal à 60"
          ],
          "e": "٥٢٫٣٥ أصغر من ٦٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 50 — Imagine l'histoire : 34,750 − s = 15,25",
      "questions": [
        {
          "q": "Résous 34,750 − s = 15,25. Que vaut s ?",
          "a": "19,5",
          "o": [
            "19,05",
            "18,5",
            "19,5",
            "50"
          ],
          "e": "٣٤٫٧٥٠ − ١٥٫٢٥ = ١٩٫٥.",
          "d": 2
        },
        {
          "q": "Combien font 34,750 − 15,25 ?",
          "a": "19,5",
          "o": [
            "18,5",
            "19,5",
            "19,05",
            "50"
          ],
          "e": "٣٤٫٧٥٠ − ١٥٫٢٥٠ = ١٩٫٥٠٠.",
          "d": 1
        },
        {
          "q": "Vérifie : 19,5 + 15,25 = ?",
          "a": "34,75",
          "o": [
            "34,5",
            "34,75",
            "34,65",
            "34,85"
          ],
          "e": "١٩٫٥ + ١٥٫٢٥ = ٣٤٫٧٥.",
          "d": 1
        },
        {
          "q": "Combien font 34,750 + 15,25 ?",
          "a": "50",
          "o": [
            "50,1",
            "50",
            "49,9",
            "19,5"
          ],
          "e": "٣٤٫٧٥٠ + ١٥٫٢٥٠ = ٥٠.",
          "d": 1
        },
        {
          "q": "Dans 34,750, quel est le chiffre des millièmes ?",
          "a": "0",
          "o": [
            "0",
            "5",
            "3",
            "7"
          ],
          "e": "٣٤٫٧٥٠: رقم الأجزاء من الألف ٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 50 — L'escalade du Mont Sinaï",
      "questions": [
        {
          "q": "Le premier chemin prend entre 3/4 d'heure et 3 heures. Combien vaut 3/4 d'heure en minutes ?",
          "a": "45 minutes",
          "o": [
            "45 minutes",
            "60 minutes",
            "30 minutes",
            "75 minutes"
          ],
          "e": "٣/٤ ساعة = ٤٥ دقيقة.",
          "d": 0
        },
        {
          "q": "3/4 d'heure, c'est combien d'heures en écriture décimale ?",
          "a": "0,75 heure",
          "o": [
            "0,34 heure",
            "0,75 heure",
            "3,4 heures",
            "0,25 heure"
          ],
          "e": "٣/٤ = ٠٫٧٥.",
          "d": 1
        },
        {
          "q": "Le deuxième chemin prend 2,5 heures. Résous 1,25 + x = 2,5. Que vaut x ?",
          "a": "1,25",
          "o": [
            "1,75",
            "3,75",
            "1,25",
            "1,5"
          ],
          "e": "٢٫٥ − ١٫٢٥ = ١٫٢٥.",
          "d": 2
        },
        {
          "q": "Combien font 3 − 0,75 ?",
          "a": "2,25",
          "o": [
            "2,25",
            "1,25",
            "3,75",
            "2,75"
          ],
          "e": "٣ − ٠٫٧٥ = ٢٫٢٥.",
          "d": 0
        },
        {
          "q": "Combien font 2,5 + 1,25 ?",
          "a": "3,75",
          "o": [
            "3,85",
            "3,75",
            "1,25",
            "3,65"
          ],
          "e": "٢٫٥٠ + ١٫٢٥ = ٣٫٧٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 50 — Relier chaque équation à son résultat",
      "questions": [
        {
          "q": "Quel est le résultat de x + 2,75 = 12,5 ?",
          "a": "9,75",
          "o": [
            "9,75",
            "2,75",
            "12,5",
            "15,25"
          ],
          "e": "x = ٩٫٧٥.",
          "d": 0
        },
        {
          "q": "Quel est le résultat de 124,6 − 72,25 = m ?",
          "a": "52,35",
          "o": [
            "196,85",
            "124,6",
            "72,25",
            "52,35"
          ],
          "e": "m = ٥٢٫٣٥.",
          "d": 3
        },
        {
          "q": "Quel est le résultat de 34,750 − s = 15,25 ?",
          "a": "19,5",
          "o": [
            "15,25",
            "19,5",
            "50",
            "34,75"
          ],
          "e": "s = ١٩٫٥.",
          "d": 1
        },
        {
          "q": "Quel est le résultat de 3,5 + x = 10 ?",
          "a": "6,5",
          "o": [
            "13,5",
            "10",
            "6,5",
            "3,5"
          ],
          "e": "x = ٦٫٥.",
          "d": 2
        },
        {
          "q": "Quel est le résultat de 1,25 + x = 2,5 ?",
          "a": "1,25",
          "o": [
            "1,25",
            "1,5",
            "3,75",
            "2,5"
          ],
          "e": "x = ١٫٢٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Révisions : écrire et résoudre",
      "questions": [
        {
          "q": "Combien font 9,75 + 2,75 ?",
          "a": "12,5",
          "o": [
            "13,5",
            "12,5",
            "12,25",
            "11,5"
          ],
          "e": "٩٫٧٥ + ٢٫٧٥ = ١٢٫٥.",
          "d": 1
        },
        {
          "q": "Combien font 52,35 + 19,5 ?",
          "a": "71,85",
          "o": [
            "71,85",
            "33,05",
            "72,85",
            "71,75"
          ],
          "e": "٥٢٫٣٥ + ١٩٫٥٠ = ٧١٫٨٥.",
          "d": 0
        },
        {
          "q": "Combien font 71,85 − 19,5 ?",
          "a": "52,35",
          "o": [
            "51,35",
            "52,35",
            "91,35",
            "52,45"
          ],
          "e": "٧١٫٨٥ − ١٩٫٥ = ٥٢٫٣٥.",
          "d": 1
        },
        {
          "q": "Combien font 35 − 17,5 ?",
          "a": "17,5",
          "o": [
            "18,5",
            "52,5",
            "17,5",
            "16,5"
          ],
          "e": "٣٥ − ١٧٫٥ = ١٧٫٥.",
          "d": 2
        },
        {
          "q": "Combien font 4,3 + 6,5 ?",
          "a": "10,8",
          "o": [
            "10,08",
            "11,8",
            "10,8",
            "9,8"
          ],
          "e": "٤٫٣ + ٦٫٥ = ١٠٫٨.",
          "d": 2
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-4",
  "title": "Décomposer en facteurs premiers",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس الرابع «Décomposer en facteurs premiers» (صفحات ٥١ إلى ٥٣). العدد الأولي (premier) له قاسمان فقط: ١ ونفسه، والعدد المركّب (composé) له أكثر من ذلك. نحلّل العدد إلى عوامل أولية بشجرة العوامل.",
  "sections": [
    {
      "icon": "🌳",
      "h": "صفحة ٥٢ — L'arbre de facteurs",
      "html": "<p>مثال الكتاب: ٢٤ = ٢ × ٢ × ٢ × ٣. نستمر في التحليل حتى تصل كل الأطراف إلى أعداد أولية.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٥٢ — Les arbres 18, 20 et 75",
      "html": "<p>١٨ = ٢ × ٣ × ٣ &nbsp;|&nbsp; ٢٠ = ٢ × ٢ × ٥ &nbsp;|&nbsp; ٧٥ = ٣ × ٥ × ٥.</p>"
    },
    {
      "icon": "✖️",
      "h": "صفحة ٥٢ — Produits de facteurs premiers",
      "html": "<p>٢ × ٢ × ٥ = ٢٠ &nbsp;|&nbsp; ٢ × ٣ × ٧ = ٤٢ &nbsp;|&nbsp; ٢ × ٢ × ٢ × ٧ = ٥٦.</p>"
    },
    {
      "icon": "🧠",
      "h": "صفحة ٥١ — Nombre premier ou composé ?",
      "html": "<p>العدد الأولي له قاسمان بالضبط (١ ونفسه)، مثل ٢ و٣ و٥ و٧. والعدد المركّب له أكثر من قاسمين، مثل ١٨ و٢٠ و٢٤ و٧٥.</p>"
    }
  ],
  "terms": [
    {
      "w": "un nombre premier",
      "m": "عدد أولي"
    },
    {
      "w": "un nombre composé",
      "m": "عدد مركّب"
    },
    {
      "w": "un facteur",
      "m": "عامل"
    },
    {
      "w": "un arbre de facteurs",
      "m": "شجرة العوامل"
    },
    {
      "w": "un diviseur",
      "m": "قاسم"
    }
  ],
  "levels": [
    {
      "title": "Page 51 — Nombre premier ou nombre composé ?",
      "questions": [
        {
          "q": "Combien de diviseurs a un nombre premier ?",
          "a": "exactement 2",
          "o": [
            "exactement 4",
            "exactement 2",
            "exactement 1",
            "autant qu'on veut"
          ],
          "e": "العدد الأولي له قاسمان فقط: ١ ونفسه.",
          "d": 1
        },
        {
          "q": "Combien de diviseurs a un nombre composé ?",
          "a": "plus de 2",
          "o": [
            "aucun",
            "plus de 2",
            "exactement 1",
            "exactement 2"
          ],
          "e": "العدد المركّب له أكثر من قاسمين.",
          "d": 1
        },
        {
          "q": "2 est-il un nombre premier ?",
          "a": "oui",
          "o": [
            "il n'a pas de diviseur",
            "on ne peut pas savoir",
            "oui",
            "non, il est composé"
          ],
          "e": "٢ له قاسمان فقط: ١ و٢.",
          "d": 2
        },
        {
          "q": "3 est-il un nombre premier ?",
          "a": "oui",
          "o": [
            "il a quatre diviseurs",
            "on ne peut pas savoir",
            "non, il est composé",
            "oui"
          ],
          "e": "٣ له قاسمان فقط.",
          "d": 3
        },
        {
          "q": "24 est-il un nombre premier ?",
          "a": "non, il est composé",
          "o": [
            "on ne peut pas savoir",
            "non, il est composé",
            "oui",
            "il a exactement 2 diviseurs"
          ],
          "e": "٢٤ له أكثر من قاسمين: ١، ٢، ٣، ٤، ٦، ٨، ١٢، ٢٤.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 52 — L'arbre de 24",
      "questions": [
        {
          "q": "24 = 2 × 2 × 2 × ... ?",
          "a": "3",
          "o": [
            "4",
            "5",
            "3",
            "2"
          ],
          "e": "٢٤ = ٢ × ٢ × ٢ × ٣.",
          "d": 2
        },
        {
          "q": "Combien de facteurs premiers y a-t-il dans 24 ?",
          "a": "4",
          "o": [
            "4",
            "3",
            "2",
            "5"
          ],
          "e": "٢ × ٢ × ٢ × ٣: أربعة عوامل.",
          "d": 0
        },
        {
          "q": "Combien de fois le facteur 2 apparaît-il dans 24 ?",
          "a": "3",
          "o": [
            "3",
            "2",
            "4",
            "1"
          ],
          "e": "٢ × ٢ × ٢ = ٨، ثم × ٣ = ٢٤.",
          "d": 0
        },
        {
          "q": "Combien font 2 × 2 × 2 × 3 ?",
          "a": "24",
          "o": [
            "36",
            "12",
            "18",
            "24"
          ],
          "e": "٢ × ٢ × ٢ × ٣ = ٢٤.",
          "d": 3
        },
        {
          "q": "Quel est le plus grand diviseur de 24 autre que 24 lui-même ?",
          "a": "12",
          "o": [
            "6",
            "12",
            "24",
            "8"
          ],
          "e": "١٢ هو أكبر قاسم أصغر من ٢٤.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 52 — L'arbre de 18",
      "questions": [
        {
          "q": "18 = 3 × ... ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "8",
            "7"
          ],
          "e": "١٨ = ٣ × ٦.",
          "d": 0
        },
        {
          "q": "18 = 2 × 3 × ... ?",
          "a": "3",
          "o": [
            "5",
            "2",
            "6",
            "3"
          ],
          "e": "١٨ = ٢ × ٣ × ٣.",
          "d": 3
        },
        {
          "q": "Combien de facteurs premiers y a-t-il dans 18 ?",
          "a": "3",
          "o": [
            "5",
            "4",
            "3",
            "2"
          ],
          "e": "٢ × ٣ × ٣: ثلاثة عوامل.",
          "d": 2
        },
        {
          "q": "Combien font 2 × 3 × 3 ?",
          "a": "18",
          "o": [
            "18",
            "24",
            "15",
            "12"
          ],
          "e": "٢ × ٣ × ٣ = ١٨.",
          "d": 0
        },
        {
          "q": "18 est-il un nombre composé ?",
          "a": "oui",
          "o": [
            "il a exactement 2 diviseurs",
            "oui",
            "on ne peut pas savoir",
            "non, il est premier"
          ],
          "e": "١٨ له أكثر من قاسمين: ١، ٢، ٣، ٦، ٩، ١٨.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 52 — L'arbre de 20",
      "questions": [
        {
          "q": "20 = 2 × ... ?",
          "a": "10",
          "o": [
            "10",
            "8",
            "5",
            "12"
          ],
          "e": "٢٠ = ٢ × ١٠.",
          "d": 0
        },
        {
          "q": "20 = 2 × 2 × ... ?",
          "a": "5",
          "o": [
            "3",
            "5",
            "4",
            "10"
          ],
          "e": "٢٠ = ٢ × ٢ × ٥.",
          "d": 1
        },
        {
          "q": "Combien font 2 × 2 × 5 ?",
          "a": "20",
          "o": [
            "25",
            "40",
            "20",
            "10"
          ],
          "e": "٢ × ٢ × ٥ = ٢٠.",
          "d": 2
        },
        {
          "q": "Quels sont les diviseurs de 20 ?",
          "a": "1, 2, 4, 5, 10, 20",
          "o": [
            "1, 2, 4, 5, 10, 20",
            "1, 2, 4, 8, 10, 20",
            "1, 2, 5, 15, 20",
            "1, 2, 3, 5, 10, 20"
          ],
          "e": "قواسم ٢٠: ١، ٢، ٤، ٥، ١٠، ٢٠.",
          "d": 0
        },
        {
          "q": "20 est-il un nombre premier ?",
          "a": "non, il est composé",
          "o": [
            "oui",
            "il a exactement 2 diviseurs",
            "non, il est composé",
            "on ne peut pas savoir"
          ],
          "e": "٢٠ له أكثر من قاسمين.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 52 — L'arbre de 75",
      "questions": [
        {
          "q": "75 = 5 × ... ?",
          "a": "15",
          "o": [
            "15",
            "20",
            "12",
            "10"
          ],
          "e": "٧٥ = ٥ × ١٥.",
          "d": 0
        },
        {
          "q": "75 = 3 × 5 × ... ?",
          "a": "5",
          "o": [
            "5",
            "7",
            "3",
            "15"
          ],
          "e": "٧٥ = ٣ × ٥ × ٥.",
          "d": 0
        },
        {
          "q": "Combien font 3 × 5 × 5 ?",
          "a": "75",
          "o": [
            "45",
            "60",
            "75",
            "125"
          ],
          "e": "٣ × ٥ × ٥ = ٧٥.",
          "d": 2
        },
        {
          "q": "75 est-il un nombre composé ?",
          "a": "oui",
          "o": [
            "il a exactement 2 diviseurs",
            "on ne peut pas savoir",
            "non, il est premier",
            "oui"
          ],
          "e": "٧٥ له أكثر من قاسمين: ١، ٣، ٥، ١٥، ٢٥، ٧٥.",
          "d": 3
        },
        {
          "q": "Combien de facteurs premiers y a-t-il dans 75 ?",
          "a": "3",
          "o": [
            "5",
            "3",
            "2",
            "4"
          ],
          "e": "٣ × ٥ × ٥: ثلاثة عوامل.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 52 — Les produits de facteurs premiers",
      "questions": [
        {
          "q": "Quel nombre obtient-on avec 2 × 2 × 5 ?",
          "a": "20",
          "o": [
            "25",
            "20",
            "40",
            "10"
          ],
          "e": "٢ × ٢ × ٥ = ٢٠.",
          "d": 1
        },
        {
          "q": "Combien font 2 × 3 × 7 ?",
          "a": "42",
          "o": [
            "21",
            "42",
            "32",
            "56"
          ],
          "e": "٢ × ٣ × ٧ = ٤٢.",
          "d": 1
        },
        {
          "q": "Combien font 2 × 2 × 2 × 7 ?",
          "a": "56",
          "o": [
            "48",
            "56",
            "28",
            "42"
          ],
          "e": "٢ × ٢ × ٢ × ٧ = ٥٦.",
          "d": 1
        },
        {
          "q": "2 × 3 × 7 = 42. Quels autres facteurs de 42 peut-on donner ?",
          "a": "6 et 7, 3 et 14, 2 et 21",
          "o": [
            "8 et 5, 7 et 5",
            "6 et 8, 4 et 10",
            "5 et 9, 3 et 12",
            "6 et 7, 3 et 14, 2 et 21"
          ],
          "e": "٤٢ = ٦ × ٧ = ٣ × ١٤ = ٢ × ٢١.",
          "d": 3
        },
        {
          "q": "2 × 2 × 2 × 7 = 56. Quels autres facteurs de 56 peut-on donner ?",
          "a": "8 et 7, 4 et 14, 2 et 28",
          "o": [
            "8 et 7, 4 et 14, 2 et 28",
            "7 et 9, 3 et 18",
            "6 et 9, 5 et 11",
            "8 et 8, 4 et 12"
          ],
          "e": "٥٦ = ٨ × ٧ = ٤ × ١٤ = ٢ × ٢٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 52 — Diviseurs et facteurs",
      "questions": [
        {
          "q": "Combien de diviseurs a le nombre 24 ?",
          "a": "8",
          "o": [
            "6",
            "4",
            "10",
            "8"
          ],
          "e": "١، ٢، ٣، ٤، ٦، ٨، ١٢، ٢٤: ثمانية.",
          "d": 3
        },
        {
          "q": "Combien de diviseurs a le nombre 20 ?",
          "a": "6",
          "o": [
            "4",
            "8",
            "6",
            "5"
          ],
          "e": "١، ٢، ٤، ٥، ١٠، ٢٠: ستة.",
          "d": 2
        },
        {
          "q": "Combien de diviseurs a le nombre 18 ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "4",
            "8"
          ],
          "e": "١، ٢، ٣، ٦، ٩، ١٨: ستة.",
          "d": 0
        },
        {
          "q": "Combien de diviseurs a le nombre 75 ?",
          "a": "6",
          "o": [
            "5",
            "8",
            "6",
            "4"
          ],
          "e": "١، ٣، ٥، ١٥، ٢٥، ٧٥: ستة.",
          "d": 2
        },
        {
          "q": "Combien de diviseurs a le nombre 7 ?",
          "a": "2",
          "o": [
            "1",
            "4",
            "3",
            "2"
          ],
          "e": "٧ أولي، فله قاسمان فقط: ١ و٧.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 51 — Reconnaître les nombres premiers",
      "questions": [
        {
          "q": "5 est-il un nombre premier ?",
          "a": "oui",
          "o": [
            "non, il est composé",
            "on ne peut pas savoir",
            "oui",
            "il a trois diviseurs"
          ],
          "e": "٥ له قاسمان فقط.",
          "d": 2
        },
        {
          "q": "7 est-il un nombre premier ?",
          "a": "oui",
          "o": [
            "oui",
            "non, il est composé",
            "il a quatre diviseurs",
            "on ne peut pas savoir"
          ],
          "e": "٧ له قاسمان فقط.",
          "d": 0
        },
        {
          "q": "9 est-il un nombre premier ?",
          "a": "non, il est composé",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "il a exactement 2 diviseurs",
            "non, il est composé"
          ],
          "e": "٩ = ٣ × ٣، فله ثلاثة قواسم: ١، ٣، ٩.",
          "d": 3
        },
        {
          "q": "15 est-il un nombre premier ?",
          "a": "non, il est composé",
          "o": [
            "il a exactement 2 diviseurs",
            "on ne peut pas savoir",
            "non, il est composé",
            "oui"
          ],
          "e": "١٥ = ٣ × ٥، فله أربعة قواسم.",
          "d": 2
        },
        {
          "q": "Quel est le seul nombre premier pair ?",
          "a": "2",
          "o": [
            "4",
            "2",
            "6",
            "1"
          ],
          "e": "٢ هو العدد الأولي الزوجي الوحيد.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 52 — Compléter les arbres",
      "questions": [
        {
          "q": "Dans l'arbre de 24, si un côté est 2, que reste-t-il à décomposer ?",
          "a": "12",
          "o": [
            "24",
            "12",
            "22",
            "10"
          ],
          "e": "٢٤ ÷ ٢ = ١٢.",
          "d": 1
        },
        {
          "q": "Dans l'arbre de 18, si un côté est 3, que reste-t-il à décomposer ?",
          "a": "6",
          "o": [
            "9",
            "21",
            "15",
            "6"
          ],
          "e": "١٨ ÷ ٣ = ٦.",
          "d": 3
        },
        {
          "q": "Dans l'arbre de 20, si un côté est 2, que reste-t-il à décomposer ?",
          "a": "10",
          "o": [
            "18",
            "5",
            "10",
            "22"
          ],
          "e": "٢٠ ÷ ٢ = ١٠.",
          "d": 2
        },
        {
          "q": "Dans l'arbre de 75, si un côté est 5, que reste-t-il à décomposer ?",
          "a": "15",
          "o": [
            "12",
            "70",
            "15",
            "80"
          ],
          "e": "٧٥ ÷ ٥ = ١٥.",
          "d": 2
        },
        {
          "q": "Dans l'arbre de 24, 12 se décompose en ...",
          "a": "2 × 2 × 3",
          "o": [
            "2 × 5",
            "3 × 5",
            "2 × 7",
            "2 × 2 × 3"
          ],
          "e": "١٢ = ٢ × ٢ × ٣.",
          "d": 3
        }
      ]
    },
    {
      "title": "Révisions : facteurs et nombres premiers",
      "questions": [
        {
          "q": "Combien font 2 × 2 × 3 ?",
          "a": "12",
          "o": [
            "12",
            "10",
            "24",
            "14"
          ],
          "e": "٢ × ٢ × ٣ = ١٢.",
          "d": 0
        },
        {
          "q": "Combien font 3 × 5 ?",
          "a": "15",
          "o": [
            "15",
            "8",
            "12",
            "18"
          ],
          "e": "٣ × ٥ = ١٥.",
          "d": 0
        },
        {
          "q": "Quel est le produit 2 × 3 × 3 ?",
          "a": "18",
          "o": [
            "24",
            "12",
            "15",
            "18"
          ],
          "e": "٢ × ٣ × ٣ = ١٨.",
          "d": 3
        },
        {
          "q": "24 et 18 ont-ils un facteur premier commun ?",
          "a": "oui, 2 et 3",
          "o": [
            "non, aucun",
            "oui, 2 et 3",
            "oui, seulement 5",
            "oui, seulement 7"
          ],
          "e": "٢٤ = ٢×٢×٢×٣ و١٨ = ٢×٣×٣، فالمشترك ٢ و٣.",
          "d": 1
        },
        {
          "q": "Quel nombre est le produit de 2 × 2 × 5 × 5 ?",
          "a": "100",
          "o": [
            "20",
            "25",
            "50",
            "100"
          ],
          "e": "٢ × ٢ × ٥ × ٥ = ١٠٠.",
          "d": 3
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-5",
  "title": "Le grand facteur commun (P.G.C.D)",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس الخامس «Le grand facteur commun (P.G.C.D)» (صفحات ٥٤ و٥٥). أكبر قاسم مشترك بين عددين هو أكبر عدد يقسمهما معًا. نجده بشجرة العوامل: نأخذ العوامل الأولية المشتركة ونضربها.",
  "sections": [
    {
      "icon": "🤿",
      "h": "صفحة ٥٤ — Plongée dans la Mer Rouge",
      "html": "<p>شادي غاص إلى ٣٠ مترًا وتوقّف على مسافات متساوية. المسافات الممكنة هي قواسم ٣٠ غير ١ و٣٠: ٢، ٣، ٥، ٦، ١٠، ١٥.</p>"
    },
    {
      "icon": "🔎",
      "h": "صفحة ٥٥ — Qu'ont-ils en commun ?",
      "html": "<p>قواسم ٢٠: ١، ٢، ٤، ٥، ١٠، ٢٠ &nbsp;|&nbsp; قواسم ٢٨: ١، ٢، ٤، ٧، ١٤، ٢٨.</p>"
    },
    {
      "icon": "🌳",
      "h": "صفحة ٥٥ — L'arbre de 42",
      "html": "<p>٤٢ = ٢ × ٣ × ٧، و٤٢ = ٢ × ٢ × ٧ عدد آخر هو ٢٨.</p>"
    },
    {
      "icon": "🤝",
      "h": "صفحة ٥٥ — Le plus grand facteur commun",
      "html": "<p>٤٢ = ٢ × ٣ × ٧ و٢٨ = ٢ × ٢ × ٧، فالعوامل المشتركة ١، ٢، ٧، ١٤ وأكبرها ١٤.</p>"
    }
  ],
  "terms": [
    {
      "w": "le plus grand facteur commun (P.G.C.D)",
      "m": "أكبر قاسم مشترك"
    },
    {
      "w": "un facteur commun",
      "m": "عامل مشترك"
    },
    {
      "w": "un diviseur commun",
      "m": "قاسم مشترك"
    },
    {
      "w": "les diviseurs de 42",
      "m": "قواسم ٤٢"
    },
    {
      "w": "un multiple",
      "m": "مضاعف"
    }
  ],
  "levels": [
    {
      "title": "Page 54 — Plongée dans la Mer Rouge",
      "questions": [
        {
          "q": "Chadi s'arrête à des intervalles égaux jusqu'à 30 m. Quelles sont toutes les possibilités d'arrêt ?",
          "a": "2 m, 3 m, 5 m, 6 m, 10 m, 15 m",
          "o": [
            "2 m, 3 m, 5 m, 6 m, 10 m, 15 m",
            "2 m, 3 m, 5 m, 6 m",
            "2 m, 3 m, 5 m, 6 m, 10 m, 12 m",
            "2 m, 3 m, 5 m"
          ],
          "e": "مسافات التوقف هي قواسم ٣٠ غير ١ و٣٠.",
          "d": 0
        },
        {
          "q": "Taha s'arrête à des intervalles égaux jusqu'à 15 m. Quelles sont toutes les possibilités d'arrêt ?",
          "a": "3 m, 5 m",
          "o": [
            "2 m, 3 m, 5 m, 6 m, 10 m",
            "3 m, 5 m",
            "2 m, 3 m, 5 m",
            "2 m, 3 m, 5 m, 6 m"
          ],
          "e": "قواسم ١٥ غير ١ و١٥ هي ٣ و٥ فقط.",
          "d": 1
        },
        {
          "q": "Combien de diviseurs de 30 autres que 1 et 30 peut-on utiliser ?",
          "a": "6",
          "o": [
            "6",
            "8",
            "5",
            "4"
          ],
          "e": "٢، ٣، ٥، ٦، ١٠، ١٥: ستة.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand diviseur de 30 plus petit que 30 ?",
          "a": "15",
          "o": [
            "10",
            "6",
            "30",
            "15"
          ],
          "e": "١٥ هو أكبر قاسم أصغر من ٣٠.",
          "d": 3
        },
        {
          "q": "Quel est le plus grand diviseur de 15 plus petit que 15 ?",
          "a": "5",
          "o": [
            "15",
            "5",
            "1",
            "3"
          ],
          "e": "٥ هو أكبر قاسم أصغر من ١٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 55 — Qu'ont-ils en commun ?",
      "questions": [
        {
          "q": "Cite les facteurs de 20.",
          "a": "1, 2, 4, 5, 10, 20",
          "o": [
            "1, 2, 4, 8, 10, 20",
            "1, 2, 5, 15, 20",
            "1, 2, 4, 5, 10, 20",
            "1, 2, 3, 5, 10, 20"
          ],
          "e": "٢٠ = ١×٢٠ = ٢×١٠ = ٤×٥.",
          "d": 2
        },
        {
          "q": "Cite les facteurs de 28.",
          "a": "1, 2, 4, 7, 14, 28",
          "o": [
            "1, 2, 4, 7, 14, 28",
            "1, 2, 7, 12, 28",
            "1, 2, 4, 6, 14, 28",
            "1, 2, 3, 7, 14, 28"
          ],
          "e": "٢٨ = ١×٢٨ = ٢×١٤ = ٤×٧.",
          "d": 0
        },
        {
          "q": "Quel est le produit des nombres premiers suivants : 2 × 3 × 3 = ?",
          "a": "18",
          "o": [
            "15",
            "24",
            "18",
            "12"
          ],
          "e": "٢ × ٣ × ٣ = ١٨.",
          "d": 2
        },
        {
          "q": "Quel est le produit des nombres premiers suivants : 3 × 3 × 5 = ?",
          "a": "45",
          "o": [
            "30",
            "45",
            "35",
            "60"
          ],
          "e": "٣ × ٣ × ٥ = ٤٥.",
          "d": 1
        },
        {
          "q": "Combien de facteurs a le nombre 20 ?",
          "a": "6",
          "o": [
            "5",
            "4",
            "6",
            "8"
          ],
          "e": "١، ٢، ٤، ٥، ١٠، ٢٠: ستة عوامل.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 55 — Les diviseurs de 42 et l'arbre de facteurs",
      "questions": [
        {
          "q": "Cite les diviseurs de 42.",
          "a": "1, 2, 3, 6, 7, 14, 21, 42",
          "o": [
            "1, 2, 4, 6, 7, 14, 21, 42",
            "1, 2, 3, 7, 14, 21, 42",
            "1, 2, 3, 6, 7, 14, 21, 42",
            "1, 2, 3, 6, 7, 12, 21, 42"
          ],
          "e": "٤٢ = ١×٤٢ = ٢×٢١ = ٣×١٤ = ٦×٧.",
          "d": 2
        },
        {
          "q": "42 = 2 × 3 × ... ? Quel nombre manque dans l'arbre de facteurs ?",
          "a": "7",
          "o": [
            "4",
            "5",
            "7",
            "6"
          ],
          "e": "٢ × ٣ × ٧ = ٤٢.",
          "d": 2
        },
        {
          "q": "Combien de diviseurs a le nombre 42 ?",
          "a": "8",
          "o": [
            "10",
            "6",
            "8",
            "4"
          ],
          "e": "ثمانية قواسم كما في القائمة.",
          "d": 2
        },
        {
          "q": "Trouve la valeur de n : n = 2 × 2 × 7.",
          "a": "28",
          "o": [
            "24",
            "21",
            "42",
            "28"
          ],
          "e": "٢ × ٢ × ٧ = ٢٨.",
          "d": 3
        },
        {
          "q": "Combien de facteurs premiers y a-t-il dans 42 ?",
          "a": "3",
          "o": [
            "3",
            "4",
            "2",
            "7"
          ],
          "e": "٢ × ٣ × ٧: ثلاثة عوامل.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 55 — Les facteurs communs de 42 et 28",
      "questions": [
        {
          "q": "Quels sont les facteurs communs de 42 et de 28 ?",
          "a": "1, 2, 7, 14",
          "o": [
            "1, 2, 3, 7",
            "1, 2, 4, 14",
            "1, 7, 14, 21",
            "1, 2, 7, 14"
          ],
          "e": "٤٢ = ٢×٣×٧ و٢٨ = ٢×٢×٧، فالمشترك ١، ٢، ٧، ١٤.",
          "d": 3
        },
        {
          "q": "Quel est le plus grand facteur commun de 42 et de 28 ?",
          "a": "14",
          "o": [
            "14",
            "21",
            "7",
            "2"
          ],
          "e": "أكبر قاسم مشترك بين ٤٢ و٢٨ هو ١٤.",
          "d": 0
        },
        {
          "q": "Quels sont les facteurs communs de 30 et de 15 ?",
          "a": "1, 3, 5, 15",
          "o": [
            "1, 2, 5, 15",
            "1, 3, 6, 15",
            "1, 3, 5, 15",
            "1, 5, 10, 15"
          ],
          "e": "قواسم ١٥ كلها قواسم لـ٣٠، فالمشترك ١، ٣، ٥، ١٥.",
          "d": 2
        },
        {
          "q": "Quel est le plus grand facteur commun de 30 et de 15 ?",
          "a": "15",
          "o": [
            "10",
            "15",
            "3",
            "5"
          ],
          "e": "١٥ يقسم ٣٠ و١٥، وهو الأكبر.",
          "d": 1
        },
        {
          "q": "Quel est le plus grand facteur commun de 20 et de 28 ?",
          "a": "4",
          "o": [
            "2",
            "7",
            "14",
            "4"
          ],
          "e": "٢٠ = ٢×٢×٥ و٢٨ = ٢×٢×٧، فالمشترك ٢×٢ = ٤.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 55 — Le prix des billets",
      "questions": [
        {
          "q": "Deux groupes dépensent 16 LE et 12 LE. Tous les billets coûtent la même somme. Quel est le prix maximal de chaque billet ?",
          "a": "4 L.E",
          "o": [
            "2 L.E",
            "8 L.E",
            "4 L.E",
            "6 L.E"
          ],
          "e": "PGCD(١٦, ١٢) = ٤.",
          "d": 2
        },
        {
          "q": "Quel est le plus grand facteur commun de 16 et de 12 ?",
          "a": "4",
          "o": [
            "4",
            "8",
            "6",
            "2"
          ],
          "e": "١٦ = ٢×٢×٢×٢ و١٢ = ٢×٢×٣، فالمشترك ٢×٢ = ٤.",
          "d": 0
        },
        {
          "q": "Quels sont les diviseurs communs de 16 et de 12 ?",
          "a": "1, 2, 4",
          "o": [
            "1, 2, 3",
            "1, 2, 4",
            "1, 2, 6",
            "1, 4, 8"
          ],
          "e": "قواسم ١٦: ١، ٢، ٤، ٨، ١٦ وقواسم ١٢: ١، ٢، ٣، ٤، ٦، ١٢، فالمشترك ١، ٢، ٤.",
          "d": 1
        },
        {
          "q": "Cite les diviseurs de 16.",
          "a": "1, 2, 4, 8, 16",
          "o": [
            "1, 2, 8, 12, 16",
            "1, 2, 4, 8, 16",
            "1, 2, 3, 4, 8, 16",
            "1, 2, 4, 6, 16"
          ],
          "e": "١٦ = ١×١٦ = ٢×٨ = ٤×٤.",
          "d": 1
        },
        {
          "q": "Cite les diviseurs de 12.",
          "a": "1, 2, 3, 4, 6, 12",
          "o": [
            "1, 2, 3, 4, 6, 12",
            "1, 2, 3, 4, 8, 12",
            "1, 2, 3, 6, 9, 12",
            "1, 2, 4, 6, 12"
          ],
          "e": "١٢ = ١×١٢ = ٢×٦ = ٣×٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Le P.G.C.D — entraînement (1)",
      "questions": [
        {
          "q": "Quel est le plus grand facteur commun de 20 et de 12 ?",
          "a": "4",
          "o": [
            "4",
            "5",
            "6",
            "2"
          ],
          "e": "٢٠ = ٢×٢×٥ و١٢ = ٢×٢×٣، فالمشترك ٤.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand facteur commun de 42 et de 20 ?",
          "a": "2",
          "o": [
            "2",
            "7",
            "6",
            "4"
          ],
          "e": "٤٢ = ٢×٣×٧ و٢٠ = ٢×٢×٥، المشترك ٢ فقط.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand facteur commun de 28 et de 12 ?",
          "a": "4",
          "o": [
            "7",
            "2",
            "4",
            "6"
          ],
          "e": "٢٨ = ٢×٢×٧ و١٢ = ٢×٢×٣، فالمشترك ٤.",
          "d": 2
        },
        {
          "q": "Quel est le plus grand facteur commun de 15 et de 20 ?",
          "a": "5",
          "o": [
            "15",
            "5",
            "10",
            "3"
          ],
          "e": "١٥ = ٣×٥ و٢٠ = ٢×٢×٥، المشترك ٥.",
          "d": 1
        },
        {
          "q": "Quel est le plus grand facteur commun de 30 et de 20 ?",
          "a": "10",
          "o": [
            "2",
            "15",
            "10",
            "5"
          ],
          "e": "٣٠ = ٢×٣×٥ و٢٠ = ٢×٢×٥، المشترك ٢×٥ = ١٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Le P.G.C.D — entraînement (2)",
      "questions": [
        {
          "q": "Quel est le plus grand facteur commun de 42 et de 15 ?",
          "a": "3",
          "o": [
            "6",
            "5",
            "7",
            "3"
          ],
          "e": "٤٢ = ٢×٣×٧ و١٥ = ٣×٥، المشترك ٣.",
          "d": 3
        },
        {
          "q": "Quel est le plus grand facteur commun de 16 et de 20 ?",
          "a": "4",
          "o": [
            "8",
            "4",
            "5",
            "2"
          ],
          "e": "١٦ = ٢×٢×٢×٢ و٢٠ = ٢×٢×٥، المشترك ٤.",
          "d": 1
        },
        {
          "q": "Quel est le plus grand facteur commun de 28 et de 30 ?",
          "a": "2",
          "o": [
            "14",
            "2",
            "4",
            "7"
          ],
          "e": "٢٨ = ٢×٢×٧ و٣٠ = ٢×٣×٥، المشترك ٢ فقط.",
          "d": 1
        },
        {
          "q": "Quel est le plus grand facteur commun de 16 et de 42 ?",
          "a": "2",
          "o": [
            "2",
            "8",
            "4",
            "7"
          ],
          "e": "١٦ = ٢×٢×٢×٢ و٤٢ = ٢×٣×٧، المشترك ٢ فقط.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand facteur commun de 12 et de 30 ?",
          "a": "6",
          "o": [
            "3",
            "6",
            "4",
            "12"
          ],
          "e": "١٢ = ٢×٢×٣ و٣٠ = ٢×٣×٥، المشترك ٢×٣ = ٦.",
          "d": 1
        }
      ]
    },
    {
      "title": "La méthode du P.G.C.D",
      "questions": [
        {
          "q": "Quel outil utilise-t-on pour trouver le plus grand facteur commun de deux nombres ?",
          "a": "les arbres de facteurs",
          "o": [
            "la droite graduée",
            "le cercle",
            "le tableau de numération",
            "les arbres de facteurs"
          ],
          "e": "نستعمل شجرة العوامل كما في الكتاب.",
          "d": 3
        },
        {
          "q": "Le plus grand facteur commun de deux nombres est toujours ...",
          "a": "un diviseur de chacun des deux nombres",
          "o": [
            "un nombre premier",
            "un multiple de chacun des deux nombres",
            "un diviseur de chacun des deux nombres",
            "plus grand que les deux nombres"
          ],
          "e": "PGCD يقسم العددين معًا، فلا يكون أكبر منهما.",
          "d": 2
        },
        {
          "q": "42 = 2 × 3 × 7 et 28 = 2 × 2 × 7. Quels sont les facteurs premiers communs ?",
          "a": "2 et 7",
          "o": [
            "2 et 7",
            "3 et 7",
            "2, 3 et 7",
            "2 et 3"
          ],
          "e": "المشترك في التحليلين هو ٢ و٧.",
          "d": 0
        },
        {
          "q": "16 = 2 × 2 × 2 × 2 et 12 = 2 × 2 × 3. Quel est le facteur premier commun ?",
          "a": "2",
          "o": [
            "6",
            "4",
            "3",
            "2"
          ],
          "e": "٢ هو العامل الأولي الوحيد المشترك.",
          "d": 3
        },
        {
          "q": "Le plus grand facteur commun de 42 et de 28 est 14. Or 14 = 2 × ... ?",
          "a": "7",
          "o": [
            "4",
            "3",
            "6",
            "7"
          ],
          "e": "١٤ = ٢ × ٧.",
          "d": 3
        }
      ]
    },
    {
      "title": "Reconnaître le P.G.C.D",
      "questions": [
        {
          "q": "Quel est le plus grand facteur commun de 20 et de 20 ?",
          "a": "20",
          "o": [
            "1",
            "20",
            "10",
            "40"
          ],
          "e": "العدد يقسم نفسه، فأكبر قاسم مشترك هو ٢٠.",
          "d": 1
        },
        {
          "q": "Quel est le plus grand facteur commun de 15 et de 45 ?",
          "a": "15",
          "o": [
            "45",
            "5",
            "3",
            "15"
          ],
          "e": "٤٥ = ٣×٣×٥ و١٥ = ٣×٥، فالمشترك ١٥.",
          "d": 3
        },
        {
          "q": "Le plus grand facteur commun de 12 et de 16 peut-il être plus grand que 12 ?",
          "a": "non",
          "o": [
            "on ne peut pas savoir",
            "oui, c'est 16",
            "non",
            "oui, c'est 48"
          ],
          "e": "PGCD لا يزيد على أصغر العددين، وهو ١٢.",
          "d": 2
        },
        {
          "q": "Quel est le plus grand facteur commun de 18 et de 45 ?",
          "a": "9",
          "o": [
            "9",
            "18",
            "3",
            "6"
          ],
          "e": "١٨ = ٢×٣×٣ و٤٥ = ٣×٣×٥، المشترك ٣×٣ = ٩.",
          "d": 0
        },
        {
          "q": "Quel est le plus grand facteur commun de 18 et de 28 ?",
          "a": "2",
          "o": [
            "2",
            "4",
            "9",
            "6"
          ],
          "e": "١٨ = ٢×٣×٣ و٢٨ = ٢×٢×٧، المشترك ٢ فقط.",
          "d": 0
        }
      ]
    },
    {
      "title": "Révisions — facteurs premiers et P.G.C.D",
      "questions": [
        {
          "q": "Quel est le produit 2 × 2 × 7 ?",
          "a": "28",
          "o": [
            "21",
            "24",
            "14",
            "28"
          ],
          "e": "٢ × ٢ × ٧ = ٢٨.",
          "d": 3
        },
        {
          "q": "Quel est le produit 3 × 3 × 5 ?",
          "a": "45",
          "o": [
            "35",
            "45",
            "30",
            "40"
          ],
          "e": "٣ × ٣ × ٥ = ٤٥.",
          "d": 1
        },
        {
          "q": "Pour partager 16 LE et 12 LE en billets de même prix, on cherche ...",
          "a": "le plus grand facteur commun de 16 et 12",
          "o": [
            "le plus petit des deux nombres",
            "la somme de 16 et 12",
            "le produit de 16 et 12",
            "le plus grand facteur commun de 16 et 12"
          ],
          "e": "نبحث عن أكبر قاسم مشترك بين ١٦ و١٢ وهو ٤.",
          "d": 3
        },
        {
          "q": "Quel est le plus grand facteur commun de 45 et de 30 ?",
          "a": "15",
          "o": [
            "9",
            "10",
            "5",
            "15"
          ],
          "e": "٤٥ = ٣×٣×٥ و٣٠ = ٢×٣×٥، المشترك ٣×٥ = ١٥.",
          "d": 3
        },
        {
          "q": "Quel est le plus grand facteur commun de 30 et de 42 ?",
          "a": "6",
          "o": [
            "5",
            "6",
            "3",
            "7"
          ],
          "e": "٣٠ = ٢×٣×٥ و٤٢ = ٢×٣×٧، المشترك ٢×٣ = ٦.",
          "d": 1
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-6",
  "title": "Identifier les multiples",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس السادس «Identifier les multiples» (صفحات ٥٦ و٥٧). مضاعف العدد نحصل عليه بضربه في ١، ٢، ٣... والمضاعفات المشتركة بين عددين هي الأعداد التي تقبل القسمة عليهما معًا.",
  "sections": [
    {
      "icon": "🚌",
      "h": "صفحة ٥٦ — Le bus de Ras Abou Galum",
      "html": "<p>أوتوبيس كل ٣ ساعات بدءًا من ٣ صباحًا: ٣، ٦، ٩، ١٢. وفي عطلة الأسبوع كل ساعتين بدءًا من ٦ صباحًا: ٦، ٨، ١٠، ١٢.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٥٧ — Sauter par-dessus",
      "html": "<p>مضاعفات ٦: ٦، ١٢، ١٨، ٢٤، ٣٠ &nbsp;|&nbsp; مضاعفات ٧: ٧، ١٤، ٢١، ٢٨، ٣٥، ٤٢.</p>"
    },
    {
      "icon": "🥚",
      "h": "صفحة ٥٧ — Les tableaux d'Adel",
      "html": "<p>كرتونة ١٢ بيضة: ١٢، ٢٤، ٣٦، ٤٨، ٦٠، ٧٢ &nbsp;|&nbsp; عبوة ٩ عصائر: ٩، ١٨، ٢٧، ٣٦، ٤٥، ٥٤.</p>"
    },
    {
      "icon": "🤝",
      "h": "صفحة ٥٧ — Multiples communs",
      "html": "<p>المضاعفات المشتركة بين ٢ و٥: ١٠، ٢٠... وبين ٣ و٤: ١٢، ٢٤، ٣٦...</p>"
    }
  ],
  "terms": [
    {
      "w": "un multiple",
      "m": "مضاعف"
    },
    {
      "w": "les multiples de 6",
      "m": "مضاعفات ٦"
    },
    {
      "w": "un multiple commun",
      "m": "مضاعف مشترك"
    },
    {
      "w": "le plus petit multiple commun",
      "m": "أصغر مضاعف مشترك"
    },
    {
      "w": "chaque 3 heures",
      "m": "كل ٣ ساعات"
    }
  ],
  "levels": [
    {
      "title": "Page 56 — Le bus de Ras Abou Galum (chaque 3 heures)",
      "questions": [
        {
          "q": "Le bus part à 3 h a.m., puis chaque 3 heures, jusqu'à 12 h p.m. Quelles sont les heures de départ ?",
          "a": "3 h, 6 h, 9 h et 12 h",
          "o": [
            "3 h, 6 h, 9 h et 12 h",
            "3 h, 4 h, 5 h et 6 h",
            "6 h, 9 h et 12 h",
            "3 h, 5 h, 7 h et 9 h"
          ],
          "e": "نضيف ٣ ساعات كل مرة: ٣، ٦، ٩، ١٢ صباحًا ومساءً.",
          "d": 0
        },
        {
          "q": "Combien de bus partent entre 3 h a.m. et 12 h p.m. inclus ?",
          "a": "8",
          "o": [
            "8",
            "4",
            "6",
            "10"
          ],
          "e": "أربعة في الصباح (٣، ٦، ٩، ١٢) وأربعة بعد الظهر (٣، ٦، ٩، ١٢).",
          "d": 0
        },
        {
          "q": "Les heures de départ de ce bus sont les multiples de ...",
          "a": "3",
          "o": [
            "4",
            "2",
            "3",
            "6"
          ],
          "e": "كل ٣ ساعات، فالأوقات مضاعفات ٣.",
          "d": 2
        },
        {
          "q": "Après le bus de 9 h a.m., à quelle heure part le suivant ?",
          "a": "12 h",
          "o": [
            "11 h",
            "3 h",
            "10 h",
            "12 h"
          ],
          "e": "٩ + ٣ = ١٢.",
          "d": 3
        },
        {
          "q": "Quel est le dernier bus de la journée ?",
          "a": "12 h p.m.",
          "o": [
            "6 h p.m.",
            "12 h p.m.",
            "9 h p.m.",
            "3 h p.m."
          ],
          "e": "آخر أوتوبيس الساعة ١٢ بعد الظهر كما في الكتاب.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 56 — Le bus du week-end (chaque 2 heures)",
      "questions": [
        {
          "q": "Le week-end, le premier bus part à 6 h a.m. et un autre toutes les 2 heures jusqu'à 12 h p.m. Quelles sont les heures de départ ?",
          "a": "6 h, 8 h, 10 h et 12 h",
          "o": [
            "6 h, 10 h et 2 h",
            "6 h, 7 h, 8 h et 9 h",
            "6 h, 9 h et 12 h",
            "6 h, 8 h, 10 h et 12 h"
          ],
          "e": "نضيف ساعتين كل مرة: ٦، ٨، ١٠، ١٢.",
          "d": 3
        },
        {
          "q": "Combien de bus du week-end partent entre 6 h a.m. et 12 h p.m. inclus ?",
          "a": "10",
          "o": [
            "6",
            "8",
            "10",
            "12"
          ],
          "e": "٦، ٨، ١٠، ١٢ صباحًا ثم ٢، ٤، ٦، ٨، ١٠، ١٢ مساءً: عشرة.",
          "d": 2
        },
        {
          "q": "À quelles heures Omar peut-il prendre un bus aussi bien en semaine que le week-end ?",
          "a": "6 h a.m. et 12 h p.m.",
          "o": [
            "3 h a.m. et 9 h a.m.",
            "6 h a.m. et 12 h p.m.",
            "8 h a.m. et 10 h a.m.",
            "5 h a.m. et 7 h a.m."
          ],
          "e": "٦ و١٢ مضاعفان للعددين ٢ و٣ معًا.",
          "d": 1
        },
        {
          "q": "Les heures de départ du week-end sont les multiples de ...",
          "a": "2",
          "o": [
            "4",
            "3",
            "2",
            "5"
          ],
          "e": "كل ساعتين، فالأوقات مضاعفات ٢.",
          "d": 2
        },
        {
          "q": "Le week-end, après le bus de 10 h a.m., à quelle heure part le suivant ?",
          "a": "12 h",
          "o": [
            "12 h",
            "2 h",
            "11 h",
            "1 h"
          ],
          "e": "١٠ + ٢ = ١٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 57 — Sauter par-dessus",
      "questions": [
        {
          "q": "Donne les cinq premiers multiples de 6.",
          "a": "6, 12, 18, 24, 30",
          "o": [
            "6, 12, 18, 24, 36",
            "6, 12, 16, 24, 30",
            "6, 10, 12, 18, 24",
            "6, 12, 18, 24, 30"
          ],
          "e": "٦×١، ٦×٢، ٦×٣، ٦×٤، ٦×٥.",
          "d": 3
        },
        {
          "q": "Donne les six premiers multiples de 7.",
          "a": "7, 14, 21, 28, 35, 42",
          "o": [
            "7, 14, 21, 28, 35, 49",
            "7, 12, 21, 28, 35, 42",
            "7, 14, 20, 28, 35, 42",
            "7, 14, 21, 28, 35, 42"
          ],
          "e": "٧×١ إلى ٧×٦.",
          "d": 3
        },
        {
          "q": "Donne huit multiples de 10.",
          "a": "10, 20, 30, 40, 50, 60, 70, 80",
          "o": [
            "10, 20, 30, 40, 50, 60, 70",
            "10, 20, 30, 40, 50, 60, 70, 90",
            "10, 20, 40, 50, 60, 70, 80, 90",
            "10, 20, 30, 40, 50, 60, 70, 80"
          ],
          "e": "مضاعفات ١٠ تنتهي بصفر: ثمانية كما في الكتاب.",
          "d": 3
        },
        {
          "q": "Quel est le cinquième multiple de 6 ?",
          "a": "30",
          "o": [
            "36",
            "30",
            "24",
            "18"
          ],
          "e": "٦ × ٥ = ٣٠.",
          "d": 1
        },
        {
          "q": "Quel est le sixième multiple de 7 ?",
          "a": "42",
          "o": [
            "42",
            "35",
            "48",
            "49"
          ],
          "e": "٧ × ٦ = ٤٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 57 — Les tableaux d'Adel",
      "questions": [
        {
          "q": "Un carton contient 12 œufs. Combien d'œufs dans 4 cartons ?",
          "a": "48",
          "o": [
            "42",
            "52",
            "48",
            "36"
          ],
          "e": "١٢ × ٤ = ٤٨.",
          "d": 2
        },
        {
          "q": "Un carton contient 12 œufs. Combien d'œufs dans 6 cartons ?",
          "a": "72",
          "o": [
            "72",
            "66",
            "84",
            "60"
          ],
          "e": "١٢ × ٦ = ٧٢.",
          "d": 0
        },
        {
          "q": "Le jus est vendu en paquets de 9. Combien de jus dans 3 paquets ?",
          "a": "27",
          "o": [
            "24",
            "18",
            "36",
            "27"
          ],
          "e": "٩ × ٣ = ٢٧.",
          "d": 3
        },
        {
          "q": "Le jus est vendu en paquets de 9. Combien de jus dans 5 paquets ?",
          "a": "45",
          "o": [
            "45",
            "36",
            "54",
            "40"
          ],
          "e": "٩ × ٥ = ٤٥.",
          "d": 0
        },
        {
          "q": "Quel est le nombre d'œufs dans 5 cartons de 12 ?",
          "a": "60",
          "o": [
            "72",
            "55",
            "60",
            "50"
          ],
          "e": "١٢ × ٥ = ٦٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 57 — Pour 36 invités",
      "questions": [
        {
          "q": "Adel veut 36 œufs. Les cartons contiennent 12 œufs. Combien de cartons doit-il acheter ?",
          "a": "3",
          "o": [
            "6",
            "4",
            "3",
            "2"
          ],
          "e": "٣٦ ÷ ١٢ = ٣.",
          "d": 2
        },
        {
          "q": "Adel veut 36 jus. Les paquets contiennent 9 jus. Combien de paquets doit-il acheter ?",
          "a": "4",
          "o": [
            "4",
            "5",
            "3",
            "6"
          ],
          "e": "٣٦ ÷ ٩ = ٤.",
          "d": 0
        },
        {
          "q": "Combien d'œufs y a-t-il dans 3 cartons de 12 ?",
          "a": "36",
          "o": [
            "36",
            "48",
            "30",
            "24"
          ],
          "e": "١٢ × ٣ = ٣٦.",
          "d": 0
        },
        {
          "q": "Combien de jus y a-t-il dans 4 paquets de 9 ?",
          "a": "36",
          "o": [
            "36",
            "27",
            "32",
            "45"
          ],
          "e": "٩ × ٤ = ٣٦.",
          "d": 0
        },
        {
          "q": "36 est un multiple de 12 et aussi de ...",
          "a": "9",
          "o": [
            "8",
            "6",
            "9",
            "7"
          ],
          "e": "٣٦ = ٩ × ٤.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 57 — Multiples communs de 2 et de 5",
      "questions": [
        {
          "q": "Donne les cinq premiers multiples de 5.",
          "a": "5, 10, 15, 20, 25",
          "o": [
            "5, 10, 20, 25, 30",
            "5, 10, 15, 20, 30",
            "5, 10, 15, 20, 25",
            "5, 15, 20, 25, 30"
          ],
          "e": "٥×١ إلى ٥×٥.",
          "d": 2
        },
        {
          "q": "Donne les dix premiers multiples de 2.",
          "a": "2, 4, 6, 8, 10, 12, 14, 16, 18, 20",
          "o": [
            "2, 4, 6, 8, 10, 12, 14, 16, 20, 22",
            "2, 4, 8, 10, 12, 14, 16, 18, 20, 22",
            "2, 4, 6, 8, 10, 12, 14, 16, 18",
            "2, 4, 6, 8, 10, 12, 14, 16, 18, 20"
          ],
          "e": "الأعداد الزوجية من ٢ إلى ٢٠.",
          "d": 3
        },
        {
          "q": "Quels sont les multiples communs de 2 et de 5 parmi les nombres cités ?",
          "a": "10 et 20",
          "o": [
            "5 et 10",
            "20 et 25",
            "10 et 20",
            "10 et 15"
          ],
          "e": "١٠ و٢٠ يقبلان القسمة على ٢ وعلى ٥.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit multiple commun de 2 et de 5 ?",
          "a": "10",
          "o": [
            "5",
            "20",
            "10",
            "2"
          ],
          "e": "١٠ هو أصغر عدد يقبل القسمة على ٢ و٥.",
          "d": 2
        },
        {
          "q": "25 est-il un multiple de 2 ?",
          "a": "non",
          "o": [
            "oui",
            "oui, et de 5 aussi",
            "on ne peut pas savoir",
            "non"
          ],
          "e": "٢٥ عدد فردي، فلا يقبل القسمة على ٢.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 57 — Multiples communs de 8, 4 et 6",
      "questions": [
        {
          "q": "Donne les cinq premiers multiples de 8.",
          "a": "8, 16, 24, 32, 40",
          "o": [
            "8, 12, 16, 24, 32",
            "8, 16, 24, 32, 48",
            "8, 16, 20, 24, 32",
            "8, 16, 24, 32, 40"
          ],
          "e": "٨×١ إلى ٨×٥.",
          "d": 3
        },
        {
          "q": "Donne les six premiers multiples de 4.",
          "a": "4, 8, 12, 16, 20, 24",
          "o": [
            "4, 8, 12, 18, 20, 24",
            "4, 8, 12, 16, 20, 24",
            "4, 8, 14, 16, 20, 24",
            "4, 8, 12, 16, 20, 28"
          ],
          "e": "٤×١ إلى ٤×٦.",
          "d": 1
        },
        {
          "q": "Dans l'exercice « Multiples communs », écris les cinq premiers multiples de 6.",
          "a": "6, 12, 18, 24, 30",
          "o": [
            "6, 12, 18, 24, 30",
            "6, 10, 12, 18, 24",
            "6, 12, 16, 18, 24",
            "6, 12, 18, 24, 36"
          ],
          "e": "٦×١ إلى ٦×٥.",
          "d": 0
        },
        {
          "q": "Quel multiple est commun à 8, à 4 et à 6 dans les listes citées ?",
          "a": "24",
          "o": [
            "32",
            "24",
            "18",
            "16"
          ],
          "e": "٢٤ موجود في القوائم الثلاث.",
          "d": 1
        },
        {
          "q": "32 est-il un multiple de 4 ?",
          "a": "oui",
          "o": [
            "on ne peut pas savoir",
            "oui",
            "oui, et de 6 aussi",
            "non"
          ],
          "e": "٤ × ٨ = ٣٢.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 57 — Multiples communs de 3 et de 4",
      "questions": [
        {
          "q": "Donne les douze premiers multiples de 3.",
          "a": "3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36",
          "o": [
            "3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33",
            "3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36",
            "3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 36, 39",
            "3, 6, 9, 13, 15, 18, 21, 24, 27, 30, 33, 36"
          ],
          "e": "٣×١ إلى ٣×١٢.",
          "d": 1
        },
        {
          "q": "Donne les douze premiers multiples de 4.",
          "a": "4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48",
          "o": [
            "4, 8, 12, 18, 20, 24, 28, 32, 36, 40, 44, 48",
            "4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48",
            "4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52",
            "4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44"
          ],
          "e": "٤×١ إلى ٤×١٢.",
          "d": 1
        },
        {
          "q": "Quels sont les multiples communs de 3 et de 4 parmi les nombres cités ?",
          "a": "12, 24 et 36",
          "o": [
            "12, 24, 36 et 48",
            "12, 24 et 36",
            "12 et 24",
            "24 et 36"
          ],
          "e": "١٢ و٢٤ و٣٦ تقبل القسمة على ٣ و٤.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit multiple commun de 3 et de 4 ?",
          "a": "12",
          "o": [
            "24",
            "3",
            "36",
            "12"
          ],
          "e": "١٢ هو أصغر عدد يقبل القسمة على ٣ و٤.",
          "d": 3
        },
        {
          "q": "36 est-il un multiple de 4 ?",
          "a": "oui",
          "o": [
            "non",
            "oui",
            "on ne peut pas savoir",
            "oui, et de 10 aussi"
          ],
          "e": "٤ × ٩ = ٣٦.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 58 — Diagramme de Venn et morceaux de rail",
      "questions": [
        {
          "q": "Entoure les trois nombres qui ne sont PAS des multiples communs à 5 et 7.",
          "a": "14, 21 et 55",
          "o": [
            "35, 70 et 105",
            "14, 35 et 70",
            "14, 21 et 55",
            "21, 55 et 105"
          ],
          "e": "٣٥ و٧٠ و١٠٥ مضاعفات مشتركة، أما ١٤ و٢١ و٥٥ فلا.",
          "d": 2
        },
        {
          "q": "Entoure les trois nombres pour lesquels 24 et 32 sont des multiples communs.",
          "a": "2, 4 et 8",
          "o": [
            "4, 6 et 8",
            "3, 6 et 7",
            "2, 3 et 4",
            "2, 4 et 8"
          ],
          "e": "٢ و٤ و٨ تقسم ٢٤ و٣٢ معًا.",
          "d": 3
        },
        {
          "q": "Chaque morceau de rail mesure 12 cm. Quelle est la longueur des 5 premiers morceaux bout à bout ?",
          "a": "60 cm",
          "o": [
            "48 cm",
            "50 cm",
            "72 cm",
            "60 cm"
          ],
          "e": "١٢ × ٥ = ٦٠ سم.",
          "d": 3
        },
        {
          "q": "Pour la même distance de 60 cm avec des morceaux de 4 cm, combien de morceaux faut-il ?",
          "a": "15",
          "o": [
            "12",
            "15",
            "20",
            "16"
          ],
          "e": "٦٠ ÷ ٤ = ١٥ قطعة.",
          "d": 1
        },
        {
          "q": "Dans le diagramme de Venn des 12 premiers multiples de 3 et de 4, combien de multiples place-t-on dans l'intersection ?",
          "a": "3",
          "o": [
            "4",
            "5",
            "3",
            "2"
          ],
          "e": "١٢ و٢٤ و٣٦: ثلاثة أعداد.",
          "d": 2
        }
      ]
    },
    {
      "title": "Révisions — multiples",
      "questions": [
        {
          "q": "Quel est le quatrième multiple de 6 ?",
          "a": "24",
          "o": [
            "20",
            "24",
            "18",
            "30"
          ],
          "e": "٦ × ٤ = ٢٤.",
          "d": 1
        },
        {
          "q": "Quel est le septième multiple de 4 ?",
          "a": "28",
          "o": [
            "28",
            "32",
            "26",
            "24"
          ],
          "e": "٤ × ٧ = ٢٨.",
          "d": 0
        },
        {
          "q": "60 est un multiple de 12 et aussi de ...",
          "a": "10",
          "o": [
            "10",
            "8",
            "7",
            "9"
          ],
          "e": "١٢ × ٥ = ٦٠ و١٠ × ٦ = ٦٠.",
          "d": 0
        },
        {
          "q": "Combien de multiples de 9 trouve-t-on entre 1 et 54 ?",
          "a": "6",
          "o": [
            "6",
            "9",
            "5",
            "7"
          ],
          "e": "٩، ١٨، ٢٧، ٣٦، ٤٥، ٥٤: ستة.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit multiple commun de 6 et de 4 ?",
          "a": "12",
          "o": [
            "36",
            "12",
            "6",
            "24"
          ],
          "e": "١٢ يقبل القسمة على ٦ و٤، وهو الأصغر.",
          "d": 1
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-7",
  "title": "Plus petit commun multiple (P.P.C.M)",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس السابع «Plus petit commun multiple (P.P.C.M)» (صفحات ٥٩ إلى ٦١). أصغر مضاعف مشترك بين عددين هو أصغر عدد يقبل القسمة عليهما معًا، ونجده بمقارنة قوائم المضاعفات.",
  "sections": [
    {
      "icon": "📚",
      "h": "صفحة ٥٩ — Vérification du vocabulaire",
      "html": "<p>العدد المركّب له قواسم غير ١ ونفسه، والعدد الأولي قاسماه ١ ونفسه فقط، والـ facteur عدد نضربه في آخر لنحصل على produit.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٦٠ — Les neuf paires",
      "html": "<p>P.P.C.M: ٦ و٩ ← ١٨ &nbsp;|&nbsp; ٢ و٣ ← ٦ &nbsp;|&nbsp; ١٠ و٥ ← ١٠ &nbsp;|&nbsp; ٥ و١١ ← ٥٥ &nbsp;|&nbsp; ٣ و٨ ← ٢٤ &nbsp;|&nbsp; ٥ و٦ ← ٣٠.</p>"
    },
    {
      "icon": "🥙",
      "h": "صفحة ٦٠ — Le kefta et le aish baladi",
      "html": "<p>الكفتة في عبوات من ٣ والخبز البلدي في عبوات من ١٢: أول عدد مشترك هو ١٢، أي ٤ عبوات كفتة وعبوة خبز واحدة.</p>"
    },
    {
      "icon": "🚴",
      "h": "صفحة ٦١ — Hend et Jana",
      "html": "<p>هند تُكمل الدورة في ٦ دقائق وجانا في ٨ دقائق، فيلتقيان عند نقطة البداية بعد ٢٤ دقيقة.</p>"
    }
  ],
  "terms": [
    {
      "w": "le plus petit commun multiple (P.P.C.M)",
      "m": "أصغر مضاعف مشترك"
    },
    {
      "w": "un nombre composé",
      "m": "عدد مركّب"
    },
    {
      "w": "un nombre premier",
      "m": "عدد أولي"
    },
    {
      "w": "le produit",
      "m": "ناتج الضرب"
    },
    {
      "w": "un facteur",
      "m": "عامل"
    }
  ],
  "levels": [
    {
      "title": "Page 59 — Vérification du vocabulaire",
      "questions": [
        {
          "q": "Un ______ est un nombre qui a des diviseurs autres que 1 et lui-même.",
          "a": "nombre composé",
          "o": [
            "nombre premier",
            "facteur",
            "produit",
            "nombre composé"
          ],
          "e": "العدد المركّب له قواسم غير ١ ونفسه.",
          "d": 3
        },
        {
          "q": "Un ______ est un nombre multiplié par un autre pour obtenir un produit.",
          "a": "facteur",
          "o": [
            "multiple",
            "nombre composé",
            "facteur",
            "produit"
          ],
          "e": "العامل نضربه في عدد آخر لنحصل على الناتج.",
          "d": 2
        },
        {
          "q": "Compter par sauts est un moyen de trouver les ______ d'un nombre.",
          "a": "multiples",
          "o": [
            "multiples",
            "produits",
            "diviseurs",
            "facteurs"
          ],
          "e": "العدّ بالقفز يعطينا مضاعفات العدد.",
          "d": 0
        },
        {
          "q": "______ est un diviseur de tous les nombres.",
          "a": "un",
          "o": [
            "un",
            "deux",
            "zéro",
            "dix"
          ],
          "e": "العدد ١ يقسم كل الأعداد.",
          "d": 0
        },
        {
          "q": "Un ______ est un nombre dont les seuls diviseurs sont 1 et lui-même.",
          "a": "nombre premier",
          "o": [
            "multiple",
            "nombre composé",
            "nombre premier",
            "produit"
          ],
          "e": "العدد الأولي قاسماه ١ ونفسه فقط.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 60 — Les paires 6 et 9, 2 et 3, 10 et 5",
      "questions": [
        {
          "q": "Quel est le plus petit commun multiple de 6 et de 9 ?",
          "a": "18",
          "o": [
            "36",
            "18",
            "54",
            "12"
          ],
          "e": "مضاعفات ٦: ٦، ١٢، ١٨ ومضاعفات ٩: ٩، ١٨، فأصغر مشترك ١٨.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit commun multiple de 2 et de 3 ?",
          "a": "6",
          "o": [
            "3",
            "6",
            "12",
            "5"
          ],
          "e": "٦ أول عدد يظهر في القائمتين.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit commun multiple de 10 et de 5 ?",
          "a": "10",
          "o": [
            "20",
            "5",
            "10",
            "50"
          ],
          "e": "١٠ من مضاعفات ٥، فهو أصغر مشترك.",
          "d": 2
        },
        {
          "q": "Combien de multiples de 6 faut-il citer avant d'atteindre un multiple de 9 ?",
          "a": "3",
          "o": [
            "2",
            "4",
            "3",
            "9"
          ],
          "e": "٦، ١٢، ١٨: الثالث هو ١٨.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit commun multiple de 10 et de 2 ?",
          "a": "10",
          "o": [
            "10",
            "20",
            "2",
            "5"
          ],
          "e": "١٠ من مضاعفات ٢، فهو أصغر مشترك.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 60 — Les paires 5 et 11, 3 et 8, 5 et 6",
      "questions": [
        {
          "q": "Quel est le plus petit commun multiple de 5 et de 11 ?",
          "a": "55",
          "o": [
            "110",
            "55",
            "50",
            "16"
          ],
          "e": "٥ و١١ لا يشتركان في قاسم غير ١، فأصغر مضاعف مشترك ٥ × ١١ = ٥٥.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit commun multiple de 3 et de 8 ?",
          "a": "24",
          "o": [
            "24",
            "16",
            "48",
            "11"
          ],
          "e": "مضاعفات ٨: ٨، ١٦، ٢٤ وهو أول مضاعف للعدد ٣ أيضًا.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple de 5 et de 6 ?",
          "a": "30",
          "o": [
            "25",
            "11",
            "60",
            "30"
          ],
          "e": "٥ × ٦ = ٣٠، وهو أصغر مشترك.",
          "d": 3
        },
        {
          "q": "Quel est le plus petit commun multiple de 5 et de 10 ?",
          "a": "10",
          "o": [
            "50",
            "5",
            "10",
            "20"
          ],
          "e": "١٠ من مضاعفات ٥.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit commun multiple de 3 et de 6 ?",
          "a": "6",
          "o": [
            "18",
            "9",
            "12",
            "6"
          ],
          "e": "٦ من مضاعفات ٣.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 60 — Citer les multiples",
      "questions": [
        {
          "q": "Cite trois multiples de 6.",
          "a": "6, 12, 18",
          "o": [
            "6, 10, 12",
            "6, 12, 16",
            "6, 12, 18",
            "6, 18, 24"
          ],
          "e": "نضرب ٦ في ١، ٢، ٣.",
          "d": 2
        },
        {
          "q": "Cite trois multiples de 9.",
          "a": "9, 18, 27",
          "o": [
            "9, 18, 27",
            "9, 12, 18",
            "9, 27, 36",
            "9, 18, 24"
          ],
          "e": "٩×١، ٩×٢، ٩×٣.",
          "d": 0
        },
        {
          "q": "Cite trois multiples de 8.",
          "a": "8, 16, 24",
          "o": [
            "8, 16, 32",
            "8, 18, 24",
            "8, 12, 16",
            "8, 16, 24"
          ],
          "e": "٨×١، ٨×٢، ٨×٣.",
          "d": 3
        },
        {
          "q": "Cite trois multiples de 11.",
          "a": "11, 22, 33",
          "o": [
            "11, 22, 44",
            "11, 33, 44",
            "11, 22, 33",
            "11, 21, 22"
          ],
          "e": "١١×١، ١١×٢، ١١×٣.",
          "d": 2
        },
        {
          "q": "Cite trois multiples de 12.",
          "a": "12, 24, 36",
          "o": [
            "12, 24, 48",
            "12, 22, 24",
            "12, 36, 48",
            "12, 24, 36"
          ],
          "e": "١٢×١، ١٢×٢، ١٢×٣.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 60 — Le kefta et le aish baladi",
      "questions": [
        {
          "q": "Le kefta est vendu en paquets de 3 et le aish baladi en paquets de 12. Quel est le plus petit commun multiple de 3 et de 12 ?",
          "a": "12",
          "o": [
            "36",
            "24",
            "12",
            "3"
          ],
          "e": "١٢ من مضاعفات ٣، فهو أصغر مشترك.",
          "d": 2
        },
        {
          "q": "Pour avoir exactement 12 keftas, combien de paquets faut-il ?",
          "a": "4",
          "o": [
            "12",
            "6",
            "3",
            "4"
          ],
          "e": "١٢ ÷ ٣ = ٤ عبوات.",
          "d": 3
        },
        {
          "q": "Pour avoir exactement 12 aish baladi, combien de paquets faut-il ?",
          "a": "1",
          "o": [
            "1",
            "12",
            "2",
            "3"
          ],
          "e": "١٢ ÷ ١٢ = عبوة واحدة.",
          "d": 0
        },
        {
          "q": "Combien de keftas y a-t-il dans 5 paquets de 3 ?",
          "a": "15",
          "o": [
            "12",
            "15",
            "8",
            "18"
          ],
          "e": "٣ × ٥ = ١٥.",
          "d": 1
        },
        {
          "q": "Combien de aish baladi y a-t-il dans 3 paquets de 12 ?",
          "a": "36",
          "o": [
            "36",
            "48",
            "24",
            "30"
          ],
          "e": "١٢ × ٣ = ٣٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 61 — Hend et Jana à vélo",
      "questions": [
        {
          "q": "Hend fait un tour en 6 minutes et Jana en 8 minutes. Après combien de minutes se rejoignent-elles au point de départ ?",
          "a": "24 minutes",
          "o": [
            "24 minutes",
            "14 minutes",
            "48 minutes",
            "16 minutes"
          ],
          "e": "أصغر مضاعف مشترك بين ٦ و٨ هو ٢٤.",
          "d": 0
        },
        {
          "q": "Combien de tours Hend a-t-elle faits en 24 minutes ?",
          "a": "4",
          "o": [
            "8",
            "4",
            "3",
            "6"
          ],
          "e": "٢٤ ÷ ٦ = ٤ دورات.",
          "d": 1
        },
        {
          "q": "Combien de tours Jana a-t-elle faits en 24 minutes ?",
          "a": "3",
          "o": [
            "3",
            "2",
            "4",
            "6"
          ],
          "e": "٢٤ ÷ ٨ = ٣ دورات.",
          "d": 0
        },
        {
          "q": "Quels sont les trois premiers temps de passage de Hend ?",
          "a": "6, 12 et 18 minutes",
          "o": [
            "8, 16 et 24 minutes",
            "6, 12 et 18 minutes",
            "6, 12 et 24 minutes",
            "6, 8 et 10 minutes"
          ],
          "e": "مضاعفات ٦.",
          "d": 1
        },
        {
          "q": "Quels sont les trois premiers temps de passage de Jana ?",
          "a": "8, 16 et 24 minutes",
          "o": [
            "8, 16 et 32 minutes",
            "6, 12 et 18 minutes",
            "8, 12 et 16 minutes",
            "8, 16 et 24 minutes"
          ],
          "e": "مضاعفات ٨.",
          "d": 3
        }
      ]
    },
    {
      "title": "P.P.C.M — entraînement (1)",
      "questions": [
        {
          "q": "Quel est le plus petit commun multiple de 2 et de 5 ?",
          "a": "10",
          "o": [
            "5",
            "20",
            "10",
            "7"
          ],
          "e": "١٠ أول عدد مشترك.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit commun multiple de 4 et de 6 ?",
          "a": "12",
          "o": [
            "24",
            "12",
            "18",
            "10"
          ],
          "e": "مضاعفات ٤: ٤، ٨، ١٢ ومضاعفات ٦: ٦، ١٢.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit commun multiple de 3 et de 4 ?",
          "a": "12",
          "o": [
            "6",
            "12",
            "7",
            "24"
          ],
          "e": "١٢ أول مضاعف مشترك.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit commun multiple de 6 et de 8 ?",
          "a": "24",
          "o": [
            "48",
            "18",
            "24",
            "14"
          ],
          "e": "٦، ١٢، ١٨، ٢٤ و٨، ١٦، ٢٤.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit commun multiple de 4 et de 5 ?",
          "a": "20",
          "o": [
            "20",
            "10",
            "40",
            "9"
          ],
          "e": "٢٠ أول مضاعف مشترك بين ٤ و٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "P.P.C.M — entraînement (2)",
      "questions": [
        {
          "q": "Quel est le plus petit commun multiple de 9 et de 12 ?",
          "a": "36",
          "o": [
            "24",
            "36",
            "108",
            "21"
          ],
          "e": "٩، ١٨، ٢٧، ٣٦ و١٢، ٢٤، ٣٦.",
          "d": 1
        },
        {
          "q": "Quel est le plus petit commun multiple de 4 et de 10 ?",
          "a": "20",
          "o": [
            "40",
            "14",
            "20",
            "10"
          ],
          "e": "مضاعفات ٤: ٤، ٨، ١٢، ١٦، ٢٠.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit commun multiple de 6 et de 10 ?",
          "a": "30",
          "o": [
            "16",
            "60",
            "20",
            "30"
          ],
          "e": "٦، ١٢، ١٨، ٢٤، ٣٠ و١٠، ٢٠، ٣٠.",
          "d": 3
        },
        {
          "q": "Quel est le plus petit commun multiple de 8 et de 12 ?",
          "a": "24",
          "o": [
            "36",
            "48",
            "20",
            "24"
          ],
          "e": "٨، ١٦، ٢٤ و١٢، ٢٤.",
          "d": 3
        },
        {
          "q": "Quel est le plus petit commun multiple de 2 et de 9 ?",
          "a": "18",
          "o": [
            "9",
            "11",
            "36",
            "18"
          ],
          "e": "١٨ أول مضاعف مشترك.",
          "d": 3
        }
      ]
    },
    {
      "title": "Comprendre le P.P.C.M",
      "questions": [
        {
          "q": "Le plus petit commun multiple de deux nombres est toujours ...",
          "a": "un multiple de chacun des deux nombres",
          "o": [
            "plus petit que les deux nombres",
            "un multiple de chacun des deux nombres",
            "le produit des deux nombres",
            "un diviseur de chacun des deux nombres"
          ],
          "e": "P.P.C.M يقبل القسمة على العددين معًا.",
          "d": 1
        },
        {
          "q": "Le plus petit commun multiple de 5 et de 11 est 55. Que remarque-t-on ?",
          "a": "55 = 5 × 11",
          "o": [
            "55 = 5 × 11",
            "55 = 5 + 11",
            "55 = 5 × 5",
            "55 = 11 − 5"
          ],
          "e": "عندما لا يشترك العددان في قاسم غير ١ يكون المضاعف المشترك هو حاصل ضربهما.",
          "d": 0
        },
        {
          "q": "Quel est le plus petit commun multiple de 3 et de 9 ?",
          "a": "9",
          "o": [
            "12",
            "9",
            "3",
            "27"
          ],
          "e": "٩ من مضاعفات ٣.",
          "d": 1
        },
        {
          "q": "Le plus petit commun multiple de 6 et de 8 est 24. Combien de fois 8 trouve-t-on dans 24 ?",
          "a": "3",
          "o": [
            "3",
            "2",
            "6",
            "4"
          ],
          "e": "٢٤ ÷ ٨ = ٣.",
          "d": 0
        },
        {
          "q": "Le plus petit commun multiple de 4 et de 6 est 12. Combien de fois 4 trouve-t-on dans 12 ?",
          "a": "3",
          "o": [
            "2",
            "6",
            "3",
            "4"
          ],
          "e": "١٢ ÷ ٤ = ٣.",
          "d": 2
        }
      ]
    },
    {
      "title": "Révisions — P.P.C.M et multiples",
      "questions": [
        {
          "q": "Trouve le P.P.C.M de 6 et de 9.",
          "a": "18",
          "o": [
            "15",
            "27",
            "54",
            "18"
          ],
          "e": "١٨ أول مضاعف مشترك بين ٦ و٩.",
          "d": 3
        },
        {
          "q": "Trouve le P.P.C.M de 5 et de 6.",
          "a": "30",
          "o": [
            "11",
            "30",
            "25",
            "60"
          ],
          "e": "٥ × ٦ = ٣٠.",
          "d": 1
        },
        {
          "q": "Trouve le P.P.C.M de 3 et de 8.",
          "a": "24",
          "o": [
            "24",
            "32",
            "11",
            "16"
          ],
          "e": "٨، ١٦، ٢٤ وهو أول مضاعف للعدد ٣.",
          "d": 0
        },
        {
          "q": "Trouve le P.P.C.M de 10 et de 5.",
          "a": "10",
          "o": [
            "15",
            "10",
            "50",
            "20"
          ],
          "e": "١٠ من مضاعفات ٥.",
          "d": 1
        },
        {
          "q": "Trouve le P.P.C.M de 5 et de 11.",
          "a": "55",
          "o": [
            "50",
            "110",
            "16",
            "55"
          ],
          "e": "٥ × ١١ = ٥٥.",
          "d": 3
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p5-mfr-2-8",
  "title": "Facteurs et multiples",
  "lang": "fr",
  "intro": "الوحدة الثانية — الدرس الثامن «Facteurs et multiples» (صفحات ٦٢ و٦٣). العوامل (facteurs) نقسم بها، والمضاعفات (multiples) نضرب فيها. أكبر قاسم مشترك P.G.C.D للتوزيع والتقطيع، وأصغر مضاعف مشترك P.P.C.M للقاء من جديد.",
  "sections": [
    {
      "icon": "🥾",
      "h": "صفحة ٦٢ — Sentier du Sinaï",
      "html": "<p>محمد يتمشّى كل ٧ أيام ويرفع الأثقال كل ٤ أيام: يلتقي النشاطان بعد ٢٨ يومًا لأن ٢٨ = ٧ × ٤.</p>"
    },
    {
      "icon": "🔁",
      "h": "صفحة ٦٢ — 12 et 8",
      "html": "<p>القواسم المشتركة بين ١٢ و٨: ١، ٢، ٤. وأصغر مضاعف مشترك ٢٤، وأكبر قاسم مشترك ٤.</p>"
    },
    {
      "icon": "✂️",
      "h": "صفحة ٦٣ — P.G.C.D ou P.P.C.M ?",
      "html": "<p>التقطيع إلى قطع متساوية أكبر ما يمكن ← P.G.C.D. واللقاء بعد فترة ← P.P.C.M.</p>"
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
      "w": "le P.G.C.D",
      "m": "أكبر قاسم مشترك"
    },
    {
      "w": "le P.P.C.M",
      "m": "أصغر مضاعف مشترك"
    },
    {
      "w": "le même nombre",
      "m": "العدد نفسه"
    }
  ],
  "levels": [
    {
      "title": "Page 62 — Sentier du Sinaï",
      "questions": [
        {
          "q": "Mohamed fait de la randonnée tous les 7 jours et soulève des poids tous les 4 jours. Il a fait les deux aujourd'hui. Dans combien de jours fera-t-il les deux ensemble ?",
          "a": "28 jours",
          "o": [
            "11 jours",
            "28 jours",
            "14 jours",
            "24 jours"
          ],
          "e": "أصغر مضاعف مشترك بين ٧ و٤ هو ٢٨.",
          "d": 1
        },
        {
          "q": "Combien de séances de randonnée Mohamed fait-il en 28 jours ?",
          "a": "4",
          "o": [
            "3",
            "4",
            "5",
            "7"
          ],
          "e": "٢٨ ÷ ٧ = ٤.",
          "d": 1
        },
        {
          "q": "Combien de séances de poids fait-il en 28 jours ?",
          "a": "7",
          "o": [
            "8",
            "7",
            "4",
            "6"
          ],
          "e": "٢٨ ÷ ٤ = ٧.",
          "d": 1
        },
        {
          "q": "Quel est le plus grand commun facteur de 7 et de 4 ?",
          "a": "1",
          "o": [
            "7",
            "4",
            "1",
            "28"
          ],
          "e": "٧ و٤ لا يشتركان في قاسم غير ١.",
          "d": 2
        },
        {
          "q": "Quel est le plus petit commun multiple de 7 et de 4 ?",
          "a": "28",
          "o": [
            "28",
            "21",
            "14",
            "11"
          ],
          "e": "٧ × ٤ = ٢٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 62 — Les nombres 12 et 8",
      "questions": [
        {
          "q": "Quels sont les deux diviseurs communs à 12 et à 8 autres que 1 ?",
          "a": "2 et 4",
          "o": [
            "2 et 6",
            "3 et 4",
            "2 et 4",
            "4 et 8"
          ],
          "e": "قواسم ١٢: ١، ٢، ٣، ٤، ٦، ١٢ وقواسم ٨: ١، ٢، ٤، ٨.",
          "d": 2
        },
        {
          "q": "Quels sont deux multiples communs à 12 et à 8 ?",
          "a": "24 et 48",
          "o": [
            "24 et 48",
            "16 et 32",
            "12 et 24",
            "36 et 48"
          ],
          "e": "مضاعفات ٨: ٨، ١٦، ٢٤، ٣٢، ٤٠، ٤٨ ومضاعفات ١٢: ١٢، ٢٤، ٣٦، ٤٨.",
          "d": 0
        },
        {
          "q": "Quel est le P.P.C.M de 12 et de 8 ?",
          "a": "24",
          "o": [
            "48",
            "16",
            "24",
            "12"
          ],
          "e": "٢٤ أول مضاعف مشترك.",
          "d": 2
        },
        {
          "q": "Quel est le P.G.C.D de 12 et de 8 ?",
          "a": "4",
          "o": [
            "4",
            "2",
            "24",
            "8"
          ],
          "e": "٤ أكبر قاسم مشترك بينهما.",
          "d": 0
        },
        {
          "q": "Combien de diviseurs communs ont 12 et 8 ?",
          "a": "3",
          "o": [
            "3",
            "5",
            "2",
            "4"
          ],
          "e": "١، ٢، ٤: ثلاثة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 62 — Les paires 12 et 10, 9 et 5",
      "questions": [
        {
          "q": "Quel est le P.G.C.D de 12 et de 10 ?",
          "a": "2",
          "o": [
            "2",
            "6",
            "1",
            "4"
          ],
          "e": "١٢ = ٢×٢×٣ و١٠ = ٢×٥، المشترك ٢.",
          "d": 0
        },
        {
          "q": "Quel est le P.P.C.M de 12 et de 10 ?",
          "a": "60",
          "o": [
            "120",
            "22",
            "30",
            "60"
          ],
          "e": "١٢ = ٢×٢×٣ و١٠ = ٢×٥، فأصغر مضاعف مشترك ٢×٢×٣×٥ = ٦٠.",
          "d": 3
        },
        {
          "q": "Quel est le P.G.C.D de 9 et de 5 ?",
          "a": "1",
          "o": [
            "3",
            "45",
            "5",
            "1"
          ],
          "e": "٩ و٥ لا يشتركان في قاسم غير ١.",
          "d": 3
        },
        {
          "q": "Quel est le P.P.C.M de 9 et de 5 ?",
          "a": "45",
          "o": [
            "45",
            "25",
            "90",
            "14"
          ],
          "e": "٩ × ٥ = ٤٥.",
          "d": 0
        },
        {
          "q": "Les nombres 9 et 5 ont-ils un diviseur commun autre que 1 ?",
          "a": "non",
          "o": [
            "oui, 3",
            "oui, 5",
            "non",
            "oui, 9"
          ],
          "e": "لا قاسم مشترك بينهما غير ١.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 62 — Les paires 11 et 2, 8 et 4, 9 et 12",
      "questions": [
        {
          "q": "Quel est le P.G.C.D de 11 et de 2 ?",
          "a": "1",
          "o": [
            "11",
            "1",
            "2",
            "22"
          ],
          "e": "١١ عدد أولي و٢ لا يقسمه.",
          "d": 1
        },
        {
          "q": "Quel est le P.P.C.M de 11 et de 2 ?",
          "a": "22",
          "o": [
            "44",
            "22",
            "11",
            "13"
          ],
          "e": "١١ × ٢ = ٢٢.",
          "d": 1
        },
        {
          "q": "Quel est le P.G.C.D de 8 et de 4 ?",
          "a": "4",
          "o": [
            "1",
            "8",
            "4",
            "2"
          ],
          "e": "٤ يقسم ٨ و٤، وهو الأكبر.",
          "d": 2
        },
        {
          "q": "Quel est le P.P.C.M de 8 et de 4 ?",
          "a": "8",
          "o": [
            "8",
            "4",
            "16",
            "32"
          ],
          "e": "٨ من مضاعفات ٤.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 9 et de 12 ?",
          "a": "3",
          "o": [
            "6",
            "9",
            "1",
            "3"
          ],
          "e": "٩ = ٣×٣ و١٢ = ٣×٤، المشترك ٣.",
          "d": 3
        }
      ]
    },
    {
      "title": "Page 63 — Les bandes de tissu d'Omnia",
      "questions": [
        {
          "q": "Omnia coupe deux bandes de 35 cm et 75 cm en bandes de largeur égale, aussi large que possible. Faut-il chercher le P.G.C.D ou le P.P.C.M ?",
          "a": "le P.G.C.D",
          "o": [
            "le produit des deux",
            "la somme des deux",
            "le P.P.C.M",
            "le P.G.C.D"
          ],
          "e": "التقطيع إلى قطع متساوية أكبر ما يمكن يحتاج أكبر قاسم مشترك.",
          "d": 3
        },
        {
          "q": "Quelle doit être la largeur de chaque bande ?",
          "a": "5 cm",
          "o": [
            "7 cm",
            "5 cm",
            "25 cm",
            "15 cm"
          ],
          "e": "PGCD(٣٥, ٧٥) = ٥.",
          "d": 1
        },
        {
          "q": "Combien de bandes obtient-on dans les 35 cm ?",
          "a": "7",
          "o": [
            "8",
            "5",
            "6",
            "7"
          ],
          "e": "٣٥ ÷ ٥ = ٧.",
          "d": 3
        },
        {
          "q": "Combien de bandes obtient-on dans les 75 cm ?",
          "a": "15",
          "o": [
            "12",
            "10",
            "25",
            "15"
          ],
          "e": "٧٥ ÷ ٥ = ١٥.",
          "d": 3
        },
        {
          "q": "Quel est le P.G.C.D de 35 et de 75 ?",
          "a": "5",
          "o": [
            "25",
            "15",
            "5",
            "7"
          ],
          "e": "٣٥ = ٥×٧ و٧٥ = ٣×٥×٥، المشترك ٥.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 63 — Omar et Rana s'entraînent",
      "questions": [
        {
          "q": "Omar s'entraîne tous les 12 jours et Rana tous les 8 jours. Ils s'entraînent ensemble aujourd'hui. Dans combien de jours recommenceront-ils ensemble ?",
          "a": "24 jours",
          "o": [
            "12 jours",
            "24 jours",
            "48 jours",
            "20 jours"
          ],
          "e": "P.P.C.M(١٢, ٨) = ٢٤.",
          "d": 1
        },
        {
          "q": "Faut-il chercher le P.G.C.D ou le P.P.C.M pour ce problème ?",
          "a": "le P.P.C.M",
          "o": [
            "le produit des deux nombres",
            "la différence des deux nombres",
            "le P.P.C.M",
            "le P.G.C.D"
          ],
          "e": "اللقاء من جديد يحتاج أصغر مضاعف مشترك.",
          "d": 2
        },
        {
          "q": "Combien de séances Omar fait-il en 24 jours ?",
          "a": "2",
          "o": [
            "3",
            "4",
            "1",
            "2"
          ],
          "e": "٢٤ ÷ ١٢ = ٢.",
          "d": 3
        },
        {
          "q": "Combien de séances Rana fait-elle en 24 jours ?",
          "a": "3",
          "o": [
            "2",
            "4",
            "6",
            "3"
          ],
          "e": "٢٤ ÷ ٨ = ٣.",
          "d": 3
        },
        {
          "q": "Quel est le plus petit multiple commun à 12 et à 8 ?",
          "a": "24",
          "o": [
            "48",
            "24",
            "16",
            "20"
          ],
          "e": "٢٤ أول مضاعف مشترك.",
          "d": 1
        }
      ]
    },
    {
      "title": "Page 63 — Les crayons et les gommes de Menna",
      "questions": [
        {
          "q": "Les crayons sont vendus en boîtes de 8 et les gommes en boîtes de 10. Menna veut le même nombre de crayons et de gommes. Quel est le plus petit nombre de crayons à acheter ?",
          "a": "40",
          "o": [
            "80",
            "40",
            "20",
            "18"
          ],
          "e": "P.P.C.M(٨, ١٠) = ٤٠.",
          "d": 1
        },
        {
          "q": "Combien de boîtes de crayons Menna achète-t-elle pour 40 crayons ?",
          "a": "5",
          "o": [
            "4",
            "8",
            "10",
            "5"
          ],
          "e": "٤٠ ÷ ٨ = ٥.",
          "d": 3
        },
        {
          "q": "Combien de boîtes de gommes achète-t-elle pour 40 gommes ?",
          "a": "4",
          "o": [
            "10",
            "5",
            "8",
            "4"
          ],
          "e": "٤٠ ÷ ١٠ = ٤.",
          "d": 3
        },
        {
          "q": "Quel est le P.P.C.M de 8 et de 10 ?",
          "a": "40",
          "o": [
            "18",
            "40",
            "20",
            "80"
          ],
          "e": "٤٠ أول مضاعف مشترك.",
          "d": 1
        },
        {
          "q": "Quel est le P.G.C.D de 8 et de 10 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "4",
            "5"
          ],
          "e": "٢ هو القاسم المشترك الأكبر.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 63 — Les sacs à goûter de Nour",
      "questions": [
        {
          "q": "Nour a 6 oranges et 12 fruits secs. Elle veut des sacs également remplis sans reste. Quel est le plus grand nombre de sacs ?",
          "a": "6",
          "o": [
            "6",
            "12",
            "3",
            "2"
          ],
          "e": "PGCD(٦, ١٢) = ٦.",
          "d": 0
        },
        {
          "q": "Faut-il chercher le P.G.C.D ou le P.P.C.M pour partager sans reste ?",
          "a": "le P.G.C.D",
          "o": [
            "le produit",
            "le P.G.C.D",
            "la somme",
            "le P.P.C.M"
          ],
          "e": "التوزيع دون باقٍ يحتاج أكبر قاسم مشترك.",
          "d": 1
        },
        {
          "q": "Avec 6 sacs, combien d'oranges dans chaque sac ?",
          "a": "1",
          "o": [
            "6",
            "3",
            "1",
            "2"
          ],
          "e": "٦ ÷ ٦ = ١.",
          "d": 2
        },
        {
          "q": "Avec 6 sacs, combien de fruits secs dans chaque sac ?",
          "a": "2",
          "o": [
            "2",
            "6",
            "1",
            "3"
          ],
          "e": "١٢ ÷ ٦ = ٢.",
          "d": 0
        },
        {
          "q": "Quel est le P.G.C.D de 6 et de 12 ?",
          "a": "6",
          "o": [
            "3",
            "12",
            "6",
            "2"
          ],
          "e": "٦ يقسم ٦ و١٢، وهو الأكبر.",
          "d": 2
        }
      ]
    },
    {
      "title": "Page 63 — P.G.C.D ou P.P.C.M ?",
      "questions": [
        {
          "q": "Partager 35 cm et 75 cm en bandes égales les plus larges possible : on cherche ...",
          "a": "le P.G.C.D",
          "o": [
            "le P.G.C.D",
            "le double du plus grand",
            "le P.P.C.M",
            "la moitié du plus petit"
          ],
          "e": "التقطيع المتساوي الأكبر ← P.G.C.D.",
          "d": 0
        },
        {
          "q": "Deux activités qui reviennent tous les 12 et tous les 8 jours : on cherche ...",
          "a": "le P.P.C.M",
          "o": [
            "le P.P.C.M",
            "la différence",
            "la somme",
            "le P.G.C.D"
          ],
          "e": "اللقاء من جديد ← P.P.C.M.",
          "d": 0
        },
        {
          "q": "Des boîtes de 8 et de 10 pour avoir le même nombre : on cherche ...",
          "a": "le P.P.C.M",
          "o": [
            "la moitié",
            "le P.P.C.M",
            "le P.G.C.D",
            "le produit des boîtes"
          ],
          "e": "العدد نفسه من الصنفين ← P.P.C.M.",
          "d": 1
        },
        {
          "q": "Partager 6 oranges et 12 fruits secs sans reste : on cherche ...",
          "a": "le P.G.C.D",
          "o": [
            "le produit",
            "la différence",
            "le P.G.C.D",
            "le P.P.C.M"
          ],
          "e": "التوزيع دون باقٍ ← P.G.C.D.",
          "d": 2
        },
        {
          "q": "Le P.G.C.D de deux nombres est toujours ...",
          "a": "plus petit que le P.P.C.M",
          "o": [
            "plus petit que le P.P.C.M",
            "plus grand que le P.P.C.M",
            "égal au produit des deux nombres",
            "égal au P.P.C.M"
          ],
          "e": "أكبر قاسم مشترك أصغر من أصغر مضاعف مشترك (إلا في حالة تساوي العددين).",
          "d": 0
        }
      ]
    },
    {
      "title": "Révisions — facteurs et multiples",
      "questions": [
        {
          "q": "Trouve le P.G.C.D de 12 et de 10.",
          "a": "2",
          "o": [
            "6",
            "10",
            "4",
            "2"
          ],
          "e": "١٢ = ٢×٢×٣ و١٠ = ٢×٥.",
          "d": 3
        },
        {
          "q": "Trouve le P.P.C.M de 9 et de 12.",
          "a": "36",
          "o": [
            "24",
            "108",
            "21",
            "36"
          ],
          "e": "٣٦ أول مضاعف مشترك بين ٩ و١٢.",
          "d": 3
        },
        {
          "q": "Trouve le P.G.C.D de 35 et de 75.",
          "a": "5",
          "o": [
            "15",
            "35",
            "5",
            "7"
          ],
          "e": "٥ أكبر قاسم مشترك.",
          "d": 2
        },
        {
          "q": "Trouve le P.P.C.M de 8 et de 10.",
          "a": "40",
          "o": [
            "80",
            "18",
            "40",
            "20"
          ],
          "e": "٤٠ أول مضاعف مشترك.",
          "d": 2
        },
        {
          "q": "Trouve le P.G.C.D de 9 et de 12.",
          "a": "3",
          "o": [
            "6",
            "3",
            "1",
            "9"
          ],
          "e": "٩ = ٣×٣ و١٢ = ٣×٤.",
          "d": 1
        }
      ]
    }
  ]
}
);

