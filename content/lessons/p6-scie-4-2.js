registerLesson({
  id: "p6-scie-4-2",
  lang: "en",
  title: "How the Kidneys Work",
  intro: "Every factory makes waste, and someone has to clean up. Your body too! It has two 'filters' working day and night to clean the blood… the kidneys.",
  sections: [
    {
      icon: "🗑️", h: "Waste products and excretion",
      html: `<p>After the body benefits from oxygen and nutrients, unnecessary substances called <b>waste products</b> are produced. They must be eliminated.</p>
      <p><b>Excretion</b> is the process of getting rid of waste products.</p>
      <p>The blood carries harmful waste products to certain organs that eliminate them out of the body, such as the <b>kidneys</b>.</p>`
    },
    {
      icon: "🫘", h: "The two kidneys and urine",
      html: `<p>The <b>two kidneys</b> remove waste products and extra water from the blood in the form of <b>urine</b>.</p>
      <p><b>Urine</b> is a liquid containing waste products and extra water, produced when the kidneys filter the blood.</p>`
    },
    {
      icon: "➡️", h: "Urine formation and discharge from the body",
      html: `${chainSVG([
        { t: "The blood", s: "carries waste", c: "#fde2e4" },
        { t: "Two kidneys", s: "filter the blood" },
        { t: "Two ureters", s: "carry the urine", c: "#dbeafe" },
        { t: "Urinary bladder", s: "stores it for a while", c: "#dbeafe" }
      ], true, "Blood carrying waste flows through the kidneys, which filter it; urine passes through the two ureters to the urinary bladder")}
      <ul>
        <li>The blood that carries waste products <b>flows through the kidneys</b>.</li>
        <li>The two kidneys <b>filter the blood</b>, removing waste products and extra water.</li>
        <li>The urine produced passes from the kidneys through the <b>two ureters</b> to the <b>urinary bladder</b>.</li>
        <li>Urine is <b>temporarily stored</b> in the urinary bladder until it is discharged from the body.</li>
      </ul>
      <div class="tip">💡 The <b>urinary system</b> is the system responsible for filtering the blood by removing waste products and excess water, forming urine and getting rid of it.</div>`
    },
    {
      icon: "💧", h: "Look after your kidneys",
      html: `<ul>
        <li>Drink enough water every day; water helps the kidneys remove waste.</li>
        <li>Do not hold urine in for a long time.</li>
        <li>Eat less salty food and drink fewer fizzy drinks.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Waste products", d: "Unnecessary substances produced in the body that must be eliminated." },
    { t: "Excretion", d: "Getting rid of waste products." },
    { t: "Kidneys", d: "Two organs that filter the blood, removing waste and extra water." },
    { t: "Urine", d: "A liquid of waste products and extra water produced when the kidneys filter the blood." },
    { t: "Ureters", d: "Two tubes that carry urine from the kidneys to the urinary bladder." },
    { t: "Urinary bladder", d: "A bag that stores urine temporarily." }
  ],
  levels: [
    { name: "Waste products and excretion", questions: [
      { a: 0, q: "What are waste products?", o: ["Unnecessary substances produced in the body that must be eliminated", "Useful nutrients", "Oxygen the body needs", "Digestive juices"], e: "The body does not need them." },
      { a: 0, q: "What is excretion?", o: ["The process of getting rid of waste products", "Breaking down food", "Air entering the body", "Pumping blood"], e: "The definition of excretion." },
      { q: "The waste products are necessary substances to the body.", t: false, e: "They are unnecessary and must be removed." },
      { a: 0, q: "When are waste products produced in the body?", o: ["After the body benefits from oxygen and nutrients", "Before eating", "Only during sleep", "Never"], e: "They result from the body's work." },
      { a: 0, q: "What carries waste products to the organs of excretion?", o: ["Blood", "Air", "Saliva", "Nerves"], e: "Blood collects them from the body." },
      { a: 0, q: "The process of ____ means getting rid of waste products.", o: ["excretion", "digestion", "absorption", "respiration"], e: "Choose from the brackets." },
      { a: 0, q: "Which organ removes waste products and extra water from the blood?", o: ["The kidney", "The stomach", "The heart", "The food pipe"], e: "The organ of excretion in this lesson." },
      { q: "A build-up of waste products in the body is harmful.", t: true, e: "So they must be eliminated." },
      { q: "The blood carries harmful waste products to organs that eliminate them, such as the kidneys.", t: true, e: "As the lesson says." },
      { a: 0, q: "Which of these is NOT a waste product?", o: ["Oxygen", "Urine", "Carbon dioxide", "Extra water the body does not need"], e: "The body needs oxygen." }
    ]},
    { name: "The two kidneys", questions: [
      { a: 0, q: "What is the function of the two kidneys?", o: ["They remove waste products and extra water from the blood", "They pump blood", "They digest food", "They exchange gases"], e: "In the form of urine." },
      { a: 0, q: "How many kidneys are there in the human body?", o: ["Two", "One", "Three", "Four"], e: "One on each side." },
      { a: 0, q: "The two kidneys filter ____ from waste products.", o: ["blood", "urine", "air", "food"], e: "They filter the blood, and urine is formed." },
      { a: 0, q: "What is the organ that filters the blood and filters out waste products?", o: ["The kidney", "The lung", "The liver", "The stomach"], e: "The filtering organ." },
      { q: "Kidneys remove waste products from the blood.", t: true, e: "That is their function." },
      { q: "The kidneys pump blood to the whole body.", t: false, e: "The heart pumps blood." },
      { q: "The kidneys absorb oxygen from the blood.", t: false, e: "They take out waste products and extra water." },
      { a: 0, q: "What do the kidneys take out of the blood?", o: ["Waste products and extra water", "Oxygen", "All the nutrients", "Blood cells"], e: "So urine is formed." },
      { a: 0, q: "Why do the kidneys play an important role in the body?", o: ["They remove harmful waste products from the blood", "They digest food", "They produce oxygen", "They pump blood"], e: "Give a reason." },
      { a: 0, q: "A kidney has the shape of a…", o: ["bean", "ball", "square", "star"], e: "A general fact about its shape." }
    ]},
    { name: "Urine", questions: [
      { a: 0, q: "What is urine?", o: ["A liquid containing waste products and extra water, produced when the kidneys filter the blood", "A digestive juice", "Clean blood", "Drinking water"], e: "The definition of urine." },
      { a: 0, q: "Where is urine formed?", o: ["In the kidneys", "In the lungs", "In the stomach", "In the heart"], e: "When the blood is filtered." },
      { q: "The urine is formed in lungs.", t: false, e: "It is formed in the kidneys." },
      { a: 0, q: "What is urine made of?", o: ["Waste products and extra water", "Oxygen and nutrients", "Saliva and starch", "Blood and air"], e: "What the kidneys removed from the blood." },
      { a: 0, q: "What is the liquid produced from the filtration process in the kidneys called?", o: ["Urine", "Sweat", "Saliva", "Bile"], e: "The product of filtering." },
      { q: "Urine contains extra water that the body does not need.", t: true, e: "Together with waste products." },
      { a: 0, q: "When we drink a lot of water, the amount of urine usually…", o: ["increases", "decreases", "disappears", "never changes"], e: "The body gets rid of the extra water." },
      { a: 0, q: "On a hot day we sweat a lot and drink little. The amount of urine usually…", o: ["decreases", "increases", "doubles", "is not related"], e: "The body keeps its water." },
      { a: 0, q: "The fluid transported through the two ureters and collected in the urinary bladder is…", o: ["urine", "blood", "bile juice", "gastric juice"], e: "The path of urine." },
      { q: "Urine is a useful substance that the body uses again.", t: false, e: "It is waste that the body gets rid of." }
    ]},
    { name: "The two ureters", questions: [
      { a: 0, q: "What is the function of the two ureters?", o: ["They carry urine from the kidneys to the urinary bladder", "They filter the blood", "They store urine", "They pump blood"], e: "Two carrying tubes." },
      { a: 0, q: "How many ureters are there in the body?", o: ["Two", "One", "Three", "Four"], e: "One for each kidney." },
      { a: 0, q: "The two ureters exit from the…", o: ["two kidneys", "urinary bladder", "heart", "lungs"], e: "Each ureter leaves a kidney." },
      { a: 0, q: "Where do the ureters carry urine to?", o: ["The urinary bladder", "The kidneys", "The stomach", "The large intestine"], e: "To be stored temporarily." },
      { q: "Urine passes from the kidneys to the ureters through the urinary bladder.", t: false, e: "It passes from the kidneys through the ureters to the bladder." },
      { a: 0, q: "The ureters are…", o: ["two tubes where urine passes", "two storage bags", "two muscles in the back", "two bones"], e: "Passages for urine." },
      { a: 0, q: "Why do the two ureters extend from the two kidneys?", o: ["To carry urine to the urinary bladder", "To carry blood to the heart", "To carry air", "To carry food"], e: "Give a reason." },
      { q: "The two ureters exit from the urinary bladder.", t: false, e: "They exit from the kidneys." },
      { a: 0, q: "What happens if one ureter is blocked?", o: ["Urine from that kidney cannot reach the bladder", "Breathing stops", "Digestion increases", "Nothing"], e: "It is the only way from the kidney to the bladder." },
      { q: "The ureters filter the blood.", t: false, e: "Filtering is the job of the kidneys." }
    ]},
    { name: "The urinary bladder", questions: [
      { a: 0, q: "What is the function of the urinary bladder?", o: ["It stores urine temporarily until it is discharged from the body", "It filters the blood", "It forms urine", "It carries urine to the kidney"], e: "A temporary store." },
      { a: 0, q: "The urinary bladder receives urine from…", o: ["the two ureters extending from the kidneys", "the kidney directly", "blood vessels", "the large intestine"], e: "Through the ureters." },
      { a: 0, q: "Urine is temporarily stored in the…", o: ["urinary bladder", "kidneys", "two ureters", "large intestine"], e: "Until it leaves the body." },
      { q: "Urine stays in the bladder for ever.", t: false, e: "It is stored temporarily, then discharged." },
      { a: 0, q: "The urinary bladder stores urine…", o: ["temporarily", "permanently", "not at all", "frozen"], e: "Until it is discharged." },
      { a: 0, q: "How many urinary bladders are there in the body?", o: ["One", "Two", "Three", "Four"], e: "It receives urine from both ureters." },
      { q: "The urinary bladder filters waste products from the blood.", t: false, e: "Its function is storing." },
      { q: "Holding urine in for long periods is an unhealthy habit.", t: true, e: "It may harm the urinary system." },
      { a: 0, q: "The bladder is like…", o: ["a bag that stretches as it fills", "a hard bone", "a strong pump", "a filter"], e: "It expands to store urine." },
      { a: 0, q: "Where is the urine produced in the kidneys temporarily stored until it is discharged out of the body?", o: ["The urinary bladder", "The kidney", "The ureter", "The heart"], e: "From the school book questions." }
    ]},
    { name: "The journey of urine in order", questions: [
      { a: 0, q: "What is the correct order of urine formation and discharge?", o: ["Kidneys, ureters, urinary bladder, out of the body", "Bladder, ureters, kidneys", "Ureters, kidneys, bladder", "Kidneys, bladder, ureters"], e: "The journey of urine." },
      { a: 0, q: "What is the first step?", o: ["Blood that carries waste products flows through the kidneys", "Urine is stored in the bladder", "Urine passes through the ureters", "Urine leaves the body"], e: "It starts at the kidneys." },
      { a: 0, q: "Which step follows the filtering of blood by the kidneys?", o: ["Urine passes through the two ureters to the urinary bladder", "Urine leaves at once", "Urine goes back to the blood", "Urine is digested"], e: "The third step." },
      { a: 0, q: "What is the last step?", o: ["Urine is stored in the bladder until it is discharged", "Blood is filtered", "Blood flows through the kidneys", "Urine is formed"], e: "The end of the journey." },
      { a: 0, q: "What happens if blood loaded with waste products flows through the two kidneys?", o: ["They filter it and urine is formed", "They pump it to the body", "They digest it", "Nothing happens"], e: "The function of the kidneys." },
      { q: "Urine is formed first in the bladder and then rises to the kidneys.", t: false, e: "It is the other way round." },
      { a: 0, q: "Which organ comes between the kidneys and the bladder?", o: ["The two ureters", "The heart", "The stomach", "The lungs"], e: "They carry the urine." },
      { a: 0, q: "Urine is formed in the ____ , passes through the ____ , and is stored in the ____.", o: ["kidneys / ureters / urinary bladder", "bladder / kidneys / ureters", "ureters / bladder / kidneys", "kidneys / bladder / ureters"], e: "Three stations." },
      { a: 0, q: "Blood leaving the kidneys is…", o: ["cleaner, with less waste", "full of more waste", "without water", "turned into urine"], e: "The kidneys filtered it." },
      { q: "Urine passes from the kidneys to the bladder through the two ureters.", t: true, e: "The correct path." }
    ]},
    { name: "The urinary system", questions: [
      { a: 0, q: "Which system is responsible for filtering the blood, forming urine and getting rid of it?", o: ["The urinary system", "The digestive system", "The respiratory system", "The circulatory system"], e: "The definition of the urinary system." },
      { a: 0, q: "Which group all belong to the urinary system?", o: ["Kidneys, ureters and urinary bladder", "Heart and lungs", "Stomach and intestines", "Nose and windpipe"], e: "The organs of the urinary system." },
      { a: 0, q: "Which organ is NOT part of the urinary system?", o: ["The stomach", "The kidney", "The ureter", "The bladder"], e: "The stomach belongs to the digestive system." },
      { a: 0, q: "The urinary system filters the blood by removing…", o: ["waste products and excess water", "oxygen", "nutrients", "blood cells"], e: "And forms urine." },
      { q: "The urinary system is responsible for digesting food.", t: false, e: "It is responsible for filtering the blood." },
      { a: 0, q: "How many organs does the urinary system have in this lesson (two kidneys, two ureters, one bladder)?", o: ["Five", "Three", "One", "Ten"], e: "2 + 2 + 1." },
      { q: "The urinary system and the circulatory system work together.", t: true, e: "Blood brings the waste to the kidneys." },
      { a: 0, q: "Each organ has a job: the kidney ____ , the ureter ____ , the bladder ____.", o: ["filters / carries / stores", "stores / filters / carries", "carries / stores / filters", "pumps / digests / absorbs"], e: "The functions of the three organs." },
      { a: 0, q: "Which system gets rid of carbon dioxide?", o: ["The respiratory system", "The urinary system", "The digestive system", "The skeletal system"], e: "The urinary system gets rid of urine." },
      { q: "The urinary system is one of the body's systems of excretion.", t: true, e: "It gets rid of waste products." }
    ]},
    { name: "Blood and the kidneys", questions: [
      { a: 0, q: "How do waste products reach the kidneys?", o: ["In the blood", "In the air", "Through the food pipe", "Through nerves"], e: "Blood carries them." },
      { a: 0, q: "What pumps blood to the kidneys?", o: ["The heart", "The bladder", "The ureter", "The stomach"], e: "Through the blood vessels." },
      { a: 0, q: "Blood entering the kidney is…", o: ["loaded with waste products", "free of waste products", "urine", "air"], e: "It collected them from the body." },
      { a: 0, q: "Blood leaving the kidney is…", o: ["filtered of waste products", "loaded with more waste", "urine", "only water"], e: "Then it returns to the circulation." },
      { q: "The kidneys are connected to blood vessels.", t: true, e: "So blood can flow in and out." },
      { q: "The kidneys filter the blood only once a day.", t: false, e: "They work all the time." },
      { a: 0, q: "Which two organs work together: one pumps the blood and the others filter it?", o: ["The heart and the kidneys", "The stomach and the food pipe", "The nose and the mouth", "The teeth and the tongue"], e: "Circulatory and urinary systems." },
      { a: 0, q: "Where did the waste products in the blood come from?", o: ["From the work of the different body parts", "From the air", "From the kidneys", "From the bladder"], e: "Products of the body's activity." },
      { a: 0, q: "Which organs clean the blood of what the body does not need?", o: ["The kidneys (waste products) and the lungs (carbon dioxide)", "The stomach and the food pipe", "The heart and the bladder", "The mouth and the nose"], e: "Each gets rid of one kind of waste." },
      { a: 0, q: "If blood did not reach the kidneys, the waste products would…", o: ["build up in the blood", "leave faster", "turn into nutrients", "disappear"], e: "Nothing would filter them." }
    ]},
    { name: "Healthy kidneys", questions: [
      { a: 0, q: "Which habit helps the kidneys work?", o: ["Drinking enough water", "Drinking little water", "Eating lots of salt", "Holding urine in"], e: "Water helps to remove waste." },
      { q: "Too much salt in food tires the kidneys.", t: true, e: "Moderation is better." },
      { a: 0, q: "Which drink is best for the kidneys?", o: ["Water", "Fizzy drinks", "Energy drinks", "Artificial juices"], e: "Water is the best choice." },
      { q: "Holding urine in for long periods is good for the bladder.", t: false, e: "It is a harmful habit." },
      { a: 0, q: "In hot weather and during play we should…", o: ["drink more water", "stop drinking water", "eat more salt", "not move"], e: "To replace what we lose in sweat." },
      { a: 0, q: "Very dark urine may show…", o: ["not drinking enough water", "drinking a lot of water", "sleeping a lot", "playing a lot"], e: "The body needs more water." },
      { q: "Personal hygiene protects the urinary system from disease.", t: true, e: "An important healthy habit." },
      { q: "Taking medicines without asking a doctor may harm the kidneys.", t: true, e: "Only take medicine a doctor prescribes." },
      { a: 0, q: "Why is water important for excretion?", o: ["Waste products leave dissolved in the water of urine", "It digests food", "It pumps blood", "It lets air in"], e: "Urine is waste products and water." },
      { a: 0, q: "A person does not drink enough water. What do we expect?", o: ["The kidneys struggle to remove waste", "The kidneys get stronger", "The person gets taller", "The person breathes better"], e: "Water is needed for the kidneys to work." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "Match: filter the blood, removing waste products and extra water.", o: ["The two kidneys", "The two ureters", "The urinary bladder", "The heart"], e: "The function of the kidneys." },
      { a: 0, q: "Match: carry urine to the urinary bladder.", o: ["The two ureters", "The two kidneys", "The two lungs", "The two veins"], e: "The function of the ureters." },
      { a: 0, q: "Match: stores urine temporarily.", o: ["The urinary bladder", "The kidney", "The stomach", "The liver"], e: "The function of the bladder." },
      { a: 0, q: "Which statement correctly explains how the kidneys work?", o: ["They take out waste products from the blood", "They absorb oxygen from the blood", "They pump blood to the whole body", "They digest food"], e: "The function of the kidneys." },
      { a: 0, q: "The kidneys play an important role in filtering ____ inside your body.", o: ["blood", "urine", "bile juice", "gastric juice"], e: "They filter the blood." },
      { q: "Digestion removes the waste products of the blood.", t: false, e: "That is excretion, by the kidneys." },
      { a: 0, q: "Which statement is wrong?", o: ["Urine is formed in the urinary bladder", "The ureters carry urine", "The bladder stores urine temporarily", "The kidneys filter the blood"], e: "It is formed in the kidneys." },
      { a: 0, q: "Three wastes and three exits: urine from the ____ , carbon dioxide from the ____ , feces from the ____.", o: ["urinary system / lungs / anus", "lungs / urinary system / mouth", "anus / lungs / kidneys", "skin / stomach / nose"], e: "A link with earlier chapters." },
      { q: "The kidneys and the lungs both help to clean the blood of what the body does not need.", t: true, e: "Each removes one kind of waste." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["The kidneys filter the blood and form urine, which passes through the ureters and is stored in the bladder until it leaves", "The kidneys pump blood", "Urine is formed in the stomach", "The bladder filters the blood"], e: "This is how the kidneys work." }
    ]}
  ]
});
