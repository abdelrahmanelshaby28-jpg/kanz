registerLesson({
  id: "p6-scie-1-1",
  lang: "en",
  title: "How Things Burn and Air",
  intro: "Why does a candle go out when we cover it with a glass? And why do we blow on charcoal to make it glow? The secret is in the air!",
  sections: [
    {
      icon: "🔥", h: "What is burning?",
      html: `<p><b>Burning</b> happens when a material catches fire in the presence of air. It gives out <b>heat and light</b>. The material that burns is called a <b>fuel</b>, such as wood, charcoal, candle wax and natural gas.</p>
      <p>In a candle, the wax is the fuel. The <b>wick</b> is the string that pulls the melted wax upwards so it can burn.</p>`
    },
    {
      icon: "🕯️", h: "The candle and the glass",
      html: `<p>We light a candle and leave it in the open air: it keeps burning. We cover it with an upside-down glass: the flame gets smaller and smaller, then it <b>goes out</b>.</p>
      <p><b>Why?</b> The air inside the glass is trapped and is not replaced. The candle uses up the part of the air that helps burning, and no fresh air can get in.</p>
      <div class="tip">💡 Conclusion: for things to keep burning, <b>fresh air</b> must keep flowing in.</div>`
    },
    {
      icon: "🌀", h: "How can the candle keep burning inside the glass?",
      html: `<p>If the glass has a gap at the <b>bottom</b> and a gap at the <b>top</b>, the candle keeps burning.</p>
      <div class="diagram">
        <svg viewBox="0 0 520 250" role="img" aria-label="A closed glass where the candle goes out, and a glass with two gaps where the candle keeps burning">
          <defs>
            <marker id="ehot" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" viewBox="0 0 10 10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e5484d"/></marker>
            <marker id="ecold" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" viewBox="0 0 10 10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3b82f6"/></marker>
          </defs>
          <g fill="none" stroke="#6f6787" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M60 200V50H200V200"/>
            <path d="M320 165V50M460 50V200"/>
            <path d="M30 200H230M300 200H490"/>
          </g>
          <rect x="120" y="135" width="20" height="65" rx="3" fill="#f3e2b8" stroke="#6f6787" stroke-width="2"/>
          <path d="M130 135V124" stroke="#2b2140" stroke-width="3"/>
          <path d="M130 118c-10-10 8-16-2-28" fill="none" stroke="#9a94ab" stroke-width="4" stroke-linecap="round"/>
          <rect x="380" y="135" width="20" height="65" rx="3" fill="#f3e2b8" stroke="#6f6787" stroke-width="2"/>
          <path d="M390 135V124" stroke="#2b2140" stroke-width="3"/>
          <path d="M390 92c12 16 12 34 0 36c-12-2-12-20 0-36z" fill="#ffb020" stroke="#e5484d" stroke-width="2"/>
          <path d="M262 184H336" fill="none" stroke="#3b82f6" stroke-width="5" marker-end="url(#ecold)"/>
          <path d="M390 78V20" fill="none" stroke="#e5484d" stroke-width="5" marker-end="url(#ehot)"/>
          <g font-family="Cairo, sans-serif" font-size="16" font-weight="700" text-anchor="middle">
            <text x="130" y="232">Closed glass: goes out</text>
            <text x="395" y="232">Two gaps: keeps burning</text>
          </g>
        </svg>
        <p class="legend"><span style="color:#3b82f6">■</span> fresh air comes in at the bottom &nbsp; <span style="color:#e5484d">■</span> hot air leaves at the top</p>
      </div>
      <p>The air around the flame gets hot. <b>Hot air is lighter, so it rises</b> and leaves through the top gap. Fresh air then enters through the bottom gap to take its place. In this way the air is replaced all the time.</p>
      <div class="tip">🧪 We can see this movement of air: hold a smoking incense stick near the bottom gap and the smoke is pulled inside.</div>`
    },
    {
      icon: "🔺", h: "The fire triangle",
      html: `<p>For anything to burn, three things are needed together:</p>
      <ul>
        <li><b>Fuel:</b> a material that can burn.</li>
        <li><b>Air</b> (it contains the gas that helps burning).</li>
        <li><b>Heat</b>, enough to start the burning, such as a lit match.</li>
      </ul>
      <p>Take away any one of the three and the fire <b>goes out</b>. This is how we put out fires: stop the air (a lid, sand, a wet blanket), cool it down (water), or remove the fuel.</p>`
    },
    {
      icon: "🏠", h: "In our daily life",
      html: `<ul>
        <li>A charcoal grill has openings at the bottom so that air can get in.</li>
        <li>We fan charcoal or blow on it to bring fresh air, so it burns more strongly.</li>
        <li>Campfire wood is stacked with spaces between the pieces so air can pass.</li>
        <li>A chimney lets hot air and smoke go up, so fresh air reaches the fire.</li>
      </ul>
      <div class="tip">⚠️ Safety first: never play with matches or lighters, and do these experiments only with an adult. The fire brigade number in Egypt is <b>180</b>.</div>`
    }
  ],
  terms: [
    { t: "Burning", d: "A material catching fire in air, giving heat and light." },
    { t: "Fuel", d: "The material that burns." },
    { t: "Wick", d: "The candle string that carries melted wax up to burn." },
    { t: "Fresh air", d: "New air that replaces the used air." },
    { t: "Fire triangle", d: "Fuel + air + heat." },
    { t: "Ventilation", d: "Letting fresh air in and used air out." }
  ],
  levels: [
    { name: "What is burning?", questions: [
      { a: 0, q: "What is burning?", o: ["A material catching fire in the presence of air", "Water turning into ice", "Sugar dissolving in water", "Water evaporating"], e: "Burning gives out heat and light." },
      { a: 0, q: "What does burning give out?", o: ["Heat and light", "Cold and darkness", "Only water", "Ice"], e: "That is why we use fire for warmth and light." },
      { a: 0, q: "What do we call the material that burns?", o: ["Fuel", "Air", "Flame", "Smoke"], e: "Examples: wood, charcoal and wax." },
      { a: 0, q: "What is the fuel in a candle?", o: ["The wax", "Only the wick", "The air", "The glass"], e: "The wax melts and burns." },
      { a: 0, q: "What is the job of the candle wick?", o: ["It carries melted wax up to burn", "It cools the candle", "It stops air getting in", "It puts out the flame"], e: "Melted wax rises through the wick." },
      { q: "Burning needs air.", t: true, e: "Without air a fire cannot burn." },
      { a: 0, q: "Which of these is an example of burning?", o: ["A match being lit", "Ice melting", "Water boiling", "Salt dissolving"], e: "A lit match gives heat and light." },
      { a: 0, q: "Which of these is NOT a fuel?", o: ["Water", "Wood", "Charcoal", "Natural gas"], e: "Water does not burn; it is used to put out fires." },
      { q: "All materials burn equally easily.", t: false, e: "Paper burns easily; iron and stone do not." },
      { a: 0, q: "Why do we use fire for cooking?", o: ["Because burning gives heat", "Because it gives cold", "Because it makes water", "Because it blocks air"], e: "The heat cooks the food." }
    ]},
    { name: "The candle and the glass", questions: [
      { a: 0, q: "What happens to a lit candle when we cover it with an upside-down glass?", o: ["It goes out after a short time", "Its flame gets bigger", "Nothing changes", "It melts at once"], e: "The trapped air is not replaced." },
      { a: 0, q: "Why does the candle go out inside the closed glass?", o: ["Because fresh air stopped coming in", "Because the glass is cold", "Because the wax is finished", "Because it got dark inside"], e: "Burning needs fresh air." },
      { q: "The candle goes out at the very moment the glass is placed over it.", t: false, e: "It burns for a short time first." },
      { a: 0, q: "What do we notice about the flame before it goes out?", o: ["It gets smaller little by little", "It gets bigger little by little", "It turns green", "It shakes strongly"], e: "The flame weakens as the useful air runs out." },
      { a: 0, q: "A candle in the open air keeps burning because…", o: ["the air around it is replaced", "there is no air around it", "the wax never finishes", "the weather is cold"], e: "Fresh air keeps reaching it." },
      { a: 0, q: "Two identical candles are covered, one with a small glass and one with a big glass. Which goes out first?", o: ["The one under the small glass", "The one under the big glass", "Both together", "Neither goes out"], e: "The small glass traps less air." },
      { q: "A bigger glass keeps the candle burning for longer.", t: true, e: "It holds more air." },
      { a: 0, q: "What is the conclusion of the candle and glass experiment?", o: ["Burning needs fresh air", "Glass puts out fire", "Wax does not burn", "Air has nothing to do with burning"], e: "This is the main idea of the lesson." },
      { a: 0, q: "After the candle goes out inside the glass, is there still wax?", o: ["Yes, the wax is not finished", "No, it is all gone", "It turned into water", "The wick disappeared"], e: "The fuel is still there; the air is the problem." },
      { a: 0, q: "Why do we use a glass jar in the experiment?", o: ["It is transparent, so we can see the flame", "It burns easily", "It is light", "It absorbs air"], e: "We need to observe the flame." }
    ]},
    { name: "Fresh air", questions: [
      { a: 0, q: "What is meant by fresh air in this lesson?", o: ["New air that replaces the used air", "Only hot air", "Trapped air", "Air with no gases"], e: "Replacing the air keeps the fire going." },
      { a: 0, q: "How can we keep the candle burning inside a glass?", o: ["Leave gaps at the top and the bottom", "Close the glass tightly", "Put water in the glass", "Cool the glass"], e: "The two gaps let the air be replaced." },
      { a: 0, q: "Through which gap does fresh air enter?", o: ["The bottom gap", "The top gap", "Through the glass itself", "No air enters"], e: "Cooler fresh air comes in low down." },
      { a: 0, q: "Through which gap does the hot air leave?", o: ["The top gap", "The bottom gap", "It does not leave", "Through the candle base"], e: "Hot air rises." },
      { q: "Gaps at the top and bottom of the jar help burning to continue.", t: true, e: "They let a current of air pass through." },
      { a: 0, q: "We hold a smoking incense stick near the bottom gap. What happens to the smoke?", o: ["It is pulled into the glass", "It moves away from the glass", "It does not move", "It turns into water"], e: "It moves with the air going in." },
      { a: 0, q: "Why is incense smoke useful in this experiment?", o: ["It shows which way the air moves", "It puts out the candle", "It adds fuel", "It cools the glass"], e: "We cannot see air, but we can see smoke." },
      { a: 0, q: "In a tall narrow glass that is open only at the top, the flame is…", o: ["weak and may go out", "stronger than outside", "always blue", "without heat"], e: "It is hard for fresh air to get in and hot air to get out through one opening." },
      { q: "Trapped air keeps a fire going better than fresh air.", t: false, e: "Fire needs fresh air." },
      { a: 0, q: "Why is the bottom gap important?", o: ["Fresh air comes in through it", "Wax flows out through it", "Light comes in through it", "The flame goes out through it"], e: "Without it no fresh air reaches the flame." }
    ]},
    { name: "Hot air rises", questions: [
      { a: 0, q: "What happens to air when it is heated?", o: ["It becomes lighter and rises", "It becomes heavier and sinks", "It turns into water", "It disappears"], e: "Hot air is lighter than cold air." },
      { a: 0, q: "Why does a candle flame point upwards?", o: ["Because hot air rises", "Because the candle leans", "Because the ground pushes it", "Because the wick is short"], e: "Rising hot gases pull the flame up." },
      { q: "Cold air is heavier than hot air.", t: true, e: "So it sinks and takes the place of the hot air." },
      { a: 0, q: "Where do we feel more heat: above the flame or beside it?", o: ["Above the flame", "Beside the flame", "Below the flame", "The same everywhere"], e: "Hot air goes up." },
      { a: 0, q: "When hot air rises away from the flame, what takes its place?", o: ["Cooler fresh air", "Water", "Only smoke", "Nothing"], e: "This is how the air is replaced." },
      { a: 0, q: "Why does smoke from a fire go up?", o: ["It is hot and rises with the hot air", "It is heavier than air", "The wind always pushes it", "It is cold"], e: "Smoke moves with the hot gases." },
      { a: 0, q: "The movement of air around a flame helps to…", o: ["replace the air", "trap the air", "cool the fuel", "always put out the flame"], e: "Hot air out, fresh air in." },
      { q: "Hot air sinks downwards.", t: false, e: "Hot air rises." },
      { a: 0, q: "What is the job of a chimney?", o: ["To let hot air and smoke go up and out", "To let water in", "To keep smoke in the room", "To cool the fire"], e: "Fresh air can then reach the fire." },
      { a: 0, q: "Why does a hot-air balloon rise when the air inside is heated?", o: ["Because hot air is lighter", "Because hot air is heavier", "Because it is full of water", "Because the flame pushes it like a rocket"], e: "The same idea: hot air rises." }
    ]},
    { name: "Ventilation around us", questions: [
      { a: 0, q: "Why are there openings at the bottom of a charcoal grill?", o: ["To let air reach the charcoal", "To let the charcoal fall out", "To cool the grill", "For decoration"], e: "Air keeps the charcoal burning." },
      { a: 0, q: "Why do we fan charcoal?", o: ["To bring fresh air so it burns more", "To put it out", "To cool it", "To move it away"], e: "Fanning supplies fresh air." },
      { a: 0, q: "Why is campfire wood stacked with spaces between the pieces?", o: ["So air can pass between them", "To look nice", "To soak up water", "To make it heavier"], e: "Air between the pieces helps burning." },
      { q: "Packing the wood tightly together makes it burn better.", t: false, e: "Less air reaches the wood." },
      { a: 0, q: "A gas stove has air holes so that…", o: ["the gas mixes with air and burns well", "water comes out", "the flame goes out", "the gas cools"], e: "Good burning needs enough air." },
      { a: 0, q: "What happens to a wood fire if we cover it completely with a metal pot?", o: ["It goes out", "It grows", "Nothing changes", "It turns into water"], e: "We cut off the air." },
      { q: "A room must be ventilated when a fuel heater is used.", t: true, e: "To renew the air and let out the gases produced." },
      { a: 0, q: "An old oil lantern has openings at the bottom and top so that…", o: ["air around the flame is replaced", "water gets in", "fuel gets out", "the light gets weaker"], e: "The same idea as the glass with two gaps." },
      { a: 0, q: "Blowing gently on a glowing piece of charcoal makes it…", o: ["glow more", "always go out", "cool down", "turn to ash at once"], e: "Blowing brings fresh air." },
      { a: 0, q: "Which design is best for a wood oven?", o: ["A low air opening and a chimney on top", "Completely closed", "Only a small opening at the top", "No openings and no chimney"], e: "Air enters low and smoke leaves high." }
    ]},
    { name: "The fire triangle", questions: [
      { a: 0, q: "Which three things are needed for burning?", o: ["Fuel, air and heat", "Water, air and soil", "Fuel, water and ice", "Light, water and air"], e: "Together they are called the fire triangle." },
      { a: 0, q: "What happens if one side of the fire triangle is missing?", o: ["The fire goes out", "The fire grows", "Nothing changes", "Only the colour changes"], e: "All three are needed together." },
      { a: 0, q: "What does a match do when we light a candle?", o: ["It gives the heat needed to start burning", "It gives the air", "It gives the wax", "It cools the wick"], e: "Heat is one side of the triangle." },
      { a: 0, q: "A sheet of paper in the air does not burn by itself because it needs…", o: ["enough heat", "water", "darkness", "cold"], e: "Fuel and air are there, but heat is missing." },
      { q: "Burning can happen without fuel.", t: false, e: "There must be something to burn." },
      { a: 0, q: "When we cover a candle with a glass, which side do we remove?", o: ["Air", "Fuel", "Heat", "The wick"], e: "We stop the air being replaced." },
      { a: 0, q: "When we spray water on a wood fire, which side do we mainly remove?", o: ["Heat", "Fuel", "Light", "Smoke"], e: "Water cools the burning material." },
      { a: 0, q: "When we close the gas tap, the stove goes out because we removed…", o: ["the fuel", "the air", "the heat", "the light"], e: "The gas is the fuel." },
      { q: "Heat is needed to start burning.", t: true, e: "Every material needs enough heat to catch fire." },
      { a: 0, q: "Which group is enough for burning to happen?", o: ["Wood + air + a lit match", "Wood + water + air", "Air + heat only", "Wood + air only"], e: "Fuel, air and heat." }
    ]},
    { name: "Types of fuel", questions: [
      { a: 0, q: "Which of these is a solid fuel?", o: ["Charcoal", "Petrol", "Natural gas", "Kerosene"], e: "Charcoal and wood are solid fuels." },
      { a: 0, q: "Which of these is a liquid fuel?", o: ["Petrol", "Wood", "Charcoal", "Natural gas"], e: "Petrol and kerosene are liquid fuels." },
      { a: 0, q: "Which of these is a gas fuel?", o: ["Natural gas", "Wax", "Wood", "Charcoal"], e: "It is used in home stoves." },
      { a: 0, q: "Which fuel do most cars use?", o: ["Petrol", "Wood", "Wax", "Charcoal"], e: "It burns inside the engine." },
      { q: "Wood is a fuel.", t: true, e: "It burns and gives heat." },
      { a: 0, q: "Which catches fire more easily?", o: ["A dry sheet of paper", "A wet sheet of paper", "A stone", "An iron nail"], e: "Water in wet paper takes away the heat." },
      { a: 0, q: "Why does sawdust catch fire faster than a big block of wood?", o: ["Air touches more of its surface", "It is heavier", "It is wet", "It has no fuel"], e: "More surface in contact with air means easier burning." },
      { a: 0, q: "Candle wax burns while it is…", o: ["melted and rising in the wick", "completely frozen", "dissolved in water", "without heat"], e: "The flame melts the wax and it rises in the wick." },
      { q: "Water is a good fuel.", t: false, e: "Water does not burn." },
      { a: 0, q: "A burning candle gets shorter because…", o: ["the wax is used up as fuel", "the air eats it", "the wick grows", "the glass presses it"], e: "Fuel is used up during burning." }
    ]},
    { name: "Putting out fires", questions: [
      { a: 0, q: "What idea is used to put out a fire?", o: ["Removing one side of the fire triangle", "Adding fuel", "Adding air", "Adding heat"], e: "With one side missing the fire goes out." },
      { a: 0, q: "Covering a fire with sand puts it out because sand…", o: ["stops air reaching it", "adds fuel", "raises the heat", "lights the place"], e: "Sand keeps the air away." },
      { a: 0, q: "Oil in a frying pan catches fire. What is the right thing to do?", o: ["Cover the pan with a lid and turn off the stove", "Pour water on it", "Blow on it", "Carry it and run"], e: "A lid stops the air; water makes an oil fire worse." },
      { q: "It is safe to put out burning oil with water.", t: false, e: "Water spreads the burning oil." },
      { a: 0, q: "Why is a wet blanket used to put out a small fire?", o: ["It blocks the air and cools", "It adds fuel", "It lets air in", "It gives light"], e: "It separates the fire from the air." },
      { a: 0, q: "A fire extinguisher works mainly by…", o: ["keeping air away from the fire", "giving the fire more air", "adding fuel", "heating the place"], e: "It covers the burning material." },
      { a: 0, q: "To stop a field fire spreading, the grass around it is removed. Which side is removed?", o: ["Fuel", "Air", "Heat", "Light"], e: "The grass is the fuel." },
      { q: "Water puts out a wood fire because it cools it.", t: true, e: "It lowers the heat and also blocks the air." },
      { a: 0, q: "An electrical device is on fire. What is the first safe step?", o: ["Switch off the electricity and tell an adult", "Spray water at once", "Touch the device", "Blow on it"], e: "Water and electricity together are dangerous." },
      { a: 0, q: "When the air opening of a grill is closed, the charcoal…", o: ["burns more weakly", "burns more strongly", "turns into wood", "is not affected"], e: "Less air reaches it." }
    ]},
    { name: "Fire safety", questions: [
      { a: 0, q: "What is the fire brigade number in Egypt?", o: ["180", "122", "123", "110"], e: "180 is the civil protection (fire) number." },
      { q: "Playing with matches and lighters is safe for children.", t: false, e: "It can cause fires and serious injuries." },
      { a: 0, q: "What should you do if your clothes catch fire?", o: ["Stop, drop and roll on the ground", "Run fast", "Blow on them", "Just stand still"], e: "Rolling cuts off the air; running makes it worse." },
      { a: 0, q: "Why should we not run if our clothes catch fire?", o: ["Running brings fresh air and the fire grows", "Running is tiring", "The ground is hot", "The fire goes out by itself"], e: "Fresh air makes burning stronger." },
      { a: 0, q: "How should you move in a place full of thick smoke?", o: ["Low, close to the floor", "Standing tall", "By jumping", "Climb to the highest place"], e: "Hot smoke rises, so the air is cleaner near the floor." },
      { q: "Burning experiments must be done with an adult present.", t: true, e: "For your safety." },
      { a: 0, q: "Where should materials that catch fire easily be kept?", o: ["Away from sources of heat", "Next to the stove", "In the sun", "Near the heater"], e: "Heat could set them on fire." },
      { a: 0, q: "Before going to sleep we should…", o: ["put out candles and flames", "leave the candle burning", "put the candle near the curtain", "turn on the gas"], e: "A flame left alone can cause a fire." },
      { a: 0, q: "You smell gas in the kitchen. What should you do?", o: ["Open the windows, light nothing and tell an adult", "Light a match to check", "Switch the lights on and off", "Close the windows"], e: "Any spark could light the gas." },
      { q: "Putting a candle near curtains is safe.", t: false, e: "Curtains are fuel that catches fire easily." }
    ]},
    { name: "Champions' challenge", questions: [
      { a: 0, q: "An astronaut cannot light a candle outside the spacecraft in space because…", o: ["there is no air", "there is no light", "the wax always freezes", "there is only no gravity"], e: "Burning needs air." },
      { a: 0, q: "Three identical candles are under a small, a medium and a large glass. In what order do they go out?", o: ["Small, then medium, then large", "Large, then medium, then small", "All together", "They do not go out"], e: "The less air trapped, the sooner the candle goes out." },
      { a: 0, q: "A glass has only a bottom gap and is closed at the top. What do we expect?", o: ["The candle weakens and may go out", "It burns very strongly", "It is never affected", "It explodes"], e: "Hot air has no way out at the top, so the air is not replaced well." },
      { a: 0, q: "Why does a fire burn more strongly on a very windy day?", o: ["Wind brings fresh air to the fire", "Wind cools the fire", "Wind removes the fuel", "Wind brings water"], e: "That is why forest fires spread in the wind." },
      { q: "A strong puff of air blows out a candle, even though air helps burning.", t: true, e: "The strong puff pushes the flame and heat away from the wick." },
      { a: 0, q: "When we blow hard on a candle, which side do we mainly remove?", o: ["Heat", "Fuel", "Air", "The wick"], e: "The wick cools down, so burning stops." },
      { a: 0, q: "A candle burns in a glass with two gaps. Then we block both gaps. What happens?", o: ["It goes out after a short time", "It carries on the same", "Its flame grows", "The glass catches fire"], e: "The air is no longer replaced." },
      { a: 0, q: "Which burns better: a flat sheet of paper or the same sheet crushed into a tight ball?", o: ["The flat sheet", "The tight ball", "Both the same", "Neither burns"], e: "Air touches more of the flat sheet." },
      { q: "Burning can continue for a very long time in trapped air that is not replaced.", t: false, e: "It stops when the air is not replaced." },
      { a: 0, q: "What is the best summary of this lesson?", o: ["Burning needs fuel, heat and fresh air", "Burning needs water and air", "Air always puts out fire", "Glass stops burning"], e: "These are the conditions for burning." }
    ]}
  ]
});
