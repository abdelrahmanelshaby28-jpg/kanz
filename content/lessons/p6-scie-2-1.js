registerLesson({
  id: "p6-scie-2-1",
  lang: "en",
  title: "How Breathing Works",
  intro: "You take about 20,000 breaths a day without thinking! But what goes into your body with each breath, and what comes out?",
  sections: [
    {
      icon: "🌬️", h: "What is breathing?",
      html: `<p><b>Breathing (respiration)</b> is the process by which the body takes in <b>oxygen</b> and gets rid of <b>carbon dioxide</b>.</p>
      <p>It takes place in two stages, one after the other: <b>breathing in</b> and <b>breathing out</b>.</p>`
    },
    {
      icon: "↔️", h: "Breathing in and breathing out",
      html: `<div class="table-wrap"><table>
        <tr><th></th><th>Breathing in (inhalation)</th><th>Breathing out (exhalation)</th></tr>
        <tr><td><b>Definition</b></td><td>Air containing oxygen enters the body</td><td>Air containing carbon dioxide leaves the body</td></tr>
        <tr><td><b>Oxygen</b></td><td>A large amount</td><td>A smaller amount</td></tr>
        <tr><td><b>Carbon dioxide</b></td><td>A small amount</td><td>A large amount</td></tr>
        <tr><td><b>Movement of the chest</b></td><td>Moves up</td><td>Moves down</td></tr>
      </table></div>
      <div class="tip">✋ Try it: put your hand on your chest and take a deep breath. You will feel your chest move up, and when you breathe out it moves down.</div>`
    },
    {
      icon: "🧪", h: "Activity: what is in the air we breathe out?",
      html: `<ul>
        <li>Wear safety goggles, then blow (breathe out) into one plastic bag and fill another bag with room air.</li>
        <li>Pour a little <b>limewater</b> into each bag, shake both bags well, and observe the change in colour.</li>
      </ul>
      <div class="diagram">
        <svg viewBox="0 0 520 230" role="img" aria-label="A bag of room air where limewater turns slightly cloudy, and a bag of breathed-out air where limewater turns milky white">
          <g stroke="#6f6787" stroke-width="5" stroke-linejoin="round">
            <path d="M90 40c-30 20-40 70-30 120a30 30 0 0 0 30 26h70a30 30 0 0 0 30-26c10-50 0-100-30-120z" fill="#ffffff"/>
            <path d="M62 150h126l-1 12a26 26 0 0 1-27 22H90a26 26 0 0 1-27-22z" fill="#eef6fa" stroke="none"/>
            <path d="M90 40h70" stroke-width="9" stroke="#3b82f6"/>
            <path d="M330 40c-30 20-40 70-30 120a30 30 0 0 0 30 26h70a30 30 0 0 0 30-26c10-50 0-100-30-120z" fill="#ffffff"/>
            <path d="M302 150h126l-1 12a26 26 0 0 1-27 22h-70a26 26 0 0 1-27-22z" fill="#dcd8e2" stroke="none"/>
            <path d="M330 40h70" stroke-width="9" stroke="#e5484d"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle">
            <text x="125" y="105" font-size="18">Room air</text>
            <text x="365" y="105" font-size="17">Breathed-out air</text>
            <text x="125" y="218" font-size="15">turns slightly cloudy</text>
            <text x="365" y="218" font-size="15">turns milky white</text>
          </g>
        </svg>
      </div>
      <p><b>Conclusion:</b> room air contains a <b>small</b> amount of carbon dioxide. Breathed-out air contains a <b>large</b> amount of carbon dioxide.</p>
      <div class="tip">📏 We can also use <b>gas detector tubes</b> to check the amount of oxygen and carbon dioxide in breathed-out air.</div>`
    },
    {
      icon: "💡", h: "Take care",
      html: `<ul>
        <li>The air we breathe out <b>still has oxygen</b>, but less than the air we breathe in. The body does not take all the oxygen.</li>
        <li>The air we breathe in <b>also has carbon dioxide</b>, but only a very small amount.</li>
        <li>When you run or play, your body needs more oxygen, so you breathe faster and deeper.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Breathing (respiration)", d: "The body takes in oxygen and gets rid of carbon dioxide." },
    { t: "Breathing in (inhalation)", d: "Air containing oxygen enters the body." },
    { t: "Breathing out (exhalation)", d: "Air containing carbon dioxide leaves the body." },
    { t: "Breathed-in air", d: "A large amount of oxygen and a small amount of carbon dioxide." },
    { t: "Breathed-out air", d: "A large amount of carbon dioxide and a smaller amount of oxygen." },
    { t: "Limewater", d: "Turns milky white (turbid) with carbon dioxide." }
  ],
  levels: [
    { name: "What is breathing?", questions: [
      { a: 0, q: "What is breathing?", o: ["The process by which the body takes in oxygen and gets rid of carbon dioxide", "Taking in only carbon dioxide", "Digesting food", "Pumping blood"], e: "This is the definition of breathing." },
      { a: 0, q: "Which gas does the body take in during breathing?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], e: "The body needs oxygen to live." },
      { a: 0, q: "Which gas does the body get rid of during breathing?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], e: "It leaves with the breathed-out air." },
      { a: 0, q: "How many stages does breathing have?", o: ["Two", "One", "Three", "Five"], e: "Breathing in and breathing out." },
      { a: 0, q: "What are the two stages of breathing?", o: ["Breathing in and breathing out", "Digestion and absorption", "Sleeping and waking", "Chewing and swallowing"], e: "They repeat all the time." },
      { q: "Breathing stops while we sleep.", t: false, e: "We breathe all the time." },
      { q: "A person can live for hours without breathing.", t: false, e: "The body needs oxygen all the time." },
      { q: "The respiration process occurs to get oxygen into the body and expel carbon dioxide.", t: true, e: "That is its purpose." },
      { a: 0, q: "Which stage comes first in each breath?", o: ["Breathing in, then breathing out", "Breathing out, then digestion", "Only breathing out", "Only breathing in"], e: "Air enters, then leaves." },
      { a: 0, q: "Another word for breathing is…", o: ["respiration", "digestion", "circulation", "excretion"], e: "Breathing is also called respiration." }
    ]},
    { name: "Breathing in", questions: [
      { a: 0, q: "What is breathing in (inhalation)?", o: ["The process in which air containing oxygen enters the body", "The process in which air leaves the body", "Food entering the stomach", "Blood leaving the heart"], e: "Inhalation means taking a breath in." },
      { a: 0, q: "Breathed-in air contains a large amount of…", o: ["oxygen", "carbon dioxide", "smoke", "limewater"], e: "That is why we take it in." },
      { a: 0, q: "Breathed-in air contains a small amount of…", o: ["carbon dioxide", "oxygen", "nitrogen", "air"], e: "Its percentage in air is very small." },
      { a: 0, q: "What happens to the chest during breathing in?", o: ["It moves up", "It moves down", "It does not move", "It moves left and right"], e: "The chest gets bigger so air comes in." },
      { q: "Breathed-in air is the air around us.", t: true, e: "We take it from the surrounding air." },
      { q: "Breathed-in air has no carbon dioxide at all.", t: false, e: "It has a small amount." },
      { a: 0, q: "During breathing in, air moves…", o: ["from outside into the body", "from the body to outside", "inside the stomach", "nowhere"], e: "Air enters the body." },
      { a: 0, q: "When you smell a flower you are…", o: ["breathing in", "breathing out", "digesting", "excreting"], e: "You pull air inwards." },
      { a: 0, q: "Oxygen gas enters the body through the process of…", o: ["breathing in", "exhalation", "breaking down", "building"], e: "Inhalation brings oxygen in." },
      { q: "The gas we take into our body when we breathe in, and which the body needs, is oxygen.", t: true, e: "This is the aim of breathing in." }
    ]},
    { name: "Breathing out", questions: [
      { a: 0, q: "What is breathing out (exhalation)?", o: ["The process in which air containing carbon dioxide leaves the body", "Air entering the body", "Water entering the body", "Sweat leaving the body"], e: "Exhalation means letting a breath out." },
      { a: 0, q: "Breathed-out air contains a large amount of…", o: ["carbon dioxide", "only oxygen", "dust", "fuel"], e: "The body gets rid of it." },
      { a: 0, q: "The amount of oxygen in breathed-out air is…", o: ["less than in breathed-in air", "more than in breathed-in air", "the same as in breathed-in air", "zero"], e: "The body took part of the oxygen." },
      { a: 0, q: "What happens to the chest during breathing out?", o: ["It moves down", "It moves up", "It freezes", "It does not move"], e: "The chest gets smaller and air leaves." },
      { q: "The air we breathe out has no oxygen at all.", t: false, e: "It still has oxygen, but less." },
      { a: 0, q: "When you blow up a balloon you are…", o: ["breathing out", "breathing in", "digesting", "absorbing"], e: "You push air out." },
      { a: 0, q: "The main gas that exits the body during the breathing out process is…", o: ["carbon dioxide", "oxygen", "hydrogen", "nitrogen"], e: "It leaves with the exhaled air." },
      { a: 0, q: "The body pushes air containing carbon dioxide outwards through the process of…", o: ["exhalation", "inhalation", "digestion", "absorption"], e: "Choose from the brackets: exhalation." },
      { q: "The body expels carbon dioxide gas during the inhalation process.", t: false, e: "It expels it during exhalation." },
      { q: "Breathing out is the process by which air containing oxygen enters the body.", t: false, e: "That describes breathing in." }
    ]},
    { name: "Comparing the two airs", questions: [
      { a: 0, q: "Which air has more oxygen?", o: ["Breathed-in air", "Breathed-out air", "They are equal", "Neither has oxygen"], e: "The body takes part of the oxygen." },
      { a: 0, q: "Which air has more carbon dioxide?", o: ["Breathed-out air", "Breathed-in air", "They are equal", "Neither has any"], e: "The body adds carbon dioxide to it." },
      { a: 0, q: "When comparing the air we breathe in and the air we breathe out, which gas increases in the air we breathe out?", o: ["Carbon dioxide", "Oxygen", "Neither increases", "Both increase"], e: "Carbon dioxide increases and oxygen decreases." },
      { q: "Breathed-in air does not differ from breathed-out air.", t: false, e: "They differ in oxygen and carbon dioxide." },
      { a: 0, q: "The amount of carbon dioxide in a certain volume of room air is ____ its amount in the same volume of breathed-out air.", o: ["smaller than", "greater than", "equal to", "double"], e: "Breathed-out air is rich in carbon dioxide." },
      { a: 0, q: "The amount of oxygen in a certain volume of the surrounding air is ____ its amount in the same volume of breathed-out air.", o: ["greater than", "smaller than", "equal to", "half"], e: "Breathed-out air has lost some oxygen." },
      { q: "The amount of oxygen in breathed-in air is less than that in breathed-out air.", t: false, e: "It is more." },
      { a: 0, q: "Where did the missing oxygen in breathed-out air go?", o: ["The body took it", "It turned into limewater", "It left through the ears", "It stayed in the nose"], e: "The body uses it." },
      { a: 0, q: "Where does the extra carbon dioxide in breathed-out air come from?", o: ["From the body", "From the bag", "From the goggles", "From the limewater"], e: "The body produces it and gets rid of it." },
      { a: 0, q: "Which statement correctly explains breathing?", o: ["The air we breathe out has more carbon dioxide than the air we breathe in", "The air we breathe out has no oxygen at all", "The air we breathe out has more oxygen than the air we breathe in", "The air we breathe in has no oxygen"], e: "And the air we breathe out also still has oxygen." }
    ]},
    { name: "Movement of the chest", questions: [
      { a: 0, q: "When does the chest move up?", o: ["During breathing in", "During breathing out", "During swallowing", "Never"], e: "Air enters and the chest gets bigger." },
      { a: 0, q: "When does the chest move down?", o: ["During breathing out", "During breathing in", "During chewing", "Never"], e: "Air leaves and the chest gets smaller." },
      { q: "The chest does not move during breathing.", t: false, e: "It moves up and down with each breath." },
      { a: 0, q: "How can you feel your chest moving as you breathe?", o: ["Put a hand on your chest and breathe deeply", "Close your eyes", "Stand on one foot", "Drink water"], e: "You feel it rise and fall." },
      { a: 0, q: "When you take a very deep breath in, the chest…", o: ["moves up more", "moves down more", "does not move", "moves only backwards"], e: "More air enters." },
      { q: "The chest moving up shows that air is entering the body.", t: true, e: "This happens when breathing in." },
      { a: 0, q: "A sleeping person's chest rises and falls regularly. This shows the person is…", o: ["breathing", "only digesting", "not breathing", "only dreaming"], e: "Chest movement is a sign of breathing." },
      { a: 0, q: "Match: breathing in.", o: ["The chest moves up during it", "The chest moves down during it", "It pumps blood", "It digests food"], e: "The chest moves up." },
      { a: 0, q: "Match: breathing out.", o: ["The chest moves down during it", "The chest moves up during it", "It absorbs food", "It filters blood"], e: "The chest moves down." },
      { q: "During breathing out the chest moves down and air leaves.", t: true, e: "The two happen together." }
    ]},
    { name: "The two-bag activity", questions: [
      { a: 0, q: "Which materials are used in the activity?", o: ["Plastic bags, limewater and safety goggles", "A candle and matches", "A microscope and a slide", "A balance and a ruler"], e: "These are the tools of the activity." },
      { a: 0, q: "What do we fill the first bag with?", o: ["Breathed-out air (by blowing into it)", "Water", "Sand", "Smoke"], e: "We blow to collect breathed-out air." },
      { a: 0, q: "What do we fill the second bag with?", o: ["Room air", "Breathed-out air too", "Hot water", "Oil"], e: "It is used for comparison." },
      { a: 0, q: "What do we pour into each bag?", o: ["A little limewater", "Salt", "Sugar", "Ice"], e: "Limewater detects carbon dioxide." },
      { a: 0, q: "Why do we shake both bags well?", o: ["So the limewater mixes with the air", "To heat them", "To burst them", "To let the air out"], e: "So the gas meets the liquid." },
      { a: 0, q: "Why do we wear safety goggles?", o: ["To protect the eyes from limewater", "For decoration", "To see further", "To protect the nose"], e: "Limewater can hurt the eyes." },
      { q: "The bag of room air is used for comparison.", t: true, e: "To see the difference from breathed-out air." },
      { a: 0, q: "The amount of limewater in the two bags should be…", o: ["about the same", "large in one and tiny in the other", "in one bag only", "not important"], e: "For a fair test." },
      { a: 0, q: "What is different between the two bags?", o: ["The type of air inside", "The colour of the bag", "The kind of limewater", "The place of the experiment"], e: "Room air and breathed-out air." },
      { q: "We may drink the limewater after the activity.", t: false, e: "Never taste or drink lab substances." }
    ]},
    { name: "Observation and conclusion", questions: [
      { a: 0, q: "What happens to the limewater in the bag of breathed-out air?", o: ["It turns cloudy and becomes milky white", "It stays completely clear", "It turns blue", "It evaporates"], e: "Breathed-out air is rich in carbon dioxide." },
      { a: 0, q: "What happens to the limewater in the bag of room air?", o: ["It turns slightly cloudy", "It becomes fully milky white", "It turns red", "It catches fire"], e: "Room air has a small amount of carbon dioxide." },
      { a: 0, q: "What is the conclusion?", o: ["Breathed-out air contains a large amount of carbon dioxide; room air contains a small amount", "Room air has more carbon dioxide", "The two airs are the same", "Limewater detects oxygen"], e: "More cloudiness means more of the gas." },
      { q: "Carbon dioxide gas turns limewater into blue.", t: false, e: "It turns it milky white." },
      { a: 0, q: "The gas which makes limewater turbid is…", o: ["carbon dioxide", "oxygen", "hydrogen", "nitrogen"], e: "Limewater is its detector." },
      { a: 0, q: "What happens when breathed-out air is passed through limewater?", o: ["The limewater turns milky white", "It turns blue", "It disappears", "It boils"], e: "Because of the carbon dioxide in breath." },
      { q: "Room air contains a small amount of carbon dioxide.", t: true, e: "So limewater turns only slightly cloudy." },
      { a: 0, q: "We used the same idea in the burning chapter to detect…", o: ["carbon dioxide produced by burning", "oxygen produced by burning", "water", "only smoke"], e: "Limewater turns milky in both cases." },
      { a: 0, q: "'Turbid' means…", o: ["cloudy, not clear", "very hot", "frozen", "colourful"], e: "Milky white limewater is turbid." },
      { a: 0, q: "How are burning and breathing alike?", o: ["Both produce carbon dioxide", "Both produce oxygen", "Both need limewater", "They are not alike"], e: "And both use oxygen." }
    ]},
    { name: "Measuring the gases of breath", questions: [
      { a: 0, q: "Which tool can check the amount of oxygen and carbon dioxide in breathed-out air?", o: ["Gas detector tubes", "A thermometer", "A ruler", "A balance"], e: "They give a reading of the amount of gas." },
      { a: 0, q: "We measure oxygen in room air and then in breathed-out air. The second reading is…", o: ["lower", "higher", "the same", "zero"], e: "The body took part of the oxygen." },
      { a: 0, q: "We measure carbon dioxide in room air and then in breathed-out air. The second reading is…", o: ["higher", "lower", "the same", "zero"], e: "The body added carbon dioxide." },
      { q: "Limewater gives an exact number for the amount of carbon dioxide.", t: false, e: "It only shows that the gas is there." },
      { a: 0, q: "The percentage of oxygen in breathed-in air is about…", o: ["21%", "78%", "0.04%", "100%"], e: "The same as in atmospheric air." },
      { a: 0, q: "The percentage of carbon dioxide in breathed-in air is about…", o: ["0.04%", "21%", "78%", "50%"], e: "The same as in atmospheric air." },
      { a: 0, q: "The largest part of breathed-in air is…", o: ["nitrogen", "oxygen", "carbon dioxide", "water vapour"], e: "78% of the air." },
      { q: "Nitrogen goes in with breathing in and comes out with breathing out.", t: true, e: "The body does not use it in breathing." },
      { a: 0, q: "When you breathe on cold glass, mist appears. This shows breathed-out air also contains…", o: ["water vapour", "smoke", "sand", "limewater"], e: "The water vapour condenses on the cold surface." },
      { q: "Each gas has its own detector tube.", t: true, e: "The chemical inside differs with the gas." }
    ]},
    { name: "Breathing and health", questions: [
      { a: 0, q: "What happens to your breathing when you run?", o: ["It becomes faster and deeper", "It becomes slower", "It stops", "It does not change"], e: "The body needs more oxygen." },
      { a: 0, q: "Why do we breathe faster when we play?", o: ["The body needs more oxygen", "There is less air", "The chest gets tired", "We are thirsty"], e: "And it gets rid of more carbon dioxide." },
      { a: 0, q: "When is breathing calmest?", o: ["During sleep and rest", "While running", "While climbing stairs", "While swimming fast"], e: "The body needs less oxygen." },
      { q: "Ventilating the classroom is important for pupils' health.", t: true, e: "To renew oxygen and remove carbon dioxide." },
      { a: 0, q: "In a closed crowded room, over time…", o: ["oxygen decreases and carbon dioxide increases", "oxygen increases", "the air does not change", "nitrogen disappears"], e: "Because of everyone's breathing." },
      { a: 0, q: "Which habit harms breathing?", o: ["Smoking", "Walking", "Drinking water", "Sleeping early"], e: "Smoking harms the lungs." },
      { a: 0, q: "What replaces the oxygen we use in breathing?", o: ["Green plants", "Factories", "Cars", "Animals"], e: "They release oxygen in photosynthesis." },
      { q: "Holding your breath for a very long time is good for the body.", t: false, e: "The body needs oxygen all the time." },
      { q: "Exercise is good for breathing.", t: true, e: "It strengthens the breathing muscles." },
      { a: 0, q: "Why do we feel sleepy in a closed room with poor ventilation?", o: ["Less oxygen and more carbon dioxide", "More oxygen", "The air is always cold", "Too much light"], e: "Air that is not replaced is not enough for the body." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "A lit candle is covered with a jar full of breathed-out air. Compared with a jar of ordinary air, it goes out…", o: ["sooner", "later", "at the same time", "never"], e: "Breathed-out air has less oxygen and more carbon dioxide." },
      { a: 0, q: "Why can mouth-to-mouth rescue breathing help save a person?", o: ["Breathed-out air still has oxygen", "Breathed-out air is all carbon dioxide", "Breathed-out air is hot", "It only wakes the person"], e: "It has less oxygen, but enough to help." },
      { a: 0, q: "Which line is correct?", o: ["Breathing in: a large amount of oxygen, chest moves up", "Breathing in: a large amount of carbon dioxide, chest moves down", "Breathing out: a large amount of oxygen, chest moves up", "Breathing out: no gases"], e: "These describe breathing in." },
      { a: 0, q: "A bag holds unknown air. Limewater in it turns very milky. The air is probably…", o: ["breathed-out air", "room air", "pure oxygen", "pure nitrogen"], e: "Or any air rich in carbon dioxide." },
      { q: "Oxygen disappears completely from air after we breathe it once.", t: false, e: "The body takes only part of it." },
      { a: 0, q: "An astronaut needs a suit with oxygen because…", o: ["there is no air in space", "space is hot", "space is dark", "space is crowded"], e: "There is no oxygen to breathe." },
      { a: 0, q: "Which gases enter the body when we breathe in?", o: ["All the gases of air, including oxygen", "Only oxygen", "Only carbon dioxide", "Only nitrogen"], e: "We breathe in air; the body takes oxygen from it." },
      { q: "Breathing and burning both use oxygen.", t: true, e: "And both produce carbon dioxide." },
      { a: 0, q: "Which statement is wrong?", o: ["Breathed-out air has more oxygen than breathed-in air", "The chest moves up when breathing in", "Limewater turns milky with breathed-out air", "Breathing has two stages"], e: "Breathed-out air has less oxygen." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["We breathe in oxygen-rich air and breathe out air rich in carbon dioxide", "We push air out when breathing in", "Breathing out brings oxygen in", "Breathing does not change the air"], e: "This is how breathing works." }
    ]}
  ]
});
