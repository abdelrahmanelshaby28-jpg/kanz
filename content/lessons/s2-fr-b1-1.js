registerLesson({
  id: "s2-fr-b1-1",
  title: "Bilan 1 – Partie 1 : Révision de grammaire (unités 1 à 3)",
  intro: "تقويم « Bilan 1 » بعد الوحدات الثلاث الأولى (ص٤٢–٤٣): concordance des temps عند نقل الكلام إلى الماضي، وأشكال الشرط الثلاثة، والتعبير عن المدة (depuis / il y a / ça fait / ne… plus)، واستعمال ضميرين في الجملة، وصيغة subjonctif، ونقل الأقوال والفرضيات.",
  sections: [
    { icon: "🕰️", h: "La concordance des temps", html: `
      <p>عند تحويل فعل القول إلى الماضي يتغيّر زمن الجملة التابعة: <i>Il <b>dit</b> qu'il n'aime pas faire les courses.</i> → <i>Il <b>a dit</b> qu'il <b>n'aimait</b> pas faire les courses.</i></p>
      <p>présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel ; futur antérieur → conditionnel passé.</p>
      <p><i>Je <b>pense</b> qu'elle s'ennuie… → Je <b>pensais</b> qu'elle <b>s'ennuyait</b>… Elle m'a dit qu'elle <b>était</b> très épanouie.</i> — <i>Elle dit qu'elle <b>s'occupera</b> mieux des enfants et qu'elle <b>aura</b> du temps → Elle a dit qu'elle <b>s'occuperait</b> mieux des enfants et qu'elle <b>aurait</b> du temps.</i> — <i>Je crois que l'informatique <b>arrive</b> → Je croyais que l'informatique <b>arrivait</b>.</i> — <i>Il me dit qu'il <b>faudra</b> les sortir → Il m'a dit qu'il <b>faudrait</b> les sortir.</i></p>
      <p class="pg">📄 صفحة ٤٢</p>
    ` },
    { icon: "🔀", h: "La condition, la durée, les pronoms, le subjonctif", html: `
      <p><b>La condition :</b> a) <b>possible</b>: <i>Si elle ne travaille pas, elle sera plus détendue.</i> — b) <b>non réalisée dans le présent</b>: <i>Si elle ne travaillait pas, elle serait plus détendue.</i> — c) <b>non réalisée dans le passé</b>: <i>Si elle n'avait pas travaillé, elle aurait été plus détendue.</i></p>
      <p><b>La durée :</b> <i>depuis (que)</i> — <i>il y a (… que)</i> — <i>ça fait (… que)</i> — <i>ne … plus</i>. <i>Il est rentré de voyage <b>depuis</b> deux semaines. <b>Ça fait</b> six mois que nous avons un chien et nous <b>ne</b> le sortons <b>plus</b>.</i></p>
      <p><b>Deux pronoms :</b> <i>Faut-il donner du sucre à votre chien ? — Non, il ne <b>lui en</b> faut pas.</i> / <i>Avez-vous offert ce roman à vos parents ? — Oui, je <b>le leur</b> ai offert.</i> / <i>Il ne <b>l'y</b> amène pas.</i> والـ participe يتطابق مع الضمير المفعول المقدَّم: <i>Je <b>les leur</b> ai <b>données</b>.</i></p>
      <p><b>Le subjonctif :</b> <i>Il vaudrait mieux que tu <b>ailles</b>… Je préférerais que vous <b>veniez</b>… Il faudrait que je <b>fasse</b>… Il ne faut pas que nous <b>vendions</b>… Je voudrais que tu <b>choisisses</b>…</i></p>
      <p class="pg">📄 صفحة ٤٣</p>
    ` }
  ],
  terms: [
    { t: "la concordance des temps", d: "توافق الأزمنة في الكلام المنقول." },
    { t: "s'ennuyer", d: "يشعر بالملل." },
    { t: "épanoui(e)", d: "مطمئن وسعيد." },
    { t: "répasser", d: "يكوي." },
    { t: "détendu(e)", d: "مسترخٍ." },
    { t: "il vaudrait mieux que", d: "الأفضل أن (+ subj.)." },
    { t: "un pronom complément", d: "ضمير مفعول." },
    { t: "une hypothèse", d: "فرضية." }
  ],
  levels: [
    { name: "Concordance des temps (1)", questions: [
      { a: 0, q: "« Il dit qu'il n'aime pas faire les courses, qu'il préfère repasser. » → Il a dit qu'il…", o: ["n'aimait pas faire les courses, qu'il préférait repasser", "n'aime pas faire les courses, qu'il préfère repasser", "n'aimera pas faire les courses, qu'il préférera repasser", "n'aurait pas aimé faire les courses, qu'il aurait préféré repasser"], e: "présent → imparfait." },
      { a: 0, q: "« Je pense qu'elle s'ennuie à la maison. » → Je pensais qu'elle…", o: ["s'ennuyait à la maison", "s'ennuie à la maison", "s'ennuiera à la maison", "se serait ennuyée à la maison"], e: "s'ennuyait." },
      { a: 0, q: "« Elle me dit qu'elle est très épanouie. » → Elle m'a dit qu'elle…", o: ["était très épanouie", "est très épanouie", "sera très épanouie", "serait très épanouie"], e: "était." },
      { a: 0, q: "« Elle dit qu'elle s'occupera mieux des enfants. » → Elle a dit qu'elle…", o: ["s'occuperait mieux des enfants", "s'occupera mieux des enfants", "s'occupait mieux des enfants", "se serait occupée mieux des enfants"], e: "futur → conditionnel." },
      { a: 0, q: "« Elle dit qu'elle aura du temps à leur consacrer. » → Elle a dit qu'elle…", o: ["aurait du temps à leur consacrer", "aura du temps à leur consacrer", "avait du temps à leur consacrer", "aurait eu du temps à leur consacrer"], e: "aurait." },
      { a: 0, q: "« Je crois que l'informatique arrive dans les écoles égyptiennes. » → Je croyais que l'informatique…", o: ["arrivait dans les écoles égyptiennes", "arrive dans les écoles égyptiennes", "arrivera dans les écoles égyptiennes", "serait arrivée dans les écoles égyptiennes"], e: "arrivait." },
      { a: 0, q: "« Le responsable du refuge me dit qu'il faudra les sortir plus souvent. » → Il m'a dit qu'il…", o: ["faudrait les sortir plus souvent", "faudra les sortir plus souvent", "fallait les sortir plus souvent", "aurait fallu les sortir plus souvent"], e: "faudrait." },
      { a: 0, q: "Au discours indirect au passé, le présent devient ...", o: ["l'imparfait", "le passé composé", "le conditionnel", "le subjonctif"], e: "imparfait." },
      { a: 0, q: "Au discours indirect au passé, le futur devient ...", o: ["le conditionnel", "l'imparfait", "le passé composé", "le subjonctif"], e: "conditionnel." },
      { a: 0, q: "« Mon fils m'a dit : “Je cherche du travail.” » → Mon fils m'a dit qu'il…", o: ["cherchait du travail", "cherche du travail", "chercherait du travail", "a cherché du travail"], e: "cherchait." }
    ] },
    { name: "La condition : les trois formes", questions: [
      { a: 0, q: "Condition possible : « Si elle ne travaille pas, elle ... plus détendue. »", o: ["sera", "serait", "aurait été", "était"], e: "si + présent → futur." },
      { a: 0, q: "Condition non réalisée dans le présent : « Si elle ne travaillait pas, elle ... plus détendue. »", o: ["serait", "sera", "aurait été", "est"], e: "si + imparfait → cond. présent." },
      { a: 0, q: "Condition non réalisée dans le passé : « Si elle n'avait pas travaillé, elle ... plus détendue. »", o: ["aurait été", "serait", "sera", "était"], e: "si + PQP → cond. passé." },
      { a: 0, q: "« Si vous aviez des responsabilités, vous ... bien votre travail. » (faire)", o: ["feriez", "ferez", "auriez fait", "faisiez"], e: "feriez." },
      { a: 0, q: "« Si tu t'occupais de tes chiens, tu ... en bonne santé. » (être)", o: ["serais", "seras", "aurais été", "étais"], e: "serais." },
      { a: 0, q: "« Si elle se présentait, elle ... le poste. » (obtenir)", o: ["obtiendrait", "obtiendra", "aurait obtenu", "obtenait"], e: "obtiendrait." },
      { a: 0, q: "« Si on contrôlait notre véhicule, nous ne ... pas condamnés. » (être)", o: ["serions", "serons", "aurions été", "étions"], e: "serions." },
      { a: 0, q: "« Si nous étions plus sévères avec notre chien, il ... mieux. » (obéir)", o: ["obéirait", "obéira", "aurait obéi", "obéissait"], e: "obéirait." },
      { a: 0, q: "« Si nous avions été plus sévères, il ... mieux. » (obéir)", o: ["aurait obéi", "obéirait", "obéira", "obéissait"], e: "aurait obéi." },
      { a: 0, q: "Après « si » exprimant la condition, on n'emploie jamais ...", o: ["le futur ni le conditionnel", "le présent", "l'imparfait", "le plus-que-parfait"], e: "لا futur ولا conditionnel بعد si." }
    ] },
    { name: "L'expression de la durée", questions: [
      { a: 0, q: "« Il est rentré de voyage ...... deux semaines. »", o: ["depuis", "il y a", "pendant", "dans"], e: "depuis." },
      { a: 0, q: "« ...... son retour, il cherche du travail. »", o: ["Depuis", "Il y a", "Pendant", "Dans"], e: "depuis + nom." },
      { a: 0, q: "« ...... six mois que nous avons un chien. »", o: ["Ça fait", "Depuis", "Il y a", "Pendant"], e: "ça fait… que." },
      { a: 0, q: "« Nous ne le sortons ...... . » (l'habitude a changé)", o: ["plus", "pas", "jamais", "rien"], e: "ne… plus." },
      { a: 0, q: "« Madeleine a arrêté de fumer ...... un an. »", o: ["depuis", "il y a", "pendant", "dans"], e: "depuis." },
      { a: 0, q: "« ...... un an, nous habitons à la campagne. »", o: ["Il y a", "Depuis", "Pendant", "Dans"], e: "il y a… que." },
      { a: 0, q: "« Jean est beaucoup plus détendu ...... il s'occupe du jardin. »", o: ["depuis que", "il y a que", "pendant que", "dans que"], e: "depuis que." },
      { a: 0, q: "« Je n'ai pas eu de nouvelles de Valérie ...... trois semaines. »", o: ["depuis", "il y a", "pendant", "dans"], e: "depuis." },
      { a: 0, q: "« ...... un an, tu étais tes quatre ans. » (souvenir daté)", o: ["Il y a", "Depuis", "Ça fait", "Pendant"], e: "il y a." },
      { a: 0, q: "« Et ...... tout ce temps, tu n'as pas encore fait ce voyage ! »", o: ["pendant", "depuis", "il y a", "dans"], e: "pendant." }
    ] },
    { name: "L'emploi de deux pronoms", questions: [
      { a: 0, q: "« Faut-il donner du sucre à votre chien ? — Non, il ne ...... faut pas. »", o: ["lui en", "en lui", "le lui", "lui le"], e: "lui en." },
      { a: 0, q: "« Avez-vous offert ce roman à vos parents ? — Oui, je ...... ai offert. »", o: ["le leur", "leur le", "lui le", "le lui"], e: "le leur." },
      { a: 0, q: "« Avez-vous demandé les références de ce livre à votre professeur ? — Oui, nous ...... avons demandées. »", o: ["les lui", "lui les", "les leur", "leur les"], e: "les lui." },
      { a: 0, q: "« Invitez-vous souvent vos amis au restaurant ? — Non, nous ne ...... invitons pas. »", o: ["les y", "y les", "leur y", "les leur"], e: "les y." },
      { a: 0, q: "« Non, on ne ...... amène pas. » (l'=le chien, y=au refuge)", o: ["l'y", "y l'", "lui y", "le y"], e: "l'y." },
      { a: 0, q: "« Oui, je ...... ai prêté. » (le livre à lui)", o: ["le lui", "lui le", "le leur", "lui en"], e: "le lui." },
      { a: 0, q: "« Non, nous ne ...... avons pas achetée. » (la voiture à eux)", o: ["la leur", "leur la", "lui la", "la lui"], e: "la leur." },
      { a: 0, q: "« Si, je ...... ai lu deux. » (deux livres à lui)", o: ["lui en", "en lui", "le lui", "les lui"], e: "lui en." },
      { a: 0, q: "« Oui, je ...... ai données hier soir. » (les photos à eux)", o: ["les leur", "leur les", "les lui", "lui les"], e: "les leur." },
      { a: 0, q: "Avec deux pronoms, l'ordre est ...", o: ["me/te/se/nous/vous + le/la/les + lui/leur, puis y, puis en", "en + y + le", "lui + le + me", "le + me + en"], e: "ترتيب الضمائر." }
    ] },
    { name: "Le subjonctif", questions: [
      { a: 0, q: "« Il vaudrait mieux que tu ...... habiter au bord de la mer. » (aller)", o: ["ailles", "vas", "iras", "irais"], e: "ailles." },
      { a: 0, q: "« Je préférerais que vous ...... me chercher en voiture. » (venir)", o: ["veniez", "venez", "viendrez", "viendriez"], e: "veniez." },
      { a: 0, q: "« Il faudrait que je ...... contrôler ma voiture. » (faire)", o: ["fasse", "fais", "ferai", "ferais"], e: "fasse." },
      { a: 0, q: "« Il ne faut pas que nous ...... notre appartement maintenant. » (vendre)", o: ["vendions", "vendons", "vendrons", "vendrions"], e: "vendions." },
      { a: 0, q: "« Je voudrais que tu ...... un chien très jeune. » (choisir)", o: ["choisisses", "choisis", "choisiras", "choisirais"], e: "choisisses." },
      { a: 0, q: "Le subjonctif de « aller » (nous) est ...", o: ["allions", "allons", "irons", "irions"], e: "allions." },
      { a: 0, q: "Le subjonctif de « être » (je) est ...", o: ["sois", "suis", "serai", "serais"], e: "sois." },
      { a: 0, q: "Le subjonctif de « avoir » (il) est ...", o: ["ait", "a", "aura", "aurait"], e: "ait." },
      { a: 0, q: "Le subjonctif de « faire » (nous) est ...", o: ["fassions", "faisons", "ferons", "ferions"], e: "fassions." },
      { a: 0, q: "« Il faut que vous ...... avant huit heures. » (partir)", o: ["partiez", "partez", "partirez", "partiriez"], e: "partiez." }
    ] },
    { name: "Rapporter des propos au passé", questions: [
      { a: 0, q: "« Ma femme va reprendre un travail. » → Il a dit que sa femme…", o: ["allait reprendre un travail", "va reprendre un travail", "irait reprendre un travail", "aurait repris un travail"], e: "allait reprendre." },
      { a: 0, q: "« Je vais donc l'aider dans les travaux ménagers. » → Il a dit qu'il…", o: ["allait donc l'aider dans les travaux ménagers", "va donc l'aider", "irait donc l'aider", "aurait aidé"], e: "allait aider." },
      { a: 0, q: "« J'aime bien faire la cuisine et je préparerai les repas avec plaisir. » → Il a dit qu'il…", o: ["aimait bien faire la cuisine et qu'il préparerait les repas avec plaisir", "aime bien faire la cuisine et qu'il préparera les repas", "aimerait bien faire la cuisine et qu'il préparerait les repas", "avait aimé faire la cuisine et qu'il aurait préparé"], e: "imparfait + conditionnel." },
      { a: 0, q: "« Le ménage, ça ne me plaît pas beaucoup. » → Il a dit que le ménage…", o: ["ne lui plaisait pas beaucoup", "ne me plaît pas beaucoup", "ne lui plairait pas beaucoup", "ne lui a pas plu beaucoup"], e: "lui plaisait." },
      { a: 0, q: "« On prendra une femme de ménage. » → Il a dit qu'on…", o: ["prendrait une femme de ménage", "prendra une femme de ménage", "prenait une femme de ménage", "aurait pris une femme de ménage"], e: "prendrait." },
      { a: 0, q: "« Je ferai les courses. » → Il a dit qu'il…", o: ["ferait les courses", "fera les courses", "faisait les courses", "aurait fait les courses"], e: "ferait." },
      { a: 0, q: "« Votre voiture n'est pas en bon état. » → Le garagiste a dit que ma voiture…", o: ["n'était pas en bon état", "n'est pas en bon état", "ne sera pas en bon état", "n'aurait pas été en bon état"], e: "n'était pas." },
      { a: 0, q: "« Il faut la faire vérifier plus souvent. » → Le garagiste a dit qu'il…", o: ["fallait la faire vérifier plus souvent", "faut la faire vérifier plus souvent", "faudra la faire vérifier plus souvent", "aurait fallu la faire vérifier"], e: "fallait." },
      { a: 0, q: "« Sinon, vous aurez une amende importante à payer. » → Il a dit que sinon, nous…", o: ["aurions une amende importante à payer", "aurons une amende importante", "avions une amende importante", "aurions eu une amende importante"], e: "aurions." },
      { a: 0, q: "« Les contrôles antipollution sont de plus en plus sévères ! » → Il a dit que les contrôles…", o: ["étaient de plus en plus sévères", "sont de plus en plus sévères", "seraient de plus en plus sévères", "avaient été de plus en plus sévères"], e: "étaient." }
    ] },
    { name: "Émettre des hypothèses", questions: [
      { a: 0, q: "« Si je ne travaillais pas, ... »", o: ["je m'occuperais mieux de mes enfants", "je m'occuperai mieux de mes enfants", "je me serais occupé de mes enfants", "je m'occupais de mes enfants"], e: "cond. présent." },
      { a: 0, q: "« Si je n'avais pas travaillé, ... »", o: ["je me serais occupé de mes enfants", "je m'occuperais de mes enfants", "je m'occuperai de mes enfants", "je m'occupais de mes enfants"], e: "cond. passé." },
      { a: 0, q: "« Si on avait un ordinateur, ... »", o: ["nous chercherions du travail sur Internet", "nous chercherons du travail sur Internet", "nous aurions cherché du travail", "nous cherchions du travail"], e: "chercherions." },
      { a: 0, q: "« Si on avait eu une imprimante, ... »", o: ["nous aurions imprimé les documents", "nous imprimerions les documents", "nous imprimerons les documents", "nous imprimions les documents"], e: "cond. passé." },
      { a: 0, q: "Une hypothèse sur le présent non réalisé se forme avec ...", o: ["si + imparfait → conditionnel présent", "si + présent → futur", "si + PQP → conditionnel passé", "si + futur → présent"], e: "imparfait/conditionnel." },
      { a: 0, q: "Une hypothèse sur le passé non réalisé se forme avec ...", o: ["si + plus-que-parfait → conditionnel passé", "si + imparfait → conditionnel présent", "si + présent → futur", "si + passé composé → imparfait"], e: "PQP/cond. passé." },
      { a: 0, q: "« Si tu étais plus sérieux, tu ... tes examens. » (réussir)", o: ["réussirais", "réussiras", "aurais réussi", "réussissais"], e: "réussirais." },
      { a: 0, q: "« Si tu avais été plus sérieux, tu ... tes examens. »", o: ["aurais réussi", "réussirais", "réussiras", "réussissais"], e: "aurais réussi." },
      { a: 0, q: "« Si nous partions plus tôt, nous ... le train. » (prendre)", o: ["prendrions", "prendrons", "aurions pris", "prenions"], e: "prendrions." },
      { a: 0, q: "« Si nous étions partis plus tôt, nous ... le train. »", o: ["aurions pris", "prendrions", "prendrons", "prenions"], e: "aurions pris." }
    ] },
    { name: "Discours indirect : repères et verbes", questions: [
      { a: 0, q: "« Elle m'a dit : “Je viendrai demain.” » → Elle m'a dit qu'elle ...... le lendemain.", o: ["viendrait", "viendra", "venait", "serait venue"], e: "viendrait." },
      { a: 0, q: "« Il m'a dit : “Je pars maintenant.” » → Il m'a dit qu'il ...... à ce moment-là.", o: ["partait", "part", "partira", "serait parti"], e: "partait." },
      { a: 0, q: "« Elle a dit : “J'ai fini hier.” » → Elle a dit qu'elle ...... la veille.", o: ["avait fini", "a fini", "aurait fini", "finissait"], e: "avait fini (PQP)." },
      { a: 0, q: "« Il a dit : “Je le ferai demain.” » → « demain » devient ...", o: ["le lendemain", "hier", "aujourd'hui", "la veille"], e: "le lendemain." },
      { a: 0, q: "« Il a dit : “Je l'ai vu hier.” » → « hier » devient ...", o: ["la veille", "le lendemain", "maintenant", "ce jour-là"], e: "la veille." },
      { a: 0, q: "« Il a dit : “Je viens aujourd'hui.” » → « aujourd'hui » devient ...", o: ["ce jour-là", "le lendemain", "la veille", "maintenant"], e: "ce jour-là." },
      { a: 0, q: "« Il m'a dit : “Viens !” » → Il m'a dit de ...", o: ["venir", "viens", "viendrais", "venais"], e: "dire de + inf." },
      { a: 0, q: "« Il m'a dit : “Ne sors pas !” » → Il m'a dit de ...", o: ["ne pas sortir", "ne sors pas", "ne sortirais pas", "ne sortais pas"], e: "ne pas + inf." },
      { a: 0, q: "« Elle m'a demandé : “Où habites-tu ?” » → Elle m'a demandé où j'...", o: ["habitais", "habite", "habiterai", "habiterais"], e: "habitais." },
      { a: 0, q: "« Il m'a demandé : “Tu viens ?” » → Il m'a demandé si je ...", o: ["venais", "viens", "viendrai", "viendrais"], e: "venais (si + imparfait)." }
    ] },
    { name: "Transformations (Bilan 1)", questions: [
      { a: 0, q: "Transformez au discours indirect passé : « Je n'aime pas les courses », a-t-il dit.", o: ["Il a dit qu'il n'aimait pas les courses.", "Il a dit qu'il n'aime pas les courses.", "Il a dit qu'il n'aimera pas les courses.", "Il a dit qu'il n'aurait pas aimé les courses."], e: "imparfait." },
      { a: 0, q: "Complétez avec la durée : « Elle travaille ici ...... cinq ans. »", o: ["depuis", "il y a", "pendant", "dans"], e: "depuis." },
      { a: 0, q: "Complétez avec deux pronoms : « Tu as donné les clés à Paul ? — Oui, je ...... ai données. »", o: ["les lui", "lui les", "les leur", "leur les"], e: "les lui." },
      { a: 0, q: "Mettez au subjonctif : « Il faut que vous ...... (être) à l'heure. »", o: ["soyez", "êtes", "serez", "seriez"], e: "soyez." },
      { a: 0, q: "Formez une condition passée : « Je n'ai pas révisé, j'ai échoué. » → Si…", o: ["Si j'avais révisé, j'aurais réussi.", "Si je révisais, j'aurais réussi.", "Si j'avais révisé, je réussirais.", "Si je révisais, je réussirais."], e: "cond. passé." },
      { a: 0, q: "Formez une condition présente : « Je n'ai pas de voiture, je prends le bus. » → Si…", o: ["Si j'avais une voiture, je ne prendrais pas le bus.", "Si j'avais une voiture, je ne prendrai pas le bus.", "Si j'avais eu une voiture, je n'aurais pas pris le bus.", "Si j'ai une voiture, je ne prenais pas le bus."], e: "imparfait/cond. présent." },
      { a: 0, q: "Transformez avec « ça fait … que » : « Il habite ici depuis trois ans. »", o: ["Ça fait trois ans qu'il habite ici.", "Ça fait trois ans depuis qu'il habite ici.", "Il y a trois ans qu'il habite ici depuis.", "Ça fait trois ans qu'il a habité ici."], e: "ça fait… que + présent." },
      { a: 0, q: "Transformez au discours indirect : « Le garagiste : “Faites vérifier votre voiture !” » → Il nous a dit de ...", o: ["faire vérifier notre voiture", "faites vérifier notre voiture", "ferions vérifier notre voiture", "faisions vérifier notre voiture"], e: "de + inf." },
      { a: 0, q: "Transformez avec « il vaudrait mieux que » : « Tu devrais partir tôt. »", o: ["Il vaudrait mieux que tu partes tôt.", "Il vaudrait mieux que tu pars tôt.", "Il vaudrait mieux que tu partiras tôt.", "Il vaudrait mieux tu partir tôt."], e: "partes (subj.)." },
      { a: 0, q: "Transformez à la forme négative avec « ne … plus » : « Avant, elle fumait. »", o: ["Maintenant, elle ne fume plus.", "Maintenant, elle ne fume pas.", "Maintenant, elle ne fumera plus.", "Maintenant, elle n'a plus fumé."], e: "ne… plus." }
    ] },
    { name: "Révision mixte", questions: [
      { a: 0, q: "« Il a dit qu'il ...... du travail. » (chercher, concordance)", o: ["cherchait", "cherche", "cherchera", "chercherait"], e: "cherchait." },
      { a: 0, q: "« ...... dix ans que je vis ici. »", o: ["Ça fait", "Depuis", "Pendant", "Dans"], e: "ça fait… que." },
      { a: 0, q: "« Je ...... ai parlé. » (à elle, du problème)", o: ["lui en", "en lui", "le lui", "lui le"], e: "lui en." },
      { a: 0, q: "« Il faut que tu ...... (être) prudent. »", o: ["sois", "es", "seras", "serais"], e: "sois." },
      { a: 0, q: "« Si j'avais su, je ...... venu. »", o: ["serais", "serai", "aurais", "étais"], e: "serais venu." },
      { a: 0, q: "« Elle ne fume ...... depuis un an. »", o: ["plus", "pas", "jamais", "rien"], e: "ne… plus." },
      { a: 0, q: "« Je voudrais que vous ...... maintenant. » (partir)", o: ["partiez", "partez", "partirez", "partiriez"], e: "partiez." },
      { a: 0, q: "Le Bilan 1 révise les unités ...", o: ["1, 2 et 3", "4 et 5", "5 et 6", "toutes les unités"], e: "الوحدات ١–٣." },
      { a: 0, q: "« Il m'a dit qu'il ...... plus tard. » (arriver, concordance)", o: ["arriverait", "arrivera", "arrivait", "est arrivé"], e: "arriverait." },
      { a: 0, q: "« Nous ...... avons offertes. » (les fleurs, à elle)", o: ["les lui", "lui les", "les leur", "leur les"], e: "les lui." }
    ] }
  ]
});
