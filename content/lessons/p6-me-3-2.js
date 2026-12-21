(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Substitute and calculate." });
  const W = (words, right, wrongs) => ({ q: words, o: [right].concat(wrongs), e: "Choose the operation from the situation." });
  const EV = (expr, fn, v, s) => M(`Find the value of ${expr} when ${v.map(p => p[0] + " = " + p[1]).join(", ")}`, fn(...v.map(p => p[1])), s);
  registerLesson({
    id: "p6-me-3-2",
    lang: "en",
    title: "Writing Algebraic Expressions",
    intro: "A gym charges 50 pounds to join plus 20 pounds every month. How much for m months? Algebraic expressions let us describe real situations with one short formula!",
    sections: [
      {
        icon: "✍️", h: "From situations to expressions",
        html: `<ol>
          <li>Choose a letter for the unknown (the variable).</li>
          <li>Find the fixed amount (constant) and the amount that changes (rate × variable).</li>
          <li>Write the expression.</li>
        </ol>
        <p><b>Example:</b> 50 pounds to join + 20 pounds per month → <b>50 + 20m</b>. For 6 months: 50 + 20 × 6 = <b>170</b> pounds.</p>`
      },
      {
        icon: "📋", h: "Tables and patterns",
        html: `<div class="table-wrap"><table>
          <tr><th>Number of boxes (b)</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
          <tr><th>Pencils</th><td>12</td><td>24</td><td>36</td><td>48</td></tr>
        </table></div>
        <p>Each box adds 12 → pencils = <b>12b</b>.</p>
        <div class="tip">💡 To check an expression, substitute a value from the table and see if it gives the right answer.</div>`
      }
    ],
    terms: [
      { t: "algebraic expression", d: "an expression with at least one variable." },
      { t: "substitute", d: "replace the variable with a number." },
      { t: "evaluate", d: "find the value of an expression." },
      { t: "rate", d: "how much something changes for each unit." },
      { t: "pattern", d: "a rule that repeats in a table or sequence." }
    ],
    levels: [
      { name: "Situations 1", questions: [
        W("A gym: 50 pounds to join + 20 pounds per month (m)…", "50 + 20m", ["70m", "20 + 50m", "50m + 20m"]),
        W("Each ticket costs 15 pounds. Cost of t tickets…", "15t", ["t + 15", "15 − t", "t ÷ 15"]),
        W("Hana is 4 years younger than her sister (s years)…", "s − 4", ["4 − s", "s + 4", "4s"]),
        W("A car travels 60 km every hour. Distance in h hours…", "60h", ["60 + h", "h ÷ 60", "60 − h"]),
        W("30 students are put into g equal groups. Students per group…", "30 ÷ g", ["g ÷ 30", "30g", "30 − g"]),
        W("A plant is 8 cm tall and grows 2 cm each week (w)…", "8 + 2w", ["10w", "2 + 8w", "8w + 2w"]),
        W("Omar had 100 pounds and spends 5 pounds a day (d)…", "100 − 5d", ["5d − 100", "100 + 5d", "95d"]),
        W("The price of a shirt (p) after a 10-pound discount…", "p − 10", ["10 − p", "10p", "p + 10"]),
        W("Total legs of c cats…", "4c", ["c + 4", "c ÷ 4", "2c"]),
        W("A phone plan: 25 pounds plus 0.5 pound per minute (n)…", "25 + 0.5n", ["25.5n", "0.5 + 25n", "25n + 0.5"])
      ]},
      { name: "Situations 2", questions: [
        W("Perimeter of a rectangle with length l and width w…", "2l + 2w", ["lw", "l + w", "2lw"]),
        W("Area of a square with side a…", "a²", ["4a", "2a", "a + 4"]),
        W("Ali has x books and Omar has twice as many. Omar has…", "2x", ["x + 2", "x²", "x ÷ 2"]),
        W("The total of x books (Ali) and 2x books (Omar)…", "3x", ["2x²", "x + 2", "2x + 2"]),
        W("Average of a and b…", "(a + b) ÷ 2", ["a + b ÷ 2", "2(a + b)", "ab ÷ 2"]),
        W("A baker makes 40 loaves a day. In d days…", "40d", ["40 + d", "d − 40", "40 ÷ d"]),
        W("Cost of n notebooks at 6 pounds and a pen at 3 pounds…", "6n + 3", ["9n", "6 + 3n", "6(n + 3)"]),
        W("A rope of 50 m; k pieces of 4 m are cut off. Remaining…", "50 − 4k", ["4k − 50", "46k", "50 − k"]),
        W("Temperature t rises 5 degrees, then falls 2…", "t + 3", ["t + 7", "t − 3", "3t"]),
        W("Three consecutive whole numbers starting at n — their sum…", "3n + 3", ["3n", "n + 3", "3n + 1"])
      ]},
      { name: "Evaluate 1", questions: [
        EV("50 + 20m", m => 50 + 20 * m, [["m", 6]], [70 * 6]),
        EV("15t", t => 15 * t, [["t", 4]], [19]),
        EV("8 + 2w", w => 8 + 2 * w, [["w", 5]], [50]),
        EV("100 − 5d", d => 100 - 5 * d, [["d", 7]], [65]),
        EV("30 ÷ g", g => 30 / g, [["g", 6]], [24]),
        EV("25 + 0.5n", n => 25 + 0.5 * n, [["n", 40]], [1020]),
        EV("2l + 2w", (l, w) => 2 * l + 2 * w, [["l", 7], ["w", 3]], [21, 10]),
        EV("a²", a => a * a, [["a", 9]], [18]),
        EV("(a + b) ÷ 2", (a, b) => (a + b) / 2, [["a", 12], ["b", 18]], [21, 15]),
        EV("6n + 3", n => 6 * n + 3, [["n", 5]], [45])
      ]},
      { name: "Evaluate 2", questions: [
        EV("3x + 4", x => 3 * x + 4, [["x", 2]], [14]),
        EV("5y − 7", y => 5 * y - 7, [["y", 3]], [22]),
        EV("x ÷ 4 + 1", x => x / 4 + 1, [["x", 20]], [6, 4]),
        EV("2(x + 5)", x => 2 * (x + 5), [["x", 4]], [13]),
        EV("10 − 2k", k => 10 - 2 * k, [["k", 3]], [24]),
        EV("x² + 1", x => x * x + 1, [["x", 4]], [9, 16]),
        EV("4a + b", (a, b) => 4 * a + b, [["a", 3], ["b", 5]], [32]),
        EV("2m − n", (m, n) => 2 * m - n, [["m", 6], ["n", 4]], [20]),
        EV("xy + 2", (x, y) => x * y + 2, [["x", 3], ["y", 7]], [12]),
        EV("(p + q) × 3", (p, q) => (p + q) * 3, [["p", 2], ["q", 8]], [26])
      ]},
      { name: "Tables", questions: [
        { q: "Boxes b: 1, 2, 3, 4 → pencils: 12, 24, 36, 48. Expression…", o: ["12b", "b + 12", "12 + b", "b + 11"], e: "×12." },
        { q: "x: 1, 2, 3 → y: 5, 7, 9. Expression for y…", o: ["2x + 3", "x + 4", "3x + 2", "5x"], e: "+2 each time." },
        { q: "n: 0, 1, 2, 3 → 10, 13, 16, 19. Expression…", o: ["10 + 3n", "3n", "10n", "n + 13"], e: "Start 10, +3." },
        { q: "Hours h: 1, 2, 3 → cost: 25, 45, 65. Expression…", o: ["20h + 5", "25h", "h + 24", "5h + 20"], e: "+20 each hour, start 5." },
        M("Pattern 12b: value when b = 7…", 84, [19, 72]),
        M("Pattern 2x + 3: value when x = 10…", 23, [25, 50]),
        M("Pattern 10 + 3n: value when n = 8…", 34, [104, 21]),
        M("Pattern 20h + 5: value when h = 5…", 105, [125, 30]),
        { q: "In a table, if y always adds 4 when x adds 1, the coefficient of x is…", o: ["4", "1", "0", "x"], e: "Rate." },
        { q: "To check an expression, substitute a value from the table.", t: true, e: "Tip." }
      ]},
      { name: "Which expression?", questions: [
        { q: "Which situation matches 3x + 10?", o: ["10 pounds plus 3 pounds per item", "3 pounds plus 10 pounds per item", "x shared by 3", "3 less than 10x"], e: "Constant 10." },
        { q: "Which situation matches 40 − 2n?", o: ["40 pencils, 2 given each day for n days", "40 times 2n", "2 pencils plus 40 per day", "n shared by 40"], e: "Decreasing." },
        { q: "Which situation matches n ÷ 5?", o: ["n sweets shared among 5 friends", "5 sweets shared among n friends", "5 more than n", "5 times n"], e: "Quotient." },
        { q: "Which situation matches 7d?", o: ["7 hours of reading each day for d days", "7 days plus d", "d less than 7", "d shared by 7"], e: "Product." },
        { q: "Which situation matches y + 12?", o: ["12 years older than y", "12 years younger than y", "12 times y", "y divided by 12"], e: "Sum." },
        { q: "Which expression gives the number of wheels on b bikes?", o: ["2b", "b + 2", "b ÷ 2", "4b"], e: "2 per bike." },
        { q: "Which expression gives minutes in h hours?", o: ["60h", "h + 60", "h ÷ 60", "24h"], e: "60 per hour." },
        { q: "Which expression gives days in w weeks?", o: ["7w", "w + 7", "w ÷ 7", "30w"], e: "7 per week." },
        { q: "Which expression gives cm in m metres?", o: ["100m", "m + 100", "m ÷ 100", "10m"], e: "100 per metre." },
        { q: "Which expression gives the change from 50 pounds after buying x?", o: ["50 − x", "x − 50", "50x", "50 + x"], e: "Difference." }
      ]},
      { name: "Real world", questions: [
        M("A gym: 50 + 20m. Cost for 1 year (12 months)…", 290, [240, 70]),
        M("A taxi: 12 + 4k. Cost for 9 km…", 48, [36, 144]),
        M("A plant: 8 + 2w. Height after 10 weeks (cm)…", 28, [20, 100]),
        M("Omar: 100 − 5d. Money left after 12 days…", 40, [60, 88]),
        M("Phone: 25 + 0.5n. Bill for 100 minutes…", 75, [125, 50]),
        M("Cinema: 15t. Cost of 8 tickets…", 120, [23, 105]),
        M("Rope: 50 − 4k. Remaining after cutting 6 pieces…", 26, [24, 44]),
        M("Wheels: 2b + 4c. Total for 3 bikes and 2 cars…", 14, [10, 18]),
        M("Minutes: 60h. Minutes in 2.5 hours…", 150, [120, 62.5]),
        M("Days: 7w. Days in 9 weeks…", 63, [16, 56])
      ]},
      { name: "True or false", questions: [
        { q: "Cost of x pens at 3 pounds each is 3x.", t: true, e: "Product." },
        { q: "«10 less than y» is 10 − y.", t: false, e: "y − 10." },
        { q: "The value of 2x + 1 when x = 4 is 9.", t: true, e: "8 + 1." },
        { q: "The value of x² when x = 5 is 10.", t: false, e: "25." },
        { q: "Perimeter of a square with side s is 4s.", t: true, e: "4 sides." },
        { q: "In 50 + 20m, 50 is the amount that changes every month.", t: false, e: "20 changes; 50 is fixed." },
        { q: "To evaluate means to find the value.", t: true, e: "Definition." },
        { q: "3(x + 2) = 3x + 2", t: false, e: "3x + 6." },
        { q: "When a = 0, the value of 5a + 7 is 7.", t: true, e: "0 + 7." },
        { q: "The same expression can describe many situations.", t: true, e: "e.g. 2x: bikes' wheels, twice a number." }
      ]},
      { name: "Units & conversions", questions: [
        W("Seconds in m minutes…", "60m", ["m + 60", "m ÷ 60", "24m"]),
        W("Grams in k kilograms…", "1000k", ["k + 1000", "k ÷ 1000", "100k"]),
        W("Months in y years…", "12y", ["y + 12", "y ÷ 12", "365y"]),
        W("Hours in d days…", "24d", ["d + 24", "60d", "d ÷ 24"]),
        W("Metres in c centimetres…", "c ÷ 100", ["100c", "c + 100", "c − 100"]),
        M("Seconds in 5 minutes…", 300, [65, 12]),
        M("Grams in 3.5 kg…", 3500, [350, 1003.5]),
        M("Months in 4 years…", 48, [16, 40]),
        M("Hours in 3 days…", 72, [27, 180]),
        M("Metres in 450 cm…", 4.5, [45, 4500])
      ]},
      { name: "Challenge", questions: [
        M("If 4x + 3 = 23 when x = ?, find x by trying values.", 5, [6, 20], "4 × 5 + 3."),
        M("Value of 3a − 2b + c when a = 4, b = 1, c = 6…", 16, [12, 20]),
        M("Value of (x + y)² when x = 2, y = 3…", 25, [13, 10]),
        M("Value of x² + y² when x = 2, y = 3…", 13, [25, 10]),
        { q: "For which value of x does 2x + 1 equal 3x − 4?", o: ["5", "4", "3", "1"], e: "11 = 11." },
        { q: "Odd one out (same value when n = 2): 3n, n + 4, 2n + 2, n²", o: ["n²", "3n", "n + 4", "2n + 2"], e: "4; others 6." },
        { q: "A pattern grows 5, 9, 13, 17… The nth term…", o: ["4n + 1", "5n", "n + 4", "4n"], e: "+4, start 5." },
        { q: "Which expression is NOT equal to 2(x + 3)?", o: ["2x + 3", "2x + 6", "x + 3 + x + 3", "6 + 2x"], e: "Distributive." },
        { q: "A shop gives 1 free item for every 4 bought (n bought). Free items…", o: ["n ÷ 4", "4n", "n − 4", "n + 4"], e: "Quotient." },
        { q: "Best summary of the lesson…", o: ["Write expressions from situations using a fixed part and a changing part, then substitute to evaluate", "Expressions can't describe real life", "Always add the numbers", "Variables are always 1"], e: "Summary." }
      ]}
    ]
  });
})();
