registerLesson({
  id: "p6-scie-4-3",
  lang: "en",
  title: "Various Organs",
  intro: "Your body is like a flat divided into rooms: each organ lives in its place, and all of them are joined by one network. Let's find out who lives where!",
  sections: [
    {
      icon: "🏠", h: "Arrangement of the body organs",
      html: `<p>The organs are arranged close together inside the <b>body cavities</b>, because they work together to perform their functions.</p>
      <div class="diagram">
        <svg viewBox="0 0 520 250" role="img" aria-label="Positions of organs: in the chest the two lungs with the heart between them; in the abdomen the stomach, then the small intestine surrounded by the large intestine; in the back the two kidneys">
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle" font-size="15">
            <rect x="10" y="10" width="340" height="96" rx="18" fill="#eef2ff" stroke="#6f6787" stroke-width="3"/>
            <text x="180" y="32" font-size="14">Chest (protected by the ribs)</text>
            <rect x="24" y="42" width="98" height="52" rx="14" fill="#dbeafe"/><text x="73" y="74">Right lung</text>
            <rect x="132" y="42" width="96" height="52" rx="14" fill="#fde2e4"/><text x="180" y="74">Heart</text>
            <rect x="238" y="42" width="98" height="52" rx="14" fill="#dbeafe"/><text x="287" y="74">Left lung</text>
            <rect x="10" y="116" width="340" height="124" rx="18" fill="#fff8e6" stroke="#6f6787" stroke-width="3"/>
            <text x="180" y="138" font-size="14">Abdomen</text>
            <rect x="120" y="146" width="120" height="34" rx="12" fill="#fff0c2"/><text x="180" y="169">Stomach</text>
            <rect x="36" y="186" width="288" height="46" rx="14" fill="#dbeafe"/>
            <rect x="102" y="192" width="156" height="34" rx="10" fill="#fde2e4"/><text x="180" y="215">Small intestine</text>
            <text x="69" y="215" font-size="12">Large</text><text x="291" y="215" font-size="12">Large</text>
            <rect x="364" y="116" width="146" height="124" rx="18" fill="#f3eefc" stroke="#6f6787" stroke-width="3"/>
            <text x="437" y="138" font-size="14">Lower back</text>
            <rect x="376" y="156" width="52" height="62" rx="20" fill="#fde2e4"/><text x="402" y="192" font-size="13">Kidney</text>
            <rect x="446" y="156" width="52" height="62" rx="20" fill="#fde2e4"/><text x="472" y="192" font-size="13">Kidney</text>
            <path d="M437 150V226" stroke="#6f6787" stroke-width="4" stroke-dasharray="6 5"/>
          </g>
        </svg>
        <p class="legend">The dashed line between the kidneys stands for the backbone</p>
      </div>
      <div class="table-wrap"><table>
        <tr><th>Body cavity</th><th>Organs</th></tr>
        <tr><td><b>Chest</b></td><td>The right and left lungs, and the heart between them. They are all protected by the ribs</td></tr>
        <tr><td><b>Abdomen</b></td><td>The stomach is in the upper abdomen (below the heart and lungs). The small intestine is a long organ below the stomach. The large intestine surrounds the small intestine</td></tr>
        <tr><td><b>Back</b></td><td>The two kidneys are on the lower back. There is one kidney on each side of the backbone</td></tr>
      </table></div>`
    },
    {
      icon: "🕸️", h: "One network connects them all",
      html: `<p>The body organs are connected to one another by <b>blood vessels</b>:</p>
      <ul>
        <li>Blood carries <b>oxygen and nutrients</b> to the different organs of the body.</li>
        <li>Blood carries <b>waste products</b> from the different organs to organs that help eliminate them.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Organ</th><th>Its role in the team</th></tr>
        <tr><td>Lungs</td><td>Take in oxygen and let out carbon dioxide (gas exchange takes place in the alveoli)</td></tr>
        <tr><td>Small intestine</td><td>The absorption of food takes place in it</td></tr>
        <tr><td>Liver</td><td>Stores nutrients and breaks down harmful substances</td></tr>
        <tr><td>Kidneys</td><td>Filter waste products and extra water from the blood to form urine</td></tr>
        <tr><td>Brain</td><td>Sends commands and needs plenty of oxygen and nutrients</td></tr>
        <tr><td>Heart</td><td>Pumps the blood that links them all</td></tr>
      </table></div>`
    },
    {
      icon: "🏺", h: "Ancient wisdom",
      html: `<p>Ancient Egyptians were among the first people in the world to know the exact locations and shapes of the body's organs, thanks to their <b>mummy-making</b> skills.</p>
      <ul>
        <li>They kept four very important organs safe in special jars called <b>canopic jars</b>: the lungs, stomach, liver and intestines.</li>
        <li>They left the <b>heart</b> inside the body, because they believed it was where the mind (or soul) resided.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Jar</th><th>Shape of the lid</th><th>Organ it protected</th></tr>
        <tr><td>Imsety</td><td>Human</td><td>Liver</td></tr>
        <tr><td>Hapi</td><td>Baboon</td><td>Lungs</td></tr>
        <tr><td>Duamutef</td><td>Jackal (wild dog)</td><td>Stomach</td></tr>
        <tr><td>Qebehsenuef</td><td>Falcon</td><td>Intestines</td></tr>
      </table></div>`
    }
  ],
  terms: [
    { t: "Body cavities", d: "Spaces inside the body where the organs are arranged." },
    { t: "Ribs", d: "Bones that protect the lungs and the heart." },
    { t: "Abdomen", d: "The cavity that holds the stomach and the small and large intestines." },
    { t: "Backbone", d: "The chain of bones in the back; a kidney lies on each side of it." },
    { t: "Integration of organs", d: "Organs working together, connected by blood vessels." },
    { t: "Canopic jars", d: "Jars in which ancient Egyptians kept the organs of a mummy." }
  ],
  levels: [
    { name: "Arrangement of organs", questions: [
      { a: 0, q: "Where are the organs of the body arranged?", o: ["Inside the body cavities", "Outside the body", "Only in the bones", "In the skin"], e: "Such as the chest and the abdomen." },
      { a: 0, q: "Why are the organs arranged close together inside the body cavities?", o: ["Because they work together to perform their functions", "For decoration", "By chance", "To make the body heavier"], e: "Being close helps them work together." },
      { a: 0, q: "How many main positions for organs does the lesson mention?", o: ["Three: chest, abdomen and back", "One", "Two", "Ten"], e: "The positions in the lesson." },
      { q: "The organs of the body are far apart and have nothing to do with each other.", t: false, e: "They are close, connected and work together." },
      { a: 0, q: "Which organs are in the chest?", o: ["The two lungs and the heart", "The stomach and intestines", "The kidneys", "The bladder"], e: "The chest cavity." },
      { a: 0, q: "Which organs are in the abdomen?", o: ["Stomach, small intestine and large intestine", "Lungs and heart", "The brain", "Only the kidneys"], e: "The abdominal cavity." },
      { a: 0, q: "Which organs are on the lower back?", o: ["The two kidneys", "The lungs", "The stomach", "The heart"], e: "One on each side of the backbone." },
      { q: "Each organ has a definite place in the body.", t: true, e: "A fixed arrangement." },
      { a: 0, q: "Choose 2 organs that are inside the chest of the human body.", o: ["Heart and lungs", "Stomach and heart", "Large intestine and lungs", "Small intestine and stomach"], e: "The organs of the chest." },
      { a: 0, q: "Among the following organs, which one has one on each side of the body, for a total of two?", o: ["Kidneys", "Stomach", "Heart", "Small intestine"], e: "Two kidneys." }
    ]},
    { name: "The chest", questions: [
      { a: 0, q: "The heart is located ____ the lungs.", o: ["between", "above", "below", "under"], e: "Between the right and left lungs." },
      { a: 0, q: "How many lungs are in the chest?", o: ["Two: right and left", "One", "Three", "Four"], e: "On each side of the heart." },
      { a: 0, q: "Where is the heart in relation to the lungs?", o: ["Between them", "Above them", "Below them", "Behind the back"], e: "The position of the heart." },
      { q: "The heart is in the abdomen.", t: false, e: "It is in the chest." },
      { q: "The lungs and the heart are all protected by the ribs.", t: true, e: "The function of the ribs." },
      { a: 0, q: "Which organ in the chest pumps blood?", o: ["The heart", "The right lung", "The left lung", "The ribs"], e: "The blood pump." },
      { a: 0, q: "In which organs of the chest does gas exchange take place?", o: ["The lungs", "The heart", "The ribs", "The food pipe"], e: "At the alveoli." },
      { a: 0, q: "Why are the heart and lungs next to each other?", o: ["Blood moves between them for gas exchange", "By chance", "To warm each other", "No reason"], e: "They work together." },
      { a: 0, q: "The chest cavity is ____ the abdominal cavity.", o: ["above", "below", "behind", "inside"], e: "The chest is higher." },
      { q: "The stomach is one of the organs of the chest.", t: false, e: "It is in the abdomen." }
    ]},
    { name: "The ribs", questions: [
      { a: 0, q: "What is the function of the ribs?", o: ["They protect the lungs and the heart", "They digest food", "They pump blood", "They filter blood"], e: "They surround the organs of the chest." },
      { a: 0, q: "Ribs are…", o: ["bones", "muscles", "blood vessels", "glands"], e: "The bones of the chest." },
      { a: 0, q: "What happens to a human who does not have ribs?", o: ["The lungs and heart have no protection", "Breathing is better", "Digestion is faster", "Nothing is affected"], e: "The organs could be injured easily." },
      { q: "The ribs mainly protect the stomach and intestines.", t: false, e: "They protect the lungs and heart." },
      { a: 0, q: "Which organs do the ribs protect?", o: ["The lungs and the heart", "The kidneys", "The large intestine", "The bladder"], e: "The organs of the chest." },
      { a: 0, q: "Together the ribs form the…", o: ["rib cage", "backbone", "skull", "pelvis"], e: "A cage around the chest." },
      { a: 0, q: "Why do the lungs and heart need protection?", o: ["They are vital and soft organs", "They are bones", "They are heavy", "They move from their place"], e: "Any injury to them is dangerous." },
      { q: "The ribs are in the chest region.", t: true, e: "They surround it." },
      { a: 0, q: "Which bones protect the brain (for comparison)?", o: ["The skull", "The ribs", "The leg bones", "The hand bones"], e: "Each vital organ has protection." },
      { a: 0, q: "When we breathe in, the rib cage…", o: ["moves up and gets bigger", "breaks", "moves down", "does not move"], e: "A link with the breathing chapter." }
    ]},
    { name: "The stomach", questions: [
      { a: 0, q: "Where is the stomach located?", o: ["In the upper abdomen", "In the chest", "On the lower back", "In the neck"], e: "Below the heart and lungs." },
      { a: 0, q: "The stomach is located ____ the heart and lungs.", o: ["below", "above", "between", "behind the head of"], e: "In the upper abdomen." },
      { q: "The stomach is located below the small intestine.", t: false, e: "The small intestine is below the stomach." },
      { a: 0, q: "Which organ is located just below the stomach?", o: ["The small intestine", "The heart", "The lungs", "The brain"], e: "A long organ below it." },
      { a: 0, q: "The stomach is connected at the top to the…", o: ["food pipe", "windpipe", "ureter", "bladder"], e: "It brings food to the stomach." },
      { q: "The stomach is on the lower side of the abdomen.", t: false, e: "It is in the upper abdomen." },
      { a: 0, q: "What is the function of the stomach (revision)?", o: ["It secretes digestive juice onto the food", "It pumps blood", "It filters blood", "It exchanges gases"], e: "From the digestion chapter." },
      { a: 0, q: "The stomach is one of the organs of the…", o: ["abdomen", "chest", "head", "back"], e: "With the intestines." },
      { a: 0, q: "What is the order of the organs from top to bottom?", o: ["Lungs and heart, stomach, small intestine", "Stomach, heart, intestines", "Intestines, stomach, heart", "Heart, intestines, stomach"], e: "From the chest to the abdomen." },
      { q: "The stomach is located in the upper abdomen.", t: true, e: "Its position." }
    ]},
    { name: "The intestines", questions: [
      { a: 0, q: "The small intestine is…", o: ["a long organ located below the stomach", "a short organ in the chest", "a hard organ in the back", "a small organ in the neck"], e: "As described in the lesson." },
      { a: 0, q: "The small intestine is surrounded by the…", o: ["large intestine", "lungs", "kidneys", "heart"], e: "It wraps around it." },
      { q: "In the abdomen, the small intestine is surrounded by the large intestine.", t: true, e: "As the lesson says." },
      { q: "The small intestine surrounds the large intestine.", t: false, e: "The large intestine surrounds the small one." },
      { a: 0, q: "Where are the small and large intestines?", o: ["In the abdomen", "In the chest", "In the back", "In the head"], e: "The abdominal cavity." },
      { a: 0, q: "Why is the small intestine long and folded?", o: ["To increase the surface area for absorption", "To pump blood", "To protect the heart", "To store urine"], e: "A link with the absorption lesson." },
      { q: "The small intestine is located below the stomach.", t: true, e: "Its position." },
      { a: 0, q: "What is the function of the small intestine (revision)?", o: ["Completing digestion and absorbing nutrients", "Filtering blood", "Pumping blood", "Storing urine"], e: "From the digestion chapter." },
      { a: 0, q: "What is the function of the large intestine (revision)?", o: ["Absorbing more water from undigested food", "Digesting starch", "Exchanging gases", "Pumping blood"], e: "From the digestion chapter." },
      { a: 0, q: "Which statement correctly describes where the organs are located?", o: ["The stomach is connected to the food pipe", "The small intestine surrounds the large intestine", "The stomach is on the lower side of the abdomen", "There are two kidneys on the right side of the abdomen"], e: "The food pipe brings food to the stomach." }
    ]},
    { name: "The kidneys in the back", questions: [
      { a: 0, q: "Where are the two kidneys located?", o: ["On the lower back", "In the chest", "In the neck", "At the front of the upper abdomen"], e: "Their position." },
      { a: 0, q: "How are the two kidneys placed?", o: ["One kidney on each side of the backbone", "Both on the right", "Both on the left", "One above the other in the chest"], e: "A right one and a left one." },
      { q: "The two kidneys are both on the right side.", t: false, e: "There is one on each side." },
      { a: 0, q: "The backbone is ____ the two kidneys.", o: ["between", "above", "below", "far from"], e: "A kidney lies on each side of it." },
      { a: 0, q: "The ____ are located on the lower back.", o: ["kidneys", "lungs", "heart", "stomach"], e: "Choose the correct answer." },
      { q: "The kidneys are located in the abdomen.", t: false, e: "The lesson places them on the lower back." },
      { a: 0, q: "What is the function of the kidneys (revision)?", o: ["Filtering waste products and extra water from the blood", "Digesting food", "Pumping blood", "Exchanging gases"], e: "From the last lesson." },
      { a: 0, q: "What is the chain of bones in the back called?", o: ["The backbone", "The ribs", "The skull", "The collarbone"], e: "A kidney lies on each side of it." },
      { a: 0, q: "How many of the organs that filter the blood are there in the body?", o: ["Two", "One", "Three", "Four"], e: "Two kidneys." },
      { q: "The two kidneys are located on the lower back.", t: true, e: "Their position." }
    ]},
    { name: "Blood vessels connect the organs", questions: [
      { a: 0, q: "What connects the body organs to one another?", o: ["Blood vessels", "Bones", "Skin", "Hair"], e: "A network that reaches every organ." },
      { a: 0, q: "What does blood carry to the different organs?", o: ["Oxygen and nutrients", "Waste products", "Urine", "Only air"], e: "What the organs need." },
      { a: 0, q: "What does blood carry away from the organs?", o: ["Waste products", "Oxygen", "Undigested food", "Saliva"], e: "To the organs that eliminate them." },
      { q: "Each organ works separately with no connection to the others.", t: false, e: "They are all connected by blood vessels and work together." },
      { a: 0, q: "What happens if different body organs did not connect to the network of blood vessels?", o: ["They would get no oxygen and nutrients, and their waste would not be removed", "They would work better", "Nothing would change", "They would get bigger"], e: "They would stop working." },
      { q: "Blood carries waste products to organs that help eliminate them.", t: true, e: "Such as the kidneys and lungs." },
      { a: 0, q: "Each organ is not moving separately, but all organs are connected by ____ and work together.", o: ["blood vessels", "bones", "teeth", "nails"], e: "Fill in the blank." },
      { a: 0, q: "What force pushes the blood through this network?", o: ["The pumping of the heart", "The movement of the stomach", "The movement of the kidneys", "Air"], e: "The heart is the pump." },
      { a: 0, q: "Which organs get rid of the carbon dioxide that blood collects?", o: ["The lungs", "The kidneys", "The stomach", "The liver"], e: "When we breathe out." },
      { a: 0, q: "Which organs get rid of the waste products and extra water in the blood?", o: ["The kidneys", "The lungs", "The heart", "The small intestine"], e: "In urine." }
    ]},
    { name: "Organs working as a team", questions: [
      { a: 0, q: "Which organ sends commands to the body?", o: ["The brain", "The stomach", "The kidney", "The lung"], e: "The control centre." },
      { a: 0, q: "The brain needs…", o: ["plenty of oxygen and nutrients", "nothing", "carbon dioxide", "urine"], e: "Blood brings them." },
      { a: 0, q: "Where does the absorption of food take place?", o: ["In the small intestine", "In the lungs", "In the kidneys", "In the brain"], e: "Its role in the team." },
      { a: 0, q: "Which organ stores nutrients and breaks down harmful substances?", o: ["The liver", "The heart", "The lung", "The bladder"], e: "The role of the liver." },
      { a: 0, q: "Where does gas exchange take place?", o: ["In the alveoli of the lungs", "In the stomach", "In the liver", "In the bladder"], e: "The role of the lungs." },
      { q: "The oxygen we breathe in and the nutrients we absorb are carried to cells all over the body by the blood.", t: true, e: "Using the pumping power of the heart." },
      { a: 0, q: "What gives the blood the power to reach all the cells?", o: ["The heart", "The brain", "The liver", "The kidney"], e: "The pumping power." },
      { a: 0, q: "The kidneys filter the blood to form…", o: ["urine", "saliva", "digestive juice", "sweat"], e: "The role of the kidneys." },
      { q: "The organs of the body work separately and nothing links them.", t: false, e: "The circulation of blood links them." },
      { a: 0, q: "Which sentence sums up the integration of organs?", o: ["Every organ has a role, and blood links them all", "Every organ works alone", "The heart does every job", "Organs do not need blood"], e: "The idea of integration." }
    ]},
    { name: "Ancient wisdom", questions: [
      { a: 0, q: "How did ancient Egyptians know the exact locations and shapes of the organs?", o: ["Thanks to their mummy-making skills", "By X-rays", "By the microscope", "From modern books"], e: "Making mummies." },
      { a: 0, q: "What were the jars in which they kept the organs called?", o: ["Canopic jars", "Ordinary clay pots", "Test tubes", "Glass jars"], e: "Special jars." },
      { a: 0, q: "How many organs did they keep in canopic jars?", o: ["Four", "One", "Two", "Ten"], e: "The lungs, stomach, liver and intestines." },
      { a: 0, q: "Which organ did they leave inside the body of the mummy?", o: ["The heart", "The liver", "The stomach", "The lungs"], e: "They believed it held the mind." },
      { a: 0, q: "Why did ancient Egyptians leave the heart inside the body?", o: ["They believed it was where the mind (or soul) resided", "Because it is small", "Because they could not find it", "Because it pumps blood"], e: "An ancient belief." },
      { a: 0, q: "Which organ was protected by Imsety (human-shaped lid)?", o: ["The liver", "The lungs", "The stomach", "The intestines"], e: "Protector of the liver." },
      { a: 0, q: "Which organ was protected by Hapi (baboon-shaped lid)?", o: ["The lungs", "The liver", "The stomach", "The intestines"], e: "Protector of the lungs." },
      { a: 0, q: "Which organ was protected by Duamutef (jackal-shaped lid)?", o: ["The stomach", "The liver", "The lungs", "The intestines"], e: "Protector of the stomach." },
      { a: 0, q: "Which organ was protected by Qebehsenuef (falcon-shaped lid)?", o: ["The intestines", "The liver", "The lungs", "The stomach"], e: "Protector of the intestines." },
      { q: "Modern science confirms that the heart is where we think.", t: false, e: "The heart is a pump; thinking happens in the brain." }
    ]},
    { name: "Chapter 4 challenge", questions: [
      { a: 0, q: "Match: chest.", o: ["The two lungs and between them the heart", "Stomach and intestines", "The two kidneys", "Bladder and ureters"], e: "The organs of the chest." },
      { a: 0, q: "Match: abdomen.", o: ["Stomach, small intestine and large intestine", "Lungs and heart", "The two kidneys", "The brain"], e: "The organs of the abdomen." },
      { a: 0, q: "Match: back.", o: ["The two kidneys", "The stomach", "The heart", "The lungs"], e: "On the lower back." },
      { a: 0, q: "One organ works as a pump, and two organs filter the blood to form urine. Which are they?", o: ["The heart and the kidneys", "The lung and the stomach", "The liver and the bladder", "The brain and the intestines"], e: "Revision of the chapter." },
      { a: 0, q: "Where is urine stored temporarily before it leaves the body?", o: ["The urinary bladder", "The kidney", "The stomach", "The large intestine"], e: "Revision of the last lesson." },
      { q: "The heart beats faster during effort to bring more oxygen and nutrients.", t: true, e: "Revision of Heart and Blood." },
      { a: 0, q: "Which statement is wrong?", o: ["The kidneys are in the chest between the lungs", "The heart is between the lungs", "The stomach is in the upper abdomen", "The large intestine surrounds the small intestine"], e: "The kidneys are on the lower back." },
      { a: 0, q: "Which path lets a bite of food become energy in a foot muscle?", o: ["Digestion, absorption in the small intestine, blood, heart pumps, muscle", "Digestion, kidney, urine, muscle", "Breathing, stomach, muscle", "Absorption, lung, mouth"], e: "The digestive and circulatory systems together." },
      { q: "Blood circulation is the link between all the body organs.", t: true, e: "The idea of the chapter." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Each organ has a place in the chest, abdomen or back, and blood vessels connect them so they work together", "All organs are in the chest", "Nothing links the organs", "The kidneys pump blood"], e: "Arrangement and integration of the body organs." }
    ]}
  ]
});
