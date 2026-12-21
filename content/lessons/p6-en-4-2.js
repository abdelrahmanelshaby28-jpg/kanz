registerLesson({
  id: "p6-en-4-2",
  lang: "en",
  title: "Lesson 2: Let's Use Energy Wisely! + must / should",
  intro: "We use energy to light our homes, cook and charge our phones — but energy is not endless! Let's learn how to be Energy Heroes, and how to give rules and advice with must, mustn't, should and shouldn't.",
  sections: [
    {
      icon: "⚡", h: "The text (our words)",
      html: `<ul>
        <li>We need <b>energy</b> every day: to light our homes, cook, watch TV and <b>charge</b> our phones. In Egypt we use <b>electricity, gas and solar power</b>.</li>
        <li>Energy is <b>not endless</b>, so we must use it <b>wisely</b>.</li>
        <li>Some energy comes from nature, like <b>solar</b> and <b>wind</b>; it is clean and doesn't <b>pollute</b>. Egypt has lots of sunshine, so more <b>solar panels</b> save money and help the planet.</li>
        <li>Other types like <b>oil and gas</b> can <b>harm</b> the Earth.</li>
        <li>To save energy: <b>turn off lights</b> and devices <b>when not in use</b> • close the <b>fridge</b> door quickly • use the right size pot for cooking • walk or bike short distances (cars and buses use <b>fuel</b> which pollutes the air).</li>
        <li>Wasting energy causes <b>climate change</b>, which affects animals and their homes. Small daily actions can <b>make a big difference</b>. We should all be <b>Energy Heroes</b>!</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><td><b>pollute</b></td><td>to make something dirty or unsafe, especially air, water or land (يلوّث)</td></tr>
        <tr><td><b>protect</b></td><td>caring for something so it isn't harmed (يحمي)</td></tr>
        <tr><td><b>climate</b></td><td>the usual weather in a place over a long time (المناخ)</td></tr>
      </table></div>
      <p><b>Words:</b> energy • gas • nature • the Earth • fridge (ثلاجة) • fuel (وقود) • wasting (إهدار) • actions • phones • solar power • planet • types • money • size • biking • change • country • electricity • wisely • sunshine • oil • devices (أجهزة) • cooking • distance • heroes • wind</p>
      <p><b>Adjectives:</b> endless (بلا نهاية) • right • daily • clean • healthy • short</p>
      <p><b>Verbs:</b> charge → charged • save → saved • harm → harmed • close → closed • cause → caused • affect → affected • come → came • keep → kept • light → lit</p>
      <p><b>Expressions:</b> turn off lights • when not in use • make a big difference • light our houses</p>`
    },
    {
      icon: "📏", h: "Modal verbs: must / should",
      html: `<div class="table-wrap"><table>
        <tr><th>Modal</th><th>Use</th><th>Example</th></tr>
        <tr><td><b>must</b></td><td>something very important or a rule</td><td>You must turn off the lights to save energy.</td></tr>
        <tr><td><b>mustn't</b></td><td>something not allowed</td><td>You mustn't throw rubbish on the ground.</td></tr>
        <tr><td><b>should</b></td><td>advice or a good idea</td><td>You should walk to school if it's close.</td></tr>
        <tr><td><b>shouldn't</b></td><td>something that is not a good idea</td><td>You shouldn't waste water when washing your hands.</td></tr>
      </table></div>
      <div class="tip">⚠️ Form: Subject + must/mustn't/should/shouldn't + <b>base verb</b>. «He must feed his dog» ✔ — «He must feeds» ✘.</div>`
    }
  ],
  terms: [
    { t: "energy", d: "the power we use for light, heat and machines." },
    { t: "solar panels", d: "panels that turn sunlight into electricity." },
    { t: "climate", d: "the usual weather in a place over a long time." },
    { t: "pollute", d: "to make air, water or land dirty or unsafe." },
    { t: "must / mustn't", d: "rules: necessary / not allowed." },
    { t: "should / shouldn't", d: "advice: good idea / bad idea." }
  ],
  levels: [
    { name: "The text", questions: [
      { q: "In Egypt, we use electricity, gas and…", o: ["solar power", "coal only", "wood only", "nuclear only"], e: "Text." },
      { q: "Energy is not…", o: ["endless", "useful", "important", "needed"], e: "Text." },
      { q: "Which energy is clean and doesn't pollute?", o: ["solar and wind", "oil and gas", "fuel", "coal"], e: "Text." },
      { q: "Egypt has lots of…", o: ["sunshine", "snow", "ice", "rain"], e: "Text." },
      { q: "Using more solar panels saves money and helps the…", o: ["planet", "fridge", "phone", "car"], e: "Text." },
      { q: "Energy types that can harm the Earth…", o: ["oil and gas", "solar and wind", "sunshine", "water"], e: "Text." },
      { q: "Cars and buses use … which pollutes the air.", o: ["fuel", "sunshine", "wind", "water"], e: "Text." },
      { q: "Wasting energy causes…", o: ["climate change", "more sunshine", "cleaner air", "more money"], e: "Text." },
      { q: "Climate change affects animals and their…", o: ["homes", "phones", "cars", "fridges"], e: "Text." },
      { q: "Small daily actions can make a big difference.", t: true, e: "Text." }
    ]},
    { name: "Saving energy", questions: [
      { q: "We should turn off lights and devices…", o: ["when not in use", "all the time", "never", "at noon only"], e: "Text." },
      { q: "We should close the fridge door…", o: ["quickly", "slowly", "never", "after an hour"], e: "Text." },
      { q: "For cooking, use the right … pot.", o: ["size", "colour", "price", "smell"], e: "Text." },
      { q: "For short distances, we should…", o: ["walk or bike", "drive a car", "take a plane", "stay home"], e: "Text." },
      { q: "Walking and biking keep us…", o: ["healthy", "lazy", "sick", "tired always"], e: "Text." },
      { q: "We should all be Energy…", o: ["Heroes", "Wasters", "Sellers", "Makers"], e: "Text." },
      { q: "What do we need energy for?", o: ["lighting, cooking and using devices", "nothing", "only TV", "only cars"], e: "Answer." },
      { q: "How can clean energy help us?", o: ["It saves money and helps the planet", "It pollutes", "It costs more", "It harms animals"], e: "Answer." },
      { q: "How is wasting energy dangerous?", o: ["It causes climate change that affects animals' homes", "It makes us rich", "It's not dangerous", "It cleans air"], e: "Answer." },
      { q: "Keeping the fridge door open saves energy.", t: false, e: "Close it quickly." }
    ]},
    { name: "Vocabulary", questions: [
      { q: "The usual weather in a place over a long time is called…", o: ["climate", "planet", "energy", "panel"], e: "Definition." },
      { q: "Loud noise can … your ears.", o: ["harm", "waste", "walk", "save"], e: "Word." },
      { q: "Our house uses solar power for…", o: ["electricity", "pyramid", "rubbish", "bike"], e: "Word." },
      { q: "Parents care for their children. They … them.", o: ["protect", "harm", "travel", "look"], e: "Word." },
      { q: "To make something dirty or unsafe…", o: ["pollute", "protect", "charge", "save"], e: "Definition." },
      { q: "«fridge» means…", o: ["ثلاجة", "موقد", "غسالة", "مروحة"], e: "Word." },
      { q: "«devices» means…", o: ["أجهزة", "أفعال", "أنواع", "رياح"], e: "Word." },
      { q: "«wisely» means…", o: ["بحكمة", "بسرعة", "بغباء", "ببطء"], e: "Word." },
      { q: "«endless» means…", o: ["بلا نهاية", "قصير", "قليل", "نظيف"], e: "Word." },
      { q: "«fuel» means…", o: ["وقود", "غاز طبيعي فقط", "شمس", "ماء"], e: "Word." }
    ]},
    { name: "Complete the text", questions: [
      { q: "We need energy to light homes, cook meals, watch TV and charge …", o: ["devices", "protect", "pollute", "solar"], e: "Box: protect – devices – pollute – solar." },
      { q: "Natural energy like … and wind are clean and safe.", o: ["solar", "devices", "protect", "pollute"], e: "Box." },
      { q: "They don't … the Earth.", o: ["pollute", "solar", "devices", "protect"], e: "Box." },
      { q: "We must … our planet.", o: ["protect", "pollute", "devices", "solar"], e: "Box." },
      { q: "Turn … the lights when you leave the room.", o: ["off", "on", "up", "in"], e: "turn off." },
      { q: "Small actions can make a big …", o: ["difference", "problem", "change only", "noise"], e: "Expression." },
      { q: "In Egypt, we get energy … electricity, gas and sunlight.", o: ["from", "to", "at", "on"], e: "Preposition." },
      { q: "Biking short … saves energy.", o: ["distances", "devices", "fridges", "panels"], e: "Word." },
      { q: "Solar … turn sunlight into electricity.", o: ["panels", "fuel", "gas", "oil"], e: "Word." },
      { q: "Wasting energy … animals and their homes.", o: ["affects", "protects", "charges", "lights"], e: "Word." }
    ]},
    { name: "must / mustn't", questions: [
      { q: "Children … be late for school.", o: ["mustn't", "must", "does", "is"], e: "Not allowed." },
      { q: "We … throw rubbish on the ground.", o: ["mustn't", "must", "should", "have"], e: "Not allowed." },
      { q: "We must … to our teacher carefully.", o: ["listen", "listening", "listened", "listens"], e: "Base verb." },
      { q: "You … respect your parents.", o: ["must", "mustn't", "am", "does"], e: "Rule." },
      { q: "He must (feeds) his dog.", o: ["feed", "feeds", "feeding", "fed"], e: "Base verb." },
      { q: "They (mustn't) study hard to pass their exam.", o: ["must", "mustn't", "shouldn't", "can't"], e: "Logic: must." },
      { q: "The baby (must) drink soda.", o: ["mustn't", "must", "should", "can"], e: "Logic: mustn't." },
      { q: "Students (mustn't) wear a uniform at school.", o: ["must", "mustn't", "shouldn't", "can't"], e: "Rule: must." },
      { q: "«must» is used for…", o: ["rules and very important things", "past actions", "abilities", "questions only"], e: "Use." },
      { q: "«mustn't» means something is not allowed.", t: true, e: "Use." }
    ]},
    { name: "should / shouldn't", questions: [
      { q: "You … take your umbrella. It's raining outside.", o: ["should", "shouldn't", "mustn't", "can't"], e: "Advice." },
      { q: "He … eat too many sweets. He has a toothache.", o: ["shouldn't", "has", "had", "haven't"], e: "Advice." },
      { q: "We should … more solar panels.", o: ["use", "used", "using", "uses"], e: "Base verb." },
      { q: "We … walk short distances to save energy.", o: ["should", "mustn't", "have", "shouldn't"], e: "Advice." },
      { q: "You (should) drive too fast. It's dangerous.", o: ["shouldn't", "should", "must", "can"], e: "Logic." },
      { q: "We (shouldn't) brush our teeth before going to bed.", o: ["should", "shouldn't", "mustn't", "can't"], e: "Logic." },
      { q: "We should (turning) off devices when not in use.", o: ["turn", "turning", "turns", "turned"], e: "Base verb." },
      { q: "He (shouldn't) clean his room. It's messy.", o: ["should", "shouldn't", "mustn't", "can't"], e: "Logic." },
      { q: "We (shouldn't) be quiet in the library.", o: ["should", "shouldn't", "can't", "don't"], e: "Logic." },
      { q: "We shouldn't (eating) too much junk food.", o: ["eat", "eating", "eats", "ate"], e: "Base verb." }
    ]},
    { name: "Order & punctuate", questions: [
      { q: "Punctuate: we should all be energy heroes", o: ["We should all be Energy Heroes!", "we should all be energy heroes", "We should all be energy heroes?", "We Should All Be Energy Heroes"], e: "Capital + exclamation." },
      { q: "Order: off – You – turn – the lights – must", o: ["You must turn off the lights.", "You turn must off the lights.", "Must you turn off the lights you.", "The lights you must off turn."], e: "Order." },
      { q: "Order: water – shouldn't – You – waste", o: ["You shouldn't waste water.", "You waste shouldn't water.", "Water you shouldn't waste you.", "Shouldn't you waste water."], e: "Order." },
      { q: "In the homework text, the underlined verb «bike» means to travel by…", o: ["bicycle", "car", "bus", "plane"], e: "Meaning." },
      { q: "The homework text is about…", o: ["energy", "devices only", "the sun only", "school"], e: "Main idea." },
      { q: "What should we do to save energy?", o: ["Turn off unused devices, close the fridge quickly, walk or bike", "Leave lights on", "Use more fuel", "Open the fridge often"], e: "Answer." },
      { q: "Write a rule for your class with «must»…", o: ["We must keep our classroom clean.", "We must to keep clean.", "We musts keep clean.", "We must keeping clean."], e: "Writing." },
      { q: "Write advice with «should»…", o: ["You should use solar power.", "You should to use solar power.", "You should uses solar power.", "You should using solar power."], e: "Writing." },
      { q: "Which is a rule (not just advice)?", o: ["You mustn't cross on a red light.", "You should drink more water.", "You should read more.", "You shouldn't stay up late."], e: "must vs should." },
      { q: "Which is advice?", o: ["You should walk to school if it's close.", "You must stop at a red light.", "You mustn't steal.", "You must wear a seatbelt."], e: "must vs should." }
    ]},
    { name: "True or False", questions: [
      { q: "Energy is endless, so we can waste it.", t: false, e: "Not endless." },
      { q: "Solar energy is clean.", t: true, e: "Text." },
      { q: "Oil and gas can harm the Earth.", t: true, e: "Text." },
      { q: "Egypt has very little sunshine.", t: false, e: "Lots of sunshine." },
      { q: "Biking short distances saves energy.", t: true, e: "Text." },
      { q: "«You should to walk» is correct.", t: false, e: "should walk." },
      { q: "«You mustn't throw rubbish» is a rule.", t: true, e: "Grammar." },
      { q: "Past of «light» is «lit».", t: true, e: "Irregular." },
      { q: "«climate» means the weather today only.", t: false, e: "Over a long time." },
      { q: "Past of «keep» is «kept».", t: true, e: "Irregular." }
    ]},
    { name: "Mixed review", questions: [
      { q: "Past of «charge»…", o: ["charged", "charge", "charges", "chargeed"], e: "Regular." },
      { q: "Past of «affect»…", o: ["affected", "affect", "affects", "affectted"], e: "Regular." },
      { q: "Past of «come»…", o: ["came", "comed", "come", "comes"], e: "Irregular." },
      { q: "«daily» means…", o: ["يومي", "أسبوعي", "صحي", "قصير"], e: "Word." },
      { q: "«healthy» means…", o: ["صحي", "مريض", "يومي", "صحيح"], e: "Word." },
      { q: "«sunshine» means…", o: ["أشعة الشمس", "الرياح", "المطر", "الظل"], e: "Word." },
      { q: "«planet» means…", o: ["كوكب", "نبات", "طائرة", "لوح"], e: "Word." },
      { q: "«make a big difference» means…", o: ["يحدث فرقًا كبيرًا", "يصنع شيئًا كبيرًا", "يغيّر لونًا", "لا يؤثر"], e: "Expression." },
      { q: "«when not in use» means…", o: ["عند عدم الاستخدام", "أثناء الاستخدام", "دائمًا", "أبدًا"], e: "Expression." },
      { q: "Wind energy is clean.", t: true, e: "Text." }
    ]},
    { name: "Challenge", questions: [
      { q: "Odd one out: solar – wind – oil – sunshine", o: ["oil", "solar", "wind", "sunshine"], e: "Not clean." },
      { q: "Odd one out: fridge – phone – TV – wind", o: ["wind", "fridge", "phone", "TV"], e: "Not a device." },
      { q: "Odd one out: must – should – mustn't – charged", o: ["charged", "must", "should", "mustn't"], e: "Not a modal." },
      { q: "Cause → effect: Cars use fuel → …", o: ["the air gets polluted", "the air gets cleaner", "trees grow faster", "energy becomes endless"], e: "Cause/effect." },
      { q: "Cause → effect: More solar panels → …", o: ["save money and help the planet", "more pollution", "climate change", "less sunshine"], e: "Cause/effect." },
      { q: "Your brother leaves the TV on and goes out. You say…", o: ["You should turn off the TV when not in use.", "You must leave it on.", "You should open the fridge.", "Nothing."], e: "Application." },
      { q: "Why is Egypt a good place for solar power?", o: ["Because it has lots of sunshine", "Because it rains a lot", "Because it has snow", "Because it is cold"], e: "Inference." },
      { q: "Relationship between wasting energy and animals…", o: ["Wasting energy causes climate change that affects animals' homes", "No relationship", "It helps animals", "Animals waste energy"], e: "Relationship." },
      { q: "An «Energy Hero» is a person who…", o: ["saves energy and protects the planet", "wastes energy", "sells oil", "drives everywhere"], e: "Meaning." },
      { q: "Best summary of the lesson…", o: ["Energy isn't endless; clean solar and wind help the planet, small actions save energy, and we use must/should for rules and advice", "Energy is endless", "Oil is clean", "must is for advice only"], e: "Summary." }
    ]}
  ]
});
