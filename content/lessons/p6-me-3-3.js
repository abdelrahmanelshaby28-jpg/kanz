(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Follow the order of operations." });
  const EV = (expr, fn, v, s) => M(`Evaluate ${expr} when ${v.map(p => p[0] + " = " + p[1]).join(", ")}`, fn(...v.map(p => p[1])), s);
  registerLesson({
    id: "p6-me-3-3",
    lang: "en",
    title: "Order of Operations, Exponents and Evaluating Expressions",
    intro: "Is 3 + 4 × 2 equal to 14 or 11? Mathematicians agreed on one order so everyone gets the same answer. Let's learn it — with exponents too!",
    sections: [
      {
        icon: "🔢", h: "Exponents",
        html: `<p>An <b>exponent</b> tells how many times the <b>base</b> is multiplied by itself: 2⁴ = 2 × 2 × 2 × 2 = 16. Base 2, exponent 4.</p>
        <ul><li>x² is read «x squared»; x³ is «x cubed».</li><li>Any number to the power 1 is itself: 7¹ = 7.</li></ul>`
      },
      {
        icon: "🪜", h: "Order of operations",
        html: `<ol>
          <li><b>Brackets</b> ( ) first.</li>
          <li><b>Exponents</b>.</li>
          <li><b>Multiplication and division</b> from left to right.</li>
          <li><b>Addition and subtraction</b> from left to right.</li>
        </ol>` + chainSVG([{ t: "( )", s: "Brackets" }, { t: "x²", s: "Exponents" }, { t: "× ÷", s: "left → right" }, { t: "+ −", s: "left → right" }], true, "order") + `
        <p><b>Example:</b> 3 + 4 × 2 = 3 + 8 = <b>11</b>. • (3 + 4) × 2 = 7 × 2 = <b>14</b>. • 20 − 2³ × 2 = 20 − 8 × 2 = 20 − 16 = <b>4</b>.</p>`
      },
      {
        icon: "🧮", h: "Evaluating algebraic expressions",
        html: `<p>Substitute the value of the variable, then follow the order of operations.</p>
        <p>3x² − 5 when x = 4 → 3 × 4² − 5 = 3 × 16 − 5 = 48 − 5 = <b>43</b>.</p>
        <div class="tip">⚠️ 3x² means 3 × x², not (3x)².</div>`
      }
    ],
    terms: [
      { t: "base", d: "the number being multiplied in a power." },
      { t: "exponent", d: "how many times the base is multiplied." },
      { t: "order of operations", d: "brackets, exponents, × ÷, + −." },
      { t: "squared", d: "to the power 2." },
      { t: "cubed", d: "to the power 3." }
    ],
    levels: [
      { name: "Exponents", questions: [M("2⁴ = ?", 16, [8, 6], "2 × 2 × 2 × 2."), M("3³ = ?", 27, [9, 6], "3 × 3 × 3."), M("5² = ?", 25, [10, 7]), M("10³ = ?", 1000, [30, 100]), M("1⁸ = ?", 1, [8, 9]), M("4³ = ?", 64, [12, 16]), M("7² = ?", 49, [14, 9]), M("6¹ = ?", 6, [1, 36]), M("2⁵ = ?", 32, [10, 25]), M("9² = ?", 81, [18, 11])] },
      { name: "Vocabulary", questions: [
        { q: "In 5³, the base is…", o: ["5", "3", "15", "125"], e: "Base." },
        { q: "In 5³, the exponent is…", o: ["3", "5", "15", "125"], e: "Exponent." },
        { q: "x² is read…", o: ["x squared", "x cubed", "two x", "x times 2"], e: "Vocabulary." },
        { q: "x³ is read…", o: ["x cubed", "x squared", "three x", "x plus 3"], e: "Vocabulary." },
        { q: "4 × 4 × 4 = …", o: ["4³", "3⁴", "4 × 3", "12"], e: "Repeated factor." },
        { q: "a × a × a × a = …", o: ["a⁴", "4a", "a + 4", "a⁴ + 1"], e: "Repeated factor." },
        { q: "2³ means…", o: ["2 × 2 × 2", "2 × 3", "3 × 3", "2 + 2 + 2"], e: "Meaning." },
        { q: "3² = 3 × 2", t: false, e: "3 × 3 = 9." },
        { q: "Any number to the power 1 is itself.", t: true, e: "Rule." },
        { q: "1 to any power is 1.", t: true, e: "1 × 1 × … = 1." }
      ]},
      { name: "Order of operations 1", questions: [M("3 + 4 × 2 = ?", 11, [14, 10]), M("(3 + 4) × 2 = ?", 14, [11, 10]), M("20 − 2³ × 2 = ?", 4, [24, 36]), M("18 ÷ 3 + 3 = ?", 9, [3, 7]), M("18 ÷ (3 + 3) = ?", 3, [9, 6]), M("5 × 2² = ?", 20, [100, 14]), M("(5 × 2)² = ?", 100, [20, 40]), M("12 − 4 + 3 = ?", 11, [5, 9]), M("24 ÷ 4 × 2 = ?", 12, [3, 8]), M("10 + 2 × 3² = ?", 28, [108, 64])] },
      { name: "Order of operations 2", questions: [M("6 + 3 × (8 − 5) = ?", 15, [27, 18]), M("2 × (3 + 1)² = ?", 32, [64, 18]), M("50 − 3 × 4² = ?", 2, [752, 38]), M("(12 + 8) ÷ 4 − 1 = ?", 4, [13, 5]), M("4² − 3² = ?", 7, [1, 25]), M("(4 − 3)² = ?", 1, [7, 2]), M("100 ÷ 5² × 2 = ?", 8, [2, 160]), M("3 × 5 − 12 ÷ 4 = ?", 12, [0, 27]), M("2³ + 2² + 2 = ?", 14, [12, 64]), M("(9 − 3) × (2 + 4) ÷ 3 = ?", 12, [36, 2])] },
      { name: "Evaluate 1", questions: [EV("3x² − 5", x => 3 * x * x - 5, [["x", 4]], [139, 19]), EV("2a + a²", a => 2 * a + a * a, [["a", 3]], [15, 36]), EV("(y + 2)²", y => (y + 2) ** 2, [["y", 5]], [27, 14]), EV("y² + 2", y => y * y + 2, [["y", 5]], [49, 12]), EV("4m − m²", m => 4 * m - m * m, [["m", 2]], [0, 8]), EV("x³", x => x ** 3, [["x", 3]], [9, 6]), EV("2x³", x => 2 * x ** 3, [["x", 2]], [64, 12]), EV("(2x)³", x => (2 * x) ** 3, [["x", 2]], [16, 12]), EV("10 − n²", n => 10 - n * n, [["n", 3]], [4, 49]), EV("k² ÷ 4", k => k * k / 4, [["k", 6]], [3, 9])] },
      { name: "Evaluate 2", questions: [EV("a² + b²", (a, b) => a * a + b * b, [["a", 3], ["b", 4]], [49, 14]), EV("(a + b)²", (a, b) => (a + b) ** 2, [["a", 3], ["b", 4]], [25, 14]), EV("2a² − b", (a, b) => 2 * a * a - b, [["a", 5], ["b", 10]], [90, 0]), EV("xy + x²", (x, y) => x * y + x * x, [["x", 2], ["y", 5]], [20, 30]), EV("p³ − q", (p, q) => p ** 3 - q, [["p", 2], ["q", 3]], [3, 11]), EV("3(m + n)²", (m, n) => 3 * (m + n) ** 2, [["m", 1], ["n", 2]], [81, 13]), EV("(x − y)² ÷ 2", (x, y) => (x - y) ** 2 / 2, [["x", 7], ["y", 3]], [4, 16]), EV("5c² + 1", c => 5 * c * c + 1, [["c", 2]], [101, 21]), EV("d² − 2d + 1", d => d * d - 2 * d + 1, [["d", 4]], [17, 1]), EV("x² + x + 1", x => x * x + x + 1, [["x", 10]], [121, 21])] },
      { name: "Find the mistake", questions: [
        { q: "Sami: 3 + 4 × 2 = 14. His mistake…", o: ["He added before multiplying", "He multiplied first", "No mistake", "He used exponents"], e: "× before +." },
        { q: "Mona: 2 × 3² = 36. Her mistake…", o: ["She squared 6 instead of 3", "She multiplied first correctly", "No mistake", "She added"], e: "2 × 9 = 18." },
        { q: "Ali: 20 − 8 − 2 = 14. His mistake…", o: ["He did 8 − 2 first instead of left to right", "No mistake", "He multiplied", "He added"], e: "20 − 8 − 2 = 10." },
        { q: "Hana: 24 ÷ 4 × 2 = 3. Her mistake…", o: ["She did 4 × 2 first instead of left to right", "No mistake", "She divided first", "She used brackets"], e: "6 × 2 = 12." },
        { q: "Correct value of 2 × 3²…", o: ["18", "36", "12", "11"], e: "2 × 9." },
        { q: "Correct value of 20 − 8 − 2…", o: ["10", "14", "6", "30"], e: "Left to right." },
        { q: "Which is the first step in 5 + (6 − 2)² × 3?", o: ["6 − 2", "5 + 6", "2 × 3", "(6 − 2)²"], e: "Brackets." },
        { q: "After brackets in 5 + 4² × 3, the next step is…", o: ["4²", "5 + 4", "4 × 3", "3 + 5"], e: "Exponents." },
        M("Value of 5 + (6 − 2)² × 3…", 53, [80, 41]),
        { q: "Multiplication always comes before division.", t: false, e: "Left to right." }
      ]},
      { name: "Brackets matter", questions: [
        { q: "Insert brackets to make 2 + 3 × 4 = 20.", o: ["(2 + 3) × 4", "2 + (3 × 4)", "2 + 3 × (4)", "no brackets"], e: "5 × 4." },
        { q: "Insert brackets to make 12 − 4 ÷ 2 = 4.", o: ["(12 − 4) ÷ 2", "12 − (4 ÷ 2)", "12 − 4 ÷ (2)", "no brackets"], e: "8 ÷ 2." },
        { q: "Insert brackets to make 6 × 5 − 3 = 12.", o: ["6 × (5 − 3)", "(6 × 5) − 3", "6 × 5 − (3)", "no brackets"], e: "6 × 2." },
        { q: "Insert brackets to make 3 + 2² = 25.", o: ["(3 + 2)²", "3 + (2²)", "(3) + 2²", "no brackets"], e: "5²." },
        M("Value of 2 + 3 × 4 without brackets…", 14, [20, 24]),
        M("Value of 12 − 4 ÷ 2 without brackets…", 10, [4, 6]),
        M("Value of 6 × 5 − 3 without brackets…", 27, [12, 15]),
        { q: "(8 + 2)² = 8² + 2²", t: false, e: "100 ≠ 68." },
        { q: "2(3 + 4) = 2 × 3 + 2 × 4", t: true, e: "Distributive." },
        { q: "Brackets can change the value of an expression.", t: true, e: "Fact." }
      ]},
      { name: "Real world", questions: [
        M("A square garden has side 7 m. Area = side² …", 49, [14, 28]),
        M("A cube has edge 3 cm. Volume = edge³ …", 27, [9, 18]),
        M("Ali buys 3 shirts at 40 pounds and 2 caps at 15 pounds. Total = 3 × 40 + 2 × 15…", 150, [110, 3600]),
        M("A ticket costs 20 pounds; a family of 4 gets 10 pounds off in total: 4 × 20 − 10…", 70, [40, 50]),
        M("Area of a square with side (x + 2) when x = 3…", 25, [11, 13]),
        M("Bacteria double every hour: 2ⁿ. After 5 hours…", 32, [10, 25]),
        M("A box holds 4 rows of 4 layers of 4 chocolates: 4³ …", 64, [12, 16]),
        M("Mona has 50 pounds, buys 2 books at 12 pounds: 50 − 2 × 12…", 26, [76, 36]),
        M("Average of 8, 10, 12: (8 + 10 + 12) ÷ 3…", 10, [26, 30]),
        M("Total legs: 3 spiders (8 legs) + 2 dogs: 3 × 8 + 2 × 4…", 32, [100, 17])
      ]},
      { name: "Challenge", questions: [
        M("2⁶ ÷ 2³ = ?", 8, [2, 4]),
        M("(10 − 7)³ + 1 = ?", 28, [27, 10]),
        M("3⁴ − 4³ = ?", 17, [1, 145]),
        M("Value of x when x² = 81 and x > 0…", 9, [8, 40.5]),
        M("Value of n when 2ⁿ = 64…", 6, [8, 32]),
        { q: "Which is greater: 2⁵ or 5²?", o: ["2⁵ (32)", "5² (25)", "equal", "cannot tell"], e: "32 > 25." },
        { q: "Which is the same as 10⁴?", o: ["10,000", "40", "1,000", "100,000"], e: "Four zeros." },
        { q: "Odd one out: 2³, 8, 2 × 2 × 2, 6", o: ["6", "2³", "8", "2 × 2 × 2"], e: "Others = 8." },
        { q: "The order of operations is…", o: ["brackets, exponents, × ÷, + −", "+ −, × ÷, exponents, brackets", "left to right always", "× first always"], e: "Rule." },
        { q: "Best summary of the lesson…", o: ["Exponents show repeated multiplication; follow brackets, exponents, × ÷ then + − to evaluate expressions", "Always work left to right ignoring signs", "2³ = 6", "Add before multiplying"], e: "Summary." }
      ]}
    ]
  });
})();
