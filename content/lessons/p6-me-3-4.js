(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const Q = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Use the properties of operations." });
  registerLesson({
    id: "p6-me-3-4",
    lang: "en",
    title: "Determining Equivalent Algebraic Expressions",
    intro: "Are 2(x + 3) and 2x + 6 the same? Yes — for every value of x! Let's use the distributive property and combining like terms to find equivalent expressions.",
    sections: [
      {
        icon: "🟰", h: "Equivalent expressions",
        html: `<p>Two expressions are <b>equivalent</b> if they have the <b>same value for every value of the variable</b>.</p>
        <p>Check: 2(x + 3) and 2x + 6 when x = 5 → 2 × 8 = 16 and 10 + 6 = 16 ✔.</p>`
      },
      {
        icon: "🧲", h: "Like terms",
        html: `<p><b>Like terms</b> have the same variable with the same exponent: 3x and 5x ✔ • 2y² and −y² ✔ • 4x and 4y ✘ • x and x² ✘.</p>
        <p><b>Combine</b> like terms by adding their coefficients: 3x + 5x = 8x • 7a − 2a + 4 = 5a + 4.</p>`
      },
      {
        icon: "📦", h: "Properties",
        html: `<div class="table-wrap"><table>
          <tr><td>Distributive</td><td>a(b + c) = ab + ac</td><td>3(x + 4) = 3x + 12</td></tr>
          <tr><td>Commutative</td><td>a + b = b + a; ab = ba</td><td>x + 5 = 5 + x</td></tr>
          <tr><td>Associative</td><td>(a + b) + c = a + (b + c)</td><td>(2x + 3) + 4 = 2x + 7</td></tr>
          <tr><td>Factoring</td><td>ab + ac = a(b + c)</td><td>6x + 9 = 3(2x + 3)</td></tr>
        </table></div>`
      }
    ],
    terms: [
      { t: "equivalent expressions", d: "expressions equal for all values of the variable." },
      { t: "like terms", d: "terms with the same variable and exponent." },
      { t: "combine like terms", d: "add or subtract their coefficients." },
      { t: "distributive property", d: "a(b + c) = ab + ac." },
      { t: "factor", d: "write ab + ac as a(b + c)." }
    ],
    levels: [
      { name: "Like terms", questions: [
        Q("Which are like terms?", "3x and 5x", ["3x and 3y", "x and x²", "4 and 4a"]),
        Q("Which pair are like terms (with exponents)?", "2y² and −y²", ["2y and y²", "y and 2", "y² and y³"]),
        Q("Which are NOT like terms?", "4x and 4y", ["7a and a", "−3m and 2m", "5 and 9"]),
        Q("Like terms of 6p in: 6p + 2q − p + 3", "−p", ["2q", "3", "6"]),
        Q("Which pair can be combined?", "8k and −3k", ["8k and 8", "k and k²", "k and m"]),
        Q("Constants are like terms with…", "other constants", ["x terms", "y terms", "nothing"]),
        { q: "x and x² are like terms.", t: false, e: "Different exponents." },
        { q: "5ab and 2ba are like terms.", t: true, e: "ab = ba." },
        { q: "Like terms must have the same coefficient.", t: false, e: "Same variable part." },
        { q: "3 and −7 are like terms.", t: true, e: "Constants." }
      ]},
      { name: "Combine 1", questions: [
        Q("3x + 5x = ?", "8x", ["15x", "8x²", "8"]),
        Q("7a − 2a = ?", "5a", ["9a", "5", "5a²"]),
        Q("y + y + y = ?", "3y", ["y³", "3 + y", "y"]),
        Q("4m + 3 + 2m = ?", "6m + 3", ["9m", "6m + 3m", "4m + 5"]),
        Q("9k − k = ?", "8k", ["9", "8", "9k"]),
        Q("2x + 3y + 4x = ?", "6x + 3y", ["9xy", "6x + 3", "5x + 4y"]),
        Q("5 + 2n + 7 = ?", "2n + 12", ["14n", "9n", "2n + 5"]),
        Q("6p − 4p + p = ?", "3p", ["2p", "11p", "p"]),
        Q("10b − 3 − 4b + 8 = ?", "6b + 5", ["6b − 11", "14b + 5", "11b"]),
        Q("x² + 2x² = ?", "3x²", ["3x⁴", "2x³", "3x"])
      ]},
      { name: "Distribute", questions: [
        Q("3(x + 4) = ?", "3x + 12", ["3x + 4", "x + 12", "3x + 7"]),
        Q("2(x + 3) = ?", "2x + 6", ["2x + 3", "x + 6", "2x + 5"]),
        Q("5(y − 2) = ?", "5y − 10", ["5y − 2", "y − 10", "5y + 10"]),
        Q("4(2a + 1) = ?", "8a + 4", ["8a + 1", "6a + 5", "2a + 4"]),
        Q("6(m − 3) = ?", "6m − 18", ["6m − 3", "m − 18", "6m + 18"]),
        Q("7(1 + k) = ?", "7 + 7k", ["8k", "7 + k", "1 + 7k"]),
        Q("3(2x + 5y) = ?", "6x + 15y", ["6x + 5y", "5x + 8y", "2x + 15y"]),
        Q("10(n − 0.5) = ?", "10n − 5", ["10n − 0.5", "n − 5", "10n + 5"]),
        Q("2(x + y + 4) = ?", "2x + 2y + 8", ["2x + y + 4", "2x + 2y + 4", "x + y + 8"]),
        Q("x(x + 3) = ?", "x² + 3x", ["2x + 3", "x² + 3", "x + 3x"])
      ]},
      { name: "Factor", questions: [
        Q("6x + 9 = ?", "3(2x + 3)", ["6(x + 9)", "3(2x + 9)", "9(x + 1)"]),
        Q("4a + 8 = ?", "4(a + 2)", ["4(a + 8)", "2(a + 8)", "8(a + 1)"]),
        Q("10m − 15 = ?", "5(2m − 3)", ["5(2m − 15)", "10(m − 15)", "2(5m − 3)"]),
        Q("12y + 18 = ?", "6(2y + 3)", ["3(4y + 18)", "12(y + 18)", "6(y + 3)"]),
        Q("7k + 7 = ?", "7(k + 1)", ["7k", "7(k + 7)", "k(7 + 7)"]),
        Q("20x + 30y = ?", "10(2x + 3y)", ["5(4x + 30y)", "10(x + 3y)", "20(x + 30y)"]),
        Q("9n − 3 = ?", "3(3n − 1)", ["3(3n − 3)", "9(n − 3)", "3(n − 1)"]),
        Q("x² + 5x = ?", "x(x + 5)", ["5(x² + x)", "x(x² + 5)", "x² (1 + 5)"]),
        Q("16 + 24p = ?", "8(2 + 3p)", ["4(4 + 24p)", "16(1 + 24p)", "8(2 + 24p)"]),
        Q("14a − 21b = ?", "7(2a − 3b)", ["7(2a − 21b)", "14(a − 21b)", "7(a − b)"])
      ]},
      { name: "Equivalent or not?", questions: [
        { q: "2(x + 3) and 2x + 6 are equivalent.", t: true, e: "Distributive." },
        { q: "2(x + 3) and 2x + 3 are equivalent.", t: false, e: "6 ≠ 3." },
        { q: "x + x + x and 3x are equivalent.", t: true, e: "Combine." },
        { q: "x + x + x and x³ are equivalent.", t: false, e: "x³ = x × x × x." },
        { q: "4(a − 1) and 4a − 4 are equivalent.", t: true, e: "Distributive." },
        { q: "5 + 3y and 8y are equivalent.", t: false, e: "Not like terms." },
        { q: "6m + 2 − m and 5m + 2 are equivalent.", t: true, e: "Combine." },
        { q: "3(2b) and 6b are equivalent.", t: true, e: "Associative." },
        { q: "(x + 2)² and x² + 4 are equivalent.", t: false, e: "Test x = 1: 9 ≠ 5." },
        { q: "y + 7 and 7 + y are equivalent.", t: true, e: "Commutative." }
      ]},
      { name: "Test with a value", questions: [
        M("2(x + 3) when x = 5…", 16, [13, 11]),
        M("2x + 6 when x = 5…", 16, [13, 11]),
        M("2x + 3 when x = 5…", 13, [16, 11]),
        M("3(a − 2) when a = 4…", 6, [10, 2]),
        M("3a − 6 when a = 4…", 6, [10, 2]),
        M("x² + 4 when x = 1…", 5, [9, 3]),
        M("(x + 2)² when x = 1…", 9, [5, 3]),
        M("5 + 3y when y = 2…", 11, [16, 10]),
        M("8y when y = 2…", 16, [11, 10]),
        { q: "If two expressions give different values for one x, they are…", o: ["not equivalent", "equivalent", "equal sometimes only so equivalent", "always equal"], e: "One counter-example is enough." }
      ]},
      { name: "Simplify fully", questions: [
        Q("2(x + 4) + 3x = ?", "5x + 8", ["5x + 4", "6x + 4", "2x + 7"]),
        Q("3(a + 2) − a = ?", "2a + 6", ["2a + 2", "3a + 6", "4a + 6"]),
        Q("4(m − 1) + 2(m + 3) = ?", "6m + 2", ["6m − 2", "6m + 10", "8m + 2"]),
        Q("5y + 2(3 − y) = ?", "3y + 6", ["7y + 6", "3y + 3", "5y + 6"]),
        Q("x + 2(x + 1) + 3 = ?", "3x + 5", ["3x + 4", "4x + 5", "2x + 5"]),
        Q("6(k + 1) − 6 = ?", "6k", ["6k + 6", "k", "6k − 6"]),
        Q("2(3p − 1) + 2 = ?", "6p", ["6p + 4", "6p − 4", "5p"]),
        Q("10 − 2(n + 3) = ?", "4 − 2n", ["2n + 4", "16 − 2n", "4 + 2n"]),
        Q("3x + 4y − x + y = ?", "2x + 5y", ["4x + 5y", "2x + 3y", "7xy"]),
        Q("a(a + 2) + 3a = ?", "a² + 5a", ["a² + 2a", "5a²", "2a + 5"])
      ]},
      { name: "Real world", questions: [
        Q("A rectangle has length x + 5 and width 3. Perimeter in simplest form…", "2x + 16", ["2x + 8", "x + 16", "3x + 15"]),
        Q("…its area in simplest form…", "3x + 15", ["3x + 5", "2x + 16", "x + 15"]),
        Q("Ali buys 3 packs, each with x pens and 2 pencils. Total items…", "3x + 6", ["3x + 2", "x + 6", "5x"]),
        Q("A square has side 2a + 1. Perimeter…", "8a + 4", ["8a + 1", "4a + 4", "2a + 4"]),
        Q("Tickets: x pounds for adults, x − 5 for kids. 2 adults + 3 kids…", "5x − 15", ["5x − 5", "5x + 15", "2x − 15"]),
        M("…if x = 20, total…", 85, [95, 115]),
        Q("Two friends each have (m + 4) marbles. Together…", "2m + 8", ["2m + 4", "m + 8", "8m"]),
        Q("A triangle with sides x, x + 2 and 2x. Perimeter…", "4x + 2", ["3x + 2", "4x", "2x + 2"]),
        M("…if x = 5, perimeter…", 22, [20, 12]),
        { q: "Equivalent expressions give the same perimeter for every value of x.", t: true, e: "Definition." }
      ]},
      { name: "Properties", questions: [
        Q("x + 5 = 5 + x shows the … property.", "commutative", ["distributive", "associative", "identity"]),
        Q("3(x + 4) = 3x + 12 shows the … property.", "distributive", ["commutative", "associative", "identity"]),
        Q("(2x + 3) + 4 = 2x + (3 + 4) shows the … property.", "associative", ["commutative", "distributive", "inverse"]),
        Q("6x + 9 = 3(2x + 3) is called…", "factoring", ["expanding", "combining", "substituting"]),
        Q("3(x + 4) → 3x + 12 is called…", "expanding (distributing)", ["factoring", "combining", "evaluating"]),
        Q("ab = ba shows the … property of multiplication.", "commutative", ["associative", "distributive", "inverse"]),
        Q("x × 1 = x is the … property.", "identity", ["zero", "distributive", "inverse"]),
        Q("x + 0 = x is the … property of addition.", "identity", ["zero", "commutative", "associative"]),
        { q: "a − b = b − a for all numbers.", t: false, e: "Subtraction is not commutative." },
        { q: "a(b − c) = ab − ac", t: true, e: "Distributive." }
      ]},
      { name: "Challenge", questions: [
        Q("Which is equivalent to 12x + 8?", "4(3x + 2)", ["4(3x + 8)", "12(x + 8)", "2(6x + 8)"]),
        Q("Which is equivalent to 5(x + 2) − 2(x + 1)?", "3x + 8", ["3x + 12", "3x + 1", "7x + 8"]),
        Q("Which is NOT equivalent to 6a + 6?", "6a + 1", ["6(a + 1)", "3(2a + 2)", "2(3a + 3)"]),
        Q("Missing term: 3(x + □) = 3x + 21", "7", ["21", "18", "3"]),
        Q("Missing coefficient: □(2y − 5) = 8y − 20", "4", ["8", "2", "5"]),
        Q("Odd one out: 2(x + 4), 2x + 8, x + x + 8, 2x + 4", "2x + 4", ["2(x + 4)", "2x + 8", "x + x + 8"]),
        Q("Simplify: 0.5(4x + 6)", "2x + 3", ["4x + 3", "2x + 6", "0.5x + 3"]),
        Q("Simplify: (6x + 9) ÷ 3", "2x + 3", ["6x + 3", "2x + 9", "3x + 3"]),
        { q: "The expression x(x + 1) is equivalent to x² + x.", t: true, e: "Distributive." },
        { q: "Best summary of the lesson…", o: ["Equivalent expressions are equal for all values; use distributing, factoring and combining like terms to find them", "x and x² are like terms", "2(x + 3) = 2x + 3", "We can only test one value"], e: "Summary." }
      ]}
    ]
  });
})();
