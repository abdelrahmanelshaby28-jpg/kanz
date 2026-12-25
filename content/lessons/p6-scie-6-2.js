registerLesson({
  id: "p6-scie-6-2",
  lang: "en",
  title: "The Path of Water",
  intro: "A wilted plant is watered, and after a while its leaves stand up again! How did the water reach the leaves when it was poured at the roots? Let's colour the water red and follow it.",
  sections: [
    {
      icon: "🥀", h: "From wilting to recovery",
      html: `<p>When a <b>wilted</b> plant is watered, its leaves begin to <b>recover</b> after a while, because water is transported to them.</p>
      <p>There are <b>paths</b> in the <b>roots</b>, <b>stems</b> and <b>leaves</b> of plants to carry water.</p>`
    },
    {
      icon: "⬆️", h: "The order of the journey",
      html: `${chainSVG([
        { t: "1 Roots", s: "absorb water", c: "#f3e2b8" },
        { t: "2 Stems", s: "carry water up", c: "#dbeafe" },
        { t: "3 Leaves", s: "receive water", c: "#b7e4c7" }
      ], true, "The path of water in a plant: roots, then stems, then leaves")}
      <p>Water is transported to all parts of the plant in the order: <b>Roots → Stems → Leaves</b>.</p>`
    },
    {
      icon: "🧪", h: "Activity: observing the path of water inside a plant",
      html: `<p><b>Materials and tools:</b> a green plant, red-coloured water, a flask, absorbent cotton, a cutter knife, a magnifying glass or microscope.</p>
      <ul>
        <li>Uproot the plant from the soil with its roots and wash the roots with water.</li>
        <li>Dry the water from the roots using absorbent cotton.</li>
        <li>Put the coloured water into the flask and immerse the roots in it.</li>
        <li><b>The teacher</b> makes cuts in the roots, stem and leaves using the cutter knife.</li>
        <li>Examine these parts using a magnifying glass or microscope and check for red colour inside them.</li>
        <li>Record the parts that changed colour and draw them.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Part</th><th>Observed change</th></tr>
        <tr><td>Roots</td><td>Specific parts turn red</td></tr>
        <tr><td>Stem</td><td>Specific parts turn red</td></tr>
        <tr><td>Leaves</td><td>The veins turn red</td></tr>
      </table></div>
      <p><b>Conclusion:</b> there are specific paths inside the root, stem and leaves through which water travels, from the roots to the tips of the leaves.</p>
      <div class="tip">⚠️ The cutter knife is sharp: only the teacher uses it.</div>`
    },
    {
      icon: "📜", h: "The papyrus plant",
      html: `<p><b>Papyrus</b>, a plant used to make paper in ancient times, grows many metres tall near the water. Inside its stem there are strong, straight water paths called <b>xylem vessels</b> that carry the water absorbed from the roots to the top of the plant.</p>`
    }
  ],
  terms: [
    { t: "Wilting", d: "The leaves of a plant going limp when it lacks water." },
    { t: "Water paths", d: "Passages inside the root, stem and leaves that carry water." },
    { t: "Root", d: "It absorbs water from the soil." },
    { t: "Stem", d: "It transports water from the root to the leaves." },
    { t: "Veins", d: "The water paths inside a leaf." },
    { t: "Xylem vessels", d: "Strong, straight water paths in the stem that carry water upwards." }
  ],
  levels: [
    { name: "Wilting and recovery", questions: [
      { a: 0, q: "What happens to the leaves of a wilted plant a while after it is watered?", o: ["They begin to recover", "They wilt more", "They all fall off at once", "They turn red"], e: "Water has reached them." },
      { a: 0, q: "Why do the leaves of a wilted plant recover after watering?", o: ["Because water is transported to them", "Because the sun disappears", "Because the soil cools", "Because there is more air"], e: "Through the water paths." },
      { a: 0, q: "If a wilted plant is watered, its leaves begin to recover after a while because water is transported from…", o: ["root to leaves", "leaves to root", "stem to root", "leaves to stem"], e: "The direction of water." },
      { a: 0, q: "What usually causes a plant to wilt?", o: ["Lack of water", "Only too much light", "Too much air", "Too many leaves"], e: "The leaves go limp." },
      { q: "A wilted plant recovers at the very moment the water is poured.", t: false, e: "It recovers after a while, when water reaches the leaves." },
      { a: 0, q: "When a plant is wilted, what should you do to recover it?", o: ["Water it", "Cut its leaves", "Put it in the dark", "Put iodine on it"], e: "Water brings it back." },
      { a: 0, q: "Where do we pour the water when watering a plant?", o: ["At the base of the plant, in the soil", "Only on the flowers", "In the air", "On the fruits"], e: "So the roots can absorb it." },
      { a: 0, q: "Which of the following happens to the plant after watering it with water?", o: ["It swells (recovers)", "It wilts", "It shrinks", "It is not affected"], e: "Choose the correct answer." },
      { q: "If you water the base of a wilted plant, the plant recovers after a while.", t: true, e: "As the lesson says." },
      { a: 0, q: "Leaves recovering after watering is evidence of…", o: ["water moving inside the plant", "transpiration stopping", "the roots dying", "stomata disappearing"], e: "Water arrived from the roots." }
    ]},
    { name: "Water paths", questions: [
      { a: 0, q: "There are paths to carry water inside the plant. These paths are found in…", o: ["roots, stems and leaves", "roots only", "stems only", "leaves only"], e: "In all the parts." },
      { q: "There are paths in roots only to carry water.", t: false, e: "In the roots, stems and leaves." },
      { q: "Water flows freely everywhere inside the stem.", t: false, e: "It travels in specific paths." },
      { a: 0, q: "What is the job of the paths inside the plant?", o: ["To carry water to all parts of the plant", "To make food", "To release oxygen", "To hold the plant in place"], e: "They are carrying tubes." },
      { a: 0, q: "The paths extend from…", o: ["the roots to the tips of the leaves", "the leaves to the flowers only", "the stem only", "the soil to the root only"], e: "Connected tubes." },
      { a: 0, q: "Which statement correctly explains the path of water in plants?", o: ["Tubes are connected from the roots to the tips of the leaves to carry water", "Water flows freely everywhere inside the stem", "Water absorbed from the roots passes through the stems but does not go to the leaves", "There are no paths"], e: "The correct statement." },
      { a: 0, q: "The water paths in a plant are like…", o: ["the water pipes in a house", "electric wires", "mirrors", "windows"], e: "They bring water everywhere." },
      { a: 0, q: "The water paths are like the ____ in the human body.", o: ["blood vessels", "bones", "teeth", "nails"], e: "A transport network." },
      { q: "There are paths in all parts of the plant for water transportation.", t: true, e: "From the chapter summary." },
      { q: "The water absorbed from the roots passes through the stems, but does not go to the leaves.", t: false, e: "It does reach the leaves." }
    ]},
    { name: "The order of the journey", questions: [
      { a: 0, q: "What is the correct order of water transport in a plant?", o: ["Roots, stems, leaves", "Leaves, stems, roots", "Stems, roots, leaves", "Roots, leaves, stems"], e: "From the bottom to the top." },
      { a: 0, q: "The first part that water enters in a plant is the…", o: ["root", "stem", "leaf", "flower"], e: "It absorbs water from the soil." },
      { a: 0, q: "The last part water reaches in the order given is the…", o: ["leaves", "roots", "stem", "soil"], e: "The end of the journey." },
      { a: 0, q: "The part in the middle of the journey is the…", o: ["stem", "root", "leaf", "seed"], e: "Between the root and the leaves." },
      { a: 0, q: "Water is transported in the order of: ____ → stems → ____ inside the plant.", o: ["roots / leaves", "leaves / roots", "flowers / fruits", "soil / air"], e: "Complete the sentence." },
      { q: "Water moves in a plant from the leaves to the roots.", t: false, e: "From the roots to the leaves." },
      { q: "Stem of the plant transports water from the root to the leaves.", t: true, e: "The function of the stem." },
      { a: 0, q: "Water moves inside a plant…", o: ["upwards", "downwards", "only sideways", "not at all"], e: "From the roots to the leaves." },
      { a: 0, q: "After water reaches the leaves, part is used in photosynthesis and the rest…", o: ["leaves by transpiration", "returns to the roots", "turns into soil", "freezes"], e: "A link with the transpiration lesson." },
      { a: 0, q: "The correct path for transporting water inside a green plant is…", o: ["Root → stem → leaf", "Root → leaf → stem", "Stem → root → leaf", "Leaf → stem → root"], e: "Choose the correct answer." }
    ]},
    { name: "Materials and tools", questions: [
      { a: 0, q: "What colour is the water in the activity?", o: ["Red", "Coloured with iodine", "Limewater", "Ethanol"], e: "So we can follow it." },
      { a: 0, q: "Why do we use coloured water?", o: ["To see where the water travels inside the plant", "To feed the plant", "To kill the plant", "For decoration"], e: "The colour shows the path." },
      { a: 0, q: "In which container do we put the coloured water?", o: ["A flask", "A plastic bag", "A flat dish", "A closed jar"], e: "To immerse the roots in it." },
      { a: 0, q: "What do we dry the roots with after washing them?", o: ["Absorbent cotton", "Aluminium foil", "Fire", "A whole day in the sun"], e: "Cotton absorbs the water." },
      { a: 0, q: "What is used to make cuts in the plant?", o: ["A cutter knife", "A spoon", "A ruler", "A hammer"], e: "A sharp tool." },
      { a: 0, q: "What do we examine the cut parts with?", o: ["A magnifying glass or microscope", "A thermometer", "A balance", "A stopwatch"], e: "To see the details." },
      { a: 0, q: "Who uses the cutter knife?", o: ["The teacher", "Any pupil", "The youngest pupil", "Nobody"], e: "For safety." },
      { q: "Pupils use the cutter knife themselves without supervision.", t: false, e: "The teacher makes the cuts." },
      { a: 0, q: "Which of these is NOT a tool of this activity?", o: ["A candle", "A flask", "Absorbent cotton", "A magnifying glass"], e: "No flame is needed." },
      { a: 0, q: "The plant used is…", o: ["a green plant with its roots", "only a leaf", "a seed", "a plastic plant"], e: "The roots are needed to absorb." }
    ]},
    { name: "Steps of the activity", questions: [
      { a: 0, q: "What is the first step?", o: ["Uproot the plant from the soil with its roots and wash the roots", "Cut the stem", "Examine the leaves with a microscope", "Draw the result"], e: "The beginning." },
      { a: 0, q: "Why do we wash the roots?", o: ["To remove the soil from them", "To colour them", "To kill them", "To heat them"], e: "Clean roots." },
      { a: 0, q: "What do we do after washing the roots?", o: ["Dry them using absorbent cotton", "Cut them", "Burn them", "Throw them away"], e: "The second step." },
      { a: 0, q: "Which part of the plant do we immerse in the coloured water?", o: ["The roots", "The leaves", "The flowers", "The top of the stem"], e: "So they absorb the water." },
      { a: 0, q: "When are the cuts made?", o: ["After leaving the roots in the coloured water for a while", "Before putting the plant in water", "Before taking it out of the soil", "They are not made"], e: "To give the water time to rise." },
      { a: 0, q: "In which parts are cuts made?", o: ["Roots, stem and leaves", "Only the root", "Only the leaves", "The flowers"], e: "To follow the water in each part." },
      { a: 0, q: "What is the last step?", o: ["Record the parts that changed colour and draw them", "Water the plant", "Wash the flask", "Eat the plant"], e: "Recording results." },
      { a: 0, q: "What is the correct order?", o: ["Uproot and wash, dry, immerse in coloured water, cut, examine, record", "Cut, immerse, wash, examine", "Examine, wash, cut, immerse", "Record, immerse, dry, cut"], e: "The steps of the activity." },
      { q: "We immerse the leaves in the coloured water and leave the roots in the air.", t: false, e: "We immerse the roots." },
      { q: "We wait several hours before examining, so the coloured water can rise.", t: true, e: "Rising takes time." }
    ]},
    { name: "Observation", questions: [
      { a: 0, q: "What do we see in the cut root?", o: ["Specific parts turn red", "All of it turns blue", "No change", "It disappears"], e: "The water paths." },
      { a: 0, q: "What do we see in the cut stem?", o: ["Specific parts turn red", "It stays all green", "It turns black", "It dissolves"], e: "The water paths." },
      { a: 0, q: "What do we see in the leaves?", o: ["The veins turn red", "The whole leaf turns blue", "No change", "The leaf disappears"], e: "The veins are the water paths." },
      { a: 0, q: "Which part of the plant will turn red when a plant is placed in coloured water?", o: ["Root, stem and leaves", "Root only", "Stem only", "Leaves only"], e: "Water reached all the parts." },
      { q: "The red colour appeared everywhere inside the stem.", t: false, e: "It appeared in specific parts only." },
      { a: 0, q: "What happens when an uprooted plant with its roots is placed in a flask containing red coloured water for several hours?", o: ["Red colour appears in the paths of its roots, stem and leaves", "It dies at once", "It turns all blue", "Nothing happens"], e: "What happens." },
      { a: 0, q: "The colour appearing in 'specific parts' shows that water…", o: ["travels in specific paths", "spreads evenly through all cells", "does not move", "evaporates"], e: "Not everywhere." },
      { a: 0, q: "The veins of a leaf are…", o: ["the water paths inside the leaf", "stomata", "small roots", "seeds"], e: "They turned red." },
      { a: 0, q: "Which tool lets us see the red parts clearly?", o: ["A magnifying glass or microscope", "The eye from far away", "A thermometer", "A balance"], e: "Tools for examining." },
      { q: "The veins of the leaf turn red in the activity.", t: true, e: "An observation of the activity." }
    ]},
    { name: "Conclusion", questions: [
      { a: 0, q: "What is the conclusion of the activity?", o: ["There are paths inside the root, stem and leaves through which water travels", "Water does not enter the plant", "Water stays in the root", "The red colour is food"], e: "The conclusion of the activity." },
      { a: 0, q: "The red colour reaching the leaves shows that…", o: ["water rose from the roots to the leaves", "the leaves make the colour", "the air is red", "the sun coloured them"], e: "The water carried the colour." },
      { a: 0, q: "Where did the coloured water enter?", o: ["Through the roots", "Through the leaves", "Through the stomata", "Through the flowers"], e: "The immersed roots." },
      { q: "The stem of the plant transports water from the root to the leaves.", t: true, e: "Shown by the activity." },
      { a: 0, q: "If the stem were cut in the middle before the activity, the leaves would…", o: ["not receive the red colour", "colour faster", "turn blue", "not be affected"], e: "The path is broken." },
      { a: 0, q: "If we used blue water, the veins would turn…", o: ["blue", "red", "only green", "colourless"], e: "The colour follows the water." },
      { q: "The activity shows the order: root, then stem, then leaves.", t: true, e: "The colour appeared in all three." },
      { a: 0, q: "Why can we not see the path of ordinary (uncoloured) water inside a plant?", o: ["Because it is colourless", "Because it does not move", "Because there is little of it", "Because it is hot"], e: "That is why we colour it." },
      { a: 0, q: "The paths in the stem are connected to the paths in the…", o: ["root and leaves", "soil only", "air", "nothing"], e: "One network." },
      { q: "The coloured water reached the leaves through the air.", t: false, e: "Through the paths inside the plant." }
    ]},
    { name: "Jobs of the plant parts", questions: [
      { a: 0, q: "What is the function of the root?", o: ["It absorbs water from the soil", "It makes food with light", "It releases water vapour", "It makes seeds"], e: "It also holds the plant in place." },
      { a: 0, q: "What is the function of the stem in water transport?", o: ["It transports water from the root to the leaves", "It absorbs water from the soil", "It releases vapour", "It stores all the water"], e: "The link between root and leaves." },
      { a: 0, q: "What do leaves do with the water that reaches them?", o: ["They use part in photosynthesis and release the excess by transpiration", "They send it all back to the root", "They freeze it", "They turn it into iodine"], e: "Linking the lessons." },
      { a: 0, q: "The plant absorbs water from the soil through…", o: ["roots", "stems", "leaves", "flowers"], e: "Choose the correct answer." },
      { q: "The leaves absorb water from the soil.", t: false, e: "The roots absorb it." },
      { a: 0, q: "Which part is under the soil?", o: ["The root", "The leaf", "The flower", "The fruit"], e: "To absorb water." },
      { a: 0, q: "Which part carries the leaves and lifts them towards the light?", o: ["The stem", "The root", "The seed", "The stoma"], e: "And it carries water to them." },
      { q: "Roots also fix the plant in the soil.", t: true, e: "A second function." },
      { a: 0, q: "A round cut with regular red parts was taken from a plant in coloured water. It could be a cut of the…", o: ["stem", "flower", "dry seed", "fruit"], e: "The water paths in the stem." },
      { a: 0, q: "If the roots of a plant are damaged, it…", o: ["wilts because water does not reach it", "grows faster", "transpires more", "is not affected"], e: "No absorption." }
    ]},
    { name: "Papyrus and uses", questions: [
      { a: 0, q: "What did ancient Egyptians make from the papyrus plant?", o: ["Paper", "Glass", "Iron", "Woollen clothes"], e: "Papyrus paper." },
      { a: 0, q: "Where does papyrus grow?", o: ["Near the water", "In the heart of the desert", "On snowy mountains", "Under the sea"], e: "On the banks of the Nile." },
      { a: 0, q: "What are the strong, straight water paths inside the papyrus stem called?", o: ["Xylem vessels", "Stomata", "Villi", "Alveoli"], e: "They carry water upwards." },
      { a: 0, q: "What is the function of xylem vessels?", o: ["They carry water from the roots to the top of the plant", "They make food", "They release vapour", "They absorb light"], e: "Water paths." },
      { q: "Papyrus is a very short plant of only a few centimetres.", t: false, e: "It grows many metres tall." },
      { a: 0, q: "A white flower has its stem placed in blue water for a day. What do we expect?", o: ["Blue appears in its petals", "It stays completely white", "It turns red", "It melts"], e: "Coloured water rises in the stem." },
      { a: 0, q: "Why do we put cut flowers in a vase of water?", o: ["So water rises in their stems and they stay fresh", "To drown them", "To colour them", "So they grow roots at once"], e: "The stem transports water." },
      { a: 0, q: "Celery is put in coloured water, and then its stem is cut. We see…", o: ["coloured dots, which are the water paths", "nothing", "the whole stem black", "stomata"], e: "A well-known home experiment." },
      { q: "In very tall trees, water reaches the top through paths in their stems.", t: true, e: "Xylem vessels." },
      { q: "Xylem vessels carry water from the leaves to the roots.", t: false, e: "From the roots upwards." }
    ]},
    { name: "Chapter 6 challenge", questions: [
      { a: 0, q: "What are the pores through which water vapour leaves the leaves called?", o: ["Stomata", "Veins", "Roots", "Xylem vessels"], e: "Revision of the transpiration lesson." },
      { a: 0, q: "The full journey of a drop of water:", o: ["Soil, root, stem, leaf, stomata, air", "Air, leaf, stem, root, soil", "Soil, leaf, root, air", "Stem, soil, leaf, root"], e: "Linking the two lessons." },
      { a: 0, q: "Plant (A) is in red water with its roots; plant (B), with its roots cut off, is also in red water. In which does the colour rise?", o: ["In both, because the stem has paths", "Only in (A)", "Only in (B)", "In neither"], e: "A cut stem also draws up water (like flowers in a vase)." },
      { q: "Transpiration from the leaves helps to pull water up through the paths.", t: true, e: "Water leaving at the top pulls water up from below." },
      { a: 0, q: "Which statement is wrong?", o: ["Water moves from the leaves to the roots to leave into the soil", "Roots absorb water", "Veins are the water paths in a leaf", "Stomata are exits for vapour"], e: "The direction is from roots to leaves." },
      { a: 0, q: "A deep ring is cut all the way round a tree's stem, cutting the water paths. What happens to its leaves?", o: ["They wilt", "They flourish", "They change colour", "Nothing"], e: "Water cannot reach them." },
      { a: 0, q: "What structure does a round cut with red dots (from a plant in coloured water) point to?", o: ["Stem", "Stomata", "Leaf", "Flower"], e: "From the general exercises." },
      { q: "A plant needs water for photosynthesis, and it arrives through paths from the roots.", t: true, e: "A link with Chapter 5." },
      { a: 0, q: "Two processes move water in a plant: ____ from below and ____ from above.", o: ["absorption by roots / transpiration from leaves", "transpiration / absorption", "respiration / digestion", "photosynthesis / burning"], e: "Water coming in and going out." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Water travels in paths from the roots to the stems and then the leaves", "Water stays in the roots", "Water enters through the leaves", "There are no paths in a plant"], e: "The path of water." }
    ]}
  ]
});
