registerLesson({
  id: "p3-en-3-1",
  lang: "en",
  title: "Lesson 1: Places Around Me",
  intro: "Where do you buy food? Where do you borrow books? 🏙️ In this lesson we learn the names of places around us, and words that end with double consonants: ss, zz, ll, ff.",
  sections: [
    {
      icon: "🏘️", h: "Places",
      html: `<ul>
        <li><b>house</b> منزل – where we live.</li>
        <li><b>library</b> مكتبة – where we borrow and read books.</li>
        <li><b>supermarket</b> سوبر ماركت – where we buy food.</li>
        <li><b>train station</b> محطة قطار – where we take the train.</li>
        <li><b>park</b> حديقة / منتزه – where we play with friends.</li>
        <li><b>museum</b> متحف – where we see old things and learn history.</li>
      </ul>`
    },
    {
      icon: "🔤", h: "Phonics: double consonant endings",
      html: `<p>If a short word has a short vowel sound and ends with <b>f, l, s or z</b>, we often write two of those letters:</p>
      <ul>
        <li><b>ss /s/:</b> miss يفتقد • grass عشب • less أقل • class فصل</li>
        <li><b>zz /z/:</b> buzz طنين • fuzz زغب • jazz موسيقى الجاز</li>
        <li><b>ll /l/:</b> bell جرس • pull يسحب • tell يخبر • well جيدًا</li>
        <li><b>ff /f/:</b> cuff إسورة كم • staff طاقم عمل • off مغلق</li>
      </ul>`
    }
  ],
  terms: [
    { t: "library", d: "مكتبة" },
    { t: "supermarket", d: "سوبر ماركت" },
    { t: "train station", d: "محطة قطار" },
    { t: "museum", d: "متحف" },
    { t: "park", d: "حديقة / منتزه" },
    { t: "borrow", d: "يستعير" }
  ],
  levels: [
    { name: "Places", questions: [
      { q: "\"library\" means:", o: ["مكتبة", "متحف", "حديقة", "سوق"], e: "library." },
      { q: "\"museum\" means:", o: ["متحف", "مكتبة", "محطة", "منزل"], e: "museum." },
      { q: "\"train station\" means:", o: ["محطة قطار", "مطار", "ميناء", "موقف سيارات"], e: "train station." },
      { q: "\"supermarket\" means:", o: ["سوبر ماركت", "مدرسة", "مستشفى", "مكتبة"], e: "supermarket." },
      { q: "\"park\" means:", o: ["حديقة / منتزه", "متحف", "منزل", "فصل"], e: "park." },
      { q: "\"house\" means:", o: ["منزل", "مكتبة", "محطة", "سوق"], e: "house." },
      { q: "\"borrow\" means:", o: ["يستعير", "يشتري", "يبيع", "يكسر"], e: "borrow." },
      { q: "\"مكتبة\" in English:", o: ["library", "museum", "park", "station"], e: "library." },
      { q: "\"متحف\" in English:", o: ["museum", "library", "house", "park"], e: "museum." },
      { q: "We buy food from the supermarket.", t: true, e: "Correct." }
    ]},
    { name: "Where?", questions: [
      { q: "We can borrow books from the .........", o: ["library", "park", "supermarket", "station"], e: "library." },
      { q: "Where do you play with your friends? – At the .........", o: ["park", "library", "museum", "station"], e: "park." },
      { q: "The children saw a big train at the train .........", o: ["station", "school", "park", "library"], e: "station." },
      { q: "I play with my ......... at the park.", o: ["friends", "trees", "books", "trains"], e: "friends." },
      { q: "My class went on a trip to the .........", o: ["museum", "house", "supermarket", "bathroom"], e: "school trip." },
      { q: "My mom always goes ......... at the supermarket.", o: ["shopping", "home", "swimming", "sleeping"], e: "shopping." },
      { q: "You can read books at a library. You can buy ......... from a supermarket.", o: ["food", "play", "museum", "trains"], e: "food." },
      { q: "You can ......... with friends at a park.", o: ["play", "food", "museum", "buy"], e: "play." },
      { q: "I can say he lives in a ......... . He loves books.", o: ["library", "park", "house", "station"], e: "loves books." },
      { q: "We see old things and learn history at the .........", o: ["museum", "park", "supermarket", "station"], e: "museum." }
    ]},
    { name: "Phonics: ss & zz", questions: [
      { q: "Complete: mi__ (يفتقد)", o: ["ss", "zz", "ll", "ff"], e: "miss." },
      { q: "Complete: gra__ (عشب)", o: ["ss", "zz", "ll", "ff"], e: "grass." },
      { q: "Complete: le__ (أقل)", o: ["ss", "ll", "zz", "ff"], e: "less." },
      { q: "Complete: cla__ (فصل)", o: ["ss", "zz", "ll", "ff"], e: "class." },
      { q: "Complete: bu__ (طنين)", o: ["zz", "ss", "ll", "ff"], e: "buzz." },
      { q: "Complete: fu__ (زغب)", o: ["zz", "ss", "ll", "ff"], e: "fuzz." },
      { q: "Complete: ja__ (موسيقى الجاز)", o: ["zz", "ss", "ll", "ff"], e: "jazz." },
      { q: "The bee goes \".........\"", o: ["buzz", "bell", "off", "miss"], e: "buzz." },
      { q: "The ......... is so green.", o: ["grass", "bell", "cuff", "jazz"], e: "grass." },
      { q: "This tennis ball has soft .........", o: ["fuzz", "grass", "bell", "staff"], e: "fuzz." }
    ]},
    { name: "Phonics: ll & ff", questions: [
      { q: "Complete: be__ (جرس)", o: ["ll", "ss", "zz", "ff"], e: "bell." },
      { q: "Complete: pu__ (يسحب)", o: ["ll", "ss", "zz", "ff"], e: "pull." },
      { q: "Complete: te__ (يخبر)", o: ["ll", "ss", "ff", "zz"], e: "tell." },
      { q: "Complete: we__ (جيدًا)", o: ["ll", "ss", "zz", "ff"], e: "well." },
      { q: "Complete: cu__ (إسورة كم)", o: ["ff", "ll", "ss", "zz"], e: "cuff." },
      { q: "Complete: sta__ (طاقم عمل)", o: ["ff", "ll", "ss", "zz"], e: "staff." },
      { q: "Complete: o__ (مغلق)", o: ["ff", "ll", "ss", "zz"], e: "off." },
      { q: "The ......... rang for the break.", o: ["bell", "grass", "fuzz", "cuff"], e: "bell." },
      { q: "Turn ......... the light, please.", o: ["off", "bell", "miss", "jazz"], e: "off." },
      { q: "\"pull\" ends with a double l.", t: true, e: "Correct." }
    ]},
    { name: "Odd sound out", questions: [
      { q: "Odd ending sound: off – staff – well", o: ["well", "off", "staff", "none"], e: "well = ll." },
      { q: "Odd ending sound: class – jazz – miss", o: ["jazz", "class", "miss", "none"], e: "jazz = zz." },
      { q: "Odd ending sound: off – fuzz – jazz", o: ["off", "fuzz", "jazz", "none"], e: "off = ff." },
      { q: "Odd ending sound: bell – tell – grass", o: ["grass", "bell", "tell", "none"], e: "grass = ss." },
      { q: "Odd ending sound: cuff – buzz – staff", o: ["buzz", "cuff", "staff", "none"], e: "buzz = zz." },
      { q: "Odd ending sound: less – pull – miss", o: ["pull", "less", "miss", "none"], e: "pull = ll." },
      { q: "Rearrange: t f s a f", o: ["staff", "fatsf", "stafe", "tasff"], e: "staff." },
      { q: "Rearrange: z a j z", o: ["jazz", "zajz", "jaz", "zazj"], e: "jazz." },
      { q: "Rearrange: l p l u", o: ["pull", "plul", "lupl", "pll u"], e: "pull." },
      { q: "We write double letters at the end of short words like \"bell\" and \"miss\".", t: true, e: "Rule." }
    ]},
    { name: "Reading", questions: [
      { q: "Read: \"Hala had a busy weekend last week. In the morning, she went to the supermarket to buy food. Then, she went to the library to borrow some books for her little sister. Next, she had lunch with her friend at the park. After lunch, she and her friend visited the new museum.\" – The text is about Hala's .........", o: ["weekend", "plan", "routine", "exam"], e: "busy weekend." },
      { q: "(Same text) \"new\" means:", o: ["modern", "old", "far", "big"], e: "new = modern." },
      { q: "(Same text) What did Hala do in the morning?", o: ["She went to the supermarket to buy food.", "She visited the museum.", "She had lunch.", "She slept."], e: "Morning." },
      { q: "(Same text) Why did Hala go to the library?", o: ["To borrow books for her little sister.", "To buy food.", "To have lunch.", "To see a train."], e: "Reason." },
      { q: "(Same text) Where did she have lunch?", o: ["at the park", "at the library", "at home", "at the museum"], e: "park." },
      { q: "(Same text) What did she visit after lunch?", o: ["the new museum", "the train station", "the supermarket", "her school"], e: "museum." },
      { q: "(Same text) Who had lunch with Hala?", o: ["her friend", "her sister", "her mother", "her teacher"], e: "friend." },
      { q: "(Same text) Hala went to four places.", t: true, e: "supermarket, library, park, museum." },
      { q: "(Same text) Hala borrowed books for herself.", t: false, e: "For her little sister." },
      { q: "(Same text) The museum is old.", t: false, e: "new museum." }
    ]},
    { name: "Complete", questions: [
      { q: "We can see the whole city from the Cairo .........", o: ["Tower", "Pyramids", "Library", "station"], e: "preview." },
      { q: "I take the train from the train .........", o: ["station", "park", "library", "house"], e: "station." },
      { q: "We watch old statues at the .........", o: ["museum", "supermarket", "park", "station"], e: "museum." },
      { q: "My mother buys rice and milk from the .........", o: ["supermarket", "library", "museum", "park"], e: "supermarket." },
      { q: "We run and ride bikes at the .........", o: ["park", "library", "museum", "station"], e: "park." },
      { q: "I live in a big .........", o: ["house", "museum", "station", "library"], e: "house." },
      { q: "Be quiet in the ......... . People are reading.", o: ["library", "park", "station", "supermarket"], e: "library." },
      { q: "I want to ......... some rice from the supermarket.", o: ["buy", "need", "study", "borrow"], e: "buy." },
      { q: "We went to the ......... to read some books.", o: ["library", "museum", "supermarket", "station"], e: "library." },
      { q: "We took pictures at the .........", o: ["museum", "day", "family", "buy"], e: "a place." }
    ]},
    { name: "Reorder & punctuate", questions: [
      { q: "Reorder: you – Where – do – live?", o: ["Where do you live?", "Where you do live?", "You where do live?", "Do where you live?"], e: "Question." },
      { q: "Reorder: train – They – station. – passed – the", o: ["They passed the train station.", "The train station they passed.", "They the train passed station.", "Passed they the train station."], e: "Statement." },
      { q: "Reorder: library. – I – to – go – the", o: ["I go to the library.", "To the library I go go.", "I the library go to.", "Go I to the library."], e: "Statement." },
      { q: "Reorder: park. – We – the – play – in", o: ["We play in the park.", "In the park we play play.", "We the park play in.", "Play we in the park."], e: "Statement." },
      { q: "Punctuate: \"youssef left his house early in the morning\"", o: ["Youssef left his house early in the morning.", "youssef left his house early in the morning.", "Youssef left his house early in the morning?", "Youssef Left His House"], e: "Name capital + ." },
      { q: "Punctuate: \"where do you buy food\"", o: ["Where do you buy food?", "where do you buy food.", "Where do you buy food.", "Where Do You Buy Food"], e: "Question." },
      { q: "\"Where do you live?\" asks about a place.", t: true, e: "Correct." },
      { q: "Punctuate: \"i went to the park\"", o: ["I went to the park.", "i went to the park.", "I went to the park?", "I Went To The Park"], e: "I capital." },
      { q: "Reorder: museum. – visited – We – the", o: ["We visited the museum.", "The museum we visited visited.", "Visited we the museum.", "We the museum visited."], e: "Statement." },
      { q: "A question about a place starts with \"Where\".", t: true, e: "Correct." }
    ]},
    { name: "True or False", questions: [
      { q: "We borrow books from the library.", t: true, e: "Correct." },
      { q: "We buy food from the museum.", t: false, e: "From the supermarket." },
      { q: "Trains stop at the train station.", t: true, e: "Correct." },
      { q: "We play football in the library.", t: false, e: "In the park." },
      { q: "A museum has old things.", t: true, e: "Correct." },
      { q: "\"grass\" ends with ss.", t: true, e: "Correct." },
      { q: "\"buzz\" ends with ll.", t: false, e: "zz." },
      { q: "\"staff\" ends with ff.", t: true, e: "Correct." },
      { q: "\"bell\" ends with zz.", t: false, e: "ll." },
      { q: "\"class\" means فصل.", t: true, e: "Correct." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out (places):", o: ["bell", "library", "park", "museum"], e: "bell is not a place." },
      { q: "Odd one out (double ss):", o: ["buzz", "miss", "grass", "less"], e: "buzz = zz." },
      { q: "A good paragraph \"At the supermarket\" (city – go – buy):", o: ["There is a big supermarket in my city. I go there with my mom. We buy food.", "Supermarket city go buy.", "I goes to supermarket. We buys food.", "The city buy go the supermarket."], e: "Correct grammar." },
      { q: "You need a book about animals. Where do you go?", o: ["the library", "the station", "the supermarket", "the park"], e: "library." },
      { q: "You want to travel to Alexandria by train. Where do you go?", o: ["the train station", "the museum", "the park", "the library"], e: "station." },
      { q: "You want to see very old statues. Where do you go?", o: ["the museum", "the supermarket", "the park", "the house"], e: "museum." },
      { q: "Rearrange: a k p r", o: ["park", "prak", "kpar", "rapk"], e: "park." },
      { q: "Rearrange: s m u m e u", o: ["museum", "musuem", "meusum", "umseum"], e: "museum." },
      { q: "Rearrange: e r t s e m r p u a k", o: ["supermarket", "supermakert", "marketsuper", "supremarket"], e: "supermarket." },
      { q: "A park is a good place to play.", t: true, e: "Correct." }
    ]}
  ]
});
