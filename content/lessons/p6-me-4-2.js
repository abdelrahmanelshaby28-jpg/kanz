(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const SOL = (expr, ans, wrongs, e) => ({ q: `Solve: ${expr}`, o: [ans].concat(wrongs), e: e || "Use inverse operations, keep the sign." });
  registerLesson({
    id: "p6-me-4-2",
    lang: "en",
    title: "Exploring and Solving Inequalities",
    intro: "«You must be at least 12 years old», «Speed limit: 60 km/h»… These are inequalities! They have many solutions, and we show them on a number line.",
    sections: [
      {
        icon: "↔️", h: "Inequality symbols",
        html: `<div class="table-wrap"><table>
          <tr><th>Symbol</th><th>Meaning</th><th>Words</th></tr>
          <tr><td>&gt;</td><td>greater than</td><td>more than</td></tr>
          <tr><td>&lt;</td><td>less than</td><td>fewer than</td></tr>
          <tr><td>≥</td><td>greater than or equal to</td><td>at least, no less than, minimum</td></tr>
          <tr><td>≤</td><td>less than or equal to</td><td>at most, no more than, maximum</td></tr>
        </table></div>
        <p>«At least 12 years old» → a ≥ 12. «Speed at most 60» → s ≤ 60.</p>`
      },
      {
        icon: "📍", h: "Solutions and graphs",
        html: `<p>An inequality like x &gt; 3 has <b>many solutions</b>: 3.5, 4, 10, 100…</p>
        <ul>
          <li><b>Open circle ○</b> for &gt; or &lt; (the number is NOT included).</li>
          <li><b>Closed circle ●</b> for ≥ or ≤ (the number IS included).</li>
          <li>Arrow to the <b>right</b> for greater, to the <b>left</b> for less.</li>
        </ul>`
      },
      {
        icon: "🛠️", h: "Solving one-step inequalities",
        html: `<p>Solve like equations, using inverse operations: x + 4 &gt; 9 → x &gt; 5 • 3x ≤ 12 → x ≤ 4 • x − 2 ≥ 6 → x ≥ 8 • x ÷ 2 &lt; 5 → x &lt; 10.</p>
        <div class="tip">💡 Check with a test value: x = 6 in x + 4 &gt; 9 → 10 &gt; 9 ✔.</div>`
      }
    ],
    terms: [
      { t: "inequality", d: "a statement using >, <, ≥ or ≤." },
      { t: "at least", d: "≥ (minimum)." },
      { t: "at most", d: "≤ (maximum)." },
      { t: "open circle", d: "the endpoint is not included (> or <)." },
      { t: "closed circle", d: "the endpoint is included (≥ or ≤)." }
    ],
    levels: [
      { name: "Symbols", questions: [
        { q: "«at least» is written…", o: ["≥", "≤", ">", "<"], e: "Minimum." },
        { q: "«at most» is written…", o: ["≤", "≥", "<", ">"], e: "Maximum." },
        { q: "«more than» is written…", o: [">", "≥", "<", "≤"], e: "Strict." },
        { q: "«less than» is written…", o: ["<", "≤", ">", "≥"], e: "Strict." },
        { q: "«no more than» is written…", o: ["≤", "≥", "<", ">"], e: "Maximum." },
        { q: "«no less than» is written…", o: ["≥", "≤", ">", "<"], e: "Minimum." },
        { q: "The symbol ≥ means…", o: ["greater than or equal to", "less than or equal to", "greater than", "not equal"], e: "Meaning." },
        { q: "The symbol ≤ means…", o: ["less than or equal to", "greater than or equal to", "less than", "equal"], e: "Meaning." },
        { q: "x > 3 means x can be 3.", t: false, e: "Strictly greater." },
        { q: "x ≥ 3 means x can be 3.", t: true, e: "Includes 3." }
      ]},
      { name: "Words → inequality", questions: [
        { q: "You must be at least 12 years old (a)…", o: ["a ≥ 12", "a > 12", "a ≤ 12", "a < 12"], e: "At least." },
        { q: "Speed limit 60 km/h (s)…", o: ["s ≤ 60", "s < 60", "s ≥ 60", "s > 60"], e: "At most." },
        { q: "A lift holds fewer than 8 people (p)…", o: ["p < 8", "p ≤ 8", "p > 8", "p ≥ 8"], e: "Fewer than." },
        { q: "The temperature is above 30 °C (t)…", o: ["t > 30", "t ≥ 30", "t < 30", "t ≤ 30"], e: "Above." },
        { q: "You need more than 50 points to win (n)…", o: ["n > 50", "n ≥ 50", "n < 50", "n ≤ 50"], e: "More than." },
        { q: "A bag can hold a maximum of 10 kg (w)…", o: ["w ≤ 10", "w < 10", "w ≥ 10", "w > 10"], e: "Maximum." },
        { q: "The minimum score to pass is 50 (s)…", o: ["s ≥ 50", "s > 50", "s ≤ 50", "s < 50"], e: "Minimum." },
        { q: "Children under 5 travel free (c)…", o: ["c < 5", "c ≤ 5", "c > 5", "c ≥ 5"], e: "Under." },
        { q: "Spend no more than 100 pounds (m)…", o: ["m ≤ 100", "m < 100", "m ≥ 100", "m > 100"], e: "No more than." },
        { q: "A number is greater than −2 (x)…", o: ["x > −2", "x < −2", "x ≥ −2", "x ≤ −2"], e: "Greater than." }
      ]},
      { name: "Is it a solution?", questions: [
        { q: "Is 4 a solution of x > 3?", t: true, e: "4 > 3." },
        { q: "Is 3 a solution of x > 3?", t: false, e: "Not strictly greater." },
        { q: "Is 3 a solution of x ≥ 3?", t: true, e: "Included." },
        { q: "Is −1 a solution of x < 0?", t: true, e: "−1 < 0." },
        { q: "Is 10 a solution of x ≤ 9?", t: false, e: "10 > 9." },
        { q: "Is 2.5 a solution of x > 2?", t: true, e: "2.5 > 2." },
        { q: "Is −5 a solution of x > −4?", t: false, e: "−5 < −4." },
        { q: "Which is a solution of x < 7?", o: ["6.9", "7", "7.1", "10"], e: "Less than 7." },
        { q: "Which is NOT a solution of x ≥ 2?", o: ["1.9", "2", "3", "100"], e: "Less than 2." },
        { q: "How many solutions does x > 5 have?", o: ["infinitely many", "one", "five", "none"], e: "All numbers > 5." }
      ]},
      { name: "Graphs", questions: [
        { q: "For x > 3 we draw at 3…", o: ["an open circle, arrow right", "a closed circle, arrow right", "an open circle, arrow left", "a closed circle, arrow left"], e: "Strict, greater." },
        { q: "For x ≤ −1 we draw at −1…", o: ["a closed circle, arrow left", "an open circle, arrow left", "a closed circle, arrow right", "an open circle, arrow right"], e: "Included, less." },
        { q: "For x ≥ 0 we draw at 0…", o: ["a closed circle, arrow right", "an open circle, arrow right", "a closed circle, arrow left", "an open circle, arrow left"], e: "Included, greater." },
        { q: "For x < 5 we draw at 5…", o: ["an open circle, arrow left", "a closed circle, arrow left", "an open circle, arrow right", "a closed circle, arrow right"], e: "Strict, less." },
        { q: "A graph: closed circle at 4, arrow right. Inequality…", o: ["x ≥ 4", "x > 4", "x ≤ 4", "x < 4"], e: "Read the graph." },
        { q: "A graph: open circle at −2, arrow left. Inequality…", o: ["x < −2", "x ≤ −2", "x > −2", "x ≥ −2"], e: "Read the graph." },
        { q: "A graph: open circle at 0, arrow right. Inequality…", o: ["x > 0", "x ≥ 0", "x < 0", "x ≤ 0"], e: "Read the graph." },
        { q: "A graph: closed circle at 10, arrow left. Inequality…", o: ["x ≤ 10", "x < 10", "x ≥ 10", "x > 10"], e: "Read the graph." },
        { q: "An open circle means the number is…", o: ["not included", "included", "zero", "negative"], e: "Rule." },
        { q: "A closed circle is used with ≥ and ≤.", t: true, e: "Rule." }
      ]},
      { name: "Solve 1", questions: [
        SOL("x + 4 > 9", "x > 5", ["x > 13", "x < 5", "x = 5"]),
        SOL("x − 2 ≥ 6", "x ≥ 8", ["x ≥ 4", "x ≤ 8", "x > 8"]),
        SOL("3x ≤ 12", "x ≤ 4", ["x ≤ 36", "x ≥ 4", "x ≤ 9"]),
        SOL("x ÷ 2 < 5", "x < 10", ["x < 2.5", "x > 10", "x < 7"]),
        SOL("x + 7 ≤ 10", "x ≤ 3", ["x ≤ 17", "x ≥ 3", "x < 3"]),
        SOL("5x > 30", "x > 6", ["x > 150", "x > 25", "x < 6"]),
        SOL("x − 9 < 1", "x < 10", ["x < −8", "x > 10", "x ≤ 10"]),
        SOL("x ÷ 3 ≥ 4", "x ≥ 12", ["x ≥ 4/3", "x ≥ 7", "x ≤ 12"]),
        SOL("4x ≥ 2", "x ≥ 0.5", ["x ≥ 8", "x ≥ 2", "x ≤ 0.5"]),
        SOL("x + 1.5 > 4", "x > 2.5", ["x > 5.5", "x < 2.5", "x > 4"])
      ]},
      { name: "Solve 2", questions: [
        SOL("x + 10 ≥ 7", "x ≥ −3", ["x ≥ 17", "x ≥ 3", "x ≤ −3"]),
        SOL("x − 5 > −2", "x > 3", ["x > −7", "x < 3", "x > −3"]),
        SOL("6x < 36", "x < 6", ["x < 30", "x > 6", "x < 216"]),
        SOL("x ÷ 5 ≤ 2", "x ≤ 10", ["x ≤ 0.4", "x ≤ 7", "x ≥ 10"]),
        SOL("x + 3 < 3", "x < 0", ["x < 6", "x > 0", "x ≤ 0"]),
        SOL("2x > 9", "x > 4.5", ["x > 18", "x > 7", "x < 4.5"]),
        SOL("x − 1 ≤ 0", "x ≤ 1", ["x ≤ −1", "x ≥ 1", "x < 1"]),
        SOL("10x ≥ 50", "x ≥ 5", ["x ≥ 500", "x ≥ 40", "x ≤ 5"]),
        SOL("x ÷ 4 > 0.5", "x > 2", ["x > 0.125", "x > 4.5", "x < 2"]),
        SOL("x + 20 > 100", "x > 80", ["x > 120", "x < 80", "x ≥ 80"])
      ]},
      { name: "Integer solutions", questions: [
        M("Smallest integer solution of x > 3…", 4, [3, 2]),
        M("Smallest integer solution of x ≥ 3…", 3, [4, 2]),
        M("Greatest integer solution of x < 7…", 6, [7, 8]),
        M("Greatest integer solution of x ≤ 7…", 7, [6, 8]),
        M("Smallest integer solution of x > −2.5…", -2, [-3, 2]),
        M("How many whole numbers solve x < 5? (0, 1, 2…)", 5, [4, 6]),
        M("How many integers solve 2 < x < 7?", 4, [5, 6]),
        M("How many integers solve 2 ≤ x ≤ 7?", 6, [5, 4]),
        M("Greatest integer solution of 3x < 20…", 6, [7, 5]),
        M("Smallest whole number solution of x + 4 > 10…", 7, [6, 14])
      ]},
      { name: "Real world", questions: [
        M("A ride needs height at least 120 cm. Ali is 115 cm. He needs to grow at least … cm.", 5, [235, 15]),
        M("Mona has 50 pounds. Pens cost 8 pounds. Greatest number of pens (8p ≤ 50)…", 6, [7, 42]),
        M("A lift holds at most 600 kg. Each box is 75 kg. Most boxes (75b ≤ 600)…", 8, [9, 525]),
        M("You need more than 70 points. You have 52. Smallest whole number of extra points…", 19, [18, 122]),
        M("A bus has 40 seats. 28 are taken. At most how many more people can sit?", 12, [68, 13]),
        { q: "A phone plan: no more than 300 minutes (m). Inequality…", o: ["m ≤ 300", "m < 300", "m ≥ 300", "m > 300"], e: "No more than." },
        { q: "To pass, a score s must be at least 60. Is 59.5 enough?", o: ["No", "Yes", "Only if rounded", "cannot tell"], e: "59.5 < 60." },
        { q: "A ticket is free for children younger than 6. Is a 6-year-old free?", o: ["No", "Yes", "Only on Fridays", "cannot tell"], e: "Younger than 6 → < 6." },
        { q: "Speed must be at most 80. Is 80 allowed?", o: ["Yes", "No", "Only at night", "cannot tell"], e: "≤ includes 80." },
        { q: "Ali saves 20 pounds a week and needs more than 150. Inequality for weeks w…", o: ["20w > 150", "20w < 150", "w + 20 > 150", "20 + w ≥ 150"], e: "More than." }
      ]},
      { name: "Equations vs inequalities", questions: [
        { q: "An equation usually has … solution(s).", o: ["one", "infinitely many", "no", "two always"], e: "e.g. x + 2 = 5." },
        { q: "An inequality usually has … solutions.", o: ["infinitely many", "one", "no", "exactly two"], e: "e.g. x > 3." },
        { q: "x + 2 = 5 has the solution…", o: ["x = 3", "x > 3", "x < 3", "x ≥ 3"], e: "Equation." },
        { q: "x + 2 > 5 has the solution…", o: ["x > 3", "x = 3", "x < 3", "x ≤ 3"], e: "Inequality." },
        { q: "The symbol in an equation is…", o: ["=", ">", "<", "≥"], e: "Equals." },
        { q: "We solve inequalities using…", o: ["inverse operations, like equations", "guessing only", "adding to one side", "nothing"], e: "Method." },
        { q: "x = 4 satisfies both x + 1 = 5 and x + 1 > 4.", t: true, e: "5 = 5 and 5 > 4." },
        { q: "x = 3 satisfies x + 1 > 4.", t: false, e: "4 is not > 4." },
        { q: "Graphing x = 2 gives one point; graphing x > 2 gives a ray.", t: true, e: "Fact." },
        { q: "Inequalities can describe real limits like age and speed.", t: true, e: "Real world." }
      ]},
      { name: "Challenge", questions: [
        SOL("2x + 1 > 9", "x > 4", ["x > 5", "x > 3", "x < 4"], "Subtract 1, divide by 2."),
        SOL("3x − 4 ≤ 11", "x ≤ 5", ["x ≤ 7/3", "x ≥ 5", "x ≤ 15"], "Add 4, divide by 3."),
        SOL("x ÷ 2 + 3 ≥ 7", "x ≥ 8", ["x ≥ 20", "x ≥ 2", "x ≤ 8"], "Subtract 3, multiply by 2."),
        { q: "Which number is a solution of both x > 2 and x < 5?", o: ["3", "2", "5", "6"], e: "Between." },
        { q: "Which inequality has −3 as a solution?", o: ["x < −2", "x > −2", "x ≥ 0", "x > −3"], e: "−3 < −2." },
        { q: "Which inequality means the same as x ≥ 5?", o: ["5 ≤ x", "x < 5", "5 > x", "x ≤ 5"], e: "Read from the other side." },
        { q: "«x is between 1 and 4, including both» →", o: ["1 ≤ x ≤ 4", "1 < x < 4", "x ≤ 1 or x ≥ 4", "x = 1 or 4"], e: "Including → ≤." },
        M("A number n: n + 5 < 12 and n is a whole number. Largest n…", 6, [7, 17]),
        { q: "If x > 10, then x + 1 > 11.", t: true, e: "Add 1 to both sides." },
        { q: "Best summary of the lesson…", o: ["Inequalities use >, <, ≥, ≤, have many solutions, are graphed with open/closed circles, and are solved with inverse operations", "Inequalities have one solution", "Open circles include the number", "«at least» means <"], e: "Summary." }
      ]}
    ]
  });
})();
