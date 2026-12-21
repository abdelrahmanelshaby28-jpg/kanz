(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const DEC = (n, d) => M(`${n}/${d} as a decimal = ?`, n / d, [d / n, n / d + 0.1, n / (d * 10)], `${n} ÷ ${d}.`);
  registerLesson({
    id: "p6-me-2-2",
    lang: "en",
    title: "Analyzing Rational Numbers by Using Models",
    intro: "Half a pizza, −0.75 on a thermometer, 2¼ hours… All of these are rational numbers! Let's model them, write them as fractions and decimals, and place them on the number line.",
    sections: [
      {
        icon: "🍕", h: "What is a rational number?",
        html: `<p>A <b>rational number</b> is any number that can be written as a/b where a and b are integers and <b>b ≠ 0</b>.</p>
        <ul>
          <li>Integers: 5 = 5/1, −3 = −3/1</li>
          <li>Fractions: 3/4, −2/5</li>
          <li>Decimals: 0.5 = 1/2, −1.25 = −5/4</li>
          <li>Mixed numbers: 2¼ = 9/4</li>
        </ul>
        <div class="tip">💡 Every integer is a rational number, but not every rational number is an integer.</div>`
      },
      {
        icon: "🧱", h: "Models and the number line",
        html: `<p>A fraction model shows parts of a whole: 3/4 = 3 shaded parts out of 4 equal parts.</p>
        <p>On the number line, −3/4 is between −1 and 0, three quarters of the way from 0 to −1.</p>` + numLineSVG(-2, 2, [{ v: -0.75, t: "−3/4", c: "#e5484d" }, { v: 1.5, t: "1½", c: "#2f9e44" }], "number line") + `
        <p><b>Converting:</b> fraction → decimal: divide (3/4 = 3 ÷ 4 = 0.75). Mixed → improper: 2¼ = (2 × 4 + 1)/4 = 9/4.</p>`
      }
    ],
    terms: [
      { t: "rational number", d: "a number that can be written a/b, b ≠ 0." },
      { t: "improper fraction", d: "numerator ≥ denominator, e.g. 9/4." },
      { t: "mixed number", d: "a whole number and a fraction, e.g. 2¼." },
      { t: "equivalent fractions", d: "fractions with the same value, e.g. 1/2 = 2/4." },
      { t: "decimal", d: "a number with a decimal point, e.g. 0.75." }
    ],
    levels: [
      { name: "Rational numbers", questions: [
        { q: "A rational number can be written as a/b where…", o: ["b ≠ 0", "a ≠ 0", "a = b", "b = 0"], e: "Definition." },
        { q: "Which is a rational number?", o: ["−3/7", "5/0", "none", "all are not"], e: "b ≠ 0." },
        { q: "5 can be written as…", o: ["5/1", "1/5", "0/5", "5/0"], e: "Integer." },
        { q: "0.5 equals…", o: ["1/2", "1/5", "5/1", "2/5"], e: "Half." },
        { q: "Every integer is a rational number.", t: true, e: "n = n/1." },
        { q: "Every rational number is an integer.", t: false, e: "e.g. 1/2." },
        { q: "−0.25 is a rational number.", t: true, e: "= −1/4." },
        { q: "Which is NOT a rational number written correctly?", o: ["7/0", "7/1", "−7/2", "0/7"], e: "Division by 0." },
        { q: "0 is a rational number.", t: true, e: "0 = 0/1." },
        { q: "Which set contains only rational numbers?", o: ["−2, 1/3, 0.4", "1/0, 2, 3", "2/0, 0/2", "none"], e: "No zero denominators." }
      ]},
      { name: "Fractions → decimals", questions: [DEC(3, 4), DEC(1, 2), DEC(1, 4), DEC(2, 5), DEC(3, 10), DEC(7, 20), DEC(1, 8), DEC(9, 25), DEC(4, 5), DEC(3, 8)] },
      { name: "Decimals → fractions", questions: [
        { q: "0.75 = ?", o: ["3/4", "7/5", "75/10", "1/75"], e: "75/100." },
        { q: "0.2 = ?", o: ["1/5", "2/100", "1/2", "2/5"], e: "2/10." },
        { q: "0.6 = ?", o: ["3/5", "6/100", "1/6", "2/3"], e: "6/10." },
        { q: "1.5 = ?", o: ["3/2", "15/100", "1/5", "5/3"], e: "15/10." },
        { q: "0.05 = ?", o: ["1/20", "5/10", "1/5", "1/50"], e: "5/100." },
        { q: "2.25 = ?", o: ["9/4", "225/10", "2/25", "4/9"], e: "225/100." },
        { q: "−0.4 = ?", o: ["−2/5", "2/5", "−4/100", "−1/4"], e: "−4/10." },
        { q: "0.125 = ?", o: ["1/8", "1/125", "125/100", "1/80"], e: "125/1000." },
        { q: "−1.75 = ?", o: ["−7/4", "7/4", "−17/5", "−1/75"], e: "−175/100." },
        { q: "0.01 = ?", o: ["1/100", "1/10", "10/1", "1/1000"], e: "Hundredth." }
      ]},
      { name: "Mixed ↔ improper", questions: [
        { q: "2¼ = ?", o: ["9/4", "6/4", "8/4", "2/4"], e: "2 × 4 + 1." },
        { q: "1⅔ = ?", o: ["5/3", "4/3", "3/5", "2/3"], e: "1 × 3 + 2." },
        { q: "3½ = ?", o: ["7/2", "6/2", "5/2", "3/2"], e: "3 × 2 + 1." },
        { q: "11/4 = ?", o: ["2¾", "3¼", "2¼", "1¾"], e: "11 ÷ 4 = 2 R 3." },
        { q: "7/3 = ?", o: ["2⅓", "3⅓", "1⅓", "2⅔"], e: "7 ÷ 3 = 2 R 1." },
        { q: "−5/2 = ?", o: ["−2½", "2½", "−3½", "−1½"], e: "Negative." },
        { q: "4⅕ = ?", o: ["21/5", "20/5", "9/5", "4/5"], e: "4 × 5 + 1." },
        { q: "13/5 = ?", o: ["2⅗", "3⅖", "2⅖", "1⅗"], e: "13 ÷ 5 = 2 R 3." },
        { q: "An improper fraction has numerator ≥ denominator.", t: true, e: "Definition." },
        { q: "2¼ = 2.25", t: true, e: "1/4 = 0.25." }
      ]},
      { name: "Equivalent fractions", questions: [
        M("1/2 = □/8, □ = ?", 4, [2, 8], "× 4."),
        M("3/4 = □/12, □ = ?", 9, [3, 12], "× 3."),
        M("2/5 = □/20, □ = ?", 8, [4, 10], "× 4."),
        M("6/9 = 2/□, □ = ?", 3, [9, 6], "÷ 3."),
        M("10/15 = □/3, □ = ?", 2, [5, 3], "÷ 5."),
        { q: "Which fraction equals 1/3?", o: ["4/12", "3/10", "2/3", "1/6"], e: "× 4." },
        { q: "Simplest form of 12/16…", o: ["3/4", "6/8", "2/3", "4/3"], e: "÷ 4." },
        { q: "Simplest form of 18/24…", o: ["3/4", "9/12", "2/3", "6/8"], e: "÷ 6." },
        { q: "2/3 = 6/9", t: true, e: "× 3." },
        { q: "3/5 = 5/3", t: false, e: "Different values." }
      ]},
      { name: "Number line", questions: [
        { q: "−3/4 lies between…", o: ["−1 and 0", "0 and 1", "−2 and −1", "1 and 2"], e: "Number line." },
        { q: "1½ lies between…", o: ["1 and 2", "0 and 1", "−2 and −1", "2 and 3"], e: "Number line." },
        { q: "−2.5 lies between…", o: ["−3 and −2", "−2 and −1", "2 and 3", "−4 and −3"], e: "Number line." },
        { q: "Which point is closest to 0?", o: ["−0.1", "−1", "0.9", "1.5"], e: "Distance 0.1." },
        { q: "Which is to the left of −1?", o: ["−1.5", "−0.5", "0", "0.5"], e: "Smaller." },
        M("Halfway between 0 and 1 is…", 0.5, [1, 0.25], "1/2."),
        M("Halfway between −1 and 0 is…", -0.5, [0.5, -1], "−1/2."),
        M("Halfway between 2 and 3 is…", 2.5, [2, 3.5], "2½."),
        { q: "On the number line, 0.5 and 1/2 are at the same point.", t: true, e: "Equal." },
        { q: "−1/2 is to the right of 0.", t: false, e: "Left." }
      ]},
      { name: "Models", questions: [
        { q: "A pizza cut into 8 equal slices; 3 are eaten. Fraction eaten…", o: ["3/8", "5/8", "3/5", "8/3"], e: "3 of 8." },
        { q: "…fraction left…", o: ["5/8", "3/8", "8/5", "5/3"], e: "8 − 3." },
        { q: "A bar is divided into 10 parts; 7 are shaded. As a decimal…", o: ["0.7", "0.07", "7.0", "0.3"], e: "7/10." },
        { q: "A grid of 100 squares has 45 shaded. Decimal…", o: ["0.45", "4.5", "0.045", "0.55"], e: "45/100." },
        { q: "Two whole bars and half of another bar shaded…", o: ["2½", "½", "3½", "2"], e: "2 + 1/2." },
        { q: "A thermometer shows 0.75 below zero. Rational number…", o: ["−0.75", "0.75", "−7.5", "−0.075"], e: "Below zero." },
        { q: "5 shaded parts out of 4 equal parts per whole (more than one whole)…", o: ["5/4", "4/5", "1/4", "5"], e: "Improper." },
        { q: "1/4 of 20 = ?", o: ["5", "4", "80", "16"], e: "20 ÷ 4." },
        M("3/5 of 25 = ?", 15, [5, 20], "25 ÷ 5 × 3."),
        M("2/3 of 18 = ?", 12, [6, 9], "18 ÷ 3 × 2.")
      ]},
      { name: "True or false", questions: [
        { q: "3/4 = 0.75", t: true, e: "3 ÷ 4." },
        { q: "1/8 = 0.8", t: false, e: "0.125." },
        { q: "−2 is a rational number.", t: true, e: "−2/1." },
        { q: "9/4 = 2¼", t: true, e: "2 R 1." },
        { q: "0.3 = 3/100", t: false, e: "3/10." },
        { q: "−0.5 = −1/2", t: true, e: "Equal." },
        { q: "A mixed number can be written as an improper fraction.", t: true, e: "Rule." },
        { q: "4/0 is a rational number.", t: false, e: "b ≠ 0." },
        { q: "1.2 = 6/5", t: true, e: "12/10." },
        { q: "−3/4 > 0", t: false, e: "Negative." }
      ]},
      { name: "Opposites & negatives", questions: [
        M("Opposite of 3/4 as a decimal…", -0.75, [0.75, -0.25]),
        M("Opposite of −2.5…", 2.5, [-2.5, 0]),
        { q: "Opposite of 1⅓…", o: ["−1⅓", "1⅓", "−3/4", "3/4"], e: "Change the sign." },
        { q: "−1/2 written as a decimal…", o: ["−0.5", "−0.2", "0.5", "−1.2"], e: "1 ÷ 2." },
        { q: "−3/5 written as a decimal…", o: ["−0.6", "−0.35", "0.6", "−3.5"], e: "3 ÷ 5." },
        { q: "−0.8 as a fraction in simplest form…", o: ["−4/5", "−8/100", "4/5", "−8/5"], e: "8/10." },
        { q: "Which is the opposite of −0.25?", o: ["1/4", "−1/4", "−4", "4"], e: "0.25." },
        { q: "A rational number and its opposite add up to…", o: ["0", "1", "double the number", "−1"], e: "a + (−a) = 0." },
        { q: "−7/2 = −3.5", t: true, e: "7 ÷ 2." },
        { q: "The opposite of a negative fraction is positive.", t: true, e: "Sign changes." }
      ]},
      { name: "Challenge", questions: [
        { q: "Which fraction is between 1/2 and 1?", o: ["3/4", "1/4", "1/3", "5/4"], e: "0.75." },
        { q: "Which decimal is between −1 and −0.5?", o: ["−0.75", "−0.25", "−1.25", "0.75"], e: "Number line." },
        M("How many quarters are in 3?", 12, [4, 7], "3 × 4."),
        M("How many tenths are in 2.5?", 25, [5, 20], "2.5 × 10."),
        { q: "Write 0.375 as a fraction.", o: ["3/8", "3/75", "375/100", "8/3"], e: "375/1000." },
        { q: "Write −1¼ as a decimal.", o: ["−1.25", "−1.4", "1.25", "−0.25"], e: "1/4 = 0.25." },
        { q: "Odd one out: 1/2, 0.5, 2/4, 0.25", o: ["0.25", "1/2", "0.5", "2/4"], e: "Not 1/2." },
        { q: "Odd one out: 3/4, 0.75, 6/8, 0.34", o: ["0.34", "3/4", "0.75", "6/8"], e: "Not 3/4." },
        { q: "Odd one out: −2, 3, 1/2, 5/0", o: ["5/0", "−2", "3", "1/2"], e: "Not rational." },
        { q: "Best summary of the lesson…", o: ["Rational numbers are a/b with b ≠ 0; we can model them, convert fractions and decimals, and place them on the number line", "Only fractions are rational", "Decimals are not rational", "5/0 is rational"], e: "Summary." }
      ]}
    ]
  });
})();
