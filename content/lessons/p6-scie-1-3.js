registerLesson({
  id: "p6-scie-1-3",
  lang: "en",
  title: "Air After Burning",
  intro: "The candle went out inside the jar… but is the air left inside still the same? Or did the fire change it? A special liquid will tell us the secret!",
  sections: [
    {
      icon: "🔄", h: "Burning changes the air",
      html: `<p>After things burn, the <b>composition of the air</b> around them does not stay the same:</p>
      <ul>
        <li>Part of the <b>oxygen</b> is used up, so its amount <b>decreases</b>.</li>
        <li><b>Carbon dioxide</b> gas is produced, so its amount <b>increases</b>.</li>
      </ul>
      <div class="tip">💡 That is why a candle goes out in a closed jar: the oxygen has decreased, and the extra carbon dioxide does not help burning.</div>`
    },
    {
      icon: "🥛", h: "Limewater: the carbon dioxide detector",
      html: `<p><b>Limewater</b> is a colourless, clear liquid. When it reacts with carbon dioxide gas it turns <b>milky white</b>.</p>
      <p>So if we shake clear limewater in some air and it turns milky, we know that this air contains a lot of carbon dioxide.</p>`
    },
    {
      icon: "🧪", h: "The experiment: two jars and a candle",
      html: `<ul>
        <li>Put on <b>safety goggles</b>, then put an equal amount of clear limewater in two jars, (1) and (2).</li>
        <li>Put a lit candle into jar (1), put the lid on and wait until the flame goes out. Jar (2) has no candle.</li>
        <li>Take out the candle, close both jars and shake them.</li>
      </ul>
      <div class="diagram">
        <svg viewBox="0 0 520 240" role="img" aria-label="A jar where a candle burned, with milky white limewater, and another jar where the limewater stays clear">
          <g stroke="#6f6787" stroke-width="5" stroke-linejoin="round">
            <path d="M80 60V185a12 12 0 0 0 12 12h96a12 12 0 0 0 12-12V60z" fill="#ffffff"/>
            <path d="M82 150h116v35a10 10 0 0 1-10 10H92a10 10 0 0 1-10-10z" fill="#e9e6ee" stroke="none"/>
            <rect x="72" y="42" width="136" height="18" rx="6" fill="#e5484d"/>
            <path d="M320 60V185a12 12 0 0 0 12 12h96a12 12 0 0 0 12-12V60z" fill="#ffffff"/>
            <path d="M322 150h116v35a10 10 0 0 1-10 10h-96a10 10 0 0 1-10-10z" fill="#d6f0fb" stroke="none"/>
            <rect x="312" y="42" width="136" height="18" rx="6" fill="#e5484d"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="140" y="115" font-size="30">1</text>
            <text x="380" y="115" font-size="30">2</text>
            <text x="140" y="228" font-size="15">After burning: milky white</text>
            <text x="380" y="228" font-size="15">No burning: stays clear</text>
          </g>
        </svg>
      </div>
      <p><b>Observation:</b> in jar (1) the clear limewater becomes milky white. In jar (2) it remains clear, without change.</p>
      <p><b>Conclusion:</b> burning produces carbon dioxide gas, so its percentage increases in the air around the burning object.</p>
      <div class="tip">⚠️ Limewater can hurt the eyes, so safety goggles are important. If it touches your hand, wash it with water.</div>`
    },
    {
      icon: "📏", h: "Tools used to check gases",
      html: `<ul>
        <li><b>Gas detector tube:</b> a glass tube containing a chemical substance that changes colour when it reacts with a specific gas. Break off both ends, insert it firmly into the gas sampling pump, pull the handle and wait, then read the number at the border where the colour changed. Each gas has its own tube, and a tube is used only once.</li>
        <li><b>Gas monitor:</b> it uses a sensor to show the percentage of the gas on a screen in digital numbers. Some types measure oxygen and carbon dioxide at the same time.</li>
      </ul>`
    },
    {
      icon: "☀️", h: "Burning and the environment",
      html: `<p>Ancient Egyptians burned oils for lighting. Their craftspeople used a <b>bellows</b>, a tool for blowing air, to supply the fire with more oxygen. The fire then became hot enough to melt gold and make jewellery.</p>
      <p>Today, burning huge amounts of coal and oil produces very large amounts of carbon dioxide, which is one of the causes of <b>global warming</b>. One solution is <b>renewable energy</b> from the Sun and wind, which generates electricity without burning fuel. <b>Benban Solar Park</b> in Aswan is one of the largest solar energy projects in the world.</p>`
    }
  ],
  terms: [
    { t: "Composition of air", d: "The gases that make up the air and their amounts." },
    { t: "Limewater", d: "A clear liquid that turns milky white with carbon dioxide." },
    { t: "Gas detector tube", d: "A glass tube that measures a gas by a colour change." },
    { t: "Gas monitor", d: "A device with a sensor that shows the percentage of a gas." },
    { t: "Global warming", d: "The warming of the Earth; extra carbon dioxide is one cause." },
    { t: "Renewable energy", d: "Energy from sources that do not run out, such as the Sun and wind." }
  ],
  levels: [
    { name: "What changed in the air?", questions: [
      { a: 0, q: "What happens to the amount of oxygen in the surrounding air after burning?", o: ["It decreases", "It increases", "It does not change", "It doubles"], e: "Part of the oxygen is used up." },
      { a: 0, q: "What happens to the amount of carbon dioxide after burning?", o: ["It increases", "It decreases", "It does not change", "It disappears"], e: "Burning produces carbon dioxide." },
      { q: "The composition of the air stays the same after burning.", t: false, e: "The amounts of the gases change." },
      { a: 0, q: "Which gas does the flame use up?", o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Water vapour"], e: "Burning is a reaction with oxygen." },
      { a: 0, q: "Which gas is produced by burning?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], e: "Its amount increases after burning." },
      { a: 0, q: "The composition of air means…", o: ["the gases that make it up and their amounts", "the colour of the air", "only the weight of the air", "the temperature of the air"], e: "Which gases, and how much of each." },
      { q: "Burning always uses up all the oxygen in the surrounding air.", t: false, e: "Only part of it is used." },
      { a: 0, q: "Which process causes oxygen to decrease and carbon dioxide to increase?", o: ["Burning", "Evaporation", "Freezing", "Cooling"], e: "This is what happens to air when things burn." },
      { a: 0, q: "Compared with air after burning, air before burning has…", o: ["more oxygen", "less oxygen", "the same oxygen", "no oxygen"], e: "Nothing has been used up yet." },
      { a: 0, q: "Compared with air before burning, air after burning has…", o: ["more carbon dioxide", "less carbon dioxide", "the same carbon dioxide", "no carbon dioxide"], e: "Burning produced it." }
    ]},
    { name: "Limewater", questions: [
      { a: 0, q: "What does clear limewater look like?", o: ["Colourless and clear", "Milky white", "Blue", "Yellow"], e: "Clear means transparent." },
      { a: 0, q: "What happens to limewater when it reacts with carbon dioxide?", o: ["It turns milky white", "It turns blue", "It stays clear", "It evaporates"], e: "It becomes cloudy like milk." },
      { a: 0, q: "What is limewater used for?", o: ["To detect carbon dioxide", "To detect oxygen", "To light the candle", "To cool the jar"], e: "Turning milky shows the gas is there." },
      { q: "Limewater turns milky with oxygen gas.", t: false, e: "It turns milky with carbon dioxide." },
      { a: 0, q: "A colourless clear liquid that turns milky white when it reacts with carbon dioxide gas is…", o: ["limewater", "distilled water", "salt solution", "alcohol"], e: "This is the scientific term." },
      { a: 0, q: "We shake limewater in some air and it stays clear. This air…", o: ["does not contain much carbon dioxide", "is full of carbon dioxide", "has no nitrogen", "has no gas at all"], e: "There was too little gas to turn it milky." },
      { q: "Clear limewater is a coloured liquid.", t: false, e: "It is colourless." },
      { a: 0, q: "Why do we shake the jar after adding limewater?", o: ["So the limewater mixes with the air in the jar", "To heat it", "To break it", "To let the air out"], e: "Shaking brings the gas into contact with the liquid." },
      { a: 0, q: "The colour of limewater changes from colourless to milky white due to…", o: ["an increase in the amount of carbon dioxide", "a decrease in the amount of oxygen", "an increase in the amount of nitrogen", "an increase in the amount of oxygen"], e: "Limewater detects carbon dioxide." },
      { a: 0, q: "You blow through a straw into clear limewater and it turns milky. Why?", o: ["Breathed-out air contains carbon dioxide", "Saliva is white", "The straw is coloured", "The air is cold"], e: "Breath contains more carbon dioxide." }
    ]},
    { name: "Steps of the experiment", questions: [
      { a: 0, q: "How many jars are used in the experiment?", o: ["Two", "One", "Five", "Ten"], e: "One for burning and one for comparison." },
      { a: 0, q: "What do we put in both jars at the start?", o: ["An equal amount of clear limewater", "Hot water", "Oil", "Sand"], e: "Equal amounts make the comparison fair." },
      { a: 0, q: "Into which jar do we put the lit candle?", o: ["Jar (1) only", "Both jars", "Jar (2) only", "Neither jar"], e: "Jar (2) is kept for comparison." },
      { a: 0, q: "How long is the candle left in the closed jar?", o: ["Until the flame goes out", "One second", "A whole day", "Until the glass melts"], e: "Then the air inside has changed." },
      { a: 0, q: "What do we do after the candle goes out?", o: ["Take it out and shake the two jars", "Light it again inside", "Pour out the limewater", "Break the jar"], e: "Shaking mixes the limewater with the air." },
      { a: 0, q: "Why do we use jar (2) without a candle?", o: ["To compare it with jar (1)", "For decoration", "Because it is broken", "To store wax"], e: "It shows the air without burning." },
      { q: "We put different amounts of limewater in the two jars to make the test fair.", t: false, e: "The amounts must be equal." },
      { a: 0, q: "Which tool holds the candle and lowers it into the jar?", o: ["A candle stand", "A plastic spoon", "A piece of paper", "A wool thread"], e: "The stand holds the candle safely." },
      { a: 0, q: "We close the jar with the lid while the candle burns so that…", o: ["the air inside is not replaced", "more air gets in", "the lid gets hot", "we can see better"], e: "We want to test the trapped air after burning." },
      { a: 0, q: "What is the only difference between the two jars?", o: ["Burning happened in one of them", "The size of the jar", "The amount of limewater", "The kind of lid"], e: "So we see the effect of burning alone." }
    ]},
    { name: "Observation and conclusion", questions: [
      { a: 0, q: "What do we see in jar (1) after shaking?", o: ["The limewater becomes milky white", "The limewater stays clear", "The limewater turns blue", "The limewater disappears"], e: "Burning produced carbon dioxide." },
      { a: 0, q: "What do we see in jar (2) after shaking?", o: ["The limewater remains clear", "It becomes milky white", "It turns black", "It freezes"], e: "No burning happened in it." },
      { a: 0, q: "What is the conclusion of the experiment?", o: ["Burning produces carbon dioxide gas", "Burning produces oxygen", "Burning does not change the air", "Limewater burns"], e: "The percentage of the gas increased." },
      { a: 0, q: "The limewater in jar (2) stays clear because…", o: ["ordinary air contains very little carbon dioxide", "there is no air in the jar", "the limewater is spoiled", "the jar is open"], e: "0.04% is not enough to turn it clearly milky." },
      { q: "The milky limewater in jar (1) shows that carbon dioxide has increased.", t: true, e: "That is the job of the detector." },
      { a: 0, q: "Does the limewater test alone prove that oxygen decreased?", o: ["No, it only detects carbon dioxide", "Yes, certainly", "Yes, because the colour is white", "Yes, because the water disappears"], e: "We need another tool to measure oxygen." },
      { a: 0, q: "In the experiment, what shows that oxygen decreased?", o: ["The candle going out in the closed jar", "The colour of the lid", "The size of the jar", "The smell of wax"], e: "A candle goes out when oxygen decreases." },
      { a: 0, q: "A second lit candle is put into jar (1) just after the first one went out. It…", o: ["goes out quickly", "burns strongly", "burns for a long time", "changes colour"], e: "The air inside has less oxygen and more carbon dioxide." },
      { q: "An observation is what we see; a conclusion is what we understand from it.", t: true, e: "We observe the milky colour and conclude the gas is there." },
      { a: 0, q: "Which line is correct for air after burning?", o: ["Oxygen decreases, carbon dioxide increases, limewater turns milky white", "Oxygen increases, carbon dioxide decreases, limewater turns milky white", "Oxygen decreases, carbon dioxide decreases, limewater stays clear", "Nothing changes"], e: "This sums up the result." }
    ]},
    { name: "Lab safety", questions: [
      { a: 0, q: "Why do we wear safety goggles in the limewater experiment?", o: ["To protect the eyes from limewater", "To see more clearly", "For decoration", "To protect the ears"], e: "Limewater can hurt the eyes." },
      { a: 0, q: "What should you do if limewater touches your hand?", o: ["Wash it well with water", "Wipe it on your clothes", "Leave it to dry", "Touch your eye"], e: "Water washes the substance away." },
      { q: "It is fine to taste the substances used in experiments.", t: false, e: "Never taste anything in the lab." },
      { a: 0, q: "Who lights the candle in the experiment?", o: ["The teacher or an adult", "Any pupil without permission", "The youngest pupil", "It does not matter"], e: "For safety." },
      { a: 0, q: "When shaking the jar it must be…", o: ["closed well with the lid", "open", "upside down with no lid", "close to the face"], e: "So the limewater does not splash." },
      { q: "The broken ends of a gas detector tube can cut your hand.", t: true, e: "Handle them with care." },
      { a: 0, q: "A gas detector tube is used…", o: ["only once", "ten times", "for ever", "after washing it"], e: "The chemical inside changes and does not change back." },
      { a: 0, q: "Where do we put the hot candle after taking it out?", o: ["On a safe surface that does not burn", "On paper", "In a bag", "On the curtain"], e: "It may still be hot." },
      { a: 0, q: "Long hair during flame experiments should be…", o: ["tied back", "left loose near the flame", "wet with oil", "it does not matter"], e: "So it stays away from the fire." },
      { q: "We should wash our hands after finishing the experiment.", t: true, e: "A basic lab rule." }
    ]},
    { name: "Tools that check gases", questions: [
      { a: 0, q: "What is a gas detector tube made of?", o: ["A glass tube with a chemical substance inside", "An empty metal tube", "A plastic bag", "A bottle of water"], e: "The chemical changes colour with a specific gas." },
      { a: 0, q: "How do we find the amount of gas with a detector tube?", o: ["Read the scale where the colour changes", "Weigh the tube", "Smell the tube", "Heat the tube"], e: "The position of the colour change gives the amount." },
      { a: 0, q: "What is the first step in using a detector tube?", o: ["Break off both ends of the glass tube", "Heat it", "Fill it with water", "Shake it hard"], e: "Then insert it into the pump." },
      { a: 0, q: "What pulls the air sample through the tube?", o: ["A gas sampling pump", "The mouth", "A spoon", "A magnet"], e: "Pull the handle and wait." },
      { q: "The same tube is used to measure oxygen and carbon dioxide.", t: false, e: "Each gas has a tube with a different chemical." },
      { a: 0, q: "How does a gas monitor show the result?", o: ["As digital numbers on a screen", "By changing the colour of water", "Only with a sound", "With rising mercury"], e: "It shows the percentage." },
      { a: 0, q: "Which part of a gas monitor senses the gas?", o: ["The sensor", "The battery", "The screen", "The cover"], e: "The sensor finds the percentage of the gas." },
      { q: "Some gas monitors measure oxygen and carbon dioxide at the same time.", t: true, e: "This makes them very useful." },
      { a: 0, q: "We measure the air before and after a candle burns. The oxygen reading after burning is…", o: ["lower", "higher", "the same", "100%"], e: "Part of it was used up." },
      { a: 0, q: "Which tools or substances can be used for detecting gases?", o: ["Gas monitor, limewater and gas detector tube", "Saltwater only", "A ruler", "A thermometer only"], e: "All three are used to check gases." }
    ]},
    { name: "Burning is a reaction", questions: [
      { a: 0, q: "Burning is a reaction between a substance and…", o: ["oxygen", "nitrogen", "carbon dioxide", "water vapour"], e: "It produces heat and light." },
      { a: 0, q: "Besides heat and light, what does burning produce?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Limewater"], e: "So its percentage in air increases." },
      { a: 0, q: "Which gas neither takes part in burning nor helps it, and is the largest part of air?", o: ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"], e: "Nitrogen is 78% and does not help burning." },
      { q: "Burning wood also produces carbon dioxide.", t: true, e: "Like the candle and other common fuels." },
      { a: 0, q: "Why does a candle go out in a closed jar?", o: ["Oxygen decreased and carbon dioxide increased", "Oxygen increased", "Nitrogen increased a lot", "The wax finished"], e: "The air inside no longer helps burning." },
      { q: "The gas produced by burning helps burning to continue.", t: false, e: "Carbon dioxide does not help burning." },
      { a: 0, q: "What is left of wood after it burns?", o: ["Ash", "Limewater", "Ice", "New wood"], e: "Ash is the part that did not turn into gases." },
      { a: 0, q: "How are burning and human breathing alike?", o: ["Both use oxygen and produce carbon dioxide", "Both produce oxygen", "Both use nitrogen", "They are not alike"], e: "That is why breath also turns limewater milky." },
      { a: 0, q: "In a closed room with a fuel heater, the air over time…", o: ["loses oxygen and gains carbon dioxide", "gains oxygen", "does not change", "turns into water"], e: "So ventilation is necessary." },
      { a: 0, q: "Ventilating a place where there is a fire is important to…", o: ["replace oxygen and let out the gases produced", "only cool the walls", "make more smoke", "put out the fire"], e: "Fresh air keeps us safe." }
    ]},
    { name: "Burning and the environment", questions: [
      { a: 0, q: "Very large amounts of carbon dioxide in the atmosphere are one of the causes of…", o: ["global warming", "earthquakes", "tides", "solar eclipses"], e: "It traps heat, so the Earth gets warmer." },
      { a: 0, q: "Which activity increases carbon dioxide in the atmosphere?", o: ["Burning coal and oil", "Planting trees", "Using solar panels", "Riding a bicycle"], e: "Burning fuel produces carbon dioxide." },
      { a: 0, q: "What is renewable energy?", o: ["Energy from sources that do not run out, such as the Sun and wind", "Energy from burning coal", "Energy from petrol", "Energy from burning wood"], e: "It does not need fuel to be burned." },
      { a: 0, q: "Which of these is a renewable energy source?", o: ["The Sun", "Coal", "Oil", "Natural gas"], e: "The Sun and wind are renewable." },
      { q: "Generating electricity from sunlight produces carbon dioxide like burning coal.", t: false, e: "Nothing is burned in solar panels." },
      { a: 0, q: "How do trees help reduce carbon dioxide?", o: ["They take it in during photosynthesis", "They burn it", "They turn it into smoke", "They have nothing to do with it"], e: "And they release oxygen." },
      { q: "Egypt is heading towards using more renewable energy.", t: true, e: "Such as solar and wind projects." },
      { a: 0, q: "What is the benefit of generating electricity from the Sun and wind?", o: ["It reduces carbon dioxide emissions", "It makes more smoke", "It burns more fuel", "It reduces oxygen"], e: "It does not depend on burning fuel." },
      { a: 0, q: "Which action helps to reduce carbon dioxide?", o: ["Switching off lights that are not needed", "Burning rubbish", "Leaving a parked car running", "Cutting down trees"], e: "Saving electricity means less fuel burned in power stations." },
      { a: 0, q: "Forest fires…", o: ["increase carbon dioxide and reduce the number of trees", "increase oxygen", "clean the air", "do not affect the air"], e: "They harm the air in two ways." }
    ]},
    { name: "Fire, history and energy", questions: [
      { a: 0, q: "What did ancient Egyptians use fire for inside houses and temples?", o: ["Lighting", "Cooling the air", "Making ice", "Watering crops"], e: "They burned oils for light." },
      { a: 0, q: "What did ancient Egyptians burn for lighting?", o: ["Vegetable oil and animal fats", "Petrol", "Natural gas", "Only coal"], e: "These were the fuel of their lamps." },
      { a: 0, q: "What is a bellows?", o: ["A tool for blowing air into a fire", "A tool for putting out fire", "A tool for measuring heat", "A kind of fuel"], e: "Ancient craftspeople used it." },
      { a: 0, q: "Why did ancient craftspeople use a bellows?", o: ["To supply more oxygen so the fire got hotter", "To cool the metal", "To put out the fire", "To make smoke"], e: "A hotter fire can melt gold." },
      { q: "Melting gold to make jewellery needs high temperatures.", t: true, e: "So they pumped air into the fire." },
      { a: 0, q: "Where is Benban Solar Park?", o: ["Aswan", "Alexandria", "Port Said", "Cairo"], e: "One of the largest solar projects in the world." },
      { a: 0, q: "What does Benban Solar Park use to generate electricity?", o: ["Sunlight", "Burning coal", "Burning oil", "Burning wood"], e: "Without burning any fuel." },
      { q: "Benban Solar Park increases carbon dioxide emissions.", t: false, e: "It reduces them because no fuel is burned." },
      { q: "Learning to use fire was a major step in the development of human civilisation.", t: true, e: "For lighting, cooking, warmth and melting metals." },
      { a: 0, q: "The idea of the bellows is like…", o: ["blowing on charcoal to make it burn more", "covering a candle with a glass", "spraying water on a fire", "closing the gas tap"], e: "Both give the fire more oxygen." }
    ]},
    { name: "Chapter 1 challenge", questions: [
      { a: 0, q: "What are the conditions for burning?", o: ["Fuel, heat and fresh oxygen", "Water and nitrogen", "Carbon dioxide and heat", "Fuel and limewater"], e: "A summary of Chapter 1." },
      { a: 0, q: "A candle in a closed jar has gone out. Which describes the air inside?", o: ["The percentages of its gases have changed", "It does not change", "The air becomes rich in oxygen", "The nitrogen disappears"], e: "Less oxygen and more carbon dioxide." },
      { a: 0, q: "Two jars contain limewater: one is shaken with room air, the other with air in which paper burned. Which turns clearly milky?", o: ["The second", "The first", "Both the same", "Neither"], e: "Burning paper produced carbon dioxide." },
      { q: "Limewater detects the gas that helps burning.", t: false, e: "It detects carbon dioxide, which does not help burning." },
      { a: 0, q: "Which gas stays almost the same after a candle burns?", o: ["Nitrogen", "Oxygen", "Carbon dioxide", "None of them"], e: "Nitrogen takes no part in burning." },
      { a: 0, q: "Why does a candle keep burning in a glass with gaps at the top and bottom?", o: ["Fresh oxygen comes in and hot air with carbon dioxide goes out", "Only nitrogen comes in", "Oxygen goes out", "The air does not move"], e: "This links the three lessons of the chapter." },
      { a: 0, q: "Which tool gives a number for the percentage of oxygen before and after burning?", o: ["A gas monitor", "Limewater", "An incense stick", "A thermometer"], e: "Or an oxygen detector tube." },
      { q: "Burning and breathing both increase carbon dioxide in the air.", t: true, e: "Plants take it in during photosynthesis." },
      { a: 0, q: "Which statement is wrong?", o: ["Burning increases the oxygen in the air", "Burning produces carbon dioxide", "Limewater turns milky with carbon dioxide", "Oxygen helps burning"], e: "Burning uses up oxygen." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["After burning, oxygen decreases and carbon dioxide increases", "After burning the air does not change", "After burning oxygen increases", "After burning the air disappears"], e: "We detect the change with limewater." }
    ]}
  ]
});
