/* p6 french maths — Unite 1 (Chapitre 1 : Algorithme de division, P.G.C.D et P.P.C.M) */

registerLesson(
{
  "id": "p6-mfr-1-1",
  "title": "La divisibilité",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس 1-1 «La divisibilité» (صفحات ١-٢). العدد يقبل القسمة على عدد آخر لو خارج القسمة عدد صحيح والباقي صفر. قواعد سريعة: على ٢ لو زوجي · على ٥ لو انتهى بـ٠ أو ٥ · على ١٠ لو انتهى بـ٠ · على ٣ لو مجموع أرقامه يقبل القسمة على ٣ · على ٤ لو آخر رقمين يقبلان القسمة على ٤ · على ٦ لو قبل القسمة على ٢ و٣ معًا. والأعداد اللي في الدرس: 101 · 100 · 120 · 225 · 102 · 21.",
  "sections": [
    {
      "icon": "🧩",
      "h": "صفحة ١ — ACCÉS",
      "html": "<p>الأعداد: 101 · 100 · 120 · 225 · 102 · 21 — الزوجي والفردي والقسمة على ٢.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ١ — La divisibilité",
      "html": "<p>جدول القسمة على ٢ · ٣ · ٤ · ٥ · ٦ · ١٠ لكل عدد من الأعداد الستة.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٢ — Attitudes de la divisibilité",
      "html": "<p>٧٢٠ ساعة ÷ ٦ أشخاص = ١٢٠ · ٢٥٤ تلميذ ÷ ٥ أتوبيسات ← باقي ٤ · ١ ٢٥٠ سهم ÷ ١٠ فروع = ١٢٥.</p>"
    }
  ],
  "terms": [
    {
      "w": "la divisibilité",
      "m": "القسمة بدون باقٍ"
    },
    {
      "w": "divisible par",
      "m": "يقبل القسمة على"
    },
    {
      "w": "le quotient",
      "m": "خارج القسمة"
    },
    {
      "w": "le reste",
      "m": "الباقي"
    },
    {
      "w": "pair",
      "m": "زوجي"
    },
    {
      "w": "impair",
      "m": "فردي"
    }
  ],
  "levels": [
    {
      "title": "Page 1 — Les règles de divisibilité",
      "questions": [
        {
          "q": "Un nombre est divisible par un autre quand ...",
          "a": "le quotient est un nombre entier et le reste est zéro",
          "o": [
            "le reste est 1",
            "le quotient est un nombre décimal",
            "le nombre est grand",
            "le quotient est un nombre entier et le reste est zéro"
          ],
          "e": "خارج القسمة صحيح والباقي صفر.",
          "d": 1
        },
        {
          "q": "Un nombre est divisible par 2 quand ...",
          "a": "il est pair",
          "o": [
            "il est pair",
            "il est impair",
            "la somme de ses chiffres est 3",
            "il finit par 5"
          ],
          "e": "على ٢ لو زوجي.",
          "d": 1
        },
        {
          "q": "Un nombre est divisible par 5 quand ...",
          "a": "il se termine par 0 ou 5",
          "o": [
            "la somme de ses chiffres est 5",
            "il est pair",
            "il se termine par 0 ou 5",
            "il se termine par 2"
          ],
          "e": "على ٥ لو انتهى بـ٠ أو ٥.",
          "d": 1
        },
        {
          "q": "Un nombre est divisible par 10 quand ...",
          "a": "il se termine par 0",
          "o": [
            "il se termine par 5",
            "il se termine par 0",
            "il est impair",
            "il se termine par 1"
          ],
          "e": "على ١٠ لو انتهى بـ٠.",
          "d": 1
        },
        {
          "q": "Un nombre est divisible par 6 quand ...",
          "a": "il est divisible par 2 et par 3",
          "o": [
            "il est divisible par 5",
            "il est impair",
            "il est divisible par 2 seulement",
            "il est divisible par 2 et par 3"
          ],
          "e": "على ٦ لو قبل القسمة على ٢ و٣.",
          "d": 1
        }
      ]
    },
    {
      "title": "Divisibilité — série 1",
      "questions": [
        {
          "q": "Quel est le reste de la division de 101 par 2 ?",
          "a": "1",
          "o": [
            "1",
            "3",
            "2",
            "0"
          ],
          "e": "القسمة: ١٠١ ÷ ٢ = ٥٠ والباقي ١.",
          "d": 1
        },
        {
          "q": "Quel est le reste de la division de 101 par 3 ?",
          "a": "2",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "القسمة: ١٠١ ÷ ٣ = ٣٣ والباقي ٢.",
          "d": 1
        },
        {
          "q": "Quel est le reste de la division de 101 par 4 ?",
          "a": "1",
          "o": [
            "0",
            "3",
            "1",
            "2"
          ],
          "e": "القسمة: ١٠١ ÷ ٤ = ٢٥ والباقي ١.",
          "d": 1
        },
        {
          "q": "Quel est le reste de la division de 101 par 5 ?",
          "a": "1",
          "o": [
            "0",
            "2",
            "3",
            "1"
          ],
          "e": "القسمة: ١٠١ ÷ ٥ = ٢٠ والباقي ١.",
          "d": 1
        },
        {
          "q": "Quel est le reste de la division de 101 par 6 ?",
          "a": "5",
          "o": [
            "5",
            "0",
            "1",
            "2"
          ],
          "e": "القسمة: ١٠١ ÷ ٦ = ١٦ والباقي ٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Divisibilité — série 2",
      "questions": [
        {
          "q": "Quel est le reste de la division de 101 par 10 ?",
          "a": "1",
          "o": [
            "2",
            "1",
            "0",
            "3"
          ],
          "e": "القسمة: ١٠١ ÷ ١٠ = ١٠ والباقي ١.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 100 par 2 ?",
          "a": "0",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "القسمة: ١٠٠ ÷ ٢ = ٥٠ والباقي ٠.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 100 par 3 ?",
          "a": "1",
          "o": [
            "1",
            "3",
            "0",
            "2"
          ],
          "e": "القسمة: ١٠٠ ÷ ٣ = ٣٣ والباقي ١.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 100 par 4 ?",
          "a": "0",
          "o": [
            "3",
            "2",
            "1",
            "0"
          ],
          "e": "القسمة: ١٠٠ ÷ ٤ = ٢٥ والباقي ٠.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 100 par 5 ?",
          "a": "0",
          "o": [
            "0",
            "2",
            "3",
            "1"
          ],
          "e": "القسمة: ١٠٠ ÷ ٥ = ٢٠ والباقي ٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Divisibilité — série 3",
      "questions": [
        {
          "q": "Quel est le reste de la division de 100 par 6 ?",
          "a": "4",
          "o": [
            "2",
            "1",
            "4",
            "0"
          ],
          "e": "القسمة: ١٠٠ ÷ ٦ = ١٦ والباقي ٤.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 100 par 10 ?",
          "a": "0",
          "o": [
            "1",
            "2",
            "0",
            "3"
          ],
          "e": "القسمة: ١٠٠ ÷ ١٠ = ١٠ والباقي ٠.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 120 par 2 ?",
          "a": "0",
          "o": [
            "3",
            "0",
            "1",
            "2"
          ],
          "e": "القسمة: ١٢٠ ÷ ٢ = ٦٠ والباقي ٠.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 120 par 3 ?",
          "a": "0",
          "o": [
            "1",
            "3",
            "2",
            "0"
          ],
          "e": "القسمة: ١٢٠ ÷ ٣ = ٤٠ والباقي ٠.",
          "d": 2
        },
        {
          "q": "Quel est le reste de la division de 120 par 4 ?",
          "a": "0",
          "o": [
            "0",
            "3",
            "1",
            "2"
          ],
          "e": "القسمة: ١٢٠ ÷ ٤ = ٣٠ والباقي ٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Divisibilité — série 4",
      "questions": [
        {
          "q": "Quel est le reste de la division de 120 par 5 ?",
          "a": "0",
          "o": [
            "2",
            "0",
            "1",
            "3"
          ],
          "e": "القسمة: ١٢٠ ÷ ٥ = ٢٤ والباقي ٠.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 120 par 6 ?",
          "a": "0",
          "o": [
            "3",
            "2",
            "0",
            "1"
          ],
          "e": "القسمة: ١٢٠ ÷ ٦ = ٢٠ والباقي ٠.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 120 par 10 ?",
          "a": "0",
          "o": [
            "0",
            "3",
            "2",
            "1"
          ],
          "e": "القسمة: ١٢٠ ÷ ١٠ = ١٢ والباقي ٠.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 225 par 2 ?",
          "a": "1",
          "o": [
            "0",
            "1",
            "2",
            "3"
          ],
          "e": "القسمة: ٢٢٥ ÷ ٢ = ١١٢ والباقي ١.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 225 par 3 ?",
          "a": "0",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "e": "القسمة: ٢٢٥ ÷ ٣ = ٧٥ والباقي ٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Divisibilité — série 5",
      "questions": [
        {
          "q": "Quel est le reste de la division de 225 par 4 ?",
          "a": "1",
          "o": [
            "3",
            "2",
            "1",
            "0"
          ],
          "e": "القسمة: ٢٢٥ ÷ ٤ = ٥٦ والباقي ١.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 225 par 5 ?",
          "a": "0",
          "o": [
            "1",
            "3",
            "0",
            "2"
          ],
          "e": "القسمة: ٢٢٥ ÷ ٥ = ٤٥ والباقي ٠.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 225 par 6 ?",
          "a": "3",
          "o": [
            "1",
            "2",
            "3",
            "0"
          ],
          "e": "القسمة: ٢٢٥ ÷ ٦ = ٣٧ والباقي ٣.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 225 par 10 ?",
          "a": "5",
          "o": [
            "5",
            "1",
            "2",
            "0"
          ],
          "e": "القسمة: ٢٢٥ ÷ ١٠ = ٢٢ والباقي ٥.",
          "d": 3
        },
        {
          "q": "Quel est le reste de la division de 102 par 2 ?",
          "a": "0",
          "o": [
            "0",
            "2",
            "1",
            "3"
          ],
          "e": "القسمة: ١٠٢ ÷ ٢ = ٥١ والباقي ٠.",
          "d": 3
        }
      ]
    },
    {
      "title": "Divisibilité — série 6",
      "questions": [
        {
          "q": "Quel est le reste de la division de 102 par 3 ?",
          "a": "0",
          "o": [
            "1",
            "3",
            "0",
            "2"
          ],
          "e": "القسمة: ١٠٢ ÷ ٣ = ٣٤ والباقي ٠.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 102 par 4 ?",
          "a": "2",
          "o": [
            "0",
            "1",
            "3",
            "2"
          ],
          "e": "القسمة: ١٠٢ ÷ ٤ = ٢٥ والباقي ٢.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 102 par 5 ?",
          "a": "2",
          "o": [
            "0",
            "2",
            "1",
            "3"
          ],
          "e": "القسمة: ١٠٢ ÷ ٥ = ٢٠ والباقي ٢.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 102 par 6 ?",
          "a": "0",
          "o": [
            "1",
            "0",
            "3",
            "2"
          ],
          "e": "القسمة: ١٠٢ ÷ ٦ = ١٧ والباقي ٠.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 102 par 10 ?",
          "a": "2",
          "o": [
            "0",
            "1",
            "3",
            "2"
          ],
          "e": "القسمة: ١٠٢ ÷ ١٠ = ١٠ والباقي ٢.",
          "d": 4
        }
      ]
    },
    {
      "title": "Divisibilité — série 7",
      "questions": [
        {
          "q": "Quel est le reste de la division de 21 par 2 ?",
          "a": "1",
          "o": [
            "3",
            "2",
            "0",
            "1"
          ],
          "e": "القسمة: ٢١ ÷ ٢ = ١٠ والباقي ١.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 21 par 3 ?",
          "a": "0",
          "o": [
            "0",
            "1",
            "3",
            "2"
          ],
          "e": "القسمة: ٢١ ÷ ٣ = ٧ والباقي ٠.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 21 par 4 ?",
          "a": "1",
          "o": [
            "2",
            "3",
            "1",
            "0"
          ],
          "e": "القسمة: ٢١ ÷ ٤ = ٥ والباقي ١.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 21 par 5 ?",
          "a": "1",
          "o": [
            "2",
            "1",
            "3",
            "0"
          ],
          "e": "القسمة: ٢١ ÷ ٥ = ٤ والباقي ١.",
          "d": 4
        },
        {
          "q": "Quel est le reste de la division de 21 par 6 ?",
          "a": "3",
          "o": [
            "0",
            "3",
            "1",
            "2"
          ],
          "e": "القسمة: ٢١ ÷ ٦ = ٣ والباقي ٣.",
          "d": 4
        }
      ]
    },
    {
      "title": "Divisibilité — série 8",
      "questions": [
        {
          "q": "Quel est le reste de la division de 21 par 10 ?",
          "a": "1",
          "o": [
            "2",
            "1",
            "0",
            "3"
          ],
          "e": "القسمة: ٢١ ÷ ١٠ = ٢ والباقي ١.",
          "d": 5
        },
        {
          "q": "Parmi 101 ; 100 ; 120 ; 225 ; 102 ; 21, combien y a-t-il de nombres pairs ?",
          "a": "3",
          "o": [
            "3",
            "4",
            "1",
            "2"
          ],
          "e": "١٠٠ · ١٢٠ · ١٠٢ ← ٣ أعداد.",
          "d": 5
        },
        {
          "q": "Parmi ces nombres, combien sont divisibles par 3 ?",
          "a": "4",
          "o": [
            "2",
            "3",
            "5",
            "4"
          ],
          "e": "٢١ · ١٠٢ · ١٢٠ · ٢٢٥ ← ٤ أعداد.",
          "d": 5
        },
        {
          "q": "Parmi ces nombres, combien sont divisibles par 4 ?",
          "a": "2",
          "o": [
            "4",
            "3",
            "2",
            "1"
          ],
          "e": "١٠٠ · ١٢٠ فقط.",
          "d": 5
        },
        {
          "q": "Parmi ces nombres, combien sont divisibles par 5 ?",
          "a": "3",
          "o": [
            "4",
            "3",
            "1",
            "2"
          ],
          "e": "١٠٠ · ١٢٠ · ٢٢٥.",
          "d": 5
        }
      ]
    },
    {
      "title": "Divisibilité — série 9",
      "questions": [
        {
          "q": "Parmi ces nombres, combien sont divisibles par 6 ?",
          "a": "2",
          "o": [
            "1",
            "4",
            "3",
            "2"
          ],
          "e": "١٠٢ · ١٢٠.",
          "d": 5
        },
        {
          "q": "Parmi ces nombres, combien sont divisibles par 10 ?",
          "a": "2",
          "o": [
            "3",
            "2",
            "4",
            "1"
          ],
          "e": "١٠٠ · ١٢٠.",
          "d": 5
        },
        {
          "q": "720 ÷ 6 = ?  (p.2 a)",
          "a": "120",
          "o": [
            "122",
            "119",
            "120",
            "121"
          ],
          "e": "٧٢٠ ÷ ٦ = ١٢٠ ساعة لكل شخص.",
          "d": 5
        },
        {
          "q": "254 ÷ 5 : quel est le quotient entier ?  (p.2 b)",
          "a": "50",
          "o": [
            "52",
            "49",
            "51",
            "50"
          ],
          "e": "٢٥٤ ÷ ٥ = ٥٠ والباقي ٤.",
          "d": 5
        },
        {
          "q": "254 ÷ 5 : quel est le reste ?  (p.2 b)",
          "a": "4",
          "o": [
            "4",
            "6",
            "5",
            "3"
          ],
          "e": "الباقي ٤ تلاميذ، فمش بيتقسموا بالتساوي.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-1-2",
  "title": "Factoriser un nombre en ses facteurs premiers",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس 1-2 «Factoriser un nombre en ses facteurs premiers» (صفحات ٣-٤). التحليل لعوامل أولية: بنكتب العدد كحاصل ضرب أعداد أولية، وبنستخدم شجرة العوامل. ٤٠ = ٢×٢×٢×٥ · ١٢ = ٢×٢×٣ · ١٨ = ٢×٣×٣ · ٤٢ = ٢×٣×٧ · ٣٠ = ٢×٣×٥ · ٣٣ = ٣×١١. ومخطط ڤِن بيوضّح العوامل المشتركة: منها بنطلع الـ P.G.C.D (المشترك) والـ P.P.C.M (حاصل ضرب كل العوامل).",
  "sections": [
    {
      "icon": "🧩",
      "h": "صفحة ٣ — ACCÉS",
      "html": "<p>شجرة عوامل ٤٠: ٤×١٠ ← ٢×٢ و٢×٥ ← ٤٠ = ٢×٢×٢×٥.</p>"
    },
    {
      "icon": "🔵",
      "h": "صفحة ٣ — Diagrammes de Venn",
      "html": "<p>عوامل ٤٢: ٢ · ٣ · ٧ — عوامل ٣٠: ٢ · ٣ · ٥ — المشترك ٢ و٣ — وعوامل ٣٣: ٣ · ١١.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٤ — 12 et 18",
      "html": "<p>١٢ = ٢×٢×٣ · ١٨ = ٢×٣×٣ · P.G.C.D = ٦ · P.P.C.M = ٣٦.</p>"
    },
    {
      "icon": "🔗",
      "h": "صفحة ٤ — Relativement premiers",
      "html": "<p>عددان أوليان فيما بينهما (زي ٤ و٩) القاسم المشترك الوحيد بينهم ١.</p>"
    }
  ],
  "terms": [
    {
      "w": "un facteur premier",
      "m": "عامل أولي"
    },
    {
      "w": "la factorisation première",
      "m": "التحليل لعوامل أولية"
    },
    {
      "w": "un arbre factoriel",
      "m": "شجرة العوامل"
    },
    {
      "w": "relativement premiers",
      "m": "أوليان فيما بينهما"
    },
    {
      "w": "le P.G.C.D",
      "m": "القاسم المشترك الأكبر"
    },
    {
      "w": "le P.P.C.M",
      "m": "المضاعف المشترك الأصغر"
    }
  ],
  "levels": [
    {
      "title": "Pages 3-4 — Factorisation première",
      "questions": [
        {
          "q": "Un facteur premier est un nombre ...",
          "a": "qui n'a que deux diviseurs : 1 et lui-même",
          "o": [
            "pair",
            "qui n'a que deux diviseurs : 1 et lui-même",
            "qui se termine par 0",
            "plus grand que 10"
          ],
          "e": "العامل الأولي له قاسمان فقط: ١ ونفسه.",
          "d": 1
        },
        {
          "q": "La factorisation première de 40 est ...",
          "a": "2 × 2 × 2 × 5",
          "o": [
            "2 × 2 × 2 × 5",
            "2 × 20",
            "5 × 8",
            "4 × 10"
          ],
          "e": "٤٠ = ٢×٢×٢×٥.",
          "d": 1
        },
        {
          "q": "Deux nombres relativement premiers ont comme seul diviseur commun ...",
          "a": "1",
          "o": [
            "1",
            "0",
            "2",
            "10"
          ],
          "e": "القاسم المشترك الوحيد ١.",
          "d": 1
        },
        {
          "q": "Dans un diagramme de Venn, les facteurs premiers communs se placent ...",
          "a": "dans le chevauchement des deux cercles",
          "o": [
            "dans le cercle de gauche seulement",
            "dans le chevauchement des deux cercles",
            "dans le cercle de droite seulement",
            "en dehors des cercles"
          ],
          "e": "المشترك في التقاطع.",
          "d": 1
        },
        {
          "q": "Le P.G.C.D de deux nombres se lit dans le diagramme de Venn comme ...",
          "a": "le produit des facteurs premiers communs",
          "o": [
            "le produit des facteurs premiers communs",
            "le produit de tous les facteurs",
            "la somme des facteurs",
            "le plus grand facteur"
          ],
          "e": "P.G.C.D = حاصل ضرب العوامل المشتركة.",
          "d": 1
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 1",
      "questions": [
        {
          "q": "Quelle est la factorisation première de 40 ?  (p.3 ACCÉS)",
          "a": "2 × 2 × 2 × 5",
          "o": [
            "4 × 10",
            "2 × 20",
            "2 × 2 × 2 × 5",
            "5 × 8"
          ],
          "e": "٤٠ = ٢ × ٢ × ٢ × ٥.",
          "d": 1
        },
        {
          "q": "Quelle est la factorisation première de 12 ?  (p.4)",
          "a": "2 × 2 × 3",
          "o": [
            "2 × 2 × 2",
            "2 × 6",
            "2 × 2 × 3",
            "3 × 4"
          ],
          "e": "١٢ = ٢ × ٢ × ٣.",
          "d": 1
        },
        {
          "q": "Quelle est la factorisation première de 18 ?  (p.4)",
          "a": "2 × 3 × 3",
          "o": [
            "2 × 9",
            "2 × 2 × 3",
            "2 × 3 × 3",
            "3 × 6"
          ],
          "e": "١٨ = ٢ × ٣ × ٣.",
          "d": 1
        },
        {
          "q": "Quelle est la factorisation première de 42 ?  (p.3)",
          "a": "2 × 3 × 7",
          "o": [
            "3 × 3 × 7",
            "6 × 7",
            "2 × 21",
            "2 × 3 × 7"
          ],
          "e": "٤٢ = ٢ × ٣ × ٧.",
          "d": 1
        },
        {
          "q": "Quelle est la factorisation première de 30 ?  (p.3)",
          "a": "2 × 3 × 5",
          "o": [
            "2 × 3 × 5",
            "2 × 5 × 5",
            "2 × 15",
            "3 × 10"
          ],
          "e": "٣٠ = ٢ × ٣ × ٥.",
          "d": 1
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 2",
      "questions": [
        {
          "q": "Quelle est la factorisation première de 33 ?  (p.3)",
          "a": "3 × 11",
          "o": [
            "2 × 16",
            "11 × 11",
            "3 × 11",
            "3 × 10"
          ],
          "e": "٣٣ = ٣ × ١١.",
          "d": 2
        },
        {
          "q": "Combien de facteurs premiers (avec répétition) dans la factorisation de 40 ?",
          "a": "4",
          "o": [
            "6",
            "5",
            "4",
            "3"
          ],
          "e": "٤٠ له ٤ عوامل أولية.",
          "d": 2
        },
        {
          "q": "Combien de facteurs premiers (avec répétition) dans la factorisation de 12 ?",
          "a": "3",
          "o": [
            "2",
            "5",
            "4",
            "3"
          ],
          "e": "١٢ له ٣ عوامل أولية.",
          "d": 2
        },
        {
          "q": "Combien de facteurs premiers (avec répétition) dans la factorisation de 18 ?",
          "a": "3",
          "o": [
            "3",
            "4",
            "5",
            "2"
          ],
          "e": "١٨ له ٣ عوامل أولية.",
          "d": 2
        },
        {
          "q": "Combien de facteurs premiers (avec répétition) dans la factorisation de 42 ?",
          "a": "3",
          "o": [
            "5",
            "2",
            "4",
            "3"
          ],
          "e": "٤٢ له ٣ عوامل أولية.",
          "d": 2
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 3",
      "questions": [
        {
          "q": "Combien de facteurs premiers (avec répétition) dans la factorisation de 30 ?",
          "a": "3",
          "o": [
            "5",
            "4",
            "2",
            "3"
          ],
          "e": "٣٠ له ٣ عوامل أولية.",
          "d": 2
        },
        {
          "q": "Combien de facteurs premiers (avec répétition) dans la factorisation de 33 ?",
          "a": "2",
          "o": [
            "2",
            "3",
            "4",
            "1"
          ],
          "e": "٣٣ له ٢ عوامل أولية.",
          "d": 2
        },
        {
          "q": "2 × 2 × 2 × 5 = ?  (produit des facteurs premiers)",
          "a": "40",
          "o": [
            "39",
            "41",
            "42",
            "40"
          ],
          "e": "٢ × ٢ × ٢ × ٥ = ٤٠.",
          "d": 2
        },
        {
          "q": "2 × 2 × 3 = ?  (produit des facteurs premiers)",
          "a": "12",
          "o": [
            "13",
            "12",
            "11",
            "14"
          ],
          "e": "٢ × ٢ × ٣ = ١٢.",
          "d": 2
        },
        {
          "q": "2 × 3 × 3 = ?  (produit des facteurs premiers)",
          "a": "18",
          "o": [
            "20",
            "17",
            "18",
            "19"
          ],
          "e": "٢ × ٣ × ٣ = ١٨.",
          "d": 2
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 4",
      "questions": [
        {
          "q": "2 × 3 × 7 = ?  (produit des facteurs premiers)",
          "a": "42",
          "o": [
            "42",
            "44",
            "43",
            "41"
          ],
          "e": "٢ × ٣ × ٧ = ٤٢.",
          "d": 3
        },
        {
          "q": "2 × 3 × 5 = ?  (produit des facteurs premiers)",
          "a": "30",
          "o": [
            "32",
            "31",
            "30",
            "29"
          ],
          "e": "٢ × ٣ × ٥ = ٣٠.",
          "d": 3
        },
        {
          "q": "3 × 11 = ?  (produit des facteurs premiers)",
          "a": "33",
          "o": [
            "34",
            "32",
            "33",
            "35"
          ],
          "e": "٣ × ١١ = ٣٣.",
          "d": 3
        },
        {
          "q": "Quel est le P.G.C.D de 12 et 18 ?  (p.4)",
          "a": "6",
          "o": [
            "7",
            "6",
            "5",
            "8"
          ],
          "e": "العوامل المشتركة ٢ و٣ ← ٦.",
          "d": 3
        },
        {
          "q": "Quel est le P.P.C.M de 12 et 18 ?  (p.4)",
          "a": "36",
          "o": [
            "38",
            "36",
            "35",
            "37"
          ],
          "e": "P.P.C.M = ٢×٢×٣×٣ = ٣٦.",
          "d": 3
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 5",
      "questions": [
        {
          "q": "Quel est le P.G.C.D de 42 et 30 ?  (p.3)",
          "a": "6",
          "o": [
            "5",
            "8",
            "7",
            "6"
          ],
          "e": "المشترك ٢ و٣ ← ٦.",
          "d": 3
        },
        {
          "q": "Quel est le P.P.C.M de 42 et 30 ?  (p.3)",
          "a": "210",
          "o": [
            "209",
            "211",
            "210",
            "212"
          ],
          "e": "٢×٣×٧×٥ = ٢١٠.",
          "d": 3
        },
        {
          "q": "Quel est le P.G.C.D de 4 et 9 ?  (p.4)",
          "a": "1",
          "o": [
            "1",
            "3",
            "4",
            "2"
          ],
          "e": "٤ و٩ أوليان فيما بينهما ← ١.",
          "d": 3
        },
        {
          "q": "Quel est le P.P.C.M de 4 et 9 ?  (p.4)",
          "a": "36",
          "o": [
            "35",
            "38",
            "37",
            "36"
          ],
          "e": "٤×٩ = ٣٦.",
          "d": 3
        },
        {
          "q": "Quels facteurs premiers sont communs à 42 et à 30 ?  (p.3)",
          "a": "2 et 3",
          "o": [
            "2 et 7",
            "7 et 5",
            "2 et 3",
            "3 et 5"
          ],
          "e": "المشترك ٢ و٣.",
          "d": 3
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 6",
      "questions": [
        {
          "q": "Quel facteur premier est dans 42 mais pas dans 30 ?  (p.3)",
          "a": "7",
          "o": [
            "3",
            "5",
            "2",
            "7"
          ],
          "e": "٧ موجودة في ٤٢ فقط.",
          "d": 4
        },
        {
          "q": "Quel facteur premier est dans 30 mais pas dans 42 ?  (p.3)",
          "a": "5",
          "o": [
            "5",
            "7",
            "2",
            "3"
          ],
          "e": "٥ موجودة في ٣٠ فقط.",
          "d": 4
        },
        {
          "q": "Les facteurs premiers de 33 sont ...  (p.3)",
          "a": "3 et 11",
          "o": [
            "3 et 7",
            "3 et 11",
            "3 et 5",
            "11 et 2"
          ],
          "e": "٣٣ = ٣×١١.",
          "d": 4
        },
        {
          "q": "Parmi ces nombres, lequel est premier ?",
          "a": "11",
          "o": [
            "11",
            "40",
            "21",
            "33"
          ],
          "e": "١١ أولي، والباقي مركب.",
          "d": 4
        },
        {
          "q": "Parmi ces nombres, lequel n'est pas premier ?",
          "a": "21",
          "o": [
            "7",
            "5",
            "3",
            "21"
          ],
          "e": "٢١ = ٣×٧، فمركب.",
          "d": 4
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 7",
      "questions": [
        {
          "q": "40 ÷ 2 ÷ 2 ÷ 2 ÷ 5 = ?  (vérification de la factorisation de 40)",
          "a": "1",
          "o": [
            "1",
            "3",
            "2",
            "4"
          ],
          "e": "لو قسمنا على كل عامل نوصل لـ١.",
          "d": 4
        },
        {
          "q": "Dans la factorisation de 40, combien de fois le facteur 2 ?",
          "a": "3",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "e": "٢×٢×٢×٥ ← ثلاث مرات.",
          "d": 4
        },
        {
          "q": "Dans la factorisation de 18, combien de fois le facteur 3 ?",
          "a": "2",
          "o": [
            "2",
            "4",
            "3",
            "1"
          ],
          "e": "٢×٣×٣ ← مرتين.",
          "d": 4
        },
        {
          "q": "Dans la factorisation de 42, combien de fois le facteur 2 ?",
          "a": "1",
          "o": [
            "4",
            "1",
            "3",
            "2"
          ],
          "e": "٢×٣×٧ ← مرة واحدة.",
          "d": 4
        },
        {
          "q": "Dans la factorisation de 30, combien de fois le facteur 5 ?",
          "a": "1",
          "o": [
            "3",
            "1",
            "4",
            "2"
          ],
          "e": "٢×٣×٥ ← مرة واحدة.",
          "d": 4
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 8",
      "questions": [
        {
          "q": "Quel est le plus grand facteur premier de 33 ?",
          "a": "11",
          "o": [
            "3",
            "1",
            "11",
            "33"
          ],
          "e": "٣٣ = ٣×١١ ← ١١.",
          "d": 5
        },
        {
          "q": "Quel est le plus grand facteur premier de 42 ?",
          "a": "7",
          "o": [
            "2",
            "7",
            "42",
            "3"
          ],
          "e": "٤٢ = ٢×٣×٧ ← ٧.",
          "d": 5
        },
        {
          "q": "Quel est le plus grand facteur premier de 30 ?",
          "a": "5",
          "o": [
            "2",
            "5",
            "30",
            "3"
          ],
          "e": "٣٠ = ٢×٣×٥ ← ٥.",
          "d": 5
        },
        {
          "q": "Quels facteurs premiers sont communs à 12 et à 18 ?",
          "a": "2 et 3",
          "o": [
            "3 et 3",
            "2 et 18",
            "2 et 3",
            "2 et 2"
          ],
          "e": "١٢ = ٢×٢×٣ · ١٨ = ٢×٣×٣ ← المشترك ٢ و٣.",
          "d": 5
        },
        {
          "q": "Le P.G.C.D de 12 et 18 est le produit de quels facteurs communs ?",
          "a": "2 × 3",
          "o": [
            "2 × 3",
            "2 × 2 × 3",
            "3 × 3",
            "2 × 2"
          ],
          "e": "P.G.C.D = ٢×٣ = ٦.",
          "d": 5
        }
      ]
    },
    {
      "title": "Facteurs premiers — série 9",
      "questions": [
        {
          "q": "Dans le P.P.C.M de 12 et 18, combien de facteurs premiers au total ?",
          "a": "4",
          "o": [
            "5",
            "6",
            "3",
            "4"
          ],
          "e": "٢×٢×٣×٣ ← أربعة عوامل.",
          "d": 5
        },
        {
          "q": "Combien de diviseurs a le nombre 11 ?",
          "a": "2",
          "o": [
            "1",
            "2",
            "3",
            "4"
          ],
          "e": "١ و١١ فقط، فهو أولي.",
          "d": 5
        },
        {
          "q": "Combien de diviseurs a le nombre 7 ?",
          "a": "2",
          "o": [
            "3",
            "4",
            "1",
            "2"
          ],
          "e": "١ و٧ فقط.",
          "d": 5
        },
        {
          "q": "Quels facteurs premiers sont communs à 33 et à 42 ?",
          "a": "3",
          "o": [
            "7",
            "3",
            "11",
            "2"
          ],
          "e": "٣٣ = ٣×١١ · ٤٢ = ٢×٣×٧ ← المشترك ٣.",
          "d": 5
        },
        {
          "q": "Quels facteurs premiers sont communs à 33 et à 30 ?",
          "a": "3",
          "o": [
            "5",
            "11",
            "2",
            "3"
          ],
          "e": "٣٣ = ٣×١١ · ٣٠ = ٢×٣×٥ ← المشترك ٣.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-1-3",
  "title": "Écriture d'expressions à l'aide du P.G.C.D",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس 1-3 «Écriture d'expressions à l'aide du P.G.C.D» (صفحات ٥-٧). لو عندنا ١٢ كيس حبوب و٨ علب جبنة وعايزين أكبر عدد من العلب المتماثلة: بنقسم على P.G.C.D(12,8) = ٤، وكل علبة فيها ٣ أكياس و٢ علبة جبنة، فالعدد الكلي = ٤(٣+٢) = ٤×٣ + ٤×٢ = ١٢ + ٨ = ٢٠. وده اسمه «la propriété distributive»: الضرب في مجموع = مجموع الضربين.",
  "sections": [
    {
      "icon": "🧩",
      "h": "صفحة ٦ — Faire des boîtes",
      "html": "<p>١٢ كيس + ٨ علب ← ٤ علب: ٤(٣+٢) = ٤×٣ + ٤×٢ = ٢٠.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ٦ — Propriété distributive",
      "html": "<p>٤(٣+٢) = ٤×٣ + ٤×٢ = ١٢ + ٨.</p>"
    },
    {
      "icon": "🧺",
      "h": "صفحة ٧ — Faire des paniers",
      "html": "<p>٣٦ جبنة + ٤٨ حبوب ← ١٢(٣+٤) = ٨٤ · ٢٠ جبنة + ٤٠ حبوب ← ٢٠(١+٢) = ٦٠.</p>"
    }
  ],
  "terms": [
    {
      "w": "une expression",
      "m": "تعبير رياضي"
    },
    {
      "w": "la propriété distributive",
      "m": "خاصية التوزيع"
    },
    {
      "w": "factoriser",
      "m": "يُخرج عاملًا مشتركًا"
    },
    {
      "w": "une boîte",
      "m": "علبة"
    },
    {
      "w": "un panier",
      "m": "سلة"
    },
    {
      "w": "le plus grand nombre",
      "m": "أكبر عدد"
    }
  ],
  "levels": [
    {
      "title": "Pages 5-7 — Le P.G.C.D dans une expression",
      "questions": [
        {
          "q": "La propriété distributive dit que multiplier un nombre par une somme ...",
          "a": "équivaut à multiplier ce nombre par chaque terme puis à ajouter les produits",
          "o": [
            "équivaut à additionner le nombre aux termes",
            "donne toujours 1",
            "ne marche qu'avec 10",
            "équivaut à multiplier ce nombre par chaque terme puis à ajouter les produits"
          ],
          "e": "الضرب في مجموع = مجموع الضربين.",
          "d": 1
        },
        {
          "q": "4 (3 + 2) est égal à ...",
          "a": "4 × 3 + 4 × 2",
          "o": [
            "4 + (3 × 2)",
            "4 × 3 × 2",
            "4 + 3 + 2",
            "4 × 3 + 4 × 2"
          ],
          "e": "خاصية التوزيع.",
          "d": 1
        },
        {
          "q": "Pour faire des boîtes identiques avec 12 sacs et 8 paquets, on cherche ...",
          "a": "le P.G.C.D de 12 et 8",
          "o": [
            "le P.P.C.M de 12 et 8",
            "la différence 12 − 8",
            "le P.G.C.D de 12 et 8",
            "la somme 12 + 8"
          ],
          "e": "أكبر عدد علب = P.G.C.D.",
          "d": 1
        },
        {
          "q": "Le P.G.C.D de 12 et 8 est ...",
          "a": "4",
          "o": [
            "4",
            "2",
            "8",
            "24"
          ],
          "e": "P.G.C.D(١٢,٨) = ٤.",
          "d": 1
        },
        {
          "q": "4 (3 + 2) = ?",
          "a": "20",
          "o": [
            "14",
            "20",
            "9",
            "24"
          ],
          "e": "٤×٥ = ٢٠.",
          "d": 1
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 1",
      "questions": [
        {
          "q": "Quel est le P.G.C.D de 12 et 8 ?  (p.6)",
          "a": "4",
          "o": [
            "4",
            "6",
            "3",
            "5"
          ],
          "e": "P.G.C.D(١٢,٨) = ٤.",
          "d": 1
        },
        {
          "q": "Quel est le P.G.C.D de 36 et 48 ?  (p.7)",
          "a": "12",
          "o": [
            "13",
            "14",
            "11",
            "12"
          ],
          "e": "P.G.C.D(٣٦,٤٨) = ١٢.",
          "d": 1
        },
        {
          "q": "Quel est le P.G.C.D de 20 et 40 ?  (p.7)",
          "a": "20",
          "o": [
            "22",
            "21",
            "19",
            "20"
          ],
          "e": "P.G.C.D(٢٠,٤٠) = ٢٠.",
          "d": 1
        },
        {
          "q": "4 × 3 = ?  (p.6)",
          "a": "12",
          "o": [
            "11",
            "14",
            "13",
            "12"
          ],
          "e": "٤×٣ = ١٢ كيسًا.",
          "d": 1
        },
        {
          "q": "4 × 2 = ?  (p.6)",
          "a": "8",
          "o": [
            "10",
            "7",
            "9",
            "8"
          ],
          "e": "٤×٢ = ٨ علب.",
          "d": 1
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 2",
      "questions": [
        {
          "q": "12 + 8 = ?  (p.6)",
          "a": "20",
          "o": [
            "21",
            "20",
            "19",
            "22"
          ],
          "e": "١٢+٨ = ٢٠.",
          "d": 2
        },
        {
          "q": "12 × 3 = ?  (p.7)",
          "a": "36",
          "o": [
            "37",
            "36",
            "35",
            "38"
          ],
          "e": "١٢×٣ = ٣٦.",
          "d": 2
        },
        {
          "q": "12 × 4 = ?  (p.7)",
          "a": "48",
          "o": [
            "48",
            "50",
            "49",
            "47"
          ],
          "e": "١٢×٤ = ٤٨.",
          "d": 2
        },
        {
          "q": "36 + 48 = ?  (p.7)",
          "a": "84",
          "o": [
            "83",
            "84",
            "86",
            "85"
          ],
          "e": "٣٦+٤٨ = ٨٤.",
          "d": 2
        },
        {
          "q": "20 × 1 = ?  (p.7)",
          "a": "20",
          "o": [
            "19",
            "22",
            "20",
            "21"
          ],
          "e": "٢٠×١ = ٢٠.",
          "d": 2
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 3",
      "questions": [
        {
          "q": "20 × 2 = ?  (p.7)",
          "a": "40",
          "o": [
            "41",
            "42",
            "40",
            "39"
          ],
          "e": "٢٠×٢ = ٤٠.",
          "d": 2
        },
        {
          "q": "10 × 2 = ?  (p.7)",
          "a": "20",
          "o": [
            "22",
            "21",
            "19",
            "20"
          ],
          "e": "١٠×٢ = ٢٠.",
          "d": 2
        },
        {
          "q": "10 × 4 = ?  (p.7)",
          "a": "40",
          "o": [
            "42",
            "39",
            "40",
            "41"
          ],
          "e": "١٠×٤ = ٤٠.",
          "d": 2
        },
        {
          "q": "2 × 6 = ?  (12 partagé en 2 groupes de 6)",
          "a": "12",
          "o": [
            "13",
            "14",
            "11",
            "12"
          ],
          "e": "٢×٦ = ١٢.",
          "d": 2
        },
        {
          "q": "2 × 4 = ?  (8 partagé en 2 groupes de 4)",
          "a": "8",
          "o": [
            "8",
            "10",
            "9",
            "7"
          ],
          "e": "٢×٤ = ٨.",
          "d": 2
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 4",
      "questions": [
        {
          "q": "6 × 6 = ?  (36 partagé en 6 groupes de 6)",
          "a": "36",
          "o": [
            "38",
            "35",
            "36",
            "37"
          ],
          "e": "٦×٦ = ٣٦.",
          "d": 3
        },
        {
          "q": "6 × 8 = ?  (48 partagé en 6 groupes de 8)",
          "a": "48",
          "o": [
            "50",
            "47",
            "48",
            "49"
          ],
          "e": "٦×٨ = ٤٨.",
          "d": 3
        },
        {
          "q": "4 (3 + 2) = ?  (p.6)",
          "a": "20",
          "o": [
            "24",
            "14",
            "9",
            "20"
          ],
          "e": "٤×٥ = ٢٠.",
          "d": 3
        },
        {
          "q": "2 (6 + 4) = ?  (12 et 8 partagés en 2 boîtes)",
          "a": "20",
          "o": [
            "10",
            "12",
            "20",
            "24"
          ],
          "e": "٢×١٠ = ٢٠.",
          "d": 3
        },
        {
          "q": "12 (3 + 4) = ?  (p.7)",
          "a": "84",
          "o": [
            "36",
            "19",
            "48",
            "84"
          ],
          "e": "١٢×٧ = ٨٤.",
          "d": 3
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 5",
      "questions": [
        {
          "q": "6 (6 + 8) = ?  (36 et 48 partagés en 6 paniers)",
          "a": "84",
          "o": [
            "20",
            "84",
            "36",
            "48"
          ],
          "e": "٦×١٤ = ٨٤.",
          "d": 3
        },
        {
          "q": "20 (1 + 2) = ?  (p.7)",
          "a": "60",
          "o": [
            "60",
            "20",
            "23",
            "40"
          ],
          "e": "٢٠×٣ = ٦٠.",
          "d": 3
        },
        {
          "q": "10 (2 + 4) = ?  (p.7)",
          "a": "60",
          "o": [
            "40",
            "60",
            "16",
            "20"
          ],
          "e": "١٠×٦ = ٦٠.",
          "d": 3
        },
        {
          "q": "5 (3 + 2) = ?",
          "a": "25",
          "o": [
            "25",
            "10",
            "30",
            "15"
          ],
          "e": "٥×٥ = ٢٥.",
          "d": 3
        },
        {
          "q": "Combien de boîtes identiques au maximum avec 12 sacs et 8 paquets ?  (p.6)",
          "a": "4",
          "o": [
            "8",
            "4",
            "12",
            "2"
          ],
          "e": "P.G.C.D = ٤ علب.",
          "d": 3
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 6",
      "questions": [
        {
          "q": "Combien de paniers identiques au maximum avec 36 paquets et 48 sacs ?  (p.7)",
          "a": "12",
          "o": [
            "6",
            "12",
            "36",
            "48"
          ],
          "e": "P.G.C.D = ١٢ سلّة.",
          "d": 4
        },
        {
          "q": "Combien de boîtes identiques au maximum avec 20 paquets et 40 sacs ?  (p.7)",
          "a": "20",
          "o": [
            "40",
            "20",
            "2",
            "10"
          ],
          "e": "P.G.C.D = ٢٠ علبة.",
          "d": 4
        },
        {
          "q": "Dans 4 (3 + 2), combien d'articles dans chaque boîte ?",
          "a": "5",
          "o": [
            "5",
            "2",
            "4",
            "3"
          ],
          "e": "٣+٢ = ٥.",
          "d": 4
        },
        {
          "q": "Dans 12 (3 + 4), combien d'articles dans chaque panier ?",
          "a": "7",
          "o": [
            "7",
            "4",
            "3",
            "12"
          ],
          "e": "٣+٤ = ٧.",
          "d": 4
        },
        {
          "q": "Dans 20 (1 + 2), combien d'articles dans chaque boîte ?",
          "a": "3",
          "o": [
            "2",
            "20",
            "3",
            "1"
          ],
          "e": "١+٢ = ٣.",
          "d": 4
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 7",
      "questions": [
        {
          "q": "Est-ce que 10 (2 + 4) et 20 (1 + 2) donnent le même total ?  (p.7)",
          "a": "oui, 60 = 60",
          "o": [
            "non, 60 et 30",
            "oui, 20 = 20",
            "non, 24 et 60",
            "oui, 60 = 60"
          ],
          "e": "الاتنين ٦٠.",
          "d": 4
        },
        {
          "q": "3 + 2 = ?  (p.6, contenu d'une boîte)",
          "a": "5",
          "o": [
            "6",
            "7",
            "5",
            "4"
          ],
          "e": "٣+٢ = ٥.",
          "d": 4
        },
        {
          "q": "4 × 5 = ?  (4 boîtes de 5 articles)",
          "a": "20",
          "o": [
            "21",
            "20",
            "19",
            "22"
          ],
          "e": "٤×٥ = ٢٠.",
          "d": 4
        },
        {
          "q": "1 + 2 = ?  (p.7)",
          "a": "3",
          "o": [
            "2",
            "3",
            "5",
            "4"
          ],
          "e": "١+٢ = ٣.",
          "d": 4
        },
        {
          "q": "20 × 3 = ?  (p.7)",
          "a": "60",
          "o": [
            "59",
            "60",
            "61",
            "62"
          ],
          "e": "٢٠×٣ = ٦٠.",
          "d": 4
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 8",
      "questions": [
        {
          "q": "2 + 4 = ?  (p.7)",
          "a": "6",
          "o": [
            "6",
            "7",
            "5",
            "8"
          ],
          "e": "٢+٤ = ٦.",
          "d": 5
        },
        {
          "q": "10 × 6 = ?  (p.7)",
          "a": "60",
          "o": [
            "61",
            "59",
            "60",
            "62"
          ],
          "e": "١٠×٦ = ٦٠.",
          "d": 5
        },
        {
          "q": "3 + 4 = ?  (p.7)",
          "a": "7",
          "o": [
            "6",
            "8",
            "7",
            "9"
          ],
          "e": "٣+٤ = ٧.",
          "d": 5
        },
        {
          "q": "12 × 7 = ?  (p.7)",
          "a": "84",
          "o": [
            "86",
            "83",
            "85",
            "84"
          ],
          "e": "١٢×٧ = ٨٤.",
          "d": 5
        },
        {
          "q": "6 + 8 = ?  (36 et 48 partagés en 6)",
          "a": "14",
          "o": [
            "13",
            "15",
            "14",
            "16"
          ],
          "e": "٦+٨ = ١٤.",
          "d": 5
        }
      ]
    },
    {
      "title": "Expressions et P.G.C.D — série 9",
      "questions": [
        {
          "q": "6 × 14 = ?  (36 et 48 partagés en 6)",
          "a": "84",
          "o": [
            "86",
            "84",
            "83",
            "85"
          ],
          "e": "٦×١٤ = ٨٤.",
          "d": 5
        },
        {
          "q": "6 + 4 = ?  (12 et 8 partagés en 2)",
          "a": "10",
          "o": [
            "10",
            "9",
            "11",
            "12"
          ],
          "e": "٦+٤ = ١٠.",
          "d": 5
        },
        {
          "q": "2 × 10 = ?  (12 et 8 partagés en 2)",
          "a": "20",
          "o": [
            "20",
            "22",
            "19",
            "21"
          ],
          "e": "٢×١٠ = ٢٠.",
          "d": 5
        },
        {
          "q": "Est-ce que 4 (3 + 2) = 2 (6 + 4) ?",
          "a": "oui, 20 = 20",
          "o": [
            "oui, 20 = 20",
            "non, 20 et 12",
            "non, 9 et 10",
            "oui, 5 = 10"
          ],
          "e": "الاتنين ٢٠.",
          "d": 5
        },
        {
          "q": "Est-ce que 12 (3 + 4) = 6 (6 + 8) ?",
          "a": "oui, 84 = 84",
          "o": [
            "oui, 84 = 84",
            "oui, 7 = 14",
            "non, 7 et 14",
            "non, 84 et 48"
          ],
          "e": "الاتنين ٨٤.",
          "d": 5
        }
      ]
    }
  ]
}
);

registerLesson(
{
  "id": "p6-mfr-1-4",
  "title": "Analyse des multiples les moins communs",
  "lang": "fr",
  "intro": "الوحدة الأولى — الدرس 1-4 «Analyse des multiples les moins communs» (صفحات ٨-١٣). الـ P.P.C.M هو أصغر مضاعف مشترك، وبنستخدمه عشان نوحّد المقامات قبل الجمع أو الطرح. في الكتاب: قطع الفاكهة في كل كيس ٢ · ٤ · ٨ · ١٦، فالمقامات هي دي. مثال: ٣/٤ + ٧/١٢ ← P.P.C.M(4,12) = ١٢ ← ٩/١٢ + ٧/١٢ = ١٦/١٢.",
  "sections": [
    {
      "icon": "🧩",
      "h": "صفحات ٨-٩ — Partitionnement",
      "html": "<p>أكياس الفاكهة: شيريمويا ٢ · كاكي ٤ · موز ٨ · تمر ١٦ قطعة.</p>"
    },
    {
      "icon": "🔢",
      "h": "صفحة ١١ — PCM",
      "html": "<p>P.P.C.M(4,12) = ١٢ · P.P.C.M(5,8) = ٤٠ · P.P.C.M(6,10) = ٣٠ · P.P.C.M(6,9) = ١٨.</p>"
    },
    {
      "icon": "✍️",
      "h": "صفحة ١١ — Compter les fruits",
      "html": "<p>١/٤ + ١/١٢ = ٤/١٢ · ١/٥ + ١/٨ = ١٣/٤٠ · ٧/١٠ + ٥/٦ = ٤٦/٣٠.</p>"
    },
    {
      "icon": "📊",
      "h": "صفحة ١٢ — Partage des dattes",
      "html": "<p>كيس التمر ١٦ قطعة، والمقارنة بين الكسور على ١٦.</p>"
    }
  ],
  "terms": [
    {
      "w": "le P.P.C.M",
      "m": "المضاعف المشترك الأصغر"
    },
    {
      "w": "un dénominateur commun",
      "m": "مقام مشترك"
    },
    {
      "w": "une fraction équivalente",
      "m": "كسر مكافئ"
    },
    {
      "w": "la somme",
      "m": "المجموع"
    },
    {
      "w": "un paquet complet",
      "m": "كيس كامل"
    },
    {
      "w": "des morceaux",
      "m": "قطع"
    }
  ],
  "levels": [
    {
      "title": "Pages 8-13 — P.P.C.M et fractions",
      "questions": [
        {
          "q": "Le P.P.C.M de deux nombres est ...",
          "a": "le plus petit multiple commun aux deux nombres",
          "o": [
            "le plus petit multiple commun aux deux nombres",
            "le produit des deux nombres",
            "le plus grand diviseur commun",
            "la somme des deux nombres"
          ],
          "e": "أصغر مضاعف مشترك.",
          "d": 1
        },
        {
          "q": "Pour additionner deux fractions de dénominateurs différents, on utilise ...",
          "a": "le P.P.C.M des dénominateurs",
          "o": [
            "la somme des dénominateurs",
            "le P.P.C.M des dénominateurs",
            "le produit des numérateurs",
            "le plus grand dénominateur"
          ],
          "e": "بنوحّد المقام بالـ P.P.C.M.",
          "d": 1
        },
        {
          "q": "Le P.P.C.M de 4 et 12 est ...  (p.11)",
          "a": "12",
          "o": [
            "48",
            "4",
            "24",
            "12"
          ],
          "e": "١٢ مضاعف للـ٤.",
          "d": 1
        },
        {
          "q": "Le P.P.C.M de 5 et 8 est ...  (p.11)",
          "a": "40",
          "o": [
            "80",
            "20",
            "40",
            "13"
          ],
          "e": "٥×٨ = ٤٠.",
          "d": 1
        },
        {
          "q": "Dans le paquet de dattes, combien y a-t-il de morceaux ?  (p.12)",
          "a": "16",
          "o": [
            "16",
            "12",
            "8",
            "4"
          ],
          "e": "كيس التمر ١٦ قطعة.",
          "d": 1
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 1",
      "questions": [
        {
          "q": "Quel est le P.P.C.M de 4 et 12 ?",
          "a": "12",
          "o": [
            "48",
            "12",
            "16",
            "13"
          ],
          "e": "P.P.C.M(٤,١٢) = ١٢.",
          "d": 1
        },
        {
          "q": "Quel est le P.P.C.M de 5 et 8 ?",
          "a": "40",
          "o": [
            "9",
            "13",
            "40",
            "80"
          ],
          "e": "P.P.C.M(٥,٨) = ٤٠.",
          "d": 1
        },
        {
          "q": "Quel est le P.P.C.M de 6 et 10 ?",
          "a": "30",
          "o": [
            "60",
            "16",
            "30",
            "11"
          ],
          "e": "P.P.C.M(٦,١٠) = ٣٠.",
          "d": 1
        },
        {
          "q": "Quel est le P.P.C.M de 6 et 9 ?",
          "a": "18",
          "o": [
            "10",
            "15",
            "18",
            "54"
          ],
          "e": "P.P.C.M(٦,٩) = ١٨.",
          "d": 1
        },
        {
          "q": "Quel est le P.P.C.M de 2 et 4 ?",
          "a": "4",
          "o": [
            "5",
            "4",
            "8",
            "6"
          ],
          "e": "P.P.C.M(٢,٤) = ٤.",
          "d": 1
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 2",
      "questions": [
        {
          "q": "Quel est le P.P.C.M de 4 et 8 ?",
          "a": "8",
          "o": [
            "32",
            "12",
            "9",
            "8"
          ],
          "e": "P.P.C.M(٤,٨) = ٨.",
          "d": 2
        },
        {
          "q": "Quel est le P.P.C.M de 8 et 16 ?",
          "a": "16",
          "o": [
            "128",
            "16",
            "17",
            "24"
          ],
          "e": "P.P.C.M(٨,١٦) = ١٦.",
          "d": 2
        },
        {
          "q": "Quel est le P.P.C.M de 2 et 8 ?",
          "a": "8",
          "o": [
            "9",
            "8",
            "16",
            "10"
          ],
          "e": "P.P.C.M(٢,٨) = ٨.",
          "d": 2
        },
        {
          "q": "Quel est le P.P.C.M de 4 et 16 ?",
          "a": "16",
          "o": [
            "64",
            "16",
            "17",
            "20"
          ],
          "e": "P.P.C.M(٤,١٦) = ١٦.",
          "d": 2
        },
        {
          "q": "3/4 + 7/12 = ?  (p.11 — 3/4 = 9/12)",
          "a": "16/12",
          "o": [
            "21/48",
            "16/12",
            "7/16",
            "10/16"
          ],
          "e": "النتيجة ١٦/١٢.",
          "d": 2
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 3",
      "questions": [
        {
          "q": "1/4 + 1/12 = ?  (p.11)",
          "a": "4/12",
          "o": [
            "1/3",
            "2/12",
            "2/16",
            "4/12"
          ],
          "e": "النتيجة ٤/١٢.",
          "d": 2
        },
        {
          "q": "1/5 + 1/8 = ?  (p.11)",
          "a": "13/40",
          "o": [
            "5/40",
            "8/40",
            "2/13",
            "13/40"
          ],
          "e": "النتيجة ١٣/٤٠.",
          "d": 2
        },
        {
          "q": "7/10 + 5/6 = ?  (p.11)",
          "a": "46/30",
          "o": [
            "46/30",
            "12/30",
            "35/30",
            "12/16"
          ],
          "e": "النتيجة ٤٦/٣٠.",
          "d": 2
        },
        {
          "q": "3/4 + 2/4 = ?  (p.9 — paquets de kakis)",
          "a": "5/4",
          "o": [
            "1/4",
            "6/8",
            "5/4",
            "5/8"
          ],
          "e": "النتيجة ٥/٤.",
          "d": 2
        },
        {
          "q": "1/4 + 2/4 = ?  (p.9 — paquets de kakis)",
          "a": "3/4",
          "o": [
            "3/4",
            "3/8",
            "1/2",
            "2/8"
          ],
          "e": "النتيجة ٣/٤.",
          "d": 2
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 4",
      "questions": [
        {
          "q": "3/8 + 2/8 = ?  (p.10 — paquets de bananes)",
          "a": "5/8",
          "o": [
            "5/16",
            "5/8",
            "1/8",
            "6/8"
          ],
          "e": "النتيجة ٥/٨.",
          "d": 3
        },
        {
          "q": "5/8 + 2/8 = ?  (p.10 — paquets de bananes)",
          "a": "7/8",
          "o": [
            "7/16",
            "1/8",
            "3/8",
            "7/8"
          ],
          "e": "النتيجة ٧/٨.",
          "d": 3
        },
        {
          "q": "7/8 − 5/8 = ?  (p.10 — paquets de bananes)",
          "a": "2/8",
          "o": [
            "2/8",
            "1/8",
            "2/16",
            "12/8"
          ],
          "e": "النتيجة ٢/٨.",
          "d": 3
        },
        {
          "q": "1/4 + 3/4 = ?  (paquet complet de kakis)",
          "a": "1",
          "o": [
            "3/8",
            "4/8",
            "1",
            "2/4"
          ],
          "e": "النتيجة ١.",
          "d": 3
        },
        {
          "q": "1/2 + 1/4 = ?  (paquet complet)",
          "a": "3/4",
          "o": [
            "2/6",
            "2/4",
            "3/4",
            "1/6"
          ],
          "e": "النتيجة ٣/٤.",
          "d": 3
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 5",
      "questions": [
        {
          "q": "3/4 = ?/12",
          "a": "9/12",
          "o": [
            "3/12",
            "9/12",
            "4/12",
            "12/12"
          ],
          "e": "٣/٤ = ٩/١٢.",
          "d": 3
        },
        {
          "q": "1/4 = ?/12",
          "a": "3/12",
          "o": [
            "1/12",
            "4/12",
            "3/12",
            "6/12"
          ],
          "e": "١/٤ = ٣/١٢.",
          "d": 3
        },
        {
          "q": "2/4 = ?/12",
          "a": "6/12",
          "o": [
            "4/12",
            "8/12",
            "2/12",
            "6/12"
          ],
          "e": "٢/٤ = ٦/١٢.",
          "d": 3
        },
        {
          "q": "3/8 = ?/16",
          "a": "6/16",
          "o": [
            "8/16",
            "5/16",
            "6/16",
            "3/16"
          ],
          "e": "٣/٨ = ٦/١٦.",
          "d": 3
        },
        {
          "q": "1/2 = ?/16",
          "a": "8/16",
          "o": [
            "4/16",
            "16/16",
            "8/16",
            "2/16"
          ],
          "e": "١/٢ = ٨/١٦.",
          "d": 3
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 6",
      "questions": [
        {
          "q": "1/4 = ?/16",
          "a": "4/16",
          "o": [
            "2/16",
            "8/16",
            "4/16",
            "1/16"
          ],
          "e": "١/٤ = ٤/١٦.",
          "d": 4
        },
        {
          "q": "5/8 = ?/16",
          "a": "10/16",
          "o": [
            "8/16",
            "5/16",
            "15/16",
            "10/16"
          ],
          "e": "٥/٨ = ١٠/١٦.",
          "d": 4
        },
        {
          "q": "7/8 = ?/16",
          "a": "14/16",
          "o": [
            "14/16",
            "7/16",
            "12/16",
            "16/16"
          ],
          "e": "٧/٨ = ١٤/١٦.",
          "d": 4
        },
        {
          "q": "1/8 = ?/16",
          "a": "2/16",
          "o": [
            "4/16",
            "2/16",
            "8/16",
            "1/16"
          ],
          "e": "١/٨ = ٢/١٦.",
          "d": 4
        },
        {
          "q": "3/4 = ?/16",
          "a": "12/16",
          "o": [
            "12/16",
            "16/16",
            "9/16",
            "3/16"
          ],
          "e": "٣/٤ = ١٢/١٦.",
          "d": 4
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 7",
      "questions": [
        {
          "q": "32 ÷ 4 = ?  (partager 32 raisins entre 4 amis)",
          "a": "8",
          "o": [
            "9",
            "7",
            "10",
            "8"
          ],
          "e": "٣٢÷٤ = ٨.",
          "d": 4
        },
        {
          "q": "32 ÷ 2 = ?  (partager 32 raisins entre 2 amis)",
          "a": "16",
          "o": [
            "15",
            "18",
            "17",
            "16"
          ],
          "e": "٣٢÷٢ = ١٦.",
          "d": 4
        },
        {
          "q": "32 ÷ 8 = ?  (partager 32 raisins entre 8 amis)",
          "a": "4",
          "o": [
            "4",
            "3",
            "6",
            "5"
          ],
          "e": "٣٢÷٨ = ٤.",
          "d": 4
        },
        {
          "q": "5 paquets de kakis de 4 morceaux : combien de morceaux en tout ?  (p.9)",
          "a": "20",
          "o": [
            "20",
            "22",
            "21",
            "19"
          ],
          "e": "٥×٤ = ٢٠.",
          "d": 4
        },
        {
          "q": "4 paquets de bananes de 8 morceaux : combien de bananes en tout ?  (p.10)",
          "a": "32",
          "o": [
            "32",
            "34",
            "31",
            "33"
          ],
          "e": "٤×٨ = ٣٢.",
          "d": 4
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 8",
      "questions": [
        {
          "q": "16 ÷ 2 = ?  (la moitié du paquet de dattes)",
          "a": "8",
          "o": [
            "9",
            "8",
            "10",
            "7"
          ],
          "e": "نصف ١٦ = ٨.",
          "d": 5
        },
        {
          "q": "Quel est le plus grand nombre : 5/8 ou 3/8 ?",
          "a": "5/8",
          "o": [
            "3/8",
            "on ne peut pas comparer",
            "les deux sont égaux",
            "5/8"
          ],
          "e": "نفس المقام ← الأكبر بسطًا.",
          "d": 5
        },
        {
          "q": "Quel est le plus grand nombre : 7/8 ou 1/2 ?",
          "a": "7/8",
          "o": [
            "7/8",
            "1/2",
            "on ne peut pas comparer",
            "les deux sont égaux"
          ],
          "e": "١/٢ = ٤/٨، فـ٧/٨ أكبر.",
          "d": 5
        },
        {
          "q": "Quel est le plus grand nombre : 3/4 ou 2/4 ?",
          "a": "3/4",
          "o": [
            "3/4",
            "les deux sont égaux",
            "2/4",
            "on ne peut pas comparer"
          ],
          "e": "٣/٤ أكبر من ٢/٤.",
          "d": 5
        },
        {
          "q": "2/4 = ?/8",
          "a": "4/8",
          "o": [
            "6/8",
            "8/8",
            "2/8",
            "4/8"
          ],
          "e": "٢/٤ = ٤/٨.",
          "d": 5
        }
      ]
    },
    {
      "title": "P.P.C.M et fractions — série 9",
      "questions": [
        {
          "q": "3/4 = ?/8",
          "a": "6/8",
          "o": [
            "6/8",
            "3/8",
            "4/8",
            "8/8"
          ],
          "e": "٣/٤ = ٦/٨.",
          "d": 5
        },
        {
          "q": "P.P.C.M(4,12) = 12 : par combien faut-il multiplier le dénominateur 4 ?",
          "a": "3",
          "o": [
            "5",
            "4",
            "2",
            "3"
          ],
          "e": "١٢ ÷ ٤ = ٣.",
          "d": 5
        },
        {
          "q": "P.P.C.M(5,8) = 40 : 1/5 = ?/40",
          "a": "8/40",
          "o": [
            "1/40",
            "5/40",
            "8/40",
            "4/40"
          ],
          "e": "١/٥ = ٨/٤٠.",
          "d": 5
        },
        {
          "q": "P.P.C.M(6,10) = 30 : 7/10 = ?/30",
          "a": "21/30",
          "o": [
            "7/30",
            "21/30",
            "14/30",
            "10/30"
          ],
          "e": "٧/١٠ = ٢١/٣٠.",
          "d": 5
        },
        {
          "q": "P.P.C.M(6,9) = 18 : 5/6 = ?/18",
          "a": "15/18",
          "o": [
            "10/18",
            "15/18",
            "5/18",
            "6/18"
          ],
          "e": "٥/٦ = ١٥/١٨.",
          "d": 5
        }
      ]
    }
  ]
}
);

