(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const sym = (a, b) => (a < b ? "<" : a > b ? ">" : "=");
  const C = (sa, a, sb, b) => {
    const r = sym(a, b);
    return { q: `${sa} □ ${sb}`, o: [r].concat(["<", ">", "="].filter(x => x !== r)).concat(["≥"]).slice(0, 4), e: `${sa} = ${a}, ${sb} = ${b}.` };
  };
  registerLesson({
    id: "p6-me-2-3",
    lang: "en",
    title: "Comparing and Ordering Rational Numbers",
    intro: "Which is colder: −1.5 °C or −1¼ °C? Which is bigger: 3/5 or 0.62? Let's compare and order fractions, decimals and negative numbers like a pro.",
    sections: [
      {
        icon: "⚖️", h: "Strategies",
        html: `<ol>
          <li><b>Same form:</b> change all numbers to decimals (or all to fractions with a common denominator).</li>
          <li><b>Number line:</b> the number on the right is greater.</li>
          <li><b>Signs first:</b> a positive number is greater than any negative number.</li>
          <li><b>Two negatives:</b> the one closer to 0 is greater: −1.25 &gt; −1.5.</li>
        </ol>
        <p><b>Example:</b> 3/5 = 0.6 and 0.62 → 0.6 &lt; 0.62 → 3/5 &lt; 0.62.</p>
        <p><b>Example:</b> −2/3 and −3/4 → −8/12 and −9/12 → −2/3 &gt; −3/4.</p>`
      },
      {
        icon: "📶", h: "Ordering",
        html: `<p>Order −0.5, 1/4, −1, 0.3: decimals −0.5, 0.25, −1, 0.3 → <b>least to greatest: −1, −0.5, 1/4, 0.3</b>.</p>`
      }
    ],
    terms: [
      { t: "compare", d: "decide which number is greater or less." },
      { t: "order", d: "arrange numbers from least to greatest or greatest to least." },
      { t: "ascending", d: "from least to greatest." },
      { t: "descending", d: "from greatest to least." },
      { t: "common denominator", d: "a shared denominator to compare fractions." }
    ],
    levels: [
      { name: "Fractions", questions: [C("3/5", 0.6, "4/5", 0.8), C("2/3", 2 / 3, "3/4", 0.75), C("5/8", 0.625, "1/2", 0.5), C("3/10", 0.3, "1/4", 0.25), C("2/4", 0.5, "1/2", 0.5), C("7/9", 7 / 9, "5/6", 5 / 6), C("1/3", 1 / 3, "2/7", 2 / 7), C("4/5", 0.8, "7/10", 0.7), C("3/8", 0.375, "2/5", 0.4), C("5/6", 5 / 6, "10/12", 10 / 12)] },
      { name: "Decimals", questions: [C("0.6", 0.6, "0.62", 0.62), C("1.5", 1.5, "1.45", 1.45), C("0.09", 0.09, "0.1", 0.1), C("2.30", 2.3, "2.3", 2.3), C("0.75", 0.75, "0.705", 0.705), C("3.01", 3.01, "3.1", 3.1), C("0.5", 0.5, "0.49", 0.49), C("4.2", 4.2, "4.19", 4.19), C("0.33", 0.33, "0.3", 0.3), C("1.08", 1.08, "1.8", 1.8)] },
      { name: "Negatives", questions: [C("−1.5", -1.5, "−1.25", -1.25), C("−2/3", -2 / 3, "−3/4", -0.75), C("−0.4", -0.4, "−0.04", -0.04), C("−5", -5, "−4.9", -4.9), C("−1/2", -0.5, "−0.5", -0.5), C("−3.2", -3.2, "−3.25", -3.25), C("−7/8", -0.875, "−1", -1), C("−0.1", -0.1, "0.01", 0.01), C("−2½", -2.5, "−2.05", -2.05), C("−6/5", -1.2, "−1.1", -1.1)] },
      { name: "Mixed forms", questions: [C("3/5", 0.6, "0.62", 0.62), C("1/4", 0.25, "0.3", 0.3), C("0.75", 0.75, "3/4", 0.75), C("2¼", 2.25, "2.3", 2.3), C("−1/4", -0.25, "−0.3", -0.3), C("0.8", 0.8, "7/8", 0.875), C("1⅕", 1.2, "1.25", 1.25), C("−0.6", -0.6, "−3/5", -0.6), C("5/2", 2.5, "2.45", 2.45), C("−1¾", -1.75, "−1.7", -1.7)] },
      { name: "Least and greatest", questions: [
        { q: "The greatest: 0.5, 2/3, 0.6, 3/5", o: ["2/3", "0.5", "0.6", "3/5"], e: "0.667." },
        { q: "The least: −0.5, −1/4, −0.7, −2/3", o: ["−0.7", "−0.5", "−1/4", "−2/3"], e: "Farthest left." },
        { q: "The greatest: −3, −2.9, −3.1, −2.99", o: ["−2.9", "−3", "−3.1", "−2.99"], e: "Closest to 0." },
        { q: "The least: 1.2, 1.02, 1.21, 1.12", o: ["1.02", "1.2", "1.21", "1.12"], e: "Smallest." },
        { q: "The greatest: 3/4, 4/5, 5/6, 2/3", o: ["5/6", "3/4", "4/5", "2/3"], e: "0.833." },
        { q: "The least: −1/2, −1/3, −1/4, −1/5", o: ["−1/2", "−1/3", "−1/4", "−1/5"], e: "−0.5." },
        { q: "The greatest: −0.01, −0.1, −1, −0.001", o: ["−0.001", "−0.01", "−0.1", "−1"], e: "Closest to 0." },
        { q: "The least: 0, −0.5, 0.5, −1/4", o: ["−0.5", "0", "0.5", "−1/4"], e: "Left." },
        { q: "The greatest: 7/10, 0.69, 0.71, 2/3", o: ["0.71", "7/10", "0.69", "2/3"], e: "0.71." },
        { q: "The least: 1¼, 1.3, 5/4, 1.24", o: ["1.24", "1¼", "1.3", "5/4"], e: "1.24 < 1.25." }
      ]},
      { name: "Ordering", questions: [
        { q: "Least to greatest: −0.5, 1/4, −1, 0.3", o: ["−1, −0.5, 1/4, 0.3", "−0.5, −1, 1/4, 0.3", "1/4, 0.3, −0.5, −1", "−1, 1/4, −0.5, 0.3"], e: "Decimals." },
        { q: "Greatest to least: 2/5, 0.35, 1/2, 0.45", o: ["1/2, 0.45, 2/5, 0.35", "0.35, 2/5, 0.45, 1/2", "1/2, 2/5, 0.45, 0.35", "0.45, 1/2, 2/5, 0.35"], e: "0.5, 0.45, 0.4, 0.35." },
        { q: "Least to greatest: −2, −2.5, −1.5, −3", o: ["−3, −2.5, −2, −1.5", "−1.5, −2, −2.5, −3", "−2, −2.5, −3, −1.5", "−3, −2, −2.5, −1.5"], e: "Left to right." },
        { q: "Ascending order means…", o: ["least to greatest", "greatest to least", "random", "only positives"], e: "Vocabulary." },
        { q: "Descending order means…", o: ["greatest to least", "least to greatest", "random", "only negatives"], e: "Vocabulary." },
        { q: "Least to greatest: 3/4, 0.7, 4/5", o: ["0.7, 3/4, 4/5", "3/4, 0.7, 4/5", "4/5, 3/4, 0.7", "0.7, 4/5, 3/4"], e: "0.7, 0.75, 0.8." },
        { q: "Greatest to least: −1/3, −1/2, 0, 1/3", o: ["1/3, 0, −1/3, −1/2", "−1/2, −1/3, 0, 1/3", "0, 1/3, −1/3, −1/2", "1/3, −1/3, 0, −1/2"], e: "Right to left." },
        { q: "Least to greatest: 1.5, 1⅓, 1.4", o: ["1⅓, 1.4, 1.5", "1.4, 1⅓, 1.5", "1.5, 1.4, 1⅓", "1⅓, 1.5, 1.4"], e: "1.333." },
        { q: "Which list is in ascending order?", o: ["−0.9, −0.5, 0.1, 0.5", "0.5, 0.1, −0.5, −0.9", "−0.5, −0.9, 0.1, 0.5", "0.1, −0.5, 0.5, −0.9"], e: "Increasing." },
        { q: "Which list is in descending order?", o: ["2, 1.5, −1.5, −2", "−2, −1.5, 1.5, 2", "1.5, 2, −2, −1.5", "2, −2, 1.5, −1.5"], e: "Decreasing." }
      ]},
      { name: "Real world", questions: [
        { q: "Which is colder: −1.5 °C or −1¼ °C?", o: ["−1.5 °C", "−1¼ °C", "same", "cannot tell"], e: "−1.5 < −1.25." },
        { q: "Ali ran 2.4 km, Omar ran 2⅜ km. Who ran farther?", o: ["Ali", "Omar", "same", "cannot tell"], e: "2.4 > 2.375." },
        { q: "Mona drank 3/4 L, Sara drank 0.7 L. Who drank more?", o: ["Mona", "Sara", "same", "cannot tell"], e: "0.75 > 0.7." },
        { q: "Account A: −25.5 pounds, account B: −25.05 pounds. Which owes more?", o: ["A", "B", "same", "neither"], e: "−25.5 < −25.05." },
        { q: "Heights below sea level: −3.2 m, −3.02 m, −3.22 m. Deepest?", o: ["−3.22 m", "−3.2 m", "−3.02 m", "same"], e: "Least." },
        M("Ali scored 7/10 and Hana scored 0.75. Difference (as a decimal)…", 0.05, [0.5, 0.15], "0.75 − 0.7."),
        { q: "Rain: Monday 1/2 cm, Tuesday 0.45 cm, Wednesday 3/5 cm. Most rain on…", o: ["Wednesday", "Monday", "Tuesday", "same"], e: "0.6." },
        { q: "Prices: 4.5, 4.05, 4.55, 4.15. Cheapest?", o: ["4.05", "4.5", "4.55", "4.15"], e: "Least." },
        { q: "Times in a race (seconds): 12.3, 12.03, 12.33. Winner (fastest)?", o: ["12.03", "12.3", "12.33", "all equal"], e: "Least time." },
        { q: "−4 °C is warmer than −4.5 °C.", t: true, e: "−4 > −4.5." }
      ]},
      { name: "True or false", questions: [
        { q: "0.5 > 0.45", t: true, e: "0.50 > 0.45." },
        { q: "−0.5 > −0.45", t: false, e: "Further from 0." },
        { q: "2/3 > 0.6", t: true, e: "0.667." },
        { q: "−3/4 < −2/3", t: true, e: "−0.75 < −0.667." },
        { q: "1.09 > 1.9", t: false, e: "1.09 < 1.9." },
        { q: "Any positive number is greater than any negative number.", t: true, e: "Rule." },
        { q: "−1/10 = −0.1", t: true, e: "Equal." },
        { q: "3/8 > 2/5", t: false, e: "0.375 < 0.4." },
        { q: "To compare 3/5 and 0.62 we can change 3/5 to 0.6.", t: true, e: "Strategy." },
        { q: "−7 < −7.1", t: false, e: "−7 > −7.1." }
      ]},
      { name: "Common denominators", questions: [
        { q: "To compare 2/3 and 3/4 with a common denominator, we use…", o: ["12", "7", "6", "24 only"], e: "LCM(3, 4)." },
        { q: "2/3 = 8/12 and 3/4 = 9/12, so…", o: ["2/3 < 3/4", "2/3 > 3/4", "2/3 = 3/4", "cannot tell"], e: "8 < 9." },
        { q: "5/6 and 7/9 → common denominator…", o: ["18", "15", "54 only", "3"], e: "LCM(6, 9)." },
        { q: "5/6 = 15/18 and 7/9 = 14/18, so…", o: ["5/6 > 7/9", "5/6 < 7/9", "equal", "cannot tell"], e: "15 > 14." },
        { q: "−2/5 and −3/10 → which is greater?", o: ["−3/10", "−2/5", "equal", "cannot tell"], e: "−4/10 < −3/10." },
        { q: "Same denominator: the bigger numerator means…", o: ["the bigger fraction (if positive)", "the smaller fraction", "equal", "nothing"], e: "Rule." },
        { q: "Same numerator: 1/3 vs 1/5. The bigger fraction…", o: ["1/3", "1/5", "equal", "cannot tell"], e: "Smaller denominator → bigger pieces." },
        { q: "3/7 vs 3/8 →", o: ["3/7 > 3/8", "3/7 < 3/8", "equal", "cannot tell"], e: "Same numerator." },
        { q: "−1/3 vs −1/5 →", o: ["−1/3 < −1/5", "−1/3 > −1/5", "equal", "cannot tell"], e: "Further from 0." },
        { q: "4/9 > 5/9", t: false, e: "Same denominator: 4 < 5." }
      ]},
      { name: "Challenge", questions: [
        { q: "A number between 1/3 and 1/2…", o: ["2/5", "1/4", "3/5", "1/6"], e: "0.4." },
        { q: "A number between −0.3 and −0.2…", o: ["−0.25", "−0.35", "−0.15", "0.25"], e: "Middle." },
        { q: "Which fraction is closest to 1?", o: ["9/10", "3/4", "2/3", "1/2"], e: "0.9." },
        { q: "Which is closest to 0?", o: ["−0.05", "0.1", "−0.2", "0.15"], e: "Distance 0.05." },
        M("How many integers are between −2.5 and 1.5?", 4, [3, 5], "−2, −1, 0, 1."),
        { q: "x is between −1 and 0. Which could x be?", o: ["−0.6", "−1.6", "0.6", "1"], e: "Number line." },
        { q: "Odd one out (not between 0 and 1): 0.3, 3/4, 5/4, 0.99", o: ["5/4", "0.3", "3/4", "0.99"], e: "1.25." },
        { q: "Odd one out (not negative): −1/2, −0.1, 0.01, −3", o: ["0.01", "−1/2", "−0.1", "−3"], e: "Positive." },
        { q: "If a < b and b < c, then…", o: ["a < c", "a > c", "a = c", "cannot tell"], e: "Transitive." },
        { q: "Best summary of the lesson…", o: ["Change rational numbers to the same form or use the number line; the number on the right is greater", "Negatives are always greater", "Longer decimals are always greater", "We can't compare fractions and decimals"], e: "Summary." }
      ]}
    ]
  });
})();
