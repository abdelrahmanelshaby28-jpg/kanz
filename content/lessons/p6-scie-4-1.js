registerLesson({
  id: "p6-scie-4-1",
  lang: "en",
  title: "Heart and Blood",
  intro: "Put a finger on your wrist… feel that beat? It is a message from your heart saying: I am working, delivering oxygen and food to every part of your body!",
  sections: [
    {
      icon: "❤️", h: "Why does the body need blood?",
      html: `<p>Different parts of the body need <b>oxygen</b> and <b>nutrients</b> to produce the energy they need to do their functions. These are carried to the body by the <b>blood</b>, which the <b>heart</b> pumps through a large network of <b>blood vessels</b>.</p>
      <p>The <b>heart</b> works like a <b>pump</b>: it sends blood to all parts of the body through the blood vessels, and then receives it again.</p>`
    },
    {
      icon: "💓", h: "Heartbeat and pulse",
      html: `<p>The <b>heartbeat</b> is the continuous movement of the heart as it pumps blood.</p>
      <p>The heartbeat travels through the blood vessels and can be felt as a <b>pulse</b> at certain points on the body, such as the <b>wrist</b>, the <b>neck</b> and the <b>ankle</b>.</p>`
    },
    {
      icon: "🔄", h: "Blood circulation",
      html: `<p><b>Blood circulation</b> is the continuous movement of blood through a network of blood vessels spread throughout the body. Blood moves as follows:</p>
      <div class="diagram">
        <svg viewBox="0 0 520 300" role="img" aria-label="Blood circulation: the heart pumps oxygen-rich blood to the body, it returns carrying carbon dioxide, the heart pumps it to the lungs, and it returns rich in oxygen">
          <defs>
            <marker id="ecr" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" viewBox="0 0 10 10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e5484d"/></marker>
            <marker id="ecb" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" viewBox="0 0 10 10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3b82f6"/></marker>
          </defs>
          <g fill="none" stroke-width="6" stroke-linejoin="round">
            <path d="M190 140H110V37H184" stroke="#3b82f6" marker-end="url(#ecb)"/>
            <path d="M190 263H80V162H184" stroke="#3b82f6" marker-end="url(#ecb)"/>
            <path d="M330 37H410V140H336" stroke="#e5484d" marker-end="url(#ecr)"/>
            <path d="M330 162H440V263H336" stroke="#e5484d" marker-end="url(#ecr)"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <rect x="190" y="10" width="140" height="54" rx="16" fill="#dbeafe"/><text x="260" y="44" font-size="20">Lungs</text>
            <rect x="190" y="123" width="140" height="54" rx="16" fill="#fde2e4"/><text x="260" y="157" font-size="20">Heart</text>
            <rect x="190" y="236" width="140" height="54" rx="16" fill="#fff0c2"/><text x="260" y="270" font-size="19">Whole body</text>
            <g font-size="22">
              <circle cx="466" cy="212" r="16" fill="#e5484d"/><text x="466" y="220" style="fill:#fff">1</text>
              <circle cx="54" cy="212" r="16" fill="#3b82f6"/><text x="54" y="220" style="fill:#fff">2</text>
              <circle cx="84" cy="88" r="16" fill="#3b82f6"/><text x="84" y="96" style="fill:#fff">3</text>
              <circle cx="436" cy="88" r="16" fill="#e5484d"/><text x="436" y="96" style="fill:#fff">4</text>
            </g>
          </g>
        </svg>
        <p class="legend"><span style="color:#e5484d">■</span> blood rich in oxygen &nbsp; <span style="color:#3b82f6">■</span> blood rich in carbon dioxide</p>
      </div>
      <ul>
        <li><b>1:</b> The heart pumps blood rich in oxygen and nutrients to all parts of the body.</li>
        <li><b>2:</b> The blood collects carbon dioxide and waste produced in the body and returns to the heart.</li>
        <li><b>3:</b> The heart pumps the blood that carries carbon dioxide to the lungs.</li>
        <li><b>4:</b> The blood lets out carbon dioxide, takes in oxygen in the lungs, and returns to the heart.</li>
      </ul>
      <div class="tip">💡 The <b>circulatory system</b> is the system responsible for pumping and circulating the blood throughout the body. It includes the heart and the blood vessels.</div>`
    },
    {
      icon: "⏱️", h: "Activity: let's measure your pulse",
      html: `<ul>
        <li>Put your finger near the base of your thumb on your wrist and find the place where it is beating.</li>
        <li>While sitting, use a stopwatch and count how many times your heart beats in 1 minute.</li>
        <li>After jumping lightly, measure your pulse for 1 minute again.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>While sitting</th><th>After jumping lightly</th></tr>
        <tr><td>About 70 beats per minute</td><td>About 110 beats per minute</td></tr>
      </table></div>
      <p><b>Conclusion:</b> the human heart beats faster during effort, such as movement or exercise, because the heart pumps blood faster to provide the body with more oxygen and nutrients needed to produce energy.</p>`
    }
  ],
  terms: [
    { t: "Heart", d: "A pump that sends blood to all the body and receives it again." },
    { t: "Heartbeat", d: "The continuous movement of the heart as it pumps blood." },
    { t: "Pulse", d: "The heartbeat felt at the wrist, neck or ankle." },
    { t: "Blood circulation", d: "The continuous movement of blood through a network of blood vessels." },
    { t: "Blood vessels", d: "Fine tubes spread through the body in which blood flows." },
    { t: "Circulatory system", d: "The heart and the blood vessels." }
  ],
  levels: [
    { name: "Why do we need blood?", questions: [
      { a: 0, q: "What do the parts of the body need to produce energy?", o: ["Oxygen and nutrients", "Carbon dioxide and waste", "Limewater", "Iodine"], e: "Blood carries them." },
      { a: 0, q: "What is the component that carries oxygen and nutrients to all body parts?", o: ["Blood", "Saliva", "Gastric juice", "Bile juice"], e: "The function of blood." },
      { a: 0, q: "What pumps blood to the whole body?", o: ["The heart", "The lungs", "The stomach", "The kidneys"], e: "The heart is a pump." },
      { a: 0, q: "Blood flows in the body inside the…", o: ["blood vessels", "windpipe", "food pipe", "bones"], e: "A network of fine tubes." },
      { q: "The parts of the body need energy to do their functions.", t: true, e: "They produce it from oxygen and nutrients." },
      { a: 0, q: "What are the important things that blood carries to the whole body?", o: ["Oxygen and nutrients", "Muscles", "Bones", "Teeth"], e: "And it carries waste away." },
      { a: 0, q: "Where does the blood get oxygen?", o: ["From the lungs", "From the stomach", "From the kidneys", "From the skin"], e: "At gas exchange." },
      { a: 0, q: "Where does the blood get nutrients?", o: ["From the small intestine", "From the lungs", "From the heart", "From the bladder"], e: "At absorption." },
      { q: "Blood carries only oxygen and does not carry nutrients.", t: false, e: "It carries both." },
      { a: 0, q: "The network of blood vessels in the body is…", o: ["large and spread throughout the body", "found only in the heart", "found only in the foot", "not there"], e: "It reaches every organ." }
    ]},
    { name: "The heart", questions: [
      { a: 0, q: "The heart works like a…", o: ["pump", "filter", "store", "grinder"], e: "It pumps blood." },
      { a: 0, q: "What is the function of the heart?", o: ["It sends blood to all parts of the body and then receives it again", "It digests food", "It filters waste from blood", "It stores nutrients"], e: "This is the function of the heart." },
      { q: "The heart plays a role in digesting the food we eat.", t: false, e: "Its job is to pump blood." },
      { q: "The heart is constantly beating to pump out blood.", t: true, e: "All through life." },
      { q: "The heart plays a role in storing nutrients.", t: false, e: "The liver stores them." },
      { a: 0, q: "Where is the heart?", o: ["In the chest, between the lungs", "In the abdomen", "In the head", "In the back"], e: "Protected by the ribs." },
      { a: 0, q: "The heart sends blood through the…", o: ["blood vessels", "nerves", "bones", "food pipe"], e: "Then the blood returns to it." },
      { a: 0, q: "The ____ is the organ that pumps blood to all body parts.", o: ["heart", "lungs", "liver", "kidneys"], e: "Choose the correct answer." },
      { a: 0, q: "After the blood travels round the body, it…", o: ["returns to the heart", "leaves the body", "all turns into urine", "stops"], e: "The heart receives it again." },
      { a: 0, q: "What is the organ that works like a pump to send blood to the whole body?", o: ["The heart", "The liver", "The lung", "The stomach"], e: "From the school book questions." }
    ]},
    { name: "Heartbeat and pulse", questions: [
      { a: 0, q: "What is the heartbeat?", o: ["The continuous movement of the heart as it pumps blood", "The movement of the chest in breathing", "The movement of the stomach", "The sound of swallowing"], e: "The definition of heartbeat." },
      { a: 0, q: "What do we call the heartbeat felt at certain points on the body?", o: ["Pulse", "Breathing", "Digestion", "Excretion"], e: "It travels through the blood vessels." },
      { a: 0, q: "Where can the pulse be felt?", o: ["Wrist, neck and ankle", "Hair and nails", "Teeth", "Only the ear"], e: "Three points named in the lesson." },
      { a: 0, q: "The doctor can clearly and easily measure heartbeats at the…", o: ["wrist", "stomach wall", "leg muscles", "liver lobe"], e: "A clear point for the pulse." },
      { q: "The heartbeat travels through the blood vessels.", t: true, e: "So we feel it as a pulse." },
      { q: "The pulse can be felt only at the heart.", t: false, e: "We feel it at the wrist, neck and ankle." },
      { a: 0, q: "The number of pulses is about the same as the number of…", o: ["heartbeats", "swallows", "blinks", "teeth"], e: "Each beat gives one pulse." },
      { a: 0, q: "What do we call the movement of the heart pumping out blood?", o: ["Heartbeat", "Breathing in", "Absorption", "Breathing out"], e: "A continuous movement." },
      { q: "The ankle is one of the points where we can feel the pulse.", t: true, e: "With the wrist and neck." },
      { a: 0, q: "With which part do we feel the pulse at the wrist?", o: ["The fingertips", "The elbow", "The knee", "The nose"], e: "Put a finger near the base of the thumb." }
    ]},
    { name: "Blood circulation", questions: [
      { a: 0, q: "What is blood circulation?", o: ["The continuous movement of blood through a network of blood vessels spread throughout the body", "The movement of food in the intestines", "The movement of air in the lungs", "The movement of urine in the ureter"], e: "The definition of blood circulation." },
      { a: 0, q: "Which system is responsible for pumping and circulating blood?", o: ["The circulatory system", "The digestive system", "The respiratory system", "The urinary system"], e: "It includes the heart and blood vessels." },
      { a: 0, q: "What does the circulatory system include?", o: ["The heart and blood vessels", "The lungs and windpipe", "The stomach and intestines", "The kidneys and bladder"], e: "As the lesson says." },
      { q: "Blood moves through the body in one direction and then stops.", t: false, e: "It circulates all the time." },
      { a: 0, q: "Blood flows inside an integrated network of fine tubes spread throughout the body called…", o: ["blood vessels", "rhythmic pulses", "respiratory gases", "absorbed nutrients"], e: "Choose the correct answer." },
      { a: 0, q: "Blood vessels are found in…", o: ["all parts of the body", "only the heart", "only the lungs", "only the intestines"], e: "Such as the liver, lungs and small intestine." },
      { q: "Blood circulation is a continuous movement that does not stop.", t: true, e: "As long as the heart beats." },
      { a: 0, q: "What moves the blood through the blood vessels?", o: ["The pumping of the heart", "The movement of the stomach", "The movement of the eye", "Only gravity"], e: "The heart is the pump." },
      { a: 0, q: "Blood flows through ____ spread throughout the body.", o: ["blood vessels", "the windpipe", "the ureters", "only villi"], e: "Complete the statement." },
      { a: 0, q: "Blood circulation connects…", o: ["all the organs of the body", "only the heart and stomach", "only the lungs and nose", "only the bones"], e: "It brings blood to every organ." }
    ]},
    { name: "From the heart to the body and back", questions: [
      { a: 0, q: "What is the first step of blood circulation?", o: ["The heart pumps blood rich in oxygen and nutrients to all parts of the body", "Blood turns into urine", "The lungs digest food", "Blood stops in the heart"], e: "The start of the circulation." },
      { a: 0, q: "Blood loaded with ____ is pumped to different body parts.", o: ["oxygen and nutrients", "carbon dioxide and waste products", "oxygen and waste products", "carbon dioxide and nutrients"], e: "What the organs need." },
      { a: 0, q: "The blood collects ____ and waste produced from body parts.", o: ["carbon dioxide", "oxygen", "nutrients", "digestive juice"], e: "Products of the organs' work." },
      { a: 0, q: "Where does blood go after collecting carbon dioxide and waste?", o: ["Back to the heart", "To the mouth", "To the bladder", "To the skin"], e: "The second step." },
      { a: 0, q: "The blood collects carbon dioxide gas and waste produced from…", o: ["all body parts", "the lungs only", "the stomach only", "the liver only"], e: "From everywhere in the body." },
      { q: "Blood delivers oxygen to the organs and takes carbon dioxide from them.", t: true, e: "An exchange at the organs." },
      { a: 0, q: "Where do the waste and carbon dioxide in the blood come from?", o: ["From the work of the body parts", "From the air", "Directly from food", "From drinking water"], e: "They are produced inside the body." },
      { a: 0, q: "Blood returning from the body to the heart is rich in…", o: ["carbon dioxide", "oxygen", "saliva", "starch"], e: "It collected it from the organs." },
      { a: 0, q: "The blood pumped out from the heart carries ____ and nutrients to the whole body.", o: ["oxygen", "urine", "carbon dioxide", "saliva"], e: "Fill in the blank." },
      { a: 0, q: "The order of steps 1 and 2 is:", o: ["heart, body, heart", "body, lungs, body", "lungs, stomach, heart", "heart, bladder, heart"], e: "There and back." }
    ]},
    { name: "From the heart to the lungs and back", questions: [
      { a: 0, q: "The heart sends blood rich in carbon dioxide to the…", o: ["lungs", "small intestine", "diaphragm", "stomach"], e: "The third step." },
      { a: 0, q: "Why does the heart send blood rich in carbon dioxide to the lungs?", o: ["So it lets out carbon dioxide and takes in oxygen", "To digest food", "To turn into urine", "To cool down"], e: "Give a reason: gas exchange." },
      { a: 0, q: "What happens to the blood in the lungs?", o: ["It lets out carbon dioxide and takes in oxygen", "It takes in carbon dioxide", "It takes in nutrients", "It lets out oxygen"], e: "The fourth step." },
      { a: 0, q: "Where does the blood go after taking in oxygen in the lungs?", o: ["It returns to the heart", "It goes to the bladder", "It leaves with breathed-out air", "It stays in the lungs"], e: "So the heart can pump it to the body." },
      { q: "Blood takes in oxygen in the lungs.", t: true, e: "At the alveoli." },
      { a: 0, q: "What happens if the heart receives the blood rich in oxygen?", o: ["It pumps it to all parts of the body", "It sends it back to the lungs", "It stores it", "It turns it into urine"], e: "And the circulation starts again." },
      { a: 0, q: "Blood returning from the lungs to the heart is rich in…", o: ["oxygen", "carbon dioxide", "waste", "starch"], e: "After gas exchange." },
      { q: "The heart pumps blood to the lungs so that it takes in nutrients.", t: false, e: "So that it takes in oxygen." },
      { a: 0, q: "What is the correct order of the whole circulation?", o: ["Heart, body, heart, lungs, heart", "Heart, lungs, body, stomach", "Lungs, body, stomach, heart", "Body, heart, bladder, lungs"], e: "Four repeating steps." },
      { a: 0, q: "The blood that has returned to the heart is sent to the ____ to exchange carbon dioxide with ____.", o: ["lungs / oxygen", "stomach / food", "kidneys / water", "liver / fat"], e: "Fill in the blanks." }
    ]},
    { name: "Red and blue", questions: [
      { a: 0, q: "In diagrams of the circulation, red shows blood rich in…", o: ["oxygen", "carbon dioxide", "waste", "water"], e: "The key of the diagram." },
      { a: 0, q: "In diagrams of the circulation, blue shows blood rich in…", o: ["carbon dioxide", "oxygen", "nutrients", "saliva"], e: "The key of the diagram." },
      { a: 0, q: "Blood leaving the heart for the body is drawn in…", o: ["red", "blue", "green", "yellow"], e: "It is rich in oxygen." },
      { a: 0, q: "Blood leaving the heart for the lungs is drawn in…", o: ["blue", "red", "green", "white"], e: "It is rich in carbon dioxide." },
      { a: 0, q: "Blood returning from the lungs to the heart is drawn in…", o: ["red", "blue", "black", "green"], e: "It took in oxygen." },
      { a: 0, q: "Blood returning from the body to the heart is drawn in…", o: ["blue", "red", "yellow", "white"], e: "It collected carbon dioxide." },
      { q: "Blood rich in carbon dioxide is really blue inside the body.", t: false, e: "Blue is only used in drawings; blood is always red." },
      { a: 0, q: "Where does the blood change from 'blue' to 'red' in the diagram?", o: ["In the lungs", "In the stomach", "In the kidneys", "In the foot"], e: "It takes in oxygen there." },
      { a: 0, q: "Where does the blood change from 'red' to 'blue' in the diagram?", o: ["In the parts of the body", "In the lungs", "In the nose", "In the windpipe"], e: "It gives oxygen and takes carbon dioxide there." },
      { q: "The colours in the diagram help us know the kind of blood in each part of the circulation.", t: true, e: "A way to make it clear." }
    ]},
    { name: "The pulse activity", questions: [
      { a: 0, q: "Where do we put a finger to measure the pulse in the activity?", o: ["Near the base of the thumb on the wrist", "On the knee", "On the forehead", "On the elbow"], e: "A clear point for the pulse." },
      { a: 0, q: "Which tool do we need to measure the pulse?", o: ["A stopwatch", "A thermometer", "A ruler", "A balance"], e: "To time one minute." },
      { a: 0, q: "For how long do we count the beats?", o: ["1 minute", "An hour", "One second", "A day"], e: "Beats per minute." },
      { a: 0, q: "The number of beats while sitting in the activity is about…", o: ["70 beats per minute", "10 beats", "300 beats", "zero"], e: "At rest." },
      { a: 0, q: "The number of beats after jumping lightly in the activity is about…", o: ["110 beats per minute", "70 beats", "20 beats", "zero"], e: "It increased with effort." },
      { q: "The number of beats after jumping is less than while sitting.", t: false, e: "It increases after effort." },
      { a: 0, q: "What is the last step of the activity?", o: ["Compare the number of heartbeats before and after movement", "Drink water", "Sleep", "Eat"], e: "To reach the conclusion." },
      { q: "We measure the pulse twice: once while sitting and once after movement.", t: true, e: "For comparison." },
      { a: 0, q: "What happens if a student jumps lightly?", o: ["The number of heartbeats increases", "The number of heartbeats decreases", "The heart stops", "Nothing changes"], e: "The result of the activity." },
      { a: 0, q: "What do we really measure when we count the pulse?", o: ["The number of heartbeats per minute", "The number of breaths", "The amount of blood", "Body temperature"], e: "The pulse shows the heartbeat." }
    ]},
    { name: "The heart and effort", questions: [
      { a: 0, q: "Why does your pulse become faster after exercising?", o: ["To carry more oxygen and nutrients to the whole body quickly", "To let blood rest slowly", "Because there are not enough nutrients", "To cool the blood"], e: "The conclusion of the activity." },
      { a: 0, q: "When exercising, the heart rate…", o: ["increases", "decreases", "stops", "does not change"], e: "The body needs more energy." },
      { a: 0, q: "When is the pulse calmest?", o: ["During rest and sleep", "While running", "While climbing stairs", "While jumping"], e: "The body needs less." },
      { q: "During effort, the breathing rate also increases with the heartbeat.", t: true, e: "To bring in more oxygen." },
      { a: 0, q: "Muscles during running need…", o: ["more energy", "less energy", "no energy", "sleep"], e: "So they need more oxygen and nutrients." },
      { q: "The heart always beats at the same speed whatever we do.", t: false, e: "It changes with effort." },
      { a: 0, q: "After stopping running and resting a little, the pulse…", o: ["gradually returns to normal", "keeps increasing", "stops", "doubles"], e: "The body needs less." },
      { a: 0, q: "Which habit makes the heart stronger?", o: ["Exercising regularly", "Sitting all day", "Eating lots of fat", "Staying up late"], e: "Exercise is good for the heart." },
      { q: "The heart pumps blood faster during effort to provide the body with what it needs.", t: true, e: "Oxygen and nutrients." },
      { a: 0, q: "A person's pulse is 72 while sitting. After climbing stairs we expect it to be…", o: ["more than 72", "less than 72", "exactly 72", "zero"], e: "Effort raises the pulse." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "Complete: blood leaving the heart carries ____ and nutrients to the body, collects ____ and waste, then goes to the ____ for gas exchange.", o: ["oxygen / carbon dioxide / lungs", "carbon dioxide / oxygen / stomach", "oxygen / starch / kidneys", "water / oxygen / intestines"], e: "A summary of the circulation." },
      { a: 0, q: "Which two systems meet at the lungs?", o: ["Circulatory and respiratory", "Digestive and urinary", "Circulatory and digestive", "Urinary and respiratory"], e: "Blood exchanges gases with the air." },
      { a: 0, q: "Which two systems meet at the villi of the small intestine?", o: ["Circulatory and digestive", "Circulatory and respiratory", "Respiratory and urinary", "Digestive and respiratory"], e: "Blood takes the absorbed nutrients." },
      { a: 0, q: "What happens if blood vessels stop bringing blood to an organ?", o: ["It gets no oxygen and nutrients, so it cannot work", "It works better", "It is not affected", "It gets bigger"], e: "Every organ depends on blood." },
      { q: "The heart receives blood from the body and from the lungs.", t: true, e: "Then it pumps it out again." },
      { a: 0, q: "Which statement is wrong?", o: ["Blood takes in oxygen in the stomach", "The heart is a pump", "The pulse can be felt at the wrist", "Blood circulation is continuous"], e: "It takes in oxygen in the lungs." },
      { a: 0, q: "Why do breathing and pulse both increase when we run?", o: ["To take in more oxygen and deliver it faster to the muscles", "Only because it is hot", "Because there is little food", "By chance"], e: "The two systems work together." },
      { a: 0, q: "How is the heart like a water pump?", o: ["Both push a liquid through tubes", "Both are made of metal", "Both work by electricity", "Both clean the liquid"], e: "The heart pushes blood through the vessels." },
      { q: "Blood circulation starts and ends at the heart.", t: true, e: "The heart is the centre of the circulation." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["The heart pumps blood through the blood vessels to carry oxygen and nutrients and to collect carbon dioxide and waste", "The heart digests food", "Blood stays still in one place", "The lungs pump the blood"], e: "The function of the heart and blood." }
    ]}
  ]
});
