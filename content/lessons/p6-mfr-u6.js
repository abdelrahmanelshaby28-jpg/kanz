/* p6 french maths — Unite 6 (Chapitre 6 : Distribution des donnees) */

registerLesson(
{
  "id": "p6-mfr-6-1",
  "title": "Données et questions statistiques",
  "lang": "fr",
  "intro": "الوحدة السادسة — الدرس 6-1 «Données et questions statistiques» (صفحات ٨١-٨٤). السؤال الإحصائي بيتوقّع إجابة من مجموعة بيانات، وبيختلف عن السؤال اللي إجابته رقم واحد معروف. ومن الكتاب (كبسولة الزمن): عدد الإخوة لكل تلميذ · سافر بالطيارة: نعم ١٥ ولا ٣ · عدد الوجبات المشتراة أسبوعيًا · عدد اللي عندهم فونوغراف · البرامج المفضلة.",
  "sections": [
    {
      "icon": "🧩",
      "h": "صفحة ٨٢ — Capsule temporelle",
      "html": "<p>بيانات الكبسولة: الإخوة · الطيران ١٥ نعم و٣ لا · الوجبات · الفونوغراف · البرامج.</p>"
    },
    {
      "icon": "❓",
      "h": "صفحة ٨٢ — Questions statistiques",
      "html": "<p>السؤال الإحصائي بيحتاج بيانات كتير وممكن يختلف جوابه.</p>"
    },
    {
      "icon": "🗂️",
      "h": "صفحة ٨٣ — Trier",
      "html": "<p>فئتان: بيانات عددية (numériques) وبيانات وصفية (catégorielles).</p>"
    }
  ],
  "terms": [
    {
      "w": "une question statistique",
      "m": "سؤال إحصائي"
    },
    {
      "w": "des données",
      "m": "بيانات"
    },
    {
      "w": "catégoriel",
      "m": "وصفي (فئة)"
    },
    {
      "w": "numérique",
      "m": "عددي"
    },
    {
      "w": "une capsule temporelle",
      "m": "كبسولة زمنية"
    },
    {
      "w": "une enquête",
      "m": "استطلاع"
    }
  ],
  "levels": [
    {
      "title": "Découverte",
      "questions": [
        {
          "q": "Une question statistique est une question ...",
          "a": "dont la réponse vient de plusieurs données",
          "o": [
            "qui n'a pas de réponse",
            "qui se répond par oui ou non seulement",
            "dont la réponse est un seul nombre connu",
            "dont la réponse vient de plusieurs données"
          ],
          "e": "إجابتها من بيانات كتير.",
          "d": 1
        },
        {
          "q": "« Combien de frères et sœurs chaque élève a-t-il ? » est ...",
          "a": "une question statistique",
          "o": [
            "une question non statistique",
            "une question statistique",
            "une équation",
            "une inégalité"
          ],
          "e": "سؤال إحصائي.",
          "d": 1
        },
        {
          "q": "« Quel âge as-tu ? » posée à une seule personne est ...",
          "a": "une question non statistique",
          "o": [
            "un histogramme",
            "une question non statistique",
            "une médiane",
            "une question statistique"
          ],
          "e": "مش إحصائي: شخص واحد.",
          "d": 1
        },
        {
          "q": "Les données « sports · comédies · variétés » sont ...",
          "a": "catégorielles",
          "o": [
            "des médianes",
            "des intervalles",
            "catégorielles",
            "numériques"
          ],
          "e": "وصفية.",
          "d": 1
        },
        {
          "q": "Les données « nombre de frères et sœurs » sont ...",
          "a": "numériques",
          "o": [
            "numériques",
            "des titres",
            "des axes",
            "catégorielles"
          ],
          "e": "عددية.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 1",
      "questions": [
        {
          "q": "Dans la capsule, combien d'élèves ont déjà voyagé en avion ?  (p.82)",
          "a": "15",
          "o": [
            "3",
            "18",
            "15",
            "12"
          ],
          "e": "نعم = ١٥.",
          "d": 1
        },
        {
          "q": "Dans la capsule, combien d'élèves n'ont pas voyagé en avion ?  (p.82)",
          "a": "3",
          "o": [
            "12",
            "18",
            "3",
            "15"
          ],
          "e": "لا = ٣.",
          "d": 1
        },
        {
          "q": "Combien d'élèves ont répondu au total (15 oui et 3 non) ?  (p.82)",
          "a": "18",
          "o": [
            "19",
            "20",
            "18",
            "17"
          ],
          "e": "١٥+٣ = ١٨.",
          "d": 1
        },
        {
          "q": "Quelle question peut-on poser sur « le nombre de frères et sœurs » ?",
          "a": "Combien de frères et sœurs chaque élève a-t-il ?",
          "o": [
            "Combien mesure la classe ?",
            "Quelle heure est-il ?",
            "Quel est ton film préféré ?",
            "Combien de frères et sœurs chaque élève a-t-il ?"
          ],
          "e": "سؤال إحصائي عددي.",
          "d": 1
        },
        {
          "q": "Quelle question peut-on poser sur « les émissions préférées » ?",
          "a": "Quelle émission chaque élève préfère-t-il ?",
          "o": [
            "Quel est le total de 5 + 7 ?",
            "Combien de minutes dors-tu ?",
            "Quelle émission chaque élève préfère-t-il ?",
            "Combien de frères as-tu ?"
          ],
          "e": "سؤال وصفي.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 2",
      "questions": [
        {
          "q": "Une question statistique peut avoir plusieurs réponses différentes.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 2
        },
        {
          "q": "Une question statistique se répond avec une seule donnée.",
          "a": "faux",
          "o": [
            "cela dépend",
            "on ne peut pas savoir",
            "vrai",
            "faux"
          ],
          "e": "لأ، بمجموعة بيانات.",
          "d": 2
        },
        {
          "q": "Le nombre de repas achetés par semaine est une donnée numérique.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "vrai",
            "cela dépend",
            "faux"
          ],
          "e": "نعم.",
          "d": 2
        },
        {
          "q": "Les émissions de télévision préférées sont des données catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 2
        },
        {
          "q": "On peut trier les données en deux catégories : numériques et catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "on ne peut pas savoir",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 3",
      "questions": [
        {
          "q": "Si 5 élèves ont 2 frères chacun, combien de frères en tout ?",
          "a": "10",
          "o": [
            "12",
            "11",
            "9",
            "10"
          ],
          "e": "٥×٢ = ١٠.",
          "d": 2
        },
        {
          "q": "Si 4 élèves ont 3 frères chacun, combien de frères en tout ?",
          "a": "12",
          "o": [
            "13",
            "11",
            "12",
            "14"
          ],
          "e": "٤×٣ = ١٢.",
          "d": 2
        },
        {
          "q": "7 élèves ont répondu oui et 5 non : combien d'élèves au total ?",
          "a": "12",
          "o": [
            "14",
            "13",
            "11",
            "12"
          ],
          "e": "٧+٥ = ١٢.",
          "d": 2
        },
        {
          "q": "Une question statistique attend une réponse à partir de plusieurs données.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم، من بيانات كتير.",
          "d": 2
        },
        {
          "q": "Un diagramme de points utilise une droite numérique.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 4",
      "questions": [
        {
          "q": "Un histogramme utilise des intervalles.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Une boîte à moustaches montre le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "faux",
            "on ne peut pas savoir"
          ],
          "e": "الخمس نقاط.",
          "d": 3
        },
        {
          "q": "La médiane partage les données en deux moitiés.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Un graphique à barres sert pour des données catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "L'étendue = maximum − minimum.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "vrai",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 5",
      "questions": [
        {
          "q": "L'étendue d'un ensemble est maximum − minimum.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Le mode est la valeur la plus fréquente.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "La moyenne = somme des valeurs ÷ nombre de valeurs.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Les données catégorielles ne sont pas des nombres.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Les données numériques sont des nombres.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 6",
      "questions": [
        {
          "q": "Quelle est l'étendue de 12 et 40 ?",
          "a": "28",
          "o": [
            "28",
            "30",
            "29",
            "27"
          ],
          "e": "٤٠−١٢ = ٢٨.",
          "d": 4
        },
        {
          "q": "Quelle est la médiane de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "6",
            "7",
            "8",
            "5"
          ],
          "e": "القيمة الوسط ٦.",
          "d": 4
        },
        {
          "q": "Quelle est la médiane de 2 · 4 · 6 · 8 ?",
          "a": "5",
          "o": [
            "7",
            "4",
            "6",
            "5"
          ],
          "e": "(٤+٦)÷٢ = ٥.",
          "d": 4
        },
        {
          "q": "Quelle est la moyenne de 10 et 20 ?",
          "a": "15",
          "o": [
            "16",
            "14",
            "15",
            "17"
          ],
          "e": "٣٠÷٢ = ١٥.",
          "d": 4
        },
        {
          "q": "Quelle est l'étendue de 5 · 9 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "15",
            "17",
            "16"
          ],
          "e": "٢٠−٥ = ١٥.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 7",
      "questions": [
        {
          "q": "Combien de données dans 3 · 5 · 5 · 7 ?",
          "a": "4",
          "o": [
            "6",
            "3",
            "5",
            "4"
          ],
          "e": "أربع قيم.",
          "d": 4
        },
        {
          "q": "Quelle valeur est le mode de 2 · 2 · 3 · 5 ?",
          "a": "2",
          "o": [
            "4",
            "2",
            "3",
            "1"
          ],
          "e": "٢ الأكثر تكرارًا.",
          "d": 4
        },
        {
          "q": "Quel est le minimum de 8 · 3 · 15 ?",
          "a": "3",
          "o": [
            "2",
            "5",
            "3",
            "4"
          ],
          "e": "٣.",
          "d": 4
        },
        {
          "q": "Quel est le maximum de 8 · 3 · 15 ?",
          "a": "15",
          "o": [
            "16",
            "17",
            "14",
            "15"
          ],
          "e": "١٥.",
          "d": 4
        },
        {
          "q": "Quelle est la moyenne de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "8",
            "6",
            "7",
            "5"
          ],
          "e": "١٨÷٣ = ٦.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 8",
      "questions": [
        {
          "q": "Quelle est la médiane de 1 · 3 · 5 · 7 · 9 ?",
          "a": "5",
          "o": [
            "5",
            "4",
            "6",
            "7"
          ],
          "e": "٥.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 0 et 240 ?",
          "a": "240",
          "o": [
            "230",
            "250",
            "240",
            "260"
          ],
          "e": "٢٤٠.",
          "d": 5
        },
        {
          "q": "Combien de valeurs dans 1 · 2 · 3 · 4 · 5 · 6 ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "7",
            "8"
          ],
          "e": "ست قيم.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 100 et 200 ?",
          "a": "150",
          "o": [
            "140",
            "150",
            "170",
            "160"
          ],
          "e": "٣٠٠÷٢ = ١٥٠.",
          "d": 5
        },
        {
          "q": "Quelle est la médiane de 10 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "16",
            "17",
            "15"
          ],
          "e": "(١٠+٢٠)÷٢ = ١٥.",
          "d": 5
        }
      ]
    },
    {
      "title": "Série 9",
      "questions": [
        {
          "q": "Quelle est la moyenne de 2 · 4 · 6 · 8 ?",
          "a": "5",
          "o": [
            "6",
            "5",
            "4",
            "7"
          ],
          "e": "٢٠÷٤ = ٥.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 3 · 7 · 12 · 18 ?",
          "a": "15",
          "o": [
            "16",
            "15",
            "17",
            "14"
          ],
          "e": "١٨−٣ = ١٥.",
          "d": 5
        },
        {
          "q": "Un histogramme n'a pas d'espaces entre les barres.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 5
        },
        {
          "q": "Un diagramme de points montre chaque donnée individuellement.",
          "a": "vrai",
          "o": [
            "vrai",
            "on ne peut pas savoir",
            "faux",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 5
        },
        {
          "q": "Quel est le maximum de 4 · 12 · 7 ?",
          "a": "12",
          "o": [
            "11",
            "14",
            "13",
            "12"
          ],
          "e": "١٢.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-6-2",
  "title": "Explorer l'histogramme",
  "lang": "fr",
  "intro": "الوحدة السادسة — الدرس 6-2 «Explorer l'histogramme» (صفحات ٨٥-٨٧). diagramme de points بيرسم نقط فوق خط أعداد، والـhistogramme بيجمّع البيانات في فترات (intervalles) وبيرسم أعمدة ملزوقة. ومن الكتاب: عدد الأفلام اللي شافوها الشهر اللي فات من ٠ لـ١٠ · أفلام السينما المفضلة (غرب/وسط/شرق) · الممثلون المفضلون.",
  "sections": [
    {
      "icon": "🎬",
      "h": "صفحة ٨٦ — Tracé de points",
      "html": "<p>عدد الأفلام المشاهدة من ٠ إلى ١٠ — كل نقطة = شخص.</p>"
    },
    {
      "icon": "📊",
      "h": "صفحة ٨٦ — Graphiques à barres",
      "html": "<p>السينما المفضلة والممثلون المفضلون — أعمدة منفصلة.</p>"
    },
    {
      "icon": "📈",
      "h": "صفحة ٨٧ — Histogrammes",
      "html": "<p>البيانات في فترات، والأعمدة ملزوقة.</p>"
    }
  ],
  "terms": [
    {
      "w": "un diagramme de points",
      "m": "مخطط نقطي"
    },
    {
      "w": "un histogramme",
      "m": "مدرج تكراري"
    },
    {
      "w": "un graphique à barres",
      "m": "رسم أعمدة"
    },
    {
      "w": "un intervalle",
      "m": "فترة"
    },
    {
      "w": "la fréquence",
      "m": "التكرار"
    },
    {
      "w": "un axe",
      "m": "محور"
    }
  ],
  "levels": [
    {
      "title": "Découverte",
      "questions": [
        {
          "q": "Un diagramme de points utilise ...",
          "a": "une droite numérique avec des points",
          "o": [
            "des barres collées",
            "un tableau de nombres",
            "une droite numérique avec des points",
            "une boîte et des moustaches"
          ],
          "e": "نقط على خط أعداد.",
          "d": 1
        },
        {
          "q": "Un histogramme utilise ...",
          "a": "des intervalles et des barres collées",
          "o": [
            "des points isolés",
            "des intervalles et des barres collées",
            "une boîte à moustaches",
            "des fractions"
          ],
          "e": "فترات وأعمدة ملزوقة.",
          "d": 1
        },
        {
          "q": "Un graphique à barres sert surtout pour ...",
          "a": "des données catégorielles",
          "o": [
            "des données catégorielles",
            "des intervalles numériques",
            "des médianes",
            "des équations"
          ],
          "e": "بيانات وصفية.",
          "d": 1
        },
        {
          "q": "Dans un diagramme de points, chaque point représente ...",
          "a": "une donnée",
          "o": [
            "une donnée",
            "un titre",
            "une médiane",
            "un intervalle"
          ],
          "e": "نقطة = بيانات واحدة.",
          "d": 1
        },
        {
          "q": "Pour connaître le nombre de personnes interrogées sur un diagramme de points, on ...",
          "a": "compte tous les points",
          "o": [
            "compte tous les points",
            "compte les barres",
            "additionne les valeurs",
            "regarde le titre"
          ],
          "e": "نعد النقط.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 1",
      "questions": [
        {
          "q": "Un diagramme de points doit avoir un titre.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "vrai",
            "faux",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 1
        },
        {
          "q": "Un diagramme de points doit avoir une droite numérique.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 1
        },
        {
          "q": "Un diagramme de points doit contenir exactement 20 données.",
          "a": "faux",
          "o": [
            "vrai",
            "on ne peut pas savoir",
            "faux",
            "cela dépend"
          ],
          "e": "لأ، أي عدد.",
          "d": 1
        },
        {
          "q": "Chaque donnée est représentée par un point dans un diagramme de points.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "on ne peut pas savoir",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 1
        },
        {
          "q": "La droite numérique d'un diagramme de points doit être étiquetée avec les unités.",
          "a": "vrai",
          "o": [
            "faux",
            "on ne peut pas savoir",
            "cela dépend",
            "vrai"
          ],
          "e": "نعم.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 2",
      "questions": [
        {
          "q": "Un histogramme a des barres séparées.",
          "a": "faux",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "لأ، ملزوقة.",
          "d": 2
        },
        {
          "q": "Un graphique à barres peut avoir des barres séparées.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 2
        },
        {
          "q": "Un histogramme montre la fréquence des intervalles.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "on ne peut pas savoir",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 2
        },
        {
          "q": "« Combien de personnes ont vu 3 films ? » se lit sur ...",
          "a": "un diagramme de points",
          "o": [
            "une inégalité",
            "un diagramme de points",
            "un tableau de proportion",
            "une équation"
          ],
          "e": "من المخطط النقطي.",
          "d": 2
        },
        {
          "q": "« Combien de personnes ont vu entre 4 et 6 films ? » se lit mieux sur ...",
          "a": "un histogramme",
          "o": [
            "un diagramme de points sans droite",
            "une équation",
            "un histogramme",
            "une fraction"
          ],
          "e": "من المدرج.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 3",
      "questions": [
        {
          "q": "« Quel cinéma préfèrent les gens ? » se lit sur ...",
          "a": "un graphique à barres",
          "o": [
            "une boîte à moustaches",
            "un histogramme d'intervalles",
            "une équation",
            "un graphique à barres"
          ],
          "e": "أعمدة للفئات.",
          "d": 2
        },
        {
          "q": "Amira a compté 4 points sur la valeur 2 et 3 points sur la valeur 3. Combien de données en tout ?",
          "a": "7",
          "o": [
            "8",
            "9",
            "6",
            "7"
          ],
          "e": "٤+٣ = ٧.",
          "d": 2
        },
        {
          "q": "Un diagramme montre 5 points à 1, 4 points à 2 et 2 points à 3. Combien de données ?",
          "a": "11",
          "o": [
            "13",
            "11",
            "10",
            "12"
          ],
          "e": "٥+٤+٢ = ١١.",
          "d": 2
        },
        {
          "q": "Un histogramme a 3 barres : 6 · 8 · 4. Quelle est la fréquence totale ?",
          "a": "18",
          "o": [
            "20",
            "17",
            "18",
            "19"
          ],
          "e": "٦+٨+٤ = ١٨.",
          "d": 2
        },
        {
          "q": "Un histogramme a 4 barres : 5 · 7 · 9 · 3. Quelle est la fréquence totale ?",
          "a": "24",
          "o": [
            "25",
            "24",
            "26",
            "23"
          ],
          "e": "٥+٧+٩+٣ = ٢٤.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 4",
      "questions": [
        {
          "q": "Dans un histogramme, l'axe horizontal montre ...",
          "a": "les intervalles",
          "o": [
            "les intervalles",
            "les médianes",
            "les titres",
            "les fréquences"
          ],
          "e": "الفترات.",
          "d": 3
        },
        {
          "q": "Dans un histogramme, l'axe vertical montre ...",
          "a": "la fréquence",
          "o": [
            "les unités",
            "les intervalles",
            "la fréquence",
            "les titres"
          ],
          "e": "التكرار.",
          "d": 3
        },
        {
          "q": "Si 12 personnes ont vu 2 films et 7 personnes ont vu 4 films, combien en tout ?",
          "a": "19",
          "o": [
            "19",
            "18",
            "20",
            "21"
          ],
          "e": "١٢+٧ = ١٩.",
          "d": 3
        },
        {
          "q": "Si 9 personnes ont vu 1 film et 11 personnes ont vu 5 films, combien en tout ?",
          "a": "20",
          "o": [
            "20",
            "21",
            "19",
            "22"
          ],
          "e": "٩+١١ = ٢٠.",
          "d": 3
        },
        {
          "q": "Une question statistique attend une réponse à partir de plusieurs données.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم، من بيانات كتير.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 5",
      "questions": [
        {
          "q": "Un diagramme de points utilise une droite numérique.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Un histogramme utilise des intervalles.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Une boîte à moustaches montre le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "faux",
            "on ne peut pas savoir"
          ],
          "e": "الخمس نقاط.",
          "d": 3
        },
        {
          "q": "La médiane partage les données en deux moitiés.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Un graphique à barres sert pour des données catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 6",
      "questions": [
        {
          "q": "L'étendue = maximum − minimum.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "vrai",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "L'étendue d'un ensemble est maximum − minimum.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Le mode est la valeur la plus fréquente.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "La moyenne = somme des valeurs ÷ nombre de valeurs.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Les données catégorielles ne sont pas des nombres.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 7",
      "questions": [
        {
          "q": "Les données numériques sont des nombres.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Quelle est l'étendue de 12 et 40 ?",
          "a": "28",
          "o": [
            "28",
            "30",
            "29",
            "27"
          ],
          "e": "٤٠−١٢ = ٢٨.",
          "d": 4
        },
        {
          "q": "Quelle est la médiane de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "6",
            "7",
            "8",
            "5"
          ],
          "e": "القيمة الوسط ٦.",
          "d": 4
        },
        {
          "q": "Quelle est la médiane de 2 · 4 · 6 · 8 ?",
          "a": "5",
          "o": [
            "7",
            "4",
            "6",
            "5"
          ],
          "e": "(٤+٦)÷٢ = ٥.",
          "d": 4
        },
        {
          "q": "Quelle est la moyenne de 10 et 20 ?",
          "a": "15",
          "o": [
            "16",
            "14",
            "15",
            "17"
          ],
          "e": "٣٠÷٢ = ١٥.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 8",
      "questions": [
        {
          "q": "Quelle est l'étendue de 5 · 9 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "15",
            "17",
            "16"
          ],
          "e": "٢٠−٥ = ١٥.",
          "d": 5
        },
        {
          "q": "Combien de données dans 3 · 5 · 5 · 7 ?",
          "a": "4",
          "o": [
            "6",
            "3",
            "5",
            "4"
          ],
          "e": "أربع قيم.",
          "d": 5
        },
        {
          "q": "Quelle valeur est le mode de 2 · 2 · 3 · 5 ?",
          "a": "2",
          "o": [
            "4",
            "2",
            "3",
            "1"
          ],
          "e": "٢ الأكثر تكرارًا.",
          "d": 5
        },
        {
          "q": "Quel est le minimum de 8 · 3 · 15 ?",
          "a": "3",
          "o": [
            "2",
            "5",
            "3",
            "4"
          ],
          "e": "٣.",
          "d": 5
        },
        {
          "q": "Quel est le maximum de 8 · 3 · 15 ?",
          "a": "15",
          "o": [
            "16",
            "17",
            "14",
            "15"
          ],
          "e": "١٥.",
          "d": 5
        }
      ]
    },
    {
      "title": "Série 9",
      "questions": [
        {
          "q": "Quelle est la moyenne de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "8",
            "6",
            "7",
            "5"
          ],
          "e": "١٨÷٣ = ٦.",
          "d": 5
        },
        {
          "q": "Quelle est la médiane de 1 · 3 · 5 · 7 · 9 ?",
          "a": "5",
          "o": [
            "5",
            "4",
            "6",
            "7"
          ],
          "e": "٥.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 0 et 240 ?",
          "a": "240",
          "o": [
            "230",
            "250",
            "240",
            "260"
          ],
          "e": "٢٤٠.",
          "d": 5
        },
        {
          "q": "Combien de valeurs dans 1 · 2 · 3 · 4 · 5 · 6 ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "7",
            "8"
          ],
          "e": "ست قيم.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 100 et 200 ?",
          "a": "150",
          "o": [
            "140",
            "150",
            "170",
            "160"
          ],
          "e": "٣٠٠÷٢ = ١٥٠.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-6-3",
  "title": "Représenter des données à l'aide d'histogrammes",
  "lang": "fr",
  "intro": "الوحدة السادسة — الدرس 6-3 «Représenter des données à l'aide d'histogrammes» (صفحات ٨٨-٨٩). بنختار فترة منطقية (intervalle) وبنعدّ البيانات في كل فترة، وارتفاع العمود = التكرار. ومن الكتاب: أطوال الأشجار — Érable ١٢٧ سم · Chêne ١٨٢٫٩ سم · Sassafras ١٣٧٫٢ سم · Cornouiller ٩١٫٤ سم · Frêne ١٤٨٫٦ سم.",
  "sections": [
    {
      "icon": "🌳",
      "h": "صفحة ٨٩ — Mesures des arbres",
      "html": "<p>٥ أشجار بأطوال من ٩١٫٤ لـ١٨٢٫٩ سم.</p>"
    },
    {
      "icon": "📊",
      "h": "صفحة ٨٨ — Créer un histogramme",
      "html": "<p>نختار فترات متساوية ونحسب التكرار.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٨٩ — Fréquence",
      "html": "<p>مجموع التكرارات = عدد البيانات.</p>"
    }
  ],
  "terms": [
    {
      "w": "un intervalle",
      "m": "فترة"
    },
    {
      "w": "la fréquence",
      "m": "التكرار"
    },
    {
      "w": "une barre",
      "m": "عمود"
    },
    {
      "w": "représenter",
      "m": "يمثّل"
    },
    {
      "w": "un ensemble de données",
      "m": "مجموعة بيانات"
    },
    {
      "w": "l'envergure des bras",
      "m": "طول الذراعين"
    }
  ],
  "levels": [
    {
      "title": "Découverte",
      "questions": [
        {
          "q": "L'arbre Érable mesure 127,0 cm. Quelle est sa mesure arrondie à l'unité ?  (p.89)",
          "a": "127",
          "o": [
            "137",
            "127",
            "117",
            "147"
          ],
          "e": "تقريب ١٢٧,٠ ← ١٢٧ سم.",
          "d": 1
        },
        {
          "q": "L'arbre Chêne mesure 182,9 cm. Quelle est sa mesure arrondie à l'unité ?  (p.89)",
          "a": "183",
          "o": [
            "203",
            "193",
            "173",
            "183"
          ],
          "e": "تقريب ١٨٢,٩ ← ١٨٣ سم.",
          "d": 1
        },
        {
          "q": "L'arbre Sassafras mesure 137,2 cm. Quelle est sa mesure arrondie à l'unité ?  (p.89)",
          "a": "137",
          "o": [
            "157",
            "127",
            "137",
            "147"
          ],
          "e": "تقريب ١٣٧,٢ ← ١٣٧ سم.",
          "d": 1
        },
        {
          "q": "L'arbre Cornouiller mesure 91,4 cm. Quelle est sa mesure arrondie à l'unité ?  (p.89)",
          "a": "91",
          "o": [
            "92",
            "93",
            "91",
            "90"
          ],
          "e": "تقريب ٩١,٤ ← ٩١ سم.",
          "d": 1
        },
        {
          "q": "L'arbre Frêne mesure 148,6 cm. Quelle est sa mesure arrondie à l'unité ?  (p.89)",
          "a": "149",
          "o": [
            "149",
            "139",
            "169",
            "159"
          ],
          "e": "تقريب ١٤٨,٦ ← ١٤٩ سم.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 1",
      "questions": [
        {
          "q": "L'arbre Érable mesure 127,0 cm. Est-il plus grand que 140 cm ?  (p.89)",
          "a": "non",
          "o": [
            "il mesure exactement 140 cm",
            "on ne peut pas savoir",
            "oui",
            "non"
          ],
          "e": "١٢٧,٠ مقارنة بـ١٤٠.",
          "d": 1
        },
        {
          "q": "L'arbre Chêne mesure 182,9 cm. Est-il plus grand que 140 cm ?  (p.89)",
          "a": "oui",
          "o": [
            "non",
            "il mesure exactement 140 cm",
            "on ne peut pas savoir",
            "oui"
          ],
          "e": "١٨٢,٩ مقارنة بـ١٤٠.",
          "d": 1
        },
        {
          "q": "L'arbre Sassafras mesure 137,2 cm. Est-il plus grand que 140 cm ?  (p.89)",
          "a": "non",
          "o": [
            "non",
            "il mesure exactement 140 cm",
            "oui",
            "on ne peut pas savoir"
          ],
          "e": "١٣٧,٢ مقارنة بـ١٤٠.",
          "d": 1
        },
        {
          "q": "L'arbre Cornouiller mesure 91,4 cm. Est-il plus grand que 140 cm ?  (p.89)",
          "a": "non",
          "o": [
            "oui",
            "on ne peut pas savoir",
            "non",
            "il mesure exactement 140 cm"
          ],
          "e": "٩١,٤ مقارنة بـ١٤٠.",
          "d": 1
        },
        {
          "q": "L'arbre Frêne mesure 148,6 cm. Est-il plus grand que 140 cm ?  (p.89)",
          "a": "oui",
          "o": [
            "non",
            "oui",
            "on ne peut pas savoir",
            "il mesure exactement 140 cm"
          ],
          "e": "١٤٨,٦ مقارنة بـ١٤٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 2",
      "questions": [
        {
          "q": "Parmi ces arbres, lequel est le plus grand ?  (p.89)",
          "a": "Chêne (182,9 cm)",
          "o": [
            "Chêne (182,9 cm)",
            "Frêne (148,6 cm)",
            "Cornouiller (91,4 cm)",
            "Érable (127 cm)"
          ],
          "e": "Chêne ١٨٢٫٩.",
          "d": 2
        },
        {
          "q": "Parmi ces arbres, lequel est le plus petit ?  (p.89)",
          "a": "Cornouiller (91,4 cm)",
          "o": [
            "Cornouiller (91,4 cm)",
            "Érable (127 cm)",
            "Frêne (148,6 cm)",
            "Sassafras (137,2 cm)"
          ],
          "e": "Cornouiller ٩١٫٤.",
          "d": 2
        },
        {
          "q": "Combien d'arbres mesurent plus de 140 cm ?  (p.89)",
          "a": "3",
          "o": [
            "2",
            "3",
            "5",
            "4"
          ],
          "e": "Chêne · Sassafras · Frêne.",
          "d": 2
        },
        {
          "q": "Combien d'arbres mesurent moins de 140 cm ?  (p.89)",
          "a": "2",
          "o": [
            "3",
            "1",
            "2",
            "4"
          ],
          "e": "Érable · Cornouiller.",
          "d": 2
        },
        {
          "q": "182,9 − 91,4 = ?  (étendue des mesures)",
          "a": "91.5",
          "o": [
            "91.5",
            "93.5",
            "92.5",
            "90.5"
          ],
          "e": "١٨٢٫٩−٩١٫٤ = ٩١٫٥.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 3",
      "questions": [
        {
          "q": "Pour un histogramme, un intervalle logique pour ces arbres est ...",
          "a": "de 20 cm en 20 cm",
          "o": [
            "de 1000 cm en 1000 cm",
            "de 1 cm en 1 cm",
            "de 20 cm en 20 cm",
            "de 500 cm en 500 cm"
          ],
          "e": "فترة ٢٠ سم مناسبة.",
          "d": 2
        },
        {
          "q": "Dans un histogramme, la hauteur de chaque barre représente ...",
          "a": "la fréquence de l'intervalle",
          "o": [
            "le titre",
            "la fréquence de l'intervalle",
            "la médiane",
            "l'unité"
          ],
          "e": "التكرار.",
          "d": 2
        },
        {
          "q": "Les intervalles d'un histogramme doivent être ...",
          "a": "de même largeur",
          "o": [
            "toujours de 100",
            "de largeurs différentes",
            "toujours de 1",
            "de même largeur"
          ],
          "e": "متساوية العرض.",
          "d": 2
        },
        {
          "q": "Un histogramme représente des données numériques groupées en intervalles.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 2
        },
        {
          "q": "On peut choisir n'importe quelle largeur d'intervalle.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "on ne peut pas savoir",
            "cela dépend"
          ],
          "e": "نعم، بس لازم تكون منطقية.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 4",
      "questions": [
        {
          "q": "La somme des fréquences égale le nombre de données.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "on ne peut pas savoir",
            "faux",
            "vrai"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Un histogramme a des espaces entre les barres.",
          "a": "faux",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "لأ، ملزوقة.",
          "d": 3
        },
        {
          "q": "Trois intervalles ont des fréquences 4 · 6 · 5. Combien de données en tout ?",
          "a": "15",
          "o": [
            "15",
            "14",
            "17",
            "16"
          ],
          "e": "٤+٦+٥ = ١٥.",
          "d": 3
        },
        {
          "q": "Deux intervalles ont des fréquences 7 et 9. Combien de données en tout ?",
          "a": "16",
          "o": [
            "16",
            "15",
            "18",
            "17"
          ],
          "e": "٧+٩ = ١٦.",
          "d": 3
        },
        {
          "q": "Si un intervalle contient 127 et 137,2, combien de données dans [120 ; 140[ ?",
          "a": "2",
          "o": [
            "4",
            "1",
            "2",
            "3"
          ],
          "e": "١٢٧ و١٣٧٫٢.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 5",
      "questions": [
        {
          "q": "Combien de mesures sont dans [180 ; 200[ ?  (p.89)",
          "a": "1",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "١٨٢٫٩ فقط.",
          "d": 3
        },
        {
          "q": "Combien de mesures sont dans [90 ; 120[ ?  (p.89)",
          "a": "1",
          "o": [
            "0",
            "1",
            "3",
            "2"
          ],
          "e": "٩١٫٤ فقط.",
          "d": 3
        },
        {
          "q": "Combien de mesures sont dans [120 ; 160[ ?  (p.89)",
          "a": "3",
          "o": [
            "5",
            "3",
            "2",
            "4"
          ],
          "e": "١٢٧ · ١٣٧٫٢ · ١٤٨٫٦.",
          "d": 3
        },
        {
          "q": "Une question statistique attend une réponse à partir de plusieurs données.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم، من بيانات كتير.",
          "d": 3
        },
        {
          "q": "Un diagramme de points utilise une droite numérique.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 6",
      "questions": [
        {
          "q": "Un histogramme utilise des intervalles.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Une boîte à moustaches montre le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "faux",
            "on ne peut pas savoir"
          ],
          "e": "الخمس نقاط.",
          "d": 4
        },
        {
          "q": "La médiane partage les données en deux moitiés.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Un graphique à barres sert pour des données catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "L'étendue = maximum − minimum.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "vrai",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 7",
      "questions": [
        {
          "q": "L'étendue d'un ensemble est maximum − minimum.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Le mode est la valeur la plus fréquente.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "La moyenne = somme des valeurs ÷ nombre de valeurs.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Les données catégorielles ne sont pas des nombres.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Les données numériques sont des nombres.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 8",
      "questions": [
        {
          "q": "Quelle est l'étendue de 12 et 40 ?",
          "a": "28",
          "o": [
            "28",
            "30",
            "29",
            "27"
          ],
          "e": "٤٠−١٢ = ٢٨.",
          "d": 5
        },
        {
          "q": "Quelle est la médiane de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "6",
            "7",
            "8",
            "5"
          ],
          "e": "القيمة الوسط ٦.",
          "d": 5
        },
        {
          "q": "Quelle est la médiane de 2 · 4 · 6 · 8 ?",
          "a": "5",
          "o": [
            "7",
            "4",
            "6",
            "5"
          ],
          "e": "(٤+٦)÷٢ = ٥.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 10 et 20 ?",
          "a": "15",
          "o": [
            "16",
            "14",
            "15",
            "17"
          ],
          "e": "٣٠÷٢ = ١٥.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 5 · 9 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "15",
            "17",
            "16"
          ],
          "e": "٢٠−٥ = ١٥.",
          "d": 5
        }
      ]
    },
    {
      "title": "Série 9",
      "questions": [
        {
          "q": "Combien de données dans 3 · 5 · 5 · 7 ?",
          "a": "4",
          "o": [
            "6",
            "3",
            "5",
            "4"
          ],
          "e": "أربع قيم.",
          "d": 5
        },
        {
          "q": "Quelle valeur est le mode de 2 · 2 · 3 · 5 ?",
          "a": "2",
          "o": [
            "4",
            "2",
            "3",
            "1"
          ],
          "e": "٢ الأكثر تكرارًا.",
          "d": 5
        },
        {
          "q": "Quel est le minimum de 8 · 3 · 15 ?",
          "a": "3",
          "o": [
            "2",
            "5",
            "3",
            "4"
          ],
          "e": "٣.",
          "d": 5
        },
        {
          "q": "Quel est le maximum de 8 · 3 · 15 ?",
          "a": "15",
          "o": [
            "16",
            "17",
            "14",
            "15"
          ],
          "e": "١٥.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "8",
            "6",
            "7",
            "5"
          ],
          "e": "١٨÷٣ = ٦.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-6-4",
  "title": "Explorer la boîte à moustaches",
  "lang": "fr",
  "intro": "الوحدة السادسة — الدرس 6-4 «Explorer la boîte à moustaches» (صفحات ٩٠-٩٣). الميديان (médiane) هو القيمة اللي في النص بعد الترتيب، ولو عدد البيانات زوجي بنأخذ متوسط القيمتين الوسط. وصندوق الشوارب بيوضّح ٥ نقاط: minimum · premier quartile · médiane · troisième quartile · maximum. ومن الكتاب: ساعات المذاكرة 7 · 3 · 8 · 7 · 9 · 8 · 2 · 4 · 5 · 0 · 2 · 1 · 6 · 4.",
  "sections": [
    {
      "icon": "📏",
      "h": "صفحة ٩١ — Trouver la médiane",
      "html": "<p>1,2,3,5,7 ← ٣ · 1,2,3,3,5,7 ← ٣ · 1,2,2,3,5,7 ← ٢٫٥.</p>"
    },
    {
      "icon": "🏀",
      "h": "صفحة ٩١ — Le cas d'Ayman",
      "html": "<p>1 · 12 · 6 · 6 · 5 · 2 · 0 · 10 · 7 · 2 ← الميديان ٥٫٥ مش ٣٫٥.</p>"
    },
    {
      "icon": "📦",
      "h": "صفحة ٩٢ — Boîte à moustaches",
      "html": "<p>البيانات 0 · 1 · 7 · 4 · 18 · 12 · 0 · 9 · 12 · 11 · 13 · 17 · 15 ← min ٠ · Q1 ٢٫٥ · médiane ١١ · Q3 ١٤ · max ١٨.</p>"
    }
  ],
  "terms": [
    {
      "w": "la médiane",
      "m": "الوسيط"
    },
    {
      "w": "un quartile",
      "m": "رُبيع"
    },
    {
      "w": "une boîte à moustaches",
      "m": "صندوق الشوارب"
    },
    {
      "w": "le minimum",
      "m": "أصغر قيمة"
    },
    {
      "w": "le maximum",
      "m": "أكبر قيمة"
    },
    {
      "w": "trier",
      "m": "يرتّب"
    }
  ],
  "levels": [
    {
      "title": "Découverte",
      "questions": [
        {
          "q": "Quelle est la médiane de l'ensemble : 1 ; 2 ; 3 ; 5 ; 7 ?",
          "a": "3",
          "o": [
            "4",
            "5",
            "2",
            "3"
          ],
          "e": "بعد الترتيب الميديان = ٣.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 1 ; 2 ; 3 ; 3 ; 5 ; 7 ?",
          "a": "3",
          "o": [
            "5",
            "2",
            "3",
            "4"
          ],
          "e": "بعد الترتيب الميديان = ٣.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 1 ; 2 ; 2 ; 3 ; 5 ; 7 ?",
          "a": "2,5",
          "o": [
            "3,5",
            "2,5",
            "1,5",
            "4,5"
          ],
          "e": "بعد الترتيب الميديان = ٢,٥.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 2 ; 4 ; 6 ; 8 ; 10 ?",
          "a": "6",
          "o": [
            "7",
            "8",
            "5",
            "6"
          ],
          "e": "بعد الترتيب الميديان = ٦.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 3 ; 5 ; 7 ; 9 ; 11 ?",
          "a": "7",
          "o": [
            "7",
            "6",
            "8",
            "9"
          ],
          "e": "بعد الترتيب الميديان = ٧.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 1",
      "questions": [
        {
          "q": "Quelle est la médiane de l'ensemble : 1 ; 2 ; 3 ; 4 ?",
          "a": "2,5",
          "o": [
            "2,5",
            "1,5",
            "4,5",
            "3,5"
          ],
          "e": "بعد الترتيب الميديان = ٢,٥.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 5 ; 6 ; 7 ; 8 ?",
          "a": "6,5",
          "o": [
            "7,5",
            "6,5",
            "8,5",
            "5,5"
          ],
          "e": "بعد الترتيب الميديان = ٦,٥.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 10 ; 20 ; 30 ; 40 ; 50 ?",
          "a": "30",
          "o": [
            "30",
            "29",
            "32",
            "31"
          ],
          "e": "بعد الترتيب الميديان = ٣٠.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 2 ; 3 ; 4 ; 5 ; 6 ; 7 ?",
          "a": "4,5",
          "o": [
            "3,5",
            "4,5",
            "5,5",
            "6,5"
          ],
          "e": "بعد الترتيب الميديان = ٤,٥.",
          "d": 1
        },
        {
          "q": "Quelle est la médiane de l'ensemble : 1 ; 4 ; 9 ; 16 ; 25 ?",
          "a": "9",
          "o": [
            "11",
            "8",
            "10",
            "9"
          ],
          "e": "بعد الترتيب الميديان = ٩.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 2",
      "questions": [
        {
          "q": "Quelle est la médiane des heures d'étude : 7 · 3 · 8 · 7 · 9 · 8 · 2 · 4 · 5 · 0 · 2 · 1 · 6 · 4 ?  (p.90)",
          "a": "4.5",
          "o": [
            "5.5",
            "4.5",
            "6.5",
            "3.5"
          ],
          "e": "بعد الترتيب: الميديان = (٤+٥)÷٢ = ٤٫٥.",
          "d": 2
        },
        {
          "q": "Quelle est la médiane des points de basket : 1 · 12 · 6 · 6 · 5 · 2 · 0 · 10 · 7 · 2 ?  (p.91)",
          "a": "5.5",
          "o": [
            "4.5",
            "5.5",
            "6.5",
            "7.5"
          ],
          "e": "بعد الترتيب: (٥+٦)÷٢ = ٥٫٥.",
          "d": 2
        },
        {
          "q": "Ayman dit que la médiane est 3,5. A-t-il raison ?  (p.91)",
          "a": "non, la médiane est 5,5",
          "o": [
            "on ne peut pas savoir",
            "oui, il a raison",
            "non, la médiane est 5,5",
            "oui, car il y a 10 valeurs"
          ],
          "e": "الميديان ٥٫٥ مش ٣٫٥.",
          "d": 2
        },
        {
          "q": "Quel est le minimum de l'ensemble : 7 · 3 · 8 · 7 · 9 · 8 · 2 · 4 · 5 · 0 · 2 · 1 · 6 · 4 ?",
          "a": "0",
          "o": [
            "1",
            "2",
            "0",
            "-1"
          ],
          "e": "أصغر قيمة ٠.",
          "d": 2
        },
        {
          "q": "Quel est le maximum de cet ensemble (heures) ?",
          "a": "9",
          "o": [
            "9",
            "8",
            "10",
            "11"
          ],
          "e": "أكبر قيمة ٩.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 3",
      "questions": [
        {
          "q": "Quelle est l'étendue de cet ensemble (heures) ?",
          "a": "9",
          "o": [
            "9",
            "11",
            "8",
            "10"
          ],
          "e": "٩−٠ = ٩.",
          "d": 2
        },
        {
          "q": "Quel est le minimum de l'ensemble de la boîte à moustaches : 0 · 1 · 7 · 4 · 18 · 12 · 0 · 9 · 12 · 11 · 13 · 17 · 15 ?",
          "a": "0",
          "o": [
            "1",
            "2",
            "0",
            "-1"
          ],
          "e": "أصغر قيمة ٠.",
          "d": 2
        },
        {
          "q": "Quel est le maximum de cet ensemble (boîte) ?",
          "a": "18",
          "o": [
            "17",
            "18",
            "19",
            "20"
          ],
          "e": "أكبر قيمة ١٨.",
          "d": 2
        },
        {
          "q": "Quelle est la médiane de cet ensemble (13 valeurs) ?  (p.92)",
          "a": "11",
          "o": [
            "13",
            "10",
            "11",
            "12"
          ],
          "e": "القيمة السابعة بعد الترتيب = ١١.",
          "d": 2
        },
        {
          "q": "Quel est le premier quartile de cet ensemble ?  (p.92)",
          "a": "2.5",
          "o": [
            "3.5",
            "4.5",
            "1.5",
            "2.5"
          ],
          "e": "ميديان النصف الأسفل = ٢٫٥.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 4",
      "questions": [
        {
          "q": "Quel est le troisième quartile de cet ensemble ?  (p.92)",
          "a": "14",
          "o": [
            "15",
            "13",
            "16",
            "14"
          ],
          "e": "ميديان النصف الأعلى = ١٤.",
          "d": 3
        },
        {
          "q": "Une boîte à moustaches montre ...",
          "a": "cinq valeurs : min, Q1, médiane, Q3, max",
          "o": [
            "la moyenne seulement",
            "cinq valeurs : min, Q1, médiane, Q3, max",
            "toutes les données une par une",
            "deux valeurs seulement"
          ],
          "e": "خمس نقاط.",
          "d": 3
        },
        {
          "q": "La médiane partage les données en ...",
          "a": "deux moitiés égales",
          "o": [
            "dix parties",
            "quatre parties",
            "deux moitiés égales",
            "trois parties"
          ],
          "e": "نصفين.",
          "d": 3
        },
        {
          "q": "Pour trouver la médiane, il faut d'abord ...",
          "a": "trier les données",
          "o": [
            "multiplier les données",
            "additionner les données",
            "trier les données",
            "dessiner un histogramme"
          ],
          "e": "نرتّب الأول.",
          "d": 3
        },
        {
          "q": "Si le nombre de données est pair, la médiane est ...",
          "a": "la moyenne des deux valeurs du milieu",
          "o": [
            "la moyenne des deux valeurs du milieu",
            "toujours 0",
            "la plus grande valeur",
            "la plus petite valeur"
          ],
          "e": "متوسط القيمتين الوسط.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 5",
      "questions": [
        {
          "q": "Le premier quartile partage la moitié inférieure en ...",
          "a": "deux parties égales",
          "o": [
            "deux parties égales",
            "trois parties",
            "quatre parties",
            "dix parties"
          ],
          "e": "نصفين.",
          "d": 3
        },
        {
          "q": "La médiane est une valeur typique de l'ensemble des données.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "vrai",
            "faux",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Il faut trier les données avant de trouver la médiane.",
          "a": "vrai",
          "o": [
            "faux",
            "on ne peut pas savoir",
            "cela dépend",
            "vrai"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "La boîte à moustaches montre le minimum et le maximum.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "La médiane de 1 · 2 · 3 · 5 · 7 est 3.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "on ne peut pas savoir",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 6",
      "questions": [
        {
          "q": "La médiane de 1 · 2 · 2 · 3 · 5 · 7 est 3.",
          "a": "faux",
          "o": [
            "cela dépend",
            "on ne peut pas savoir",
            "faux",
            "vrai"
          ],
          "e": "الصح ٢٫٥.",
          "d": 4
        },
        {
          "q": "Une question statistique attend une réponse à partir de plusieurs données.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم، من بيانات كتير.",
          "d": 4
        },
        {
          "q": "Un diagramme de points utilise une droite numérique.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Un histogramme utilise des intervalles.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Une boîte à moustaches montre le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "faux",
            "on ne peut pas savoir"
          ],
          "e": "الخمس نقاط.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 7",
      "questions": [
        {
          "q": "La médiane partage les données en deux moitiés.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Un graphique à barres sert pour des données catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "L'étendue = maximum − minimum.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "vrai",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "L'étendue d'un ensemble est maximum − minimum.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Le mode est la valeur la plus fréquente.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 8",
      "questions": [
        {
          "q": "La moyenne = somme des valeurs ÷ nombre de valeurs.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 5
        },
        {
          "q": "Les données catégorielles ne sont pas des nombres.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 5
        },
        {
          "q": "Les données numériques sont des nombres.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 12 et 40 ?",
          "a": "28",
          "o": [
            "28",
            "30",
            "29",
            "27"
          ],
          "e": "٤٠−١٢ = ٢٨.",
          "d": 5
        },
        {
          "q": "Quelle est la médiane de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "6",
            "7",
            "8",
            "5"
          ],
          "e": "القيمة الوسط ٦.",
          "d": 5
        }
      ]
    },
    {
      "title": "Série 9",
      "questions": [
        {
          "q": "Quelle est la médiane de 2 · 4 · 6 · 8 ?",
          "a": "5",
          "o": [
            "7",
            "4",
            "6",
            "5"
          ],
          "e": "(٤+٦)÷٢ = ٥.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 10 et 20 ?",
          "a": "15",
          "o": [
            "16",
            "14",
            "15",
            "17"
          ],
          "e": "٣٠÷٢ = ١٥.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 5 · 9 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "15",
            "17",
            "16"
          ],
          "e": "٢٠−٥ = ١٥.",
          "d": 5
        },
        {
          "q": "Combien de données dans 3 · 5 · 5 · 7 ?",
          "a": "4",
          "o": [
            "6",
            "3",
            "5",
            "4"
          ],
          "e": "أربع قيم.",
          "d": 5
        },
        {
          "q": "Quelle valeur est le mode de 2 · 2 · 3 · 5 ?",
          "a": "2",
          "o": [
            "4",
            "2",
            "3",
            "1"
          ],
          "e": "٢ الأكثر تكرارًا.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-6-5",
  "title": "Applications sur les représentations de données",
  "lang": "fr",
  "intro": "الوحدة السادسة — الدرس 6-5 «Applications sur les représentations de données» (صفحات ٩٤-٩٨). بنختار نوع الرسم حسب السؤال: المخطط النقطي للقيم الفردية، والمدرج للفترات، وصندوق الشوارب للميديان والربيعات. ومجموعة بيانات الدرس: دقايق سماع المزيكا أسبوعيًا — ٤٦ قيمة من ٠ لـ٢٤٠.",
  "sections": [
    {
      "icon": "📊",
      "h": "صفحة ٩٥ — Choisir un graphique",
      "html": "<p>سؤال عن قيمة معينة ← نقطي · سؤال عن فترة ← مدرج · سؤال عن الميديان ← صندوق.</p>"
    },
    {
      "icon": "🎵",
      "h": "صفحة ٩٦ — Données musicales",
      "html": "<p>٤٦ قيمة للدقايق: من ٠ لـ٢٤٠.</p>"
    },
    {
      "icon": "🧩",
      "h": "صفحة ٩٦ — Analyser",
      "html": "<p>بنحسب العدد والأصغر والأكبر والمدى والميديان."
    }
  ],
  "terms": [
    {
      "w": "un diagramme de points",
      "m": "مخطط نقطي"
    },
    {
      "w": "un histogramme",
      "m": "مدرج تكراري"
    },
    {
      "w": "une boîte à moustaches",
      "m": "صندوق شوارب"
    },
    {
      "w": "la médiane",
      "m": "الوسيط"
    },
    {
      "w": "l'étendue",
      "m": "المدى"
    },
    {
      "w": "des données",
      "m": "بيانات"
    }
  ],
  "levels": [
    {
      "title": "Découverte",
      "questions": [
        {
          "q": "Quel graphique montre chaque donnée individuellement ?",
          "a": "le diagramme de points",
          "o": [
            "le tableau",
            "le diagramme de points",
            "l'histogramme",
            "la boîte à moustaches"
          ],
          "e": "النقطي.",
          "d": 1
        },
        {
          "q": "Quel graphique groupe les données en intervalles ?",
          "a": "l'histogramme",
          "o": [
            "la boîte à moustaches",
            "l'histogramme",
            "l'équation",
            "le diagramme de points"
          ],
          "e": "المدرج.",
          "d": 1
        },
        {
          "q": "Quel graphique montre la médiane et les quartiles ?",
          "a": "la boîte à moustaches",
          "o": [
            "la boîte à moustaches",
            "le graphique à barres",
            "le diagramme de points",
            "l'histogramme"
          ],
          "e": "الصندوق.",
          "d": 1
        },
        {
          "q": "« Combien d'élèves ont exactement 150 chansons ? » se lit sur ...  (p.96)",
          "a": "un diagramme de points",
          "o": [
            "un histogramme",
            "un diagramme de points",
            "une boîte à moustaches",
            "une équation"
          ],
          "e": "قيمة معينة ← نقطي.",
          "d": 1
        },
        {
          "q": "« Combien d'élèves ont entre 90 et 119 chansons ? » se lit sur ...  (p.96)",
          "a": "un histogramme",
          "o": [
            "une équation",
            "une boîte à moustaches",
            "un diagramme de points seulement",
            "un histogramme"
          ],
          "e": "فترة ← مدرج.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 1",
      "questions": [
        {
          "q": "« Quel est le nombre médian de chansons ? » se lit sur ...  (p.96)",
          "a": "une boîte à moustaches",
          "o": [
            "une boîte à moustaches",
            "une équation",
            "un graphique à barres",
            "un diagramme de points sans droite"
          ],
          "e": "الميديان ← صندوق.",
          "d": 1
        },
        {
          "q": "Combien de valeurs contient l'ensemble des minutes de musique ?",
          "a": "46",
          "o": [
            "48",
            "46",
            "45",
            "47"
          ],
          "e": "عدد القيم = ٤٦.",
          "d": 1
        },
        {
          "q": "Quelle est la plus petite valeur de l'ensemble ?",
          "a": "0",
          "o": [
            "2",
            "1",
            "-1",
            "0"
          ],
          "e": "أصغر قيمة ٠.",
          "d": 1
        },
        {
          "q": "Quelle est la plus grande valeur de l'ensemble ?",
          "a": "240",
          "o": [
            "230",
            "240",
            "260",
            "250"
          ],
          "e": "أكبر قيمة ٢٤٠.",
          "d": 1
        },
        {
          "q": "Quelle est l'étendue de l'ensemble (max − min) ?",
          "a": "240",
          "o": [
            "260",
            "230",
            "250",
            "240"
          ],
          "e": "٢٤٠−٠ = ٢٤٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Série 2",
      "questions": [
        {
          "q": "Quelle est la médiane de l'ensemble (nombre pair de valeurs) ?",
          "a": "47.5",
          "o": [
            "47.5",
            "46.5",
            "48.5",
            "49.5"
          ],
          "e": "متوسط القيمتين الوسط = ٤٧.٥.",
          "d": 2
        },
        {
          "q": "Quelle est la moyenne de l'ensemble (arrondie au centième) ?",
          "a": "64.46",
          "o": [
            "65.46",
            "66.46",
            "64.46",
            "63.459999999999994"
          ],
          "e": "المجموع ÷ العدد = ٦٤.٤٦.",
          "d": 2
        },
        {
          "q": "Quelle valeur apparaît le plus souvent (le mode) ?",
          "a": "45",
          "o": [
            "40",
            "45",
            "50",
            "0"
          ],
          "e": "القيمة الأكثر تكرارًا ٤٥.",
          "d": 2
        },
        {
          "q": "Combien de valeurs sont égales à 45 ?",
          "a": "5",
          "o": [
            "4",
            "7",
            "5",
            "6"
          ],
          "e": "٤٥ بتتكرر ٥ مرات.",
          "d": 2
        },
        {
          "q": "Combien de valeurs sont égales à 120 ?",
          "a": "5",
          "o": [
            "4",
            "6",
            "7",
            "5"
          ],
          "e": "١٢٠ بتتكرر ٥ مرات.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 3",
      "questions": [
        {
          "q": "Combien de valeurs sont égales à 0 ?",
          "a": "3",
          "o": [
            "5",
            "2",
            "4",
            "3"
          ],
          "e": "٠ بتتكرر ٣ مرات.",
          "d": 2
        },
        {
          "q": "Combien de valeurs sont inférieures à 50 ?",
          "a": "23",
          "o": [
            "23",
            "24",
            "25",
            "22"
          ],
          "e": "العدد = ٢٣.",
          "d": 2
        },
        {
          "q": "Combien de valeurs sont supérieures ou égales à 100 ?",
          "a": "13",
          "o": [
            "12",
            "15",
            "13",
            "14"
          ],
          "e": "العدد = ١٣.",
          "d": 2
        },
        {
          "q": "On peut répondre à toutes les questions avec n'importe quel graphique.",
          "a": "faux",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "لأ، كل رسم بجاوب أسئلة معينة.",
          "d": 2
        },
        {
          "q": "Un histogramme montre des intervalles.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "vrai",
            "faux",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 2
        }
      ]
    },
    {
      "title": "Série 4",
      "questions": [
        {
          "q": "La boîte à moustaches montre les valeurs aberrantes.",
          "a": "vrai",
          "o": [
            "vrai",
            "on ne peut pas savoir",
            "faux",
            "cela dépend"
          ],
          "e": "نعم، لو موجودة.",
          "d": 3
        },
        {
          "q": "Le diagramme de points montre chaque valeur individuellement.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "La médiane est toujours égale à la moyenne.",
          "a": "faux",
          "o": [
            "vrai",
            "on ne peut pas savoir",
            "cela dépend",
            "faux"
          ],
          "e": "لأ.",
          "d": 3
        },
        {
          "q": "Une question statistique attend une réponse à partir de plusieurs données.",
          "a": "vrai",
          "o": [
            "faux",
            "vrai",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم، من بيانات كتير.",
          "d": 3
        },
        {
          "q": "Un diagramme de points utilise une droite numérique.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 5",
      "questions": [
        {
          "q": "Un histogramme utilise des intervalles.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Une boîte à moustaches montre le minimum, le premier quartile, la médiane, le troisième quartile et le maximum.",
          "a": "vrai",
          "o": [
            "vrai",
            "cela dépend",
            "faux",
            "on ne peut pas savoir"
          ],
          "e": "الخمس نقاط.",
          "d": 3
        },
        {
          "q": "La médiane partage les données en deux moitiés.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "Un graphique à barres sert pour des données catégorielles.",
          "a": "vrai",
          "o": [
            "vrai",
            "faux",
            "cela dépend",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 3
        },
        {
          "q": "L'étendue = maximum − minimum.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "vrai",
            "on ne peut pas savoir",
            "faux"
          ],
          "e": "نعم.",
          "d": 3
        }
      ]
    },
    {
      "title": "Série 6",
      "questions": [
        {
          "q": "L'étendue d'un ensemble est maximum − minimum.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "cela dépend",
            "vrai",
            "faux"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Le mode est la valeur la plus fréquente.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "vrai",
            "on ne peut pas savoir"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "La moyenne = somme des valeurs ÷ nombre de valeurs.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Les données catégorielles ne sont pas des nombres.",
          "a": "vrai",
          "o": [
            "cela dépend",
            "faux",
            "on ne peut pas savoir",
            "vrai"
          ],
          "e": "نعم.",
          "d": 4
        },
        {
          "q": "Les données numériques sont des nombres.",
          "a": "vrai",
          "o": [
            "on ne peut pas savoir",
            "faux",
            "vrai",
            "cela dépend"
          ],
          "e": "نعم.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 7",
      "questions": [
        {
          "q": "Quelle est l'étendue de 12 et 40 ?",
          "a": "28",
          "o": [
            "28",
            "30",
            "29",
            "27"
          ],
          "e": "٤٠−١٢ = ٢٨.",
          "d": 4
        },
        {
          "q": "Quelle est la médiane de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "6",
            "7",
            "8",
            "5"
          ],
          "e": "القيمة الوسط ٦.",
          "d": 4
        },
        {
          "q": "Quelle est la médiane de 2 · 4 · 6 · 8 ?",
          "a": "5",
          "o": [
            "7",
            "4",
            "6",
            "5"
          ],
          "e": "(٤+٦)÷٢ = ٥.",
          "d": 4
        },
        {
          "q": "Quelle est la moyenne de 10 et 20 ?",
          "a": "15",
          "o": [
            "16",
            "14",
            "15",
            "17"
          ],
          "e": "٣٠÷٢ = ١٥.",
          "d": 4
        },
        {
          "q": "Quelle est l'étendue de 5 · 9 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "15",
            "17",
            "16"
          ],
          "e": "٢٠−٥ = ١٥.",
          "d": 4
        }
      ]
    },
    {
      "title": "Série 8",
      "questions": [
        {
          "q": "Combien de données dans 3 · 5 · 5 · 7 ?",
          "a": "4",
          "o": [
            "6",
            "3",
            "5",
            "4"
          ],
          "e": "أربع قيم.",
          "d": 5
        },
        {
          "q": "Quelle valeur est le mode de 2 · 2 · 3 · 5 ?",
          "a": "2",
          "o": [
            "4",
            "2",
            "3",
            "1"
          ],
          "e": "٢ الأكثر تكرارًا.",
          "d": 5
        },
        {
          "q": "Quel est le minimum de 8 · 3 · 15 ?",
          "a": "3",
          "o": [
            "2",
            "5",
            "3",
            "4"
          ],
          "e": "٣.",
          "d": 5
        },
        {
          "q": "Quel est le maximum de 8 · 3 · 15 ?",
          "a": "15",
          "o": [
            "16",
            "17",
            "14",
            "15"
          ],
          "e": "١٥.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 4 · 6 · 8 ?",
          "a": "6",
          "o": [
            "8",
            "6",
            "7",
            "5"
          ],
          "e": "١٨÷٣ = ٦.",
          "d": 5
        }
      ]
    },
    {
      "title": "Série 9",
      "questions": [
        {
          "q": "Quelle est la médiane de 1 · 3 · 5 · 7 · 9 ?",
          "a": "5",
          "o": [
            "5",
            "4",
            "6",
            "7"
          ],
          "e": "٥.",
          "d": 5
        },
        {
          "q": "Quelle est l'étendue de 0 et 240 ?",
          "a": "240",
          "o": [
            "230",
            "250",
            "240",
            "260"
          ],
          "e": "٢٤٠.",
          "d": 5
        },
        {
          "q": "Combien de valeurs dans 1 · 2 · 3 · 4 · 5 · 6 ?",
          "a": "6",
          "o": [
            "6",
            "5",
            "7",
            "8"
          ],
          "e": "ست قيم.",
          "d": 5
        },
        {
          "q": "Quelle est la moyenne de 100 et 200 ?",
          "a": "150",
          "o": [
            "140",
            "150",
            "170",
            "160"
          ],
          "e": "٣٠٠÷٢ = ١٥٠.",
          "d": 5
        },
        {
          "q": "Quelle est la médiane de 10 · 20 ?",
          "a": "15",
          "o": [
            "14",
            "16",
            "17",
            "15"
          ],
          "e": "(١٠+٢٠)÷٢ = ١٥.",
          "d": 5
        }
      ]
    }
  ]
}
);

