(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const R = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Look at how y changes when x changes." });
  registerLesson({
    id: "p6-me-5-2",
    lang: "en",
    title: "Analyzing the Relationship Between the Variables",
    intro: "When x goes up by 1, what happens to y? Does y add the same amount each time, or multiply? Let's analyze tables to write equations and describe relationships in words.",
    sections: [
      {
        icon: "📈", h: "Rate of change",
        html: `<p>The <b>rate of change</b> tells how much y changes when x increases by 1.</p>
        <div class="table-wrap"><table>
          <tr><th>x</th><td>1</td><td>2</td><td>3</td><td>4</td></tr>
          <tr><th>y</th><td>7</td><td>9</td><td>11</td><td>13</td></tr>
        </table></div>
        <p>y increases by 2 each time → rate = 2. When x = 0, y = 5 (start). So <b>y = 2x + 5</b>.</p>`
      },
      {
        icon: "🔍", h: "Two types of relationships",
        html: `<ul>
          <li><b>Multiplicative (proportional):</b> y = kx. The ratio y ÷ x is the same: (1, 4), (2, 8), (3, 12) → y = 4x. It passes through (0, 0).</li>
          <li><b>Additive:</b> y = x + b. The difference y − x is the same: (1, 6), (2, 7), (3, 8) → y = x + 5.</li>
          <li>Combined: y = mx + b, like a taxi fare: start fee b + m per km.</li>
        </ul>
        <div class="tip">💡 Describe in words: «For every 1 hour, the pay increases by 40 pounds.»</div>`
      }
    ],
    terms: [
      { t: "rate of change", d: "how much y changes when x increases by 1." },
      { t: "proportional", d: "y = kx; y ÷ x is constant." },
      { t: "additive relationship", d: "y = x + b; y − x is constant." },
      { t: "starting value", d: "the value of y when x = 0." },
      { t: "equation", d: "a rule linking y and x." }
    ],
    levels: [
      { name: "Rate of change", questions: [
        M("x: 1, 2, 3 → y: 7, 9, 11. Rate of change…", 2, [7, 1]),
        M("x: 1, 2, 3 → y: 5, 10, 15. Rate…", 5, [10, 1]),
        M("x: 0, 1, 2 → y: 3, 7, 11. Rate…", 4, [3, 7]),
        M("x: 1, 2, 3 → y: 20, 18, 16. Rate…", -2, [2, 20]),
        M("x: 2, 3, 4 → y: 12, 15, 18. Rate…", 3, [6, 12]),
        M("Hours: 1, 2, 3 → pay: 40, 80, 120. Pay per hour…", 40, [80, 120]),
        M("Days: 0, 1, 2 → savings: 10, 25, 40. Savings per day…", 15, [10, 25]),
        M("Km: 0, 1, 2 → fare: 8, 11, 14. Cost per km…", 3, [8, 11]),
        M("Weeks: 1, 2, 3 → height (cm): 6, 9, 12. Growth per week…", 3, [6, 9]),
        { q: "Rate of change = how much y changes when x increases by 1.", t: true, e: "Definition." }
      ]},
      { name: "Starting value", questions: [
        M("x: 0, 1, 2 → y: 3, 7, 11. y when x = 0…", 3, [4, 7]),
        M("x: 1, 2, 3 → y: 7, 9, 11. y when x = 0…", 5, [7, 2]),
        M("Km: 0, 1, 2 → fare: 8, 11, 14. Starting fee…", 8, [3, 11]),
        M("Days: 0, 1, 2 → savings: 10, 25, 40. Starting savings…", 10, [15, 25]),
        M("x: 1, 2, 3 → y: 4, 8, 12. y when x = 0…", 0, [4, -4]),
        M("x: 2, 3, 4 → y: 9, 11, 13. y when x = 0…", 5, [9, 7]),
        M("x: 1, 2 → y: 10, 13. y when x = 0…", 7, [10, 3]),
        M("y = 6x + 9. Starting value…", 9, [6, 15]),
        M("y = 4x. Starting value…", 0, [4, 1]),
        { q: "The starting value is the value of y when x = 0.", t: true, e: "Definition." }
      ]},
      { name: "Write the equation", questions: [
        R("x: 1, 2, 3 → y: 7, 9, 11", "y = 2x + 5", ["y = 7x", "y = x + 6", "y = 2x + 7"]),
        R("x: 1, 2, 3 → y: 4, 8, 12", "y = 4x", ["y = x + 3", "y = 4x + 4", "y = 3x + 1"]),
        R("x: 1, 2, 3 → y: 6, 7, 8", "y = x + 5", ["y = 6x", "y = 5x + 1", "y = x + 6"]),
        R("x: 0, 1, 2 → y: 3, 7, 11", "y = 4x + 3", ["y = 3x + 4", "y = 7x", "y = x + 3"]),
        R("Km: 0, 1, 2 → fare: 8, 11, 14", "f = 3k + 8", ["f = 8k + 3", "f = 11k", "f = k + 8"]),
        R("Days: 0, 1, 2 → savings: 10, 25, 40", "s = 15d + 10", ["s = 10d + 15", "s = 25d", "s = d + 10"]),
        R("x: 1, 2, 3 → y: 20, 18, 16", "y = 22 − 2x", ["y = 20 − 2x", "y = 2x + 18", "y = 20x"]),
        R("x: 2, 4, 6 → y: 1, 2, 3", "y = x ÷ 2", ["y = 2x", "y = x − 1", "y = x + 1"]),
        R("x: 1, 2, 3 → y: 0, 2, 4", "y = 2x − 2", ["y = 2x", "y = x − 1", "y = x + 2"]),
        R("Hours: 1, 2, 3 → pay: 40, 80, 120", "p = 40h", ["p = h + 40", "p = 80h", "p = 40h + 40"])
      ]},
      { name: "Proportional or additive?", questions: [
        R("(1, 4), (2, 8), (3, 12) is…", "proportional (y = 4x)", ["additive (y = x + 3)", "neither", "random"]),
        R("(1, 6), (2, 7), (3, 8) is…", "additive (y = x + 5)", ["proportional (y = 6x)", "neither", "random"]),
        R("(2, 10), (3, 15), (5, 25) is…", "proportional (y = 5x)", ["additive (y = x + 8)", "neither", "random"]),
        R("(4, 7), (5, 8), (9, 12) is…", "additive (y = x + 3)", ["proportional", "y = 2x", "neither"]),
        R("In a proportional relationship, y ÷ x is…", "the same for every pair", ["always 1", "different each time", "zero"]),
        R("In an additive relationship y = x + b, y − x is…", "the same for every pair", ["always 0", "different", "y × x"]),
        R("A proportional relationship passes through…", "(0, 0)", ["(1, 1) only", "(0, 1)", "(1, 0)"]),
        R("Hana is always 4 years older than her brother. This relationship is…", "additive", ["proportional", "neither", "random"]),
        R("Each box has 6 eggs. Eggs vs boxes is…", "proportional", ["additive", "neither", "random"]),
        { q: "y = 3x + 2 is proportional.", t: false, e: "Doesn't pass through (0, 0)." }
      ]},
      { name: "Describe in words", questions: [
        R("p = 40h means…", "pay increases by 40 for each hour", ["pay is always 40", "hours increase by 40", "pay decreases by 40"]),
        R("f = 3k + 8 means…", "a starting fee of 8 plus 3 per km", ["3 fee plus 8 per km", "8 per km only", "11 per km"]),
        R("b = 100 − 8h (battery) means…", "battery starts at 100 and loses 8 each hour", ["battery gains 8 each hour", "battery is always 8", "battery starts at 8"]),
        R("y = x + 5 means…", "y is always 5 more than x", ["y is 5 times x", "x is 5 more than y", "y is always 5"]),
        R("y = 5x means…", "y is 5 times x", ["y is 5 more than x", "x is 5 times y", "y is always 5"]),
        R("s = 15d + 10 means…", "start with 10, add 15 each day", ["start with 15, add 10 each day", "25 each day", "10 each day"]),
        R("If y = 2x + 1, when x increases by 1, y…", "increases by 2", ["increases by 1", "increases by 3", "stays the same"]),
        R("If y = 50 − 5x, when x increases by 1, y…", "decreases by 5", ["increases by 5", "decreases by 50", "stays the same"]),
        R("If y = 7, (constant) when x increases…", "y stays the same", ["y increases by 7", "y doubles", "y decreases"]),
        { q: "«For every extra ticket, the cost goes up by 20» means rate = 20.", t: true, e: "Rate." }
      ]},
      { name: "Use the equation", questions: [
        M("f = 3k + 8. Fare for 12 km…", 44, [96, 23]),
        M("s = 15d + 10. Savings after 10 days…", 160, [250, 35]),
        M("b = 100 − 8h. Battery after 7 hours…", 44, [56, 93]),
        M("y = 2x + 5. y when x = 20…", 45, [27, 50]),
        M("p = 40h. Pay for 7.5 hours…", 300, [47.5, 280]),
        M("f = 3k + 8. If fare = 38, k = ?", 10, [12, 30]),
        M("s = 15d + 10. If savings = 100, d = ?", 6, [9, 7]),
        M("b = 100 − 8h. When is battery 20? h = ?", 10, [12, 8]),
        M("y = 4x + 3. If y = 43, x = ?", 10, [11, 175]),
        M("y = x + 12. If y = 30, x = ?", 18, [42, 30])
      ]},
      { name: "Compare relationships", questions: [
        { q: "Plan A: 10 pounds per month. Plan B: 30 + 5 per month. Cheaper for 2 months?", o: ["A (20)", "B (40)", "same", "cannot tell"], e: "20 < 40." },
        { q: "…Cheaper for 10 months?", o: ["B (80)", "A (100)", "same", "cannot tell"], e: "80 < 100." },
        M("…After how many months are they equal?", 6, [5, 3], "10m = 30 + 5m."),
        { q: "Car A: 60 km/h, car B: 80 km/h. Which has the greater rate?", o: ["B", "A", "same", "cannot tell"], e: "80 > 60." },
        { q: "y = 3x vs y = 3x + 4. Which is greater for every x?", o: ["y = 3x + 4", "y = 3x", "equal", "depends on x"], e: "+4 always." },
        { q: "y = 2x vs y = x + 10. Which is greater when x = 5?", o: ["y = x + 10 (15)", "y = 2x (10)", "equal", "cannot tell"], e: "15 > 10." },
        { q: "…and when x = 20?", o: ["y = 2x (40)", "y = x + 10 (30)", "equal", "cannot tell"], e: "40 > 30." },
        M("y = 2x and y = x + 10 are equal when x = ?", 10, [5, 20]),
        { q: "A steeper (faster) growth means a…", o: ["greater rate of change", "smaller rate", "zero rate", "negative start"], e: "Rate." },
        { q: "Two relationships with the same rate grow by the same amount each step.", t: true, e: "Rate." }
      ]},
      { name: "Real world", questions: [
        { q: "A plumber charges 50 to visit and 30 per hour (h). Equation…", o: ["c = 50 + 30h", "c = 80h", "c = 30 + 50h", "c = 50h"], e: "Fixed + rate." },
        M("…cost for 3 hours…", 140, [240, 113]),
        { q: "A candle is 20 cm and burns 2 cm per hour. Equation for length L…", o: ["L = 20 − 2h", "L = 20 + 2h", "L = 2h", "L = 18h"], e: "Decreasing." },
        M("…length after 6 hours…", 8, [32, 12]),
        M("…hours until it burns out…", 10, [20, 18]),
        { q: "A pool has 500 L and fills 50 L per minute. Equation…", o: ["V = 500 + 50m", "V = 550m", "V = 50 + 500m", "V = 500 − 50m"], e: "Increasing." },
        M("…volume after 8 minutes…", 900, [4400, 100]),
        { q: "The rate of change of the candle is…", o: ["−2 cm per hour", "2 cm per hour", "20 cm per hour", "0"], e: "Decreasing." },
        { q: "Which situation is proportional?", o: ["Cost of apples at 12 pounds per kg", "Plumber: 50 + 30 per hour", "Taxi: 8 + 3 per km", "Candle: 20 − 2 per hour"], e: "Starts at 0." },
        { q: "In c = 50 + 30h, the 50 is the starting value.", t: true, e: "Fixed fee." }
      ]},
      { name: "True or false", questions: [
        { q: "In y = 3x + 2, the rate of change is 3.", t: true, e: "Coefficient." },
        { q: "In y = 3x + 2, the starting value is 3.", t: false, e: "2." },
        { q: "(1, 3), (2, 6), (3, 9) is proportional.", t: true, e: "y = 3x." },
        { q: "(1, 3), (2, 5), (3, 7) is proportional.", t: false, e: "y = 2x + 1." },
        { q: "A negative rate means y decreases as x increases.", t: true, e: "Decreasing." },
        { q: "In y = x + 8, y − x is always 8.", t: true, e: "Additive." },
        { q: "y = 10x and y = x + 10 are the same relationship.", t: false, e: "Different." },
        { q: "The rate in «20 pounds per ticket» is 20.", t: true, e: "Rate." },
        { q: "If y = 4x, then when x = 0, y = 4.", t: false, e: "y = 0." },
        { q: "Tables help us find the rule between variables.", t: true, e: "Method." }
      ]},
      { name: "Challenge", questions: [
        R("x: 3, 5, 7 → y: 10, 16, 22 (rule)", "y = 3x + 1", ["y = 2x + 4", "y = 6x", "y = x + 7"]),
        R("x: 10, 15, 20 → y: 2, 3, 4", "y = x ÷ 5", ["y = 5x", "y = x − 8", "y = x ÷ 2"]),
        R("x: 1, 3, 5 → y: 9, 5, 1", "y = 11 − 2x", ["y = 9 − x", "y = 2x + 7", "y = 10 − x"]),
        M("y = 3x + 1. y when x = 100…", 301, [300, 103]),
        M("A rule gives y = 25 when x = 5 and y = 35 when x = 7. Rate of change…", 5, [10, 2]),
        M("…starting value (y when x = 0)…", 0, [5, 25]),
        { q: "Which table is NOT a straight-line (constant rate) pattern?", o: ["(1, 1), (2, 4), (3, 9)", "(1, 2), (2, 4), (3, 6)", "(1, 5), (2, 7), (3, 9)", "(1, 10), (2, 8), (3, 6)"], e: "Squares grow unevenly." },
        { q: "Odd one out (rate 4): y = 4x, y = 4x + 1, y = x + 4, y = 4x − 3", o: ["y = x + 4", "y = 4x", "y = 4x + 1", "y = 4x − 3"], e: "Rate 1." },
        { q: "If y increases by 6 when x increases by 2, the rate is…", o: ["3", "6", "2", "12"], e: "6 ÷ 2." },
        { q: "Best summary of the lesson…", o: ["Use a table to find the rate of change and starting value, then write and describe the equation y = mx + b", "Rate is the starting value", "All relationships are proportional", "Tables can't show rules"], e: "Summary." }
      ]}
    ]
  });
})();
