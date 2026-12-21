(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Use the inverse operation." });
  const ADD = (a, b) => M(`x + ${a} = ${b}. x = ?`, b - a, [b + a, a - b], `Subtract ${a} from both sides: x = ${b} − ${a}.`);
  const SUB = (a, b) => M(`x − ${a} = ${b}. x = ?`, b + a, [b - a, a], `Add ${a} to both sides: x = ${b} + ${a}.`);
  const MUL = (a, b) => M(`${a}x = ${b}. x = ?`, b / a, [b * a, b - a], `Divide both sides by ${a}.`);
  const DIV = (a, b) => M(`x ÷ ${a} = ${b}. x = ?`, b * a, [b / a, b + a], `Multiply both sides by ${a}.`);
  const TWO = (a, c, b) => M(`${a}x + ${c} = ${b}. x = ?`, (b - c) / a, [(b + c) / a, b - c], `Subtract ${c}, then divide by ${a}.`);
  registerLesson({
    id: "p6-me-4-1",
    lang: "en",
    title: "Solving Algebraic Equations",
    intro: "An equation is like a balanced scale: whatever you do to one side, you must do to the other. Let's find the mystery number x using inverse operations!",
    sections: [
      {
        icon: "⚖️", h: "What is an equation?",
        html: `<p>An <b>equation</b> is a statement that two expressions are equal: x + 5 = 12. The <b>solution</b> is the value of the variable that makes it true (x = 7).</p>
        <p><b>Inverse operations:</b> addition ↔ subtraction, multiplication ↔ division.</p>`
      },
      {
        icon: "🛠️", h: "Solving one-step equations",
        html: `<div class="table-wrap"><table>
          <tr><th>Equation</th><th>Do to both sides</th><th>Solution</th></tr>
          <tr><td>x + 5 = 12</td><td>− 5</td><td>x = 7</td></tr>
          <tr><td>x − 4 = 10</td><td>+ 4</td><td>x = 14</td></tr>
          <tr><td>3x = 18</td><td>÷ 3</td><td>x = 6</td></tr>
          <tr><td>x ÷ 5 = 4</td><td>× 5</td><td>x = 20</td></tr>
        </table></div>
        <div class="tip">✅ Always check: substitute your answer into the original equation.</div>`
      },
      {
        icon: "🪜", h: "Two-step equations",
        html: `<p>2x + 3 = 11 → subtract 3: 2x = 8 → divide by 2: <b>x = 4</b>. Check: 2 × 4 + 3 = 11 ✔.</p>
        <p><b>Word problem:</b> «A number times 4, plus 6, equals 30» → 4n + 6 = 30 → 4n = 24 → n = 6.</p>`
      }
    ],
    terms: [
      { t: "equation", d: "a statement that two expressions are equal." },
      { t: "solution", d: "the value that makes the equation true." },
      { t: "inverse operation", d: "an operation that undoes another." },
      { t: "solve", d: "find the value of the variable." },
      { t: "check", d: "substitute the solution to make sure it is right." }
    ],
    levels: [
      { name: "Concepts", questions: [
        { q: "Which is an equation?", o: ["x + 5 = 12", "x + 5", "3x", "12 − x"], e: "Has =." },
        { q: "The inverse of addition is…", o: ["subtraction", "multiplication", "division", "addition"], e: "Undo." },
        { q: "The inverse of multiplication is…", o: ["division", "addition", "subtraction", "exponents"], e: "Undo." },
        { q: "To solve x + 9 = 15 we…", o: ["subtract 9 from both sides", "add 9", "multiply by 9", "divide by 9"], e: "Inverse." },
        { q: "To solve 4x = 20 we…", o: ["divide both sides by 4", "subtract 4", "multiply by 4", "add 4"], e: "Inverse." },
        { q: "To solve x ÷ 3 = 7 we…", o: ["multiply both sides by 3", "divide by 3", "add 3", "subtract 3"], e: "Inverse." },
        { q: "The solution of an equation makes it…", o: ["true", "false", "longer", "zero"], e: "Definition." },
        { q: "Is x = 7 a solution of x + 5 = 12?", t: true, e: "7 + 5 = 12." },
        { q: "Is x = 3 a solution of 4x = 15?", t: false, e: "12 ≠ 15." },
        { q: "We must do the same thing to both sides of an equation.", t: true, e: "Balance." }
      ]},
      { name: "x + a = b", questions: [ADD(5, 12), ADD(9, 15), ADD(13, 20), ADD(7, 7), ADD(25, 60), ADD(18, 41), ADD(4, 3), ADD(30, 100), ADD(11, 50), ADD(2.5, 6)] },
      { name: "x − a = b", questions: [SUB(4, 10), SUB(8, 12), SUB(15, 5), SUB(20, 0), SUB(6, 19), SUB(12, 33), SUB(50, 25), SUB(9, 1), SUB(3, 17), SUB(1.5, 4)] },
      { name: "ax = b", questions: [MUL(3, 18), MUL(4, 20), MUL(7, 56), MUL(5, 45), MUL(6, 42), MUL(9, 81), MUL(12, 144), MUL(8, 4), MUL(10, 250), MUL(2, 7)] },
      { name: "x ÷ a = b", questions: [DIV(5, 4), DIV(3, 7), DIV(6, 9), DIV(2, 15), DIV(10, 8), DIV(4, 12), DIV(7, 3), DIV(8, 5), DIV(9, 11), DIV(12, 6)] },
      { name: "Two-step", questions: [TWO(2, 3, 11), TWO(3, 4, 19), TWO(5, 2, 27), TWO(4, 6, 30), TWO(6, 1, 43), TWO(2, 10, 30), TWO(7, 3, 52), TWO(3, 9, 9), TWO(10, 5, 95), TWO(8, 4, 60)] },
      { name: "Word problems", questions: [
        M("A number plus 8 equals 21. The number…", 13, [29, 8]),
        M("A number minus 6 equals 14. The number…", 20, [8, 14]),
        M("5 times a number is 35. The number…", 7, [175, 30]),
        M("A number divided by 4 is 9. The number…", 36, [13, 2.25]),
        M("4n + 6 = 30. n = ?", 6, [9, 24]),
        M("Ali bought x pens at 3 pounds each and paid 27 pounds. x = ?", 9, [81, 24]),
        M("Mona saved 15 pounds a week and now has 120. Weeks = ?", 8, [105, 135]),
        M("After giving 12 sweets away, Omar has 30 left. He had…", 42, [18, 30]),
        M("A taxi charges 10 + 2k pounds. A ride cost 30. k = ?", 10, [20, 15]),
        M("The perimeter of a square is 48 cm. Side = ?", 12, [44, 24])
      ]},
      { name: "Check the solution", questions: [
        { q: "Which value solves 3x + 2 = 17?", o: ["5", "6", "4", "19/3"], e: "15 + 2." },
        { q: "Which value solves x − 7 = 2?", o: ["9", "5", "−5", "14"], e: "9 − 7." },
        { q: "Which value solves x ÷ 2 = 8?", o: ["16", "4", "10", "6"], e: "16 ÷ 2." },
        { q: "Which value solves 6x = 0?", o: ["0", "6", "1", "−6"], e: "6 × 0." },
        { q: "Which value solves x + 4 = 4?", o: ["0", "8", "4", "1"], e: "0 + 4." },
        { q: "Ali solved 2x = 10 as x = 20. Correct answer…", o: ["5", "20", "8", "12"], e: "Divide, don't multiply." },
        { q: "Hana solved x + 3 = 10 as x = 13. Correct answer…", o: ["7", "13", "30", "3"], e: "Subtract." },
        { q: "x = 4 solves 5x − 3 = 17.", t: true, e: "20 − 3." },
        { q: "x = 2 solves 3x + 1 = 8.", t: false, e: "7 ≠ 8." },
        { q: "x = 10 solves x ÷ 5 + 1 = 3.", t: true, e: "2 + 1." }
      ]},
      { name: "Write the equation", questions: [
        { q: "«A number plus 8 equals 21» →", o: ["x + 8 = 21", "8x = 21", "x − 8 = 21", "21 + 8 = x"], e: "Plus." },
        { q: "«5 times a number is 35» →", o: ["5x = 35", "x + 5 = 35", "x ÷ 5 = 35", "35x = 5"], e: "Times." },
        { q: "«A number divided by 4 is 9» →", o: ["x ÷ 4 = 9", "4 ÷ x = 9", "4x = 9", "x − 4 = 9"], e: "Divided by." },
        { q: "«6 less than a number is 10» →", o: ["x − 6 = 10", "6 − x = 10", "x + 6 = 10", "6x = 10"], e: "Less than." },
        { q: "«Twice a number plus 1 is 15» →", o: ["2x + 1 = 15", "2(x + 1) = 15", "x + 2 = 15", "x² + 1 = 15"], e: "Two-step." },
        { q: "«Mona is 3 years older than Ali (a). Mona is 14» →", o: ["a + 3 = 14", "a − 3 = 14", "3a = 14", "14 + 3 = a"], e: "Older." },
        { q: "«x tickets at 20 pounds cost 140 pounds» →", o: ["20x = 140", "x + 20 = 140", "x ÷ 20 = 140", "140x = 20"], e: "Price × number." },
        { q: "«A rope of length L is cut into 5 equal pieces of 3 m» →", o: ["L ÷ 5 = 3", "5L = 3", "L − 5 = 3", "L + 5 = 3"], e: "Shared." },
        { q: "«The sum of a number and 12 is 40» →", o: ["n + 12 = 40", "12n = 40", "n − 12 = 40", "40 − n = 12 only"], e: "Sum." },
        { q: "«7 times a number minus 4 equals 24» →", o: ["7x − 4 = 24", "7(x − 4) = 24", "4 − 7x = 24", "7 + x − 4 = 24"], e: "Order of words." }
      ]},
      { name: "Challenge", questions: [
        M("3(x + 2) = 21. x = ?", 5, [7, 19]),
        M("x/3 − 2 = 4. x = ?", 18, [6, 2]),
        M("2x + 3x = 35. x = ?", 7, [5, 17.5]),
        M("If x + y = 20 and x = 12, y = ?", 8, [32, 12]),
        M("The sum of two consecutive numbers is 31. The smaller…", 15, [16, 14]),
        M("An angle and 40° make 90°. The angle…", 50, [130, 40]),
        M("A rectangle has width 5 and area 60. Length…", 12, [55, 300]),
        { q: "Which equation has solution x = 3?", o: ["4x − 2 = 10", "4x + 2 = 10", "x + 3 = 0", "3x = 1"], e: "12 − 2 = 10." },
        { q: "Odd one out (solution x = 6): x + 4 = 10, 2x = 12, x ÷ 3 = 2, x − 1 = 6", o: ["x − 1 = 6", "x + 4 = 10", "2x = 12", "x ÷ 3 = 2"], e: "Its solution is 7." },
        { q: "Best summary of the lesson…", o: ["Solve equations by doing the inverse operation to both sides, then check by substituting", "Add the same number to one side only", "Equations have no solutions", "x always equals 1"], e: "Summary." }
      ]}
    ]
  });
})();
