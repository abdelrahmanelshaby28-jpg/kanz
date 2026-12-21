registerLesson({
  id: "p3-en-3-2",
  lang: "en",
  title: "Lesson 2: Egypt's Landmarks",
  intro: "Where did you go for your last holiday? 🏛️ In this lesson we visit Egypt's famous landmarks: Cairo Tower, Alexandria Library and the Pyramids of Giza. We also learn \"ck\" = /k/ and punctuation tips.",
  sections: [
    {
      icon: "🗼", h: "Egypt's landmarks",
      html: `<ul>
        <li><b>Cairo Tower</b> برج القاهرة – we can see the whole city from it.</li>
        <li><b>Alexandria Library</b> مكتبة الإسكندرية – people read books there.</li>
        <li><b>The Pyramids of Giza</b> أهرامات الجيزة – you can ride camels there.</li>
      </ul>
      <p><b>Extra words:</b> family عائلة • great عظيم • camels جمال • pictures صور • holiday إجازة • fun ممتع • the best الأفضل • the whole city المدينة بأكملها • adventure مغامرة</p>
      <p><b>Verbs:</b> explore → explored • love → loved • travel → traveled • take → took • have → had • read → read</p>`
    },
    {
      icon: "🐪", h: "Laila's holiday (summary)",
      html: `<p>Laila visited Cairo Tower with her family; they took pictures and saw the whole city. Next they explored the great Pyramids of Giza – Laila loved the camels! Then they traveled to Alexandria, where she read fun books at the Alexandria Library. It was the best holiday she ever had.</p>`
    },
    {
      icon: "🔤", h: "Phonics: ck = /k/",
      html: `<p>The letters <b>ck</b> make one /k/ sound, especially at the end of words: du<b>ck</b> بطة • so<b>ck</b> جورب • ba<b>ck</b> ظهر • ne<b>ck</b> رقبة • tru<b>ck</b> شاحنة • sti<b>ck</b> عصا • pa<b>ck</b> يحزم • lo<b>ck</b> قفل.</p>`
    },
    {
      icon: "✍️", h: "Punctuation tips",
      html: `<ul>
        <li><b>Capital letters</b> at the beginning of sentences and for names: <b>T</b>he <b>P</b>yramids of <b>G</b>iza…</li>
        <li><b>Period (.)</b> at the end of sentences: The Nile River is the longest river in the world.</li>
        <li><b>Question mark (?)</b> at the end of questions: When was the Grand Egyptian Museum built?</li>
      </ul>`
    }
  ],
  terms: [
    { t: "landmark", d: "معلم شهير" },
    { t: "Cairo Tower", d: "برج القاهرة" },
    { t: "Alexandria Library", d: "مكتبة الإسكندرية" },
    { t: "The Pyramids of Giza", d: "أهرامات الجيزة" },
    { t: "explore", d: "يستكشف" },
    { t: "holiday", d: "إجازة / عطلة" },
    { t: "adventure", d: "مغامرة" }
  ],
  levels: [
    { name: "Vocabulary", questions: [
      { q: "\"explore\" means:", o: ["يستكشف", "يشتري", "ينام", "يطبخ"], e: "explore." },
      { q: "\"holiday\" means:", o: ["إجازة", "امتحان", "مدرسة", "فصل"], e: "holiday." },
      { q: "\"camels\" means:", o: ["جمال", "خيول", "أسود", "قرود"], e: "camels." },
      { q: "\"pictures\" means:", o: ["صور", "كتب", "أقلام", "ألعاب"], e: "pictures." },
      { q: "\"great\" means:", o: ["عظيم", "صغير", "قديم", "حزين"], e: "great." },
      { q: "\"adventure\" means:", o: ["مغامرة", "مكتبة", "محطة", "حديقة"], e: "adventure." },
      { q: "\"the whole city\" means:", o: ["المدينة بأكملها", "الشارع", "البيت", "القرية"], e: "whole city." },
      { q: "\"fun\" means:", o: ["ممتع", "ممل", "صعب", "بعيد"], e: "fun." },
      { q: "\"برج القاهرة\" in English:", o: ["Cairo Tower", "Alexandria Library", "The Pyramids", "Cairo Station"], e: "Cairo Tower." },
      { q: "\"the best\" means الأفضل.", t: true, e: "Correct." }
    ]},
    { name: "Landmarks", questions: [
      { q: "People read books in the Alexandria .........", o: ["Library", "Tower", "Pyramids", "Station"], e: "Library." },
      { q: "Let's go to Giza and ......... the Pyramids.", o: ["explore", "feed", "take", "read"], e: "explore." },
      { q: "We will travel to Luxor for the .........", o: ["holiday", "class", "break", "exam"], e: "holiday." },
      { q: "We can see the whole city from the Cairo .........", o: ["Tower", "Pyramids", "Library", "Museum"], e: "Tower." },
      { q: "I rode a camel at the ......... of Giza.", o: ["Pyramids", "school", "museum", "Tower"], e: "Pyramids." },
      { q: "Hazem read fun books at the Alexandria .........", o: ["Library", "Tower", "Pyramids", "Zoo"], e: "Library." },
      { q: "The Pyramids are in .........", o: ["Giza", "Alexandria", "Aswan", "Luxor"], e: "Giza." },
      { q: "Alexandria Library is in .........", o: ["Alexandria", "Cairo", "Giza", "Aswan"], e: "Alexandria." },
      { q: "Cairo Tower is in .........", o: ["Cairo", "Alexandria", "Giza", "Port Said"], e: "Cairo." },
      { q: "You can see camels at the Pyramids of Giza.", t: true, e: "Correct." }
    ]},
    { name: "Past verbs", questions: [
      { q: "Past of \"explore\":", o: ["explored", "exploreed", "explores", "exploring"], e: "+ d." },
      { q: "Past of \"love\":", o: ["loved", "loveed", "loves", "loving"], e: "+ d." },
      { q: "Past of \"travel\":", o: ["traveled", "travelt", "travels", "traveling"], e: "+ ed." },
      { q: "Past of \"take\":", o: ["took", "taked", "takes", "taking"], e: "irregular." },
      { q: "Past of \"have\":", o: ["had", "haved", "has", "having"], e: "irregular." },
      { q: "Past of \"read\":", o: ["read", "readed", "reads", "reading"], e: "same spelling." },
      { q: "Mona ......... to Aswan last year.", o: ["traveled", "loved", "wanted", "travels"], e: "past." },
      { q: "I want to ......... a picture of the view.", o: ["take", "write", "hear", "took"], e: "take a picture." },
      { q: "Last month, I traveled to Port Said. It was the best ......... I ever had.", o: ["holiday", "picture", "family", "camel"], e: "holiday." },
      { q: "\"took\" is the past of \"take\".", t: true, e: "Correct." }
    ]},
    { name: "Reading: Laila", questions: [
      { q: "Read: \"Laila visited the Cairo Tower with her family. They took pictures and saw the whole city. Next, they explored the great Pyramids of Giza. Laila loved the camels! Then, they traveled to Alexandria. At the Alexandria Library, she read fun books. It was the best holiday she ever had.\" – Who did Laila go with?", o: ["her family", "her class", "her teacher", "alone"], e: "family." },
      { q: "(Same text) What did they do at Cairo Tower?", o: ["They took pictures and saw the whole city.", "They rode camels.", "They read books.", "They swam."], e: "Detail." },
      { q: "(Same text) What did Laila love at the Pyramids?", o: ["the camels", "the books", "the sea", "the tower"], e: "camels." },
      { q: "(Same text) Where did she read fun books?", o: ["at the Alexandria Library", "at the Pyramids", "at Cairo Tower", "at home"], e: "Library." },
      { q: "(Same text) The first place they visited was:", o: ["Cairo Tower", "the Pyramids", "Alexandria", "the zoo"], e: "Order." },
      { q: "(Same text) The last place they visited was:", o: ["Alexandria", "Cairo Tower", "the Pyramids", "Luxor"], e: "Order." },
      { q: "(Same text) It was the best holiday Laila ever had.", t: true, e: "Correct." },
      { q: "(Same text) They traveled to Aswan.", t: false, e: "To Alexandria." },
      { q: "(Same text) Laila didn't like the camels.", t: false, e: "She loved them." },
      { q: "(Same text) The text is about Laila's holiday adventure.", t: true, e: "Main idea." }
    ]},
    { name: "Phonics: ck", questions: [
      { q: "Complete: du__ (بطة)", o: ["ck", "k", "ch", "sh"], e: "duck." },
      { q: "Complete: so__ (جورب)", o: ["ck", "ch", "sh", "th"], e: "sock." },
      { q: "Complete: ba__ (ظهر)", o: ["ck", "sh", "ch", "ss"], e: "back." },
      { q: "Complete: ne__ (رقبة)", o: ["ck", "ch", "ll", "ss"], e: "neck." },
      { q: "Complete: tru__ (شاحنة)", o: ["ck", "ch", "ff", "zz"], e: "truck." },
      { q: "Complete: sti__ (عصا)", o: ["ck", "ch", "ll", "ss"], e: "stick." },
      { q: "Odd ending sound: duck – off – lock", o: ["off", "duck", "lock", "none"], e: "off = ff." },
      { q: "Odd ending sound: pull – back – truck", o: ["pull", "back", "truck", "none"], e: "pull = ll." },
      { q: "Odd ending sound: neck – pack – miss", o: ["miss", "neck", "pack", "none"], e: "miss = ss." },
      { q: "The letters \"ck\" make one /k/ sound.", t: true, e: "Correct." }
    ]},
    { name: "Use ck words", questions: [
      { q: "Ali found his .........", o: ["sock", "duck", "truck", "neck"], e: "sock (picture)." },
      { q: "Salma wears a scarf around her .........", o: ["neck", "back", "sock", "duck"], e: "neck." },
      { q: "I saw a big ......... on the road.", o: ["truck", "sock", "neck", "lock"], e: "truck." },
      { q: "The ......... swims in the pond. Quack!", o: ["duck", "truck", "sock", "back"], e: "duck." },
      { q: "Close the door and ......... it with a key.", o: ["lock", "pack", "stick", "duck"], e: "lock." },
      { q: "Rearrange: c a b k", o: ["back", "cabk", "kcab", "bakc"], e: "back." },
      { q: "Rearrange: e n k c", o: ["neck", "nekc", "ckne", "enck"], e: "neck." },
      { q: "Rearrange: u k t r c", o: ["truck", "trukc", "ctruk", "kurtc"], e: "truck." },
      { q: "I ......... my bag before the trip.", o: ["pack", "duck", "neck", "sock"], e: "pack." },
      { q: "\"stick\" means عصا.", t: true, e: "Correct." }
    ]},
    { name: "Punctuation", questions: [
      { q: "Punctuate: \"alexandria Library is very big\"", o: ["Alexandria Library is very big.", "alexandria Library is very big.", "Alexandria library is very big?", "alexandria library is very big"], e: "Capital A + ." },
      { q: "Punctuate: \"Did you visit the pyramids of Giza\"", o: ["Did you visit the Pyramids of Giza?", "Did you visit the pyramids of Giza.", "did you visit the Pyramids of Giza.", "Did you visit the pyramids of giza"], e: "Capital P + ?" },
      { q: "Punctuate: \"i went on a trip with my family\"", o: ["I went on a trip with my family.", "i went on a trip with my family.", "I went on a trip with my family?", "I Went On A Trip"], e: "I capital." },
      { q: "Punctuate: \"Did you visit the cairo Tower\"", o: ["Did you visit the Cairo Tower?", "Did you visit the cairo Tower.", "did you visit the cairo tower?", "Did you visit the Cairo tower."], e: "Capital C + ?" },
      { q: "Punctuate: \"laila explored the great Pyramids of Giza\"", o: ["Laila explored the great Pyramids of Giza.", "laila explored the great Pyramids of Giza.", "Laila explored the great pyramids of giza?", "Laila Explored"], e: "Name capital." },
      { q: "We use a ......... at the end of a question.", o: ["question mark", "period", "comma", "capital letter"], e: "?" },
      { q: "We use a ......... at the end of a sentence.", o: ["period", "question mark", "capital letter", "space"], e: "." },
      { q: "We use ......... letters at the beginning of sentences.", o: ["capital", "small", "double", "silent"], e: "Capital." },
      { q: "Names of places like Giza start with a capital letter.", t: true, e: "Correct." },
      { q: "\"The Nile River is the longest river in the world.\" ends with a question mark.", t: false, e: "Period." }
    ]},
    { name: "Reading: Farah", questions: [
      { q: "Read: \"Farah had the best holiday last year. She visited Alexandria. She went there with her family. She went to the sea and swam. She also visited the Alexandria Library and read fun books. She took amazing photos. She went shopping with her family at the supermarket. They were very happy!\" – The text is about Farah's .........", o: ["holiday", "exam", "party", "school"], e: "holiday." },
      { q: "(Same text) Farah went shopping with her .........", o: ["family", "friend", "teacher", "cousin"], e: "family." },
      { q: "(Same text) When did Farah visit Alexandria?", o: ["last year", "last week", "yesterday", "this morning"], e: "last year." },
      { q: "(Same text) What did Farah visit in Alexandria?", o: ["the Alexandria Library", "the Pyramids", "Cairo Tower", "the zoo"], e: "Library." },
      { q: "(Same text) What did Farah do at the sea?", o: ["She swam.", "She read.", "She slept.", "She cooked."], e: "swam." },
      { q: "(Same text) She took amazing .........", o: ["photos", "books", "camels", "trucks"], e: "photos." },
      { q: "(Same text) They were very happy.", t: true, e: "Correct." },
      { q: "(Same text) Farah went alone.", t: false, e: "With her family." },
      { q: "(Same text) Farah went shopping at the museum.", t: false, e: "At the supermarket." },
      { q: "(Same text) Farah read fun books.", t: true, e: "Correct." }
    ]},
    { name: "Complete & reorder", questions: [
      { q: "I went to the Cairo Tower. I saw the whole ......... .", o: ["city", "camel", "had", "sock"], e: "city." },
      { q: "I took pictures. I ......... lunch there.", o: ["had", "city", "camel", "have"], e: "had lunch." },
      { q: "It was the best day I ever .........", o: ["had", "have", "has", "having"], e: "ever had." },
      { q: "Laila had the best ......... in Alexandria.", o: ["holiday", "city", "pyramid", "sock"], e: "holiday." },
      { q: "Reorder: whole – saw – They – the – city.", o: ["They saw the whole city.", "The whole city they saw saw.", "They the whole saw city.", "Saw they the whole city."], e: "Statement." },
      { q: "Reorder: fun – Did – books? – read – she", o: ["Did she read fun books?", "She did read fun books?", "Did read she fun books?", "Fun books did she read?"], e: "Question." },
      { q: "Reorder: loved – Laila – camels! – the", o: ["Laila loved the camels!", "The camels Laila loved!", "Loved Laila the camels!", "Laila the camels loved!"], e: "Statement." },
      { q: "Reorder: traveled – Then, – Cairo. – to – they", o: ["Then, they traveled to Cairo.", "They then, to Cairo traveled.", "To Cairo then, they traveled.", "Traveled then, they to Cairo."], e: "Statement." },
      { q: "\"Then\" and \"Next\" help us order events.", t: true, e: "Sequence words." },
      { q: "\"I ever had\" talks about the past.", t: true, e: "Correct." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out (landmarks):", o: ["truck", "Cairo Tower", "Alexandria Library", "The Pyramids"], e: "truck." },
      { q: "Odd one out (ck words):", o: ["bell", "duck", "sock", "neck"], e: "bell = ll." },
      { q: "A good paragraph \"Your last holiday\" (traveled – pictures – fun):", o: ["I traveled to Giza. I took pictures of the Pyramids. It was fun.", "I travel to Giza yesterday. I take pictures. It is fun.", "Traveled pictures fun.", "I traveled Giza. Pictures I took. Fun was it was."], e: "Past tense." },
      { q: "Choose the correct sentence:", o: ["We visited the Pyramids last summer.", "We visit the Pyramids last summer.", "We visiting the Pyramids last summer.", "We visites the Pyramids last summer."], e: "past." },
      { q: "Which sentence is punctuated correctly?", o: ["When was the Grand Egyptian Museum built?", "when was the Grand Egyptian Museum built.", "When was the grand egyptian museum built", "When Was The Museum Built."], e: "Capitals + ?" },
      { q: "Which landmark has many books?", o: ["Alexandria Library", "Cairo Tower", "The Pyramids", "The Nile"], e: "Library." },
      { q: "Which landmark is very tall and you can see the city from the top?", o: ["Cairo Tower", "Alexandria Library", "The Pyramids", "A museum"], e: "Tower." },
      { q: "Rearrange: The y d a s m P r i", o: ["The Pyramids", "The Pyradims", "The Primasyd", "The Pyramdis"], e: "The Pyramids." },
      { q: "Egypt has many great landmarks.", t: true, e: "Correct." },
      { q: "\"ck\" is usually at the beginning of words.", t: false, e: "At the end." }
    ]}
  ]
});
