registerLesson({
  id: "p6-scie-9-2",
  lang: "en",
  title: "What Is Dissolved in Solutions",
  intro: "Where did the sugar that dissolved in the cup go? Did it vanish, or is it hiding? Today we heat the solutions and see what stays in the dish… and what escapes!",
  sections: [
    {
      icon: "🕵️", h: "Only an apparent disappearance",
      html: `<p>After a sugar water solution is formed, the disappearance of the sugar is <b>only apparent, not real</b>. The sugar is still present in the water, and the solution tastes sweet.</p>`
    },
    {
      icon: "♨️", h: "Separating the dissolved substance by evaporation",
      html: `<p>The dissolved substance can be separated from the solution by <b>evaporating</b> the solution: it is heated until the water changes from a liquid into vapour that rises into the air.</p>
      <p>The result after evaporation differs according to the type of the dissolved substance:</p>
      <div class="diagram">
        <svg viewBox="0 0 520 190" role="img" aria-label="An evaporating dish with a solid left when the dissolved substance is solid, and an empty dish when the dissolved substance is a gas">
          <g stroke="#6f6787" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M40 60c0 60 40 80 90 80s90-20 90-80z" fill="#ffffff"/>
            <path d="M300 60c0 60 40 80 90 80s90-20 90-80z" fill="#ffffff"/>
          </g>
          <path d="M80 128c16-10 30-12 50-12s34 2 50 12c-16 8-34 10-50 10s-34-2-50-10z" fill="#d9d5e0"/>
          <g fill="none" stroke="#9a94ab" stroke-width="4" stroke-linecap="round">
            <path d="M100 44c-8-10 8-16 0-28M130 44c-8-10 8-16 0-28M160 44c-8-10 8-16 0-28"/>
            <path d="M360 44c-8-10 8-16 0-28M390 44c-8-10 8-16 0-28M420 44c-8-10 8-16 0-28"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="130" y="164" font-size="15">Dissolved substance is solid</text>
            <text x="130" y="184" font-size="13">a solid remains in the dish</text>
            <text x="390" y="164" font-size="15">Dissolved substance is gas</text>
            <text x="390" y="184" font-size="13">the dish becomes empty</text>
          </g>
        </svg>
      </div>
      <div class="table-wrap"><table>
        <tr><th>If the dissolved substance is solid</th><th>If the dissolved substance is gas</th></tr>
        <tr><td>Such as: table salt, sodium carbonate, sugar</td><td>Such as: carbon dioxide gas, hydrogen chloride gas, ammonia gas</td></tr>
        <tr><td>The dissolved substance remains at the bottom of the dish after the water evaporates</td><td>The dish becomes empty after evaporation, because the dissolved substance escapes into the air with the water vapour</td></tr>
      </table></div>
      <div class="tip">💡 Take care: <b>carbonated water</b> (sparkling water or soda water) is formed by dissolving carbon dioxide gas in water. <b>Hydrochloric acid</b> is formed by dissolving hydrogen chloride gas in water. <b>Ammonia solution</b> has a pungent smell, and it is formed by dissolving ammonia gas in water.</div>`
    },
    {
      icon: "🧪", h: "Activity: effect of evaporation on some solutions",
      html: `<p><b>Solutions:</b> salt water, carbonated water, dilute hydrochloric acid, baking soda solution, dilute ammonia solution. <b>Tools:</b> an evaporating dish, wire gauze, a portable gas stove, a pipette, safety goggles.</p>
      <ul>
        <li>Use a pipette to transfer the salt water from the test tube into the evaporating dish.</li>
        <li>Heat the solution <b>gently over low heat</b> with the portable gas stove, using wire gauze, until the water begins to evaporate.</li>
        <li><b>Turn off the flame while a little liquid is still left</b>, and let the remaining heat dry it.</li>
        <li>Repeat the previous steps with the other solutions.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Solution</th><th>Salt water</th><th>Carbonated water</th><th>Dilute hydrochloric acid</th><th>Baking soda solution</th><th>Dilute ammonia solution</th></tr>
        <tr><td><b>What remains in the dish</b></td><td>A solid substance</td><td>Nothing</td><td>Nothing</td><td>A solid substance</td><td>Nothing</td></tr>
      </table></div>
      <p><b>Conclusion:</b> when the dissolved substance in the solution is <b>solid</b>, a solid substance will remain in the dish after complete evaporation of water. When the dissolved substance is <b>gas</b>, nothing will remain in the dish.</p>
      <div class="tip">⚠️ Safety: do not bring your face close to the evaporating dish to smell it or breathe it directly. When smelling, use your hand to push the smell toward you. To avoid burns, do not touch heated objects until they cool down completely, and wear safety goggles.</div>`
    }
  ],
  terms: [
    { t: "Dissolved substance", d: "The substance that dissolves in water to form the solution." },
    { t: "Evaporation", d: "Heating the solution until the water changes into vapour." },
    { t: "Evaporating dish", d: "A dish in which a solution is heated to evaporate the water." },
    { t: "Carbonated water", d: "Water with carbon dioxide gas dissolved in it." },
    { t: "Hydrochloric acid", d: "Water with hydrogen chloride gas dissolved in it." },
    { t: "Ammonia solution", d: "Water with ammonia gas dissolved in it; it has a pungent smell." }
  ],
  levels: [
    { name: "An apparent disappearance", questions: [
      { a: 0, q: "The disappearance of sugar in a sugar water solution is…", o: ["only apparent, not real", "completely real", "caused by evaporation", "caused by freezing"], e: "The sugar is still there." },
      { a: 0, q: "What shows that the sugar is still present in the solution?", o: ["The solution tastes sweet", "The solution is red", "The solution boils", "The solution is very heavy"], e: "The sweet taste." },
      { q: "Sugar disappears from existence when it dissolves in water.", t: false, e: "It only appears to disappear." },
      { a: 0, q: "Why can we not see the sugar after it dissolves?", o: ["It has spread through the water in very tiny parts", "It evaporated", "It burned", "It turned into water"], e: "It dissolved." },
      { a: 0, q: "Where is the sugar after it dissolves?", o: ["Spread through the water", "In the air", "At the bottom as clear grains", "Outside the cup"], e: "It is still in the solution." },
      { a: 0, q: "The substance that dissolves in water to form the solution is called the…", o: ["dissolved substance", "detector", "vapour", "sediment"], e: "The dissolved substance." },
      { a: 0, q: "In salt water, the dissolved substance is the…", o: ["salt", "water", "air", "cup"], e: "Salt dissolved in water." },
      { q: "The dissolved substance is still in the solution even if we cannot see it.", t: true, e: "The idea of the lesson." },
      { a: 0, q: "In the lab, we check that a dissolved substance is present by…", o: ["evaporating the solution", "tasting the solution", "smelling it closely", "shaking it"], e: "We never taste lab substances." },
      { a: 0, q: "The mass of a cup of water after a spoon of sugar dissolves in it…", o: ["increases by the mass of the sugar", "does not change", "decreases", "becomes zero"], e: "The sugar is still there." }
    ]},
    { name: "Separating by evaporation", questions: [
      { a: 0, q: "How can the dissolved substance be separated from the solution?", o: ["By evaporating the solution", "By stirring it", "By cooling it a little", "By adding water"], e: "Evaporation." },
      { a: 0, q: "What happens to the water when the solution is heated?", o: ["It changes from a liquid into vapour that rises into the air", "It turns into ice", "It turns into salt", "Nothing"], e: "Evaporation." },
      { a: 0, q: "The result after evaporation differs according to…", o: ["the type of the dissolved substance", "the colour of the dish", "the size of the stove", "the name of the solution"], e: "Solid or gas." },
      { a: 0, q: "Evaporation is water changing from…", o: ["liquid into vapour", "vapour into liquid", "liquid into solid", "solid into liquid"], e: "The definition of evaporation." },
      { a: 0, q: "The water vapour produced by heating…", o: ["rises into the air", "sinks to the bottom of the dish", "turns into salt", "catches fire"], e: "It leaves the dish." },
      { q: "Salt can be separated from salt water by evaporation.", t: true, e: "The salt stays in the dish." },
      { a: 0, q: "During evaporation, what changes into vapour first?", o: ["The water", "The salt", "The dish", "The gauze"], e: "The water evaporates." },
      { a: 0, q: "Evaporation needs…", o: ["heat", "cold", "darkness", "salt"], e: "We heat the solution." },
      { q: "We separate the dissolved substance from a solution only by strong cooling.", t: false, e: "By evaporation." },
      { a: 0, q: "From daily life: salt is obtained from sea water in salt pans by…", o: ["the water evaporating in the heat of the Sun", "adding sugar", "cooling", "only filtering"], e: "The same idea." }
    ]},
    { name: "The dissolved substance is solid", questions: [
      { a: 0, q: "What remains in the dish after evaporation if the dissolved substance is solid?", o: ["The dissolved solid substance", "Nothing", "Only water", "A gas"], e: "It remains at the bottom." },
      { a: 0, q: "Which of these is a solid dissolved substance?", o: ["Table salt", "Carbon dioxide", "Ammonia", "Hydrogen chloride"], e: "A solid." },
      { a: 0, q: "Which group are all solid dissolved substances?", o: ["Table salt, sodium carbonate, sugar", "Carbon dioxide, ammonia", "Hydrogen chloride, ammonia", "Water, air"], e: "Examples from the lesson." },
      { a: 0, q: "What happens when evaporating salt water?", o: ["A white solid (salt) remains in the dish", "Nothing remains", "Water remains", "A gas remains"], e: "What happens when." },
      { a: 0, q: "What is the white solid left at the bottom of the dish when salt water is evaporated?", o: ["Salt", "Sugar", "Ice", "Sand"], e: "From the school book." },
      { a: 0, q: "When heating baking soda solution until completely evaporation of water…", o: ["a solid substance will remain in the dish", "a liquid substance will remain in the dish", "a gas substance will remain in the dish", "nothing will remain in the dish"], e: "The dissolved substance is solid." },
      { a: 0, q: "When sugar water is evaporated we expect ____ to remain.", o: ["sugar", "nothing", "salt", "a gas"], e: "Sugar is a solid." },
      { q: "A solid dissolved substance escapes with the water vapour.", t: false, e: "It remains in the dish." },
      { a: 0, q: "Where does the solid remain after evaporation?", o: ["At the bottom of the dish", "In the air", "On the gauze", "In the pipette"], e: "The bottom of the evaporating dish." },
      { q: "Salt water and baking soda solution both leave a solid substance after evaporation.", t: true, e: "The result of the activity." }
    ]},
    { name: "The dissolved substance is gas", questions: [
      { a: 0, q: "What remains in the dish after evaporation if the dissolved substance is a gas?", o: ["Nothing", "A solid substance", "Salt", "Sugar"], e: "The dish is empty." },
      { a: 0, q: "Why does the dish become empty if the dissolved substance is a gas?", o: ["The dissolved substance escapes into the air with the water vapour", "The dish has a hole", "The substance dissolves in the dish", "There is too little heat"], e: "Give a reason." },
      { a: 0, q: "Which of these is a gas dissolved substance?", o: ["Carbon dioxide", "Table salt", "Sugar", "Sodium carbonate"], e: "A gas." },
      { a: 0, q: "Which group are all gas dissolved substances?", o: ["Carbon dioxide, hydrogen chloride, ammonia", "Salt, sugar", "Sodium carbonate, salt", "Sugar, ammonia"], e: "Examples from the lesson." },
      { a: 0, q: "Why will nothing remain in the evaporating dish after heating carbonated water until completely evaporation of water?", o: ["The dissolved substance is a gas (carbon dioxide) that escapes into the air", "The dissolved substance is salt", "The dish is cold", "Water does not evaporate"], e: "Give a reason." },
      { a: 0, q: "Why is nothing left at the bottom of the dish when dilute hydrochloric acid was evaporated?", o: ["Because what was dissolved escaped as a gas", "Because nothing was dissolved in it", "Because it melted from the heat", "Because the dish absorbed it"], e: "Choose the reason." },
      { a: 0, q: "When separating the components of dilute ammonia solution by evaporating the solution, ____ will remain in the dish at the end.", o: ["nothing", "a solid substance", "salt", "sugar"], e: "Complete the sentence." },
      { a: 0, q: "Which of the following solutions evaporates completely when heated in an evaporating dish?", o: ["Dilute hydrochloric acid", "Salt water", "Baking soda solution", "Sugar solution"], e: "Its dissolved substance is a gas." },
      { a: 0, q: "Which of the following solutions leaves nothing behind when evaporated?", o: ["Dilute ammonia solution", "Sugar water", "Salt water", "Baking soda solution"], e: "Its dissolved substance is a gas." },
      { q: "A dissolved gas remains at the bottom of the dish after evaporation.", t: false, e: "It escapes with the vapour." }
    ]},
    { name: "Three solutions made from gases", questions: [
      { a: 0, q: "How is carbonated water formed?", o: ["By dissolving carbon dioxide gas in water", "By dissolving salt in water", "By dissolving sugar in water", "By heating water"], e: "Water + carbon dioxide." },
      { a: 0, q: "What is dissolved in carbonated water?", o: ["Carbon dioxide", "Oxygen", "Salt", "Ammonia"], e: "From the school book." },
      { a: 0, q: "How is hydrochloric acid formed?", o: ["By dissolving hydrogen chloride gas in water", "By dissolving salt", "By dissolving ammonia", "By dissolving sugar"], e: "Water + hydrogen chloride." },
      { a: 0, q: "How is ammonia solution formed?", o: ["By dissolving ammonia gas in water", "By dissolving carbon dioxide", "By dissolving salt", "By dissolving soap"], e: "Water + ammonia gas." },
      { a: 0, q: "Which solution has a pungent smell?", o: ["Ammonia solution", "Salt water", "Sugar water", "Distilled water"], e: "A strong smell." },
      { a: 0, q: "Sparkling water is formed when ____ dissolves in water.", o: ["carbon dioxide", "salt", "sugar", "only oxygen"], e: "Complete the sentence." },
      { a: 0, q: "The bubbles that leave a fizzy drink when it is opened are…", o: ["carbon dioxide gas", "oxygen", "ammonia", "nitrogen"], e: "The dissolved gas escapes." },
      { q: "Hydrochloric acid has a solid dissolved in it.", t: false, e: "A gas is dissolved in it." },
      { a: 0, q: "The three solutions (carbonated water, hydrochloric acid, ammonia solution) share that their dissolved substance is…", o: ["a gas", "a solid", "a coloured liquid", "salt"], e: "Dissolved gases." },
      { q: "A gas can dissolve in water and form a solution.", t: true, e: "Like carbonated water." }
    ]},
    { name: "Materials and tools", questions: [
      { a: 0, q: "In which container do we heat the solution to evaporate it?", o: ["An evaporating dish", "A closed tube", "A plastic bag", "A jar with a lid"], e: "An open dish." },
      { a: 0, q: "What do we use to transfer the solution from the test tube to the dish?", o: ["A pipette", "A hand", "The mouth", "Forceps"], e: "A tool for moving liquids." },
      { a: 0, q: "What is the source of heat in the activity?", o: ["A portable gas stove", "The Sun", "A torch", "The fridge"], e: "A gentle flame." },
      { a: 0, q: "What is the evaporating dish placed on over the stove?", o: ["Wire gauze", "Paper", "Cloth", "Plastic"], e: "It spreads the heat." },
      { a: 0, q: "What do we wear to protect the eyes?", o: ["Safety goggles", "A hat", "A wool glove", "Nothing"], e: "A safety rule." },
      { a: 0, q: "How many solutions do we test in the activity?", o: ["Five", "Two", "One", "Ten"], e: "The same solutions as the last lesson." },
      { a: 0, q: "Which of these is NOT a tool of the activity?", o: ["Aluminium foil", "An evaporating dish", "A pipette", "Wire gauze"], e: "It is not needed here." },
      { a: 0, q: "A pipette is used to…", o: ["transfer a small amount of liquid", "measure temperature", "stir food", "light the stove"], e: "Its job." },
      { q: "We heat the solution in a plastic cup.", t: false, e: "In an evaporating dish that can take the heat." },
      { q: "The five solutions are the same ones we grouped with litmus paper in the last lesson.", t: true, e: "Salt water, carbonated water, hydrochloric acid, baking soda solution, ammonia solution." }
    ]},
    { name: "Steps of the activity", questions: [
      { a: 0, q: "What is the first step?", o: ["Use a pipette to transfer the salt water into the evaporating dish", "Turn off the flame", "Smell the dish", "Wash the stove"], e: "The beginning." },
      { a: 0, q: "How do we heat the solution?", o: ["Gently over low heat", "On the highest flame", "With no flame", "In the oven"], e: "Gentle heating." },
      { a: 0, q: "When do we turn off the flame?", o: ["While a little liquid is still left", "After the bottom of the dish burns", "Before the solution warms", "An hour after it dries"], e: "Before it is completely dry." },
      { a: 0, q: "What dries the little liquid left after the flame is turned off?", o: ["The remaining heat", "A fan", "Ice", "Extra water"], e: "The heat of the dish." },
      { a: 0, q: "What should you be careful of in the experiment to evaporate a solution?", o: ["Turn off the heat when there is only a little solution", "Keep heating on high heat until the bottom of the evaporating dish burns", "When smelling, breathe it in directly near the evaporating dish", "Touch the hot dish"], e: "Choose the correct answer." },
      { q: "We keep heating on high heat until the bottom of the dish burns.", t: false, e: "A wrong and dangerous action." },
      { a: 0, q: "What do we do after finishing the salt water?", o: ["Repeat the previous steps with the other solutions", "End the experiment", "Mix all the solutions", "Throw away the dish"], e: "The fourth step." },
      { a: 0, q: "What is the correct order?", o: ["Transfer with a pipette, heat gently, turn off the flame with a little liquid left, repeat", "Heat, transfer, repeat, turn off", "Turn off, heat, transfer, repeat", "Repeat, turn off, transfer, heat"], e: "The steps of the activity." },
      { a: 0, q: "Why do we turn off the flame before the dish is completely dry?", o: ["So the substance does not burn and the dish is not damaged", "Only to save gas", "Because water does not evaporate", "No reason"], e: "Safety and accuracy." },
      { q: "We heat each solution in a clean dish.", t: true, e: "So the results do not mix." }
    ]},
    { name: "Observation and conclusion", questions: [
      { a: 0, q: "What remained in the dish after evaporating salt water?", o: ["A solid substance", "Nothing", "Water", "A gas"], e: "The salt." },
      { a: 0, q: "What remained after evaporating carbonated water?", o: ["Nothing", "A solid substance", "Salt", "Sugar"], e: "The dissolved substance is a gas." },
      { a: 0, q: "What remained after evaporating dilute hydrochloric acid?", o: ["Nothing", "A solid substance", "Salt", "Ash"], e: "The dissolved substance is a gas." },
      { a: 0, q: "What remained after evaporating baking soda solution?", o: ["A solid substance", "Nothing", "Water", "A gas"], e: "The dissolved substance is solid." },
      { a: 0, q: "What remained after evaporating dilute ammonia solution?", o: ["Nothing", "A solid substance", "Salt", "Sugar"], e: "The dissolved substance is a gas." },
      { a: 0, q: "How many of the five solutions left a solid substance?", o: ["Two", "Five", "One", "None"], e: "Salt water and baking soda solution." },
      { a: 0, q: "How many of the five solutions left nothing?", o: ["Three", "One", "Five", "Two"], e: "Carbonated water, hydrochloric acid and ammonia solution." },
      { a: 0, q: "What is the conclusion?", o: ["A solid dissolved substance remains in the dish; with a dissolved gas nothing remains", "All solutions leave a solid", "No solution leaves anything", "Water does not evaporate"], e: "The conclusion of the activity." },
      { a: 0, q: "If a solid substance remains after evaporation, the dissolved substance was…", o: ["solid", "a gas", "water", "air"], e: "A rule." },
      { q: "If nothing remains after evaporation, the dissolved substance was a gas.", t: true, e: "A rule." }
    ]},
    { name: "Safety", questions: [
      { a: 0, q: "How do we smell a substance safely in the lab?", o: ["Use a hand to push the smell toward the nose", "Bring the nose right up to the dish", "Breathe deeply over the dish", "Taste it"], e: "A safe method." },
      { q: "We bring our face close to the evaporating dish to smell the vapour directly.", t: false, e: "This is forbidden." },
      { a: 0, q: "When do we touch objects that have been heated?", o: ["After they cool down completely", "As soon as the flame is off", "During heating", "At any time"], e: "To avoid burns." },
      { a: 0, q: "Why do we not touch heated objects?", o: ["To avoid burns", "Because they are dirty", "Because they are heavy", "Because they break"], e: "Safety." },
      { q: "We wear safety goggles in the evaporation experiment.", t: true, e: "To protect the eyes." },
      { a: 0, q: "Who lights the gas stove?", o: ["The teacher or an adult", "Any pupil", "The youngest pupil", "It does not matter"], e: "For safety." },
      { a: 0, q: "Ammonia solution has a pungent smell, so we…", o: ["ventilate the room and do not breathe it in directly", "smell it deeply", "taste it", "close the windows"], e: "Ventilation." },
      { a: 0, q: "Long hair near the stove should be…", o: ["tied back", "left loose", "wet with alcohol", "it does not matter"], e: "Away from the flame." },
      { a: 0, q: "Which action is correct?", o: ["Turning off the flame while a little liquid is left", "Leaving the flame on and walking away", "Touching the dish at once", "Smelling directly"], e: "The safe action." },
      { q: "It is safe to taste what remains in the evaporating dish.", t: false, e: "Never taste lab substances." }
    ]},
    { name: "Chapter 9 challenge", questions: [
      { a: 0, q: "Cross out the odd one: carbonated water, sugar water, hydrochloric acid, ammonia solution.", o: ["Sugar water", "Carbonated water", "Hydrochloric acid", "Ammonia solution"], e: "Its dissolved substance is solid; the others are gases." },
      { a: 0, q: "Cross out the odd one: ammonia solution, baking soda solution, salt water, sugar water.", o: ["Ammonia solution", "Baking soda solution", "Salt water", "Sugar water"], e: "Its dissolved substance is a gas; the others are solids." },
      { a: 0, q: "An unknown solution turns blue litmus paper red and leaves nothing after evaporation. It could be…", o: ["carbonated water", "salt water", "soapy water", "baking soda solution"], e: "Acidic, with a dissolved gas." },
      { a: 0, q: "An unknown solution turns red litmus paper blue and leaves a solid after evaporation. It could be…", o: ["baking soda solution", "ammonia solution", "carbonated water", "salt water"], e: "Alkaline, with a dissolved solid." },
      { a: 0, q: "An unknown solution changes neither paper and leaves a white solid. It could be…", o: ["salt water", "carbonated water", "hydrochloric acid", "ammonia solution"], e: "Neutral, with a dissolved solid." },
      { a: 0, q: "An alkaline solution leaves nothing after evaporation. It could be…", o: ["dilute ammonia solution", "baking soda solution", "salt water", "vinegar"], e: "Alkaline, with a dissolved gas." },
      { a: 0, q: "Two tests help us identify a solution: litmus paper and…", o: ["evaporation", "tasting", "smelling closely", "shaking"], e: "Each test gives one piece of information." },
      { q: "All acidic solutions leave a solid after evaporation.", t: false, e: "Carbonated water and hydrochloric acid leave nothing." },
      { q: "Whether a solution is acidic or alkaline does not tell us whether its dissolved substance is a solid or a gas.", t: true, e: "They are two different properties." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["The dissolved substance is still in the solution; evaporation separates it: a solid remains and a gas escapes", "The dissolved substance vanishes for ever", "All solutions leave salt", "Evaporation separates nothing"], e: "What is dissolved in solutions." }
    ]}
  ]
});
