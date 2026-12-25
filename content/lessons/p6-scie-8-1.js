registerLesson({
  id: "p6-scie-8-1",
  lang: "en",
  title: "Desert and Nile Food Chains",
  intro: "Egypt has two very different worlds: a Nile full of water and life, and a dry, quiet desert. But the same game goes on in both: who eats whom!",
  sections: [
    {
      icon: "🇪🇬", h: "Food chains in Egypt",
      html: `<p>We have learned that all food chains:</p>
      <ul>
        <li>start with <b>plants or algae</b>, because they can make their own food;</li>
        <li>transfer energy and food from plants to herbivores to carnivores.</li>
      </ul>
      <p>Food chains differ according to the <b>environments</b> in which living organisms live, such as:</p>
      <ul>
        <li><b>aquatic environments</b>, such as the Nile River environment;</li>
        <li><b>desert environments</b>.</li>
      </ul>`
    },
    {
      icon: "🐊", h: "First: the Nile River environment",
      html: `<p>The food chain starts with <b>algae and small aquatic plants</b>, and ends with a <b>top carnivore</b>, such as the large crocodile.</p>
      ${chainSVG([
        { t: "Algae", s: "plant (producer)", c: "#b7e4c7" },
        { t: "Nile tilapia", s: "herbivore" },
        { t: "Nile perch", s: "carnivore", c: "#fde2e4" },
        { t: "Nile crocodile", s: "top carnivore", c: "#f7c6cc" }
      ], true, "A food chain in the Nile: algae, Nile tilapia, Nile perch, Nile crocodile")}`
    },
    {
      icon: "🏜️", h: "Second: the desert environment",
      html: `<p>The food chain starts with <b>shrubs and desert grasses</b>, followed by herbivores such as <b>grasshoppers and jerboas</b>, and ends with top carnivores such as <b>fennec foxes</b> and <b>Egyptian vultures</b>.</p>
      ${chainSVG([
        { t: "Shrubs", s: "plant (producer)", c: "#b7e4c7" },
        { t: "Jerboa", s: "herbivore" },
        { t: "Snake", s: "carnivore", c: "#fde2e4" },
        { t: "Fennec fox", s: "top carnivore", c: "#f7c6cc" }
      ], true, "A food chain in the desert: shrubs, jerboa, snake, fennec fox")}
      <div class="tip">⚠️ When an organism disappears from a food chain, this causes an <b>imbalance in the environment</b>, because other living organisms that depend on this organism are affected.</div>`
    },
    {
      icon: "🔎", h: "Let's expand",
      html: `<p>A third chain on the banks of the Nile: <b>Papyrus → Grasshopper → Frog → Heron</b>.</p>
      <p>In a food chain we can also name the organisms like this:</p>
      <ul>
        <li><b>Producers:</b> plants and algae, because they make their own food.</li>
        <li><b>Consumers:</b> animals, because they cannot make their own food. They include <b>primary</b> consumers (feed on producers), <b>secondary</b> consumers (feed on primary consumers) and <b>tertiary</b> consumers (feed on secondary consumers).</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Aquatic environment", d: "An environment whose organisms live in water, such as the Nile River." },
    { t: "Desert environment", d: "A dry environment with little water and few plants." },
    { t: "Top carnivore", d: "A carnivore at the top of the chain that no other animal in it eats." },
    { t: "Jerboa", d: "A small desert rodent that feeds on shrub seeds." },
    { t: "Environmental imbalance", d: "The disturbance that happens when an organism disappears from a food chain." },
    { t: "Producer and consumer", d: "A producer makes its own food; a consumer depends on others." }
  ],
  levels: [
    { name: "Chains differ with the environment", questions: [
      { a: 0, q: "What do all food chains start with?", o: ["Plants or algae", "Carnivores", "Herbivores", "Rocks"], e: "They make their own food." },
      { a: 0, q: "Why do food chains start with plants or algae?", o: ["Because they can make their own food", "Because they are the biggest", "Because they are the fastest", "Because they eat animals"], e: "They produce food." },
      { a: 0, q: "Why do food chains differ from place to place?", o: ["Because the environments where organisms live are different", "Because the colours differ", "Because city names differ", "They do not differ"], e: "Each environment has its own organisms." },
      { a: 0, q: "Which of these is an aquatic environment in Egypt?", o: ["The Nile River", "The Western Desert", "Mount Sinai", "Dry oases"], e: "A water environment." },
      { a: 0, q: "Which two environments did we study food chains for in Egypt?", o: ["The Nile River and the desert", "Forest and ice", "Ocean and mountain", "Pole and forest"], e: "The subject of the lesson." },
      { q: "Food chains are the same in every environment.", t: false, e: "They differ with the environment." },
      { q: "Energy and food are transferred from plants to herbivores to carnivores.", t: true, e: "A fixed order." },
      { a: 0, q: "A desert environment has…", o: ["little water and few plants", "a lot of water", "permanent snow", "thick forests"], e: "A dry environment." },
      { q: "The food chain begins with a top carnivore.", t: false, e: "It begins with a plant or alga." },
      { a: 0, q: "The organisms in every environment are connected by…", o: ["feeding relationships", "similar names", "one colour", "nothing"], e: "Food chains." }
    ]},
    { name: "Living organisms of the Nile", questions: [
      { a: 0, q: "What does the food chain in the Nile River start with?", o: ["Algae and small aquatic plants", "Crocodiles", "Big fish", "Birds"], e: "Water producers." },
      { a: 0, q: "A type of herbivore Nile fish that feeds directly on algae and aquatic plants is the…", o: ["Nile tilapia", "Nile perch", "shark", "tuna"], e: "Write the scientific term." },
      { a: 0, q: "Nile perch in the Nile River food chain is considered a…", o: ["carnivore", "herbivore", "food-producing organism", "top carnivore"], e: "It eats tilapia." },
      { a: 0, q: "What is the top carnivore in the Nile food chain?", o: ["The Nile crocodile", "Tilapia", "Algae", "Nile perch"], e: "The top of the chain." },
      { a: 0, q: "Give one example of a top carnivore at the top of the food chain in the Nile River.", o: ["Crocodile", "Tilapia", "Algae", "Water lily"], e: "From the school book." },
      { q: "In the Nile River, crocodiles eat algae directly.", t: false, e: "They eat fish." },
      { a: 0, q: "Which of the following herbivores are found in the Egyptian Nile River environment?", o: ["Nile tilapia", "Fennec fox and snake", "Grasshopper and jerboas", "Fennec fox and frog"], e: "A Nile organism." },
      { a: 0, q: "Algae in the Nile get their energy from…", o: ["sunlight", "fish", "the crocodile", "mud"], e: "By photosynthesis." },
      { a: 0, q: "Nile perch gets its energy from…", o: ["Nile tilapia", "algae directly", "the crocodile", "the Sun directly"], e: "It eats tilapia." },
      { q: "Nile tilapia is a herbivore.", t: true, e: "It feeds on algae." }
    ]},
    { name: "The Nile chain in order", questions: [
      { a: 0, q: "What is the correct order of the Nile food chain?", o: ["Algae → Nile tilapia → Nile perch → Crocodile", "Crocodile → Nile perch → Tilapia → Algae", "Algae → Crocodile → Tilapia → Nile perch", "Tilapia → Algae → Crocodile → Nile perch"], e: "From the producer to the top." },
      { a: 0, q: "What eats the algae?", o: ["Nile tilapia", "The crocodile", "Nile perch", "Nothing"], e: "The herbivore." },
      { a: 0, q: "What eats the tilapia?", o: ["Nile perch", "Algae", "Jerboa", "Grasshopper"], e: "A carnivore." },
      { a: 0, q: "What eats the Nile perch?", o: ["The Nile crocodile", "Tilapia", "Algae", "The fennec fox"], e: "The top carnivore." },
      { a: 0, q: "How many organisms are in the Nile chain given?", o: ["Four", "Two", "Three", "Seven"], e: "Algae, tilapia, perch, crocodile." },
      { a: 0, q: "The arrow between tilapia and Nile perch points to the…", o: ["Nile perch", "tilapia", "algae", "there is no arrow"], e: "From the eaten to the eater." },
      { q: "The first organism in the Nile chain is the crocodile.", t: false, e: "The first is algae." },
      { a: 0, q: "Energy reaches the crocodile after passing through…", o: ["algae, then tilapia, then Nile perch", "only Nile perch", "only the Sun", "only water"], e: "Through the links of the chain." },
      { q: "The crocodile is at the end of the Nile chain.", t: true, e: "A top carnivore." },
      { q: "(Algae → Crocodile → Tilapia → Nile perch) is a correct order for the Nile chain.", t: false, e: "The order is wrong." }
    ]},
    { name: "Living organisms of the desert", questions: [
      { a: 0, q: "What does the food chain in the desert start with?", o: ["Shrubs and desert grasses", "The fennec fox", "The snake", "The vulture"], e: "Desert plants." },
      { a: 0, q: "Which of these is a herbivore in the desert?", o: ["Jerboa", "Fennec fox", "Egyptian vulture", "Snake"], e: "With the grasshopper." },
      { a: 0, q: "Which of these is a top carnivore in the desert?", o: ["Fennec fox", "Jerboa", "Grasshopper", "Shrubs"], e: "With the Egyptian vulture." },
      { a: 0, q: "A small rodent that lives in the desert, feeds on shrub seeds, and gets eaten by snakes is the…", o: ["jerboa", "tilapia", "frog", "pet rabbit"], e: "Write the scientific term." },
      { a: 0, q: "Give one example of a herbivore that eats plants in the desert food chain.", o: ["Jerboa or grasshopper", "Fennec fox", "Vulture", "Crocodile"], e: "From the school book." },
      { q: "In the desert, fennec foxes eat small animals like jerboas.", t: true, e: "The correct statement." },
      { a: 0, q: "The Egyptian vulture in the desert is a…", o: ["carnivore", "herbivore", "plant", "alga"], e: "A bird of prey." },
      { a: 0, q: "Which group are all desert organisms?", o: ["Shrubs, jerboa, snake, fennec fox", "Algae, tilapia, crocodile", "Water lily, frog, heron", "Nile perch, tilapia, algae"], e: "The desert chain." },
      { q: "The fennec fox lives in the Nile River.", t: false, e: "It lives in the desert." },
      { a: 0, q: "Cactus and desert grasses in the desert chain are…", o: ["plants (producers)", "herbivores", "carnivores", "top carnivores"], e: "The beginning of the chain." }
    ]},
    { name: "The desert chain in order", questions: [
      { a: 0, q: "What is the correct order of a desert food chain?", o: ["Shrubs → Jerboa → Snake → Fennec fox", "Jerboa → Fennec fox → Shrubs → Snake", "Fennec fox → Snake → Jerboa → Shrubs", "Shrubs → Fennec fox → Snake → Jerboa"], e: "From the producer to the top." },
      { a: 0, q: "What eats the shrub seeds?", o: ["The jerboa", "The fennec fox", "The snake", "The vulture"], e: "A herbivore." },
      { a: 0, q: "What eats the jerboa in the chain given?", o: ["The snake", "The shrubs", "The grasshopper", "Tilapia"], e: "A carnivore." },
      { a: 0, q: "What eats the snake in the chain given?", o: ["The fennec fox", "The jerboa", "The shrubs", "The grasshopper"], e: "A top carnivore." },
      { a: 0, q: "Where does the jerboa get its energy?", o: ["From shrubs", "From the snake", "From the fennec fox", "From sand"], e: "It eats plants." },
      { q: "In the desert, energy is transferred from shrubs to the jerboa.", t: true, e: "The first transfer." },
      { q: "(Jerboa → Fennec fox → Shrubs → Snake) is a correct order.", t: false, e: "It must begin with shrubs." },
      { a: 0, q: "The last organism in the desert chain given is the…", o: ["fennec fox", "shrubs", "jerboa", "snake"], e: "The top of the chain." },
      { a: 0, q: "The snake in this chain is a…", o: ["carnivore", "herbivore", "producer", "plant"], e: "It eats the jerboa." },
      { a: 0, q: "How are the Nile chain and the desert chain alike?", o: ["Both begin with a producer and end with a top carnivore", "Both are in water", "Both have the same organisms", "They are not alike"], e: "The same structure." }
    ]},
    { name: "The top carnivore", questions: [
      { a: 0, q: "What is a top carnivore?", o: ["A carnivore at the top of the chain that no other animal in it eats", "An animal that eats grass", "A big plant", "A small animal"], e: "The top of the chain." },
      { q: "A top carnivore is found at the start of a food chain, before the plants.", t: false, e: "It is found at the end of the chain." },
      { a: 0, q: "Where is the top carnivore in a chain?", o: ["At its end", "At its beginning", "In its middle", "Outside it"], e: "The top." },
      { a: 0, q: "The top carnivore in the Nile is the ____ and in the desert the ____.", o: ["crocodile / fennec fox", "tilapia / jerboa", "algae / shrubs", "Nile perch / grasshopper"], e: "The top of each chain." },
      { a: 0, q: "Nile perch in the Nile chain is…", o: ["a carnivore but not the top one", "a top carnivore", "a herbivore", "a producer"], e: "The crocodile eats it." },
      { q: "The absence of top carnivores affects the environmental balance.", t: true, e: "The numbers of their prey rise." },
      { a: 0, q: "If the crocodile disappeared, the number of Nile perch at first would…", o: ["increase", "decrease", "disappear", "not change"], e: "Nothing would eat it." },
      { a: 0, q: "A top carnivore gets its energy from…", o: ["other animals", "the Sun directly", "plants directly", "soil"], e: "It is a carnivore." },
      { q: "The Egyptian vulture can be a top carnivore in the desert.", t: true, e: "With the fennec fox." },
      { a: 0, q: "Which organism is NOT a top carnivore?", o: ["Jerboa", "Nile crocodile", "Fennec fox", "Egyptian vulture"], e: "A jerboa is a herbivore." }
    ]},
    { name: "Imbalance", questions: [
      { a: 0, q: "What happens when an organism disappears from a food chain?", o: ["An imbalance in the environment", "The environment always improves", "Nothing", "All organisms increase"], e: "Organisms that depend on it are affected." },
      { a: 0, q: "Why does an imbalance happen when an organism disappears?", o: ["Because other organisms that depend on it are affected", "Because the Sun sets", "Because water freezes", "Because air disappears"], e: "Give a reason." },
      { a: 0, q: "What happens to Nile perch if Nile tilapia disappeared from the waters of the Nile River?", o: ["It has less food, so its number falls", "Its number rises", "It eats algae", "Nothing"], e: "What happens if." },
      { a: 0, q: "What happens to the algae if tilapia disappeared?", o: ["They increase, because their eater has gone", "They disappear", "They turn into fish", "Nothing"], e: "Fewer are eaten." },
      { a: 0, q: "What happens if sunlight is completely blocked from plants located at the beginning of the food chain?", o: ["The plants die and the whole chain is affected", "They grow faster", "Only the plants are affected", "Nothing"], e: "Plants are the base of the chain." },
      { a: 0, q: "If all the plants in the desert died out, what would happen to the carnivores?", o: ["They are affected, because the herbivores they eat decrease", "They flourish", "They eat sand", "Nothing"], e: "The chain is linked." },
      { q: "The disappearance of one organism does not affect the rest of the chain.", t: false, e: "It affects those that depend on it." },
      { a: 0, q: "If snakes disappeared from the desert, the number of jerboas at first would…", o: ["increase", "decrease", "disappear", "not change"], e: "Fewer eaters." },
      { q: "Over-hunting of an animal can cause an imbalance in the environment.", t: true, e: "A link of the chain is lost." },
      { a: 0, q: "How do we keep the environment balanced?", o: ["By protecting living organisms and not wiping them out", "By hunting all animals", "By cutting all plants", "By polluting water"], e: "Every organism has a role." }
    ]},
    { name: "Other chains in Egypt", questions: [
      { a: 0, q: "Complete the chain: Papyrus → Grasshopper → Frog → ____.", o: ["Heron", "Tilapia", "Jerboa", "Algae"], e: "A water bird." },
      { a: 0, q: "In (Papyrus → Grasshopper → Frog → Heron), which is the herbivore?", o: ["The grasshopper", "The frog", "The heron", "The papyrus"], e: "It eats papyrus." },
      { a: 0, q: "In the same chain, papyrus is a…", o: ["producer plant", "herbivore", "carnivore", "alga"], e: "The beginning of the chain." },
      { a: 0, q: "The heron in this chain is a…", o: ["top carnivore", "herbivore", "producer", "plant"], e: "The top of the chain." },
      { a: 0, q: "A second Nile chain: Algae → Tilapia → Nile perch → ____.", o: ["Crocodile", "Fennec fox", "Jerboa", "Grasshopper"], e: "A top carnivore." },
      { a: 0, q: "A desert chain: Shrubs → Jerboa → Snake → ____.", o: ["Fennec fox", "Crocodile", "Tilapia", "Frog"], e: "The top of the desert chain." },
      { q: "The frog eats the grasshopper in the chain on the Nile bank.", t: true, e: "A carnivore." },
      { a: 0, q: "Papyrus grows…", o: ["near the water on the banks of the Nile", "in the dry heart of the desert", "on mountain tops", "on the sea bed"], e: "A water plant." },
      { q: "The same organism (such as the grasshopper) can be found in more than one food chain.", t: true, e: "In the desert and on the Nile bank." },
      { a: 0, q: "Which chain is wrong?", o: ["Crocodile → Nile perch → Tilapia → Algae", "Algae → Tilapia → Nile perch → Crocodile", "Papyrus → Grasshopper → Frog → Heron", "Shrubs → Jerboa → Snake → Fennec fox"], e: "It is reversed." }
    ]},
    { name: "Producer and consumer", questions: [
      { a: 0, q: "Why are plants and algae called producers?", o: ["Because they make their own food", "Because they produce meat", "Because they eat others", "Because they are big"], e: "They produce food." },
      { a: 0, q: "Why are animals called consumers?", o: ["Because they cannot make their own food", "Because they make their own food", "Because they are plants", "Because they are small"], e: "They consume ready-made food." },
      { a: 0, q: "Primary consumers are animals that feed on…", o: ["producers", "secondary consumers", "tertiary consumers", "rocks"], e: "Herbivores." },
      { a: 0, q: "Secondary consumers feed on…", o: ["primary consumers", "producers", "tertiary consumers", "the Sun"], e: "Carnivores." },
      { a: 0, q: "Tertiary consumers feed on…", o: ["secondary consumers", "producers", "only primary consumers", "water"], e: "Often top carnivores." },
      { a: 0, q: "In (Papyrus → Grasshopper → Frog → Heron), the grasshopper is a…", o: ["primary consumer", "producer", "secondary consumer", "tertiary consumer"], e: "It eats the producer." },
      { a: 0, q: "In the same chain, the frog is a…", o: ["secondary consumer", "primary consumer", "producer", "tertiary consumer"], e: "It eats the primary consumer." },
      { a: 0, q: "In the same chain, the heron is a…", o: ["tertiary consumer", "primary consumer", "producer", "secondary consumer"], e: "It eats the secondary consumer." },
      { q: "Algae are consumers.", t: false, e: "They are producers." },
      { q: "All animals are consumers.", t: true, e: "They do not make their own food." }
    ]},
    { name: "Chapter 8 challenge", questions: [
      { a: 0, q: "Which of these four chains is a correct desert chain?", o: ["Shrubs → Jerboa → Snake → Fennec Fox", "Jerboa → Fennec Fox → Shrubs → Snake", "Crocodile → Nile perch → Tilapia → Algae", "Algae → Crocodile → Tilapia → Nile perch"], e: "It starts with a desert plant and ends with a top carnivore." },
      { q: "A top carnivore has no importance, and its disappearance changes nothing in the environment.", t: false, e: "Its disappearance upsets the balance." },
      { a: 0, q: "Which pair (organism, environment) is correct?", o: ["(Jerboa, desert)", "(Tilapia, desert)", "(Fennec fox, Nile)", "(Crocodile, desert)"], e: "Each organism in its environment." },
      { a: 0, q: "Pollution of Nile water killed the algae. Who is affected?", o: ["The whole chain: tilapia, then Nile perch, then the crocodile", "Only the crocodile", "Nobody", "The fennec fox"], e: "Algae are the base of the chain." },
      { a: 0, q: "Hunters caught most of the fennec foxes. What do we expect?", o: ["Their prey increase and the balance is upset", "The desert improves", "The shrubs vanish at once for no reason", "Nothing changes"], e: "An imbalance." },
      { a: 0, q: "What is different between the Nile chain and the desert chain?", o: ["The kind of organisms in each link", "Having a producer at the start", "The direction of energy transfer", "Having a carnivore at the end"], e: "Same structure, different organisms." },
      { a: 0, q: "Which statement is wrong?", o: ["Tilapia is a top carnivore", "Algae are producers", "The jerboa is a herbivore", "The fennec fox is a carnivore"], e: "Tilapia is a herbivore." },
      { q: "The Sun is the first source of energy in both the Nile and desert chains.", t: true, e: "Through the producers." },
      { a: 0, q: "Which statement correctly explains the food chains in Egypt?", o: ["In the desert, fennec foxes eat small animals like jerboas", "In the Nile River, crocodiles eat algae directly", "Chains begin with crocodiles", "The desert has no food chains"], e: "From the school book." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Each environment in Egypt has its chains: they start with a producer and end with a top carnivore, and losing any link upsets the balance", "All chains are identical", "Chains begin with the crocodile", "The desert has no food chains"], e: "Desert and Nile food chains." }
    ]}
  ]
});
