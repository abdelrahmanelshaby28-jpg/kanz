/* Kanz — 4ème primaire — Mathématiques (français) — Terme 1 — p4-mfr-u4.js
   Source : Math_FR_P4_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 56-67.
   Unité 4 : Aire et périmètre — leçons 1 à 4.
   10 niveaux x 5 questions = 50 questions par leçon. */


registerLesson({
  "id": "p4-mfr-4-1",
  "title": "Trouver le périmètre",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الرابعة «Aire et périmètre» — الدرس الأول «Trouver le périmètre» (صفحات ٥٧ إلى ٥٩). نتعلّم معنى المحيط، ونستنتج صيغته للمستطيل والمربع، ونحسب محيط أشكال بأضلاع معلومة، ثم نعود من المحيط إلى الضلع الناقص.",
  "sections": [
    {
      "icon": "🔷",
      "h": "صفحة ٥٧ — Accès « Rectangle » : تمييز المستطيل والمربع",
      "html": "<p>سبع بطاقات، كل بطاقة عليها أطوال أضلاعها: ٥٤٥/٣٠٣/٣٠٣/٥٤٥ سم — ١٧/٤/٤/١٧ سم — مثلث ٣٠/٣٠/٣٠ مم — مربع ٩/٩/٩/٩ سم — مربع ٨/٨/٨/٨ م — شكل رباعي ١٣/٢٥/٢٥/٢٠ سم — مستطيل ٢٣/٤٥/٤٥/٢٣ مم.</p><p>المطلوب: تمييز المستطيلات ووضع نجمة على المربعات. المربعان هما ٩ سم و٨ م، والمستطيلات ٥٤٥ و١٧ و٢٣، والمثلث ٣٠ مم والشكل الرباعي ١٣/٢٥/٢٥/٢٠ ليسا مستطيلين.</p>"
    },
    {
      "icon": "🐜",
      "h": "صفحة ٥٧ — Construis : L'addition avec les fourmis",
      "html": "<p>النمل يحاصر مبنى مستطيلًا ٢٥ م × ١٠ م. المحيط = ٢٥ + ١٠ + ٢٥ + ١٠ = <b>٧٠ م</b>.</p><p>ثم نكتب القاعدة: P = الطول + العرض + الطول + العرض = (الطول + العرض) × ٢.</p><p>مستطيل ١٧ سم × ٤ سم ← ٤٢ سم، ومربع ٩ سم ← ٣٦ سم.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٥٨ — Recherche de formules",
      "html": "<p>١. مربع ٢٧ سم ← ١٠٨ سم — ٢. مستطيل ٦٧ م × ٢١ م ← ١٧٦ م — ٣. مستطيل ٣٠ مم × ٥٠ مم ← ١٦٠ مم.</p><p>الفراغان Formula 1 وFormula 2 في كل بند يُكتب فيهما الصيغة نفسها مرتين، ولم نبنِ عليهما أسئلة لعدم وجود أرقام مطبوعة.</p>"
    },
    {
      "icon": "🍰",
      "h": "صفحتا ٥٨-٥٩ — مسائل المحيط (البندان ٤ و٥)",
      "html": "<p>٤. سارة تضع بوردر حول قاعدة كيك مربعة ضلعها ٣٠ سم ← ٤ × ٣٠ = <b>١٢٠ سم</b>.</p><p>٥. فريق كرة قدم يحتاج حبلًا حول مساحة ١٠٥ م طولًا و٦٨ م عرضًا ← (١٠٥ + ٦٨) × ٢ = <b>٣٤٦ م</b>.</p>"
    },
    {
      "icon": "🚫",
      "h": "ما لم نبنِ عليه أسئلة في هذا الدرس",
      "html": "<p>نشاط « Fais les liens : Marche des charpentières » (صفحة ٥٩): الرسم المطبوع يحمل الأطوال ٣ م و٤ م و٨ م و٨ م فقط، ولا يحدّد بدقة طول القطعتين الناقصتين في المسار، فتركنا البند كله بدلًا من تخمين الرسم. الدرس مكتمل ٥٠ سؤالًا بدونه.</p><p>كذلك « Vérifie ton acquisition » في آخر الدرس يطلب تعليمات المعلّم بدون بيانات مطبوعة.</p>"
    }
  ],
  "terms": [
    {
      "w": "le périmètre",
      "m": "المحيط"
    },
    {
      "w": "la longueur",
      "m": "الطول"
    },
    {
      "w": "la largeur",
      "m": "العرض"
    },
    {
      "w": "un rectangle",
      "m": "مستطيل"
    },
    {
      "w": "un carré",
      "m": "مربع"
    },
    {
      "w": "un côté",
      "m": "ضلع"
    },
    {
      "w": "une formule",
      "m": "صيغة"
    },
    {
      "w": "une bordure",
      "m": "حافة / بوردر"
    },
    {
      "w": "le demi-périmètre",
      "m": "نصف المحيط"
    },
    {
      "w": "entourer",
      "m": "يطوّق"
    }
  ],
  "levels": [
    {
      "title": "Page 57 — Accès « Rectangle » : reconnaître rectangles et carrés",
      "questions": [
        {
          "q": "Page 57, Accès : parmi les figures de l'activité, laquelle est un carré ?",
          "a": "la figure dont les quatre côtés mesurent 9 cm",
          "o": [
            "la figure dont les quatre côtés mesurent 9 cm",
            "la figure 545 cm / 303 cm / 303 cm / 545 cm",
            "la figure à trois côtés de 30 mm",
            "la figure 13 cm / 25 cm / 25 cm / 20 cm"
          ],
          "e": "المربع له أربعة أضلاع متساوية، والوحيدة التي أضلاعها الأربعة ٩ سم.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quelle figure a seulement trois côtés ?",
          "a": "la figure 30 mm / 30 mm / 30 mm",
          "o": [
            "la figure 30 mm / 30 mm / 30 mm",
            "la figure 9 cm / 9 cm / 9 cm / 9 cm",
            "la figure 17 cm / 4 cm / 4 cm / 17 cm",
            "la figure 23 mm / 45 mm / 45 mm / 23 mm"
          ],
          "e": "الشكل ذو الثلاثة أضلاع هو المثلث، وأضلاعه الثلاثة ٣٠ مم.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : combien de côtés a la figure 13 cm / 25 cm / 25 cm / 20 cm ?",
          "a": "4",
          "o": [
            "4",
            "3",
            "5",
            "6"
          ],
          "e": "أربعة أضلاع: شكل رباعي، وليس مستطيلًا لأن الأضلاع المتقابلة غير متساوية.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quelle figure est un rectangle de 545 cm de longueur et 303 cm de largeur ?",
          "a": "la figure 545 cm / 303 cm / 303 cm / 545 cm",
          "o": [
            "la figure 545 cm / 303 cm / 303 cm / 545 cm",
            "la figure 23 mm / 45 mm / 45 mm / 23 mm",
            "la figure 17 cm / 4 cm / 4 cm / 17 cm",
            "la figure 8 m / 8 m / 8 m / 8 m"
          ],
          "e": "في المستطيل كل ضلعين متقابلين متساويان: ٥٤٥ و٣٠٣.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quelle figure a quatre côtés égaux de 8 m ?",
          "a": "la figure 8 m / 8 m / 8 m / 8 m",
          "o": [
            "la figure 8 m / 8 m / 8 m / 8 m",
            "la figure 30 mm / 30 mm / 30 mm",
            "la figure 13 cm / 25 cm / 25 cm / 20 cm",
            "la figure 545 cm / 303 cm / 303 cm / 545 cm"
          ],
          "e": "أربعة أضلاع متساوية تعني مربعًا، وهنا طول الضلع ٨ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 57 — Accès : le périmètre de chaque figure",
      "questions": [
        {
          "q": "Page 57, Accès : quel est le périmètre de la figure 545 cm / 303 cm / 303 cm / 545 cm ?",
          "a": "1 696 cm",
          "o": [
            "1 696 cm",
            "848 cm",
            "1 393 cm",
            "1 696 m"
          ],
          "e": "٥٤٥ + ٣٠٣ + ٣٠٣ + ٥٤٥ = ١ ٦٩٦ سم.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quel est le périmètre du rectangle 17 cm sur 4 cm ?",
          "a": "42 cm",
          "o": [
            "42 cm",
            "21 cm",
            "25 cm",
            "68 cm"
          ],
          "e": "١٧ + ٤ + ١٧ + ٤ = ٤٢ سم، أو (١٧ + ٤) × ٢ = ٤٢.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quel est le périmètre du triangle 30 mm / 30 mm / 30 mm ?",
          "a": "90 mm",
          "o": [
            "90 mm",
            "60 mm",
            "30 mm",
            "120 mm"
          ],
          "e": "٣٠ + ٣٠ + ٣٠ = ٩٠ مم.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quel est le périmètre de la figure 13 cm / 25 cm / 25 cm / 20 cm ?",
          "a": "83 cm",
          "o": [
            "83 cm",
            "63 cm",
            "88 cm",
            "75 cm"
          ],
          "e": "١٣ + ٢٥ + ٢٥ + ٢٠ = ٨٣ سم.",
          "d": 0
        },
        {
          "q": "Page 57, Accès : quel est le périmètre du rectangle 23 mm sur 45 mm ?",
          "a": "136 mm",
          "o": [
            "136 mm",
            "68 mm",
            "113 mm",
            "158 mm"
          ],
          "e": "٢٣ + ٤٥ + ٢٣ + ٤٥ = ١٣٦ مم، أو (٢٣ + ٤٥) × ٢ = ١٣٦.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 57 — Construis : les fourmis autour du bâtiment (25 m sur 10 m)",
      "questions": [
        {
          "q": "Page 57, Construis : les fourmis font le tour d'un bâtiment rectangulaire de 25 m de longueur et 10 m de largeur. Quel est le périmètre du bâtiment ?",
          "a": "70 m",
          "o": [
            "70 m",
            "35 m",
            "250 m",
            "60 m"
          ],
          "e": "٢٥ + ١٠ + ٢٥ + ١٠ = ٧٠ م.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : combien font 25 + 10 + 25 + 10 ?",
          "a": "70 m",
          "o": [
            "70 m",
            "60 m",
            "35 m",
            "50 m"
          ],
          "e": "٢٥ + ١٠ = ٣٥، و٣٥ + ٢٥ = ٦٠، و٦٠ + ١٠ = ٧٠ م.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : combien font 2 × (25 + 10) ?",
          "a": "70 m",
          "o": [
            "70 m",
            "35 m",
            "60 m",
            "100 m"
          ],
          "e": "٢٥ + ١٠ = ٣٥، ثم ٣٥ × ٢ = ٧٠ م.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : quelle est la longueur des deux longueurs réunies du bâtiment ?",
          "a": "50 m",
          "o": [
            "50 m",
            "25 m",
            "20 m",
            "100 m"
          ],
          "e": "٢٥ × ٢ = ٥٠ م.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : quelle est la longueur des deux largeurs réunies du bâtiment ?",
          "a": "20 m",
          "o": [
            "20 m",
            "10 m",
            "35 m",
            "50 m"
          ],
          "e": "١٠ × ٢ = ٢٠ م، ومجموعها مع ٥٠ يعطي ٧٠ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 57 — Construis : la formule du périmètre",
      "questions": [
        {
          "q": "Page 57, Construis : quelle formule donne le périmètre d'un rectangle ?",
          "a": "P = (longueur + largeur) × 2",
          "o": [
            "P = (longueur + largeur) × 2",
            "P = longueur × largeur",
            "P = longueur + largeur",
            "P = côté × 4"
          ],
          "e": "نضيف الطول والعرض ثم نضرب في ٢، لأن في المستطيل طولين وعرضين.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : quel est le périmètre du rectangle de 17 cm de longueur et 4 cm de largeur ?",
          "a": "42 cm",
          "o": [
            "42 cm",
            "21 cm",
            "68 cm",
            "25 cm"
          ],
          "e": "(١٧ + ٤) × ٢ = ٢١ × ٢ = ٤٢ سم.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : quel est le périmètre du carré de 9 cm de côté ?",
          "a": "36 cm",
          "o": [
            "36 cm",
            "18 cm",
            "81 cm",
            "45 cm"
          ],
          "e": "٩ × ٤ = ٣٦ سم.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : quelle formule donne le périmètre d'un carré ?",
          "a": "P = côté × 4",
          "o": [
            "P = côté × 4",
            "P = côté × côté",
            "P = côté + 4",
            "P = (côté + côté) × 4"
          ],
          "e": "أضلاع المربع أربعة متساوية، فنجمع الضلع أربع مرات.",
          "d": 0
        },
        {
          "q": "Page 57, Construis : pourquoi (17 + 4) × 2 donne-t-il le même résultat que 17 + 4 + 17 + 4 ?",
          "a": "parce que dans un rectangle il y a deux longueurs et deux largeurs",
          "o": [
            "parce que dans un rectangle il y a deux longueurs et deux largeurs",
            "parce que 17 + 4 = 21",
            "parce que le périmètre est toujours un nombre pair",
            "parce que 17 × 4 = 68"
          ],
          "e": "الجمع ١٧ + ٤ + ١٧ + ٤ هو نفسه (١٧ + ٤) مرتين، أي (١٧ + ٤) × ٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 58 — Recherche de formules : le carré de 27 cm",
      "questions": [
        {
          "q": "Page 58, exercice 1 : quel est le périmètre du carré de 27 cm de côté ?",
          "a": "108 cm",
          "o": [
            "108 cm",
            "54 cm",
            "81 cm",
            "27 cm"
          ],
          "e": "٢٧ × ٤ = ١٠٨ سم.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 1 : combien font 27 × 4 ?",
          "a": "108",
          "o": [
            "108",
            "81",
            "112",
            "98"
          ],
          "e": "٢٧ × ٤ = ١٠٨.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 1 : si le côté du carré mesurait 27 mm, son périmètre serait…",
          "a": "108 mm",
          "o": [
            "108 mm",
            "27 mm",
            "54 mm",
            "81 mm"
          ],
          "e": "نفس الحساب: ٢٧ × ٤ = ١٠٨، وتصبح الوحدة الملّيمتر.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 1 : quel est le demi-périmètre du carré de 27 cm de côté ?",
          "a": "54 cm",
          "o": [
            "54 cm",
            "27 cm",
            "108 cm",
            "40 cm"
          ],
          "e": "١٠٨ ÷ ٢ = ٥٤ سم، وهو مجموع ضلعين.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 1 : combien de côtés additionne-t-on pour trouver le périmètre d'un carré ?",
          "a": "4",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "e": "أربعة أضلاع، كلها بنفس الطول.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 58 — Recherche de formules : les rectangles 67 m × 21 m et 30 mm × 50 mm",
      "questions": [
        {
          "q": "Page 58, exercice 2 : quel est le périmètre du rectangle de 67 m de longueur et 21 m de largeur ?",
          "a": "176 m",
          "o": [
            "176 m",
            "88 m",
            "1 407 m",
            "158 m"
          ],
          "e": "(٦٧ + ٢١) × ٢ = ٨٨ × ٢ = ١٧٦ م.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 2 : combien font 67 + 21 ?",
          "a": "88",
          "o": [
            "88",
            "46",
            "90",
            "78"
          ],
          "e": "٦٧ + ٢١ = ٨٨، وهو نصف المحيط.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 3 : quel est le périmètre du rectangle de 30 mm de largeur et 50 mm de longueur ?",
          "a": "160 mm",
          "o": [
            "160 mm",
            "80 mm",
            "1 500 mm",
            "100 mm"
          ],
          "e": "(٣٠ + ٥٠) × ٢ = ٨٠ × ٢ = ١٦٠ مم.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 3 : combien font 2 × (30 + 50) ?",
          "a": "160",
          "o": [
            "160",
            "80",
            "150",
            "100"
          ],
          "e": "٣٠ + ٥٠ = ٨٠، ثم ٨٠ × ٢ = ١٦٠.",
          "d": 0
        },
        {
          "q": "Page 58, exercice 2 : quel est le demi-périmètre du rectangle de 67 m sur 21 m ?",
          "a": "88 m",
          "o": [
            "88 m",
            "44 m",
            "176 m",
            "46 m"
          ],
          "e": "٦٧ + ٢١ = ٨٨ م، وهو نصف المحيط.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 58-59 — Les problèmes de périmètre",
      "questions": [
        {
          "q": "Page 59, exercice 4 : Sarah met une bordure autour d'un gâteau carré de 30 cm de côté. Quelle longueur de bordure lui faut-il ?",
          "a": "120 cm",
          "o": [
            "120 cm",
            "60 cm",
            "90 cm",
            "900 cm"
          ],
          "e": "٣٠ × ٤ = ١٢٠ سم، لأن للقاعدة المربعة أربعة أضلاع.",
          "d": 0
        },
        {
          "q": "Page 59, exercice 4 : combien font 4 × 30 ?",
          "a": "120",
          "o": [
            "120",
            "90",
            "34",
            "70"
          ],
          "e": "٤ × ٣٠ = ١٢٠.",
          "d": 0
        },
        {
          "q": "Page 59, exercice 5 : une équipe de football veut une corde autour d'un espace de 105 m de longueur sur 68 m de largeur. Quelle longueur de corde faut-il ?",
          "a": "346 m",
          "o": [
            "346 m",
            "173 m",
            "7 140 m",
            "320 m"
          ],
          "e": "(١٠٥ + ٦٨) × ٢ = ١٧٣ × ٢ = ٣٤٦ م.",
          "d": 0
        },
        {
          "q": "Page 59, exercice 5 : quelle est la longueur des deux longueurs réunies du terrain ?",
          "a": "210 m",
          "o": [
            "210 m",
            "105 m",
            "136 m",
            "346 m"
          ],
          "e": "١٠٥ × ٢ = ٢١٠ م.",
          "d": 0
        },
        {
          "q": "Page 59, exercice 5 : quelle est la longueur des deux largeurs réunies du terrain ?",
          "a": "136 m",
          "o": [
            "136 m",
            "68 m",
            "210 m",
            "173 m"
          ],
          "e": "٦٨ × ٢ = ١٣٦ م، و٢١٠ + ١٣٦ = ٣٤٦ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Retrouver la dimension qui manque",
      "questions": [
        {
          "q": "Un rectangle a un périmètre de 70 m et une longueur de 25 m. Quelle est sa largeur ?",
          "a": "10 m",
          "o": [
            "10 m",
            "45 m",
            "5 m",
            "20 m"
          ],
          "e": "٧٠ ÷ ٢ = ٣٥، ثم ٣٥ − ٢٥ = ١٠ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 42 cm et une longueur de 17 cm. Quelle est sa largeur ?",
          "a": "4 cm",
          "o": [
            "4 cm",
            "25 cm",
            "8 cm",
            "21 cm"
          ],
          "e": "٤٢ ÷ ٢ = ٢١، ثم ٢١ − ١٧ = ٤ سم.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 176 m et une longueur de 67 m. Quelle est sa largeur ?",
          "a": "21 m",
          "o": [
            "21 m",
            "109 m",
            "42 m",
            "88 m"
          ],
          "e": "١٧٦ ÷ ٢ = ٨٨، ثم ٨٨ − ٦٧ = ٢١ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 160 mm et une longueur de 50 mm. Quelle est sa largeur ?",
          "a": "30 mm",
          "o": [
            "30 mm",
            "110 mm",
            "60 mm",
            "80 mm"
          ],
          "e": "١٦٠ ÷ ٢ = ٨٠، ثم ٨٠ − ٥٠ = ٣٠ مم.",
          "d": 0
        },
        {
          "q": "Un carré a un périmètre de 108 cm. Quelle est la longueur de son côté ?",
          "a": "27 cm",
          "o": [
            "27 cm",
            "54 cm",
            "36 cm",
            "26 cm"
          ],
          "e": "١٠٨ ÷ ٤ = ٢٧ سم.",
          "d": 0
        }
      ]
    },
    {
      "title": "Vrai ou faux : le périmètre",
      "questions": [
        {
          "q": "« Un carré de 9 cm de côté a un périmètre de 81 cm. » Vrai ou faux ?",
          "a": "Faux : son périmètre est 36 cm",
          "o": [
            "Faux : son périmètre est 36 cm",
            "Vrai : 9 × 9 = 81 cm",
            "Faux : son périmètre est 18 cm",
            "Vrai : 81 cm"
          ],
          "e": "٨١ هو ٩ × ٩ أي مساحة المربع، أما المحيط فهو ٩ × ٤ = ٣٦ سم.",
          "d": 0
        },
        {
          "q": "« Le périmètre se mesure en centimètres carrés. » Vrai ou faux ?",
          "a": "Faux : il se mesure en centimètres",
          "o": [
            "Faux : il se mesure en centimètres",
            "Vrai : en centimètres carrés",
            "Faux : en centimètres cubes",
            "Vrai : en unités carrées"
          ],
          "e": "المحيط طول، فيُقاس بالسنتيمتر أو المتر، والسنتيمتر المربع للمساحة.",
          "d": 0
        },
        {
          "q": "« P = 2 × (longueur + largeur) est la formule du périmètre d'un rectangle. » Vrai ou faux ?",
          "a": "Vrai",
          "o": [
            "Vrai",
            "Faux : c'est la formule de l'aire",
            "Faux : il faut diviser par 2",
            "Vrai, mais seulement pour un carré"
          ],
          "e": "هذه هي صيغة محيط المستطيل: نجمع الطول والعرض ثم نضرب في ٢.",
          "d": 0
        },
        {
          "q": "« Un rectangle de 25 m sur 10 m a un périmètre de 35 m. » Vrai ou faux ?",
          "a": "Faux : son périmètre est 70 m",
          "o": [
            "Faux : son périmètre est 70 m",
            "Vrai : 35 m",
            "Faux : son périmètre est 60 m",
            "Vrai : 250 m"
          ],
          "e": "٣٥ هو نصف المحيط فقط (٢٥ + ١٠)، والمحيط ٣٥ × ٢ = ٧٠ م.",
          "d": 0
        },
        {
          "q": "« Dans un carré, les quatre côtés ont la même longueur. » Vrai ou faux ?",
          "a": "Vrai",
          "o": [
            "Vrai",
            "Faux : seulement deux côtés",
            "Faux : les côtés opposés seulement",
            "Vrai, mais seulement si le côté est pair"
          ],
          "e": "هذا تعريف المربع: أربعة أضلاع متساوية وأربع زوايا قائمة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Mélange : périmètres et dimensions",
      "questions": [
        {
          "q": "Un jardin carré a 27 m de côté. Quelle longueur de clôture faut-il pour l'entourer ?",
          "a": "108 m",
          "o": [
            "108 m",
            "54 m",
            "729 m",
            "81 m"
          ],
          "e": "٢٧ × ٤ = ١٠٨ م.",
          "d": 0
        },
        {
          "q": "Un rectangle mesure 50 mm sur 30 mm : son périmètre est 160 mm. Combien de centimètres cela fait-il ?",
          "a": "16 cm",
          "o": [
            "16 cm",
            "160 cm",
            "1,6 cm",
            "32 cm"
          ],
          "e": "١ سم = ١٠ مم، إذن ١٦٠ مم = ١٦ سم.",
          "d": 0
        },
        {
          "q": "Quel est le demi-périmètre d'un rectangle de 105 m de longueur et 68 m de largeur ?",
          "a": "173 m",
          "o": [
            "173 m",
            "346 m",
            "86 m",
            "68 m"
          ],
          "e": "١٠٥ + ٦٨ = ١٧٣ م، وهو نصف المحيط.",
          "d": 0
        },
        {
          "q": "Un carré a un périmètre de 36 cm. Quelle est la longueur de son côté ?",
          "a": "9 cm",
          "o": [
            "9 cm",
            "18 cm",
            "6 cm",
            "12 cm"
          ],
          "e": "٣٦ ÷ ٤ = ٩ سم.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 346 m et une longueur de 105 m. Quelle est sa largeur ?",
          "a": "68 m",
          "o": [
            "68 m",
            "241 m",
            "136 m",
            "34 m"
          ],
          "e": "٣٤٦ ÷ ٢ = ١٧٣، ثم ١٧٣ − ١٠٥ = ٦٨ م.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-4-2",
  "title": "Trouver l'aire",
  "lang": "fr",
  "intro": "الدرس الثاني «Trouver l'aire» (صفحتي ٦٠ و٦١). نتعلّم معنى المساحة، ونحسبها بعدّ الوحدات المربعة، ونستنتج صيغة المستطيل والمربع، ثم نحلّ مسائل مساحة ونعود من المساحة إلى الضلع الناقص.",
  "sections": [
    {
      "icon": "🔲",
      "h": "صفحة ٦٠ — Révision de l'aire : la grille",
      "html": "<p>الشبكة مرسومة ٥ أعمدة × ٦ صفوف = <b>٣٠</b> مربعًا صغيرًا، فمساحتها ٣٠ وحدة مربعة.</p><p>ملاحظة: بند « Accès » في أول الصفحة يطلب من التلميذ أن يشرح استراتيجية جمع ذهني، بدون أرقام مطبوعة، فلم نبنِ عليه أسئلة.</p>"
    },
    {
      "icon": "📐",
      "h": "صفحة ٦٠ — Construis : le rectangle de 12 cm sur 4 cm",
      "html": "<p>مستطيل ١٢ سم × ٤ سم: المساحة = ١٢ × ٤ = <b>٤٨ سم مربع</b>، والمحيط = (١٢ + ٤) × ٢ = ٣٢ سم.</p><p>الوحدة: السنتيمتر المربع لأن الطول والعرض بالسنتيمتر.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٦٠ — Construis : la formule de l'aire",
      "html": "<p>٣. الصيغة: A = الطول × العرض. ٤. نعم، نستعملها للمربع أيضًا لأن أضلاعه متساوية: A = الضلع × الضلع.</p><p>مربع ٩ سم ← ٨١ سم مربع، ومربع ٨ م ← ٦٤ م٢.</p>"
    },
    {
      "icon": "🪟",
      "h": "صفحة ٦١ — Pratique : les exercices 1 à 4",
      "html": "<p>١. ١٨ م × ١٠ م = <b>١٨٠ م٢</b> — ٢. ٦ مم × ٨ مم = <b>٤٨ مم٢</b> — ٣. زجاج طاولة ٨ م × ٦ م = <b>٤٨ م٢</b> — ٤. عش نمل ٢٠ سم × ٨ سم = <b>١٦٠ سم٢</b>.</p><p>والمحيطات للتدريب: ٥٦ م، ٢٨ مم، ٢٨ م، ٥٦ سم.</p>"
    },
    {
      "icon": "🧱",
      "h": "صفحة ٦١ — Fais les liens : les 36 dalles",
      "html": "<p>٣٦ بلاطة مربعة تُرتَّب في مستطيل. الترتيبات الممكنة وأطوالها: ١×٣٦ (١ و٣٦)، ٢×١٨ (٢ و١٨)، ٣×١٢ (٣ و١٢)، ٤×٩ (٤ و٩)، ٦×٦ (مربع).</p><p>مساحة كل ترتيب ٣٦ وحدة مربعة، والمحيطات: ٧٤ — ٤٠ — ٣٠ — ٢٦ — ٢٤. أصغر محيط عند ٦×٦.</p>"
    }
  ],
  "terms": [
    {
      "w": "l'aire",
      "m": "المساحة"
    },
    {
      "w": "une unité carrée",
      "m": "وحدة مربعة"
    },
    {
      "w": "la longueur",
      "m": "الطول"
    },
    {
      "w": "la largeur",
      "m": "العرض"
    },
    {
      "w": "un côté",
      "m": "ضلع"
    },
    {
      "w": "une formule",
      "m": "صيغة"
    },
    {
      "w": "couvrir",
      "m": "يغطّي"
    },
    {
      "w": "une dalle",
      "m": "بلاطة"
    },
    {
      "w": "un arrangement",
      "m": "ترتيب"
    },
    {
      "w": "un centimètre carré",
      "m": "سنتيمتر مربع"
    }
  ],
  "levels": [
    {
      "title": "Page 60 — Révision de l'aire : la grille",
      "questions": [
        {
          "q": "Page 60, exercice 1 : combien de carrés unités y a-t-il dans une rangée horizontale de la grille ?",
          "a": "5",
          "o": [
            "5",
            "6",
            "4",
            "10"
          ],
          "e": "نعدّ المربعات في الصف الأفقي فنجد ٥.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 1 : combien de rangées horizontales la grille contient-elle ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "7",
            "4"
          ],
          "e": "نعدّ الصفوف من أعلى إلى أسفل فنجد ٦ صفوف.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 1 : quelle est l'aire de la grille en unités carrées ?",
          "a": "30 unités carrées",
          "o": [
            "30 unités carrées",
            "11 unités carrées",
            "25 unités carrées",
            "36 unités carrées"
          ],
          "e": "٥ أعمدة × ٦ صفوف = ٣٠ مربعًا صغيرًا، فالمساحة ٣٠ وحدة مربعة.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 1 : combien font 5 × 6 ?",
          "a": "30",
          "o": [
            "30",
            "11",
            "25",
            "36"
          ],
          "e": "٥ × ٦ = ٣٠.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 1 : le rectangle de la grille mesure 5 unités de largeur et 6 unités de longueur. Quelle est son aire ?",
          "a": "30 unités carrées",
          "o": [
            "30 unités carrées",
            "11 unités carrées",
            "22 unités carrées",
            "60 unités carrées"
          ],
          "e": "٥ × ٦ = ٣٠ وحدة مربعة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 60 — Construis : le rectangle de 12 cm sur 4 cm",
      "questions": [
        {
          "q": "Page 60, exercice 2 : quelle est l'aire du rectangle de 12 cm de longueur et 4 cm de largeur ?",
          "a": "48 cm²",
          "o": [
            "48 cm²",
            "16 cm²",
            "32 cm²",
            "48 cm"
          ],
          "e": "١٢ × ٤ = ٤٨ سم مربع.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 2 : combien font 12 × 4 ?",
          "a": "48",
          "o": [
            "48",
            "16",
            "32",
            "44"
          ],
          "e": "١٢ × ٤ = ٤٨.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 2 : quel est le périmètre du même rectangle de 12 cm sur 4 cm ?",
          "a": "32 cm",
          "o": [
            "32 cm",
            "16 cm",
            "48 cm",
            "24 cm"
          ],
          "e": "(١٢ + ٤) × ٢ = ٣٢ سم، وهو الطول المحيط لا المساحة.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 2 : dans quelle unité s'exprime l'aire de ce rectangle ?",
          "a": "en centimètres carrés",
          "o": [
            "en centimètres carrés",
            "en centimètres",
            "en centimètres cubes",
            "en unités de longueur"
          ],
          "e": "المساحة تُقاس بوحدات مربعة، وهنا السنتيمتر المربع.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 2 : si on double la longueur (24 cm) en gardant 4 cm de largeur, quelle est la nouvelle aire ?",
          "a": "96 cm²",
          "o": [
            "96 cm²",
            "48 cm²",
            "56 cm²",
            "28 cm²"
          ],
          "e": "٢٤ × ٤ = ٩٦ سم مربع، أي ضعف المساحة الأولى.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 60 — Construis : la formule de l'aire",
      "questions": [
        {
          "q": "Page 60, exercice 3 : quelle formule permet de trouver l'aire d'un rectangle ?",
          "a": "A = longueur × largeur",
          "o": [
            "A = longueur × largeur",
            "A = longueur + largeur",
            "A = (longueur + largeur) × 2",
            "A = longueur × 4"
          ],
          "e": "نضرب الطول في العرض لنحصل على عدد الوحدات المربعة.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 4 : quelle formule permet de trouver l'aire d'un carré ?",
          "a": "A = côté × côté",
          "o": [
            "A = côté × côté",
            "A = côté × 4",
            "A = côté + côté",
            "A = (côté + côté) × 2"
          ],
          "e": "المربع مستطيل أضلاعه متساوية، فمساحته = الضلع × الضلع.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 4 : quelle est l'aire du carré de 9 cm de côté (figure de la page 57) ?",
          "a": "81 cm²",
          "o": [
            "81 cm²",
            "36 cm²",
            "18 cm²",
            "81 cm"
          ],
          "e": "٩ × ٩ = ٨١ سم مربع، أما ٣٦ فهو محيطه.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 4 : pourquoi peut-on utiliser la formule du rectangle pour un carré ?",
          "a": "parce qu'un carré est un rectangle dont les quatre côtés sont égaux",
          "o": [
            "parce qu'un carré est un rectangle dont les quatre côtés sont égaux",
            "parce que le carré n'a pas d'aire",
            "parce que le périmètre et l'aire sont égaux",
            "parce que le carré a trois côtés"
          ],
          "e": "المربع حالة خاصة من المستطيل: الطول = العرض = الضلع.",
          "d": 0
        },
        {
          "q": "Page 60, exercice 4 : quelle est l'aire du carré de 8 m de côté (figure de la page 57) ?",
          "a": "64 m²",
          "o": [
            "64 m²",
            "32 m²",
            "16 m²",
            "64 m"
          ],
          "e": "٨ × ٨ = ٦٤ مترًا مربعًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 61 — Exercices 1 et 2 : trouver l'aire",
      "questions": [
        {
          "q": "Page 61, exercice 1 : quelle est l'aire du rectangle de 18 m de longueur et 10 m de largeur ?",
          "a": "180 m²",
          "o": [
            "180 m²",
            "28 m²",
            "56 m²",
            "180 m"
          ],
          "e": "١٨ × ١٠ = ١٨٠ مترًا مربعًا.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 2 : quelle est l'aire du rectangle de 6 mm de longueur et 8 mm de largeur ?",
          "a": "48 mm²",
          "o": [
            "48 mm²",
            "14 mm²",
            "28 mm²",
            "48 mm"
          ],
          "e": "٦ × ٨ = ٤٨ ملّيمترًا مربعًا.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 1 : quel est le périmètre du rectangle de 18 m sur 10 m ?",
          "a": "56 m",
          "o": [
            "56 m",
            "28 m",
            "180 m",
            "38 m"
          ],
          "e": "(١٨ + ١٠) × ٢ = ٥٦ م.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 2 : quel est le périmètre du rectangle de 6 mm sur 8 mm ?",
          "a": "28 mm",
          "o": [
            "28 mm",
            "14 mm",
            "48 mm",
            "24 mm"
          ],
          "e": "(٦ + ٨) × ٢ = ٢٨ مم.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 1 : combien de mètres carrés de matériau faut-il pour couvrir entièrement le rectangle de 18 m sur 10 m ?",
          "a": "180 m²",
          "o": [
            "180 m²",
            "56 m²",
            "28 m²",
            "360 m²"
          ],
          "e": "التغطية الكاملة تعني المساحة: ١٨ × ١٠ = ١٨٠ م٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 61 — Exercices 3 et 4 : la table et la fourmilière",
      "questions": [
        {
          "q": "Page 61, exercice 3 : une entreprise coupe du verre pour couvrir une table de banquet de 8 m sur 6 m. Quelle est l'aire du verre nécessaire ?",
          "a": "48 m²",
          "o": [
            "48 m²",
            "28 m²",
            "14 m²",
            "48 m"
          ],
          "e": "٨ × ٦ = ٤٨ مترًا مربعًا.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 4 : une fourmilière rectangulaire mesure 20 cm sur 8 cm. Quelle est son aire ?",
          "a": "160 cm²",
          "o": [
            "160 cm²",
            "28 cm²",
            "56 cm²",
            "160 cm"
          ],
          "e": "٢٠ × ٨ = ١٦٠ سم مربع.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 3 : quel est le périmètre de la table de 8 m sur 6 m ?",
          "a": "28 m",
          "o": [
            "28 m",
            "14 m",
            "48 m",
            "20 m"
          ],
          "e": "(٨ + ٦) × ٢ = ٢٨ م، وهو طول الحافة لا المساحة.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 4 : quel est le périmètre de la fourmilière de 20 cm sur 8 cm ?",
          "a": "56 cm",
          "o": [
            "56 cm",
            "28 cm",
            "160 cm",
            "48 cm"
          ],
          "e": "(٢٠ + ٨) × ٢ = ٥٦ سم.",
          "d": 0
        },
        {
          "q": "Page 61, exercice 3 : combien de mètres carrés de verre faut-il pour deux tables identiques de 8 m sur 6 m ?",
          "a": "96 m²",
          "o": [
            "96 m²",
            "48 m²",
            "56 m²",
            "28 m²"
          ],
          "e": "٤٨ × ٢ = ٩٦ مترًا مربعًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 61 — Fais les liens : les 36 dalles de moquette",
      "questions": [
        {
          "q": "Page 61, Fais les liens : combien de dalles carrées la consigne donne-t-elle ?",
          "a": "36",
          "o": [
            "36",
            "24",
            "12",
            "48"
          ],
          "e": "المعطى في النص: ٣٦ بلاطة مربعة.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : dans un arrangement de 1 rangée, combien de dalles sur la longueur et sur la largeur ?",
          "a": "36 dalles sur la longueur et 1 dalle sur la largeur",
          "o": [
            "36 dalles sur la longueur et 1 dalle sur la largeur",
            "36 dalles sur la longueur et 36 sur la largeur",
            "18 dalles sur la longueur et 2 sur la largeur",
            "6 dalles sur la longueur et 6 sur la largeur"
          ],
          "e": "١ × ٣٦ = ٣٦، فالصف واحد فيه ٣٦ بلاطة.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : dans l'arrangement 2 × 18, quelles sont la longueur et la largeur ?",
          "a": "18 dalles et 2 dalles",
          "o": [
            "18 dalles et 2 dalles",
            "16 dalles et 2 dalles",
            "18 dalles et 18 dalles",
            "9 dalles et 4 dalles"
          ],
          "e": "٢ × ١٨ = ٣٦، فيكون الضلعان ١٨ و٢.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : dans l'arrangement 4 × 9, quelles sont la longueur et la largeur ?",
          "a": "9 dalles et 4 dalles",
          "o": [
            "9 dalles et 4 dalles",
            "8 dalles et 4 dalles",
            "9 dalles et 9 dalles",
            "6 dalles et 6 dalles"
          ],
          "e": "٤ × ٩ = ٣٦، فيكون الضلعان ٩ و٤.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : quel arrangement donne un carré ?",
          "a": "6 dalles sur 6 dalles",
          "o": [
            "6 dalles sur 6 dalles",
            "36 dalles sur 1 dalle",
            "18 dalles sur 2 dalles",
            "12 dalles sur 3 dalles"
          ],
          "e": "٦ × ٦ = ٣٦، والضلعان متساويان فيكون الشكل مربعًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 61 — Fais les liens : le périmètre de chaque arrangement",
      "questions": [
        {
          "q": "Page 61, Fais les liens : quel est le périmètre de l'arrangement 1 × 36 (en dalles) ?",
          "a": "74 dalles",
          "o": [
            "74 dalles",
            "37 dalles",
            "36 dalles",
            "72 dalles"
          ],
          "e": "(١ + ٣٦) × ٢ = ٧٤.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : quel est le périmètre de l'arrangement 2 × 18 (en dalles) ?",
          "a": "40 dalles",
          "o": [
            "40 dalles",
            "20 dalles",
            "36 dalles",
            "38 dalles"
          ],
          "e": "(٢ + ١٨) × ٢ = ٤٠.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : quel est le périmètre de l'arrangement 3 × 12 (en dalles) ?",
          "a": "30 dalles",
          "o": [
            "30 dalles",
            "15 dalles",
            "36 dalles",
            "24 dalles"
          ],
          "e": "(٣ + ١٢) × ٢ = ٣٠.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : quel est le périmètre de l'arrangement 4 × 9 (en dalles) ?",
          "a": "26 dalles",
          "o": [
            "26 dalles",
            "13 dalles",
            "36 dalles",
            "40 dalles"
          ],
          "e": "(٤ + ٩) × ٢ = ٢٦.",
          "d": 0
        },
        {
          "q": "Page 61, Fais les liens : quel arrangement a le plus petit périmètre ?",
          "a": "l'arrangement 6 × 6",
          "o": [
            "l'arrangement 6 × 6",
            "l'arrangement 1 × 36",
            "l'arrangement 2 × 18",
            "l'arrangement 4 × 9"
          ],
          "e": "٦ × ٦ يعطي محيطًا ٢٤، وهو الأصغر بين كل الترتيبات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Aire ou périmètre ? Choisir la bonne mesure",
      "questions": [
        {
          "q": "Couvrir le dessus d'une table de banquet avec du verre : quelle mesure faut-il calculer ?",
          "a": "l'aire",
          "o": [
            "l'aire",
            "le périmètre",
            "la longueur seulement",
            "le volume"
          ],
          "e": "تغطية سطح تعني المساحة، لأننا نملأ السطح كله.",
          "d": 0
        },
        {
          "q": "Mettre une bordure autour d'un gâteau carré : quelle mesure faut-il calculer ?",
          "a": "le périmètre",
          "o": [
            "le périmètre",
            "l'aire",
            "la masse",
            "le volume"
          ],
          "e": "البوردر يلتف حول الحافة، أي المحيط.",
          "d": 0
        },
        {
          "q": "Poser de la moquette sur le sol d'une pièce rectangulaire : quelle mesure faut-il calculer ?",
          "a": "l'aire",
          "o": [
            "l'aire",
            "le périmètre",
            "la longueur",
            "la hauteur"
          ],
          "e": "الموكيت يغطي الأرضية كلها، فالمطلوب المساحة.",
          "d": 0
        },
        {
          "q": "Entourer un terrain d'une corde : quelle mesure faut-il calculer ?",
          "a": "le périmètre",
          "o": [
            "le périmètre",
            "l'aire",
            "la masse",
            "la capacité"
          ],
          "e": "الحبل يدور حول الحدود، فالمطلوب المحيط.",
          "d": 0
        },
        {
          "q": "Peindre un mur rectangulaire : quelle mesure faut-il calculer ?",
          "a": "l'aire",
          "o": [
            "l'aire",
            "le périmètre",
            "la longueur",
            "la capacité"
          ],
          "e": "الطلاء يغطي سطح الحائط كله، فالمطلوب المساحة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Retrouver la dimension qui manque (aire)",
      "questions": [
        {
          "q": "Un rectangle a une aire de 48 cm² et une longueur de 12 cm. Quelle est sa largeur ?",
          "a": "4 cm",
          "o": [
            "4 cm",
            "36 cm",
            "8 cm",
            "24 cm"
          ],
          "e": "٤٨ ÷ ١٢ = ٤ سم.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 180 m² et une longueur de 18 m. Quelle est sa largeur ?",
          "a": "10 m",
          "o": [
            "10 m",
            "162 m",
            "20 m",
            "9 m"
          ],
          "e": "١٨٠ ÷ ١٨ = ١٠ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 160 cm² et une longueur de 20 cm. Quelle est sa largeur ?",
          "a": "8 cm",
          "o": [
            "8 cm",
            "140 cm",
            "16 cm",
            "80 cm"
          ],
          "e": "١٦٠ ÷ ٢٠ = ٨ سم.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 48 mm² et une longueur de 8 mm. Quelle est sa largeur ?",
          "a": "6 mm",
          "o": [
            "6 mm",
            "40 mm",
            "12 mm",
            "24 mm"
          ],
          "e": "٤٨ ÷ ٨ = ٦ مم.",
          "d": 0
        },
        {
          "q": "Un carré a une aire de 36 unités carrées. Quelle est la longueur de son côté ?",
          "a": "6 unités",
          "o": [
            "6 unités",
            "9 unités",
            "18 unités",
            "12 unités"
          ],
          "e": "٦ × ٦ = ٣٦، فطول الضلع ٦ وحدات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Vrai ou faux : l'aire",
      "questions": [
        {
          "q": "« L'aire d'un carré de 9 cm de côté est 36 cm². » Vrai ou faux ?",
          "a": "Faux : son aire est 81 cm²",
          "o": [
            "Faux : son aire est 81 cm²",
            "Vrai : 36 cm²",
            "Faux : son aire est 18 cm²",
            "Vrai : 36 cm"
          ],
          "e": "٣٦ هو المحيط (٩ × ٤)، أما المساحة فهي ٩ × ٩ = ٨١ سم مربع.",
          "d": 0
        },
        {
          "q": "« L'aire se mesure en unités carrées. » Vrai ou faux ?",
          "a": "Vrai",
          "o": [
            "Vrai",
            "Faux : en unités de longueur",
            "Faux : en unités cubes",
            "Vrai seulement pour le carré"
          ],
          "e": "المساحة عدد وحدات مربعة تغطي السطح.",
          "d": 0
        },
        {
          "q": "« Un rectangle de 12 cm sur 4 cm et un rectangle de 8 cm sur 6 cm ont la même aire. » Vrai ou faux ?",
          "a": "Vrai : 48 cm² pour les deux",
          "o": [
            "Vrai : 48 cm² pour les deux",
            "Faux : 48 cm² et 28 cm²",
            "Faux : 32 cm² et 48 cm²",
            "Vrai : 24 cm² pour les deux"
          ],
          "e": "١٢ × ٤ = ٤٨، و٨ × ٦ = ٤٨، فالمساحتان متساويتان.",
          "d": 0
        },
        {
          "q": "« Un rectangle de 12 cm sur 4 cm et un carré de 6 cm de côté ont la même aire. » Vrai ou faux ?",
          "a": "Faux : 48 cm² et 36 cm²",
          "o": [
            "Faux : 48 cm² et 36 cm²",
            "Vrai : 48 cm² pour les deux",
            "Faux : 48 cm² et 24 cm²",
            "Vrai : 36 cm² pour les deux"
          ],
          "e": "١٢ × ٤ = ٤٨، و٦ × ٦ = ٣٦، فالمساحتان مختلفتان.",
          "d": 0
        },
        {
          "q": "« Deux rectangles de même aire ont toujours le même périmètre. » Vrai ou faux ?",
          "a": "Faux : 1 × 36 donne 74 et 6 × 6 donne 24",
          "o": [
            "Faux : 1 × 36 donne 74 et 6 × 6 donne 24",
            "Vrai : l'aire fixe le périmètre",
            "Faux : 1 × 36 donne 36 et 6 × 6 donne 24",
            "Vrai seulement avec des dalles"
          ],
          "e": "نفس المساحة (٣٦ بلاطة) لكن المحيط يتغير: ٧٤ في ١ × ٣٦ و٢٤ في ٦ × ٦.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-4-3",
  "title": "Dimensions inconnues",
  "lang": "fr",
  "intro": "الدرس الثالث «Dimensions inconnues» (صفحتي ٦٢ و٦٣). نستخدم صيغتي المحيط والمساحة للوصول إلى ضلع مجهول: نعطي المحيط أو المساحة ونطلب الطول أو العرض، ونكتشف خطأ تلميذ خلط بين المحيط والمساحة.",
  "sections": [
    {
      "icon": "🔍",
      "h": "صفحة ٦٢ — Accès : Analyse des erreurs (Amire)",
      "html": "<p>المعطى: مستطيل عرضه ٨ م وطوله ١٢ م، والمطلوب « كم مترًا مربعًا » أي المساحة.</p><p>حلّ التلميذ: ٨ + ٨ + ١٢ + ١٢ = ٤٠، وهو <b>المحيط</b> لا المساحة. الصواب: ٨ × ١٢ = <b>٩٦ م٢</b>.</p>"
    },
    {
      "icon": "❓",
      "h": "صفحة ٦٢ — Construis : Dimension de mystère",
      "html": "<p>مستطيل: الضلع الأفقي x، والضلع الرأسي ٥ وحدات، والمحيط ٢٦ وحدة.</p><p>٢٦ ÷ ٢ = ١٣ = الطول + العرض، ثم x = ١٣ − ٥ = <b>٨ وحدات</b>، والمساحة ٨ × ٥ = ٤٠ وحدة مربعة.</p>"
    },
    {
      "icon": "📏",
      "h": "صفحة ٦٣ — Construis : le rectangle d'aire 50",
      "html": "<p>مستطيل: الطول ١٠ وحدات، والمساحة ٥٠ وحدة مربعة، والعرض x.</p><p>x = ٥٠ ÷ ١٠ = <b>٥ وحدات</b>، والمحيط (١٠ + ٥) × ٢ = ٣٠ وحدة.</p>"
    },
    {
      "icon": "🚫",
      "h": "ما لم نبنِ عليه أسئلة في هذا الدرس",
      "html": "<p>ورقة « Feuille d'enregistrement SCOOT » (صفحة ٦٣) جدول فارغ من ١٢ خانة، والبطاقات يوزّعها المعلّم، فلا أرقام مطبوعة.</p><p>ونشاط « Fais les liens : Défi de formes complexes » (صفحة ٦٣): مسار النمل مرسوم بأربعة أطوال (٣ م، ٤ م، ٨ م، ٨ م) والقطعتان الناقصتان غير محدَّدتين بدقة في الرسم، فتركناه.</p>"
    },
    {
      "icon": "🧠",
      "h": "قاعدة الدرس",
      "html": "<p>إذا عُرف المحيط وضلع واحد: نقسم المحيط على ٢ ثم نطرح الضلع المعلوم.</p><p>إذا عُرفت المساحة وضلع واحد: نقسم المساحة على الضلع المعلوم. والوحدة المربعة إشارة إلى المساحة، والوحدة العادية إشارة إلى الطول أو المحيط.</p>"
    }
  ],
  "terms": [
    {
      "w": "une dimension",
      "m": "بُعد / ضلع"
    },
    {
      "w": "inconnu",
      "m": "مجهول"
    },
    {
      "w": "le périmètre",
      "m": "المحيط"
    },
    {
      "w": "l'aire",
      "m": "المساحة"
    },
    {
      "w": "une erreur",
      "m": "خطأ"
    },
    {
      "w": "vérifier",
      "m": "يتحقّق"
    },
    {
      "w": "la somme",
      "m": "المجموع"
    },
    {
      "w": "la moitié",
      "m": "النصف"
    },
    {
      "w": "un rectangle",
      "m": "مستطيل"
    },
    {
      "w": "résoudre",
      "m": "يحلّ"
    }
  ],
  "levels": [
    {
      "title": "Page 62 — Accès : l'erreur d'Amire",
      "questions": [
        {
          "q": "Page 62, Accès : Amire entoure le monticule de fourmis d'une ficelle en forme de rectangle de 8 m de largeur et 12 m de longueur. Combien de mètres carrés sont délimités ?",
          "a": "96 m²",
          "o": [
            "96 m²",
            "40 m²",
            "20 m²",
            "96 m"
          ],
          "e": "٨ × ١٢ = ٩٦ مترًا مربعًا، لأن المطلوب مساحة لا محيط.",
          "d": 0
        },
        {
          "q": "Page 62, Accès : la solution de l'élève est 8 + 8 + 12 + 12 = 40. Qu'a-t-il calculé ?",
          "a": "le périmètre du rectangle",
          "o": [
            "le périmètre du rectangle",
            "l'aire du rectangle",
            "la moitié de l'aire",
            "le double de l'aire"
          ],
          "e": "جمع الأضلاع الأربعة يعطي المحيط ٤٠ م، وليس المساحة.",
          "d": 0
        },
        {
          "q": "Page 62, Accès : quelle est la bonne réponse au problème d'Amire ?",
          "a": "96 mètres carrés",
          "o": [
            "96 mètres carrés",
            "40 mètres carrés",
            "20 mètres carrés",
            "96 mètres"
          ],
          "e": "المساحة = الطول × العرض = ١٢ × ٨ = ٩٦ م٢.",
          "d": 0
        },
        {
          "q": "Page 62, Accès : pourquoi la solution de l'élève est-elle incorrecte ?",
          "a": "il a additionné les côtés alors que la question demandait des mètres carrés",
          "o": [
            "il a additionné les côtés alors que la question demandait des mètres carrés",
            "il a multiplié au lieu de diviser",
            "il a oublié une largeur",
            "il a confondu 8 et 12"
          ],
          "e": "السؤال عن « mètres carrés » أي المساحة، فالجمع يعطي المحيط لا المساحة.",
          "d": 0
        },
        {
          "q": "Page 62, Accès : quel est le périmètre du rectangle d'Amire (8 m sur 12 m) ?",
          "a": "40 m",
          "o": [
            "40 m",
            "20 m",
            "96 m",
            "24 m"
          ],
          "e": "٨ + ١٢ + ٨ + ١٢ = ٤٠ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 62 — Construis : la dimension de mystère (périmètre 26 unités)",
      "questions": [
        {
          "q": "Page 62, Construis : le rectangle a un périmètre de 26 unités et un côté de 5 unités. Quelle est la somme de la longueur et de la largeur ?",
          "a": "13 unités",
          "o": [
            "13 unités",
            "26 unités",
            "21 unités",
            "5 unités"
          ],
          "e": "٢٦ ÷ ٢ = ١٣، لأن المحيط يساوي (الطول + العرض) × ٢.",
          "d": 0
        },
        {
          "q": "Page 62, Construis : quelle est la longueur du côté marqué x ?",
          "a": "8 unités",
          "o": [
            "8 unités",
            "13 unités",
            "21 unités",
            "5 unités"
          ],
          "e": "١٣ − ٥ = ٨ وحدات.",
          "d": 0
        },
        {
          "q": "Page 62, Construis : combien mesurent les deux largeurs réunies ?",
          "a": "10 unités",
          "o": [
            "10 unités",
            "5 unités",
            "20 unités",
            "13 unités"
          ],
          "e": "٥ × ٢ = ١٠ وحدات.",
          "d": 0
        },
        {
          "q": "Page 62, Construis : combien mesurent les deux longueurs réunies ?",
          "a": "16 unités",
          "o": [
            "16 unités",
            "8 unités",
            "26 unités",
            "13 unités"
          ],
          "e": "٢٦ − ١٠ = ١٦ وحدة، ونصفها ٨.",
          "d": 0
        },
        {
          "q": "Page 62, Construis : quelle est l'aire de ce rectangle (8 unités sur 5 unités) ?",
          "a": "40 unités carrées",
          "o": [
            "40 unités carrées",
            "26 unités carrées",
            "13 unités carrées",
            "45 unités carrées"
          ],
          "e": "٨ × ٥ = ٤٠ وحدة مربعة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 63 — Construis : le rectangle d'aire 50 unités carrées",
      "questions": [
        {
          "q": "Page 63, Construis : un rectangle a une aire de 50 unités carrées et une longueur de 10 unités. Quelle est sa largeur x ?",
          "a": "5 unités",
          "o": [
            "5 unités",
            "10 unités",
            "40 unités",
            "25 unités"
          ],
          "e": "٥٠ ÷ ١٠ = ٥ وحدات.",
          "d": 0
        },
        {
          "q": "Page 63, Construis : quel est le périmètre de ce rectangle de 10 unités sur 5 unités ?",
          "a": "30 unités",
          "o": [
            "30 unités",
            "15 unités",
            "50 unités",
            "20 unités"
          ],
          "e": "(١٠ + ٥) × ٢ = ٣٠ وحدة.",
          "d": 0
        },
        {
          "q": "Page 63, Construis : combien font 50 ÷ 10 ?",
          "a": "5",
          "o": [
            "5",
            "10",
            "40",
            "60"
          ],
          "e": "٥٠ ÷ ١٠ = ٥.",
          "d": 0
        },
        {
          "q": "Page 63, Construis : quelle est la somme de la longueur et de la largeur de ce rectangle ?",
          "a": "15 unités",
          "o": [
            "15 unités",
            "30 unités",
            "5 unités",
            "10 unités"
          ],
          "e": "١٠ + ٥ = ١٥ وحدة، وهي نصف المحيط.",
          "d": 0
        },
        {
          "q": "Page 63, Construis : que sait-on de ce rectangle ?",
          "a": "on connaît sa longueur (10 unités) et son aire (50 unités carrées), la largeur est inconnue",
          "o": [
            "on connaît sa longueur (10 unités) et son aire (50 unités carrées), la largeur est inconnue",
            "on connaît son périmètre et sa largeur",
            "on ne connaît que son périmètre",
            "on connaît ses quatre côtés"
          ],
          "e": "المعطى: الطول ١٠ والمساحة ٥٠، والمجهول هو العرض x.",
          "d": 0
        }
      ]
    },
    {
      "title": "Périmètre donné : retrouver l'autre côté",
      "questions": [
        {
          "q": "Un rectangle a un périmètre de 40 m et une longueur de 12 m. Quelle est sa largeur ?",
          "a": "8 m",
          "o": [
            "8 m",
            "28 m",
            "20 m",
            "4 m"
          ],
          "e": "٤٠ ÷ ٢ = ٢٠، ثم ٢٠ − ١٢ = ٨ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 26 unités et une longueur de 8 unités. Quelle est sa largeur ?",
          "a": "5 unités",
          "o": [
            "5 unités",
            "18 unités",
            "13 unités",
            "10 unités"
          ],
          "e": "٢٦ ÷ ٢ = ١٣، ثم ١٣ − ٨ = ٥ وحدات.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 30 unités et une longueur de 10 unités. Quelle est sa largeur ?",
          "a": "5 unités",
          "o": [
            "5 unités",
            "20 unités",
            "15 unités",
            "10 unités"
          ],
          "e": "٣٠ ÷ ٢ = ١٥، ثم ١٥ − ١٠ = ٥ وحدات.",
          "d": 0
        },
        {
          "q": "Un carré a un périmètre de 40 m. Quelle est la longueur de son côté ?",
          "a": "10 m",
          "o": [
            "10 m",
            "20 m",
            "36 m",
            "5 m"
          ],
          "e": "٤٠ ÷ ٤ = ١٠ م، لأن أضلاع المربع أربعة متساوية.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 40 m et une largeur de 8 m. Quelle est sa longueur ?",
          "a": "12 m",
          "o": [
            "12 m",
            "20 m",
            "32 m",
            "16 m"
          ],
          "e": "٤٠ ÷ ٢ = ٢٠، ثم ٢٠ − ٨ = ١٢ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Aire donnée : retrouver l'autre côté",
      "questions": [
        {
          "q": "Un rectangle a une aire de 96 m² et une longueur de 12 m. Quelle est sa largeur ?",
          "a": "8 m",
          "o": [
            "8 m",
            "84 m",
            "12 m",
            "4 m"
          ],
          "e": "٩٦ ÷ ١٢ = ٨ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 50 unités carrées et une longueur de 10 unités. Quelle est sa largeur ?",
          "a": "5 unités",
          "o": [
            "5 unités",
            "40 unités",
            "10 unités",
            "25 unités"
          ],
          "e": "٥٠ ÷ ١٠ = ٥ وحدات.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 40 unités carrées et une longueur de 8 unités. Quelle est sa largeur ?",
          "a": "5 unités",
          "o": [
            "5 unités",
            "32 unités",
            "8 unités",
            "4 unités"
          ],
          "e": "٤٠ ÷ ٨ = ٥ وحدات.",
          "d": 0
        },
        {
          "q": "Un carré a une aire de 36 unités carrées. Quelle est la longueur de son côté ?",
          "a": "6 unités",
          "o": [
            "6 unités",
            "9 unités",
            "18 unités",
            "12 unités"
          ],
          "e": "٦ × ٦ = ٣٦، فطول الضلع ٦ وحدات.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 96 m² et une largeur de 8 m. Quelle est sa longueur ?",
          "a": "12 m",
          "o": [
            "12 m",
            "88 m",
            "24 m",
            "16 m"
          ],
          "e": "٩٦ ÷ ٨ = ١٢ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Quelle formule utiliser ?",
      "questions": [
        {
          "q": "On donne le périmètre d'un rectangle et un côté. Comment trouver l'autre côté ?",
          "a": "diviser le périmètre par 2, puis soustraire le côté connu",
          "o": [
            "diviser le périmètre par 2, puis soustraire le côté connu",
            "diviser le périmètre par 4",
            "multiplier le périmètre par 2",
            "diviser le périmètre par le côté connu"
          ],
          "e": "المحيط = (الطول + العرض) × ٢، فنقسم على ٢ أولًا ثم نطرح الضلع المعلوم.",
          "d": 0
        },
        {
          "q": "On donne l'aire d'un rectangle et un côté. Comment trouver l'autre côté ?",
          "a": "diviser l'aire par le côté connu",
          "o": [
            "diviser l'aire par le côté connu",
            "diviser l'aire par 2",
            "soustraire le côté connu de l'aire",
            "multiplier l'aire par le côté connu"
          ],
          "e": "المساحة = الطول × العرض، فالقسمة على الضلع المعلوم تعطي الآخر.",
          "d": 0
        },
        {
          "q": "« 96 mètres carrés » : est-ce une aire ou un périmètre ?",
          "a": "une aire",
          "o": [
            "une aire",
            "un périmètre",
            "une longueur",
            "un volume"
          ],
          "e": "الوحدة المربعة (م٢) تدل على المساحة.",
          "d": 0
        },
        {
          "q": "« 40 mètres » : est-ce une aire ou un périmètre ?",
          "a": "un périmètre",
          "o": [
            "un périmètre",
            "une aire",
            "un volume",
            "une masse"
          ],
          "e": "المتر وحدة طول، و٤٠ م هي محيط المستطيل ٨ × ١٢.",
          "d": 0
        },
        {
          "q": "Dans quelle unité s'exprime l'aire d'un rectangle dont les côtés sont en mètres ?",
          "a": "en mètres carrés",
          "o": [
            "en mètres carrés",
            "en mètres",
            "en mètres cubes",
            "en kilogrammes"
          ],
          "e": "متر × متر = متر مربع.",
          "d": 0
        }
      ]
    },
    {
      "title": "Enchaîner : de l'aire au périmètre et du périmètre à l'aire",
      "questions": [
        {
          "q": "Un rectangle a une aire de 96 m² et une largeur de 8 m. Quel est son périmètre ?",
          "a": "40 m",
          "o": [
            "40 m",
            "20 m",
            "96 m",
            "24 m"
          ],
          "e": "٩٦ ÷ ٨ = ١٢ للطول، ثم (١٢ + ٨) × ٢ = ٤٠ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 50 unités carrées et une longueur de 10 unités. Quel est son périmètre ?",
          "a": "30 unités",
          "o": [
            "30 unités",
            "15 unités",
            "50 unités",
            "20 unités"
          ],
          "e": "العرض ٥، ثم (١٠ + ٥) × ٢ = ٣٠ وحدة.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 26 unités et une largeur de 5 unités. Quelle est son aire ?",
          "a": "40 unités carrées",
          "o": [
            "40 unités carrées",
            "26 unités carrées",
            "65 unités carrées",
            "13 unités carrées"
          ],
          "e": "الطول = ١٣ − ٥ = ٨، والمساحة ٨ × ٥ = ٤٠ وحدة مربعة.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 30 unités et une longueur de 10 unités. Quelle est son aire ?",
          "a": "50 unités carrées",
          "o": [
            "50 unités carrées",
            "30 unités carrées",
            "20 unités carrées",
            "15 unités carrées"
          ],
          "e": "العرض = ١٥ − ١٠ = ٥، والمساحة ١٠ × ٥ = ٥٠ وحدة مربعة.",
          "d": 0
        },
        {
          "q": "Un carré a un périmètre de 40 m. Quelle est son aire ?",
          "a": "100 m²",
          "o": [
            "100 m²",
            "40 m²",
            "80 m²",
            "160 m²"
          ],
          "e": "الضلع = ٤٠ ÷ ٤ = ١٠ م، والمساحة ١٠ × ١٠ = ١٠٠ م٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Choisir la bonne paire de côtés",
      "questions": [
        {
          "q": "Quelle paire de côtés donne une aire de 96 m² ?",
          "a": "8 m et 12 m",
          "o": [
            "8 m et 12 m",
            "8 m et 10 m",
            "10 m et 12 m",
            "9 m et 12 m"
          ],
          "e": "٨ × ١٢ = ٩٦، أما ٨ × ١٠ = ٨٠ و١٠ × ١٢ = ١٢٠ و٩ × ١٢ = ١٠٨.",
          "d": 0
        },
        {
          "q": "Quelle paire de côtés donne un périmètre de 26 unités ?",
          "a": "5 unités et 8 unités",
          "o": [
            "5 unités et 8 unités",
            "5 unités et 6 unités",
            "5 unités et 10 unités",
            "5 unités et 21 unités"
          ],
          "e": "(٥ + ٨) × ٢ = ٢٦، أما ٥ + ٦ فتعطي ٢٢ و٥ + ١٠ تعطي ٣٠.",
          "d": 0
        },
        {
          "q": "Quelle paire de côtés donne un périmètre de 40 m ?",
          "a": "8 m et 12 m",
          "o": [
            "8 m et 12 m",
            "8 m et 10 m",
            "12 m et 12 m",
            "10 m et 20 m"
          ],
          "e": "(٨ + ١٢) × ٢ = ٤٠، أما (١٠ + ٢٠) × ٢ = ٦٠.",
          "d": 0
        },
        {
          "q": "Quelle paire de côtés donne une aire de 50 unités carrées ?",
          "a": "5 unités et 10 unités",
          "o": [
            "5 unités et 10 unités",
            "5 unités et 5 unités",
            "10 unités et 10 unités",
            "4 unités et 12 unités"
          ],
          "e": "٥ × ١٠ = ٥٠، أما ٤ × ١٢ = ٤٨.",
          "d": 0
        },
        {
          "q": "Quelle paire de côtés donne une aire de 40 unités carrées ?",
          "a": "5 unités et 8 unités",
          "o": [
            "5 unités et 8 unités",
            "4 unités et 8 unités",
            "6 unités et 8 unités",
            "5 unités et 10 unités"
          ],
          "e": "٥ × ٨ = ٤٠، أما ٤ × ٨ = ٣٢ و٦ × ٨ = ٤٨ و٥ × ١٠ = ٥٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Problèmes : dimensions inconnues",
      "questions": [
        {
          "q": "Un terrain rectangulaire a une aire de 96 m² et une longueur de 12 m. Quelle longueur de clôture faut-il pour l'entourer ?",
          "a": "40 m",
          "o": [
            "40 m",
            "96 m",
            "20 m",
            "28 m"
          ],
          "e": "العرض = ٩٦ ÷ ١٢ = ٨ م، والمحيط (١٢ + ٨) × ٢ = ٤٠ م.",
          "d": 0
        },
        {
          "q": "Amire a mesuré le tour du monticule : 40 m. La longueur du rectangle est 12 m. Quelle surface est délimitée ?",
          "a": "96 m²",
          "o": [
            "96 m²",
            "40 m²",
            "20 m²",
            "480 m²"
          ],
          "e": "٤٠ ÷ ٢ = ٢٠، والعرض = ٢٠ − ١٢ = ٨ م، والمساحة ١٢ × ٨ = ٩٦ م٢.",
          "d": 0
        },
        {
          "q": "Un rectangle mesure 8 unités sur 5 unités. Quelle est son aire ?",
          "a": "40 unités carrées",
          "o": [
            "40 unités carrées",
            "26 unités carrées",
            "13 unités carrées",
            "45 unités carrées"
          ],
          "e": "٨ × ٥ = ٤٠ وحدة مربعة.",
          "d": 0
        },
        {
          "q": "Le même rectangle de 8 unités sur 5 unités : quel est son périmètre ?",
          "a": "26 unités",
          "o": [
            "26 unités",
            "13 unités",
            "40 unités",
            "30 unités"
          ],
          "e": "(٨ + ٥) × ٢ = ٢٦ وحدة.",
          "d": 0
        },
        {
          "q": "Un rectangle mesure 10 unités sur 5 unités. Quelle est son aire ?",
          "a": "50 unités carrées",
          "o": [
            "50 unités carrées",
            "30 unités carrées",
            "15 unités carrées",
            "100 unités carrées"
          ],
          "e": "١٠ × ٥ = ٥٠ وحدة مربعة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Mélange : dimensions inconnues",
      "questions": [
        {
          "q": "Un rectangle a une aire de 96 m² et une longueur de 12 m. Quelle est la longueur totale des deux longueurs ?",
          "a": "24 m",
          "o": [
            "24 m",
            "12 m",
            "40 m",
            "96 m"
          ],
          "e": "١٢ × ٢ = ٢٤ م.",
          "d": 0
        },
        {
          "q": "Un rectangle a un périmètre de 26 unités. Quelle est la somme de la longueur et de la largeur ?",
          "a": "13 unités",
          "o": [
            "13 unités",
            "26 unités",
            "52 unités",
            "6 unités"
          ],
          "e": "٢٦ ÷ ٢ = ١٣ وحدة.",
          "d": 0
        },
        {
          "q": "Un rectangle a une aire de 50 unités carrées et une largeur de 5 unités. Quelle est sa longueur ?",
          "a": "10 unités",
          "o": [
            "10 unités",
            "45 unités",
            "5 unités",
            "25 unités"
          ],
          "e": "٥٠ ÷ ٥ = ١٠ وحدات.",
          "d": 0
        },
        {
          "q": "Pourquoi divise-t-on le périmètre par 2 avant de chercher une dimension ?",
          "a": "parce que le périmètre contient deux longueurs et deux largeurs",
          "o": [
            "parce que le périmètre contient deux longueurs et deux largeurs",
            "parce que le périmètre est toujours pair",
            "parce qu'un rectangle a deux côtés",
            "parce que l'aire est la moitié du périmètre"
          ],
          "e": "المحيط = (الطول + العرض) × ٢، فالقسمة على ٢ تعطي الطول + العرض.",
          "d": 0
        },
        {
          "q": "Un carré a une aire de 36 unités carrées et un périmètre de 24 unités. Quelle est la longueur de son côté ?",
          "a": "6 unités",
          "o": [
            "6 unités",
            "9 unités",
            "4 unités",
            "12 unités"
          ],
          "e": "٢٤ ÷ ٤ = ٦، وأيضًا ٦ × ٦ = ٣٦، فالضلع ٦ وحدات.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-4-4",
  "title": "Formes complexes",
  "lang": "fr",
  "intro": "الدرس الرابع «Formes complexes» (صفحات ٦٤ إلى ٦٧). نتعلّم حساب مساحة شكل مركّب ومحيطه: نقسّمه إلى مستطيلات، نجمع المساحات، ونعدّ الأضلاع الخارجية فقط للمحيط، ونتأكد أن النتيجة لا تتغير بتغيير طريقة التقسيط.",
  "sections": [
    {
      "icon": "🚫",
      "h": "صفحة ٦٤ — Accès : نشاط يوجّهه المعلّم",
      "html": "<p>نشاط « Faire de différentes formes » يطلب من التلميذ أن يقصّ أشكالًا يعطيها المعلّم ويحسب محيطها ومساحتها. الشكل نفسه غير مطبوع في الكتاب، فلم نبنِ عليه أسئلة.</p>"
    },
    {
      "icon": "🧩",
      "h": "صفحة ٦٥ — Construis : la forme en L (24 م، ٦ م، ١٣ م، ١٨ م)",
      "html": "<p>الشكل: الضلع العلوي ٢٤ م، الأيسر ٦ م، السفلي الأيسر ١٣ م، الأيمن ١٨ م. والضلعان غير المكتوبين: الرأسي الداخلي ١٨ − ٦ = <b>١٢ م</b>، والسفلي الأيمن ٢٤ − ١٣ = <b>١١ م</b>.</p><p>المساحة = ١٣ × ٦ + ١١ × ١٨ = ٧٨ + ١٩٨ = <b>٢٧٦ م٢</b>، أو ٢٤ × ٦ + ١١ × ١٢ = ١٤٤ + ١٣٢ = ٢٧٦ م٢.</p><p>المحيط = ٢٤ + ٦ + ١٣ + ١٢ + ١١ + ١٨ = <b>٨٤ م</b>، وهو نفس محيط المستطيل ٢٤ × ١٨.</p>"
    },
    {
      "icon": "🔁",
      "h": "صفحة ٦٥ — التمرينان ٢ و٣: تقسيط آخر",
      "html": "<p>٢. نقسّم الشكل بطريقة مختلفة ونعيد الحساب: النتيجة نفسها.</p><p>٣. الملاحظة: المساحة والمحيط لا يتغيران بتغيير طريقة التقسيط، لأن الشكل نفسه لم يتغير.</p>"
    },
    {
      "icon": "🚫",
      "h": "صفحتا ٦٦-٦٧ — البنود ٤ و٥ و٦: أرقام لا تتوافق مع الرسم",
      "html": "<p>الأشكال الثلاثة في هذين البندين تحمل أطوالًا بسهام (٦ سم و٣ سم و١ سم / ٥ سم و٢ سم و٢ سم و٣ سم / ١٠ م و١ م و١ م و٣ م و٤ م)، لكن مجموع الأجزاء المكتوبة لا يساوي الضلع الكلي المطبوع في الرسم نفسه. مثال: في البند ٦ الضلع السفلي ١٠ م والعلوي مقسوم إلى ١ + ١ + ٣ = ٥ م فقط.</p><p>لأن الرسم والرقم يتناقضان، تركناهذه البنود الثلاثة كاملة ولم نخمّن قيمًا من عندنا، والدرس مكتمل ٥٠ سؤالًا بدونها.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٦٧ — البند ٧ و« Défi » و« Fais les liens »",
      "html": "<p>٧ و« Défi »: يطلب من التلميذ أن يخترع شكلًا مركّبًا بنفسه ويحسب مساحته ومحيطه، فلا معطيات مطبوعة.</p><p>و« Fais les liens : Écrire sur les mathématiques » أسئلة رأي مفتوحة (أسهل وأصعب جزء في الحساب)، فلم نبنِ عليها أسئلة مغلقة.</p>"
    }
  ],
  "terms": [
    {
      "w": "une forme complexe",
      "m": "شكل مركّب"
    },
    {
      "w": "décomposer",
      "m": "يفكّك / يقسّم"
    },
    {
      "w": "un rectangle",
      "m": "مستطيل"
    },
    {
      "w": "l'aire",
      "m": "المساحة"
    },
    {
      "w": "le périmètre",
      "m": "المحيط"
    },
    {
      "w": "un côté extérieur",
      "m": "ضلع خارجي"
    },
    {
      "w": "une unité carrée",
      "m": "وحدة مربعة"
    },
    {
      "w": "recomposer",
      "m": "يعيد التركيب"
    },
    {
      "w": "une stratégie",
      "m": "استراتيجية"
    },
    {
      "w": "vérifier",
      "m": "يتحقّق"
    }
  ],
  "levels": [
    {
      "title": "Page 65 — Décrire la forme complexe",
      "questions": [
        {
          "q": "Page 65, exercice 1 : combien de côtés a la forme complexe de la page ?",
          "a": "6",
          "o": [
            "6",
            "4",
            "5",
            "8"
          ],
          "e": "نعدّ الأضلاع الخارجية: أعلى ٢٤، يسار ٦، أسفل اليسار ١٣، الداخلي الرأسي ١٢، أسفل اليمين ١١، يمين ١٨، فالمجموع ٦ أضلاع.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quel est le côté le plus long de la forme ?",
          "a": "24 m",
          "o": [
            "24 m",
            "18 m",
            "13 m",
            "12 m"
          ],
          "e": "الضلع العلوي ٢٤ م هو الأطول.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est la longueur du côté vertical de gauche ?",
          "a": "6 m",
          "o": [
            "6 m",
            "18 m",
            "12 m",
            "13 m"
          ],
          "e": "الضلع الأيسر مطبوع عليه ٦ م.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est la longueur du côté vertical de droite ?",
          "a": "18 m",
          "o": [
            "18 m",
            "6 m",
            "12 m",
            "24 m"
          ],
          "e": "الضلع الأيمن مطبوع عليه ١٨ م، وهو ارتفاع الشكل الكلي.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est la longueur du côté horizontal du bas, à gauche ?",
          "a": "13 m",
          "o": [
            "13 m",
            "11 m",
            "24 m",
            "12 m"
          ],
          "e": "الضلع السفلي الأيسر مطبوع عليه ١٣ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 65 — Les côtés qui ne sont pas écrits",
      "questions": [
        {
          "q": "Page 65, exercice 1 : quelle est la longueur du côté vertical intérieur ?",
          "a": "12 m",
          "o": [
            "12 m",
            "24 m",
            "6 m",
            "11 m"
          ],
          "e": "الارتفاع الكلي ١٨ والجزء الأيسر ٦، فيبقى ١٨ − ٦ = ١٢ م.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est la longueur du côté horizontal du bas, à droite ?",
          "a": "11 m",
          "o": [
            "11 m",
            "13 m",
            "24 m",
            "12 m"
          ],
          "e": "العرض الكلي ٢٤ والجزء الأيسر ١٣، فيبقى ٢٤ − ١٣ = ١١ م.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est la somme de tous les côtés horizontaux (24 + 13 + 11) ?",
          "a": "48 m",
          "o": [
            "48 m",
            "24 m",
            "37 m",
            "36 m"
          ],
          "e": "٢٤ + ١٣ + ١١ = ٤٨ م، وهي ضعف العرض الكلي.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est la somme de tous les côtés verticaux (6 + 12 + 18) ?",
          "a": "36 m",
          "o": [
            "36 m",
            "18 m",
            "24 m",
            "48 m"
          ],
          "e": "٦ + ١٢ + ١٨ = ٣٦ م، وهي ضعف الارتفاع الكلي.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : pourquoi 13 + 11 est-il égal à 24 ?",
          "a": "parce que la largeur totale du haut est de 24 m",
          "o": [
            "parce que la largeur totale du haut est de 24 m",
            "parce que 13 × 11 = 24",
            "parce que la hauteur totale est 24 m",
            "parce que 24 − 12 = 11"
          ],
          "e": "الضلعان السفليان معًا يغطيان نفس العرض العلوي ٢٤ م.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 65 — Découper la forme en deux rectangles",
      "questions": [
        {
          "q": "Page 65, exercice 1 : si on découpe la forme en deux rectangles, quelles sont les deux parties ?",
          "a": "un rectangle de 13 m sur 6 m et un rectangle de 11 m sur 18 m",
          "o": [
            "un rectangle de 13 m sur 6 m et un rectangle de 11 m sur 18 m",
            "deux rectangles de 12 m sur 6 m",
            "un rectangle de 24 m sur 18 m et un carré",
            "un rectangle de 13 m sur 18 m et un rectangle de 11 m sur 6 m"
          ],
          "e": "القطعة اليسرى ١٣ × ٦، والقطعة اليمنى ١١ × ١٨.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est l'aire du rectangle de 13 m sur 6 m ?",
          "a": "78 m²",
          "o": [
            "78 m²",
            "19 m²",
            "39 m²",
            "84 m²"
          ],
          "e": "١٣ × ٦ = ٧٨ م٢.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est l'aire du rectangle de 11 m sur 18 m ?",
          "a": "198 m²",
          "o": [
            "198 m²",
            "29 m²",
            "99 m²",
            "189 m²"
          ],
          "e": "١١ × ١٨ = ١٩٨ م٢.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est l'aire totale de la forme ?",
          "a": "276 m²",
          "o": [
            "276 m²",
            "120 m²",
            "216 m²",
            "286 m²"
          ],
          "e": "٧٨ + ١٩٨ = ٢٧٦ م٢.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : avec l'autre découpe (24 m sur 6 m et 11 m sur 12 m), quelle est l'aire du rectangle de 24 m sur 6 m ?",
          "a": "144 m²",
          "o": [
            "144 m²",
            "30 m²",
            "72 m²",
            "154 m²"
          ],
          "e": "٢٤ × ٦ = ١٤٤ م٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 65 — L'aire de la forme complexe",
      "questions": [
        {
          "q": "Page 65, exercice 1 : quelle est l'aire de la forme complexe ?",
          "a": "276 m²",
          "o": [
            "276 m²",
            "84 m²",
            "198 m²",
            "264 m²"
          ],
          "e": "١٤٤ + ١٣٢ = ٢٧٦ م٢، وهي نفسها ٧٨ + ١٩٨.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : combien font 144 + 132 ?",
          "a": "276",
          "o": [
            "276",
            "266",
            "286",
            "176"
          ],
          "e": "١٤٤ + ١٣٢ = ٢٧٦.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quelle est l'aire du rectangle de 11 m sur 12 m (seconde découpe) ?",
          "a": "132 m²",
          "o": [
            "132 m²",
            "23 m²",
            "66 m²",
            "122 m²"
          ],
          "e": "١١ × ١٢ = ١٣٢ م٢.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : pourquoi les deux découpes donnent-elles la même aire ?",
          "a": "parce qu'elles recouvrent exactement la même surface",
          "o": [
            "parce qu'elles recouvrent exactement la même surface",
            "parce que 144 + 132 = 198 + 78 par hasard",
            "parce que le périmètre est le même",
            "parce que la forme est un rectangle"
          ],
          "e": "أي تقسيم للشكل يغطي نفس السطح تمامًا، فمجموع المساحات واحد.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : dans quelle unité s'exprime l'aire de cette forme ?",
          "a": "en mètres carrés",
          "o": [
            "en mètres carrés",
            "en mètres",
            "en mètres cubes",
            "en kilogrammes"
          ],
          "e": "أضلاع الشكل بالمتر، فالمساحة بالمتر المربع.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 65 — Le périmètre de la forme complexe",
      "questions": [
        {
          "q": "Page 65, exercice 1 : quel est le périmètre de la forme complexe ?",
          "a": "84 m",
          "o": [
            "84 m",
            "48 m",
            "36 m",
            "276 m"
          ],
          "e": "٢٤ + ٦ + ١٣ + ١٢ + ١١ + ١٨ = ٨٤ م.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : comment calcule-t-on le périmètre d'une forme complexe ?",
          "a": "on additionne les longueurs de tous les côtés extérieurs",
          "o": [
            "on additionne les longueurs de tous les côtés extérieurs",
            "on multiplie la longueur par la largeur",
            "on additionne seulement les côtés écrits sur la figure",
            "on divise l'aire par 2"
          ],
          "e": "المحيط هو مجموع أطوال جميع الأضلاع الخارجية، المعلومة والمحسوبة.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : compte-t-on les côtés intérieurs du découpage dans le périmètre ?",
          "a": "non, on ne compte que les côtés extérieurs",
          "o": [
            "non, on ne compte que les côtés extérieurs",
            "oui, on les compte deux fois",
            "oui, une seule fois",
            "on ne compte que les côtés du haut"
          ],
          "e": "الخطوط الداخلية للتقسيط ليست حدود الشكل، فلا تُحسب في المحيط.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : combien font 24 + 18 + 11 + 12 + 13 + 6 ?",
          "a": "84",
          "o": [
            "84",
            "74",
            "94",
            "80"
          ],
          "e": "٤٨ (الأفقي) + ٣٦ (الرأسي) = ٨٤.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 1 : quel est le périmètre du rectangle complet de 24 m sur 18 m ?",
          "a": "84 m",
          "o": [
            "84 m",
            "42 m",
            "432 m",
            "66 m"
          ],
          "e": "(٢٤ + ١٨) × ٢ = ٨٤ م، وهو نفس محيط الشكل.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 65 — Exercices 2 et 3 : découper autrement",
      "questions": [
        {
          "q": "Page 65, exercice 2 : si on découpe la forme d'une autre manière, l'aire change-t-elle ?",
          "a": "non, elle reste 276 m²",
          "o": [
            "non, elle reste 276 m²",
            "oui, elle devient 144 m²",
            "oui, elle devient 198 m²",
            "oui, elle double"
          ],
          "e": "المساحة لا تتغير بتغيير طريقة التقسيط: ١٤٤ + ١٣٢ = ٢٧٦.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 2 : si on découpe la forme d'une autre manière, le périmètre change-t-il ?",
          "a": "non, il reste 84 m",
          "o": [
            "non, il reste 84 m",
            "oui, il devient 48 m",
            "oui, il devient 36 m",
            "oui, il double"
          ],
          "e": "المحيط يعتمد على الحدود الخارجية فقط، وهي لا تتغير.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 3 : que remarque-t-on après avoir découpé la forme de deux façons ?",
          "a": "l'aire et le périmètre sont les mêmes quelle que soit la découpe",
          "o": [
            "l'aire et le périmètre sont les mêmes quelle que soit la découpe",
            "l'aire change mais le périmètre reste le même",
            "le périmètre change mais l'aire reste la même",
            "les deux changent"
          ],
          "e": "الملاحظة المقصودة: النتيجة واحدة مهما اختلف التقسيط.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 2 : combien de rectangles obtient-on avec la découpe 24 m sur 6 m et 11 m sur 12 m ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "4"
          ],
          "e": "قطعتان فقط: ٢٤ × ٦ و١١ × ١٢.",
          "d": 0
        },
        {
          "q": "Page 65, exercice 2 : quelle est l'aire totale avec 198 m² + 78 m² ?",
          "a": "276 m²",
          "o": [
            "276 m²",
            "266 m²",
            "286 m²",
            "120 m²"
          ],
          "e": "١٩٨ + ٧٨ = ٢٧٦ م٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Méthode : aire et périmètre d'une forme complexe",
      "questions": [
        {
          "q": "Quelle est la première étape pour trouver l'aire d'une forme complexe ?",
          "a": "la découper en rectangles ou en carrés plus petits",
          "o": [
            "la découper en rectangles ou en carrés plus petits",
            "additionner tous ses côtés",
            "la mesurer avec une règle",
            "la comparer à un carré"
          ],
          "e": "نقسّم الشكل إلى مستطيلات أو مربعات، ثم نجمع مساحاتها.",
          "d": 0
        },
        {
          "q": "Pour le périmètre d'une forme complexe, on additionne…",
          "a": "les côtés extérieurs seulement",
          "o": [
            "les côtés extérieurs seulement",
            "tous les côtés, intérieurs compris",
            "seulement les côtés les plus longs",
            "les aires des rectangles"
          ],
          "e": "المحيط هو الحدود الخارجية للشكل.",
          "d": 0
        },
        {
          "q": "Dans quelle unité s'exprime le périmètre d'une forme dont les côtés sont en mètres ?",
          "a": "en mètres",
          "o": [
            "en mètres",
            "en mètres carrés",
            "en mètres cubes",
            "en unités carrées"
          ],
          "e": "المحيط طول، ووحدته وحدة الطول نفسها.",
          "d": 0
        },
        {
          "q": "Dans quelle unité s'exprime l'aire d'une forme dont les côtés sont en mètres ?",
          "a": "en mètres carrés",
          "o": [
            "en mètres carrés",
            "en mètres",
            "en mètres cubes",
            "en kilogrammes"
          ],
          "e": "المساحة تُقاس بوحدات مربعة.",
          "d": 0
        },
        {
          "q": "Comment vérifier l'aire d'une forme complexe ?",
          "a": "en la découpant d'une autre façon et en comparant les deux résultats",
          "o": [
            "en la découpant d'une autre façon et en comparant les deux résultats",
            "en refaisant la même découpe deux fois",
            "en additionnant les côtés",
            "en divisant le périmètre par 2"
          ],
          "e": "إذا أعطى تقسيطان مختلفان نفس المجموع، فالحساب سليم.",
          "d": 0
        }
      ]
    },
    {
      "title": "Application : la forme de la page 65",
      "questions": [
        {
          "q": "Un tapis a exactement la forme de la page 65 (24 m, 6 m, 13 m, 18 m). Quelle surface couvre-t-il ?",
          "a": "276 m²",
          "o": [
            "276 m²",
            "84 m²",
            "432 m²",
            "198 m²"
          ],
          "e": "مساحة الشكل ٢٧٦ م٢، وهي نفسها ١٤٤ + ١٣٢.",
          "d": 0
        },
        {
          "q": "Quelle longueur de bordure faut-il pour entourer ce tapis ?",
          "a": "84 m",
          "o": [
            "84 m",
            "276 m",
            "48 m",
            "66 m"
          ],
          "e": "المحيط ٨٤ م، وهو مجموع الأضلاع الخارجية الستة.",
          "d": 0
        },
        {
          "q": "Si on coupe ce tapis en deux rectangles (13 m × 6 m et 11 m × 18 m), quelle est l'aire du plus grand ?",
          "a": "198 m²",
          "o": [
            "198 m²",
            "78 m²",
            "276 m²",
            "132 m²"
          ],
          "e": "الأكبر هو ١١ × ١٨ = ١٩٨ م٢.",
          "d": 0
        },
        {
          "q": "Lequel des deux rectangles a la plus grande aire ?",
          "a": "le rectangle de 11 m sur 18 m",
          "o": [
            "le rectangle de 11 m sur 18 m",
            "le rectangle de 13 m sur 6 m",
            "les deux ont la même aire",
            "on ne peut pas savoir"
          ],
          "e": "١٩٨ > ٧٨، فالأكبر هو ١١ × ١٨.",
          "d": 0
        },
        {
          "q": "Quelle est la différence entre les aires des deux rectangles (198 − 78) ?",
          "a": "120 m²",
          "o": [
            "120 m²",
            "110 m²",
            "276 m²",
            "130 m²"
          ],
          "e": "١٩٨ − ٧٨ = ١٢٠ م٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Vrai ou faux : les formes complexes",
      "questions": [
        {
          "q": "« L'aire d'une forme complexe est la somme des aires des rectangles qui la composent. » Vrai ou faux ?",
          "a": "Vrai",
          "o": [
            "Vrai",
            "Faux : c'est la différence des aires",
            "Faux : c'est le produit des aires",
            "Vrai seulement pour un carré"
          ],
          "e": "نجمع مساحات القطع بعد التقسيط لنحصل على مساحة الشكل.",
          "d": 0
        },
        {
          "q": "« Pour le périmètre d'une forme complexe, on ajoute aussi les côtés intérieurs. » Vrai ou faux ?",
          "a": "Faux : on n'ajoute que les côtés extérieurs",
          "o": [
            "Faux : on n'ajoute que les côtés extérieurs",
            "Vrai : on ajoute tout",
            "Faux : on n'ajoute que deux côtés",
            "Vrai : on les ajoute deux fois"
          ],
          "e": "الخطوط الداخلية ليست حدود الشكل.",
          "d": 0
        },
        {
          "q": "« 276 m² = 144 m² + 132 m². » Vrai ou faux ?",
          "a": "Vrai",
          "o": [
            "Vrai",
            "Faux : 276 m² = 144 m² + 122 m²",
            "Faux : 276 m² = 198 m² + 132 m²",
            "Faux : 276 m² = 144 m² × 2"
          ],
          "e": "١٤٤ + ١٣٢ = ٢٧٦، وهي مساحة الشكل بالتقسيط الثاني.",
          "d": 0
        },
        {
          "q": "« Le périmètre de cette forme est 276 m. » Vrai ou faux ?",
          "a": "Faux : son périmètre est 84 m",
          "o": [
            "Faux : son périmètre est 84 m",
            "Vrai : 276 m",
            "Faux : son périmètre est 48 m",
            "Faux : son périmètre est 432 m"
          ],
          "e": "٢٧٦ هي المساحة بالمتر المربع، أما المحيط فـ٨٤ م.",
          "d": 0
        },
        {
          "q": "« Le périmètre de cette forme est le même que celui du rectangle de 24 m sur 18 m. » Vrai ou faux ?",
          "a": "Vrai : 84 m pour les deux",
          "o": [
            "Vrai : 84 m pour les deux",
            "Faux : 84 m et 66 m",
            "Faux : 84 m et 42 m",
            "Vrai : 276 m pour les deux"
          ],
          "e": "(٢٤ + ١٨) × ٢ = ٨٤ م، وهو نفس محيط الشكل.",
          "d": 0
        }
      ]
    },
    {
      "title": "Mélange : la forme et son rectangle complet",
      "questions": [
        {
          "q": "Quelle est la largeur totale de la forme (le côté du haut) ?",
          "a": "24 m",
          "o": [
            "24 m",
            "18 m",
            "13 m",
            "11 m"
          ],
          "e": "الضلع العلوي ٢٤ م، ويساوي ١٣ + ١١.",
          "d": 0
        },
        {
          "q": "Quelle est la hauteur totale de la forme (le côté de droite) ?",
          "a": "18 m",
          "o": [
            "18 m",
            "6 m",
            "12 m",
            "24 m"
          ],
          "e": "الضلع الأيمن ١٨ م، ويساوي ٦ + ١٢.",
          "d": 0
        },
        {
          "q": "Un rectangle complet de 24 m sur 18 m aurait une aire de…",
          "a": "432 m²",
          "o": [
            "432 m²",
            "84 m²",
            "276 m²",
            "432 m"
          ],
          "e": "٢٤ × ١٨ = ٤٣٢ م٢.",
          "d": 0
        },
        {
          "q": "Combien font 432 − 276 ?",
          "a": "156",
          "o": [
            "156",
            "166",
            "256",
            "146"
          ],
          "e": "٤٣٢ − ٢٧٦ = ١٥٦.",
          "d": 0
        },
        {
          "q": "Pourquoi l'aire de la forme est-elle plus petite que celle du rectangle de 24 m sur 18 m ?",
          "a": "parce qu'il manque un morceau de 13 m sur 12 m (156 m²)",
          "o": [
            "parce qu'il manque un morceau de 13 m sur 12 m (156 m²)",
            "parce que la forme a six côtés",
            "parce que son périmètre est plus petit",
            "parce que 24 + 18 = 42"
          ],
          "e": "١٣ × ١٢ = ١٥٦ م٢، وهي بالضبط الفرق بين ٤٣٢ و٢٧٦.",
          "d": 0
        }
      ]
    }
  ]
});
