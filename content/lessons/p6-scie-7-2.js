registerLesson({
  id: "p6-scie-7-2",
  lang: "en",
  title: "Living Organisms, Water and Air",
  intro: "The rabbit and the tree are not just neighbours… they swap invisible 'gifts' all day long: gases in the air, and water that goes round and comes back!",
  sections: [
    {
      icon: "🌬️", h: "Connection of living organisms through air",
      html: `<p>Living organisms are connected through food chains, but they are also connected through <b>water</b> and <b>air</b>.</p>
      <p>Oxygen and carbon dioxide are components of air that connect living organisms to one another:</p>
      <div class="table-wrap"><table>
        <tr><th>Oxygen gas</th><th>Carbon dioxide gas</th></tr>
        <tr><td>It is produced by the <b>photosynthesis</b> process in plants</td><td>It is released during <b>exhalation</b> as animals breathe</td></tr>
        <tr><td>Animals use it in <b>respiration</b></td><td>Plants use it in the <b>photosynthesis</b> process to produce oxygen</td></tr>
      </table></div>
      <div class="tip">⚠️ If plants completely disappeared from a place, the amount of oxygen would decrease and the amount of carbon dioxide would increase, because the photosynthesis process would stop.</div>`
    },
    {
      icon: "💧", h: "Connection of living organisms through water: the water cycle",
      html: `<p>Water is found in the soil, rivers and air. It moves continuously through the environment in a <b>cycle</b>:</p>
      ${chainSVG([
        { t: "1 Absorption", s: "roots take in water", c: "#f3e2b8" },
        { t: "2 Transpiration", s: "leaves release vapour", c: "#b7e4c7" },
        { t: "3 Clouds form", s: "after evaporation", c: "#e9e6ee" },
        { t: "4 Rain falls", s: "water returns to soil", c: "#dbeafe" }
      ], true, "The water cycle: absorption by roots, transpiration, cloud formation, rain fall")}
      <ul>
        <li>Plants absorb water from the soil through their roots.</li>
        <li>Plants release a part of the water into the air as water vapour through the <b>transpiration</b> process.</li>
        <li>Water also evaporates from oceans, rivers and lakes.</li>
        <li>Water vapour forms <b>clouds</b> and falls as <b>rain</b>. The water returns to the soil, completing the cycle.</li>
      </ul>
      <div class="tip">💡 The water on Earth keeps changing its shape and circulating, and it is used again and again by many living organisms.</div>`
    }
  ],
  terms: [
    { t: "Oxygen", d: "Produced by photosynthesis in plants; used by animals in respiration." },
    { t: "Carbon dioxide", d: "Released by animals when they breathe out; used by plants in photosynthesis." },
    { t: "Water cycle", d: "The continuous movement of water in nature between soil, living organisms and air." },
    { t: "Transpiration", d: "The release of water vapour from the leaves of plants." },
    { t: "Evaporation", d: "Liquid water changing into vapour from oceans, rivers and lakes." },
    { t: "Clouds", d: "Formed from water vapour; rain falls from them." }
  ],
  levels: [
    { name: "Air connects living organisms", questions: [
      { a: 0, q: "Besides food, how else are living organisms connected?", o: ["Through water and air", "Through colours", "Through sounds", "Through rocks"], e: "The subject of this lesson." },
      { a: 0, q: "Which two gases in the air connect living organisms to one another?", o: ["Oxygen and carbon dioxide", "Nitrogen and helium", "Hydrogen and nitrogen", "Iodine vapour and smoke"], e: "Components of air." },
      { a: 0, q: "What produces oxygen?", o: ["Plants", "Animals", "Rocks", "Clouds"], e: "In photosynthesis." },
      { a: 0, q: "What uses oxygen in respiration?", o: ["Animals", "Rocks", "Water", "Clouds"], e: "Plants also respire with it." },
      { a: 0, q: "What releases carbon dioxide when breathing out?", o: ["Animals", "Rocks", "Clouds", "The Sun"], e: "During respiration." },
      { a: 0, q: "What uses carbon dioxide to make food?", o: ["Plants", "Animals", "Fish", "Birds"], e: "In photosynthesis." },
      { q: "Living organisms are connected only through food.", t: false, e: "They are also connected through air and water." },
      { a: 0, q: "What gas do animals breathe out and plants take in?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], e: "A link between them." },
      { q: "Plants and animals exchange gases through the air.", t: true, e: "Each gives the other what it needs." },
      { a: 0, q: "Which statement correctly explains the relationship between living organisms and air?", o: ["The environment where animals can breathe is maintained because plants release oxygen", "Both animals and plants only decrease oxygen and increase carbon dioxide", "Rocks clean the air", "Animals release oxygen"], e: "The correct statement." }
    ]},
    { name: "Oxygen", questions: [
      { a: 0, q: "By which process do plants produce oxygen?", o: ["Photosynthesis", "Respiration", "Transpiration", "Digestion"], e: "A product of photosynthesis." },
      { a: 0, q: "In which process do animals use oxygen?", o: ["Respiration", "Photosynthesis", "Transpiration", "Evaporation"], e: "To live." },
      { q: "Animals release oxygen gas during the respiration process.", t: false, e: "They release carbon dioxide." },
      { a: 0, q: "Animals take ____ gas from the air during the respiration process.", o: ["oxygen", "carbon dioxide", "nitrogen", "water vapour"], e: "Choose the correct answer." },
      { a: 0, q: "What happens to the amount of oxygen gas in air when plants perform the photosynthesis process?", o: ["It increases", "It decreases", "It disappears", "It does not change"], e: "Plants release it." },
      { a: 0, q: "The oxygen we breathe mainly comes from…", o: ["plants and algae", "factories", "cars", "volcanoes"], e: "Photosynthesis." },
      { q: "Oxygen is produced by photosynthesis in plants.", t: true, e: "As the lesson says." },
      { a: 0, q: "Which living organism produces oxygen?", o: ["A tree", "A rabbit", "A sparrow", "A fish"], e: "A plant." },
      { a: 0, q: "Which living organism only uses oxygen and does not produce it?", o: ["A rabbit", "Grass", "Algae", "A tree"], e: "An animal." },
      { a: 0, q: "Plants themselves also use oxygen in…", o: ["their respiration", "transpiration", "absorbing water", "forming clouds"], e: "Plants respire." }
    ]},
    { name: "Carbon dioxide", questions: [
      { a: 0, q: "When do animals release carbon dioxide?", o: ["During exhalation as they breathe", "During inhalation", "When eating", "Only when sleeping"], e: "A product of respiration." },
      { a: 0, q: "Plants take in ____ gas from the air to make their food.", o: ["carbon dioxide", "oxygen", "nitrogen", "hydrogen"], e: "Complete the sentence." },
      { a: 0, q: "Animals release ____ gas during the respiration process.", o: ["carbon dioxide", "oxygen", "nitrogen", "hydrogen"], e: "Choose the correct answer." },
      { a: 0, q: "The gas that the plant absorbs to produce its food is…", o: ["carbon dioxide gas", "oxygen gas", "water vapour", "hydrogen gas"], e: "For photosynthesis." },
      { q: "Plants use carbon dioxide in photosynthesis to produce oxygen.", t: true, e: "As the lesson says." },
      { q: "Carbon dioxide is of no use to any living organism.", t: false, e: "Plants need it." },
      { a: 0, q: "Which gas links animals' exhalation with plants' photosynthesis?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], e: "Animals release it and plants use it." },
      { a: 0, q: "The respiration process causes an increase in the percentage of ____ in air.", o: ["carbon dioxide", "oxygen", "nitrogen", "iodine vapour"], e: "A product of respiration." },
      { a: 0, q: "What reduces carbon dioxide in the air?", o: ["Plants, by photosynthesis", "Animals, by respiration", "Fires", "Cars"], e: "Plants take it in." },
      { a: 0, q: "A rabbit gives a plant ____ and the plant gives the rabbit ____.", o: ["carbon dioxide / oxygen", "oxygen / carbon dioxide", "water / light", "starch / iodine"], e: "An exchange of benefit." }
    ]},
    { name: "If plants disappeared", questions: [
      { a: 0, q: "What happens to the amount of oxygen if plants completely disappear from a place?", o: ["It decreases", "It increases", "It does not change", "It doubles"], e: "No photosynthesis." },
      { a: 0, q: "What happens to the amount of carbon dioxide if plants disappear?", o: ["It increases", "It decreases", "It disappears", "It does not change"], e: "Nothing uses it." },
      { a: 0, q: "Why does oxygen decrease when plants disappear?", o: ["Because the photosynthesis process stops", "Because animals stop breathing", "Because rain stops", "Because the Sun sets"], e: "Give a reason." },
      { q: "The disappearance of plants does not affect animals.", t: false, e: "They lose their food and their oxygen." },
      { a: 0, q: "If plants disappeared, herbivores would…", o: ["not find their food", "flourish", "make their own food", "not be affected"], e: "Plants begin the chain." },
      { a: 0, q: "If plants disappeared, carnivores would also be affected because…", o: ["the herbivores they eat would decrease", "there would be more meat", "the air would cool", "there would be more water"], e: "The chain is linked." },
      { q: "Cutting down forests increases carbon dioxide in the atmosphere.", t: true, e: "Fewer plants take it in." },
      { a: 0, q: "Plants matter to animals in two ways: ____ and ____.", o: ["food / oxygen", "water / salt", "light / only shade", "soil / rocks"], e: "Food and air." },
      { a: 0, q: "Planting trees helps to…", o: ["increase oxygen and reduce carbon dioxide", "reduce oxygen", "increase carbon dioxide", "stop the rain"], e: "The benefit of plants." },
      { q: "If plants disappeared, photosynthesis would stop.", t: true, e: "Plants are the ones that do it." }
    ]},
    { name: "Water in the environment", questions: [
      { a: 0, q: "Where is water found in the environment?", o: ["In the soil, rivers and air", "Only in rivers", "Only in the soil", "Only in rocks"], e: "In several places." },
      { a: 0, q: "How does water move in the environment?", o: ["Continuously, in a cycle", "It does not move", "Once, then it disappears", "Only upwards"], e: "The water cycle." },
      { a: 0, q: "The water on Earth is changing its shape and ____ , and it is used repeatedly by many living organisms.", o: ["circulating", "disappearing", "increasing", "always freezing"], e: "Fill in the blank." },
      { a: 0, q: "In what form is water found in the air?", o: ["Water vapour", "Always ice", "Rocks", "Salt"], e: "A gas state." },
      { q: "Water disappears from the Earth after it is used once.", t: false, e: "It circulates and is used repeatedly." },
      { a: 0, q: "The continuous movement of water in nature, in which soil, air and living organisms participate, is the…", o: ["water cycle", "food chain", "blood circulation", "photosynthesis"], e: "The definition of the water cycle." },
      { q: "All living organisms need water.", t: true, e: "There is no life without water." },
      { a: 0, q: "Water connects living organisms because it…", o: ["moves between them and the environment in a cycle", "does not move", "belongs only to plants", "belongs only to animals"], e: "Everyone shares it." },
      { a: 0, q: "What takes part in the water cycle?", o: ["Soil, air and living organisms", "Only soil", "Only air", "Only animals"], e: "A shared cycle." },
      { a: 0, q: "Which of these is a source of water on the Earth's surface?", o: ["Rivers, lakes and oceans", "Rocks", "Fire", "Dry sand"], e: "Bodies of water." }
    ]},
    { name: "Absorption and transpiration", questions: [
      { a: 0, q: "How does a plant get water?", o: ["It absorbs it from the soil through its roots", "It absorbs it from the air through flowers", "It drinks rain through fruits", "It needs no water"], e: "The first step of the cycle." },
      { a: 0, q: "What is the first step of the water cycle in the lesson?", o: ["Water absorption by roots from the soil", "Rain fall", "Cloud formation", "Transpiration"], e: "Number 1." },
      { a: 0, q: "By which process does a plant release water vapour?", o: ["Transpiration", "Respiration", "Digestion", "Photosynthesis"], e: "Number 2." },
      { a: 0, q: "The release of water vapour from plants is called the ____ process.", o: ["transpiration", "evaporation", "absorption", "condensation"], e: "Complete the sentence." },
      { a: 0, q: "What do we call the process where plants release water absorbed from their roots into the air as water vapour?", o: ["Transpiration", "Evaporation", "Breathing", "Digestion"], e: "Choose the correct answer." },
      { q: "Transpiration causes an increase in the amount of water vapour in the atmosphere.", t: true, e: "It adds vapour to the air." },
      { a: 0, q: "What happens to the amount of water vapour in air when the plant performs transpiration?", o: ["It increases", "It decreases", "It disappears", "It does not change"], e: "What happens." },
      { a: 0, q: "From which part does the plant release water vapour?", o: ["The leaves", "The roots", "The seeds", "The fruits"], e: "Through the stomata." },
      { q: "Roots absorb water from the soil.", t: true, e: "The function of roots." },
      { q: "A plant keeps all the water it absorbs and none leaves it.", t: false, e: "Part leaves by transpiration." }
    ]},
    { name: "Evaporation, clouds and rain", questions: [
      { a: 0, q: "Where else does water evaporate from, besides plants?", o: ["Oceans, rivers and lakes", "Dry rocks", "Sand", "Fire"], e: "Bodies of water." },
      { a: 0, q: "What does water vapour form in the sky?", o: ["Clouds", "Rocks", "Sand", "Oxygen"], e: "Number 3." },
      { a: 0, q: "Cloud formation follows the processes of…", o: ["transpiration and evaporation", "digestion and absorption", "breathing in and out", "burning and respiration"], e: "The two sources of vapour." },
      { a: 0, q: "What falls from the clouds?", o: ["Rain", "Dust", "Oxygen", "Starch"], e: "Number 4." },
      { a: 0, q: "Where does rain water return to?", o: ["The soil and rivers", "The Sun", "Space", "It disappears"], e: "So the cycle is completed." },
      { q: "Clouds are formed from water vapour.", t: true, e: "It condenses in the sky." },
      { a: 0, q: "What is the difference between transpiration and evaporation?", o: ["Transpiration is from plants; evaporation is from bodies of water", "There is no difference in source", "Transpiration is from rivers", "Evaporation is only from leaves"], e: "Both give water vapour." },
      { a: 0, q: "What helps water evaporate from rivers and seas?", o: ["The heat of the Sun", "Moonlight", "Rocks", "Salt"], e: "Heat." },
      { q: "Rain brings water back to the soil, where roots absorb it again.", t: true, e: "The cycle is complete." },
      { q: "Clouds are formed from smoke.", t: false, e: "From water vapour." }
    ]},
    { name: "The order of the water cycle", questions: [
      { a: 0, q: "What is the correct order of the water cycle in the lesson?", o: ["Absorption, transpiration, clouds formation, rain falls", "Rain, absorption, clouds, transpiration", "Transpiration, absorption, rain, clouds", "Clouds, transpiration, absorption, rain"], e: "Four steps." },
      { a: 0, q: "What comes after transpiration?", o: ["Clouds formation", "Absorption", "Rain at once", "Digestion"], e: "Number 3." },
      { a: 0, q: "What comes after clouds formation?", o: ["Rain falls", "Transpiration", "Absorption", "Evaporation"], e: "Number 4." },
      { a: 0, q: "What comes after rain falls, to complete the cycle?", o: ["Absorption of water by roots", "Clouds formation", "Transpiration at once", "Nothing"], e: "It starts again." },
      { q: "The water cycle has a start and an end and then stops.", t: false, e: "It is continuous." },
      { a: 0, q: "'Water returns to the soil, completing the cycle' describes…", o: ["rain falls", "transpiration", "absorption", "clouds formation"], e: "The fourth step." },
      { a: 0, q: "'Plants release water vapour into the air through their leaves' describes…", o: ["transpiration", "rain", "absorption", "clouds"], e: "The second step." },
      { a: 0, q: "Match: roots.", o: ["Absorb water from the soil", "Release water vapour", "Form clouds", "Produce oxygen"], e: "The function of roots." },
      { a: 0, q: "How many steps are in the water cycle as summarised in the lesson?", o: ["Four", "One", "Two", "Ten"], e: "Absorption, transpiration, clouds, rain." },
      { q: "Water moves between the soil, the plant and the air, then returns to the soil.", t: true, e: "A summary of the cycle." }
    ]},
    { name: "Looking after our environment", questions: [
      { a: 0, q: "Why must we protect plants?", o: ["They give us food and oxygen and take part in the water cycle", "They increase carbon dioxide", "They stop the rain", "No reason"], e: "The importance of plants." },
      { a: 0, q: "Which action saves water?", o: ["Turning off the tap after use", "Leaving the tap running", "Throwing rubbish in the Nile", "Washing the street with a hose"], e: "Saving water." },
      { q: "Polluting the river Nile harms the living organisms that depend on its water.", t: true, e: "Water connects living organisms." },
      { a: 0, q: "Air pollution harms…", o: ["humans, animals and plants", "only rocks", "nobody", "only clouds"], e: "Air is shared." },
      { a: 0, q: "Which action is good for the air?", o: ["Planting trees", "Burning rubbish", "Cutting down trees", "More car exhaust"], e: "Plants purify the air." },
      { q: "Throwing waste into canals and drains is a good action.", t: false, e: "It pollutes the water." },
      { a: 0, q: "Why do we say living organisms are 'connected'?", o: ["They share food, air and water", "They look alike", "They live in only one place", "They have no relationship"], e: "The idea of the chapter." },
      { q: "The water we drink today may once have been in a cloud or in a plant.", t: true, e: "Water circulates and is used again." },
      { a: 0, q: "Which activity threatens the balance between oxygen and carbon dioxide?", o: ["Removing forests", "Planting gardens", "Saving electricity", "Riding a bicycle"], e: "Fewer plants." },
      { a: 0, q: "Protecting the environment is the responsibility of…", o: ["every person", "only the government", "only scientists", "nobody"], e: "A shared responsibility." }
    ]},
    { name: "Chapter 7 challenge", questions: [
      { a: 0, q: "Match: food chain.", o: ["Shows the transfer of food and energy between living organisms", "A continuous exchange of gases with the air", "Oxygen entering the body", "The movement of water in nature"], e: "From the last lesson." },
      { a: 0, q: "Match: green plants.", o: ["Live in the presence of sunlight and make their own food", "Eat animals", "Only release carbon dioxide", "Need no water"], e: "Food producers." },
      { a: 0, q: "Match: water cycle.", o: ["Continuous movement of water in nature in which soil, air and living organisms participate", "An increase in carbon dioxide", "Only vapour leaving a plant", "Only absorbing water"], e: "Its definition." },
      { a: 0, q: "Match: transpiration.", o: ["Water is released from the plant in the form of water vapour", "Water is absorbed from the soil", "Clouds form", "Rain falls"], e: "Its definition." },
      { a: 0, q: "Which statement correctly explains the food chain?", o: ["Plants use sunlight to produce nutrients inside their bodies", "Arrows are drawn from the one that eats to the one that is eaten", "If carnivores disappear, plants will always grow healthier", "A chain begins with an animal"], e: "The correct statement." },
      { q: "Both animals and plants only decrease oxygen and increase carbon dioxide.", t: false, e: "Plants release oxygen by photosynthesis." },
      { a: 0, q: "Three links between living organisms:", o: ["Food, air and water", "Colour, size and shape", "Sound, light and heat", "Soil, rocks and sand"], e: "A summary of the chapter." },
      { a: 0, q: "A tree helps a sparrow that lives on it by giving…", o: ["food, oxygen and shelter", "carbon dioxide", "smoke", "nothing"], e: "Living organisms are connected." },
      { q: "Transpiration is part of the water cycle, and photosynthesis is part of gas exchange.", t: true, e: "Plants connect water and air." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Living organisms are connected through air (oxygen and carbon dioxide) and water (the water cycle)", "Living organisms have no relationship", "Water does not move", "Plants do not affect the air"], e: "Air and water connect living organisms." }
    ]}
  ]
});
