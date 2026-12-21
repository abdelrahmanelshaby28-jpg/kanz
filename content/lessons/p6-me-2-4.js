(function () {
  const f = v => (v < 0 ? "−" + -v : String(v));
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const A = v => M(`|${f(v)}| = ?`, Math.abs(v), [-Math.abs(v) || 1, Math.abs(v) + 1], `Distance of ${f(v)} from 0.`);
  registerLesson({
    id: "p6-me-2-4",
    lang: "en",
    title: "Exploring and Comparing Absolute Value",
    intro: "How far is −7 from zero? 7 steps! That distance is called the absolute value. Let's use it to compare debts, depths and temperatures.",
    sections: [
      {
        icon: "📏", h: "Absolute value",
        html: `<p>The <b>absolute value</b> of a number is its <b>distance from 0</b> on the number line. We write it with bars: |−7| = 7, |7| = 7, |0| = 0.</p>` + numLineSVG(-7, 7, [{ v: -5, t: "−5", c: "#e5484d" }, { v: 5, t: "5", c: "#2f9e44" }], "absolute value") + `
        <div class="tip">💡 Distance is never negative, so absolute value is always <b>positive or zero</b>. Opposites have the same absolute value: |−5| = |5| = 5.</div>`
      },
      {
        icon: "⚖️", h: "Comparing absolute values",
        html: `<ul>
          <li>|−9| = 9 and |4| = 4 → |−9| &gt; |4| even though −9 &lt; 4.</li>
          <li>A debt of 50 pounds (−50) is bigger than a debt of 30 pounds (−30) because |−50| &gt; |−30|.</li>
          <li>A diver at −20 m is deeper than one at −12 m because |−20| &gt; |−12|.</li>
        </ul>`
      }
    ],
    terms: [
      { t: "absolute value", d: "the distance of a number from 0." },
      { t: "|x|", d: "the symbol for absolute value." },
      { t: "magnitude", d: "the size of a number, ignoring its sign." },
      { t: "opposites", d: "numbers with the same absolute value and different signs." }
    ],
    levels: [
      { name: "Find |x|", questions: [A(-7), A(7), A(0), A(-15), A(23), A(-100), A(-1), A(48), A(-36), A(-250)] },
      { name: "More |x|", questions: [M("|−3.5| = ?", 3.5, [-3.5, 3]), M("|2.75| = ?", 2.75, [-2.75, 2]), M("|−0.4| = ?", 0.4, [-0.4, 4]), M("|−12| + |5| = ?", 17, [7, -7]), M("|−8| − |−3| = ?", 5, [11, -5]), M("|−6| × 2 = ?", 12, [-12, 4]), M("|9| + |−9| = ?", 18, [0, 9]), M("|−20| ÷ |−4| = ?", 5, [-5, 16]), M("|4 − 10| = ?", 6, [-6, 14]), M("|−2| + |−3| + |−5| = ?", 10, [-10, 0])] },
      { name: "Concepts", questions: [
        { q: "The absolute value of a number is its distance from…", o: ["0", "1", "10", "−1"], e: "Definition." },
        { q: "Absolute value is never…", o: ["negative", "positive", "zero", "a number"], e: "Distance." },
        { q: "|−5| and |5| are…", o: ["equal", "opposites", "different", "negative"], e: "Both 5." },
        { q: "Which number has absolute value 8?", o: ["−8 and 8", "only 8", "only −8", "0"], e: "Two numbers." },
        { q: "The only number with absolute value 0…", o: ["0", "1", "−1", "none"], e: "Fact." },
        { q: "|−3| > |2|", t: true, e: "3 > 2." },
        { q: "|−3| < −2", t: false, e: "3 > −2." },
        { q: "The absolute value of a positive number is the number itself.", t: true, e: "Rule." },
        { q: "The absolute value of a negative number is its opposite.", t: true, e: "|−4| = 4." },
        { q: "|x| = −4 has a solution.", t: false, e: "Never negative." }
      ]},
      { name: "Compare", questions: [
        { q: "|−9| □ |4|", o: [">", "<", "=", "≤"], e: "9 > 4." },
        { q: "|−6| □ |6|", o: ["=", ">", "<", "≠"], e: "Both 6." },
        { q: "|−2| □ |−10|", o: ["<", ">", "=", "≥"], e: "2 < 10." },
        { q: "|3.5| □ |−3.05|", o: [">", "<", "=", "≤"], e: "3.5 > 3.05." },
        { q: "−9 □ 4", o: ["<", ">", "=", "≥"], e: "Negative < positive." },
        { q: "|−1/2| □ |1/4|", o: [">", "<", "=", "≤"], e: "0.5 > 0.25." },
        { q: "|0| □ |−1|", o: ["<", ">", "=", "≥"], e: "0 < 1." },
        { q: "|−7| □ 7", o: ["=", ">", "<", "≠"], e: "Both 7." },
        { q: "−|−5| □ −5", o: ["=", ">", "<", "≠"], e: "−5 = −5." },
        { q: "Which has the greatest absolute value?", o: ["−12", "10", "−8", "11"], e: "12." }
      ]},
      { name: "Order", questions: [
        { q: "Order by absolute value (least to greatest): −5, 3, −1, 4", o: ["−1, 3, 4, −5", "−5, −1, 3, 4", "3, 4, −5, −1", "−1, −5, 3, 4"], e: "1, 3, 4, 5." },
        { q: "The number with the smallest absolute value: −0.5, 0.3, −0.2, 1", o: ["−0.2", "−0.5", "0.3", "1"], e: "0.2." },
        { q: "The number with the greatest absolute value: −15, 12, −9, 14", o: ["−15", "12", "−9", "14"], e: "15." },
        { q: "Which two numbers have the same absolute value?", o: ["−3.5 and 3.5", "−3 and 5", "2 and 0.5", "−1 and 0"], e: "Opposites." },
        M("How many integers have absolute value less than 3?", 5, [3, 6], "−2, −1, 0, 1, 2."),
        M("How many integers have absolute value equal to 4?", 2, [1, 4], "−4 and 4."),
        M("Sum of the numbers with |x| = 6…", 0, [12, 6], "6 + (−6)."),
        M("Product of the numbers with |x| = 3…", -9, [9, 6], "3 × (−3)."),
        { q: "The number farthest from 0: −4.5, 4.4, −4.05, 4.49", o: ["−4.5", "4.4", "−4.05", "4.49"], e: "4.5." },
        { q: "Ordering by absolute value is the same as ordering the numbers.", t: false, e: "Signs matter for numbers." }
      ]},
      { name: "Real world", questions: [
        { q: "A debt of 50 pounds vs a debt of 30 pounds. Bigger debt?", o: ["50 pounds", "30 pounds", "same", "cannot tell"], e: "|−50| > |−30|." },
        { q: "Diver A at −20 m, diver B at −12 m. Who is deeper?", o: ["A", "B", "same", "cannot tell"], e: "|−20| > |−12|." },
        M("A balance of −75 pounds means a debt of…", 75, [-75, 0], "|−75|."),
        M("A submarine is at −350 m. How far below sea level?", 350, [-350, 35], "|−350|."),
        M("Temperature −12 °C is how many degrees from 0?", 12, [-12, 0], "|−12|."),
        { q: "Which elevation is farther from sea level: −80 m or 60 m?", o: ["−80 m", "60 m", "same", "cannot tell"], e: "80 > 60." },
        M("Change in score: −8 points. Size of the change…", 8, [-8, 0], "|−8|."),
        { q: "Which temperature is farther from 0: −7 °C or 5 °C?", o: ["−7 °C", "5 °C", "same", "cannot tell"], e: "7 > 5." },
        { q: "Ali owes 25 pounds; Omar owes 40 pounds. Who has the lower (smaller) balance number?", o: ["Omar (−40)", "Ali (−25)", "same", "cannot tell"], e: "−40 < −25." },
        { q: "A greater debt means a greater absolute value.", t: true, e: "Real world." }
      ]},
      { name: "Distance on the number line", questions: [
        M("Distance between −5 and 0…", 5, [-5, 0], "|−5|."),
        M("Distance between −3 and 4…", 7, [1, -7], "|−3| + |4|."),
        M("Distance between −9 and −2…", 7, [11, -7], "|−9| − |−2|."),
        M("Distance between 2.5 and −2.5…", 5, [0, 2.5], "2.5 + 2.5."),
        M("Distance between −10 and 10…", 20, [0, 10], "10 + 10."),
        M("Distance between −1.5 and 3…", 4.5, [1.5, 3]),
        M("A point is 6 units from 0 and is negative. It is…", -6, [6, 0]),
        M("Distance between −7 and −7…", 0, [14, 7]),
        { q: "Distance between two opposites equals twice the absolute value.", t: true, e: "e.g. −4, 4 → 8." },
        { q: "Distance can be a negative number.", t: false, e: "Never." }
      ]},
      { name: "True or false", questions: [
        { q: "|−12| = 12", t: true, e: "Distance." },
        { q: "|12| = −12", t: false, e: "12." },
        { q: "|−0.75| = 0.75", t: true, e: "Distance." },
        { q: "|−4| + |4| = 0", t: false, e: "8." },
        { q: "−8 < 3 but |−8| > |3|", t: true, e: "Both true." },
        { q: "If |a| = |b| then a = b always.", t: false, e: "Could be opposites." },
        { q: "Absolute value tells us the size of a number without its sign.", t: true, e: "Magnitude." },
        { q: "|0| = 0", t: true, e: "Fact." },
        { q: "|−1| > |−10|", t: false, e: "1 < 10." },
        { q: "The absolute value of −2/3 is 2/3.", t: true, e: "Distance." }
      ]},
      { name: "Absolute value with fractions", questions: [
        { q: "|−3/4| = ?", o: ["3/4", "−3/4", "4/3", "0"], e: "Distance." },
        { q: "|−1½| = ?", o: ["1½", "−1½", "½", "2"], e: "Distance." },
        { q: "|2/5| = ?", o: ["2/5", "−2/5", "5/2", "0"], e: "Positive stays." },
        { q: "Which is greater: |−2/3| or |1/2|?", o: ["|−2/3|", "|1/2|", "equal", "cannot tell"], e: "0.667 > 0.5." },
        { q: "Which is greater: |−0.25| or |1/4|?", o: ["equal", "|−0.25|", "|1/4|", "cannot tell"], e: "Both 0.25." },
        { q: "Order by absolute value: −1/2, 1/3, −3/4", o: ["1/3, −1/2, −3/4", "−3/4, −1/2, 1/3", "−1/2, 1/3, −3/4", "1/3, −3/4, −1/2"], e: "0.33, 0.5, 0.75." },
        M("|−1/2| + |1/2| = ?", 1, [0, 0.5]),
        M("|−0.6| − |0.2| = ?", 0.4, [0.8, -0.4]),
        { q: "|−5/8| = 5/8", t: true, e: "Distance." },
        { q: "|−0.1| > |−0.01|", t: true, e: "0.1 > 0.01." }
      ]},
      { name: "Challenge", questions: [
        { q: "If |x| = 9, x = ?", o: ["9 or −9", "only 9", "only −9", "0"], e: "Two values." },
        M("|−3| × |−4| = ?", 12, [-12, 7]),
        M("|5 − 12| + |12 − 5| = ?", 14, [0, 7]),
        M("Greatest integer with |x| ≤ 4…", 4, [-4, 5]),
        M("Least integer with |x| ≤ 4…", -4, [4, -5]),
        { q: "Which statement is always true?", o: ["|x| ≥ 0", "|x| > 0", "|x| = x", "|x| < 0"], e: "Distance ≥ 0." },
        { q: "Odd one out: |−3|, |3|, 3, −3", o: ["−3", "|−3|", "|3|", "3"], e: "Only −3 is negative." },
        M("−|−5| = ?", -5, [5, 0], "|−5| = 5, then the minus sign makes it −5."),
        { q: "Which pair has the same absolute value but different signs?", o: ["−2.4 and 2.4", "2.4 and 2.4", "−2 and −4", "0 and 2"], e: "Opposites." },
        { q: "Best summary of the lesson…", o: ["Absolute value is the distance from 0, so it's never negative; opposites have equal absolute values", "|−5| = −5", "Absolute value can be negative", "−9 > 4 because |−9| > |4|"], e: "Summary." }
      ]}
    ]
  });
})();
