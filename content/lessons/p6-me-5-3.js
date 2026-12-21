(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Read the graph or use the rule." });
  const R = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Coordinate plane." });
  const grid = (pts, label) => {
    const X = v => 30 + v * 40, Y = v => 230 - v * 20;
    let g = "";
    for (let i = 0; i <= 10; i++) g += `<path d="M${X(i)} ${Y(0)}V${Y(10)}" stroke="#ddd"/><path d="M${X(0)} ${Y(i)}H${X(10)}" stroke="#ddd"/><text x="${X(i)}" y="248" font-size="11">${i}</text><text x="18" y="${Y(i) + 4}" font-size="11">${i}</text>`;
    const dots = pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="#e5484d"/>`).join("");
    const line = pts.length > 1 ? `<polyline points="${pts.map(p => X(p[0]) + "," + Y(p[1])).join(" ")}" fill="none" stroke="#2f9e44" stroke-width="3"/>` : "";
    return `<div class="diagram"><svg viewBox="0 0 460 260" role="img" aria-label="${label}"><g font-family="Cairo, sans-serif" text-anchor="middle">${g}</g><path d="M${X(0)} ${Y(0)}H${X(10)}M${X(0)} ${Y(0)}V${Y(10)}" stroke="#6f6787" stroke-width="2"/>${line}${dots}</svg></div>`;
  };
  registerLesson({
    id: "p6-me-5-3",
    lang: "en",
    title: "Graph Representation of Dependent and Independent Variables",
    intro: "A picture is worth a thousand numbers! Let's plot ordered pairs from a table on the coordinate plane and read the story a graph tells.",
    sections: [
      {
        icon: "📍", h: "The coordinate plane",
        html: `<ul>
          <li>The <b>x-axis</b> is horizontal; the <b>y-axis</b> is vertical. They meet at the <b>origin (0, 0)</b>.</li>
          <li>An <b>ordered pair (x, y)</b>: move x to the right, then y up. (3, 5) → 3 right, 5 up.</li>
          <li>The <b>independent</b> variable goes on the <b>x-axis</b>; the <b>dependent</b> on the <b>y-axis</b>.</li>
        </ul>`
      },
      {
        icon: "📊", h: "From table to graph",
        html: `<p>Pens and cost: c = 2p → (1, 2), (2, 4), (3, 6), (4, 8). Plot the points: they form a straight line through the origin.</p>` + grid([[0, 0], [1, 2], [2, 4], [3, 6], [4, 8]], "c = 2p") + `
        <div class="tip">💡 A straight line means a <b>constant rate</b>. A line through (0, 0) means a <b>proportional</b> relationship. Steeper line = greater rate.</div>`
      }
    ],
    terms: [
      { t: "x-axis", d: "the horizontal axis (independent variable)." },
      { t: "y-axis", d: "the vertical axis (dependent variable)." },
      { t: "origin", d: "the point (0, 0)." },
      { t: "ordered pair", d: "(x, y): the position of a point." },
      { t: "plot", d: "place a point on the coordinate plane." }
    ],
    levels: [
      { name: "Coordinate plane", questions: [
        R("The horizontal axis is the…", "x-axis", ["y-axis", "origin", "z-axis"]),
        R("The vertical axis is the…", "y-axis", ["x-axis", "origin", "line"]),
        R("The point where the axes meet…", "the origin (0, 0)", ["(1, 1)", "(0, 1)", "(1, 0)"]),
        R("In (3, 5), we first move…", "3 to the right", ["5 to the right", "3 up", "5 up"]),
        R("In (3, 5), the y-coordinate is…", "5", ["3", "8", "15"]),
        R("In (7, 2), the x-coordinate is…", "7", ["2", "9", "5"]),
        R("The independent variable is drawn on the…", "x-axis", ["y-axis", "title", "origin"]),
        R("The dependent variable is drawn on the…", "y-axis", ["x-axis", "title", "origin"]),
        { q: "(2, 4) and (4, 2) are the same point.", t: false, e: "Order matters." },
        { q: "The point (0, 6) lies on the y-axis.", t: true, e: "x = 0." }
      ]},
      { name: "Read points", questions: [
        R("A point is 4 right and 1 up. Ordered pair…", "(4, 1)", ["(1, 4)", "(4, 4)", "(5, 0)"]),
        R("A point is 0 right and 3 up…", "(0, 3)", ["(3, 0)", "(3, 3)", "(0, 0)"]),
        R("A point is 6 right and 0 up…", "(6, 0)", ["(0, 6)", "(6, 6)", "(1, 6)"]),
        R("A point is 2 right and 9 up…", "(2, 9)", ["(9, 2)", "(2, 2)", "(11, 0)"]),
        R("Which point lies on the x-axis?", "(5, 0)", ["(0, 5)", "(5, 5)", "(1, 1)"]),
        R("Which point lies on the y-axis?", "(0, 8)", ["(8, 0)", "(8, 8)", "(2, 3)"]),
        R("Which point is farthest to the right?", "(9, 1)", ["(1, 9)", "(5, 5)", "(8, 8)"]),
        R("Which point is highest?", "(1, 9)", ["(9, 1)", "(5, 5)", "(8, 7)"]),
        M("Distance from (2, 3) to (7, 3)…", 5, [4, 9]),
        M("Distance from (4, 1) to (4, 8)…", 7, [8, 5])
      ]},
      { name: "Table → points", questions: [
        R("c = 2p, p = 3 → point…", "(3, 6)", ["(6, 3)", "(3, 5)", "(2, 3)"]),
        R("y = x + 4, x = 1 → point…", "(1, 5)", ["(5, 1)", "(1, 4)", "(4, 1)"]),
        R("y = 3x, x = 2 → point…", "(2, 6)", ["(6, 2)", "(2, 5)", "(3, 2)"]),
        R("y = 10 − x, x = 4 → point…", "(4, 6)", ["(6, 4)", "(4, 14)", "(10, 4)"]),
        R("d = 60t (hours, km), t = 2 → point…", "(2, 120)", ["(120, 2)", "(2, 62)", "(60, 2)"]),
        R("Which point is on y = 2x + 1?", "(3, 7)", ["(3, 6)", "(7, 3)", "(2, 4)"]),
        R("Which point is on y = x + 2?", "(5, 7)", ["(7, 5)", "(5, 10)", "(2, 2)"]),
        R("Which point is NOT on y = 4x?", "(2, 6)", ["(1, 4)", "(2, 8)", "(0, 0)"]),
        R("Which point is on y = 9 − x?", "(3, 6)", ["(3, 12)", "(6, 6)", "(9, 3)"]),
        { q: "(0, 0) is on the graph of y = 5x.", t: true, e: "5 × 0 = 0." }
      ]},
      { name: "Read the graph", questions: [
        M("On the graph of c = 2p, cost when p = 4…", 8, [6, 2]),
        M("On c = 2p, p when cost is 6…", 3, [12, 4]),
        M("A line passes through (0, 1), (1, 3), (2, 5). y when x = 3…", 7, [6, 9]),
        M("A line passes through (0, 10), (1, 8), (2, 6). y when x = 4…", 2, [4, 0]),
        M("A line passes through (0, 0), (2, 6), (4, 12). y when x = 3…", 9, [6, 12]),
        M("A line passes through (1, 5), (2, 6), (3, 7). y when x = 8…", 12, [13, 40]),
        M("A distance–time graph passes through (2, 100). Speed (km per hour)…", 50, [200, 102]),
        M("A cost graph passes through (5, 75). Cost per item…", 15, [70, 375]),
        M("A savings graph starts at (0, 20) and passes (4, 60). Saving per week…", 10, [15, 40]),
        { q: "On a graph, the y-value tells us the dependent variable's value.", t: true, e: "Rule." }
      ]},
      { name: "Shape of the graph", questions: [
        R("Points (0, 0), (1, 3), (2, 6) form…", "a straight line through the origin", ["a curve", "a horizontal line", "random points"]),
        R("A straight line means…", "a constant rate of change", ["no relationship", "a changing rate", "y is always 0"]),
        R("A line through (0, 0) shows a … relationship.", "proportional", ["additive only", "no", "decreasing only"]),
        R("A line going down from left to right means y…", "decreases as x increases", ["increases", "stays the same", "is always 0"]),
        R("A horizontal line means y…", "stays the same", ["increases", "decreases", "is undefined"]),
        R("Which line is steeper: y = 2x or y = 5x?", "y = 5x", ["y = 2x", "same", "cannot tell"]),
        R("A line starting at (0, 8) means the starting value is…", "8", ["0", "1", "the rate"]),
        R("The graph of y = x + 3 crosses the y-axis at…", "(0, 3)", ["(3, 0)", "(0, 0)", "(1, 3)"]),
        R("Points (1, 1), (2, 4), (3, 9) form…", "a curve (not a straight line)", ["a straight line", "a horizontal line", "a vertical line"]),
        { q: "A steeper line means a greater rate of change.", t: true, e: "Rule." }
      ]},
      { name: "Match graph & rule", questions: [
        R("A line through (0, 0) and (1, 4)…", "y = 4x", ["y = x + 4", "y = 4", "y = x ÷ 4"]),
        R("A line through (0, 4) and (1, 5)…", "y = x + 4", ["y = 4x", "y = 5x", "y = 4"]),
        R("A line through (0, 6) and (1, 4)…", "y = 6 − 2x", ["y = 6 + 2x", "y = 4x", "y = 2x + 4"]),
        R("A horizontal line through (0, 3)…", "y = 3", ["x = 3", "y = 3x", "y = x + 3"]),
        R("A line through (0, 2) and (2, 8)…", "y = 3x + 2", ["y = 4x", "y = 2x + 2", "y = x + 6"]),
        R("A line through (0, 0) and (3, 6)…", "y = 2x", ["y = 3x", "y = x + 3", "y = 6x"]),
        R("A line through (2, 0) and (3, 1)…", "y = x − 2", ["y = x + 2", "y = 2x", "y = x"]),
        R("A line through (0, 10) and (5, 0)…", "y = 10 − 2x", ["y = 10 − x", "y = 2x + 10", "y = 5x"]),
        R("A line through (0, 1) and (4, 3)…", "y = 0.5x + 1", ["y = 2x + 1", "y = x + 1", "y = 3x"]),
        { q: "The rule y = 7 has a horizontal graph.", t: true, e: "Constant." }
      ]},
      { name: "Real world graphs", questions: [
        { q: "A taxi graph starts at (0, 8). The 8 means…", o: ["the starting fee", "the price per km", "8 km free", "nothing"], e: "Starting value." },
        { q: "A candle graph goes down. It means…", o: ["the candle gets shorter over time", "the candle grows", "time goes back", "nothing changes"], e: "Decreasing." },
        { q: "A savings graph is flat for 2 weeks. It means…", o: ["no money was saved those weeks", "savings doubled", "money was lost", "an error"], e: "Constant." },
        M("A walking graph passes (0, 0) and (3, 15) (hours, km). Speed…", 5, [15, 3]),
        M("…distance after 5 hours…", 25, [20, 15]),
        M("A phone battery graph: (0, 100) and (5, 60). Loss per hour (%)…", 8, [40, 12]),
        M("…battery after 10 hours…", 20, [40, 0]),
        { q: "Two runners: A's line is steeper than B's. Who is faster?", o: ["A", "B", "same", "cannot tell"], e: "Steeper." },
        { q: "On a cost graph, x = number of items and y = …", o: ["total cost", "items", "time", "speed"], e: "Dependent." },
        { q: "A graph of temperature over a day can go up and down.", t: true, e: "Real data." }
      ]},
      { name: "Plotting skills", questions: [
        R("To plot (5, 2), start at the origin and…", "go 5 right, then 2 up", ["go 5 up, then 2 right", "go 2 right, then 5 up", "go 7 right"]),
        R("To plot (0, 7), you…", "go 0 right and 7 up", ["go 7 right", "go 7 down", "stay at origin"]),
        R("The points of y = x + 1 for x = 0, 1, 2 are…", "(0, 1), (1, 2), (2, 3)", ["(1, 0), (2, 1), (3, 2)", "(0, 0), (1, 1), (2, 2)", "(1, 1), (2, 2), (3, 3)"]),
        R("The points of y = 2x for x = 1, 2, 3 are…", "(1, 2), (2, 4), (3, 6)", ["(2, 1), (4, 2), (6, 3)", "(1, 3), (2, 4), (3, 5)", "(1, 1), (2, 2), (3, 3)"]),
        R("After plotting points from a rule, we connect them with…", "a line (if the rule has a constant rate)", ["nothing ever", "circles", "arrows only"]),
        R("Label the axes with…", "the names of the variables", ["random numbers", "colours", "nothing"]),
        R("The scale on an axis should be…", "equal steps", ["random steps", "only odd numbers", "only 10s"]),
        R("A graph needs a…", "title", ["song", "signature", "date only"]),
        { q: "We can plot points with a coordinate of 0.", t: true, e: "e.g. (0, 3)." },
        { q: "The x-coordinate is written second.", t: false, e: "First." }
      ]},
      { name: "True or false", questions: [
        { q: "The origin is (0, 0).", t: true, e: "Definition." },
        { q: "(4, 0) lies on the y-axis.", t: false, e: "x-axis." },
        { q: "A proportional graph passes through the origin.", t: true, e: "Rule." },
        { q: "The graph of y = x + 2 passes through the origin.", t: false, e: "(0, 2)." },
        { q: "A decreasing line has a negative rate.", t: true, e: "Rule." },
        { q: "(3, 6) is on the graph of y = 2x.", t: true, e: "2 × 3." },
        { q: "(6, 3) is on the graph of y = 2x.", t: false, e: "2 × 6 = 12." },
        { q: "The dependent variable is shown on the vertical axis.", t: true, e: "y-axis." },
        { q: "A horizontal graph means the rate is zero.", t: true, e: "No change." },
        { q: "Graphs cannot show real-world situations.", t: false, e: "They can." }
      ]},
      { name: "Challenge", questions: [
        M("A line passes through (1, 7) and (3, 13). Rate of change…", 3, [6, 2]),
        M("…its y-intercept (y when x = 0)…", 4, [7, 1]),
        M("A line passes through (0, 3) and has rate 2. y when x = 6…", 15, [12, 9]),
        M("Area of the rectangle with corners (0, 0), (5, 0), (5, 4), (0, 4)…", 20, [18, 9]),
        M("Perimeter of the same rectangle…", 18, [20, 9]),
        R("The midpoint of (2, 4) and (6, 4)…", "(4, 4)", ["(8, 8)", "(4, 0)", "(3, 4)"]),
        R("A square has corners (1, 1), (4, 1), (4, 4) and…", "(1, 4)", ["(4, 7)", "(0, 4)", "(1, 3)"]),
        R("Which rule's graph is steepest?", "y = 6x", ["y = 2x + 10", "y = x + 50", "y = 3x"]),
        R("Two lines y = 2x and y = x + 3 meet at…", "(3, 6)", ["(2, 4)", "(1, 4)", "(6, 3)"]),
        { q: "Best summary of the lesson…", o: ["Plot (x, y) pairs from a table with x on the horizontal axis; straight lines show constant rates, through the origin means proportional", "y goes on the horizontal axis", "Graphs are always curves", "(3, 5) means 3 up, 5 right"], e: "Summary." }
      ]}
    ]
  });
})();
