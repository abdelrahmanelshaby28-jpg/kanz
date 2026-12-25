registerLesson({
  id: "p6-scie-10-1",
  lang: "en",
  title: "Aqueous Solutions and Metals",
  intro: "Iron and aluminium look hard and strong… but there is a clear liquid that makes their surface give off bubbles when it touches them! What is going on?",
  sections: [
    {
      icon: "🔩", h: "Metals",
      html: `<p>Iron, aluminium and gold are materials that we use in our daily lives. These materials, along with many others, are called <b>metals</b>.</p>
      <p><b>Metals</b> are <b>shiny</b>, <b>very strong</b> materials, and most of them are <b>solid</b>.</p>`
    },
    {
      icon: "💧", h: "Effect of solutions on metals",
      html: `<p>An <b>aqueous solution</b> is a solution that contains water.</p>
      <p>Some aqueous solutions have chemical properties that allow them to <b>react</b> with certain metals. For example, <b>dilute hydrochloric acid</b> is an aqueous solution that reacts with some metals, such as <b>aluminium</b> and <b>iron</b>.</p>
      <p>When dilute hydrochloric acid is added to these metals:</p>
      <ul>
        <li>these metals react with the acid;</li>
        <li>this reaction produces <b>gas bubbles</b>.</li>
      </ul>`
    },
    {
      icon: "🧪", h: "Activity: acid or water?",
      html: `<p><b>Materials and tools:</b> dilute hydrochloric acid, water, a test tube rack, a piece of aluminium, iron (steel wool), a pipette, safety goggles.</p>
      <ul>
        <li>Put two equal pieces of aluminium into two test tubes.</li>
        <li>Divide a small amount of steel wool into two equal parts, roll each part into a ball, and put each one into a test tube.</li>
        <li>Using a pipette, add <b>dilute hydrochloric acid</b> to one tube of aluminium and one tube of steel wool.</li>
        <li>Repeat the activity using <b>water</b> instead of dilute hydrochloric acid with the other two tubes.</li>
      </ul>
      <div class="diagram">
        <svg viewBox="0 0 520 230" role="img" aria-label="A test tube with a metal and dilute hydrochloric acid where gas bubbles appear, and a test tube with a metal and water where no change occurs">
          <g stroke="#6f6787" stroke-width="5" stroke-linejoin="round">
            <path d="M115 24V150a30 30 0 0 0 60 0V24" fill="#ffffff"/>
            <path d="M117 70h56v80a28 28 0 0 1-56 0z" fill="#fff5d6" stroke="none"/>
            <path d="M105 24h80" stroke-linecap="round"/>
            <path d="M345 24V150a30 30 0 0 0 60 0V24" fill="#ffffff"/>
            <path d="M347 70h56v80a28 28 0 0 1-56 0z" fill="#e6f3fb" stroke="none"/>
            <path d="M335 24h80" stroke-linecap="round"/>
          </g>
          <rect x="128" y="146" width="34" height="14" rx="4" fill="#9aa3ad"/>
          <rect x="358" y="146" width="34" height="14" rx="4" fill="#9aa3ad"/>
          <g fill="none" stroke="#6f6787" stroke-width="2.5">
            <circle cx="134" cy="132" r="5"/><circle cx="150" cy="118" r="6"/><circle cx="140" cy="100" r="4"/><circle cx="158" cy="136" r="4"/><circle cx="154" cy="88" r="5"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="145" y="204" font-size="16">Metal + dilute acid</text>
            <text x="145" y="224" font-size="14">gas bubbles appear</text>
            <text x="375" y="204" font-size="16">Metal + water</text>
            <text x="375" y="224" font-size="14">no change occurs</text>
          </g>
        </svg>
      </div>
      <p><b>Conclusion:</b> some metals, such as aluminium and iron, react with dilute hydrochloric acid and gas bubbles are produced during the reaction, but these metals <b>do not react with water</b>.</p>
      <div class="tip">💡 For illustration only: the bubbles produced when iron or aluminium reacts with dilute hydrochloric acid are actually <b>hydrogen</b> gas bubbles.</div>
      <div class="tip">⚠️ Safety: avoid contact between the acid and your skin. If contact occurs, wash it immediately with water. Wear safety goggles and work in a well-ventilated area.</div>`
    },
    {
      icon: "👑", h: "Why does gold shine for ever?",
      html: `<p>Tutankhamun's golden mask is still beautiful today because <b>gold</b> is extremely stable: it does not react easily with surrounding substances or acids such as hydrochloric acid, so it has kept its shiny appearance for thousands of years.</p>`
    }
  ],
  terms: [
    { t: "Metals", d: "Shiny, very strong materials; most of them are solid." },
    { t: "Aqueous solution", d: "A solution that contains water." },
    { t: "Dilute hydrochloric acid", d: "An aqueous solution that reacts with some metals." },
    { t: "Reaction", d: "A change between two substances that produces something new, such as gas bubbles." },
    { t: "Gas bubbles", d: "They appear on the surface of the metal when it reacts with the acid." },
    { t: "Steel wool", d: "Thin threads of iron." }
  ],
  levels: [
    { name: "Metals", questions: [
      { a: 0, q: "What are metals?", o: ["Shiny, very strong materials, most of them solid", "Clear liquid materials", "Coloured gases", "Soft materials that are not shiny"], e: "The definition of metals." },
      { a: 0, q: "Which of these is a metal?", o: ["Iron", "Wood", "Glass", "Plastic"], e: "A metal." },
      { a: 0, q: "Which group are all metals?", o: ["Iron, aluminium, gold", "Wood, paper, cloth", "Water, oil, vinegar", "Glass, plastic, rubber"], e: "Examples from the lesson." },
      { a: 0, q: "Most metals exist in the ____ state.", o: ["solid", "liquid", "gas", "vapour"], e: "One of their properties." },
      { q: "Metals are mostly very strong liquid materials.", t: false, e: "Most of them are solid." },
      { q: "Gold and iron are solid metals.", t: true, e: "Correct." },
      { a: 0, q: "Which is a property of metals?", o: ["They are shiny", "They are transparent", "They are as soft as water", "They evaporate easily"], e: "Shiny." },
      { a: 0, q: "Which of the following sentences describes metals?", o: ["Most of them exist in the solid state", "Most of them exist in the liquid state", "All of them do not react with aqueous solutions", "All of them react with dilute hydrochloric acid"], e: "Choose the correct description." },
      { q: "We use metals in our daily lives.", t: true, e: "Such as pots, keys and jewellery." },
      { a: 0, q: "Steel wool is made of…", o: ["iron", "gold", "wood", "plastic"], e: "Threads of iron." }
    ]},
    { name: "Aqueous solutions and the acid", questions: [
      { a: 0, q: "What is an aqueous solution?", o: ["A solution that contains water", "A solution without water", "Frozen water", "A compressed gas"], e: "Its definition." },
      { a: 0, q: "Dilute hydrochloric acid is…", o: ["an aqueous solution", "a metal", "a pure gas", "a solid"], e: "It contains water." },
      { a: 0, q: "Some aqueous solutions can ____ with certain metals.", o: ["react", "freeze", "disappear", "only change colour"], e: "A chemical property." },
      { a: 0, q: "Which metals does dilute hydrochloric acid react with?", o: ["Aluminium and iron", "Only gold", "No metal at all", "Wood"], e: "Examples from the lesson." },
      { a: 0, q: "____ and ____ are metals that can react with dilute hydrochloric acid.", o: ["Aluminium / iron", "Gold / wood", "Glass / plastic", "Water / air"], e: "Complete the sentence." },
      { a: 0, q: "Which group of solutions (from the last chapter) does dilute hydrochloric acid belong to?", o: ["Acidic", "Alkaline", "Neutral", "Salty"], e: "It turns blue litmus paper red." },
      { q: "All aqueous solutions react with all metals.", t: false, e: "Only some, with certain metals." },
      { a: 0, q: "Water itself…", o: ["does not react with aluminium and iron in the activity", "reacts strongly with them", "dissolves them at once", "sets them on fire"], e: "The result of the activity." },
      { q: "Salt water is also an aqueous solution.", t: true, e: "Because it contains water." },
      { a: 0, q: "Which statement correctly explains the properties of aqueous solutions that react with metals?", o: ["Hydrochloric acid reacts with both aluminium and iron", "Hydrochloric acid reacts with iron, but does not react with aluminium", "Water reacts with both", "No solution reacts with a metal"], e: "The correct statement." }
    ]},
    { name: "The reaction and the bubbles", questions: [
      { a: 0, q: "When an amount of dilute hydrochloric acid is added to a piece of aluminium, it…", o: ["reacts and produces bubbles", "does not react and does not produce bubbles", "reacts and does not produce bubbles", "does not react and produces bubbles"], e: "The result of the activity." },
      { a: 0, q: "Where do the gas bubbles appear?", o: ["On the surface of the metal", "Outside the test tube", "On the rack", "Nowhere"], e: "An observation of the activity." },
      { a: 0, q: "Gas bubbles are produced when ____ reacts with dilute hydrochloric acid.", o: ["aluminium", "oxygen", "nitrogen", "chlorine"], e: "Choose the correct answer." },
      { a: 0, q: "The bubbles show that…", o: ["a reaction is taking place", "nothing is happening", "the acid is cold", "the metal is frozen"], e: "Evidence of a reaction." },
      { q: "Gas bubbles evolve when iron reacts with dilute hydrochloric acid.", t: true, e: "Correct." },
      { q: "Aluminium is a metal that does not react with dilute hydrochloric acid.", t: false, e: "It does react." },
      { a: 0, q: "When aluminium is added to dilute ____ acid, gas bubbles are produced.", o: ["hydrochloric", "lemon only", "sugar", "salt"], e: "Complete the sentence." },
      { a: 0, q: "Which gas makes up the bubbles (for illustration)?", o: ["Hydrogen", "Oxygen", "Carbon dioxide", "Nitrogen"], e: "An illustration only." },
      { a: 0, q: "What happens to metals like aluminium and iron when you pour dilute hydrochloric acid on them?", o: ["They react and gas bubbles appear on their surface", "Nothing happens", "They turn into gold", "They freeze"], e: "From the school book." },
      { q: "The bubbles in this reaction are ordinary air leaving the water.", t: false, e: "They are a gas produced by the reaction." }
    ]},
    { name: "Materials and tools", questions: [
      { a: 0, q: "Which two liquids do we use in the activity?", o: ["Dilute hydrochloric acid and water", "Ethanol and iodine", "Limewater and vinegar", "Oil and water"], e: "For comparison." },
      { a: 0, q: "Which two metals do we test?", o: ["Aluminium and iron", "Gold and silver", "Copper and lead", "Wood and paper"], e: "The metals of the activity." },
      { a: 0, q: "In what form do we use the iron?", o: ["Steel wool", "A big nail", "Coloured filings", "A gold bar"], e: "Threads of iron." },
      { a: 0, q: "What do we use to add the acid to the test tube?", o: ["A pipette", "A hand", "A cup, without care", "A spoon"], e: "A safe and accurate tool." },
      { a: 0, q: "Where do we put the test tubes?", o: ["In a test tube rack", "On the floor", "In the hand", "In a pocket"], e: "To hold them steady." },
      { a: 0, q: "How many test tubes do we need in the activity?", o: ["Four", "One", "Two", "Ten"], e: "Aluminium and iron with acid, and the same with water." },
      { q: "We wear safety goggles in this activity.", t: true, e: "Because there is an acid." },
      { a: 0, q: "The two pieces of aluminium in the two test tubes must be…", o: ["equal", "one very big and one small", "of two different kinds", "of any kind"], e: "For a fair comparison." },
      { a: 0, q: "Which of these is NOT a tool of the activity?", o: ["A gas stove", "A pipette", "A test tube rack", "Safety goggles"], e: "We do not heat in this activity." },
      { q: "We divide the steel wool into two equal parts and roll each part into a ball.", t: true, e: "A step of the activity." }
    ]},
    { name: "Steps and observations", questions: [
      { a: 0, q: "What is the first step?", o: ["Put the pieces of aluminium and the balls of steel wool into the test tubes", "Add the acid", "Record the result", "Wash the tubes"], e: "Preparing the metals." },
      { a: 0, q: "What do we add the first time?", o: ["Dilute hydrochloric acid", "Water", "Iodine", "Limewater"], e: "Then we observe." },
      { a: 0, q: "What do we observe with the acid?", o: ["Gas bubbles appear on the surface of the metals", "No change", "The colour turns blue", "The liquid freezes"], e: "Observation 1." },
      { a: 0, q: "What do we add the second time instead of the acid?", o: ["Water", "Vinegar", "Ethanol", "Oil"], e: "For comparison." },
      { a: 0, q: "What do we observe with water?", o: ["No change occurs", "Many bubbles", "Smoke", "A flame"], e: "Observation 2." },
      { q: "Gas bubbles appear when water is added to aluminium in the activity.", t: false, e: "No change occurs." },
      { a: 0, q: "What do we change between the two times?", o: ["The kind of liquid (acid or water)", "The kind of metal", "The size of the tube", "The place"], e: "The only variable." },
      { a: 0, q: "Why do we repeat the activity with water?", o: ["To be sure the reaction is caused by the acid and not by water", "To clean the tubes", "To cool the metal", "No reason"], e: "A control." },
      { a: 0, q: "Compare: the effect of water on iron is ____ ; the effect of hydrochloric acid on iron is ____.", o: ["no change / a reaction with gas bubbles", "bubbles / no change", "no change / no change", "bubbles / bubbles"], e: "The comparison from the book." },
      { q: "Aluminium and iron gave a similar result with the acid: bubbles appeared in both.", t: true, e: "Both reacted." }
    ]},
    { name: "Conclusion", questions: [
      { a: 0, q: "What is the conclusion of the activity?", o: ["Aluminium and iron react with dilute hydrochloric acid and gas bubbles are produced, but they do not react with water", "Metals react only with water", "No metal reacts with any solution", "Water is an acid"], e: "The conclusion of the activity." },
      { q: "These metals (aluminium and iron) react with water under the same conditions.", t: false, e: "They do not react with water." },
      { a: 0, q: "What is the evidence that a reaction happened?", o: ["Gas bubbles appeared", "Everything stayed the same", "The colour of the tube", "The sound of the rack"], e: "Evidence we can see." },
      { a: 0, q: "When hydrochloric acid is added to metals…", o: ["a chemical reaction occurs", "they freeze", "they only evaporate", "nothing happens"], e: "From the chapter summary." },
      { q: "Some aqueous solutions can react with some metals.", t: true, e: "The chapter summary." },
      { q: "Hydrochloric acid reacts with iron, but does not react with aluminium.", t: false, e: "It reacts with both." },
      { a: 0, q: "Which pair produces gas bubbles?", o: ["Aluminium + dilute hydrochloric acid", "Aluminium + water", "Iron + water", "Gold + water"], e: "A metal that reacts with the acid." },
      { a: 0, q: "With which pair does no change occur?", o: ["Iron + water", "Iron + dilute hydrochloric acid", "Aluminium + dilute hydrochloric acid", "None of them"], e: "Water does not react with it in the activity." },
      { a: 0, q: "The word 'some' in 'some metals react' matters because…", o: ["not all metals react with the acid (gold, for example)", "all metals react", "no metal reacts", "all metals are gold"], e: "Gold is stable." },
      { a: 0, q: "A metal that reacted with the acid…", o: ["changed into something with different properties", "is only hiding and remains a metal", "floats", "freezes"], e: "This leads to the next lesson." }
    ]},
    { name: "Safety", questions: [
      { a: 0, q: "What should you do if the acid touches your skin?", o: ["Wash it immediately with water", "Leave it to dry", "Wipe it on your clothes", "Touch your eye with it"], e: "The safety caution." },
      { q: "We must avoid contact between the acid and the skin.", t: true, e: "Acid harms the skin." },
      { a: 0, q: "Where do we do the activity?", o: ["In a well-ventilated area", "In a completely closed room", "In a cupboard", "Under a blanket"], e: "Good ventilation." },
      { a: 0, q: "What do we wear to protect the eyes from the acid?", o: ["Safety goggles", "Only ordinary sunglasses", "Nothing", "A hat"], e: "Safety." },
      { q: "It is fine to taste dilute hydrochloric acid.", t: false, e: "Absolutely forbidden." },
      { a: 0, q: "Why do we use a pipette to add the acid?", o: ["To add a small amount safely without spilling", "For decoration", "To heat the acid", "To colour it"], e: "Accuracy and safety." },
      { a: 0, q: "Who supervises the handling of the acid?", o: ["The teacher or an adult", "Nobody", "The youngest pupil", "Any classmate"], e: "For safety." },
      { a: 0, q: "The acid used in the activity is…", o: ["dilute", "very concentrated", "boiling", "frozen"], e: "A dilute acid is less dangerous." },
      { a: 0, q: "After the experiment we must…", o: ["wash our hands well", "eat straight away without washing", "touch our eyes", "leave the tubes open on the table"], e: "A lab habit." },
      { a: 0, q: "A little acid spills on the table. What is the right thing to do?", o: ["Tell the teacher at once", "Wipe it with my hand", "Ignore it", "Blow on it"], e: "The teacher deals with it safely." }
    ]},
    { name: "Gold and stable metals", questions: [
      { a: 0, q: "Why is Tutankhamun's golden mask still beautiful and shiny today?", o: ["Because gold is extremely stable and does not react easily", "Because it is painted every day", "Because it is plastic", "Because it is kept in water"], e: "The stability of gold." },
      { a: 0, q: "Gold ____ easily with surrounding substances or acids.", o: ["does not react", "reacts strongly", "catches fire", "dissolves in water"], e: "A stable metal." },
      { a: 0, q: "Which metal did the ancient Egyptians choose for the king's mask?", o: ["Gold", "Iron", "Aluminium", "Tin"], e: "It keeps its shine." },
      { q: "Gold reacts with dilute hydrochloric acid like iron.", t: false, e: "It does not react easily." },
      { a: 0, q: "Iron left in damp air for a long time…", o: ["rusts", "shines more", "turns into gold", "is never affected"], e: "Iron is less stable than gold." },
      { q: "All metals react with dilute hydrochloric acid.", t: false, e: "Gold, for example, does not react easily." },
      { a: 0, q: "Which metal is best for jewellery that stays shiny for thousands of years?", o: ["Gold", "Iron", "Aluminium", "Steel wool"], e: "Because it is stable." },
      { a: 0, q: "Gold keeping its shiny appearance for thousands of years shows that it is…", o: ["a very stable metal", "a metal that reacts quickly", "not a metal", "a liquid"], e: "Chemical stability." },
      { q: "Metals differ in how easily they react with acids.", t: true, e: "Iron and aluminium react; gold does not." },
      { a: 0, q: "A piece of gold is put in dilute hydrochloric acid. What do we expect?", o: ["No bubbles appear", "Many bubbles", "It catches fire", "It dissolves at once"], e: "Gold does not react easily." }
    ]},
    { name: "In our life", questions: [
      { a: 0, q: "Why do we not keep vinegar and lemon juice (acidic) in aluminium pots for a long time?", o: ["Because acids may react with the metal", "Because aluminium dissolves in water", "Because vinegar is alkaline", "No reason"], e: "Using what we learned." },
      { a: 0, q: "Which container is best for keeping pickles and vinegar?", o: ["A glass jar", "An aluminium pot", "An iron pot", "Steel wool"], e: "Glass does not react with acid." },
      { a: 0, q: "Understanding how metals react with solutions helps us to…", o: ["choose the right material for each use", "make gold from iron", "stop the rain", "colour water"], e: "Applying science." },
      { a: 0, q: "Old metal items can be…", o: ["recycled and transformed into new products", "only thrown away", "buried", "burned"], e: "From the enrichment corner." },
      { q: "Recycling metals helps to conserve the Earth's resources.", t: true, e: "And it reduces waste." },
      { a: 0, q: "Which of these is usually made of aluminium?", o: ["Drink cans", "Books", "Clothes", "Glass cups"], e: "A common use." },
      { a: 0, q: "Which of these is usually made of iron?", o: ["Nails", "Paper", "Cloth", "Candles"], e: "A common use." },
      { a: 0, q: "Cleaning metal pots with strong acidic substances may…", o: ["affect their surface", "turn them into gold", "make them heavier", "never affect any metal"], e: "Acids react with some metals." },
      { q: "Old metals are useless waste.", t: false, e: "They can be recycled." },
      { a: 0, q: "When a metal reacts chemically, it…", o: ["changes into another form but does not disappear", "disappears from existence", "becomes water", "becomes air"], e: "Matter does not vanish." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "Three tubes: (A) aluminium + acid, (B) aluminium + water, (C) iron + acid. In which do bubbles appear?", o: ["(A) and (C)", "(B) only", "All of them", "None of them"], e: "The acid reacts with both metals." },
      { a: 0, q: "An unknown clear liquid is added to a piece of iron and bubbles appear. The liquid could be…", o: ["dilute hydrochloric acid", "water", "sugar water", "salt water"], e: "An acid." },
      { a: 0, q: "An unknown clear liquid is added to a piece of aluminium and nothing happens. The liquid could be…", o: ["water", "dilute hydrochloric acid", "a strong acid", "it cannot be water"], e: "Water does not react with it." },
      { a: 0, q: "Which statement is wrong?", o: ["Metals are mostly liquid materials", "Iron reacts with dilute hydrochloric acid", "Water does not react with aluminium in the activity", "Gold is a stable metal"], e: "Most are solid." },
      { a: 0, q: "Why did we use equal pieces of metal in all the test tubes?", o: ["For a fair comparison", "To save metal", "For decoration", "No reason"], e: "We change only the liquid." },
      { q: "Dilute hydrochloric acid turns blue litmus paper red, and it reacts with iron and aluminium.", t: true, e: "Linking Chapters 9 and 10." },
      { a: 0, q: "Which substance do we NOT expect to produce bubbles with aluminium?", o: ["Distilled water", "Dilute hydrochloric acid", "A strong acid", "None of these"], e: "It is neutral and does not react." },
      { q: "Bubbles on the surface of the metal mean that a new gas was formed by the reaction.", t: true, e: "A product of the reaction." },
      { a: 0, q: "Put the steps of scientific thinking in this activity in order:", o: ["Experiment (acid, then water), observation (bubbles or not), conclusion", "Conclusion, observation, experiment", "Observation, conclusion, experiment", "Experiment, conclusion, observation"], e: "The scientific method." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Some aqueous solutions, such as dilute hydrochloric acid, react with metals such as aluminium and iron and produce gas bubbles", "Water reacts with all metals", "Metals never react", "Gold is the metal that reacts most"], e: "Aqueous solutions and metals." }
    ]}
  ]
});
