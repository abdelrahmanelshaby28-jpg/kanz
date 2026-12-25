registerLesson({
  id: "p6-scie-3-2",
  lang: "en",
  title: "The Function of Saliva",
  intro: "We said that saliva digests starch… but how can we prove it? Today we become scientists and run an experiment with two colours: brown and blue-black!",
  sections: [
    {
      icon: "🟤", h: "Iodine solution: the starch detector",
      html: `<p><b>Iodine solution</b> is <b>brown</b>. When it meets <b>starch</b> its colour changes to <b>dark blue (blue-black)</b>.</p>
      <ul>
        <li>The colour changes to blue-black? Then <b>starch</b> is present.</li>
        <li>The colour stays brown? Then there is <b>no starch</b>.</li>
      </ul>`
    },
    {
      icon: "🧪", h: "Activity: saliva changes starch",
      html: `<p><b>Materials and tools:</b> dilute starch solution, dilute iodine solution, two test tubes, a dropper, hot water (40 degrees Celsius), a cotton swab soaked with saliva, a cotton swab soaked with water, safety goggles.</p>
      <ul>
        <li>Wear safety goggles, then put an equal amount of dilute starch solution into the two test tubes.</li>
        <li>Put the cotton swab soaked with <b>saliva</b> into the first test tube, and the swab soaked with <b>water</b> into the second.</li>
        <li>Put the two test tubes in hot water at about 40 degrees Celsius for a few minutes.</li>
        <li>Add one or two drops of dilute iodine solution to the two warmed test tubes and compare the colour changes.</li>
      </ul>
      <div class="tip">🌡️ Why water at 40 degrees? To make the temperature about the same as inside the body, so the saliva works as it does in the mouth.</div>`
    },
    {
      icon: "👀", h: "Observation",
      html: `<div class="diagram">
        <svg viewBox="0 0 520 240" role="img" aria-label="A test tube with starch and saliva where iodine stays brown, and a test tube with starch and water where iodine turns blue-black">
          <g stroke="#6f6787" stroke-width="5" stroke-linejoin="round">
            <path d="M115 30V160a30 30 0 0 0 60 0V30" fill="#ffffff"/>
            <path d="M117 90h56v70a28 28 0 0 1-56 0z" fill="#c98a4b" stroke="none"/>
            <path d="M105 30h80" stroke-linecap="round"/>
            <path d="M345 30V160a30 30 0 0 0 60 0V30" fill="#ffffff"/>
            <path d="M347 90h56v70a28 28 0 0 1-56 0z" fill="#1f2a5c" stroke="none"/>
            <path d="M335 30h80" stroke-linecap="round"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="145" y="214" font-size="17">Starch + saliva</text>
            <text x="145" y="236" font-size="14">no colour change (brown)</text>
            <text x="375" y="214" font-size="17">Starch + water</text>
            <text x="375" y="236" font-size="14">turns blue-black</text>
          </g>
        </svg>
      </div>
      <div class="table-wrap"><table>
        <tr><th>Test tube</th><th>Contents</th><th>What happens when iodine solution is added?</th></tr>
        <tr><td>First</td><td>Starch + saliva</td><td>The colour of the iodine solution does not change</td></tr>
        <tr><td>Second</td><td>Starch + water</td><td>The iodine solution turns blue-black</td></tr>
      </table></div>`
    },
    {
      icon: "✅", h: "Explanation and conclusion",
      html: `<ul>
        <li><b>In the first test tube:</b> the starch disappeared and changed into <b>sugar</b>. So it does not react with iodine and the colour does not change.</li>
        <li><b>In the second test tube:</b> no starch digestion occurred. So the starch reacted with iodine and the colour changed from brown to blue-black.</li>
      </ul>
      <p><b>Conclusion:</b> saliva is a digestive juice that digests <b>starch</b> and changes it into <b>sugar</b>.</p>`
    }
  ],
  terms: [
    { t: "Saliva", d: "A digestive juice that digests starch and changes it into sugar." },
    { t: "Starch", d: "A nutrient found in bread, rice and potatoes." },
    { t: "Iodine solution", d: "A brown detector that turns blue-black with starch." },
    { t: "Test tube", d: "A glass tube in which experiments are done." },
    { t: "Dropper", d: "A tool for adding a liquid drop by drop." },
    { t: "Control tube", d: "The tube with water instead of saliva, used for comparison." }
  ],
  levels: [
    { name: "Saliva", questions: [
      { a: 0, q: "What is saliva?", o: ["A digestive juice secreted in the mouth", "A kind of blood", "A gas in the air", "A juice made in the liver"], e: "The first digestive juice." },
      { a: 0, q: "Which substance does saliva digest?", o: ["Starch", "Water", "Salts", "Vitamins"], e: "This is the function of saliva." },
      { a: 0, q: "What does saliva change starch into?", o: ["Sugar", "Fat", "Protein", "Water"], e: "A simpler substance." },
      { q: "Saliva is one of the digestive juices in the body.", t: true, e: "A liquid that digests food." },
      { a: 0, q: "Where is saliva secreted?", o: ["In the mouth", "In the stomach", "In the large intestine", "In the lung"], e: "It mixes with food during chewing." },
      { a: 0, q: "What do we call a liquid contained in the body, like saliva, that breaks down food?", o: ["Digestive juice", "Blood", "Sweat", "Urine"], e: "The definition of a digestive juice." },
      { q: "Saliva completely digests every kind of food.", t: false, e: "It begins the digestion of starch only." },
      { a: 0, q: "Saliva is the ____ digestive juice that food meets.", o: ["first", "last", "third", "fifth"], e: "The mouth is the first station." },
      { a: 0, q: "Besides digestion, saliva helps to…", o: ["wet the food and make swallowing easier", "breathe air", "pump blood", "strengthen bones"], e: "Wet food is easier to swallow." },
      { a: 0, q: "When is more saliva made?", o: ["When we see or smell tasty food", "In deep sleep", "Only when running", "It never changes"], e: "The body gets ready to eat." }
    ]},
    { name: "Starch", questions: [
      { a: 0, q: "Which food is rich in starch?", o: ["Bread", "Oil", "Salt", "Water"], e: "Bread is made from starchy flour." },
      { a: 0, q: "Which other food is rich in starch?", o: ["Rice", "Eggs", "Fish", "Butter"], e: "Rice, potatoes and pasta are starchy." },
      { a: 0, q: "Which of these does NOT contain starch?", o: ["Water", "Potato", "Pasta", "Bread"], e: "Water has no starch." },
      { a: 0, q: "Where does the digestion of starch begin?", o: ["In the mouth", "In the stomach", "In the large intestine", "In the food pipe"], e: "By saliva." },
      { q: "Bread and rice contain starch.", t: true, e: "As the lesson says." },
      { a: 0, q: "Starch is a…", o: ["complex substance that digestion changes into simple sugar", "simple substance that needs no digestion", "gas", "metal"], e: "So the body must digest it." },
      { a: 0, q: "Why does bread begin to be digested in the mouth?", o: ["It contains starch, and saliva digests starch", "It is light", "It is white", "It is dry"], e: "Saliva changes the starch into sugar." },
      { a: 0, q: "We put iodine solution on a slice of potato. The colour becomes…", o: ["blue-black", "red", "light green", "colourless"], e: "Potato contains starch." },
      { a: 0, q: "We put iodine solution on a slice of cucumber and it stays brown. The cucumber…", o: ["has almost no starch", "is full of starch", "is full of saliva", "is hot"], e: "The colour did not change." },
      { q: "The body uses starch directly without digesting it.", t: false, e: "It must be changed into simple sugar." }
    ]},
    { name: "Iodine solution", questions: [
      { a: 0, q: "What colour is iodine solution?", o: ["Brown", "Blue", "Green", "Colourless"], e: "Before it meets starch." },
      { a: 0, q: "What happens to iodine solution with starch?", o: ["It changes to dark blue (blue-black)", "It stays brown", "It turns milky white", "It disappears"], e: "This shows starch is present." },
      { a: 0, q: "What is iodine solution used for?", o: ["To detect starch", "To detect carbon dioxide", "To detect oxygen", "To digest starch"], e: "It is the starch detector." },
      { q: "The colour of iodine solution turns brown when testing for the presence of starch.", t: false, e: "It is brown already; it turns blue-black with starch." },
      { a: 0, q: "If iodine stays brown after being added to a substance, the substance…", o: ["contains no starch", "contains starch", "contains saliva", "is hot"], e: "No starch, no colour change." },
      { q: "We can test for the presence of starch by using iodine solution.", t: true, e: "That is its use." },
      { a: 0, q: "Which detector did we use for carbon dioxide in earlier chapters?", o: ["Limewater", "Iodine solution", "Water", "Saliva"], e: "Iodine is for starch." },
      { a: 0, q: "What happens when we add iodine solution to a test tube containing starch solution?", o: ["The colour changes from brown to blue-black", "No change", "The solution evaporates", "It freezes"], e: "Because starch is present." },
      { a: 0, q: "How much iodine solution do we add in the experiment?", o: ["One or two drops", "A full cup", "A litre", "None"], e: "A small amount is enough." },
      { a: 0, q: "Which tool do we use to add the iodine solution?", o: ["A dropper", "A big spoon", "A hand", "A balance"], e: "It adds liquid drop by drop." }
    ]},
    { name: "Materials and tools", questions: [
      { a: 0, q: "How many test tubes do we use?", o: ["Two", "One", "Five", "Ten"], e: "One for saliva and one for water." },
      { a: 0, q: "What do we put in both test tubes first?", o: ["Dilute starch solution", "Iodine solution", "Saliva", "Oil"], e: "In equal amounts." },
      { a: 0, q: "How do we add saliva to the test tube?", o: ["With a cotton swab soaked with saliva", "With a dropper from the mouth", "With a spoon", "By blowing"], e: "A clean and safe way." },
      { a: 0, q: "What do we put in the second test tube instead of saliva?", o: ["A cotton swab soaked with water", "A swab soaked with iodine", "Sugar", "Nothing"], e: "For comparison." },
      { q: "We wear safety goggles in this experiment.", t: true, e: "A safety rule when using solutions." },
      { a: 0, q: "What is the temperature of the hot water used?", o: ["About 40 degrees Celsius", "100 degrees Celsius", "Zero", "About 10 degrees"], e: "Close to body temperature." },
      { a: 0, q: "The amount of starch solution in the two test tubes must be…", o: ["equal", "larger in the first", "larger in the second", "not important"], e: "For a fair comparison." },
      { a: 0, q: "Which of these is NOT one of the tools?", o: ["A candle", "Two test tubes", "A dropper", "Iodine solution"], e: "No flame is needed." },
      { a: 0, q: "The iodine solution used is…", o: ["dilute", "very concentrated", "boiling", "frozen"], e: "Dilute iodine solution." },
      { q: "We use the same cotton swab for the saliva and the water.", t: false, e: "Each tube has its own swab so nothing gets mixed." }
    ]},
    { name: "Steps of the experiment", questions: [
      { a: 0, q: "What is the first step?", o: ["Wear safety goggles and put starch solution into the two test tubes", "Add iodine", "Heat the tubes", "Compare the colours"], e: "Safety, then preparation." },
      { a: 0, q: "What do we put into the first test tube after the starch?", o: ["The cotton swab soaked with saliva", "Iodine", "Boiling water", "Salt"], e: "To test the effect of saliva." },
      { a: 0, q: "After adding saliva and water, where do we put the two test tubes?", o: ["In hot water for a few minutes", "In the fridge", "In the sun for a day", "Straight over a flame"], e: "At about 40 degrees." },
      { a: 0, q: "When do we add the iodine solution?", o: ["After warming the two test tubes", "Before adding starch", "Before adding saliva", "We do not add it"], e: "To give the saliva time to work." },
      { a: 0, q: "What is the last step?", o: ["Compare the colour changes in the two test tubes", "Wash the starch", "Drink the solution", "Break the tubes"], e: "Then record the observation." },
      { q: "We add iodine to both test tubes.", t: true, e: "So we can compare them." },
      { a: 0, q: "What is the correct order?", o: ["Starch, saliva or water, warming, iodine, compare", "Iodine, warming, starch, saliva", "Warming, iodine, saliva, starch", "Compare, starch, iodine, warming"], e: "The steps in order." },
      { a: 0, q: "Why do we wait a few minutes before adding iodine?", o: ["To give the saliva time to digest the starch", "To cool the water", "To evaporate the starch", "To rest"], e: "Digestion takes time." },
      { q: "It is fine to taste iodine solution to know its taste.", t: false, e: "Never taste lab substances." },
      { a: 0, q: "What is the only difference between the two test tubes?", o: ["Saliva in one and water in the other", "The amount of starch", "The temperature", "The amount of iodine"], e: "So we see the effect of saliva alone." }
    ]},
    { name: "Why 40 degrees?", questions: [
      { a: 0, q: "In the experiment to check the function of saliva, why do you warm the test tubes in hot water of about 40 degrees Celsius?", o: ["To make it about the same temperature as inside the body", "To disinfect", "To evaporate the water", "To freeze the starch"], e: "So saliva works as it does in the mouth." },
      { a: 0, q: "Saliva works best at a temperature close to…", o: ["the temperature of the human body", "boiling point", "freezing point", "an oven's temperature"], e: "These are its natural conditions." },
      { q: "We use boiling water (100 degrees) to warm the test tubes.", t: false, e: "We use hot water of about 40 degrees." },
      { q: "The purpose of the warm water is to disinfect.", t: false, e: "The purpose is to copy body temperature." },
      { q: "The purpose of the warm water is to evaporate the water in the tube.", t: false, e: "The purpose is to copy body temperature." },
      { a: 0, q: "Normal human body temperature is about…", o: ["37 degrees Celsius", "10 degrees", "70 degrees", "100 degrees"], e: "So 40 degrees is close to it." },
      { a: 0, q: "If the test tubes were put in ice water, we expect the saliva to…", o: ["work very slowly", "work faster", "turn into iodine", "boil"], e: "Cold slows it down." },
      { a: 0, q: "We put both test tubes in the same warm water so that…", o: ["they have the same temperature", "their contents mix", "they change colour", "they break"], e: "A fair comparison." },
      { a: 0, q: "How long do we leave the test tubes in the warm water?", o: ["A few minutes", "One second", "A week", "A year"], e: "Enough time for the saliva to work." },
      { q: "The warm water makes conditions in the tube like those in the mouth.", t: true, e: "That is the idea of this step." }
    ]},
    { name: "Observation", questions: [
      { a: 0, q: "What happens to the iodine colour in the tube of starch and saliva?", o: ["It does not change", "It turns blue-black", "It turns green", "It turns white"], e: "There is no starch left." },
      { a: 0, q: "What happens to the iodine colour in the tube of starch and water?", o: ["It turns blue-black", "It does not change", "It turns red", "It disappears"], e: "The starch is still there." },
      { a: 0, q: "In which tube did the colour turn blue-black?", o: ["The tube of starch and water", "The tube of starch and saliva", "Both", "Neither"], e: "Water does not digest starch." },
      { a: 0, q: "In which tube did the iodine colour stay the same?", o: ["The tube of starch and saliva", "The tube of starch and water", "Both", "Neither"], e: "Saliva digested the starch." },
      { q: "When we add iodine solution to a test tube containing starch solution and saliva, its colour doesn't change.", t: true, e: "The starch changed into sugar." },
      { q: "The tube of starch and saliva turned blue-black.", t: false, e: "That happened in the tube of starch and water." },
      { a: 0, q: "A change to blue-black means…", o: ["starch is present", "starch has disappeared", "saliva is present", "the water is hot"], e: "Iodine detects starch." },
      { a: 0, q: "No change in the iodine colour means…", o: ["there is no starch", "there is a lot of starch", "the iodine is always spoiled", "the tube is empty"], e: "No starch to react with." },
      { a: 0, q: "After mixing saliva and starch and warming it, did the colour change when you added the iodine solution?", o: ["It did not change", "It turned blue-black", "It turned green", "It turned white"], e: "From the school book questions." },
      { a: 0, q: "The iodine colour in the first tube after the experiment is…", o: ["brown", "blue-black", "milky white", "green"], e: "Its original colour did not change." }
    ]},
    { name: "Explanation and conclusion", questions: [
      { a: 0, q: "Why did the iodine colour not change in the saliva tube?", o: ["The starch changed into sugar", "The iodine was spoiled", "The water was cold", "Saliva is coloured"], e: "Saliva digested the starch." },
      { a: 0, q: "Why did the colour change to blue-black in the water tube?", o: ["No starch digestion occurred, so the starch was still there", "Water digests starch", "Water contains iodine", "The tube was hot"], e: "Water does not digest starch." },
      { a: 0, q: "What is the conclusion?", o: ["Saliva is a digestive juice that digests starch and changes it into sugar", "Water digests starch", "Iodine digests starch", "Starch cannot be digested"], e: "The function of saliva." },
      { a: 0, q: "What happened to the starch in the saliva tube?", o: ["It disappeared and changed into sugar", "Its amount increased", "It changed into iodine", "It evaporated"], e: "So it did not react with iodine." },
      { q: "Water can digest starch just like saliva.", t: false, e: "The starch stayed in the water tube." },
      { a: 0, q: "What is the use of the tube of starch and water?", o: ["For comparison, to prove that saliva is the cause", "It has no use", "To heat the water", "To store starch"], e: "A control tube." },
      { q: "The sugar produced from starch reacts with iodine and gives blue-black.", t: false, e: "Iodine detects starch only." },
      { q: "Saliva is a digestive juice that digests starch and changes it into iodine.", t: false, e: "It changes it into sugar." },
      { a: 0, q: "Which statements correctly explain the results?", o: ["Starch with water turned blue-black; starch with saliva had no change", "Starch with water had no change; starch with saliva turned blue-black", "Both turned blue-black", "Neither changed"], e: "From the school book questions." },
      { a: 0, q: "If we forget to add saliva to the first tube, the colour with iodine becomes…", o: ["blue-black", "brown", "white", "clear"], e: "The starch is not digested." }
    ]},
    { name: "In our life", questions: [
      { a: 0, q: "Why does bread taste sweet when chewed for a long time?", o: ["Saliva changes starch into sugar", "Bread contains honey", "The tongue makes sugar", "Teeth are sweet"], e: "The same thing happened in the test tube." },
      { a: 0, q: "What happens when we add some drops of saliva on a piece of bread?", o: ["Some of the starch in the bread changes into sugar", "The bread turns to water", "The bread turns blue", "Nothing ever happens"], e: "Saliva digests starch." },
      { q: "Chewing well gives saliva more chance to digest starch.", t: true, e: "The longer we chew, the more saliva mixes in." },
      { a: 0, q: "Which food clearly begins to be digested in the mouth?", o: ["Rice", "Oil", "Water", "Salt"], e: "It is rich in starch." },
      { a: 0, q: "Swallowing food quickly without chewing reduces…", o: ["the digestion of starch in the mouth", "the work of the heart", "breathing", "the length of bones"], e: "Saliva does not get its time." },
      { q: "A dry mouth makes swallowing and digestion in the mouth harder.", t: true, e: "Saliva wets the food and begins digesting it." },
      { a: 0, q: "Which of these can be tested with iodine for starch?", o: ["A slice of potato", "Air", "Sunlight", "Sound"], e: "Iodine detects starch in foods." },
      { a: 0, q: "Digestive juices are also found in the…", o: ["stomach and small intestine", "nose and ears", "bones", "hair"], e: "To complete the digestion of food." },
      { q: "Saliva is the only digestive juice in the body.", t: false, e: "There are juices in the stomach and small intestine too." },
      { a: 0, q: "A patient makes too little saliva. What is affected?", o: ["Starting starch digestion and easy swallowing", "Gas exchange", "Pumping blood", "Hair growth"], e: "The two jobs of saliva." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "A tube of starch and saliva is kept in ice water, and iodine is added after a few minutes. The colour is probably…", o: ["blue-black, because saliva did not work well in the cold", "brown, because all the starch was digested", "white", "green"], e: "Saliva needs a temperature close to body temperature." },
      { a: 0, q: "Three tubes have starch: (A) with saliva, warmed; (B) with water, warmed; (C) with saliva, but iodine added at once. In which does iodine stay brown?", o: ["(A) only", "(B) only", "(C) only", "All of them"], e: "In (C) the saliva had no time; in (B) there is no saliva." },
      { a: 0, q: "Two detectors we have learned: iodine detects ____ and limewater detects ____.", o: ["starch / carbon dioxide", "carbon dioxide / starch", "oxygen / starch", "sugar / oxygen"], e: "Each substance has its detector." },
      { q: "A blue-black colour with iodine shows that sugar is present.", t: false, e: "It shows that starch is present." },
      { a: 0, q: "Why do we need the water tube when we are testing saliva?", o: ["To be sure the change is caused by saliva and nothing else", "Because water digests starch", "To drink from it", "Because there is a spare tube"], e: "The idea of a fair test." },
      { a: 0, q: "Which statement is wrong?", o: ["Saliva changes sugar into starch", "Iodine solution is brown", "Saliva is a digestive juice", "Starch is found in rice"], e: "It is the other way round." },
      { a: 0, q: "Saliva is a digestive juice that digests starch and changes it into…", o: ["sugar", "iodine", "protein", "water"], e: "The conclusion of the experiment." },
      { q: "Scientists prove their ideas by experiment and observation.", t: true, e: "As we did with saliva." },
      { a: 0, q: "What is the variable we changed in the experiment?", o: ["Whether saliva is present or not", "The amount of starch", "The temperature", "The amount of iodine"], e: "Everything else was kept the same." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Saliva digests starch into sugar, and iodine solution detects starch", "Iodine digests starch", "Water digests starch", "Saliva detects iodine"], e: "The function of saliva and how to prove it." }
    ]}
  ]
});
