registerLesson({
  id: "p6-scie-2-2",
  lang: "en",
  title: "How Lungs Work",
  intro: "The air you breathe in travels on a journey inside your body until it reaches a tiny station where the most important swap of your life takes place. Let's follow the air!",
  sections: [
    {
      icon: "🗺️", h: "The path of air through the human body",
      html: `<p>The system which is responsible for the respiration process is called the <b>respiratory system</b>. Air passes through its structures in this order:</p>
      ${chainSVG([
        { t: "Nose", s: "air enters" },
        { t: "Windpipe", s: "(trachea)" },
        { t: "Two lungs", c: "#fde2e4" },
        { t: "Alveoli", s: "gas exchange", c: "#dbeafe" }
      ], true, "The path of air: nose, then windpipe, then the two lungs, then the alveoli")}`
    },
    {
      icon: "👃", h: "Stations on the way",
      html: `<div class="table-wrap"><table>
        <tr><th>The organ</th><th>Its function</th></tr>
        <tr><td><b>Nose</b></td><td>The first organ of the air path. The air enters the body through it (air can also enter through the mouth)</td></tr>
        <tr><td><b>Windpipe (trachea)</b></td><td>It allows air to pass through it to the left and right lungs in the chest</td></tr>
        <tr><td><b>Two lungs</b></td><td>The main site of gas exchange in the body</td></tr>
      </table></div>
      <p>Inside each lung there are very tiny air sacs called <b>alveoli</b>, which are surrounded by a network of <b>blood vessels</b>.</p>`
    },
    {
      icon: "🔁", h: "Gas exchange",
      html: `<p>Gas exchange takes place through the blood vessels surrounding the alveoli:</p>
      <ul>
        <li><b>Oxygen</b> in the air moves <b>into the blood</b>. Then the <b>heart</b> pumps the blood rich in oxygen throughout the whole body.</li>
        <li><b>Carbon dioxide</b> in the blood moves <b>into the air</b> inside the alveoli. The air rich in carbon dioxide goes through the windpipe and is breathed out from the nose or mouth.</li>
      </ul>
      <div class="tip">💡 Why are the alveoli surrounded by blood vessels? So that gases can be exchanged between the air in the lungs and the blood. Without alveoli there would be no gas exchange.</div>`
    },
    {
      icon: "🐟", h: "Breathing in different environments",
      html: `<p>The way living organisms breathe varies according to the environment in which they live:</p>
      <ul>
        <li><b>Fish</b> depend on <b>gills</b> to absorb the oxygen <b>dissolved in water</b> and to let out carbon dioxide.</li>
        <li>A <b>cat</b> (like a human) breathes air using its <b>lungs</b>.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Respiratory system", d: "The organs responsible for respiration." },
    { t: "Windpipe (trachea)", d: "The tube that lets air pass to the lungs." },
    { t: "Lungs", d: "The main site of gas exchange." },
    { t: "Alveoli", d: "Very tiny air sacs in the lungs, surrounded by blood vessels." },
    { t: "Gas exchange", d: "Oxygen moves into the blood and carbon dioxide moves into the air." },
    { t: "Gills", d: "The breathing organ of fish." }
  ],
  levels: [
    { name: "The path of air", questions: [
      { a: 0, q: "What do we call the system responsible for respiration?", o: ["The respiratory system", "The digestive system", "The circulatory system", "The skeletal system"], e: "It includes the nose, windpipe and lungs." },
      { a: 0, q: "Which organ is where the air enters the human body?", o: ["Nose", "Lungs", "Alveoli", "Air sacs"], e: "It is the first organ of the air path." },
      { a: 0, q: "What is the correct order of the air path?", o: ["Nose, windpipe, lungs", "Lungs, windpipe, nose", "Windpipe, nose, lungs", "Nose, lungs, windpipe"], e: "This is the path when breathing in." },
      { a: 0, q: "Where does the air path end inside the lung?", o: ["At the alveoli", "At the nose", "At the stomach", "At the heart"], e: "Gas exchange happens there." },
      { a: 0, q: "Where are the lungs?", o: ["In the chest", "In the abdomen", "In the head", "In the neck"], e: "Inside the rib cage." },
      { a: 0, q: "How many lungs does a human have?", o: ["Two", "One", "Three", "Four"], e: "A right lung and a left lung." },
      { q: "The stomach is part of the respiratory system.", t: false, e: "It belongs to the digestive system." },
      { a: 0, q: "Which organ is NOT on the path of air?", o: ["The heart", "The nose", "The windpipe", "The lung"], e: "The heart pumps blood; air does not pass through it." },
      { q: "Air passes through the windpipe before it reaches the lungs.", t: true, e: "It is the passage between the nose and the lungs." },
      { a: 0, q: "Which organ lies between the nose and the lungs on the air path?", o: ["The windpipe", "The stomach", "The heart", "The kidney"], e: "It lets air pass to the lungs." }
    ]},
    { name: "Nose and mouth", questions: [
      { a: 0, q: "What is the function of the nose in breathing?", o: ["The air enters the body through it", "Gas exchange happens in it", "It pumps blood", "It digests food"], e: "It is the entrance for air." },
      { a: 0, q: "Can air enter the body through another organ besides the nose?", o: ["Yes, through the mouth", "No, never", "Yes, through the ear", "Yes, through the eye"], e: "Air can also enter through the mouth." },
      { q: "Air can enter the body through the mouth.", t: true, e: "As the lesson says." },
      { a: 0, q: "With a blocked nose from a cold, we breathe through the…", o: ["mouth", "ear", "skin", "eye"], e: "The mouth is another entrance for air." },
      { a: 0, q: "Where does breathed-out air leave the body?", o: ["From the nose or mouth", "From the ear", "From the stomach", "From the skin"], e: "The same way it came in." },
      { q: "The nose is the first organ that air passes through.", t: true, e: "The start of the air path." },
      { a: 0, q: "What traps dust inside the nose?", o: ["Hair and mucus", "Teeth", "The tongue", "Bones"], e: "So breathing through the nose is cleaner." },
      { a: 0, q: "'The air enters the human body through the windpipe.' Correct the underlined word.", o: ["nose", "lungs", "heart", "alveoli"], e: "Air enters through the nose." },
      { q: "Gas exchange takes place inside the nose.", t: false, e: "It takes place in the alveoli of the lungs." },
      { a: 0, q: "After the nose, the air goes to the…", o: ["windpipe", "food pipe", "heart", "stomach"], e: "Then to the lungs." }
    ]},
    { name: "The windpipe", questions: [
      { a: 0, q: "What is the function of the windpipe?", o: ["It allows air to pass to the lungs", "It carries food to the stomach", "It pumps blood", "It filters urine"], e: "It is the air passage." },
      { a: 0, q: "The windpipe carries air to…", o: ["the left and right lungs", "the heart", "the stomach", "only the right lung"], e: "It leads to both lungs." },
      { q: "The windpipe allows air to pass through it to the heart.", t: false, e: "It carries air to the lungs." },
      { a: 0, q: "Which organ carries food, not air?", o: ["The food pipe", "The windpipe", "The nose", "The lung"], e: "The food pipe belongs to the digestive system." },
      { a: 0, q: "Another name for the windpipe is the…", o: ["trachea", "pharynx", "alveolus", "gill"], e: "Windpipe = trachea." },
      { q: "Air passes through the windpipe both when breathing in and when breathing out.", t: true, e: "A passage in both directions." },
      { a: 0, q: "What happens if the windpipe is blocked?", o: ["Air cannot reach the lungs", "Digestion stops", "Oxygen increases", "Nothing"], e: "It is the only way to the lungs." },
      { a: 0, q: "The ____ allows air to enter the lungs.", o: ["windpipe (trachea)", "nose", "alveoli", "mouth"], e: "Complete the sentence." },
      { a: 0, q: "Where is the windpipe?", o: ["In the neck and upper chest", "In the abdomen", "In the leg", "Only in the head"], e: "It runs from the throat to the lungs." },
      { q: "Gas exchange takes place in the windpipe.", t: false, e: "Its job is only to let air pass." }
    ]},
    { name: "The two lungs", questions: [
      { a: 0, q: "What is the function of the lungs?", o: ["Gas exchange", "Pumping blood", "Digesting food", "Filtering urine"], e: "They are the main site of gas exchange." },
      { a: 0, q: "Why are the lungs considered the main site of gas exchange in the body?", o: ["Because they contain alveoli, where gases are exchanged with the blood", "Because they are big", "Because they are in the chest", "Because they are pink"], e: "Give reason." },
      { a: 0, q: "'The lungs pump blood rich in oxygen throughout the body.' Correct the underlined word.", o: ["heart", "nose", "windpipe", "gills"], e: "The heart pumps the blood." },
      { a: 0, q: "What protects the lungs?", o: ["The ribs", "The skull", "The leg bones", "The hand bones"], e: "The ribs surround them." },
      { a: 0, q: "What is found in large numbers inside each lung?", o: ["Alveoli", "Small bones", "Teeth", "Gills"], e: "Very tiny air sacs." },
      { a: 0, q: "When we breathe in, the lungs…", o: ["fill with air", "empty of air", "stop", "fill with water"], e: "Air enters them." },
      { a: 0, q: "When we breathe out, the lungs…", o: ["let the air out", "fill with air", "fill only with blood", "disappear"], e: "Air rich in carbon dioxide leaves." },
      { q: "A human has a right lung and a left lung.", t: true, e: "Two lungs in the chest." },
      { a: 0, q: "What is the organ in our chest that exchanges oxygen and carbon dioxide?", o: ["The lung", "The heart", "The stomach", "The liver"], e: "This is the function of the lungs." },
      { a: 0, q: "Which habit keeps the lungs healthy?", o: ["Staying away from smoking and polluted air", "Breathing in smoke", "Always sitting in closed places", "Never moving"], e: "Clean air protects the lungs." }
    ]},
    { name: "The alveoli", questions: [
      { a: 0, q: "What are alveoli?", o: ["Very tiny air sacs inside each lung", "Bones in the chest", "Blood vessels", "Part of the nose"], e: "They are the end of the air path." },
      { a: 0, q: "What surrounds the alveoli?", o: ["A network of blood vessels", "Bones", "Hair", "Teeth"], e: "So gases can move easily." },
      { a: 0, q: "Why are the alveoli surrounded by a network of blood vessels?", o: ["So gases are exchanged between the air and the blood", "To warm the chest", "To digest food", "To make bones stronger"], e: "Give a reason." },
      { a: 0, q: "What happens in the absence of the alveoli?", o: ["Gas exchange does not take place", "Oxygen in the blood increases", "Breathing improves", "Nothing changes"], e: "They are where the exchange happens." },
      { a: 0, q: "The small air sacs in the lungs are called…", o: ["alveoli", "gills", "blood vessels", "windpipe"], e: "Choose the correct answer." },
      { q: "Alveoli are large and easy to see.", t: false, e: "They are very tiny." },
      { a: 0, q: "The gas exchange process occurs in the ____ during respiration.", o: ["alveoli", "windpipe", "mouth", "nose"], e: "Through the blood vessels around them." },
      { q: "Each lung has only one alveolus.", t: false, e: "Each lung has a huge number of them." },
      { a: 0, q: "Having very many alveoli helps to…", o: ["exchange more gases", "let less air in", "only make the lung heavier", "digest food"], e: "More surface means better exchange." },
      { a: 0, q: "Very tiny air sacs found in each lung, which are surrounded by blood vessels, are the…", o: ["alveoli", "gills", "ribs", "villi"], e: "Write the scientific term." }
    ]},
    { name: "Gas exchange", questions: [
      { a: 0, q: "What is gas exchange?", o: ["Transferring oxygen from the alveoli to the blood and carbon dioxide in the opposite direction", "Moving food into the blood", "Sweating", "Water entering cells"], e: "The two gases swap between air and blood." },
      { a: 0, q: "In gas exchange, oxygen moves…", o: ["from the air into the blood", "from the blood into the air", "from the stomach into the blood", "nowhere"], e: "So it can reach the whole body." },
      { a: 0, q: "In gas exchange, carbon dioxide moves…", o: ["from the blood into the air", "from the air into the blood", "from the nose to the stomach", "nowhere"], e: "So it can be breathed out." },
      { q: "In gas exchange, carbon dioxide is taken from the air into the blood.", t: false, e: "It moves from the blood into the air." },
      { a: 0, q: "Which statement correctly explains gas exchange in the lungs?", o: ["It takes in oxygen from the air into the blood", "It lets out oxygen from the blood into the air", "It takes in carbon dioxide from the air into the blood", "Gases do not move"], e: "And carbon dioxide goes the other way." },
      { a: 0, q: "Through what does gas exchange take place?", o: ["The blood vessels surrounding the alveoli", "Bones", "Teeth", "Hair"], e: "Blood meets the air of the alveoli there." },
      { a: 0, q: "After gas exchange, the blood leaving the lungs is rich in…", o: ["oxygen", "carbon dioxide", "food", "urine"], e: "It took oxygen from the air." },
      { a: 0, q: "Before gas exchange, the blood arriving at the lungs is rich in…", o: ["carbon dioxide", "oxygen", "air", "saliva"], e: "It collected it from the body." },
      { a: 0, q: "The transfer of oxygen from the lungs to the blood and of carbon dioxide from the blood to the lungs is called…", o: ["gas exchange", "building", "breathing in", "breathing out"], e: "Choose the correct answer." },
      { a: 0, q: "'Carbon dioxide in the blood moves into the heart during gas exchange.' Correct the underlined word.", o: ["air", "stomach", "nose", "bones"], e: "It moves into the air in the alveoli." }
    ]},
    { name: "Heart and blood", questions: [
      { a: 0, q: "What carries the oxygen taken in by the lungs to the whole body?", o: ["Blood", "Muscles", "Bones", "Nerves"], e: "Blood carries oxygen." },
      { a: 0, q: "The ____ pumps the blood to all the body parts.", o: ["heart", "lungs", "windpipe (trachea)", "alveoli"], e: "The heart is the pump." },
      { a: 0, q: "Blood rich in oxygen goes from the lungs first to the…", o: ["heart", "stomach", "foot", "nose"], e: "Then the heart pumps it to the body." },
      { q: "The heart pumps air to the lungs.", t: false, e: "The heart pumps blood; air enters by breathing." },
      { a: 0, q: "What carries carbon dioxide from the body parts to the lungs?", o: ["Blood", "Air", "Saliva", "Sweat"], e: "So the body can get rid of it." },
      { a: 0, q: "Why do all organs of the body need blood to reach them?", o: ["To bring them oxygen", "Only to cool them", "To colour them", "To make them heavier"], e: "Organs need oxygen to work." },
      { q: "The respiratory system, the heart and the blood work together to deliver oxygen.", t: true, e: "The lungs take in oxygen; the heart and blood deliver it." },
      { a: 0, q: "When running, the heart beats faster so that…", o: ["more oxygen reaches the muscles", "breathing slows down", "the blood cools", "the lungs stop"], e: "Muscles need more oxygen." },
      { a: 0, q: "Match: the heart.", o: ["Pumps blood rich in oxygen to all the body parts", "The organ responsible for gas exchange", "Air enters the body through it", "Carries oxygen to all the body organs"], e: "The function of the heart." },
      { a: 0, q: "Match: the blood.", o: ["Carries oxygen to all the body organs", "Air enters the body through it", "The gas exchange process occurs inside it", "An organ through which air moves to the lungs"], e: "The function of the blood." }
    ]},
    { name: "The journey of carbon dioxide", questions: [
      { a: 0, q: "Which is the correct path for carbon dioxide gas to come out of the body?", o: ["Lungs, windpipe, nose", "Nose, windpipe, lungs", "Windpipe, lungs, nose", "Lungs, nose, windpipe"], e: "The reverse of breathing in." },
      { a: 0, q: "Which is the correct path for oxygen to reach the blood?", o: ["Nose, windpipe, lungs (alveoli), blood", "Blood, lungs, nose", "Nose, stomach, blood", "Mouth, food pipe, blood"], e: "Oxygen enters the blood at the alveoli." },
      { a: 0, q: "Carbon dioxide leaves the body during…", o: ["breathing out", "breathing in", "swallowing", "sleep only"], e: "With the breathed-out air." },
      { a: 0, q: "Where does the carbon dioxide that reaches the lungs come from?", o: ["From the body parts, carried by the blood", "From the atmospheric air", "Directly from food", "From the nose"], e: "Blood collects it from the body." },
      { q: "Carbon dioxide moves from the blood into the alveoli and is then breathed out.", t: true, e: "Through the windpipe and the nose or mouth." },
      { a: 0, q: "The air rich in carbon dioxide goes out of the body through…", o: ["the windpipe, then the nose or mouth", "the food pipe", "the kidney", "only the skin"], e: "The path of breathing out." },
      { a: 0, q: "Where does the air meet the blood?", o: ["At the alveoli", "In the nose", "In the windpipe", "In the mouth"], e: "Exchange happens there." },
      { q: "Oxygen leaves the body when we breathe out in the same amount that came in.", t: false, e: "Part of it moves into the blood." },
      { a: 0, q: "The last organ that breathed-out air passes through before leaving is the…", o: ["nose or mouth", "lung", "alveoli", "heart"], e: "It leaves the body from there." },
      { a: 0, q: "The first place carbon dioxide goes after leaving the blood is the…", o: ["alveoli", "nose", "mouth", "windpipe"], e: "It moves from the blood into the air of the alveoli." }
    ]},
    { name: "Breathing of living organisms", questions: [
      { a: 0, q: "What do fish breathe with?", o: ["Gills", "Lungs", "A nose", "Only skin"], e: "Gills are the breathing organ of fish." },
      { a: 0, q: "Fish depend on ____ to absorb oxygen dissolved in water.", o: ["gills", "lungs", "fins", "scales"], e: "Complete the sentence." },
      { a: 0, q: "In fish, carbon dioxide gas leaves the body through the…", o: ["gills", "lungs", "mouth", "nose"], e: "Gills absorb oxygen and let out carbon dioxide." },
      { a: 0, q: "What does a cat breathe with?", o: ["Lungs", "Gills", "Skin", "Tail"], e: "Like humans." },
      { q: "Fish breathe using lungs.", t: false, e: "They breathe using gills." },
      { a: 0, q: "Why does the way of breathing differ between living organisms?", o: ["It varies according to the environment in which they live", "According to their colour", "According to their age", "According to their name"], e: "Water animals differ from land animals." },
      { a: 0, q: "The gills are necessary for the life of fish, as they…", o: ["absorb oxygen dissolved in water", "help fish breathe air rich in oxygen", "pump the blood out of the fish body", "digest food"], e: "And they let carbon dioxide out of the fish body." },
      { q: "Cats and humans both breathe air using their lungs.", t: true, e: "Both live on land." },
      { q: "Water contains dissolved oxygen that fish breathe.", t: true, e: "The gills absorb it." },
      { a: 0, q: "Gills in fish do a job like the ____ in humans.", o: ["lungs", "stomach", "heart", "kidneys"], e: "Both are organs of gas exchange." }
    ]},
    { name: "Chapter 2 challenge", questions: [
      { a: 0, q: "Match: the windpipe.", o: ["An organ through which air moves to the lungs", "Carries oxygen to all the body organs", "Pumps blood", "Carbon dioxide exits through it in fish"], e: "The function of the windpipe." },
      { a: 0, q: "Match: the nose.", o: ["Air enters the body through it", "The gas exchange process occurs inside it", "It pumps blood", "It absorbs oxygen dissolved in water"], e: "The function of the nose." },
      { a: 0, q: "Match: the lungs.", o: ["The gas exchange process occurs inside them in the human body", "They pump blood rich in oxygen", "Air enters the body through them first", "They carry oxygen in the blood"], e: "The function of the lungs." },
      { q: "The human body gets oxygen from food.", t: false, e: "It gets oxygen from the air by breathing." },
      { a: 0, q: "A person's alveoli are damaged by smoking. What problem does this cause?", o: ["Weak gas exchange, so less oxygen reaches the blood", "More oxygen in the blood", "Faster digestion", "Stronger muscles"], e: "The alveoli are where gases are exchanged." },
      { a: 0, q: "Which is the correct full journey of oxygen?", o: ["Nose, windpipe, alveoli, blood, heart, whole body", "Nose, heart, alveoli, blood", "Mouth, stomach, blood, lungs", "Blood, nose, windpipe, body"], e: "From the air to the organs of the body." },
      { a: 0, q: "Which of these is a property of carbon dioxide gas?", o: ["It turns limewater milky white", "It helps burning", "It is 21% of air", "It exists in breathed-in air in a large amount"], e: "It is also produced when a candle burns." },
      { q: "Breathing in brings oxygen, gas exchange moves it to the blood, and the heart delivers it.", t: true, e: "A summary of Chapter 2." },
      { a: 0, q: "Which statement is wrong?", o: ["The windpipe pumps blood", "The nose lets air enter", "The lungs exchange gases", "Fish breathe with gills"], e: "The heart pumps blood." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["The lungs, with their alveoli, are where gases are exchanged between the air and the blood", "The nose is where gases are exchanged", "The heart is where air enters", "The windpipe pumps blood"], e: "This is how lungs work." }
    ]}
  ]
});
