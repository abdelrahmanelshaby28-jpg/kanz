registerLesson({
  id: "p3-en-2-4",
  lang: "en",
  title: "Lesson 4: Jobs in My Family",
  intro: "What does your father do? What does your mother do? 👩‍⚕️👨‍🌾 In this lesson we learn job words: farmer, doctor, teacher, baker and pilot, and what each person does.",
  sections: [
    {
      icon: "👷", h: "Jobs",
      html: `<ul>
        <li><b>farmer</b> فلاح/مزارع – grows plants and works on a farm.</li>
        <li><b>doctor</b> طبيب – helps <b>patients</b> (مرضى) in the hospital.</li>
        <li><b>teacher</b> مدرّس – teaches children at a <b>school</b>.</li>
        <li><b>baker</b> خبّاز – bakes hot <b>bread</b> and <b>delicious</b> (لذيذة) cakes.</li>
        <li><b>pilot</b> طيّار – flies a plane and travels <b>around the world</b> (حول العالم).</li>
      </ul>`
    },
    {
      icon: "✏️", h: "Verbs",
      html: `<p>work → worked (يعمل) • help → helped (يساعد) • bake → baked (يخبز) • travel → traveled (يسافر)</p>
      <p>Talking about jobs: My father <b>works</b> at a hospital. <b>He is a doctor.</b> • My mother <b>teaches</b> children. <b>She is a teacher.</b></p>
      <div class="tip">💡 Use <b>a</b> before a job: He is <b>a</b> pilot. She is <b>a</b> baker.</div>`
    }
  ],
  terms: [
    { t: "farmer", d: "فلاح / مزارع" },
    { t: "doctor", d: "طبيب" },
    { t: "teacher", d: "مدرّس / معلّم" },
    { t: "baker", d: "خبّاز" },
    { t: "pilot", d: "طيّار" },
    { t: "patients", d: "مرضى" },
    { t: "delicious", d: "لذيذ" }
  ],
  levels: [
    { name: "Jobs", questions: [
      { q: "\"farmer\" means:", o: ["فلاح", "طبيب", "خبّاز", "طيّار"], e: "farmer." },
      { q: "\"doctor\" means:", o: ["طبيب", "مدرّس", "فلاح", "طيّار"], e: "doctor." },
      { q: "\"baker\" means:", o: ["خبّاز", "طبّاخ", "فلاح", "مدرّس"], e: "baker." },
      { q: "\"pilot\" means:", o: ["طيّار", "سائق", "طبيب", "جندي"], e: "pilot." },
      { q: "\"teacher\" means:", o: ["مدرّس", "طالب", "خبّاز", "فلاح"], e: "teacher." },
      { q: "\"patients\" means:", o: ["مرضى", "أطباء", "طلاب", "أطفال"], e: "patients." },
      { q: "\"delicious\" means:", o: ["لذيذ", "ساخن", "بارد", "كبير"], e: "delicious." },
      { q: "\"bread\" means:", o: ["خبز", "سمك", "كعكة", "فاكهة"], e: "bread." },
      { q: "\"around the world\" means:", o: ["حول العالم", "في المدرسة", "في البيت", "في الحديقة"], e: "around the world." },
      { q: "\"travel\" means يسافر.", t: true, e: "Correct." }
    ]},
    { name: "Who does it?", questions: [
      { q: "The ......... works at a school.", o: ["teacher", "pilot", "baker", "farmer"], e: "teacher." },
      { q: "The baker makes hot .........", o: ["bread", "school", "fish", "planes"], e: "bread." },
      { q: "The pilot travels around the .........", o: ["world", "bread", "school", "farm"], e: "world." },
      { q: "The doctor helps ......... in the hospital.", o: ["patients", "cousins", "students", "planes"], e: "patients." },
      { q: "The ......... grows vegetables on the farm.", o: ["farmer", "pilot", "doctor", "teacher"], e: "farmer." },
      { q: "The ......... flies a plane.", o: ["pilot", "baker", "farmer", "teacher"], e: "pilot." },
      { q: "The ......... bakes delicious cakes.", o: ["baker", "pilot", "doctor", "farmer"], e: "baker." },
      { q: "My mother is a ......... . She works at a school.", o: ["teacher", "doctor", "pilot", "farmer"], e: "school → teacher." },
      { q: "A doctor works at a .........", o: ["hospital", "farm", "bakery", "plane"], e: "hospital." },
      { q: "A teacher teaches children.", t: true, e: "Correct." }
    ]},
    { name: "Verbs", questions: [
      { q: "Past of \"work\":", o: ["worked", "workt", "works", "working"], e: "regular." },
      { q: "Past of \"help\":", o: ["helped", "helpt", "helps", "helping"], e: "regular." },
      { q: "Past of \"bake\":", o: ["baked", "bakeed", "bakes", "baking"], e: "+ d." },
      { q: "Past of \"travel\":", o: ["traveled", "travelt", "travels", "traveling"], e: "+ ed." },
      { q: "\"work\" means:", o: ["يعمل", "يسافر", "يخبز", "يساعد"], e: "work." },
      { q: "\"bake\" means:", o: ["يخبز", "يطبخ", "يزرع", "يسافر"], e: "bake." },
      { q: "My father ......... at a hospital.", o: ["works", "work", "working", "workes"], e: "+ s." },
      { q: "My cousin ......... delicious cakes.", o: ["bakes", "bake", "baking", "bakies"], e: "+ s." },
      { q: "My uncle ......... around the world.", o: ["travels", "travel", "traveling", "travelies"], e: "+ s." },
      { q: "The doctor ......... patients feel well.", o: ["helps", "help", "helping", "helpes"], e: "+ s." }
    ]},
    { name: "Reading", questions: [
      { q: "Read: \"I'm Soha. My father works at a hospital. He is a doctor. He helps patients feel well. My cousin bakes delicious cakes. He is a very good baker. My mother teaches children. She is an English teacher. My uncle is a pilot. He travels around the world and sees many places.\" – \"patients\" are people who are .........", o: ["sick", "angry", "happy", "tall"], e: "sick." },
      { q: "(Same text) Soha's mother works as a .........", o: ["teacher", "pilot", "baker", "doctor"], e: "teacher." },
      { q: "(Same text) What is Soha's father's job?", o: ["doctor", "pilot", "farmer", "baker"], e: "doctor." },
      { q: "(Same text) What does Soha's cousin do?", o: ["He bakes delicious cakes.", "He flies planes.", "He teaches.", "He helps patients."], e: "baker." },
      { q: "(Same text) Who travels around the world?", o: ["her uncle", "her father", "her mother", "her cousin"], e: "uncle." },
      { q: "(Same text) Soha's mother teaches .........", o: ["English", "math", "science", "Arabic"], e: "English teacher." },
      { q: "(Same text) Where does Soha's father work?", o: ["at a hospital", "at a school", "at a bakery", "on a farm"], e: "hospital." },
      { q: "(Same text) Soha's uncle sees many places.", t: true, e: "Correct." },
      { q: "(Same text) Soha's cousin is a doctor.", t: false, e: "a baker." },
      { q: "(Same text) Soha's father helps patients feel well.", t: true, e: "Correct." }
    ]},
    { name: "Complete", questions: [
      { q: "My aunt is a ......... . She teaches children at a school.", o: ["teacher", "doctor", "pilot", "baker"], e: "school." },
      { q: "My brother helps me ......... my homework.", o: ["do", "make", "play", "bake"], e: "do homework." },
      { q: "Amal wears a beautiful dress. ......... friends love it.", o: ["Her", "His", "She", "He"], e: "her." },
      { q: "He has a new bag. ......... bag is big.", o: ["His", "He", "Her", "My"], e: "his." },
      { q: "My father reads me a ......... every week.", o: ["story", "lunch", "food", "bread"], e: "story." },
      { q: "This is ......... heavy bag. It isn't his bag.", o: ["my", "his", "me", "he"], e: "my." },
      { q: "My grandfather is a ......... . He grows wheat.", o: ["farmer", "pilot", "doctor", "teacher"], e: "farmer." },
      { q: "The baker gets up early to bake .........", o: ["bread", "planes", "patients", "schools"], e: "bread." },
      { q: "She is ......... English teacher.", o: ["an", "a", "the", "—"], e: "an + vowel sound." },
      { q: "He is ......... pilot.", o: ["a", "an", "—", "two"], e: "a + consonant." }
    ]},
    { name: "Reorder", questions: [
      { q: "Reorder: farmer. – grandfather – My – is – a", o: ["My grandfather is a farmer.", "A farmer my grandfather is.", "My is grandfather a farmer.", "Grandfather my a farmer is."], e: "Statement." },
      { q: "Reorder: bread. – He – delicious – bakes", o: ["He bakes delicious bread.", "Delicious he bakes bread.", "He delicious bakes bread.", "Bread he bakes delicious."], e: "Statement." },
      { q: "Reorder: A doctor – patients – the – at – helps – hospital.", o: ["A doctor helps patients at the hospital.", "A doctor patients helps the at hospital.", "At the hospital patients a doctor helps.", "Helps a doctor patients at the hospital."], e: "Statement." },
      { q: "Reorder: mother – My – us – cooks – food.", o: ["My mother cooks us food.", "Us my mother cooks food.", "My cooks mother us food.", "Food my mother us cooks."], e: "Statement." },
      { q: "Reorder: pilot. – is – uncle – My – a", o: ["My uncle is a pilot.", "A pilot is my uncle is.", "My is uncle a pilot.", "Uncle my pilot is a."], e: "Statement." },
      { q: "Punctuate: \"my father is a teacher\"", o: ["My father is a teacher.", "my father is a teacher.", "My Father Is A Teacher", "my father is a teacher?"], e: "Capital + ." },
      { q: "Punctuate: \"do you want to be a doctor\"", o: ["Do you want to be a doctor?", "do you want to be a doctor.", "Do you want to be a doctor.", "Do You Want To Be A Doctor"], e: "Question." },
      { q: "Rearrange: m r e a f r", o: ["farmer", "framer", "remraf", "farmre"], e: "farmer." },
      { q: "Rearrange: t i l o p", o: ["pilot", "polit", "tilop", "plito"], e: "pilot." },
      { q: "Rearrange: k e r a b", o: ["baker", "break", "kerab", "bakre"], e: "baker." }
    ]},
    { name: "Dream jobs", questions: [
      { q: "\"What do you want to be?\" – \".........\"", o: ["I want to be a doctor.", "I am fine.", "I am 9.", "I like bread."], e: "Dream job." },
      { q: "I want to help sick people. I want to be a .........", o: ["doctor", "baker", "pilot", "farmer"], e: "doctor." },
      { q: "I want to fly planes. I want to be a .........", o: ["pilot", "teacher", "farmer", "doctor"], e: "pilot." },
      { q: "I want to teach children. I want to be a .........", o: ["teacher", "pilot", "baker", "farmer"], e: "teacher." },
      { q: "I love making bread and cakes. I want to be a .........", o: ["baker", "doctor", "pilot", "teacher"], e: "baker." },
      { q: "I love plants and animals on farms. I want to be a .........", o: ["farmer", "pilot", "doctor", "teacher"], e: "farmer." },
      { q: "\"What does your father do?\" – \".........\"", o: ["He is a farmer.", "He is tall.", "He is fine.", "He is 40."], e: "Job." },
      { q: "\"What does your mother do?\" – \".........\"", o: ["She is a teacher.", "She is kind.", "She is in the kitchen.", "She is my mother."], e: "Job." },
      { q: "All jobs are important.", t: true, e: "Correct." },
      { q: "A pilot works in a bakery.", t: false, e: "He flies planes." }
    ]},
    { name: "Unit 2 review", questions: [
      { q: "My father's sister is my .........", o: ["aunt", "uncle", "cousin", "grandmother"], e: "aunt." },
      { q: "Ali has a bike. ......... bike is red.", o: ["His", "Her", "My", "He"], e: "his." },
      { q: "We eat salted fish on .........", o: ["Sham El-Nessim", "Mother's Day", "6th of October", "Eid Al-Fitr"], e: "Sham El-Nessim." },
      { q: "The word with the /gz/ sound:", o: ["exam", "phone", "what", "baker"], e: "exam." },
      { q: "The word with the /f/ sound:", o: ["photo", "exit", "wheel", "pilot"], e: "photo." },
      { q: "My grandfather ......... me to school.", o: ["takes", "take", "taking", "takies"], e: "+ s." },
      { q: "The ......... reminds us of our brave soldiers.", o: ["6th of October", "Sham El-Nessim", "Mother's Day", "Eid Al-Fitr"], e: "6th of October." },
      { q: "The ......... helps patients.", o: ["doctor", "pilot", "baker", "farmer"], e: "doctor." },
      { q: "\"Her\" is used for a girl.", t: true, e: "Correct." },
      { q: "Unit 2 is about family.", t: true, e: "My Family and I." }
    ]},
    { name: "True or False", questions: [
      { q: "A farmer works on a farm.", t: true, e: "Correct." },
      { q: "A baker bakes bread.", t: true, e: "Correct." },
      { q: "A teacher flies planes.", t: false, e: "A pilot does." },
      { q: "A doctor helps patients.", t: true, e: "Correct." },
      { q: "\"delicious\" means very tasty.", t: true, e: "Correct." },
      { q: "The past of \"bake\" is \"baked\".", t: true, e: "Correct." },
      { q: "\"He is an pilot\" is correct.", t: false, e: "a pilot." },
      { q: "A pilot travels around the world.", t: true, e: "Correct." },
      { q: "Patients are healthy people.", t: false, e: "sick people." },
      { q: "\"She is a doctor\" tells us her job.", t: true, e: "Correct." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out (jobs):", o: ["bread", "farmer", "doctor", "pilot"], e: "bread is food." },
      { q: "Odd one out (places of work):", o: ["patient", "hospital", "school", "farm"], e: "patient is a person." },
      { q: "A good paragraph \"Jobs in your family\" (work – help – father):", o: ["My father is a doctor. He works at a hospital. He helps patients.", "My father are doctor. He work hospital. He help.", "Father work help.", "My father is an doctor. He works. He helps."], e: "Correct grammar." },
      { q: "Choose the correct sentence:", o: ["My mother teaches English.", "My mother teach English.", "My mother teachs English.", "My mother teaching English."], e: "teach → teaches." },
      { q: "Which sentence is correct?", o: ["The pilots travel around the world.", "The pilots travels around the world.", "The pilot travel around the world.", "The pilots traveling around the world."], e: "plural." },
      { q: "Who works with bread and an oven?", o: ["baker", "pilot", "teacher", "doctor"], e: "baker." },
      { q: "Who works with planes and the sky?", o: ["pilot", "farmer", "baker", "teacher"], e: "pilot." },
      { q: "Who works with books and students?", o: ["teacher", "pilot", "farmer", "baker"], e: "teacher." },
      { q: "We should respect all jobs.", t: true, e: "Correct." },
      { q: "\"My uncle is a pilot. His job is flying planes.\" is correct.", t: true, e: "Correct." }
    ]}
  ]
});
