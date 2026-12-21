(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const tally = n => "𝍸 ".repeat(Math.floor(n / 5)) + "|".repeat(n % 5);
  const TL = n => M(`What number do these tally marks show: ${tally(n)} ?`, n, [n + 1, n - 1 > 0 ? n - 1 : n + 5]);
  const bars = (items, step, title) => {
    const max = Math.max(...items.map(i => i[1])), top = Math.ceil(max / step) * step, H = 150, W = 60 * items.length + 50;
    let s = `<svg viewBox="0 0 ${W} ${H + 50}" width="${W}" style="max-width:100%;display:block;margin:auto" font-family="sans-serif" font-size="11">`;
    for (let v = 0; v <= top; v += step) { const y = 10 + H - (v / top) * H; s += `<line x1="38" x2="${W - 5}" y1="${y}" y2="${y}" stroke="#ccc"/><text x="32" y="${y + 4}" text-anchor="end" fill="currentColor">${v}</text>`; }
    items.forEach(([n, v], i) => { const h = (v / top) * H, x = 50 + i * 60; s += `<rect x="${x}" y="${10 + H - h}" width="36" height="${h}" fill="#60a5fa"/><text x="${x + 18}" y="${H + 26}" text-anchor="middle" fill="currentColor">${n}</text>`; });
    return s + `<text x="${W / 2}" y="${H + 45}" text-anchor="middle" fill="currentColor">${title}</text></svg>`;
  };
  const SC = (nums, ans) => C(`The best scale for ${nums.join(", ")}:`, [`counts by ${ans}`].concat([1, 2, 5, 10, 100].filter(x => x !== ans).slice(0, 3).map(x => `counts by ${x}`)));
  const LINE = (v, step) => M(`The scale counts by ${step}. At which line does a bar of ${v} stop? (first line after 0 = 1)`, v / step, [v, v / step + 1]);
  const sports = [["Football", 12], ["Swimming", 8], ["Basketball", 5], ["Tennis", 3]];
  const tbl = `<table class="tbl"><tr><th>Favorite sport</th><th>Tally</th><th>Number</th></tr>${sports.map(([a, b]) => `<tr><td>${a}</td><td>${tally(b)}</td><td>${b}</td></tr>`).join("")}</table>`;
  const d1 = [["Red", 6], ["Blue", 10], ["Green", 4], ["Yellow", 8]];
  const d2 = [["Sat", 20], ["Sun", 35], ["Mon", 15], ["Tue", 30], ["Wed", 25]];
  const ctbl = `<table class="tbl"><tr><th>Class</th><th>Boys</th><th>Girls</th><th>Total</th></tr><tr><td>3A</td><td>18</td><td>16</td><td>34</td></tr><tr><td>3B</td><td>15</td><td>20</td><td>35</td></tr><tr><td>3C</td><td>17</td><td>14</td><td>31</td></tr><tr><td>Total</td><td>50</td><td>50</td><td>100</td></tr></table>`;

  registerLesson({ id: "p3-me-6-1", lang: "en", title: "Using Tally Marks and Tables",
    intro: "We asked our class about their favorite sports. How do we record answers quickly? With tally marks — then we put them in a table! 📋",
    sections: [
      { icon: "✏️", h: "Tally marks", html: `<p>Draw | for each answer. The fifth mark crosses the four: <b>𝍸</b> = 5. ||| = 3 • 𝍸 || = 7 • 𝍸 𝍸 = 10.</p>` },
      { icon: "📋", h: "Data table", html: `${tbl}<p>Total pupils = 12 + 8 + 5 + 3 = 28.</p>` }
    ],
    terms: [{ t: "data", d: "information we collect." }, { t: "tally marks", d: "lines to count quickly; a bundle = 5." }, { t: "table", d: "data in rows and columns." }],
    levels: [
      { name: "Concepts", questions: [
        C("The bundle 𝍸 shows:", ["5", "4", "10", "1"]), C("We use tally marks to:", ["count and record quickly", "draw", "divide", "write words"]), C("Information we collect is called:", ["data", "letters", "shapes", "colors"]),
        T("The fifth tally mark is drawn across the others.", true), T("𝍸 𝍸 = 8", false), T("A table makes data easier to read.", true), C("We count bundles by:", ["fives", "tens", "ones", "hundreds"]), T("||| = 3", true), T("𝍸 | = 6", true), T("𝍸 𝍸 𝍸 = 12", false)
      ]},
      { name: "Read tally marks", questions: [3, 5, 7, 9, 10, 12, 14, 16, 19, 23].map(TL) },
      { name: "The table", questions: [
        M("(Table) Pupils who like football:", 12, [8, 10]), M("(Table) Pupils who like swimming:", 8, [12, 5]), C("(Table) The most popular sport:", ["Football", "Swimming", "Basketball", "Tennis"]),
        C("(Table) The least popular sport:", ["Tennis", "Basketball", "Swimming", "Football"]), M("(Table) Total pupils:", 28, [27, 30]), M("(Table) Football − swimming:", 4, [20, 3]),
        M("(Table) Basketball + tennis:", 8, [2, 7]), M("(Table) How many more like swimming than tennis?", 5, [11, 3]), C("(Table) Which two sports add up to 11?", ["Swimming and tennis", "Basketball and tennis", "Football and tennis", "Swimming and basketball"]),
        T("(Table) Swimming fans are double basketball fans.", false)
      ]},
      { name: "Write tally marks", questions: [
        C("Tally for 4:", ["||||", "𝍸", "|||", "𝍸 |"]), C("Tally for 6:", ["𝍸 |", "𝍸", "||||||", "𝍸 ||"]), C("Tally for 8:", ["𝍸 |||", "𝍸 ||", "𝍸 ||||", "𝍸 𝍸"]), C("Tally for 10:", ["𝍸 𝍸", "𝍸 |||||", "||||||||||", "𝍸 𝍸 |"]),
        C("Tally for 11:", ["𝍸 𝍸 |", "𝍸 𝍸", "𝍸 |", "𝍸 𝍸 ||"]), C("Tally for 13:", ["𝍸 𝍸 |||", "𝍸 𝍸 ||", "𝍸 |||", "𝍸 𝍸 𝍸"]), C("Tally for 15:", ["𝍸 𝍸 𝍸", "𝍸 𝍸 |||||", "𝍸 𝍸", "𝍸 𝍸 𝍸 |"]),
        C("Tally for 17:", ["𝍸 𝍸 𝍸 ||", "𝍸 𝍸 𝍸 |", "𝍸 𝍸 ||", "𝍸 𝍸 𝍸 |||"]), C("Tally for 2:", ["||", "|", "|||", "𝍸"]), C("Tally for 20:", ["𝍸 𝍸 𝍸 𝍸", "𝍸 𝍸 𝍸", "𝍸 𝍸 𝍸 𝍸 |", "𝍸 𝍸"])
      ]},
      { name: "Fruit survey", questions: [
        M("Apples 𝍸 ||, bananas 𝍸 𝍸, oranges ||||. Bananas:", 10, [7, 4]), M("…Apples:", 7, [10, 4]), M("…Oranges:", 4, [5, 3]), M("…Total pupils:", 21, [20, 17]),
        C("…The favorite fruit:", ["bananas", "apples", "oranges", "equal"]), M("…Bananas − oranges:", 6, [14, 3]), M("Red 𝍸 𝍸 ||, blue 𝍸 |||. Red:", 12, [10, 7]), M("…Blue:", 8, [3, 13]), M("…Red + blue:", 20, [19, 22]), M("…Red − blue:", 4, [20, 2])
      ]},
      { name: "True or false", questions: [T("𝍸 𝍸 || = 12", true), T("𝍸 |||| = 8", false), T("𝍸 𝍸 𝍸 𝍸 = 20", true), T("|||| = 4", true), T("Tally marks help record survey answers.", true), T("𝍸 = 6", false), T("Tables make data easy to read.", true), T("𝍸 𝍸 𝍸 | = 16", true), T("𝍸 || = 8", false), T("In a table we write the number next to the tally marks.", true)] },
      { name: "Word problems", questions: [
        M("Red cars 𝍸 𝍸 |, white cars 𝍸 ||||. Total cars:", 20, [19, 21]), M("25 pupils: 𝍸 𝍸 chose red, 𝍸 ||| chose blue, the rest green. Green:", 7, [18, 10]),
        M("Cats 𝍸 𝍸 𝍸, dogs 𝍸 𝍸 |. Difference:", 4, [26, 1]), M("Mona has 𝍸 𝍸 𝍸 |||| stars. How many?", 19, [18, 20]), M("She gets 𝍸 | more. Total now:", 25, [24, 26]),
        M("30 pupils; 𝍸 𝍸 𝍸 𝍸 chose drawing. How many did not?", 10, [20, 15]), M("How many full bundles for 23?", 4, [5, 3]), M("How many single marks after the bundles for 23?", 3, [4, 2]),
        M("How many full bundles for 30?", 6, [5, 3]), M("Single marks after bundles for 14:", 4, [2, 1])
      ]},
      { name: "Find the mistake", questions: [
        C("Ali said 𝍸 𝍸 ||| = 10 + 3 = 14. Correct:", ["13", "14", "12", "15"]), C("Sara drew 6 as ||||||. Better:", ["𝍸 |", "||||||", "𝍸 𝍸", "𝍸"]), C("Karim said 𝍸 𝍸 𝍸 = 12. Correct:", ["15", "12", "10", "3"]),
        C("Ahmed drew 9 as 𝍸 𝍸. Correct:", ["𝍸 ||||", "𝍸 𝍸", "𝍸 |||", "|||||||||"]), TL(26), TL(18), TL(11), T("Bundles make counting easier.", true), T("𝍸 𝍸 𝍸 𝍸 𝍸 = 25", true), T("Tables are useless.", false)
      ]},
      { name: "Fruit table", questions: [
        M("Table: apples 9, bananas 6, grapes 11, mangoes 14. Grapes:", 11, [9, 14]), M("…Mangoes:", 14, [11, 9]), C("…Most chosen fruit:", ["mangoes", "grapes", "apples", "bananas"]),
        C("…Least chosen fruit:", ["bananas", "apples", "grapes", "mangoes"]), M("…Everyone who answered:", 40, [38, 41]), M("…Mangoes − bananas:", 8, [20, 7]), M("…Apples + bananas:", 15, [3, 16]),
        C("…Tally for mangoes:", ["𝍸 𝍸 ||||", "𝍸 𝍸 |||", "𝍸 ||||", "𝍸 𝍸 𝍸"]), C("…Tally for bananas:", ["𝍸 |", "𝍸 ||", "||||||", "𝍸"]), T("…Grapes are 2 more than apples.", true)
      ]},
      { name: "Challenge", questions: [
        M("40 pupils: 𝍸 𝍸 𝍸 reading, 𝍸 𝍸 drawing, the rest sport. Sport:", 15, [25, 10]), M("A group with double 𝍸 ||. How many?", 14, [7, 12]), M("𝍸 𝍸 + 𝍸 𝍸 𝍸 + |||| = ?", 29, [25, 30]),
        C("Which tally shows an even number?", ["𝍸 |", "𝍸", "𝍸 ||", "𝍸 𝍸 |"]), C("Which tally is greatest?", ["𝍸 𝍸 𝍸", "𝍸 𝍸 ||||", "𝍸 𝍸 |||", "𝍸 𝍸 |"]), M("3 bundles and 2 marks:", 17, [32, 15]),
        M("6 bundles:", 30, [6, 35]), M("(12 + 8 + 5 + 3) − 8 = ?", 20, [28, 18]), TL(32), T("We can change tally marks into numbers and write them in a table.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-6-2", lang: "en", title: "Reading Bar Graphs",
    intro: "A bar graph shows data with tall and short bars. Let's learn how to read bar graphs and compare data quickly. 📊",
    sections: [
      { icon: "📊", h: "Parts of a bar graph", html: `<ul><li><b>Title</b> tells what the data is about.</li><li><b>Vertical axis</b> shows the numbers (scale).</li><li><b>Horizontal axis</b> shows the categories.</li><li>The <b>length of a bar</b> shows the number.</li></ul>${bars(d1, 2, "Our class's favorite colors")}` },
      { icon: "🔍", h: "How to read", html: `<p>Look at the top of a bar and follow it across to the scale. Watch the scale: it may count by 1, 2, 5 or 10.</p>${bars(d2, 5, "Books borrowed from the library")}` }
    ],
    terms: [{ t: "bar graph", d: "a graph that shows data with bars." }, { t: "scale", d: "the numbers on the vertical axis." }, { t: "title", d: "what the graph is about." }],
    levels: [
      { name: "Concepts", questions: [
        C("The tallest bar shows:", ["the greatest number", "the smallest number", "zero", "the title"]), C("The numbers in a bar graph are on the:", ["vertical axis", "title", "inside bars only", "nowhere"]),
        C("The title tells us:", ["what the data is about", "the greatest number", "the color", "the scale"]), T("The length of a bar shows the number.", true), T("All bars must be the same length.", false),
        T("We must check the scale when reading.", true), C("A scale 0, 5, 10, 15 counts by:", ["5", "1", "10", "15"]), C("A scale 0, 2, 4, 6 counts by:", ["2", "1", "4", "6"]),
        T("Bar graphs help us compare quickly.", true), T("The shortest bar shows the greatest number.", false)
      ]},
      { name: "Favorite colors", questions: [
        M("(Colors graph) Red:", 6, [8, 4]), M("(Colors graph) Blue:", 10, [8, 6]), M("(Colors graph) Green:", 4, [6, 2]), M("(Colors graph) Yellow:", 8, [10, 6]),
        C("(Colors graph) Most popular color:", ["Blue", "Yellow", "Red", "Green"]), C("(Colors graph) Least popular color:", ["Green", "Red", "Yellow", "Blue"]), M("(Colors graph) Total pupils:", 28, [26, 30]),
        M("(Colors graph) Blue − green:", 6, [14, 4]), M("(Colors graph) Red + yellow:", 14, [2, 16]), C("(Colors graph) Two colors with a difference of 2:", ["Red and yellow", "Blue and green", "Red and blue", "Green and yellow"])
      ]},
      { name: "Library books", questions: [
        M("(Books graph) Saturday:", 20, [25, 15]), M("(Books graph) Sunday:", 35, [30, 40]), M("(Books graph) Monday:", 15, [20, 10]), M("(Books graph) Tuesday:", 30, [35, 25]), M("(Books graph) Wednesday:", 25, [20, 30]),
        C("(Books graph) Most books were borrowed on:", ["Sunday", "Tuesday", "Wednesday", "Saturday"]), C("(Books graph) Fewest books were borrowed on:", ["Monday", "Saturday", "Wednesday", "Sunday"]),
        M("(Books graph) Total for 5 days:", 125, [120, 130]), M("(Books graph) Sunday − Monday:", 20, [50, 15]), M("(Books graph) How many more on Tuesday than Saturday?", 10, [50, 5])
      ]},
      { name: "Scale", questions: [
        M("Scale counts by 2; a bar stops at the 4th line. Value:", 8, [4, 6]), M("Scale counts by 5; a bar at the 3rd line. Value:", 15, [3, 10]), M("Scale counts by 10; a bar at the 5th line. Value:", 50, [5, 40]),
        M("Scale counts by 4; a bar at the 2nd line. Value:", 8, [2, 4]), M("Scale counts by 2; a bar halfway between 6 and 8. Value:", 7, [6, 8]), M("Scale counts by 10; a bar halfway between 20 and 30. Value:", 25, [20, 30]),
        C("To show 50, 70, 90 the best scale:", ["counts by 10", "counts by 1", "counts by 2", "counts by 100"]), C("To show 2, 3, 5 the best scale:", ["counts by 1", "counts by 10", "counts by 100", "counts by 50"]),
        T("A scale starts at zero.", true), T("Spaces between scale lines must be equal.", true)
      ]},
      { name: "Compare", questions: [
        M("Bar A = 12, bar B = 7. Difference:", 5, [19, 4]), M("Bar A = 30, bar B = 45. Difference:", 15, [75, 10]), M("Bar A = 8, bar B is double. B =", 16, [10, 4]), M("Bar A = 20, bar B is half. B =", 10, [40, 15]),
        M("Bars 5, 10, 15. Total:", 30, [25, 15]), M("Bars 25, 35, 40. Total:", 100, [90, 110]), C("A = 14, B = 9, C = 17. Tallest:", ["C", "A", "B", "equal"]), C("A = 14, B = 9, C = 17. Shortest:", ["B", "A", "C", "equal"]),
        C("A = 6, B = 6, C = 4. Equal bars:", ["A and B", "A and C", "B and C", "none"]), T("Bars of the same length show the same number.", true)
      ]},
      { name: "Word problems", questions: [
        M("Pets graph: cat 12, dog 9, bird 6. Total:", 27, [21, 25]), M("…Cats − birds:", 6, [18, 3]), M("Rainy days: Jan 8, Feb 6, Mar 3. Total:", 17, [14, 11]), M("…Jan − Mar:", 5, [11, 3]),
        M("Sales: Sun 40, Mon 55, Tue 45. Total:", 140, [130, 150]), M("…Mon − Sun:", 15, [95, 10]), M("Goals: Ali 7, Omar 4, Hassan 9. Total:", 20, [16, 13]), M("…How many more goals does Omar need to equal Hassan?", 5, [13, 3]),
        M("Classes: 3A 35, 3B 32, 3C 33. Total:", 100, [90, 101]), M("…Biggest − smallest class:", 3, [67, 2])
      ]},
      { name: "True or false", questions: [T("(Colors) Blue is more than yellow.", true), T("(Colors) Red is more than yellow.", false), T("(Books) Sunday is the top day.", true), T("(Books) Monday = 20 books.", false), T("(Books) Tuesday is 5 more than Wednesday.", true), T("(Colors) Green is half of yellow.", true), T("(Colors) Red + green = blue.", true), T("(Books) Saturday = Wednesday.", false), T("(Books) Saturday + Monday = Sunday.", true), T("(Colors) There are 30 pupils.", false)] },
      { name: "Table to graph", questions: [
        C("Table: cat 8, dog 5, fish 3. Tallest bar:", ["cat", "dog", "fish", "equal"]), C("…Shortest bar:", ["fish", "dog", "cat", "equal"]), C("…Best scale:", ["counts by 1", "counts by 10", "counts by 100", "counts by 50"]),
        M("…With a scale of 1, the cat bar stops at line:", 8, [5, 3]), M("…Total of the three bars:", 16, [15, 13]), C("Table: Jan 30, Feb 20, Mar 50. Best scale:", ["counts by 10", "counts by 1", "counts by 2", "counts by 100"]),
        M("…The March bar stops at line (scale 10):", 5, [50, 3]), M("…March − February:", 30, [70, 20]), T("When drawing a bar graph from a table we write a title.", true), T("We draw bars with different widths.", false)
      ]},
      { name: "Graph questions", questions: [
        C("Graph 'How we get to school': the horizontal axis shows:", ["the ways (bus, car, walk)", "the number of pupils", "days", "colors"]), C("…The vertical axis shows:", ["number of pupils", "names of ways", "days", "months"]),
        M("…Bus 15, car 8, walk 7. Total pupils:", 30, [23, 22]), C("…Most used:", ["bus", "car", "walk", "equal"]), M("…Bus − walk:", 8, [22, 7]),
        C("A good title for a graph of birds seen each day:", ["Birds in the garden this week", "Favorite colors", "Pupils' heights", "Temperatures"]), T("A table can be turned into a bar graph.", true),
        T("Bar graphs don't need titles.", false), T("In a bar graph, bars are separated.", true), T("We read the value at the top of a bar.", true)
      ]},
      { name: "Challenge", questions: [
        M("(Books) On Thursday 10 more books than Monday were borrowed. Thursday:", 25, [15, 35]), M("(Colors) 3 more pupils choose green. Green now:", 7, [4, 3]), M("(Colors) How many must join yellow to equal blue?", 2, [18, 8]),
        M("(Books) First 3 days total:", 70, [65, 75]), M("(Books) Last 2 days total:", 55, [50, 60]), C("(Books) Two days that add to 50:", ["Sat and Tue", "Sun and Mon", "Sat and Wed", "Mon and Tue"]),
        C("(Colors) Which is true?", ["Blue = red + green", "Yellow = red + green", "Green = red", "Blue = yellow"]), M("(Colors) Red + blue + green:", 20, [18, 22]), M("(Books) Sunday − Saturday:", 15, [55, 10]), T("Bar graphs are an easy way to show and compare data.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-6-3", lang: "en", title: "Drawing Bar Graphs",
    intro: "Now let's draw bar graphs ourselves! Steps: title, axes, scale, then bars. ✏️📊",
    sections: [
      { icon: "🪜", h: "Steps", html: `<ol><li>Write the <b>title</b>.</li><li>Draw the <b>axes</b>: horizontal for categories, vertical for numbers.</li><li>Choose a <b>scale</b> starting at 0 with equal spaces.</li><li>Draw a <b>bar</b> for each category; bars have equal widths and spaces.</li></ol>` },
      { icon: "📐", h: "Choosing a scale", html: `<ul><li>small numbers (2, 5, 7) → count by 1</li><li>even numbers to 20 → count by 2</li><li>15, 25, 40 → count by 5</li><li>30, 60, 90 → count by 10</li></ul>` }
    ],
    terms: [{ t: "horizontal axis", d: "shows the categories." }, { t: "vertical axis", d: "shows the numbers (scale)." }, { t: "scale", d: "how much each line increases." }],
    levels: [
      { name: "Steps", questions: [
        C("The first step in drawing a bar graph:", ["write the title", "draw the bars", "color the bars", "find the total"]), C("Categories go on the:", ["horizontal axis", "vertical axis", "title", "inside bars"]),
        C("Numbers go on the:", ["vertical axis", "horizontal axis", "title", "under the bars"]), C("The scale starts at:", ["zero", "one", "the greatest number", "any number"]), T("Bars should have equal widths.", true),
        T("Spaces between scale lines are equal.", true), T("A scale can start at 10.", false), T("The length of a bar equals its number.", true), C("The last step:", ["draw the bars", "write the title", "draw the axes", "choose a scale"]), T("The title shows what the data is about.", true)
      ]},
      { name: "Choose a scale", questions: [SC([2, 5, 7], 1), SC([4, 8, 12, 16], 2), SC([15, 25, 40], 5), SC([30, 60, 90], 10), SC([3, 6, 4], 1), SC([10, 14, 18], 2), SC([20, 35, 45], 5), SC([50, 70, 100], 10), SC([1, 3, 2], 1), SC([200, 500, 700], 100)] },
      { name: "Bar length", questions: [LINE(6, 2), LINE(15, 5), LINE(40, 10), LINE(8, 1), LINE(12, 2), LINE(25, 5), LINE(70, 10), LINE(18, 2), LINE(35, 5), LINE(90, 10)] },
      { name: "Read the bars", questions: [
        M("'Cats' stops at line 4, scale counts by 2. Cats:", 8, [4, 6]), M("'Dogs' at line 3, scale by 5. Dogs:", 15, [3, 8]), M("'Birds' at line 6, scale by 1. Birds:", 6, [7, 5]), M("'Fish' at line 5, scale by 10. Fish:", 50, [5, 15]),
        M("'Rabbits' at line 7, scale by 2. Rabbits:", 14, [7, 9]), M("'Horses' at line 2, scale by 5. Horses:", 10, [2, 7]), M("'Ducks' at line 9, scale by 1. Ducks:", 9, [10, 8]), M("'Deer' at line 8, scale by 10. Deer:", 80, [8, 18]),
        M("'Monkeys' at line 1, scale by 5. Monkeys:", 5, [1, 6]), M("'Elephants' at line 0. Elephants:", 0, [1, 10])
      ]},
      { name: "Right or wrong?", questions: [T("Ahmed drew bars with different widths. That's right.", false), T("Mona wrote a title. That's right.", true), T("Ali started the scale at 5. That's right.", false), T("Karim made equal spaces between scale lines. That's right.", true), T("Sara left spaces between bars. That's good.", true), T("Hassan put numbers on the horizontal axis and categories on the vertical one. That's the usual way.", false), T("To show 100, 200, 300 we count by 1.", false), T("To show 2, 4, 6 we can count by 2.", true), T("We can color bars to make them nicer.", true), T("A title is not important.", false)] },
      { name: "Plan a graph", questions: [
        C("Reading 12, drawing 8, sport 16. Tallest bar:", ["sport", "reading", "drawing", "equal"]), C("…Best scale:", ["counts by 2", "counts by 10", "counts by 100", "counts by 50"]), M("…Reading stops at line (scale 2):", 6, [12, 4]),
        M("…Drawing stops at line:", 4, [8, 6]), M("…Sport stops at line:", 8, [16, 6]), C("…A good title:", ["Our class's favorite activities", "Temperatures", "Tree heights", "Number of cars"]),
        M("…Total pupils:", 36, [34, 38]), M("…Tallest − shortest:", 8, [24, 4]), M("…If 4 more choose drawing, drawing becomes:", 12, [8, 4]), T("…Then drawing equals reading.", true)
      ]},
      { name: "Word problems", questions: [
        M("Books: week 1: 20, week 2: 35, week 3: 25. Total:", 80, [70, 90]), C("…Best scale for the books data:", ["counts by 5", "counts by 1", "counts by 100", "counts by 50"]), M("…Week 2 stops at line:", 7, [35, 5]),
        M("…Week 2 − week 1:", 15, [55, 10]), M("Temperatures: Sat 30, Sun 25, Mon 35. Highest:", 35, [30, 25]), M("…Highest − lowest:", 10, [60, 5]),
        M("Visitors: Jan 400, Feb 600. Scale by 100. Feb stops at line:", 6, [600, 4]), M("…Total visitors:", 1000, [200, 900]), M("Goals: Ali 6, Omar 9, Hassan 3. Scale by 3. Omar stops at line:", 3, [9, 2]), M("…Hassan stops at line:", 1, [3, 2])
      ]},
      { name: "Find the mistake", questions: [
        C("Ali drew a bar for 7 up to line 7 with a scale of 2. The mistake:", ["It should stop between lines 3 and 4", "No mistake", "It should reach line 14", "The scale should start at 7"]),
        C("Mona wrote the scale 0, 5, 10, 20. The mistake:", ["unequal spaces (should be 15)", "no mistake", "should start at 1", "should end at 100"]),
        C("Karim drew two different lengths for the same number. The mistake:", ["equal numbers need equal bars", "no mistake", "the first should be taller", "don't draw them"]),
        C("Sara forgot the category names. What is missing?", ["labels on the horizontal axis", "the scale", "the title", "colors"]), T("Drawing bar graphs needs care.", true), T("Each bar must match the table.", true),
        LINE(16, 2), LINE(45, 5), LINE(60, 10), LINE(5, 1)
      ]},
      { name: "Choose the graph", questions: [
        C("Data A = 4, B = 8. Which is true about the graph?", ["B is twice as tall as A", "A is taller", "they are equal", "B is half of A"]), C("Data A = 10, B = 10, C = 5. Which is true?", ["A and B are equal and C is half of each", "C is tallest", "all equal", "A is double B"]),
        C("Data A = 6, B = 3, C = 9. From tallest:", ["C, A, B", "A, B, C", "B, A, C", "C, B, A"]), C("Data 15, 20, 25. The tallest bar shows:", ["25", "15", "20", "60"]),
        C("Scale by 5 and tallest bar 25. Lines needed above 0 at least:", ["5", "25", "4", "6"]), C("Scale by 2 and tallest bar 12. Lines needed:", ["6", "12", "5", "7"]), C("Scale by 10 and tallest bar 80. Lines needed:", ["8", "80", "10", "7"]),
        T("If all bars are equal, all categories have the same number.", true), T("A bar of zero is left empty.", true), T("Choose a scale that lets all numbers fit.", true)
      ]},
      { name: "Challenge", questions: [
        M("4 bars total 40; three are 8, 12 and 10. The fourth:", 10, [30, 12]), M("Bar A is double bar B; B = 7. A =", 14, [9, 5]), M("Bar C is 5 less than D; D = 20. C =", 15, [25, 4]),
        C("Best scale for 7, 14, 21, 28:", ["counts by 7", "counts by 100", "counts by 50", "counts by 3"]), C("Best scale for 3, 6, 9, 12:", ["counts by 3", "counts by 10", "counts by 100", "counts by 50"]),
        M("Scale by 4; bar at line 5. Value:", 20, [9, 5]), M("Scale by 3; a bar of 18 stops at line:", 6, [18, 3]), M("Scale by 25; bar at line 4. Value:", 100, [29, 75]),
        T("A scale can count by 3 or 4 if it fits the data.", true), T("Bar graphs help us show data clearly.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-6-4", lang: "en", title: "Organizing Data in Tables",
    intro: "A table with rows and columns organizes lots of data clearly. Let's read tables with more than one column and find totals. 🗂️",
    sections: [
      { icon: "🗂️", h: "Rows and columns", html: `<p>Grade 3 pupils:</p>${ctbl}<p>Find a cell where a row meets a column: girls in 3B = 20.</p>` },
      { icon: "➕", h: "Totals", html: `<p>Row total: 3A = 18 + 16 = 34. Column total: boys = 18 + 15 + 17 = 50.</p><div class="tip">💡 Check: the row totals and the column totals both add up to 100.</div>` }
    ],
    terms: [{ t: "row", d: "goes across." }, { t: "column", d: "goes up and down." }, { t: "total", d: "the sum of a row or column." }],
    levels: [
      { name: "Concepts", questions: [
        C("Cells going across form a:", ["row", "column", "title", "scale"]), C("Cells going up and down form a:", ["column", "row", "title", "line"]), C("To find a row total:", ["add the row's numbers", "subtract them", "multiply them", "take the biggest"]),
        T("We read a cell where a row meets a column.", true), T("Tables make data harder to read.", false), T("Row totals and column totals give the same grand total.", true),
        C("Every table should have:", ["a title and headings", "colors only", "pictures", "big numbers"]), T("A table can have more than one number column.", true), T("The last row can be for totals.", true), T("Columns don't need headings.", false)
      ]},
      { name: "Read the table", questions: [M("(Table) Boys in 3A:", 18, [16, 15]), M("(Table) Girls in 3A:", 16, [18, 14]), M("(Table) Boys in 3B:", 15, [20, 17]), M("(Table) Girls in 3B:", 20, [15, 16]), M("(Table) Boys in 3C:", 17, [14, 18]), M("(Table) Girls in 3C:", 14, [17, 16]), M("(Table) Total of 3A:", 34, [35, 31]), M("(Table) Total of 3B:", 35, [34, 31]), M("(Table) Total of 3C:", 31, [34, 35]), M("(Table) All grade 3 pupils:", 100, [50, 90])] },
      { name: "Compare", questions: [
        C("(Table) The biggest class:", ["3B", "3A", "3C", "equal"]), C("(Table) The smallest class:", ["3C", "3A", "3B", "equal"]), C("(Table) A class with more girls than boys:", ["3B", "3A", "3C", "none"]),
        M("(Table) Boys − girls in 3A:", 2, [34, 3]), M("(Table) Girls − boys in 3B:", 5, [35, 4]), M("(Table) Boys − girls in 3C:", 3, [31, 2]), M("(Table) Total girls:", 50, [100, 48]), M("(Table) Total boys:", 50, [100, 52]),
        M("(Table) Biggest − smallest class:", 4, [66, 3]), T("(Table) Boys = girls in total.", true)
      ]},
      { name: "Complete the table", questions: [M("Boys 12, girls 9. Total:", 21, [3, 20]), M("Boys ?, girls 14, total 30. Boys:", 16, [44, 14]), M("Boys 20, girls ?, total 35. Girls:", 15, [55, 20]), M("8 + 7 + 10 = ?", 25, [24, 15]), M("Column total 40: 12, ?, 15. Missing:", 13, [27, 67]), M("Row total 50: 25 and ?. Missing:", 25, [75, 20]), M("Sales: pens 30, notebooks 25, erasers 15. Total:", 70, [55, 60]), M("…Pens − erasers:", 15, [45, 10]), M("Morning 45, evening 38. Total:", 83, [7, 73]), M("…Difference:", 7, [83, 17])] },
      { name: "Library table", questions: [
        M("Stories: boys 25, girls 30. Science: boys 20, girls 15. Total stories:", 55, [45, 50]), M("…Total science:", 35, [55, 40]), M("…Total for boys:", 45, [55, 50]), M("…Total for girls:", 45, [55, 35]), M("…All books:", 90, [80, 100]),
        C("…The most borrowed type:", ["stories", "science", "equal", "can't tell"]), M("…Stories − science:", 20, [90, 15]), C("…Who borrowed more stories?", ["girls", "boys", "equal", "can't tell"]), C("…Who borrowed more science books?", ["boys", "girls", "equal", "can't tell"]),
        T("…Boys and girls borrowed the same number of books.", true)
      ]},
      { name: "Word problems", questions: [
        M("Bus 1 has 42 pupils and bus 2 has 38. Total:", 80, [4, 70]), M("A farm: 15 cows, 28 sheep, 12 goats. Total:", 55, [43, 50]), M("…How many more sheep than cows and goats together?", 1, [27, 13]),
        M("Ali's marks: Arabic 45, math 48, science 42. Total:", 135, [125, 145]), M("…Highest − lowest:", 6, [90, 3]), M("Weather: sunny 18, rainy 5, cloudy 7. Days in the month:", 30, [23, 25]),
        M("…Days that were not sunny:", 12, [18, 5]), M("Sales: week 1: 120, week 2: 150, week 3: 130. Total:", 400, [300, 380]), M("…Week 2 − week 1:", 30, [270, 20]), M("…Week 3 − week 1:", 10, [250, 20])
      ]},
      { name: "True or false", questions: [T("(Table) Girls in 3B = 20.", true), T("(Table) Boys in 3C = 14.", false), T("(Table) 3A total = 34.", true), T("(Table) 3C is the biggest class.", false), T("(Table) Total boys = 50.", true), T("(Table) 3A has more girls than boys.", false), T("(Table) 3B = 15 + 20.", true), T("(Table) Grade 3 has 100 pupils.", true), T("(Table) Girls in 3C = 16.", false), T("(Table) 34 + 35 + 31 = 100.", true)] },
      { name: "Tally to table", questions: [M("Boys' apples 𝍸 𝍸 ||:", 12, [10, 7]), M("Girls' apples 𝍸 |||:", 8, [3, 13]), M("…Total apples:", 20, [19, 4]), M("Boys' bananas 𝍸 𝍸 𝍸:", 15, [3, 10]), M("Girls' bananas 𝍸 𝍸 |:", 11, [10, 12]), M("…Total bananas:", 26, [25, 4]), M("…Boys' total:", 27, [26, 20]), M("…Girls' total:", 19, [20, 18]), M("…Grand total:", 46, [45, 47]), C("…The more popular fruit:", ["bananas", "apples", "equal", "can't tell"])] },
      { name: "Find the mistake", questions: [
        C("Ali wrote the row total 18 + 16 = 24. Correct:", ["34", "24", "32", "2"]), C("Mona wrote the column total 15 + 20 + 14 = 59. Correct:", ["49", "59", "39", "50"]),
        C("Karim said 3A is the biggest class because it has more boys. Correct:", ["3B, because its total is bigger", "3A", "3C", "all equal"]), C("Sara read girls in 3B as 15. The mistake:", ["she read the boys cell; girls = 20", "no mistake", "girls = 16", "girls = 14"]),
        M("23 + 17 + 20 = ?", 60, [50, 70]), M("45 + 55 = ?", 100, [90, 110]), M("36 + 28 + 36 = ?", 100, [90, 110]), T("We must check the addition in tables.", true), T("We read the cell from the correct row and column.", true), T("The grand total can be found in two ways.", true)
      ]},
      { name: "Challenge", questions: [
        M("A table has 3 rows, each totaling 25. Grand total:", 75, [28, 50]), M("Grand total 60 with 2 rows; the first is 35. The second:", 25, [95, 35]), M("Boys in 3 classes: 16, 18, ?. Total 50. Missing:", 16, [34, 18]),
        M("Girls in 3 equal classes total 48. Each class:", 16, [45, 24]), M("A = 12, B is double A, C is half A. Total:", 42, [36, 30]),
        C("The best table for 'favorite colors of boys and girls':", ["columns: color – boys – girls – total", "only one column", "no headings", "pupils' names only"]), M("(Table) Boys 3A + girls 3B = ?", 38, [34, 35]),
        M("(Table) Girls 3A + girls 3C = ?", 30, [34, 31]), M("(Table) 100 − boys in 3A = ?", 82, [84, 18]), T("Organizing data in tables helps us understand and compare.", true)
      ]}
    ]
  });
})();
