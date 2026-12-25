registerLesson({
  id: "p6-scie-5-2",
  lang: "en",
  title: "Gas Exchange in Plants",
  intro: "A plant breathes just like us! But it has two jobs with the air: one goes on all day and night, and the other works only while the Sun is up.",
  sections: [
    {
      icon: "🍃", h: "Air matters to a plant twice",
      html: `<p>Air is very important for plant life for two reasons:</p>
      <ul>
        <li><b>Photosynthesis:</b> the plant takes in carbon dioxide to make its food.</li>
        <li><b>Respiration:</b> a plant needs air to breathe and live, as it takes in <b>oxygen</b> and releases <b>carbon dioxide</b>.</li>
      </ul>
      <div class="tip">💡 Notice: according to gas exchange, respiration in plants is the opposite of photosynthesis.</div>`
    },
    {
      icon: "🌗", h: "Daytime and night",
      html: `<div class="table-wrap"><table>
        <tr><th>During the day (light is present)</th><th>At night (light is absent)</th></tr>
        <tr><td>Photosynthesis and respiration occur together</td><td>The plant continues to respire</td></tr>
        <tr><td>Photosynthesis is more active</td><td>Photosynthesis stops</td></tr>
        <tr><td>The plant takes in carbon dioxide and releases oxygen at a greater rate than it uses oxygen during respiration</td><td>The plant takes in oxygen and releases carbon dioxide</td></tr>
      </table></div>
      ${chainSVG([
        { t: "Daytime", s: "takes in CO₂, releases O₂", c: "#fff8e6" },
        { t: "Night", s: "takes in O₂, releases CO₂", c: "#e8eaf6" }
      ], true, "In the daytime the plant takes in carbon dioxide and releases oxygen; at night it takes in oxygen and releases carbon dioxide")}`
    },
    {
      icon: "🧪", h: "Activity: which gas is used and which is produced?",
      html: `<p><b>Tools:</b> a green plant, a plastic (polyethylene) bag, a straw, scissors, a twist tie, a gas detector tube for oxygen and a gas detector tube for carbon dioxide.</p>
      <ul>
        <li>On a sunny day, put a bag over the plant, <b>blow into it through the straw</b>, and tie the bag around the plant using a twist tie.</li>
        <li>Make a small hole in the bag with scissors, then use the gas detector tubes to check the amount of oxygen and carbon dioxide inside the bag.</li>
        <li>Leave the plant inside the bag exposed to sunlight for <b>one hour</b>.</li>
        <li>Use the gas detector tubes again to check the percentage of both gases.</li>
      </ul>
      <p><b>Observation:</b></p>
      <ul>
        <li>After blowing into the bag, the amount of carbon dioxide in the bag <b>increased</b>.</li>
        <li>After leaving the plant exposed to sunlight, the amount of oxygen <b>increased</b> and the amount of carbon dioxide <b>decreased</b>.</li>
      </ul>
      <p><b>Conclusion:</b> during photosynthesis, plants take in carbon dioxide from the air and release oxygen.</p>`
    },
    {
      icon: "🪷", h: "A green factory on the Nile",
      html: `<ul>
        <li>The leaves of the <b>lotus (water lily)</b> floating on the river Nile have a flat and large shape. This shape helps them receive as much strong sunlight as possible, so they can produce nutrients (starch) efficiently.</li>
        <li>When plants do photosynthesis, they take in the carbon dioxide that humans breathe out and release oxygen. So green plants act as a <b>natural air purifier</b>.</li>
      </ul>`
    }
  ],
  terms: [
    { t: "Gas exchange in plants", d: "The plant taking in one gas and releasing another." },
    { t: "Respiration in plants", d: "Taking in oxygen and releasing carbon dioxide, day and night." },
    { t: "Photosynthesis", d: "Taking in carbon dioxide and releasing oxygen when light is present." },
    { t: "Gas detector tube", d: "It measures the amount of a specific gas in air." },
    { t: "Lotus (water lily)", d: "A water plant with large flat leaves floating on the Nile." },
    { t: "Natural air purifier", d: "Plants, because they take in carbon dioxide and release oxygen." }
  ],
  levels: [
    { name: "Air and plants", questions: [
      { a: 0, q: "Why is air very important for plant life?", o: ["It is needed for photosynthesis and for respiration", "Only for photosynthesis", "It is not needed", "So the plant can move"], e: "Two reasons." },
      { q: "A plant breathes like other living organisms.", t: true, e: "It needs air to live." },
      { a: 0, q: "What does the plant take from the air to make its food?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Iodine vapour"], e: "For photosynthesis." },
      { a: 0, q: "What does the plant take from the air to breathe?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"], e: "For respiration." },
      { q: "Plants cannot live without air.", t: true, e: "For respiration and photosynthesis." },
      { a: 0, q: "Why can plants not live without air?", o: ["They need it for respiration and photosynthesis", "They eat air", "Air waters them", "Air colours them"], e: "Give a reason." },
      { q: "A plant uses air in only one process.", t: false, e: "In two processes: respiration and photosynthesis." },
      { a: 0, q: "Why is oxygen gas important for the plant?", o: ["It needs it for respiration", "It makes starch from it", "The roots absorb it as food", "It is not important"], e: "Give a reason." },
      { a: 0, q: "A plant takes in gases from the air and releases gases. This is called…", o: ["gas exchange", "digestion", "absorption", "excretion"], e: "The title of the lesson." },
      { a: 0, q: "Where does most gas exchange happen in a plant?", o: ["The leaves", "The fruits", "The seeds", "The thorns"], e: "Leaves take in and release gases." }
    ]},
    { name: "Respiration in plants", questions: [
      { a: 0, q: "In respiration, the plant takes in…", o: ["oxygen", "carbon dioxide", "starch", "light"], e: "Like humans." },
      { a: 0, q: "In respiration, the plant releases…", o: ["carbon dioxide", "oxygen", "starch", "only water"], e: "The product of respiration." },
      { a: 0, q: "When does a plant respire?", o: ["Day and night", "Only at night", "Only by day", "Never"], e: "Respiration is continuous." },
      { q: "A plant respires only at night.", t: false, e: "It respires all the time." },
      { a: 0, q: "What gas do plants take in from the air when they breathe?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Nothing"], e: "From the school book questions." },
      { q: "Respiration in plants is like human breathing in its gases.", t: true, e: "Oxygen in, carbon dioxide out." },
      { a: 0, q: "What happens if a green plant stops making respiration?", o: ["It dies", "It grows faster", "It makes more starch", "Nothing"], e: "Respiration is needed for life." },
      { q: "The plant does not release carbon dioxide during the day.", t: false, e: "It respires by day too, so it releases it." },
      { a: 0, q: "A plant needs respiration in order to…", o: ["live", "change colour", "stay fixed in the soil", "absorb light"], e: "All living organisms respire." },
      { a: 0, q: "Does respiration in plants need light?", o: ["No, it happens in light and in darkness", "Yes, only in light", "Yes, only in darkness", "It never happens"], e: "Respiration does not stop." }
    ]},
    { name: "During the day", questions: [
      { a: 0, q: "What happens in a plant during the day?", o: ["Photosynthesis and respiration occur together", "Only respiration", "Only photosynthesis", "Nothing"], e: "Both processes together." },
      { a: 0, q: "Which process is more active during the day?", o: ["Photosynthesis", "Respiration", "They are equal", "Neither happens"], e: "When light is present." },
      { a: 0, q: "During the day, the plant takes in more…", o: ["carbon dioxide", "oxygen", "nitrogen", "water vapour"], e: "For photosynthesis." },
      { a: 0, q: "During the day, the plant releases more…", o: ["oxygen", "carbon dioxide", "nitrogen", "smoke"], e: "The product of photosynthesis." },
      { q: "During the day the plant stops respiring.", t: false, e: "It respires together with photosynthesis." },
      { a: 0, q: "During the day, the plant releases oxygen at a rate ____ what it uses in respiration.", o: ["greater than", "smaller than", "equal to", "half"], e: "Photosynthesis is more active." },
      { a: 0, q: "What gas do plants release into the air when they are in the sunlight?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], e: "The product of photosynthesis." },
      { q: "During the daytime, plants take in more carbon dioxide than the carbon dioxide they release by breathing.", t: true, e: "The correct statement about plants and air." },
      { q: "Plants keep releasing only oxygen all day long.", t: false, e: "They also release carbon dioxide by respiration." },
      { q: "While the sunlight is hitting them, plants do not breathe.", t: false, e: "They always breathe." }
    ]},
    { name: "At night", questions: [
      { a: 0, q: "What happens to photosynthesis at night?", o: ["It stops", "It increases", "It carries on the same", "It doubles"], e: "There is no light." },
      { a: 0, q: "What happens to the plant's respiration at night?", o: ["It continues", "It stops", "It starts for the first time", "It reverses"], e: "Respiration is continuous." },
      { a: 0, q: "At night, the plant takes in…", o: ["oxygen", "carbon dioxide", "light", "starch"], e: "For respiration." },
      { a: 0, q: "At night, the plant releases…", o: ["carbon dioxide", "oxygen", "starch", "light"], e: "The product of respiration." },
      { q: "Photosynthesis stops at night.", t: true, e: "Because light is absent." },
      { a: 0, q: "During the night, when there is no light, what kind of gas exchange do plants do?", o: ["Take in oxygen and release carbon dioxide (breathing)", "Take in carbon dioxide and release oxygen", "No gas exchange", "Take in nitrogen"], e: "Respiration only." },
      { a: 0, q: "Why does photosynthesis stop at night?", o: ["Because light is absent", "Because water is absent", "Because air is absent", "Because the plant sleeps"], e: "Light is a condition." },
      { q: "The plant releases oxygen at night.", t: false, e: "It releases carbon dioxide." },
      { a: 0, q: "What happens if the plant is not exposed to light?", o: ["Photosynthesis stops and it does not make its food", "It makes more food", "Its respiration stops", "Nothing"], e: "What happens if." },
      { a: 0, q: "At night a plant exchanges gases with the air like…", o: ["humans and animals", "a rock", "water", "only fire"], e: "Oxygen in, carbon dioxide out." }
    ]},
    { name: "Day or night?", questions: [
      { a: 0, q: "'Photosynthesis is more active' describes…", o: ["the day", "the night", "both", "neither"], e: "When light is present." },
      { a: 0, q: "'Respiration only' describes…", o: ["the night", "the day", "both", "neither"], e: "No photosynthesis at night." },
      { a: 0, q: "'Releases oxygen at a high rate' describes…", o: ["the day", "the night", "both", "neither"], e: "The product of photosynthesis." },
      { a: 0, q: "'Only takes in oxygen and releases carbon dioxide' describes…", o: ["the night", "the day", "both", "neither"], e: "Respiration only." },
      { a: 0, q: "'The plant respires' describes…", o: ["both day and night", "only the day", "only the night", "neither"], e: "Respiration is continuous." },
      { a: 0, q: "The link between light and photosynthesis: whenever light is present…", o: ["photosynthesis occurs", "photosynthesis stops", "respiration stops", "the plant dies"], e: "Light is a condition." },
      { a: 0, q: "When is the air around a plant richest in oxygen from it?", o: ["On a sunny day", "At midnight", "At dawn before sunrise", "No difference"], e: "Photosynthesis is more active." },
      { q: "The two processes (respiration and photosynthesis) never happen together.", t: false, e: "They occur together by day." },
      { a: 0, q: "What differs between day and night in a plant?", o: ["Whether photosynthesis happens or stops", "Whether respiration happens or stops", "Whether it has roots", "The colour of the leaves"], e: "Respiration is constant; photosynthesis changes." },
      { q: "By day the plant carries out two processes, and at night one.", t: true, e: "Photosynthesis and respiration, then respiration only." }
    ]},
    { name: "Steps of the activity", questions: [
      { a: 0, q: "On what kind of day do we do the activity?", o: ["A sunny day", "A rainy day", "At night", "A dark cloudy day"], e: "We need sunlight." },
      { a: 0, q: "What do we cover the plant with?", o: ["A plastic bag", "Aluminium foil", "A wooden box", "Black cloth"], e: "A clear bag lets light through." },
      { a: 0, q: "Why do we blow into the bag through the straw?", o: ["To increase the carbon dioxide inside the bag", "To cool the plant", "To increase oxygen", "To push out the light"], e: "Breathed-out air is rich in carbon dioxide." },
      { a: 0, q: "What do we use to check the amount of oxygen and carbon dioxide in the bag?", o: ["Gas detector tubes", "Iodine solution", "Only limewater", "A thermometer"], e: "One tube for each gas." },
      { a: 0, q: "How long do we leave the plant in the sunlight inside the bag?", o: ["One hour", "One second", "A week", "A year"], e: "Then we measure again." },
      { a: 0, q: "How many times do we check the gases?", o: ["Twice: before and after leaving the plant in sunlight", "Once", "Never", "Ten times"], e: "For comparison." },
      { a: 0, q: "Why do we make a small hole in the bag?", o: ["To insert the gas detector tube", "To let the plant out", "To let water in", "So the bag can breathe"], e: "To check the gases." },
      { a: 0, q: "What do we tie the bag around the plant with?", o: ["A twist tie", "Glue", "Nails", "Nothing"], e: "So air does not escape." },
      { q: "We use the same detector tube for both gases.", t: false, e: "Each gas has its own tube." },
      { q: "The bag used must let light pass through.", t: true, e: "So photosynthesis can happen." }
    ]},
    { name: "Observation and conclusion", questions: [
      { a: 0, q: "After blowing into the bag, the amount of carbon dioxide inside…", o: ["increased", "decreased", "did not change", "disappeared"], e: "From the breathed-out air." },
      { a: 0, q: "After leaving the plant exposed to sunlight for an hour, the amount of oxygen in the bag…", o: ["increased", "decreased", "did not change", "became zero"], e: "The plant released oxygen." },
      { a: 0, q: "After leaving the plant exposed to sunlight for an hour, the amount of carbon dioxide in the bag…", o: ["decreased", "increased", "did not change", "doubled"], e: "The plant took it in." },
      { a: 0, q: "What is the conclusion of the activity?", o: ["During photosynthesis, plants take in carbon dioxide from the air and release oxygen", "Plants take in oxygen only in light", "Plants do not exchange gases", "The bag produces oxygen"], e: "The conclusion of the activity." },
      { q: "After an hour in the sunlight, the carbon dioxide in the bag increased.", t: false, e: "It decreased because the plant used it." },
      { a: 0, q: "Where did the extra oxygen in the bag come from?", o: ["From photosynthesis in the plant", "From the straw", "From the bag", "From the twist tie"], e: "The plant released it." },
      { a: 0, q: "Where did the missing carbon dioxide go?", o: ["The plant took it in for photosynthesis", "It left the tied bag", "It turned into limewater", "The detector took all of it"], e: "The plant used it." },
      { a: 0, q: "If we repeated the activity in a dark room, we expect the oxygen in the bag to…", o: ["decrease while carbon dioxide increases", "increase", "never change", "double"], e: "The plant would only respire." },
      { q: "The activity shows that plants use carbon dioxide when light is present.", t: true, e: "The aim of the activity." },
      { a: 0, q: "The first measurement (before the sunlight) is important because it is…", o: ["the basis for comparison with the second", "useless", "what puts out the plant", "what heats the bag"], e: "We compare before and after." }
    ]},
    { name: "Respiration is the opposite of photosynthesis", questions: [
      { a: 0, q: "According to gas exchange, the process of ____ in plants is the opposite of photosynthesis.", o: ["respiration", "absorption", "transpiration", "excretion"], e: "Complete the sentence." },
      { a: 0, q: "Photosynthesis: takes in ____ and releases ____.", o: ["carbon dioxide / oxygen", "oxygen / carbon dioxide", "nitrogen / oxygen", "water / starch"], e: "The gases of photosynthesis." },
      { a: 0, q: "Respiration: takes in ____ and releases ____.", o: ["oxygen / carbon dioxide", "carbon dioxide / oxygen", "nitrogen / oxygen", "light / water"], e: "The gases of respiration." },
      { a: 0, q: "Which process needs light?", o: ["Photosynthesis", "Respiration", "Both", "Neither"], e: "Respiration does not need light." },
      { a: 0, q: "Which process happens day and night?", o: ["Respiration", "Photosynthesis", "Both", "Neither"], e: "Photosynthesis only by day." },
      { a: 0, q: "Which process makes food?", o: ["Photosynthesis", "Respiration", "Both", "Neither"], e: "Sugar is stored as starch." },
      { q: "Photosynthesis and respiration take in the same gas.", t: false, e: "Each takes in the gas the other releases." },
      { q: "The gas produced by photosynthesis is the same gas that respiration needs.", t: true, e: "Oxygen." },
      { q: "The gas produced by respiration is the same gas that photosynthesis needs.", t: true, e: "Carbon dioxide." },
      { a: 0, q: "Which living organisms carry out both processes?", o: ["Green plants", "Humans", "Cats", "Fish"], e: "Animals only respire." }
    ]},
    { name: "Plants and the environment", questions: [
      { a: 0, q: "Why are plants described as a natural air purifier?", o: ["They take in carbon dioxide and release oxygen", "They only absorb dust", "They only cool the air", "They produce smoke"], e: "During photosynthesis." },
      { a: 0, q: "The shape of a lotus leaf is…", o: ["flat and large", "thin like a needle", "very small", "round like a ball"], e: "It floats on the Nile." },
      { a: 0, q: "What is the benefit of the flat, large shape of the lotus leaf?", o: ["It receives as much sunlight as possible", "It sinks easily", "It blocks light", "It stores oxygen"], e: "To produce nutrients efficiently." },
      { q: "Plants take in the carbon dioxide that humans breathe out.", t: true, e: "And they release oxygen." },
      { a: 0, q: "What replaces the oxygen used up by respiration and burning?", o: ["Green plants", "Factories", "Cars", "Animals"], e: "By photosynthesis." },
      { a: 0, q: "Cutting down many trees makes carbon dioxide in the atmosphere…", o: ["increase", "decrease", "disappear", "stay the same"], e: "Fewer plants take it in." },
      { q: "Planting trees helps to purify the air.", t: true, e: "More oxygen and less carbon dioxide." },
      { a: 0, q: "Where do lotus leaves float?", o: ["On the river Nile", "In the desert", "On mountain tops", "Under the ground"], e: "A water plant." },
      { a: 0, q: "The relationship between humans and plants in gases is…", o: ["an exchange of benefit: we give carbon dioxide and they give oxygen", "no relationship", "plants take all our oxygen", "we make starch for them"], e: "Living organisms depend on each other." },
      { q: "Green plants increase air pollution.", t: false, e: "They purify the air." }
    ]},
    { name: "Chapter 5 challenge", questions: [
      { a: 0, q: "What does photosynthesis need?", o: ["Light, water and carbon dioxide", "Oxygen and starch", "Darkness and water", "Iodine and ethanol"], e: "Revision of the last lesson." },
      { a: 0, q: "What does the iodine test show on a leaf exposed to light?", o: ["Starch is present", "Oxygen is present", "Carbon dioxide is present", "Ethanol is present"], e: "Revision." },
      { a: 0, q: "A plant in a tied bag is kept in the dark for hours. The air inside the bag…", o: ["loses oxygen and gains carbon dioxide", "gains oxygen", "does not change", "disappears"], e: "Respiration only." },
      { a: 0, q: "A fish and a water plant are in a lit tank. The plant helps the fish because it…", o: ["releases oxygen that the fish breathes", "takes all the oxygen", "eats the fish", "darkens the tank"], e: "And the fish gives it carbon dioxide." },
      { q: "A plant releases carbon dioxide day and night because of respiration.", t: true, e: "But by day it takes in more than it releases." },
      { a: 0, q: "Which statement is wrong?", o: ["A plant does not respire in the daytime", "Photosynthesis stops at night", "A plant takes in oxygen in respiration", "Photosynthesis releases oxygen"], e: "It always respires." },
      { a: 0, q: "Why does a plant in the daytime seem 'not to release carbon dioxide'?", o: ["It takes in more for photosynthesis than it releases by respiration", "It does not respire", "The Sun burns it", "The roots take it"], e: "Photosynthesis wins overall." },
      { q: "The sugar a plant makes is stored as starch, and the gas released with it is oxygen.", t: true, e: "The products of photosynthesis." },
      { a: 0, q: "Put the bag activity in order:", o: ["Blow and tie, measure, one hour in sunlight, measure", "Measure, one hour in sunlight, blow, measure", "One hour in sunlight, blow, measure, tie", "Measure, measure, blow, sunlight"], e: "The steps of the activity." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["A plant always respires, and in light it also does photosynthesis, taking in carbon dioxide and releasing oxygen", "A plant does not respire", "A plant releases oxygen only at night", "Photosynthesis happens at night"], e: "Gas exchange in plants." }
    ]}
  ]
});
