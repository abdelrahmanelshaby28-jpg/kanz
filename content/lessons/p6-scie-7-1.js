registerLesson({
  id: "p6-scie-7-1",
  lang: "en",
  title: "Food Chain",
  intro: "Who eats whom? A simple question, but its answer draws the map of all life: from a small blade of grass to an owl flying at night!",
  sections: [
    {
      icon: "🔗", h: "Feeding relationships between living organisms",
      html: `<p>Plants make their own food by photosynthesis. But many living organisms cannot make their own food, so they depend on other organisms for nutrition.</p>
      <p>Living organisms are connected through <b>feeding relationships</b>, and the simplest form of these relationships is called a <b>food chain</b>.</p>
      <p>A <b>food chain</b> is a way that shows the transfer of energy from one living organism to another. Or: a way that shows the feeding relationship between "the eater" and "the be eaten" living organisms.</p>`
    },
    {
      icon: "➡️", h: "An example, and the arrows",
      html: `${chainSVG([
        { t: "Grass", c: "#b7e4c7" }, { t: "Grasshopper" }, { t: "Frog", c: "#fde2e4" }, { t: "Snake", c: "#fde2e4" }, { t: "Owl", c: "#fde2e4" }
      ], true, "A food chain: grass, grasshopper, frog, snake, owl")}
      <p>Grass uses sunlight to make its food, the grasshopper eats the grass, the frog eats the grasshopper, the snake eats the frog and the owl eats the snake.</p>
      <p>A food chain is represented using <b>arrows</b>. The arrows show the <b>direction of energy transfer</b>, from the organism that is <b>eaten</b> to the organism that <b>eats</b> it.</p>`
    },
    {
      icon: "🧩", h: "Components of the food chain",
      html: `<div class="table-wrap"><table>
        <tr><th>Order</th><th>Component</th><th>Meaning</th><th>Examples</th></tr>
        <tr><td>First</td><td><b>Plants</b></td><td>Living organisms that make their own food by photosynthesis. They are the beginning of the food chain</td><td>On land: grass, wheat, maize, trees. In water: small aquatic plants, water plants, algae</td></tr>
        <tr><td>Second</td><td><b>Herbivores</b></td><td>Animals that eat plants to get energy. They come after plants</td><td>Gazelle, rabbit, grasshopper</td></tr>
        <tr><td>Third</td><td><b>Carnivores</b></td><td>Animals that eat other animals to get energy. They come after herbivores</td><td>Eagle, snake, frog</td></tr>
      </table></div>
      <div class="tip">💡 <b>Algae</b> are plant-like organisms that live mostly in water and make their own food using sunlight.</div>`
    }
  ],
  terms: [
    { t: "Food chain", d: "A way that shows the transfer of energy from one living organism to another." },
    { t: "Feeding relationships", d: "The links between living organisms through food." },
    { t: "Plants", d: "They make their own food by photosynthesis; the food chain begins with them." },
    { t: "Herbivores", d: "Animals that eat plants to get energy." },
    { t: "Carnivores", d: "Animals that eat other animals to get energy." },
    { t: "Algae", d: "Plant-like organisms that live mostly in water and make their own food." }
  ],
  levels: [
    { name: "What is a food chain?", questions: [
      { a: 0, q: "What is a food chain?", o: ["A way that shows the transfer of energy from one living organism to another", "A way of cooking food", "A chain made of iron", "The water cycle"], e: "The definition of a food chain." },
      { a: 0, q: "The relationship between 'the eater and the be eaten' living organisms represents the…", o: ["food chain", "water cycle", "photosynthesis", "respiration"], e: "Another definition of the chain." },
      { a: 0, q: "What connects living organisms in this lesson?", o: ["Feeding relationships", "Colours", "Sizes", "Sounds"], e: "Who eats whom." },
      { a: 0, q: "The simplest form of feeding relationships is called a…", o: ["food chain", "blood circulation", "digestive tract", "fire triangle"], e: "As the lesson says." },
      { q: "All living organisms make their own food.", t: false, e: "Many depend on others." },
      { q: "The 'eater and be eaten' relationship represents the food chain.", t: true, e: "A correct definition." },
      { a: 0, q: "What is transferred from one organism to another in a food chain?", o: ["Energy", "Light directly", "Air", "Soil"], e: "The energy in food." },
      { a: 0, q: "Why do many living organisms depend on others for food?", o: ["They cannot make their own food", "They are lazy", "They do not need energy", "They are plants"], e: "Only plants make their own food." },
      { a: 0, q: "What do we call the feeding relationship between living organisms?", o: ["Food chain", "Evaporation", "Transpiration", "Excretion"], e: "From the school book questions." },
      { q: "A food chain represents the feeding relationship and energy transfer between different living organisms.", t: true, e: "Its job." }
    ]},
    { name: "An example from nature", questions: [
      { a: 0, q: "In the chain (grass → grasshopper → frog → snake → owl), what eats the grass?", o: ["The grasshopper", "The frog", "The snake", "The owl"], e: "The grasshopper is a herbivore." },
      { a: 0, q: "What eats the grasshopper in this chain?", o: ["The frog", "The grass", "The owl", "The snake"], e: "Frogs eat insects." },
      { a: 0, q: "What eats the frog in this chain?", o: ["The snake", "The grasshopper", "The grass", "Nothing"], e: "The snake." },
      { a: 0, q: "What eats the snake in this chain?", o: ["The owl", "The frog", "The grasshopper", "The grass"], e: "The end of the chain." },
      { a: 0, q: "Where does the grass get its energy?", o: ["From sunlight", "From the grasshopper", "From the frog", "From the owl"], e: "By photosynthesis." },
      { q: "The owl eats the grass directly in this chain.", t: false, e: "It eats the snake." },
      { a: 0, q: "How many living organisms are in this chain?", o: ["Five", "Three", "Two", "Ten"], e: "Grass, grasshopper, frog, snake, owl." },
      { a: 0, q: "Which organism in this chain makes its own food?", o: ["The grass", "The grasshopper", "The snake", "The owl"], e: "The plant." },
      { a: 0, q: "In the food chain (grass → grasshopper → frog), the organism that obtains energy directly from the grasshopper is classified as a…", o: ["carnivore", "herbivore", "top carnivore", "non-living thing"], e: "The frog eats an animal." },
      { q: "Energy in this chain flows: grass, then grasshopper, then frog, then snake, then owl.", t: true, e: "The flow of energy." }
    ]},
    { name: "The arrows", questions: [
      { a: 0, q: "What is used to represent a food chain in a drawing?", o: ["Arrows", "Only circles", "Only numbers", "Only colours"], e: "Arrows between the organisms." },
      { a: 0, q: "The arrow in the food chain diagram indicates the direction of the transfer of…", o: ["energy", "oxygen", "water", "wind"], e: "The job of the arrow." },
      { a: 0, q: "The arrow points from…", o: ["the organism that is eaten to the organism that eats it", "the eater to the eaten", "always big to small", "top to bottom"], e: "The direction of energy." },
      { a: 0, q: "In the food chain, the arrow points from the ____ to the carnivore.", o: ["herbivore", "Sun", "soil", "water"], e: "Complete the sentence." },
      { q: "Arrows are drawn from the one that eats to the one that is eaten.", t: false, e: "It is the other way round." },
      { q: "Arrows are used in the food chain to show the direction of energy transfer.", t: true, e: "Correct." },
      { a: 0, q: "In (rabbit → fox), the arrow means that…", o: ["the fox eats the rabbit and gets the energy", "the rabbit eats the fox", "the rabbit is bigger than the fox", "the fox runs from the rabbit"], e: "Energy goes to the eater." },
      { a: 0, q: "Why do we use arrows in food chain drawings?", o: ["To show the direction of energy transfer from the eaten to the eater", "For decoration", "To show the ages of the organisms", "To show colours"], e: "Give a reason." },
      { q: "In the food chain, the arrow points from the carnivore to the herbivore.", t: false, e: "From the herbivore to the carnivore." },
      { a: 0, q: "In (wheat → mouse), the arrow shows energy moving to the…", o: ["mouse", "wheat", "Sun", "soil"], e: "The mouse eats the wheat." }
    ]},
    { name: "Components of the chain", questions: [
      { a: 0, q: "What are the components of a food chain, in order?", o: ["Plants, herbivores, carnivores", "Carnivores, plants, herbivores", "Herbivores, carnivores, plants", "Plants, carnivores, herbivores"], e: "The order of the components." },
      { a: 0, q: "A food chain may begin with…", o: ["plants", "herbivores", "carnivores", "top carnivores"], e: "The beginning of the chain." },
      { a: 0, q: "What comes after plants?", o: ["Herbivores", "Carnivores", "The Sun", "Fungi"], e: "The second component." },
      { a: 0, q: "What comes after herbivores?", o: ["Carnivores", "Plants", "Algae", "Soil"], e: "The third component." },
      { a: 0, q: "Living organisms that all food chains begin with are…", o: ["plants", "insects", "birds", "fish"], e: "Write the scientific term." },
      { q: "A food chain begins with strong carnivores.", t: false, e: "It begins with plants." },
      { a: 0, q: "What kind of living organisms are the beginning of the food chain?", o: ["Plants that produce nutrients using sunlight", "Strong carnivores", "Herbivores like insects", "Humans"], e: "The food producers." },
      { a: 0, q: "Which of the following food chains shows the correct order of energy flow?", o: ["Plants → Herbivores → Carnivores", "Herbivores → Plants → Carnivores", "Plants → Carnivores → Herbivores", "Herbivores → Carnivores → Plants"], e: "The order of energy." },
      { q: "A food chain has three main components.", t: true, e: "Plants, herbivores and carnivores." },
      { a: 0, q: "Which component is the source of food for all the others?", o: ["Plants", "Herbivores", "Carnivores", "None"], e: "They make food from sunlight." }
    ]},
    { name: "Plants", questions: [
      { a: 0, q: "What are plants in a food chain?", o: ["Living organisms that make their own food by photosynthesis", "Organisms that eat animals", "Organisms that eat plants", "Non-living things"], e: "Their definition." },
      { a: 0, q: "Plants use ____ to produce nutrients inside their bodies.", o: ["sunlight", "rocks", "insects", "dust"], e: "In photosynthesis." },
      { a: 0, q: "Which of the following living organisms can form its own food?", o: ["Grass", "A worm", "A bird", "A mouse"], e: "A plant." },
      { q: "Worms can make their own food using sunlight.", t: false, e: "Only plants and algae can." },
      { a: 0, q: "Plants get their energy from…", o: ["sunlight", "eating insects", "eating rabbits", "rocks"], e: "The first source of energy." },
      { a: 0, q: "Which of these is a plant that lives on land?", o: ["Wheat", "Seaweed", "Water lily", "Fish"], e: "With grass, maize and trees." },
      { a: 0, q: "Which group are all land plants?", o: ["Grass, wheat, maize, trees", "Rabbit, gazelle, grasshopper", "Eagle, snake, frog", "Algae, fish, snails"], e: "Examples from the lesson." },
      { q: "Butterflies have the ability to produce their own food from sunlight.", t: false, e: "A butterfly is an animal." },
      { a: 0, q: "An organism that makes its own food is also called a food-____ organism.", o: ["producing", "consuming", "hunting", "hiding"], e: "It produces food." },
      { q: "Plants are the base on which all food chains depend.", t: true, e: "The source of energy for the rest." }
    ]},
    { name: "Water plants and algae", questions: [
      { a: 0, q: "Which of these lives in water and makes its own food?", o: ["Algae", "Rabbits", "Grasshoppers", "Eagles"], e: "Water producers." },
      { a: 0, q: "What are algae?", o: ["Plant-like organisms that live mostly in water and make their own food", "Small animals", "Green rocks", "A kind of fish"], e: "The definition of algae." },
      { a: 0, q: "What do algae use to make their food?", o: ["Sunlight", "Fish", "Sand", "Salt"], e: "Like plants." },
      { a: 0, q: "Algae live mostly in…", o: ["water", "the desert", "the air", "only ice"], e: "Water organisms." },
      { q: "Green plants and algae are considered herbivores.", t: false, e: "They make their own food." },
      { a: 0, q: "A food chain in water begins with…", o: ["aquatic plants or algae", "big fish", "birds", "snails"], e: "The food producers." },
      { a: 0, q: "Which of these is a water plant?", o: ["Water lily", "Palm tree", "Wheat", "Cactus"], e: "A plant that floats on water." },
      { a: 0, q: "We can classify ____ as a food-producing organism.", o: ["grass and algae", "a human", "a frog", "a lion"], e: "They make their own food." },
      { q: "Algae make their own food.", t: true, e: "Using sunlight." },
      { q: "A frog is considered a food-producing organism in the food chain (grass → grasshopper → frog).", t: false, e: "The producer is the grass." }
    ]},
    { name: "Herbivores", questions: [
      { a: 0, q: "What are herbivores?", o: ["Animals that eat plants to get energy", "Animals that eat other animals", "Organisms that make their own food", "Rocks"], e: "Their definition." },
      { a: 0, q: "Which animal is a herbivore?", o: ["Rabbit", "Eagle", "Snake", "Lion"], e: "It eats plants." },
      { a: 0, q: "Which group are all herbivores?", o: ["Gazelle, rabbit, grasshopper", "Eagle, snake, frog", "Lion, tiger, fox", "Grass, wheat, maize"], e: "Examples from the lesson." },
      { a: 0, q: "Which of the following animals is classified as a herbivore?", o: ["Grasshoppers", "Lions", "Eagles", "Snakes"], e: "Choose the correct answer." },
      { a: 0, q: "Herbivores obtain energy directly from…", o: ["plants", "sunlight", "animals", "rocks"], e: "They eat plants." },
      { q: "Grasshoppers and rabbits are examples of herbivores.", t: true, e: "Correct." },
      { q: "A giraffe is a carnivore because it feeds on plants.", t: false, e: "An animal that feeds on plants is a herbivore." },
      { a: 0, q: "Herbivores come in the chain…", o: ["after plants", "before plants", "always at the end", "never"], e: "The second component." },
      { a: 0, q: "The following living organisms are considered herbivores, except…", o: ["crocodiles", "deer", "rabbits", "grasshoppers"], e: "A crocodile is a carnivore." },
      { a: 0, q: "A cow eats clover, so it is a…", o: ["herbivore", "carnivore", "plant", "alga"], e: "It feeds on plants." }
    ]},
    { name: "Carnivores", questions: [
      { a: 0, q: "What are carnivores?", o: ["Animals that eat other animals to get energy", "Animals that eat plants", "Organisms that make their own food", "Water plants"], e: "Their definition." },
      { a: 0, q: "Which animal is a carnivore?", o: ["Eagle", "Rabbit", "Gazelle", "Grasshopper"], e: "It hunts animals." },
      { a: 0, q: "Which group are all carnivores?", o: ["Eagle, snake, frog", "Gazelle, rabbit, grasshopper", "Grass, wheat, maize", "Cow, sheep, horse"], e: "Examples from the lesson." },
      { a: 0, q: "Why are snakes and tigers classified as carnivores?", o: ["They feed on other animals", "They eat grass", "They make their own food", "They live in the forest"], e: "Give a reason." },
      { a: 0, q: "The term 'carnivores' is used to describe animals that…", o: ["hunt and eat other animals", "are eaten by herbivores", "depend directly on the Sun for food", "make their own food"], e: "Choose the description." },
      { q: "Snakes and eagles are classified as carnivores.", t: true, e: "Correct." },
      { q: "Foxes and eagles are classified as herbivores because they live in the forest.", t: false, e: "Classification depends on food, not on place." },
      { a: 0, q: "The hawk eats rabbits to get energy; this means that…", o: ["the hawk is a carnivore", "the rabbit is a carnivore", "the hawk produces its food by itself", "the hawk and rabbits are carnivores"], e: "The hawk eats an animal." },
      { a: 0, q: "All of the following are examples of carnivores, except…", o: ["grasses", "hawks", "tigers", "lions"], e: "Grass is a plant." },
      { a: 0, q: "Living organisms that feed on other animals to get energy are…", o: ["carnivores", "herbivores", "plants", "algae"], e: "Write the scientific term." }
    ]},
    { name: "Build a chain", questions: [
      { a: 0, q: "Which of the following represents a correct order for a food chain?", o: ["Grass → Grasshopper → Frog", "Frog → Grasshopper → Grass", "Grasshopper → Grass → Frog", "Grass → Frog → Grasshopper"], e: "Plant, then herbivore, then carnivore." },
      { a: 0, q: "Which of the following represents a correct food chain?", o: ["Grass → Rabbit → Fox → Hawk", "Hawk → Grass → Rabbit → Fox", "Rabbit → Grass → Hawk → Fox", "Hawk → Fox → Rabbit → Grass"], e: "It begins with the plant." },
      { a: 0, q: "Arrange: (grasshopper – wheat – eagle – frog).", o: ["Wheat → Grasshopper → Frog → Eagle", "Grasshopper → Wheat → Eagle → Frog", "Eagle → Frog → Grasshopper → Wheat", "Wheat → Frog → Grasshopper → Eagle"], e: "From the producer to the last eater." },
      { a: 0, q: "In (green plants → rabbit → fox → eagle), which is the herbivore?", o: ["The rabbit", "The fox", "The eagle", "The green plants"], e: "It eats plants." },
      { a: 0, q: "Energy flows directly…", o: ["from the snake to the eagle", "from the eagle to the snake", "from the eagle to the plant", "from the snake to the plant"], e: "From the eaten to the eater." },
      { a: 0, q: "Which of the following organisms gets energy from another living organism?", o: ["Rabbit", "Mango tree", "Grass", "Algae"], e: "The rabbit eats plants." },
      { q: "Energy is transferred from a plant to the herbivore.", t: true, e: "The first transfer in the chain." },
      { a: 0, q: "The chain (maize → mouse → snake) begins with a…", o: ["plant", "herbivore", "carnivore", "top carnivore"], e: "Maize is a plant." },
      { a: 0, q: "In (grass → gazelle → lion), the lion gets its energy from the…", o: ["gazelle", "grass directly", "Sun directly", "soil"], e: "It eats the gazelle." },
      { q: "A food chain can begin with a carnivore.", t: false, e: "It always begins with an organism that makes its own food." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "What happens to the frogs if grasshoppers disappear from (grass → grasshopper → frog → snake)?", o: ["They have less food, so their number falls", "Their number rises", "They eat grass", "Nothing"], e: "Each link depends on the one before." },
      { a: 0, q: "What happens to the grass if grasshoppers disappear from the same chain?", o: ["It increases, because its eater has gone", "It disappears", "It turns into an animal", "Nothing"], e: "Less of it is eaten." },
      { a: 0, q: "Where does the owl's energy at the end of the chain originally come from?", o: ["The Sun, through the plant", "The Moon", "The soil", "The air"], e: "The Sun is the first source of energy." },
      { q: "All food chains depend, in the end, on sunlight.", t: true, e: "Plants need it to make food." },
      { a: 0, q: "Which statement is wrong?", o: ["A frog makes its food by photosynthesis", "A grasshopper is a herbivore", "An eagle is a carnivore", "A chain begins with a plant"], e: "A frog is a carnivore." },
      { a: 0, q: "Humans eat vegetables and also eat meat. So they get energy from…", o: ["plants and animals", "the Sun directly", "rocks", "air"], e: "They feed on both." },
      { a: 0, q: "In a water chain (algae → small fish → big fish), the small fish is a…", o: ["herbivore (it eats algae)", "food producer", "carnivore", "water plant"], e: "It feeds on the producer." },
      { a: 0, q: "Which classification is correct?", o: ["Wheat: plant; rabbit: herbivore; hawk: carnivore", "Wheat: herbivore; rabbit: plant; hawk: carnivore", "Wheat: plant; rabbit: carnivore; hawk: herbivore", "All are carnivores"], e: "According to the kind of food." },
      { q: "Plants obtain energy from sunlight to make their food.", t: true, e: "By photosynthesis." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["A food chain shows the transfer of energy: plant, then herbivore, then carnivore", "All organisms make their own food", "A chain begins with a carnivore", "Arrows point to the one that is eaten"], e: "The food chain." }
    ]}
  ]
});
