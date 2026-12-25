registerLesson({
  id: "p6-scie-5-1",
  lang: "en",
  title: "Sunlight and Starch",
  intro: "A plant never goes to the supermarket or orders a delivery… it cooks its own food! The kitchen is the leaf, and the cooker is the Sun.",
  sections: [
    {
      icon: "🌿", h: "Photosynthesis",
      html: `<p><b>Photosynthesis</b> is a process in which green plants use <b>light</b> to make food inside their leaves.</p>
      <p>If sunlight is blocked from some leaves of a green plant for a few days, these leaves will not grow as well as leaves exposed to light, because they will not make their food.</p>`
    },
    {
      icon: "📥", h: "What does the plant need, and what does it produce?",
      html: `<div class="table-wrap"><table>
        <tr><th>It needs</th><th>Where from?</th></tr>
        <tr><td><b>Light</b></td><td>Absorbed from the Sun by the plant's leaves</td></tr>
        <tr><td><b>Water</b></td><td>Absorbed from the soil by the plant's roots</td></tr>
        <tr><td><b>Carbon dioxide gas</b></td><td>Enters the plant's leaves from the air</td></tr>
      </table></div>
      ${chainSVG([
        { t: "Sunlight", s: "+ water + CO₂", c: "#fff0c2" },
        { t: "Green leaf", s: "photosynthesis", c: "#b7e4c7" },
        { t: "Sugar + oxygen", s: "sugar stored as starch", c: "#fde2e4" }
      ], true, "Sunlight, water and carbon dioxide enter the green leaf, which produces sugar stored as starch, and oxygen")}
      <p>During photosynthesis the plant produces:</p>
      <ul>
        <li><b>Sugar:</b> stored inside the plant's leaves as <b>starch</b>, which the plant needs to grow.</li>
        <li><b>Oxygen:</b> released to the air from the leaves.</li>
      </ul>`
    },
    {
      icon: "🧪", h: "Activity: is sunlight needed to form starch?",
      html: `<p><b>Remember:</b> iodine solution is brown; with starch it changes to <b>dark blue</b>.</p>
      <ul>
        <li><b>On the day before the experiment:</b> cover one leaf of the plant with aluminium foil, to prevent sunlight from reaching it.</li>
        <li><b>On the day of the experiment:</b> take the covered leaf and another leaf from the same plant that was exposed to sunlight.</li>
        <li>Put each leaf in a beaker of hot water at about 80°C for a few minutes, <b>to make the leaf soft</b>.</li>
        <li>Transfer each leaf to a beaker of <b>ethanol</b> and place it in a hot-water bath, <b>to make the green colour disappear from the leaf</b>.</li>
        <li>Wash the two leaves with warm water, <b>to remove the remains of ethanol and make the leaf soft</b>.</li>
        <li>Spread the two leaves in glass dishes, add drops of dilute iodine solution and compare.</li>
      </ul>
      <div class="tip">⚠️ Ethanol is highly flammable, so do not heat it directly over an open flame. Do not touch hot water directly, to avoid getting burned.</div>`
    },
    {
      icon: "👀", h: "Observation and conclusion",
      html: `<div class="table-wrap"><table>
        <tr><th>Leaf</th><th>Colour of iodine</th><th>Meaning</th></tr>
        <tr><td>Exposed to light</td><td>Turns dark blue</td><td>It contains starch</td></tr>
        <tr><td>Not exposed to light</td><td>Remains brown or yellow</td><td>It has no starch</td></tr>
      </table></div>
      <p><b>Conclusion:</b> sugar produced by photosynthesis in the leaves is stored as starch, which turns iodine dark blue in the leaf exposed to light.</p>
      <div class="tip">💡 Why cover the leaf from the day before? So that starch stored earlier is used up, and any starch found afterwards was formed because of light during the experiment.<br>Why remove the green colour? Because it may hide the colour of the iodine test; without it the change is clear.</div>`
    }
  ],
  terms: [
    { t: "Photosynthesis", d: "Green plants using light to make food inside their leaves." },
    { t: "Starch", d: "The form in which sugar is stored in the plant's leaves." },
    { t: "Iodine solution", d: "A liquid chemical used to detect starch; brown turns dark blue." },
    { t: "Ethanol", d: "A liquid that removes the green colour from a leaf; highly flammable." },
    { t: "Water bath", d: "A container of hot water used to heat another beaker safely." },
    { t: "Aluminium foil", d: "Used to block light from a leaf." }
  ],
  levels: [
    { name: "What is photosynthesis?", questions: [
      { a: 0, q: "What is photosynthesis?", o: ["A process in which green plants use light to make food inside their leaves", "Plants breathing at night", "Only absorbing water from the soil", "Leaves falling"], e: "The definition of photosynthesis." },
      { a: 0, q: "Where does the plant make its food?", o: ["In the leaves", "In the roots", "In the soil", "Only in the flower"], e: "The leaf is the plant's kitchen." },
      { a: 0, q: "Which living organism carries out photosynthesis?", o: ["A green plant", "A cat", "A fish", "A human"], e: "Green plants make their own food." },
      { q: "A green plant makes its own food.", t: true, e: "By photosynthesis." },
      { a: 0, q: "What happens to leaves from which sunlight is blocked for a few days?", o: ["They do not grow well because they do not make their food", "They grow faster", "They become greener", "Nothing happens"], e: "Light is needed for photosynthesis." },
      { q: "Photosynthesis happens in complete darkness.", t: false, e: "It needs light." },
      { a: 0, q: "Why do plant leaves need sunlight?", o: ["To make their food by photosynthesis", "To cool down", "To absorb water", "To turn red"], e: "Give a reason." },
      { a: 0, q: "What is the natural source of light that plants use?", o: ["The Sun", "The Moon", "Fire", "Only lamps"], e: "Sunlight." },
      { q: "Humans make their food by photosynthesis like plants.", t: false, e: "Humans eat ready-made food." },
      { a: 0, q: "The word 'photo' in photosynthesis tells us the process needs…", o: ["light", "darkness", "sound", "only heat"], e: "Light is essential." }
    ]},
    { name: "What does the plant need?", questions: [
      { a: 0, q: "Which three things are needed for photosynthesis?", o: ["Light, water and carbon dioxide gas", "Oxygen, sugar and starch", "Soil, air and darkness", "Water, salt and oxygen"], e: "The needs of the process." },
      { a: 0, q: "Where does the plant get light from?", o: ["Absorbed from the Sun by the leaves", "Absorbed from the soil by the roots", "From water", "From the air"], e: "Leaves receive the light." },
      { a: 0, q: "Where does the plant get water from?", o: ["Absorbed from the soil by the roots", "Absorbed from the Sun by the leaves", "From carbon dioxide", "From starch"], e: "The function of roots." },
      { a: 0, q: "Where does the plant get carbon dioxide from?", o: ["It enters the leaves from the air", "Absorbed from the soil by the roots", "From the Sun", "From water"], e: "Through the leaves." },
      { a: 0, q: "Which part of the plant absorbs water?", o: ["The roots", "The flowers", "The fruits", "The seeds"], e: "From the soil." },
      { a: 0, q: "____ is (are) needed for green plants to make the photosynthesis process.", o: ["Sunlight, carbon dioxide gas and water", "Sunlight only", "Carbon dioxide gas only", "Water only"], e: "All three together." },
      { a: 0, q: "Which gas does the plant need to make its food?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], e: "It takes it from the air." },
      { q: "Water reaches the leaves after the roots absorb it.", t: true, e: "It travels inside the plant." },
      { a: 0, q: "If a plant is not watered for a long time, photosynthesis…", o: ["is affected by the lack of water", "increases", "is not affected", "turns into breathing"], e: "Water is one of its needs." },
      { a: 0, q: "Which of these is NOT needed for photosynthesis?", o: ["Oxygen", "Light", "Water", "Carbon dioxide"], e: "Oxygen is produced, not needed." }
    ]},
    { name: "What does the plant produce?", questions: [
      { a: 0, q: "What does photosynthesis produce?", o: ["Sugar and oxygen", "Carbon dioxide and water", "Nitrogen", "Salt"], e: "The products of the process." },
      { a: 0, q: "Sugar formed inside the leaf exposed to light can be stored as…", o: ["starch", "salt", "water", "fat"], e: "Complete the statement." },
      { a: 0, q: "The gas which is produced from the photosynthesis process is ____ gas.", o: ["oxygen", "carbon dioxide", "nitrogen", "hydrogen"], e: "Choose the correct answer." },
      { a: 0, q: "Why does the plant need the stored starch?", o: ["To grow", "To cool down", "To change colour", "To push out water"], e: "It is the plant's food." },
      { q: "The oxygen produced by photosynthesis stays trapped in the leaf.", t: false, e: "It is released to the air." },
      { a: 0, q: "When a green plant makes its food, it needs ____ gas and releases ____ gas.", o: ["carbon dioxide / oxygen", "oxygen / carbon dioxide", "nitrogen / oxygen", "oxygen / nitrogen"], e: "Complete the statement." },
      { a: 0, q: "What nutrient is produced when sunlight hits the leaves of plants?", o: ["Starch", "Salt", "Iron", "Iodine"], e: "Sugar is stored as starch." },
      { q: "Sugar formed in a leaf exposed to light is stored as starch.", t: true, e: "As the lesson says." },
      { a: 0, q: "Who benefits from the oxygen that plants release?", o: ["Humans and animals", "Rocks", "Water", "Nobody"], e: "We breathe it." },
      { a: 0, q: "Which pair is correct (needed, produced)?", o: ["(carbon dioxide, oxygen)", "(oxygen, carbon dioxide)", "(starch, water)", "(oxygen, light)"], e: "It takes carbon dioxide and releases oxygen." }
    ]},
    { name: "Checking for starch", questions: [
      { a: 0, q: "What is iodine solution?", o: ["A liquid chemical substance used to check for the presence of starch", "A digestive juice", "A fuel", "A gas"], e: "The starch detector." },
      { a: 0, q: "What colour is iodine solution before it meets starch?", o: ["Brown", "Dark blue", "Green", "White"], e: "Its original colour." },
      { a: 0, q: "What happens to iodine solution when it is added to starch?", o: ["It changes from brown to dark blue", "It changes from blue to brown", "It stays brown", "It disappears"], e: "Evidence of starch." },
      { q: "The colour of iodine changes from dark blue into brown in the presence of starch.", t: false, e: "It is the other way round." },
      { a: 0, q: "Iodine is added to a leaf and it turns dark blue. The leaf…", o: ["contains starch", "has no starch", "contains ethanol", "is dry"], e: "Iodine detected starch." },
      { a: 0, q: "Iodine is added to a leaf and it stays brown or yellow. The leaf…", o: ["has no starch", "has a lot of starch", "is very green", "is wet"], e: "No starch." },
      { a: 0, q: "We used the same detector in the digestion chapter to study…", o: ["the function of saliva", "breathing", "burning", "the pulse"], e: "Saliva digests starch." },
      { a: 0, q: "The iodine solution used in the activity is…", o: ["dilute", "boiling", "frozen", "very concentrated"], e: "Dilute iodine solution." },
      { q: "Iodine detects sugar directly.", t: false, e: "It detects starch." },
      { a: 0, q: "Why do we test for starch to find out whether photosynthesis happened?", o: ["Because the sugar produced is stored as starch", "Because starch is a gas", "Because starch is water", "Because iodine is food"], e: "Starch is evidence of photosynthesis." }
    ]},
    { name: "Materials and tools", questions: [
      { a: 0, q: "What do we cover the leaf with to block the light?", o: ["Aluminium foil", "A clear bag", "Clear glass", "Water"], e: "Light cannot pass through it." },
      { a: 0, q: "Which liquid removes the green colour from the leaf?", o: ["Ethanol", "Cold water", "Iodine solution", "Oil"], e: "The job of ethanol." },
      { a: 0, q: "What is the temperature of the hot water in which we first put the leaf?", o: ["About 80°C", "About 40°C", "Zero", "10°C"], e: "To make the leaf soft." },
      { a: 0, q: "Where do we spread the two leaves before adding iodine?", o: ["In two glass dishes", "In two bags", "In closed test tubes", "In two jars"], e: "So we can see the colour clearly." },
      { a: 0, q: "Which of these are tools of the activity?", o: ["A green plant, aluminium foil, ethanol and iodine solution", "A candle and a jar", "A towel and a cloth", "A stopwatch"], e: "The tools of this activity." },
      { q: "We use a living green plant in the activity.", t: true, e: "We take the two leaves from it." },
      { a: 0, q: "The two leaves in the activity are taken from…", o: ["the same plant", "two different plants", "a tree and a grass", "a plastic plant"], e: "For a fair comparison." },
      { a: 0, q: "The only difference between the two leaves is…", o: ["whether they were exposed to light", "the kind of plant", "the size of the dish", "the amount of iodine"], e: "This is the condition we change." },
      { a: 0, q: "In the experiment to check if sunlight is needed to produce starch, what is the condition you change?", o: ["Whether light reaches the leaf", "The kind of detector", "The temperature of the water", "The kind of dish"], e: "One leaf is covered and one is not." },
      { q: "We use clear paper to block light from the leaf.", t: false, e: "Clear paper lets light through; we use aluminium foil." }
    ]},
    { name: "Covering and hot water", questions: [
      { a: 0, q: "When do we cover the leaf with aluminium foil?", o: ["On the day before the experiment", "After adding iodine", "After boiling it", "We do not cover it"], e: "So it spends a day without light." },
      { a: 0, q: "Why do we cover one leaf with aluminium foil?", o: ["To prevent sunlight from reaching it", "To warm it", "To protect it from insects", "To wet it"], e: "Give a reason: blocking the light." },
      { a: 0, q: "Why do we cover the leaf from the day before and not just before the experiment?", o: ["So the previously stored starch is used up", "So the leaf grows", "So its colour changes", "So it dries"], e: "The experiment then begins with a leaf that has almost no starch." },
      { a: 0, q: "What do we do first with the two leaves on the day of the experiment?", o: ["Put them in hot water for a few minutes", "Add iodine at once", "Dry them in the sun", "Cut them up"], e: "The next step after picking them." },
      { a: 0, q: "Why do we put the leaf in hot water at 80°C?", o: ["To make the leaf soft", "To remove its green colour", "To form starch", "To cool it"], e: "Softening the leaf." },
      { q: "We put the leaf in hot water to make its green colour disappear.", t: false, e: "Hot water softens it; ethanol removes the colour." },
      { a: 0, q: "How long do we leave the leaf in the hot water?", o: ["A few minutes", "A whole day", "One second", "A week"], e: "A short time is enough." },
      { q: "The covered leaf stays on the plant until the day of the experiment.", t: true, e: "We pick it on the day." },
      { a: 0, q: "On the day of the experiment we take the covered leaf and…", o: ["another leaf from the same plant that was exposed to sunlight", "a leaf from another plant", "a flower", "a root"], e: "For comparison." },
      { q: "Blocking light from the leaf for a day allows stored starch to be used up.", t: true, e: "An important note in the activity." }
    ]},
    { name: "Ethanol and washing", questions: [
      { a: 0, q: "Why do we transfer the leaf to ethanol?", o: ["To make the green colour disappear from the leaf", "To make it soft", "To form starch", "To make it bigger"], e: "The job of ethanol." },
      { a: 0, q: "How do we heat the beaker of ethanol?", o: ["By placing it in a hot-water bath", "Over a direct flame", "In the sun", "By blowing"], e: "Because it is highly flammable." },
      { a: 0, q: "Why do we not heat ethanol directly over an open flame?", o: ["Because it is highly flammable", "Because it freezes", "Because it is expensive", "Because it turns into water"], e: "Danger of fire." },
      { a: 0, q: "Why do we remove the green colour before adding iodine?", o: ["Because it may hide the iodine-test colour", "Because green is poisonous", "Because the leaf is heavy", "To form starch"], e: "So the colour change is clearly seen." },
      { q: "In the experiment of detecting starch in a plant, we use ethanol to make the leaf soft.", t: false, e: "We use it to remove the green colour." },
      { a: 0, q: "What do we wash the two leaves with after the ethanol?", o: ["Warm water", "Oil", "Iodine", "Ethanol again"], e: "The washing step." },
      { a: 0, q: "Why do we wash the two leaves with warm water?", o: ["To remove the remains of ethanol and make the leaf soft", "To colour them", "To form starch", "To dry them"], e: "The reason for washing." },
      { a: 0, q: "What colour is the leaf after the green is removed?", o: ["Pale, close to white or yellow", "Dark green", "Blue", "Red"], e: "The green colouring has gone." },
      { a: 0, q: "What is the correct order?", o: ["Hot water, ethanol, wash with warm water, iodine", "Iodine, ethanol, hot water, wash", "Ethanol, iodine, hot water, wash", "Wash, iodine, ethanol, hot water"], e: "The steps of the activity." },
      { q: "Ethanol is a highly flammable substance.", t: true, e: "So we take care when heating it." }
    ]},
    { name: "Observation and conclusion", questions: [
      { a: 0, q: "What colour does a leaf that was in the sunlight turn when soaked in iodine solution?", o: ["Dark blue", "It does not change", "Red", "Yellow"], e: "It contains starch." },
      { a: 0, q: "What colour is the iodine on the leaf not exposed to light?", o: ["It remains brown or yellow", "Dark blue", "Green", "Black"], e: "It has no starch." },
      { a: 0, q: "Which leaf contains starch?", o: ["The one exposed to light", "The covered one", "Both", "Neither"], e: "Light is needed to form starch." },
      { a: 0, q: "What is the conclusion of the activity?", o: ["Sugar produced by photosynthesis is stored as starch, and it is not formed without light", "Starch forms in the dark", "Iodine makes starch", "Ethanol is food for the plant"], e: "The conclusion of the activity." },
      { a: 0, q: "If you hide a part of a leaf with aluminium foil to block the sunlight, how will that part react with iodine solution?", o: ["It will not turn dark blue", "It will turn dark blue", "It will turn green", "It will catch fire"], e: "No starch formed in it." },
      { q: "Plants produce starch by blocking sunlight.", t: false, e: "They produce it by receiving sunlight." },
      { q: "Plants produce starch by receiving sunlight.", t: true, e: "The correct explanation." },
      { a: 0, q: "The covered leaf did not form starch because…", o: ["light did not reach it", "water did not reach it", "the iodine was spoiled", "ethanol removed the starch"], e: "Light is a condition." },
      { a: 0, q: "What do we do after comparing the colours of the two leaves?", o: ["Record our observations", "Eat the leaves", "Throw away the results", "Cover them again"], e: "A scientific step." },
      { a: 0, q: "Iodine turning dark blue on the leaf proves that…", o: ["photosynthesis happened in it", "the leaf is dead", "the leaf has no water", "the leaf saw no light"], e: "Starch is the evidence." }
    ]},
    { name: "Safety and accuracy", questions: [
      { a: 0, q: "What is the main danger when using ethanol?", o: ["It is highly flammable", "It freezes quickly", "It is very heavy", "It has a strong colour"], e: "Never heat it over a direct flame." },
      { q: "It is fine to touch hot water directly with your hand.", t: false, e: "It can burn you." },
      { a: 0, q: "How do we move the leaf out of the hot water?", o: ["With forceps", "With a bare hand", "With the mouth", "With paper"], e: "To avoid burns." },
      { a: 0, q: "Who supervises the experiment?", o: ["The teacher or an adult", "Nobody", "The youngest pupil", "Any classmate"], e: "There is hot water and ethanol." },
      { q: "We keep ethanol away from any open flame.", t: true, e: "A safety rule." },
      { a: 0, q: "If we did not remove the green colour, what might happen?", o: ["The iodine colour change would not be clear", "More starch would form", "The leaf would catch fire", "Nothing"], e: "Green hides the colour." },
      { a: 0, q: "If we cover the leaf only minutes before the experiment, the result may be…", o: ["inaccurate, because it still has stored starch", "more accurate", "exactly the same", "impossible"], e: "The old starch was not used up." },
      { q: "We wear safety goggles when handling solutions.", t: true, e: "A good lab habit." },
      { a: 0, q: "Which action is wrong?", o: ["Heating ethanol over a direct flame", "Using a water bath", "Washing hands after the experiment", "Using forceps"], e: "Danger of fire." },
      { q: "A water bath is a safe way to heat ethanol.", t: true, e: "With no direct flame." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "A plant is kept in a dark room for a week. In the iodine test its leaves will…", o: ["not turn dark blue", "turn very dark blue", "catch fire", "turn red"], e: "No light, no starch." },
      { a: 0, q: "Half of a leaf is covered and half is uncovered. After the iodine test:", o: ["the uncovered half is dark blue and the covered half is brown", "both halves are dark blue", "both halves are brown", "the covered half is blue and the uncovered half is brown"], e: "Starch forms where light reaches." },
      { a: 0, q: "Which line is correct?", o: ["Light + water + carbon dioxide gives sugar (starch) + oxygen", "Oxygen + sugar gives light + water", "Starch + iodine gives light", "Water + oxygen gives carbon dioxide"], e: "A summary of photosynthesis." },
      { q: "The plant takes water from the air and carbon dioxide from the soil.", t: false, e: "Water comes from the soil and carbon dioxide from the air." },
      { a: 0, q: "Why do plant leaves turn towards the window?", o: ["To get more light for photosynthesis", "To cool down", "To drink", "To escape the soil"], e: "Light is needed." },
      { a: 0, q: "Which step has its correct reason?", o: ["Ethanol: removes the green colour", "Hot water: removes the green colour", "Iodine: softens the leaf", "Foil: heats the leaf"], e: "Each step has a reason." },
      { a: 0, q: "What is the benefit of photosynthesis for us?", o: ["It gives us food and oxygen", "It gives us carbon dioxide", "It uses up oxygen", "It has no benefit"], e: "Plants are the source of our food and oxygen." },
      { a: 0, q: "Potatoes, rice and wheat are rich in starch because the plant…", o: ["stores the sugar it made as starch", "absorbs starch from the soil", "takes starch from the air", "buys starch"], e: "They are the plant's food stores." },
      { q: "All the starch in our food comes from photosynthesis in plants.", t: true, e: "Plants make it with the Sun's energy." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Plants use light to make sugar, store it as starch, and we detect it with iodine", "Plants make starch in the dark", "Iodine makes starch", "Ethanol is plant food"], e: "Sunlight and starch." }
    ]}
  ]
});
