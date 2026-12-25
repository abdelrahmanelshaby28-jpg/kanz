registerLesson({
  id: "p6-scie-3-3",
  lang: "en",
  title: "How Absorption Works",
  intro: "The food has been digested into simple substances… so how does it get into the body? The secret is the wall of the small intestine, which looks like a towel on the inside!",
  sections: [
    {
      icon: "🧽", h: "Absorption in the small intestine",
      html: `<p>The <b>small intestine</b> is the main organ where <b>digested food (nutrients)</b> and <b>most of the water</b> are absorbed into the body.</p>
      <p>Its inner wall is not smooth. It is covered with very small bumps called <b>villi</b>.</p>`
    },
    {
      icon: "🌾", h: "Villi: the secret of absorption",
      html: `<div class="diagram">
        <svg viewBox="0 0 520 220" role="img" aria-label="A smooth wall with a small surface area compared with a wall with villi that has a large surface area">
          <g stroke="#b4232a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
            <path d="M30 150H220V180H30z" fill="#fde2e4"/>
            <path d="M300 180V150h10V70a12 12 0 0 1 24 0v80h10V70a12 12 0 0 1 24 0v80h10V70a12 12 0 0 1 24 0v80h10V70a12 12 0 0 1 24 0v80h10V70a12 12 0 0 1 24 0v80h10v30z" fill="#fde2e4"/>
          </g>
          <g stroke="#e5484d" stroke-width="3" fill="none">
            <path d="M322 146V78M356 146V78M390 146V78M424 146V78M458 146V78"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="125" y="130" font-size="16">Smooth wall</text>
            <text x="125" y="208" font-size="15">small surface area</text>
            <text x="395" y="40" font-size="15">Wall with villi (blood vessels inside)</text>
            <text x="395" y="208" font-size="15">large surface area</text>
          </g>
        </svg>
      </div>
      <p><b>Villi</b> increase the inner <b>surface area</b> of the small intestine, allowing it to:</p>
      <ul>
        <li>absorb nutrients efficiently,</li>
        <li>absorb most of the water,</li>
        <li>transfer nutrients into the blood.</li>
      </ul>
      <div class="tip">💡 When the surface area available for absorption increases, the absorption increases.</div>`
    },
    {
      icon: "🧺", h: "Activity: smooth cloth and a towel",
      html: `<p>We take a <b>flat and smooth</b> cotton cloth and a towel with <b>loop-like threads and a rough texture</b>. We immerse each one in a container holding an equal amount of water for several seconds.</p>
      <p><b>Observation:</b> the amount of water absorbed by the towel is greater than the amount absorbed by the cotton cloth.</p>
      <p><b>Conclusion:</b> the rough, looped surface of the towel is like the <b>villi</b> of the small intestine: it increases the surface area available for absorption.</p>`
    },
    {
      icon: "🚚", h: "And after absorption?",
      html: `<ul>
        <li>Villi contain a network of <b>tiny blood vessels</b>. The <b>blood</b> inside them carries the absorbed nutrients.</li>
        <li>The blood passes through the <b>liver</b> first, and then goes to all body parts.</li>
        <li>The remaining undigested food moves to the <b>large intestine</b>, where more water is absorbed. Then the waste leaves the body through the anus as <b>feces</b>.</li>
      </ul>`
    },
    {
      icon: "🏭", h: "A closer look at the liver",
      html: `<ul>
        <li>It changes some nutrients into a form the body can use easily, <b>stores</b> them, and sends them throughout the body when needed.</li>
        <li>It breaks down harmful substances produced inside the body so they can be eliminated in urine.</li>
        <li>It produces a digestive juice that helps break down and absorb <b>fats</b>.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Absorption", d: "Digested nutrients and water passing into the blood." },
    { t: "Villi", d: "Very small bumps on the inner wall of the small intestine." },
    { t: "Surface area", d: "The amount of surface available for absorption." },
    { t: "Blood capillaries", d: "Tiny blood vessels inside the villi that carry absorbed nutrients." },
    { t: "Liver", d: "An organ that stores some nutrients and sends them when needed." },
    { t: "Feces", d: "The waste of undigested food." }
  ],
  levels: [
    { name: "What is absorption?", questions: [
      { a: 0, q: "Which is the main organ where digested nutrients are absorbed?", o: ["The small intestine", "The stomach", "The food pipe", "The large intestine"], e: "Most absorption happens there." },
      { a: 0, q: "What is absorbed in the small intestine?", o: ["Digested nutrients and most of the water", "Air", "Undigested food", "Feces"], e: "They pass into the body." },
      { a: 0, q: "The inner wall of the ____ absorbs the nutrients produced by digestion.", o: ["small intestine", "stomach", "food pipe", "large intestine"], e: "Thanks to the villi." },
      { q: "Absorption happens before digestion.", t: false, e: "Digestion comes first, then absorption." },
      { a: 0, q: "Why is food digested before it is absorbed?", o: ["So it becomes simple substances that are easy to absorb", "To make it heavier", "To change its colour", "To cool it"], e: "Complex substances cannot be absorbed." },
      { q: "Most of the water is absorbed in the small intestine.", t: true, e: "Together with nutrients." },
      { a: 0, q: "Where do the absorbed nutrients go?", o: ["Into the blood", "Into the air", "Into the food pipe", "Into the mouth"], e: "Blood carries them to the body." },
      { a: 0, q: "How does the body benefit from digested food?", o: ["By absorbing it in the small intestine", "By removing it at once", "By storing it in the food pipe", "By breathing it"], e: "Absorption is the way." },
      { q: "The food pipe absorbs most nutrients.", t: false, e: "It is only a passage." },
      { a: 0, q: "The nutrients of digested food, along with water, are mainly absorbed in the…", o: ["small intestine", "stomach", "large intestine", "mouth"], e: "Fill in the blank." }
    ]},
    { name: "Villi", questions: [
      { a: 0, q: "What are villi?", o: ["Very small bumps on the inner wall of the small intestine", "Air sacs in the lung", "Muscles in the stomach", "Small teeth"], e: "They cover the wall on the inside." },
      { a: 0, q: "Where are villi found?", o: ["On the inner wall of the small intestine", "In the food pipe", "In the mouth", "In the lungs"], e: "The place of absorption." },
      { a: 0, q: "What is the function of villi?", o: ["They increase the surface area of the small intestine", "They grind food", "They secrete saliva", "They pump blood"], e: "So absorption is efficient." },
      { q: "Villi make the wall of the small intestine perfectly smooth.", t: false, e: "They make it full of bumps." },
      { a: 0, q: "What do villi contain?", o: ["A network of tiny blood vessels", "Bones", "Air", "Teeth"], e: "They carry the absorbed nutrients." },
      { a: 0, q: "Very small bumps on the inner wall of the small intestine that increase the absorption surface area are the…", o: ["villi", "alveoli", "gills", "salivary glands"], e: "Write the scientific term." },
      { q: "Villi are large and easy to see with the eye.", t: false, e: "They are very small." },
      { a: 0, q: "Villi allow the small intestine to…", o: ["absorb nutrients efficiently and transfer them into the blood", "let air out", "make feces", "make sweat"], e: "The functions of villi." },
      { a: 0, q: "Why are villi present on the inner surface of the small intestine?", o: ["To increase the surface area so nutrients are absorbed efficiently", "To stop food passing", "To cool the food", "To digest starch"], e: "Give a reason." },
      { q: "Villi also help to absorb most of the water.", t: true, e: "One of their functions." }
    ]},
    { name: "Surface area", questions: [
      { a: 0, q: "When the surface area available for absorption increases…", o: ["the absorption increases", "the absorption decreases", "the absorption stops", "the absorption remains unchanged"], e: "More surface, more absorption." },
      { a: 0, q: "Which has the larger surface area?", o: ["A wall with villi", "A smooth wall of the same length", "They are equal", "We cannot compare"], e: "The bumps add surface." },
      { a: 0, q: "If the wall of the small intestine were smooth with no villi, absorption would…", o: ["decrease a lot", "increase", "not be affected", "be faster"], e: "The surface area would be smaller." },
      { q: "The bigger the surface area, the less the absorption.", t: false, e: "The opposite is true." },
      { a: 0, q: "Villi are similar in function to…", o: ["the loops of threads in a towel", "a smooth glass surface", "smooth paper", "a piece of plastic"], e: "They increase the surface that touches the water." },
      { a: 0, q: "What is the advantage of having villi on the wall of the small intestine?", o: ["The surface area becomes larger and nutrients can be absorbed efficiently", "It makes it easier to swallow food", "Food becomes sweeter", "There is less water in the body"], e: "The main benefit." },
      { a: 0, q: "The small intestine is long and folded, and this also…", o: ["increases the surface area for absorption", "reduces absorption", "stops digestion", "has nothing to do with absorption"], e: "More length means more surface." },
      { q: "Villi increase the inner surface area of the small intestine.", t: true, e: "That is their function." },
      { a: 0, q: "A flat sheet of paper and a sheet folded many times fit in the same small space. Which puts more surface in that space?", o: ["The sheet folded many times", "The flat sheet", "Both the same", "We cannot know"], e: "Folds, like villi, pack a large surface into a small space." },
      { a: 0, q: "A larger surface area helps the body because it…", o: ["lets it benefit from as much of the food as possible", "makes it lose food", "slows digestion", "makes more waste"], e: "More absorption." }
    ]},
    { name: "The cloth and towel activity", questions: [
      { a: 0, q: "Which materials are used in the activity?", o: ["A flat smooth cotton cloth, a rough towel and two containers of water", "A candle and a jar", "Two test tubes and iodine", "Two bags and limewater"], e: "The tools of this activity." },
      { a: 0, q: "Which fabric absorbed more water?", o: ["The towel with loop-like threads", "The smooth cotton cloth", "Both the same", "Neither"], e: "It has a larger surface." },
      { a: 0, q: "What are the loops of the towel like?", o: ["The villi of the small intestine", "The alveoli", "The teeth", "The food pipe"], e: "They increase the surface area." },
      { a: 0, q: "The amount of water in the two containers at the start must be…", o: ["equal", "more in the towel's container", "less in the towel's container", "not important"], e: "For a fair comparison." },
      { q: "The smooth cotton cloth absorbed more water than the towel.", t: false, e: "The towel absorbed more." },
      { a: 0, q: "How do we know which fabric absorbed more?", o: ["By the amount of water remaining in each container", "By the colour of the fabric", "By the weight of the empty container", "By smelling the water"], e: "Less water left means more absorbed." },
      { a: 0, q: "In which container was less water left?", o: ["The towel's container", "The smooth cloth's container", "Both the same", "No water is left in either"], e: "The towel absorbed more." },
      { a: 0, q: "What is the conclusion of the activity?", o: ["The rough, looped surface increases the surface area for absorption, like villi", "A smooth surface absorbs more", "Water cannot be absorbed", "Cloth digests water"], e: "It links the activity to the villi." },
      { a: 0, q: "The smooth cloth in the activity represents…", o: ["an intestine wall without villi", "an intestine wall with villi", "the stomach", "the liver"], e: "A small surface." },
      { q: "We immerse both fabrics in water for the same time.", t: true, e: "A condition for a fair test." }
    ]},
    { name: "Blood carries the nutrients", questions: [
      { a: 0, q: "What carries the absorbed nutrients to the body?", o: ["Blood vessels", "Nerves", "Muscles", "Air"], e: "The blood inside them." },
      { a: 0, q: "Where are the blood vessels that receive the absorbed nutrients?", o: ["Inside the villi", "In the food pipe", "In the teeth", "In the anus"], e: "A network of tiny vessels." },
      { q: "Nerves carry the absorbed nutrients to the body.", t: false, e: "The blood carries them." },
      { a: 0, q: "Where do the nutrients absorbed in the small intestine pass through first, before being carried to the whole body?", o: ["The liver", "The stomach", "The large intestine", "The lung"], e: "Then to all body parts." },
      { a: 0, q: "What is the correct path of absorbed nutrients?", o: ["Villi, blood, liver, whole body", "Villi, lung, mouth", "Stomach, food pipe, blood", "Blood, villi, large intestine"], e: "The journey after absorption." },
      { q: "Villi contain a network of tiny blood vessels.", t: true, e: "So nutrients are carried away easily." },
      { a: 0, q: "Why are the blood vessels very close to the surface of a villus?", o: ["So nutrients pass into the blood easily", "To warm the food", "To digest starch", "To store water"], e: "Being close makes absorption easier." },
      { a: 0, q: "Absorbed nutrients reach all body parts through the…", o: ["blood", "windpipe", "food pipe", "skin"], e: "The heart pumps blood to the body." },
      { a: 0, q: "How are villi and alveoli alike?", o: ["Both are surrounded by blood vessels and increase surface area", "Both digest food", "Both are in the stomach", "Both make saliva"], e: "One absorbs nutrients; the other exchanges gases." },
      { q: "After absorption, nutrients stay in the intestine and do not move.", t: false, e: "The blood carries them to the body." }
    ]},
    { name: "The liver", questions: [
      { a: 0, q: "Why does the blood carrying nutrients pass through the liver?", o: ["Because the liver stores some nutrients and sends them when needed", "Because the liver digests starch", "Because the liver pumps blood", "Because the liver absorbs air"], e: "The storing function." },
      { a: 0, q: "Which of the following is responsible for storing absorbed nutrients?", o: ["Liver", "Stomach", "Small intestine", "Food pipe"], e: "The body's store." },
      { a: 0, q: "When does the liver send the stored nutrients to the body?", o: ["When the body needs them", "Never", "Only during sleep", "Once in a lifetime"], e: "When needed." },
      { a: 0, q: "The liver produces a digestive juice that helps break down and absorb…", o: ["fats", "starch", "water", "salts"], e: "One of the liver's functions." },
      { q: "The liver breaks down harmful substances produced inside the body.", t: true, e: "So they can be eliminated in urine." },
      { a: 0, q: "The harmful substances broken down by the liver leave the body in…", o: ["urine", "breathed-in air", "saliva", "tears"], e: "The body gets rid of them." },
      { a: 0, q: "The liver changes some nutrients into a form that…", o: ["the body can use easily", "cannot be used", "is a gas", "is as hard as bone"], e: "Then it stores them or sends them." },
      { q: "Food passes through the inside of the liver as part of the digestive tract.", t: false, e: "Food does not pass through it; the blood carrying nutrients does." },
      { a: 0, q: "How many functions of the liver are mentioned in the lesson?", o: ["Three", "One", "None", "Ten"], e: "Changing and storing nutrients, breaking down harmful substances, producing a juice for fats." },
      { a: 0, q: "Which statement about the liver is correct?", o: ["It stores some nutrients", "It absorbs air", "It grinds food", "It carries food to the stomach"], e: "One of its functions." }
    ]},
    { name: "The large intestine and waste", questions: [
      { a: 0, q: "Where does the remaining undigested food go after the small intestine?", o: ["The large intestine", "The stomach", "The liver", "The blood"], e: "The next station." },
      { a: 0, q: "What does the large intestine absorb?", o: ["More water from undigested food", "Starch", "Oxygen", "Only fats"], e: "Its function." },
      { a: 0, q: "Water is absorbed from undigested food in the…", o: ["large intestine", "stomach", "small intestine", "liver"], e: "Before the waste leaves." },
      { a: 0, q: "In what form does the remaining waste leave the body?", o: ["Feces", "Sweat", "Vapour", "Saliva"], e: "Through the anus." },
      { q: "The large intestine has many villi to absorb nutrients like the small intestine.", t: false, e: "Villi belong to the small intestine." },
      { q: "Waste leaves the body through the anus.", t: true, e: "The end of the digestive tract." },
      { a: 0, q: "Most nutrients are absorbed ____ food reaches the large intestine.", o: ["before", "after", "while", "without"], e: "In the small intestine." },
      { a: 0, q: "What is left to go to the large intestine?", o: ["Undigested food", "All the digested nutrients", "Blood", "Air"], e: "What was not digested and absorbed." },
      { a: 0, q: "If the large intestine did not absorb water, the body would…", o: ["lose a lot of water with the waste", "get more nutrients", "breathe better", "not be affected"], e: "Absorbing water keeps water in the body." },
      { a: 0, q: "Where is most water absorbed, and where is more water absorbed afterwards?", o: ["Small intestine, then large intestine", "Large intestine, then small intestine", "Stomach, then food pipe", "Mouth, then pharynx"], e: "Most in the small intestine, more in the large." }
    ]},
    { name: "The whole journey of food", questions: [
      { a: 0, q: "What is the correct order?", o: ["Digestion, absorption, transport by blood, use by the body", "Absorption, digestion, transport, use", "Transport, digestion, absorption, use", "Use, transport, digestion, absorption"], e: "The stages of benefiting from food." },
      { a: 0, q: "Where is starch digested first?", o: ["The mouth", "The large intestine", "The liver", "The food pipe"], e: "By saliva." },
      { a: 0, q: "Where is digestion completed and absorption carried out?", o: ["The small intestine", "The stomach", "The mouth", "The pharynx"], e: "The two functions of the small intestine." },
      { a: 0, q: "Which organ stores nutrients and which absorbs them?", o: ["The liver stores; the small intestine absorbs", "The stomach stores; the food pipe absorbs", "The mouth stores; the liver absorbs", "The large intestine stores; the mouth absorbs"], e: "Each organ has its role." },
      { q: "Absorbed nutrients pass through the liver before going to the rest of the body.", t: true, e: "As the lesson says." },
      { a: 0, q: "A piece of bread: where does its digestion begin and where is the product absorbed?", o: ["It begins in the mouth and is absorbed in the small intestine", "It begins in the stomach and is absorbed in the food pipe", "It begins in the large intestine and is absorbed in the mouth", "It is not digested"], e: "The journey of starch." },
      { a: 0, q: "Which system delivers the absorbed nutrients to the body?", o: ["The circulatory system (heart and blood)", "The respiratory system", "The skeletal system", "The skin"], e: "The systems work together." },
      { q: "The digestive system works alone without the help of the blood.", t: false, e: "Blood carries the absorbed nutrients." },
      { a: 0, q: "What is the last station of undigested food?", o: ["The anus", "The liver", "The stomach", "The blood"], e: "It leaves as feces." },
      { a: 0, q: "Which part of food enters the blood?", o: ["Digested nutrients and water", "Undigested food", "Feces", "Nothing"], e: "By absorption." }
    ]},
    { name: "A healthy digestive system", questions: [
      { a: 0, q: "Which habit helps the intestines work well?", o: ["Eating vegetables and fruit", "Always eating fast", "Drinking little water", "Staying up late"], e: "Fibre helps food move along." },
      { q: "Drinking enough water is important for digestion and absorption.", t: true, e: "Water is essential for the body." },
      { a: 0, q: "Why do we wash vegetables and fruit before eating them?", o: ["To remove germs and dirt", "To make them sweeter", "To make them bigger", "To change their colour"], e: "It protects the digestive system." },
      { q: "Eating lots of fatty and fried food tires the digestive system.", t: true, e: "Moderation is better." },
      { a: 0, q: "What is the best meal for a pupil?", o: ["A balanced meal with different kinds of food", "Only sweets", "Only crisps", "Fizzy drinks"], e: "The body needs varied nutrients." },
      { q: "Doing sport straight after a heavy meal is a healthy habit.", t: false, e: "It is better to wait after eating." },
      { a: 0, q: "Skipping breakfast makes a pupil…", o: ["less active and less focused", "more active", "taller", "faster at running"], e: "The body needs food to work." },
      { a: 0, q: "Washing hands before eating protects us from…", o: ["germs entering with food", "thirst", "sleepiness", "cold"], e: "A basic rule of hygiene." },
      { a: 0, q: "Chewing food well finally helps to give…", o: ["better digestion and absorption", "less absorption", "only tired teeth", "more waste"], e: "Good digestion comes before good absorption." },
      { q: "Eating from sellers in dirty places is safe for the digestive system.", t: false, e: "It may cause disease." }
    ]},
    { name: "Chapter 3 challenge", questions: [
      { a: 0, q: "Which organ absorbs water from undigested food?", o: ["The large intestine", "The stomach", "The liver", "The food pipe"], e: "Its function." },
      { a: 0, q: "A patient has a large part of the small intestine removed. What problem do we expect?", o: ["Less absorption of nutrients", "Breathing stops", "More saliva", "Stronger digestion"], e: "The absorption surface is smaller." },
      { a: 0, q: "Match: bumps that increase the absorption surface area.", o: ["Villi", "Alveoli", "Teeth", "Glands"], e: "The definition of villi." },
      { a: 0, q: "Match: detects starch.", o: ["Iodine solution", "Limewater", "Saliva", "Water"], e: "From the lesson on saliva." },
      { a: 0, q: "Match: a digestive juice that changes starch into sugar.", o: ["Saliva", "Iodine", "Blood", "Urine"], e: "The function of saliva." },
      { q: "Villi, a towel and alveoli are all examples of increasing surface area.", t: true, e: "One scientific idea in different places." },
      { a: 0, q: "Which statement is wrong?", o: ["Villi are found in the stomach", "Villi increase the surface area", "Blood carries the absorbed nutrients", "The liver stores some nutrients"], e: "Villi are in the small intestine." },
      { a: 0, q: "Which is the correct order of the digestive tract after the mouth?", o: ["Pharynx, food pipe, stomach, small intestine, large intestine", "Food pipe, small intestine, pharynx, stomach, large intestine", "Stomach, food pipe, small intestine, large intestine", "Pharynx, stomach, food pipe, large intestine"], e: "Revising the order." },
      { q: "Digested food is mainly absorbed in the stomach.", t: false, e: "In the small intestine." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Villi increase the surface of the small intestine to absorb nutrients, and blood carries them through the liver to the body", "Food is absorbed in the food pipe", "Absorption happens in the mouth", "The liver absorbs air"], e: "This is how absorption works." }
    ]}
  ]
});
