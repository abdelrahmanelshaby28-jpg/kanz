registerLesson({
  id: "p6-scie-3-1",
  lang: "en",
  title: "Where Food Goes",
  intro: "Where did the sandwich you ate this morning go? A long journey through a winding pathway inside your body is waiting for it. Let's ride along!",
  sections: [
    {
      icon: "🍞", h: "Why does the body digest food?",
      html: `<p>The human body cannot benefit from food in its complex form. So it breaks it down gradually into simple substances that can be easily absorbed.</p>
      <p><b>Digestion</b> is the process of breaking down food and changing it into a form that is easy to absorb.</p>
      <p>The <b>digestive tract</b> is the path of food inside the body, starting from the <b>mouth</b> to the <b>anus</b>. The system responsible for digestion is called the <b>digestive system</b>.</p>`
    },
    {
      icon: "🛤️", h: "The stations, in order",
      html: `${chainSVG([
        { t: "1 Mouth" }, { t: "2 Pharynx", s: "(throat)" }, { t: "3 Food pipe", s: "(esophagus)" }, { t: "4 Stomach", c: "#fde2e4" }
      ], true, "Mouth, then pharynx, then food pipe, then stomach")}
      ${chainSVG([
        { t: "5 Small intestine", c: "#fde2e4" }, { t: "6 Large intestine", c: "#dbeafe" }, { t: "7 Anus", c: "#e9e6ee" }
      ], true, "Small intestine, then large intestine, then anus")}
      <div class="table-wrap"><table>
        <tr><th>Organ</th><th>What does it do?</th></tr>
        <tr><td><b>1. Mouth</b></td><td>Teeth cut and grind food into small pieces. Saliva mixes with food and helps begin the digestion of starch</td></tr>
        <tr><td><b>2. Pharynx (throat)</b></td><td>It pushes the food into the food pipe</td></tr>
        <tr><td><b>3. Food pipe (esophagus)</b></td><td>A muscular tube that carries food from the pharynx to the stomach</td></tr>
        <tr><td><b>4. Stomach</b></td><td>It secretes digestive juice onto the food</td></tr>
        <tr><td><b>5. Small intestine</b></td><td>Food passes to it from the stomach to complete its digestion. The nutrients from digested food are mainly absorbed in it</td></tr>
        <tr><td><b>6. Large intestine</b></td><td>It absorbs more water from undigested food, which comes out of the body as feces through the anus</td></tr>
      </table></div>`
    },
    {
      icon: "💧", h: "Digestive juices",
      html: `<p>A <b>digestive juice</b> is a liquid that has the function of digesting food. <b>Saliva</b> is the first digestive juice that food meets. It begins the digestion of <b>starch</b>, which is found in foods such as bread and rice.</p>
      <p>Digestive juices are produced not only in the mouth, but also in the <b>stomach</b> and the <b>small intestine</b>.</p>
      <div class="tip">🍞 Try it: chew a piece of bread slowly. You may notice a sweet taste, because saliva changes some of the starch in food into sugar.</div>`
    },
    {
      icon: "🐈", h: "Other living organisms, the same idea",
      html: `<p>A fish and a cat live in different environments, but they digest food in the same way: each has a digestive tract that <b>starts with the mouth and ends with the anus</b>.</p>`
    }
  ],
  terms: [
    { t: "Digestion", d: "Breaking down food and changing it into a form that is easy to absorb." },
    { t: "Digestive tract", d: "The path of food from the mouth to the anus." },
    { t: "Digestive juice", d: "A liquid that has the function of digesting food." },
    { t: "Saliva", d: "A digestive juice in the mouth that begins the digestion of starch." },
    { t: "Food pipe (esophagus)", d: "A muscular tube between the pharynx and the stomach." },
    { t: "Feces", d: "The waste of undigested food that leaves through the anus." }
  ],
  levels: [
    { name: "Digestion and the digestive tract", questions: [
      { a: 0, q: "What is digestion?", o: ["The process of breaking down food and changing it into a form that is easy to absorb", "Air entering the body", "Pumping blood", "Sweating"], e: "This is the definition of digestion." },
      { a: 0, q: "Why does the body digest food?", o: ["It cannot benefit from food in its complex form", "To make the food bigger", "To get rid of the food", "To cool the body"], e: "It turns food into simple substances." },
      { a: 0, q: "What is the digestive tract?", o: ["The path of food inside the body from the mouth to the anus", "The path of air to the lungs", "The path of blood", "The path of urine"], e: "The passage that food travels through." },
      { a: 0, q: "The system responsible for the digestion process is called the…", o: ["digestive system", "respiratory system", "circulatory system", "nervous system"], e: "It includes the digestive tract." },
      { a: 0, q: "The digestive tract starts with the…", o: ["mouth", "stomach", "food pipe", "intestines"], e: "The journey begins in the mouth." },
      { a: 0, q: "The digestive tract ends with the…", o: ["anus", "stomach", "small intestine", "food pipe"], e: "Waste leaves from it." },
      { q: "Food is converted into simple substances during the digestion process.", t: true, e: "So it can be absorbed." },
      { q: "The body benefits from food directly without digestion.", t: false, e: "Food must be broken down first." },
      { a: 0, q: "The process of breaking down food into a simple form is called…", o: ["digestion", "respiration", "excretion", "circulation"], e: "Complete the sentence." },
      { q: "The digestive tract ends with the small intestine.", t: false, e: "It ends with the anus." }
    ]},
    { name: "The order of the journey", questions: [
      { a: 0, q: "What is the correct order that food passes through?", o: ["Mouth, pharynx, food pipe, stomach, small intestine, large intestine", "Mouth, stomach, food pipe, pharynx, small intestine, large intestine", "Mouth, pharynx, food pipe, stomach, large intestine, small intestine", "Mouth, food pipe, pharynx, large intestine, small intestine, stomach"], e: "This is the order of the digestive tract." },
      { a: 0, q: "Where does food go after the mouth?", o: ["The pharynx", "The stomach", "The small intestine", "The large intestine"], e: "The second station." },
      { a: 0, q: "Food passes from the pharynx to the ____ to reach the stomach.", o: ["food pipe", "windpipe", "intestine", "nose"], e: "The food pipe leads to the stomach." },
      { a: 0, q: "Where does food go after the food pipe?", o: ["The stomach", "The pharynx", "The large intestine", "The anus"], e: "The fourth station." },
      { a: 0, q: "Digested food moves from the stomach to the ____ , then to the ____.", o: ["small intestine / large intestine", "large intestine / small intestine", "food pipe / pharynx", "mouth / stomach"], e: "Complete the sentence." },
      { a: 0, q: "Which organ lies between the stomach and the large intestine?", o: ["The small intestine", "The food pipe", "The pharynx", "The mouth"], e: "It comes right after the stomach." },
      { a: 0, q: "Which organ lies between the pharynx and the stomach?", o: ["The food pipe", "The small intestine", "The mouth", "The large intestine"], e: "It carries food between them." },
      { q: "Food passes through the large intestine before the small intestine.", t: false, e: "The small intestine comes first." },
      { a: 0, q: "What is the path of food from the mouth to the anus called?", o: ["The digestive tract", "The windpipe", "The blood circulation", "The food chain"], e: "Write the term." },
      { a: 0, q: "All of the following are organs of the digestive tract, except the…", o: ["nose", "mouth", "stomach", "food pipe"], e: "The nose belongs to the respiratory system." }
    ]},
    { name: "Mouth and teeth", questions: [
      { a: 0, q: "Where does the journey of food begin?", o: ["In the mouth", "In the stomach", "In the food pipe", "In the intestines"], e: "The first station." },
      { a: 0, q: "What is the function of the teeth?", o: ["They cut and grind food into small pieces", "They secrete saliva", "They absorb nutrients", "They push food to the stomach"], e: "During chewing." },
      { a: 0, q: "During digestion, food is broken down into smaller pieces in the…", o: ["mouth", "stomach", "small intestine", "large intestine"], e: "By the teeth." },
      { a: 0, q: "What does the mouth contain that helps digestion?", o: ["Teeth and saliva", "Villi", "Stomach juice", "Alveoli"], e: "Teeth grind and saliva begins digestion." },
      { q: "Digestion begins in the stomach.", t: false, e: "It begins in the mouth." },
      { a: 0, q: "Why should we chew food well?", o: ["So it is easier to digest", "So it cools", "So it gets heavier", "So its colour changes"], e: "Small pieces are easier to digest." },
      { a: 0, q: "What happens if we swallow food without chewing?", o: ["It is harder to digest", "It digests faster", "Nothing changes", "It turns to water"], e: "Large pieces tire the digestive system." },
      { q: "Teeth cut and grind food.", t: true, e: "That is their function." },
      { a: 0, q: "What mixes with food inside the mouth?", o: ["Saliva", "Bile", "Urine", "Blood"], e: "Saliva is a digestive juice." },
      { a: 0, q: "Brushing your teeth matters because the teeth…", o: ["are the first to deal with food in digestion", "absorb food", "pump blood", "clean the air"], e: "Healthy teeth chew better." }
    ]},
    { name: "Saliva and digestive juices", questions: [
      { a: 0, q: "What is a digestive juice?", o: ["A liquid that has the function of digesting food", "A liquid that carries oxygen", "A gas in the air", "A kind of food"], e: "Saliva is one example." },
      { a: 0, q: "What is saliva?", o: ["A digestive juice secreted in the mouth", "A juice secreted in the stomach", "A kind of blood", "Plain water"], e: "The first digestive juice." },
      { a: 0, q: "What does saliva begin to digest?", o: ["Starch", "Water", "Iron", "Salt"], e: "It changes it into a simple substance." },
      { a: 0, q: "Which foods contain starch?", o: ["Bread and rice", "Water", "Salt", "Oil"], e: "They are starchy foods." },
      { a: 0, q: "Digestive juice is present in the…", o: ["mouth, stomach and small intestine", "mouth only", "stomach only", "small intestine only"], e: "More than one organ produces it." },
      { q: "Digestive juices are produced only in the mouth.", t: false, e: "Also in the stomach and small intestine." },
      { a: 0, q: "Why may you notice a sweet taste when chewing a piece of bread slowly?", o: ["Saliva changes some of the starch into sugar", "Bread contains honey", "Teeth release sugar", "The tongue is sweet"], e: "Evidence that saliva is working." },
      { a: 0, q: "Why does bread (starch) start being digested in the mouth?", o: ["Because saliva begins the digestion of starch", "Because bread is soft", "Because the mouth is hot", "Because teeth are white"], e: "Give a reason." },
      { a: 0, q: "The first digestive juice that food meets is…", o: ["saliva", "stomach juice", "intestinal juice", "bile"], e: "The mouth is the first station." },
      { q: "Saliva mixes with food and helps begin the digestion of starch.", t: true, e: "The function of saliva." }
    ]},
    { name: "Pharynx and food pipe", questions: [
      { a: 0, q: "What is the function of the pharynx?", o: ["It pushes the food into the food pipe", "It digests starch", "It absorbs nutrients", "It secretes stomach juice"], e: "A passage after the mouth." },
      { a: 0, q: "What is the function of the food pipe?", o: ["It carries food from the pharynx to the stomach", "It absorbs water", "It grinds food", "It stores food"], e: "A carrying tube." },
      { a: 0, q: "The food pipe is a…", o: ["muscular tube", "bag of air", "long bone", "salivary gland"], e: "Its muscles push the food." },
      { a: 0, q: "Another name for the food pipe is the…", o: ["esophagus", "trachea", "pharynx", "anus"], e: "Food pipe = esophagus." },
      { q: "The food pipe carries air to the lungs.", t: false, e: "It carries food to the stomach; the windpipe carries air." },
      { q: "Food passes through the food pipe to reach the stomach.", t: true, e: "This is its path." },
      { a: 0, q: "Is food mainly digested inside the food pipe?", o: ["No, it is a passage that carries food", "Yes, digestion is completed there", "Yes, nutrients are absorbed there", "Yes, digestion starts there"], e: "Its function is to carry." },
      { a: 0, q: "Another name for the pharynx is the…", o: ["throat", "stomach", "colon", "windpipe"], e: "Pharynx = throat." },
      { a: 0, q: "When we swallow, food moves from the mouth to the…", o: ["pharynx", "stomach directly", "intestines", "nose"], e: "Then to the food pipe." },
      { a: 0, q: "An astronaut eats upside down, yet the food reaches the stomach. Why?", o: ["The muscles of the food pipe push the food", "Gravity pulls it", "Air pushes it", "The stomach sucks it in"], e: "The food pipe is a muscular tube." }
    ]},
    { name: "The stomach", questions: [
      { a: 0, q: "What is the function of the stomach?", o: ["It secretes digestive juice onto the food", "It absorbs most nutrients", "It absorbs water from waste", "It grinds food with teeth"], e: "The juice continues the digestion." },
      { a: 0, q: "Where does food reach the stomach from?", o: ["The food pipe", "The small intestine", "The large intestine", "The nose"], e: "The food pipe carries it." },
      { a: 0, q: "Where does food go from the stomach?", o: ["To the small intestine", "To the food pipe", "Directly to the large intestine", "To the pharynx"], e: "To complete its digestion." },
      { q: "The stomach secretes digestive juice.", t: true, e: "It is added to the food." },
      { q: "The stomach is the main place where nutrients are absorbed.", t: false, e: "Absorption happens mainly in the small intestine." },
      { a: 0, q: "Where is the stomach?", o: ["In the abdomen", "In the chest", "In the head", "In the neck"], e: "Below the chest." },
      { a: 0, q: "The stomach is an organ of the ____ system.", o: ["digestive", "respiratory", "circulatory", "nervous"], e: "Part of the digestive tract." },
      { a: 0, q: "What number is the stomach in the order of the digestive tract?", o: ["Fourth", "First", "Second", "Sixth"], e: "Mouth, pharynx, food pipe, stomach." },
      { a: 0, q: "What is added to food inside the stomach?", o: ["Digestive juice", "Saliva", "Air", "Blood"], e: "The stomach secretes it." },
      { q: "Eating very fast and too much tires the stomach.", t: true, e: "Eating in moderation and chewing well are better." }
    ]},
    { name: "The small intestine", questions: [
      { a: 0, q: "Where is the digestion of food completed?", o: ["In the small intestine", "In the mouth", "In the food pipe", "In the large intestine"], e: "Food passes to it from the stomach." },
      { a: 0, q: "Where are the nutrients from digested food mainly absorbed?", o: ["In the small intestine", "In the stomach", "In the food pipe", "In the mouth"], e: "Its second important function." },
      { a: 0, q: "Where does food reach the small intestine from?", o: ["The stomach", "The large intestine", "The pharynx", "The anus"], e: "Right after the stomach." },
      { a: 0, q: "The small intestine has two functions:", o: ["completing digestion and absorbing nutrients", "chewing and swallowing", "making saliva and grinding", "storing and removing waste"], e: "Digestion, then absorption." },
      { q: "The small intestine produces digestive juice.", t: true, e: "One of the places where juices are produced." },
      { q: "The small intestine comes after the large intestine.", t: false, e: "It comes before it." },
      { a: 0, q: "Where does undigested food go after the small intestine?", o: ["To the large intestine", "To the stomach", "To the food pipe", "To the blood"], e: "The next station." },
      { a: 0, q: "Where are the digested nutrients mainly absorbed into the blood?", o: ["Small intestine", "Food pipe", "Stomach", "Large intestine"], e: "Choose the correct answer." },
      { a: 0, q: "What number is the small intestine in the order of the digestive tract?", o: ["Fifth", "Third", "First", "Seventh"], e: "After the stomach." },
      { a: 0, q: "If the small intestine did not work, the body would…", o: ["not get enough nutrients", "breathe faster", "grow taller", "not be affected"], e: "Absorption happens there." }
    ]},
    { name: "The large intestine", questions: [
      { a: 0, q: "What is the function of the large intestine?", o: ["It absorbs more water from undigested food", "It digests starch", "It secretes saliva", "It grinds food"], e: "Then the waste leaves." },
      { a: 0, q: "The large intestine is a tube that begins at the end of the…", o: ["small intestine", "stomach", "food pipe", "pharynx"], e: "And ends at the anus." },
      { a: 0, q: "Where does the large intestine end?", o: ["At the anus", "At the stomach", "At the food pipe", "At the mouth"], e: "The end of the digestive tract." },
      { a: 0, q: "In what form does undigested food come out of the body?", o: ["Feces", "Urine", "Sweat", "Saliva"], e: "Through the anus." },
      { a: 0, q: "Where do feces leave the body?", o: ["The anus", "The mouth", "The nose", "The skin"], e: "The end of the digestive tract." },
      { q: "The large intestine absorbs water from undigested food.", t: true, e: "Its main function." },
      { a: 0, q: "Why is the anus very important in the digestive tract?", o: ["Waste leaves the body through it", "Food enters through it", "It digests starch", "It absorbs nutrients"], e: "Give a reason." },
      { q: "The large intestine is the main place where nutrients are absorbed.", t: false, e: "That is the small intestine." },
      { a: 0, q: "Water is absorbed from undigested food in the…", o: ["large intestine", "stomach", "small intestine", "liver"], e: "Before the waste leaves." },
      { a: 0, q: "Drinking water and eating vegetables help…", o: ["waste to leave easily", "digestion to be harder", "only to make saliva", "to reduce absorption"], e: "Healthy habits for digestion." }
    ]},
    { name: "Other organisms and our health", questions: [
      { a: 0, q: "The digestive tract of a fish starts with the…", o: ["mouth", "gills", "tail", "fins"], e: "Like a human." },
      { a: 0, q: "The digestive tract of a cat ends with the…", o: ["anus", "stomach", "mouth", "tail"], e: "Like a human." },
      { q: "Fish and cat have a digestive tract that starts with the mouth and ends with the anus.", t: true, e: "Although they live in different environments." },
      { q: "A fish does not digest food because it lives in water.", t: false, e: "It has a digestive tract." },
      { a: 0, q: "How is digestion alike in a fish, a cat and a human?", o: ["A digestive tract from the mouth to the anus", "None has a stomach", "All breathe with gills", "None has intestines"], e: "The same general idea." },
      { a: 0, q: "Which organ is found in the digestive tract of a cat?", o: ["The stomach", "Gills", "A wing", "The windpipe"], e: "As in humans." },
      { a: 0, q: "Which habit keeps the digestive system healthy?", o: ["Chewing food well", "Eating fast", "Eating lots of sweets", "Not drinking water"], e: "Good chewing makes digestion easier." },
      { q: "We should wash our hands before eating.", t: true, e: "To stop germs entering with food." },
      { a: 0, q: "Which food is best for healthy digestion?", o: ["Vegetables and fruit", "Only crisps", "Fizzy drinks", "Only sweets"], e: "They contain fibre." },
      { q: "Going to sleep straight after a heavy meal is a healthy habit.", t: false, e: "It is better to wait a while after eating." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "Match: a muscular tube that carries food from the pharynx to the stomach.", o: ["Food pipe", "Large intestine", "Mouth", "Stomach"], e: "The function of the food pipe." },
      { a: 0, q: "Match: absorbs more water from undigested food.", o: ["Large intestine", "Food pipe", "Stomach", "Pharynx"], e: "The function of the large intestine." },
      { a: 0, q: "Match: digestion is completed and nutrients are mainly absorbed.", o: ["Small intestine", "Stomach", "Mouth", "Food pipe"], e: "The function of the small intestine." },
      { a: 0, q: "A child swallows bread without chewing. Which step of digestion is missed?", o: ["Cutting, grinding and starting starch digestion in the mouth", "Absorbing water", "Removing waste", "The work of the stomach"], e: "The mouth begins digestion." },
      { a: 0, q: "Which statement is wrong?", o: ["The digestive tract ends with the small intestine", "Digestion begins in the mouth", "The stomach secretes digestive juice", "The food pipe is a muscular tube"], e: "It ends with the anus." },
      { a: 0, q: "Digestive juices are found in the…", o: ["mouth, stomach and small intestine", "food pipe only", "pharynx only", "anus"], e: "Three places named in the lesson." },
      { a: 0, q: "Which organ secretes digestive juice onto the food after it leaves the food pipe?", o: ["The stomach", "The pharynx", "The large intestine", "The anus"], e: "The function of the stomach." },
      { q: "Air and food travel in the same tube all the way to the stomach.", t: false, e: "Food goes down the food pipe; air goes down the windpipe." },
      { a: 0, q: "What is the correct path for waste to leave?", o: ["Small intestine, large intestine, anus", "Stomach, food pipe, mouth", "Large intestine, small intestine, stomach", "Food pipe, stomach, anus"], e: "The last part of the journey." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Food travels along the digestive tract from the mouth to the anus and is digested on the way", "Food goes to the lungs", "Food does not change inside the body", "Digestion happens only in the stomach"], e: "This is the journey of food." }
    ]}
  ]
});
