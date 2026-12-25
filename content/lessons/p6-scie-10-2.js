registerLesson({
  id: "p6-scie-10-2",
  lang: "en",
  title: "What Is Left After Evaporation",
  intro: "We put a shiny piece of aluminium in the acid, it gave off bubbles… and vanished! Where did it go? If we evaporate the liquid, will the shiny piece come back? Let's find out.",
  sections: [
    {
      icon: "🔁", h: "First, let's remember",
      html: `<p>We learned that when <b>salt water</b> is heated, the water evaporates and <b>the salt remains</b> as a solid. So the salt was only hiding.</p>
      <p>But what about when the solution resulting from the reaction of a metal (such as aluminium) with dilute hydrochloric acid is evaporated?</p>
      <ul>
        <li>The original metal <b>does not remain</b> at the bottom of the dish.</li>
        <li>A <b>white solid</b> appears as a dry powder.</li>
      </ul>
      <p>This proves that the aluminium <b>did not disappear</b>; it <b>reacted</b> with hydrochloric acid to form a <b>new substance</b>.</p>`
    },
    {
      icon: "🧪", h: "Activity: invisible changes in metals",
      html: `<p><b>Materials and tools:</b> a gas stove, wire gauze, an evaporating dish, a test tube rack, a pipette, dilute hydrochloric acid, safety goggles, a piece of aluminium.</p>
      ${chainSVG([
        { t: "Shiny aluminium", s: "+ dilute acid", c: "#e3e7ec" },
        { t: "Reacts completely", s: "bubbles, then a solution", c: "#fff5d6" },
        { t: "Evaporation", s: "over low heat", c: "#fde2e4" },
        { t: "White powder", s: "a new substance", c: "#f3f1f7" }
      ], true, "Shiny aluminium is put in dilute acid and reacts completely; the solution is evaporated; a dry white powder, a new substance, remains")}
      <ul>
        <li>Put a piece of aluminium in dilute hydrochloric acid and leave it until it has <b>completely reacted</b>.</li>
        <li>Use a pipette to transfer the resulting solution into the evaporating dish.</li>
        <li>Heat the solution gently over low heat using a gas stove and wire gauze.</li>
        <li>Stop heating when a small amount of solution remains, and allow the remaining part to evaporate.</li>
      </ul>
      <p><b>Observation:</b> a <b>dry white solid powder</b> remains after evaporation instead of the original shiny aluminium metal.</p>
      <ul>
        <li>Transfer the white powder to a test tube containing dilute hydrochloric acid.</li>
      </ul>
      <p><b>Observation:</b> the white powder <b>did not react</b> with dilute hydrochloric acid, and <b>no gas bubbles</b> are observed.</p>
      <div class="tip">⚠️ Safety: do not bring your face close to the evaporating dish or inhale any fumes directly. To avoid burns, do not touch heated equipment or materials until they have completely cooled, and do not touch the remaining solid directly with your hands.</div>`
    },
    {
      icon: "✅", h: "Conclusion",
      html: `<p>When a metal reacts with an acid, it changes into a <b>new substance with different properties</b>.</p>
      <div class="table-wrap"><table>
        <tr><th>Original metal (aluminium)</th><th>Remaining powder</th></tr>
        <tr><td>Shiny</td><td>White, not shiny</td></tr>
        <tr><td>Reacts with hydrochloric acid and produces gas bubbles</td><td>Does not react with hydrochloric acid, and has properties different from those of the original metal</td></tr>
      </table></div>`
    },
    {
      icon: "♻️", h: "Matter does not disappear",
      html: `<p>A metal may change into another form during a chemical reaction, but it <b>does not disappear</b>. Understanding these transformations helps us <b>reuse materials</b>: modern industries and <b>recycling</b> rely on this knowledge to conserve the Earth's resources and reduce waste.</p>`
    }
  ],
  terms: [
    { t: "Evaporation", d: "Heating a solution until its water changes into vapour." },
    { t: "Original metal", d: "The metal before the reaction, such as shiny aluminium." },
    { t: "White powder", d: "The dry solid that remains after evaporating the solution from the reaction." },
    { t: "New substance", d: "A substance formed by a reaction, with properties different from the original." },
    { t: "Properties", d: "Features of a substance such as colour, shine and reaction with acid." },
    { t: "Recycling", d: "Transforming old materials into new products." }
  ],
  levels: [
    { name: "Remembering salt water", questions: [
      { a: 0, q: "What remains when salt water is heated until the water evaporates?", o: ["The salt, as a solid", "Nothing", "Water", "A gas"], e: "From the last chapter." },
      { a: 0, q: "Heating salt water gives…", o: ["solid salt and water vapour", "only salt", "only vapour", "an acid"], e: "The water evaporates and the salt remains." },
      { a: 0, q: "The salt that remains after evaporation is…", o: ["the same salt we dissolved", "a completely new substance", "aluminium", "an acid"], e: "It did not change." },
      { q: "Dissolving salt in water turns it into a new substance.", t: false, e: "It stays salt and comes back on evaporation." },
      { a: 0, q: "What do we call heating a solution until the water changes into vapour?", o: ["Evaporation", "Freezing", "Filtering", "Dissolving"], e: "From the last chapter." },
      { a: 0, q: "If we dissolve sugar in water and then evaporate the water, ____ comes back.", o: ["sugar", "salt", "aluminium", "nothing"], e: "Dissolving does not change the substance." },
      { q: "Dissolving and reacting are the same thing.", t: false, e: "In dissolving the substance stays the same; in a reaction a new substance forms." },
      { a: 0, q: "The question this lesson investigates is:", o: ["What remains when we evaporate a solution made by a metal reacting with an acid?", "How do we dissolve sugar?", "What colour is iodine?", "How do plants breathe?"], e: "The subject of the lesson." },
      { a: 0, q: "The water in salt water changes on heating into…", o: ["water vapour", "salt", "ice", "an acid"], e: "Evaporation." },
      { q: "After evaporating salt water, the salt remains as a solid in the dish.", t: true, e: "A reminder." }
    ]},
    { name: "Where did the aluminium go?", questions: [
      { a: 0, q: "What happens to a piece of aluminium left in dilute hydrochloric acid to the end?", o: ["It reacts completely and can no longer be seen", "It stays the same", "It grows", "It turns into gold"], e: "It reacts with the acid." },
      { a: 0, q: "Did the aluminium disappear from existence?", o: ["No, it reacted and formed a new substance", "Yes, completely", "It evaporated into the air", "It turned into water"], e: "It did not disappear." },
      { a: 0, q: "When the resulting solution is evaporated, does the original metal remain at the bottom of the dish?", o: ["No", "Yes, shiny again", "Half of it", "A bigger piece"], e: "The original metal does not remain." },
      { a: 0, q: "What appears in the dish after evaporation?", o: ["A white solid as a dry powder", "A shiny piece of aluminium", "Nothing", "Table salt"], e: "A white powder." },
      { a: 0, q: "What does the white powder prove?", o: ["The aluminium did not disappear; it reacted to form a new substance", "The aluminium disappeared", "The acid is water", "The dish is dirty"], e: "A conclusion." },
      { q: "When evaporated, the original shiny metal comes back.", t: false, e: "A different powder remains." },
      { a: 0, q: "What do you think happened to the metal that reacted with an aqueous solution?", o: ["It reacted with the aqueous solution and changed into something with different properties", "It is just hiding and remains as a metal", "It evaporated", "It froze"], e: "From the school book." },
      { q: "The aluminium in the acid 'dissolved' exactly like sugar in water.", t: false, e: "Sugar comes back on evaporation; the aluminium changed into a new substance." },
      { a: 0, q: "When aluminium reacts with hydrochloric acid and the solution is evaporated, ____ is formed at the bottom of the container.", o: ["a dry white powder", "a blue solid substance", "a shiny metal", "gas bubbles"], e: "Choose the correct answer." },
      { q: "The powder left after evaporation is a different substance from the metal.", t: true, e: "The correct statement." }
    ]},
    { name: "Materials and tools", questions: [
      { a: 0, q: "In which container do we evaporate the solution?", o: ["An evaporating dish", "A closed tube", "A bag", "A jar"], e: "It can take the heat." },
      { a: 0, q: "What is the source of heat?", o: ["A gas stove", "The Sun", "A lamp", "The fridge"], e: "A gentle flame." },
      { a: 0, q: "What is placed between the stove and the evaporating dish?", o: ["Wire gauze", "Paper", "Cloth", "Plastic"], e: "It spreads the heat." },
      { a: 0, q: "What do we use to transfer the solution to the dish?", o: ["A pipette", "A hand", "Forceps", "The mouth"], e: "A tool for moving liquids." },
      { a: 0, q: "Which metal do we use in the activity?", o: ["Aluminium", "Gold", "Silver", "Copper"], e: "A piece of aluminium." },
      { a: 0, q: "Which acid do we use?", o: ["Dilute hydrochloric acid", "Lemon juice", "Vinegar", "Limewater"], e: "As in the last lesson." },
      { q: "We wear safety goggles in this activity.", t: true, e: "There is an acid and heating." },
      { a: 0, q: "Which of these is NOT a tool of the activity?", o: ["Litmus paper", "An evaporating dish", "Wire gauze", "A pipette"], e: "It is not in the list for this activity." },
      { a: 0, q: "Where do we put the test tube in which we test the powder?", o: ["In a test tube rack", "On the stove", "In the dish", "In a pocket"], e: "To hold it steady." },
      { a: 0, q: "The activity is called 'Invisible changes in metals' because…", o: ["the metal changes into a new substance without us seeing the change directly", "the metal is transparent", "there is no acid", "the experiment is in the dark"], e: "We find out by evaporation." }
    ]},
    { name: "Steps of the activity", questions: [
      { a: 0, q: "What is the first step?", o: ["Put a piece of aluminium in dilute hydrochloric acid and leave it until it has completely reacted", "Heat the empty dish", "Transfer the powder", "Turn off the flame"], e: "The beginning." },
      { a: 0, q: "How long do we leave the aluminium in the acid?", o: ["Until it has completely reacted", "One second", "Until it grows", "Until it freezes"], e: "A complete reaction." },
      { a: 0, q: "What do we transfer into the evaporating dish?", o: ["The resulting solution", "A new piece of aluminium", "Pure water", "Salt"], e: "The second step." },
      { a: 0, q: "How do we heat the solution?", o: ["Gently over low heat", "On the highest flame", "With no flame", "In the sun"], e: "Gentle heating." },
      { a: 0, q: "When do we stop heating?", o: ["When a small amount of solution remains", "After the dish burns", "Before we begin", "After a whole day"], e: "Then we let the rest evaporate." },
      { a: 0, q: "What is the last thing you should do for safety in the experiment of evaporating an aqueous solution?", o: ["Turn off the heat while a little liquid is still left", "Keep heating on high heat until it is completely dry", "Smell it closely", "Touch the dish"], e: "From the school book." },
      { a: 0, q: "What do we do with the white powder afterwards?", o: ["Transfer it to a test tube containing dilute hydrochloric acid", "Eat it", "Throw it away at once", "Heat it until it burns"], e: "To test its properties." },
      { a: 0, q: "What is the correct order?", o: ["Complete reaction, transfer to the dish, gentle heating, stop with a little left, test the powder with acid", "Heating, reaction, test, transfer", "Test, heating, transfer, reaction", "Transfer, test, reaction, heating"], e: "The steps of the activity." },
      { q: "We keep heating on high heat until it is completely dry.", t: false, e: "We stop heating while a little liquid remains." },
      { a: 0, q: "Why do we test the powder with acid again?", o: ["To find out whether it has the same properties as the original aluminium", "To clean it", "To colour it", "No reason"], e: "Comparing properties." }
    ]},
    { name: "Observation", questions: [
      { a: 0, q: "What remains in the dish after evaporation?", o: ["A dry white solid powder", "A shiny piece of aluminium", "Nothing", "A red liquid"], e: "An observation of the activity." },
      { a: 0, q: "What form is the remaining substance in?", o: ["A powder", "A shiny piece", "A liquid", "A gas"], e: "A dry powder." },
      { a: 0, q: "What colour is the remaining substance?", o: ["White", "Blue", "Shiny black", "Golden"], e: "White." },
      { a: 0, q: "Is the remaining substance shiny like aluminium?", o: ["No", "Yes", "Even shinier", "Transparent"], e: "It is not shiny." },
      { a: 0, q: "What happens when the white powder is put in dilute hydrochloric acid?", o: ["It does not react and no gas bubbles are observed", "It reacts and produces bubbles like the original metal", "It explodes", "It turns blue"], e: "An observation of the activity." },
      { a: 0, q: "What happens when you pour dilute hydrochloric acid again on the powder remaining after evaporation?", o: ["No bubbles are produced", "It explodes", "It reacts and produces bubbles just like the original metal", "It catches fire"], e: "From the school book." },
      { q: "Gas bubbles appear when the white powder is put in the acid.", t: false, e: "None appear." },
      { a: 0, q: "What is left when you heat the dilute hydrochloric acid in which aluminium was reacted in an evaporating dish?", o: ["A white solid that is not a metal", "The original shiny aluminium", "Nothing is left", "Only water"], e: "From the school book." },
      { a: 0, q: "If we put the white powder that resulted from the evaporation in the acid again, it…", o: ["will not react", "will react", "will shine", "will evaporate"], e: "Choose from the brackets." },
      { q: "A dry white powder remains instead of the original shiny aluminium.", t: true, e: "An observation of the activity." }
    ]},
    { name: "Conclusion", questions: [
      { a: 0, q: "What is the conclusion of the activity?", o: ["When a metal reacts with an acid, it changes into a new substance with different properties", "The metal hides and then comes back", "The acid turns into a metal", "Nothing happens"], e: "The conclusion of the activity." },
      { a: 0, q: "When a metal reacts with an acid, the metal…", o: ["changes into a new substance", "evaporates", "freezes", "stays the same"], e: "Choose from the brackets." },
      { a: 0, q: "Is the powder left after evaporating the dilute hydrochloric acid in which aluminium was reacted the same as the original aluminium?", o: ["No, it is a different substance", "Yes, it is the same", "It is only ground aluminium", "It is table salt"], e: "From the school book." },
      { a: 0, q: "What is the evidence that the powder is a new substance?", o: ["Its properties are different: it is not shiny and does not react with the acid", "Its weight", "Its place in the dish", "The name of the experiment"], e: "Different properties." },
      { q: "The metal is just changing its shape, and its properties have not changed.", t: false, e: "It changed into a substance with different properties." },
      { q: "The metal changed into a substance with different properties.", t: true, e: "The correct statement." },
      { a: 0, q: "Which statement is correct about the experiment after dissolving the metal?", o: ["The powder left after evaporation is a different substance from the metal", "When evaporated, the original shiny metal comes back", "Nothing ever remains", "The acid remains as a solid"], e: "From the school book." },
      { q: "The aluminium did not disappear, but it reacted to form a new substance with different properties.", t: true, e: "From the chapter summary." },
      { a: 0, q: "'Different properties' means, for example, a difference in…", o: ["shine and reaction with acid", "the pupil's name", "the size of the dish", "the kind of stove"], e: "Features of the substance." },
      { a: 0, q: "The change that happened to the aluminium is…", o: ["a chemical change that produced a new substance", "ordinary dissolving like sugar", "freezing", "only melting"], e: "A reaction." }
    ]},
    { name: "Before and after", questions: [
      { a: 0, q: "The original metal with hydrochloric acid…", o: ["reacts and produces gas bubbles", "does not react", "freezes", "turns blue"], e: "From the table." },
      { a: 0, q: "The remaining powder with hydrochloric acid…", o: ["does not react", "reacts and produces bubbles", "catches fire", "explodes"], e: "From the table." },
      { a: 0, q: "Which one is shiny?", o: ["The original aluminium", "The white powder", "Both", "Neither"], e: "The metal is shiny." },
      { a: 0, q: "Which one produces bubbles with the acid?", o: ["The original aluminium", "The white powder", "Both", "Neither"], e: "Only the metal." },
      { q: "The remaining powder has the same properties as the original metal.", t: false, e: "Its properties are different." },
      { a: 0, q: "'Does not react with hydrochloric acid, and has properties different from those of the original metal' describes the…", o: ["remaining powder", "aluminium", "iron", "shiny gold"], e: "From the table." },
      { a: 0, q: "'Reacts with hydrochloric acid and produces gas bubbles' describes the…", o: ["original metal", "remaining powder", "water", "table salt"], e: "From the table." },
      { a: 0, q: "The two substances behaving differently with the acid proves that they are…", o: ["two different substances", "one substance", "both aluminium", "both table salt"], e: "Scientific evidence." },
      { a: 0, q: "Which features did we use to tell the two substances apart?", o: ["Reaction with acid and shine", "Taste", "Smelling closely", "Sound"], e: "Properties that are safe to observe." },
      { q: "The original metal and the remaining powder differ in appearance and in their reaction with acid.", t: true, e: "A summary of the table." }
    ]},
    { name: "Dissolving or reacting?", questions: [
      { a: 0, q: "Salt in water, then evaporation: the salt comes back. This is…", o: ["dissolving", "a reaction", "burning", "digestion"], e: "The substance did not change." },
      { a: 0, q: "Aluminium in acid, then evaporation: a different white powder appears. This is…", o: ["a reaction", "ordinary dissolving", "freezing", "condensation"], e: "A new substance was formed." },
      { a: 0, q: "How do we tell dissolving from reacting in these two examples?", o: ["By evaporating the solution and seeing what remains", "By the colour of the dish", "By the size of the tube", "By the time of the experiment"], e: "Evaporation reveals it." },
      { a: 0, q: "In dissolving, the dissolved substance…", o: ["stays the same and can be recovered", "changes into a new substance", "disappears from existence", "always becomes a gas"], e: "Like salt and sugar." },
      { a: 0, q: "After a metal has reacted with an acid, evaporating the solution…", o: ["does not bring the metal back; a new substance remains", "brings the metal back unchanged", "leaves the metal shiny at the bottom", "makes the metal float"], e: "A chemical change." },
      { a: 0, q: "Gas bubbles appearing while aluminium is in the acid are a sign of…", o: ["a reaction", "ordinary dissolving", "evaporation", "freezing"], e: "A new gas is formed." },
      { q: "Sugar in water and aluminium in acid are identical cases.", t: false, e: "The first is dissolving; the second is a reaction." },
      { a: 0, q: "Which pair is correct?", o: ["(Salt + water: dissolving) and (aluminium + acid: reaction)", "(Salt + water: reaction) and (aluminium + acid: dissolving)", "Both are dissolving", "Nothing happens in either"], e: "Telling the two cases apart." },
      { a: 0, q: "Evaporating salt water gives salt; evaporating the solution of aluminium and acid gives…", o: ["a white powder that is not aluminium", "shiny aluminium", "table salt", "never anything"], e: "A comparison." },
      { q: "Evaporation is a useful tool for finding out what is inside a solution.", t: true, e: "From Chapters 9 and 10." }
    ]},
    { name: "Safety and recycling", questions: [
      { q: "It is fine to bring your face close to the evaporating dish and inhale the fumes.", t: false, e: "This is forbidden." },
      { a: 0, q: "When do we touch heated equipment?", o: ["After it has completely cooled", "At once", "During heating", "It does not matter"], e: "To avoid burns." },
      { a: 0, q: "Do we touch the remaining solid in the dish directly with our hands?", o: ["No", "Yes", "Yes, and taste it", "Yes, and rub it in the eye"], e: "The safety caution." },
      { a: 0, q: "Why do we not bring our faces close to the evaporating dish?", o: ["So we do not inhale fumes or get hurt", "So the dish does not cool", "So we do not see the experiment", "No reason"], e: "Safety." },
      { a: 0, q: "A metal may change into another form during a chemical reaction, but it…", o: ["does not disappear", "disappears completely", "becomes air", "becomes water"], e: "From the enrichment corner." },
      { a: 0, q: "What is recycling?", o: ["Transforming old materials into new products", "Throwing materials into the Nile", "Burning materials", "Burying materials"], e: "Its definition." },
      { a: 0, q: "Recycling helps to…", o: ["conserve the Earth's resources and reduce waste", "make more waste", "waste metals", "pollute water"], e: "Its benefit." },
      { q: "Old metal items are useless waste.", t: false, e: "They can be recycled." },
      { a: 0, q: "Evaporating water from a solution to separate a dissolved solid is used in some industries to obtain…", o: ["highly pure materials", "more water", "bubbles", "acid"], e: "From the enrichment corner." },
      { q: "Understanding how materials change helps us use resources more effectively.", t: true, e: "A more sustainable future." }
    ]},
    { name: "Whole-course challenge", questions: [
      { a: 0, q: "What property does an aqueous solution have that turns blue litmus paper red?", o: ["Acidic", "Neutral", "Alkaline", "Salty"], e: "From Chapter 9." },
      { a: 0, q: "When red litmus paper turns blue, what property can you tell the aqueous solution has?", o: ["Alkaline", "Acidic", "Neutral", "Distilled"], e: "From Chapter 9." },
      { a: 0, q: "What is the gas dissolved in carbonated water?", o: ["Carbon dioxide", "Oxygen", "Ammonia", "Nitrogen"], e: "From Chapter 9." },
      { a: 0, q: "Which detector fits? Starch: ____ ; carbon dioxide: ____ ; type of solution: ____.", o: ["iodine / limewater / litmus paper", "limewater / iodine / ethanol", "litmus paper / iodine / limewater", "ethanol / litmus paper / iodine"], e: "The detectors of the course." },
      { a: 0, q: "Which gas helps burning, is needed for breathing, and is produced by plants?", o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], e: "From Chapters 1, 2 and 5." },
      { a: 0, q: "Which gas is produced by burning and breathing, and taken in by plants in photosynthesis?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Ammonia"], e: "A link between the chapters." },
      { a: 0, q: "What increases the surface area for absorption in the small intestine?", o: ["Villi", "Stomata", "Alveoli", "Veins"], e: "From Chapter 3." },
      { a: 0, q: "What is the order of any food chain?", o: ["Plant, herbivore, carnivore", "Carnivore, plant, herbivore", "Herbivore, plant, carnivore", "Carnivore, herbivore, plant"], e: "From Chapters 7 and 8." },
      { q: "Water travels in a plant from the roots to the stems and then the leaves, and the excess leaves by transpiration.", t: true, e: "From Chapter 6." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["A metal that reacts with an acid changes into a new substance with different properties, and we find this out by evaporation", "The metal comes back unchanged after evaporation", "The acid turns into a metal", "Nothing remains after evaporation"], e: "What is left after evaporation." }
    ]}
  ]
});
