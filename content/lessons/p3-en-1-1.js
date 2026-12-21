registerLesson({
  id: "p3-en-1-1",
  lang: "en",
  title: "Lesson 1: Greetings and Introductions",
  intro: "Hello, friend! 👋 In this lesson we learn how to say hello, introduce ourselves, ask about names and ages, and say goodbye politely.",
  sections: [
    {
      icon: "👋", h: "Greetings",
      html: `<ul>
        <li><b>Hello! / Hi!</b> – مرحبًا</li>
        <li><b>Good morning!</b> – صباح الخير</li>
        <li><b>How are you?</b> – كيف حالك؟ → <b>I'm fine, thank you.</b></li>
        <li><b>Nice to meet you.</b> → <b>Nice to meet you, too.</b></li>
        <li><b>Goodbye! / See you later!</b> – مع السلامة / أراك لاحقًا</li>
      </ul>`
    },
    {
      icon: "🙋", h: "Introducing yourself",
      html: `<ul>
        <li><b>What's your name?</b> → My name is Nada. / I'm Nada.</li>
        <li><b>How old are you?</b> → I am 8 years old.</li>
        <li><b>Where are you from?</b> → I am from Egypt.</li>
        <li>I am a student. I am in <b>Primary 3</b>.</li>
      </ul>
      <div class="tip">💡 Start every sentence with a capital letter, and write <b>I</b> as a capital letter always. Put <b>?</b> after a question and <b>.</b> after a statement.</div>`
    },
    {
      icon: "💬", h: "A short conversation",
      html: `<p><b>Nour:</b> Hello! • <b>Magda:</b> Good morning! What's your name? • <b>Nour:</b> My name is Nour. Nice to meet you. • <b>Magda:</b> Nice to meet you, too.</p>`
    }
  ],
  terms: [
    { t: "Hello", d: "مرحبًا" },
    { t: "Good morning", d: "صباح الخير" },
    { t: "Nice to meet you", d: "سعيد بمقابلتك" },
    { t: "Goodbye", d: "مع السلامة" },
    { t: "See you later", d: "أراك لاحقًا" },
    { t: "years old", d: "عمري ... سنوات" },
    { t: "Primary 3", d: "الصف الثالث الابتدائي" }
  ],
  levels: [
    { name: "Greetings", questions: [
      { q: "When you meet your friend in the morning, you say:", o: ["Good morning!", "Goodbye!", "Good night!", "See you later!"], e: "Morning greeting." },
      { q: "When you leave, you say:", o: ["Goodbye!", "Hello!", "Good morning!", "Nice to meet you."], e: "Leaving." },
      { q: "\"How are you?\" – \"I'm fine, ......... you.\"", o: ["thank", "thanks", "name", "fine"], e: "I'm fine, thank you." },
      { q: "\"Nice to meet you.\" – \"Nice to meet you, .........\"", o: ["too", "to", "two", "fine"], e: "too = أيضًا." },
      { q: "When you leave, say \"See you .........!\"", o: ["later", "fine", "too", "name"], e: "See you later." },
      { q: "When you meet your friend at school, say \".........!\"", o: ["Hello", "Goodbye", "Good night", "See you"], e: "Hello." },
      { q: "When you check on someone, you say \"How .........?\"", o: ["are you", "old are you", "your name", "is name"], e: "How are you?" },
      { q: "I smile and say ......... to my friends.", o: ["hello", "nice", "meet", "name"], e: "Say hello." },
      { q: "\"Good morning\" means صباح الخير.", t: true, e: "Correct." },
      { q: "We say \"Goodbye\" when we meet someone.", t: false, e: "We say it when we leave." }
    ]},
    { name: "Introductions", questions: [
      { q: "\"What's your name?\" – \".........\"", o: ["My name is Jana.", "I am fine.", "I am 8.", "Goodbye."], e: "Name." },
      { q: "\"How old are you?\" – \".........\"", o: ["I am 8 years old.", "I am from Egypt.", "I am fine.", "My name is Ali."], e: "Age." },
      { q: "\"Where are you from?\" – \".........\"", o: ["I am from Egypt.", "I am 9.", "I am Ali.", "Thank you."], e: "Country." },
      { q: "My name is .........", o: ["Jana", "Egypt", "English", "Primary"], e: "A name." },
      { q: "I am from .........", o: ["Egypt", "name", "primary", "fine"], e: "A country." },
      { q: "I am a student, and I am in ......... 3.", o: ["Primary", "name", "Egypt", "years"], e: "Primary 3." },
      { q: "Hello! I am ......... France.", o: ["from", "to", "on", "in"], e: "from + country." },
      { q: "I am seven ......... old.", o: ["years", "hands", "bags", "eyes"], e: "years old." },
      { q: "Nice to ......... you, Lina!", o: ["meet", "read", "sleep", "go"], e: "Nice to meet you." },
      { q: "\"Hello, Ahmed. ......... you?\" – \"I'm fine, thank you.\"", o: ["How are", "What are", "Why are", "Who are"], e: "How are you?" }
    ]},
    { name: "Vocabulary", questions: [
      { q: "The meaning of \"Hello\":", o: ["مرحبًا", "مع السلامة", "شكرًا", "صباح الخير"], e: "Hello." },
      { q: "The meaning of \"Goodbye\":", o: ["مع السلامة", "مرحبًا", "كيف حالك", "اسمي"], e: "Goodbye." },
      { q: "The meaning of \"Nice to meet you\":", o: ["سعيد بمقابلتك", "أراك لاحقًا", "صباح الخير", "شكرًا لك"], e: "Nice to meet you." },
      { q: "The meaning of \"See you later\":", o: ["أراك لاحقًا", "صباح الخير", "مرحبًا", "كم عمرك"], e: "See you later." },
      { q: "\"كم عمرك؟\" in English is:", o: ["How old are you?", "How are you?", "What's your name?", "Where are you from?"], e: "Age question." },
      { q: "\"ما اسمك؟\" in English is:", o: ["What's your name?", "How old are you?", "How are you?", "See you later."], e: "Name question." },
      { q: "\"شكرًا لك\" in English is:", o: ["Thank you", "Hello", "Goodbye", "Sorry"], e: "Thank you." },
      { q: "\"طالب\" in English is:", o: ["student", "teacher", "friend", "school"], e: "student." },
      { q: "\"صديق\" in English is:", o: ["friend", "father", "Egypt", "name"], e: "friend." },
      { q: "\"How are you?\" means كيف حالك؟", t: true, e: "Correct." }
    ]},
    { name: "Choose the reply", questions: [
      { q: "A: Hello! B: .........", o: ["Hi!", "Goodbye!", "I'm 8.", "From Egypt."], e: "Reply to hello." },
      { q: "A: Good morning, Ms. Hoda! B: .........", o: ["Good morning!", "Good night!", "I'm from Egypt.", "Thank you."], e: "Same greeting." },
      { q: "A: Goodbye! B: .........", o: ["See you later!", "Nice to meet you.", "I'm fine.", "Good morning."], e: "Leaving." },
      { q: "A: I'm Nour. Nice to meet you. B: .........", o: ["Nice to meet you, too.", "Goodbye.", "I am 8.", "How old?"], e: "too." },
      { q: "A: How are you? B: .........", o: ["I'm fine, thank you.", "I'm Ali.", "I'm 8 years old.", "I'm from Egypt."], e: "Feeling." },
      { q: "A: What's your name? B: .........", o: ["I'm Hany.", "I'm fine.", "I'm 9.", "Goodbye."], e: "Name." },
      { q: "A: How old are you? B: .........", o: ["I'm nine.", "I'm Hany.", "I'm fine.", "I'm happy."], e: "Age." },
      { q: "A: Where are you from? B: .........", o: ["Egypt.", "Nine.", "Fine.", "Mona."], e: "Country." },
      { q: "A: Thank you! B: .........", o: ["You're welcome.", "Goodbye.", "I'm 8.", "Hello."], e: "Polite reply." },
      { q: "\"I'm fine, thank you\" is an answer to \"How are you?\".", t: true, e: "Correct." }
    ]},
    { name: "Complete", questions: [
      { q: "Hello, my friends. My name is Nada. I ......... from Egypt.", o: ["am", "old", "from", "is"], e: "I am." },
      { q: "I am 8 years ......... .", o: ["old", "am", "from", "too"], e: "years old." },
      { q: "Good ......... ! What's your name?", o: ["morning", "too", "to", "name"], e: "Good morning." },
      { q: "Nice to meet you ......... .", o: ["too", "morning", "to", "name"], e: "too." },
      { q: "I ......... my friend at school.", o: ["meet", "goodbye", "name", "morning"], e: "meet." },
      { q: "His ......... is Ahmed.", o: ["name", "meet", "goodbye", "old"], e: "His name." },
      { q: "We say \"Good morning, how are you?\" Then we say \".........!\"", o: ["Goodbye", "Name", "Meet", "Old"], e: "Goodbye." },
      { q: "My name ......... Mostafa.", o: ["is", "am", "are", "be"], e: "name is." },
      { q: "I ......... in Primary 3.", o: ["am", "is", "are", "be"], e: "I am." },
      { q: "She ......... my friend.", o: ["is", "am", "are", "be"], e: "She is." }
    ]},
    { name: "Reorder", questions: [
      { q: "Reorder: name? – What's – your", o: ["What's your name?", "Your name what's?", "Name your what's?", "What's name your?"], e: "Question order." },
      { q: "Reorder: you – meet – too. – Nice – to", o: ["Nice to meet you, too.", "Meet nice to you too.", "Too nice meet to you.", "You nice to meet too."], e: "Correct order." },
      { q: "Reorder: old – you? – are – How", o: ["How old are you?", "Old how are you?", "Are you how old?", "How are old you?"], e: "Age question." },
      { q: "Reorder: fine, – you. – I'm – thank", o: ["I'm fine, thank you.", "Thank I'm fine you.", "Fine thank you I'm.", "You thank I'm fine."], e: "Answer." },
      { q: "Reorder: Egypt. – am – from – I", o: ["I am from Egypt.", "Egypt am I from.", "From I am Egypt.", "Am I from Egypt."], e: "Statement." },
      { q: "Reorder: Primary – I – 3. – am – in", o: ["I am in Primary 3.", "Primary I am in 3.", "In I am Primary 3.", "3 I am in Primary."], e: "Statement." },
      { q: "Reorder: am – 8 – I – old! – years", o: ["I am 8 years old!", "Years I am 8 old!", "Old I am years 8!", "8 am I years old!"], e: "Age." },
      { q: "Reorder: are – How – you?", o: ["How are you?", "Are how you?", "You how are?", "How you are?"], e: "Question." },
      { q: "Reorder: later – See – you – !", o: ["See you later!", "Later see you!", "You see later!", "See later you!"], e: "Goodbye phrase." },
      { q: "Reorder: is – name – My – Ali.", o: ["My name is Ali.", "Name my is Ali.", "Ali is my name name.", "Is my name Ali."], e: "Introduction." }
    ]},
    { name: "Punctuation", questions: [
      { q: "Correct punctuation of \"what's your name\":", o: ["What's your name?", "what's your name.", "What's your name.", "what's Your name?"], e: "Capital + ?" },
      { q: "Correct punctuation of \"nice to meet you, lina\":", o: ["Nice to meet you, Lina.", "nice to meet you, lina.", "Nice to meet you, lina?", "nice To meet you Lina"], e: "Capital names." },
      { q: "Correct punctuation of \"i am from egypt\":", o: ["I am from Egypt.", "i am from egypt.", "I am from egypt?", "i Am from Egypt"], e: "I + country capital." },
      { q: "Correct punctuation of \"how old are you\":", o: ["How old are you?", "how old are you.", "How old are you.", "How Old Are You"], e: "Question mark." },
      { q: "We write \"I\" as a ......... letter.", o: ["capital", "small", "number", "space"], e: "Always capital." },
      { q: "Names of people start with a capital letter.", t: true, e: "e.g. Lina." },
      { q: "Names of countries start with a small letter.", t: false, e: "Egypt." },
      { q: "A question ends with a question mark (?).", t: true, e: "Correct." },
      { q: "A statement ends with a full stop (.).", t: true, e: "Correct." },
      { q: "We start a sentence with a small letter.", t: false, e: "Capital letter." }
    ]},
    { name: "Reading", questions: [
      { q: "Read: \"Hany and Adam are students in the same school. They like their teachers. Hany is eight years old, and he is in Primary 3. They play together. They are very kind and help their friends. At the end of the day, they feel happy and go home by bus.\" – The word \"like\" means:", o: ["love", "stand", "sit", "hate"], e: "like = love." },
      { q: "(Same text) Hany and Adam feel ......... at the end of the day.", o: ["happy", "sad", "angry", "tired"], e: "They feel happy." },
      { q: "(Same text) How old is Hany?", o: ["eight", "seven", "nine", "ten"], e: "eight years old." },
      { q: "(Same text) Hany is in Primary .........", o: ["3", "1", "5", "6"], e: "Primary 3." },
      { q: "(Same text) How do they go home?", o: ["by bus", "by car", "on foot", "by train"], e: "by bus." },
      { q: "(Same text) The general idea is about:", o: ["two kind friends at school", "a trip to the zoo", "a football match", "a birthday party"], e: "Main idea." },
      { q: "(Same text) They help their .........", o: ["friends", "teachers only", "parents only", "pets"], e: "help their friends." },
      { q: "(Same text) Hany and Adam are in different schools.", t: false, e: "Same school." },
      { q: "(Same text) Hany and Adam are kind.", t: true, e: "very kind." },
      { q: "(Same text) They play together.", t: true, e: "Correct." }
    ]},
    { name: "True or False", questions: [
      { q: "We say \"Good morning\" at night.", t: false, e: "In the morning." },
      { q: "\"Hi\" means the same as \"Hello\".", t: true, e: "Correct." },
      { q: "\"How old are you?\" asks about your name.", t: false, e: "About age." },
      { q: "\"Where are you from?\" asks about your country.", t: true, e: "Correct." },
      { q: "\"See you later\" is said when we leave.", t: true, e: "Correct." },
      { q: "\"I am 9 years old\" tells your age.", t: true, e: "Correct." },
      { q: "We say \"Nice to meet you\" to a new friend.", t: true, e: "Correct." },
      { q: "\"I'm fine\" answers \"What's your name?\"", t: false, e: "Answers How are you?" },
      { q: "\"Primary 3\" means the third grade.", t: true, e: "Correct." },
      { q: "We smile and say hello to our friends.", t: true, e: "Polite." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out (greetings):", o: ["bus", "hello", "hi", "good morning"], e: "Not a greeting." },
      { q: "Odd one out (saying goodbye):", o: ["Egypt", "goodbye", "see you", "bye"], e: "Not a goodbye word." },
      { q: "The question for \"I am from Egypt\" is:", o: ["Where are you from?", "How old are you?", "What's your name?", "How are you?"], e: "Country." },
      { q: "The question for \"I'm nine years old\" is:", o: ["How old are you?", "Where are you from?", "How are you?", "What's your name?"], e: "Age." },
      { q: "The question for \"My name is Sara\" is:", o: ["What's your name?", "How old are you?", "How are you?", "Where are you?"], e: "Name." },
      { q: "Choose the correct sentence:", o: ["I am in Primary 3.", "I is in Primary 3.", "I are in Primary 3.", "Me am in Primary 3."], e: "I am." },
      { q: "Choose the correct sentence (is / am / are):", o: ["My friend is kind.", "My friend am kind.", "My friend are kind.", "My friend be kind."], e: "is." },
      { q: "A paragraph \"My friend\" can start with:", o: ["My friend's name is Ali.", "Goodbye, Ali.", "See you later.", "How old?"], e: "Introduce the friend." },
      { q: "It is polite to greet people.", t: true, e: "Correct." },
      { q: "\"Thank you\" and \"Thanks\" have the same meaning.", t: true, e: "Correct." }
    ]}
  ]
});
