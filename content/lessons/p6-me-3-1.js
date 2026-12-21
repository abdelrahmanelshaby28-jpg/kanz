(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const W = (words, right, wrongs) => ({ q: `Write as an expression: ${words}`, o: [right].concat(wrongs), e: "Translate the words in order of meaning." });
  registerLesson({
    id: "p6-me-3-1",
    lang: "en",
    title: "Creating and Analyzing Mathematical Expressions",
    intro: "«Five more than twice a number» — how do we write that with symbols? Let's turn words into expressions and learn the parts of an expression: terms, coefficients, variables and constants.",
    sections: [
      {
        icon: "🔤", h: "Numerical and algebraic expressions",
        html: `<ul>
          <li>A <b>numerical expression</b> has numbers and operations only: 3 × 4 + 2.</li>
          <li>An <b>algebraic expression</b> has at least one <b>variable</b> (a letter for an unknown number): 2x + 5.</li>
          <li>An expression has <b>no equals sign</b>. An equation has an equals sign.</li>
        </ul>`
      },
      {
        icon: "🧩", h: "Parts of an expression",
        html: `<p>In <b>4x + 7 − 2y</b>:</p>
        <div class="table-wrap"><table>
          <tr><td><b>terms</b></td><td>parts separated by + or −: 4x, 7, 2y → 3 terms</td></tr>
          <tr><td><b>variables</b></td><td>x and y</td></tr>
          <tr><td><b>coefficients</b></td><td>the numbers multiplied by variables: 4 and −2</td></tr>
          <tr><td><b>constant</b></td><td>a term without a variable: 7</td></tr>
        </table></div>
        <div class="tip">💡 x alone has coefficient 1; −y has coefficient −1.</div>`
      },
      {
        icon: "🗣️", h: "Key words",
        html: `<div class="table-wrap"><table>
          <tr><th>+</th><th>−</th><th>×</th><th>÷</th></tr>
          <tr><td>sum, plus, more than, increased by, added to</td><td>difference, minus, less than, decreased by, subtracted from</td><td>product, times, twice (×2), triple (×3), of</td><td>quotient, divided by, half (÷2), shared equally</td></tr>
        </table></div>
        <div class="tip">⚠️ «5 less than x» = x − 5 (not 5 − x). «Twice the sum of x and 3» = 2(x + 3).</div>`
      }
    ],
    terms: [
      { t: "variable", d: "a letter that stands for an unknown number." },
      { t: "term", d: "a part of an expression separated by + or −." },
      { t: "coefficient", d: "the number multiplied by a variable." },
      { t: "constant", d: "a term without a variable." },
      { t: "expression", d: "numbers, variables and operations without an equals sign." }
    ],
    levels: [
      { name: "Expression or not?", questions: [
        { q: "Which is a numerical expression?", o: ["3 × 4 + 2", "2x + 5", "x = 3", "y − 1 = 4"], e: "Numbers only." },
        { q: "Which is an algebraic expression?", o: ["2x + 5", "3 × 4 + 2", "7 = 7", "10 − 3"], e: "Has a variable." },
        { q: "Which is an equation, not an expression?", o: ["x + 2 = 9", "x + 2", "3x", "5 − y"], e: "Equals sign." },
        { q: "A variable is…", o: ["a letter for an unknown number", "always 0", "an operation", "an equals sign"], e: "Definition." },
        { q: "An expression has no…", o: ["equals sign", "numbers", "operations", "letters"], e: "Definition." },
        { q: "«x» in 3x is a…", o: ["variable", "coefficient", "constant", "term only"], e: "Letter." },
        { q: "8 + 2 is an algebraic expression.", t: false, e: "No variable." },
        { q: "5y − 1 is an algebraic expression.", t: true, e: "Has y." },
        { q: "Any letter can be used as a variable.", t: true, e: "x, y, n, a…" },
        { q: "3 = x + 1 is an expression.", t: false, e: "It's an equation." }
      ]},
      { name: "Terms", questions: [
        M("Number of terms in 4x + 7 − 2y…", 3, [2, 4]),
        M("Number of terms in 5a + 3…", 2, [1, 3]),
        M("Number of terms in 9…", 1, [0, 2]),
        M("Number of terms in x + y + z + 1…", 4, [3, 5]),
        M("Number of terms in 6m − 2n + 4 − p…", 4, [3, 5]),
        { q: "The terms of 3x + 8 are…", o: ["3x and 8", "3 and x", "3, x, 8", "x and 8"], e: "Separated by +." },
        { q: "The terms of 2a − 5b are…", o: ["2a and 5b (−5b)", "2 and a", "2, 5", "a and b only"], e: "Separated by −." },
        { q: "Terms are separated by…", o: ["+ or −", "× or ÷", "brackets only", "nothing"], e: "Rule." },
        { q: "3xy is one term.", t: true, e: "No + or −." },
        { q: "2(x + 1) has two terms before expanding.", t: false, e: "It is one term (a product)." }
      ]},
      { name: "Coefficients & constants", questions: [
        M("Coefficient of x in 4x + 7…", 4, [7, 1]),
        M("Constant in 4x + 7…", 7, [4, 0]),
        M("Coefficient of y in 3x − 2y…", -2, [2, 3]),
        M("Coefficient of a in a + 9…", 1, [0, 9]),
        M("Coefficient of m in −m + 4…", -1, [1, 4]),
        M("Constant in 6n − 5…", -5, [5, 6]),
        M("Coefficient of x in x/2 (as a decimal)…", 0.5, [2, 1]),
        M("Constant in 3a + 2b…", 0, [3, 2], "No constant term."),
        M("Sum of the coefficients in 2x + 5y…", 7, [10, 3]),
        { q: "A constant is a term without a variable.", t: true, e: "Definition." }
      ]},
      { name: "Words → expressions 1", questions: [
        W("5 more than x", "x + 5", ["5x", "x − 5", "5 − x"]),
        W("5 less than x", "x − 5", ["5 − x", "x + 5", "5x"]),
        W("twice a number n", "2n", ["n + 2", "n²", "n/2"]),
        W("the product of 7 and y", "7y", ["7 + y", "y − 7", "y/7"]),
        W("a number m divided by 4", "m ÷ 4", ["4 ÷ m", "4m", "m − 4"]),
        W("the sum of a and b", "a + b", ["ab", "a − b", "a ÷ b"]),
        W("x decreased by 9", "x − 9", ["9 − x", "x + 9", "9x"]),
        W("triple a number k", "3k", ["k + 3", "k³", "k/3"]),
        W("half of p", "p ÷ 2", ["2p", "p − 2", "p + 2"]),
        W("10 subtracted from z", "z − 10", ["10 − z", "10z", "z + 10"])
      ]},
      { name: "Words → expressions 2", questions: [
        W("5 more than twice x", "2x + 5", ["2(x + 5)", "5x + 2", "2 + 5x"]),
        W("twice the sum of x and 3", "2(x + 3)", ["2x + 3", "x + 6", "3x + 2"]),
        W("4 less than 3 times y", "3y − 4", ["4 − 3y", "3(y − 4)", "4y − 3"]),
        W("the quotient of n and 5, plus 1", "n ÷ 5 + 1", ["5 ÷ n + 1", "n ÷ (5 + 1)", "5n + 1"]),
        W("the difference of a and 7, times 2", "2(a − 7)", ["2a − 7", "7 − 2a", "a − 14"]),
        W("8 increased by the product of 3 and m", "8 + 3m", ["3(8 + m)", "11m", "8m + 3"]),
        W("one third of b, decreased by 2", "b ÷ 3 − 2", ["(b − 2) ÷ 3", "3b − 2", "2 − b ÷ 3"]),
        W("the square of x", "x²", ["2x", "x + 2", "x ÷ 2"]),
        W("the sum of 6 and a number, divided by 2", "(6 + x) ÷ 2", ["6 + x ÷ 2", "2(6 + x)", "6x ÷ 2"]),
        W("9 times the difference of k and 1", "9(k − 1)", ["9k − 1", "9 − k", "k − 9"])
      ]},
      { name: "Expressions → words", questions: [
        { q: "x + 8 means…", o: ["8 more than x", "8 times x", "x less than 8", "x divided by 8"], e: "Sum." },
        { q: "3n means…", o: ["3 times n", "3 more than n", "n divided by 3", "3 less than n"], e: "Product." },
        { q: "y − 4 means…", o: ["4 less than y", "y less than 4", "4 times y", "y divided by 4"], e: "Difference." },
        { q: "a ÷ 6 means…", o: ["a divided by 6", "6 divided by a", "6 times a", "a minus 6"], e: "Quotient." },
        { q: "2(x + 1) means…", o: ["twice the sum of x and 1", "2x plus 1", "x plus 2", "the sum of 2 and x"], e: "Brackets first." },
        { q: "5m − 3 means…", o: ["3 less than 5 times m", "5 less than 3m", "5 times m − 3", "m minus 15"], e: "Product then difference." },
        { q: "10 − k means…", o: ["k less than 10", "10 less than k", "10 times k", "k divided by 10"], e: "Order matters." },
        { q: "n² means…", o: ["n squared (n × n)", "2n", "n + 2", "n ÷ 2"], e: "Exponent." },
        { q: "x/2 + 3 means…", o: ["half of x, plus 3", "half of x plus 3, all halved", "x plus 3 times 2", "2x + 3"], e: "Order." },
        { q: "«the product» means multiplication.", t: true, e: "Key word." }
      ]},
      { name: "Real world", questions: [
        { q: "A pen costs x pounds. Cost of 5 pens…", o: ["5x", "x + 5", "x − 5", "x ÷ 5"], e: "Product." },
        { q: "Ali is y years old. His brother is 3 years older…", o: ["y + 3", "3y", "y − 3", "3 − y"], e: "More than." },
        { q: "Sara has m marbles and gives away 4…", o: ["m − 4", "4 − m", "m + 4", "4m"], e: "Less." },
        { q: "24 sweets shared equally among n children; each gets…", o: ["24 ÷ n", "n ÷ 24", "24n", "24 − n"], e: "Quotient." },
        { q: "A taxi charges 10 pounds plus 3 pounds per km (k km)…", o: ["10 + 3k", "13k", "3 + 10k", "10k + 3"], e: "Fixed + per km." },
        { q: "Perimeter of a square with side s…", o: ["4s", "s²", "s + 4", "2s"], e: "4 sides." },
        { q: "Area of a rectangle with length l and width 5…", o: ["5l", "l + 5", "2l + 10", "l ÷ 5"], e: "Area = l × w." },
        { q: "A book has p pages; Omar read 20. Pages left…", o: ["p − 20", "20 − p", "p + 20", "20p"], e: "Difference." },
        M("A pen costs x = 4 pounds. Cost of 5 pens…", 20, [9, 1], "5 × 4."),
        M("Taxi: 10 + 3k when k = 6…", 28, [19, 78], "10 + 18.")
      ]},
      { name: "True or false", questions: [
        { q: "«5 less than x» is 5 − x.", t: false, e: "x − 5." },
        { q: "«twice x» is 2x.", t: true, e: "Product." },
        { q: "In 7 − 3y, the coefficient of y is −3.", t: true, e: "Sign included." },
        { q: "In 2x + 9, 9 is the coefficient.", t: false, e: "Constant." },
        { q: "x + x can be written as 2x.", t: true, e: "Like terms." },
        { q: "The expression 4ab has one term.", t: true, e: "Product." },
        { q: "«the quotient of 12 and n» is n ÷ 12.", t: false, e: "12 ÷ n." },
        { q: "«increased by» means add.", t: true, e: "Key word." },
        { q: "An expression can contain an equals sign.", t: false, e: "Equation." },
        { q: "The variable in 5t + 2 is t.", t: true, e: "Letter." }
      ]},
      { name: "Evaluate", questions: [
        M("If x = 3: x + 8 = ?", 11, [24, 5]),
        M("If n = 6: 3n = ?", 18, [9, 36]),
        M("If y = 10: y − 4 = ?", 6, [14, 40]),
        M("If a = 24: a ÷ 6 = ?", 4, [18, 30]),
        M("If m = 2: 5m − 3 = ?", 7, [13, 4]),
        M("If k = 4: 10 − k = ?", 6, [14, 40]),
        M("If p = 3: p² = ?", 9, [6, 5]),
        M("If x = 8: x/2 + 3 = ?", 7, [5.5, 11]),
        M("If b = 9: 2b + 1 = ?", 19, [20, 12]),
        M("If t = 5: 4(t − 2) = ?", 12, [18, 6])
      ]},
      { name: "Challenge", questions: [
        { q: "Which expression represents «the sum of three consecutive numbers starting at n»?", o: ["3n + 3", "3n", "n + 3", "3n + 1"], e: "n + (n+1) + (n+2)." },
        { q: "Which expression represents «the next even number after 2k»?", o: ["2k + 2", "2k + 1", "k + 2", "4k"], e: "+2." },
        { q: "Which pair of expressions are equal for all x?", o: ["x + x and 2x", "x + 2 and 2x", "x² and 2x", "x − 1 and 1 − x"], e: "Like terms." },
        { q: "Odd one out: 2x, x + x, x², 2 × x", o: ["x²", "2x", "x + x", "2 × x"], e: "Not 2x." },
        { q: "Odd one out (terms count 2): 3a + 1, x − y, 7, m + 4", o: ["7", "3a + 1", "x − y", "m + 4"], e: "One term." },
        M("If n = 5: 3n − 4 = ?", 11, [15, 19]),
        M("If x = 2: 2(x + 3) = ?", 10, [7, 12]),
        M("If y = 10: y ÷ 2 + 3 = ?", 8, [6.5, 13]),
        M("If a = 4, b = 3: 2a + b = ?", 11, [10, 14]),
        { q: "Best summary of the lesson…", o: ["Expressions use numbers, variables and operations; terms are separated by + or −; key words tell us the operation", "Expressions always have =", "Coefficients are constants", "«less than» means add"], e: "Summary." }
      ]}
    ]
  });
})();
