registerLesson({
  id: "p6-scie-1-2",
  lang: "en",
  title: "The Role of Oxygen",
  intro: "We know that fire needs fresh air. But air is made of more than one gas… which gas is the one that really helps the fire? Let's test them one by one!",
  sections: [
    {
      icon: "🌍", h: "Air is not just one gas",
      html: `<p>Atmospheric air is a <b>mixture of gases</b> in different percentages. The main ones are:</p>
      <div class="diagram">
        <svg viewBox="0 0 520 150" role="img" aria-label="A bar showing the gases in air: nitrogen 78 percent, oxygen 21 percent, other gases about 1 percent">
          <rect x="10" y="30" width="500" height="56" rx="14" fill="#c7d2fe"/>
          <rect x="390" y="30" width="120" height="56" rx="14" fill="#e5484d"/>
          <rect x="390" y="30" width="20" height="56" fill="#e5484d"/>
          <rect x="502" y="30" width="8" height="56" rx="4" fill="#17a673"/>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="200" y="66" font-size="20">Nitrogen 78%</text>
            <text x="446" y="66" font-size="16" style="fill:#fff">Oxygen 21%</text>
            <text x="370" y="118" font-size="15">Other gases (including carbon dioxide 0.04%)</text>
          </g>
          <path d="M506 90V102" stroke="#17a673" stroke-width="3"/>
        </svg>
      </div>
      <ul>
        <li><b>Nitrogen:</b> about 78% (the largest part).</li>
        <li><b>Oxygen:</b> about 21%.</li>
        <li><b>Carbon dioxide:</b> about 0.04% (a very small amount).</li>
      </ul>`
    },
    {
      icon: "🫙", h: "How do we collect a gas in a jar?",
      html: `<p>To test each gas alone, we collect it over water:</p>
      <ul>
        <li>Fill the glass jar with water, then turn it upside down inside a water tank.</li>
        <li>Pass the gas from the cylinder through a curved connecting tube into the upside-down jar.</li>
        <li>The gas rises and pushes the water down until the jar is almost full of gas.</li>
        <li>Put the lid on while the jar is still under water, then take it out.</li>
      </ul>
      <div class="tip">💡 Filling the jar with water first pushes all the air out, so the gas we collect is not mixed with air.</div>`
    },
    {
      icon: "🧪", h: "The experiment: a candle in three gases",
      html: `<p>We quickly put a lit candle into each jar and close the lid:</p>
      <div class="table-wrap"><table>
        <tr><th>Gas in the jar</th><th>What happens to the flame?</th></tr>
        <tr><td>Oxygen</td><td>It gets bigger, stronger and brighter, and goes out after a long time</td></tr>
        <tr><td>Nitrogen</td><td>It gradually weakens, then goes out</td></tr>
        <tr><td>Carbon dioxide</td><td>It goes out quickly</td></tr>
      </table></div>
      <p>We get the same result with a lit incense stick: it burns brightly in oxygen and goes out in the other two gases.</p>`
    },
    {
      icon: "✅", h: "Conclusion",
      html: `<ul>
        <li><b>Oxygen</b> is the gas that <b>helps things burn</b>.</li>
        <li><b>Nitrogen</b> and <b>carbon dioxide</b> <b>do not help</b> burning.</li>
      </ul>
      <p>So we can now define <b>burning</b> exactly: it is a reaction between oxygen and a substance that produces heat and light.</p>
      <div class="tip">🤔 Why does a candle in ordinary air burn gently and not fiercely? Because oxygen is only about one fifth of the air. Most of the rest is nitrogen, which does not help burning.</div>`
    },
    {
      icon: "🏥", h: "Oxygen in our life",
      html: `<ul>
        <li>We breathe it to stay alive, and oxygen cylinders help patients in hospitals.</li>
        <li>Divers and climbers of very high mountains carry cylinders of air or oxygen.</li>
        <li>It is used with fuel for welding and cutting metals because it makes the flame hotter.</li>
        <li>Carbon dioxide is used in some fire extinguishers because it does not help burning.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Atmospheric air", d: "A mixture of gases, mainly nitrogen and oxygen." },
    { t: "Oxygen", d: "The gas that helps burning; about 21% of air." },
    { t: "Nitrogen", d: "The largest part of air (78%); it does not help burning." },
    { t: "Carbon dioxide", d: "A gas found in a very small amount; it does not help burning." },
    { t: "Collecting gas over water", d: "Filling an upside-down, water-filled jar with gas." },
    { t: "Burning", d: "A reaction between oxygen and a substance that gives heat and light." }
  ],
  levels: [
    { name: "What is air made of?", questions: [
      { a: 0, q: "Atmospheric air is…", o: ["a mixture of gases", "only one gas", "a clear liquid", "only water vapour"], e: "It contains several gases in different percentages." },
      { a: 0, q: "Which gas makes up the largest part of air?", o: ["Nitrogen", "Oxygen", "Carbon dioxide", "Water vapour"], e: "About 78%." },
      { a: 0, q: "About what percentage of air is oxygen?", o: ["21%", "78%", "0.04%", "50%"], e: "About one fifth of the air." },
      { a: 0, q: "About what percentage of air is nitrogen?", o: ["78%", "21%", "0.04%", "100%"], e: "More than three quarters of the air." },
      { a: 0, q: "About what percentage of air is carbon dioxide?", o: ["0.04%", "21%", "78%", "10%"], e: "A very small amount." },
      { q: "Air consists of different gases with the same percentages.", t: false, e: "The percentages are different: 78%, 21%, 0.04%…" },
      { a: 0, q: "What is the order of these gases in air from most to least?", o: ["Nitrogen, oxygen, carbon dioxide", "Oxygen, nitrogen, carbon dioxide", "Carbon dioxide, oxygen, nitrogen", "Nitrogen, carbon dioxide, oxygen"], e: "78%, then 21%, then 0.04%." },
      { q: "Oxygen is about one fifth of the air.", t: true, e: "21% is close to one fifth." },
      { a: 0, q: "In 100 litres of air, about how many litres are nitrogen?", o: ["78 litres", "21 litres", "50 litres", "1 litre"], e: "Because it is 78% of the air." },
      { a: 0, q: "In 100 litres of air, about how many litres are oxygen?", o: ["21 litres", "78 litres", "4 litres", "100 litres"], e: "Because it is 21% of the air." }
    ]},
    { name: "Oxygen gas", questions: [
      { a: 0, q: "Which gas in the air has the power to help things burn?", o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Water vapour"], e: "This is the role of oxygen." },
      { a: 0, q: "Oxygen is a gas that is…", o: ["colourless and odourless", "green", "strong-smelling", "black"], e: "We cannot see or smell it." },
      { q: "The gas that helps burning is present in the highest percentage in air.", t: false, e: "Nitrogen has the highest percentage." },
      { a: 0, q: "Which gas do we need for breathing?", o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Smoke"], e: "Humans and animals breathe in oxygen." },
      { a: 0, q: "Which statement about oxygen is correct?", o: ["Oxygen helps things burn", "Oxygen makes up about 78% of the air", "Oxygen puts out flames", "There is no oxygen in air"], e: "It is needed for burning to continue." },
      { a: 0, q: "Where does most of the oxygen in the air come from?", o: ["Plants, through photosynthesis", "Factories", "Volcanoes", "Cars"], e: "Plants release oxygen." },
      { a: 0, q: "Burning is a reaction between a substance and…", o: ["oxygen", "nitrogen", "carbon dioxide", "helium"], e: "It produces heat and light." },
      { q: "We can see oxygen gas with our eyes.", t: false, e: "It is colourless." },
      { a: 0, q: "If there is more oxygen around a flame, the flame…", o: ["gets stronger and brighter", "goes out", "cools down", "does not change"], e: "Oxygen helps burning." },
      { q: "There is less oxygen than nitrogen in the air.", t: true, e: "21% compared with 78%." }
    ]},
    { name: "Nitrogen and carbon dioxide", questions: [
      { a: 0, q: "Does nitrogen help burning?", o: ["No, it does not", "Yes, strongly", "Yes, it makes the flame brighter", "It burns by itself"], e: "Nitrogen does not help burning." },
      { a: 0, q: "Does carbon dioxide help burning?", o: ["No, it does not", "Yes, strongly", "It makes the flame brighter", "It catches fire easily"], e: "It is even used to put out fires." },
      { a: 0, q: "The gases that do not help in burning are…", o: ["nitrogen and carbon dioxide", "oxygen and nitrogen", "oxygen and carbon dioxide", "oxygen only"], e: "Only oxygen helps burning." },
      { q: "Nitrogen gas doesn't help in burning.", t: true, e: "As the experiment shows." },
      { a: 0, q: "Why is carbon dioxide used in some fire extinguishers?", o: ["Because it does not help burning", "Because it burns", "Because it is coloured", "Because it is hot"], e: "It keeps oxygen away from the fire." },
      { a: 0, q: "Carbon dioxide is a gas that is…", o: ["colourless", "red", "yellow", "blue"], e: "Like oxygen and nitrogen, it cannot be seen." },
      { q: "Nitrogen is a colourless gas.", t: true, e: "That is why air is invisible." },
      { a: 0, q: "Which gas is found in a larger amount in breathed-out air than in breathed-in air?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], e: "The body produces it and gets rid of it." },
      { a: 0, q: "Which gas fills most of the air around a candle flame?", o: ["Nitrogen", "Oxygen", "Carbon dioxide", "Smoke"], e: "It is 78% of the air." },
      { q: "There is more carbon dioxide than oxygen in the air.", t: false, e: "0.04% is far less than 21%." }
    ]},
    { name: "Collecting gases", questions: [
      { a: 0, q: "What is the first step in collecting a gas in a jar?", o: ["Fill the jar with water", "Light the candle", "Heat the jar", "Put the lid on an empty jar"], e: "Then turn it upside down in the water tank." },
      { a: 0, q: "Why is the jar filled with water before collecting the gas?", o: ["To push the air out of it", "To wash it", "To cool it", "To make it heavier"], e: "So the collected gas is not mixed with air." },
      { a: 0, q: "How is the jar placed in the water tank?", o: ["Upside down", "Upright with its mouth up", "On its side out of the water", "Above the tank"], e: "So the water stays inside it." },
      { a: 0, q: "When gas enters the upside-down jar, the water inside…", o: ["goes down and out", "rises", "freezes", "changes colour"], e: "The gas takes the place of the water." },
      { a: 0, q: "What carries the gas from the cylinder to the jar?", o: ["A curved connecting tube", "A spoon", "A string", "An electric wire"], e: "Its end is under the mouth of the jar." },
      { q: "The lid is put on while the jar is still under water.", t: true, e: "So the gas does not escape and air does not get in." },
      { a: 0, q: "Where does the gas collect in the upside-down jar?", o: ["At the top of the jar", "At the mouth of the jar", "Only in the middle", "Outside the jar"], e: "Bubbles rise upwards." },
      { a: 0, q: "Gas bubbles in water move…", o: ["upwards", "downwards", "nowhere", "only in circles"], e: "Gas is lighter than water." },
      { a: 0, q: "Each gas is collected in its own jar so that…", o: ["we can test the effect of each gas alone", "we save water", "we colour the gases", "we heat the gases"], e: "This makes the comparison fair." },
      { a: 0, q: "The gas comes from…", o: ["a gas cylinder", "the candle", "the water tank", "the lid"], e: "It passes through the connecting tube." }
    ]},
    { name: "The candle in oxygen", questions: [
      { a: 0, q: "What happens to a candle flame in a jar of oxygen?", o: ["It gets bigger and brighter", "It goes out at once", "It gradually weakens", "It does not change"], e: "Oxygen helps burning." },
      { a: 0, q: "The candle in the jar of oxygen goes out…", o: ["after a long time", "immediately", "before the candle in nitrogen", "never"], e: "It burns for longer, then goes out." },
      { q: "When you put a candle in a jar with oxygen, the flame goes out immediately.", t: false, e: "It burns more strongly and goes out after a long time." },
      { a: 0, q: "Why does the candle finally go out in the closed jar of oxygen?", o: ["Because the oxygen is used up", "Because the wax disappears", "Because the glass cools", "Because nitrogen gets in"], e: "The jar is closed, so the oxygen is not replaced." },
      { a: 0, q: "Where is the candle flame brightest?", o: ["In the jar of oxygen", "In ordinary air", "In the jar of nitrogen", "In the jar of carbon dioxide"], e: "Pure oxygen has more oxygen than air." },
      { q: "A candle flame in oxygen is stronger than in ordinary air.", t: true, e: "Air has only 21% oxygen." },
      { a: 0, q: "Why do we put the candle in quickly and close the lid?", o: ["So the gas does not escape and air does not enter", "So the candle does not cool", "So nobody sees it", "So it melts"], e: "To keep the experiment accurate." },
      { a: 0, q: "What do we conclude from the bigger flame in oxygen?", o: ["Oxygen helps burning", "Oxygen puts out fire", "Oxygen is a fuel", "Oxygen is a liquid"], e: "This is the role of oxygen." },
      { a: 0, q: "Who lights the candle in the school experiment?", o: ["The teacher", "The youngest pupil", "Any pupil alone", "Nobody"], e: "For safety." },
      { q: "Oxygen itself is the fuel that burns in the candle.", t: false, e: "The fuel is the wax; oxygen helps it burn." }
    ]},
    { name: "The candle in the other gases", questions: [
      { a: 0, q: "What happens to a candle flame in a jar of nitrogen?", o: ["It gradually weakens and then goes out", "It gets brighter", "It does not change", "It turns strong blue"], e: "Nitrogen does not help burning." },
      { a: 0, q: "What happens to a candle flame in a jar of carbon dioxide?", o: ["It goes out quickly", "It gets brighter", "It lasts a long time", "It does not change"], e: "Carbon dioxide does not help burning." },
      { a: 0, q: "In which jar does the candle go out fastest?", o: ["Carbon dioxide", "Oxygen", "Open ordinary air", "It never goes out"], e: "It goes out quickly there." },
      { q: "The candle keeps burning in the closed jar of nitrogen.", t: false, e: "It weakens and goes out." },
      { a: 0, q: "What is the order of the jars from longest burning to shortest?", o: ["Oxygen, nitrogen, carbon dioxide", "Carbon dioxide, nitrogen, oxygen", "Nitrogen, oxygen, carbon dioxide", "All the same"], e: "According to the observations." },
      { a: 0, q: "What do we conclude when the candle goes out in nitrogen and carbon dioxide?", o: ["These two gases do not help burning", "These gases are fuels", "These gases make the flame bigger", "These gases are liquids"], e: "Only oxygen helps burning." },
      { a: 0, q: "The effect of the gases of air on burning…", o: ["differs from one gas to another", "is the same for all gases", "does not exist", "depends on the colour of the gas"], e: "Oxygen helps; the others do not." },
      { q: "Carbon dioxide puts out a candle flame.", t: true, e: "It does not help burning." },
      { a: 0, q: "A candle put into an unknown jar goes out quickly. The gas cannot be…", o: ["oxygen", "nitrogen", "carbon dioxide", "any of these"], e: "In oxygen the flame would grow." },
      { a: 0, q: "A candle put into an unknown jar burns much more brightly. The gas is probably…", o: ["oxygen", "nitrogen", "carbon dioxide", "water vapour"], e: "Oxygen makes the flame stronger." }
    ]},
    { name: "The incense stick test", questions: [
      { a: 0, q: "What happens when a lit incense stick is put into a jar of oxygen?", o: ["It burns brightly", "It goes out", "It becomes weaker", "Nothing changes"], e: "Oxygen helps burning." },
      { a: 0, q: "What happens when a lit incense stick is put into a jar of nitrogen?", o: ["The flame goes out", "It burns brightly", "It keeps burning as it is", "It explodes"], e: "Nitrogen does not help burning." },
      { a: 0, q: "What happens when a lit incense stick is put into a jar of carbon dioxide?", o: ["The flame goes out", "It burns brightly", "It keeps burning as it is", "It changes colour"], e: "Carbon dioxide does not help burning." },
      { q: "The incense stick results agree with the candle results.", t: true, e: "In both, only oxygen helps burning." },
      { a: 0, q: "For a fair comparison between the gases we must…", o: ["use identical candles and identical jars", "use a big candle only with oxygen", "change the size of each jar", "open one of the jars"], e: "We change only the kind of gas." },
      { a: 0, q: "What is the only thing we change in this experiment?", o: ["The kind of gas", "The size of the candle", "The size of the jar", "The length of the wick"], e: "So we see the effect of the gas alone." },
      { a: 0, q: "How do we test whether a gas helps burning?", o: ["Put a flame in it and watch what happens", "Look at its colour", "Smell it", "Heat the jar"], e: "A stronger flame means it helps; a flame going out means it does not." },
      { q: "If the incense stick goes out in a gas, that gas helps burning.", t: false, e: "Going out shows the gas does not help burning." },
      { a: 0, q: "Where do we write what we see in the experiment?", o: ["In an observation table", "Nowhere", "On the jar", "On the candle"], e: "Recording observations is an important step." },
      { a: 0, q: "What is the correct scientific order?", o: ["Experiment, observation, conclusion", "Conclusion, experiment, observation", "Observation, conclusion, experiment", "Conclusion, observation, experiment"], e: "We try, we observe, then we conclude." }
    ]},
    { name: "Burning in ordinary air", questions: [
      { a: 0, q: "Why does a candle in ordinary air burn gently and not fiercely?", o: ["Because only 21% of air is oxygen", "Because air is all oxygen", "Because air has no oxygen", "Because wax is weak"], e: "Most of the air is nitrogen, which does not help burning." },
      { a: 0, q: "Which gas in the air makes the candle burn?", o: ["Oxygen", "Nitrogen", "Carbon dioxide", "All of them equally"], e: "It is the only one that helps burning." },
      { a: 0, q: "If air were all nitrogen, a candle would…", o: ["not burn", "burn strongly", "burn normally", "explode"], e: "There would be no oxygen." },
      { a: 0, q: "A candle goes out under a closed glass because…", o: ["the oxygen inside decreases", "the nitrogen disappears", "the glass absorbs the flame", "the wax freezes"], e: "This explains the experiment of the last lesson." },
      { a: 0, q: "Fresh air is important for burning because it brings…", o: ["new oxygen", "new nitrogen", "water", "smoke"], e: "Oxygen is what is needed." },
      { q: "Burning is a reaction between oxygen and a substance that produces heat and light.", t: true, e: "This is the exact definition of burning." },
      { a: 0, q: "If the percentage of oxygen in air were much higher, fires would be…", o: ["stronger and easier to start", "impossible", "colder", "the same"], e: "More oxygen means more burning." },
      { q: "The nitrogen in air makes burning gentler.", t: true, e: "It fills most of the air and does not help burning." },
      { a: 0, q: "Blowing on charcoal makes it burn more because it brings…", o: ["more oxygen", "water", "fuel", "only carbon dioxide"], e: "Fresh air carries oxygen." },
      { a: 0, q: "Which is true about the burning of a candle flame?", o: ["Oxygen increases it and carbon dioxide extinguishes it", "Oxygen extinguishes it and nitrogen increases it", "Nitrogen increases it and carbon dioxide extinguishes it", "Nitrogen extinguishes it and oxygen extinguishes it"], e: "Oxygen helps; carbon dioxide and nitrogen do not." }
    ]},
    { name: "Oxygen in our life", questions: [
      { a: 0, q: "Why are there oxygen cylinders in hospitals?", o: ["To help patients breathe", "To put out fires", "To cool the rooms", "To clean the floor"], e: "Some patients need extra oxygen." },
      { a: 0, q: "Why does a diver carry a cylinder on the back?", o: ["To breathe under water", "To float", "To light the way", "To swim faster"], e: "A diver cannot breathe directly from water." },
      { a: 0, q: "Why is oxygen used in welding and cutting metals?", o: ["It makes the flame much hotter", "It cools the metal", "It puts out the flame", "It colours the metal"], e: "Oxygen helps the fuel burn strongly." },
      { q: "Smoking and flames are forbidden near oxygen cylinders.", t: true, e: "Oxygen makes burning much stronger." },
      { a: 0, q: "Which gas is used in some fire extinguishers?", o: ["Carbon dioxide", "Oxygen", "Natural gas", "Hydrogen"], e: "It does not help burning." },
      { a: 0, q: "Why do we not use oxygen to put out fires?", o: ["It makes the fire burn more", "It is only expensive", "It is coloured", "It is heavy"], e: "Oxygen helps burning." },
      { a: 0, q: "Climbers of very high mountains carry oxygen because the air there…", o: ["is thinner, so there is less oxygen", "is full of smoke", "is all water", "is very hot"], e: "Each breath contains less oxygen at great heights." },
      { q: "Humans need oxygen to live.", t: true, e: "The body needs it to produce energy." },
      { a: 0, q: "What replaces the oxygen that is used up in the air?", o: ["Green plants", "Cars", "Factories", "Fire"], e: "They release it in photosynthesis." },
      { a: 0, q: "Fires use up which gas from the air?", o: ["Oxygen", "Nitrogen", "Helium", "Water vapour"], e: "Burning uses oxygen." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "Three unlabelled jars contain oxygen, nitrogen and carbon dioxide. How do we find the oxygen jar?", o: ["Put in a lit incense stick: it burns brightly", "Smell the gas", "Look at its colour", "Weigh the jar by hand"], e: "All three are colourless and odourless; the flame test shows the oxygen." },
      { a: 0, q: "Why can we not tell the three gases apart by looking?", o: ["They are all colourless", "They are all black", "The glass is not clear", "They are liquids"], e: "So we need a test." },
      { a: 0, q: "A jar is half oxygen and half nitrogen. Compared with ordinary air, a candle flame in it is…", o: ["stronger", "weaker", "exactly the same", "out at once"], e: "50% oxygen is more than 21%." },
      { q: "The gas that helps burning is the same gas we breathe in to live.", t: true, e: "Oxygen." },
      { a: 0, q: "Which statement is wrong?", o: ["Nitrogen helps burning", "Oxygen helps burning", "Carbon dioxide does not help burning", "Air is a mixture of gases"], e: "Nitrogen does not help burning." },
      { a: 0, q: "Nitrogen and oxygen together make up about…", o: ["99% of the air", "50% of the air", "78% of the air", "21% of the air"], e: "78 + 21 = 99." },
      { a: 0, q: "Two identical candles are in two identical closed jars: one with ordinary air, one with oxygen. Which goes out first?", o: ["The one in ordinary air", "The one in oxygen", "Both together", "Neither"], e: "The jar of air contains less oxygen." },
      { a: 0, q: "If a burning room is filled with carbon dioxide, the fire…", o: ["goes out", "grows", "is not affected", "only changes colour"], e: "The flame gets no oxygen." },
      { q: "Oxygen makes up about 78% of the air.", t: false, e: "That is nitrogen; oxygen is about 21%." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Oxygen helps burning; nitrogen and carbon dioxide do not", "All gases in air help burning", "Nitrogen helps burning because it is the most", "Air is one gas"], e: "This is the role of oxygen." }
    ]}
  ]
});
