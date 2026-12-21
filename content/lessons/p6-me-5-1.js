(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Substitute into the rule." });
  const IND = (sit, ind, dep, x1, x2) => ({ q: `${sit} The independent variable is…`, o: [ind, dep, x1, x2], e: `${dep} depends on ${ind}.` });
  const DEP = (sit, ind, dep, x1, x2) => ({ q: `${sit} The dependent variable is…`, o: [dep, ind, x1, x2], e: `${dep} depends on ${ind}.` });
  registerLesson({
    id: "p6-me-5-1",
    lang: "en",
    title: "The Relationship Between Dependent and Independent Variables",
    intro: "The more hours you work, the more money you earn. The money DEPENDS on the hours! Let's learn to spot the independent variable (the cause) and the dependent variable (the result).",
    sections: [
      {
        icon: "🔗", h: "Two kinds of variables",
        html: `<ul>
          <li>The <b>independent variable</b> is the one we choose or that changes on its own (input, the cause). Usually <b>x</b>.</li>
          <li>The <b>dependent variable</b> changes <b>because of</b> the independent variable (output, the result). Usually <b>y</b>.</li>
        </ul>
        <p>Test sentence: «<b>[dependent] depends on [independent]</b>». Money earned depends on hours worked ✔ (hours worked does not depend on money).</p>`
      },
      {
        icon: "📋", h: "Tables and rules",
        html: `<p>A pen costs 3 pounds. Cost (c) depends on the number of pens (p): <b>c = 3p</b>.</p>
        <div class="table-wrap"><table>
          <tr><th>pens p (independent)</th><td>1</td><td>2</td><td>3</td><td>4</td></tr>
          <tr><th>cost c (dependent)</th><td>3</td><td>6</td><td>9</td><td>12</td></tr>
        </table></div>
        <div class="tip">💡 In a table, the independent variable is usually in the first row/column, and the rule tells how to get the dependent value.</div>`
      }
    ],
    terms: [
      { t: "independent variable", d: "the input that we choose or that changes on its own (x)." },
      { t: "dependent variable", d: "the output that changes because of the input (y)." },
      { t: "rule (equation)", d: "shows how y depends on x, e.g. y = 3x." },
      { t: "input / output", d: "independent / dependent values." }
    ],
    levels: [
      { name: "Concepts", questions: [
        { q: "The variable that changes because of another is the…", o: ["dependent variable", "independent variable", "constant", "coefficient"], e: "Definition." },
        { q: "The variable we choose (the input) is the…", o: ["independent variable", "dependent variable", "constant", "output"], e: "Definition." },
        { q: "The dependent variable is also called the…", o: ["output", "input", "constant", "base"], e: "Vocabulary." },
        { q: "The independent variable is also called the…", o: ["input", "output", "result", "answer"], e: "Vocabulary." },
        { q: "Usually x is the … variable.", o: ["independent", "dependent", "constant", "unknown only"], e: "Convention." },
        { q: "Usually y is the … variable.", o: ["dependent", "independent", "constant", "input"], e: "Convention." },
        { q: "Test sentence to identify variables…", o: ["«[dependent] depends on [independent]»", "«[independent] depends on [dependent]»", "«x equals y»", "none"], e: "Tip." },
        { q: "In y = 5x, y depends on x.", t: true, e: "Rule." },
        { q: "The dependent variable causes the change in the independent one.", t: false, e: "The reverse." },
        { q: "A rule like c = 3p shows how c depends on p.", t: true, e: "Rule." }
      ]},
      { name: "Find the independent", questions: [
        IND("Money earned and hours worked.", "hours worked", "money earned", "the boss", "the bank"),
        IND("Number of pens bought and total cost.", "number of pens", "total cost", "the shop", "the colour"),
        IND("Distance travelled and time driving at 60 km/h.", "time", "distance", "the car", "the road"),
        IND("Plant height and days of watering.", "number of days", "plant height", "the pot", "the sun"),
        IND("Number of tickets and total price.", "number of tickets", "total price", "the cinema", "the film"),
        IND("Hours of study and test score.", "hours of study", "test score", "the teacher", "the school"),
        IND("Weight of fruit (kg) and its price.", "weight of fruit", "price", "the seller", "the bag"),
        IND("Number of people at a party and pizzas needed.", "number of people", "pizzas needed", "the oven", "the table"),
        IND("Minutes a tap runs and water used.", "minutes", "water used", "the tap", "the sink"),
        IND("Number of workers and time to finish a job.", "number of workers", "time to finish", "the job", "the boss")
      ]},
      { name: "Find the dependent", questions: [
        DEP("Money earned and hours worked.", "hours worked", "money earned", "the boss", "the bank"),
        DEP("Number of pens bought and total cost.", "number of pens", "total cost", "the shop", "the colour"),
        DEP("Distance travelled and time driving at 60 km/h.", "time", "distance", "the car", "the road"),
        DEP("Plant height and days of watering.", "number of days", "plant height", "the pot", "the sun"),
        DEP("Number of tickets and total price.", "number of tickets", "total price", "the cinema", "the film"),
        DEP("Hours of study and test score.", "hours of study", "test score", "the teacher", "the school"),
        DEP("Weight of fruit (kg) and its price.", "weight of fruit", "price", "the seller", "the bag"),
        DEP("Number of people at a party and pizzas needed.", "number of people", "pizzas needed", "the oven", "the table"),
        DEP("Minutes a tap runs and water used.", "minutes", "water used", "the tap", "the sink"),
        DEP("Number of workers and time to finish a job.", "number of workers", "time to finish", "the job", "the boss")
      ]},
      { name: "Depends on…", questions: [
        { q: "Which sentence is correct?", o: ["Total cost depends on the number of pens.", "The number of pens depends on the total cost.", "Neither depends on the other.", "Both are constants."], e: "Logic." },
        { q: "Which sentence is correct (electricity)?", o: ["The electricity bill depends on the units used.", "Units used depend on the bill.", "The bill is independent.", "None"], e: "Logic." },
        { q: "Which sentence is correct (growing children)?", o: ["Your height depends on your age (for children).", "Your age depends on your height.", "Age is dependent.", "Neither."], e: "Logic." },
        { q: "Which sentence is correct (squares)?", o: ["The area of a square depends on its side length.", "The side depends on the area only.", "Neither.", "Both constant."], e: "Logic." },
        { q: "Which sentence is correct (cars and wheels)?", o: ["The number of wheels depends on the number of cars.", "The number of cars depends on the wheels.", "Neither.", "Both constant."], e: "Logic." },
        { q: "Which pair has NO dependency?", o: ["your shoe size and your favourite colour", "hours worked and pay", "speed and distance", "items and cost"], e: "Unrelated." },
        { q: "Which other pair has NO dependency?", o: ["the day of the week and a student's name", "time and distance", "tickets and price", "kg and price"], e: "Unrelated." },
        { q: "In «a taxi fare depends on the distance», the dependent variable is…", o: ["the taxi fare", "the distance", "the taxi", "the driver"], e: "Fare." },
        { q: "In «the temperature of water depends on heating time», the independent is…", o: ["heating time", "temperature", "the water", "the pot"], e: "Time." },
        { q: "In a graph, the independent variable usually goes on the…", o: ["horizontal (x) axis", "vertical (y) axis", "title", "legend"], e: "Convention." }
      ]},
      { name: "Tables", questions: [
        M("c = 3p. When p = 1, c = ?", 3, [1, 4]),
        M("c = 3p. When p = 4, c = ?", 12, [7, 34]),
        M("c = 3p. When p = 10, c = ?", 30, [13, 310]),
        M("d = 60t. When t = 2, d = ?", 120, [62, 30]),
        M("d = 60t. When t = 5, d = ?", 300, [65, 12]),
        M("w = 4c (wheels). When c = 7, w = ?", 28, [11, 74]),
        M("y = x + 5. When x = 3, y = ?", 8, [15, 2]),
        M("y = x + 5. When x = 12, y = ?", 17, [60, 7]),
        M("y = 2x − 1. When x = 6, y = ?", 11, [13, 10]),
        M("y = 10 − x. When x = 4, y = ?", 6, [14, 40])
      ]},
      { name: "Find the rule", questions: [
        { q: "x: 1, 2, 3, 4 → y: 3, 6, 9, 12. Rule…", o: ["y = 3x", "y = x + 2", "y = x + 3", "y = 2x + 1"], e: "×3." },
        { q: "x: 1, 2, 3 → y: 6, 7, 8. Rule…", o: ["y = x + 5", "y = 6x", "y = 5x", "y = x + 6"], e: "+5." },
        { q: "x: 2, 4, 6 → y: 1, 2, 3. Rule…", o: ["y = x ÷ 2", "y = 2x", "y = x − 1", "y = x + 1"], e: "÷2." },
        { q: "x: 0, 1, 2 → y: 1, 3, 5. Rule…", o: ["y = 2x + 1", "y = x + 1", "y = 3x", "y = 2x"], e: "×2 +1." },
        { q: "x: 5, 6, 7 → y: 0, 1, 2. Rule…", o: ["y = x − 5", "y = x + 5", "y = 5x", "y = x ÷ 5"], e: "−5." },
        { q: "Hours: 1, 2, 3 → pay: 50, 100, 150. Rule…", o: ["pay = 50 × hours", "pay = hours + 50", "pay = 100 × hours", "pay = hours ÷ 50"], e: "×50." },
        { q: "Days: 0, 1, 2 → height: 10, 12, 14. Rule…", o: ["h = 10 + 2d", "h = 12d", "h = 2d", "h = d + 12"], e: "Start 10, +2." },
        { q: "Boxes: 1, 2, 3 → apples: 24, 48, 72. Rule…", o: ["a = 24b", "a = b + 24", "a = 48b", "a = 24 ÷ b"], e: "×24." },
        { q: "x: 1, 2, 3 → y: 1, 4, 9. Rule…", o: ["y = x²", "y = 3x", "y = x + 3", "y = 2x"], e: "Squares." },
        { q: "x: 10, 20, 30 → y: 5, 15, 25. Rule…", o: ["y = x − 5", "y = x ÷ 2", "y = x + 5", "y = 2x"], e: "−5." }
      ]},
      { name: "Missing values", questions: [
        M("y = 4x. If y = 20, x = ?", 5, [80, 16]),
        M("y = x + 7. If y = 15, x = ?", 8, [22, 7]),
        M("c = 3p. If c = 27, p = ?", 9, [81, 24]),
        M("d = 60t. If d = 240, t = ?", 4, [180, 300]),
        M("y = 2x + 1. If y = 9, x = ?", 4, [5, 19]),
        M("y = x ÷ 3. If y = 6, x = ?", 18, [2, 9]),
        M("pay = 50h. If pay = 400, h = ?", 8, [350, 20]),
        M("h = 10 + 2d. If h = 30, d = ?", 10, [20, 15]),
        M("a = 24b. If a = 120, b = ?", 5, [96, 6]),
        M("y = x − 5. If y = 0, x = ?", 5, [-5, 0])
      ]},
      { name: "Real world", questions: [
        M("A worker earns 40 pounds an hour. Earnings for 6 hours…", 240, [46, 34]),
        M("A car travels 80 km per hour. Distance in 3 hours…", 240, [83, 77]),
        M("A tap leaks 2 litres per hour. Water lost in 12 hours…", 24, [14, 6]),
        M("Each table seats 6 people. People at 9 tables…", 54, [15, 69]),
        M("A recipe needs 3 eggs per cake. Eggs for 8 cakes…", 24, [11, 83]),
        M("A taxi charges 5 + 3k. Cost for 10 km…", 35, [80, 18]),
        M("A phone has 100% battery and loses 8% per hour. After 5 hours…", 60, [40, 92]),
        M("A savings box has 20 pounds; Ali adds 15 each week. After 4 weeks…", 80, [140, 39]),
        { q: "In «earnings = 40 × hours», which variable is independent?", o: ["hours", "earnings", "40", "pounds"], e: "Input." },
        { q: "In «battery = 100 − 8h», which variable is dependent?", o: ["battery", "h", "100", "8"], e: "Output." }
      ]},
      { name: "True or false", questions: [
        { q: "The independent variable is the input.", t: true, e: "Definition." },
        { q: "In «score depends on study time», score is independent.", t: false, e: "Dependent." },
        { q: "In y = 3x + 2, x is independent.", t: true, e: "Input." },
        { q: "If the rule is y = 2x, doubling x doubles y.", t: true, e: "Proportional." },
        { q: "Shoe size depends on favourite food.", t: false, e: "Unrelated." },
        { q: "Total cost depends on quantity bought.", t: true, e: "Logic." },
        { q: "In a table, both variables must increase.", t: false, e: "e.g. battery decreases." },
        { q: "The dependent variable's value comes from the rule.", t: true, e: "Output." },
        { q: "x is always the dependent variable.", t: false, e: "Usually independent." },
        { q: "The number of pages read can depend on reading time.", t: true, e: "Logic." }
      ]},
      { name: "Challenge", questions: [
        { q: "A gym costs 30 pounds plus 10 pounds per visit (v). The rule for cost c…", o: ["c = 30 + 10v", "c = 40v", "c = 10 + 30v", "c = 30v + 10v"], e: "Fixed + rate." },
        M("…cost for 12 visits…", 150, [480, 370]),
        M("…number of visits if cost is 100…", 7, [10, 13]),
        { q: "Speed 50 km/h. Rule for distance d after t hours…", o: ["d = 50t", "d = t + 50", "d = 50 ÷ t", "t = 50d"], e: "Rate × time." },
        { q: "Which situation has the rule y = x + 3?", o: ["Hana is always 3 years older than her brother", "3 pens cost x", "x shared by 3", "3 times a number"], e: "Constant difference." },
        { q: "Which situation has the rule y = 3x?", o: ["Each bag holds 3 apples", "3 years older", "3 less than x", "x shared by 3"], e: "Rate 3." },
        { q: "Odd one out (y depends on x): (cost, items), (distance, time), (pay, hours), (eye colour, age)", o: ["(eye colour, age)", "(cost, items)", "(distance, time)", "(pay, hours)"], e: "No dependency." },
        { q: "If y = 5x and x increases by 1, y increases by…", o: ["5", "1", "x", "0"], e: "Rate." },
        { q: "If y = x + 5 and x increases by 1, y increases by…", o: ["1", "5", "6", "0"], e: "Same step." },
        { q: "Best summary of the lesson…", o: ["The dependent variable changes because of the independent variable; rules and tables show how", "Both variables are always constants", "x always depends on y", "Variables are never related"], e: "Summary." }
      ]}
    ]
  });
})();
