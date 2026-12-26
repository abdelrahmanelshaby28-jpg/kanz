/* Kanz — 4ème primaire — Mathématiques (français) — Terme 1 — p4-mfr-u5.js
   Source : Math_FR_P4_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 68-82.
   Unité 5 : La multiplication en tant que relation — leçons 1 à 7.
   10 niveaux x 5 questions = 50 questions par leçon. */

registerLesson(
{
  "id": "p4-mfr-5-1",
  "title": "Comparaison des nombres en utilisant la multiplication",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة «La multiplication en tant que relation» — الدرس الأول «Comparaison des nombres en utilisant la multiplication» (صفحتان ٦٩ و٧٠). نتعلّم كيف نقارن عددين بالمقارنة الضربية: كم مرة يحتوي العدد الكبير العدد الصغير، ونكتبها في صورة ضرب.",
  "sections": [
    {
      "icon": "🔷",
      "h": "صفحة ٦٩ — Accès « Les ceintures de sécurité » : فكرة المقارنة الضربية",
      "html": "<p>نشاط تمهيدي يقوده المعلّم بأشرطة ورقية (حزام الأمان): الطول الكبير يُقاس بعدد مرات الطول الصغير.</p><p>المقارنة الضربية تعني: كم مرة يأتي العدد الصغير داخل العدد الكبير. مثال: ١٠ و٢ ← ١٠ ÷ ٢ = ٥، أي إن ١٠ هو <b>٥ أضعاف</b> ٢.</p>"
    },
    {
      "icon": "📊",
      "h": "صفحة ٦٩ — Construis « Visualiser le multiplicatif — Comparaison avec les diagrammes »",
      "html": "<p>بالمخططات: ١٠ و٢ ← ٥ مرات (١٠ ÷ ٢ = ٥).</p><p>١٢ و٣ ← ٤ مرات (١٢ ÷ ٣ = ٤).</p><p>١٨ و٦ ← ٣ مرات (١٨ ÷ ٦ = ٣).</p><p>في كل مرة نكتب النتيجة في صورة ضرب للتحقق: ٥ × ٢ = ١٠، ٤ × ٣ = ١٢، ٣ × ٦ = ١٨.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٧٠ — « Comparaison multiplicative avec des nombres »",
      "html": "<p>أعداد أكبر: ١٥ و٣ ← ٥ مرات.</p><p>٢٨ و٧ ← ٤ مرات.</p><p>٢٧ و٩ ← ٣ مرات.</p><p>الطريقة نفسها: نقسم الكبير على الصغير، ثم نتحقق بالضرب.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٧٠ — Fais les liens « Écrire sur les mathématiques »",
      "html": "<p>سؤالان مفتوحان عن أحزمة الأمان يكتب فيهما التلميذ رأيه (لم يُبنَ عليهما سؤال هنا لأنهما رأي لا إجابة رقمية).</p>"
    }
  ],
  "terms": [
    {
      "w": "une comparaison",
      "m": "مقارنة"
    },
    {
      "w": "le chiffre",
      "m": "العدد / الرقم"
    },
    {
      "w": "la multiplication",
      "m": "الضرب"
    },
    {
      "w": "un diagramme",
      "m": "مخطط"
    },
    {
      "w": "une équation",
      "m": "معادلة"
    },
    {
      "w": "un facteur",
      "m": "عامل (أحد المضروبين)"
    },
    {
      "w": "le produit",
      "m": "ناتج الضرب"
    },
    {
      "w": "fois",
      "m": "مرة / ضعف"
    },
    {
      "w": "plus grand que",
      "m": "أكبر من"
    },
    {
      "w": "combien de fois",
      "m": "كم مرة"
    }
  ],
  "levels": [
    {
      "title": "Page 69 — Accès : comparer 10 et 2, 12 et 3, 18 et 6",
      "questions": [
        {
          "q": "Dans l'activité de la page 69, 10 est combien de fois le chiffre 2 ?",
          "a": "5 fois",
          "o": [
            "5 fois",
            "2 fois",
            "4 fois",
            "10 fois"
          ],
          "e": "١٠ ÷ ٢ = ٥، إذن ١٠ هو ٥ أضعاف ٢.",
          "d": 0
        },
        {
          "q": "Dans l'activité de la page 69, 12 est combien de fois le chiffre 3 ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "3 fois",
            "6 fois",
            "9 fois"
          ],
          "e": "١٢ ÷ ٣ = ٤، إذن ١٢ هو ٤ أضعاف ٣.",
          "d": 0
        },
        {
          "q": "Dans l'activité de la page 69, 18 est combien de fois le chiffre 6 ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "6 fois",
            "2 fois",
            "12 fois"
          ],
          "e": "١٨ ÷ ٦ = ٣، إذن ١٨ هو ٣ أضعاف ٦.",
          "d": 0
        },
        {
          "q": "Quelle multiplication vérifie la comparaison de 10 et de 2 ?",
          "a": "5 × 2 = 10",
          "o": [
            "5 × 2 = 10",
            "2 × 2 = 10",
            "10 × 2 = 20",
            "5 × 5 = 10"
          ],
          "e": "٥ × ٢ = ١٠، وهي تتحقق من أن ١٠ خمسة أضعاف ٢.",
          "d": 0
        },
        {
          "q": "Quelle multiplication vérifie la comparaison de 18 et de 6 ?",
          "a": "3 × 6 = 18",
          "o": [
            "3 × 6 = 18",
            "6 × 6 = 18",
            "2 × 6 = 18",
            "3 × 3 = 18"
          ],
          "e": "٣ × ٦ = ١٨، إذن ١٨ ثلاثة أضعاف ٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 70 — Comparaison multiplicative avec des nombres : 15 et 3, 28 et 7, 27 et 9",
      "questions": [
        {
          "q": "Dans l'exercice de la page 70, 15 est combien de fois 3 ?",
          "a": "5 fois",
          "o": [
            "5 fois",
            "3 fois",
            "12 fois",
            "6 fois"
          ],
          "e": "١٥ ÷ ٣ = ٥، إذن ١٥ خمسة أضعاف ٣.",
          "d": 0
        },
        {
          "q": "Dans l'exercice de la page 70, 28 est combien de fois 7 ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "7 fois",
            "3 fois",
            "21 fois"
          ],
          "e": "٢٨ ÷ ٧ = ٤، إذن ٢٨ أربعة أضعاف ٧.",
          "d": 0
        },
        {
          "q": "Dans l'exercice de la page 70, 27 est combien de fois 9 ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "9 fois",
            "2 fois",
            "18 fois"
          ],
          "e": "٢٧ ÷ ٩ = ٣، إذن ٢٧ ثلاثة أضعاف ٩.",
          "d": 0
        },
        {
          "q": "Quelle équation montre que 28 est 4 fois 7 ?",
          "a": "4 × 7 = 28",
          "o": [
            "4 × 7 = 28",
            "7 × 7 = 28",
            "3 × 7 = 28",
            "4 × 4 = 28"
          ],
          "e": "٤ × ٧ = ٢٨، فهي تثبت أن ٢٨ أربعة أضعاف ٧.",
          "d": 0
        },
        {
          "q": "Quelle équation montre que 27 est 3 fois 9 ?",
          "a": "3 × 9 = 27",
          "o": [
            "3 × 9 = 27",
            "9 × 9 = 27",
            "2 × 9 = 27",
            "3 × 3 = 27"
          ],
          "e": "٣ × ٩ = ٢٧، فهي تثبت أن ٢٧ ثلاثة أضعاف ٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Comparer avec les tables : « N est combien de fois plus que ... »",
      "questions": [
        {
          "q": "20 est combien de fois plus que 5 ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "5 fois",
            "2 fois",
            "15 fois"
          ],
          "e": "٢٠ ÷ ٥ = ٤، إذن ٢٠ أربعة أضعاف ٥.",
          "d": 0
        },
        {
          "q": "30 est combien de fois plus que 6 ?",
          "a": "5 fois",
          "o": [
            "5 fois",
            "6 fois",
            "3 fois",
            "24 fois"
          ],
          "e": "٣٠ ÷ ٦ = ٥، إذن ٣٠ خمسة أضعاف ٦.",
          "d": 0
        },
        {
          "q": "24 est combien de fois plus que 8 ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "8 fois",
            "4 fois",
            "16 fois"
          ],
          "e": "٢٤ ÷ ٨ = ٣، إذن ٢٤ ثلاثة أضعاف ٨.",
          "d": 0
        },
        {
          "q": "16 est combien de fois plus que 4 ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "3 fois",
            "2 fois",
            "12 fois"
          ],
          "e": "١٦ ÷ ٤ = ٤، إذن ١٦ أربعة أضعاف ٤.",
          "d": 0
        },
        {
          "q": "45 est combien de fois plus que 9 ?",
          "a": "5 fois",
          "o": [
            "5 fois",
            "9 fois",
            "4 fois",
            "36 fois"
          ],
          "e": "٤٥ ÷ ٩ = ٥، إذن ٤٥ خمسة أضعاف ٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Trouver le petit nombre quand le grand nombre et la comparaison sont donnés",
      "questions": [
        {
          "q": "20 est 4 fois plus grand que quel nombre ?",
          "a": "5",
          "o": [
            "5",
            "4",
            "16",
            "80"
          ],
          "e": "٤ × ٥ = ٢٠، إذن العدد هو ٥.",
          "d": 0
        },
        {
          "q": "21 est 3 fois plus grand que quel nombre ?",
          "a": "7",
          "o": [
            "7",
            "3",
            "18",
            "63"
          ],
          "e": "٣ × ٧ = ٢١، إذن العدد هو ٧.",
          "d": 0
        },
        {
          "q": "40 est 5 fois plus grand que quel nombre ?",
          "a": "8",
          "o": [
            "8",
            "5",
            "35",
            "200"
          ],
          "e": "٥ × ٨ = ٤٠، إذن العدد هو ٨.",
          "d": 0
        },
        {
          "q": "36 est 4 fois plus grand que quel nombre ?",
          "a": "9",
          "o": [
            "9",
            "4",
            "32",
            "144"
          ],
          "e": "٤ × ٩ = ٣٦، إذن العدد هو ٩.",
          "d": 0
        },
        {
          "q": "14 est 2 fois plus grand que quel nombre ?",
          "a": "7",
          "o": [
            "7",
            "2",
            "12",
            "28"
          ],
          "e": "٢ × ٧ = ١٤، إذن العدد هو ٧.",
          "d": 0
        }
      ]
    },
    {
      "title": "Trouver le grand nombre : « ... est N fois plus petit que ... »",
      "questions": [
        {
          "q": "6 est 3 fois plus petit que quel nombre ?",
          "a": "18",
          "o": [
            "18",
            "9",
            "3",
            "2"
          ],
          "e": "٣ × ٦ = ١٨، إذن ٦ أصغر ثلاث مرات من ١٨.",
          "d": 0
        },
        {
          "q": "5 est 4 fois plus petit que quel nombre ?",
          "a": "20",
          "o": [
            "20",
            "9",
            "15",
            "1"
          ],
          "e": "٤ × ٥ = ٢٠، إذن ٥ أصغر أربع مرات من ٢٠.",
          "d": 0
        },
        {
          "q": "8 est 5 fois plus petit que quel nombre ?",
          "a": "40",
          "o": [
            "40",
            "13",
            "45",
            "3"
          ],
          "e": "٥ × ٨ = ٤٠، إذن ٨ أصغر خمس مرات من ٤٠.",
          "d": 0
        },
        {
          "q": "7 est 6 fois plus petit que quel nombre ?",
          "a": "42",
          "o": [
            "42",
            "13",
            "49",
            "1"
          ],
          "e": "٦ × ٧ = ٤٢، إذن ٧ أصغر ست مرات من ٤٢.",
          "d": 0
        },
        {
          "q": "9 est 7 fois plus petit que quel nombre ?",
          "a": "63",
          "o": [
            "63",
            "16",
            "72",
            "2"
          ],
          "e": "٧ × ٩ = ٦٣، إذن ٩ أصغر سبع مرات من ٦٣.",
          "d": 0
        }
      ]
    },
    {
      "title": "Vérifier une affirmation de comparaison",
      "questions": [
        {
          "q": "Sami dit : « 18 est 3 fois plus grand que 9. » A-t-il raison ?",
          "a": "Non, car 18 = 2 × 9",
          "o": [
            "Non, car 18 = 2 × 9",
            "Oui, car 3 × 9 = 27",
            "Non, car 18 = 9 × 9",
            "Oui, car 18 − 9 = 9"
          ],
          "e": "٣ × ٩ = ٢٧ وليس ١٨، والصحيح ٢ × ٩ = ١٨، إذن ١٨ ضعف ٩ فقط.",
          "d": 0
        },
        {
          "q": "« 24 est 4 fois plus grand que 6. » Cette affirmation est-elle vraie ?",
          "a": "Oui, car 4 × 6 = 24",
          "o": [
            "Oui, car 4 × 6 = 24",
            "Non, car 4 × 6 = 18",
            "Non, car 24 = 3 × 6",
            "Oui, car 24 − 6 = 18"
          ],
          "e": "٤ × ٦ = ٢٤ بالضبط، فالعبارة صحيحة.",
          "d": 0
        },
        {
          "q": "« 15 est 5 fois plus grand que 5. » Cette affirmation est-elle vraie ?",
          "a": "Non, car 15 = 3 × 5",
          "o": [
            "Non, car 15 = 3 × 5",
            "Oui, car 5 × 5 = 25",
            "Oui, car 15 = 5 × 3",
            "Non, car 15 = 15 × 1"
          ],
          "e": "١٥ ÷ ٥ = ٣، إذن ١٥ ثلاثة أضعاف ٥ وليس خمسة.",
          "d": 0
        },
        {
          "q": "« 12 est 2 fois plus grand que 4. » Cette affirmation est-elle vraie ?",
          "a": "Non, car 12 = 3 × 4",
          "o": [
            "Non, car 12 = 3 × 4",
            "Oui, car 2 × 4 = 8",
            "Oui, car 12 = 2 × 6",
            "Non, car 12 = 4 × 4"
          ],
          "e": "١٢ ÷ ٤ = ٣، إذن ١٢ ثلاثة أضعاف ٤.",
          "d": 0
        },
        {
          "q": "« 10 est 5 fois plus grand que 2. » Cette affirmation est-elle vraie ?",
          "a": "Oui, car 5 × 2 = 10",
          "o": [
            "Oui, car 5 × 2 = 10",
            "Non, car 5 × 2 = 7",
            "Non, car 10 = 2 × 2",
            "Oui, car 10 − 2 = 8"
          ],
          "e": "٥ × ٢ = ١٠، فالعبارة صحيحة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 69 — les diagrammes : combien de petits segments dans le grand ?",
      "questions": [
        {
          "q": "Pour comparer 10 et 2 avec des segments, combien de segments de 2 unités faut-il pour égaler le segment de 10 unités ?",
          "a": "5",
          "o": [
            "5",
            "2",
            "8",
            "10"
          ],
          "e": "١٠ ÷ ٢ = ٥، أي خمسة مقاطع صغيرة داخل المقطع الكبير.",
          "d": 0
        },
        {
          "q": "Pour comparer 12 et 3 avec des segments, combien de segments de 3 unités faut-il pour égaler le segment de 12 unités ?",
          "a": "4",
          "o": [
            "4",
            "3",
            "9",
            "12"
          ],
          "e": "١٢ ÷ ٣ = ٤، أي أربعة مقاطع.",
          "d": 0
        },
        {
          "q": "Pour comparer 18 et 6 avec des segments, combien de segments de 6 unités faut-il pour égaler le segment de 18 unités ?",
          "a": "3",
          "o": [
            "3",
            "6",
            "12",
            "18"
          ],
          "e": "١٨ ÷ ٦ = ٣، أي ثلاثة مقاطع.",
          "d": 0
        },
        {
          "q": "Pour comparer 15 et 3 avec des segments, combien de segments de 3 unités faut-il pour égaler le segment de 15 unités ?",
          "a": "5",
          "o": [
            "5",
            "3",
            "12",
            "15"
          ],
          "e": "١٥ ÷ ٣ = ٥، أي خمسة مقاطع.",
          "d": 0
        },
        {
          "q": "Pour comparer 28 et 7 avec des segments, combien de segments de 7 unités faut-il pour égaler le segment de 28 unités ?",
          "a": "4",
          "o": [
            "4",
            "7",
            "21",
            "28"
          ],
          "e": "٢٨ ÷ ٧ = ٤، أي أربعة مقاطع.",
          "d": 0
        }
      ]
    },
    {
      "title": "Partir d'une table de multiplication pour écrire la comparaison",
      "questions": [
        {
          "q": "On sait que 4 × 3 = 12. Combien de fois 12 contient-il 3 ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "3 fois",
            "9 fois",
            "12 fois"
          ],
          "e": "١٢ ÷ ٣ = ٤، لأن ٤ × ٣ = ١٢.",
          "d": 0
        },
        {
          "q": "On sait que 6 × 4 = 24. Combien de fois 24 contient-il 4 ?",
          "a": "6 fois",
          "o": [
            "6 fois",
            "4 fois",
            "20 fois",
            "24 fois"
          ],
          "e": "٢٤ ÷ ٤ = ٦، لأن ٦ × ٤ = ٢٤.",
          "d": 0
        },
        {
          "q": "On sait que 7 × 8 = 56. Combien de fois 56 contient-il 8 ?",
          "a": "7 fois",
          "o": [
            "7 fois",
            "8 fois",
            "48 fois",
            "56 fois"
          ],
          "e": "٥٦ ÷ ٨ = ٧، لأن ٧ × ٨ = ٥٦.",
          "d": 0
        },
        {
          "q": "On sait que 9 × 6 = 54. Combien de fois 54 contient-il 9 ?",
          "a": "6 fois",
          "o": [
            "6 fois",
            "9 fois",
            "45 fois",
            "54 fois"
          ],
          "e": "٥٤ ÷ ٩ = ٦، لأن ٩ × ٦ = ٥٤.",
          "d": 0
        },
        {
          "q": "On sait que 5 × 9 = 45. Combien de fois 45 contient-il 5 ?",
          "a": "9 fois",
          "o": [
            "9 fois",
            "5 fois",
            "40 fois",
            "45 fois"
          ],
          "e": "٤٥ ÷ ٥ = ٩، لأن ٥ × ٩ = ٤٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Combien de fois un nombre est-il contenu dans un autre ?",
      "questions": [
        {
          "q": "Combien de fois 8 est-il contenu dans 32 ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "8 fois",
            "3 fois",
            "24 fois"
          ],
          "e": "٣٢ ÷ ٨ = ٤، إذن ٨ موجود أربع مرات في ٣٢.",
          "d": 0
        },
        {
          "q": "Combien de fois 6 est-il contenu dans 48 ?",
          "a": "8 fois",
          "o": [
            "8 fois",
            "6 fois",
            "7 fois",
            "42 fois"
          ],
          "e": "٤٨ ÷ ٦ = ٨، إذن ٦ موجود ثماني مرات في ٤٨.",
          "d": 0
        },
        {
          "q": "Combien de fois 7 est-il contenu dans 49 ?",
          "a": "7 fois",
          "o": [
            "7 fois",
            "6 fois",
            "8 fois",
            "42 fois"
          ],
          "e": "٤٩ ÷ ٧ = ٧، إذن ٧ موجود سبع مرات في ٤٩.",
          "d": 0
        },
        {
          "q": "Combien de fois 9 est-il contenu dans 72 ?",
          "a": "8 fois",
          "o": [
            "8 fois",
            "9 fois",
            "7 fois",
            "63 fois"
          ],
          "e": "٧٢ ÷ ٩ = ٨، إذن ٩ موجود ثماني مرات في ٧٢.",
          "d": 0
        },
        {
          "q": "Combien de fois 4 est-il contenu dans 36 ?",
          "a": "9 fois",
          "o": [
            "9 fois",
            "4 fois",
            "8 fois",
            "32 fois"
          ],
          "e": "٣٦ ÷ ٤ = ٩، إذن ٤ موجود تسع مرات في ٣٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Choisir la comparaison ou l'équation correcte",
      "questions": [
        {
          "q": "Parmi ces comparaisons de 20 et de 5, laquelle est vraie ?",
          "a": "20 est 4 fois 5",
          "o": [
            "20 est 4 fois 5",
            "20 est 5 fois 5",
            "20 est 2 fois 5",
            "20 est 10 fois 5"
          ],
          "e": "٤ × ٥ = ٢٠، إذن ٢٠ أربعة أضعاف ٥. أما ٥ × ٥ = ٢٥ و١٠ × ٥ = ٥٠.",
          "d": 0
        },
        {
          "q": "Parmi ces comparaisons de 36 et de 6, laquelle est vraie ?",
          "a": "36 est 6 fois 6",
          "o": [
            "36 est 6 fois 6",
            "36 est 4 fois 6",
            "36 est 9 fois 6",
            "36 est 3 fois 6"
          ],
          "e": "٦ × ٦ = ٣٦، فـ ٣٦ ستة أضعاف ٦.",
          "d": 0
        },
        {
          "q": "Parmi ces comparaisons de 42 et de 7, laquelle est vraie ?",
          "a": "42 est 6 fois 7",
          "o": [
            "42 est 6 fois 7",
            "42 est 7 fois 7",
            "42 est 5 fois 7",
            "42 est 8 fois 7"
          ],
          "e": "٦ × ٧ = ٤٢، فـ ٤٢ ستة أضعاف ٧.",
          "d": 0
        },
        {
          "q": "Quelle équation est fausse ?",
          "a": "5 × 9 = 40",
          "o": [
            "5 × 9 = 40",
            "4 × 5 = 20",
            "3 × 7 = 21",
            "6 × 8 = 48"
          ],
          "e": "٥ × ٩ = ٤٥ وليس ٤٠، فهي المعادلة الخاطئة. أما الباقي فصحيح: ٤ × ٥ = ٢٠، ٣ × ٧ = ٢١، ٦ × ٨ = ٤٨.",
          "d": 0
        },
        {
          "q": "Quel nombre est 3 fois plus grand que 7 ?",
          "a": "21",
          "o": [
            "21",
            "10",
            "14",
            "28"
          ],
          "e": "٣ × ٧ = ٢١، إذن العدد هو ٢١.",
          "d": 0
        }
      ]
    }
  ]
}
);
registerLesson(
{
  "id": "p4-mfr-5-2",
  "title": "Création d'équation de comparaison multiplicative",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة — الدرس الثاني «Création d'équation de comparaison multiplicative» (صفحتان ٧١ و٧٢). نتعلّم كيف نكتب مقارنة بين عددين في صورة معادلة ضرب فيها حرف مكان العدد المجهول، ونستعملها في مسائل السرعات والدراجات.",
  "sections": [
    {
      "icon": "🚗",
      "h": "صفحة ٧١ — Accès « Comparaison des vitesses de transport » : إنفوجرافيك السرعات",
      "html": "<p>الإنفوجرافيك يقارن وسائل النقل بسرعة شخص يسير: القارب الشراعي نحو <b>ضعفين</b> سرعة السائر، الدراجة <b>٣ إلى ٤ أضعاف</b> القارب الشراعي، سفينة الرحلات نحو نفس سرعة دراجة سريعة ونحو <b>٨ أضعاف</b> السائر، السيارة نحو <b>٢٠ ضعفًا</b> وأكثر من ضعفَي السفينة، القطار فائق السرعة <b>٨ أضعاف</b> السفينة وأكثر من <b>٣٠ ضعفًا</b> القارب، الطائرة نحو <b>٢٠٠ ضعف</b> السائر وضعفا القطار فائق السرعة.</p>"
    },
    {
      "icon": "✖️",
      "h": "صفحة ٧٢ — Construis « Multiplier pour montrer des comparaisons »",
      "html": "<p>نكتب المعادلة بحرف مكان المجهول، ولا نحسب: ٤ مرات ٣ ← ٤ × ٣ = a.</p><p>١٨ هو ٦ مرات أكثر من ← ٦ × a = ١٨.</p><p>مرتان ٧ ← ٢ × ٧ = a.</p><p>٢٤ أكبر ٤ مرات من ← ٤ × a = ٢٤.</p><p>٢٥ هو ٥ مرات ← ٥ × a = ٢٥.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٧٢ — « Création d'équations » : ثلاث مسائل",
      "html": "<p>نادية: ٥ كرات زجاجية في مارس، وفي مايو ٤ أضعاف ← ٤ × ٥ = a.</p><p>حامد: ١٢ كوكي، أي ٣ أضعاف أخيه أحمد ← ٣ × a = ١٢.</p><p>عايدة: ٢١ دقيقة مشيًا الاثنين و٧ دقائق بالدراجة الثلاثاء ← ٢١ = ٣ × ٧.</p>"
    },
    {
      "icon": "🎟️",
      "h": "صفحة ٧٢ — Fais les liens « Ticket de sortie »",
      "html": "<p>سيارة أسرع ٣ مرات من دراجة، وسلمى تقطع الطريق في ٢٤ دقيقة بالدراجة ← نكتب ٣ × a = ٢٤ (والمطلوب في الكتاب كتابة المعادلة فقط).</p>"
    }
  ],
  "terms": [
    {
      "w": "une équation",
      "m": "معادلة"
    },
    {
      "w": "une comparaison multiplicative",
      "m": "مقارنة ضربية"
    },
    {
      "w": "un inconnu",
      "m": "مجهول"
    },
    {
      "w": "une lettre",
      "m": "حرف (يرمز للمجهول)"
    },
    {
      "w": "une vitesse",
      "m": "سرعة"
    },
    {
      "w": "un marcheur",
      "m": "شخص يسير"
    },
    {
      "w": "un voilier",
      "m": "قارب شراعي"
    },
    {
      "w": "un train à grande vitesse",
      "m": "قطار فائق السرعة"
    },
    {
      "w": "environ",
      "m": "نحو / تقريبًا"
    },
    {
      "w": "plus de",
      "m": "أكثر من"
    }
  ],
  "levels": [
    {
      "title": "Page 71 — l'infographie : du marcheur au train à grande vitesse",
      "questions": [
        {
          "q": "D'après l'infographie de la page 71, combien de fois un voilier est-il plus rapide qu'une personne qui marche (environ) ?",
          "a": "2 fois",
          "o": [
            "2 fois",
            "3 fois",
            "8 fois",
            "20 fois"
          ],
          "e": "الإنفوجرافيك يقول: القارب الشراعي نحو ضعفَي سرعة السائر، أي مرتين.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, un vélo va combien de fois comme un voilier ?",
          "a": "3 à 4 fois",
          "o": [
            "3 à 4 fois",
            "2 fois",
            "8 fois",
            "20 fois"
          ],
          "e": "النص: الدراجة ٣ إلى ٤ أضعاف القارب الشراعي.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, combien de fois un bateau de croisière est-il plus rapide qu'une personne qui marche ?",
          "a": "8 fois",
          "o": [
            "8 fois",
            "2 fois",
            "20 fois",
            "200 fois"
          ],
          "e": "النص: السفينة نحو ٨ أضعاف سرعة السائر.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, combien de fois une voiture roule-t-elle comme une personne qui marche ?",
          "a": "20 fois",
          "o": [
            "20 fois",
            "8 fois",
            "30 fois",
            "200 fois"
          ],
          "e": "النص: السيارة نحو ٢٠ ضعفًا لسرعة السائر.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, combien de fois un train à grande vitesse se déplace-t-il comme un bateau de croisière ?",
          "a": "8 fois",
          "o": [
            "8 fois",
            "2 fois",
            "20 fois",
            "30 fois"
          ],
          "e": "النص: القطار فائق السرعة ٨ أضعاف السفينة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 71 — comparer avion, train et voiture dans l'infographie",
      "questions": [
        {
          "q": "D'après l'infographie, combien de fois un avion voyage-t-il comme une personne qui marche ?",
          "a": "200 fois",
          "o": [
            "200 fois",
            "20 fois",
            "30 fois",
            "8 fois"
          ],
          "e": "النص: الطائرة نحو ٢٠٠ ضعف لسرعة السائر.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, un train à grande vitesse est plus rapide qu'un voilier de combien de fois ?",
          "a": "plus de 30 fois",
          "o": [
            "plus de 30 fois",
            "plus de 8 fois",
            "plus de 2 fois",
            "plus de 200 fois"
          ],
          "e": "النص: القطار أسرع من القارب بأكثر من ٣٠ ضعفًا.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, combien de fois un avion va-t-il plus vite qu'un train à grande vitesse ?",
          "a": "2 fois",
          "o": [
            "2 fois",
            "8 fois",
            "20 fois",
            "30 fois"
          ],
          "e": "النص: الطائرة بنفس سرعة ضعفَي القطار فائق السرعة، أي مرتين.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, une voiture est plus rapide qu'un bateau de croisière de combien de fois ?",
          "a": "plus de 2 fois",
          "o": [
            "plus de 2 fois",
            "plus de 8 fois",
            "plus de 20 fois",
            "plus de 30 fois"
          ],
          "e": "النص: السيارة أسرع من السفينة بأكثر من ضعفين.",
          "d": 0
        },
        {
          "q": "D'après l'infographie, quel transport va à peu près à la même vitesse qu'un vélo rapide ?",
          "a": "un bateau de croisière",
          "o": [
            "un bateau de croisière",
            "un voilier",
            "une voiture",
            "un avion"
          ],
          "e": "النص: السفينة تقريبًا بنفس سرعة دراجة سريعة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 72 — écrire l'équation avec une lettre (items 1 à 5)",
      "questions": [
        {
          "q": "Page 72, item 1 : « 4 fois le chiffre 3 est ___ ». Quelle équation écris-tu ?",
          "a": "4 × 3 = a",
          "o": [
            "4 × 3 = a",
            "4 + 3 = a",
            "3 × a = 4",
            "4 × a = 3"
          ],
          "e": "«٤ مرات العدد ٣» تُكتب ٤ × ٣ = a، حيث a هو الناتج المجهول.",
          "d": 0
        },
        {
          "q": "Page 72, item 2 : « 18 est 6 fois plus que ___ ». Quelle équation écris-tu ?",
          "a": "6 × a = 18",
          "o": [
            "6 × a = 18",
            "18 × a = 6",
            "6 + a = 18",
            "6 × 18 = a"
          ],
          "e": "المجهول هو العدد الأصغر، فنكتب ٦ × a = ١٨.",
          "d": 0
        },
        {
          "q": "Page 72, item 3 : « 2 fois le chiffre 7 est ___ ». Quelle équation écris-tu ?",
          "a": "2 × 7 = a",
          "o": [
            "2 × 7 = a",
            "7 × a = 2",
            "2 + 7 = a",
            "2 × a = 7"
          ],
          "e": "«مرتان العدد ٧» تُكتب ٢ × ٧ = a.",
          "d": 0
        },
        {
          "q": "Page 72, item 4 : « 24 est 4 fois plus grand que ___ ». Quelle équation écris-tu ?",
          "a": "4 × a = 24",
          "o": [
            "4 × a = 24",
            "24 × a = 4",
            "4 + a = 24",
            "4 × 24 = a"
          ],
          "e": "المجهول هو العدد الأصغر: ٤ × a = ٢٤.",
          "d": 0
        },
        {
          "q": "Page 72, item 5 : « 25 est 5 fois plus que ___ ». Quelle équation écris-tu ?",
          "a": "5 × a = 25",
          "o": [
            "5 × a = 25",
            "25 × a = 5",
            "5 + a = 25",
            "5 × 25 = a"
          ],
          "e": "المجهول هو العدد الأصغر: ٥ × a = ٢٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 72 — résoudre les équations de l'activité",
      "questions": [
        {
          "q": "Dans l'équation 4 × 3 = a, que vaut a ?",
          "a": "12",
          "o": [
            "12",
            "7",
            "34",
            "1"
          ],
          "e": "٤ × ٣ = ١٢، إذن a = ١٢.",
          "d": 0
        },
        {
          "q": "Dans l'équation 6 × a = 18, que vaut a ?",
          "a": "3",
          "o": [
            "3",
            "12",
            "24",
            "108"
          ],
          "e": "١٨ ÷ ٦ = ٣، إذن a = ٣.",
          "d": 0
        },
        {
          "q": "Dans l'équation 2 × 7 = a, que vaut a ?",
          "a": "14",
          "o": [
            "14",
            "9",
            "27",
            "5"
          ],
          "e": "٢ × ٧ = ١٤، إذن a = ١٤.",
          "d": 0
        },
        {
          "q": "Dans l'équation 4 × a = 24, que vaut a ?",
          "a": "6",
          "o": [
            "6",
            "20",
            "28",
            "96"
          ],
          "e": "٢٤ ÷ ٤ = ٦، إذن a = ٦.",
          "d": 0
        },
        {
          "q": "Dans l'équation 5 × a = 25, que vaut a ?",
          "a": "5",
          "o": [
            "5",
            "20",
            "30",
            "125"
          ],
          "e": "٢٥ ÷ ٥ = ٥، إذن a = ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 72 — le problème de Nadia et ses billes",
      "questions": [
        {
          "q": "Nadia a récupéré 5 billes au mois de mars. Au mois de mai, elle en a 4 fois plus. Quelle équation traduit le problème ?",
          "a": "4 × 5 = a",
          "o": [
            "4 × 5 = a",
            "5 × a = 4",
            "4 + 5 = a",
            "5 × 5 = a"
          ],
          "e": "عدد كرات مايو = ٤ أضعاف عدد مارس، أي ٤ × ٥ = a.",
          "d": 0
        },
        {
          "q": "Combien de billes Nadia a-t-elle au mois de mai ?",
          "a": "20 billes",
          "o": [
            "20 billes",
            "9 billes",
            "16 billes",
            "25 billes"
          ],
          "e": "٤ × ٥ = ٢٠، إذن عندها ٢٠ كرة في مايو.",
          "d": 0
        },
        {
          "q": "Si Nadia avait eu 6 billes en mars et toujours 4 fois plus en mai, combien de billes aurait-elle en mai ?",
          "a": "24 billes",
          "o": [
            "24 billes",
            "10 billes",
            "18 billes",
            "28 billes"
          ],
          "e": "٤ × ٦ = ٢٤، أي ٢٤ كرة في مايو.",
          "d": 0
        },
        {
          "q": "Si Nadia avait eu 5 billes en mars et 3 fois plus en mai, combien de billes aurait-elle en mai ?",
          "a": "15 billes",
          "o": [
            "15 billes",
            "8 billes",
            "13 billes",
            "20 billes"
          ],
          "e": "٣ × ٥ = ١٥، أي ١٥ كرة في مايو.",
          "d": 0
        },
        {
          "q": "Nadia a 5 billes en mars et 20 en mai. Combien de billes de plus a-t-elle en mai ?",
          "a": "15 billes",
          "o": [
            "15 billes",
            "25 billes",
            "4 billes",
            "20 billes"
          ],
          "e": "٢٠ − ٥ = ١٥، أي ١٥ كرة زيادة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 72 — le problème de Hamed et des cookies",
      "questions": [
        {
          "q": "Hamed avait 12 cookies, soit 3 fois plus de cookies que son frère Ahmed. Quelle équation traduit le problème ?",
          "a": "3 × a = 12",
          "o": [
            "3 × a = 12",
            "12 × a = 3",
            "3 + a = 12",
            "3 × 12 = a"
          ],
          "e": "عدد كوكيز أحمد هو المجهول: ٣ × a = ١٢.",
          "d": 0
        },
        {
          "q": "Combien de cookies Ahmed avait-il ?",
          "a": "4 cookies",
          "o": [
            "4 cookies",
            "9 cookies",
            "36 cookies",
            "15 cookies"
          ],
          "e": "١٢ ÷ ٣ = ٤، إذن أحمد كان عنده ٤ كوكيز.",
          "d": 0
        },
        {
          "q": "Combien de cookies Hamed et Ahmed ont-ils ensemble ?",
          "a": "16 cookies",
          "o": [
            "16 cookies",
            "15 cookies",
            "12 cookies",
            "9 cookies"
          ],
          "e": "١٢ + ٤ = ١٦ كوكي معًا.",
          "d": 0
        },
        {
          "q": "Si Hamed avait eu 15 cookies, toujours 3 fois plus que Ahmed, combien Ahmed aurait-il eu de cookies ?",
          "a": "5 cookies",
          "o": [
            "5 cookies",
            "12 cookies",
            "45 cookies",
            "18 cookies"
          ],
          "e": "١٥ ÷ ٣ = ٥، إذن أحمد كان سيكون عنده ٥ كوكيز.",
          "d": 0
        },
        {
          "q": "Ahmed a 4 cookies et Hamed a 12 cookies. Combien de fois Hamed a-t-il plus de cookies que Ahmed ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "4 fois",
            "8 fois",
            "12 fois"
          ],
          "e": "١٢ ÷ ٤ = ٣، إذن حامد عنده ٣ أضعاف أحمد.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 72 — le problème d'Aida : à pied ou à vélo",
      "questions": [
        {
          "q": "Il a fallu 21 minutes à Aida pour aller à l'école à pied lundi, et 7 minutes à vélo mardi. Quelle équation compare les deux durées ?",
          "a": "21 = 3 × 7",
          "o": [
            "21 = 3 × 7",
            "21 = 7 × 7",
            "21 = 2 × 7",
            "7 = 3 × 21"
          ],
          "e": "٢١ ÷ ٧ = ٣، إذن ٢١ = ٣ × ٧.",
          "d": 0
        },
        {
          "q": "Combien de fois le trajet à vélo est-il plus rapide que le trajet à pied ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "7 fois",
            "2 fois",
            "14 fois"
          ],
          "e": "٢١ ÷ ٧ = ٣، فالدراجة أسرع ٣ مرات.",
          "d": 0
        },
        {
          "q": "Combien de minutes Aida gagne-t-elle en faisant le trajet à vélo plutôt qu'à pied ?",
          "a": "14 minutes",
          "o": [
            "14 minutes",
            "28 minutes",
            "7 minutes",
            "3 minutes"
          ],
          "e": "٢١ − ٧ = ١٤ دقيقة موفّرة.",
          "d": 0
        },
        {
          "q": "Si le trajet à pied durait 28 minutes et le trajet à vélo 7 minutes, combien de fois le vélo serait-il plus rapide ?",
          "a": "4 fois",
          "o": [
            "4 fois",
            "7 fois",
            "3 fois",
            "21 fois"
          ],
          "e": "٢٨ ÷ ٧ = ٤، فالمجهول ٤ مرات.",
          "d": 0
        },
        {
          "q": "Si le trajet à pied durait 18 minutes et le trajet à vélo 6 minutes, combien de fois le vélo serait-il plus rapide ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "6 fois",
            "12 fois",
            "2 fois"
          ],
          "e": "١٨ ÷ ٦ = ٣، فالدراجة أسرع ٣ مرات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 72 — Fais les liens « Ticket de sortie » : la voiture et le vélo de Salma",
      "questions": [
        {
          "q": "Une voiture est 3 fois plus rapide qu'un vélo. Salma met 24 minutes à vélo. Quelle équation écris-tu pour trouver le temps de la voiture ?",
          "a": "3 × a = 24",
          "o": [
            "3 × a = 24",
            "24 × a = 3",
            "3 + a = 24",
            "3 × 24 = a"
          ],
          "e": "زمن السيارة هو المجهول: ٣ × a = ٢٤.",
          "d": 0
        },
        {
          "q": "Combien de minutes met la voiture pour le même trajet ?",
          "a": "8 minutes",
          "o": [
            "8 minutes",
            "21 minutes",
            "27 minutes",
            "72 minutes"
          ],
          "e": "٢٤ ÷ ٣ = ٨، إذن السيارة تقطع الطريق في ٨ دقائق.",
          "d": 0
        },
        {
          "q": "Combien de minutes Salma gagne-t-elle en prenant la voiture au lieu du vélo ?",
          "a": "16 minutes",
          "o": [
            "16 minutes",
            "8 minutes",
            "21 minutes",
            "3 minutes"
          ],
          "e": "٢٤ − ٨ = ١٦ دقيقة.",
          "d": 0
        },
        {
          "q": "Si Salma mettait 30 minutes à vélo et que la voiture restait 3 fois plus rapide, combien de minutes mettrait la voiture ?",
          "a": "10 minutes",
          "o": [
            "10 minutes",
            "27 minutes",
            "33 minutes",
            "90 minutes"
          ],
          "e": "٣٠ ÷ ٣ = ١٠ دقائق.",
          "d": 0
        },
        {
          "q": "La voiture met 8 minutes et le vélo 24 minutes. Combien de fois la voiture est-elle plus rapide ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "8 fois",
            "16 fois",
            "2 fois"
          ],
          "e": "٢٤ ÷ ٨ = ٣، فالسيارة أسرع ٣ مرات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Écrire une équation pour d'autres comparaisons",
      "questions": [
        {
          "q": "« 30 est 5 fois plus que ___ ». Quelle équation écris-tu ?",
          "a": "5 × a = 30",
          "o": [
            "5 × a = 30",
            "30 × a = 5",
            "5 + a = 30",
            "5 × 30 = a"
          ],
          "e": "المجهول هو العدد الأصغر: ٥ × a = ٣٠.",
          "d": 0
        },
        {
          "q": "Dans l'équation 5 × a = 30, que vaut a ?",
          "a": "6",
          "o": [
            "6",
            "25",
            "35",
            "150"
          ],
          "e": "٣٠ ÷ ٥ = ٦، إذن a = ٦.",
          "d": 0
        },
        {
          "q": "« 6 fois le chiffre 8 est ___ ». Quelle équation écris-tu, et que vaut le résultat ?",
          "a": "6 × 8 = a et a = 48",
          "o": [
            "6 × 8 = a et a = 48",
            "6 + 8 = a et a = 14",
            "8 × a = 6 et a = 48",
            "6 × 8 = a et a = 68"
          ],
          "e": "٦ × ٨ = ٤٨، إذن a = ٤٨.",
          "d": 0
        },
        {
          "q": "Quelle équation traduit « 42 est 7 fois plus grand que 6 » ?",
          "a": "7 × 6 = 42",
          "o": [
            "7 × 6 = 42",
            "7 + 6 = 42",
            "42 × 6 = 7",
            "6 × 6 = 42"
          ],
          "e": "٧ × ٦ = ٤٢، وهي المقارنة الصحيحة.",
          "d": 0
        },
        {
          "q": "Quelle équation traduit « 8 est 2 fois plus petit que 16 » ?",
          "a": "2 × 8 = 16",
          "o": [
            "2 × 8 = 16",
            "2 + 8 = 16",
            "16 × 8 = 2",
            "8 × 8 = 16"
          ],
          "e": "٢ × ٨ = ١٦، فـ ٨ نصف ١٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Utiliser les comparaisons de vitesses de l'infographie",
      "questions": [
        {
          "q": "Un marcheur parcourt 5 km en une heure. Un avion va 200 fois plus vite. Quelle équation donne la distance parcourue par l'avion en une heure ?",
          "a": "200 × 5 = a",
          "o": [
            "200 × 5 = a",
            "200 + 5 = a",
            "5 × a = 200",
            "200 × a = 5"
          ],
          "e": "سرعة الطائرة = ٢٠٠ × سرعة السائر، أي ٢٠٠ × ٥ = a.",
          "d": 0
        },
        {
          "q": "Un marcheur parcourt 5 km en une heure et un avion va 200 fois plus vite. Combien de kilomètres l'avion parcourt-il en une heure ?",
          "a": "1000 km",
          "o": [
            "1000 km",
            "205 km",
            "40 km",
            "500 km"
          ],
          "e": "٢٠٠ × ٥ = ١٠٠٠، إذن الطائرة تقطع ١٠٠٠ كم في الساعة.",
          "d": 0
        },
        {
          "q": "Un bateau de croisière va 8 fois plus vite qu'un marcheur qui fait 4 km en une heure. Combien de kilomètres le bateau parcourt-il en une heure ?",
          "a": "32 km",
          "o": [
            "32 km",
            "12 km",
            "2 km",
            "48 km"
          ],
          "e": "٨ × ٤ = ٣٢، إذن السفينة تقطع ٣٢ كم في الساعة.",
          "d": 0
        },
        {
          "q": "Une voiture va 20 fois plus vite qu'un marcheur qui fait 4 km en une heure. Combien de kilomètres la voiture parcourt-elle en une heure ?",
          "a": "80 km",
          "o": [
            "80 km",
            "24 km",
            "5 km",
            "44 km"
          ],
          "e": "٢٠ × ٤ = ٨٠، إذن السيارة تقطع ٨٠ كم في الساعة.",
          "d": 0
        },
        {
          "q": "Un vélo va 4 fois plus vite qu'un marcheur qui fait 4 km en une heure. Combien de kilomètres le vélo parcourt-il en une heure ?",
          "a": "16 km",
          "o": [
            "16 km",
            "8 km",
            "1 km",
            "20 km"
          ],
          "e": "٤ × ٤ = ١٦، إذن الدراجة تقطع ١٦ كم في الساعة.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-5-3",
  "title": "Résolution d'équation de comparaison multiplicative",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة — الدرس الثالث «Résolution d'équation de comparaison multiplicative» (صفحتان ٧٣ و٧٤). نتحقق من حل معادلة مثل ٦ × a = ١٨ بالقسمة، ثم نستعمل جدول عدد المقاعد في وسائل النقل لحل مسائل مقارنة ضربية.",
  "sections": [
    {
      "icon": "✅",
      "h": "صفحة ٧٣ — Accès « Différentes manières de résoudre » : حل مصطفى",
      "html": "<p>مصطفى يحل ٦ × a = ١٨ بأن يحسب ١٨ ÷ ٦ = a، فيحصل على a = ٣.</p><p>الحل صحيح لأن ٦ × ٣ = ١٨. القاعدة: إذا كان العامل والمضروب معروفين والناتج مجهول نقسم، وإذا كان أحد العاملين مجهولًا نقسم الناتج على العامل المعلوم.</p>"
    },
    {
      "icon": "🚌",
      "h": "صفحة ٧٣ — Construis « Combien de places ? » : جدول المقاعد",
      "html": "<p>الجدول: دراجة ١، موتوسيكل ٢، سيارة ٤، شاحنة ٦، أتوبيس ٣٦، مترو ٤٨ مقعدًا.</p><p>بهذا الجدول نكتب أسئلة «كم مرة» ونحلها بالقسمة ثم نتحقق بالضرب.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٧٤ — أسئلة « Combien de fois ... ? » مع كتابة المعادلة",
      "html": "<p>شاحنة / موتوسيكل: ٦ ÷ ٢ = ٣ مرات.</p><p>أتوبيس / شاحنة: ٣٦ ÷ ٦ = ٦ مرات.</p><p>مترو / سيارة: ٤٨ ÷ ٤ = ١٢ مرة.</p><p>مترو / شاحنة: ٤٨ ÷ ٦ = ٨ مرات.</p><p>أتوبيس / سيارة: ٣٦ ÷ ٤ = ٩ مرات.</p>"
    },
    {
      "icon": "🎟️",
      "h": "صفحة ٧٤ — Fais les liens « Plus de places pour naviguer »",
      "html": "<p>قارب بـ ١٢ مقعدًا: التلميذ يكتب مسألته بنفسه ويقارنها بوسيلة أخرى من الجدول (لم يُبنَ عليه سؤال رقمي هنا).</p>"
    }
  ],
  "terms": [
    {
      "w": "résoudre",
      "m": "يحل"
    },
    {
      "w": "une équation",
      "m": "معادلة"
    },
    {
      "w": "un inconnu",
      "m": "مجهول"
    },
    {
      "w": "une place",
      "m": "مقعد"
    },
    {
      "w": "un siège",
      "m": "مقعد"
    },
    {
      "w": "un camion",
      "m": "شاحنة"
    },
    {
      "w": "une moto",
      "m": "موتوسيكل"
    },
    {
      "w": "un autobus",
      "m": "أتوبيس"
    },
    {
      "w": "le métro",
      "m": "المترو"
    },
    {
      "w": "combien de fois plus",
      "m": "كم مرة أكثر"
    }
  ],
  "levels": [
    {
      "title": "Page 73 — Accès : la méthode de Moustapha",
      "questions": [
        {
          "q": "Moustapha résout l'équation 6 × a = 18 en calculant 18 ÷ 6. Que vaut a ?",
          "a": "3",
          "o": [
            "3",
            "12",
            "24",
            "108"
          ],
          "e": "١٨ ÷ ٦ = ٣، إذن a = ٣.",
          "d": 0
        },
        {
          "q": "Pour résoudre l'équation 6 × a = 18, quelle opération faut-il faire ?",
          "a": "diviser 18 par 6",
          "o": [
            "diviser 18 par 6",
            "multiplier 18 par 6",
            "ajouter 6 à 18",
            "soustraire 6 de 18"
          ],
          "e": "المجهول عامل، فنجد الناتج مقسومًا على العامل المعلوم: ١٨ ÷ ٦.",
          "d": 0
        },
        {
          "q": "Si a = 3, l'équation 6 × a = 18 est-elle vérifiée ?",
          "a": "oui, car 6 × 3 = 18",
          "o": [
            "oui, car 6 × 3 = 18",
            "non, car 6 × 3 = 9",
            "oui, car 6 + 3 = 18",
            "non, car 18 ÷ 3 = 6"
          ],
          "e": "نعوّض: ٦ × ٣ = ١٨، فالمعادلة محققة.",
          "d": 0
        },
        {
          "q": "Pour résoudre l'équation 4 × a = 20, on calcule :",
          "a": "20 ÷ 4 = 5",
          "o": [
            "20 ÷ 4 = 5",
            "20 × 4 = 80",
            "20 − 4 = 16",
            "20 + 4 = 24"
          ],
          "e": "٢٠ ÷ ٤ = ٥، إذن a = ٥.",
          "d": 0
        },
        {
          "q": "Dans l'équation 7 × a = 42, que vaut a ?",
          "a": "6",
          "o": [
            "6",
            "7",
            "35",
            "49"
          ],
          "e": "٤٢ ÷ ٧ = ٦، إذن a = ٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 73 — lire le tableau des places",
      "questions": [
        {
          "q": "Selon le tableau de la page 73, combien de places y a-t-il dans une voiture ?",
          "a": "4",
          "o": [
            "4",
            "2",
            "6",
            "1"
          ],
          "e": "الجدول: السيارة ٤ مقاعد.",
          "d": 0
        },
        {
          "q": "Selon le tableau, combien de places y a-t-il sur une moto ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "4",
            "6"
          ],
          "e": "الجدول: الموتوسيكل مقعدان.",
          "d": 0
        },
        {
          "q": "Selon le tableau, combien de places y a-t-il dans un camion ?",
          "a": "6",
          "o": [
            "6",
            "4",
            "2",
            "36"
          ],
          "e": "الجدول: الشاحنة ٦ مقاعد.",
          "d": 0
        },
        {
          "q": "Selon le tableau, combien de places y a-t-il dans un autobus ?",
          "a": "36",
          "o": [
            "36",
            "48",
            "6",
            "12"
          ],
          "e": "الجدول: الأتوبيس ٣٦ مقعدًا.",
          "d": 0
        },
        {
          "q": "Selon le tableau, combien de places y a-t-il dans le métro ?",
          "a": "48",
          "o": [
            "48",
            "36",
            "24",
            "12"
          ],
          "e": "الجدول: المترو ٤٨ مقعدًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 74 — items 1 et 2 : camion, moto et bus",
      "questions": [
        {
          "q": "Page 74, item 1 : combien de fois y a-t-il de sièges dans un camion que sur une moto ?",
          "a": "3 fois",
          "o": [
            "3 fois",
            "2 fois",
            "6 fois",
            "4 fois"
          ],
          "e": "٦ ÷ ٢ = ٣، إذن الشاحنة فيها ٣ أضعاف مقاعد الموتوسيكل.",
          "d": 0
        },
        {
          "q": "Page 74, item 1 : quelle équation correspond à la comparaison du camion (6 places) et de la moto (2 places) ?",
          "a": "6 = 3 × 2",
          "o": [
            "6 = 3 × 2",
            "6 = 2 × 2",
            "2 = 3 × 6",
            "6 = 6 × 2"
          ],
          "e": "٦ = ٣ × ٢، لأن ٣ × ٢ = ٦.",
          "d": 0
        },
        {
          "q": "Page 74, item 2 : combien de fois y a-t-il plus de sièges dans un bus que dans un camion ?",
          "a": "6 fois",
          "o": [
            "6 fois",
            "3 fois",
            "30 fois",
            "42 fois"
          ],
          "e": "٣٦ ÷ ٦ = ٦، إذن الأتوبيس ٦ أضعاف الشاحنة.",
          "d": 0
        },
        {
          "q": "Page 74, item 2 : quelle équation correspond à la comparaison du bus (36 places) et du camion (6 places) ?",
          "a": "36 = 6 × 6",
          "o": [
            "36 = 6 × 6",
            "36 = 3 × 6",
            "36 = 6 + 6",
            "6 = 6 × 36"
          ],
          "e": "٣٦ = ٦ × ٦، لأن ٦ × ٦ = ٣٦.",
          "d": 0
        },
        {
          "q": "Combien de places y a-t-il de plus dans un bus que dans un camion ?",
          "a": "30 places",
          "o": [
            "30 places",
            "42 places",
            "6 places",
            "36 places"
          ],
          "e": "٣٦ − ٦ = ٣٠ مقعدًا زيادة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 74 — items 3, 4 et 5 : métro, voiture et camion",
      "questions": [
        {
          "q": "Page 74, item 3 : combien de fois y a-t-il plus de places dans le métro que dans une auto (voiture) ?",
          "a": "12 fois",
          "o": [
            "12 fois",
            "4 fois",
            "44 fois",
            "52 fois"
          ],
          "e": "٤٨ ÷ ٤ = ١٢، إذن المترو ١٢ ضعف السيارة.",
          "d": 0
        },
        {
          "q": "Page 74, item 4 : combien de fois le nombre de personnes dans un métro peut-il équivaloir au nombre de personnes dans un camion ?",
          "a": "8 fois",
          "o": [
            "8 fois",
            "6 fois",
            "7 fois",
            "42 fois"
          ],
          "e": "٤٨ ÷ ٦ = ٨، إذن المترو ٨ أضعاف الشاحنة.",
          "d": 0
        },
        {
          "q": "Page 74, item 5 : combien de fois le nombre de personnes dans un bus peut-il équivaloir au nombre de personnes dans une voiture ?",
          "a": "9 fois",
          "o": [
            "9 fois",
            "4 fois",
            "6 fois",
            "32 fois"
          ],
          "e": "٣٦ ÷ ٤ = ٩، إذن الأتوبيس ٩ أضعاف السيارة.",
          "d": 0
        },
        {
          "q": "Combien de fois y a-t-il plus de places dans le métro que sur une moto ?",
          "a": "24 fois",
          "o": [
            "24 fois",
            "48 fois",
            "12 fois",
            "46 fois"
          ],
          "e": "٤٨ ÷ ٢ = ٢٤، إذن المترو ٢٤ ضعف الموتوسيكل.",
          "d": 0
        },
        {
          "q": "Combien de fois y a-t-il plus de places dans un bus que sur un vélo ?",
          "a": "36 fois",
          "o": [
            "36 fois",
            "35 fois",
            "18 fois",
            "48 fois"
          ],
          "e": "٣٦ ÷ ١ = ٣٦، إذن الأتوبيس ٣٦ ضعف الدراجة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Écrire l'équation d'une comparaison du tableau",
      "questions": [
        {
          "q": "Quelle équation montre que le métro a 12 fois plus de places qu'une voiture ?",
          "a": "12 × 4 = 48",
          "o": [
            "12 × 4 = 48",
            "4 × 4 = 48",
            "12 × 12 = 48",
            "12 + 4 = 48"
          ],
          "e": "١٢ × ٤ = ٤٨، وهي تعبّر عن مقارنة المترو بالسيارة.",
          "d": 0
        },
        {
          "q": "Quelle équation montre que le bus a 6 fois plus de places qu'un camion ?",
          "a": "6 × 6 = 36",
          "o": [
            "6 × 6 = 36",
            "3 × 6 = 36",
            "6 × 36 = 6",
            "6 + 6 = 36"
          ],
          "e": "٦ × ٦ = ٣٦، أي الأتوبيس ٦ أضعاف الشاحنة.",
          "d": 0
        },
        {
          "q": "Quelle équation montre que le métro a 8 fois plus de places qu'un camion ?",
          "a": "8 × 6 = 48",
          "o": [
            "8 × 6 = 48",
            "6 × 6 = 48",
            "8 × 8 = 48",
            "8 + 6 = 48"
          ],
          "e": "٨ × ٦ = ٤٨، أي المترو ٨ أضعاف الشاحنة.",
          "d": 0
        },
        {
          "q": "Quelle équation montre que le bus a 18 fois plus de places qu'une moto ?",
          "a": "18 × 2 = 36",
          "o": [
            "18 × 2 = 36",
            "2 × 2 = 36",
            "18 × 18 = 36",
            "18 + 2 = 36"
          ],
          "e": "١٨ × ٢ = ٣٦، أي الأتوبيس ١٨ ضعف الموتوسيكل.",
          "d": 0
        },
        {
          "q": "Quelle équation montre que le métro a 48 fois plus de places qu'un vélo ?",
          "a": "48 × 1 = 48",
          "o": [
            "48 × 1 = 48",
            "48 × 48 = 48",
            "1 × 1 = 48",
            "48 + 1 = 48"
          ],
          "e": "٤٨ × ١ = ٤٨، أي المترو ٤٨ ضعف الدراجة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Résoudre les équations de comparaison du tableau",
      "questions": [
        {
          "q": "Dans l'équation 12 × a = 48, que vaut a ?",
          "a": "4",
          "o": [
            "4",
            "12",
            "36",
            "60"
          ],
          "e": "٤٨ ÷ ١٢ = ٤، إذن a = ٤.",
          "d": 0
        },
        {
          "q": "Dans l'équation 6 × a = 36, que vaut a ?",
          "a": "6",
          "o": [
            "6",
            "30",
            "42",
            "216"
          ],
          "e": "٣٦ ÷ ٦ = ٦، إذن a = ٦.",
          "d": 0
        },
        {
          "q": "Dans l'équation 8 × a = 48, que vaut a ?",
          "a": "6",
          "o": [
            "6",
            "8",
            "40",
            "56"
          ],
          "e": "٤٨ ÷ ٨ = ٦، إذن a = ٦.",
          "d": 0
        },
        {
          "q": "Dans l'équation 24 × a = 48, que vaut a ?",
          "a": "2",
          "o": [
            "2",
            "24",
            "72",
            "26"
          ],
          "e": "٤٨ ÷ ٢٤ = ٢، إذن a = ٢.",
          "d": 0
        },
        {
          "q": "Dans l'équation 9 × a = 36, que vaut a ?",
          "a": "4",
          "o": [
            "4",
            "9",
            "27",
            "45"
          ],
          "e": "٣٦ ÷ ٩ = ٤، إذن a = ٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Combien de véhicules faut-il pour avoir le même nombre de places ?",
      "questions": [
        {
          "q": "Combien de motos faut-il pour avoir autant de places qu'un camion ?",
          "a": "3 motos",
          "o": [
            "3 motos",
            "2 motos",
            "6 motos",
            "4 motos"
          ],
          "e": "٦ ÷ ٢ = ٣، إذن ثلاث موتوسيكلات.",
          "d": 0
        },
        {
          "q": "Combien de voitures faut-il pour avoir autant de places qu'un bus ?",
          "a": "9 voitures",
          "o": [
            "9 voitures",
            "6 voitures",
            "4 voitures",
            "32 voitures"
          ],
          "e": "٣٦ ÷ ٤ = ٩، إذن تسع سيارات.",
          "d": 0
        },
        {
          "q": "Combien de camions faut-il pour avoir autant de places qu'un métro ?",
          "a": "8 camions",
          "o": [
            "8 camions",
            "6 camions",
            "7 camions",
            "42 camions"
          ],
          "e": "٤٨ ÷ ٦ = ٨، إذن ثماني شاحنات.",
          "d": 0
        },
        {
          "q": "Combien de motos faut-il pour avoir autant de places qu'un bus ?",
          "a": "18 motos",
          "o": [
            "18 motos",
            "17 motos",
            "34 motos",
            "36 motos"
          ],
          "e": "٣٦ ÷ ٢ = ١٨، إذن ثماني عشرة موتوسيكلًا.",
          "d": 0
        },
        {
          "q": "Trois voitures et une moto : combien de fois plus de places dans les trois voitures que sur la moto ?",
          "a": "6 fois",
          "o": [
            "6 fois",
            "3 fois",
            "12 fois",
            "2 fois"
          ],
          "e": "٣ × ٤ = ١٢ مقعدًا في السيارات، و١٢ ÷ ٢ = ٦، إذن ٦ مرات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Écrire l'équation à partir de la question « combien de fois »",
      "questions": [
        {
          "q": "Question : « Combien de fois y a-t-il de places dans un camion que dans une moto ? » Quelle équation écris-tu ?",
          "a": "6 = a × 2",
          "o": [
            "6 = a × 2",
            "2 = a × 6",
            "6 = a + 2",
            "6 × 2 = a"
          ],
          "e": "المجهول هو عدد المرات: ٦ = a × ٢، ومنها a = ٣.",
          "d": 0
        },
        {
          "q": "Question : « Combien de fois plus de places dans un bus que dans une voiture ? » Quelle équation écris-tu ?",
          "a": "36 = a × 4",
          "o": [
            "36 = a × 4",
            "4 = a × 36",
            "36 = a + 4",
            "36 × 4 = a"
          ],
          "e": "٣٦ = a × ٤، ومنها a = ٩.",
          "d": 0
        },
        {
          "q": "Question : « Combien de fois plus de places dans le métro que dans une voiture ? » Quelle équation écris-tu ?",
          "a": "48 = a × 4",
          "o": [
            "48 = a × 4",
            "4 = a × 48",
            "48 = a + 4",
            "48 × 4 = a"
          ],
          "e": "٤٨ = a × ٤، ومنها a = ١٢.",
          "d": 0
        },
        {
          "q": "Question : « Combien de fois plus de places dans le métro que dans un camion ? » Quelle équation écris-tu ?",
          "a": "48 = a × 6",
          "o": [
            "48 = a × 6",
            "6 = a × 48",
            "48 = a + 6",
            "48 × 6 = a"
          ],
          "e": "٤٨ = a × ٦، ومنها a = ٨.",
          "d": 0
        },
        {
          "q": "Question : « Combien de fois plus de places dans un bus que dans un camion ? » Quelle équation écris-tu ?",
          "a": "36 = a × 6",
          "o": [
            "36 = a × 6",
            "6 = a × 36",
            "36 = a + 6",
            "36 × 6 = a"
          ],
          "e": "٣٦ = a × ٦، ومنها a = ٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Vérifier une résolution",
      "questions": [
        {
          "q": "Salma écrit 36 ÷ 4 = 9 pour comparer le bus et la voiture. A-t-elle raison ?",
          "a": "Oui, le bus a 9 fois plus de places qu'une voiture",
          "o": [
            "Oui, le bus a 9 fois plus de places qu'une voiture",
            "Non, il faut faire 36 × 4",
            "Non, le bus a 6 fois plus de places",
            "Oui, mais le résultat est 32"
          ],
          "e": "٣٦ ÷ ٤ = ٩ بالضبط، فالأتوبيس ٩ أضعاف السيارة.",
          "d": 0
        },
        {
          "q": "Karim écrit 48 ÷ 6 = 7 pour comparer le métro et le camion. A-t-il raison ?",
          "a": "Non, car 48 ÷ 6 = 8",
          "o": [
            "Non, car 48 ÷ 6 = 8",
            "Oui, car 6 × 7 = 48",
            "Non, car 48 ÷ 6 = 42",
            "Oui, car 48 − 6 = 42"
          ],
          "e": "٦ × ٧ = ٤٢ وليس ٤٨، والصحيح ٤٨ ÷ ٦ = ٨.",
          "d": 0
        },
        {
          "q": "Pour résoudre a × 4 = 36, on calcule 36 ÷ 4. Que vaut a ?",
          "a": "9",
          "o": [
            "9",
            "4",
            "32",
            "40"
          ],
          "e": "٣٦ ÷ ٤ = ٩، إذن a = ٩.",
          "d": 0
        },
        {
          "q": "Pour résoudre 8 × a = 48, faut-il calculer 48 ÷ 8 ou 48 × 8 ?",
          "a": "48 ÷ 8 = 6",
          "o": [
            "48 ÷ 8 = 6",
            "48 × 8 = 384",
            "48 − 8 = 40",
            "48 + 8 = 56"
          ],
          "e": "المجهول عامل، فنجد ٤٨ ÷ ٨ = ٦.",
          "d": 0
        },
        {
          "q": "Dans l'équation a × 2 = 48, que vaut a ?",
          "a": "24",
          "o": [
            "24",
            "46",
            "50",
            "96"
          ],
          "e": "٤٨ ÷ ٢ = ٢٤، إذن a = ٢٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse : comparer les véhicules du tableau",
      "questions": [
        {
          "q": "Quel véhicule a 12 fois plus de places qu'une voiture ?",
          "a": "le métro",
          "o": [
            "le métro",
            "l'autobus",
            "le camion",
            "la moto"
          ],
          "e": "١٢ × ٤ = ٤٨، والمترو هو الذي فيه ٤٨ مقعدًا.",
          "d": 0
        },
        {
          "q": "Quel véhicule a 3 fois plus de places qu'une moto ?",
          "a": "le camion",
          "o": [
            "le camion",
            "la voiture",
            "l'autobus",
            "le métro"
          ],
          "e": "٣ × ٢ = ٦، والشاحنة فيها ٦ مقاعد.",
          "d": 0
        },
        {
          "q": "Combien de fois le métro a-t-il plus de places qu'une moto ?",
          "a": "24 fois",
          "o": [
            "24 fois",
            "46 fois",
            "48 fois",
            "12 fois"
          ],
          "e": "٤٨ ÷ ٢ = ٢٤، إذن ٢٤ مرة.",
          "d": 0
        },
        {
          "q": "Combien de fois le bus a-t-il plus de places qu'un vélo ?",
          "a": "36 fois",
          "o": [
            "36 fois",
            "35 fois",
            "18 fois",
            "48 fois"
          ],
          "e": "٣٦ ÷ ١ = ٣٦، إذن ٣٦ مرة.",
          "d": 0
        },
        {
          "q": "Combien de places y a-t-il en tout dans un bus et un métro ?",
          "a": "84 places",
          "o": [
            "84 places",
            "74 places",
            "12 places",
            "48 places"
          ],
          "e": "٣٦ + ٤٨ = ٨٤ مقعدًا.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-5-4",
  "title": "Propriété commutative de multiplication",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة — الدرس الرابع «Propriété commutative de multiplication» (صفحتان ٧٥ و٧٦). نتعلّم أن تغيير ترتيب عاملي الضرب لا يغيّر الناتج، ونستعمل ذلك في ترتيب ٤٨ سيارة لعبة وفي تقسيم ٤٢ لاعبًا على فرق متساوية.",
  "sections": [
    {
      "icon": "🚗",
      "h": "صفحة ٧٥ — Accès « Nombre de jouet de voiture » : ترتيب ٤٨ سيارة",
      "html": "<p>أحمد عنده ٤٨ سيارة لعبة يريد عرضها في صفوف متساوية وأعمدة متساوية.</p><p>أزواج عوامل ٤٨: ١ × ٤٨، ٢ × ٢٤، ٣ × ١٦، ٤ × ١٢، ٦ × ٨ — وكل زوج يعطي ترتيبًا مختلفًا.</p>"
    },
    {
      "icon": "🔁",
      "h": "صفحة ٧٥ — Construis « Exploration de la propriété commutative »",
      "html": "<p>الخاصية التبادلية للضرب: تغيير ترتيب العاملين لا يغيّر الناتج، أي a × b = b × a.</p><p>مثال: ٦ × ٨ = ٨ × ٦ = ٤٨.</p><p>نشاط البطاقات المرقّمة والجداول يقوده المعلّم (لم يُبنَ عليه سؤال رقمي هنا).</p>"
    },
    {
      "icon": "⚽",
      "h": "صفحة ٧٦ — Fais les liens « Écrire sur les mathématiques » : ٤٢ لاعبًا",
      "html": "<p>٤٢ شخصًا يريدون لعب كرة القدم. بدر يقول: ٦ فرق في كل منها ٧ لاعبين. سلمى تقول: ٧ فرق في كل منها ٦ لاعبين.</p><p>الاثنان على حق: ٦ × ٧ = ٧ × ٦ = ٤٢، والفرق فقط في الترتيب.</p>"
    }
  ],
  "terms": [
    {
      "w": "la propriété commutative",
      "m": "الخاصية التبادلية"
    },
    {
      "w": "un facteur",
      "m": "عامل"
    },
    {
      "w": "le produit",
      "m": "ناتج الضرب"
    },
    {
      "w": "une rangée",
      "m": "صف"
    },
    {
      "w": "une colonne",
      "m": "عمود"
    },
    {
      "w": "un tableau",
      "m": "جدول / مصفوفة"
    },
    {
      "w": "des rangées égales",
      "m": "صفوف متساوية"
    },
    {
      "w": "l'ordre",
      "m": "الترتيب"
    },
    {
      "w": "une équipe",
      "m": "فريق"
    },
    {
      "w": "le même",
      "m": "نفس الشيء"
    }
  ],
  "levels": [
    {
      "title": "Page 75 — Accès : ranger 48 voitures en rangées égales",
      "questions": [
        {
          "q": "Ahmed range ses 48 voitures en 6 rangées égales. Combien de voitures par rangée ?",
          "a": "8",
          "o": [
            "8",
            "6",
            "7",
            "42"
          ],
          "e": "٤٨ ÷ ٦ = ٨، إذن ٨ سيارات في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 8 rangées égales. Combien de voitures par rangée ?",
          "a": "6",
          "o": [
            "6",
            "8",
            "5",
            "40"
          ],
          "e": "٤٨ ÷ ٨ = ٦، إذن ٦ سيارات في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 2 rangées égales. Combien de voitures par rangée ?",
          "a": "24",
          "o": [
            "24",
            "2",
            "46",
            "12"
          ],
          "e": "٤٨ ÷ ٢ = ٢٤ سيارة في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 4 rangées égales. Combien de voitures par rangée ?",
          "a": "12",
          "o": [
            "12",
            "4",
            "44",
            "24"
          ],
          "e": "٤٨ ÷ ٤ = ١٢ سيارة في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 3 rangées égales. Combien de voitures par rangée ?",
          "a": "16",
          "o": [
            "16",
            "3",
            "15",
            "24"
          ],
          "e": "٤٨ ÷ ٣ = ١٦ سيارة في كل صف.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 75 — les paires de facteurs de 48",
      "questions": [
        {
          "q": "Quelle paire de facteurs donne 48 ?",
          "a": "6 et 8",
          "o": [
            "6 et 8",
            "5 et 9",
            "6 et 9",
            "7 et 8"
          ],
          "e": "٦ × ٨ = ٤٨، فهي الزوج الصحيح.",
          "d": 0
        },
        {
          "q": "Quelle paire de facteurs ne donne pas 48 ?",
          "a": "5 et 9",
          "o": [
            "5 et 9",
            "1 et 48",
            "2 et 24",
            "3 et 16"
          ],
          "e": "٥ × ٩ = ٤٥ وليس ٤٨. أما ١ × ٤٨ و٢ × ٢٤ و٣ × ١٦ فكلها ٤٨.",
          "d": 0
        },
        {
          "q": "48 = 1 × ... ?",
          "a": "48",
          "o": [
            "48",
            "47",
            "49",
            "1"
          ],
          "e": "١ × ٤٨ = ٤٨.",
          "d": 0
        },
        {
          "q": "48 = 2 × ... ?",
          "a": "24",
          "o": [
            "24",
            "23",
            "46",
            "12"
          ],
          "e": "٢ × ٢٤ = ٤٨.",
          "d": 0
        },
        {
          "q": "48 = 3 × ... ?",
          "a": "16",
          "o": [
            "16",
            "15",
            "45",
            "19"
          ],
          "e": "٣ × ١٦ = ٤٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "La propriété commutative : de quoi parle-t-elle ?",
      "questions": [
        {
          "q": "Que dit la propriété commutative de la multiplication ?",
          "a": "changer l'ordre des facteurs ne change pas le produit",
          "o": [
            "changer l'ordre des facteurs ne change pas le produit",
            "changer l'ordre des facteurs change le produit",
            "on peut toujours diviser par zéro",
            "multiplier par 1 donne 0"
          ],
          "e": "الخاصية التبادلية: a × b = b × a، أي تغيير الترتيب لا يغيّر الناتج.",
          "d": 0
        },
        {
          "q": "On sait que 4 × 6 = 24. Combien vaut 6 × 4 ?",
          "a": "24",
          "o": [
            "24",
            "10",
            "20",
            "46"
          ],
          "e": "بالخاصية التبادلية ٦ × ٤ = ٤ × ٦ = ٢٤.",
          "d": 0
        },
        {
          "q": "On sait que 7 × 9 = 63. Combien vaut 9 × 7 ?",
          "a": "63",
          "o": [
            "63",
            "16",
            "56",
            "72"
          ],
          "e": "بالخاصية التبادلية ٩ × ٧ = ٦٣.",
          "d": 0
        },
        {
          "q": "Quelle égalité montre la propriété commutative ?",
          "a": "5 × 8 = 8 × 5",
          "o": [
            "5 × 8 = 8 × 5",
            "5 × 8 = 5 + 8",
            "5 × 8 = 8 × 8",
            "5 × 8 = 40 × 1"
          ],
          "e": "٥ × ٨ = ٨ × ٥، وهذا هو تبديل العاملين مع بقاء الناتج.",
          "d": 0
        },
        {
          "q": "Quelle égalité est fausse ?",
          "a": "6 × 7 = 7 × 8",
          "o": [
            "6 × 7 = 7 × 8",
            "3 × 9 = 9 × 3",
            "4 × 5 = 5 × 4",
            "8 × 2 = 2 × 8"
          ],
          "e": "٦ × ٧ = ٤٢ أما ٧ × ٨ = ٥٦، فهما غير متساويين. الباقي كله صحيح بالخاصية التبادلية.",
          "d": 0
        }
      ]
    },
    {
      "title": "Appliquer la propriété commutative",
      "questions": [
        {
          "q": "On sait que 3 × 12 = 36. Combien vaut 12 × 3 ?",
          "a": "36",
          "o": [
            "36",
            "15",
            "24",
            "39"
          ],
          "e": "١٢ × ٣ = ٣ × ١٢ = ٣٦.",
          "d": 0
        },
        {
          "q": "On sait que 8 × 5 = 40. Combien vaut 5 × 8 ?",
          "a": "40",
          "o": [
            "40",
            "13",
            "35",
            "45"
          ],
          "e": "٥ × ٨ = ٨ × ٥ = ٤٠.",
          "d": 0
        },
        {
          "q": "On sait que 6 × 9 = 54. Combien vaut 9 × 6 ?",
          "a": "54",
          "o": [
            "54",
            "15",
            "45",
            "63"
          ],
          "e": "٩ × ٦ = ٦ × ٩ = ٥٤.",
          "d": 0
        },
        {
          "q": "On sait que 4 × 15 = 60. Combien vaut 15 × 4 ?",
          "a": "60",
          "o": [
            "60",
            "19",
            "45",
            "64"
          ],
          "e": "١٥ × ٤ = ٤ × ١٥ = ٦٠.",
          "d": 0
        },
        {
          "q": "On sait que 2 × 24 = 48. Combien vaut 24 × 2 ?",
          "a": "48",
          "o": [
            "48",
            "26",
            "44",
            "50"
          ],
          "e": "٢٤ × ٢ = ٢ × ٢٤ = ٤٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Compléter une égalité avec la propriété commutative",
      "questions": [
        {
          "q": "Quel nombre complète : 6 × 8 = a × 6 ?",
          "a": "8",
          "o": [
            "8",
            "6",
            "48",
            "14"
          ],
          "e": "لأن ٦ × ٨ = ٨ × ٦، إذن a = ٨.",
          "d": 0
        },
        {
          "q": "Quel nombre complète : 5 × 9 = 9 × a ?",
          "a": "5",
          "o": [
            "5",
            "9",
            "45",
            "14"
          ],
          "e": "لأن ٥ × ٩ = ٩ × ٥، إذن a = ٥.",
          "d": 0
        },
        {
          "q": "Quel nombre complète : 12 × 4 = a × 12 ?",
          "a": "4",
          "o": [
            "4",
            "12",
            "48",
            "16"
          ],
          "e": "١٢ × ٤ = ٤ × ١٢، إذن a = ٤.",
          "d": 0
        },
        {
          "q": "Quel nombre complète : a × 7 = 7 × 15 ?",
          "a": "15",
          "o": [
            "15",
            "7",
            "105",
            "22"
          ],
          "e": "a × ٧ = ٧ × ١٥ تعني a = ١٥.",
          "d": 0
        },
        {
          "q": "Quel nombre complète : 8 × a = 6 × 8 ?",
          "a": "6",
          "o": [
            "6",
            "8",
            "48",
            "14"
          ],
          "e": "٨ × a = ٦ × ٨ تعني a = ٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 76 — le problème des 42 joueurs de football",
      "questions": [
        {
          "q": "Page 76 : Badr forme 6 équipes de 7 personnes avec 42 joueurs. Combien de joueurs y a-t-il en tout ?",
          "a": "42",
          "o": [
            "42",
            "13",
            "36",
            "49"
          ],
          "e": "٦ × ٧ = ٤٢ لاعبًا.",
          "d": 0
        },
        {
          "q": "Page 76 : Salma forme 7 équipes de 6 personnes avec 42 joueurs. Combien de joueurs y a-t-il en tout ?",
          "a": "42",
          "o": [
            "42",
            "13",
            "36",
            "48"
          ],
          "e": "٧ × ٦ = ٤٢ لاعبًا.",
          "d": 0
        },
        {
          "q": "Page 76 : qui a raison entre Badr (6 équipes de 7) et Salma (7 équipes de 6) ?",
          "a": "les deux, car 6 × 7 = 7 × 6 = 42",
          "o": [
            "les deux, car 6 × 7 = 7 × 6 = 42",
            "seulement Badr",
            "seulement Salma",
            "aucun des deux, car il faut 6 équipes de 6"
          ],
          "e": "بالخاصية التبادلية ٦ × ٧ = ٧ × ٦ = ٤٢، فالاثنان صحيحان.",
          "d": 0
        },
        {
          "q": "Avec 42 joueurs, combien d'équipes de 7 peut-on former ?",
          "a": "6 équipes",
          "o": [
            "6 équipes",
            "7 équipes",
            "5 équipes",
            "35 équipes"
          ],
          "e": "٤٢ ÷ ٧ = ٦ فرق.",
          "d": 0
        },
        {
          "q": "Avec 42 joueurs, combien d'équipes de 6 peut-on former ?",
          "a": "7 équipes",
          "o": [
            "7 équipes",
            "6 équipes",
            "8 équipes",
            "36 équipes"
          ],
          "e": "٤٢ ÷ ٦ = ٧ فرق.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 75 — autres rangées égales pour les 48 voitures",
      "questions": [
        {
          "q": "Ahmed range ses 48 voitures en 12 rangées égales. Combien de voitures par rangée ?",
          "a": "4",
          "o": [
            "4",
            "12",
            "36",
            "6"
          ],
          "e": "٤٨ ÷ ١٢ = ٤ سيارات في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 16 rangées égales. Combien de voitures par rangée ?",
          "a": "3",
          "o": [
            "3",
            "16",
            "13",
            "6"
          ],
          "e": "٤٨ ÷ ١٦ = ٣ سيارات في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 24 rangées égales. Combien de voitures par rangée ?",
          "a": "2",
          "o": [
            "2",
            "24",
            "22",
            "4"
          ],
          "e": "٤٨ ÷ ٢٤ = ٢ سيارتان في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 48 rangées égales. Combien de voitures par rangée ?",
          "a": "1",
          "o": [
            "1",
            "48",
            "2",
            "0"
          ],
          "e": "٤٨ ÷ ٤٨ = ١ سيارة في كل صف.",
          "d": 0
        },
        {
          "q": "Ahmed range ses 48 voitures en 6 rangées de 8. Combien de voitures en tout ?",
          "a": "48",
          "o": [
            "48",
            "14",
            "42",
            "54"
          ],
          "e": "٦ × ٨ = ٤٨ سيارة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Deux écritures, un seul produit",
      "questions": [
        {
          "q": "9 × 4 et 4 × 9 ont le même produit. Lequel ?",
          "a": "36",
          "o": [
            "36",
            "13",
            "32",
            "40"
          ],
          "e": "٩ × ٤ = ٤ × ٩ = ٣٦.",
          "d": 0
        },
        {
          "q": "7 × 8 et 8 × 7 ont le même produit. Lequel ?",
          "a": "56",
          "o": [
            "56",
            "15",
            "48",
            "64"
          ],
          "e": "٧ × ٨ = ٨ × ٧ = ٥٦.",
          "d": 0
        },
        {
          "q": "6 × 7 et 7 × 6 ont le même produit. Lequel ?",
          "a": "42",
          "o": [
            "42",
            "13",
            "36",
            "49"
          ],
          "e": "٦ × ٧ = ٧ × ٦ = ٤٢.",
          "d": 0
        },
        {
          "q": "5 × 12 et 12 × 5 ont le même produit. Lequel ?",
          "a": "60",
          "o": [
            "60",
            "17",
            "50",
            "65"
          ],
          "e": "٥ × ١٢ = ١٢ × ٥ = ٦٠.",
          "d": 0
        },
        {
          "q": "3 × 16 et 16 × 3 ont le même produit. Lequel ?",
          "a": "48",
          "o": [
            "48",
            "19",
            "45",
            "51"
          ],
          "e": "٣ × ١٦ = ١٦ × ٣ = ٤٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Lignes et colonnes d'un tableau de points",
      "questions": [
        {
          "q": "Un tableau a 6 lignes et 8 colonnes de points. Comment s'écrit le nombre total de points ?",
          "a": "6 × 8 = 48",
          "o": [
            "6 × 8 = 48",
            "6 + 8 = 48",
            "8 × 8 = 48",
            "6 × 6 = 48"
          ],
          "e": "عدد النقاط = عدد الصفوف × عدد الأعمدة = ٦ × ٨ = ٤٨.",
          "d": 0
        },
        {
          "q": "Un tableau a 8 lignes et 6 colonnes de points. Combien de points en tout ?",
          "a": "48 points",
          "o": [
            "48 points",
            "14 points",
            "64 points",
            "36 points"
          ],
          "e": "٨ × ٦ = ٤٨ نقطة.",
          "d": 0
        },
        {
          "q": "Les deux tableaux (6 lignes × 8 colonnes et 8 lignes × 6 colonnes) ont-ils le même nombre de points ?",
          "a": "oui, 48 points chacun",
          "o": [
            "oui, 48 points chacun",
            "non, l'un a 48 et l'autre 64",
            "non, l'un a 48 et l'autre 36",
            "oui, 14 points chacun"
          ],
          "e": "٦ × ٨ = ٨ × ٦ = ٤٨، فعدد النقاط نفسه.",
          "d": 0
        },
        {
          "q": "Un tableau a 4 lignes et 12 colonnes de points. Combien de points en tout ?",
          "a": "48 points",
          "o": [
            "48 points",
            "16 points",
            "44 points",
            "52 points"
          ],
          "e": "٤ × ١٢ = ٤٨ نقطة.",
          "d": 0
        },
        {
          "q": "Un tableau a 12 lignes et 4 colonnes de points. Combien de points en tout ?",
          "a": "48 points",
          "o": [
            "48 points",
            "16 points",
            "44 points",
            "52 points"
          ],
          "e": "١٢ × ٤ = ٤٨ نقطة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse sur la propriété commutative",
      "questions": [
        {
          "q": "On sait que 48 = 6 × 8. Quelle autre écriture donne aussi 48 ?",
          "a": "8 × 6",
          "o": [
            "8 × 6",
            "6 + 8",
            "8 × 8",
            "6 × 6"
          ],
          "e": "٤٨ = ٨ × ٦ بالخاصية التبادلية.",
          "d": 0
        },
        {
          "q": "On sait que 36 = 4 × 9. Quelle autre écriture donne aussi 36 ?",
          "a": "9 × 4",
          "o": [
            "9 × 4",
            "4 + 9",
            "9 × 9",
            "4 × 4"
          ],
          "e": "٣٦ = ٩ × ٤ بالخاصية التبادلية.",
          "d": 0
        },
        {
          "q": "On sait que 45 = 5 × 9. Quelle autre écriture donne aussi 45 ?",
          "a": "9 × 5",
          "o": [
            "9 × 5",
            "5 + 9",
            "9 × 9",
            "5 × 5"
          ],
          "e": "٤٥ = ٩ × ٥ بالخاصية التبادلية.",
          "d": 0
        },
        {
          "q": "Quelle paire de facteurs donne 36 ?",
          "a": "6 et 6",
          "o": [
            "6 et 6",
            "5 et 7",
            "4 et 8",
            "7 et 7"
          ],
          "e": "٦ × ٦ = ٣٦. أما ٥ × ٧ = ٣٥ و٤ × ٨ = ٣٢ و٧ × ٧ = ٤٩.",
          "d": 0
        },
        {
          "q": "À quoi sert la propriété commutative de la multiplication ?",
          "a": "à changer l'ordre des facteurs pour calculer plus facilement",
          "o": [
            "à changer l'ordre des facteurs pour calculer plus facilement",
            "à changer le résultat du produit",
            "à transformer une multiplication en addition",
            "à rendre le produit toujours égal à 1"
          ],
          "e": "الخاصية التبادلية تسمح بتبديل العاملين لتسهيل الحساب مع بقاء الناتج نفسه.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-5-5",
  "title": "La propriété d'identité et la propriété de zéro de multiplication",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة — الدرس الخامس «La propriété d'identité et la propriété de zéro de multiplication» (صفحتان ٧٧ و٧٨). نتعلّم أن الضرب في ١ لا يغيّر العدد، والضرب في ٠ يعطي ٠، ثم نكتشف قاعدة إضافة الأصفار عند الضرب في ١٠ و١٠٠ و١٠٠٠.",
  "sections": [
    {
      "icon": "🔢",
      "h": "صفحة ٧٧ — Accès « Calcul mental » : الضرب في ١ والضرب في ٠",
      "html": "<p>حساب ذهني: ٥ × ١ = ٥، ١٢ × ١ = ١٢، ٦٧٢ × ١ = ٦٧٢.</p><p>و ٨ × ٠ = ٠، ١٦ × ٠ = ٠، ٧٥٨ × ٠ = ٠.</p><p>النتيجة: الضرب في ١ يعطي العدد نفسه (خاصية المحايد)، والضرب في ٠ يعطي ٠ (خاصية الصفر).</p>"
    },
    {
      "icon": "🧠",
      "h": "صفحة ٧٧ — Construis « Multiplication de calcul mental »",
      "html": "<p>نص فيه فراغات يقودها المعلّم عن سرعة المترو مقارنة بالمشي (لم تُطبع فيه أعداد، فلم يُبنَ عليه سؤال رقمي).</p>"
    },
    {
      "icon": "🏛️",
      "h": "صفحة ٧٨ — « Modèles de valeur de position »",
      "html": "<p>١ × ٤ = ٤، ١٠ × ٤ = ٤٠، ١٠٠ × ٤ = ٤٠٠، ١٠٠٠ × ٤ = ٤٠٠٠.</p><p>مع جدول القيمة المكانية: آحاد، عشرات، مئات، آلاف. كلما ضربنا في ١٠ أضفنا صفرًا واحدًا.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٧٨ — Fais les liens « En écrivant sur les mathématiques » : طارق",
      "html": "<p>طارق يقول إن ٩ × ١٠٠٠ = ٩٠٠، وهذا خطأ: ٩ × ١٠٠٠ = ٩٠٠٠ لأن ١٠٠٠ فيه ثلاثة أصفار فنضيف ثلاثة أصفار إلى ٩.</p>"
    }
  ],
  "terms": [
    {
      "w": "la propriété d'identité",
      "m": "خاصية المحايد (الضرب في ١)"
    },
    {
      "w": "la propriété de zéro",
      "m": "خاصية الصفر (الضرب في ٠)"
    },
    {
      "w": "le calcul mental",
      "m": "الحساب الذهني"
    },
    {
      "w": "la valeur de position",
      "m": "القيمة المكانية"
    },
    {
      "w": "des milliers",
      "m": "آلاف"
    },
    {
      "w": "des centaines",
      "m": "مئات"
    },
    {
      "w": "des dizaines",
      "m": "عشرات"
    },
    {
      "w": "des unités",
      "m": "آحاد"
    },
    {
      "w": "un zéro",
      "m": "صفر"
    },
    {
      "w": "un modèle",
      "m": "نموذج"
    }
  ],
  "levels": [
    {
      "title": "Page 77 — Accès : multiplier par 1",
      "questions": [
        {
          "q": "Calcul mental de la page 77 : combien font 5 × 1 ?",
          "a": "5",
          "o": [
            "5",
            "1",
            "6",
            "0"
          ],
          "e": "٥ × ١ = ٥، فالضرب في ١ لا يغيّر العدد.",
          "d": 0
        },
        {
          "q": "Calcul mental de la page 77 : combien font 12 × 1 ?",
          "a": "12",
          "o": [
            "12",
            "1",
            "13",
            "0"
          ],
          "e": "١٢ × ١ = ١٢.",
          "d": 0
        },
        {
          "q": "Calcul mental de la page 77 : combien font 672 × 1 ?",
          "a": "672",
          "o": [
            "672",
            "1",
            "673",
            "0"
          ],
          "e": "٦٧٢ × ١ = ٦٧٢.",
          "d": 0
        },
        {
          "q": "Que remarques-tu quand tu multiplies un nombre par 1 ?",
          "a": "on obtient le même nombre",
          "o": [
            "on obtient le même nombre",
            "on obtient toujours 0",
            "on obtient le double",
            "on obtient 1"
          ],
          "e": "الضرب في ١ لا يغيّر العدد: a × ١ = a، وهي خاصية المحايد.",
          "d": 0
        },
        {
          "q": "Combien font 1 × 47 ?",
          "a": "47",
          "o": [
            "47",
            "1",
            "48",
            "0"
          ],
          "e": "١ × ٤٧ = ٤٧.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 77 — Accès : multiplier par 0",
      "questions": [
        {
          "q": "Calcul mental de la page 77 : combien font 8 × 0 ?",
          "a": "0",
          "o": [
            "0",
            "8",
            "1",
            "80"
          ],
          "e": "٨ × ٠ = ٠.",
          "d": 0
        },
        {
          "q": "Calcul mental de la page 77 : combien font 16 × 0 ?",
          "a": "0",
          "o": [
            "0",
            "16",
            "1",
            "160"
          ],
          "e": "١٦ × ٠ = ٠.",
          "d": 0
        },
        {
          "q": "Calcul mental de la page 77 : combien font 758 × 0 ?",
          "a": "0",
          "o": [
            "0",
            "758",
            "1",
            "7580"
          ],
          "e": "٧٥٨ × ٠ = ٠.",
          "d": 0
        },
        {
          "q": "Que donne toujours un nombre multiplié par 0 ?",
          "a": "0",
          "o": [
            "0",
            "le même nombre",
            "1",
            "10"
          ],
          "e": "a × ٠ = ٠ دائمًا، وهي خاصية الصفر.",
          "d": 0
        },
        {
          "q": "Combien font 0 × 63 ?",
          "a": "0",
          "o": [
            "0",
            "63",
            "1",
            "630"
          ],
          "e": "٠ × ٦٣ = ٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Nommer les deux propriétés",
      "questions": [
        {
          "q": "Comment s'appelle la propriété qui dit que a × 1 = a ?",
          "a": "la propriété d'identité",
          "o": [
            "la propriété d'identité",
            "la propriété de zéro",
            "la propriété commutative",
            "la propriété associative"
          ],
          "e": "a × ١ = a هي خاصية المحايد (propriété d'identité).",
          "d": 0
        },
        {
          "q": "Comment s'appelle la propriété qui dit que a × 0 = 0 ?",
          "a": "la propriété de zéro",
          "o": [
            "la propriété de zéro",
            "la propriété d'identité",
            "la propriété commutative",
            "la propriété associative"
          ],
          "e": "a × ٠ = ٠ هي خاصية الصفر (propriété de zéro).",
          "d": 0
        },
        {
          "q": "Quelle égalité illustre la propriété d'identité ?",
          "a": "9 × 1 = 9",
          "o": [
            "9 × 1 = 9",
            "9 × 0 = 0",
            "9 × 2 = 18",
            "9 + 1 = 10"
          ],
          "e": "٩ × ١ = ٩ تُظهر أن الضرب في ١ لا يغيّر العدد.",
          "d": 0
        },
        {
          "q": "Quelle égalité illustre la propriété de zéro ?",
          "a": "9 × 0 = 0",
          "o": [
            "9 × 0 = 0",
            "9 × 1 = 9",
            "9 × 2 = 18",
            "9 + 0 = 9"
          ],
          "e": "٩ × ٠ = ٠ تُظهر أن الضرب في ٠ يعطي ٠.",
          "d": 0
        },
        {
          "q": "Quelle égalité est fausse ?",
          "a": "5 × 1 = 0",
          "o": [
            "5 × 1 = 0",
            "5 × 0 = 0",
            "5 × 1 = 5",
            "0 × 5 = 0"
          ],
          "e": "٥ × ١ = ٥ وليس ٠، فهي العبارة الخاطئة. أما ٥ × ٠ = ٠ و٠ × ٥ = ٠ فصحيحتان.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 78 — Modèles de valeur de position : multiplier 4 par 1, 10, 100, 1000",
      "questions": [
        {
          "q": "Page 78 : combien font 1 × 4 ?",
          "a": "4",
          "o": [
            "4",
            "1",
            "14",
            "40"
          ],
          "e": "١ × ٤ = ٤.",
          "d": 0
        },
        {
          "q": "Page 78 : combien font 10 × 4 ?",
          "a": "40",
          "o": [
            "40",
            "14",
            "4",
            "400"
          ],
          "e": "١٠ × ٤ = ٤٠.",
          "d": 0
        },
        {
          "q": "Page 78 : combien font 100 × 4 ?",
          "a": "400",
          "o": [
            "400",
            "40",
            "104",
            "4000"
          ],
          "e": "١٠٠ × ٤ = ٤٠٠.",
          "d": 0
        },
        {
          "q": "Page 78 : combien font 1000 × 4 ?",
          "a": "4000",
          "o": [
            "4000",
            "400",
            "1004",
            "40"
          ],
          "e": "١٠٠٠ × ٤ = ٤٠٠٠.",
          "d": 0
        },
        {
          "q": "En multipliant 4 par 10, combien de zéros ajoute-t-on au résultat ?",
          "a": "1 zéro",
          "o": [
            "1 zéro",
            "2 zéros",
            "3 zéros",
            "aucun zéro"
          ],
          "e": "١٠ × ٤ = ٤٠، أُضيف صفر واحد.",
          "d": 0
        }
      ]
    },
    {
      "title": "La règle des zéros avec 10, 100 et 1000",
      "questions": [
        {
          "q": "Combien font 10 × 7 ?",
          "a": "70",
          "o": [
            "70",
            "17",
            "7",
            "700"
          ],
          "e": "١٠ × ٧ = ٧٠، صفر واحد.",
          "d": 0
        },
        {
          "q": "Combien font 100 × 7 ?",
          "a": "700",
          "o": [
            "700",
            "70",
            "107",
            "7000"
          ],
          "e": "١٠٠ × ٧ = ٧٠٠، صفران.",
          "d": 0
        },
        {
          "q": "Combien font 1000 × 7 ?",
          "a": "7000",
          "o": [
            "7000",
            "700",
            "1007",
            "70"
          ],
          "e": "١٠٠٠ × ٧ = ٧٠٠٠، ثلاثة أصفار.",
          "d": 0
        },
        {
          "q": "Combien font 10 × 35 ?",
          "a": "350",
          "o": [
            "350",
            "45",
            "3500",
            "35"
          ],
          "e": "١٠ × ٣٥ = ٣٥٠.",
          "d": 0
        },
        {
          "q": "Combien font 100 × 35 ?",
          "a": "3500",
          "o": [
            "3500",
            "350",
            "135",
            "35000"
          ],
          "e": "١٠٠ × ٣٥ = ٣٥٠٠، نضيف صفرين.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 78 — Fais les liens : corriger l'erreur de Tarek",
      "questions": [
        {
          "q": "Tarek dit que 9 × 1000 = 900. Que lui réponds-tu ?",
          "a": "c'est faux, 9 × 1000 = 9000",
          "o": [
            "c'est faux, 9 × 1000 = 9000",
            "c'est vrai, 9 × 1000 = 900",
            "c'est faux, 9 × 1000 = 90",
            "c'est vrai, mais seulement avec 9 × 100"
          ],
          "e": "٩ × ١٠٠٠ = ٩٠٠٠ لأن ١٠٠٠ فيه ثلاثة أصفار.",
          "d": 0
        },
        {
          "q": "Combien vaut 9 × 1000 ?",
          "a": "9000",
          "o": [
            "9000",
            "900",
            "90",
            "90000"
          ],
          "e": "٩ × ١٠٠٠ = ٩٠٠٠.",
          "d": 0
        },
        {
          "q": "Combien vaut 9 × 100 ?",
          "a": "900",
          "o": [
            "900",
            "9000",
            "90",
            "90 000"
          ],
          "e": "٩ × ١٠٠ = ٩٠٠، صفران.",
          "d": 0
        },
        {
          "q": "Combien vaut 9 × 10 ?",
          "a": "90",
          "o": [
            "90",
            "900",
            "19",
            "9"
          ],
          "e": "٩ × ١٠ = ٩٠.",
          "d": 0
        },
        {
          "q": "Pourquoi 9 × 1000 n'est-il pas égal à 900 ?",
          "a": "parce que 1000 a trois zéros, donc le produit a trois zéros après le 9",
          "o": [
            "parce que 1000 a trois zéros, donc le produit a trois zéros après le 9",
            "parce que 9 × 1000 = 90",
            "parce qu'on ne peut pas multiplier par 1000",
            "parce que 1000 × 9 = 9000 seulement avec 10"
          ],
          "e": "كل صفر في ١٠٠٠ يضاف إلى الناتج: ٩ × ١٠٠٠ = ٩٠٠٠، وليس ٩٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "La propriété d'identité appliquée",
      "questions": [
        {
          "q": "Combien font 34 × 1 ?",
          "a": "34",
          "o": [
            "34",
            "1",
            "35",
            "0"
          ],
          "e": "٣٤ × ١ = ٣٤.",
          "d": 0
        },
        {
          "q": "Combien font 1 × 250 ?",
          "a": "250",
          "o": [
            "250",
            "1",
            "251",
            "0"
          ],
          "e": "١ × ٢٥٠ = ٢٥٠.",
          "d": 0
        },
        {
          "q": "Combien font 1000 × 1 ?",
          "a": "1000",
          "o": [
            "1000",
            "1",
            "1001",
            "0"
          ],
          "e": "١٠٠٠ × ١ = ١٠٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 1 × 1 ?",
          "a": "1",
          "o": [
            "1",
            "0",
            "2",
            "11"
          ],
          "e": "١ × ١ = ١.",
          "d": 0
        },
        {
          "q": "Combien font 0 × 1 ?",
          "a": "0",
          "o": [
            "0",
            "1",
            "10",
            "2"
          ],
          "e": "٠ × ١ = ٠، لأن أحد العاملين صفر.",
          "d": 0
        }
      ]
    },
    {
      "title": "La propriété de zéro appliquée",
      "questions": [
        {
          "q": "Combien font 34 × 0 ?",
          "a": "0",
          "o": [
            "0",
            "34",
            "1",
            "340"
          ],
          "e": "٣٤ × ٠ = ٠.",
          "d": 0
        },
        {
          "q": "Combien font 0 × 250 ?",
          "a": "0",
          "o": [
            "0",
            "250",
            "1",
            "2500"
          ],
          "e": "٠ × ٢٥٠ = ٠.",
          "d": 0
        },
        {
          "q": "Combien font 1000 × 0 ?",
          "a": "0",
          "o": [
            "0",
            "1000",
            "1",
            "10 000"
          ],
          "e": "١٠٠٠ × ٠ = ٠.",
          "d": 0
        },
        {
          "q": "Combien font (5 × 0) + 7 ?",
          "a": "7",
          "o": [
            "7",
            "0",
            "12",
            "57"
          ],
          "e": "٥ × ٠ = ٠، ثم ٠ + ٧ = ٧.",
          "d": 0
        },
        {
          "q": "Combien font (8 × 1) + (8 × 0) ?",
          "a": "8",
          "o": [
            "8",
            "16",
            "0",
            "9"
          ],
          "e": "٨ × ١ = ٨ و٨ × ٠ = ٠، إذن ٨ + ٠ = ٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 78 — la valeur de position du chiffre 4",
      "questions": [
        {
          "q": "Dans le nombre 4000, à quelle position se trouve le chiffre 4 ?",
          "a": "à la position des milliers",
          "o": [
            "à la position des milliers",
            "à la position des centaines",
            "à la position des dizaines",
            "à la position des unités"
          ],
          "e": "في ٤٠٠٠ الرقم ٤ في خانة الآلاف، لأن ٤٠٠٠ = ٤ × ١٠٠٠.",
          "d": 0
        },
        {
          "q": "4000 = 4 × ... ?",
          "a": "1000",
          "o": [
            "1000",
            "100",
            "10",
            "1"
          ],
          "e": "٤٠٠٠ = ٤ × ١٠٠٠.",
          "d": 0
        },
        {
          "q": "400 = 4 × ... ?",
          "a": "100",
          "o": [
            "100",
            "1000",
            "10",
            "1"
          ],
          "e": "٤٠٠ = ٤ × ١٠٠.",
          "d": 0
        },
        {
          "q": "40 = 4 × ... ?",
          "a": "10",
          "o": [
            "10",
            "100",
            "1000",
            "1"
          ],
          "e": "٤٠ = ٤ × ١٠.",
          "d": 0
        },
        {
          "q": "4 = 4 × ... ?",
          "a": "1",
          "o": [
            "1",
            "10",
            "100",
            "0"
          ],
          "e": "٤ = ٤ × ١، وهي خاصية المحايد.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse : identité, zéro et zéros du produit",
      "questions": [
        {
          "q": "Quel nombre multiplié par 1 donne 82 ?",
          "a": "82",
          "o": [
            "82",
            "1",
            "83",
            "0"
          ],
          "e": "٨٢ × ١ = ٨٢.",
          "d": 0
        },
        {
          "q": "Quel nombre multiplié par 0 donne 0 ?",
          "a": "n'importe quel nombre",
          "o": [
            "n'importe quel nombre",
            "0 seulement",
            "1 seulement",
            "10 seulement"
          ],
          "e": "أي عدد مضروب في ٠ يعطي ٠، فكل الأعداد تحقق ذلك.",
          "d": 0
        },
        {
          "q": "Combien font 10 × 1000 ?",
          "a": "10 000",
          "o": [
            "10 000",
            "1000",
            "100 000",
            "1010"
          ],
          "e": "١٠ × ١٠٠٠ = ١٠ ٠٠٠، نضيف صفرًا إلى ١٠٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 100 × 100 ?",
          "a": "10 000",
          "o": [
            "10 000",
            "200",
            "1000",
            "100 000"
          ],
          "e": "١٠٠ × ١٠٠ = ١٠ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 7 × 1000 ?",
          "a": "7000",
          "o": [
            "7000",
            "700",
            "70",
            "1007"
          ],
          "e": "٧ × ١٠٠٠ = ٧٠٠٠، ثلاثة أصفار.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-5-6",
  "title": "Propriété associative de la multiplication",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة — الدرس السادس «Propriété associative de la multiplication» (صفحتان ٧٩ و٨٠). نتعلّم أن نضع الأقواس حول أي عاملين في ضرب من ثلاثة عوامل دون أن يتغيّر الناتج، ونستعمل ذلك لتسهيل الحساب.",
  "sections": [
    {
      "icon": "⚫",
      "h": "صفحة ٧٩ — Accès « Les cartes avec des points »",
      "html": "<p>الصورة: ١٠ بطاقات في صفّين (٢ × ٥)، وعلى كل بطاقة ٥ نقاط (أربع في الأركان وواحدة في الوسط).</p><p>عدد النقاط = ١٠ × ٥ = ٥٠، ويمكن كتابتها ٢ × ٥ × ٥ = ٥٠.</p>"
    },
    {
      "icon": "🧩",
      "h": "صفحة ٧٩ — Construis « Découvrir la propriété associative »",
      "html": "<p>المسألة ١: ٣ × ٢ × ٤ = ٢٤. المسألة ٢: ٤ × ٢ × ٣ = ٢٤.</p><p>ثم نضع الأقواس حول العاملين الذين نضربهما أولًا: (٣ × ٢) × ٤ أو ٣ × (٢ × ٤)، والناتج لا يتغيّر.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٧٩-٨٠ — « Application de la propriété associative » : عشرة تمارين",
      "html": "<p>١. ٣ × ٢ × ٥ = ٣٠ — ٢. ٤ × ٦ × ٢ = ٤٨ — ٣. ٢ × ٩ × ٣ = ٥٤ — ٤. ٣ × ٢ × ٣ = ١٨ — ٥. ٤ × ٣ × ٧ = ٨٤</p><p>٦. ٤ × ٥ × ٦ = ١٢٠ — ٧. ٢ × ٥ × ٨ = ٨٠ — ٨. ٣ × ٤ × ٥ = ٦٠ — ٩. ٣ × ٣ × ٧ = ٦٣ — ١٠. ٢ × ٢ × ٩ = ٣٦</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٨٠ — Fais les liens « Rédaction sur les mathématiques » : فاروق",
      "html": "<p>فاروق يحل ٢ × ٧ × ٤ ويبدأ بـ ٢ × ٧ = ١٤، فنكتب (٢ × ٧) × ٤.</p><p>ثم ١٤ × ٤ = ٥٦. وطريقة أخرى: (٢ × ٤) × ٧ = ٨ × ٧ = ٥٦، أو (٧ × ٤) × ٢ = ٢٨ × ٢ = ٥٦.</p>"
    }
  ],
  "terms": [
    {
      "w": "la propriété associative",
      "m": "الخاصية التجميعية"
    },
    {
      "w": "les parenthèses",
      "m": "الأقواس"
    },
    {
      "w": "un facteur",
      "m": "عامل"
    },
    {
      "w": "le produit",
      "m": "ناتج الضرب"
    },
    {
      "w": "grouper",
      "m": "يجمّع"
    },
    {
      "w": "commencer par",
      "m": "يبدأ بـ"
    },
    {
      "w": "une autre façon",
      "m": "طريقة أخرى"
    },
    {
      "w": "une carte",
      "m": "بطاقة"
    },
    {
      "w": "un point",
      "m": "نقطة"
    },
    {
      "w": "facilement",
      "m": "بسهولة"
    }
  ],
  "levels": [
    {
      "title": "Page 79 — Accès : compter les points des cartes",
      "questions": [
        {
          "q": "Dans l'image de la page 79, combien de cartes y a-t-il ?",
          "a": "10 cartes",
          "o": [
            "10 cartes",
            "5 cartes",
            "2 cartes",
            "8 cartes"
          ],
          "e": "الصورة فيها ١٠ بطاقات: صفّان في كل صف ٥ بطاقات.",
          "d": 0
        },
        {
          "q": "Sur chaque carte de l'image, combien de points y a-t-il ?",
          "a": "5 points",
          "o": [
            "5 points",
            "4 points",
            "6 points",
            "10 points"
          ],
          "e": "كل بطاقة عليها ٥ نقاط: أربع في الأركان وواحدة في الوسط.",
          "d": 0
        },
        {
          "q": "Combien de points y a-t-il en tout dans l'image de la page 79 ?",
          "a": "50 points",
          "o": [
            "50 points",
            "10 points",
            "25 points",
            "15 points"
          ],
          "e": "١٠ بطاقات × ٥ نقاط = ٥٠ نقطة.",
          "d": 0
        },
        {
          "q": "Quelle écriture donne le nombre total de points de l'image ?",
          "a": "10 × 5 = 50",
          "o": [
            "10 × 5 = 50",
            "10 + 5 = 50",
            "10 × 10 = 50",
            "5 × 5 = 50"
          ],
          "e": "عدد البطاقات × عدد نقاط البطاقة = ١٠ × ٥ = ٥٠.",
          "d": 0
        },
        {
          "q": "Si on compte 2 rangées de 5 cartes portant 5 points chacune, quelle écriture donne le total ?",
          "a": "2 × 5 × 5 = 50",
          "o": [
            "2 × 5 × 5 = 50",
            "2 + 5 + 5 = 50",
            "2 × 5 = 50",
            "5 × 5 = 50"
          ],
          "e": "٢ × ٥ × ٥ = ١٠ × ٥ = ٥٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 79 — Construis : les deux premiers problèmes",
      "questions": [
        {
          "q": "Page 79, problème 1 : combien font 3 × 2 × 4 ?",
          "a": "24",
          "o": [
            "24",
            "9",
            "20",
            "28"
          ],
          "e": "٣ × ٢ = ٦ ثم ٦ × ٤ = ٢٤.",
          "d": 0
        },
        {
          "q": "Dans 3 × 2 × 4, combien font (3 × 2) × 4 ?",
          "a": "24",
          "o": [
            "24",
            "9",
            "14",
            "48"
          ],
          "e": "(٣ × ٢) = ٦ و٦ × ٤ = ٢٤.",
          "d": 0
        },
        {
          "q": "Dans 3 × 2 × 4, combien font 3 × (2 × 4) ?",
          "a": "24",
          "o": [
            "24",
            "9",
            "20",
            "32"
          ],
          "e": "٢ × ٤ = ٨ و٣ × ٨ = ٢٤.",
          "d": 0
        },
        {
          "q": "Page 79, problème 2 : combien font 4 × 2 × 3 ?",
          "a": "24",
          "o": [
            "24",
            "9",
            "20",
            "26"
          ],
          "e": "٤ × ٢ = ٨ ثم ٨ × ٣ = ٢٤.",
          "d": 0
        },
        {
          "q": "Les deux problèmes (3 × 2 × 4 et 4 × 2 × 3) donnent-ils le même produit ?",
          "a": "oui, 24 dans les deux cas",
          "o": [
            "oui, 24 dans les deux cas",
            "non, l'un donne 24 et l'autre 26",
            "non, l'un donne 24 et l'autre 20",
            "oui, 9 dans les deux cas"
          ],
          "e": "٣ × ٢ × ٤ = ٢٤ و٤ × ٢ × ٣ = ٢٤، فالناتج نفسه.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 79 — items 1 à 5 : calculer un produit de trois facteurs",
      "questions": [
        {
          "q": "Page 79, item 1 : combien font 3 × 2 × 5 ?",
          "a": "30",
          "o": [
            "30",
            "10",
            "25",
            "35"
          ],
          "e": "٣ × ٢ = ٦ ثم ٦ × ٥ = ٣٠.",
          "d": 0
        },
        {
          "q": "Page 79, item 2 : combien font 4 × 6 × 2 ?",
          "a": "48",
          "o": [
            "48",
            "12",
            "44",
            "52"
          ],
          "e": "٤ × ٦ = ٢٤ ثم ٢٤ × ٢ = ٤٨.",
          "d": 0
        },
        {
          "q": "Page 79, item 3 : combien font 2 × 9 × 3 ?",
          "a": "54",
          "o": [
            "54",
            "14",
            "45",
            "63"
          ],
          "e": "٢ × ٩ = ١٨ ثم ١٨ × ٣ = ٥٤.",
          "d": 0
        },
        {
          "q": "Page 79, item 4 : combien font 3 × 2 × 3 ?",
          "a": "18",
          "o": [
            "18",
            "8",
            "15",
            "21"
          ],
          "e": "٣ × ٢ = ٦ ثم ٦ × ٣ = ١٨.",
          "d": 0
        },
        {
          "q": "Page 79, item 5 : combien font 4 × 3 × 7 ?",
          "a": "84",
          "o": [
            "84",
            "14",
            "70",
            "98"
          ],
          "e": "٤ × ٣ = ١٢ ثم ١٢ × ٧ = ٨٤.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 79-80 — items 6 à 10 : calculer un produit de trois facteurs",
      "questions": [
        {
          "q": "Page 79, item 6 : combien font 4 × 5 × 6 ?",
          "a": "120",
          "o": [
            "120",
            "15",
            "100",
            "140"
          ],
          "e": "٤ × ٥ = ٢٠ ثم ٢٠ × ٦ = ١٢٠.",
          "d": 0
        },
        {
          "q": "Page 79, item 7 : combien font 2 × 5 × 8 ?",
          "a": "80",
          "o": [
            "80",
            "15",
            "70",
            "90"
          ],
          "e": "٢ × ٥ = ١٠ ثم ١٠ × ٨ = ٨٠.",
          "d": 0
        },
        {
          "q": "Page 79, item 8 : combien font 3 × 4 × 5 ?",
          "a": "60",
          "o": [
            "60",
            "12",
            "50",
            "70"
          ],
          "e": "٣ × ٤ = ١٢ ثم ١٢ × ٥ = ٦٠.",
          "d": 0
        },
        {
          "q": "Page 80, item 9 : combien font 3 × 3 × 7 ?",
          "a": "63",
          "o": [
            "63",
            "13",
            "54",
            "72"
          ],
          "e": "٣ × ٣ = ٩ ثم ٩ × ٧ = ٦٣.",
          "d": 0
        },
        {
          "q": "Page 80, item 10 : combien font 2 × 2 × 9 ?",
          "a": "36",
          "o": [
            "36",
            "13",
            "27",
            "45"
          ],
          "e": "٢ × ٢ = ٤ ثم ٤ × ٩ = ٣٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Choisir le groupement et calculer",
      "questions": [
        {
          "q": "Dans 3 × 2 × 5, si on commence par 3 × 2, comment écrit-on avec des parenthèses ?",
          "a": "(3 × 2) × 5",
          "o": [
            "(3 × 2) × 5",
            "3 × (2 × 5)",
            "(3 × 5) × 2",
            "3 × 2 × (5 × 5)"
          ],
          "e": "البداية بـ ٣ × ٢ تُكتب (٣ × ٢) × ٥.",
          "d": 0
        },
        {
          "q": "Combien font (3 × 2) × 5 ?",
          "a": "30",
          "o": [
            "30",
            "10",
            "25",
            "35"
          ],
          "e": "٦ × ٥ = ٣٠.",
          "d": 0
        },
        {
          "q": "Combien font 3 × (2 × 5) ?",
          "a": "30",
          "o": [
            "30",
            "10",
            "16",
            "40"
          ],
          "e": "٢ × ٥ = ١٠ و٣ × ١٠ = ٣٠، وهو نفس الناتج.",
          "d": 0
        },
        {
          "q": "Dans 4 × 5 × 6, quel groupement donne 20 × 6 ?",
          "a": "(4 × 5) × 6",
          "o": [
            "(4 × 5) × 6",
            "(4 × 6) × 5",
            "4 × (5 × 5)",
            "(5 × 6) × 4"
          ],
          "e": "٤ × ٥ = ٢٠، فالgroupement هو (٤ × ٥) × ٦.",
          "d": 0
        },
        {
          "q": "Combien font (4 × 5) × 6 ?",
          "a": "120",
          "o": [
            "120",
            "15",
            "100",
            "140"
          ],
          "e": "٢٠ × ٦ = ١٢٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 80 — le problème de Farouk",
      "questions": [
        {
          "q": "Farouk veut résoudre 2 × 7 × 4 en commençant par 2 × 7. Quelles parenthèses doit-il placer ?",
          "a": "(2 × 7) × 4",
          "o": [
            "(2 × 7) × 4",
            "2 × (7 × 4)",
            "(2 × 4) × 7",
            "(7 × 4) × 2"
          ],
          "e": "البداية بـ ٢ × ٧ تُكتب (٢ × ٧) × ٤.",
          "d": 0
        },
        {
          "q": "Combien font (2 × 7) × 4 ?",
          "a": "56",
          "o": [
            "56",
            "13",
            "28",
            "64"
          ],
          "e": "٢ × ٧ = ١٤ ثم ١٤ × ٤ = ٥٦.",
          "d": 0
        },
        {
          "q": "Farouk ne sait pas calculer 14 × 4. Quelle autre façon de résoudre 2 × 7 × 4 lui proposes-tu ?",
          "a": "(2 × 4) × 7",
          "o": [
            "(2 × 4) × 7",
            "(2 × 7) × 7",
            "2 × (7 × 7)",
            "(2 × 2) × 7"
          ],
          "e": "نجمع ٢ × ٤ = ٨ ثم ٨ × ٧ = ٥٦.",
          "d": 0
        },
        {
          "q": "Combien font (2 × 4) × 7 ?",
          "a": "56",
          "o": [
            "56",
            "14",
            "48",
            "63"
          ],
          "e": "٨ × ٧ = ٥٦، نفس الناتج.",
          "d": 0
        },
        {
          "q": "Combien font (7 × 4) × 2 ?",
          "a": "56",
          "o": [
            "56",
            "13",
            "28",
            "64"
          ],
          "e": "٧ × ٤ = ٢٨ ثم ٢٨ × ٢ = ٥٦، والناتج نفسه دائمًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "La propriété associative : que dit-elle ?",
      "questions": [
        {
          "q": "Que dit la propriété associative de la multiplication ?",
          "a": "on peut changer le groupement des facteurs sans changer le produit",
          "o": [
            "on peut changer le groupement des facteurs sans changer le produit",
            "on peut changer l'ordre des facteurs sans changer le produit",
            "multiplier par 1 ne change pas le nombre",
            "le produit de trois facteurs est toujours 0"
          ],
          "e": "الخاصية التجميعية: تغيير تجميع العوامل (الأقواس) لا يغيّر الناتج.",
          "d": 0
        },
        {
          "q": "L'égalité (2 × 3) × 4 = 2 × (3 × 4) est-elle vraie ?",
          "a": "oui, les deux produits valent 24",
          "o": [
            "oui, les deux produits valent 24",
            "non, l'un vaut 24 et l'autre 20",
            "oui, les deux produits valent 9",
            "non, il faut garder les parenthèses au même endroit"
          ],
          "e": "(٢ × ٣) × ٤ = ٦ × ٤ = ٢٤ و٢ × (٣ × ٤) = ٢ × ١٢ = ٢٤، فالعبارة صحيحة.",
          "d": 0
        },
        {
          "q": "Quelle égalité montre la propriété associative ?",
          "a": "(5 × 2) × 3 = 5 × (2 × 3)",
          "o": [
            "(5 × 2) × 3 = 5 × (2 × 3)",
            "(5 × 2) × 3 = 5 + 2 + 3",
            "5 × 2 = 2 × 5",
            "5 × 1 = 5"
          ],
          "e": "تغيير موضع الأقواس مع بقاء الناتج هو الخاصية التجميعية.",
          "d": 0
        },
        {
          "q": "Combien font (5 × 2) × 3 ?",
          "a": "30",
          "o": [
            "30",
            "10",
            "15",
            "35"
          ],
          "e": "١٠ × ٣ = ٣٠.",
          "d": 0
        },
        {
          "q": "Combien font 5 × (2 × 3) ?",
          "a": "30",
          "o": [
            "30",
            "10",
            "16",
            "40"
          ],
          "e": "٢ × ٣ = ٦ و٥ × ٦ = ٣٠، وهو نفس الناتج.",
          "d": 0
        }
      ]
    },
    {
      "title": "Utiliser la propriété associative pour calculer plus facilement",
      "questions": [
        {
          "q": "Pour calculer facilement 2 × 9 × 5, quel groupement choisis-tu ?",
          "a": "(2 × 5) × 9",
          "o": [
            "(2 × 5) × 9",
            "(2 × 9) × 5",
            "2 × (9 × 9)",
            "(5 × 9) × 9"
          ],
          "e": "٢ × ٥ = ١٠، والحساب يصبح سهلًا: ١٠ × ٩.",
          "d": 0
        },
        {
          "q": "Combien font (2 × 5) × 9 ?",
          "a": "90",
          "o": [
            "90",
            "16",
            "45",
            "100"
          ],
          "e": "١٠ × ٩ = ٩٠.",
          "d": 0
        },
        {
          "q": "Combien font 2 × 9 × 5 ?",
          "a": "90",
          "o": [
            "90",
            "16",
            "45",
            "100"
          ],
          "e": "٢ × ٩ = ١٨ ثم ١٨ × ٥ = ٩٠، وهو نفس الناتج.",
          "d": 0
        },
        {
          "q": "Pour calculer facilement 4 × 7 × 5, quel groupement choisis-tu ?",
          "a": "(4 × 5) × 7",
          "o": [
            "(4 × 5) × 7",
            "(4 × 7) × 5",
            "4 × (7 × 7)",
            "(5 × 7) × 7"
          ],
          "e": "٤ × ٥ = ٢٠، فيصبح الحساب ٢٠ × ٧.",
          "d": 0
        },
        {
          "q": "Combien font (4 × 5) × 7 ?",
          "a": "140",
          "o": [
            "140",
            "20",
            "128",
            "160"
          ],
          "e": "٢٠ × ٧ = ١٤٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Produits de trois facteurs avec 10",
      "questions": [
        {
          "q": "Combien font 2 × 3 × 10 ?",
          "a": "60",
          "o": [
            "60",
            "15",
            "50",
            "230"
          ],
          "e": "٢ × ٣ = ٦ ثم ٦ × ١٠ = ٦٠.",
          "d": 0
        },
        {
          "q": "Combien font 5 × 2 × 10 ?",
          "a": "100",
          "o": [
            "100",
            "17",
            "90",
            "520"
          ],
          "e": "٥ × ٢ = ١٠ ثم ١٠ × ١٠ = ١٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 3 × 3 × 10 ?",
          "a": "90",
          "o": [
            "90",
            "16",
            "60",
            "330"
          ],
          "e": "٣ × ٣ = ٩ ثم ٩ × ١٠ = ٩٠.",
          "d": 0
        },
        {
          "q": "Combien font 4 × 2 × 10 ?",
          "a": "80",
          "o": [
            "80",
            "16",
            "60",
            "420"
          ],
          "e": "٤ × ٢ = ٨ ثم ٨ × ١٠ = ٨٠.",
          "d": 0
        },
        {
          "q": "Combien font 6 × 2 × 5 ?",
          "a": "60",
          "o": [
            "60",
            "13",
            "50",
            "70"
          ],
          "e": "٦ × ٢ = ١٢ ثم ١٢ × ٥ = ٦٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse sur les produits de trois facteurs",
      "questions": [
        {
          "q": "Combien font (3 × 3) × 4 ?",
          "a": "36",
          "o": [
            "36",
            "10",
            "24",
            "48"
          ],
          "e": "٩ × ٤ = ٣٦.",
          "d": 0
        },
        {
          "q": "Combien font 3 × (3 × 4) ?",
          "a": "36",
          "o": [
            "36",
            "10",
            "24",
            "48"
          ],
          "e": "٣ × ١٢ = ٣٦، نفس الناتج.",
          "d": 0
        },
        {
          "q": "Le produit de trois facteurs change-t-il quand on change le groupement ?",
          "a": "non, il reste le même",
          "o": [
            "non, il reste le même",
            "oui, il devient plus grand",
            "oui, il devient plus petit",
            "oui, il double"
          ],
          "e": "الخاصية التجميعية تضمن بقاء الناتج نفسه مهما كان التجميع.",
          "d": 0
        },
        {
          "q": "Combien font 2 × 4 × 5 ?",
          "a": "40",
          "o": [
            "40",
            "11",
            "30",
            "50"
          ],
          "e": "٢ × ٤ = ٨ ثم ٨ × ٥ = ٤٠.",
          "d": 0
        },
        {
          "q": "Combien font (5 × 6) × 2 ?",
          "a": "60",
          "o": [
            "60",
            "13",
            "50",
            "70"
          ],
          "e": "٣٠ × ٢ = ٦٠.",
          "d": 0
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p4-mfr-5-7",
  "title": "Application de modèles dans la multiplication",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الخامسة — الدرس السابع «Application de modèles dans la multiplication» (صفحتان ٨١ و٨٢). نتعلّم تحليل مضاعفات ١٠ و١٠٠ و١٠٠٠ إلى عاملين، ونستعمل الخاصية التجميعية للضرب في ٥٠ و٧٠٠ و٤٠٠٠.",
  "sections": [
    {
      "icon": "🚐",
      "h": "صفحة ٨١ — Accès « Réviser : multiplier par 10 » : ثلاث مجموعات",
      "html": "<p>المجموعة ١: ٢ × ٤ = ٨، ٤ × ١٠ = ٤٠، ١٠ × ٢ = ٢٠، ٨ × ١٠ = ٨٠.</p><p>المجموعة ٢: ٥ × ١٠ = ٥٠، ٧ × ١٠ = ٧٠، ٥ × ٧ = ٣٥، ٣٥ × ١٠ = ٣٥٠.</p><p>المجموعة ٣: ١٠ × ١٨ = ١٨٠، ١٠ × ٦ = ٦٠، ٣ × ١٠ = ٣٠، ٣ × ٦ = ١٨.</p>"
    },
    {
      "icon": "🔺",
      "h": "صفحة ٨١ — Construis « Décomposition de multiples de 10 » : المثلثات",
      "html": "<p>نحلّل كل عدد إلى عاملين أحدهما ١٠: ٤٠ = ١٠ × ٤، ٢٠ = ١٠ × ٢، ٧٠ = ١٠ × ٧، ٥٠ = ١٠ × ٥، ٩٠ = ١٠ × ٩، ١١٠ = ١٠ × ١١.</p>"
    },
    {
      "icon": "🔟",
      "h": "صفحة ٨٢ — « Écrivez de combien de dizaines se compose chaque nombre »",
      "html": "<p>٣٠ = ٣ عشرات، ٨٠ = ٨ عشرات، ١٦٠ = ١٦ عشرة، ١٤٠ = ١٤ عشرة، ١٢٠ = ١٢ عشرة، ١١٠ = ١١ عشرة.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٨٢ — « Multiplier par des multiples 10, 100 et 1000 »",
      "html": "<p>المثال: ٧ × ٢٠ = ٧ × ٢ × ١٠ = (٧ × ٢) × ١٠ = ١٤ × ١٠ = ١٤٠.</p><p>١. ٥ × ٥٠ = ٢٥٠ — ٢. ٤ × ٧٠٠ = ٢٨٠٠ — ٣. ٣ × ٤٠٠٠ = ١٢٠٠٠.</p><p>Fais les liens: هبة (٤ × ٨) × ١٠ = ٣٢ × ١٠ = ٣٢٠، وأشرف ٤ × (٨ × ١٠) = ٤ × ٨٠ = ٣٢٠ — نفس الناتج بطريقتين.</p>"
    }
  ],
  "terms": [
    {
      "w": "décomposer",
      "m": "يحلّل / يفكّك"
    },
    {
      "w": "un multiple de 10",
      "m": "مضاعف للعدد ١٠"
    },
    {
      "w": "une dizaine",
      "m": "عشرة"
    },
    {
      "w": "un modèle",
      "m": "نموذج"
    },
    {
      "w": "la propriété associative",
      "m": "الخاصية التجميعية"
    },
    {
      "w": "un facteur",
      "m": "عامل"
    },
    {
      "w": "le produit",
      "m": "ناتج الضرب"
    },
    {
      "w": "une stratégie",
      "m": "استراتيجية"
    },
    {
      "w": "le même résultat",
      "m": "الناتج نفسه"
    },
    {
      "w": "facilement",
      "m": "بسهولة"
    }
  ],
  "levels": [
    {
      "title": "Page 81 — Accès, ensemble 1 : la famille de 2 × 4",
      "questions": [
        {
          "q": "Page 81, ensemble 1 : combien font 2 × 4 ?",
          "a": "8",
          "o": [
            "8",
            "6",
            "24",
            "42"
          ],
          "e": "٢ × ٤ = ٨.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 1 : combien font 4 × 10 ?",
          "a": "40",
          "o": [
            "40",
            "14",
            "4",
            "400"
          ],
          "e": "٤ × ١٠ = ٤٠، نضيف صفرًا.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 1 : combien font 10 × 2 ?",
          "a": "20",
          "o": [
            "20",
            "12",
            "2",
            "100"
          ],
          "e": "١٠ × ٢ = ٢٠.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 1 : combien font 8 × 10 ?",
          "a": "80",
          "o": [
            "80",
            "18",
            "8",
            "800"
          ],
          "e": "٨ × ١٠ = ٨٠.",
          "d": 0
        },
        {
          "q": "Que remarques-tu dans l'ensemble 1 quand on multiplie un nombre par 10 ?",
          "a": "on ajoute un zéro au nombre",
          "o": [
            "on ajoute un zéro au nombre",
            "on ajoute 10 au nombre",
            "on double le nombre",
            "on obtient toujours 100"
          ],
          "e": "الضرب في ١٠ يضيف صفرًا واحدًا: ٤ × ١٠ = ٤٠، ٢ × ١٠ = ٢٠، ٨ × ١٠ = ٨٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 81 — Accès, ensemble 2 : la famille de 5 × 7",
      "questions": [
        {
          "q": "Page 81, ensemble 2 : combien font 5 × 10 ?",
          "a": "50",
          "o": [
            "50",
            "15",
            "5",
            "500"
          ],
          "e": "٥ × ١٠ = ٥٠.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 2 : combien font 7 × 10 ?",
          "a": "70",
          "o": [
            "70",
            "17",
            "7",
            "700"
          ],
          "e": "٧ × ١٠ = ٧٠.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 2 : combien font 5 × 7 ?",
          "a": "35",
          "o": [
            "35",
            "12",
            "57",
            "30"
          ],
          "e": "٥ × ٧ = ٣٥.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 2 : combien font 35 × 10 ?",
          "a": "350",
          "o": [
            "350",
            "45",
            "35",
            "3500"
          ],
          "e": "٣٥ × ١٠ = ٣٥٠، نضيف صفرًا.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 2 : 35 × 10 peut s'écrire 5 × 7 × 10. Combien vaut ce produit ?",
          "a": "350",
          "o": [
            "350",
            "45",
            "22",
            "3500"
          ],
          "e": "٥ × ٧ = ٣٥ ثم ٣٥ × ١٠ = ٣٥٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 81 — Accès, ensemble 3 : la famille de 3 × 6",
      "questions": [
        {
          "q": "Page 81, ensemble 3 : combien font 10 × 18 ?",
          "a": "180",
          "o": [
            "180",
            "28",
            "18",
            "108"
          ],
          "e": "١٠ × ١٨ = ١٨٠.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 3 : combien font 10 × 6 ?",
          "a": "60",
          "o": [
            "60",
            "16",
            "6",
            "600"
          ],
          "e": "١٠ × ٦ = ٦٠.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 3 : combien font 3 × 10 ?",
          "a": "30",
          "o": [
            "30",
            "13",
            "3",
            "300"
          ],
          "e": "٣ × ١٠ = ٣٠.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 3 : combien font 3 × 6 ?",
          "a": "18",
          "o": [
            "18",
            "9",
            "36",
            "63"
          ],
          "e": "٣ × ٦ = ١٨.",
          "d": 0
        },
        {
          "q": "Page 81, ensemble 3 : 10 × 18 peut s'écrire 10 × 3 × 6. Combien vaut ce produit ?",
          "a": "180",
          "o": [
            "180",
            "19",
            "90",
            "108"
          ],
          "e": "١٠ × ٣ = ٣٠ ثم ٣٠ × ٦ = ١٨٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 81 — les triangles : décomposer un multiple de 10",
      "questions": [
        {
          "q": "Page 81, triangle 1 : 40 = 10 × ... ?",
          "a": "4",
          "o": [
            "4",
            "10",
            "30",
            "400"
          ],
          "e": "٤٠ = ١٠ × ٤.",
          "d": 0
        },
        {
          "q": "Page 81, triangle 2 : 20 = 10 × ... ?",
          "a": "2",
          "o": [
            "2",
            "10",
            "20",
            "200"
          ],
          "e": "٢٠ = ١٠ × ٢.",
          "d": 0
        },
        {
          "q": "Page 81, triangle 3 : 70 = 10 × ... ?",
          "a": "7",
          "o": [
            "7",
            "10",
            "60",
            "700"
          ],
          "e": "٧٠ = ١٠ × ٧.",
          "d": 0
        },
        {
          "q": "Page 81, triangle 4 : 50 = 10 × ... ?",
          "a": "5",
          "o": [
            "5",
            "10",
            "40",
            "500"
          ],
          "e": "٥٠ = ١٠ × ٥.",
          "d": 0
        },
        {
          "q": "Page 81, triangle 5 : 90 = 10 × ... ?",
          "a": "9",
          "o": [
            "9",
            "10",
            "80",
            "900"
          ],
          "e": "٩٠ = ١٠ × ٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 81-82 — triangle 6 et nombre de dizaines",
      "questions": [
        {
          "q": "Page 81, triangle 6 : 110 = 10 × ... ?",
          "a": "11",
          "o": [
            "11",
            "10",
            "100",
            "1100"
          ],
          "e": "١١٠ = ١٠ × ١١.",
          "d": 0
        },
        {
          "q": "Page 82, item 7 : 30 = ... dizaines ?",
          "a": "3 dizaines",
          "o": [
            "3 dizaines",
            "30 dizaines",
            "10 dizaines",
            "13 dizaines"
          ],
          "e": "٣٠ ÷ ١٠ = ٣، إذن ٣٠ = ٣ عشرات.",
          "d": 0
        },
        {
          "q": "Page 82, item 8 : 80 = ... dizaines ?",
          "a": "8 dizaines",
          "o": [
            "8 dizaines",
            "80 dizaines",
            "18 dizaines",
            "4 dizaines"
          ],
          "e": "٨٠ ÷ ١٠ = ٨، إذن ٨ عشرات.",
          "d": 0
        },
        {
          "q": "Page 82, item 9 : 160 = ... dizaines ?",
          "a": "16 dizaines",
          "o": [
            "16 dizaines",
            "6 dizaines",
            "160 dizaines",
            "60 dizaines"
          ],
          "e": "١٦٠ ÷ ١٠ = ١٦، إذن ١٦ عشرة.",
          "d": 0
        },
        {
          "q": "Page 82, item 10 : 140 = ... dizaines ?",
          "a": "14 dizaines",
          "o": [
            "14 dizaines",
            "4 dizaines",
            "140 dizaines",
            "40 dizaines"
          ],
          "e": "١٤٠ ÷ ١٠ = ١٤، إذن ١٤ عشرة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 82 — items 11 et 12, et autres nombres en dizaines",
      "questions": [
        {
          "q": "Page 82, item 11 : 120 = ... dizaines ?",
          "a": "12 dizaines",
          "o": [
            "12 dizaines",
            "2 dizaines",
            "120 dizaines",
            "20 dizaines"
          ],
          "e": "١٢٠ ÷ ١٠ = ١٢، إذن ١٢ عشرة.",
          "d": 0
        },
        {
          "q": "Page 82, item 12 : 110 = ... dizaines ?",
          "a": "11 dizaines",
          "o": [
            "11 dizaines",
            "1 dizaine",
            "110 dizaines",
            "10 dizaines"
          ],
          "e": "١١٠ ÷ ١٠ = ١١، إذن ١١ عشرة.",
          "d": 0
        },
        {
          "q": "200 = ... dizaines ?",
          "a": "20 dizaines",
          "o": [
            "20 dizaines",
            "2 dizaines",
            "200 dizaines",
            "10 dizaines"
          ],
          "e": "٢٠٠ ÷ ١٠ = ٢٠، إذن ٢٠ عشرة.",
          "d": 0
        },
        {
          "q": "350 = ... dizaines ?",
          "a": "35 dizaines",
          "o": [
            "35 dizaines",
            "3 dizaines",
            "350 dizaines",
            "50 dizaines"
          ],
          "e": "٣٥٠ ÷ ١٠ = ٣٥، إذن ٣٥ عشرة.",
          "d": 0
        },
        {
          "q": "Quel nombre s'écrit avec 9 dizaines ?",
          "a": "90",
          "o": [
            "90",
            "9",
            "900",
            "19"
          ],
          "e": "٩ × ١٠ = ٩٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 82 — multiplier par des multiples de 10, 100 et 1000",
      "questions": [
        {
          "q": "Page 82, item 1 : combien font 5 × 50 ?",
          "a": "250",
          "o": [
            "250",
            "55",
            "100",
            "2500"
          ],
          "e": "٥ × ٥٠ = ٥ × ٥ × ١٠ = ٢٥ × ١٠ = ٢٥٠.",
          "d": 0
        },
        {
          "q": "Page 82, item 2 : combien font 4 × 700 ?",
          "a": "2800",
          "o": [
            "2800",
            "704",
            "280",
            "28 000"
          ],
          "e": "٤ × ٧٠٠ = ٤ × ٧ × ١٠٠ = ٢٨ × ١٠٠ = ٢٨٠٠.",
          "d": 0
        },
        {
          "q": "Page 82, item 3 : combien font 3 × 4000 ?",
          "a": "12 000",
          "o": [
            "12 000",
            "4003",
            "1200",
            "120 000"
          ],
          "e": "٣ × ٤٠٠٠ = ٣ × ٤ × ١٠٠٠ = ١٢ × ١٠٠٠ = ١٢ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 82, exemple : combien font 7 × 20 ?",
          "a": "140",
          "o": [
            "140",
            "27",
            "70",
            "1400"
          ],
          "e": "٧ × ٢٠ = ٧ × ٢ × ١٠ = ١٤ × ١٠ = ١٤٠.",
          "d": 0
        },
        {
          "q": "Combien font 6 × 30 ?",
          "a": "180",
          "o": [
            "180",
            "36",
            "90",
            "1800"
          ],
          "e": "٦ × ٣٠ = ٦ × ٣ × ١٠ = ١٨ × ١٠ = ١٨٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Décomposer pour calculer : le modèle du livre",
      "questions": [
        {
          "q": "Pour calculer 5 × 50 avec le modèle de la page 82, on écrit :",
          "a": "5 × 5 × 10",
          "o": [
            "5 × 5 × 10",
            "5 × 5 + 10",
            "5 + 5 × 10",
            "5 × 10 × 10"
          ],
          "e": "٥٠ = ٥ × ١٠، إذن ٥ × ٥٠ = ٥ × ٥ × ١٠.",
          "d": 0
        },
        {
          "q": "Pour calculer 4 × 700 avec le modèle de la page 82, on écrit :",
          "a": "4 × 7 × 100",
          "o": [
            "4 × 7 × 100",
            "4 × 7 + 100",
            "4 + 7 × 100",
            "4 × 100 × 100"
          ],
          "e": "٧٠٠ = ٧ × ١٠٠، إذن ٤ × ٧٠٠ = ٤ × ٧ × ١٠٠.",
          "d": 0
        },
        {
          "q": "Pour calculer 3 × 4000 avec le modèle de la page 82, on écrit :",
          "a": "3 × 4 × 1000",
          "o": [
            "3 × 4 × 1000",
            "3 × 4 + 1000",
            "3 + 4 × 1000",
            "3 × 1000 × 1000"
          ],
          "e": "٤٠٠٠ = ٤ × ١٠٠٠، إذن ٣ × ٤٠٠٠ = ٣ × ٤ × ١٠٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 8 × 20 ?",
          "a": "160",
          "o": [
            "160",
            "28",
            "100",
            "1600"
          ],
          "e": "٨ × ٢٠ = ٨ × ٢ × ١٠ = ١٦ × ١٠ = ١٦٠.",
          "d": 0
        },
        {
          "q": "Combien font 9 × 30 ?",
          "a": "270",
          "o": [
            "270",
            "39",
            "120",
            "2700"
          ],
          "e": "٩ × ٣٠ = ٩ × ٣ × ١٠ = ٢٧ × ١٠ = ٢٧٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 82 — comparer le travail de Héba et d'Achraf",
      "questions": [
        {
          "q": "Page 82 : Héba calcule (4 × 8) × 10. Combien trouve-t-elle ?",
          "a": "320",
          "o": [
            "320",
            "48",
            "80",
            "3200"
          ],
          "e": "٤ × ٨ = ٣٢ ثم ٣٢ × ١٠ = ٣٢٠.",
          "d": 0
        },
        {
          "q": "Page 82 : Achraf calcule 4 × (8 × 10). Combien trouve-t-il ?",
          "a": "320",
          "o": [
            "320",
            "48",
            "80",
            "3200"
          ],
          "e": "٨ × ١٠ = ٨٠ ثم ٤ × ٨٠ = ٣٢٠.",
          "d": 0
        },
        {
          "q": "Les deux élèves trouvent-ils le même résultat ?",
          "a": "oui, 320 dans les deux cas",
          "o": [
            "oui, 320 dans les deux cas",
            "non, Héba trouve 320 et Achraf 80",
            "non, Achraf trouve 3200",
            "oui, 48 dans les deux cas"
          ],
          "e": "(٤ × ٨) × ١٠ = ٣٢٠ و٤ × (٨ × ١٠) = ٣٢٠، فالناتج نفسه بالخاصية التجميعية.",
          "d": 0
        },
        {
          "q": "Que peut-on dire des deux stratégies de Héba et d'Achraf ?",
          "a": "elles donnent le même produit, seul le groupement change",
          "o": [
            "elles donnent le même produit, seul le groupement change",
            "elles donnent deux produits différents",
            "la stratégie de Héba est fausse",
            "la stratégie d'Achraf est fausse"
          ],
          "e": "الطريقتان صحيحتان: الخاصية التجميعية تجعل الناتج نفسه مهما كان التجميع.",
          "d": 0
        },
        {
          "q": "Combien font 4 × 80 ?",
          "a": "320",
          "o": [
            "320",
            "84",
            "120",
            "3200"
          ],
          "e": "٤ × ٨٠ = ٤ × ٨ × ١٠ = ٣٢ × ١٠ = ٣٢٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Synthèse : multiplier par des multiples de 10, 100 et 1000",
      "questions": [
        {
          "q": "Combien font 2 × 40 ?",
          "a": "80",
          "o": [
            "80",
            "42",
            "60",
            "800"
          ],
          "e": "٢ × ٤٠ = ٢ × ٤ × ١٠ = ٨ × ١٠ = ٨٠.",
          "d": 0
        },
        {
          "q": "Combien font 5 × 60 ?",
          "a": "300",
          "o": [
            "300",
            "65",
            "110",
            "3000"
          ],
          "e": "٥ × ٦٠ = ٥ × ٦ × ١٠ = ٣٠ × ١٠ = ٣٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 7 × 30 ?",
          "a": "210",
          "o": [
            "210",
            "37",
            "100",
            "2100"
          ],
          "e": "٧ × ٣٠ = ٧ × ٣ × ١٠ = ٢١ × ١٠ = ٢١٠.",
          "d": 0
        },
        {
          "q": "Combien font 8 × 500 ?",
          "a": "4000",
          "o": [
            "4000",
            "508",
            "400",
            "40 000"
          ],
          "e": "٨ × ٥٠٠ = ٨ × ٥ × ١٠٠ = ٤٠ × ١٠٠ = ٤٠٠٠.",
          "d": 0
        },
        {
          "q": "Combien font 6 × 2000 ?",
          "a": "12 000",
          "o": [
            "12 000",
            "2006",
            "1200",
            "120 000"
          ],
          "e": "٦ × ٢٠٠٠ = ٦ × ٢ × ١٠٠٠ = ١٢ × ١٠٠٠ = ١٢ ٠٠٠.",
          "d": 0
        }
      ]
    }
  ]
}
);

