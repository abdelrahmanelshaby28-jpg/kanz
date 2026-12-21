registerLesson({
  id: "p6-en-2-2",
  lang: "en",
  title: "Lesson 2: How's the Weather in Your City? + Present Continuous",
  intro: "Rainy and windy in Alexandria, warm and sunny in Cairo, very hot in Aswan! Youssef writes to John about the weather in Egypt today. Then we learn the present continuous to talk about actions happening now.",
  sections: [
    {
      icon: "🌦️", h: "Youssef's email (our words)",
      html: `<div class="table-wrap"><table>
        <tr><th>City</th><th>Weather</th><th>What people are doing</th></tr>
        <tr><td>Alexandria</td><td>windy and rainy, dark clouds, high waves</td><td>People are staying <b>indoors</b>; streets are <b>wet</b>; some shops are closing early.</td></tr>
        <tr><td>Cairo</td><td>warm and sunny, clear sky</td><td>People are walking in the streets; children are playing in parks; some students are doing homework <b>outdoors</b>; birds are flying.</td></tr>
        <tr><td>Aswan</td><td>hot, strong sun, clear sky</td><td>Farmers water plants early; people drink lots of water, wear <b>hats and sunglasses</b> and sit in the <b>shade</b>.</td></tr>
      </table></div>
      <p>Egyptians are checking the weather to take care of their homes and plants. Youssef asks: «What is the weather like in your city? <b>Write back</b> soon.»</p>
      <p><b>Words:</b> weather (الطقس) • outdoors (في الخارج) • indoors (بالداخل) • shade (ظل) • waves (أمواج) • sunglasses (نظارة شمس) • clouds (سحب) • sky • hats • farmers</p>
      <p><b>Adjectives:</b> different • wet (مبلل) • high • rainy • warm (دافئ) • cold • dark • clear (صافٍ) • windy (عاصف) • sunny • hot • strong</p>
      <p><b>Verbs:</b> want → wanted • play → played • close → closed • walk → walked • protect → protected • tell → told • see → saw • fly → flew • wear → wore • sit → sat</p>
      <p><b>Expressions:</b> write back (يرد على رسالة) • stay indoors (يبقى بالداخل)</p>`
    },
    {
      icon: "▶️", h: "The present continuous",
      html: `<p>We use the present continuous to talk about <b>actions happening now</b>.</p>
      <div class="table-wrap"><table>
        <tr><th>Form</th><th>Rule</th><th>Example</th></tr>
        <tr><td>Affirmative</td><td>I am ('m) / He, She, It is ('s) / You, We, They are ('re) + verb-ing</td><td>We are visiting Grandma. Ahmed is playing football now.</td></tr>
        <tr><td>Negative</td><td>am / is / are + not + verb-ing</td><td>They are not (aren't) playing in the garden.</td></tr>
        <tr><td>Yes/No question</td><td>Am / Is / Are + subject + verb-ing…?</td><td>Are you watching TV now? – Yes, I am. / No, I'm not.</td></tr>
        <tr><td>Wh- question</td><td>Question word + am/is/are + subject + verb-ing…?</td><td>What is he doing now? – He is eating lunch.</td></tr>
      </table></div>
      <div class="tip">✍️ <b>Spelling:</b> verb ends in -e → delete e + ing (make → making) • vowel + consonant at the end → double the consonant (swim → swimming, sit → sitting, run → running).</div>
      <p><b>Key words:</b> now • right now • at the moment • Look! • Listen!</p>`
    }
  ],
  terms: [
    { t: "present continuous", d: "am/is/are + verb-ing for actions happening now." },
    { t: "indoors / outdoors", d: "inside a building / outside." },
    { t: "shade", d: "a dark cool area out of the sun." },
    { t: "windy", d: "with a lot of wind." },
    { t: "write back", d: "to reply to a message." },
    { t: "at the moment", d: "now." }
  ],
  levels: [
    { name: "The email", questions: [
      { q: "Who writes the email?", o: ["Youssef", "John", "Fady", "Mark"], e: "Email." },
      { q: "The weather in Alexandria is…", o: ["windy and rainy", "hot and sunny", "warm and clear", "snowy"], e: "Email." },
      { q: "Why are people in Alexandria staying indoors?", o: ["Because it's cold and the streets are wet", "Because it's hot", "Because it's a holiday", "Because they are sick"], e: "Reason." },
      { q: "The weather in Cairo is…", o: ["warm and sunny", "rainy", "windy", "very cold"], e: "Email." },
      { q: "In Cairo, some students are doing their homework…", o: ["outdoors", "indoors", "on the beach", "in a boat"], e: "Email." },
      { q: "In Aswan, it is…", o: ["hot", "rainy", "cold", "windy"], e: "Email." },
      { q: "What do people in Aswan do to stay safe in the hot weather?", o: ["drink water, wear hats and sunglasses, sit in the shade", "swim in the sea", "stay in bed", "wear coats"], e: "Detail." },
      { q: "Farmers in Aswan water their plants…", o: ["early in the morning", "at noon", "at night", "never"], e: "Detail." },
      { q: "How is the weather in Alexandria different from Cairo?", o: ["Alexandria is rainy and windy; Cairo is warm and sunny", "They are the same", "Cairo is rainy", "Alexandria is hot"], e: "Compare." },
      { q: "Youssef asks John to write back soon.", t: true, e: "Email." }
    ]},
    { name: "Weather words", questions: [
      { q: "It's … in Cairo today. The sun is strong.", o: ["sunny", "cold", "windy", "rainy"], e: "Word." },
      { q: "The … are so high that my children can't swim safely.", o: ["waves", "clouds", "trees", "mountains"], e: "Word." },
      { q: "People sit in the … to protect themselves from the sun.", o: ["shade", "cloud", "weather", "sky"], e: "Word." },
      { q: "It was so … outside that we couldn't go to the park.", o: ["windy", "quiet", "clear", "calm"], e: "Word." },
      { q: "In Alexandria, the streets are … because of the rain.", o: ["wet", "warm", "indoors", "outdoors"], e: "Box." },
      { q: "People are staying … because of the cold wind.", o: ["indoors", "outdoors", "warm", "wet"], e: "Box." },
      { q: "In Cairo, the weather is … and sunny.", o: ["warm", "wet", "indoors", "outdoors"], e: "Box." },
      { q: "People in Aswan wear … to protect their eyes from the sun.", o: ["sunglasses", "boots", "jackets", "gloves"], e: "Word." },
      { q: "«clear sky» means…", o: ["سماء صافية", "سماء ملبدة", "سماء ممطرة", "سماء مظلمة"], e: "Meaning." },
      { q: "«weather» means الطقس.", t: true, e: "Word." }
    ]},
    { name: "Form: am / is / are + ing", questions: [
      { q: "She … a new movie in the living room now.", o: ["is watching", "watch", "watches", "watched"], e: "Present continuous." },
      { q: "We … dinner with our cousins at the moment.", o: ["are having", "have", "had", "has"], e: "Present continuous." },
      { q: "Amira … doing her homework now because she is too tired.", o: ["isn't", "am not", "aren't", "weren't"], e: "Negative." },
      { q: "… they playing football in the park now?", o: ["Are", "Do", "Does", "Is"], e: "Question." },
      { q: "My parents are … in the garden at the moment.", o: ["sitting", "sit", "sat", "sits"], e: "verb-ing." },
      { q: "I am listening to my favourite music…", o: ["now", "yesterday", "every day", "last week"], e: "Key word." },
      { q: "Why … Fares crying in his room?", o: ["is", "does", "do", "are"], e: "Wh-question." },
      { q: "What is … studying now?", o: ["she", "I", "they", "we"], e: "is + she." },
      { q: "Look! The children (am) playing in the garden.", o: ["are", "am", "is", "be"], e: "Correction." },
      { q: "(Be) you watching a movie at the moment?", o: ["Are", "Is", "Am", "Be"], e: "Correction." }
    ]},
    { name: "Correct form", questions: [
      { q: "My sister (aren't) cooking lunch now.", o: ["isn't", "aren't", "am not", "don't"], e: "Correction." },
      { q: "They are (study) for their English test now.", o: ["studying", "study", "studies", "studied"], e: "verb-ing." },
      { q: "I am (not eat) lunch because I'm not hungry.", o: ["not eating", "not eat", "don't eat", "no eating"], e: "Negative." },
      { q: "It is (rained) heavily at the moment.", o: ["raining", "rained", "rain", "rains"], e: "verb-ing." },
      { q: "Adam and Youssef are (draw) pictures.", o: ["drawing", "draw", "draws", "drew"], e: "verb-ing." },
      { q: "He's (writes) an email to his friend now.", o: ["writing", "writes", "write", "wrote"], e: "verb-ing." },
      { q: "My dad is (fix) the car in the garage right now.", o: ["fixing", "fix", "fixes", "fixed"], e: "verb-ing." },
      { q: "(Am) the cleaner cleaning the classroom at the moment?", o: ["Is", "Am", "Are", "Do"], e: "Singular." },
      { q: "We are (visit) Grandma.", o: ["visiting", "visit", "visits", "visited"], e: "verb-ing." },
      { q: "What is he (do) now?", o: ["doing", "do", "does", "did"], e: "verb-ing." }
    ]},
    { name: "Spelling -ing", questions: [
      { q: "make + ing…", o: ["making", "makeing", "makking", "makeng"], e: "Delete e." },
      { q: "swim + ing…", o: ["swimming", "swiming", "swimeing", "swimmming"], e: "Double." },
      { q: "write + ing…", o: ["writing", "writeing", "writting", "wrieting"], e: "Delete e." },
      { q: "sit + ing…", o: ["sitting", "siting", "sitteing", "siteing"], e: "Double." },
      { q: "run + ing…", o: ["running", "runing", "runeing", "runnning"], e: "Double." },
      { q: "play + ing…", o: ["playing", "plaing", "playying", "plaiing"], e: "Just add ing." },
      { q: "dance + ing…", o: ["dancing", "danceing", "dancking", "dansing"], e: "Delete e." },
      { q: "get + ing…", o: ["getting", "geting", "geeting", "getteing"], e: "Double." },
      { q: "read + ing…", o: ["reading", "readding", "readeing", "reding"], e: "Just add ing." },
      { q: "«come» becomes «comeing».", t: false, e: "coming." }
    ]},
    { name: "Key words & tenses", questions: [
      { q: "Which is a present continuous key word?", o: ["at the moment", "every day", "usually", "yesterday"], e: "Key word." },
      { q: "Which is a present simple key word?", o: ["every day", "now", "Look!", "at the moment"], e: "Key word." },
      { q: "Look! The bird … over the tree.", o: ["is flying", "flies", "fly", "flew"], e: "Look!" },
      { q: "She usually … to school by bus.", o: ["goes", "is going", "go", "going"], e: "Habit." },
      { q: "Listen! Someone … the piano.", o: ["is playing", "plays", "play", "played"], e: "Listen!" },
      { q: "We … English every Sunday.", o: ["study", "are studying", "studying", "studies"], e: "Habit." },
      { q: "Right now, it … in Alexandria.", o: ["is raining", "rains", "rain", "rained"], e: "Now." },
      { q: "Farmers usually … plants early.", o: ["water", "are watering", "waters", "watering"], e: "Habit." },
      { q: "«at the moment» means…", o: ["في هذه اللحظة", "أمس", "كل يوم", "عادة"], e: "Meaning." },
      { q: "We use the present continuous for habits.", t: false, e: "For actions now." }
    ]},
    { name: "Reading & writing", questions: [
      { q: "The text «The weather in Egypt is different…» is mainly about…", o: ["different weather in Egyptian cities", "Egyptian food", "school subjects", "plants"], e: "Main idea." },
      { q: "In Alexandria, shops are … early.", o: ["closing", "opening", "cleaning", "moving"], e: "Detail." },
      { q: "Why are people doing different activities in each city?", o: ["Because each city has its own weather", "Because it is a holiday", "Because of school", "No reason"], e: "Reason." },
      { q: "Summarize: …", o: ["Each Egyptian city has different weather, so people do different activities", "All cities have the same weather", "It snows in Aswan", "People in Cairo are swimming"], e: "Summary." },
      { q: "Punctuate: what is the weather like in your city", o: ["What is the weather like in your city?", "what is the weather like in your city.", "What is the weather like in your city.", "What Is The Weather Like In Your City"], e: "Question mark." },
      { q: "A closing for an informal email…", o: ["Your friend, Youssef", "Yours faithfully, Manager", "Dear Sir", "To whom it may concern"], e: "Email." },
      { q: "The subject of Youssef's email…", o: ["Weather in Egypt", "My School", "Ras Mohamed", "My Garden"], e: "Email." },
      { q: "«Write back soon» means…", o: ["رد عليّ قريبًا", "اكتب قصة", "لا ترد", "اكتب على الحائط"], e: "Expression." },
      { q: "Which sentence describes hot weather?", o: ["The sun is very strong and people sit in the shade.", "It is raining and windy.", "The streets are wet.", "Dark clouds are in the sky."], e: "Application." },
      { q: "Which sentence describes rainy weather?", o: ["The streets are wet and people stay indoors.", "People wear sunglasses.", "The sky is clear.", "Children play outdoors in the sun."], e: "Application." }
    ]},
    { name: "True or False", questions: [
      { q: "In Alexandria, the sky is full of dark clouds.", t: true, e: "Email." },
      { q: "Children in Cairo are playing in the parks.", t: true, e: "Email." },
      { q: "In Aswan, people wear jackets.", t: false, e: "Hats and sunglasses." },
      { q: "The waves are high in Alexandria.", t: true, e: "Email." },
      { q: "In Cairo, the weather is cold and rainy.", t: false, e: "Warm and sunny." },
      { q: "«They aren't playing» is a negative sentence.", t: true, e: "Grammar." },
      { q: "«Is she swimming now?» is correct.", t: true, e: "Grammar." },
      { q: "«He are reading now» is correct.", t: false, e: "He is reading." },
      { q: "Past of «wear» is «wore».", t: true, e: "Irregular." },
      { q: "Past of «fly» is «flied».", t: false, e: "flew." }
    ]},
    { name: "Mixed review", questions: [
      { q: "John is Youssef's…", o: ["friend", "teacher", "brother", "father"], e: "Email closing: Your friend." },
      { q: "In Cairo, Youssef can see birds flying in the clear…", o: ["sky", "sea", "street", "shade"], e: "Email." },
      { q: "«strong sun» means…", o: ["شمس قوية", "شمس ضعيفة", "سحب كثيرة", "مطر شديد"], e: "Meaning." },
      { q: "«dark clouds» usually mean…", o: ["rain may come", "very hot sun", "snow in Aswan", "clear sky"], e: "Inference." },
      { q: "«stay indoors» means…", o: ["يبقى بالداخل", "يخرج", "يسافر", "يسبح"], e: "Expression." },
      { q: "Past of «close»…", o: ["closed", "close", "closes", "closs"], e: "Regular." },
      { q: "Past of «sit»…", o: ["sat", "sitted", "seat", "sits"], e: "Irregular." },
      { q: "Past of «tell»…", o: ["told", "telled", "tell", "tells"], e: "Irregular." },
      { q: "We say: The children … playing now.", o: ["are", "is", "am", "be"], e: "Plural." },
      { q: "The weather in Aswan is hot.", t: true, e: "Email." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out: sunny – windy – rainy – shade", o: ["shade", "sunny", "windy", "rainy"], e: "Not weather adjective." },
      { q: "Odd one out: hats – sunglasses – shade – waves", o: ["waves", "hats", "sunglasses", "shade"], e: "Not sun protection." },
      { q: "Odd one out: now – right now – at the moment – every day", o: ["every day", "now", "right now", "at the moment"], e: "Not continuous." },
      { q: "Odd one out: told – saw – flew – play", o: ["play", "told", "saw", "flew"], e: "Not past." },
      { q: "Make a question: He is eating lunch. (What)", o: ["What is he eating?", "What does he eating?", "What he is eating?", "What are he eating?"], e: "Wh-question." },
      { q: "Make negative: I am watching TV.", o: ["I'm not watching TV.", "I don't watching TV.", "I amn't watch TV.", "I not watching TV."], e: "Negative." },
      { q: "Choose the correct answer: «Are you watching TV now?» – No, …", o: ["I'm not.", "I don't.", "I amn't.", "I isn't."], e: "Short answer." },
      { q: "If it's very hot, the best advice is…", o: ["Stay in the shade and drink water.", "Wear a heavy coat.", "Run at noon.", "Stay in the sun all day."], e: "Application." },
      { q: "Why are Egyptians checking the weather?", o: ["To take care of their homes and plants", "To go swimming", "To buy cars", "To play games"], e: "Detail." },
      { q: "Best summary of the lesson…", o: ["The weather differs in Alexandria, Cairo and Aswan; we use am/is/are + verb-ing for actions happening now", "It's always sunny in Egypt", "The present continuous is for habits", "Youssef lives in Aswan"], e: "Summary." }
    ]}
  ]
});
