(function () {
  const f = v => (v < 0 ? "−" + -v : String(v));
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const CMP = (a, b) => ({ q: `${f(a)} □ ${f(b)}`, o: [a < b ? "<" : a > b ? ">" : "=", a < b ? ">" : "<", "=", "cannot tell"].filter((v, i, arr) => arr.indexOf(v) === i).concat(["≠ only"]).slice(0, 4), e: `On the number line, ${f(a < b ? a : b)} is to the left.` });
  registerLesson({
    id: "p6-me-2-1",
    lang: "en",
    title: "Using a Number Line to Describe Data and Compare Numbers",
    intro: "−5 °C in winter, 20 m below sea level, a debt of 30 pounds… Negative numbers are everywhere! The number line helps us describe them and compare them.",
    sections: [
      {
        icon: "↔️", h: "Positive and negative numbers",
        html: `<p>Numbers to the <b>right</b> of zero are <b>positive</b>; numbers to the <b>left</b> are <b>negative</b>. Zero is neither positive nor negative.</p>` + numLineSVG(-5, 5, [{ v: -3, t: "−3", c: "#e5484d" }, { v: 2, t: "2", c: "#2f9e44" }], "number line") + `
        <p><b>Integers:</b> …, −3, −2, −1, 0, 1, 2, 3, … <b>Opposites</b> are at the same distance from 0 on opposite sides: 4 and −4.</p>`
      },
      {
        icon: "🌡️", h: "Describing real data",
        html: `<div class="table-wrap"><table>
          <tr><th>Situation</th><th>Number</th></tr>
          <tr><td>5 degrees below zero</td><td>−5</td></tr>
          <tr><td>30 m above sea level</td><td>+30</td></tr>
          <tr><td>20 m below sea level</td><td>−20</td></tr>
          <tr><td>a deposit of 100 pounds</td><td>+100</td></tr>
          <tr><td>a withdrawal / loss of 40 pounds</td><td>−40</td></tr>
          <tr><td>a gain of 7 yards</td><td>+7</td></tr>
        </table></div>`
      },
      {
        icon: "⚖️", h: "Comparing with the number line",
        html: `<p>The number on the <b>right</b> is <b>greater</b>. So −2 &gt; −6, 0 &gt; −1, 3 &gt; −10.</p>
        <div class="tip">💡 Any positive number is greater than any negative number. For negatives, the one closer to 0 is greater.</div>`
      }
    ],
    terms: [
      { t: "positive number", d: "a number greater than 0." },
      { t: "negative number", d: "a number less than 0." },
      { t: "integers", d: "whole numbers and their opposites: …, −2, −1, 0, 1, 2, …" },
      { t: "opposites", d: "two numbers at the same distance from 0, e.g. 4 and −4." },
      { t: "sea level", d: "the zero point for heights and depths." }
    ],
    levels: [
      { name: "Positive or negative?", questions: [
        M("5 degrees below zero is written…", -5, [5, 0], "Below zero → negative."),
        M("30 m above sea level…", 30, [-30, 0], "Above → positive."),
        M("20 m below sea level…", -20, [20, 0], "Below → negative."),
        M("A deposit of 100 pounds…", 100, [-100, 0], "Deposit → positive."),
        M("A loss of 40 pounds…", -40, [40, 0], "Loss → negative."),
        M("A gain of 7 points…", 7, [-7, 0], "Gain → positive."),
        M("3 floors underground…", -3, [3, 0], "Below ground → negative."),
        M("A temperature rise of 6 degrees…", 6, [-6, 0], "Rise → positive."),
        { q: "Zero is…", o: ["neither positive nor negative", "positive", "negative", "both"], e: "Fact." },
        { q: "Numbers to the left of zero are negative.", t: true, e: "Number line." }
      ]},
      { name: "Opposites", questions: [M("Opposite of 4…", -4, [4, 0]), M("Opposite of −9…", 9, [-9, 0]), M("Opposite of 15…", -15, [15, 51]), M("Opposite of −1…", 1, [-1, 0]), M("Opposite of 0…", 0, [1, -1]), M("Opposite of 100…", -100, [100, 0]), M("Opposite of the opposite of 7…", 7, [-7, 0]), { q: "Opposites are at the same distance from…", o: ["0", "1", "10", "−1"], e: "Definition." }, { q: "The opposite of a negative number is positive.", t: true, e: "e.g. −3 → 3." }, { q: "−5 and 5 are opposites.", t: true, e: "Same distance from 0." }] },
      { name: "Compare 1", questions: [CMP(-2, -6), CMP(0, -1), CMP(3, -10), CMP(-7, -3), CMP(-4, 4), CMP(-1, 0), CMP(5, 2), CMP(-8, -8), CMP(-12, -21), CMP(6, -6)] },
      { name: "Compare 2", questions: [CMP(-15, -5), CMP(-100, 1), CMP(0, 0), CMP(9, -9), CMP(-30, -29), CMP(2, -20), CMP(-6, -60), CMP(-11, -1), CMP(7, 17), CMP(-4, -40)] },
      { name: "Number line", questions: [
        { q: "On the number line, the greater number is on the…", o: ["right", "left", "top", "bottom"], e: "Rule." },
        { q: "Which is greater: −2 or −6?", o: ["−2", "−6", "they are equal", "cannot tell"], e: "Closer to 0." },
        M("The integer just to the left of −4…", -5, [-3, 4], "One step left."),
        M("The integer just to the right of −1…", 0, [-2, 1], "One step right."),
        M("How many integers are between −3 and 3 (not including them)?", 5, [6, 7], "−2, −1, 0, 1, 2."),
        M("Distance from −4 to 3 on the number line…", 7, [1, -1], "4 + 3."),
        M("Distance from −8 to −2…", 6, [10, -6], "8 − 2."),
        M("Move 5 to the right from −2. You reach…", 3, [-7, 7], "−2 + 5."),
        M("Move 4 to the left from 1. You reach…", -3, [5, 3], "1 − 4."),
        { q: "Every positive number is greater than every negative number.", t: true, e: "Rule." }
      ]},
      { name: "Order", questions: [
        { q: "Order from least to greatest: 3, −5, 0, −1", o: ["−5, −1, 0, 3", "−1, −5, 0, 3", "0, −1, 3, −5", "3, 0, −1, −5"], e: "Left to right." },
        { q: "Order from greatest to least: −2, 4, −7, 1", o: ["4, 1, −2, −7", "−7, −2, 1, 4", "4, −7, 1, −2", "1, 4, −2, −7"], e: "Right to left." },
        { q: "The least number: −8, −3, 0, 2", o: ["−8", "−3", "0", "2"], e: "Farthest left." },
        { q: "The greatest number: −10, −4, −9, −15", o: ["−4", "−10", "−9", "−15"], e: "Closest to 0." },
        { q: "Order from least to greatest: −12, −20, −2", o: ["−20, −12, −2", "−2, −12, −20", "−12, −20, −2", "−20, −2, −12"], e: "Left to right." },
        { q: "Which list is in increasing order?", o: ["−6, −4, 0, 5", "5, 0, −4, −6", "−4, −6, 0, 5", "0, −4, −6, 5"], e: "Increasing." },
        { q: "Which list is in decreasing order?", o: ["9, 2, −3, −8", "−8, −3, 2, 9", "2, 9, −3, −8", "9, −3, 2, −8"], e: "Decreasing." },
        M("The greatest negative integer…", -1, [0, -10], "Closest to 0."),
        M("The smallest positive integer…", 1, [0, -1], "1."),
        { q: "−3 is between −4 and −2.", t: true, e: "Number line." }
      ]},
      { name: "Real data", questions: [
        { q: "Cairo is 23 °C and Moscow is −8 °C. Which is colder?", o: ["Moscow", "Cairo", "same", "cannot tell"], e: "−8 < 23." },
        { q: "A diver is at −15 m and a fish at −22 m. Who is deeper?", o: ["the fish", "the diver", "same", "cannot tell"], e: "−22 < −15." },
        M("The temperature was −3 °C and rose 5 degrees. New temperature?", 2, [-8, 8], "−3 + 5."),
        M("The temperature was 4 °C and fell 9 degrees. New temperature?", -5, [13, 5], "4 − 9."),
        M("A lift goes from floor 2 down 5 floors. It reaches floor…", -3, [7, 3], "2 − 5."),
        M("Ali had 50 pounds and spent 70 pounds on credit. His balance…", -20, [20, 120], "50 − 70."),
        M("Difference between 10 °C and −6 °C…", 16, [4, -16], "10 − (−6)."),
        { q: "The Dead Sea shore is about 430 m below sea level. Written as…", o: ["−430 m", "+430 m", "430 m above", "0 m"], e: "Below → negative." },
        { q: "Which temperature is warmest: −5, −1, −12, −7?", o: ["−1", "−5", "−12", "−7"], e: "Greatest." },
        { q: "A football team lost 3 yards. We write −3.", t: true, e: "Loss → negative." }
      ]},
      { name: "Symbols", questions: [
        { q: "«−4 is less than 2» written with symbols…", o: ["−4 < 2", "−4 > 2", "2 < −4", "−4 = 2"], e: "<." },
        { q: "«0 is greater than −9»…", o: ["0 > −9", "0 < −9", "−9 > 0", "0 = −9"], e: ">." },
        { q: "The symbol «>» means…", o: ["is greater than", "is less than", "equals", "is not"], e: "Symbol." },
        { q: "The symbol «<» means…", o: ["is less than", "is greater than", "equals", "plus"], e: "Symbol." },
        { q: "Which statement is true?", o: ["−7 < −2", "−7 > −2", "−2 < −7", "−7 = −2"], e: "Left is smaller." },
        { q: "Which statement is false?", o: ["−1 < −3", "−3 < −1", "0 > −3", "1 > −1"], e: "−1 > −3." },
        { q: "Which statement about −10 and 1 is true?", o: ["−10 < 1", "1 < −10", "−10 > 1", "−10 = 10"], e: "Positive > negative." },
        { q: "−5 > −50", t: true, e: "Closer to 0." },
        { q: "−20 > −2", t: false, e: "−20 < −2." },
        { q: "0 < −1", t: false, e: "0 > −1." }
      ]},
      { name: "True or false", questions: [
        { q: "−8 is to the right of −3 on the number line.", t: false, e: "Left." },
        { q: "The opposite of 0 is 0.", t: true, e: "Fact." },
        { q: "All integers are positive.", t: false, e: "There are negatives." },
        { q: "−1 is the greatest negative integer.", t: true, e: "Closest to 0." },
        { q: "Temperatures below 0 are written with a minus sign.", t: true, e: "Notation." },
        { q: "A withdrawal from a bank is a positive number.", t: false, e: "Negative." },
        { q: "−6 and 6 are the same distance from 0.", t: true, e: "Opposites." },
        { q: "Between −2 and 2 there are 3 integers.", t: true, e: "−1, 0, 1." },
        { q: "−100 is greater than −99.", t: false, e: "−100 < −99." },
        { q: "Sea level is represented by 0.", t: true, e: "Zero point." }
      ]},
      { name: "Challenge", questions: [
        M("Sum of an integer and its opposite…", 0, [1, -1], "a + (−a)."),
        M("How many integers from −5 to 5 (inclusive)?", 11, [10, 12], "5 + 1 + 5."),
        M("The integer halfway between −6 and 2…", -2, [-4, 2], "(−6 + 2) ÷ 2."),
        M("x is 3 units from 0 and negative. x = ?", -3, [3, 0], "Left of 0."),
        M("Distance between −15 and 15…", 30, [0, 15], "15 + 15."),
        { q: "Which pair are opposites?", o: ["−7 and 7", "−7 and −7", "7 and 1/7", "−7 and 0"], e: "Definition." },
        { q: "If a > b, then on the number line a is…", o: ["to the right of b", "to the left of b", "the same as b", "below b"], e: "Rule." },
        { q: "Odd one out: −3, −1, 0, −7", o: ["0", "−3", "−1", "−7"], e: "Not negative." },
        { q: "Which situation is represented by a positive number?", o: ["climbing 200 m up a mountain", "a debt of 50 pounds", "3 °C below zero", "diving 10 m"], e: "Up → positive." },
        { q: "Best summary of the lesson…", o: ["Negative numbers are left of 0, positive right; the number on the right is greater; opposites are equally far from 0", "Negative numbers are greater than positive", "Zero is positive", "−1 < −10"], e: "Summary." }
      ]}
    ]
  });
})();
