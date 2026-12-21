registerLesson({
  id: "p3-en-2-1",
  lang: "en",
  title: "Lesson 1: Meet My Family",
  intro: "Who is in your family? 👨‍👩‍👧‍👦 In this lesson we learn the names of family members and how to use my / his / her to show possession.",
  sections: [
    {
      icon: "👪", h: "Family members",
      html: `<ul>
        <li><b>grandfather</b> جد • <b>grandmother</b> جدة</li>
        <li><b>father</b> أب • <b>mother</b> أم</li>
        <li><b>brother</b> أخ • <b>sister</b> أخت</li>
        <li><b>uncle</b> عم / خال • <b>aunt</b> عمة / خالة</li>
        <li><b>cousin</b> ابن أو ابنة العم / الخال • <b>baby</b> طفل رضيع</li>
      </ul>
      <div class="tip">💡 My aunt's son or daughter is my <b>cousin</b>. My father's father is my <b>grandfather</b>.</div>`
    },
    {
      icon: "🏷️", h: "Possessive adjectives",
      html: `<p>To show possession we use <b>possessive adjectives</b>. A possessive adjective comes <b>before a noun</b>.</p>
      <ul>
        <li><b>I → my:</b> <b>My</b> mother is a teacher. • <b>My</b> bag is heavy.</li>
        <li><b>he → his:</b> <b>His</b> brother is a student. • <b>His</b> T-shirt is blue.</li>
        <li><b>she → her:</b> <b>Her</b> cat is friendly. • <b>Her</b> baby sister is cute.</li>
      </ul>
      <p>Amr has a kite. → <b>His</b> kite is yellow. • Noura loves balloons. → <b>Her</b> balloons are pink.</p>`
    }
  ],
  terms: [
    { t: "grandfather / grandmother", d: "جد / جدة" },
    { t: "uncle / aunt", d: "عم أو خال / عمة أو خالة" },
    { t: "cousin", d: "ابن أو ابنة العم أو الخال" },
    { t: "my", d: "ملكي" },
    { t: "his", d: "مِلكه (للمذكر)" },
    { t: "her", d: "مِلكها (للمؤنث)" }
  ],
  levels: [
    { name: "Family words", questions: [
      { q: "\"grandmother\" means:", o: ["جدة", "أم", "عمة", "أخت"], e: "grandmother." },
      { q: "\"uncle\" means:", o: ["عم / خال", "جد", "أخ", "ابن عم"], e: "uncle." },
      { q: "\"aunt\" means:", o: ["عمة / خالة", "جدة", "أخت", "أم"], e: "aunt." },
      { q: "\"cousin\" means:", o: ["ابن أو ابنة العم / الخال", "أخ", "جد", "صديق"], e: "cousin." },
      { q: "\"brother\" means:", o: ["أخ", "أخت", "أب", "عم"], e: "brother." },
      { q: "\"sister\" means:", o: ["أخت", "أخ", "أم", "خالة"], e: "sister." },
      { q: "\"جد\" in English:", o: ["grandfather", "father", "uncle", "brother"], e: "grandfather." },
      { q: "\"أم\" in English:", o: ["mother", "aunt", "sister", "grandmother"], e: "mother." },
      { q: "\"أب\" in English:", o: ["father", "brother", "uncle", "cousin"], e: "father." },
      { q: "\"family\" means عائلة.", t: true, e: "Correct." }
    ]},
    { name: "Who is it?", questions: [
      { q: "My father's father is my .........", o: ["grandfather", "uncle", "brother", "cousin"], e: "grandfather." },
      { q: "My mother's mother is my .........", o: ["grandmother", "aunt", "sister", "cousin"], e: "grandmother." },
      { q: "My father's brother is my .........", o: ["uncle", "cousin", "grandfather", "brother"], e: "uncle." },
      { q: "My mother's sister is my .........", o: ["aunt", "grandmother", "cousin", "sister"], e: "aunt." },
      { q: "My aunt has a baby boy. He is my .........", o: ["cousin", "grandfather", "sister", "uncle"], e: "cousin." },
      { q: "My uncle's daughter is my .........", o: ["cousin", "sister", "aunt", "mother"], e: "cousin." },
      { q: "My mother and father have a son. He is my .........", o: ["brother", "cousin", "uncle", "grandfather"], e: "brother." },
      { q: "My ......... is funny. She makes me laugh.", o: ["mother", "uncle", "brother", "father"], e: "She → female." },
      { q: "His ......... is a police officer. He helps people.", o: ["father", "sister", "aunt", "mother"], e: "He → male." },
      { q: "Is this your .........? – He is tall!", o: ["uncle", "sister", "grandmother", "aunt"], e: "He → male." }
    ]},
    { name: "my / his / her 1", questions: [
      { q: "I → .........", o: ["my", "his", "her", "your"], e: "I → my." },
      { q: "he → .........", o: ["his", "her", "my", "he"], e: "he → his." },
      { q: "she → .........", o: ["her", "his", "my", "she"], e: "she → her." },
      { q: "A possessive adjective comes ......... a noun.", o: ["before", "after", "without", "under"], e: "before a noun." },
      { q: "......... father is a doctor.", o: ["My", "He", "I", "Me"], e: "My + noun." },
      { q: "The girl has a flower. ......... flower is red.", o: ["Her", "His", "My", "She"], e: "girl → her." },
      { q: "Ahmed is doing ......... homework now.", o: ["his", "he", "her", "him"], e: "Ahmed → his." },
      { q: "He is my brother. ......... name is Ali.", o: ["His", "Her", "My", "He"], e: "his." },
      { q: "I have a new bag. It is ......... bag.", o: ["my", "his", "her", "I"], e: "I → my." },
      { q: "I love ......... new shoes. They are red and white.", o: ["my", "he", "I", "her"], e: "I → my." }
    ]},
    { name: "my / his / her 2", questions: [
      { q: "This is Ola. ......... dress is blue.", o: ["Her", "His", "My", "She"], e: "Ola → her." },
      { q: "......... cousin cooks dinner.", o: ["My", "She", "I", "He"], e: "My + noun." },
      { q: "Anas has a pet dog. ......... dog is friendly.", o: ["His", "My", "He", "Her"], e: "Anas → his." },
      { q: "This is my grandmother. ......... house is big.", o: ["Her", "His", "My", "She"], e: "grandmother → her." },
      { q: "Amr has a kite. (He – His – I) kite is yellow.", o: ["His", "He", "I", "Her"], e: "his." },
      { q: "(My – I – She) cat is very cute.", o: ["My", "I", "She", "He"], e: "My + noun." },
      { q: "He is (her – he – she) grandfather.", o: ["her", "he", "she", "I"], e: "her + noun." },
      { q: "This is (my – I – he) book.", o: ["my", "I", "he", "she"], e: "my book." },
      { q: "(He – She – His) name is Mohsen.", o: ["His", "He", "She", "Her"], e: "His name." },
      { q: "Noura loves balloons. ......... balloons are pink.", o: ["Her", "His", "My", "She"], e: "Noura → her." }
    ]},
    { name: "Complete", questions: [
      { q: "Hazem: Who is this? Khaled: This is my ......... . He is a teacher at my school.", o: ["uncle", "grandmother", "family", "aunt"], e: "He → uncle." },
      { q: "Hazem: And who is this? Khaled: This is my ......... . She is nice and friendly.", o: ["grandmother", "uncle", "family", "grandfather"], e: "She → grandmother." },
      { q: "My ......... is very big and happy.", o: ["family", "uncle", "pen", "grandfather"], e: "family." },
      { q: "My grandfather and grandmother tell us funny ......... every evening.", o: ["stories", "homework", "cars", "bags"], e: "stories." },
      { q: "We always eat ......... together.", o: ["dinner", "school", "garden", "kite"], e: "dinner." },
      { q: "On the weekend, my ......... come to our house.", o: ["cousins", "teachers", "pilots", "doctors"], e: "cousins." },
      { q: "She ......... her hair at 7 a.m.", o: ["brushes", "brush", "brushs", "brushing"], e: "brushes." },
      { q: "His uncle ......... a police officer.", o: ["is", "are", "am", "be"], e: "is." },
      { q: "I take my bag ......... school.", o: ["to", "at", "on", "of"], e: "to school." },
      { q: "His baby brother is .........", o: ["cute", "old", "tall", "angry"], e: "baby → cute." }
    ]},
    { name: "Reading", questions: [
      { q: "Read: \"My family is very big and happy. My grandfather and grandmother tell us funny stories every evening. I live with my father, mother, and my little sister. We always eat dinner together. On the weekend, my cousins come to our house. We love to play and run together because we are best friends.\" – We always eat ......... together.", o: ["dinner", "breakfast", "lunch", "cake"], e: "dinner." },
      { q: "(Same text) \"funny\" means making us .........", o: ["laugh", "shout", "listen", "cry"], e: "funny = يضحكنا." },
      { q: "(Same text) The general idea is about:", o: ["a big happy family", "a school trip", "a sports day", "a pet"], e: "Main idea." },
      { q: "(Same text) Who comes on the weekend?", o: ["the cousins", "the teacher", "the doctor", "the pilot"], e: "cousins." },
      { q: "(Same text) Who tells funny stories?", o: ["grandfather and grandmother", "father and mother", "cousins", "sister"], e: "grandparents." },
      { q: "(Same text) When do they tell stories?", o: ["every evening", "every morning", "on Friday only", "never"], e: "every evening." },
      { q: "(Same text) The writer has a little .........", o: ["sister", "brother", "cat", "dog"], e: "little sister." },
      { q: "(Same text) The family is small and sad.", t: false, e: "big and happy." },
      { q: "(Same text) The cousins are the writer's best friends.", t: true, e: "best friends." },
      { q: "(Same text) They play and run together.", t: true, e: "Correct." }
    ]},
    { name: "Reorder", questions: [
      { q: "Reorder: her – She – hair – at 7 a.m. – brushes", o: ["She brushes her hair at 7 a.m.", "Her she brushes hair at 7 a.m.", "She hair brushes her at 7 a.m.", "At 7 a.m. hair she her brushes."], e: "Statement." },
      { q: "Reorder: His – a – uncle – is – police officer.", o: ["His uncle is a police officer.", "His is uncle a police officer.", "Uncle his is a police officer.", "A police officer his is uncle."], e: "Statement." },
      { q: "Reorder: take – to – I – my – school. – bag", o: ["I take my bag to school.", "My bag I take to school.", "I my take bag to school.", "To school I bag take my."], e: "Statement." },
      { q: "Reorder: brother – His – is – cute. – baby", o: ["His baby brother is cute.", "His brother baby is cute.", "Cute is his baby brother is.", "Baby his brother is cute."], e: "Statement." },
      { q: "Reorder: brush – every morning. – my – teeth – I", o: ["I brush my teeth every morning.", "My teeth I brush every morning.", "I teeth brush my every morning.", "Every morning brush I my teeth."], e: "Statement." },
      { q: "Reorder: mother – a – My – teacher. – is", o: ["My mother is a teacher.", "Mother my is a teacher.", "A teacher my mother is.", "My is mother a teacher."], e: "Statement." },
      { q: "Reorder: T-shirt – yellow. – His – is", o: ["His T-shirt is yellow.", "Yellow his T-shirt is.", "His is T-shirt yellow.", "T-shirt his yellow is."], e: "Statement." },
      { q: "Punctuate: \"is her cousin tall\"", o: ["Is her cousin tall?", "is her cousin tall.", "Is Her Cousin Tall.", "is her cousin tall?"], e: "Capital + ?" },
      { q: "Punctuate: \"my pet is a cat\"", o: ["My pet is a cat.", "my pet is a cat?", "My Pet Is A Cat", "my pet is a cat"], e: "Capital + ." },
      { q: "\"his\" is used for a boy or a man.", t: true, e: "Correct." }
    ]},
    { name: "Spelling", questions: [
      { q: "Rearrange: t h m e o r", o: ["mother", "thermo", "mohter", "rothem"], e: "mother." },
      { q: "Rearrange: r t r e b o h", o: ["brother", "brohter", "therbro", "bortheh"], e: "brother." },
      { q: "Rearrange: t e r f a n d g h a r", o: ["grandfather", "grandfahter", "fathergrand", "granfdather"], e: "grandfather." },
      { q: "Choose the correct spelling:", o: ["cousin", "cusin", "cozin", "couzen"], e: "cousin." },
      { q: "Which word is spelled correctly?", o: ["uncle", "unkle", "uncel", "ancle"], e: "uncle." },
      { q: "Find the correct spelling:", o: ["sister", "sistar", "sisster", "sester"], e: "sister." },
      { q: "Pick the correct spelling:", o: ["aunt", "ant", "aunte", "awnt"], e: "aunt." },
      { q: "Correct spelling of the word for جدة:", o: ["grandmother", "granmother", "grandmothr", "grandmuther"], e: "grandmother." },
      { q: "Correct spelling of the word for عائلة:", o: ["family", "famly", "familly", "femily"], e: "family." },
      { q: "\"father\" is spelled f-a-t-h-e-r.", t: true, e: "Correct." }
    ]},
    { name: "True or False", questions: [
      { q: "\"My mother is a teacher.\" is correct.", t: true, e: "Correct." },
      { q: "\"He is doing her homework.\" (Ahmed's own homework)", t: false, e: "his homework." },
      { q: "We say \"Her cat is friendly\" for a girl's cat.", t: true, e: "Correct." },
      { q: "My uncle's son is my brother.", t: false, e: "cousin." },
      { q: "A possessive adjective comes after a noun.", t: false, e: "Before." },
      { q: "\"I\" changes to \"my\".", t: true, e: "Correct." },
      { q: "\"she\" changes to \"his\".", t: false, e: "her." },
      { q: "My grandfather is older than my father.", t: true, e: "Logical." },
      { q: "\"His T-shirt is blue.\" talks about a boy's T-shirt.", t: true, e: "Correct." },
      { q: "\"aunt\" is a man.", t: false, e: "A woman." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out (family):", o: ["teacher", "uncle", "aunt", "cousin"], e: "teacher is a job." },
      { q: "Odd one out (possessive adjectives):", o: ["he", "my", "his", "her"], e: "he is a subject pronoun." },
      { q: "Mona has a doll. Choose the correct sentence:", o: ["Her doll is pretty.", "His doll is pretty.", "She doll is pretty.", "My doll is pretty, Mona's."], e: "her." },
      { q: "Tarek has a bike. Choose the correct sentence:", o: ["His bike is new.", "Her bike is new.", "He bike is new.", "I bike is new."], e: "his." },
      { q: "A good paragraph \"Your family\" (father – mother – brother):", o: ["My father is a doctor. My mother is kind. My brother plays with me.", "My father are doctor. Mother my kind. Brother me play.", "He father is doctor. She mother kind.", "Father mother brother."], e: "Correct grammar." },
      { q: "\"This is my sister. ......... name is Doha.\"", o: ["Her", "His", "She", "He"], e: "her." },
      { q: "\"All teachers love Maged. ......... homework is always correct.\"", o: ["His", "Her", "He", "She"], e: "his." },
      { q: "\"I have a cousin. His father is my .........\"", o: ["uncle", "brother", "grandfather", "cousin"], e: "uncle." },
      { q: "The words \"my, his, her\" show possession.", t: true, e: "Correct." },
      { q: "A big family can be a happy family.", t: true, e: "Correct." }
    ]}
  ]
});
