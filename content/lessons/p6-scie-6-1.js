registerLesson({
  id: "p6-scie-6-1",
  lang: "en",
  title: "Transpiration",
  intro: "A plant drinks a lot through its roots… but it does not use everything it drinks! The rest leaves as vapour through tiny 'windows' in its leaves.",
  sections: [
    {
      icon: "💨", h: "What is transpiration?",
      html: `<p>The green plant does not use all the water it absorbs from the soil. Some of it (the excess amount) is released as <b>water vapour</b>.</p>
      <p><b>Transpiration</b> is the process by which a plant loses water as vapour to the air.</p>`
    },
    {
      icon: "🔬", h: "Stomata: the exits for vapour",
      html: `<p>Most transpiration in a plant occurs through small pores known as <b>stomata</b>.</p>
      <p><b>Stomata</b> are small pores found mostly on the <b>lower surface (underside)</b> of leaves. They act as exits for water vapour.</p>
      <div class="tip">💡 Function of stomata: they help the plant to get rid of excess water in the form of water vapour.</div>`
    },
    {
      icon: "🧪", h: "Activity: a plant with leaves and a plant without",
      html: `<p><b>Tools:</b> plant (1) with its leaves, plant (2) with all its leaves removed, transparent plastic bags, a twist tie or string.</p>
      <ul>
        <li>Cover each plant with a transparent plastic bag and tie it tightly around the stem.</li>
        <li>Leave the two plants in a sunny place for several hours.</li>
        <li>Check whether water drops formed inside the two bags.</li>
      </ul>
      <div class="diagram">
        <svg viewBox="0 0 520 240" role="img" aria-label="A plant with leaves inside a bag where water drops form, and a plant without leaves inside a bag where no drops form">
          <g stroke="#6f6787" stroke-width="4" stroke-linejoin="round">
            <path d="M90 150c-34-40-30-110 45-120c75 10 79 80 45 120z" fill="#f4fbff"/>
            <path d="M330 150c-34-40-30-110 45-120c75 10 79 80 45 120z" fill="#f4fbff"/>
            <path d="M105 160h60l-8 40h-44z" fill="#e4572e"/>
            <path d="M345 160h60l-8 40h-44z" fill="#e4572e"/>
          </g>
          <g stroke="#17a673" stroke-width="5" fill="#b7e4c7">
            <path d="M135 160V70"/>
            <ellipse cx="112" cy="96" rx="20" ry="10" transform="rotate(-25 112 96)"/>
            <ellipse cx="158" cy="96" rx="20" ry="10" transform="rotate(25 158 96)"/>
            <ellipse cx="135" cy="62" rx="12" ry="18"/>
            <path d="M375 160V70M375 110l-16-12M375 96l16-12" fill="none"/>
          </g>
          <g fill="#3b82f6">
            <circle cx="82" cy="92" r="5"/><circle cx="94" cy="120" r="5"/><circle cx="188" cy="92" r="5"/><circle cx="178" cy="122" r="5"/><circle cx="110" cy="46" r="5"/><circle cx="162" cy="46" r="5"/>
          </g>
          <g font-family="Cairo, sans-serif" font-weight="700" text-anchor="middle" font-size="15">
            <text x="135" y="226">Plant (1) with leaves: drops form</text>
            <text x="375" y="226">Plant (2) without leaves: none</text>
          </g>
        </svg>
      </div>
      <p><b>Conclusion:</b> the plant carries out transpiration, during which water leaves through the <b>stomata</b> as vapour and condenses into water drops on the inside surface of the plastic bag.</p>`
    },
    {
      icon: "❄️", h: "Why is transpiration useful?",
      html: `<ul>
        <li>It helps the plant get rid of excess water.</li>
        <li>It works to lower the temperature around the plant. Egypt has a desert climate, so plants act like a <b>natural air conditioner</b> that helps to cool the air for us.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Transpiration", d: "The process by which a plant loses water as vapour to the air." },
    { t: "Stomata", d: "Small pores, mostly on the underside of leaves, that act as exits for water vapour." },
    { t: "Water vapour", d: "Water in its gas state." },
    { t: "Condensation", d: "Water vapour changing into water drops on a cooler surface." },
    { t: "Excess water", d: "Water that the plant does not use." },
    { t: "Underside of a leaf", d: "The lower surface, where most stomata are found." }
  ],
  levels: [
    { name: "What is transpiration?", questions: [
      { a: 0, q: "What is transpiration?", o: ["The process by which a plant loses water as vapour to the air", "The plant making its food", "Roots absorbing water", "The plant breathing"], e: "The definition of transpiration." },
      { a: 0, q: "In what form does water leave the plant in transpiration?", o: ["Water vapour", "A lot of liquid water", "Ice", "Sweet juice"], e: "As vapour." },
      { a: 0, q: "From which part does most transpiration occur?", o: ["The leaves", "The roots", "The fruits", "The seeds"], e: "Through the stomata." },
      { a: 0, q: "Transpiration is the process by which a plant loses water as ____ from ____.", o: ["vapour / leaves", "liquid / stems", "vapour / roots", "liquid / roots"], e: "Choose the correct answer." },
      { q: "Transpiration is when plants release oxygen.", t: false, e: "It is the release of water vapour." },
      { a: 0, q: "What is it called when the water inside a plant changes into water vapour and is released from the leaves?", o: ["Transpiration", "Photosynthesis", "Absorption", "Digestion"], e: "From the school book questions." },
      { a: 0, q: "The ability of the green plant to get rid of the excess water through stomata is called…", o: ["transpiration", "reproduction", "photosynthesis", "absorption"], e: "Choose the correct answer." },
      { q: "Transpiration actively happens from the stems, not the leaves.", t: false, e: "It happens mainly from the leaves." },
      { a: 0, q: "Where does the water vapour from the plant go?", o: ["Into the air", "Into the soil", "Into the roots", "Into the seeds"], e: "It is released into the atmosphere." },
      { q: "In transpiration the plant loses water.", t: true, e: "As vapour." }
    ]},
    { name: "Excess water", questions: [
      { a: 0, q: "Does the plant use all the water it absorbs?", o: ["No, some of it is excess", "Yes, all of it", "It absorbs no water", "Always exactly half"], e: "The excess leaves by transpiration." },
      { q: "The plant uses all the water it absorbs in photosynthesis.", t: false, e: "Part of it leaves as vapour." },
      { a: 0, q: "The plant absorbs water from the soil through its…", o: ["roots", "stems", "leaves", "flowers"], e: "The function of roots." },
      { a: 0, q: "What happens to the water the plant does not need?", o: ["It is released as water vapour", "It turns into starch", "It returns to the soil through the roots", "It freezes"], e: "By transpiration." },
      { a: 0, q: "The process of ____ works to get rid of excess water from the plant's leaves.", o: ["transpiration", "photosynthesis", "respiration", "transportation"], e: "The function of transpiration." },
      { a: 0, q: "Part of the absorbed water is used by the plant in…", o: ["photosynthesis", "making oxygen from air", "burning", "digestion"], e: "Water is needed for photosynthesis." },
      { q: "A plant absorbs water and loses part of it by transpiration.", t: true, e: "The movement of water in a plant." },
      { a: 0, q: "Which organ absorbs water and which lets it out?", o: ["Roots absorb and leaves let it out", "Leaves absorb and roots let it out", "The stem does both", "Fruits absorb and flowers let it out"], e: "Water enters low down and leaves high up." },
      { a: 0, q: "The water that leaves by transpiration was originally…", o: ["water from the soil", "only rain on the leaves", "vapour from the air", "the plant's sweat"], e: "The roots absorbed it." },
      { a: 0, q: "'Excess' means the water is…", o: ["more than the plant needs", "very little", "polluted", "hot"], e: "The plant does not need it." }
    ]},
    { name: "Stomata", questions: [
      { a: 0, q: "What are stomata?", o: ["Small pores in leaves through which water vapour leaves", "Small roots", "Seeds", "Thorns"], e: "The definition of stomata." },
      { a: 0, q: "Where are most stomata found?", o: ["On the lower surface (underside) of leaves", "On the upper surface of leaves", "On the roots", "On the fruits"], e: "The underside." },
      { q: "Stomata are small pores found mostly on the upper surface of leaves.", t: false, e: "On the lower surface." },
      { a: 0, q: "The main function of the stomata is to act as exits of…", o: ["water vapour", "water", "salts", "ice"], e: "In transpiration." },
      { a: 0, q: "Stomata help the plant to…", o: ["get rid of excess water in the form of water vapour", "absorb water from the soil", "stay fixed in the soil", "make seeds"], e: "Their function." },
      { a: 0, q: "What are the small pores called, which are mostly on the underside of leaves, that act as exits for water vapour?", o: ["Stomata", "Villi", "Alveoli", "Gills"], e: "From the school book questions." },
      { q: "Stomata are large and easily seen with the eye.", t: false, e: "They are very small." },
      { a: 0, q: "Stomata are found in the…", o: ["leaves", "stem only", "root only", "fruit only"], e: "Mainly in the leaves." },
      { a: 0, q: "The main function of stomata is to perform the process of…", o: ["transpiration", "reproduction", "respiration only", "storing starch"], e: "Letting water vapour out." },
      { a: 0, q: "Which tool lets us see stomata?", o: ["A microscope", "A ruler", "A thermometer", "A balance"], e: "They are tiny." }
    ]},
    { name: "Tools and steps", questions: [
      { a: 0, q: "What is the difference between plant (1) and plant (2)?", o: ["Plant (1) has its leaves; plant (2) has all its leaves removed", "Plant (1) is small; plant (2) is big", "Plant (1) is in shade; plant (2) is in sun", "Plant (1) has no roots"], e: "Whether it has leaves." },
      { a: 0, q: "What do we cover each plant with?", o: ["A transparent plastic bag", "Aluminium foil", "Black cloth", "A box"], e: "So we can see the drops." },
      { a: 0, q: "Where do we tie the bag?", o: ["Tightly around the stem", "Around the roots", "Loosely around the whole pot", "We do not tie it"], e: "So the vapour does not escape." },
      { a: 0, q: "Where do we leave the two plants?", o: ["In a sunny place", "In the fridge", "In the dark", "Under water"], e: "For several hours." },
      { a: 0, q: "How long do we leave the two plants?", o: ["Several hours", "One second", "A year", "One minute"], e: "So transpiration can occur." },
      { a: 0, q: "What do we check afterwards?", o: ["Whether water drops formed inside the two bags", "The colour of the leaves", "The length of the roots", "The weight of the pot"], e: "Evidence of transpiration." },
      { a: 0, q: "We tie the bag around the stem and not around the whole pot so that…", o: ["vapour from the soil does not mix into the result", "the plant does not die", "the sun gets in", "the bag does not fly away"], e: "We want vapour from the plant only." },
      { q: "The two bags used are transparent.", t: true, e: "To see the drops." },
      { q: "We use two plants of the same kind and about the same size.", t: true, e: "For a fair comparison." },
      { a: 0, q: "The last step of the activity is to…", o: ["record your observations", "water the two plants", "cut the stem", "add iodine"], e: "A scientific step." }
    ]},
    { name: "Observation", questions: [
      { a: 0, q: "In which bag did water drops form?", o: ["The bag of plant (1), with leaves", "The bag of plant (2), without leaves", "Both bags", "Neither bag"], e: "The leaves have the stomata." },
      { a: 0, q: "Did drops form in the bag of plant (2)?", o: ["No", "Yes, many", "Yes, more than (1)", "Ice formed"], e: "It has no leaves." },
      { a: 0, q: "On which surface of the bag did the drops form?", o: ["The inside surface", "The outside surface", "The tie", "Nowhere"], e: "The vapour is trapped inside." },
      { q: "Water drops formed in both bags in the same amount.", t: false, e: "Only in the bag of the plant with leaves." },
      { a: 0, q: "What happens when a leafy plant covered with a plastic bag is left in a sunny place for several hours?", o: ["Water drops form on the inside of the bag", "The bag dries", "The bag turns blue", "Nothing"], e: "What happens when." },
      { q: "The drops on the bag came from rain.", t: false, e: "They came from the plant's vapour." },
      { a: 0, q: "No drops in the bag of plant (2) shows that…", o: ["the leaves are where the vapour leaves", "the stem gives out lots of vapour", "the bag has a hole", "the sun is weak"], e: "Without leaves there is hardly any transpiration." },
      { a: 0, q: "The drops inside the bag show that the plant…", o: ["gave out water", "absorbed water from the bag", "breathed oxygen", "made starch"], e: "Evidence of transpiration." },
      { q: "We can see the water vapour itself leaving the leaf.", t: false, e: "Vapour is invisible; we see the drops after it condenses." },
      { a: 0, q: "Where do we record what we saw?", o: ["In an observation table", "On the bag", "Nowhere", "On the green leaf"], e: "Recording results." }
    ]},
    { name: "Conclusion and condensation", questions: [
      { a: 0, q: "What is the conclusion of the activity?", o: ["The plant carries out transpiration: water leaves through the stomata as vapour", "The plant absorbs water from the air", "The bag produces water", "The sun rains"], e: "The conclusion of the activity." },
      { a: 0, q: "Why did the water vapour appear as drops?", o: ["It condensed on the inside surface of the bag", "It froze", "It burned", "It evaporated more"], e: "Condensation." },
      { a: 0, q: "What is condensation?", o: ["Water vapour changing into water drops", "Water changing into vapour", "Water changing into ice", "Ice changing into water"], e: "The opposite of evaporation." },
      { a: 0, q: "In the activity, water drops are formed on the inside surface of the bag due to the ____ process.", o: ["transpiration", "photosynthesis", "digestion", "burning"], e: "Complete the sentence." },
      { a: 0, q: "In the experiment to check that water comes out of the leaves, why did water drops form inside the plastic bag?", o: ["Because water vapour came out of the leaves and changed into water", "Because it rained from outside", "Because the plant breathed and released carbon dioxide", "Because the bag was wet"], e: "Choose the reason." },
      { a: 0, q: "Where did the water vapour come out from?", o: ["The stomata", "The roots", "The pot", "The tie"], e: "The exits for vapour." },
      { a: 0, q: "Water vapour condenses when it touches a surface that is…", o: ["cooler", "hotter", "coloured", "only rough"], e: "The condition for condensation." },
      { a: 0, q: "Another example of condensation from daily life:", o: ["Drops on a glass of iced water", "Washing drying", "Water boiling", "Paper burning"], e: "Vapour in the air condenses on the cold glass." },
      { q: "Transpiration shows that water moves inside the plant from the roots up to the leaves.", t: true, e: "What came in at the roots leaves at the leaves." },
      { q: "Water leaves the stomata as a liquid and then evaporates on the bag.", t: false, e: "It leaves as vapour, then condenses on the bag." }
    ]},
    { name: "A fair test", questions: [
      { a: 0, q: "Why did we use a plant without leaves?", o: ["For comparison, to show that leaves are the source of the vapour", "Because it is cheaper", "Because it is prettier", "No reason"], e: "A control." },
      { a: 0, q: "What is the one thing we changed between the two plants?", o: ["Whether they have leaves", "The place", "The kind of bag", "The time"], e: "The only variable." },
      { a: 0, q: "Which things did we keep the same?", o: ["The place, the time and the kind of bag", "The leaves", "Nothing", "Everything, even the leaves"], e: "So the comparison is fair." },
      { a: 0, q: "If one plant is in the sun and the other in the dark, the comparison is…", o: ["unfair, because more than one thing changed", "more accurate", "the same", "faster"], e: "We change one thing only." },
      { q: "In a fair test we change only one factor.", t: true, e: "A scientific rule." },
      { a: 0, q: "If we do not tie the bag well, what happens?", o: ["Vapour escapes, so fewer drops form", "More drops form", "The plant dies at once", "Nothing changes"], e: "A tight tie matters." },
      { a: 0, q: "Why a sunny place?", o: ["Transpiration increases with warmth and light", "To cool the plant", "To freeze the vapour", "No reason"], e: "The result appears sooner." },
      { a: 0, q: "If we repeat the activity with a plant with many leaves and one with few, more drops form with the…", o: ["plant with many leaves", "plant with few leaves", "both the same", "no drops"], e: "More stomata." },
      { a: 0, q: "Repeating an experiment several times makes the result…", o: ["more reliable", "less reliable", "wrong", "meaningless"], e: "A scientific habit." },
      { q: "Plant (2) had its leaves removed to find out the role of the roots.", t: false, e: "To find out the role of the leaves." }
    ]},
    { name: "The importance of transpiration", questions: [
      { a: 0, q: "Why is transpiration very important for a plant?", o: ["It helps the plant get rid of excess water", "It makes starch for it", "It fixes it in the soil", "It colours its flowers"], e: "Give a reason." },
      { a: 0, q: "What does transpiration do to the temperature around the plant?", o: ["It lowers it", "It raises it", "It has no effect", "It freezes the air"], e: "It cools the air." },
      { a: 0, q: "Why are plants described as a natural air conditioner?", o: ["Because transpiration helps to cool the air", "Because they make ice", "Because they work by electricity", "Because they block the air"], e: "Cooling the air." },
      { q: "Transpiration raises the temperature around the plant.", t: false, e: "It lowers it." },
      { a: 0, q: "Why is transpiration helpful in a country like Egypt?", o: ["Egypt has a desert climate, and plants help to cool the air", "Because it is cold", "Because it rains a lot", "Because it adds sand"], e: "The benefit of transpiration." },
      { a: 0, q: "Sitting under a tree in summer is cooler than under a cloth umbrella because…", o: ["the tree cools the air by transpiration as well as giving shade", "the tree blocks the air", "an umbrella is always hot", "the tree rains"], e: "Shade and transpiration." },
      { q: "Water leaving the leaves helps to pull new water up from the roots.", t: true, e: "Water moves one way: upwards." },
      { a: 0, q: "How is transpiration in a plant like sweating in a human?", o: ["Both give out water and cool", "Both make food", "Both absorb water", "They are not alike"], e: "Cooling by losing water." },
      { a: 0, q: "Many trees in a city make its weather…", o: ["milder", "hotter", "dustier", "airless"], e: "A natural air conditioner." },
      { q: "Transpiration is of no use to the plant or to humans.", t: false, e: "It is useful to both." }
    ]},
    { name: "Transpiration around us", questions: [
      { a: 0, q: "On a very hot day, the amount of transpiration usually…", o: ["increases", "decreases", "stops", "does not change"], e: "Heat increases evaporation." },
      { a: 0, q: "Why is it better to water plants in the morning or evening, not at noon?", o: ["To reduce the loss of water by evaporation and transpiration", "Because the plant sleeps at noon", "Because the water is cold", "No reason"], e: "Saving water." },
      { a: 0, q: "A plant not watered for days in the heat wilts because…", o: ["it loses more water by transpiration than it absorbs", "transpiration stopped", "it has more stomata", "the sun disappeared"], e: "Lack of water." },
      { a: 0, q: "Desert plants such as cacti have leaves changed into spines in order to…", o: ["reduce the loss of water by transpiration", "increase transpiration", "absorb more light", "store oxygen"], e: "Adapting to dryness." },
      { q: "A plant with many wide leaves loses more water by transpiration.", t: true, e: "More stomata." },
      { a: 0, q: "Inside a closed glasshouse we see water drops on the glass. They come from…", o: ["transpiration of the plants and evaporation from the soil, then condensation", "rain", "the glass itself", "fertiliser"], e: "Like the bag." },
      { a: 0, q: "When a seedling is moved, some of its leaves are sometimes removed in order to…", o: ["lose less water until the roots settle", "kill it", "increase transpiration", "colour it"], e: "Reducing transpiration." },
      { q: "Transpiration is part of the water cycle in nature.", t: true, e: "It adds water vapour to the air." },
      { a: 0, q: "Water vapour released from forests helps to…", o: ["form clouds", "dry the air", "always block the sun", "add sand"], e: "The role of plants in the water cycle." },
      { q: "All plants lose the same amount of water by transpiration.", t: false, e: "It differs with the leaves and the weather." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "Stomata are best described as…", o: ["small pores found mostly on the lower surface of leaves that act as exits for water vapour", "large pores that act as openings for liquid water", "fine roots", "vessels in the stem"], e: "The description of stomata." },
      { a: 0, q: "We coat the underside of a plant's leaves with petroleum jelly. We expect transpiration to…", o: ["decrease a lot", "increase", "stay the same", "double"], e: "Most stomata are blocked." },
      { a: 0, q: "We coat only the upper surface with petroleum jelly. We expect transpiration to…", o: ["be affected only a little", "stop completely", "double", "reverse"], e: "Most stomata are on the underside." },
      { a: 0, q: "Which statement is wrong?", o: ["Transpiration is the release of oxygen by the plant", "Stomata are exits for water vapour", "Transpiration cools the air", "Most transpiration is from the leaves"], e: "Transpiration is the release of water vapour." },
      { a: 0, q: "Three processes in a leaf: photosynthesis makes ____ , respiration uses ____ , transpiration releases ____.", o: ["food / oxygen / water vapour", "water vapour / food / oxygen", "oxygen / water vapour / food", "starch / starch / starch"], e: "A link with the last chapter." },
      { q: "Water enters the plant as a liquid through the roots and leaves as vapour through the leaves.", t: true, e: "The journey of water." },
      { a: 0, q: "One plant in a bag is in a sunny place; an identical plant in a bag is in a cold dark place. More drops form with the…", o: ["plant in the sunny place", "plant in the dark place", "both the same", "no drops"], e: "Transpiration increases with warmth and light." },
      { a: 0, q: "Why did we see no drops in the bag of the leafless plant although it has a stem?", o: ["Because most stomata are in the leaves", "Because the stem has no water", "Because the bag is different", "Because the sun did not reach it"], e: "Leaves are the main place of transpiration." },
      { q: "Transpiration and evaporation both change liquid water into vapour.", t: true, e: "Transpiration is evaporation from a plant." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["A plant loses its excess water as vapour through the stomata of its leaves; this is transpiration", "A plant absorbs water from the air", "Stomata make starch", "Transpiration happens in the roots"], e: "Transpiration." }
    ]}
  ]
});
