(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const U = (q, a) => C(q, [a].concat(["cm", "m", "km", "mm"].filter(x => x !== a)).slice(0, 4));
  const map = `<svg viewBox="0 0 320 170" width="320" style="max-width:100%;display:block;margin:auto" font-family="sans-serif">
    <g stroke="currentColor" stroke-width="2"><line x1="40" y1="130" x2="160" y2="30"/><line x1="160" y1="30" x2="280" y2="130"/><line x1="40" y1="130" x2="280" y2="130"/><line x1="40" y1="130" x2="160" y2="90"/><line x1="160" y1="90" x2="280" y2="130"/></g>
    <g font-size="12" fill="currentColor"><text x="22" y="150">Home</text><text x="140" y="20">Park</text><text x="258" y="150">School</text><text x="145" y="108">Library</text>
    <text x="78" y="70">400 m</text><text x="222" y="70">500 m</text><text x="140" y="160">800 m</text><text x="80" y="122">250 m</text><text x="208" y="122">350 m</text></g>
    <g fill="#f59e0b"><circle cx="40" cy="130" r="6"/><circle cx="160" cy="30" r="6"/><circle cx="280" cy="130" r="6"/><circle cx="160" cy="90" r="6"/></g></svg>`;

  registerLesson({ id: "p3-me-5-1", lang: "en", title: "Longer Units of Length",
    intro: "We measure a pencil in centimeters, a classroom in meters, and the distance between cities in kilometers! Let's learn length units and how to convert between them. 📏",
    sections: [
      { icon: "📏", h: "Units of length", html: `<ul><li><b>centimeter (cm):</b> short lengths — a pencil, a book.</li><li><b>meter (m):</b> a classroom, a door, a tree.</li><li><b>kilometer (km):</b> long distances — between cities, a river.</li></ul>` },
      { icon: "🔁", h: "Converting", html: `<p><b>1 m = 100 cm</b> • <b>1 km = 1,000 m</b></p><p>3 m = 300 cm • 250 cm = 2 m 50 cm • 4 km = 4,000 m • 2,500 m = 2 km 500 m</p><div class="tip">💡 From a bigger unit to a smaller one, multiply. From smaller to bigger, divide.</div>` }
    ],
    terms: [{ t: "1 meter", d: "100 centimeters." }, { t: "1 kilometer", d: "1,000 meters." }, { t: "ruler", d: "measures short lengths in cm." }, { t: "tape measure", d: "measures lengths in meters." }],
    levels: [
      { name: "Concepts", questions: [
        C("1 m =", ["100 cm", "10 cm", "1,000 cm", "50 cm"]), C("1 km =", ["1,000 m", "100 m", "10 m", "10,000 m"]), C("The longest unit:", ["kilometer", "meter", "centimeter", "millimeter"]),
        C("The shortest unit here:", ["centimeter", "meter", "kilometer", "mile"]), C("A tool to measure a pencil:", ["ruler", "scale", "clock", "thermometer"]), T("From a bigger unit to a smaller unit, we multiply.", true),
        T("Half a meter = 50 cm.", true), T("1 km = 100 m.", false), T("2 m = 200 cm.", true), T("A kilometer is shorter than a meter.", false)
      ]},
      { name: "Best unit", questions: [U("A pencil is 15 ... long.", "cm"), U("A classroom is 8 ... long.", "m"), U("Cairo to Alexandria is about 220 ...", "km"), U("A book is 25 ... long.", "cm"), U("A door is 2 ... high.", "m"), U("The Nile is about 6,650 ... long.", "km"), U("A football field is 100 ... long.", "m"), U("A finger is 6 ... long.", "cm"), U("The next town is 15 ... away.", "km"), U("A palm tree is 12 ... tall.", "m")] },
      { name: "m to cm", questions: [2, 3, 5, 7, 9, 4, 6, 8, 10, 1].map(n => M(`${n} m = ? cm`, n * 100, [n * 10, n * 1000])) },
      { name: "cm to m", questions: [
        M("300 cm = ? m", 3, [30, 300]), M("500 cm = ? m", 5, [50, 500]), M("800 cm = ? m", 8, [80, 800]), M("1,000 cm = ? m", 10, [100, 1]),
        C("250 cm =", ["2 m 50 cm", "25 m", "2 m 5 cm", "20 m 50 cm"]), C("435 cm =", ["4 m 35 cm", "43 m 5 cm", "4 m 3 cm", "435 m"]), C("108 cm =", ["1 m 8 cm", "1 m 80 cm", "10 m 8 cm", "108 m"]),
        M("2 m 40 cm = ? cm", 240, [204, 2040]), M("5 m 5 cm = ? cm", 505, [550, 55]), M("3 m 75 cm = ? cm", 375, [3075, 357])
      ]},
      { name: "km to m", questions: [
        M("3 km = ? m", 3000, [300, 30]), M("5 km = ? m", 5000, [500, 50]), M("7 km = ? m", 7000, [700, 70]), M("9 km = ? m", 9000, [900, 90]), M("4,000 m = ? km", 4, [40, 400]), M("8,000 m = ? km", 8, [80, 800]),
        C("2,500 m =", ["2 km 500 m", "25 km", "2 km 50 m", "250 km"]), C("6,300 m =", ["6 km 300 m", "63 km", "6 km 30 m", "630 km"]), M("1 km 250 m = ? m", 1250, [1025, 125]), M("Half a kilometer = ? m", 500, [50, 5000])
      ]},
      { name: "Compare", questions: [
        C("3 m ☐ 250 cm", [">", "<", "=", "can't tell"]), C("1 m ☐ 100 cm", ["=", ">", "<", "can't tell"]), C("2 km ☐ 2,500 m", ["<", ">", "=", "can't tell"]), C("4,000 m ☐ 4 km", ["=", ">", "<", "can't tell"]),
        C("150 cm ☐ 2 m", ["<", ">", "=", "can't tell"]), C("5 km ☐ 500 m", [">", "<", "=", "can't tell"]), C("Which is longer: 1 m 20 cm or 102 cm?", ["1 m 20 cm", "102 cm", "equal", "can't tell"]),
        C("Which is longer: 3,500 m or 3 km?", ["3,500 m", "3 km", "equal", "can't tell"]), C("Which is shorter: 99 cm or 1 m?", ["99 cm", "1 m", "equal", "can't tell"]), C("Order from shortest: 2 m, 150 cm, 3 m", ["150 cm, 2 m, 3 m", "3 m, 2 m, 150 cm", "2 m, 150 cm, 3 m", "150 cm, 3 m, 2 m"])
      ]},
      { name: "Add and subtract", questions: [M("2 m + 50 cm = ? cm", 250, [52, 205]), M("1 m − 30 cm = ? cm", 70, [97, 130]), M("3 km + 200 m = ? m", 3200, [3002, 203]), M("5 km − 1 km = ? km", 4, [6, 5]), M("45 cm + 55 cm = ? cm", 100, [90, 110]), M("750 m + 250 m = ? m", 1000, [500, 1100]), M("2 m − 75 cm = ? cm", 125, [175, 73]), M("1 km − 400 m = ? m", 600, [1400, 500]), M("4 m + 4 m = ? cm", 800, [8, 80]), M("600 m + 600 m = ? m", 1200, [1000, 1100])] },
      { name: "Word problems", questions: [
        M("A rope is 3 m. In cm:", 300, [30, 3000]), M("5 m of cloth; 2 m cut off. Left in cm:", 300, [700, 30]), M("Ali ran 2 km then 500 m. In meters:", 2500, [2005, 700]),
        M("Salma is 125 cm and her brother 1 m 40 cm. Difference in cm:", 15, [25, 265]), M("Home to school is 1,500 m. There and back in meters:", 3000, [1500, 2500]), M("Ahmed walks 4 km a day. In meters:", 4000, [400, 40]),
        M("A 1 m ribbon cut into 4 equal parts. Each part in cm:", 25, [4, 20]), M("A building is 30 m and a house 8 m. Difference in m:", 22, [38, 12]), M("A 1,000 m race. In km:", 1, [10, 100]), M("A train went 120 km then 85 km. Total:", 205, [195, 35])
      ]},
      { name: "True or false", questions: [T("4 m = 400 cm.", true), T("6 km = 600 m.", false), T("350 cm = 3 m 50 cm.", true), T("We measure a classroom in kilometers.", false), T("1,000 m = 1 km.", true), T("2 m 5 cm = 205 cm.", true), T("We measure a pencil in centimeters.", true), T("3 km > 3,500 m.", false), T("A quarter meter = 25 cm.", true), T("Distances between cities are measured in centimeters.", false)] },
      { name: "Challenge", questions: [
        M("A rectangle is 2 m long and 150 cm wide. Length + width in cm:", 350, [152, 300]), M("Ali jumped 1 m 20 cm and Omar 95 cm. Difference in cm:", 25, [215, 75]),
        M("2 km − 750 m = ? m", 1250, [1750, 1275]), M("5 m − 125 cm = ? cm", 375, [120, 425]), M("A runner ran 3 km in 3 days equally. Meters each day:", 1000, [3000, 100]),
        C("Which equals 2 meters?", ["200 cm", "20 cm", "2,000 cm", "2 cm"]), C("Which equals 3 km?", ["3,000 m", "300 m", "30 m", "30,000 m"]), M("10 equal pencils are 1 m long. One pencil in cm:", 10, [100, 1]),
        M("1 km = ? × 100 m", 10, [100, 1000]), T("1 km = 100,000 cm.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-5-2", lang: "en", title: "Distance and Shortest Distance",
    intro: "There's more than one way from home to school! How do we know which is shortest? Add the parts of each route and compare. 🗺️",
    sections: [
      { icon: "🗺️", h: "Distance", html: `<p><b>Distance</b> is the length of the path between two places. If a route has parts, add them.</p>${map}` },
      { icon: "🏁", h: "Shortest distance", html: `<ul><li>Via the park: 400 + 500 = 900 m</li><li>Via the library: 250 + 350 = 600 m</li><li>Direct road: 800 m</li></ul><p>The shortest is via the library (600 m). Longest − shortest = 300 m.</p>` }
    ],
    terms: [{ t: "distance", d: "the length between two places." }, { t: "route", d: "a way to go from one place to another." }, { t: "shortest", d: "the route with the smallest total." }],
    levels: [
      { name: "Concepts", questions: [
        C("Distance is:", ["the length of the path between two places", "how heavy something is", "the time", "the number of places"]), C("To find the length of a route with parts:", ["add the parts", "subtract the parts", "multiply the parts", "choose the longest part"]),
        C("The shortest route is the one whose total is:", ["smallest", "largest", "has more places", "has trees"]), T("To compare routes we find the length of each.", true), T("The longest route is always best.", false),
        T("A straight line between two points is shorter than a winding path.", true), C("To find the difference between two routes:", ["subtract", "add", "multiply", "divide"]),
        T("Distances between cities are measured in km.", true), T("400 m + 500 m = 900 m.", true), T("250 m + 350 m = 500 m.", false)
      ]},
      { name: "The map", questions: [
        M("(Map) Home to school via the park:", 900, [800, 600]), M("(Map) Home to school via the library:", 600, [900, 800]), M("(Map) The direct road from home to school:", 800, [600, 900]),
        C("(Map) The shortest route from home to school:", ["via the library", "via the park", "the direct road", "all equal"]), C("(Map) The longest route:", ["via the park", "via the library", "the direct road", "all equal"]),
        M("(Map) Longest − shortest:", 300, [100, 200]), M("(Map) Direct road − library route:", 200, [100, 300]), M("(Map) Ali goes via the library and comes back the same way:", 1200, [600, 1800]),
        M("(Map) Home to the park:", 400, [500, 250]), M("(Map) Library to school:", 350, [250, 500])
      ]},
      { name: "Route totals", questions: [M("120 m + 230 m = ?", 350, [340, 110]), M("450 m + 375 m = ?", 825, [815, 75]), M("1 km + 500 m = ? m", 1500, [501, 1005]), M("250 m + 250 m + 250 m = ?", 750, [500, 1000]), M("600 m + 400 m = ? m", 1000, [200, 1100]), M("2 km + 3 km = ? km", 5, [6, 1]), M("125 m + 175 m = ?", 300, [290, 50]), M("85 km + 65 km = ?", 150, [140, 20]), M("340 m + 260 m + 400 m = ?", 1000, [900, 1100]), M("1,250 m + 750 m = ?", 2000, [1900, 500])] },
      { name: "Choose the shortest", questions: [
        C("Which route is shortest?", ["300 m + 200 m", "400 m + 200 m", "350 m + 250 m", "450 m + 100 m"]), C("Which distance is the shortest?", ["1 km", "1,200 m", "1,500 m", "2 km"]),
        C("Which route is longest?", ["700 m + 600 m", "500 m + 500 m", "800 m + 300 m", "900 m"]), C("Route A 450 m, route B 200 m + 300 m. Shorter:", ["A", "B", "equal", "can't tell"]),
        C("Route A 2 km, route B 1,800 m. Shorter:", ["B", "A", "equal", "can't tell"]), C("Route A 600 m + 400 m, route B 1 km. Shorter:", ["equal", "A", "B", "can't tell"]),
        C("Route A 350 m + 350 m, route B 250 m + 400 m. Shorter:", ["B", "A", "equal", "can't tell"]), C("Route A 5 km, route B 2 km + 2 km. Shorter:", ["B", "A", "equal", "can't tell"]),
        C("Route A 900 m, route B 500 m + 500 m. Shorter:", ["A", "B", "equal", "can't tell"]), C("Route A 75 km + 25 km, route B 120 km. Shorter:", ["A", "B", "equal", "can't tell"])
      ]},
      { name: "Differences", questions: [M("900 m and 600 m. Difference:", 300, [1500, 200]), M("2 km and 1,500 m. Difference in m:", 500, [3500, 1500]), M("1,250 m and 800 m. Difference:", 450, [2050, 550]), M("650 m and 475 m. Difference:", 175, [1125, 225]), M("3 km and 2 km 400 m. Difference in m:", 600, [5400, 400]), M("1,000 m and 750 m. Difference:", 250, [1750, 350]), M("120 km and 95 km. Difference:", 25, [215, 35]), M("800 m and 450 m. Difference:", 350, [1250, 450]), M("5 km and 3 km 500 m. Difference in m:", 1500, [8500, 2500]), M("700 m and 700 m. Difference:", 0, [1400, 100])] },
      { name: "Word problems", questions: [
        M("Hassan walked 350 m to the market, then 450 m to the club. Distance:", 800, [100, 700]), M("…then 600 m straight home. Whole trip:", 1400, [800, 1200]),
        M("The village is 25 km from the city. Dad went and came back. Distance:", 50, [25, 75]), M("Two ways to school: 850 m and 1 km. How many meters do you save on the shorter?", 150, [1850, 250]),
        M("Sara ran 3 laps of a 400 m track. Distance:", 1200, [403, 800]), M("A driver went 180 km in the morning and 145 km in the evening. Total:", 325, [35, 315]),
        M("Two cities are 300 km apart; a train went 175 km. Left:", 125, [475, 135]), M("Ahmed walked 2 km and his sister 1,500 m. How many more meters did Ahmed walk?", 500, [3500, 1500]),
        M("A route of 4 parts, each 250 m. Total:", 1000, [254, 750]), M("A bike rides 5 km a day. After 6 days:", 30, [11, 35])
      ]},
      { name: "True or false", questions: [T("300 m + 400 m = 700 m.", true), T("1 km is shorter than 900 m.", false), T("The difference between 900 m and 600 m is 300 m.", true), T("2 km + 500 m = 2,500 m.", true), T("We choose the shortest way to save time.", true), T("650 m is longer than 700 m.", false), T("There and back on a 400 m road = 800 m.", true), T("1,500 m = 1 km 50 m.", false), T("3 laps × 400 m = 1,200 m.", true), T("A direct road is always longer.", false)] },
      { name: "Reading distances", questions: [
        C("Cairo–Alexandria is about 220 km and Cairo–Suez about 135 km. Which is nearer to Cairo?", ["Suez", "Alexandria", "equal", "can't tell"]),
        M("…The difference between the two distances:", 85, [355, 95]), M("…Ahmed went from Cairo to Alexandria and back:", 440, [220, 355]),
        C("House A is 750 m from school and house B 1 km. Nearer:", ["A", "B", "equal", "can't tell"]), C("Shop 1 is 2 km 100 m away and shop 2 is 2,050 m away. Nearer:", ["shop 2", "shop 1", "equal", "can't tell"]),
        M("3 km 250 m = ? m", 3250, [3025, 325]), M("4,600 m = 4 km ? m", 600, [60, 6]), M("7 km − 2 km 500 m = ? m", 4500, [5500, 4000]), T("1 km = 1,000 m.", true), T("Half a kilometer = 500 m.", true)
      ]},
      { name: "Order distances", questions: [
        C("Order from shortest: 1 km, 800 m, 1,200 m", ["800 m, 1 km, 1,200 m", "1 km, 800 m, 1,200 m", "1,200 m, 1 km, 800 m", "800 m, 1,200 m, 1 km"]), C("Order from longest: 2 km, 2,500 m, 1,900 m", ["2,500 m, 2 km, 1,900 m", "1,900 m, 2 km, 2,500 m", "2 km, 2,500 m, 1,900 m", "2,500 m, 1,900 m, 2 km"]),
        C("Nearest place: library 450 m, market 600 m, club 350 m", ["club", "library", "market", "equal"]), C("Farthest place: hospital 3 km, school 2,800 m, park 3,100 m", ["park", "hospital", "school", "equal"]),
        C("Which two distances are equal?", ["1 km and 1,000 m", "1 km and 100 m", "500 m and 5 km", "2 km and 200 m"]), M("Longest − shortest of (300 m, 250 m, 400 m):", 150, [50, 100]),
        M("Total of 300 m, 250 m and 400 m:", 950, [900, 850]), C("Which distance is between 1 km and 2 km?", ["1,500 m", "900 m", "2,100 m", "500 m"]), T("2,000 m = 2 km.", true), T("950 m is longer than 1 km.", false)
      ]},
      { name: "Challenge", questions: [
        M("A to B 300 m, B to C 400 m, A to C directly 500 m. Meters saved by going directly:", 200, [700, 100]), M("Ali walked around a square park with 100 m sides once. Distance:", 400, [100, 200]),
        M("…3 times around:", 1200, [400, 300]), M("A rectangular park 60 m by 40 m. Distance around it:", 200, [100, 2400]), M("Route 1: 3 parts of 200 m. Route 2: 2 parts of 350 m. Difference:", 100, [600, 700]),
        C("Which route is 1 km long?", ["400 m + 600 m", "500 m + 400 m", "300 m + 600 m", "800 m + 300 m"]), C("Which route is shorter than 1 km?", ["450 m + 450 m", "600 m + 500 m", "700 m + 300 m", "1 km 50 m"]),
        M("A runner ran half a kilometer, then 750 m. Total in meters:", 1250, [755, 1000]), M("Two points are 2 km apart. Ali went there and back twice. Total km:", 8, [4, 6]), T("To find the shortest route, find each route's length and compare.", true)
      ]}
    ]
  });
})();
