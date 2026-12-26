/* Kanz — 4ème primaire — Mathématiques (français) — Terme 1 — p4-mfr-u2.js
   Source : Math_FR_P4_T1.pdf (Ministère de l'Éducation, 2026/2027), pages 21-36.
   Unité 2 : Stratégies d'addition et de soustraction — leçons 1 à 5.
   10 niveaux x 5 questions = 50 questions par leçon. */


registerLesson({
  "id": "p4-mfr-2-1",
  "title": "Propriétés de l'addition",
  "lang": "fr",
  "intro": "من كتاب الرياضيات بالفرنساوي للصف الرابع الابتدائي، الترم الأول، الوحدة الثانية «Stratégies d'addition et de soustraction» — الدرس الأول «Propriétés de l'addition» (صفحات ٢٢ إلى ٢٤). نتعلّم ثلاث خواص للجمع: العنصر المحايد (الصفر)، التبديلية (تغيير الترتيب)، والتجميعية (تغيير الأقواس) — ثم نسأل: هل تنطبق على الطرح؟",
  "sections": [
    {
      "icon": "📝",
      "h": "صفحة ٢٢ — Accès : Examen du formulaire étendu",
      "html": "<p>نشاط افتتاحي: المعلّم يقرأ أعدادًا بالصيغة الممتدة والتلميذ يكتبها بالصيغة القياسية (بنود ١ إلى ٤). البنود في الكتاب فراغات فقط بدون أعداد مطبوعة، فلم نبنِ عليها أسئلة.</p>"
    },
    {
      "icon": "0️⃣",
      "h": "صفحة ٢٢ — Propriété d'identité additive (بنود ١ إلى ٤)",
      "html": "<p>١. <b>2 345 + 0 = 2 345</b></p><p>٢. <b>0 + 12 567 109 = 12 567 109</b></p><p>٣. «<b>Qu'avez-vous remarqué ?</b>» — إضافة الصفر لا تغيّر العدد.</p><p>٤. «<b>Écrivez une définition…</b>» — نكتب تعريف خاصية العنصر المحايد.</p>"
    },
    {
      "icon": "🔄",
      "h": "صفحة ٢٣ — Propriété commutative (بنود ٥ إلى ١٠)",
      "html": "<p>٥. <b>5 + 7 + 8 + 3 = 23</b> — ٦. <b>8 + 7 + 3 + 5 = 23</b> — ٧. <b>7 + 5 + 8 + 3 = 23</b> — ٨. <b>3 + 7 + 8 + 5 = 23</b></p><p>٩. «Qu'avez-vous remarqué ?» — النتيجة نفسها في الأربعة.</p><p>١٠. نكتب تعريف الخاصية التبديلية.</p>"
    },
    {
      "icon": "🔗",
      "h": "صفحة ٢٣ — Propriété associative (بنود ١١ إلى ١٥)",
      "html": "<p>«Rappelez-vous d'abord de ce qui est entre parenthèses»</p><p>١١. <b>(10 + 4) + 20 + 17 = 51</b> — ١٢. <b>10 + (4 + 20) + 17 = 51</b> — ١٣. <b>10 + 4 + (20 + 17) = 51</b></p><p>١٤. «Qu'avez-vous remarqué ?» — ١٥. نكتب تعريف الخاصية التجميعية.</p>"
    },
    {
      "icon": "❓",
      "h": "صفحة ٢٤ — Les propriétés s'appliquent-elles ? + Fais les liens",
      "html": "<p>نختار خاصية (Associative / Commutative / Identité additive) ونتوقّع: هل تنطبق على الطرح؟ Oui / Non، ثم ننشئ مسألتين ونتحقّق على خط الأعداد من ٠ إلى ٢٠.</p><p>النتيجة: الطرح <b>ليس</b> تبديليًا و<b>ليس</b> تجميعيًا.</p>"
    }
  ],
  "terms": [
    {
      "w": "une propriété",
      "m": "خاصية"
    },
    {
      "w": "commutative",
      "m": "تبديلية"
    },
    {
      "w": "associative",
      "m": "تجميعية"
    },
    {
      "w": "l'identité additive",
      "m": "العنصر المحايد في الجمع"
    },
    {
      "w": "entre parenthèses",
      "m": "بين الأقواس"
    },
    {
      "w": "la somme",
      "m": "المجموع"
    },
    {
      "w": "un terme",
      "m": "حدّ"
    },
    {
      "w": "l'ordre",
      "m": "الترتيب"
    },
    {
      "w": "vérifier",
      "m": "يتحقّق"
    },
    {
      "w": "la soustraction",
      "m": "الطرح"
    }
  ],
  "levels": [
    {
      "title": "Page 22 — Propriété d'identité additive (exercices 1 et 2)",
      "questions": [
        {
          "q": "Page 22, exercice 1 : combien font 2 345 + 0 ?",
          "a": "2 345",
          "o": [
            "2 345",
            "2 350",
            "2 340",
            "0"
          ],
          "e": "إضافة الصفر لا تغيّر العدد: ٢ ٣٤٥ + ٠ = ٢ ٣٤٥.",
          "d": 0
        },
        {
          "q": "Page 22, exercice 2 : combien font 0 + 12 567 109 ?",
          "a": "12 567 109",
          "o": [
            "12 567 109",
            "12 567 190",
            "125 671 090",
            "0"
          ],
          "e": "٠ + ١٢ ٥٦٧ ١٠٩ = ١٢ ٥٦٧ ١٠٩، الصفر لا يغيّر شيئًا.",
          "d": 0
        },
        {
          "q": "Page 22 : quelle propriété affirme que a + 0 = a ?",
          "a": "l'identité additive",
          "o": [
            "l'identité additive",
            "la propriété commutative",
            "la propriété associative",
            "la distributivité"
          ],
          "e": "خاصية العنصر المحايد (identité additive): إضافة الصفر تُبقي العدد كما هو.",
          "d": 0
        },
        {
          "q": "Page 22 : 2 345 + 0 et 0 + 2 345 donnent-ils le même résultat ?",
          "a": "Oui, 2 345 dans les deux cas",
          "o": [
            "Oui, 2 345 dans les deux cas",
            "Non, 2 345 et 0",
            "Oui, 0 dans les deux cas",
            "Non, on ne peut pas savoir"
          ],
          "e": "الاثنان يساويان ٢ ٣٤٥: الصفر لا يغيّر الناتج في أي جهة.",
          "d": 0
        },
        {
          "q": "Page 22, exercice 3 : qu'avez-vous remarqué quand on ajoute 0 à un nombre ?",
          "a": "le nombre ne change pas",
          "o": [
            "le nombre ne change pas",
            "le nombre double",
            "le nombre devient 0",
            "le nombre augmente de 10"
          ],
          "e": "الصفر هو العنصر المحايد في الجمع: العدد يبقى كما هو.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 22 — Écrire la définition de l'identité additive (exercice 4)",
      "questions": [
        {
          "q": "Page 22 : dans a + 0 = a, quel est le rôle du 0 ?",
          "a": "il ne change pas la valeur de a",
          "o": [
            "il ne change pas la valeur de a",
            "il double la valeur de a",
            "il annule la valeur de a",
            "il ajoute 1 à a"
          ],
          "e": "الصفر محايد: مهما كان a، فإن a + ٠ = a.",
          "d": 0
        },
        {
          "q": "Page 22 : quel nombre faut-il ajouter à 7 000 pour obtenir 7 000 ?",
          "a": "0",
          "o": [
            "0",
            "1",
            "7 000",
            "10"
          ],
          "e": "بحسب خاصية العنصر المحايد، العدد المطلوب هو ٠.",
          "d": 0
        },
        {
          "q": "Page 22 : combien font 0 + 0 ?",
          "a": "0",
          "o": [
            "0",
            "1",
            "2",
            "10"
          ],
          "e": "٠ + ٠ = ٠، وهذا يطابق خاصية العنصر المحايد.",
          "d": 0
        },
        {
          "q": "Page 22 : combien font 12 567 109 + 0 ?",
          "a": "12 567 109",
          "o": [
            "12 567 109",
            "125 671 090",
            "12 567 110",
            "12 567 119"
          ],
          "e": "إضافة الصفر على يمين العدد لا تغيّر شيئًا: ١٢ ٥٦٧ ١٠٩.",
          "d": 0
        },
        {
          "q": "Page 22 : complète l'égalité a + ... = a (identité additive)",
          "a": "0",
          "o": [
            "0",
            "1",
            "a",
            "10"
          ],
          "e": "الفراغ يساوي ٠، لأن ٠ هو العنصر المحايد في الجمع.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 23 — Propriété commutative : les quatre sommes (exercices 5 à 8)",
      "questions": [
        {
          "q": "Page 23, exercice 5 : combien font 5 + 7 + 8 + 3 ?",
          "a": "23",
          "o": [
            "23",
            "22",
            "24",
            "20"
          ],
          "e": "٥ + ٧ = ١٢، ١٢ + ٨ = ٢٠، ٢٠ + ٣ = ٢٣.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 6 : combien font 8 + 7 + 3 + 5 ?",
          "a": "23",
          "o": [
            "23",
            "22",
            "25",
            "20"
          ],
          "e": "٨ + ٧ = ١٥، ١٥ + ٣ = ١٨، ١٨ + ٥ = ٢٣.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 7 : combien font 7 + 5 + 8 + 3 ?",
          "a": "23",
          "o": [
            "23",
            "21",
            "24",
            "26"
          ],
          "e": "٧ + ٥ = ١٢، ١٢ + ٨ = ٢٠، ٢٠ + ٣ = ٢٣.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 8 : combien font 3 + 7 + 8 + 5 ?",
          "a": "23",
          "o": [
            "23",
            "20",
            "22",
            "24"
          ],
          "e": "٣ + ٧ = ١٠، ١٠ + ٨ = ١٨، ١٨ + ٥ = ٢٣.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 9 : qu'avez-vous remarqué concernant les quatre problèmes ?",
          "a": "ils donnent tous le même résultat, 23",
          "o": [
            "ils donnent tous le même résultat, 23",
            "ils donnent quatre résultats différents",
            "seul le premier est juste",
            "il faut une calculatrice pour les résoudre"
          ],
          "e": "الأعداد نفسها بتريب مختلف، والمجموع ٢٣ في الحالات الأربع.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 23 — Propriété commutative : la définition (exercice 10)",
      "questions": [
        {
          "q": "Page 23 : changer l'ordre des nombres dans une addition...",
          "a": "ne change pas la somme",
          "o": [
            "ne change pas la somme",
            "change toujours la somme",
            "change la somme seulement si les nombres sont grands",
            "n'est possible qu'avec deux nombres"
          ],
          "e": "هذه هي الخاصية التبديلية: ترتيب الحدود لا يغيّر المجموع.",
          "d": 0
        },
        {
          "q": "Page 23 : 5 + 7 + 8 + 3 et 3 + 7 + 8 + 5, que peut-on dire ?",
          "a": "les deux sommes sont égales à 23",
          "o": [
            "les deux sommes sont égales à 23",
            "la première est plus grande",
            "la deuxième est plus grande",
            "on ne peut pas comparer"
          ],
          "e": "الحدود هي نفسها بترتيب مختلف، فالمجموع ٢٣ في الاثنين.",
          "d": 0
        },
        {
          "q": "Page 23 : est-il vrai que 8 + 7 + 3 + 5 = 5 + 3 + 7 + 8 ?",
          "a": "Oui, les deux valent 23",
          "o": [
            "Oui, les deux valent 23",
            "Non, la première vaut 22",
            "Non, la deuxième vaut 24",
            "On ne peut pas savoir"
          ],
          "e": "٥ + ٣ = ٨، ٨ + ٧ = ١٥، ١٥ + ٨ = ٢٣: الاثنان ٢٣.",
          "d": 0
        },
        {
          "q": "Page 23 : quelle propriété autorise à écrire 5 + 7 + 8 + 3 = 8 + 7 + 3 + 5 ?",
          "a": "la propriété commutative",
          "o": [
            "la propriété commutative",
            "la propriété associative",
            "l'identité additive",
            "la propriété de la soustraction"
          ],
          "e": "تغيير ترتيب الحدود مع بقاء المجموع = الخاصية التبديلية.",
          "d": 0
        },
        {
          "q": "Page 23 : la propriété commutative parle de...",
          "a": "l'ordre des termes",
          "o": [
            "l'ordre des termes",
            "les parenthèses",
            "le zéro",
            "la soustraction"
          ],
          "e": "التبديلية تتعلّق بترتيب الحدود، وليست عن الأقواس ولا عن الصفر.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 23 — Propriété associative : les trois calculs (exercices 11 à 13)",
      "questions": [
        {
          "q": "Page 23, exercice 11 : combien font (10 + 4) + 20 + 17 ?",
          "a": "51",
          "o": [
            "51",
            "50",
            "52",
            "41"
          ],
          "e": "١٠ + ٤ = ١٤، ١٤ + ٢٠ = ٣٤، ٣٤ + ١٧ = ٥١.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 12 : combien font 10 + (4 + 20) + 17 ?",
          "a": "51",
          "o": [
            "51",
            "50",
            "53",
            "34"
          ],
          "e": "٤ + ٢٠ = ٢٤، ١٠ + ٢٤ = ٣٤، ٣٤ + ١٧ = ٥١.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 13 : combien font 10 + 4 + (20 + 17) ?",
          "a": "51",
          "o": [
            "51",
            "47",
            "52",
            "37"
          ],
          "e": "٢٠ + ١٧ = ٣٧، ١٠ + ٤ = ١٤، ١٤ + ٣٧ = ٥١.",
          "d": 0
        },
        {
          "q": "Page 23, exercice 14 : qu'avez-vous remarqué concernant les trois calculs ?",
          "a": "les trois donnent 51",
          "o": [
            "les trois donnent 51",
            "les trois donnent 34",
            "chaque calcul donne un résultat différent",
            "seul le premier est juste"
          ],
          "e": "مكان الأقواس تغيّر، لكن المجموع ٥١ في الثلاثة.",
          "d": 0
        },
        {
          "q": "Page 23 : que faut-il faire d'abord, selon le livre ?",
          "a": "calculer ce qui est entre parenthèses",
          "o": [
            "calculer ce qui est entre parenthèses",
            "calculer les plus grands nombres",
            "calculer de gauche à droite sans regarder",
            "calculer les nombres de droite à gauche"
          ],
          "e": "الكتاب يقول: تذكّر أولًا ما بين الأقواس.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 23 — Propriété associative : les parenthèses",
      "questions": [
        {
          "q": "Page 23 : combien vaut (10 + 4) ?",
          "a": "14",
          "o": [
            "14",
            "4",
            "10",
            "104"
          ],
          "e": "ما بين الأقواس: ١٠ + ٤ = ١٤.",
          "d": 0
        },
        {
          "q": "Page 23 : combien vaut (4 + 20) ?",
          "a": "24",
          "o": [
            "24",
            "20",
            "4",
            "420"
          ],
          "e": "٤ + ٢٠ = ٢٤.",
          "d": 0
        },
        {
          "q": "Page 23 : combien vaut (20 + 17) ?",
          "a": "37",
          "o": [
            "37",
            "27",
            "217",
            "3"
          ],
          "e": "٢٠ + ١٧ = ٣٧.",
          "d": 0
        },
        {
          "q": "Page 23 : combien font (10 + 4) + 20 ?",
          "a": "34",
          "o": [
            "34",
            "51",
            "44",
            "24"
          ],
          "e": "١٤ + ٢٠ = ٣٤ (ثم نضيف ١٧ في النهاية).",
          "d": 0
        },
        {
          "q": "Page 23, exercice 15 : quelle définition correspond à la propriété associative ?",
          "a": "on peut grouper les nombres différemment, la somme ne change pas",
          "o": [
            "on peut grouper les nombres différemment, la somme ne change pas",
            "on peut changer l'ordre des nombres",
            "ajouter 0 ne change pas le nombre",
            "on peut remplacer + par -"
          ],
          "e": "التجميعية: تغيير التجميع (الأقواس) لا يغيّر المجموع.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 22-23 — Reconnaître la propriété (exercices 1 à 13)",
      "questions": [
        {
          "q": "Pages 22-23 : 2 345 + 0 = 2 345 illustre...",
          "a": "l'identité additive",
          "o": [
            "l'identité additive",
            "la propriété commutative",
            "la propriété associative",
            "la soustraction"
          ],
          "e": "إضافة الصفر لا تغيّر العدد: خاصية العنصر المحايد.",
          "d": 0
        },
        {
          "q": "Pages 22-23 : 5 + 7 + 8 + 3 = 8 + 7 + 3 + 5 illustre...",
          "a": "la propriété commutative",
          "o": [
            "la propriété commutative",
            "la propriété associative",
            "l'identité additive",
            "la distributivité"
          ],
          "e": "تغيّر ترتيب الحدود فقط: تبديلية.",
          "d": 0
        },
        {
          "q": "Pages 22-23 : (10 + 4) + 20 + 17 = 10 + (4 + 20) + 17 illustre...",
          "a": "la propriété associative",
          "o": [
            "la propriété associative",
            "la propriété commutative",
            "l'identité additive",
            "la multiplication"
          ],
          "e": "تغيّر مكان الأقواس فقط: تجميعية.",
          "d": 0
        },
        {
          "q": "Pages 22-23 : quelle propriété change seulement les parenthèses ?",
          "a": "la propriété associative",
          "o": [
            "la propriété associative",
            "la propriété commutative",
            "l'identité additive",
            "aucune propriété"
          ],
          "e": "التجميعية تخصّ الأقواس (التجميع).",
          "d": 0
        },
        {
          "q": "Pages 22-23 : quelle propriété change seulement l'ordre des nombres ?",
          "a": "la propriété commutative",
          "o": [
            "la propriété commutative",
            "la propriété associative",
            "l'identité additive",
            "la soustraction"
          ],
          "e": "التبديلية تخصّ الترتيب.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 24 — Les propriétés s'appliquent-elles à la soustraction ?",
      "questions": [
        {
          "q": "Page 24 : est-il vrai que 8 - 3 = 3 - 8 ?",
          "a": "Non : 8 - 3 = 5, et 3 - 8 ne donne pas 5",
          "o": [
            "Non : 8 - 3 = 5, et 3 - 8 ne donne pas 5",
            "Oui : les deux valent 5",
            "Oui : les deux valent 11",
            "Non : 8 - 3 = 4"
          ],
          "e": "٨ − ٣ = ٥، أما ٣ − ٨ فلا تعطي ٥: الطرح ليس تبديليًا.",
          "d": 0
        },
        {
          "q": "Page 24 : la soustraction est-elle commutative ?",
          "a": "Non, la soustraction n'est pas commutative",
          "o": [
            "Non, la soustraction n'est pas commutative",
            "Oui, elle est commutative",
            "Oui, mais seulement avec 0",
            "Non, elle est seulement associative"
          ],
          "e": "تغيير ترتيب عددَي الطرح يغيّر النتيجة.",
          "d": 0
        },
        {
          "q": "Page 24 : est-il vrai que (10 - 4) - 2 = 10 - (4 - 2) ?",
          "a": "Non : (10 - 4) - 2 = 4 et 10 - (4 - 2) = 8",
          "o": [
            "Non : (10 - 4) - 2 = 4 et 10 - (4 - 2) = 8",
            "Oui : les deux valent 4",
            "Oui : les deux valent 8",
            "Non : les deux valent 6"
          ],
          "e": "٦ − ٢ = ٤، و١٠ − ٢ = ٨: النتيجتان مختلفتان.",
          "d": 0
        },
        {
          "q": "Page 24 : la soustraction est-elle associative ?",
          "a": "Non, la soustraction n'est pas associative",
          "o": [
            "Non, la soustraction n'est pas associative",
            "Oui, elle est associative",
            "Oui, quand on soustrait 0",
            "Non, elle est commutative"
          ],
          "e": "تغيير مكان الأقواس في الطرح يغيّر النتيجة.",
          "d": 0
        },
        {
          "q": "Page 24 : 5 - 0 = 5, est-ce que soustraire 0 change le nombre ?",
          "a": "Non, le nombre reste 5",
          "o": [
            "Non, le nombre reste 5",
            "Oui, il devient 0",
            "Oui, il devient 4",
            "Non, il devient 6"
          ],
          "e": "طرح الصفر لا يغيّر العدد: ٥ − ٠ = ٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 24 — Vérifier avec des calculs",
      "questions": [
        {
          "q": "Page 24 : combien font 8 - 3 ?",
          "a": "5",
          "o": [
            "5",
            "11",
            "4",
            "6"
          ],
          "e": "٨ − ٣ = ٥.",
          "d": 0
        },
        {
          "q": "Page 24 : peut-on calculer 3 - 8 avec les nombres naturels ?",
          "a": "Non, on obtient un nombre négatif",
          "o": [
            "Non, on obtient un nombre négatif",
            "Oui, on trouve 5",
            "Oui, on trouve 11",
            "Oui, on trouve 0"
          ],
          "e": "٣ − ٨ لا تعطي عددًا طبيعيًا، لهذا لا يمكن أن يساوي ٨ − ٣.",
          "d": 0
        },
        {
          "q": "Page 24 : combien font (10 - 4) - 2 ?",
          "a": "4",
          "o": [
            "4",
            "6",
            "8",
            "12"
          ],
          "e": "١٠ − ٤ = ٦، ثم ٦ − ٢ = ٤.",
          "d": 0
        },
        {
          "q": "Page 24 : combien font 10 - (4 - 2) ?",
          "a": "8",
          "o": [
            "8",
            "4",
            "6",
            "12"
          ],
          "e": "٤ − ٢ = ٢، ثم ١٠ − ٢ = ٨.",
          "d": 0
        },
        {
          "q": "Page 24 : que prouvent ces deux résultats différents ?",
          "a": "que la soustraction n'est pas associative",
          "o": [
            "que la soustraction n'est pas associative",
            "que la soustraction est commutative",
            "que 4 = 8",
            "que la soustraction n'existe pas"
          ],
          "e": "٤ ≠ ٨ مع نفس الأعداد: الطرح ليس تجميعيًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 24 — Fais les liens : rédaction sur les mathématiques",
      "questions": [
        {
          "q": "Page 24, Fais les liens : quelle conclusion écris-tu sur la soustraction ?",
          "a": "elle n'est ni commutative ni associative",
          "o": [
            "elle n'est ni commutative ni associative",
            "elle est commutative et associative",
            "elle est seulement commutative",
            "elle est seulement associative"
          ],
          "e": "الطرح لا يخضع لأي من الخاصيتين.",
          "d": 0
        },
        {
          "q": "Page 24 : 2 345 + 0 = 2 345 et 0 + 12 567 109 = 12 567 109, quelle propriété ?",
          "a": "l'identité additive",
          "o": [
            "l'identité additive",
            "la propriété commutative",
            "la propriété associative",
            "la propriété de la soustraction"
          ],
          "e": "الصفر لا يغيّر العدد في الحالتين.",
          "d": 0
        },
        {
          "q": "Page 24 : peut-on réordonner les nombres de 5 + 7 + 8 + 3 sans changer le résultat ?",
          "a": "Oui, grâce à la propriété commutative",
          "o": [
            "Oui, grâce à la propriété commutative",
            "Non, le résultat change",
            "Oui, grâce à l'identité additive",
            "Seulement si on ajoute 0"
          ],
          "e": "التبديلية تسمح بتغيير الترتيب مع بقاء المجموع ٢٣.",
          "d": 0
        },
        {
          "q": "Page 24 : peut-on déplacer les parenthèses dans (10 + 4) + 20 + 17 ?",
          "a": "Oui, grâce à la propriété associative ; le résultat reste 51",
          "o": [
            "Oui, grâce à la propriété associative ; le résultat reste 51",
            "Non, le résultat devient 34",
            "Oui, mais le résultat devient 37",
            "Non, les parenthèses sont obligatoires"
          ],
          "e": "التجميعية: المجموع ٥١ في كل الحالات.",
          "d": 0
        },
        {
          "q": "Page 24 : est-il vrai que 3 000 - 1 000 = 1 000 - 3 000 ?",
          "a": "Non : 2 000 et un nombre négatif",
          "o": [
            "Non : 2 000 et un nombre négatif",
            "Oui : les deux valent 2 000",
            "Oui : les deux valent 4 000",
            "Non : les deux valent 0"
          ],
          "e": "٣ ٠٠٠ − ١ ٠٠٠ = ٢ ٠٠٠، أما ١ ٠٠٠ − ٣ ٠٠٠ فلا تعطي ٢ ٠٠٠.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-2-2",
  "title": "Addition avec regroupement",
  "lang": "fr",
  "intro": "الدرس الثاني «Addition avec regroupement» (صفحة ٢٥ و٢٦). نجمع أعدادًا كبيرة بالتجميع (الاستلاف/الحمل): نقدّر أولًا لنعرف الإجابة المعقولة، ثم نحسب بدقة بدءًا من الوحدات، ونستخدم التقدير للتحقّق من النتيجة.",
  "sections": [
    {
      "icon": "🔍",
      "h": "صفحة ٢٥ — Accès : Analyse des erreurs",
      "html": "<p>الكتاب يطلب تحليل عمل تلميذ: ماذا فعل بشكل صحيح؟ ماذا أخطأ فيه؟ ثم حلّ المسألة بشكل صحيح. <b>الجدول في الصفحة فارغ تمامًا</b> — لا يوجد عمل تلميذ مطبوع، فلم نبنِ عليه أسئلة.</p>"
    },
    {
      "icon": "🧮",
      "h": "صفحة ٢٦ — Construis : Estimer et résoudre",
      "html": "<p>١. <b>579 + 62</b> — التقدير: ٥٨٠ + ٦٠ = ٦٤٠، والنتيجة <b>641</b> (بندان محمولان).</p><p>٢. <b>8 049 + 6 199</b> — التقدير: ٨ ٠٠٠ + ٦ ٢٠٠ = ١٤ ٢٠٠، والنتيجة <b>14 248</b> (بندان محمولان).</p>"
    },
    {
      "icon": "🐜",
      "h": "صفحة ٢٦ — Fais les liens : Fourmis de pont et addition",
      "html": "<p>النمل الرحّال (fourmis légionnaires) يصنع جسورًا حيّة، أغلبها من حوالي ٥٠ نملة.</p><p>المسألة: مستعمرة صنعت جسرين، الأول من <b>142</b> نملة والثاني من <b>165</b> نملة. كم نملة احتاج الجسران؟ مع إظهار العمل وشرح معقولية الإجابة.</p>"
    }
  ],
  "terms": [
    {
      "w": "un regroupement",
      "m": "تجميع (حمل/استلاف)"
    },
    {
      "w": "une retenue",
      "m": "رقم محمول"
    },
    {
      "w": "estimer",
      "m": "يقدّر"
    },
    {
      "w": "raisonnable",
      "m": "معقول"
    },
    {
      "w": "arrondir",
      "m": "يقرّب"
    },
    {
      "w": "une colonne",
      "m": "عمود/خانة"
    },
    {
      "w": "les unités",
      "m": "الوحدات"
    },
    {
      "w": "les dizaines",
      "m": "العشرات"
    },
    {
      "w": "une fourmi légionnaire",
      "m": "نملة رحّالة"
    },
    {
      "w": "un pont vivant",
      "m": "جسر حيّ"
    }
  ],
  "levels": [
    {
      "title": "Page 26 — Estimer avant de calculer (exercice 1 : 579 + 62)",
      "questions": [
        {
          "q": "Page 26, exercice 1 : quelle estimation est la plus proche de 579 + 62 ?",
          "a": "580 + 60 = 640",
          "o": [
            "580 + 60 = 640",
            "500 + 60 = 560",
            "600 + 100 = 700",
            "500 + 100 = 600"
          ],
          "e": "نقرّب ٥٧٩ إلى ٥٨٠ و٦٢ إلى ٦٠، فيكون التقدير ٦٤٠.",
          "d": 0
        },
        {
          "q": "Page 26 : 579 arrondi à la dizaine la plus proche donne...",
          "a": "580",
          "o": [
            "580",
            "570",
            "600",
            "500"
          ],
          "e": "٥٧٩ أقرب إلى ٥٨٠ منها إلى ٥٧٠.",
          "d": 0
        },
        {
          "q": "Page 26 : 62 arrondi à la dizaine la plus proche donne...",
          "a": "60",
          "o": [
            "60",
            "70",
            "100",
            "50"
          ],
          "e": "٦٢ أقرب إلى ٦٠.",
          "d": 0
        },
        {
          "q": "Page 26 : combien font 580 + 60 ?",
          "a": "640",
          "o": [
            "640",
            "630",
            "650",
            "600"
          ],
          "e": "٥٨ + ٦ = ٦٤، فنضيف صفرًا: ٦٤٠.",
          "d": 0
        },
        {
          "q": "Page 26 : l'estimation de 579 + 62 est donc d'environ...",
          "a": "640",
          "o": [
            "640",
            "600",
            "700",
            "560"
          ],
          "e": "٥٨٠ + ٦٠ = ٦٤٠، فالإجابة الحقيقية ستكون قريبة من ٦٤٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — Résoudre 579 + 62 (exercice 1)",
      "questions": [
        {
          "q": "Page 26, exercice 1 : dans 579 + 62, quelle est la somme des chiffres des unités ?",
          "a": "11",
          "o": [
            "11",
            "7",
            "9",
            "12"
          ],
          "e": "٩ + ٢ = ١١.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : quel chiffre écrit-on à la place des unités du résultat ?",
          "a": "1",
          "o": [
            "1",
            "9",
            "2",
            "11"
          ],
          "e": "نكتب ١ في الوحدات ونحمل ١ إلى العشرات.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : quelle retenue garde-t-on pour la colonne des dizaines ?",
          "a": "1",
          "o": [
            "1",
            "0",
            "2",
            "11"
          ],
          "e": "١١ = ١ وحدة + ١ عشرة محمولة.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : quelle est la somme des dizaines, retenue comprise ?",
          "a": "14",
          "o": [
            "14",
            "13",
            "15",
            "76"
          ],
          "e": "٧ + ٦ = ١٣، ومعها ١ المحمولة = ١٤.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : quel est le résultat exact de 579 + 62 ?",
          "a": "641",
          "o": [
            "641",
            "631",
            "651",
            "617"
          ],
          "e": "٥٧٩ + ٦٢ = ٦٤١، وهو قريب من التقدير ٦٤٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — 579 + 62 : les centaines et le contrôle",
      "questions": [
        {
          "q": "Page 26, exercice 1 : quelle est la somme des centaines, retenue comprise ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "7",
            "11"
          ],
          "e": "٥ + ٠ = ٥، ومعها ١ المحمولة = ٦.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : combien de retenues utilise-t-on dans 579 + 62 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "واحدة من الوحدات إلى العشرات، وواحدة من العشرات إلى المئات.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : le résultat 641 est-il proche de l'estimation 640 ?",
          "a": "Oui, l'écart est de 1",
          "o": [
            "Oui, l'écart est de 1",
            "Non, l'écart est de 100",
            "Non, le résultat est faux",
            "Oui, l'écart est de 41"
          ],
          "e": "٦٤١ − ٦٤٠ = ١، فالإجابة معقولة.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : pourquoi le résultat 641 est-il raisonnable ?",
          "a": "parce qu'il est très proche de l'estimation 640",
          "o": [
            "parce qu'il est très proche de l'estimation 640",
            "parce qu'il est plus grand que 700",
            "parce qu'il finit par 1",
            "parce qu'il a trois chiffres"
          ],
          "e": "التقدير ٦٤٠ والنتيجة ٦٤١: الفرق نقطة واحدة.",
          "d": 0
        },
        {
          "q": "Page 26 : dans une addition posée, on commence toujours par...",
          "a": "les unités",
          "o": [
            "les unités",
            "les centaines",
            "les dizaines",
            "le plus grand nombre"
          ],
          "e": "نبدأ من الوحدات ثم العشرات ثم المئات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — Estimer 8 049 + 6 199 (exercice 2)",
      "questions": [
        {
          "q": "Page 26, exercice 2 : 8 049 arrondi au millier le plus proche donne...",
          "a": "8 000",
          "o": [
            "8 000",
            "8 100",
            "9 000",
            "7 000"
          ],
          "e": "٨ ٠٤٩ أقرب إلى ٨ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : 6 199 arrondi à la centaine la plus proche donne...",
          "a": "6 200",
          "o": [
            "6 200",
            "6 100",
            "6 000",
            "6 300"
          ],
          "e": "٦ ١٩٩ أقرب إلى ٦ ٢٠٠.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : combien font 8 000 + 6 200 ?",
          "a": "14 200",
          "o": [
            "14 200",
            "14 000",
            "14 300",
            "13 200"
          ],
          "e": "٨ ٠٠٠ + ٦ ٢٠٠ = ١٤ ٢٠٠.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : l'estimation de 8 049 + 6 199 est donc d'environ...",
          "a": "14 200",
          "o": [
            "14 200",
            "14 000",
            "14 300",
            "13 200"
          ],
          "e": "التقدير ١٤ ٢٠٠، والنتيجة الحقيقية ستكون قريبة منه.",
          "d": 0
        },
        {
          "q": "Page 26 : pourquoi estime-t-on avant de calculer ?",
          "a": "pour vérifier si la réponse exacte est raisonnable",
          "o": [
            "pour vérifier si la réponse exacte est raisonnable",
            "pour obtenir la réponse exacte",
            "pour éviter d'écrire les retenues",
            "pour arrondir le résultat final"
          ],
          "e": "التقدير وسيلة تحقّق: إن كانت النتيجة بعيدة عن التقدير فهناك خطأ.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — 8 049 + 6 199 : les unités et les dizaines",
      "questions": [
        {
          "q": "Page 26, exercice 2 : aux unités, combien font 9 + 9 ?",
          "a": "18",
          "o": [
            "18",
            "17",
            "19",
            "81"
          ],
          "e": "٩ + ٩ = ١٨.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : quel chiffre écrit-on à la place des unités du résultat ?",
          "a": "8",
          "o": [
            "8",
            "9",
            "1",
            "18"
          ],
          "e": "نكتب ٨ ونحمل ١ إلى العشرات.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : aux dizaines, combien font 4 + 9 + 1 (retenue) ?",
          "a": "14",
          "o": [
            "14",
            "13",
            "15",
            "49"
          ],
          "e": "٤ + ٩ = ١٣، + ١ = ١٤.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : quel chiffre écrit-on à la place des dizaines ?",
          "a": "4",
          "o": [
            "4",
            "1",
            "9",
            "14"
          ],
          "e": "نكتب ٤ ونحمل ١ إلى المئات.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : combien de retenues utilise-t-on dans 8 049 + 6 199 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "4"
          ],
          "e": "واحدة من الوحدات إلى العشرات، وواحدة من العشرات إلى المئات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — 8 049 + 6 199 : les centaines et les milliers",
      "questions": [
        {
          "q": "Page 26, exercice 2 : aux centaines, combien font 0 + 1 + 1 (retenue) ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "11"
          ],
          "e": "٠ + ١ = ١، + ١ = ٢.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : aux milliers, combien font 8 + 6 ?",
          "a": "14",
          "o": [
            "14",
            "13",
            "15",
            "86"
          ],
          "e": "٨ + ٦ = ١٤، فنكتب ١٤ كاملة لأنها آخر مجموعة.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : quel est le résultat exact de 8 049 + 6 199 ?",
          "a": "14 248",
          "o": [
            "14 248",
            "14 148",
            "14 258",
            "13 248"
          ],
          "e": "٨ ٠٤٩ + ٦ ١٩٩ = ١٤ ٢٤٨.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : 14 248 est-il proche de l'estimation 14 200 ?",
          "a": "Oui, l'écart est de 48",
          "o": [
            "Oui, l'écart est de 48",
            "Non, l'écart est de 480",
            "Non, l'écart est de 1 000",
            "Oui, l'écart est de 248"
          ],
          "e": "١٤ ٢٤٨ − ١٤ ٢٠٠ = ٤٨، فالإجابة معقولة.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : quel chiffre occupe la place des dizaines de mille dans 14 248 ?",
          "a": "1",
          "o": [
            "1",
            "4",
            "2",
            "8"
          ],
          "e": "١٤ ٢٤٨: ١ عشرات الآلاف، ٤ آلاف، ٢ مئات، ٤ عشرات، ٨ وحدات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — Fais les liens : les ponts de fourmis",
      "questions": [
        {
          "q": "Page 26, Fais les liens : combien de fourmis ont été nécessaires pour les deux ponts (142 et 165) ?",
          "a": "307",
          "o": [
            "307",
            "297",
            "317",
            "207"
          ],
          "e": "١٤٢ + ١٦٥ = ٣٠٧.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : quelle estimation est la plus proche de 142 + 165 ?",
          "a": "140 + 160 = 300",
          "o": [
            "140 + 160 = 300",
            "100 + 100 = 200",
            "150 + 200 = 350",
            "140 + 170 = 310"
          ],
          "e": "نقرّب ١٤٢ إلى ١٤٠ و١٦٥ إلى ١٦٠.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : combien de retenues dans 142 + 165 ?",
          "a": "1",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "e": "٢ + ٥ = ٧ بدون حمل، و٤ + ٦ = ١٠ نحمل ١، و١ + ١ + ١ = ٣.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : quel chiffre écrit-on à la place des dizaines du résultat 307 ?",
          "a": "0",
          "o": [
            "0",
            "1",
            "6",
            "10"
          ],
          "e": "٤ + ٦ = ١٠، فنكتب ٠ ونحمل ١.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : le total 307 est-il raisonnable ?",
          "a": "Oui, il est proche de l'estimation 300",
          "o": [
            "Oui, il est proche de l'estimation 300",
            "Non, il est proche de 200",
            "Non, il dépasse 400",
            "On ne peut pas le savoir"
          ],
          "e": "٣٠٧ قريب جدًا من ٣٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — Le texte des fourmis qui font des ponts",
      "questions": [
        {
          "q": "Page 26 : la plupart des ponts de fourmis sont fabriqués avec environ combien de fourmis ?",
          "a": "une cinquantaine",
          "o": [
            "une cinquantaine",
            "une centaine",
            "un millier",
            "une dizaine"
          ],
          "e": "النص يقول: أغلب الجسور تصنعها حوالي خمسين نملة.",
          "d": 0
        },
        {
          "q": "Page 26 : quel genre de fourmis est connu pour ses ponts vivants ?",
          "a": "les fourmis légionnaires",
          "o": [
            "les fourmis légionnaires",
            "les fourmis pharaons",
            "les fourmis de feu",
            "les fourmis à mâchoires"
          ],
          "e": "النص يتحدث عن fourmis légionnaires (النمل الرحّال).",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : aux centaines, combien font 1 + 1 + 1 (retenue) dans 142 + 165 ?",
          "a": "3",
          "o": [
            "3",
            "2",
            "4",
            "1"
          ],
          "e": "١ + ١ = ٢، + ١ المحمولة = ٣.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : aux unités, combien font 2 + 5 dans 142 + 165 ?",
          "a": "7",
          "o": [
            "7",
            "8",
            "6",
            "12"
          ],
          "e": "٢ + ٥ = ٧، ولا نحمل شيئًا.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : combien de fourmis de plus dans le deuxième pont (165) que dans le premier (142) ?",
          "a": "23",
          "o": [
            "23",
            "13",
            "27",
            "33"
          ],
          "e": "١٦٥ − ١٤٢ = ٢٣.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 25-26 — Choisir la bonne démarche",
      "questions": [
        {
          "q": "Page 26 : pour additionner 579 et 62, on aligne...",
          "a": "les unités sous les unités et les dizaines sous les dizaines",
          "o": [
            "les unités sous les unités et les dizaines sous les dizaines",
            "les chiffres du plus grand nombre à gauche",
            "les nombres à partir de la gauche",
            "les nombres n'importe comment"
          ],
          "e": "نضع العددين بحيث تتقابل الخانات المتشابهة.",
          "d": 0
        },
        {
          "q": "Page 26 : quand la somme d'une colonne dépasse 9, on...",
          "a": "écrit le chiffre des unités et reporte 1 sur la colonne suivante",
          "o": [
            "écrit le chiffre des unités et reporte 1 sur la colonne suivante",
            "écrit le nombre entier dans la colonne",
            "recommence le calcul",
            "ajoute 10 au résultat"
          ],
          "e": "هذا هو التجمع (regroupement): ١١ ← نكتب ١ ونحمل ١.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 2 : quelle colonne donne 18 dans 8 049 + 6 199 ?",
          "a": "les unités",
          "o": [
            "les unités",
            "les dizaines",
            "les centaines",
            "les milliers"
          ],
          "e": "٩ + ٩ = ١٨ في خانة الوحدات.",
          "d": 0
        },
        {
          "q": "Page 26, exercice 1 : quelle colonne donne 14 dans 579 + 62 ?",
          "a": "les dizaines",
          "o": [
            "les dizaines",
            "les unités",
            "les centaines",
            "les milliers"
          ],
          "e": "٧ + ٦ + ١ = ١٤ في خانة العشرات.",
          "d": 0
        },
        {
          "q": "Page 26 : pourquoi l'estimation est-elle utile dans ces deux exercices ?",
          "a": "elle donne une réponse proche pour vérifier le résultat exact",
          "o": [
            "elle donne une réponse proche pour vérifier le résultat exact",
            "elle remplace le calcul exact",
            "elle supprime les retenues",
            "elle donne toujours la bonne réponse"
          ],
          "e": "التقدير ليس الجواب، لكنه يكشف إن كان الجواب معقولًا.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 26 — Le total des deux ponts : raisonner",
      "questions": [
        {
          "q": "Page 26, Fais les liens : quelle opération résout le problème des deux ponts ?",
          "a": "142 + 165",
          "o": [
            "142 + 165",
            "165 - 142",
            "142 x 165",
            "165 : 142"
          ],
          "e": "المطلوب العدد الكلي للنمل في الجسرين: جمع.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : quel est le total des fourmis des deux ponts ?",
          "a": "307",
          "o": [
            "307",
            "297",
            "317",
            "207"
          ],
          "e": "١٤٢ + ١٦٥ = ٣٠٧.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : le total 307 est-il supérieur à 300 ?",
          "a": "Oui, 307 est plus grand que 300",
          "o": [
            "Oui, 307 est plus grand que 300",
            "Non, il est plus petit que 300",
            "Non, il est égal à 300",
            "On ne peut pas comparer"
          ],
          "e": "٣٠٧ > ٣٠٠.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : le nombre 307 est-il pair ou impair ?",
          "a": "impair",
          "o": [
            "impair",
            "pair",
            "multiple de 10",
            "on ne peut pas savoir"
          ],
          "e": "٣٠٧ ينتهي بـ ٧، فهو فردي.",
          "d": 0
        },
        {
          "q": "Page 26, Fais les liens : combien faut-il ajouter à 142 pour atteindre 165 ?",
          "a": "23",
          "o": [
            "23",
            "13",
            "27",
            "33"
          ],
          "e": "١٦٥ − ١٤٢ = ٢٣.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-2-3",
  "title": "Soustraction avec regroupement",
  "lang": "fr",
  "intro": "الدرس الثالث «Soustraction avec regroupement» (صفحات ٢٧ إلى ٢٩). نطرح أعدادًا كبيرة مع الاستلاف: عندما يكون رقم الخانة العليا أصغر من السفلي نستلف واحدًا من الخانة التي على اليسار، ثم نتحقّق من النتيجة بالتقدير.",
  "sections": [
    {
      "icon": "🔍",
      "h": "صفحة ٢٧ — Accès : Analyse des erreurs (521 - 37)",
      "html": "<p>عمل التلميذ المطبوع: ٥٢١ − ٣٧ = <b>516</b> (خطأ). فكّك: 500 − 0 = 500، 30 − 20 = 10، 7 − 1 = 6، والمجموع 516.</p><p>الإجابة الصحيحة: <b>484</b> (بالاستلاف: ١١ − ٧ = ٤ و١١ − ٣ = ٨).</p>"
    },
    {
      "icon": "➖",
      "h": "صفحة ٢٨ — Construis : 3 328 - 2 164",
      "html": "<p>جدول القيمة المكانية (Milles / Unités) لتمثيل ٣ ٣٢٨ بالرسوم، ثم الطرح مع الاستلاف: <b>3 328 − 2 164 = 1 164</b>.</p>"
    },
    {
      "icon": "🏊",
      "h": "صفحة ٢٨ — Les fourmis peuvent-elles nager ?",
      "html": "<p>٣٥ نوعًا من النمل يجيد السباحة. سرعة النملة ١٦ إلى ١٧ سم/ثانية ≈ <b>١ ٠٢٠ سم في الدقيقة</b> ≈ ١٠ أمتار. ونمل النار يشكّل طوافات للنجاة من الفيضان.</p>"
    },
    {
      "icon": "🐜",
      "h": "صفحة ٢٩ — تمارين المسائل",
      "html": "<p>١. رحلة ٣ ٥٤٨ سم، سبحت ١ ٦٧٢ سم ← الباقي <b>1 876</b> سم.</p><p>٢. مستعمرتان: ١ ٢٦٧ و٣ ٤٥٢ نملة ← الفرق <b>2 185</b>.</p><p>٣. ٢٥٥ ٠٠٠ نملة مقابل ٦ ٢٠٠ ← الفرق <b>248 800</b>.</p>"
    }
  ],
  "terms": [
    {
      "w": "emprunter",
      "m": "يستلف"
    },
    {
      "w": "le regroupement",
      "m": "إعادة التجميع"
    },
    {
      "w": "la différence",
      "m": "الفرق"
    },
    {
      "w": "le résultat exact",
      "m": "النتيجة الدقيقة"
    },
    {
      "w": "une erreur",
      "m": "خطأ"
    },
    {
      "w": "une colonie",
      "m": "مستعمرة"
    },
    {
      "w": "un radeau",
      "m": "طوافة"
    },
    {
      "w": "nager",
      "m": "يسبح"
    },
    {
      "w": "la valeur de position",
      "m": "القيمة المكانية"
    },
    {
      "w": "raisonnable",
      "m": "معقول"
    }
  ],
  "levels": [
    {
      "title": "Page 27 — Accès : analyser le travail de l'élève (521 - 37)",
      "questions": [
        {
          "q": "Page 27, Accès : l'élève a écrit 521 - 37 = 516. Quel est le résultat correct ?",
          "a": "484",
          "o": [
            "484",
            "516",
            "494",
            "584"
          ],
          "e": "٥٢١ − ٣٧ = ٤٨٤، أما ٥١٦ فهو خطأ التلميذ.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : quelle erreur l'élève a-t-il commise ?",
          "a": "il n'a pas regroupé : il a soustrait les chiffres sans emprunter",
          "o": [
            "il n'a pas regroupé : il a soustrait les chiffres sans emprunter",
            "il a mal écrit les nombres",
            "il a additionné au lieu de soustraire",
            "il a oublié le 5 des centaines"
          ],
          "e": "٥٢١ − ٣٧ يحتاج استلافًا، والتلميذ طرح كل خانة على حدة.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : dans 521 - 37, que fait-on pour soustraire 7 unités de 1 unité ?",
          "a": "on emprunte 1 dizaine : 11 - 7 = 4",
          "o": [
            "on emprunte 1 dizaine : 11 - 7 = 4",
            "on fait 7 - 1 = 6",
            "on écrit 0",
            "on emprunte 1 centaine : 101 - 7"
          ],
          "e": "١ أصغر من ٧، فنستلف عشرة: ١١ − ٧ = ٤.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : après l'emprunt d'une dizaine, combien de dizaines reste-t-il dans 521 ?",
          "a": "1",
          "o": [
            "1",
            "2",
            "11",
            "0"
          ],
          "e": "كان في ٥٢١ عشرتان، أخذنا واحدة للوحدات فبقيت ١.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : combien font 521 - 37 ?",
          "a": "484",
          "o": [
            "484",
            "516",
            "494",
            "584"
          ],
          "e": "٥٢١ − ٣٧ = ٤٨٤ (تحقّق: ٤٨٤ + ٣٧ = ٥٢١).",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 27 — Le travail de l'élève : les étapes",
      "questions": [
        {
          "q": "Page 27, Accès : l'élève a décomposé 521 en 500 + 20 + 1 et 37 en 30 + 7, puis il a fait 7 - 1 = 6. Que fallait-il faire ?",
          "a": "emprunter une dizaine pour pouvoir faire 11 - 7",
          "o": [
            "emprunter une dizaine pour pouvoir faire 11 - 7",
            "faire 1 - 7 et écrire -6",
            "additionner 7 + 1",
            "ignorer la colonne des unités"
          ],
          "e": "لا يمكن طرح ٧ من ١، فنستلف عشرة من العشرات.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : combien font 500 + 20 + 1 ?",
          "a": "521",
          "o": [
            "521",
            "520",
            "512",
            "500"
          ],
          "e": "٥٠٠ + ٢٠ = ٥٢٠، + ١ = ٥٢١.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : combien font 30 + 7 ?",
          "a": "37",
          "o": [
            "37",
            "27",
            "307",
            "3"
          ],
          "e": "٣٠ + ٧ = ٣٧.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : le résultat de l'élève (516) est...",
          "a": "plus petit que 521 de 5",
          "o": [
            "plus petit que 521 de 5",
            "plus grand que 521 de 5",
            "égal à 521",
            "plus petit que 521 de 16"
          ],
          "e": "٥٢١ − ٥١٦ = ٥، لكن الطرح الصحيح يعطي ٤٨٤.",
          "d": 0
        },
        {
          "q": "Page 27, Accès : une soustraction peut-elle donner un résultat plus grand que le nombre de départ ?",
          "a": "Non, jamais quand on soustrait un nombre positif",
          "o": [
            "Non, jamais quand on soustrait un nombre positif",
            "Oui, toujours",
            "Oui, si les chiffres sont grands",
            "Oui, quand le résultat a moins de chiffres"
          ],
          "e": "الطرح ينقص، فلا يكون الناتج أكبر من العدد الأصلي.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 28 — Construis : soustraire 2 164 de 3 328",
      "questions": [
        {
          "q": "Page 28, Construis : quel est le résultat de 3 328 - 2 164 ?",
          "a": "1 164",
          "o": [
            "1 164",
            "1 264",
            "1 064",
            "1 174"
          ],
          "e": "٣ ٣٢٨ − ٢ ١٦٤ = ١ ١٦٤ (تحقّق: ١ ١٦٤ + ٢ ١٦٤ = ٣ ٣٢٨).",
          "d": 0
        },
        {
          "q": "Page 28, Construis : aux unités, combien font 8 - 4 ?",
          "a": "4",
          "o": [
            "4",
            "3",
            "5",
            "12"
          ],
          "e": "٨ − ٤ = ٤، بدون استلاف.",
          "d": 0
        },
        {
          "q": "Page 28, Construis : aux dizaines, peut-on faire 2 - 6 ?",
          "a": "Non, il faut emprunter 1 centaine : 12 - 6 = 6",
          "o": [
            "Non, il faut emprunter 1 centaine : 12 - 6 = 6",
            "Oui, on trouve 4",
            "Oui, on trouve 6 sans emprunter",
            "Non, on écrit 0"
          ],
          "e": "٢ أصغر من ٦، فنستلف مئة: ١٢ − ٦ = ٦.",
          "d": 0
        },
        {
          "q": "Page 28, Construis : après l'emprunt d'une centaine, combien de centaines reste-t-il dans 3 328 ?",
          "a": "2",
          "o": [
            "2",
            "3",
            "1",
            "12"
          ],
          "e": "كان في ٣ ٣٢٨ ثلاث مئات، أخذنا واحدة فبقيت ٢.",
          "d": 0
        },
        {
          "q": "Page 28, Construis : aux centaines, combien font 2 - 1 ?",
          "a": "1",
          "o": [
            "1",
            "2",
            "3",
            "0"
          ],
          "e": "٢ − ١ = ١.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 28 — Le tableau de valeur de position (Milles / Unités)",
      "questions": [
        {
          "q": "Page 28 : dans le tableau Milles / Unités, quelle est la partie Milles de 3 328 ?",
          "a": "3",
          "o": [
            "3",
            "33",
            "328",
            "8"
          ],
          "e": "٣ ٣٢٨ = ٣ آلاف + ٣٢٨، فجزء الآلاف هو ٣.",
          "d": 0
        },
        {
          "q": "Page 28 : dans le tableau Milles / Unités, quelle est la partie Unités de 3 328 ?",
          "a": "328",
          "o": [
            "328",
            "3",
            "28",
            "3 280"
          ],
          "e": "الجزء المتبقي بعد الآلاف هو ٣٢٨.",
          "d": 0
        },
        {
          "q": "Page 28 : dans 2 164, quel chiffre est à la place des centaines ?",
          "a": "1",
          "o": [
            "1",
            "2",
            "6",
            "4"
          ],
          "e": "٢ ١٦٤: ٢ آلاف، ١ مئات، ٦ عشرات، ٤ وحدات.",
          "d": 0
        },
        {
          "q": "Page 28 : dans 3 328, quel chiffre est à la place des dizaines ?",
          "a": "2",
          "o": [
            "2",
            "3",
            "8",
            "1"
          ],
          "e": "٣ ٣٢٨: خانة العشرات فيها ٢.",
          "d": 0
        },
        {
          "q": "Page 28 : dans le résultat 1 164, quel chiffre est à la place des unités de mille ?",
          "a": "1",
          "o": [
            "1",
            "6",
            "4",
            "2"
          ],
          "e": "١ ١٦٤: ١ في وحدات الألف.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 28-29 — Les fourmis peuvent-elles nager ?",
      "questions": [
        {
          "q": "Page 28, lecture : combien d'espèces de fourmis savent nager, d'après le texte ?",
          "a": "35",
          "o": [
            "35",
            "16",
            "17",
            "50"
          ],
          "e": "النص يذكر ٣٥ نوعًا من النمل الذي يجيد السباحة.",
          "d": 0
        },
        {
          "q": "Page 28, lecture : une fourmi nage à environ 16 à 17 cm par seconde, soit environ combien de centimètres par minute ?",
          "a": "1 020 cm",
          "o": [
            "1 020 cm",
            "170 cm",
            "100 cm",
            "10 cm"
          ],
          "e": "النص يحسب ١ ٠٢٠ سم في الدقيقة.",
          "d": 0
        },
        {
          "q": "Page 28, lecture : 1 020 cm, c'est environ combien de mètres ?",
          "a": "10 m",
          "o": [
            "10 m",
            "100 m",
            "1 m",
            "1 020 m"
          ],
          "e": "١٠٠ سم = ١ م، إذن ١ ٠٢٠ سم ≈ ١٠ م.",
          "d": 0
        },
        {
          "q": "Page 28, lecture : comment les fourmis de feu survivent-elles à l'inondation ?",
          "a": "elles forment des radeaux flottants",
          "o": [
            "elles forment des radeaux flottants",
            "elles nagent sous l'eau",
            "elles creusent des tunnels",
            "elles volent"
          ],
          "e": "النص يقول إنها تشكّل طوافات (radeaux) تطفو على الماء.",
          "d": 0
        },
        {
          "q": "Page 29, problème 1 : combien de centimètres reste-t-il à nager (3 548 cm et 1 672 cm déjà nagés) ?",
          "a": "1 876",
          "o": [
            "1 876",
            "1 976",
            "1 776",
            "2 876"
          ],
          "e": "٣ ٥٤٨ − ١ ٦٧٢ = ١ ٨٧٦ سم.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 29 — Problème 1 : la rivière de 3 548 cm",
      "questions": [
        {
          "q": "Page 29, problème 1 : la fourmi doit traverser 3 548 cm et a déjà nagé 1 672 cm. Quelle opération faut-il faire ?",
          "a": "3 548 - 1 672",
          "o": [
            "3 548 - 1 672",
            "3 548 + 1 672",
            "1 672 - 3 548",
            "3 548 : 1 672"
          ],
          "e": "المطلوب الباقي، فنطرح ما سبحته من المسافة الكلية.",
          "d": 0
        },
        {
          "q": "Page 29, problème 1 : combien de centimètres la fourmi doit-elle encore parcourir ?",
          "a": "1 876",
          "o": [
            "1 876",
            "1 976",
            "1 776",
            "2 876"
          ],
          "e": "٣ ٥٤٨ − ١ ٦٧٢ = ١ ٨٧٦ سم.",
          "d": 0
        },
        {
          "q": "Page 29, problème 1 : estimation, combien font 3 500 - 1 700 ?",
          "a": "1 800",
          "o": [
            "1 800",
            "1 900",
            "1 700",
            "2 800"
          ],
          "e": "٣ ٥٠٠ − ١ ٧٠٠ = ١ ٨٠٠.",
          "d": 0
        },
        {
          "q": "Page 29, problème 1 : le résultat 1 876 est-il proche de l'estimation 1 800 ?",
          "a": "Oui, l'écart est de 76",
          "o": [
            "Oui, l'écart est de 76",
            "Non, l'écart est de 760",
            "Non, l'écart est de 1 076",
            "Oui, l'écart est de 6"
          ],
          "e": "١ ٨٧٦ − ١ ٨٠٠ = ٧٦، فالإجابة معقولة.",
          "d": 0
        },
        {
          "q": "Page 29, problème 1 : combien d'emprunts faut-il dans 3 548 - 1 672 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "استلاف في العشرات (٤ − ٧) واستلاف في المئات (٤ − ٦).",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 29 — Problème 2 : les deux colonies de fourmis de feu",
      "questions": [
        {
          "q": "Page 29, problème 2 : une colonie a 1 267 fourmis et l'autre 3 452. Combien y a-t-il de fourmis de plus dans la deuxième ?",
          "a": "2 185",
          "o": [
            "2 185",
            "2 285",
            "2 085",
            "4 719"
          ],
          "e": "٣ ٤٥٢ − ١ ٢٦٧ = ٢ ١٨٥.",
          "d": 0
        },
        {
          "q": "Page 29, problème 2 : quelle opération faut-il faire ?",
          "a": "3 452 - 1 267",
          "o": [
            "3 452 - 1 267",
            "3 452 + 1 267",
            "1 267 - 3 452",
            "3 452 : 1 267"
          ],
          "e": "«Combien de plus» يعني الفرق: طرح.",
          "d": 0
        },
        {
          "q": "Page 29, problème 2 : estimation, combien font 3 500 - 1 300 ?",
          "a": "2 200",
          "o": [
            "2 200",
            "2 100",
            "2 300",
            "2 800"
          ],
          "e": "٣ ٥٠٠ − ١ ٣٠٠ = ٢ ٢٠٠.",
          "d": 0
        },
        {
          "q": "Page 29, problème 2 : combien d'emprunts faut-il dans 3 452 - 1 267 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "استلاف في الوحدات (٢ − ٧) وفي العشرات (٤ − ٦).",
          "d": 0
        },
        {
          "q": "Page 29, problème 2 : le résultat 2 185 est-il raisonnable par rapport à l'estimation 2 200 ?",
          "a": "Oui, l'écart est de 15",
          "o": [
            "Oui, l'écart est de 15",
            "Non, l'écart est de 150",
            "Non, l'écart est de 1 015",
            "Oui, l'écart est de 5"
          ],
          "e": "٢ ٢٠٠ − ٢ ١٨٥ = ١٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 29 — Problème 3 : 255 000 et 6 200 fourmis",
      "questions": [
        {
          "q": "Page 29, problème 3 : quelle est la différence entre 255 000 fourmis et 6 200 fourmis ?",
          "a": "248 800",
          "o": [
            "248 800",
            "249 800",
            "248 200",
            "261 200"
          ],
          "e": "٢٥٥ ٠٠٠ − ٦ ٢٠٠ = ٢٤٨ ٨٠٠.",
          "d": 0
        },
        {
          "q": "Page 29, problème 3 : quelle opération faut-il faire ?",
          "a": "255 000 - 6 200",
          "o": [
            "255 000 - 6 200",
            "255 000 + 6 200",
            "6 200 - 255 000",
            "255 000 : 6 200"
          ],
          "e": "المطلوب الفرق بين العددين.",
          "d": 0
        },
        {
          "q": "Page 29, problème 3 : estimation, combien font 255 000 - 6 000 ?",
          "a": "249 000",
          "o": [
            "249 000",
            "248 000",
            "250 000",
            "261 000"
          ],
          "e": "٢٥٥ ٠٠٠ − ٦ ٠٠٠ = ٢٤٩ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 29, problème 3 : le résultat 248 800 est-il proche de 249 000 ?",
          "a": "Oui, il s'en écarte de 200",
          "o": [
            "Oui, il s'en écarte de 200",
            "Non, il s'en écarte de 2 000",
            "Non, il s'en écarte de 20",
            "Oui, il est égal à 249 000"
          ],
          "e": "٢٤٩ ٠٠٠ − ٢٤٨ ٨٠٠ = ٢٠٠.",
          "d": 0
        },
        {
          "q": "Page 29, problème 3 : combien de zéros y a-t-il dans le nombre 255 000 ?",
          "a": "3",
          "o": [
            "3",
            "2",
            "4",
            "5"
          ],
          "e": "٢٥٥ ٠٠٠ ينتهي بثلاثة أصفار.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 27-28 — Les règles de la soustraction posée",
      "questions": [
        {
          "q": "Pages 27-28 : dans une soustraction posée, on commence par...",
          "a": "les unités",
          "o": [
            "les unités",
            "les centaines",
            "les dizaines",
            "les milliers"
          ],
          "e": "نبدأ من الوحدات ثم نصعد إلى اليسار.",
          "d": 0
        },
        {
          "q": "Pages 27-28 : quand le chiffre du haut est plus petit que celui du bas, on...",
          "a": "emprunte 1 à la colonne de gauche",
          "o": [
            "emprunte 1 à la colonne de gauche",
            "inverse les deux chiffres",
            "écrit 0",
            "additionne les deux chiffres"
          ],
          "e": "الاستلاف (regroupement) يعطينا عشرة إضافية في الخانة.",
          "d": 0
        },
        {
          "q": "Page 27 : dans 521 - 37, après avoir emprunté une dizaine, les unités deviennent...",
          "a": "11",
          "o": [
            "11",
            "1",
            "2",
            "10"
          ],
          "e": "١ وحدة + ١٠ من الاستلاف = ١١، ثم ١١ − ٧ = ٤.",
          "d": 0
        },
        {
          "q": "Pages 27-28 : pourquoi estime-t-on avant de soustraire ?",
          "a": "pour vérifier que la réponse exacte est raisonnable",
          "o": [
            "pour vérifier que la réponse exacte est raisonnable",
            "pour obtenir la réponse exacte",
            "pour éviter les emprunts",
            "pour arrondir le résultat"
          ],
          "e": "التقدير مقياس للتأكد من معقولية الناتج.",
          "d": 0
        },
        {
          "q": "Page 27 : quelle est la différence entre le résultat de l'élève (516) et le résultat correct (484) ?",
          "a": "32",
          "o": [
            "32",
            "23",
            "42",
            "132"
          ],
          "e": "٥١٦ − ٤٨٤ = ٣٢.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 27-29 — Choisir entre addition et soustraction",
      "questions": [
        {
          "q": "Pages 27-29 : «combien de plus» demande quelle opération ?",
          "a": "une soustraction",
          "o": [
            "une soustraction",
            "une addition",
            "une multiplication",
            "une division"
          ],
          "e": "«كم يزيد» = فرق = طرح.",
          "d": 0
        },
        {
          "q": "Pages 27-29 : «combien en tout» demande quelle opération ?",
          "a": "une addition",
          "o": [
            "une addition",
            "une soustraction",
            "une multiplication",
            "une division"
          ],
          "e": "«كم في المجموع» = جمع.",
          "d": 0
        },
        {
          "q": "Pages 27-29 : combien y a-t-il de fourmis en tout dans les deux colonies (1 267 et 3 452) ?",
          "a": "4 719",
          "o": [
            "4 719",
            "4 619",
            "4 729",
            "2 185"
          ],
          "e": "١ ٢٦٧ + ٣ ٤٥٢ = ٤ ٧١٩.",
          "d": 0
        },
        {
          "q": "Pages 27-29 : combien font 3 548 cm + 1 672 cm ?",
          "a": "5 220",
          "o": [
            "5 220",
            "5 120",
            "5 320",
            "1 876"
          ],
          "e": "٣ ٥٤٨ + ١ ٦٧٢ = ٥ ٢٢٠ سم.",
          "d": 0
        },
        {
          "q": "Page 29, problème 3 : combien font 255 000 + 6 200 ?",
          "a": "261 200",
          "o": [
            "261 200",
            "261 000",
            "248 800",
            "262 200"
          ],
          "e": "٢٥٥ ٠٠٠ + ٦ ٢٠٠ = ٢٦١ ٢٠٠.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-2-4",
  "title": "Modèles de barres, variables et problèmes d'histoire",
  "lang": "fr",
  "intro": "الدرس الرابع «Modèles de barres, variables et problèmes d'histoire» (صفحات ٣٠ إلى ٣٢). نستخدم حرفًا للمجهول، ونرسم نموذجًا شريطيًا (modèle de barre) يمثّل الكل وأجزاءه، ونكتب معادلة ثم نحلّها ونتحقّق من الحل.",
  "sections": [
    {
      "icon": "🔺",
      "h": "صفحة ٣٠ — Accès : Présentation des variables",
      "html": "<p>مثلث: العدد <b>12</b> في الأعلى، و<b>3</b> و<b>p</b> في الأسفل. السؤال: «ما معنى أن يكون متوازنًا؟» — إذن ٣ + p = ١٢ و<b>p = 9</b>.</p>"
    },
    {
      "icon": "🧱",
      "h": "صفحة ٣٠ — Construis : Modèles de barres",
      "html": "<p>٢. في المستعمرة ٢٠ ٠٠٠ نملة، منها ١٢ ٠٠٠ أنثى والباقي ذكور: ١٢ ٠٠٠ + m = ٢٠ ٠٠٠ ← <b>m = 8 000</b>.</p><p>ملاحظة: البند ١ (٥ ٣٢٨ نملة، ٢ ١٦٤ أنثى) مكتوب في الكتاب بمعادلة تخالف نص المسألة (٢ ١٦٤ + a = ٥ ٣٩٨ بدل ٥ ٣٢٨)، فتركنا هذا البند كله ولم نبنِ عليه شيئًا.</p>"
    },
    {
      "icon": "✏️",
      "h": "صفحة ٣١ — Exercices 3 et 4 + équations",
      "html": "<p>٣. ١ ٢٠٠ نملة، ٧٠٠ منها تحمل النفايات ← <b>500</b> تبحث عن الطعام.</p><p>٤. ١٢ ٠٠٠ نوع، ٢ ٥٠٠ في إفريقيا ← <b>9 500</b> في بقية العالم.</p><p>معادلات: <b>14 000 − n = 6 000</b> ← n = ٨ ٠٠٠ — <b>b − 53 500 = 75 200</b> ← b = ١٢٨ ٧٠٠.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ٣٢ — Exercices 3 à 5 + Fais les liens",
      "html": "<p><b>725 625 + c = 935 075</b> ← c = ٢٠٩ ٤٥٠ — <b>13 280 − d = 5 420</b> ← d = ٧ ٨٦٠ — <b>f + 205 925 = 810 775</b> ← f = ٦٠٤ ٨٥٠.</p><p>ثم «Écrire sur les mathématiques»: نكتب مسألة فيها مجهول + المعادلة + النموذج الشريطي + الحل والتحقّق.</p>"
    }
  ],
  "terms": [
    {
      "w": "un modèle de barre",
      "m": "نموذج شريطي"
    },
    {
      "w": "une variable",
      "m": "متغيّر"
    },
    {
      "w": "une inconnue",
      "m": "مجهول"
    },
    {
      "w": "une équation",
      "m": "معادلة"
    },
    {
      "w": "résoudre",
      "m": "يحلّ"
    },
    {
      "w": "vérifier",
      "m": "يتحقّق"
    },
    {
      "w": "un problème d'histoire",
      "m": "مسألة كلامية"
    },
    {
      "w": "le tout",
      "m": "الكل"
    },
    {
      "w": "une partie",
      "m": "جزء"
    },
    {
      "w": "remplacer",
      "m": "يستبدل/يعوّض"
    }
  ],
  "levels": [
    {
      "title": "Page 30 — Accès : le triangle équilibré",
      "questions": [
        {
          "q": "Page 30, Accès : le triangle porte 12 en haut, 3 à gauche et p à droite. Que vaut p ?",
          "a": "9",
          "o": [
            "9",
            "15",
            "12",
            "3"
          ],
          "e": "٣ + p = ١٢، إذن p = ١٢ − ٣ = ٩.",
          "d": 0
        },
        {
          "q": "Page 30, Accès : quelle équation correspond au triangle (12 en haut, 3 et p en bas) ?",
          "a": "3 + p = 12",
          "o": [
            "3 + p = 12",
            "p - 3 = 12",
            "p = 12 + 3",
            "3 x p = 12"
          ],
          "e": "العدد العلوي = مجموع السفليين: ٣ + p = ١٢.",
          "d": 0
        },
        {
          "q": "Page 30, Accès : pourquoi p = 9 ?",
          "a": "parce que 3 + 9 = 12",
          "o": [
            "parce que 3 + 9 = 12",
            "parce que 12 + 3 = 15",
            "parce que 9 x 3 = 12",
            "parce que 12 - 9 = 9"
          ],
          "e": "نتحقق: ٣ + ٩ = ١٢.",
          "d": 0
        },
        {
          "q": "Page 30, Accès : dans l'équation 3 + p = 12, que représente p ?",
          "a": "l'inconnue (la variable)",
          "o": [
            "l'inconnue (la variable)",
            "la somme",
            "le total",
            "un nombre connu"
          ],
          "e": "p هو المجهول الذي نبحث عنه.",
          "d": 0
        },
        {
          "q": "Page 30, Accès : pour trouver p dans 3 + p = 12, on fait...",
          "a": "12 - 3 = 9",
          "o": [
            "12 - 3 = 9",
            "12 + 3 = 15",
            "12 x 3 = 36",
            "12 : 3 = 4"
          ],
          "e": "نطرح الجزء المعلوم من الكل: ١٢ − ٣ = ٩.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 30 — Construis : la colonie de 20 000 fourmis (exercice 2)",
      "questions": [
        {
          "q": "Page 30, exercice 2 : il y a 20 000 fourmis et 12 000 sont des femelles. Combien y a-t-il de mâles ?",
          "a": "8 000",
          "o": [
            "8 000",
            "32 000",
            "12 000",
            "18 000"
          ],
          "e": "٢٠ ٠٠٠ − ١٢ ٠٠٠ = ٨ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 30, exercice 2 : quelle équation correspond au problème (20 000 fourmis, 12 000 femelles, m mâles) ?",
          "a": "12 000 + m = 20 000",
          "o": [
            "12 000 + m = 20 000",
            "20 000 + m = 12 000",
            "m - 12 000 = 20 000",
            "12 000 x m = 20 000"
          ],
          "e": "الجزء المعلوم + المجهول = الكل: ١٢ ٠٠٠ + m = ٢٠ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 30, exercice 2 : que montre le modèle de barre de ce problème ?",
          "a": "la barre entière vaut 20 000, une partie vaut 12 000 et l'autre est inconnue",
          "o": [
            "la barre entière vaut 20 000, une partie vaut 12 000 et l'autre est inconnue",
            "deux barres séparées sans lien",
            "une barre de 32 000",
            "une barre coupée en trois parties égales"
          ],
          "e": "الشريط الكبير = الكل ٢٠ ٠٠٠، ومقسوم إلى ١٢ ٠٠٠ والمجهول.",
          "d": 0
        },
        {
          "q": "Page 30, exercice 2 : pour trouver m, on fait...",
          "a": "20 000 - 12 000 = 8 000",
          "o": [
            "20 000 - 12 000 = 8 000",
            "20 000 + 12 000 = 32 000",
            "20 000 : 12 000",
            "12 000 - 20 000"
          ],
          "e": "الجزء المجهول = الكل − الجزء المعلوم.",
          "d": 0
        },
        {
          "q": "Page 30, exercice 2 : vérification, combien font 12 000 + 8 000 ?",
          "a": "20 000",
          "o": [
            "20 000",
            "18 000",
            "22 000",
            "24 000"
          ],
          "e": "١٢ ٠٠٠ + ٨ ٠٠٠ = ٢٠ ٠٠٠، وهي قيمة الكل.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 31 — Exercice 3 : la colonie A de 1 200 fourmis",
      "questions": [
        {
          "q": "Page 31, exercice 3 : il y a 1 200 fourmis, dont 700 prennent les déchets. Combien cherchent de la nourriture ?",
          "a": "500",
          "o": [
            "500",
            "1 900",
            "700",
            "600"
          ],
          "e": "١ ٢٠٠ − ٧٠٠ = ٥٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 3 : quelle équation correspond au problème ?",
          "a": "700 + n = 1 200",
          "o": [
            "700 + n = 1 200",
            "n - 700 = 1 200",
            "1 200 + 700 = n",
            "700 x n = 1 200"
          ],
          "e": "٧٠٠ + n = ١ ٢٠٠، والمجهول هو n.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 3 : quelle opération permet de trouver n ?",
          "a": "1 200 - 700",
          "o": [
            "1 200 - 700",
            "1 200 + 700",
            "700 - 1 200",
            "1 200 : 700"
          ],
          "e": "n = ١ ٢٠٠ − ٧٠٠ = ٥٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 3 : vérification, combien font 700 + 500 ?",
          "a": "1 200",
          "o": [
            "1 200",
            "1 100",
            "1 300",
            "1 000"
          ],
          "e": "٧٠٠ + ٥٠٠ = ١ ٢٠٠، أي الكل.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 3 : la partie inconnue du modèle de barre est...",
          "a": "plus petite que 700",
          "o": [
            "plus petite que 700",
            "plus grande que 700",
            "égale à 700",
            "égale à 1 200"
          ],
          "e": "٥٠٠ أصغر من ٧٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 31 — Exercice 4 : les 12 000 espèces de fourmis",
      "questions": [
        {
          "q": "Page 31, exercice 4 : sur 12 000 espèces, 2 500 vivent en Afrique. Combien d'espèces ne vivent pas en Afrique ?",
          "a": "9 500",
          "o": [
            "9 500",
            "14 500",
            "2 500",
            "10 500"
          ],
          "e": "١٢ ٠٠٠ − ٢ ٥٠٠ = ٩ ٥٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 4 : quelle équation correspond au problème ?",
          "a": "2 500 + e = 12 000",
          "o": [
            "2 500 + e = 12 000",
            "e - 2 500 = 12 000",
            "12 000 + 2 500 = e",
            "2 500 x e = 12 000"
          ],
          "e": "٢ ٥٠٠ + e = ١٢ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 4 : pour trouver e, on fait...",
          "a": "12 000 - 2 500 = 9 500",
          "o": [
            "12 000 - 2 500 = 9 500",
            "12 000 + 2 500 = 14 500",
            "2 500 - 12 000",
            "12 000 : 2 500"
          ],
          "e": "e = ١٢ ٠٠٠ − ٢ ٥٠٠ = ٩ ٥٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 4 : vérification, combien font 2 500 + 9 500 ?",
          "a": "12 000",
          "o": [
            "12 000",
            "11 000",
            "12 500",
            "13 000"
          ],
          "e": "٢ ٥٠٠ + ٩ ٥٠٠ = ١٢ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 4 : le nombre d'espèces qui ne vivent pas en Afrique est-il plus grand que 2 500 ?",
          "a": "Oui, 9 500 est plus grand que 2 500",
          "o": [
            "Oui, 9 500 est plus grand que 2 500",
            "Non, il est plus petit que 2 500",
            "Non, il est égal à 2 500",
            "On ne peut pas savoir"
          ],
          "e": "٩ ٥٠٠ > ٢ ٥٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 31 — Résoudre des équations avec des variables (1)",
      "questions": [
        {
          "q": "Page 31, exercice 1 : 14 000 - n = 6 000. Que vaut n ?",
          "a": "8 000",
          "o": [
            "8 000",
            "20 000",
            "6 000",
            "9 000"
          ],
          "e": "n = ١٤ ٠٠٠ − ٦ ٠٠٠ = ٨ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 1 : quelle opération utilise-t-on pour trouver n ?",
          "a": "14 000 - 6 000",
          "o": [
            "14 000 - 6 000",
            "14 000 + 6 000",
            "6 000 - 14 000",
            "14 000 : 6 000"
          ],
          "e": "نطرح الجزء المعلوم من الكل.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 1 : vérification, combien font 14 000 - 8 000 ?",
          "a": "6 000",
          "o": [
            "6 000",
            "7 000",
            "5 000",
            "22 000"
          ],
          "e": "١٤ ٠٠٠ − ٨ ٠٠٠ = ٦ ٠٠٠، وهي القيمة المعطاة.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 2 : b - 53 500 = 75 200. Que vaut b ?",
          "a": "128 700",
          "o": [
            "128 700",
            "21 700",
            "128 000",
            "129 700"
          ],
          "e": "b = ٧٥ ٢٠٠ + ٥٣ ٥٠٠ = ١٢٨ ٧٠٠.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 2 : quelle opération utilise-t-on pour trouver b ?",
          "a": "75 200 + 53 500",
          "o": [
            "75 200 + 53 500",
            "75 200 - 53 500",
            "53 500 - 75 200",
            "75 200 : 53 500"
          ],
          "e": "b ناقص جزء = جزء آخر، فنجمع الجزأين.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 31-32 — Résoudre des équations avec des variables (2)",
      "questions": [
        {
          "q": "Page 32, exercice 3 : 725 625 + c = 935 075. Que vaut c ?",
          "a": "209 450",
          "o": [
            "209 450",
            "1 660 700",
            "210 450",
            "209 550"
          ],
          "e": "c = ٩٣٥ ٠٧٥ − ٧٢٥ ٦٢٥ = ٢٠٩ ٤٥٠.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 3 : quelle opération utilise-t-on pour trouver c ?",
          "a": "935 075 - 725 625",
          "o": [
            "935 075 - 725 625",
            "935 075 + 725 625",
            "725 625 - 935 075",
            "935 075 : 725 625"
          ],
          "e": "نطرح الجزء المعلوم من الكل.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 3 : vérification, combien font 725 625 + 209 450 ?",
          "a": "935 075",
          "o": [
            "935 075",
            "934 075",
            "935 175",
            "945 075"
          ],
          "e": "٧٢٥ ٦٢٥ + ٢٠٩ ٤٥٠ = ٩٣٥ ٠٧٥.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 4 : 13 280 - d = 5 420. Que vaut d ?",
          "a": "7 860",
          "o": [
            "7 860",
            "18 700",
            "8 860",
            "7 760"
          ],
          "e": "d = ١٣ ٢٨٠ − ٥ ٤٢٠ = ٧ ٨٦٠.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 4 : vérification, combien font 13 280 - 7 860 ?",
          "a": "5 420",
          "o": [
            "5 420",
            "6 420",
            "4 420",
            "21 400"
          ],
          "e": "١٣ ٢٨٠ − ٧ ٨٦٠ = ٥ ٤٢٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 32 — Exercice 5 : f + 205 925 = 810 775",
      "questions": [
        {
          "q": "Page 32, exercice 5 : f + 205 925 = 810 775. Que vaut f ?",
          "a": "604 850",
          "o": [
            "604 850",
            "1 016 700",
            "605 850",
            "614 850"
          ],
          "e": "f = ٨١٠ ٧٧٥ − ٢٠٥ ٩٢٥ = ٦٠٤ ٨٥٠.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 5 : quelle opération utilise-t-on pour trouver f ?",
          "a": "810 775 - 205 925",
          "o": [
            "810 775 - 205 925",
            "810 775 + 205 925",
            "205 925 - 810 775",
            "810 775 : 205 925"
          ],
          "e": "الكل − الجزء المعلوم = المجهول.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 5 : vérification, combien font 604 850 + 205 925 ?",
          "a": "810 775",
          "o": [
            "810 775",
            "809 775",
            "810 875",
            "820 775"
          ],
          "e": "٦٠٤ ٨٥٠ + ٢٠٥ ٩٢٥ = ٨١٠ ٧٧٥.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 5 : f est-il plus grand que 600 000 ?",
          "a": "Oui, 604 850 est plus grand que 600 000",
          "o": [
            "Oui, 604 850 est plus grand que 600 000",
            "Non, il est plus petit que 600 000",
            "Non, il est égal à 600 000",
            "On ne peut pas savoir"
          ],
          "e": "٦٠٤ ٨٥٠ > ٦٠٠ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 5 : dans f + 205 925 = 810 775, quelle est l'inconnue ?",
          "a": "f",
          "o": [
            "f",
            "205 925",
            "810 775",
            "le signe +"
          ],
          "e": "f هو الحرف الذي يمثل المجهول.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 30-32 — Reconnaître l'opération nécessaire",
      "questions": [
        {
          "q": "Page 31, exercice 2 : pour b - 53 500 = 75 200, on trouve b en...",
          "a": "additionnant 75 200 et 53 500",
          "o": [
            "additionnant 75 200 et 53 500",
            "soustrayant 53 500 de 75 200",
            "soustrayant 75 200 de 53 500",
            "divisant 75 200 par 53 500"
          ],
          "e": "عدد ناقص منه جزء يساوي جزءًا آخر: نجمع الجزأين.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 4 : pour 13 280 - d = 5 420, on trouve d en...",
          "a": "soustrayant 5 420 de 13 280",
          "o": [
            "soustrayant 5 420 de 13 280",
            "additionnant 13 280 et 5 420",
            "soustrayant 13 280 de 5 420",
            "divisant 13 280 par 5 420"
          ],
          "e": "الكل − الجزء المعلوم = المجهول.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 3 : pour 725 625 + c = 935 075, on trouve c en...",
          "a": "soustrayant 725 625 de 935 075",
          "o": [
            "soustrayant 725 625 de 935 075",
            "additionnant 935 075 et 725 625",
            "soustrayant 935 075 de 725 625",
            "divisant 935 075 par 725 625"
          ],
          "e": "الكل − الجزء المعلوم = المجهول.",
          "d": 0
        },
        {
          "q": "Pages 30-32 : dans un modèle de barre, la barre entière représente...",
          "a": "le tout (la somme)",
          "o": [
            "le tout (la somme)",
            "la partie inconnue",
            "la différence",
            "la variable"
          ],
          "e": "الشريط الكبير يمثل الكل، والأجزاء تحته.",
          "d": 0
        },
        {
          "q": "Pages 30-32 : quand on connaît le tout et une partie, on trouve l'autre partie en...",
          "a": "soustrayant la partie connue du tout",
          "o": [
            "soustrayant la partie connue du tout",
            "additionnant la partie connue et le tout",
            "multipliant le tout par la partie",
            "divisant le tout par la partie"
          ],
          "e": "الجزء المجهول = الكل − الجزء المعلوم.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 30-32 — Vérifier les solutions",
      "questions": [
        {
          "q": "Page 31, exercice 1 : n = 8 000 dans 14 000 - n = 6 000. Est-ce correct ?",
          "a": "Oui, 14 000 - 8 000 = 6 000",
          "o": [
            "Oui, 14 000 - 8 000 = 6 000",
            "Non, 14 000 - 8 000 = 7 000",
            "Non, 14 000 - 8 000 = 5 000",
            "Non, il faudrait n = 20 000"
          ],
          "e": "بالتعويض: ١٤ ٠٠٠ − ٨ ٠٠٠ = ٦ ٠٠٠ ✓.",
          "d": 0
        },
        {
          "q": "Page 31, exercice 2 : b = 128 700 dans b - 53 500 = 75 200. Est-ce correct ?",
          "a": "Oui, 128 700 - 53 500 = 75 200",
          "o": [
            "Oui, 128 700 - 53 500 = 75 200",
            "Non, 128 700 - 53 500 = 74 200",
            "Non, 128 700 - 53 500 = 85 200",
            "Non, il faudrait b = 21 700"
          ],
          "e": "بالتعويض: ١٢٨ ٧٠٠ − ٥٣ ٥٠٠ = ٧٥ ٢٠٠ ✓.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 3 : c = 209 450 dans 725 625 + c = 935 075. Est-ce correct ?",
          "a": "Oui, 725 625 + 209 450 = 935 075",
          "o": [
            "Oui, 725 625 + 209 450 = 935 075",
            "Non, la somme vaut 934 075",
            "Non, la somme vaut 935 175",
            "Non, il faudrait c = 1 660 700"
          ],
          "e": "بالتعويض: ٧٢٥ ٦٢٥ + ٢٠٩ ٤٥٠ = ٩٣٥ ٠٧٥ ✓.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 4 : d = 7 860 dans 13 280 - d = 5 420. Est-ce correct ?",
          "a": "Oui, 13 280 - 7 860 = 5 420",
          "o": [
            "Oui, 13 280 - 7 860 = 5 420",
            "Non, la différence vaut 6 420",
            "Non, la différence vaut 4 420",
            "Non, il faudrait d = 18 700"
          ],
          "e": "بالتعويض: ١٣ ٢٨٠ − ٧ ٨٦٠ = ٥ ٤٢٠ ✓.",
          "d": 0
        },
        {
          "q": "Page 32, exercice 5 : f = 604 850 dans f + 205 925 = 810 775. Est-ce correct ?",
          "a": "Oui, 604 850 + 205 925 = 810 775",
          "o": [
            "Oui, 604 850 + 205 925 = 810 775",
            "Non, la somme vaut 809 775",
            "Non, la somme vaut 810 875",
            "Non, il faudrait f = 1 016 700"
          ],
          "e": "بالتعويض: ٦٠٤ ٨٥٠ + ٢٠٥ ٩٢٥ = ٨١٠ ٧٧٥ ✓.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 32 — Fais les liens : écrire sur les mathématiques",
      "questions": [
        {
          "q": "Page 32, Fais les liens : que demande le livre d'écrire ?",
          "a": "un problème avec une inconnue, son équation, son modèle de barre, puis résoudre et vérifier",
          "o": [
            "un problème avec une inconnue, son équation, son modèle de barre, puis résoudre et vérifier",
            "seulement la réponse finale",
            "une liste de nombres",
            "un dessin sans calcul"
          ],
          "e": "الكتاب يطلب: مسألة + معادلة + نموذج شريطي + حل + تحقّق.",
          "d": 0
        },
        {
          "q": "Pages 30-32 : à quoi sert un modèle de barre ?",
          "a": "à représenter le tout et ses parties",
          "o": [
            "à représenter le tout et ses parties",
            "à décorer la page",
            "à calculer une multiplication",
            "à mesurer une longueur"
          ],
          "e": "النموذج الشريطي يمثل الكل وأجزاءه بصريًا.",
          "d": 0
        },
        {
          "q": "Pages 30-32 : comment représente-t-on souvent l'inconnue ?",
          "a": "par une lettre (a, b, c, d, f, n, p)",
          "o": [
            "par une lettre (a, b, c, d, f, n, p)",
            "par un chiffre",
            "par le signe +",
            "par un point d'interrogation seulement"
          ],
          "e": "الحروف تمثل الكميات المجهولة في المعادلات.",
          "d": 0
        },
        {
          "q": "Pages 30-32 : après avoir trouvé la variable, que faut-il faire ?",
          "a": "vérifier en remplaçant la variable par sa valeur",
          "o": [
            "vérifier en remplaçant la variable par sa valeur",
            "recommencer le calcul",
            "arrondir le résultat",
            "changer l'équation"
          ],
          "e": "التحقّق بالتعويض هو آخر خطوة في الكتاب.",
          "d": 0
        },
        {
          "q": "Page 30, Accès : dans le triangle, quelle lettre représente la variable ?",
          "a": "p",
          "o": [
            "p",
            "12",
            "3",
            "le triangle"
          ],
          "e": "العدد ١٢ و٣ معلومان، وp هو المجهول.",
          "d": 0
        }
      ]
    }
  ]
});

registerLesson({
  "id": "p4-mfr-2-5",
  "title": "Résoudre les problèmes en plusieurs étapes avec addition et soustraction",
  "lang": "fr",
  "intro": "الدرس الخامس «Résoudre les problèmes en plusieurs étapes avec addition et soustraction» (صفحات ٣٣ إلى ٣٦). المسائل هنا تحتاج خطوتين: سؤال مخفي (question cachée) نحسبه أولًا، ثم السؤال الرئيسي. نتعلّم خطوات الحل الست من الكتاب ونطبّقها على مسائل النمل والغذاء والزيارات والسكان.",
  "sections": [
    {
      "icon": "🙈",
      "h": "صفحة ٣٣ — Accès : Question cachée",
      "html": "<p>١. عمر: ١ ٠٢٥ نملة الأربعاء، ١٠١ نملة غادرت الجمعة ← <b>924</b>.</p><p>٢. مريم: المستعمرة B فيها ١ ٥٥٥ نملة. كم تزيد على المستعمرة A؟ ← ١ ٥٥٥ − ٩٢٤ = <b>631</b>.</p>"
    },
    {
      "icon": "🪜",
      "h": "صفحة ٣٤ — Les étapes pour résoudre les problèmes",
      "html": "<p>١. ضع دائرة على الأعداد والتسميات. ٢. سطّر الأسئلة. ٣. ضع إطارًا حول كلمات العملية. ٤. افحص: المعلوم / المجهول / السؤال المخفي. ٥. استخدم المعلوم للإجابة على السؤال المخفي. ٦. استخدم المعلومة الجديدة لحل المسألة.</p><p>مسألة النمل: ١ ٧٢٥ + ٢٢ ٧٥٠ + ٦ ٠٧٥ = <b>30 550</b> يوم الاثنين، ثم ٥٠ ٧٥٠ − ٣٠ ٥٥٠ = <b>20 200</b> انضمّت.</p>"
    },
    {
      "icon": "🍽️",
      "h": "صفحة ٣٥ — Le problème d'Ahmed",
      "html": "<p>٣٤٠ + ١٩٠ + ٨٥ + ٢٥٥ = <b>870</b> كالوري أكلها أحمد، ثم ٢ ٠٠٠ − ٨٧٠ = <b>1 130</b> كالوري يمكنه تناولها.</p><p>ومسألة المستعمرة الجديدة: ٢٧ ٣٨٥ + ٥٢ ٨٩٠ = ٨٠ ٢٧٥، و١٧٣ ٥٠٠ − ٨٠ ٢٧٥ = <b>93 225</b>.</p>"
    },
    {
      "icon": "🏛️",
      "h": "صفحة ٣٦ — La Grande Pyramide et les populations",
      "html": "<p>الهرم الأكبر: ٥٩ ٠٠٠ + ٢٧ ٥٢٥ + ٣٢ ٩٧٥ = ١١٩ ٥٠٠، و١٥٠ ٠٠٠ − ١١٩ ٥٠٠ = <b>30 500</b> زائرًا في أبريل.</p><p>مطروح وجنوب سيناء: ٤٢٩ ٩٩٩ + ١٠٨ ٩٥١ = ٥٣٨ ٩٥٠، و٥٣٨ ٩٥٠ − ٢٥٦ ٠٨٨ = <b>282 862</b>.</p>"
    }
  ],
  "terms": [
    {
      "w": "une question cachée",
      "m": "سؤال مخفي"
    },
    {
      "w": "la question principale",
      "m": "السؤال الرئيسي"
    },
    {
      "w": "les étapes",
      "m": "الخطوات"
    },
    {
      "w": "connu",
      "m": "معلوم"
    },
    {
      "w": "inconnu",
      "m": "مجهول"
    },
    {
      "w": "un indice d'opération",
      "m": "كلمة تدل على العملية"
    },
    {
      "w": "montrer son travail",
      "m": "إظهار خطوات العمل"
    },
    {
      "w": "une calorie",
      "m": "كالوري"
    },
    {
      "w": "un visiteur",
      "m": "زائر"
    },
    {
      "w": "la population",
      "m": "عدد السكان"
    }
  ],
  "levels": [
    {
      "title": "Page 33 — Accès : la question cachée (Omar et Mariam)",
      "questions": [
        {
          "q": "Page 33, Accès 1 : il y avait 1 025 fourmis dans la colonie A mercredi, et 101 fourmis la quittent vendredi. Combien en reste-t-il ?",
          "a": "924",
          "o": [
            "924",
            "1 126",
            "914",
            "925"
          ],
          "e": "١ ٠٢٥ − ١٠١ = ٩٢٤.",
          "d": 0
        },
        {
          "q": "Page 33, Accès 1 : quelle opération faut-il faire ?",
          "a": "1 025 - 101",
          "o": [
            "1 025 - 101",
            "1 025 + 101",
            "101 - 1 025",
            "1 025 : 101"
          ],
          "e": "نمل خرج، فالباقي = طرح.",
          "d": 0
        },
        {
          "q": "Page 33, Accès 2 : la colonie B compte 1 555 fourmis et la colonie A en compte 924. Combien y a-t-il de fourmis en plus dans la colonie B ?",
          "a": "631",
          "o": [
            "631",
            "531",
            "731",
            "2 479"
          ],
          "e": "١ ٥٥٥ − ٩٢٤ = ٦٣١.",
          "d": 0
        },
        {
          "q": "Page 33, Accès : quelle est la question cachée dans le problème de Mariam ?",
          "a": "combien de fourmis restent dans la colonie A",
          "o": [
            "combien de fourmis restent dans la colonie A",
            "combien de fourmis dans la colonie B",
            "combien de fourmis partent le vendredi",
            "combien de fourmis en tout"
          ],
          "e": "لا يمكن المقارنة مع الكولونيا A قبل معرفة العدد الباقي فيها (٩٢٤).",
          "d": 0
        },
        {
          "q": "Page 33, Accès : pourquoi cette question est-elle dite «cachée» ?",
          "a": "parce qu'il faut d'abord la calculer pour pouvoir répondre à la question posée",
          "o": [
            "parce qu'il faut d'abord la calculer pour pouvoir répondre à la question posée",
            "parce qu'elle n'est pas écrite dans le livre",
            "parce qu'elle n'a pas de réponse",
            "parce qu'elle se calcule avec une multiplication"
          ],
          "e": "السؤال المخفي خطوة وسطية لازمة للحل.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 34 — Les étapes pour résoudre les problèmes (1)",
      "questions": [
        {
          "q": "Page 34 : quelle est la première étape pour résoudre un problème d'histoire ?",
          "a": "encercler les numéros et les étiquettes importants",
          "o": [
            "encercler les numéros et les étiquettes importants",
            "souligner les questions",
            "dessiner un cadre autour des indices d'opération",
            "calculer la réponse"
          ],
          "e": "الخطوة ١: وضع دائرة على الأعداد والتسميات المهمة.",
          "d": 0
        },
        {
          "q": "Page 34 : quelle est la deuxième étape ?",
          "a": "souligner les questions",
          "o": [
            "souligner les questions",
            "encercler les numéros",
            "examiner les informations",
            "trouver l'inconnu"
          ],
          "e": "الخطوة ٢: تسطير الأسئلة.",
          "d": 0
        },
        {
          "q": "Page 34 : quelle est la troisième étape ?",
          "a": "dessiner un cadre autour des indices d'opération",
          "o": [
            "dessiner un cadre autour des indices d'opération",
            "souligner les questions",
            "utiliser les nouvelles informations",
            "vérifier le résultat"
          ],
          "e": "الخطوة ٣: وضع إطار حول كلمات العملية (en tout، de plus...).",
          "d": 0
        },
        {
          "q": "Page 34 : quelle est la quatrième étape ?",
          "a": "examiner les informations : ce qui est connu, ce qui est inconnu, la question cachée",
          "o": [
            "examiner les informations : ce qui est connu, ce qui est inconnu, la question cachée",
            "calculer la réponse exacte",
            "écrire la phrase finale",
            "vérifier avec l'estimation"
          ],
          "e": "الخطوة ٤: فحص المعطيات والمجهول والسؤال المخفي.",
          "d": 0
        },
        {
          "q": "Page 34 : combien d'étapes le livre donne-t-il pour résoudre un problème d'histoire ?",
          "a": "6",
          "o": [
            "6",
            "4",
            "5",
            "8"
          ],
          "e": "الكتاب يعرض ست خطوات مرقّمة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 34 — Les étapes pour résoudre les problèmes (2)",
      "questions": [
        {
          "q": "Page 34 : quelle est la cinquième étape ?",
          "a": "utiliser ce qui est connu pour répondre à la question cachée",
          "o": [
            "utiliser ce qui est connu pour répondre à la question cachée",
            "souligner les questions",
            "encercler les numéros",
            "écrire un nouveau problème"
          ],
          "e": "الخطوة ٥: نستخدم المعطيات للإجابة على السؤال المخفي.",
          "d": 0
        },
        {
          "q": "Page 34 : quelle est la sixième étape ?",
          "a": "utiliser les nouvelles informations pour résoudre le problème et trouver l'inconnu",
          "o": [
            "utiliser les nouvelles informations pour résoudre le problème et trouver l'inconnu",
            "recommencer depuis le début",
            "souligner la question principale",
            "dessiner un cadre"
          ],
          "e": "الخطوة ٦: استخدام المعلومة الجديدة لحل المسألة وإيجاد المجهول.",
          "d": 0
        },
        {
          "q": "Page 34 : dans un problème à plusieurs étapes, il faut répondre d'abord à...",
          "a": "la question cachée",
          "o": [
            "la question cachée",
            "la question principale",
            "aucune question",
            "la dernière question du livre"
          ],
          "e": "السؤال المخفي أولًا، ثم السؤال الرئيسي.",
          "d": 0
        },
        {
          "q": "Page 34 : «ce qui est inconnu» signifie...",
          "a": "ce qu'on cherche",
          "o": [
            "ce qu'on cherche",
            "ce qu'on sait déjà",
            "ce qui est écrit en gras",
            "le résultat de l'estimation"
          ],
          "e": "المجهول = المطلوب إيجاده.",
          "d": 0
        },
        {
          "q": "Page 34 : un «indice d'opération» est un mot comme...",
          "a": "«en tout», «de plus», «combien reste»",
          "o": [
            "«en tout», «de plus», «combien reste»",
            "«le», «la», «un»",
            "un nombre écrit en chiffres",
            "une lettre de l'alphabet"
          ],
          "e": "كلمات مثل «في المجموع» أو «أكثر» تدل على العملية.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 34 — Le problème des fourmis pharaons",
      "questions": [
        {
          "q": "Page 34, exercice 1 : combien font 1 725 + 22 750 ?",
          "a": "24 475",
          "o": [
            "24 475",
            "23 475",
            "24 575",
            "34 375"
          ],
          "e": "١ ٧٢٥ + ٢٢ ٧٥٠ = ٢٤ ٤٧٥.",
          "d": 0
        },
        {
          "q": "Page 34, exercice 1 : combien font 24 475 + 6 075 ?",
          "a": "30 550",
          "o": [
            "30 550",
            "30 450",
            "31 550",
            "84 725"
          ],
          "e": "٢٤ ٤٧٥ + ٦ ٠٧٥ = ٣٠ ٥٥٠.",
          "d": 0
        },
        {
          "q": "Page 34, exercice 1 : combien de fourmis y avait-il dans la grande colonie lundi ?",
          "a": "30 550",
          "o": [
            "30 550",
            "24 475",
            "30 050",
            "31 550"
          ],
          "e": "١ ٧٢٥ + ٢٢ ٧٥٠ + ٦ ٠٧٥ = ٣٠ ٥٥٠.",
          "d": 0
        },
        {
          "q": "Page 34, exercice 1 : vendredi la colonie compte 50 750 fourmis. Combien s'y sont jointes depuis lundi ?",
          "a": "20 200",
          "o": [
            "20 200",
            "20 100",
            "20 300",
            "81 300"
          ],
          "e": "٥٠ ٧٥٠ − ٣٠ ٥٥٠ = ٢٠ ٢٠٠.",
          "d": 0
        },
        {
          "q": "Page 34, exercice 1 : quelle est la question cachée dans ce problème ?",
          "a": "combien de fourmis il y avait lundi dans la colonie",
          "o": [
            "combien de fourmis il y avait lundi dans la colonie",
            "combien de fourmis vendredi",
            "combien de fourmis se sont jointes depuis lundi",
            "combien de colonies existent"
          ],
          "e": "لا بد من معرفة عدد الاثنين (٣٠ ٥٥٠) قبل حساب المنضمّات.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 35 — Le problème d'Ahmed (calories) : la question cachée",
      "questions": [
        {
          "q": "Page 35, exercice 1 : combien font 340 + 190 + 85 + 255 ?",
          "a": "870",
          "o": [
            "870",
            "780",
            "880",
            "970"
          ],
          "e": "٣٤٠ + ١٩٠ = ٥٣٠، + ٨٥ = ٦١٥، + ٢٥٥ = ٨٧٠.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : que représente le nombre 870 ?",
          "a": "les calories qu'Ahmed a déjà mangées",
          "o": [
            "les calories qu'Ahmed a déjà mangées",
            "les calories qui lui restent",
            "le total de calories de la journée",
            "les calories du petit déjeuner"
          ],
          "e": "٨٧٠ = مجموع ما تناوله أحمد.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : combien font 2 000 - 870 ?",
          "a": "1 130",
          "o": [
            "1 130",
            "1 230",
            "1 030",
            "2 870"
          ],
          "e": "٢ ٠٠٠ − ٨٧٠ = ١ ١٣٠.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : que représente le nombre 1 130 ?",
          "a": "les calories qu'Ahmed peut encore manger",
          "o": [
            "les calories qu'Ahmed peut encore manger",
            "les calories déjà mangées",
            "le total de la journée",
            "les calories du sandwich au poulet"
          ],
          "e": "الباقي له اليوم = ١ ١٣٠ كالوري.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : quelle est la question principale du problème d'Ahmed ?",
          "a": "combien de calories de plus Ahmed peut-il manger aujourd'hui",
          "o": [
            "combien de calories de plus Ahmed peut-il manger aujourd'hui",
            "combien de calories Ahmed a déjà mangées",
            "combien de calories dans une pomme",
            "combien de repas Ahmed prend"
          ],
          "e": "السؤال الرئيسي هو المطلوب في آخر المسألة.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 35 — Le problème d'Ahmed : les détails",
      "questions": [
        {
          "q": "Page 35, exercice 1 : combien de calories contient le verre de lait ?",
          "a": "190",
          "o": [
            "190",
            "340",
            "85",
            "255"
          ],
          "e": "النص: اللبن ١٩٠ كالوري.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : combien de calories contient la pomme ?",
          "a": "85",
          "o": [
            "85",
            "190",
            "255",
            "340"
          ],
          "e": "النص: التفاحة ٨٥ كالوري.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : combien de calories contient le sandwich au poulet ?",
          "a": "255",
          "o": [
            "255",
            "190",
            "85",
            "340"
          ],
          "e": "النص: ساندويتش الدجاج ٢٥٥ كالوري.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : combien de calories contient la tarte du petit déjeuner ?",
          "a": "340",
          "o": [
            "340",
            "190",
            "85",
            "255"
          ],
          "e": "النص: التارت ٣٤٠ كالوري.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 1 : quelle quantité de calories un adulte peut-il consommer par jour, selon le texte ?",
          "a": "2 000",
          "o": [
            "2 000",
            "1 130",
            "870",
            "340"
          ],
          "e": "النص: البالغ ٢ ٠٠٠ كالوري في اليوم.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 35 — Exercice 2 : la nouvelle colonie de 173 500 fourmis",
      "questions": [
        {
          "q": "Page 35, exercice 2 : combien font 27 385 + 52 890 ?",
          "a": "80 275",
          "o": [
            "80 275",
            "79 275",
            "80 375",
            "25 705"
          ],
          "e": "٢٧ ٣٨٥ + ٥٢ ٨٩٠ = ٨٠ ٢٧٥.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 2 : combien de fourmis supplémentaires peuvent encore rejoindre la colonie (objectif 173 500) ?",
          "a": "93 225",
          "o": [
            "93 225",
            "92 225",
            "94 225",
            "253 775"
          ],
          "e": "١٧٣ ٥٠٠ − ٨٠ ٢٧٥ = ٩٣ ٢٢٥.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 2 : quelle est la question cachée dans ce problème ?",
          "a": "combien de fourmis ont déjà rejoint la nouvelle colonie",
          "o": [
            "combien de fourmis ont déjà rejoint la nouvelle colonie",
            "combien de fourmis manquent",
            "combien de colonies existent",
            "combien de fourmis dans une fourmilière"
          ],
          "e": "لا بد أولًا من جمع ٢٧ ٣٨٥ + ٥٢ ٨٩٠ = ٨٠ ٢٧٥.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 2 : estimation, combien font 27 000 + 53 000 ?",
          "a": "80 000",
          "o": [
            "80 000",
            "70 000",
            "90 000",
            "85 000"
          ],
          "e": "٢٧ ٠٠٠ + ٥٣ ٠٠٠ = ٨٠ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 35, exercice 2 : le résultat 80 275 est-il proche de l'estimation 80 000 ?",
          "a": "Oui, l'écart est de 275",
          "o": [
            "Oui, l'écart est de 275",
            "Non, l'écart est de 2 750",
            "Non, l'écart est de 1 275",
            "Oui, il est égal à 80 000"
          ],
          "e": "٨٠ ٢٧٥ − ٨٠ ٠٠٠ = ٢٧٥.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 36 — Exercice 3 : la Grande Pyramide",
      "questions": [
        {
          "q": "Page 36, exercice 3 : combien de visiteurs en tout en janvier, février et mars (59 000, 27 525 et 32 975) ?",
          "a": "119 500",
          "o": [
            "119 500",
            "118 500",
            "120 500",
            "109 500"
          ],
          "e": "٥٩ ٠٠٠ + ٢٧ ٥٢٥ = ٨٦ ٥٢٥، + ٣٢ ٩٧٥ = ١١٩ ٥٠٠.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 3 : combien de visiteurs faut-il encore en avril pour atteindre 150 000 ?",
          "a": "30 500",
          "o": [
            "30 500",
            "31 500",
            "29 500",
            "269 500"
          ],
          "e": "١٥٠ ٠٠٠ − ١١٩ ٥٠٠ = ٣٠ ٥٠٠.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 3 : quelle est la question cachée dans ce problème ?",
          "a": "combien de visiteurs ont déjà été comptés en janvier, février et mars",
          "o": [
            "combien de visiteurs ont déjà été comptés en janvier, février et mars",
            "combien de visiteurs en avril",
            "combien de visiteurs en janvier",
            "combien de mois dans l'année"
          ],
          "e": "لا بد من جمع الأشهر الثلاثة أولًا.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 3 : estimation, combien font 60 000 + 30 000 + 30 000 ?",
          "a": "120 000",
          "o": [
            "120 000",
            "110 000",
            "130 000",
            "90 000"
          ],
          "e": "٦٠ ٠٠٠ + ٣٠ ٠٠٠ + ٣٠ ٠٠٠ = ١٢٠ ٠٠٠.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 3 : le total 119 500 est-il proche de l'estimation 120 000 ?",
          "a": "Oui, l'écart est de 500",
          "o": [
            "Oui, l'écart est de 500",
            "Non, l'écart est de 5 000",
            "Non, l'écart est de 1 500",
            "Oui, il est égal à 120 000"
          ],
          "e": "١٢٠ ٠٠٠ − ١١٩ ٥٠٠ = ٥٠٠.",
          "d": 0
        }
      ]
    },
    {
      "title": "Page 36 — Exercice 4 : Matrouh, le Sinaï et la Nouvelle Vallée",
      "questions": [
        {
          "q": "Page 36, exercice 4 : combien font 429 999 + 108 951 ?",
          "a": "538 950",
          "o": [
            "538 950",
            "537 950",
            "539 950",
            "321 048"
          ],
          "e": "٤٢٩ ٩٩٩ + ١٠٨ ٩٥١ = ٥٣٨ ٩٥٠.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 4 : combien de personnes habitent Matrouh et le sud du Sinaï de plus que la Nouvelle Vallée (256 088) ?",
          "a": "282 862",
          "o": [
            "282 862",
            "281 862",
            "283 862",
            "795 038"
          ],
          "e": "٥٣٨ ٩٥٠ − ٢٥٦ ٠٨٨ = ٢٨٢ ٨٦٢.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 4 : quelle est la question cachée dans ce problème ?",
          "a": "combien de personnes habitent Matrouh et le sud du Sinaï ensemble",
          "o": [
            "combien de personnes habitent Matrouh et le sud du Sinaï ensemble",
            "combien de personnes habitent la Nouvelle Vallée",
            "combien de personnes habitent Matrouh seule",
            "combien de gouvernorats en Égypte"
          ],
          "e": "لا بد من جمع ٤٢٩ ٩٩٩ + ١٠٨ ٩٥١ = ٥٣٨ ٩٥٠ أولًا.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 4 : le total 538 950 est-il plus grand que 256 088 ?",
          "a": "Oui, 538 950 est plus grand que 256 088",
          "o": [
            "Oui, 538 950 est plus grand que 256 088",
            "Non, il est plus petit",
            "Non, les deux sont égaux",
            "On ne peut pas comparer"
          ],
          "e": "٥٣٨ ٩٥٠ > ٢٥٦ ٠٨٨، ولهذا يكون الفرق موجبًا.",
          "d": 0
        },
        {
          "q": "Page 36, exercice 4 : quelle opération termine la résolution du problème ?",
          "a": "une soustraction",
          "o": [
            "une soustraction",
            "une addition",
            "une multiplication",
            "une division"
          ],
          "e": "بعد الجمع نطرح: ٥٣٨ ٩٥٠ − ٢٥٦ ٠٨٨.",
          "d": 0
        }
      ]
    },
    {
      "title": "Pages 33-36 — Appliquer les étapes et rédiger",
      "questions": [
        {
          "q": "Page 36, Fais les liens : que demande le livre d'expliquer à un ami ?",
          "a": "comment résoudre les problèmes en plusieurs étapes et quelles stratégies utiliser",
          "o": [
            "comment résoudre les problèmes en plusieurs étapes et quelles stratégies utiliser",
            "combien de pages a le livre",
            "comment dessiner une fourmi",
            "comment arrondir un nombre"
          ],
          "e": "الكتاب يطلب شرح خطوات الحل واستراتيجياته.",
          "d": 0
        },
        {
          "q": "Pages 33-36 : dans un problème à deux étapes, quelle opération vient en premier ?",
          "a": "celle qui répond à la question cachée",
          "o": [
            "celle qui répond à la question cachée",
            "toujours l'addition",
            "toujours la soustraction",
            "celle qui donne le plus grand nombre"
          ],
          "e": "أولًا نحسب السؤال المخفي، أيًا كانت العملية.",
          "d": 0
        },
        {
          "q": "Pages 33-36 : que faut-il montrer quand on résout un problème à plusieurs étapes ?",
          "a": "tout le travail (les calculs et les étapes)",
          "o": [
            "tout le travail (les calculs et les étapes)",
            "seulement la réponse finale",
            "seulement le dessin",
            "seulement le résultat de l'estimation"
          ],
          "e": "الكتاب يطلب إظهار العمل خطوة بخطوة.",
          "d": 0
        },
        {
          "q": "Pages 33-36 : dans le problème d'Ahmed, quelle est la réponse finale en calories ?",
          "a": "1 130",
          "o": [
            "1 130",
            "870",
            "2 000",
            "340"
          ],
          "e": "٨٧٠ ثم ٢ ٠٠٠ − ٨٧٠ = ١ ١٣٠ كالوري.",
          "d": 0
        },
        {
          "q": "Pages 33-36 : dans le problème de la Grande Pyramide, quelle est la réponse finale en visiteurs ?",
          "a": "30 500",
          "o": [
            "30 500",
            "119 500",
            "150 000",
            "59 000"
          ],
          "e": "١١٩ ٥٠٠ ثم ١٥٠ ٠٠٠ − ١١٩ ٥٠٠ = ٣٠ ٥٠٠ زائر.",
          "d": 0
        }
      ]
    }
  ]
});
