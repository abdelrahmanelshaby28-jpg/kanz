registerLesson({
  id: "p3-en-2-3",
  lang: "en",
  title: "Lesson 3: My Family Helps Me Grow",
  intro: "How does your family help you? 💞 In this lesson we talk about how family members help us every day, practise my / his / her, and learn the sound \"ph\" = /f/.",
  sections: [
    {
      icon: "🤝", h: "How my family helps me",
      html: `<ul>
        <li>My mother <b>cooks</b> us lunch every day.</li>
        <li>My father <b>helps</b> me do my homework.</li>
        <li>My grandfather <b>takes</b> me to school every day.</li>
        <li>My aunt <b>reads</b> me a story at night.</li>
        <li>My brother <b>plays</b> with me.</li>
        <li>My father and mother help me <b>grow</b> (أكبر وأنمو). Dad <b>reminds</b> me to brush my teeth.</li>
      </ul>`
    },
    {
      icon: "🔤", h: "Phonics: ph = /f/",
      html: `<p>The letters <b>ph</b> together make the sound <b>/f/</b>:</p>
      <ul><li><b>ph</b>one هاتف • <b>ph</b>oto صورة • ele<b>ph</b>ant فيل • gra<b>ph</b> رسم بياني • al<b>ph</b>abet حروف الهجاء</li></ul>
      <div class="tip">💡 The English alphabet has <b>26 letters</b>.</div>`
    }
  ],
  terms: [
    { t: "grow", d: "يكبر / ينمو" },
    { t: "take", d: "يأخذ / يصطحب" },
    { t: "remind", d: "يُذكِّر" },
    { t: "phone", d: "هاتف" },
    { t: "photo", d: "صورة" },
    { t: "elephant", d: "فيل" },
    { t: "alphabet", d: "حروف الهجاء" }
  ],
  levels: [
    { name: "Family helps", questions: [
      { q: "My grandfather ......... me to school every day.", o: ["takes", "reads", "plays", "cooks"], e: "takes me to school." },
      { q: "My sister helps me ......... my homework.", o: ["do", "cook", "make", "grow"], e: "do homework." },
      { q: "My father and mother help me .........", o: ["grow", "remind", "watch", "exam"], e: "grow." },
      { q: "My mother ......... us lunch every day.", o: ["cooks", "plays", "food", "reads"], e: "cooks." },
      { q: "My brother ......... with me.", o: ["plays", "cooks", "food", "grows"], e: "plays." },
      { q: "My aunt ......... me a story.", o: ["reads", "eats", "cooks", "takes"], e: "reads a story." },
      { q: "Do you have a story I can .........?", o: ["read", "raise", "grow", "cook"], e: "read." },
      { q: "Dad always ......... me to brush my teeth.", o: ["reminds", "cooks", "grows", "plays"], e: "reminds." },
      { q: "My father helps me do my .........", o: ["homework", "lunch", "phone", "elephant"], e: "homework." },
      { q: "Family members help each other.", t: true, e: "Correct." }
    ]},
    { name: "Vocabulary", questions: [
      { q: "\"grow\" means:", o: ["يكبر / ينمو", "يطبخ", "يقرأ", "يلعب"], e: "grow." },
      { q: "\"take\" means:", o: ["يأخذ / يصطحب", "يعطي", "ينام", "يكتب"], e: "take." },
      { q: "\"remind\" means:", o: ["يُذكِّر", "ينسى", "يساعد", "يطبخ"], e: "remind." },
      { q: "\"cook\" means:", o: ["يطبخ", "يقرأ", "يلعب", "يرسم"], e: "cook." },
      { q: "\"story\" means:", o: ["قصة", "صورة", "هاتف", "طعام"], e: "story." },
      { q: "\"lunch\" means:", o: ["الغداء", "الإفطار", "العشاء", "الحلوى"], e: "lunch." },
      { q: "\"helpful\" means:", o: ["متعاون", "كسول", "خجول", "غاضب"], e: "helpful." },
      { q: "\"يساعد\" in English:", o: ["help", "grow", "cook", "read"], e: "help." },
      { q: "\"صورة\" in English:", o: ["photo", "phone", "graph", "alphabet"], e: "photo." },
      { q: "\"phone\" means هاتف.", t: true, e: "Correct." }
    ]},
    { name: "Phonics: ph", questions: [
      { q: "Complete: __one (هاتف)", o: ["ph", "f", "wh", "sh"], e: "phone." },
      { q: "Complete: __oto (صورة)", o: ["ph", "wh", "th", "ch"], e: "photo." },
      { q: "Complete: ele__ant (فيل)", o: ["ph", "f", "wh", "gh"], e: "elephant." },
      { q: "Complete: gra__ (رسم بياني)", o: ["ph", "f", "sh", "th"], e: "graph." },
      { q: "Complete: al__abet (حروف الهجاء)", o: ["ph", "f", "wh", "ch"], e: "alphabet." },
      { q: "Circle the word with the /f/ sound: exit – exist – elephant", o: ["elephant", "exit", "exist", "none"], e: "elephant." },
      { q: "Circle the word with the /f/ sound: examine – photo – exam", o: ["photo", "examine", "exam", "none"], e: "photo." },
      { q: "Circle the word with the /f/ sound: example – examine – graph", o: ["graph", "example", "examine", "none"], e: "graph." },
      { q: "The letters \"ph\" sound like:", o: ["/f/", "/p/", "/h/", "/w/"], e: "/f/." },
      { q: "\"phone\" starts with the /f/ sound.", t: true, e: "Correct." }
    ]},
    { name: "Use ph words", questions: [
      { q: "I have a new .........", o: ["phone", "graph", "elephant", "alphabet"], e: "phone (picture)." },
      { q: "The English ......... has 26 letters.", o: ["alphabet", "phone", "photo", "graph"], e: "alphabet." },
      { q: "The ......... is a big animal.", o: ["elephant", "photo", "phone", "graph"], e: "elephant." },
      { q: "Look at this ......... of my family.", o: ["photo", "elephant", "alphabet", "graph"], e: "photo." },
      { q: "The teacher draws a ......... to show numbers.", o: ["graph", "phone", "elephant", "photo"], e: "graph." },
      { q: "Rearrange: o o h t p", o: ["photo", "phtoo", "tohpo", "ootph"], e: "photo." },
      { q: "Rearrange: p a t n h e e l", o: ["elephant", "elepanth", "phantele", "elehpant"], e: "elephant." },
      { q: "Rearrange: g a p r h", o: ["graph", "grahp", "phrag", "gparh"], e: "graph." },
      { q: "Elephants live in zoos and forests.", t: true, e: "Correct." },
      { q: "The English alphabet has 28 letters.", t: false, e: "26 letters." }
    ]},
    { name: "my / his / her", questions: [
      { q: "This is my brother. ......... name is Magdy.", o: ["His", "Her", "He", "My"], e: "his." },
      { q: "......... school friends are helpful.", o: ["My", "I", "She", "He"], e: "My + noun." },
      { q: "This is Amal. ......... bag is pink.", o: ["Her", "His", "My", "She"], e: "Amal → her." },
      { q: "Look at that boy's pet! ......... pet is cute.", o: ["His", "Her", "My", "He"], e: "boy → his." },
      { q: "My father and mother help .........", o: ["me", "my", "I", "mine"], e: "help me." },
      { q: "Samaa helps ......... mother in the kitchen.", o: ["her", "his", "she", "he"], e: "Samaa → her." },
      { q: "Ali loves ......... grandfather.", o: ["his", "her", "he", "she"], e: "Ali → his." },
      { q: "I love ......... family.", o: ["my", "his", "her", "I"], e: "I → my." },
      { q: "\"She helps his brother\" (her own brother) is correct.", t: false, e: "her brother." },
      { q: "\"He reads his book\" is correct.", t: true, e: "Correct." }
    ]},
    { name: "Complete", questions: [
      { q: "I love my family. My mother ......... us lunch every day.", o: ["cooks", "plays", "food", "cook"], e: "cooks." },
      { q: "She reads me a story every night. My brother ......... with me.", o: ["plays", "cooks", "food", "play"], e: "plays." },
      { q: "My father helps me do my homework. He is very .........", o: ["helpful", "shy", "lazy", "angry"], e: "helpful." },
      { q: "My grandmother tells me .........", o: ["stories", "phones", "graphs", "exams"], e: "stories." },
      { q: "My uncle ......... me how to ride a bike.", o: ["teaches", "teach", "teaching", "teachs"], e: "+ es." },
      { q: "My sister ......... me with my drawings.", o: ["helps", "help", "helping", "helpes"], e: "+ s." },
      { q: "We ......... dinner together every evening.", o: ["eat", "eats", "eating", "ate"], e: "We eat." },
      { q: "My aunt ......... me a gift on my birthday.", o: ["gives", "give", "giving", "gaves"], e: "+ s." },
      { q: "My family helps me ......... strong and happy.", o: ["grow", "grows", "growing", "grew"], e: "help me + infinitive." },
      { q: "My grandfather ......... me to the park.", o: ["takes", "take", "taking", "takies"], e: "+ s." }
    ]},
    { name: "Reading", questions: [
      { q: "Read: \"Samaa is a very kind girl. She likes to help everyone at home and at school. Samaa helps her mother in the kitchen and helps her friends with their homework. She helps her brother read a lot of books and plays with him. She loves her family and her teachers very much.\" – Samaa helps her ......... in the kitchen.", o: ["mother", "brother", "father", "friend"], e: "mother." },
      { q: "(Same text) Samaa helps her friends with their .........", o: ["homework", "food", "lunch", "phones"], e: "homework." },
      { q: "(Same text) The main idea:", o: ["Samaa is a kind and helpful girl.", "Samaa is lazy.", "Samaa goes to the zoo.", "Samaa likes elephants."], e: "Main idea." },
      { q: "(Same text) How does Samaa help her brother?", o: ["She helps him read books and plays with him.", "She cooks for him.", "She takes him to school.", "She buys him a phone."], e: "Detail." },
      { q: "(Same text) Samaa is a very ......... girl.", o: ["kind", "shy", "angry", "lazy"], e: "kind." },
      { q: "(Same text) Samaa helps people at home and at .........", o: ["school", "the zoo", "the hospital", "the bank"], e: "school." },
      { q: "(Same text) Samaa loves her teachers.", t: true, e: "Correct." },
      { q: "(Same text) Samaa doesn't like helping others.", t: false, e: "She likes to help." },
      { q: "(Same text) Samaa plays with her brother.", t: true, e: "Correct." },
      { q: "(Same text) Samaa helps her father in the garden.", t: false, e: "Not in the text." }
    ]},
    { name: "Reorder", questions: [
      { q: "Reorder: grow. – My – helps – family – me", o: ["My family helps me grow.", "Me my family helps grow.", "Grow my family helps me.", "My helps family me grow."], e: "Statement." },
      { q: "Reorder: My – me – aunt – a story. – reads", o: ["My aunt reads me a story.", "My me aunt reads a story.", "A story my aunt me reads.", "Reads my aunt me a story."], e: "Statement." },
      { q: "Reorder: lunch. – cooks – My – mother", o: ["My mother cooks lunch.", "Lunch my mother cooks.", "Cooks my mother lunch.", "My cooks mother lunch."], e: "Statement." },
      { q: "Reorder: takes – me – Grandpa – to school.", o: ["Grandpa takes me to school.", "Me takes Grandpa to school.", "To school Grandpa me takes.", "Takes Grandpa me to school."], e: "Statement." },
      { q: "Reorder: with – plays – brother – My – me.", o: ["My brother plays with me.", "With me my brother plays.", "My plays brother with me.", "Plays with my brother me."], e: "Statement." },
      { q: "Punctuate: \"my brother plays with me\"", o: ["My brother plays with me.", "my brother plays with me?", "My Brother Plays With Me", "my brother plays with me."], e: "Capital + ." },
      { q: "Punctuate: \"do you love your family\"", o: ["Do you love your family?", "do you love your family.", "Do you love your family.", "Do You Love Your Family"], e: "Question mark." },
      { q: "Punctuate: \"i have a new phone\"", o: ["I have a new phone.", "i have a new phone.", "I have a new phone?", "I Have A New Phone"], e: "I capital." },
      { q: "\"Do you love your family?\" needs a question mark.", t: true, e: "Correct." },
      { q: "We start sentences with a small letter.", t: false, e: "Capital." }
    ]},
    { name: "True or False", questions: [
      { q: "\"photo\" has the /f/ sound.", t: true, e: "ph = /f/." },
      { q: "\"elephant\" has the letters ph.", t: true, e: "Correct." },
      { q: "\"exit\" has the /f/ sound.", t: false, e: "/gz/." },
      { q: "My grandfather is my father's father or my mother's father.", t: true, e: "Correct." },
      { q: "\"remind\" means \"forget\".", t: false, e: "remind = يذكّر." },
      { q: "We say \"She cooks\" not \"She cook\".", t: true, e: "+ s." },
      { q: "\"My family helps me grow\" means they help me become better.", t: true, e: "Correct." },
      { q: "\"graph\" means حروف الهجاء.", t: false, e: "رسم بياني." },
      { q: "A helpful person helps others.", t: true, e: "Correct." },
      { q: "\"alphabet\" means حروف الهجاء.", t: true, e: "Correct." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out (ph words):", o: ["exam", "phone", "photo", "graph"], e: "exam has x." },
      { q: "Odd one out (family members):", o: ["elephant", "uncle", "aunt", "cousin"], e: "elephant is an animal." },
      { q: "A good paragraph \"How your family helps you\" (father – mother – grow):", o: ["My father helps me with homework. My mother cooks for me. They help me grow.", "My father help me. My mother cook. They grows me.", "Father mother grow help.", "My father are helpful. My mother am kind. They grows."], e: "Correct grammar." },
      { q: "Choose the correct sentence:", o: ["My grandmother reads me a story.", "My grandmother read me a story every day.", "My grandmother reading me a story.", "My grandmother readies me a story."], e: "+ s." },
      { q: "Which sentence is correct?", o: ["My cousins play with me.", "My cousins plays with me.", "My cousins playing with me.", "My cousins plaies with me."], e: "plural." },
      { q: "\"My father and mother help me .........\" – remind / watch / grow", o: ["grow", "remind", "watch", "graph"], e: "grow." },
      { q: "Which word has the same /f/ sound as \"fish\"?", o: ["phone", "wheel", "exam", "pen"], e: "phone." },
      { q: "We can thank our family by:", o: ["helping them too", "shouting", "being lazy", "breaking things"], e: "Help back." },
      { q: "\"ph\" in \"photo\" sounds like \"f\" in \"fun\".", t: true, e: "Correct." },
      { q: "Only parents can help us grow.", t: false, e: "All family members help." }
    ]}
  ]
});
