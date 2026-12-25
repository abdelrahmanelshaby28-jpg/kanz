registerLesson({
  id: "p6-scie-9-1",
  lang: "en",
  title: "Grouping Solutions",
  intro: "Five test tubes in front of you, all clear liquids that look exactly like water… but each has a different character! And we have a small paper that reveals the secret by its colour.",
  sections: [
    {
      icon: "🥄", h: "How to make a solution",
      html: `<p>When we add some sugar to a beaker of pure water and stir well for a few seconds, the sugar spreads and disappears completely, so it cannot be seen with the naked eye. The new mixture is called a <b>sugar water solution</b>.</p>
      <p>A <b>solution</b> is a type of mixture that is formed by dissolving a substance completely in another substance.</p>`
    },
    {
      icon: "🗂️", h: "Three groups",
      html: `<p>Solutions may look alike, but they differ in their properties. They can be divided into three main groups:</p>
      <div class="table-wrap"><table>
        <tr><th>Acidic solutions</th><th>Neutral solutions</th><th>Alkaline solutions</th></tr>
        <tr><td>Lemon juice, vinegar, hydrochloric acid, carbonated water (sparkling water or soda water)</td><td>Salt water, sugar water, distilled water</td><td>Soapy water, limewater, baking soda solution, ammonia solution</td></tr>
      </table></div>`
    },
    {
      icon: "🧻", h: "Litmus paper",
      html: `<p><b>Litmus paper</b> is a tool used to determine if a solution is acidic, alkaline or neutral. It comes in two main colours: <b>red</b> and <b>blue</b>.</p>
      <div class="diagram">
        <svg viewBox="0 0 520 200" role="img" aria-label="Litmus paper: in an acidic solution blue paper turns red, in a neutral solution no colour changes, in an alkaline solution red paper turns blue">
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle" font-size="16">
            <rect x="10" y="8" width="156" height="184" rx="16" fill="#fff5f5" stroke="#e5484d" stroke-width="3"/>
            <text x="88" y="34">Acidic</text>
            <rect x="44" y="48" width="26" height="92" rx="5" fill="#e5484d"/><rect x="106" y="48" width="26" height="92" rx="5" fill="#e5484d"/>
            <text x="88" y="164" font-size="13">blue paper turns red</text><text x="88" y="182" font-size="13">red paper: no change</text>
            <rect x="182" y="8" width="156" height="184" rx="16" fill="#f7f7fb" stroke="#6f6787" stroke-width="3"/>
            <text x="260" y="34">Neutral</text>
            <rect x="216" y="48" width="26" height="92" rx="5" fill="#3b82f6"/><rect x="278" y="48" width="26" height="92" rx="5" fill="#e5484d"/>
            <text x="260" y="164" font-size="13">blue paper: no change</text><text x="260" y="182" font-size="13">red paper: no change</text>
            <rect x="354" y="8" width="156" height="184" rx="16" fill="#f1f6ff" stroke="#3b82f6" stroke-width="3"/>
            <text x="432" y="34">Alkaline</text>
            <rect x="388" y="48" width="26" height="92" rx="5" fill="#3b82f6"/><rect x="450" y="48" width="26" height="92" rx="5" fill="#3b82f6"/>
            <text x="432" y="164" font-size="13">blue paper: no change</text><text x="432" y="182" font-size="13">red paper turns blue</text>
          </g>
        </svg>
      </div>
      <div class="table-wrap"><table>
        <tr><th></th><th>Acidic solution</th><th>Neutral solution</th><th>Alkaline solution</th></tr>
        <tr><td><b>Blue litmus paper</b></td><td>Turns red</td><td>No colour change</td><td>No colour change</td></tr>
        <tr><td><b>Red litmus paper</b></td><td>No colour change</td><td>No colour change</td><td>Turns blue</td></tr>
      </table></div>
      <div class="tip">💡 A memory trick: <b>A</b>cid turns blue paper <b>r</b>ed (A-R), and a<b>l</b>kali turns red paper b<b>l</b>ue.</div>`
    },
    {
      icon: "🧪", h: "Activity: grouping five solutions",
      html: `<p><b>Solutions:</b> salt water, carbonated water, dilute hydrochloric acid, baking soda solution, dilute ammonia solution. <b>Tools:</b> litmus paper, a glass rod, safety goggles.</p>
      <ul>
        <li>Ventilate the room well and wear safety goggles.</li>
        <li>Place five groups of litmus paper on a table; each group has one red litmus paper and one blue litmus paper.</li>
        <li>Use a glass rod to add one drop of the first solution onto both litmus papers of one group. Repeat with the other solutions.</li>
        <li><b>Important:</b> when changing the solution, wash the glass rod with water in a beaker and dry it each time.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Solution</th><th>Observation</th><th>Conclusion</th></tr>
        <tr><td>Baking soda solution, dilute ammonia solution</td><td>The red litmus paper turns blue; the blue paper does not change</td><td>Alkaline solutions</td></tr>
        <tr><td>Salt water</td><td>The colour of both papers does not change</td><td>Neutral solution</td></tr>
        <tr><td>Dilute hydrochloric acid, carbonated water</td><td>The blue litmus paper turns red; the red paper does not change</td><td>Acidic solutions</td></tr>
      </table></div>`
    }
  ],
  terms: [
    { t: "Solution", d: "A mixture formed by dissolving a substance completely in another substance." },
    { t: "Acidic solution", d: "Turns blue litmus paper red." },
    { t: "Alkaline solution", d: "Turns red litmus paper blue." },
    { t: "Neutral solution", d: "Does not change the colour of either litmus paper." },
    { t: "Litmus paper", d: "A tool used to determine if a solution is acidic, alkaline or neutral." },
    { t: "Glass rod", d: "A tool for moving one drop of solution." }
  ],
  levels: [
    { name: "What is a solution?", questions: [
      { a: 0, q: "What is a solution?", o: ["A type of mixture formed by dissolving a substance completely in another substance", "Only a solid", "Only a gas", "Always pure water with nothing added"], e: "The definition of a solution." },
      { a: 0, q: "What happens to sugar when it is stirred well in water?", o: ["It spreads and disappears, so it cannot be seen with the naked eye", "It floats on top", "It turns into salt", "It freezes"], e: "It dissolves." },
      { a: 0, q: "What is the mixture formed by dissolving sugar in water called?", o: ["Sugar water solution", "Distilled water", "An acid", "An alkali"], e: "A solution." },
      { a: 0, q: "A solution is a type of…", o: ["mixture", "pure gas", "metal", "rock"], e: "A mixture." },
      { q: "Clear liquids that look like water are all pure water.", t: false, e: "They may be different solutions." },
      { a: 0, q: "How are the liquid solutions in the lesson formed?", o: ["By dissolving a substance in water", "By freezing water", "By burning the substance", "By evaporating water"], e: "Dissolving in water." },
      { q: "When sugar dissolves in water, its grains can still be seen with the eye.", t: false, e: "They disappear." },
      { a: 0, q: "Which of these is a solution?", o: ["Salt water", "Sand and gravel", "Iron nails", "A piece of wood"], e: "Salt dissolved in water." },
      { a: 0, q: "We stir the sugar in the water so that…", o: ["it dissolves faster", "it evaporates", "it freezes", "it changes colour"], e: "Stirring helps dissolving." },
      { q: "Solutions may look alike, but they differ in their properties.", t: true, e: "So we group them." }
    ]},
    { name: "The three groups", questions: [
      { a: 0, q: "Into how many main groups can solutions be divided?", o: ["Three", "Two", "Five", "Ten"], e: "Acidic, neutral and alkaline." },
      { a: 0, q: "What are the three groups?", o: ["Acidic, neutral and alkaline", "Solid, liquid and gas", "Sweet, salty and bitter", "Hot, cold and warm"], e: "Grouping solutions." },
      { a: 0, q: "Lemon juice is a(n) ____ solution.", o: ["acidic", "alkaline", "neutral", "solid"], e: "An acid." },
      { a: 0, q: "Soapy water is a(n) ____ solution.", o: ["alkaline", "acidic", "neutral", "gas"], e: "An alkali." },
      { a: 0, q: "Distilled water is…", o: ["neutral", "acidic", "alkaline", "salty"], e: "Neutral." },
      { q: "All clear solutions have the same properties.", t: false, e: "They differ in their properties." },
      { a: 0, q: "According to the type of solutions, vinegar is considered an ____ solution, while limewater is considered an ____ solution.", o: ["acidic / alkaline", "alkaline / acidic", "neutral / acidic", "alkaline / neutral"], e: "Complete the sentence." },
      { a: 0, q: "Which grouping is correct?", o: ["Lemon: acidic; sugar water: neutral; soapy water: alkaline", "Lemon: alkaline; sugar water: acidic; soapy water: neutral", "Lemon: neutral; sugar water: alkaline; soapy water: acidic", "All are neutral"], e: "One example of each group." },
      { a: 0, q: "Solutions are grouped according to…", o: ["their properties (acidic, neutral, alkaline)", "the colour of the tube", "the size of the cup", "the pupil's name"], e: "Their properties." },
      { q: "There are three kinds of solution according to their effect on litmus paper.", t: true, e: "Acidic, neutral and alkaline." }
    ]},
    { name: "Acidic solutions", questions: [
      { a: 0, q: "Which of these is an acidic solution?", o: ["Vinegar", "Soapy water", "Salt water", "Limewater"], e: "Vinegar is acidic." },
      { a: 0, q: "Which group are all acidic solutions?", o: ["Lemon juice, vinegar, hydrochloric acid, carbonated water", "Salt water, sugar water, distilled water", "Soapy water, limewater, ammonia solution", "Salt water, vinegar, soapy water"], e: "Examples from the lesson." },
      { a: 0, q: "Carbonated water (soda water) is a(n) ____ solution.", o: ["acidic", "alkaline", "neutral", "solid"], e: "An acid." },
      { a: 0, q: "Dilute hydrochloric acid is a(n) ____ solution.", o: ["acidic", "alkaline", "neutral", "salty"], e: "Its name tells us." },
      { a: 0, q: "What does an acidic solution do to blue litmus paper?", o: ["It turns it red", "No change", "It turns it green", "It dissolves it"], e: "The sign of an acid." },
      { a: 0, q: "What does an acidic solution do to red litmus paper?", o: ["No colour change", "It turns it blue", "It turns it yellow", "It burns it"], e: "It stays red." },
      { a: 0, q: "Which of the following solutions turns the blue litmus paper into red?", o: ["Lemon juice", "Soapy water", "Salt water", "Limewater"], e: "An acid." },
      { a: 0, q: "What type of solution turns blue litmus paper red?", o: ["Acidic", "Alkaline", "Neutral", "Distilled"], e: "From the school book." },
      { q: "An acidic solution turns red litmus paper blue.", t: false, e: "An alkaline solution does that." },
      { a: 0, q: "The sharp taste of lemon and vinegar shows that they are…", o: ["acidic", "alkaline", "neutral", "salty"], e: "Acids taste sour (never taste lab substances)." }
    ]},
    { name: "Neutral solutions", questions: [
      { a: 0, q: "Which of these is a neutral solution?", o: ["Salt water", "Vinegar", "Soapy water", "Carbonated water"], e: "Neutral." },
      { a: 0, q: "Which group are all neutral?", o: ["Salt water, sugar water, distilled water", "Vinegar, lemon, soda water", "Limewater, ammonia, soapy water", "Vinegar, salt water, ammonia"], e: "Examples from the lesson." },
      { a: 0, q: "What does a neutral solution do to the two litmus papers?", o: ["It does not change the colour of either", "It turns blue paper red", "It turns red paper blue", "It changes both"], e: "No change." },
      { a: 0, q: "Among the solutions that do not change the colour of both red and blue litmus paper are…", o: ["salt water and sugar water", "salt water and soapy water", "sugar water and vinegar", "lemon juice and baking soda solution"], e: "Two neutral solutions." },
      { a: 0, q: "Why do the colours of both red and blue litmus paper not change when they are placed in sugar water?", o: ["Because it is a neutral solution", "Because it is acidic", "Because it is alkaline", "Because the paper is damaged"], e: "Give a reason." },
      { q: "A neutral solution changes the colour of both litmus papers.", t: false, e: "It changes neither." },
      { a: 0, q: "'The acidic solution does not affect the colour of both red and blue litmus paper.' Correct the underlined word.", o: ["neutral", "alkaline", "salty", "sparkling"], e: "The neutral solution has no effect." },
      { a: 0, q: "What are some neutral solutions? Answer with one example.", o: ["Sugar water", "Vinegar", "Limewater", "Lemon juice"], e: "From the school book." },
      { a: 0, q: "Salt water in the activity…", o: ["did not change the colour of either paper", "turned blue paper red", "turned red paper blue", "dissolved the papers"], e: "It is neutral." },
      { q: "Distilled water is a neutral solution.", t: true, e: "One of the lesson's examples." }
    ]},
    { name: "Alkaline solutions", questions: [
      { a: 0, q: "Which of these is an alkaline solution?", o: ["Soapy water", "Vinegar", "Sugar water", "Lemon juice"], e: "An alkali." },
      { a: 0, q: "Which group are all alkaline?", o: ["Soapy water, limewater, baking soda solution, ammonia solution", "Vinegar, lemon, soda water", "Salt water, sugar water", "Vinegar, limewater, salt water"], e: "Examples from the lesson." },
      { a: 0, q: "What does an alkaline solution do to red litmus paper?", o: ["It turns it blue", "No change", "It turns it green", "It burns it"], e: "The sign of an alkali." },
      { a: 0, q: "What does an alkaline solution do to blue litmus paper?", o: ["No colour change", "It turns it red", "It turns it yellow", "It dissolves it"], e: "It stays blue." },
      { a: 0, q: "Soapy water turned red litmus paper blue. What kind of solution is soapy water?", o: ["Alkaline", "Acidic", "Neutral", "Distilled"], e: "From the school book." },
      { a: 0, q: "What happens when red litmus paper is placed in ammonia solution?", o: ["It turns blue", "It stays red", "It turns green", "It disappears"], e: "Ammonia is alkaline." },
      { a: 0, q: "What happens when red and blue litmus paper are put in a cup of baking soda solution?", o: ["The red paper turns blue, while the blue paper does not change", "The blue paper turns red", "Neither changes", "Both change"], e: "An alkaline solution." },
      { q: "Limewater is an alkaline solution.", t: true, e: "One of the lesson's examples." },
      { q: "An alkaline solution turns red litmus paper a darker red.", t: false, e: "It turns it blue." },
      { a: 0, q: "Dilute ammonia solution in the activity was…", o: ["alkaline", "acidic", "neutral", "salty"], e: "It turned red paper blue." }
    ]},
    { name: "Litmus paper", questions: [
      { a: 0, q: "What is litmus paper?", o: ["A tool used to determine if a solution is acidic, alkaline or neutral", "Writing paper", "Paper for drying hands", "Aluminium foil"], e: "Its definition." },
      { a: 0, q: "How many main colours does litmus paper come in?", o: ["Two: red and blue", "Four", "One", "Seven"], e: "Red and blue." },
      { q: "Litmus paper comes in four main colours.", t: false, e: "Only two." },
      { a: 0, q: "The tool that is used to determine if a solution is acidic, alkaline or neutral is called…", o: ["litmus paper", "iodine solution", "limewater", "a gas detector tube"], e: "Complete the sentence." },
      { a: 0, q: "The colour of litmus paper changes according to…", o: ["the type of solution placed on it", "the room temperature", "the size of the paper", "the time of day"], e: "That is how the detector works." },
      { a: 0, q: "Which is the correct combination for the litmus paper reaction?", o: ["An alkaline solution turns red litmus paper blue", "An acidic solution turns red litmus paper blue", "A neutral solution changes the colour of both litmus papers", "An alkaline solution turns blue paper red"], e: "Choose the correct answer." },
      { a: 0, q: "Iodine detects starch, limewater detects carbon dioxide, and the kind of solution is found with…", o: ["litmus paper", "ethanol", "water", "aluminium foil"], e: "Each thing has its detector." },
      { a: 0, q: "We use two papers (red and blue) with each solution so that…", o: ["we can tell acidic, alkaline and neutral apart", "the experiment looks nice", "it costs more", "no reason"], e: "One paper alone cannot tell all three apart." },
      { a: 0, q: "A blue paper stays blue in a solution. The solution is…", o: ["alkaline or neutral (we need the red paper to decide)", "certainly acidic", "certainly alkaline", "certainly neutral"], e: "That is why we use both papers." },
      { q: "Litmus paper changes colour in every solution.", t: false, e: "It does not change in a neutral solution." }
    ]},
    { name: "Steps of the activity", questions: [
      { a: 0, q: "How many solutions do we test in the activity?", o: ["Five", "Two", "Three", "Ten"], e: "Five test tubes." },
      { a: 0, q: "What do we use to move a drop of solution onto the litmus paper?", o: ["A glass rod", "A finger", "A tablespoon", "The tongue"], e: "A safe tool." },
      { a: 0, q: "What do we do with the glass rod before using another solution?", o: ["Wash it with water and dry it", "Leave it as it is", "Heat it in a flame", "Throw it away"], e: "So the solutions do not mix." },
      { a: 0, q: "Why do we wash the glass rod each time?", o: ["So one solution does not mix with another and spoil the result", "To cool it", "To make it shine", "To make it heavier"], e: "For an accurate experiment." },
      { q: "During the experiment to determine the type of different solutions, we must wash the glass rod every time when using another solution.", t: true, e: "Correct." },
      { a: 0, q: "What must we make sure of before doing the activity?", o: ["Ventilate the room well and wear safety goggles", "Close the windows", "Switch off the lights", "Take off the goggles"], e: "The safety caution." },
      { a: 0, q: "Each group of litmus paper consists of…", o: ["one red litmus paper and one blue litmus paper", "two red papers", "two blue papers", "one paper"], e: "One of each colour." },
      { a: 0, q: "How many groups of litmus paper do we prepare?", o: ["Five", "One", "Two", "Twenty"], e: "A group for each solution." },
      { q: "We put a large amount of solution on the paper.", t: false, e: "One drop is enough." },
      { q: "It is fine to taste the solutions to find their type.", t: false, e: "Never taste lab substances." }
    ]},
    { name: "Results of the activity", questions: [
      { a: 0, q: "Which two solutions in the activity were alkaline?", o: ["Baking soda solution and dilute ammonia solution", "Salt water and carbonated water", "Hydrochloric acid and carbonated water", "Salt water and ammonia"], e: "They turned red paper blue." },
      { a: 0, q: "Which two solutions in the activity were acidic?", o: ["Dilute hydrochloric acid and carbonated water", "Salt water and ammonia", "Baking soda and ammonia", "Salt water and baking soda"], e: "They turned blue paper red." },
      { a: 0, q: "Which solution in the activity was neutral?", o: ["Salt water", "Carbonated water", "Ammonia", "Hydrochloric acid"], e: "It changed neither paper." },
      { a: 0, q: "With carbonated water, the blue litmus paper…", o: ["turned red", "did not change", "turned green", "disappeared"], e: "It is acidic." },
      { a: 0, q: "With hydrochloric acid, the red litmus paper…", o: ["did not change colour", "turned blue", "turned yellow", "dissolved"], e: "An acid does not change red paper." },
      { a: 0, q: "With baking soda solution, the red litmus paper…", o: ["turned blue", "did not change", "turned green", "burned"], e: "It is alkaline." },
      { q: "Salt water turned blue litmus paper red.", t: false, e: "It changed neither paper." },
      { a: 0, q: "Of the five solutions, how many were acidic, alkaline and neutral?", o: ["2 acidic, 2 alkaline, 1 neutral", "1 acidic, 1 alkaline, 3 neutral", "3 acidic, 1 alkaline, 1 neutral", "5 neutral"], e: "The results of the activity." },
      { q: "Dilute ammonia solution and baking soda solution are alkaline solutions.", t: true, e: "The conclusion of the activity." },
      { a: 0, q: "How did we conclude that a solution is acidic?", o: ["The blue litmus paper turned red", "The red litmus paper turned blue", "Nothing changed", "A smell appeared"], e: "The rule for grouping." }
    ]},
    { name: "In our life", questions: [
      { a: 0, q: "Lemon juice is a(n) ____ substance used in cooking.", o: ["acidic", "alkaline", "neutral", "solid"], e: "From daily life." },
      { a: 0, q: "Soap is a(n) ____ substance used for cleaning.", o: ["alkaline", "acidic", "neutral", "gas"], e: "From daily life." },
      { a: 0, q: "A white alkaline powder that ancient Egyptians used in mummification is called…", o: ["natron", "only rock salt", "sugar", "flour"], e: "From the enrichment corner." },
      { a: 0, q: "Why was natron used in mummification?", o: ["It had a powerful ability to absorb water and dry bodies", "For its smell", "For its colour", "For its taste"], e: "It helped preserve mummies." },
      { a: 0, q: "Why do farmers test the soil?", o: ["To know if it is acidic or alkaline and adjust it for the crop", "To colour it", "To heat it", "For fun"], e: "Healthy soil for growing crops." },
      { a: 0, q: "Why is wastewater from factories tested before it reaches the Nile?", o: ["To make sure it is not too acidic or too alkaline", "To colour it", "To cool it", "To sweeten it"], e: "To protect fish and birds." },
      { q: "Natron is an acidic substance.", t: false, e: "It is alkaline." },
      { q: "We use acids and alkalines in our daily lives.", t: true, e: "Such as lemon and soap." },
      { a: 0, q: "Where was natron found?", o: ["In salty desert lakes", "On snowy mountain tops", "In forests", "On the bed of the Nile"], e: "From the enrichment corner." },
      { a: 0, q: "What helps scientists identify the properties of solutions to protect the environment?", o: ["The change in the colour of litmus paper", "The weight of the water", "The colour of the tube", "The size of the cup"], e: "The detector." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "An unknown solution: red paper stays red, blue paper stays blue. The solution is…", o: ["neutral", "acidic", "alkaline", "impossible to know"], e: "No change in either." },
      { a: 0, q: "An unknown solution: red paper stays red, blue paper turns red. The solution is…", o: ["acidic", "alkaline", "neutral", "distilled"], e: "It turned blue paper red." },
      { a: 0, q: "An unknown solution: red paper turns blue, blue paper stays blue. The solution is…", o: ["alkaline", "acidic", "neutral", "salty"], e: "It turned red paper blue." },
      { a: 0, q: "Three clear tubes hold vinegar, sugar water and soapy water. How can we tell them apart safely?", o: ["With red and blue litmus paper", "By tasting", "By smelling closely", "By looking"], e: "Acidic, neutral, alkaline." },
      { q: "An acidic solution and an alkaline solution each change the colour of one of the papers.", t: true, e: "Each changes a different paper." },
      { a: 0, q: "Which statement is wrong?", o: ["Limewater is an acidic solution", "Vinegar is an acidic solution", "Sugar water is neutral", "Ammonia is alkaline"], e: "Limewater is alkaline." },
      { a: 0, q: "A pupil did not wash the glass rod between vinegar and salt water, and the blue paper turned red with the salt water. Why?", o: ["Remains of the acidic vinegar on the rod", "Salt water is acidic", "The paper is damaged", "The room is hot"], e: "Why washing the rod matters." },
      { a: 0, q: "Cross out the odd one: vinegar, lemon juice, carbonated water, soapy water.", o: ["Soapy water", "Vinegar", "Lemon juice", "Carbonated water"], e: "It is alkaline; the others are acidic." },
      { a: 0, q: "Which pair of solutions leaves both litmus papers unchanged?", o: ["Salt water and sugar water", "Vinegar and sugar water", "Salt water and soapy water", "Lemon juice and baking soda solution"], e: "Both are neutral." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Solutions are acidic, neutral or alkaline, and we tell them apart with litmus paper", "All solutions are neutral", "Solutions are identified by tasting", "Litmus paper has one colour"], e: "Grouping solutions." }
    ]}
  ]
});
